import type { Metadata } from 'next';
import Link from 'next/link';
import StayHotelComparator from '@/components/StayHotelComparator';

export const metadata: Metadata = {
  title: '1:1 Luxury Hotel VIP Perks Comparator (Free) | StayHelper',
  description:
    'Compare two luxury stays side by side—breakfast value, property credits, upgrade tiers, late checkout, and net effective nightly cost with zero login.',
  alternates: { canonical: 'https://www.thestayhelper.com/stayhelper/compare' },
};

export default function StayComparePage() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <main className="mx-auto max-w-5xl px-6 py-12 space-y-8">
        <header className="space-y-3 border-b border-slate-200 pb-6">
          <Link href="/stayhelper" className="text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-[#0F172A]">
            ← StayHelper Directory
          </Link>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            1:1 Luxury Hotel VIP Perks Comparator
          </h1>
          <p className="max-w-2xl text-base text-slate-600">
            Compare estimated effective nightly rates between two global destinations once daily breakfast and $100 property credits are factored in. Zero login required.
          </p>
        </header>
        <StayHotelComparator />
      </main>
    </div>
  );
}
