import type { Metadata } from 'next';
import RoomMoodSimulator from '@/components/RoomMoodSimulator';
import ToolJsonLd from '@/components/ToolJsonLd';

const CANONICAL = 'https://personalcolorhelper.com/roomhelper/mood-simulator';

export const metadata: Metadata = {
  title: 'Free Room Lighting, Wall Tone & Mood Simulator | RoomHelper',
  description:
    'Preview architectural wall neutrals, wood pairings, and 2700K–6500K lighting layers in real time. Get exact lumen targets, rug sizes, and a 3-anchor furniture budget.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'Free Room Lighting, Wall Tone & Mood Simulator | RoomHelper',
    description:
      'Interactive lighting Kelvin, wall color, wood pairing, and 3-anchor budget planner—export a clean PNG moodboard with zero login.',
    url: CANONICAL,
    type: 'website',
    locale: 'en_US',
  },
};

export default function RoomMoodSimulatorPage() {
  return (
    <>
      <ToolJsonLd
        name="RoomHelper Interactive Lighting & Mood Simulator"
        description="Free browser-based interior mood, Kelvin color temperature, wall tone, rug sizing, and 3-anchor furniture budget simulator."
        url={CANONICAL}
        category="DesignApplication"
      />
      <RoomMoodSimulator />
    </>
  );
}
