import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Seongsu-dong Guide 2026: Pop-Ups, Olive Young N, Best Cafes & Shopping | SeoulHelper',
  description:
    'The ultimate 2026 Seongsu-dong walking guide (Seoul’s Brooklyn): Olive Young N Seongsu flagship, Tamburins, Dior Seongsu, artisan cafes, subway exits, and instant Tax-Free tips.',
  alternates: {
    canonical: 'https://personalcolorhelper.com/seoulhelper/seongsu-dong-guide-2026',
  },
  openGraph: {
    title: 'Seongsu-dong Guide 2026: Best Pop-Ups, Cafes & K-Beauty Flagships',
    description:
      'Half-day & full-day Seongsu-dong itinerary with exact Line 2 subway exits and K-Beauty Tax-Free hacks.',
    url: 'https://personalcolorhelper.com/seoulhelper/seongsu-dong-guide-2026',
    type: 'article',
  },
};

const SPOTS = [
  {
    area: 'Exit 4 · K-Beauty Flagship',
    name: 'Olive Young N Seongsu',
    desc: 'Multi-floor experiential K-Beauty flagship with skin diagnosis zones, curated makeup bars, and instant Tax-Free checkout (bring physical passport!).',
  },
  {
    area: 'Yeonmujang-gil · Design & Fragrance',
    name: 'Dior Seongsu, Tamburins & Granhand',
    desc: 'Architectural concept stores and Korea’s hottest niche fragrance houses lined along brick warehouse alleys.',
  },
  {
    area: 'Exit 3 · Iconic Cafes & Bakeries',
    name: 'Onion Seongsu, Beton & Center Coffee',
    desc: 'Converted industrial factory cafes famous for Pandoro, salt bread, and specialty pour-over coffee near Seoul Forest.',
  },
  {
    area: 'Seoul Forest Side · Indie Fashion',
    name: 'Matin Kim, Musinsa Empty & Local Pop-Ups',
    desc: 'Korean contemporary streetwear flagships and rotating weekly K-beauty/fashion pop-up experiences.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Which subway exit is best for Seongsu-dong?',
    a: 'Take Seoul Subway Line 2 (Green Line) to Seongsu Station. Exit 3 and Exit 4 lead directly to Yeonmujang-gil (Olive Young N, Dior Seongsu, Tamburins, and main pop-ups).',
  },
  {
    q: 'What is the best time of day to visit Seongsu-dong?',
    a: 'Arrive around 11:00 AM on a weekday to enjoy cafes and Olive Young N before crowds peak. Most boutiques and pop-ups open at 11:00 AM and close around 8:00–9:00 PM.',
  },
  {
    q: 'Can foreign tourists get Tax-Free refunds in Seongsu-dong?',
    a: 'Yes! Olive Young N Seongsu, Musinsa, and many major flagship stores offer instant VAT tax deduction on purchases of ₩15,000+ when you present your physical passport.',
  },
];

export default function SeongsuDongGuide2026Page() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1A1A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="border-b border-[#E8DFD1] bg-[#FAF7F2]/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/seoulhelper" className="text-sm font-bold tracking-tight text-[#1A1A1A]">
            &larr; SEOULHELPER
          </Link>
          <Link
            href="/beautyhelper/olive-young-best-sellers-2026"
            className="rounded-full bg-[#1A1A1A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#B83B2A]"
          >
            Olive Young 2026 Picks &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B83B2A]">
          SEOUL NEIGHBORHOOD GUIDE 2026 · SUBWAY LINE 2
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#1A1A1A] md:text-5xl md:leading-[1.12]">
          Seongsu-dong Guide 2026: Pop-Ups, Olive Young N &amp; Best Cafes
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#4A4640] md:text-base">
          Once Seoul’s handmade shoe-factory district, Seongsu-dong is now Asia’s creative capital for K-Beauty flagships, limited-time pop-ups, and architectural cafes. Follow this zero-backtracking route from Seongsu Station Exit 3 &amp; 4.
        </p>

        {/* Highlights Grid */}
        <section className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SPOTS.map((s) => (
            <article key={s.name} className="rounded-2xl border border-[#E6DDD0] bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#B83B2A]">{s.area}</p>
              <h2 className="mt-2 text-xl font-bold text-[#1A1A1A]">{s.name}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4A4640]">{s.desc}</p>
            </article>
          ))}
        </section>

        {/* CTA Banner */}
        <section className="mt-10 rounded-2xl bg-[#1A1A1A] p-6 text-white md:p-8">
          <h2 className="text-xl font-bold">Pair Seongsu-dong With Your Custom Seoul Itinerary</h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-neutral-300">
            Estimate your Seongsu K-Beauty VAT refund instantly, check Olive Young vs US prices, or unlock Free Breakfast + $100 Credit at Seoul’s top 5-star hotels ($0 advisor fee).
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/seoulhelper" className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#1A1A1A]">
              Open Seoul Trip Planner &rarr;
            </Link>
            <Link href="/beautyhelper" className="rounded-full border border-neutral-600 px-5 py-2.5 text-xs font-semibold text-white">
              K-Beauty Price Compare &rarr;
            </Link>
            <Link href="/seoulhelper/best-5-star-hotels-seoul" className="rounded-full border border-neutral-600 px-5 py-2.5 text-xs font-semibold text-white">
              Best 5-Star Hotels in Seoul &rarr;
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-12 rounded-2xl border border-[#E6DDD0] bg-white p-6 md:p-8">
          <h2 className="text-2xl font-bold text-[#1A1A1A]">Frequently Asked Questions</h2>
          <div className="mt-5 space-y-4">
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="border-b border-[#EFE8DC] pb-4 last:border-b-0 last:pb-0">
                <h3 className="text-sm font-bold text-[#1A1A1A]">{item.q}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A4640]">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
