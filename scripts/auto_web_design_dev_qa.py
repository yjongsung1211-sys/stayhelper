r"""
[홈페이지 전담 디자인팀 × 프로그래밍팀] 8대 웹사이트 자동 전수 QA·오류감지 엔진 (비용 0원)
- 제6본부(홈페이지 디자인팀) 검수 항목:
  • 모바일 viewport 메타 태그, <title>·<meta description>, 깨진/빈 이미지 src, 페이지 크기/레이아웃 이상 징후
- 제1본부(홈페이지 프로그래밍팀) 검수 항목:
  • 8대 라이브 URL HTTP 200 & 응답속도(ms), Next.js 런타임/404/500 에러 바운더리, JSON-LD 구조화 데이터
  • BeautyHelper 라이브 페이지 금지 문구/오연결 패턴 점검 (live prices, lowest price, yesstyle.com, /if/rd, BEST, Save %)
  • 로컬 data/beautyhelper_products.json 무결성 검사 (중복 SKU, 미검증 가격, 금지 URL, 메타데이터 누락 0건)
  • 로컬 Next.js TypeScript 무결성 (`npx tsc --noEmit`)
- 결과 저장: data/web_design_dev_qa_report.json
- 결함 발견 시 또는 --notify 옵션 시 슬랙 보고 (--dry-run / --no-notify 시 알림 생략)
"""
import re
import sys
import time
import json
import subprocess
import urllib.request
from datetime import datetime
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", line_buffering=True)

ROOT = Path(r"c:\Users\Administrator\Desktop\프로젝트\1인기업대표")
REPORT_FILE = ROOT / "data" / "web_design_dev_qa_report.json"
BEAUTY_DATA_FILE = ROOT / "data" / "beautyhelper_products.json"

TARGETS = [
    ("BeautyHelper", "https://personalcolorhelper.com/beautyhelper"),
    ("LoopShadow(Global)", "https://personalcolorhelper.com/loopshadow"),
    ("LoopShadow(KR)", "https://personalcolorhelper.com/loopshadow/kr"),
    ("SeoulHelper", "https://personalcolorhelper.com/seoulhelper"),
    ("ColorHelper", "https://personalcolorhelper.com"),
    ("StayHelper", "https://thestayhelper.com"),
    ("StylingHelper", "https://stylinghelper.com"),
    ("WeddingHelper", "https://weddinghelper.love"),
    ("RoomHelper", "https://roomhelper.vercel.app"),
]

BEAUTY_FORBIDDEN_LIVE_PATTERNS = [
    ("live prices 문구", re.compile(r"live\s+prices", re.IGNORECASE)),
    ("lowest price 문구", re.compile(r"lowest\s+(?:us\s+|verified\s+)?price", re.IGNORECASE)),
    ("yesstyle.com 잔존", re.compile(r"yesstyle\.com", re.IGNORECASE)),
    ("Olive Young /if/rd 잔존", re.compile(r"/if/rd\b", re.IGNORECASE)),
    ("BEST 배지 잔존", re.compile(r">\s*BEST\s*<", re.IGNORECASE)),
    ("Save % 배지 잔존", re.compile(r"\bSave\s+\d+%", re.IGNORECASE)),
]

STYLING_FORBIDDEN_LIVE_PATTERNS = [
    ("3,521+ 과장 수치", re.compile(r"3,521\+")),
    ("100% in-stock 문구", re.compile(r"100%\s+in[- ]stock", re.IGNORECASE)),
    ("Shopbop soft-404 잔존", re.compile(r"shopbop\.com/di/womens", re.IGNORECASE)),
    ("SSENSE 404 URL 잔존", re.compile(r"12984102\.htm")),
]


def send_telegram(text: str):
    if str(ROOT) not in sys.path:
        sys.path.insert(0, str(ROOT))
    from scripts.slack_reporter import send_slack_report

    return send_slack_report("div6_design", text, title="홈페이지 디자인·프로그래밍 합동 QA")


