import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BeautyHelper — Free 12-Season K-Beauty Shade Finder',
  description:
    'Match your exact 12-season Seoul personal color to curated K-Beauty lip tints, cushions, blushes, and eye palettes—100% free forever.',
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
    '100% free 12-season K-Beauty shade finder matching Korean makeup shades to 12-season personal color undertones.',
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
