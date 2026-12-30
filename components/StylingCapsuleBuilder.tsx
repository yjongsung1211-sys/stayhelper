'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { STYLINGHELPER_GUIDES } from '@/lib/stylinghelper-guides';
import ResultCardShareBar from '@/components/ResultCardShareBar';
import HelperSuiteMesh from '@/components/HelperSuiteMesh';

type Lifestyle = 'office' | 'quiet_luxury' | 'weekend' | 'travel';
type Season = 'ss' | 'fw';
type Palette = 'warm_neutrals' | 'cool_mono' | 'earth_tones';
type BudgetKey = 'smart' | 'mid' | 'investment';

const LIFESTYLES: { id: Lifestyle; label: string; desc: string }[] = [
  { id: 'office', label: 'Work / Smart Office', desc: 'Polished tailoring & knitwear' },
  { id: 'quiet_luxury', label: 'Quiet Luxury Minimal', desc: 'Clean silhouettes & tonal layers' },
  { id: 'weekend', label: 'Weekend Casual', desc: 'Relaxed denim, knits & sneakers' },
  { id: 'travel', label: 'Carry-On Travel', desc: 'Wrinkle-resistant mix-and-match' },
];

const PALETTES: { id: Palette; label: string; swatches: string[] }[] = [
  { id: 'warm_neutrals', label: 'Warm Neutrals', swatches: ['#F5EFE6', '#C8B094', '#6E513A', '#1F1B18'] },
  { id: 'cool_mono', label: 'Cool Monochrome', swatches: ['#FFFFFF', '#CBD5E1', '#475569', '#0F172A'] },
  { id: 'earth_tones', label: 'Earth Tones', swatches: ['#EDE6D6', '#8E9775', '#6B4F3A', '#2B2B28'] },
];

const BUDGETS: { id: BudgetKey; label: string; total: number }[] = [
  { id: 'smart', label: 'Smart ($600)', total: 600 },
  { id: 'mid', label: 'Mid-Luxury ($1,800)', total: 1800 },
  { id: 'investment', label: 'Investment ($4,500)', total: 4500 },
];

interface CapsuleItem {
  category: 'Top' | 'Bottom' | 'Outerwear' | 'Shoes' | 'Bag / Acc';
  name: string;
  weight: number;
}

function buildItems(lifestyle: Lifestyle, season: Season, palette: Palette): CapsuleItem[] {
  const colorLead =
    palette === 'warm_neutrals' ? 'Ivory / Camel' : palette === 'cool_mono' ? 'Crisp White / Charcoal' : 'Ecru / Olive';
  const isFW = season === 'fw';

  const top3 =
    lifestyle === 'office'
      ? ['Crisp Poplin Shirt', 'Fine Merino Crewneck', 'Silk-Blend Shell Top']
      : lifestyle === 'travel'
        ? ['Wrinkle-Free Tee', 'Breathable Button-Down', isFW ? 'Merino Layering Knit' : 'Linen-Blend Shirt']
        : ['Heavyweight Cotton Tee', isFW ? 'Cashmere Crewneck' : 'Relaxed Rib Tank', 'Minimal Oxford Shirt'];

  const bottom3 =
    lifestyle === 'office'
      ? ['Wide-Leg Tailored Trousers', 'Straight Ankle Slacks', 'Midi Column Skirt']
      : lifestyle === 'weekend'
        ? ['Straight Selvedge Denim', 'Relaxed Pleated Chinos', isFW ? 'Wool Drawstring Pants' : 'Tailored Linen Shorts']
        : ['Pleated Tailored Trousers', 'Clean Straight Denim', 'Relaxed Knit/Bias Skirt'];

  const outer2 = isFW
    ? ['Single-Breasted Wool Coat', 'Structured Tailored Blazer']
    : ['Classic Cotton Trench Coat', 'Unstructured Linen Blazer'];

  const shoes2 =
    lifestyle === 'travel'
      ? ['Minimal Leather Sneakers', 'Soft Almond Loafers']
      : isFW
        ? ['Clean Leather Loafers', 'Low-Heel Ankle Boots']
        : ['Minimal Leather Sneakers', 'Strappy / Ballet Flats'];

  const acc2 =
    lifestyle === 'quiet_luxury'
      ? ['Structured Leather Tote', 'Slim Buckle Leather Belt']
      : ['Everyday Crossbody / Tote', 'Minimal Watch / Sunglasses'];

  return [
    ...top3.map((n, i) => ({ category: 'Top' as const, name: `${colorLead.split(' / ')[i % 2]} ${n}`, weight: 0.055 })),
    ...bottom3.map((n) => ({ category: 'Bottom' as const, name: n, weight: 0.08 })),
    ...outer2.map((n) => ({ category: 'Outerwear' as const, name: n, weight: 0.165 })),
    ...shoes2.map((n) => ({ category: 'Shoes' as const, name: n, weight: 0.095 })),
    ...acc2.map((n) => ({ category: 'Bag / Acc' as const, name: n, weight: 0.08 })),
  ];
}

