import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { STYLINGHELPER_GUIDES, getStylingGuide } from '@/lib/stylinghelper-guides';

interface PageProps {
  params: { guide: string };
}

export function generateStaticParams() {
  return STYLINGHELPER_GUIDES.map((g) => ({ guide: g.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const guide = getStylingGuide(params.guide);
  if (!guide) {
    return { title: 'Styling Guide | StylingHelper' };
  }

  const canonical = `https://www.stylinghelper.com/stylinghelper/${guide.slug}`;

  return {
    title: guide.seoTitle,
    description: guide.seoDescription,
    alternates: { canonical },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
      url: canonical,
      type: 'article',
      locale: 'en_US',
    },
  };
}

export default function StylingHelperGuidePage({ params }: PageProps) {
  const guide = getStylingGuide(params.guide);
  if (!guide) {
    notFound();
  }

  const otherGuides = STYLINGHELPER_GUIDES.filter((g) => g.slug !== guide.slug);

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
    <div className="min-h-screen bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link
            href="/stylinghelper"
            className="text-sm font-bold tracking-tight text-[#0F172A] hover:opacity-75"
          >
            &larr; STYLINGHELPER
          </Link>
          <Link
            href="/stylinghelper"
            className="rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Browse Lookbooks Free &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 md:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            {guide.category}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] md:text-5xl md:leading-[1.12]">
            {guide.h1}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
            {guide.lead}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/stylinghelper"
              className="rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Browse Curated Lookbooks Free &rarr;
            </Link>
            <a
              href="https://personalcolorhelper.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition hover:border-[#0F172A]"
            >
              Check Your Color Tone Free &#8599;
            </a>
          </div>
        </div>

        <section className="mt-14">
          <h2 className="text-xl font-bold tracking-tight text-[#0F172A] md:text-2xl">
            {guide.pointsHeading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {guide.points.map((item, idx) => (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <span className="font-mono text-xs font-semibold text-slate-400">
                  0{idx + 1}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-[#0F172A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-[#0F172A] bg-[#0F172A] p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
            FREE LOOKBOOK BROWSING · OPTIONAL PRO TRY-ON
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight md:text-2xl">
            {guide.ctaHeadline}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            {guide.ctaCopy}
          </p>
          <p className="mt-3 text-xs text-slate-400">
            Free: Browse all curated lookbooks &amp; curated retailer links &middot; Pro: $19 every 30 days (auto-renews, cancel anytime with 1 click) for personal photo try-on.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/stylinghelper"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-100"
            >
              Explore Lookbooks Free &rarr;
            </Link>
            <Link
              href="/stylinghelper/capsule-builder"
              className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              Open Capsule Builder
            </Link>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
            Frequently Asked Questions
          </h2>
          <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {guide.faq.map((item) => (
              <div key={item.q} className="p-5">
                <h3 className="text-sm font-bold text-[#0F172A]">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
            More Smart Styling Guides
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {otherGuides.map((other) => (
              <Link
                key={other.slug}
                href={`/stylinghelper/${other.slug}`}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition hover:border-[#0F172A]"
              >
                <p className="text-[11px] font-medium text-slate-500">{other.category}</p>
                <p className="mt-1 text-sm font-bold text-[#0F172A]">{other.h1} &rarr;</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
