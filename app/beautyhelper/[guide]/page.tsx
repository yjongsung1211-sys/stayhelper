import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import productsData from '@/data/beautyhelper_products.json';
import {
  BeautyProduct,
  getRetailerButtonLabel,
  getVisibleRetailerLinks,
} from '@/lib/beautyhelper';
import { BEAUTYHELPER_GUIDES, getBeautyGuide } from '@/lib/beautyhelper-guides';

const PRODUCTS: BeautyProduct[] = productsData as BeautyProduct[];

interface PageProps {
  params: { guide: string };
}

export function generateStaticParams() {
  return BEAUTYHELPER_GUIDES.map((g) => ({ guide: g.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const guide = getBeautyGuide(params.guide);
  if (!guide) {
    return { title: 'K-Beauty Shade Guide | BeautyHelper' };
  }

  const canonical = `https://personalcolorhelper.com/beautyhelper/${guide.slug}`;

  return {
    title: guide.seoTitle,
    description: guide.seoDescription,
    alternates: { canonical },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
      url: canonical,
      siteName: 'BeautyHelper',
      images: [
        {
          url: '/nb_master_step1.jpg',
          width: 1200,
          height: 630,
          alt: guide.h1,
        },
      ],
      type: 'article',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.seoTitle,
      description: guide.seoDescription,
      images: ['/nb_master_step1.jpg'],
    },
  };
}

export default function BeautyHelperGuidePage({ params }: PageProps) {
  const guide = getBeautyGuide(params.guide);
  if (!guide) {
    notFound();
  }

  const matchedProducts = PRODUCTS.filter((p) => {
    if (guide.filterSeason && p.season !== guide.filterSeason) return false;
    if (guide.filterCategory && p.category !== guide.filterCategory) return false;
    return true;
  });

  const otherGuides = BEAUTYHELPER_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 6);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faq.map((item) => ({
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
            Browse All {PRODUCTS.length} Shades &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
          {guide.category} · {matchedProducts.length} CURATED SKUS
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-neutral-950 md:text-5xl md:leading-[1.12]">
          {guide.h1}
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-neutral-600 md:text-base">
          {guide.lead}
        </p>

        {/* Shade Table */}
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
              {matchedProducts.map((p) => {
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

        {/* Principles */}
        <section className="mt-12">
          <h2 className="text-xl font-bold tracking-tight text-neutral-950 md:text-2xl">
            {guide.sectionsHeading}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {guide.sections.map((sec, idx) => (
              <article
                key={sec.title}
                className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-6"
              >
                <span className="font-mono text-xs font-semibold text-neutral-400">
                  0{idx + 1}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-neutral-950">{sec.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{sec.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Cross-Links */}
        <section className="mt-12 rounded-2xl bg-neutral-950 p-6 text-white md:p-8">
          <h2 className="text-xl font-bold">Unsure of Your 12-Tone Personal Color Season?</h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-neutral-300">
            Test warm vs. cool shades free with PersonalColorHelper or filter all {PRODUCTS.length} curated K-Beauty SKUs on BeautyHelper.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/beautyhelper"
              className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-neutral-950"
            >
              Open Full BeautyHelper Finder &rarr;
            </Link>
            <Link
              href="/beautyhelper/routine-builder"
              className="rounded-full border border-neutral-600 px-5 py-2.5 text-xs font-semibold text-white"
            >
              Free Routine &amp; Conflict Checker &rarr;
            </Link>
            <Link
              href="/colorhelper"
              className="rounded-full border border-neutral-600 px-5 py-2.5 text-xs font-semibold text-white"
            >
              12-Season Color Guide &rarr;
            </Link>
            <Link
              href="/beautyhelper/olive-young-best-sellers-2026"
              className="rounded-full border border-neutral-600 px-5 py-2.5 text-xs font-semibold text-white"
            >
              Olive Young Best Sellers 2026 &rarr;
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-12 rounded-2xl border border-neutral-200 bg-white p-6 md:p-8">
          <h2 className="text-2xl font-bold text-neutral-950">Frequently Asked Questions</h2>
          <div className="mt-5 space-y-4">
            {guide.faq.map((item) => (
              <div key={item.q} className="border-b border-neutral-100 pb-4 last:border-b-0 last:pb-0">
                <h3 className="text-sm font-bold text-neutral-950">{item.q}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* More Guides */}
        <section className="mt-12 border-t border-neutral-200 pt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-neutral-500">
            More K-Beauty Shade Guides
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {otherGuides.map((other) => (
              <Link
                key={other.slug}
                href={`/beautyhelper/${other.slug}`}
                className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 transition hover:border-neutral-950"
              >
                <p className="text-[11px] font-medium text-neutral-500">{other.category}</p>
                <p className="mt-1 text-sm font-bold text-neutral-950">{other.h1} &rarr;</p>
              </Link>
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
