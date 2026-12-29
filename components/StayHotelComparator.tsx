'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

interface SanctuaryProfile {
  id: string;
  city: string;
  name: string;
  tier: string;
  nightlyUsd: number;
  breakfastPerPersonUsd: number;
  creditUsd: number;
  upgradeNote: string;
  lateCheckout: string;
  guideSlug: string;
}

// Curated global archetypes (zero restricted hotels)
const SANCTUARIES: SanctuaryProfile[] = [
  { id: 'kyoto-forest', city: 'Kyoto', name: 'Forest Garden Pavilion', tier: 'Nature Sanctuary', nightlyUsd: 1150, breakfastPerPersonUsd: 62, creditUsd: 100, upgradeNote: 'Priority garden-view upgrade', lateCheckout: '4 p.m. subject to availability', guideSlug: 'best-luxury-hotels-kyoto' },
  { id: 'paris-palace', city: 'Paris', name: 'Right Bank Heritage Palace', tier: 'Urban Palace', nightlyUsd: 1480, breakfastPerPersonUsd: 78, creditUsd: 100, upgradeNote: 'Priority courtyard suite tier', lateCheckout: '4 p.m. priority late checkout', guideSlug: 'best-luxury-hotels-paris-2026' },
  { id: 'bali-cliff', city: 'Bali', name: 'Uluwatu Cliff Pool Villa', tier: 'Private Villa', nightlyUsd: 890, breakfastPerPersonUsd: 48, creditUsd: 100, upgradeNote: 'Ocean-horizon villa priority', lateCheckout: 'Late checkout subject to demand', guideSlug: 'best-luxury-hotels-bali-ubud-uluwatu' },
  { id: 'rome-palazzo', city: 'Rome', name: 'Historic Terrace Palazzo', tier: 'Heritage City', nightlyUsd: 1220, breakfastPerPersonUsd: 65, creditUsd: 100, upgradeNote: 'Rooftop terrace view priority', lateCheckout: '4 p.m. subject to availability', guideSlug: 'best-luxury-hotels-rome-2026' },
  { id: 'nyc-ues', city: 'New York', name: 'Upper East Side Residence', tier: 'City Flagship', nightlyUsd: 1320, breakfastPerPersonUsd: 68, creditUsd: 100, upgradeNote: 'Park-side higher floor priority', lateCheckout: '4 p.m. priority departure window', guideSlug: 'best-luxury-hotels-new-york-2026' },
  { id: 'swiss-alpine', city: 'Swiss Alps', name: 'Alpine Thermal Lodge', tier: 'Mountain Spa', nightlyUsd: 1080, breakfastPerPersonUsd: 58, creditUsd: 100, upgradeNote: 'South-facing peak balcony priority', lateCheckout: '4 p.m. subject to availability', guideSlug: 'best-luxury-hotels-swiss-alps' },
  { id: 'sg-harbour', city: 'Singapore', name: 'Marina Skyline Retreat', tier: 'Business & Leisure', nightlyUsd: 780, breakfastPerPersonUsd: 52, creditUsd: 100, upgradeNote: 'Bay-facing suite priority', lateCheckout: '4 p.m. priority late checkout', guideSlug: 'best-luxury-hotels-singapore-2026' },
  { id: 'maldives-lagoon', city: 'Maldives', name: 'Overwater Lagoon Villa', tier: 'Island Resort', nightlyUsd: 1650, breakfastPerPersonUsd: 72, creditUsd: 100, upgradeNote: 'Sunset overwater orientation', lateCheckout: 'Subject to seaplane timing', guideSlug: 'maldives-overwater-villas-guide' },
  { id: 'como-lake', city: 'Lake Como', name: 'Lakeside Stone Villa', tier: 'Lakefront Retreat', nightlyUsd: 1390, breakfastPerPersonUsd: 70, creditUsd: 100, upgradeNote: 'Balcony lakefront category', lateCheckout: 'Subject to availability', guideSlug: 'best-luxury-hotels-lake-como-portofino' },
  { id: 'sydney-bay', city: 'Sydney', name: 'Circular Quay Harbour Suite', tier: 'Harbour Icon', nightlyUsd: 820, breakfastPerPersonUsd: 54, creditUsd: 100, upgradeNote: 'Opera-side harbour view priority', lateCheckout: '4 p.m. subject to availability', guideSlug: 'best-luxury-hotels-sydney-melbourne-2026' },
  { id: 'tokyo-garden', city: 'Tokyo', name: 'Imperial Garden Residence', tier: 'Urban Sanctuary', nightlyUsd: 1040, breakfastPerPersonUsd: 58, creditUsd: 100, upgradeNote: 'Higher-floor skyline priority', lateCheckout: '4 p.m. subject to availability', guideSlug: 'best-luxury-hotels-tokyo-2026' },
];

