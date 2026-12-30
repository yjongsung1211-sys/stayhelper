import type { Metadata } from 'next';
import StylingCapsuleBuilder from '@/components/StylingCapsuleBuilder';
import ToolJsonLd from '@/components/ToolJsonLd';

const CANONICAL = 'https://www.stylinghelper.com/stylinghelper/capsule-builder';

export const metadata: Metadata = {
  title: 'Free 12-Piece Capsule Wardrobe Builder | StylingHelper',
  description:
    'Plan a balanced 12-piece capsule wardrobe by lifestyle, season, color palette, and budget tier with cost-per-wear estimates—no login required.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'Free 12-Piece Capsule Wardrobe Builder | StylingHelper',
    description:
      'Build 18+ to 27+ coordinated outfits from 12 core pieces tailored to your budget and season.',
    url: CANONICAL,
    type: 'website',
    locale: 'en_US',
  },
};

export default function StylingCapsuleBuilderPage() {
  return (
    <>
      <ToolJsonLd
        name="StylingHelper 12-Piece Capsule Wardrobe Builder"
        description="Free capsule wardrobe planner calculating outfit combinations and cost-per-wear by lifestyle, season, and budget."
        url={CANONICAL}
        category="LifestyleApplication"
      />
      <StylingCapsuleBuilder />
    </>
  );
}
