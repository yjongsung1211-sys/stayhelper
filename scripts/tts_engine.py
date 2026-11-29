"""
전사 공용 무비용($0) TTS 엔진 — scripts/tts_engine.py
- Edge-TTS 다국어 성우 (한·영·스·일·중 300+ 보이스, 비용 $0)
- 5회 자동 재시도(지수 백오프) + SHA-256 디스크 캐시 (중복 합성 0%)
- Gyan FFmpeg 자동 탐색 → MP3 / 48kHz Mono WAV / SRT 자막 동시 생성 지원
- Python 모듈 import 및 CLI 양용:
    python scripts/tts_engine.py "안녕하세요 대표님" --voice ko-KR-SunHiNeural --out output/tts_test.mp3
    python scripts/tts_engine.py --list-voices ko
"""

import argparse
import asyncio
import hashlib
import json
import subprocess
import sys
import time
import wave
from pathlib import Path
from typing import Optional

import numpy as np

ROOT = Path(r"c:\Users\Administrator\Desktop\프로젝트\1인기업대표")
DEFAULT_CACHE_DIR = ROOT / "data" / "tts_cache"
DEFAULT_CACHE_DIR.mkdir(parents=True, exist_ok=True)

SR_DEFAULT = 48000

CURATED_VOICES = {
    "ko": [
        {"id": "ko-KR-SunHiNeural", "name": "선희 (여성 · 밝고 표준 서울)", "gender": "Female"},
        {"id": "ko-KR-InJoonNeural", "name": "인준 (남성 · 차분한 아나운서)", "gender": "Male"},
        {"id": "ko-KR-HyunsuMultilingualNeural", "name": "현수 (남성 · 다국어 자연톤)", "gender": "Male"},
    ],
    "en": [
        {"id": "en-US-JennyNeural", "name": "Jenny (US Female · Clear)", "gender": "Female"},
        {"id": "en-US-AndrewMultilingualNeural", "name": "Andrew (US Male · Natural)", "gender": "Male"},
        {"id": "en-US-AvaMultilingualNeural", "name": "Ava (US Female · Warm)", "gender": "Female"},
        {"id": "en-GB-SoniaNeural", "name": "Sonia (UK Female · British)", "gender": "Female"},
    ],
    "es": [
        {"id": "es-MX-DaliaNeural", "name": "Dalia (Mexico Female · Clear)", "gender": "Female"},
        {"id": "es-ES-ElviraNeural", "name": "Elvira (Spain Female · Standard)", "gender": "Female"},
        {"id": "es-MX-JorgeNeural", "name": "Jorge (Mexico Male · Warm)", "gender": "Male"},
    ],
    "ja": [
        {"id": "ja-JP-NanamiNeural", "name": "Nanami (JP Female · Standard)", "gender": "Female"},
        {"id": "ja-JP-KeitaNeural", "name": "Keita (JP Male · Natural)", "gender": "Male"},
    ],
    "zh": [
        {"id": "zh-CN-XiaoxiaoNeural", "name": "Xiaoxiao (CN Female · Warm)", "gender": "Female"},
        {"id": "zh-CN-YunxiNeural", "name": "Yunxi (CN Male · Clear)", "gender": "Male"},
    ],
}


def find_ffmpeg() -> str:
    candidates = [
        r"C:\Users\wushu\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.2-full_build\bin\ffmpeg.exe",
        str(ROOT / "remotion_studio" / "node_modules" / "@remotion" / "compositor-win32-x64-msvc" / "ffmpeg.exe"),
    ]
    for c in candidates:
        if Path(c).exists():
            return c
    return "ffmpeg"


FFMPEG_EXE = find_ffmpeg()


def _cache_key(text: str, voice: str, rate: str, pitch: str) -> str:
    raw = f"{voice}|{rate}|{pitch}|{text}".encode("utf-8")
    return hashlib.sha256(raw).hexdigest()[:20]


