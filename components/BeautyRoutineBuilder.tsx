'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import productsData from '@/data/beautyhelper_products.json';
import {
  BeautyProduct,
  getRetailerButtonLabel,
  getVisibleRetailerLinks,
} from '@/lib/beautyhelper';
import { BEAUTYHELPER_GUIDES } from '@/lib/beautyhelper-guides';
import ResultCardShareBar from '@/components/ResultCardShareBar';
import HelperSuiteMesh from '@/components/HelperSuiteMesh';

const PRODUCTS: BeautyProduct[] = productsData as BeautyProduct[];

type SkinType = 'dry' | 'oily' | 'combination' | 'sensitive';
type Goal = 'hydration' | 'barrier' | 'brightening' | 'pores';
type ActiveId = 'retinol' | 'acids' | 'vitc' | 'niacinamide' | 'centella' | 'peptides';
type SeasonFilter = 'All' | 'Spring Warm' | 'Summer Cool' | 'Autumn Warm' | 'Winter Cool';

const SKIN_TYPES: { id: SkinType; label: string; desc: string }[] = [
  { id: 'dry', label: 'Dry / Dehydrated', desc: 'Tightness, flaking, dull glow' },
  { id: 'oily', label: 'Oily / Blemish-Prone', desc: 'Excess shine, clogged pores' },
  { id: 'combination', label: 'Combination', desc: 'Oily T-zone, drier cheeks' },
  { id: 'sensitive', label: 'Sensitive / Redness', desc: 'Reacts easily to harsh actives' },
];

const GOALS: { id: Goal; label: string }[] = [
  { id: 'hydration', label: 'Glass Skin Hydration' },
  { id: 'barrier', label: 'Barrier Repair' },
  { id: 'brightening', label: 'Brightening / Dark Spots' },
  { id: 'pores', label: 'Pore & Texture Care' },
];

const ACTIVES: { id: ActiveId; label: string; hint: string }[] = [
  { id: 'retinol', label: 'Retinol / Retinal', hint: 'PM renewal' },
  { id: 'acids', label: 'AHA / BHA Acids', hint: 'Exfoliation' },
  { id: 'vitc', label: 'Pure Vitamin C (L-AA)', hint: 'AM antioxidant' },
  { id: 'niacinamide', label: 'Niacinamide', hint: 'Pore & tone balance' },
  { id: 'centella', label: 'Centella / Panthenol', hint: 'Soothing & repair' },
  { id: 'peptides', label: 'Peptides', hint: 'Firmness support' },
];

const SEASON_FILTERS: SeasonFilter[] = [
  'All',
  'Spring Warm',
  'Summer Cool',
  'Autumn Warm',
  'Winter Cool',
];

interface ConflictAlert {
  pair: string;
  severity: 'High' | 'Moderate';
  advice: string;
}

function detectConflicts(selected: ActiveId[], skin: SkinType): ConflictAlert[] {
  const has = (id: ActiveId) => selected.includes(id);
  const alerts: ConflictAlert[] = [];

  if (has('retinol') && has('acids')) {
    alerts.push({
      pair: 'Retinol / Retinal + AHA / BHA Acids',
      severity: 'High',
      advice:
        'Do not layer in the same night. Alternate evenings (e.g., acids Mon/Thu, retinol Tue/Fri) and use barrier cream on recovery nights.',
    });
  }
  if (has('retinol') && has('vitc')) {
    alerts.push({
      pair: 'Retinol / Retinal + Pure Vitamin C (L-AA)',
      severity: 'Moderate',
      advice:
        'Split across day and night: apply Vitamin C in the AM beneath SPF 50+, and reserve Retinol strictly for PM.',
    });
  }
  if (has('acids') && has('vitc')) {
    alerts.push({
      pair: 'AHA / BHA Acids + Pure Vitamin C (L-AA)',
      severity: 'Moderate',
      advice:
        'Combining low-pH acids and L-ascorbic acid raises stinging risk. Use Vitamin C in the AM and acids 1–2 nights per week in the PM.',
    });
  }
  if (skin === 'sensitive' && has('retinol') && has('acids') && !has('centella')) {
    alerts.push({
      pair: 'Sensitive Skin Tip',
      severity: 'Moderate',
      advice:
        'Consider adding Centella / Panthenol to buffer redness while using strong actives.',
    });
  }
  return alerts;
}

