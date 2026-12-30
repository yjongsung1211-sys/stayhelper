'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { WEDDINGHELPER_GUIDES } from '@/lib/weddinghelper-guides';
import ResultCardShareBar from '@/components/ResultCardShareBar';
import HelperSuiteMesh from '@/components/HelperSuiteMesh';

type WeddingStyle = 'elopement' | 'editorial' | 'ballroom' | 'destination';

const STYLES: { id: WeddingStyle; label: string; desc: string; shares: Record<string, number> }[] = [
  {
    id: 'elopement',
    label: 'Intimate Elopement',
    desc: 'Under 20 guests, focus on portrait memories',
    shares: { venue: 0.25, photo: 0.26, attire: 0.16, florals: 0.12, admin: 0.11, buffer: 0.10 },
  },
  {
    id: 'editorial',
    label: 'Modern Editorial',
    desc: 'Design-led dinner & timeless portraits',
    shares: { venue: 0.36, photo: 0.18, attire: 0.14, florals: 0.12, admin: 0.10, buffer: 0.10 },
  },
  {
    id: 'ballroom',
    label: 'Classic Ballroom',
    desc: 'Full reception, band & multi-course dining',
    shares: { venue: 0.44, photo: 0.12, attire: 0.11, florals: 0.12, admin: 0.11, buffer: 0.10 },
  },
  {
    id: 'destination',
    label: 'Destination Micro-Wedding',
    desc: 'Weekend getaway venue + guest experience',
    shares: { venue: 0.39, photo: 0.16, attire: 0.12, florals: 0.10, admin: 0.13, buffer: 0.10 },
  },
];

const CATEGORIES: { key: string; label: string; note: string }[] = [
  { key: 'venue', label: 'Venue & Catering', note: 'Space, food, beverages, service fee' },
  { key: 'photo', label: 'Photography & Pre-Wedding', note: 'Shoot coverage, portraits, album' },
  { key: 'attire', label: 'Attire & Beauty', note: 'Dress, suit, tailoring, hair & makeup' },
  { key: 'florals', label: 'Florals & Styling', note: 'Bouquets, tablescape, lighting' },
  { key: 'admin', label: 'Music, Officiant & Stationery', note: 'DJ/band, vows, invitations' },
  { key: 'buffer', label: '10% Contingency Buffer', note: 'Tips, weather backup, last-minute edits' },
];

const CHECKLIST = [
  { phase: '12 Months Out', task: 'Lock total budget ceiling and target guest range' },
  { phase: '10 Months Out', task: 'Tour shortlist venues and verify weather backup terms' },
  { phase: '9 Months Out', task: 'Preview pre-wedding portrait styles and book photographer' },
  { phase: '7 Months Out', task: 'Order wedding dress / suit allowing tailoring lead time' },
  { phase: '5 Months Out', task: 'Finalize florals, table palette, and lighting plan' },
  { phase: '3 Months Out', task: 'Mail invitations and confirm seating/dietary needs' },
  { phase: '1 Month Out', task: 'Complete final dress fitting and vendor day-of timeline' },
  { phase: '1 Week Out', task: 'Prepare vendor tip envelopes and confirm call times' },
];

function fmtUsd(v: number): string {
  return `$${Math.round(v).toLocaleString('en-US')}`;
}

