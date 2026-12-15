import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://stylinghelper.com'),
  alternates: {
    canonical: 'https://stylinghelper.com',
  },
  title: 'StylingHelper US — Shop Curated Seoul K-Fashion Lookbooks',
  description:
    'Explore curated Seoul street aesthetics & Korean styling formulas across 89 full-outfit lookbooks. Check current stock, pricing, and sizing directly on retailer sites.',
  keywords: [
    'Korean Fashion',
    'K-Style',
    'Seoul Streetwear',
    'Seongsu Core',
    'Quiet Luxury',
    'Shopbop',
    'Nordstrom',
    'Fashion Lookbook',
    'AI Stylist',
  ],
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    title: 'StylingHelper US — Click Any Look, Shop the Outfit',
    description:
      'Curated Seoul K-Fashion aesthetics across 89 full-outfit lookbooks. Inspect garment pins and open curated Shopbop & Nordstrom links.',
    url: 'https://stylinghelper.com',
    siteName: 'StylingHelper US',
    images: [
      {
        url: '/images/looks/look_01_quiet_luxury_final.jpg',
        width: 1200,
        height: 630,
        alt: 'StylingHelper Seoul K-Fashion Editorial Lookbook',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StylingHelper US — Click Any Look, Shop the Outfit',
    description:
      'Curated Seoul K-Fashion aesthetics across 89 full-outfit lookbooks. Inspect garment pins and open curated Shopbop & Nordstrom links.',
    images: ['/images/looks/look_01_quiet_luxury_final.jpg'],
  },
};

const stylingJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'StylingHelper US',
  url: 'https://stylinghelper.com',
  applicationCategory: 'ShoppingApplication',
  operatingSystem: 'Web',
  description: 'Curated Seoul K-Fashion lookbook with linked US retail pieces.',
};

export default function StylingHelperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(stylingJsonLd) }}
      />
      {children}
    </>
  );
}
