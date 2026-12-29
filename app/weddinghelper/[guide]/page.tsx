import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { WEDDINGHELPER_GUIDES, getWeddingGuide } from '@/lib/weddinghelper-guides';

interface PageProps {
  params: { guide: string };
}

export function generateStaticParams() {
  return WEDDINGHELPER_GUIDES.map((g) => ({ guide: g.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const guide = getWeddingGuide(params.guide);
  if (!guide) {
    return { title: 'Wedding Photo Planning Guide | WeddingHelper' };
  }

  const canonical = `https://www.weddinghelper.love/weddinghelper/${guide.slug}`;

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

export default function WeddingHelperGuidePage({ params }: PageProps) {
  const guide = getWeddingGuide(params.guide);
  if (!guide) {
    notFound();
  }

  const otherGuides = WEDDINGHELPER_GUIDES.filter((g) => g.slug !== guide.slug);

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

      {/* Clean Minimal Top Bar */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link
            href="/weddinghelper"
            className="text-sm font-bold tracking-tight text-[#0F172A] hover:opacity-75"
          >
            &larr; WEDDINGHELPER
          </Link>
          <Link
            href="/weddinghelper"
            className="rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Free 12-Concept Preview &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 md:py-16">
        {/* Hero */}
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
              href="/weddinghelper"
              className="rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Preview 12 Concepts Free &rarr;
            </Link>
            <Link
              href="/weddinghelper/gallery"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition hover:border-[#0F172A]"
            >
              Browse Sample Gallery
            </Link>
          </div>
        </div>

        {/* 4-Point Planning Checklist */}
        <section className="mt-14">
          <h2 className="text-xl font-bold tracking-tight text-[#0F172A] md:text-2xl">
            {guide.checklistHeading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {guide.checklist.map((item, idx) => (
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

        {/* Transparent Pricing & Conversion Banner */}
        <section className="mt-14 rounded-2xl border border-[#0F172A] bg-[#0F172A] p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
            ONE-TIME PRICING · NO SUBSCRIPTION
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight md:text-2xl">
            {guide.ctaHeadline}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            {guide.ctaCopy}
          </p>
          <p className="mt-3 text-xs text-slate-400">
            Free: 12 sample concepts &middot; Classic: $15 one-time (20 images) &middot; Grand VIP: $29 one-time (240 images). Private photo processing; AI previews are a planning reference.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/weddinghelper"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-100"
            >
              Start Free Preview &rarr;
            </Link>
            <Link
              href="/weddinghelper/gallery"
              className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              View Sample Gallery
            </Link>
            <Link
              href="/weddinghelper/budget-calculator"
              className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              Budget Calculator
            </Link>
            <Link
              href="/weddinghelper/city-cost-comparison"
              className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              12-City Cost Matrix
            </Link>
          </div>
        </section>

        {/* FAQ */}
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

        {/* Internal Cross-Links */}
        <section className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
            More Destination Wedding Photo Guides
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {otherGuides.map((other) => (
              <Link
                key={other.slug}
                href={`/weddinghelper/${other.slug}`}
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