function buildRoutines(skin: SkinType, goal: Goal, actives: ActiveId[]) {
  const cleanserAm =
    skin === 'dry' || skin === 'sensitive'
      ? 'Lukewarm water rinse or milky low-pH gel cleanser'
      : 'Gentle amino-acid foaming cleanser (pH 5.5)';
  const toner =
    goal === 'hydration'
      ? 'Hydrating essence toner (hyaluronic acid or birch juice)'
      : goal === 'pores'
        ? 'PHA / green tea balancing toner pad'
        : 'Soothing panthenol / centella calming toner';
  const amSerum = actives.includes('vitc')
    ? 'Pure Vitamin C serum (AM antioxidant protection)'
    : actives.includes('niacinamide')
      ? 'Niacinamide 5% serum for balanced pores & clarity'
      : goal === 'brightening'
        ? 'Tranexamic acid or alpha-arbutin brightening serum'
        : 'Centella / hyaluronic acid hydration serum';
  const amCream =
    skin === 'oily'
      ? 'Lightweight gel-cream + broad-spectrum SPF 50+ PA++++'
      : 'Ceramide comfort moisturizer + broad-spectrum SPF 50+ PA++++';

  const pmCleanser =
    skin === 'dry' || skin === 'sensitive'
      ? 'Gentle balm cleanser + non-stripping cream wash'
      : 'Light cleansing oil + low-pH gel cleanser (double cleanse)';
  const pmTreatment = actives.includes('retinol')
    ? 'Low-dose Retinol / Retinal (2–3 nights/wk, pea-sized)'
    : actives.includes('acids')
      ? 'AHA / BHA exfoliating toner (1–2 nights/wk only)'
      : actives.includes('peptides')
        ? 'Peptide elasticity ampoule'
        : 'Niacinamide + soothing ampoule';
  const pmBarrier = actives.includes('centella') || goal === 'barrier'
    ? 'Centella + Panthenol cica recovery cream'
    : skin === 'oily'
      ? 'Oil-free soothing gel moisturizer'
      : 'Ceramide & squalane barrier cream';

  return {
    am: [
      { step: '01 · Cleanse', text: cleanserAm },
      { step: '02 · Prep', text: toner },
      { step: '03 · Treat', text: amSerum },
      { step: '04 · Seal & SPF', text: amCream },
    ],
    pm: [
      { step: '01 · Double Cleanse', text: pmCleanser },
      { step: '02 · Calm Base', text: 'Hydrating mist or panthenol toner (let skin dry if using retinoid)' },
      { step: '03 · Active', text: pmTreatment },
      { step: '04 · Lock In', text: pmBarrier },
    ],
  };
}

