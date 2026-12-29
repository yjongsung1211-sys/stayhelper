'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

interface CityCost {
  city: string;
  region: 'Europe' | 'Asia' | 'North America';
  halfDayUsd: number;
  fullDayUsd: number;
  permitUsd: number;
  bestSeason: string;
  crowd: 'Low' | 'Moderate' | 'High';
  guideSlug?: string;
}

const CITIES: CityCost[] = [
  { city: 'Lake Como', region: 'Europe', halfDayUsd: 2600, fullDayUsd: 5200, permitUsd: 1200, bestSeason: 'May–Jun, Sep', crowd: 'High', guideSlug: 'lake-como-wedding-photo-guide' },
  { city: 'Amalfi Coast', region: 'Europe', halfDayUsd: 2400, fullDayUsd: 4800, permitUsd: 800, bestSeason: 'May, Sep–Oct', crowd: 'High', guideSlug: 'amalfi-coast-elopement-photos' },
  { city: 'Paris', region: 'Europe', halfDayUsd: 1400, fullDayUsd: 3200, permitUsd: 0, bestSeason: 'Apr–Jun, Oct', crowd: 'High', guideSlug: 'paris-wedding-photo-guide' },
  { city: 'Tuscany', region: 'Europe', halfDayUsd: 2100, fullDayUsd: 4300, permitUsd: 900, bestSeason: 'May–Jun, Sep–Oct', crowd: 'Moderate', guideSlug: 'tuscany-villa-wedding-photo-guide' },
  { city: 'Provence', region: 'Europe', halfDayUsd: 1950, fullDayUsd: 3900, permitUsd: 700, bestSeason: 'Jun–Jul, Sep', crowd: 'Low', guideSlug: 'provence-chateau-wedding-photo-guide' },
  { city: 'Santorini', region: 'Europe', halfDayUsd: 1650, fullDayUsd: 3400, permitUsd: 600, bestSeason: 'Apr–May, Oct', crowd: 'High', guideSlug: 'santorini-wedding-photo-guide' },
  { city: 'Swiss Alps', region: 'Europe', halfDayUsd: 2300, fullDayUsd: 4600, permitUsd: 400, bestSeason: 'Jun–Sep', crowd: 'Moderate' },
  { city: 'London', region: 'Europe', halfDayUsd: 1550, fullDayUsd: 3300, permitUsd: 0, bestSeason: 'May–Jun, Sep', crowd: 'Moderate' },
  { city: 'Kyoto', region: 'Asia', halfDayUsd: 1200, fullDayUsd: 2500, permitUsd: 250, bestSeason: 'Mar–Apr, Nov', crowd: 'High', guideSlug: 'kyoto-prewedding-photo-guide' },
  { city: 'Bali', region: 'Asia', halfDayUsd: 950, fullDayUsd: 1950, permitUsd: 350, bestSeason: 'May–Sep', crowd: 'Moderate', guideSlug: 'bali-wedding-photo-guide' },
  { city: 'Seoul Hanok', region: 'Asia', halfDayUsd: 880, fullDayUsd: 1850, permitUsd: 200, bestSeason: 'Apr–May, Oct', crowd: 'Moderate', guideSlug: 'seoul-hanok-prewedding-photo-guide' },
  { city: 'Hawaii', region: 'North America', halfDayUsd: 1800, fullDayUsd: 3800, permitUsd: 300, bestSeason: 'Apr–Jun, Sep–Nov', crowd: 'Moderate' },
];

export default function WeddingCityMatrix() {
  const [region, setRegion] = useState<'All' | CityCost['region']>('All');
  const [sortBy, setSortBy] = useState<'halfDayUsd' | 'fullDayUsd'>('halfDayUsd');

  const filtered = useMemo(
    () =>
      CITIES.filter((c) => region === 'All' || c.region === region)
        .slice()
        .sort((a, b) => a[sortBy] - b[sortBy]),
    [region, sortBy]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {(['All', 'Europe', 'Asia', 'North America'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium ${region === r ? 'bg-[#0F172A] text-white' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}
            >
              {r}
            </button>
          ))}
        </div>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'halfDayUsd' | 'fullDayUsd')} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm">
          <option value="halfDayUsd">Sort: Half-Day Shoot (Low→High)</option>
          <option value="fullDayUsd">Sort: Full-Day Shoot (Low→High)</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
            <tr>
              <th className="px-5 py-3.5">Destination</th>
              <th className="px-4 py-3.5">Half-Day Photo</th>
              <th className="px-4 py-3.5">Full-Day Photo</th>
              <th className="px-4 py-3.5">Typical Permit</th>
              <th className="px-4 py-3.5">Best Window</th>
              <th className="px-4 py-3.5">Crowd</th>
              <th className="px-4 py-3.5 text-right">Guide</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((c) => (
              <tr key={c.city} className="hover:bg-slate-50/70">
                <td className="px-5 py-3.5 font-semibold text-[#0F172A]">
                  {c.city} <span className="ml-1 text-xs font-normal text-slate-400">{c.region}</span>
                </td>
                <td className="px-4 py-3.5">${c.halfDayUsd.toLocaleString()}</td>
                <td className="px-4 py-3.5 font-medium">${c.fullDayUsd.toLocaleString()}</td>
                <td className="px-4 py-3.5">{c.permitUsd === 0 ? 'Public ($0)' : `~$${c.permitUsd.toLocaleString()}`}</td>
                <td className="px-4 py-3.5 text-slate-600">{c.bestSeason}</td>
                <td className="px-4 py-3.5 text-slate-600">{c.crowd}</td>
                <td className="px-4 py-3.5 text-right">
                  {c.guideSlug ? (
                    <Link href={`/weddinghelper/${c.guideSlug}`} className="font-medium text-[#0F172A] underline underline-offset-4 hover:opacity-70">
                      Read
                    </Link>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/weddinghelper/budget-calculator" className="rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white hover:opacity-90">
          Open Full Budget Calculator
        </Link>
        <Link href="/gallery" className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-slate-50">
          Browse Portrait Concepts Free
        </Link>
      </div>
      <p className="text-xs text-slate-500">
        * Illustrative 2026 planning benchmarks in USD for photography and exterior permit estimates; hair, makeup, floral, and travel fees vary by season.
      </p>
    </div>
  );
}
