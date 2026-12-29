import type { Metadata } from 'next';
import Link from 'next/link';
import IncheonTransitCalculator from '@/components/IncheonTransitCalculator';

export const metadata: Metadata = {
  title: 'Incheon Airport to Seoul Transit Cost & Time Calculator (2026) | SeoulHelper',
  description:
    'Compare AREX Express, All-Stop Train, Limousine Bus, Standard Taxi, and Jumbo Van costs from Incheon T1/T2 to Myeongdong, Gangnam, Hongdae, and Hannam-dong.',
  alternates: { canonical: 'https://personalcolorhelper.com/seoulhelper/airport-transit-calculator' },
};

export default function AirportTransitCalculatorPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <main className="mx-auto max-w-5xl px-6 py-12 space-y-8">
        <header className="space-y-3 border-b border-slate-200 pb-6">
          <Link href="/seoulhelper" className="text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-[#0F172A]">
            ← SeoulHelper Home
          </Link>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Incheon Airport → Seoul Transit Calculator
          </h1>
          <p className="max-w-2xl text-base text-slate-600">
            Enter your terminal, neighborhood, group size, and suitcases to compare real door-to-district costs and timing instantly. Zero login required.
          </p>
        </header>
        <IncheonTransitCalculator />
      </main>
    </div>
  );
}
