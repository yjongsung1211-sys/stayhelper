'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import productsData from '@/data/beautyhelper_products.json';
import {
  BeautyProduct,
  getRetailerButtonLabel,
  getVisibleRetailerLinks,
} from '@/lib/beautyhelper';

function track(target: Window & { dataLayer?: IArguments[] }, id: string, retailer: string, kind: string, sku: string) {
  const seller =
    retailer === 'Amazon US'
      ? 'amazon_us'
      : retailer === 'Olive Young US'
        ? 'olive_young_us'
        : retailer === 'Olive Young Global'
          ? 'olive_young_global'
          : undefined;
  if (typeof seller !== 'string' || !/^G-[A-Z0-9]+$/.test(id) || !/^(product|search)$/.test(kind) || !/^[a-zA-Z0-9_-]{1,70}$/.test(sku)) return false;
  try {
    if (target.localStorage.getItem('beautyhelper.analytics') !== 'granted') return false;
    const doc = target.document;
    const queue = target.dataLayer ??= [];
    const tag = function (..._args: unknown[]) { queue.push(arguments); };
    if (!doc.getElementById('beautyhelper-ga')) {
      const script = doc.createElement('script');
      script.id = 'beautyhelper-ga';
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
      tag('js', new Date());
      tag('config', id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
      doc.head.appendChild(script);
    }
    tag('event', 'beauty_retailer_click', { send_to: id, page_location: 'https://personalcolorhelper.com/beautyhelper', page_referrer: '', retailer: seller, link_kind: kind, sku_id: sku });
    return true;
  } catch { return false; }
}

const PRODUCTS: BeautyProduct[] = productsData as BeautyProduct[];
const SEASONS = ['All', 'Spring Warm', 'Summer Cool', 'Autumn Warm', 'Winter Cool'] as const;

export default function BeautyHelperPage() {
  const [selectedSeason, setSelectedSeason] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState<string>('');
  const rawAnalyticsId = process.env.NEXT_PUBLIC_BEAUTY_GA_ID ?? '';
  const analyticsId = /^G-[A-Z0-9]+$/.test(rawAnalyticsId) ? rawAnalyticsId : '';
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  useEffect(() => {
    if (!analyticsId) return;
    try {
      const enabled = window.localStorage.getItem('beautyhelper.analytics') === 'granted';
      Object.assign(window, { ['ga-disable-' + analyticsId]: !enabled });
      setAnalyticsEnabled(enabled);
    } catch { /* Analytics stays off. */ }
  }, [analyticsId]);

  // Dynamic DB aggregation (Zero phantom counts)
  const categories = useMemo(() => {
    const set = new Set<string>(PRODUCTS.map((p) => p.category));
    return ['All', ...Array.from(set)];
  }, []);

  const seasonCounts = useMemo(() => {
    const map: Record<string, number> = { All: PRODUCTS.length };
    for (const p of PRODUCTS) {
      map[p.season] = (map[p.season] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (selectedSeason !== 'All' && p.season !== selectedSeason) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (
        q &&
        !`${p.brand} ${p.name} ${p.shade} ${p.subtone} ${p.category}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedSeason, selectedCategory, query]);

  return (
    <div className="min-h-screen bg-white text-neutral-950 selection:bg-neutral-900 selection:text-white">
      {/* Top Minimal Header */}
      <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold tracking-tight text-neutral-950">
              BEAUTYHELPER
            </span>
            <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600">
              100% Free Forever &middot; K-Beauty Shade Finder
            </span>
          </div>
          <div className="flex items-center gap-3">
            {analyticsId && (
              <a
                href="#analytics-preferences"
                className="hidden text-[11px] font-medium text-neutral-500 underline-offset-4 transition hover:text-neutral-900 hover:underline sm:inline"
              >
                Analytics: {analyticsEnabled ? 'On' : 'Off'}
              </a>
            )}
            <Link
              href="/colorhelper"
              className="rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-800 transition hover:border-neutral-900 hover:text-neutral-950"
            >
              ColorHelper: Free Preview &rarr;
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section (Clean White-Black Minimal) */}
      <section className="border-b border-neutral-100 bg-neutral-50/60">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            K-BEAUTY SHADE FINDER &middot; BEAUTYHELPER
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-neutral-950 md:text-5xl md:leading-[1.12]">
            Find Korean makeup shades that suit you.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-600 md:text-base">
            Choose your color season to see matching lip tints, blushes, eyeshadows, and cushions. You can browse without knowing your season.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="#shade-finder"
              className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-neutral-800"
            >
              Browse makeup shades
            </a>
            <Link
              href="/colorhelper"
              className="text-xs font-semibold text-neutral-700 underline decoration-neutral-300 underline-offset-4 transition hover:text-neutral-950 hover:decoration-neutral-950"
            >
              Not sure of your season? Try the free color preview &rarr;
            </Link>
          </div>

          <p className="mt-3 max-w-2xl text-xs text-neutral-500">
            BeautyHelper is free to browse matching makeup shades. ColorHelper helps you discover your tone with a free color preview and an optional $1 paid full report.
          </p>

          {/* Season Filter Bar */}
          <div id="shade-finder" className="mt-8 scroll-mt-24 border-t border-neutral-200/80 pt-6">
            <div className="flex flex-wrap items-center gap-2">
              {SEASONS.map((season) => {
                const active = selectedSeason === season;
                return (
                  <button
                    key={season}
                    onClick={() => setSelectedSeason(season)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-neutral-950 text-white shadow-xs'
                        : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                    }`}
                  >
                    {season}{' '}
                    <span className={active ? 'text-neutral-300' : 'text-neutral-400'}>
                      ({seasonCounts[season] || 0})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Secondary Category + Search */}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-neutral-200 text-neutral-950 font-semibold'
                        : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search brand, shade, or subtone (e.g. Bare Grape, Clio)..."
                className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-2 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none sm:w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-xs font-medium text-neutral-500">
            Showing <strong className="text-neutral-950">{filtered.length}</strong> of {PRODUCTS.length} curated items
          </p>
          <span className="text-[11px] text-neutral-400">
            Verified product links &amp; retailer search &middot; Live pricing paused
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const visibleLinks = getVisibleRetailerLinks(item);

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-400 hover:shadow-sm"
              >
                <div>
                  {/* Header Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                        {item.brand} &middot; {item.category}
                      </span>
                      <h2 className="mt-1 text-base font-bold text-neutral-950">{item.name}</h2>
                      <p className="text-xs font-semibold text-neutral-700">{item.shade}</p>
                    </div>
                    <div
                      title={`Shade Swatch: ${item.shade}`}
                      className="h-11 w-11 shrink-0 rounded-full border border-neutral-200 shadow-inner"
                      style={{ backgroundColor: item.swatchHex }}
                    />
                  </div>

                  {/* Season Tags */}
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] font-semibold text-neutral-800">
                      {item.subtone}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-neutral-600">{item.whyItFits}</p>
                </div>

                {/* Verified Retailer Links */}
                <div className="mt-5 space-y-2 border-t border-neutral-100 pt-4">
                  {visibleLinks.length > 0 ? (
                    visibleLinks.map((link) => {
                      const isDirectProduct = link.kind === 'product';
                      const label = getRetailerButtonLabel(link);

                      if (isDirectProduct) {
                        return (
                          <a
                            key={`${link.retailer}-${link.kind}`}
                            href={link.url as string}
                            onClick={() => { track(window, analyticsId, link.retailer, link.kind, item.id); }}
                            onAuxClick={(event) => { if (event.button === 1) track(window, analyticsId, link.retailer, link.kind, item.id); }}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
                              link.availabilityNote
                                ? 'border border-neutral-300 bg-neutral-100 text-neutral-800 hover:border-neutral-500'
                                : 'border border-neutral-900 bg-neutral-950 text-white hover:bg-neutral-800'
                            }`}
                          >
                            <span className="font-medium">{label}</span>
                            <span className="font-semibold">
                              {link.availabilityNote ? 'Official Page (Sold Out) \u2192' : 'Product Page \u2192'}
                            </span>
                          </a>
                        );
                      }

                      return (
                        <a
                          key={`${link.retailer}-${link.kind}`}
                          href={link.url as string}
                          onClick={() => { track(window, analyticsId, link.retailer, link.kind, item.id); }}
                          onAuxClick={(event) => { if (event.button === 1) track(window, analyticsId, link.retailer, link.kind, item.id); }}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-700 transition hover:border-neutral-400 hover:bg-white"
                        >
                          <span className="font-medium">{label}</span>
                          <span className="font-bold">&rarr;</span>
                        </a>
                      );
                    })
                  ) : (
                    <p className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-500">
                      Retailer links pending verification
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {analyticsId && (
          <section
            id="analytics-preferences"
            className="mt-12 scroll-mt-24 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
                Optional Analytics Preferences
              </h3>
              <span className="rounded-full border border-neutral-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-neutral-600">
                {analyticsEnabled ? 'Enabled · Uncheck anytime to withdraw' : 'Off by default'}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
              Retailer-click analytics (Google Analytics) is off by default and never required to browse BeautyHelper. You can opt in or withdraw consent at any time below.
            </p>
            <label className="mt-3 inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-neutral-800">
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(event) => {
                  const enabled = event.currentTarget.checked;
                  try {
                    window.localStorage.setItem('beautyhelper.analytics', enabled ? 'granted' : 'denied');
                    Object.assign(window, { ['ga-disable-' + analyticsId]: !enabled });
                    setAnalyticsEnabled(enabled);
                  } catch {
                    setAnalyticsEnabled(false);
                  }
                }}
              />
              Allow optional retailer-click analytics (Google Analytics)
            </label>
          </section>
        )}

        {/* Cross-Promotion Hub: Helper Family Ecosystem */}
        <section className="mt-14 border-t border-neutral-200 pt-10">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                THE HELPER FAMILY ECOSYSTEM
              </p>
              <h3 className="mt-1 text-xl font-bold text-neutral-950">
                More Free &amp; Curated Tools Built for You
              </h3>
            </div>
            <p className="text-xs text-neutral-500">
              BeautyHelper is 100% free for visitors with no paywalls.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/colorhelper"
              className="group rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 transition hover:border-neutral-900 hover:bg-white"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                FREE COLOR PREVIEW &middot; OPTIONAL $1 FULL REPORT
              </span>
              <h4 className="mt-1.5 text-sm font-bold text-neutral-950 group-hover:underline">
                ColorHelper (PersonalColorHelper) &rarr;
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                Not sure of your season yet? Try the free virtual fabric draping preview, or unlock the optional $1 full 12-season report.
              </p>
            </Link>

            <a
              href="https://stylinghelper.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 transition hover:border-neutral-900 hover:bg-white"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                US AUTHORIZED RETAILERS
              </span>
              <h4 className="mt-1.5 text-sm font-bold text-neutral-950 group-hover:underline">
                StylingHelper &rarr;
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                Browse 89 curated Seoul &amp; quiet luxury lookbooks with Shopbop &amp; Nordstrom links.
              </p>
            </a>

            <a
              href="https://weddinghelper.love"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 transition hover:border-neutral-900 hover:bg-white"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                DESTINATION PRE-WEDDING
              </span>
              <h4 className="mt-1.5 text-sm font-bold text-neutral-950 group-hover:underline">
                WeddingHelper &rarr;
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                Preview pre-wedding portraits in Lake Como, Bali, and Paris while preserving real facial features.
              </p>
            </a>

            <a
              href="https://www.thestayhelper.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 transition hover:border-neutral-900 hover:bg-white"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                LUXURY STAY CONSULTATIONS
              </span>
              <h4 className="mt-1.5 text-sm font-bold text-neutral-950 group-hover:underline">
                StayHelper &rarr;
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                Explore 5-star sanctuaries and request Fora Travel stay consultations (rates &amp; perks confirmed upon inquiry).
              </p>
            </a>
          </div>

          <p className="mt-6 text-center text-[11px] text-neutral-400">
            Disclosure: BeautyHelper is completely free to use with no paywalls. Links open verified product pages or retailer search results directly; check each retailer page for current pricing and availability.
            {analyticsId && (
              <>
                {' '}
                <a href="#analytics-preferences" className="underline underline-offset-2 hover:text-neutral-700">
                  Manage analytics preferences
                </a>
                .
              </>
            )}
          </p>
        </section>
      </main>
    </div>
  );
}
