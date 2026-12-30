'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { SEOULHELPER_GUIDES } from '@/lib/seoulhelper-guides';
import ResultCardShareBar from '@/components/ResultCardShareBar';
import HelperSuiteMesh from '@/components/HelperSuiteMesh';

type StyleId = 'quiet' | 'beauty' | 'heritage' | 'balanced';
type PaceId = 'relaxed' | 'balanced';

interface DayPlan {
  day: number;
  title: string;
  area: string;
  morning: string;
  afternoon: string;
  evening: string;
  station: string;
  baseCostKrw: number;
}

const FX_KRW_PER_USD = 1400;

function estimateVatRefund(krw: number): number {
  if (krw < 15000) return 0;
  if (krw < 30000) return 1000;
  if (krw < 50000) return 2000;
  if (krw < 75000) return 3500;
  if (krw < 100000) return 5000;
  if (krw < 200000) return Math.round((krw * 0.068) / 500) * 500;
  return Math.round((krw * 0.075) / 1000) * 1000;
}

const PLANS: Record<StyleId, DayPlan[]> = {
  quiet: [
    {
      day: 1,
      title: 'Red-Brick Galleries & Namsan Tea',
      area: 'Hannam-dong',
      morning: 'Museum architecture & timed exhibition entry',
      afternoon: 'Independent knitwear ateliers & niche fragrance lanes',
      evening: 'Upper-floor tea lounge overlooking Namsan Mountain',
      station: 'Hangangjin Station (Line 6) Exit 3',
      baseCostKrw: 145000,
    },
    {
      day: 2,
      title: 'Stone Walls & Contemporary Craft',
      area: 'Bukchon · Samcheong-dong',
      morning: 'Quiet morning stroll along Samcheong-ro craft galleries',
      afternoon: 'Ceramic studios & renovated wooden hanok tea break',
      evening: 'Gyeongbokgung stone-wall dusk walk & calm bistro dinner',
      station: 'Anguk Station (Line 3) Exit 2',
      baseCostKrw: 115000,
    },
    {
      day: 3,
      title: 'Industrial Architecture & Roasteries',
      area: 'Seongsu-dong · Seoul Forest',
      morning: 'Seoul Forest park loop before midday café rush',
      afternoon: 'Converted brick warehouse concept stores & leather goods',
      evening: 'Minimalist Korean tasting menu or quiet wine bar',
      station: 'Seongsu Station (Line 2) Exit 3',
      baseCostKrw: 155000,
    },
    {
      day: 4,
      title: 'Private Head Spa & Flagship Wellness',
      area: 'Cheongdam · Apgujeong Rodeo',
      morning: 'Pre-booked scalp care & private skincare consultation',
      afternoon: 'Minimalist design showrooms & tea house stop',
      evening: 'Han River blue-hour walk at Banpo or Ttukseom',
      station: 'Apgujeong Rodeo Station (Suin-Bundang Line) Exit 5',
      baseCostKrw: 210000,
    },
    {
      day: 5,
      title: 'Hillside Views & Independent Bookshops',
      area: 'Haebangchon · Euljiro',
      morning: 'Brunch & hillside lanes near Namsan foothills',
      afternoon: 'Design stationery & sunlit coffee bar in Yeonnam/Euljiro',
      evening: 'Upper-floor listening bar or calm yakitori dinner',
      station: 'Noksapyeong Station (Line 6) Exit 2',
      baseCostKrw: 125000,
    },
  ],
  beauty: [
    {
      day: 1,
      title: 'Flagship Skincare & Tax-Free Basics',
      area: 'Myeongdong · Euljiro',
      morning: 'Compare core serum, sunscreen & cushion shades with passport ready',
      afternoon: 'Instant Tax Refund shopping route + coffee break',
      evening: 'Hidden 2F/3F Euljiro bistro & night alley walk',
      station: 'Euljiro 1-ga Station (Line 2) Exit 6',
      baseCostKrw: 165000,
    },
    {
      day: 2,
      title: 'Luxury Counters & Scalp Wellness',
      area: 'Cheongdam · Apgujeong Rodeo',
      morning: 'Morning head spa or skin studio session (book ahead)',
      afternoon: 'K-beauty flagship boutiques & perfume ateliers',
      evening: 'Garosu-gil minimalist cafés & dinner',
      station: 'Apgujeong Rodeo Station Exit 5',
      baseCostKrw: 225000,
    },
    {
      day: 3,
      title: 'Trend Pop-Ups & Shade Testing',
      area: 'Seongsu-dong',
      morning: 'Early pop-up queue check & limited travel-size sets',
      afternoon: 'Independent beauty labs & eyewear flagships',
      evening: 'Local bakery cafés & sunset stroll at Seoul Forest',
      station: 'Seongsu Station (Line 2) Exit 3',
      baseCostKrw: 140000,
    },
    {
      day: 4,
      title: 'Boutique Perfume & Fashion Loop',
      area: 'Hannam-dong',
      morning: 'Independent clothing showrooms & neutral wardrobe picks',
      afternoon: 'Niche scent testing & compact souvenir shopping',
      evening: 'Tea & skyline views toward Namsan',
      station: 'Hangangjin Station (Line 6) Exit 3',
      baseCostKrw: 150000,
    },
    {
      day: 5,
      title: 'Indie Design & Carry-On Refill',
      area: 'Hongdae · Yeonnam-dong',
      morning: 'Accessory boutiques & sheet-mask multipack restock',
      afternoon: 'Gyeongui Line Forest Park cafés & final tax-free top-up',
      evening: 'Airport Express check from Hongik Univ. Station',
      station: 'Hongik Univ. Station (Line 2/AREX) Exit 3',
      baseCostKrw: 115000,
    },
  ],
  heritage: [
    {
      day: 1,
      title: 'Royal Palaces & Hanok Lanes',
      area: 'Gyeongbokgung · Bukchon',
      morning: 'Gyeongbokgung gate walk (check palace closing day)',
      afternoon: 'Quiet Bukchon visitor-hour route & Samcheong-dong galleries',
      evening: 'Traditional omija or jujube tea inside a wooden hanok',
      station: 'Anguk Station (Line 3) Exit 1',
      baseCostKrw: 95000,
    },
    {
      day: 2,
      title: 'Hanok Courtyard Cafés & Craft Markets',
      area: 'Ikseon-dong · Insadong',
      morning: 'Insadong calligraphy paper, ceramics & tea tools',
      afternoon: 'Gwangjang Market classic lunch (mung bean pancake & kimbap)',
      evening: 'Early-evening lantern glow in Ikseon-dong alleys',
      station: 'Jongno 3-ga Station (Lines 1/3/5) Exit 4',
      baseCostKrw: 85000,
    },
    {
      day: 3,
      title: 'Stone Walls & Dusk Markets',
      area: 'Deoksugung · Tongin',
      morning: 'Deoksugung Doldam-gil stone-wall walk',
      afternoon: 'Tongin Market coin lunchbox & local bakeries',
      evening: 'Cheonggyecheon stream stroll & calm dinner',
      station: 'City Hall Station (Lines 1/2) Exit 1',
      baseCostKrw: 90000,
    },
    {
      day: 4,
      title: 'Architecture & Modern Korea',
      area: 'Hannam-dong · Yongsan',
      morning: 'National Museum of Korea highlights & garden pond',
      afternoon: 'Contemporary Korean crafts & café loop in Hannam',
      evening: 'Namsan golden-hour terrace views',
      station: 'Ichon Station (Line 4) Exit 2',
      baseCostKrw: 110000,
    },
    {
      day: 5,
      title: 'Hillside Tea & Local Bookstores',
      area: 'Seochon · Buam-dong',
      morning: 'Seochon alley bakeries & small printmaking shops',
      afternoon: 'Scenic bus ride to Buam-dong mountain galleries',
      evening: 'Farewell Korean dinner near Gwanghwamun',
      station: 'Gyeongbokgung Station (Line 3) Exit 2',
      baseCostKrw: 105000,
    },
  ],
  balanced: [
    {
      day: 1,
      title: 'Classic Seoul First Impressions',
      area: 'Gyeongbokgung · Samcheong · Ikseon',
      morning: 'Palace grounds & quiet Bukchon perimeter walk',
      afternoon: 'Samcheong-dong lunch & wooden hanok tea break',
      evening: 'Ikseon-dong alleys before 18:00 crowd peak',
      station: 'Anguk Station (Line 3) Exit 1',
      baseCostKrw: 115000,
    },
    {
      day: 2,
      title: 'Modern Design & Café Culture',
      area: 'Seongsu-dong · Hannam-dong',
      morning: 'Seoul Forest stroll & Seongsu brick-warehouse coffee',
      afternoon: 'Subway hop to Hannam-dong boutiques & museum lane',
      evening: 'Sunset tea view & relaxed bistro dinner',
      station: 'Seongsu Station Exit 3 → Hangangjin Exit 3',
      baseCostKrw: 150000,
    },
    {
      day: 3,
      title: 'Shopping, Markets & River Sunset',
      area: 'Myeongdong · Gwangjang · Han River',
      morning: 'Tax-free K-beauty essentials with passport in hand',
      afternoon: 'Gwangjang Market snack tasting & Euljiro cafés',
      evening: 'Han River park sunset & optional evening skyline walk',
      station: 'Jongno 5-ga Station (Line 1) Exit 8',
      baseCostKrw: 135000,
    },
    {
      day: 4,
      title: 'Wellness & Upscale South Bank',
      area: 'Cheongdam · COEX',
      morning: 'Pre-booked scalp spa or skin consultation',
      afternoon: 'Starfield Library stop & Garosu-gil browsing',
      evening: 'Banpo riverside stroll',
      station: 'Samseong Station (Line 2) Exit 6',
      baseCostKrw: 185000,
    },
    {
      day: 5,
      title: 'Creative Streets & Smooth Departure',
      area: 'Yeonnam-dong · Hongik Univ.',
      morning: 'Gyeongui Line Forest Park brunch & indie goods',
      afternoon: 'Souvenir pack-up & luggage locker check',
      evening: 'Direct AREX All-Stop train to Incheon Airport',
      station: 'Hongik Univ. Station (AREX) Exit 3',
      baseCostKrw: 110000,
    },
  ],
};

