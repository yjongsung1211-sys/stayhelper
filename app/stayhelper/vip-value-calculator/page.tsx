import type { Metadata } from 'next';
import StayVipCalculator from '@/components/StayVipCalculator';
import ToolJsonLd from '@/components/ToolJsonLd';

const CANONICAL = 'https://www.thestayhelper.com/stayhelper/vip-value-calculator';

export const metadata: Metadata = {
  title: 'Fora VIP Hotel Perks vs OTA Calculator (Free) | StayHelper',
  description:
    'Estimate real savings on luxury hotels by comparing standard OTA rates against eligible free-night promos, daily breakfast for two, and property credits.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'Fora VIP Hotel Perks vs OTA Calculator | StayHelper',
    description:
      'Compare flexible official hotel rates with complimentary VIP perks versus standard room-only OTA totals—no login required.',
    url: CANONICAL,
    type: 'website',
    locale: 'en_US',
  },
};

export default function StayVipCalculatorPage() {
  return (
    <>
      <ToolJsonLd
        name="StayHelper VIP Hotel Perks Calculator"
        description="Free calculator comparing flexible official hotel rates with complimentary VIP perks and free-night offers against room-only bookings."
        url={CANONICAL}
        category="TravelApplication"
      />
      <StayVipCalculator />
    </>
  );
}
