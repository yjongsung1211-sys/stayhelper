import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://personalcolorhelper.com'),
  alternates: {
    canonical: 'https://personalcolorhelper.com/beautyhelper',
  },
  title: 'BeautyHelper — Find Korean Makeup Shades That Suit You',
  description:
    'Choose your color season to see matching Korean lip tints, blushes, eyeshadows, and cushions—or browse all curated K-Beauty shades without knowing your season. 100% free.',
  openGraph: {
    title: 'BeautyHelper — Find Korean Makeup Shades That Suit You',
    description:
      'Browse 49 curated Korean lip tints, blushes, eyeshadows, and cushions matched to your 12-tone color season. 100% free.',
    url: 'https://personalcolorhelper.com/beautyhelper',
    siteName: 'BeautyHelper',
    images: [
      {
        url: '/nb_master_step1.jpg',
        width: 1200,
        height: 630,
        alt: 'BeautyHelper Korean Makeup Shade Finder',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BeautyHelper — Find Korean Makeup Shades That Suit You',
    description:
      'Browse curated Korean lip tints, blushes, eyeshadows, and cushions matched to your color season. 100% free.',
    images: ['/nb_master_step1.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'BeautyHelper',
  url: 'https://personalcolorhelper.com/beautyhelper',
  applicationCategory: 'LifestyleApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  description:
    'Free K-Beauty shade finder to browse Korean lip tints, blushes, eyeshadows, and cushions by color season or without knowing your season.',
};

export default function BeautyHelperLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