const STYLES: { id: StyleId; label: string; desc: string }[] = [
  { id: 'balanced', label: 'First-Timer Balanced', desc: 'Palaces, cafes, markets & shopping' },
  { id: 'quiet', label: 'Quiet Luxury & Design', desc: 'Galleries, boutiques, spas & calm lanes' },
  { id: 'beauty', label: 'K-Beauty & Shopping', desc: 'Flagships, scalp care & Tax Free' },
  { id: 'heritage', label: 'Heritage & Cafes', desc: 'Hanoks, traditional tea & local markets' },
];

export default function SeoulItineraryBuilder() {
  const [days, setDays] = useState<3 | 5>(3);
  const [style, setStyle] = useState<StyleId>('balanced');
  const [pace, setPace] = useState<PaceId>('relaxed');
  const [dailyShopKrw, setDailyShopKrw] = useState<number>(120000);
  const [copied, setCopied] = useState<boolean>(false);

  const selectedDays = useMemo(() => PLANS[style].slice(0, days), [style, days]);

  const totals = useMemo(() => {
    const baseTotal = selectedDays.reduce((acc, d) => acc + d.baseCostKrw, 0);
    const shoppingTotal = dailyShopKrw * days;
    const perDayRefund = estimateVatRefund(dailyShopKrw);
    const totalRefund = perDayRefund * days;
    const grandTotal = baseTotal + shoppingTotal;
    return {
      baseTotal,
      shoppingTotal,
      perDayRefund,
      totalRefund,
      grandTotal,
      grandUsd: grandTotal / FX_KRW_PER_USD,
    };
  }, [selectedDays, dailyShopKrw, days]);

  const handleCopy = async () => {
    const lines = [
      `SeoulHelper ${days}-Day Itinerary (${STYLES.find((s) => s.id === style)?.label} · ${pace})`,
      '',
      ...selectedDays.flatMap((d) => [
        `Day ${d.day}: ${d.title} [${d.area}]`,
        `- Station: ${d.station}`,
        `- Morning: ${d.morning}`,
        `- Afternoon: ${d.afternoon}`,
        ...(pace === 'balanced' ? [`- Evening: ${d.evening}`] : [`- Evening (optional slow finish): ${d.evening}`]),
        '',
      ]),
      `Est. Total Budget (incl. shopping): KRW ${totals.grandTotal.toLocaleString()} (~$${Math.round(totals.grandUsd).toLocaleString()})`,
      `Est. Instant Tax Refund (approx.): KRW ${totals.totalRefund.toLocaleString()}`,
      'Plan free at https://personalcolorhelper.com/seoulhelper/itinerary-builder',
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/seoulhelper" className="text-sm font-bold tracking-tight text-[#0F172A] hover:opacity-75">
            &larr; SEOULHELPER
          </Link>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            {copied ? 'Copied Itinerary!' : 'Copy Itinerary'}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10 md:py-14">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            FREE ROUTE &amp; BUDGET GENERATOR · NO LOGIN
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] md:text-5xl md:leading-[1.12]">
            Seoul 3-Day or 5-Day Free Itinerary &amp; Tax Refund Builder
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
            Pick your trip length, neighborhood vibe, and daily shopping budget to build a subway-ready Seoul route with automatic instant VAT refund estimates.
          </p>
        </div>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Trip Length</p>
              <div className="mt-2.5 flex gap-2">
                {([3, 5] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setDays(n)}
                    className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
                      days === n
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-400'
                    }`}
                  >
                    {n} Days
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Daily Pace</p>
              <div className="mt-2.5 flex gap-2">
                {(['relaxed', 'balanced'] as PaceId[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPace(p)}
                    className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-bold capitalize transition ${
                      pace === p
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-400'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="shop-budget" className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Daily Shopping
                </label>
                <span className="font-mono text-xs font-bold text-[#0F172A]">
                  ₩{dailyShopKrw.toLocaleString()}
                </span>
              </div>
              <input
                id="shop-budget"
                type="range"
                min={0}
                max={400000}
                step={15000}
                value={dailyShopKrw}
                onChange={(e) => setDailyShopKrw(Number(e.target.value))}
                className="mt-4 w-full accent-[#0F172A]"
              />
              <p className="mt-1 text-[11px] text-slate-500">
                Est. Tax Refund: ₩{totals.perDayRefund.toLocaleString()}/day
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Travel Style</p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {STYLES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStyle(s.id)}
                  className={`rounded-xl border px-3.5 py-3 text-left transition ${
                    style === s.id
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-400'
                  }`}
                >
                  <div className="text-xs font-bold">{s.label}</div>
                  <div className={`mt-0.5 text-[11px] ${style === s.id ? 'text-slate-300' : 'text-slate-500'}`}>
                    {s.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Budget strip */}
        <section className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-[11px] font-semibold uppercase text-slate-500">Food, Transit &amp; Cafés</p>
            <p className="mt-1 font-mono text-lg font-bold">₩{totals.baseTotal.toLocaleString()}</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-[11px] font-semibold uppercase text-slate-500">Shopping Total</p>
            <p className="mt-1 font-mono text-lg font-bold">₩{totals.shoppingTotal.toLocaleString()}</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-[11px] font-semibold uppercase text-slate-500">Est. Tax Refund</p>
            <p className="mt-1 font-mono text-lg font-bold text-[#0F172A]">₩{totals.totalRefund.toLocaleString()}</p>
          </div>
          <div className="rounded-xl border border-[#0F172A] bg-[#0F172A] p-4 text-white">
            <p className="text-[11px] font-semibold uppercase text-slate-300">Grand Total (Approx.)</p>
            <p className="mt-1 font-mono text-lg font-bold">${Math.round(totals.grandUsd).toLocaleString()} USD</p>
          </div>
        </section>

        {/* Day Cards */}
        <section className="mt-8 space-y-4">
          {selectedDays.map((d) => (
            <article key={d.day} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-slate-400">
                    DAY 0{d.day} · {d.area}
                  </span>
                  <h2 className="mt-1 text-xl font-bold text-[#0F172A]">{d.title}</h2>
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                  Est. ₩{d.baseCostKrw.toLocaleString()} / day (excl. shopping)
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-500">Start: {d.station}</p>
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                  <p className="text-[11px] font-bold uppercase text-slate-500">Morning</p>
                  <p className="mt-1 text-sm text-slate-700">{d.morning}</p>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                  <p className="text-[11px] font-bold uppercase text-slate-500">Afternoon</p>
                  <p className="mt-1 text-sm text-slate-700">{d.afternoon}</p>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                  <p className="text-[11px] font-bold uppercase text-slate-500">
                    {pace === 'relaxed' ? 'Optional Evening' : 'Evening'}
                  </p>
                  <p className="mt-1 text-sm text-slate-700">{d.evening}</p>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-10">
          <ResultCardShareBar
            spec={{
              brand: 'SEOULHELPER',
              badge: `${days}-DAY SEOUL ROUTE · ${pace.toUpperCase()}`,
              title: `${STYLES.find((s) => s.id === style)?.label || 'Seoul'} Itinerary`,
              subtitle: `Walking route with subway exits, daily spend planning, and instant VAT Tax-Free shopping refund math.`,
              metrics: [
                { label: 'Duration', value: `${days} Days` },
                { label: 'Est. Total (USD)', value: `$${Math.round(totals.grandUsd).toLocaleString('en-US')}` },
                { label: 'VAT Refund Est.', value: `₩${Math.round(totals.totalRefund).toLocaleString('en-US')}` },
                { label: 'Style', value: STYLES.find((s) => s.id === style)?.label.split(' ')[0] || 'Balanced' },
              ],
              footerUrl: 'https://personalcolorhelper.com/seoulhelper/itinerary-builder',
              shareText: `Generated my ${days}-day Seoul walking route (${STYLES.find((s) => s.id === style)?.label}) with est. ₩${Math.round(totals.totalRefund).toLocaleString('en-US')} VAT tax refund:`,
              filename: `seoulhelper-${days}day-${style}.png`,
            }}
          />
        </section>

        <section className="mt-12 border-t border-slate-200 pt-10">
          <h2 className="text-lg font-bold text-[#0F172A]">More Free Seoul Guides</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SEOULHELPER_GUIDES.slice(0, 6).map((g) => (
              <Link
                key={g.slug}
                href={`/seoulhelper/${g.slug}`}
                className="rounded-xl border border-slate-200 p-4 transition hover:border-[#0F172A]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{g.category}</p>
                <p className="mt-1 text-sm font-bold text-[#0F172A]">{g.h1}</p>
              </Link>
            ))}
          </div>
        </section>

        <HelperSuiteMesh current="seoul" />
      </main>
    </div>
  );
}