function fmtUsd(v: number): string {
  return `$${Math.round(v).toLocaleString('en-US')}`;
}

export default function StylingCapsuleBuilder() {
  const [lifestyle, setLifestyle] = useState<Lifestyle>('quiet_luxury');
  const [season, setSeason] = useState<Season>('fw');
  const [palette, setPalette] = useState<Palette>('warm_neutrals');
  const [budgetKey, setBudgetKey] = useState<BudgetKey>('mid');

  const budgetTotal = BUDGETS.find((b) => b.id === budgetKey)?.total ?? 1800;

  const { items, sumWeight, costPerWear } = useMemo(() => {
    const list = buildItems(lifestyle, season, palette);
    const totalW = list.reduce((acc, x) => acc + x.weight, 0);
    return {
      items: list,
      sumWeight: totalW,
      costPerWear: budgetTotal / 90,
    };
  }, [lifestyle, season, palette, budgetTotal]);

  const relatedGuides = STYLINGHELPER_GUIDES.slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/stylinghelper" className="text-sm font-bold tracking-tight text-[#0F172A] hover:opacity-75">
            &larr; STYLINGHELPER
          </Link>
          <Link
            href="/stylinghelper"
            className="rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Browse Lookbooks &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 md:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Free Interactive Tool &middot; No Login Required
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] md:text-5xl md:leading-[1.12]">
            12-Piece Capsule Wardrobe Builder
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
            Build a cohesive 12-item wardrobe calibrated to your lifestyle, season, color story, and
            budget—unlocking 18+ to 27+ coordinated outfits with zero guesswork.
          </p>
        </div>

        <section className="mt-10 grid gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:grid-cols-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Lifestyle</div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {LIFESTYLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLifestyle(item.id)}
                  className={`rounded-xl border p-3 text-left transition ${
                    lifestyle === item.id
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-400'
                  }`}
                >
                  <div className="text-xs font-bold">{item.label}</div>
                  <div className={`mt-0.5 text-[11px] ${lifestyle === item.id ? 'text-slate-300' : 'text-slate-500'}`}>
                    {item.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Season</div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'ss', label: 'Spring / Summer' },
                    { id: 'fw', label: 'Fall / Winter' },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSeason(s.id)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      season === s.id
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-400'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Color Palette</div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {PALETTES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPalette(p.id)}
                    className={`rounded-xl border p-2.5 text-left transition ${
                      palette === p.id
                        ? 'border-[#0F172A] bg-white ring-1 ring-[#0F172A]'
                        : 'border-slate-200 bg-white hover:border-slate-400'
                    }`}
                  >
                    <div className="flex gap-1">
                      {p.swatches.map((hex) => (
                        <span key={hex} className="h-3.5 w-3.5 rounded-full border border-slate-200" style={{ backgroundColor: hex }} />
                      ))}
                    </div>
                    <div className="mt-1.5 text-[11px] font-semibold text-[#0F172A]">{p.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Budget Tier</div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {BUDGETS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBudgetKey(b.id)}
                    className={`rounded-xl border px-2 py-2.5 text-[11px] font-semibold transition ${
                      budgetKey === b.id
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-400'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Target Budget</div>
            <div className="mt-1 text-3xl font-bold tracking-tight">{fmtUsd(budgetTotal)}</div>
            <div className="mt-1 text-xs text-slate-500">12 balanced core pieces</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Outfit Combinations</div>
            <div className="mt-1 text-3xl font-bold tracking-tight">18–27+ Looks</div>
            <div className="mt-1 text-xs text-slate-500">3 tops × 3 bottoms × 2 layers</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Est. Cost Per Wear</div>
            <div className="mt-1 text-3xl font-bold tracking-tight">{fmtUsd(costPerWear)}</div>
            <div className="mt-1 text-xs text-slate-500">Across 90 daily wears</div>
          </div>
        </section>

        <section className="mt-10 overflow-hidden rounded-2xl border border-slate-200">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-bold">
            Your 12-Piece Allocation Blueprint
          </div>
          <div className="divide-y divide-slate-200">
            {items.map((item, idx) => {
              const alloc = (item.weight / sumWeight) * budgetTotal;
              return (
                <div key={`${item.category}-${idx}`} className="flex items-center justify-between px-5 py-3.5 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-20 shrink-0 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      {item.category}
                    </span>
                    <span className="font-medium text-[#0F172A]">{item.name}</span>
                  </div>
                  <span className="shrink-0 font-bold tabular-nums text-[#0F172A]">{fmtUsd(alloc)}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-10">
          <ResultCardShareBar
            spec={{
              brand: 'STYLINGHELPER',
              badge: season === 'fw' ? 'FALL / WINTER CAPSULE' : 'SPRING / SUMMER CAPSULE',
              title: `${LIFESTYLES.find((l) => l.id === lifestyle)?.label || 'Quiet Luxury'} 12-Piece Edit`,
              subtitle: `Curated ${PALETTES.find((p) => p.id === palette)?.label || 'Neutral'} palette engineered for cohesive daily outfits.`,
              swatches: PALETTES.find((p) => p.id === palette)?.swatches || ['#F5EFE6', '#C8B094', '#6E513A', '#1F1B18'],
              metrics: [
                { label: 'Core Pieces', value: `${items.length} Items` },
                { label: 'Total Budget', value: fmtUsd(budgetTotal) },
                { label: 'Est. Cost / Wear', value: `${fmtUsd(costPerWear)}` },
                { label: 'Palette', value: PALETTES.find((p) => p.id === palette)?.label || 'Neutral' },
              ],
              footerUrl: 'https://www.stylinghelper.com/stylinghelper/capsule-builder',
              shareText: `My 12-piece ${LIFESTYLES.find((l) => l.id === lifestyle)?.label} capsule wardrobe (${fmtUsd(budgetTotal)}, est. ${fmtUsd(costPerWear)}/wear) via StylingHelper:`,
              filename: `stylinghelper-capsule-${lifestyle}-${season}.png`,
            }}
          />
        </section>

        <section className="mt-12 border-t border-slate-200 pt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Related Styling Guides</h2>
            <Link
              href="/stylinghelper"
              className="rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
            >
              Shop Curated Lookbooks &rarr;
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {relatedGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/stylinghelper/${g.slug}`}
                className="rounded-xl border border-slate-200 p-4 transition hover:border-[#0F172A]"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{g.category}</div>
                <div className="mt-1 text-sm font-bold text-[#0F172A]">{g.h1}</div>
              </Link>
            ))}
          </div>
        </section>

        <HelperSuiteMesh current="styling" />
      </main>
    </div>
  );
}
