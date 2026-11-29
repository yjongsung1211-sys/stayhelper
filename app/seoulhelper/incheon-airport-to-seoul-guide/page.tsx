import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Incheon Airport to Seoul 2026: AREX Express vs Airport Limousine Bus vs Taxi | SeoulHelper',
  description:
    'Complete 2026 comparison of getting from Incheon Airport (ICN T1 & T2) to Seoul: AREX Express Train (43 min), Airport Limousine Bus (direct to hotels), Taxi fares, and Korea eSIM tips.',
  alternates: {
    canonical: 'https://personalcolorhelper.com/seoulhelper/incheon-airport-to-seoul-guide',
  },
  openGraph: {
    title: 'Incheon Airport to Seoul 2026: AREX vs Limousine Bus vs Taxi',
    description:
      'Compare exact 2026 prices, travel times, luggage convenience, and the smartest way to reach Myeongdong, Gangnam, or Hongdae.',
    url: 'https://personalcolorhelper.com/seoulhelper/incheon-airport-to-seoul-guide',
    type: 'article',
  },
};

const TRANSPORT_OPTIONS = [
  {
    mode: 'AREX Express Train',
    time: '43 min (T1) / 51 min (T2)',
    cost: '~₩11,000 (~$8)',
    bestFor: 'Solo/couple travelers going near Seoul Station or Hongdae (zero traffic)',
  },
  {
    mode: 'AREX All-Stop Train',
    time: '59–66 min',
    cost: '~₩4,450–₩5,050 (~$3.50)',
    bestFor: 'Budget travelers staying directly in Hongdae (Hongik Univ. Station)',
  },
  {
    mode: 'Airport Limousine Bus',
    time: '60–85 min (traffic dependent)',
    cost: '₩17,000 (~$12.50)',
    bestFor: 'Heavy luggage & direct drop-off at Myeongdong, Gangnam, or 5-star hotels',
  },
  {
    mode: 'Standard / Deluxe Taxi',
    time: '55–75 min',
    cost: '₩65,000–₩95,000 (~$48–$70)',
    bestFor: 'Families of 3–4 or late-night arrivals after 11:00 PM',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Is AREX Express or Airport Limousine Bus better for Myeongdong or Gangnam?',
    a: 'If you have large suitcases and are staying at a hotel in Myeongdong, Gangnam, or Gwanghwamun, the Airport Limousine Bus (6001, 6015, 6701, 6703) is usually easiest because it drops you steps from your hotel lobby with zero subway stairs.',
  },
  {
    q: 'Do I need a T-Money card or eSIM at Incheon Airport?',
    a: 'Yes! Activate a Korea eSIM before landing so Naver Map and Kakao T work immediately at customs. Buy a T-Money transit card at any airport convenience store (CU/GS25) using cash (KRW) for subways and buses.',
  },
  {
    q: 'What if my flight arrives after 11:30 PM at Incheon Airport?',
    a: 'AREX trains stop around 11:30 PM–11:50 PM. For late-night landings, take the N-series night limousine bus (N6001/N6002) or book a private airport transfer / official taxi outside Arrivals.',
  },
];

export default function IncheonAirportToSeoulGuidePage() {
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
            href="/seoulhelper/best-5-star-hotels-seoul"
            className="rounded-full bg-[#B83B2A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#992E20]"
          >
            Best 5-Star Hotels (Free VIP) &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#36557A]">
          INCHEON AIRPORT (ICN) ARRIVAL GUIDE 2026
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#1A1A1A] md:text-5xl md:leading-[1.12]">
          Incheon Airport to Seoul 2026: AREX Express vs Limousine Bus vs Taxi
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#4A4640] md:text-base">
          Landing at Incheon International Airport (Terminal 1 or Terminal 2)? Here is the exact 2026 breakdown of speed, luggage comfort, and cost so you reach your Seoul hotel stress-free.
        </p>

        {/* Comparison Table */}
        <section className="mt-10 overflow-x-auto rounded-2xl border border-[#E6DDD0] bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-[#E6DDD0] bg-[#F5EFE6] text-xs uppercase tracking-wider text-[#5C554C]">
              <tr>
                <th className="px-5 py-3.5">Option</th>
                <th className="px-5 py-3.5">Travel Time</th>
                <th className="px-5 py-3.5">2026 Fare</th>
                <th className="px-5 py-3.5">Best For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE8DC]">
              {TRANSPORT_OPTIONS.map((t) => (
                <tr key={t.mode} className="hover:bg-[#FCF9F4]">
                  <td className="px-5 py-4 font-bold text-[#1A1A1A]">{t.mode}</td>
                  <td className="px-5 py-4 text-[#4A4640]">{t.time}</td>
                  <td className="px-5 py-4 font-bold text-[#1F5C4E]">{t.cost}</td>
                  <td className="px-5 py-4 text-xs text-[#4A4640]">{t.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Arrival Checklist */}
        <section className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              step: '01 · DATA',
              title: 'Activate Korea eSIM Before Boarding',
              desc: 'Google Maps does not give walking directions in Korea. Download Naver Map + activate your eSIM so you can navigate instantly.',
            },
            {
              step: '02 · TRANSIT',
              title: 'Pick Up T-Money Card (Cash Only)',
              desc: 'Withdraw ₩50,000–₩100,000 at an airport ATM and load a T-Money card at CU or GS25 for subways, buses, and convenience stores.',
            },
            {
              step: '03 · HOTEL DROP',
              title: 'Match Bus Route to Your Hotel',
              desc: 'Staying at Four Seasons (6701), Park Hyatt/Josun Palace (6703), or Myeongdong (6015)? Limousine buses stop right outside.',
            },
          ].map((c) => (
            <div key={c.step} className="rounded-2xl border border-[#E6DDD0] bg-white p-6">
              <p className="text-[11px] font-bold tracking-widest text-[#B83B2A]">{c.step}</p>
              <h2 className="mt-2 text-base font-bold text-[#1A1A1A]">{c.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4A4640]">{c.desc}</p>
            </div>
          ))}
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

        {/* Internal Links */}
        <div className="mt-10 flex flex-wrap gap-3 text-xs font-semibold">
          <Link href="/seoulhelper" className="rounded-full border border-[#D8CEBE] bg-white px-4 py-2 hover:border-[#1A1A1A]">
            &larr; Seoul Trip Planner &amp; VAT Calculator
          </Link>
          <Link href="/seoulhelper/seongsu-dong-guide-2026" className="rounded-full border border-[#D8CEBE] bg-white px-4 py-2 hover:border-[#1A1A1A]">
            Seongsu-dong Guide 2026 &rarr;
          </Link>
          <Link href="/seoulhelper/korea-tax-refund-guide" className="rounded-full border border-[#D8CEBE] bg-white px-4 py-2 hover:border-[#1A1A1A]">
            Korea Tax Refund Guide &rarr;
          </Link>
        </div>
      </main>
    </div>
  );
}