export default function WeddingBudgetCalculator() {
  const [totalBudget, setTotalBudget] = useState<number>(28000);
  const [guests, setGuests] = useState<number>(60);
  const [style, setStyle] = useState<WeddingStyle>('editorial');
  const [photoPriority, setPhotoPriority] = useState<boolean>(false);
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const safeBudget = Math.max(5000, Math.min(120000, totalBudget));
  const safeGuests = Math.max(10, Math.min(300, guests));

  const allocation = useMemo(() => {
    const base = STYLES.find((s) => s.id === style) ?? STYLES[1];
    const shares = { ...base.shares };
    if (photoPriority) {
      shares.photo += 0.04;
      shares.venue = Math.max(0.20, shares.venue - 0.04);
    }
    return CATEGORIES.map((c) => ({
      ...c,
      pct: Math.round(shares[c.key] * 100),
      amount: safeBudget * shares[c.key],
    }));
  }, [safeBudget, style, photoPriority]);

  const doneCount = Object.values(checked).filter(Boolean).length;
  const pctDone = Math.round((doneCount / CHECKLIST.length) * 100);
  const relatedGuides = WEDDINGHELPER_GUIDES.slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/weddinghelper" className="text-sm font-bold tracking-tight text-[#0F172A] hover:opacity-75">
            &larr; WEDDINGHELPER
          </Link>
          <Link
            href="/weddinghelper"
            className="rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Free 12-Concept Preview &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 md:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Free Interactive Tool &middot; No Login Required
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] md:text-5xl md:leading-[1.12]">
            Wedding Budget &amp; Timeline Calculator
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
            Allocate every dollar across venue, photography, attire, florals, and a built-in 10%
            contingency buffer—plus track your 12-month planning checklist cleanly.
          </p>
        </div>

        <section className="mt-10 grid gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:grid-cols-2">
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold">
                <span className="uppercase tracking-wider text-slate-500">Total Wedding Budget</span>
                <span className="tabular-nums text-[#0F172A]">{fmtUsd(safeBudget)}</span>
              </div>
              <input
                type="range"
                min={5000}
                max={120000}
                step={1000}
                value={safeBudget}
                onChange={(e) => setTotalBudget(Number(e.target.value))}
                className="mt-2 w-full accent-[#0F172A]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold">
                <span className="uppercase tracking-wider text-slate-500">Guest Count</span>
                <span className="tabular-nums text-[#0F172A]">{safeGuests} guests</span>
              </div>
              <input
                type="range"
                min={10}
                max={300}
                step={5}
                value={safeGuests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-2 w-full accent-[#0F172A]"
              />
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
              <span>
                <strong className="block text-[#0F172A]">Editorial Photo Priority</strong>
                <span className="text-slate-500">Shift +4% from venue to photography &amp; portraits</span>
              </span>
              <input
                type="checkbox"
                checked={photoPriority}
                onChange={(e) => setPhotoPriority(e.target.checked)}
                className="h-4 w-4 accent-[#0F172A]"
              />
            </label>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Wedding Style</div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {STYLES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStyle(s.id)}
                  className={`rounded-xl border p-3 text-left transition ${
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
            <div className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
              <span className="text-slate-500">Estimated spend per guest:</span>{' '}
              <strong className="text-base tabular-nums text-[#0F172A]">{fmtUsd(safeBudget / safeGuests)}</strong>
            </div>
          </div>
        </section>

        <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-bold">
            Recommended Category Breakdown
          </div>
          <div className="divide-y divide-slate-200">
            {allocation.map((row) => (
              <div key={row.key} className="px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <span className="font-bold text-[#0F172A]">{row.label}</span>
                    <span className="ml-2 text-xs text-slate-500">{row.note}</span>
                  </div>
                  <div className="shrink-0 text-right tabular-nums">
                    <span className="font-bold text-[#0F172A]">{fmtUsd(row.amount)}</span>
                    <span className="ml-2 text-xs text-slate-400">{row.pct}%</span>
                  </div>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-[#0F172A]" style={{ width: `${row.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">12-Month Planning Checklist</h2>
            <span className="text-xs font-semibold tabular-nums text-slate-600">
              {doneCount} / {CHECKLIST.length} ({pctDone}%)
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-[#0F172A] transition-all" style={{ width: `${pctDone}%` }} />
          </div>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {CHECKLIST.map((item, idx) => (
              <label
                key={item.phase}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 text-xs transition hover:border-slate-400"
              >
                <input
                  type="checkbox"
                  checked={!!checked[idx]}
                  onChange={() => setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className="mt-0.5 h-4 w-4 accent-[#0F172A]"
                />
                <span>
                  <strong className="block text-[#0F172A]">{item.phase}</strong>
                  <span className={checked[idx] ? 'text-slate-400 line-through' : 'text-slate-600'}>{item.task}</span>
                </span>
              </label>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <ResultCardShareBar
            spec={{
              brand: 'WEDDINGHELPER',
              badge: STYLES.find((s) => s.id === style)?.label || 'WEDDING BUDGET',
              title: `${fmtUsd(safeBudget)} Plan · ${safeGuests} Guests`,
              subtitle: `Balanced allocation with 10% contingency buffer${photoPriority ? ' and editorial portrait priority.' : '.'}`,
              metrics: [
                { label: 'Total Budget', value: fmtUsd(safeBudget) },
                { label: 'Per Guest', value: fmtUsd(safeBudget / safeGuests) },
                { label: 'Checklist Progress', value: `${pctDone}%` },
                { label: 'Buffer (10%)', value: fmtUsd(safeBudget * 0.1) },
              ],
              footerUrl: 'https://www.weddinghelper.love/weddinghelper/budget-calculator',
              shareText: `Mapped our ${fmtUsd(safeBudget)} wedding budget for ${safeGuests} guests (${fmtUsd(safeBudget / safeGuests)}/guest) free on WeddingHelper:`,
              filename: `weddinghelper-budget-${safeGuests}-guests.png`,
            }}
          />
        </section>

        <section className="mt-12 border-t border-slate-200 pt-10">
          <h2 className="text-lg font-bold">Wedding Photo &amp; Planning Guides</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {relatedGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/weddinghelper/${g.slug}`}
                className="rounded-xl border border-slate-200 p-4 transition hover:border-[#0F172A]"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{g.category}</div>
                <div className="mt-1 text-sm font-bold text-[#0F172A]">{g.h1}</div>
              </Link>
            ))}
          </div>
        </section>

        <HelperSuiteMesh current="wedding" />
      </main>
    </div>
  );
}
