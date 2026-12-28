import type { Metadata } from 'next';
import ColorSeasonQuiz from '@/components/ColorSeasonQuiz';

const CANONICAL = 'https://personalcolorhelper.com/colorhelper/season-quiz';

export const metadata: Metadata = {
  title: 'Free 16-Season Personal Color Quiz | ColorHelper',
  description:
    'Take a free 6-question personal color self-quiz to identify your undertone, contrast level, and closest seasonal palette with zero login required.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'Free 16-Season Personal Color Quiz | ColorHelper',
    description:
      'Discover your seasonal color match in 6 quick daylight questions, then confirm with free virtual draping.',
    url: CANONICAL,
    type: 'website',
    locale: 'en_US',
  },
};

export default function ColorSeasonQuizPage() {
  return <ColorSeasonQuiz />;
}
