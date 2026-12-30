import React from 'react';
import Link from 'next/link';

export type HelperSuiteId =
  | 'room'
  | 'color'
  | 'beauty'
  | 'styling'
  | 'stay'
  | 'seoul'
  | 'wedding'
  | 'dna'
  | 'loopshadow';

interface SuiteItem {
  id: HelperSuiteId;
  brand: string;
  title: string;
  desc: string;
  href: string;
}

const SUITE_ITEMS: SuiteItem[] = [
  {
    id: 'dna',
    brand: 'Aesthetic DNA',
    title: 'Cross-Helper Taste Quiz',
    desc: 'Match your archetype across stays, outfits, interiors, and K-beauty in 45 seconds.',
    href: '/aesthetic-dna',
  },
  {
    id: 'room',
    brand: 'RoomHelper',
    title: 'Room Mood Simulator',
    desc: 'Preview wall tones, wood pairings, 2700K–6500K lighting, and 3-anchor budgets live.',
    href: '/roomhelper/mood-simulator',
  },
  {
    id: 'color',
    brand: 'ColorHelper',
    title: '16-Season Color Quiz',
    desc: 'Identify undertone, contrast level, and closest seasonal palette in daylight.',
    href: '/colorhelper/season-quiz',
  },
  {
    id: 'beauty',
    brand: 'BeautyHelper',
    title: 'K-Beauty Routine Builder',
    desc: 'Build AM/PM skincare routines and catch retinol, vitamin C, and acid conflicts.',
    href: '/beautyhelper/routine-builder',
  },
  {
    id: 'styling',
    brand: 'StylingHelper',
    title: '12-Piece Capsule Builder',
    desc: 'Calculate outfit combinations and cost-per-wear across seasons and budgets.',
    href: '/stylinghelper/capsule-builder',
  },
  {
    id: 'stay',
    brand: 'StayHelper',
    title: 'VIP Perks Calculator',
    desc: 'Compare flexible official rates with VIP credits against room-only bookings.',
    href: '/stayhelper/vip-value-calculator',
  },
  {
    id: 'seoul',
    brand: 'SeoulHelper',
    title: 'Seoul Itinerary Builder',
    desc: 'Generate 3-day or 5-day walking routes with instant VAT tax-refund math.',
    href: '/seoulhelper/itinerary-builder',
  },
  {
    id: 'wedding',
    brand: 'WeddingHelper',
    title: 'Wedding Budget Calculator',
    desc: 'Allocate venue, photo, attire, and buffer spend with a 12-month checklist.',
    href: '/weddinghelper/budget-calculator',
  },
  {
    id: 'loopshadow',
    brand: 'LoopShadow',
    title: 'Free Speaking Trainer',
    desc: 'Practice real Seoul Korean & languages with live browser waveform feedback.',
    href: '/loopshadow',
  },
];

export default function HelperSuiteMesh({ current }: { current: HelperSuiteId }) {
  const others = SUITE_ITEMS.filter((item) => item.id !== current);

  return (
    <section className="mt-14 border-t border-slate-200 pt-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Explore the Free Helper Studio Suite
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-[#0F172A]">
            Interactive Tools · Zero Login · 100% Free
          </h2>
        </div>
        {current !== 'dna' && (
          <Link
            href="/aesthetic-dna"
            className="text-xs font-semibold text-[#0F172A] underline underline-offset-4 hover:opacity-75"
          >
            Take the Aesthetic DNA Quiz &rarr;
          </Link>
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {others.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={`group rounded-2xl border p-4 transition ${
              item.id === 'dna'
                ? 'border-[#0F172A] bg-[#0F172A] text-white hover:bg-slate-800'
                : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A] hover:border-[#0F172A] hover:bg-white'
            }`}
          >
            <p
              className={`text-[10px] font-semibold uppercase tracking-[0.15em] ${
                item.id === 'dna' ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {item.brand}
            </p>
            <p className="mt-1 text-sm font-bold">{item.title} &rarr;</p>
            <p
              className={`mt-1.5 text-xs leading-relaxed ${
                item.id === 'dna' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {item.desc}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
