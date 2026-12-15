import type { Metadata } from 'next';
import Link from 'next/link';
import productsData from '@/data/beautyhelper_products.json';
import {
  BeautyProduct,
  getRetailerButtonLabel,
  getVisibleRetailerLinks,
} from '@/lib/beautyhelper';

const PRODUCTS: BeautyProduct[] = productsData as BeautyProduct[];

export const metadata: Metadata = {
  title: 'Olive Young Best Sellers 2026: 12-Season K-Beauty Shade Guide | BeautyHelper',
  description:
    'Explore 2026 Olive Young K-Beauty best sellers matched by 12-season personal color, with verified product links, retailer search links, and Korea VAT Tax-Free shopping tips.',
  alternates: {
    canonical: 'https://personalcolorhelper.com/beautyhelper/olive-young-best-sellers-2026',
  },
  openGraph: {
    title: 'Olive Young Best Sellers 2026 — 12-Season K-Beauty Shade Guide',
    description:
      'Independent 12-season personal color shade guide for top Korean skincare & makeup hits with direct product links and retailer search.',
    url: 'https://personalcolorhelper.com/beautyhelper/olive-young-best-sellers-2026',
    type: 'article',
  },
};

const FAQ_ITEMS = [
  {
    q: 'Is Olive Young cheaper in Seoul than Olive Young Global or Amazon US?',
    a: 'Usually yes—buying in-store in Seoul (especially 1+1 sets in Myeongdong or Seongsu) plus instant 6%–8% VAT Tax Refund with your physical passport saves 25%–40% compared to US retail prices.',
  },
  {
    q: 'How do I pick the right Korean lip tint or blush shade for my skin tone?',
    a: 'Korean beauty brands group shades into Warm (Spring/Autumn) and Cool (Summer/Winter) undertones. Use BeautyHelper’s free 12-season filter or PersonalColorHelper virtual draping to avoid wrong-undertone shades.',
  },
  {
    q: 'Where can I check current pricing and availability for each K-Beauty shade?',
    a: 'Prices and stock vary across retailers and shades. BeautyHelper links directly to verified product pages or official retailer search results so you can check live pricing and shade availability before checkout.',
  },
];

export default function OliveYoungBestSellers2026Page() {
  const featured = PRODUCTS.slice(0, 16);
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
    <div className="min-h-screen bg-white text-neutral-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="border-b border-neutral-200 bg-white/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/beautyhelper" className="text-sm font-bold tracking-tight text-neutral-950">
            &larr; BEAUTYHELPER
          </Link>
          <Link
            href="/beautyhelper"
            className="rounded-full bg-neutral-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800"
          >
            Browse All {PRODUCTS.length} Products &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
          K-BEAUTY 12-SEASON SHADE GUIDE 2026 · {PRODUCTS.length} CURATED SKUS
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-neutral-950 md:text-5xl md:leading-[1.12]">
          Olive Young Best Sellers 2026: 12-Season K-Beauty Shade Guide
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-neutral-600 md:text-base">
          Planning an Olive Young haul in Seoul or shopping K-Beauty online? Browse 12-season undertone matches for top Korean makeup and skincare picks below, with direct verified product pages or retailer search links.
        </p>

        {/* Table */}
        <section className="mt-10 overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50 text-xs uppercase tracking-wider text-neutral-500">
              <tr>
                <th className="px-5 py-3.5">Product &amp; Shade</th>
                <th className="px-5 py-3.5">Season Match</th>
                <th className="px-5 py-3.5">Retailer Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {featured.map((p) => {
                const primaryLink = getVisibleRetailerLinks(p)[0];
                return (
                  <tr key={p.id} className="hover:bg-neutral-50/70">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-neutral-300"
                          style={{ backgroundColor: p.swatchHex }}
                        />
                        <div>
                          <p className="font-bold text-neutral-950">
                            {p.brand} — {p.name}
                          </p>
                          <p className="text-xs text-neutral-500">
                            {p.shade} · {p.category}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-neutral-700">
                      {p.season}
                    </td>
                    <td className="px-5 py-3.5">
                      {primaryLink ? (
                        <a
                          href={primaryLink.url as string}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block rounded-full border border-neutral-300 px-3 py-1 text-xs font-semibold text-neutral-900 transition hover:border-neutral-950"
                        >
                          {getRetailerButtonLabel(primaryLink)} &rarr;
                        </a>
                      ) : (
                        <span className="text-xs text-neutral-400">Pending verification</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* Cross-Links */}
        <section className="mt-10 rounded-2xl bg-neutral-950 p-6 text-white md:p-8">
          <h2 className="text-xl font-bold">Shopping Olive Young in Seoul? Don’t Forget Instant Tax Refund!</h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-neutral-300">
            Spend ₩15,000+ (~$11) and show your physical passport at checkout to get 6%–8% VAT deducted on the spot.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/beautyhelper" className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-neutral-950">
              Filter All {PRODUCTS.length} K-Beauty SKUs &rarr;
            </Link>
            <Link href="/seoulhelper/korea-tax-refund-guide" className="rounded-full border border-neutral-600 px-5 py-2.5 text-xs font-semibold text-white">
              Korea VAT Tax Refund Guide 2026 &rarr;
            </Link>
            <Link href="/seoulhelper" className="rounded-full border border-neutral-600 px-5 py-2.5 text-xs font-semibold text-white">
              Seoul Trip Planner &amp; Hotels &rarr;
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-12 rounded-2xl border border-neutral-200 bg-white p-6 md:p-8">
          <h2 className="text-2xl font-bold text-neutral-950">Frequently Asked Questions</h2>
          <div className="mt-5 space-y-4">
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="border-b border-neutral-100 pb-4 last:border-b-0 last:pb-0">
                <h3 className="text-sm font-bold text-neutral-950">{item.q}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-center text-[11px] text-neutral-400">
          Disclosure: BeautyHelper is completely free to use with no paywalls. Links open verified product pages or retailer search results directly; check each retailer page for current pricing and availability.
        </p>
      </main>
    </div>
  );
}
