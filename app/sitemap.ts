import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { COLORHELPER_SEASONS } from '@/lib/colorhelper-seasons';

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const host = (headers().get('x-forwarded-host') || headers().get('host') || '').toLowerCase();

  if (host.includes('weddinghelper')) {
    return [
      { url: 'https://www.weddinghelper.love', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
      { url: 'https://www.weddinghelper.love/gallery', lastModified: now, changeFrequency: 'daily', priority: 0.9 },
      { url: 'https://www.weddinghelper.love/weddinghelper/lake-como-wedding-photo-guide', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: 'https://www.weddinghelper.love/weddinghelper/amalfi-coast-elopement-photos', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: 'https://www.weddinghelper.love/weddinghelper/destination-wedding-photo-budget', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: 'https://www.weddinghelper.love/weddinghelper/ai-wedding-portrait-preview-guide', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    ];
  }

  if (host.includes('stylinghelper')) {
    return [
      { url: 'https://www.stylinghelper.com', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
      { url: 'https://www.stylinghelper.com/stylinghelper/quiet-luxury-capsule-wardrobe-2026', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: 'https://www.stylinghelper.com/stylinghelper/three-anchor-pieces-outfit-formula', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: 'https://www.stylinghelper.com/stylinghelper/work-to-dinner-minimalist-outfits', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: 'https://www.stylinghelper.com/stylinghelper/stop-impulse-fashion-buys-guide', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    ];
  }

  if (host.includes('thestayhelper') || host.includes('stayhelper')) {
    return [
      { url: 'https://www.thestayhelper.com', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
      { url: 'https://www.thestayhelper.com/stayhelper/best-luxury-hotels-kyoto', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: 'https://www.thestayhelper.com/stayhelper/amalfi-coast-luxury-hotels-2026', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: 'https://www.thestayhelper.com/stayhelper/maldives-overwater-villas-guide', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: 'https://www.thestayhelper.com/stayhelper/luxury-hotel-vip-perks-guide', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    ];
  }

  // Default: personalcolorhelper.com (ColorHelper + BeautyHelper + LoopShadow + SeoulHelper)
  const colorHelperEntries: MetadataRoute.Sitemap = COLORHELPER_SEASONS.map((season) => ({
    url: `https://personalcolorhelper.com/colorhelper/${season.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.95,
  }));

  return [
    { url: 'https://personalcolorhelper.com', lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...colorHelperEntries,
    { url: 'https://personalcolorhelper.com/seoulhelper', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: 'https://personalcolorhelper.com/seoulhelper/best-5-star-hotels-seoul', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/seoulhelper/korea-tax-refund-guide', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/seoulhelper/guia-seul-tax-free', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/seoulhelper/incheon-airport-to-seoul-guide', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/seoulhelper/seongsu-dong-guide-2026', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/beautyhelper', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: 'https://personalcolorhelper.com/beautyhelper/olive-young-best-sellers-2026', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: 'https://personalcolorhelper.com/loopshadow', lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: 'https://personalcolorhelper.com/loopshadow/kr', lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: 'https://personalcolorhelper.com/enterprise', lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
  ];
}
