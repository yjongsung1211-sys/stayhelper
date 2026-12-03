import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BeautyHelper — Find Korean Makeup Shades That Suit You',
  description:
    'Choose your color season to see matching Korean lip tints, blushes, eyeshadows, and cushions—or browse all curated K-Beauty shades without knowing your season. 100% free.',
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
