import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { COLORHELPER_SEASONS } from '@/lib/colorhelper-seasons';
import { STAYHELPER_GUIDES } from '@/lib/stayhelper-guides';
import { STYLINGHELPER_GUIDES } from '@/lib/stylinghelper-guides';
import { BEAUTYHELPER_GUIDES } from '@/lib/beautyhelper-guides';
import { WEDDINGHELPER_GUIDES } from '@/lib/weddinghelper-guides';
import { ROOMHELPER_GUIDES } from '@/lib/roomhelper-guides';
import { SEOULHELPER_GUIDES } from '@/lib/seoulhelper-guides';

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const host = (headers().get('x-forwarded-host') || headers().get('host') || '').toLowerCase();

  if (host.includes('weddinghelper')) {
    const weddingGuideEntries: MetadataRoute.Sitemap = WEDDINGHELPER_GUIDES.map((g) => ({
      url: `https://www.weddinghelper.love/weddinghelper/${g.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    }));
    return [
      { url: 'https://www.weddinghelper.love', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
      { url: 'https://www.weddinghelper.love/gallery', lastModified: now, changeFrequency: 'daily', priority: 0.9 },
      { url: 'https://www.weddinghelper.love/weddinghelper/budget-calculator', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: 'https://www.weddinghelper.love/weddinghelper/city-cost-comparison', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      ...weddingGuideEntries,
    ];
  }

  if (host.includes('stylinghelper')) {
    const stylingGuideEntries: MetadataRoute.Sitemap = STYLINGHELPER_GUIDES.map((g) => ({
      url: `https://www.stylinghelper.com/stylinghelper/${g.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    }));
    return [
      { url: 'https://www.stylinghelper.com', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
      { url: 'https://www.stylinghelper.com/stylinghelper/capsule-builder', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      ...stylingGuideEntries,
    ];
  }

  if (host.includes('thestayhelper') || host.includes('stayhelper')) {
    const stayGuideEntries: MetadataRoute.Sitemap = STAYHELPER_GUIDES.map((g) => ({
      url: `https://www.thestayhelper.com/stayhelper/${g.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    }));
    return [
      { url: 'https://www.thestayhelper.com', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
      { url: 'https://www.thestayhelper.com/stayhelper/vip-value-calculator', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: 'https://www.thestayhelper.com/stayhelper/compare', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      ...stayGuideEntries,
    ];
  }

  // Default: personalcolorhelper.com (ColorHelper + BeautyHelper + LoopShadow + SeoulHelper)
  const colorHelperEntries: MetadataRoute.Sitemap = COLORHELPER_SEASONS.map((season) => ({
    url: `https://personalcolorhelper.com/colorhelper/${season.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.95,
  }));

  const beautyGuideEntries: MetadataRoute.Sitemap = BEAUTYHELPER_GUIDES.map((g) => ({
    url: `https://personalcolorhelper.com/beautyhelper/${g.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.95,
  }));

  const roomGuideEntries: MetadataRoute.Sitemap = ROOMHELPER_GUIDES.map((g) => ({
    url: `https://personalcolorhelper.com/roomhelper/${g.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.95,
  }));

  const seoulGuideEntries: MetadataRoute.Sitemap = SEOULHELPER_GUIDES.map((g) => ({
    url: `https://personalcolorhelper.com/seoulhelper/${g.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.95,
  }));

  return [
    { url: 'https://personalcolorhelper.com', lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: 'https://personalcolorhelper.com/aesthetic-dna', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/colorhelper/season-quiz', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    ...colorHelperEntries,
    { url: 'https://personalcolorhelper.com/roomhelper', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: 'https://personalcolorhelper.com/roomhelper/mood-simulator', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    ...roomGuideEntries,
    { url: 'https://personalcolorhelper.com/seoulhelper', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: 'https://personalcolorhelper.com/seoulhelper/best-5-star-hotels-seoul', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/seoulhelper/korea-tax-refund-guide', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/seoulhelper/guia-seul-tax-free', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/seoulhelper/incheon-airport-to-seoul-guide', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/seoulhelper/seongsu-dong-guide-2026', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/seoulhelper/itinerary-builder', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/seoulhelper/airport-transit-calculator', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    ...seoulGuideEntries,
    { url: 'https://personalcolorhelper.com/beautyhelper', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: 'https://personalcolorhelper.com/beautyhelper/routine-builder', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/beautyhelper/olive-young-best-sellers-2026', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    ...beautyGuideEntries,
    { url: 'https://personalcolorhelper.com/loopshadow', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: 'https://personalcolorhelper.com/loopshadow/kr', lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: 'https://personalcolorhelper.com/enterprise', lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
  ];
}