async def _synthesize_edge(text: str, voice: str, rate: str, pitch: str, out_mp3: Path, out_srt: Optional[Path] = None):
    import edge_tts

    comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
    submaker = edge_tts.SubMaker() if out_srt else None
    with open(out_mp3, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary" and submaker is not None:
                submaker.feed(chunk)
    if out_srt and submaker is not None:
        out_srt.write_text(submaker.get_srt(), encoding="utf-8")


def synthesize_mp3(
    text: str,
    voice: str = "ko-KR-SunHiNeural",
    rate: str = "+0%",
    pitch: str = "+0Hz",
    out_path: Optional[Path] = None,
    with_srt: bool = False,
    cache_dir: Path = DEFAULT_CACHE_DIR,
    max_retries: int = 5,
) -> Path:
    """텍스트를 Edge-TTS로 합성해 MP3 경로를 반환 (자동 캐시 + 5회 지수 백오프 재시도)."""
    cache_dir.mkdir(parents=True, exist_ok=True)
    key = _cache_key(text, voice, rate, pitch)
    cached_mp3 = cache_dir / f"{key}.mp3"
    cached_srt = cache_dir / f"{key}.srt"

    need_synth = (not cached_mp3.exists() or cached_mp3.stat().st_size < 100) or (
        with_srt and not cached_srt.exists()
    )
    if need_synth:
        for attempt in range(1, max_retries + 1):
            try:
                asyncio.run(
                    _synthesize_edge(
                        text=text,
                        voice=voice,
                        rate=rate,
                        pitch=pitch,
                        out_mp3=cached_mp3,
                        out_srt=cached_srt if with_srt else None,
                    )
                )
                break
            except Exception as e:
                if attempt == max_retries:
                    raise RuntimeError(f"Edge-TTS 합성 실패 ({max_retries}회 재시도): {e}") from e
                time.sleep(attempt * 2)

    if out_path:
        out_path = Path(out_path)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_bytes(cached_mp3.read_bytes())
        if with_srt and cached_srt.exists():
            out_path.with_suffix(".srt").write_text(cached_srt.read_text(encoding="utf-8"), encoding="utf-8")
        return out_path
    return cached_mp3


def synthesize_wav_array(
    text: str,
    voice: str = "ko-KR-SunHiNeural",
    rate: str = "+0%",
    pitch: str = "+0Hz",
    sr: int = SR_DEFAULT,
    cache_dir: Path = DEFAULT_CACHE_DIR,
) -> np.ndarray:
    """Remotion·FFmpeg 파이프라인용 16-bit Mono PCM numpy 배열 반환."""
    mp3 = synthesize_mp3(text=text, voice=voice, rate=rate, pitch=pitch, cache_dir=cache_dir)
    wav = mp3.with_suffix(f".{sr}.wav")
    if not wav.exists():
        subprocess.run(
            [FFMPEG_EXE, "-y", "-i", str(mp3), "-ar", str(sr), "-ac", "1", str(wav)],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            check=True,
        )
    with wave.open(str(wav), "rb") as wf:
        return np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description="전사 공용 $0 Edge-TTS 엔진 CLI")
    parser.add_argument("text", nargs="?", help="합성할 텍스트")
    parser.add_argument("--voice", default="ko-KR-SunHiNeural", help="Edge-TTS 성우 ID")
    parser.add_argument("--rate", default="+0%", help="속도 (예: -15%%, +10%%)")
    parser.add_argument("--pitch", default="+0Hz", help="피치 (예: -5Hz, +5Hz)")
    parser.add_argument("--out", help="출력 파일 경로 (.mp3 또는 .wav)")
    parser.add_argument("--srt", action="store_true", help="SRT 자막 동시 생성")
    parser.add_argument("--list-voices", nargs="?", const="all", help="추천 성우 목록 출력 (ko/en/es/ja/zh/all)")
    args = parser.parse_args()

    if args.list_voices:
        data = CURATED_VOICES if args.list_voices == "all" else {args.list_voices: CURATED_VOICES.get(args.list_voices, [])}
        print(json.dumps(data, ensure_ascii=False, indent=2))
        return

    if not args.text:
        parser.error("합성할 텍스트를 입력하거나 --list-voices 옵션을 사용하세요.")

    out = Path(args.out) if args.out else None
    if out and out.suffix.lower() == ".wav":
        arr = synthesize_wav_array(args.text, voice=args.voice, rate=args.rate, pitch=args.pitch)
        out.parent.mkdir(parents=True, exist_ok=True)
        with wave.open(str(out), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(SR_DEFAULT)
            wf.writeframes(arr.tobytes())
        print(f"OK_WAV: {out} ({len(arr)/SR_DEFAULT:.2f}s)")
    else:
        mp3 = synthesize_mp3(args.text, voice=args.voice, rate=args.rate, pitch=args.pitch, out_path=out, with_srt=args.srt)
        print(f"OK_MP3: {mp3} ({mp3.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
