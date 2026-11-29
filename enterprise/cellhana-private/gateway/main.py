"""
CellHana Private — 고객사 전용 격리 AI 게이트웨이 (FastAPI)
- 외부 LLM / 외부 STT API 호출 0% (100% 고객사 전용 GPU 컨테이너 내부 실행)
- 엔드포인트:
  1. GET  /health      : 전용 인스턴스 상태 확인
  2. POST /transcribe  : 로컬 Faster-Whisper 회의록 전사 + Qwen 핵심 요약
  3. POST /ingest      : 사내 PDF/TXT/MD 문서 로컬 파싱 및 색인
  4. POST /ask         : 사내 문서 컨텍스트 기반 프라이빗 Q&A
  5. POST /purge       : 계약 해지·보안 요청 시 사내 데이터 즉시 영구 파기
"""

import os
import shutil
import time
from pathlib import Path
from typing import List

import httpx
from fastapi import Depends, FastAPI, File, Header, HTTPException, UploadFile
from pydantic import BaseModel
from pypdf import PdfReader

app = FastAPI(title="CellHana Private Gateway", version="1.0.0")

CLIENT_NAME = os.getenv("CLIENT_NAME", "EnterpriseClient")
API_SECRET_TOKEN = os.getenv("API_SECRET_TOKEN", "")
VLLM_BASE_URL = os.getenv("VLLM_BASE_URL", "http://vllm:8000/v1")
WHISPER_MODEL = os.getenv("WHISPER_MODEL", "large-v3-turbo")
DATA_DIR = Path(os.getenv("DATA_DIR", "/data/vault"))
DATA_DIR.mkdir(parents=True, exist_ok=True)

_whisper_instance = None


def verify_token(authorization: str = Header(default="")):
    if not API_SECRET_TOKEN:
        raise HTTPException(status_code=500, detail="Server token not configured")
    expected = f"Bearer {API_SECRET_TOKEN}"
    if authorization != expected:
        raise HTTPException(status_code=401, detail="Unauthorized tenant access")


def get_whisper():
    global _whisper_instance
    if _whisper_instance is None:
        from faster_whisper import WhisperModel
        _whisper_instance = WhisperModel(WHISPER_MODEL, device="auto", compute_type="int8")
    return _whisper_instance


async def call_private_llm(system_prompt: str, user_prompt: str, max_tokens: int = 1200) -> str:
    payload = {
        "model": "cellhana-private-llm",
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
        "temperature": 0.2,
        "max_tokens": max_tokens,
    }
    async with httpx.AsyncClient(timeout=120.0) as client:
        resp = await client.post(f"{VLLM_BASE_URL}/chat/completions", json=payload)
        resp.raise_for_status()
        data = resp.json()
        return data["choices"][0]["message"]["content"]


@app.get("/health")
def health():
    doc_count = len(list(DATA_DIR.glob("*.txt")))
    return {
        "status": "ok",
        "tenant": CLIENT_NAME,
        "external_api_calls": 0,
        "indexed_docs": doc_count,
    }


@app.post("/transcribe", dependencies=[Depends(verify_token)])
async def transcribe_meeting(file: UploadFile = File(...)):
    tmp_path = DATA_DIR / f"audio_{int(time.time())}_{Path(file.filename or 'meeting.wav').name}"
    tmp_path.write_bytes(await file.read())
    try:
        model = get_whisper()
        segments, info = model.transcribe(str(tmp_path), language="ko", vad_filter=True)
        transcript = "\n".join(f"[{s.start:.1f}s - {s.end:.1f}s] {s.text.strip()}" for s in segments)
        summary = await call_private_llm(
            "당신은 기업 기밀 보안 AI 비서입니다. 회의 녹취록을 핵심 안건, 결정 사항, 담당자별 액션 아이템으로 간결하게 정리하세요.",
            transcript[:12000],
        )
        # Save transcript to private vault & remove raw temp audio if desired
        note_path = DATA_DIR / f"meeting_{int(time.time())}.txt"
        note_path.write_text(f"# 회의 요약\n{summary}\n\n# 원문 녹취\n{transcript}", encoding="utf-8")
        return {
            "language": info.language,
            "duration_sec": round(info.duration, 1),
            "summary": summary,
            "transcript": transcript,
            "saved_as": note_path.name,
        }
    finally:
        if tmp_path.exists():
            tmp_path.unlink(missing_ok=True)


@app.post("/ingest", dependencies=[Depends(verify_token)])
async def ingest_document(file: UploadFile = File(...)):
    raw = await file.read()
    name = Path(file.filename or "doc.txt").name
    out_txt = DATA_DIR / f"{Path(name).stem}_{int(time.time())}.txt"

    if name.lower().endswith(".pdf"):
        tmp_pdf = DATA_DIR / f"_tmp_{int(time.time())}.pdf"
        tmp_pdf.write_bytes(raw)
        try:
            reader = PdfReader(str(tmp_pdf))
            extracted = "\n".join(page.extract_text() or "" for page in reader.pages)
        finally:
            tmp_pdf.unlink(missing_ok=True)
    else:
        extracted = raw.decode("utf-8", errors="ignore")

    out_txt.write_text(extracted, encoding="utf-8")
    return {"status": "indexed", "file": out_txt.name, "chars": len(extracted)}


class AskRequest(BaseModel):
    question: str
    top_k: int = 4


@app.post("/ask", dependencies=[Depends(verify_token)])
async def ask_private_rag(req: AskRequest):
    q_terms = [t.lower() for t in req.question.split() if len(t) >= 2]
    scored: List[tuple] = []
    for p in DATA_DIR.glob("*.txt"):
        txt = p.read_text(encoding="utf-8", errors="ignore")
        score = sum(txt.lower().count(term) for term in q_terms)
        if score > 0:
            scored.append((score, p.name, txt[:3000]))
    scored.sort(reverse=True, key=lambda x: x[0])
    top_docs = scored[: req.top_k]

    context = "\n\n---\n\n".join(f"[{name}]\n{snippet}" for _, name, snippet in top_docs)
    answer = await call_private_llm(
        f"당신은 {CLIENT_NAME} 전용 보안 AI 비서입니다. 제공된 사내 문서 근거에만 기반해 정확히 답변하고, 문서에 없는 내용은 추측하지 마세요.",
        f"[사내 문서 근거]\n{context or '(일치 문서 없음)'}\n\n[질문]\n{req.question}",
    )
    return {"answer": answer, "sources": [name for _, name, _ in top_docs]}


@app.post("/purge", dependencies=[Depends(verify_token)])
def purge_all_tenant_data():
    """계약 해지 또는 보안 파기 요청 시 고객사 볼륨 내 모든 텍스트/임시파일 즉시 영구 삭제."""
    removed = 0
    for p in DATA_DIR.iterdir():
        if p.is_file():
            p.unlink(missing_ok=True)
            removed += 1
        elif p.is_dir():
            shutil.rmtree(p, ignore_errors=True)
            removed += 1
    return {"status": "purged", "removed_items": removed}
