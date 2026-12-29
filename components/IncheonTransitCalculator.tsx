'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

type Terminal = 'T1' | 'T2';
type District = 'Myeongdong' | 'Hongdae' | 'Gangnam' | 'Hannam-dong' | 'Seongsu' | 'Bukchon';

const DISTRICT_META: Record<District, { expressMin: number; allStopMin: number; busMin: number; taxiMin: number; busFare: number; taxiDay: number; jumboDay: number }> = {
  Myeongdong: { expressMin: 58, allStopMin: 72, busMin: 70, taxiMin: 60, busFare: 17000, taxiDay: 68000, jumboDay: 110000 },
  Hongdae: { expressMin: 52, allStopMin: 56, busMin: 62, taxiMin: 50, busFare: 17000, taxiDay: 58000, jumboDay: 95000 },
  Gangnam: { expressMin: 76, allStopMin: 88, busMin: 80, taxiMin: 72, busFare: 17000, taxiDay: 78000, jumboDay: 125000 },
  'Hannam-dong': { expressMin: 66, allStopMin: 76, busMin: 74, taxiMin: 62, busFare: 17000, taxiDay: 70000, jumboDay: 115000 },
  Seongsu: { expressMin: 75, allStopMin: 84, busMin: 85, taxiMin: 70, busFare: 17000, taxiDay: 75000, jumboDay: 120000 },
  Bukchon: { expressMin: 68, allStopMin: 78, busMin: 78, taxiMin: 64, busFare: 17000, taxiDay: 70000, jumboDay: 115000 },
};

const KRW_PER_USD = 1400;