def audit_site(name: str, url: str):
    t0 = time.time()
    design_issues = []
    dev_issues = []
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "HanaDesignDevQA/1.0"})
        with urllib.request.urlopen(req, timeout=15) as resp:
            ms = int((time.time() - t0) * 1000)
            status = resp.status
            html = resp.read().decode("utf-8", "ignore")

        if status != 200:
            dev_issues.append(f"HTTP {status}")
        if ms > 3000:
            dev_issues.append(f"응답 지연 ({ms}ms)")

        visible_html = re.sub(r"<script\b[^>]*>.*?</script>", "", html, flags=re.IGNORECASE | re.DOTALL)
        if "__next_error__" in visible_html or "Application error: a client-side exception" in visible_html:
            dev_issues.append("Next.js 런타임 에러 바운더리 감지")
        if "This page could not be found" in visible_html:
            dev_issues.append("404 페이지 렌더링 감지")

        title_m = re.search(r"<title[^>]*>(.*?)</title>", html, re.IGNORECASE | re.DOTALL)
        title = re.sub(r"\s+", " ", title_m.group(1)).strip() if title_m else ""
        if not title:
            dev_issues.append("<title> 누락")

        has_desc = bool(re.search(r'<meta[^>]+name=["\']description["\']', html, re.IGNORECASE))
        if not has_desc:
            design_issues.append("meta description 누락 (SEO/공유 카드)")

        has_viewport = bool(re.search(r'<meta[^>]+name=["\']viewport["\']', html, re.IGNORECASE))
        if not has_viewport:
            design_issues.append("모바일 viewport 메타 누락")

        has_jsonld = "application/ld+json" in html

        empty_imgs = len(re.findall(r'<img[^>]+src=["\']\s*["\']', html, re.IGNORECASE))
        if empty_imgs > 0:
            design_issues.append(f"빈 이미지 src {empty_imgs}건")

        if "Coming Soon" in html or "Back Soon" in html:
            design_issues.append("Pre-Launch / Coming Soon 안내 상태")

        if name == "BeautyHelper":
            for label, pat in BEAUTY_FORBIDDEN_LIVE_PATTERNS:
                if pat.search(visible_html):
                    dev_issues.append(f"라이브 BeautyHelper 미반영/오염: {label}")
        elif name == "StylingHelper":
            for label, pat in STYLING_FORBIDDEN_LIVE_PATTERNS:
                if pat.search(visible_html):
                    dev_issues.append(f"라이브 StylingHelper 미반영/오염: {label}")

        return {
            "name": name,
            "url": url,
            "http": status,
            "ms": ms,
            "title": title[:80],
            "has_jsonld": has_jsonld,
            "design_issues": design_issues,
            "dev_issues": dev_issues,
            "ok": len(dev_issues) == 0,
        }
    except Exception as e:
        return {
            "name": name,
            "url": url,
            "http": 0,
            "ms": 0,
            "title": "",
            "has_jsonld": False,
            "design_issues": [],
            "dev_issues": [f"접속 실패: {str(e)[:80]}"],
            "ok": False,
        }


def check_beautyhelper_data_integrity():
    if not BEAUTY_DATA_FILE.exists():
        return {"ok": False, "sku_count": 0, "verified_product_count": 0, "issues": ["data/beautyhelper_products.json 누락"]}

    raw = BEAUTY_DATA_FILE.read_text(encoding="utf-8")
    issues = []
    if '"prices"' in raw or '"usd"' in raw:
        issues.append("금지 키(prices 또는 usd) 잔존")
    if "yesstyle.com" in raw.lower():
        issues.append("금지 도메인(yesstyle.com) 잔존")
    if "/if/rd" in raw.lower():
        issues.append("금지 리디렉션(/if/rd) 잔존")

    try:
        items = json.loads(raw)
    except Exception as e:
        return {"ok": False, "sku_count": 0, "verified_product_count": 0, "issues": [f"JSON 파싱 실패: {e}"]}

    seen_keys = set()
    verified_product_count = 0
    verified_search_count = 0

    for item in items:
        key = (
            str(item.get("brand", "")).strip().lower(),
            str(item.get("name", "")).strip().lower(),
            str(item.get("shade", "")).strip().lower(),
        )
        if key in seen_keys:
            issues.append(f"중복 SKU 감지: {item.get('id')} {key}")
        seen_keys.add(key)

        for link in item.get("links", []):
            visible = bool(link.get("visible"))
            status = link.get("status")
            url = link.get("url")
            if visible:
                if status not in ("verified_product", "verified_search"):
                    issues.append(f"노출 링크 상태 오류({item.get('id')}): {status}")
                if not isinstance(url, str) or not url.startswith("https://"):
                    issues.append(f"노출 링크 URL 오류({item.get('id')}): {url}")
                if status == "verified_product":
                    verified_product_count += 1
                    if not link.get("verifiedAt") or not link.get("verifiedSpec"):
                        issues.append(f"상세 링크 검증 메타데이터 누락({item.get('id')})")
                elif status == "verified_search":
                    verified_search_count += 1

    return {
        "ok": len(issues) == 0,
        "sku_count": len(items),
        "verified_product_count": verified_product_count,
        "verified_search_count": verified_search_count,
        "issues": issues,
    }