function computeStay(p: SanctuaryProfile, nights: number, guests: number) {
  const gross = p.nightlyUsd * nights;
  const breakfastTotal = p.breakfastPerPersonUsd * Math.min(guests, 2) * nights;
  const perkTotal = breakfastTotal + p.creditUsd;
  const netTotal = Math.max(0, gross - perkTotal);
  return { gross, breakfastTotal, perkTotal, netTotal, effectiveNightly: Math.round(netTotal / nights) };
}

export default function StayHotelComparator() {
  const [idA, setIdA] = useState('kyoto-forest');
  const [idB, setIdB] = useState('paris-palace');
  const [nights, setNights] = useState(3);
  const [guests, setGuests] = useState(2);

  const a = useMemo(() => SANCTUARIES.find((s) => s.id === idA) ?? SANCTUARIES[0], [idA]);
  const b = useMemo(() => SANCTUARIES.find((s) => s.id === idB) ?? SANCTUARIES[1], [idB]);
  const calcA = useMemo(() => computeStay(a, nights, guests), [a, nights, guests]);
  const calcB = useMemo(() => computeStay(b, nights, guests), [b, nights, guests]);
  const winner = calcA.effectiveNightly <= calcB.effectiveNightly ? a.city : b.city;
  const gap = Math.abs(calcA.effectiveNightly - calcB.effectiveNightly);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-4">
        <label className="block space-y-2 text-sm">
          <span className="font-semibold text-[#0F172A]">Stay A</span>
          <select value={idA} onChange={(e) => setIdA(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[#0F172A]">
            {SANCTUARIES.map((s) => <option key={s.id} value={s.id}>{s.city} — {s.name}</option>)}
          </select>
        </label>
        <label className="block space-y-2 text-sm">
          <span className="font-semibold text-[#0F172A]">Stay B</span>
          <select value={idB} onChange={(e) => setIdB(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[#0F172A]">
            {SANCTUARIES.map((s) => <option key={s.id} value={s.id}>{s.city} — {s.name}</option>)}
          </select>
        </label>
        <label className="block space-y-2 text-sm">
          <span className="font-semibold text-[#0F172A]">Nights ({nights})</span>
          <input type="range" min={1} max={7} value={nights} onChange={(e) => setNights(Number(e.target.value))} className="w-full accent-[#0F172A]" />
        </label>
        <label className="block space-y-2 text-sm">
          <span className="font-semibold text-[#0F172A]">Guests ({guests})</span>
          <input type="range" min={1} max={4} value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full accent-[#0F172A]" />
        </label>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-[#0F172A]">
        <strong>Estimated Net Advantage:</strong> <strong>{winner}</strong> averages <strong>${gap.toLocaleString()}/night lower</strong> after daily breakfast for up to 2 guests and typical $100 property credit (illustrative flexible rate benchmark).
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {[{ p: a, c: calcA, tag: 'OPTION A' }, { p: b, c: calcB, tag: 'OPTION B' }].map(({ p, c, tag }) => (
          <div key={tag} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-500">{tag} · {p.city.toUpperCase()}</p>
                <h2 className="mt-1 text-xl font-bold text-[#0F172A]">{p.name}</h2>
                <p className="text-sm text-slate-600">{p.tier}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Est. Effective / Night</p>
                <p className="text-2xl font-bold text-[#0F172A]">${c.effectiveNightly.toLocaleString()}</p>
              </div>
            </div>
            <div className="divide-y divide-slate-100 border-t border-slate-100 text-sm">
              <div className="flex justify-between py-2.5"><span className="text-slate-600">Rack Flexible Rate ({nights}N)</span><span className="font-medium">${c.gross.toLocaleString()}</span></div>
              <div className="flex justify-between py-2.5"><span className="text-slate-600">Included Daily Breakfast</span><span className="font-medium text-emerald-700">-${c.breakfastTotal.toLocaleString()}</span></div>
              <div className="flex justify-between py-2.5"><span className="text-slate-600">Typical Property Credit</span><span className="font-medium text-emerald-700">-${p.creditUsd.toLocaleString()}</span></div>
              <div className="flex justify-between py-2.5"><span className="text-slate-600">Upgrade Priority</span><span className="font-medium text-right">{p.upgradeNote}</span></div>
              <div className="flex justify-between py-2.5"><span className="text-slate-600">Late Checkout</span><span className="font-medium text-right">{p.lateCheckout}</span></div>
              <div className="flex justify-between py-3 font-bold text-[#0F172A]"><span>Estimated Net Total</span><span>${c.netTotal.toLocaleString()}</span></div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href={`/stayhelper/${p.guideSlug}`} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-50">
                Read {p.city} Guide
              </Link>
              <Link href="/stayhelper/vip-value-calculator" className="rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-medium text-white hover:opacity-90">
                Exact Rate Calculator
              </Link>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500">
        * Indicative benchmark figures for planning comparison only; exact room rates, blackout dates, and eligible perks depend on official live availability.
      </p>
    </div>
  );
}
