r"""
[2순위 #7] 인스타 릴스·개인 쇼츠용 '매일 아침 1장 기획팩' 자동 배달기 (비용 0원)
- 헌법 제3조 1항 준수: AI는 릴스를 임의 렌더링/업로드하지 않고, 대표님 촬영·편집용
  [트렌드 키워드 + 손실회피 55.7% 훅킹 카피 3안 + 검증 완료 BeautyHelper 앵커 + Aside 인스타 업로드 캡션]만 배달
- 매일 09:00 텔레그램(슬랙) 전송 + data/reels_morning_pack_latest.json 저장
- 주의: 실시간 가격 비교 중단 상태이므로 미검증 가격($)·할인율(%)·YesStyle 문구 생성 금지
"""
import sys
import json
from datetime import datetime
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", line_buffering=True)

ROOT = Path(r"c:\Users\Administrator\Desktop\프로젝트\1인기업대표")
BEAUTY_FILE = ROOT / "data" / "beautyhelper_products.json"
OUT_FILE = ROOT / "data" / "reels_morning_pack_latest.json"


def send_telegram(text: str):
    if str(ROOT) not in sys.path:
        sys.path.insert(0, str(ROOT))
    from scripts.slack_reporter import send_slack_report

    return send_slack_report("div3_marketing", text, title="아침 1장 릴스·쇼츠 기획팩")


def pick_verified_shade_anchors(n: int = 3):
    products = json.loads(BEAUTY_FILE.read_text(encoding="utf-8")) if BEAUTY_FILE.exists() else []
    anchors = []
    for p in products:
        verified_links = [
            link
            for link in p.get("links", [])
            if link.get("visible") and link.get("status") == "verified_product" and link.get("url")
        ]
        if not verified_links:
            continue
        in_stock_links = [link for link in verified_links if not link.get("availabilityNote")]
        chosen = in_stock_links[0] if in_stock_links else verified_links[0]
        anchors.append(
            {
                "id": p["id"],
                "brand": p["brand"],
                "name": p["name"],
                "shade": p["shade"],
                "season": p["season"],
                "subtone": p["subtone"],
                "retailer": chosen["retailer"],
                "url": chosen["url"],
                "availability_note": chosen.get("availabilityNote"),
                "_has_stock": bool(in_stock_links),
            }
        )
    anchors.sort(key=lambda x: (not x["_has_stock"], x["id"]))
    for item in anchors:
        item.pop("_has_stock", None)
    return anchors[:n]


def build_pack(send_tg: bool = True):
    now = datetime.now()
    top_skus = pick_verified_shade_anchors(3)
    lead = (
        top_skus[0]
        if top_skus
        else {
            "id": "fallback",
            "brand": "Rom&nd",
            "name": "Juicy Lasting Tint",
            "shade": "#25 Bare Grape",
            "season": "Summer Cool",
            "subtone": "Summer Cool Mute",
            "retailer": "BeautyHelper",
            "url": "https://personalcolorhelper.com/beautyhelper",
            "availability_note": None,
        }
    )

    hooks = [
        f"1) [손실회피형] {lead['brand']} {lead['shade']} 인기라고 샀다가 돈 버리는 이유 — 내 {lead['season']} 톤 안 맞으면 얼굴만 칙칙해집니다",
        f"2) [퍼스널컬러 직격형] {lead['season']}인데 아직도 립·섀도우 컬러 실패하는 이유 1가지",
        "3) [무료 툴 반전형] 서울 퍼스널컬러 진단 대신 12톤 K-뷰티 쉐이드 파인더 무료로 매칭하는 법",
    ]
    ig_caption = (
        f"Stop buying trending K-Beauty shades that clash with your undertone.\n\n"
        f"Today's verified 12-season match: {lead['brand']} {lead['name']} ({lead['shade']} · {lead['season']})\n"
        f"• Curated for {lead['subtone']} undertones · Verified product link via {lead['retailer']}\n\n"
        f"100% Free 12-season K-Beauty Shade Finder (link in bio):\n"
        f"personalcolorhelper.com/beautyhelper\n\n"
        f"#KBeauty #PersonalColor #KoreanMakeup #Romand #Dasique #ColorAnalysis #BeautyHelper"
    )

    pack = {
        "date": now.strftime("%Y-%m-%d"),
        "generated_at": now.isoformat(timespec="seconds"),
        "trend_keywords": [
            "K-Beauty 12-Season Shade Finder",
            "Seoul Personal Color Undertone",
            "Seoul Glass Skin",
            "Free Korean Shadowing",
        ],
        "hooks_kr": hooks,
        "top_anchor_skus": top_skus,
        "aside_instagram_caption": ig_caption,
        "cta_links": {
            "beautyhelper": "https://personalcolorhelper.com/beautyhelper",
            "loopshadow": "https://personalcolorhelper.com/loopshadow",
            "stylinghelper": "https://stylinghelper.com",
        },
    }
    OUT_FILE.write_text(json.dumps(pack, ensure_ascii=False, indent=2), encoding="utf-8")

    lines = [
        f"🎬 [대표님 릴스·쇼츠 아침 1장 기획팩 | {pack['date']}]",
        "\n🔥 오늘의 손실회피 훅킹 카피 3안:",
        *hooks,
        "\n💎 검증 완료 12톤 쉐이드 TOP 3 앵커 아이템 (BeautyHelper):",
    ]
    for s in top_skus:
        note = f" ({s['availability_note']})" if s.get("availability_note") else ""
        lines.append(
            f"• {s['brand']} {s['name']} ({s['shade']} · {s['season']}) | {s['retailer']}{note}: {s['url']}"
        )
    lines.append("\n📲 인스타 업로드용 영문 캡션 저장 완료: data/reels_morning_pack_latest.json")
    lines.append("👉 영상 파일만 지정해 주시면 Aside 인스타 프로필로 바로 업로드 지원해드립니다.")

    report = "\n".join(lines)
    print(report)
    if send_tg:
        send_telegram(report)
    return pack


if __name__ == "__main__":
    build_pack(send_tg="--no-telegram" not in sys.argv)