def check_local_tsc():
    try:
        r = subprocess.run(
            ["cmd", "/c", "npx", "tsc", "--noEmit"],
            cwd=str(ROOT),
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=90,
        )
        errs = [l for l in (r.stdout + "\n" + r.stderr).splitlines() if "error TS" in l]
        return {"ok": r.returncode == 0, "error_count": len(errs), "sample": errs[:5]}
    except Exception as e:
        return {"ok": False, "error_count": 1, "sample": [str(e)[:120]]}


def run_qa(force_notify: bool = False, dry_run: bool = False):
    now = datetime.now()
    print(f"=== [홈페이지 디자인팀 × 프로그래밍팀] 8대 사이트 전수 QA ({now.strftime('%Y-%m-%d %H:%M:%S')}) ===")

    results = [audit_site(n, u) for n, u in TARGETS]
    beauty_data = check_beautyhelper_data_integrity()
    tsc = check_local_tsc()

    total_dev_issues = (
        sum(len(r["dev_issues"]) for r in results)
        + len(beauty_data["issues"])
        + (0 if tsc["ok"] else tsc["error_count"])
    )
    total_design_issues = sum(len(r["design_issues"]) for r in results)

    for r in results:
        ic = "✅" if (not r["dev_issues"] and not r["design_issues"]) else ("🚨" if r["dev_issues"] else "🎨")
        issue_txt = []
        if r["dev_issues"]:
            issue_txt.append("DEV: " + ", ".join(r["dev_issues"]))
        if r["design_issues"]:
            issue_txt.append("DESIGN: " + ", ".join(r["design_issues"]))
        suffix = f" | {' / '.join(issue_txt)}" if issue_txt else " | 결함 0건"
        print(f"{ic} [{r['name']}] HTTP {r['http']} ({r['ms']}ms) | JSON-LD:{r['has_jsonld']}{suffix}")

    print(
        f"{'✅' if beauty_data['ok'] else '🚨'} [로컬 BeautyHelper 데이터 무결성] "
        f"SKU {beauty_data['sku_count']}개 · 상세 {beauty_data['verified_product_count']}건 · "
        f"검색 {beauty_data['verified_search_count']}건 | 결함 {len(beauty_data['issues'])}건"
    )
    print(f"{'✅' if tsc['ok'] else '🚨'} [로컬 TypeScript] npx tsc --noEmit: {'0 errors' if tsc['ok'] else str(tsc['error_count']) + ' errors'}")

    report = {
        "checked_at": now.isoformat(timespec="seconds"),
        "summary": {
            "sites_total": len(results),
            "sites_http_200": sum(1 for r in results if r["http"] == 200),
            "dev_issues": total_dev_issues,
            "design_issues": total_design_issues,
            "beautyhelper_data_ok": beauty_data["ok"],
            "tsc_ok": tsc["ok"],
        },
        "beautyhelper_data": beauty_data,
        "tsc": tsc,
        "sites": results,
    }
    REPORT_FILE.parent.mkdir(parents=True, exist_ok=True)
    REPORT_FILE.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")

    if (total_dev_issues > 0 or force_notify) and not dry_run:
        lines = [
            f"🎨💻 [홈페이지 디자인팀 × 프로그래밍팀 전수 QA | {now.strftime('%Y-%m-%d %H:%M')}]",
            f"• 라이브 정상: {report['summary']['sites_http_200']}/{len(results)} | 프로그래밍·무결성 결함: {total_dev_issues}건 | 디자인·SEO 개선점: {total_design_issues}건",
            f"• 로컬 BeautyHelper DB: {'무결성 OK ✅' if beauty_data['ok'] else ', '.join(beauty_data['issues'][:3])}",
            f"• 로컬 TypeScript (`tsc --noEmit`): {'0 오류 ✅' if tsc['ok'] else str(tsc['error_count']) + ' 오류 🚨'}",
        ]
        for r in results:
            if r["dev_issues"] or r["design_issues"]:
                notes = r["dev_issues"] + r["design_issues"]
                lines.append(f"• {r['name']}: {', '.join(notes)}")
        send_telegram("\n".join(lines))

    return report


if __name__ == "__main__":
    is_dry = "--dry-run" in sys.argv or "--no-notify" in sys.argv
    run_qa(force_notify="--notify" in sys.argv, dry_run=is_dry)
