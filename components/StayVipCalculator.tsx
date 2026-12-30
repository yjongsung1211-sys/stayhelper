'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { STAYHELPER_GUIDES } from '@/lib/stayhelper-guides';
import ResultCardShareBar from '@/components/ResultCardShareBar';
import HelperSuiteMesh from '@/components/HelperSuiteMesh';

const FORA_INTAKE_URL = 'https://secure.foratravel.com/intake/VXwROA88te';

type PromoType = 'none' | '3for2' | '4for3' | '5for4';

const PROMO_OPTIONS: { id: PromoType; label: string; desc: string }[] = [
  { id: 'none', label: 'No Free Night Promo', desc: 'Standard flexible rate + VIP perks' },
  { id: '3for2', label: 'Stay 3, Pay 2', desc: '1 free night per 3-night block' },
  { id: '4for3', label: 'Stay 4, Pay 3', desc: '1 free night per 4-night block' },
  { id: '5for4', label: 'Stay 5, Pay 4', desc: '1 free night per 5-night block' },
];

function computeFreeNights(nights: number, promo: PromoType): number {
  if (promo === '3for2') return Math.floor(nights / 3);
  if (promo === '4for3') return Math.floor(nights / 4);
  if (promo === '5for4') return Math.floor(nights / 5);
  return 0;
}

