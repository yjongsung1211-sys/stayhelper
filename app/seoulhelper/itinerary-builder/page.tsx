import type { Metadata } from 'next';
import SeoulItineraryBuilder from '@/components/SeoulItineraryBuilder';
import ToolJsonLd from '@/components/ToolJsonLd';

const CANONICAL = 'https://personalcolorhelper.com/seoulhelper/itinerary-builder';

export const metadata: Metadata = {
  title: 'Free Seoul 3-Day & 5-Day Itinerary Builder (With Tax Refund) | SeoulHelper',
  description:
    'Generate a customized 3-day or 5-day Seoul walking route by travel style and budget—complete with subway exits and instant VAT refund estimates.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'Seoul 3-Day & 5-Day Itinerary Builder | SeoulHelper',
    description:
      'Build your free Seoul neighborhood itinerary with transit stops and Tax Free shopping math.',
    url: CANONICAL,
    type: 'website',
    locale: 'en_US',
  },
};

export default function SeoulItineraryBuilderPage() {
  return (
    <>
      <ToolJsonLd
        name="SeoulHelper 3-Day & 5-Day Itinerary Builder"
        description="Free Seoul walking itinerary generator with subway exits and instant VAT tax-refund estimates."
        url={CANONICAL}
        category="TravelApplication"
      />
      <SeoulItineraryBuilder />
    </>
  );
}
