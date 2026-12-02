r"""
[2순위 #8] LoopShadow & BeautyHelper 주간 신규 콘텐츠 자동 확장기 (비용 0원)
- 매주 일요일 03:00 실행:
  1) 3대 외국어 유튜브 최근 조회수 상위 주제를 YouTube API v3로 추출
  2) 로컬 Ollama hana-langloop:3b (비용 0원)로 신규 LoopShadow 레슨 3건 + BeautyHelper K-뷰티 SKU 후보 3건 초안 생성
  3) data/weekly_content_candidates.json 저장 (제6본부 검수 후 배포용) + 텔레그램 요약 보고
"""
import os
import sys
import json
import urllib.request
import urllib.parse
from datetime import datetime
from pathlib import Path
from google.oauth2.credentials import Credentials
from google.auth.transport.requests import Request
from googleapiclient.discovery import build

sys.stdout.reconfigure(encoding="utf-8", line_buffering=True)

ROOT = Path(r"c:\Users\Administrator\Desktop\프로젝트\1인기업대표")
OUT_FILE = ROOT / "data" / "weekly_content_candidates.json"

YT_TOKENS = [
    ("KoreanLoop", Path(r"C:\Users\Administrator\Desktop\프로젝트\외국어 유튜브\token_wushu.json")),
    ("LanguageLoop", Path(r"C:\Users\Administrator\Desktop\프로젝트\외국어 유튜브\token_languageloop.json")),
]


def load_env():
    env = {}
    for p in [ROOT / ".env.local", ROOT / ".env"]:
        if p.exists():
            for line in p.read_text(encoding="utf-8", errors="ignore").splitlines():
                if "=" in line and not line.strip().startswith("#"):
                    k, v = line.split("=", 1)
                    env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def send_telegram(text: str):
    if str(ROOT) not in sys.path:
        sys.path.insert(0, str(ROOT))
    from scripts.slack_reporter import send_slack_report

    return send_slack_report("div3_marketing", text, title="주간 SEO·콘텐츠 자동 확장")


def fetch_top_youtube_titles(limit: int = 5):
    top = []
    for label, tp in YT_TOKENS:
        if not tp.exists():
            continue
        try:
            creds = Credentials.from_authorized_user_file(str(tp))
            if creds and creds.expired and creds.refresh_token:
                creds.refresh(Request())
                tp.write_text(creds.to_json(), encoding="utf-8")
            yt = build("youtube", "v3", credentials=creds)
            ch = yt.channels().list(part="contentDetails", mine=True).execute()["items"][0]
            up_id = ch["contentDetails"]["relatedPlaylists"]["uploads"]
            pl = yt.playlistItems().list(part="snippet", playlistId=up_id, maxResults=25).execute()
            vids = [it["snippet"]["resourceId"]["videoId"] for it in pl.get("items", [])]
            if vids:
                vr = yt.videos().list(part="snippet,statistics", id=",".join(vids)).execute()
                items = sorted(
                    vr.get("items", []),
                    key=lambda v: int(v.get("statistics", {}).get("viewCount", 0)),
                    reverse=True,
                )[:limit]
                for v in items:
                    top.append({
                        "channel": label,
                        "title": v["snippet"]["title"],
                        "views": int(v.get("statistics", {}).get("viewCount", 0)),
                    })
        except Exception as e:
            top.append({"channel": label, "title": f"(조회 오류: {str(e)[:40]})", "views": 0})
    return top


def generate_candidates_local_3b(top_titles: list[dict]) -> str:
    titles_txt = "\n".join(f"- [{t['channel']}] {t['title']} ({t['views']} views)" for t in top_titles[:8])
    prompt = (
        f"최근 유튜브 인기 주제:\n{titles_txt}\n\n"
        "위 인기 주제를 바탕으로:\n"
        "1) LoopShadow 신규 실전 쉐도잉 레슨 3개 (한국어 문장 + 영어 뜻)\n"
        "2) BeautyHelper 신규 추가 추천 K-뷰티 인기 제품 3개 (브랜드 + 제품명 + 색상/품번 + 퍼스널컬러 시즌 / 임의 가격·추정 URL·PID 작성 금지)\n"
        "한국어로 간결하게 불릿 정리해줘."
    )
    payload = json.dumps({
        "model": "hana-langloop:3b",
        "prompt": prompt,
        "stream": False,
        "options": {"num_predict": 320, "temperature": 0.4},
    }).encode("utf-8")
    try:
        req = urllib.request.Request(
            "http://localhost:11434/api/generate",
            data=payload,
            headers={"Content-Type": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=35) as r:
            return json.loads(r.read().decode("utf-8", "ignore")).get("response", "").strip()
    except Exception as e:
        return f"(로컬 3B 대기 중: {str(e)[:60]})"


def run_expander(send_tg: bool = True):
    now = datetime.now()
    print(f"=== 주간 신규 콘텐츠 자동 확장기 ({now.strftime('%Y-%m-%d %H:%M:%S')}) ===")
    top_titles = fetch_top_youtube_titles(4)
    draft = generate_candidates_local_3b(top_titles)

    result = {
        "generated_at": now.isoformat(timespec="seconds"),
        "top_youtube_signals": top_titles,
        "local_3b_candidates": draft,
    }
    OUT_FILE.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"✅ 유튜브 인기 신호 {len(top_titles)}건 수집 + 로컬 3B 신규 후보 저장 완료: {OUT_FILE.name}")

    if send_tg:
        msg = (
            f"🧩 [주간 신규 콘텐츠 확장 후보 생성 완료 | {now.strftime('%Y-%m-%d')}]\n"
            f"• 유튜브 상위 조회 신호 {len(top_titles)}건 반영\n"
            f"• 저장 경로: data/weekly_content_candidates.json\n\n"
            f"{draft[:650]}"
        )
        send_telegram(msg)
    return result


if __name__ == "__main__":
    run_expander(send_tg="--no-telegram" not in sys.argv)
