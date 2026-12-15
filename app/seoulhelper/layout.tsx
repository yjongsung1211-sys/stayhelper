import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://personalcolorhelper.com'),
  alternates: {
    canonical: 'https://personalcolorhelper.com/seoulhelper',
  },
  title: 'SeoulHelper — Free Seoul Budget, Tax-Free & Trip Planner',
  description:
    'Calculate instant Korea VAT tax-free refunds, plan your Seoul itinerary across Seongsu, Myeongdong, Hongdae & Gangnam, and compare eSIM & AREX essentials—100% free.',
  openGraph: {
    title: 'SeoulHelper — Free Seoul Budget, Tax-Free & Trip Planner',
    description:
      'Instant Korea VAT tax-free refund calculator, 6-district Seoul itinerary planner, and eSIM/AREX essentials.',
    url: 'https://personalcolorhelper.com/seoulhelper',
    siteName: 'SeoulHelper',
    images: [
      {
        url: '/images/seoulhelper/hero_gyeongbokgung.jpg',
        width: 1200,
        height: 630,
        alt: 'SeoulHelper Free Seoul Trip & Tax-Free Refund Planner',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SeoulHelper — Free Seoul Budget, Tax-Free & Trip Planner',
    description:
      'Instant Korea VAT tax-free refund calculator and 6-district Seoul itinerary planner.',
    images: ['/images/seoulhelper/hero_gyeongbokgung.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'SeoulHelper',
  url: 'https://personalcolorhelper.com/seoulhelper',
  applicationCategory: 'TravelApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  description:
    '100% free Seoul travel utility featuring an instant Korea Tax-Free VAT refund calculator, 6-district itinerary budget planner, and eSIM/AREX essentials.',
};

export default function SeoulHelperLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Noto+Serif+KR:wght@600;700;800&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