function fmtUsd(value: number): string {
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

export default function StayVipCalculator() {
  const [nightlyRate, setNightlyRate] = useState<number>(650);
  const [nights, setNights] = useState<number>(4);
  const [promo, setPromo] = useState<PromoType>('4for3');
  const [breakfastPerDay, setBreakfastPerDay] = useState<number>(90);
  const [propertyCredit, setPropertyCredit] = useState<number>(100);
  const [includeUpgrade, setIncludeUpgrade] = useState<boolean>(false);
  const [upgradePerNight, setUpgradePerNight] = useState<number>(120);

  const calc = useMemo(() => {
    const safeRate = Math.max(100, nightlyRate);
    const safeNights = Math.max(1, Math.min(14, nights));
    const otaTotal = safeRate * safeNights;
    const freeNights = computeFreeNights(safeNights, promo);
    const freeNightValue = freeNights * safeRate;
    const breakfastValue = Math.max(0, breakfastPerDay) * safeNights;
    const creditValue = Math.max(0, propertyCredit);
    const upgradeValue = includeUpgrade ? Math.max(0, upgradePerNight) * safeNights : 0;

    const totalPerkValue = freeNightValue + breakfastValue + creditValue + upgradeValue;
    const vipPayable = Math.max(0, otaTotal - freeNightValue);
    const effectiveTotal = Math.max(0, otaTotal - totalPerkValue);
    const effectivePerNight = effectiveTotal / safeNights;
    const savingsPct = otaTotal > 0 ? Math.min(95, (totalPerkValue / otaTotal) * 100) : 0;

    return {
      safeNights,
      otaTotal,
      freeNights,
      freeNightValue,
      breakfastValue,
      creditValue,
      upgradeValue,
      totalPerkValue,
      vipPayable,
      effectiveTotal,
      effectivePerNight,
      savingsPct,
    };
  }, [nightlyRate, nights, promo, breakfastPerDay, propertyCredit, includeUpgrade, upgradePerNight]);

  const featuredGuides = STAYHELPER_GUIDES.slice(0, 6);

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/stayhelper" className="text-sm font-bold tracking-tight text-[#0F172A] hover:opacity-75">
            &larr; STAYHELPER
          </Link>
          <a
            href={FORA_INTAKE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Check Eligible Dates &#8599;
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10 md:py-14">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            FREE INTERACTIVE TOOL · ZERO LOGIN
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] md:text-5xl md:leading-[1.12]">
            Fora VIP Hotel Perks vs. Standard OTA Value Calculator
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
            Compare what you actually keep when booking the same flexible official rate with complimentary breakfast, property credit, and eligible free-night promotions—versus booking room-only on a standard OTA.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls */}
          <section className="space-y-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="nightly-rate" className="text-sm font-bold text-[#0F172A]">
                  Flexible Nightly Rate (USD)
                </label>
                <span className="font-mono text-sm font-bold text-[#0F172A]">
                  {fmtUsd(nightlyRate)} / night
                </span>
              </div>
              <input
                id="nightly-rate"
                type="range"
                min={250}
                max={3500}
                step={25}
                value={nightlyRate}
                onChange={(e) => setNightlyRate(Number(e.target.value))}
                className="mt-3 w-full accent-[#0F172A]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                <span>$250</span>
                <span>$1,000</span>
                <span>$2,000</span>
                <span>$3,500</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="nights-slider" className="text-sm font-bold text-[#0F172A]">
                  Length of Stay
                </label>
                <span className="font-mono text-sm font-bold text-[#0F172A]">
                  {calc.safeNights} {calc.safeNights === 1 ? 'night' : 'nights'}
                </span>
              </div>
              <input
                id="nights-slider"
                type="range"
                min={1}
                max={14}
                step={1}
                value={nights}
                onChange={(e) => setNights(Number(e.target.value))}
                className="mt-3 w-full accent-[#0F172A]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                <span>1N</span>
                <span>4N</span>
                <span>7N</span>
                <span>14N</span>
              </div>
            </div>

            <div>
              <p className="text-sm font-bold text-[#0F172A]">Eligible Free-Night Promotion</p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {PROMO_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPromo(opt.id)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition ${
                      promo === opt.id
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-400'
                    }`}
                  >
                    <div className="text-xs font-bold">{opt.label}</div>
                    <div className={`mt-0.5 text-[11px] ${promo === opt.id ? 'text-slate-300' : 'text-slate-500'}`}>
                      {opt.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <label htmlFor="breakfast-val" className="block text-xs font-bold text-slate-700">
                  Daily Breakfast for 2 (USD)
                </label>
                <input
                  id="breakfast-val"
                  type="number"
                  min={0}
                  max={400}
                  step={10}
                  value={breakfastPerDay}
                  onChange={(e) => setBreakfastPerDay(Number(e.target.value) || 0)}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-[#0F172A]"
                />
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <label htmlFor="credit-val" className="block text-xs font-bold text-slate-700">
                  Property Dining/Spa Credit (USD)
                </label>
                <input
                  id="credit-val"
                  type="number"
                  min={0}
                  max={1000}
                  step={25}
                  value={propertyCredit}
                  onChange={(e) => setPropertyCredit(Number(e.target.value) || 0)}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-[#0F172A]"
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <div>
                  <span className="block text-xs font-bold text-[#0F172A]">
                    Include Estimated Room Upgrade (Subject to Availability)
                  </span>
                  <span className="block text-[11px] text-slate-500">
                    Optional estimate—upgrades are confirmed at check-in, not guaranteed.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={includeUpgrade}
                  onChange={(e) => setIncludeUpgrade(e.target.checked)}
                  className="h-4 w-4 accent-[#0F172A]"
                />
              </label>
              {includeUpgrade && (
                <div className="mt-3 flex items-center gap-3">
                  <label htmlFor="upgrade-val" className="text-xs font-semibold text-slate-600">
                    Est. value/night:
                  </label>
                  <input
                    id="upgrade-val"
                    type="number"
                    min={0}
                    max={1000}
                    step={20}
                    value={upgradePerNight}
                    onChange={(e) => setUpgradePerNight(Number(e.target.value) || 0)}
                    className="w-28 rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm font-semibold"
                  />
                </div>
              )}
            </div>
          </section>

          {/* Summary Card */}
          <aside className="flex flex-col justify-between rounded-2xl border border-[#0F172A] bg-[#0F172A] p-6 text-white lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
                ESTIMATED VALUE BREAKDOWN
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-3.5">
                  <p className="text-[11px] text-slate-400">Standard OTA Total</p>
                  <p className="mt-1 font-mono text-xl font-bold text-slate-200">
                    {fmtUsd(calc.otaTotal)}
                  </p>
                </div>
                <div className="rounded-xl border border-white/20 bg-white/10 p-3.5">
                  <p className="text-[11px] text-slate-200">Effective VIP Value</p>
                  <p className="mt-1 font-mono text-xl font-bold text-white">
                    {fmtUsd(calc.effectiveTotal)}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-white p-4 text-[#0F172A]">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Total Estimated Savings
                  </span>
                  <span className="rounded-full bg-[#0F172A] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {calc.savingsPct.toFixed(1)}%
                  </span>
                </div>
                <p className="mt-1 font-mono text-3xl font-bold">{fmtUsd(calc.totalPerkValue)}</p>
                <p className="mt-1 text-xs text-slate-600">
                  Effective rate: <strong>{fmtUsd(calc.effectivePerNight)}</strong> / night
                  {calc.freeNights > 0 && ` (invoice payable: ${fmtUsd(calc.vipPayable)})`}
                </p>
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-slate-700 pt-4 text-xs">
                <div className="flex justify-between">
                  <dt className="text-slate-300">
                    Free Nights ({calc.freeNights}N applied)
                  </dt>
                  <dd className="font-mono font-semibold text-white">
                    {fmtUsd(calc.freeNightValue)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-300">
                    Breakfast for 2 ({calc.safeNights} days)
                  </dt>
                  <dd className="font-mono font-semibold text-white">
                    {fmtUsd(calc.breakfastValue)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-300">Property Dining/Spa Credit</dt>
                  <dd className="font-mono font-semibold text-white">
                    {fmtUsd(calc.creditValue)}
                  </dd>
                </div>
                {includeUpgrade && (
                  <div className="flex justify-between">
                    <dt className="text-slate-300">Room Upgrade Estimate</dt>
                    <dd className="font-mono font-semibold text-white">
                      {fmtUsd(calc.upgradeValue)}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href={FORA_INTAKE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-bold text-[#0F172A] transition hover:bg-slate-100"
              >
                Request Exact Rate &amp; Perks Check &#8599;
              </a>
              <p className="text-[11px] leading-relaxed text-slate-400">
                Transparency notice: Figures are illustrative estimates only. Eligible dates, free-night offers, breakfast inclusions, and upgrades vary by property and booking terms. StayHelper earns accredited travel advisor commissions via Fora Travel at no extra cost above official flexible rates.
              </p>
            </div>
          </aside>
        </div>

        <section className="mt-10">
          <ResultCardShareBar
            spec={{
              brand: 'STAYHELPER',
              badge: PROMO_OPTIONS.find((p) => p.id === promo)?.label || 'VIP PERKS ESTIMATE',
              title: `${fmtUsd(calc.totalPerkValue)} Added VIP Value`,
              subtitle: `Comparing flexible official rates with VIP perks across ${calc.safeNights} nights at ${fmtUsd(nightlyRate)}/night.`,
              metrics: [
                { label: 'Added Value', value: fmtUsd(calc.totalPerkValue) },
                { label: 'Effective / Night', value: fmtUsd(calc.effectivePerNight) },
                { label: 'Savings Ratio', value: `${Math.round(calc.savingsPct)}%` },
                { label: 'Free Nights', value: `${calc.freeNights} Night(s)` },
              ],
              footerUrl: 'https://www.thestayhelper.com/stayhelper/vip-value-calculator',
              shareText: `Estimated ${fmtUsd(calc.totalPerkValue)} in luxury hotel VIP perks & free-night value (${Math.round(calc.savingsPct)}% savings ratio) on StayHelper:`,
              filename: `stayhelper-vip-value-${calc.safeNights}n.png`,
            }}
          />
        </section>

        <section className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="text-lg font-bold text-[#0F172A]">Explore Curated Destination Guides</h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/stayhelper/${g.slug}`}
                className="rounded-xl border border-slate-200 p-4 transition hover:border-[#0F172A]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {g.category}
                </p>
                <p className="mt-1 text-sm font-bold text-[#0F172A]">{g.h1}</p>
              </Link>
            ))}
          </div>
        </section>

        <HelperSuiteMesh current="stay" />
      </main>
    </div>
  );
}
