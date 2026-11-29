import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Zero-Cost TTS Studio | 한·영·스·일·중 AI 성우 스튜디오',
  description:
    '비용 $0 Edge-TTS 기반 다국어 AI 성우 웹 스튜디오. 한국어·영어·스페인어·일본어·중국어 나레이션을 즉시 미리듣기 및 MP3 다운로드할 수 있습니다.',
};

export default function TtsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
