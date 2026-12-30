import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import AestheticDnaStudio from '@/components/AestheticDnaStudio';
import ToolJsonLd from '@/components/ToolJsonLd';

const CANONICAL = 'https://personalcolorhelper.com/aesthetic-dna';

export const metadata: Metadata = {
  title: 'Free Aesthetic DNA Quiz: Match Your Stay, Wardrobe, Room & K-Beauty | Helper',
  description:
    'Take a 45-second 7-question visual quiz to discover your luxury aesthetic archetype across StayHelper, StylingHelper, RoomHelper, ColorHelper, BeautyHelper, and SeoulHelper.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'Free Aesthetic DNA Quiz | Helper Studio Suite',
    description:
      'Discover your taste archetype across 6 lifestyle platforms and export a clean PNG Aesthetic DNA Passport card—no login required.',
    url: CANONICAL,
    type: 'website',
    locale: 'en_US',
  },
};

export default function AestheticDnaPage() {
  return (
    <>
      <ToolJsonLd
        name="Helper Aesthetic DNA Studio"
        description="Free 45-second aesthetic archetype diagnostic connecting luxury stays, wardrobe styling, room lighting, personal color, K-beauty, and Seoul itineraries."
        url={CANONICAL}
        category="LifestyleApplication"
      />
      <Suspense
        fallback={
          <div className="min-h-screen bg-white px-5 py-20 text-center text-sm text-slate-500">
            Loading Aesthetic DNA Studio...
          </div>
        }
      >
        <AestheticDnaStudio />
      </Suspense>
    </>
  );
}