export default function BeautyRoutineBuilder() {
  const [skin, setSkin] = useState<SkinType>('combination');
  const [goal, setGoal] = useState<Goal>('hydration');
  const [seasonFilter, setSeasonFilter] = useState<SeasonFilter>('All');
  const [actives, setActives] = useState<ActiveId[]>(['vitc', 'niacinamide', 'centella']);

  const toggleActive = (id: ActiveId) => {
    setActives((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const conflicts = useMemo(() => detectConflicts(actives, skin), [actives, skin]);
  const routines = useMemo(() => buildRoutines(skin, goal, actives), [skin, goal, actives]);

  const curatedProducts = useMemo(() => {
    const filtered = PRODUCTS.filter((p) => {
      if (seasonFilter === 'All') return true;
      return p.season.toLowerCase().includes(seasonFilter.split(' ')[0].toLowerCase());
    });
    return filtered.slice(0, 6);
  }, [seasonFilter]);

  const relatedGuides = BEAUTYHELPER_GUIDES.slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <header className="border-b border-neutral-200 bg-white/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/beautyhelper" className="text-sm font-bold tracking-tight text-neutral-950">
            &larr; BEAUTYHELPER
          </Link>
          <Link
            href="/beautyhelper"
            className="rounded-full bg-neutral-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800"
          >
            All {PRODUCTS.length} K-Beauty Shades &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 md:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
            Free Interactive Tool &middot; No Login Required
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-neutral-950 md:text-5xl md:leading-[1.12]">
            K-Beauty Routine &amp; Ingredient Conflict Checker
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 md:text-base">
            Select your skin type, goal, and active ingredients to generate a balanced AM/PM
            routine, catch irritation-prone layering conflicts, and match personal-color makeup
            finishes from our {PRODUCTS.length} verified K-Beauty SKUs.
          </p>
        </div>

        <section className="mt-10 grid gap-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 md:grid-cols-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              1. Skin Type
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {SKIN_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSkin(item.id)}
                  className={`rounded-xl border p-3 text-left transition ${
                    skin === item.id
                      ? 'border-neutral-950 bg-neutral-950 text-white'
                      : 'border-neutral-200 bg-white text-neutral-950 hover:border-neutral-400'
                  }`}
                >
                  <div className="text-xs font-bold">{item.label}</div>
                  <div className={`mt-0.5 text-[11px] ${skin === item.id ? 'text-neutral-300' : 'text-neutral-500'}`}>
                    {item.desc}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-5 text-xs font-bold uppercase tracking-wider text-neutral-500">
              2. Primary Skin Goal
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    goal === g.id
                      ? 'border-neutral-950 bg-neutral-950 text-white'
                      : 'border-neutral-200 bg-white text-neutral-950 hover:border-neutral-400'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              3. Active Ingredients (Select all you use)
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {ACTIVES.map((a) => {
                const selected = actives.includes(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => toggleActive(a.id)}
                    className={`rounded-xl border p-3 text-left transition ${
                      selected
                        ? 'border-neutral-950 bg-neutral-950 text-white'
                        : 'border-neutral-200 bg-white text-neutral-950 hover:border-neutral-400'
                    }`}
                  >
                    <div className="text-xs font-bold">{a.label}</div>
                    <div className={`mt-0.5 text-[11px] ${selected ? 'text-neutral-300' : 'text-neutral-500'}`}>
                      {a.hint}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 text-xs font-bold uppercase tracking-wider text-neutral-500">
              4. Personal Color Season (Finish Shade Match)
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {SEASON_FILTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSeasonFilter(s)}
                  className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                    seasonFilter === s
                      ? 'border-neutral-950 bg-neutral-950 text-white'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Conflict Checker Output */}
        <section className="mt-8 rounded-2xl border border-neutral-200 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold">Ingredient Compatibility Check</h2>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                conflicts.length === 0
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-amber-50 text-amber-900 border border-amber-200'
              }`}
            >
              {conflicts.length === 0
                ? 'Conflict-Free Routine'
                : `${conflicts.length} Layering Caution${conflicts.length > 1 ? 's' : ''}`}
            </span>
          </div>

          {conflicts.length === 0 ? (
            <p className="mt-3 text-sm text-neutral-600">
              Your selected actives pair safely with low irritation risk. Always patch-test new
              products and wear SPF 50+ every morning.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {conflicts.map((c) => (
                <div
                  key={c.pair}
                  className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-neutral-950">{c.pair}</span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                      {c.severity} Risk
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">{c.advice}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* AM / PM Routine */}
        <section className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6">
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-500">
              Morning Routine (AM)
            </div>
            <div className="mt-4 divide-y divide-neutral-100">
              {routines.am.map((r) => (
                <div key={r.step} className="py-3">
                  <div className="text-xs font-bold text-neutral-950">{r.step}</div>
                  <div className="mt-1 text-xs leading-relaxed text-neutral-600">{r.text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-950 bg-neutral-950 p-6 text-white">
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-400">
              Evening Routine (PM)
            </div>
            <div className="mt-4 divide-y divide-neutral-800">
              {routines.pm.map((r) => (
                <div key={r.step} className="py-3">
                  <div className="text-xs font-bold text-white">{r.step}</div>
                  <div className="mt-1 text-xs leading-relaxed text-neutral-300">{r.text}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Curated K-Beauty SKUs */}
        <section className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold tracking-tight">
              Matched K-Beauty Picks ({seasonFilter})
            </h2>
            <Link
              href="/beautyhelper"
              className="rounded-full border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-950 transition hover:border-neutral-950"
            >
              View All {PRODUCTS.length} SKUs &rarr;
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {curatedProducts.map((p) => {
              const primaryLink = getVisibleRetailerLinks(p)[0];
              return (
                <div
                  key={p.id}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-neutral-300"
                        style={{ backgroundColor: p.swatchHex }}
                      />
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                        {p.brand}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-neutral-950">{p.name}</h3>
                    <p className="mt-1 text-xs text-neutral-500">
                      {p.shade} · {p.season}
                    </p>
                  </div>
                  <div className="mt-4">
                    {primaryLink ? (
                      <a
                        href={primaryLink.url as string}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-full bg-neutral-950 px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-neutral-800"
                      >
                        {getRetailerButtonLabel(primaryLink)} &rarr;
                      </a>
                    ) : (
                      <span className="text-[11px] text-neutral-400">Stock check pending</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-10">
          <ResultCardShareBar
            spec={{
              brand: 'BEAUTYHELPER',
              badge: `${skin.toUpperCase()} · ${goal.toUpperCase()}`,
              title: `K-Beauty Routine (${actives.length} Actives)`,
              subtitle:
                conflicts.length === 0
                  ? 'Zero high-risk layering conflicts detected across your AM/PM schedule.'
                  : `${conflicts.length} layering caution(s) flagged — alternating nights recommended.`,
              swatches: ['#FAF9F6', '#E5DDD5', '#D9A287', '#94A3B8', '#0F172A'],
              metrics: [
                { label: 'Skin Type', value: skin.charAt(0).toUpperCase() + skin.slice(1) },
                { label: 'Conflicts', value: `${conflicts.length} Flagged` },
                { label: 'AM / PM Steps', value: `${routines.am.length} / ${routines.pm.length}` },
                { label: 'Shade Filter', value: seasonFilter },
              ],
              footerUrl: 'https://personalcolorhelper.com/beautyhelper/routine-builder',
              shareText: `Built my free AM/PM K-Beauty routine on BeautyHelper (${skin} skin, ${conflicts.length} ingredient conflicts flagged). Check yours:`,
              filename: `beautyhelper-${skin}-routine.png`,
            }}
          />
        </section>

        <section className="mt-12 border-t border-neutral-200 pt-10">
          <h2 className="text-lg font-bold">More K-Beauty Guides</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {relatedGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/beautyhelper/${g.slug}`}
                className="rounded-xl border border-neutral-200 p-4 transition hover:border-neutral-950"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  {g.filterCategory || 'K-Beauty Guide'}
                </div>
                <div className="mt-1 text-sm font-bold text-neutral-950">{g.h1}</div>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-[11px] text-neutral-400">
            Educational skincare layering reference only—not medical or dermatological advice.
          </p>
        </section>

        <HelperSuiteMesh current="beauty" />
      </main>
    </div>
  );
}
