import type { Metadata } from 'next';
import Link from 'next/link';
import WeddingCityMatrix from '@/components/WeddingCityMatrix';

export const metadata: Metadata = {
  title: '12-City Destination Wedding Photo Cost Matrix (2026) | WeddingHelper',
  description:
    'Compare half-day and full-day destination wedding photography costs, typical permit fees, peak seasons, and crowd levels across 12 iconic cities with zero login.',
  alternates: { canonical: 'https://www.weddinghelper.love/weddinghelper/city-cost-comparison' },
};

export default function WeddingCityCostPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <main className="mx-auto max-w-5xl px-6 py-12 space-y-8">
        <header className="space-y-3 border-b border-slate-200 pb-6">
          <Link href="/" className="text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-[#0F172A]">
            ← WeddingHelper Home
          </Link>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            12-City Destination Wedding Photo Cost Matrix
          </h1>
          <p className="max-w-2xl text-base text-slate-600">
            Filter by region and sort real benchmark pricing for photography, permit fees, and ideal lighting windows before locking your destination. Zero login required.
          </p>
        </header>
        <WeddingCityMatrix />
      </main>
    </div>
  );
}
