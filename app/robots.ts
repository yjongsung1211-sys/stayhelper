import { MetadataRoute } from 'next';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  const host = (headers().get('x-forwarded-host') || headers().get('host') || '').toLowerCase();

  let sitemap = 'https://personalcolorhelper.com/sitemap.xml';
  if (host.includes('weddinghelper')) {
    sitemap = 'https://www.weddinghelper.love/sitemap.xml';
  } else if (host.includes('stylinghelper')) {
    sitemap = 'https://www.stylinghelper.com/sitemap.xml';
  } else if (host.includes('thestayhelper') || host.includes('stayhelper')) {
    sitemap = 'https://www.thestayhelper.com/sitemap.xml';
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap,
  };
}
