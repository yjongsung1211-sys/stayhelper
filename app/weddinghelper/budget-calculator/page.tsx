import type { Metadata } from 'next';
import WeddingBudgetCalculator from '@/components/WeddingBudgetCalculator';
import ToolJsonLd from '@/components/ToolJsonLd';

const CANONICAL = 'https://www.weddinghelper.love/weddinghelper/budget-calculator';

export const metadata: Metadata = {
  title: 'Free Wedding Budget & Timeline Calculator | WeddingHelper',
  description:
    'Break down your wedding budget across venue, photography, attire, florals, and contingency buffer—plus track a 12-month planning checklist free.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'Free Wedding Budget & Timeline Calculator | WeddingHelper',
    description:
      'Plan wedding spend per guest, compare styles, and track milestones with zero login required.',
    url: CANONICAL,
    type: 'website',
    locale: 'en_US',
  },
};

export default function WeddingBudgetCalculatorPage() {
  return (
    <>
      <ToolJsonLd
        name="WeddingHelper Budget & Timeline Calculator"
        description="Free wedding budget allocator across venue, photography, attire, florals, and contingency buffer with a 12-month checklist."
        url={CANONICAL}
        category="FinanceApplication"
      />
      <WeddingBudgetCalculator />
    </>
  );
}
