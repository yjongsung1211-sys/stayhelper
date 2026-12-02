"""
[1순위 #3] BeautyHelper 검증 완료 상세 링크 상태·재고 감시기 (비용 0원, 읽기 전용)
- data/beautyhelper_products.json 의 `links` 스키마 기준 점검 (절대 상품 JSON 자동 덮어쓰기 또는 git push 실행 금지)
- `verified_product` 링크만 정직한 1회 HTTP GET으로 상태·리디렉션·품절 여부 확인 (429/봇 차단 우회 금지)
- `verified_search` 는 https 스킴만 로컬 점검, 숨김(`visible=False`) 링크는 외부 재호출 금지
"""
import sys
import json
import urllib.request
import urllib.error
from collections import Counter
from datetime import datetime
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", line_buffering=True)

ROOT = Path(r"c:\Users\Administrator\Desktop\프로젝트\1인기업대표")
DATA_FILE = ROOT / "data" / "beautyhelper_products.json"
AUDIT_FILE = ROOT / "data" / "beautyhelper_price_audit.json"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
}


def send_slack_alert(text: str):
    if str(ROOT) not in sys.path:
        sys.path.insert(0, str(ROOT))
    from scripts.slack_reporter import send_slack_report

    return send_slack_report("div1_commerce", text, title="BeautyHelper 검증 링크 상태 점검")


def probe_verified_product(url: str) -> dict:
    """정직한 1회 HTTP GET으로 상세 링크 HTTP 상태·유효 리디렉션·품절 여부만 확인 (가격 추출 및 우회 금지)."""
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=12) as resp:
            status = resp.status
            final_url = resp.geturl()
            html = resp.read(300000).decode("utf-8", "ignore")
            low = html.lower()

            if "url=null" in final_url.lower() or "/partner/gate" in final_url.lower():
                return {"http": status, "final_url": final_url, "state": "invalid_redirect"}

            has_product_marker = (
                'id="producttitle"' in low
                or '"@type":"product"' in low
                or '"@type": "product"' in low
                or "<title>" in low
            )
            has_bot_wall = any(
                k in low
                for k in [
                    "enter the characters you see below",
                    "robot check",
                    "verify you are human",
                ]
            )
            if has_bot_wall and not has_product_marker:
                return {"http": status, "final_url": final_url, "state": "bot_gated"}

            if "schema.org/outofstock" in low or '"bsoldout":true' in low:
                is_out_of_stock = True
            elif "schema.org/instock" in low or '"bsoldout":false' in low:
                is_out_of_stock = False
            else:
                is_out_of_stock = any(
                    k in low
                    for k in [
                        ">sold out<",
                        "currently unavailable",
                    ]
                )
            return {
                "http": status,
                "final_url": final_url,
                "state": "out_of_stock" if is_out_of_stock else "in_stock",
            }
    except urllib.error.HTTPError as e:
        if e.code == 429:
            return {"http": 429, "final_url": url, "state": "rate_limited"}
        if e.code == 404:
            return {"http": 404, "final_url": url, "state": "http_404"}
        return {"http": e.code, "final_url": url, "state": "http_error"}
    except Exception as e:
        return {"http": 0, "final_url": url, "state": f"net_err:{str(e)[:40]}"}