export default function IncheonTransitCalculator() {
  const [terminal, setTerminal] = useState<Terminal>('T1');
  const [district, setDistrict] = useState<District>('Myeongdong');
  const [travelers, setTravelers] = useState(2);
  const [bags, setBags] = useState(2);
  const [lateNight, setLateNight] = useState(false);

  const options = useMemo(() => {
    const m = DISTRICT_META[district];
    const t2Extra = terminal === 'T2' ? 8 : 0;
    const nightMult = lateNight ? 1.25 : 1.0;
    const taxisNeeded = Math.max(Math.ceil(travelers / 3), Math.ceil(bags / 3), 1);
    const jumboNeeded = Math.max(Math.ceil(travelers / 6), Math.ceil(bags / 5), 1);

    const rows = [
      {
        name: 'AREX Express Train + Subway',
        totalKrw: (11000 + 1500) * travelers,
        minutes: m.expressMin + t2Extra,
        transfers: district === 'Hongdae' ? 1 : 1,
        luggage: bags <= travelers ? 'Good' : 'Moderate',
        note: lateNight ? 'Last train ~22:48–23:00 — check flight arrival!' : 'Fastest fixed rail time bypassing road traffic.',
        available: !lateNight,
      },
      {
        name: 'AREX All-Stop Train',
        totalKrw: (terminal === 'T2' ? 5050 : 4450) * travelers,
        minutes: m.allStopMin + t2Extra,
        transfers: district === 'Hongdae' ? 0 : 1,
        luggage: bags <= 2 ? 'Good' : 'Tight at rush hour',
        note: district === 'Hongdae' ? 'Direct zero-transfer ride into Hongdae!' : 'Best budget rail option using T-money card.',
        available: !lateNight,
      },
      {
        name: 'Airport Limousine Bus',
        totalKrw: m.busFare * travelers,
        minutes: m.busMin + t2Extra + (lateNight ? -15 : 10),
        transfers: 0,
        luggage: 'Excellent (under-bus bay)',
        note: 'Door-to-district drop-off with attendants loading suitcases.',
        available: true,
      },
      {
        name: `Standard Taxi (${taxisNeeded} car${taxisNeeded > 1 ? 's' : ''})`,
        totalKrw: Math.round(m.taxiDay * nightMult) * taxisNeeded,
        minutes: m.taxiMin + t2Extra + (lateNight ? -12 : 0),
        transfers: 0,
        luggage: bags <= 2 * taxisNeeded ? 'Easy' : 'Tight trunk',
        note: 'Tolls (~₩6,600) may add separately; best for 2–3 travelers.',
        available: true,
      },
      {
        name: `Jumbo / Van Taxi (${jumboNeeded} van${jumboNeeded > 1 ? 's' : ''})`,
        totalKrw: Math.round(m.jumboDay * nightMult) * jumboNeeded,
        minutes: m.taxiMin + t2Extra + (lateNight ? -12 : 0),
        transfers: 0,
        luggage: 'Excellent (large cargo)',
        note: 'Top comfort choice for 4–6 travelers or heavy luggage.',
        available: true,
      },
    ];
    return rows.sort((a, b) => Number(b.available) - Number(a.available) || a.totalKrw - b.totalKrw);
  }, [terminal, district, travelers, bags, lateNight]);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-5">
        <label className="space-y-2 text-sm">
          <span className="font-semibold text-[#0F172A]">Terminal</span>
          <select value={terminal} onChange={(e) => setTerminal(e.target.value as Terminal)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2">
            <option value="T1">Terminal 1 (T1)</option>
            <option value="T2">Terminal 2 (T2)</option>
          </select>
        </label>
        <label className="space-y-2 text-sm">
          <span className="font-semibold text-[#0F172A]">Destination</span>
          <select value={district} onChange={(e) => setDistrict(e.target.value as District)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2">
            {Object.keys(DISTRICT_META).map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </label>
        <label className="space-y-2 text-sm">
          <span className="font-semibold text-[#0F172A]">Travelers ({travelers})</span>
          <input type="range" min={1} max={6} value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} className="w-full accent-[#0F172A]" />
        </label>
        <label className="space-y-2 text-sm">
          <span className="font-semibold text-[#0F172A]">Suitcases ({bags})</span>
          <input type="range" min={0} max={6} value={bags} onChange={(e) => setBags(Number(e.target.value))} className="w-full accent-[#0F172A]" />
        </label>
        <label className="flex items-center gap-2 pt-6 text-sm font-medium text-[#0F172A]">
          <input type="checkbox" checked={lateNight} onChange={(e) => setLateNight(e.target.checked)} className="h-4 w-4 accent-[#0F172A]" />
          Late Night (23:00–05:00)
        </label>
      </div>

      <div className="space-y-3">
        {options.map((opt) => (
          <div key={opt.name} className={`flex flex-col gap-3 rounded-2xl border p-5 md:flex-row md:items-center md:justify-between ${opt.available ? 'border-slate-200 bg-white' : 'border-slate-100 bg-slate-50 opacity-65'}`}>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-[#0F172A]">{opt.name}</h2>
                {!opt.available && <span className="rounded bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-700">Limited / Closed</span>}
              </div>
              <p className="text-sm text-slate-600">{opt.note}</p>
              <p className="text-xs text-slate-500">Est. {opt.minutes} min · {opt.transfers} transfer{opt.transfers === 1 ? '' : 's'} · Luggage: {opt.luggage}</p>
            </div>
            <div className="text-left md:text-right">
              <p className="text-2xl font-bold text-[#0F172A]">₩{opt.totalKrw.toLocaleString()}</p>
              <p className="text-xs text-slate-500">≈ ${Math.round(opt.totalKrw / KRW_PER_USD)} total · ₩{Math.round(opt.totalKrw / travelers).toLocaleString()}/person</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/seoulhelper/itinerary-builder" className="rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white hover:opacity-90">
          Open Free Itinerary Builder
        </Link>
        <Link href="/seoulhelper/incheon-airport-to-seoul-guide" className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-slate-50">
          Read Full Airport Transit Guide
        </Link>
      </div>
      <p className="text-xs text-slate-500">
        * Estimates reflect typical 2026 fares and an illustrative ₩{KRW_PER_USD}/USD rate; bridge tolls, surge traffic, and child discounts vary.
      </p>
    </div>
  );
}
