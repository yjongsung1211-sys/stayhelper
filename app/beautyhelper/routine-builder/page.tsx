import type { Metadata } from 'next';
import BeautyRoutineBuilder from '@/components/BeautyRoutineBuilder';
import ToolJsonLd from '@/components/ToolJsonLd';

const CANONICAL = 'https://personalcolorhelper.com/beautyhelper/routine-builder';

export const metadata: Metadata = {
  title: 'Free K-Beauty Routine & Ingredient Conflict Checker | BeautyHelper',
  description:
    'Build a custom AM/PM K-Beauty routine, check retinol, vitamin C, and AHA/BHA layering conflicts, and match personal-color shade picks free.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'Free K-Beauty Routine & Ingredient Conflict Checker | BeautyHelper',
    description:
      'Check skincare ingredient conflicts and generate your personalized AM/PM routine—no login required.',
    url: CANONICAL,
    type: 'website',
    locale: 'en_US',
  },
};

export default function BeautyRoutineBuilderPage() {
  return (
    <>
      <ToolJsonLd
        name="BeautyHelper K-Beauty Routine & Ingredient Conflict Checker"
        description="Free AM/PM K-Beauty routine builder that checks retinol, vitamin C, and AHA/BHA layering conflicts."
        url={CANONICAL}
        category="LifestyleApplication"
      />
      <BeautyRoutineBuilder />
    </>
  );
}