def run_monitor(dry_run: bool = False, force_notify: bool = False):
    now = datetime.now()
    if "--auto-push" in sys.argv:
        print("ℹ️ --auto-push 플래그는 안전 정책상 무시됩니다 (읽기 전용 감시 모드).")

    products = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    print(f"=== BeautyHelper 검증 링크 상태 점검 ({now.strftime('%Y-%m-%d %H:%M:%S')}) ===")
    print(f"총 대상 SKU: {len(products)}개 (실시간 가격 추출 및 JSON 자동 변경 비활성)")

    hidden_by_status = Counter()
    summary = {
        "verified_product": 0,
        "verified_search": 0,
        "hidden_total": 0,
        "in_stock": 0,
        "out_of_stock": 0,
        "rate_limited": 0,
        "bot_gated": 0,
        "http_404": 0,
        "invalid_redirect": 0,
        "other_err": 0,
    }
    broken = []
    rows = []

    for prod in products:
        pid = prod["id"]
        for link in prod.get("links", []):
            status = link.get("status", "")
            visible = bool(link.get("visible"))
            url = link.get("url")
            retailer = link.get("retailer", "")

            if not visible or not url:
                summary["hidden_total"] += 1
                hidden_by_status[status or "hidden_unknown"] += 1
                continue

            if status == "verified_search":
                summary["verified_search"] += 1
                valid_scheme = isinstance(url, str) and url.startswith("https://")
                if not valid_scheme:
                    summary["other_err"] += 1
                    broken.append(f"❌ {prod['brand']} {prod['name']} ({retailer}): invalid search URL")
                continue

            if status == "verified_product":
                summary["verified_product"] += 1
                res = probe_verified_product(url)
                st = res["state"]

                if st == "in_stock":
                    summary["in_stock"] += 1
                elif st == "out_of_stock":
                    summary["out_of_stock"] += 1
                elif st == "rate_limited":
                    summary["rate_limited"] += 1
                elif st == "bot_gated":
                    summary["bot_gated"] += 1
                elif st == "http_404":
                    summary["http_404"] += 1
                    broken.append(f"❌ {prod['brand']} {prod['name']} {prod['shade']} ({retailer}): HTTP 404")
                elif st == "invalid_redirect":
                    summary["invalid_redirect"] += 1
                    broken.append(
                        f"❌ {prod['brand']} {prod['name']} {prod['shade']} ({retailer}): invalid redirect ({res['final_url'][:80]})"
                    )
                else:
                    summary["other_err"] += 1
                    broken.append(
                        f"⚠️ {prod['brand']} {prod['name']} {prod['shade']} ({retailer}): {st} (HTTP {res['http']})"
                    )

                rows.append(
                    {
                        "id": pid,
                        "brand": prod["brand"],
                        "name": prod["name"],
                        "shade": prod["shade"],
                        "retailer": retailer,
                        "url": url,
                        "http": res["http"],
                        "state": st,
                    }
                )

    summary["hidden_by_status"] = dict(hidden_by_status)
    audit_payload = {
        "checked_at": now.isoformat(timespec="seconds"),
        "mode": "verified_product_link_monitor_only",
        "prices_paused": True,
        "sku_count": len(products),
        "summary": summary,
        "broken": broken,
        "rows": rows,
    }
    AUDIT_FILE.write_text(json.dumps(audit_payload, ensure_ascii=False, indent=2), encoding="utf-8")

    print(
        f"✅ 점검 완료 | 상세검증 {summary['verified_product']}건 "
        f"(재고 {summary['in_stock']} / 품절 {summary['out_of_stock']} / 429 {summary['rate_limited']} / "
        f"404 {summary['http_404']} / 오리디렉션 {summary['invalid_redirect']}) | "
        f"검색링크 {summary['verified_search']}건 | 숨김유지 {summary['hidden_total']}건"
    )

    if (broken or force_notify) and not dry_run:
        lines = [
            "💄 [BeautyHelper 검증 상세 링크 상태 점검]",
            f"시각: {now.strftime('%Y-%m-%d %H:%M')} | SKU {len(products)}개 (실시간 가격 비교 중지 상태)",
            f"• 상세 링크 {summary['verified_product']}건: 정상재고 {summary['in_stock']} / 공식몰품절 {summary['out_of_stock']} / 429 {summary['rate_limited']} / 오류 {len(broken)}",
            f"• 검색 링크(로컬 스킴 검증): {summary['verified_search']}건 | 미검증·숨김 유지: {summary['hidden_total']}건",
        ]
        if broken:
            lines.append("\n[조치 필요 링크]")
            lines.extend(broken[:10])
        send_slack_alert("\n".join(lines))

    return summary


if __name__ == "__main__":
    is_dry = "--dry-run" in sys.argv or "--no-notify" in sys.argv
    is_force = "--notify" in sys.argv
    run_monitor(dry_run=is_dry, force_notify=is_force)
