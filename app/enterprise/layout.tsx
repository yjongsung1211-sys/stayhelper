import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CellHana Private | 기밀 유출 0% 기업 전용 프라이빗 AI 회의록 & 사내 문서 비서',
  description:
    '외부 AI API 호출 0%. 네오클라우드 고객사 전용 격리 GPU에서 3영업일 만에 도입하는 기업용 보안 AI 회의록(Whisper) + 사내 계약서/PDF RAG 비서. 월 79만 원부터.',
  openGraph: {
    title: 'CellHana Private — 기밀 유출 0% 기업 전용 프라이빗 AI',
    description:
      '구축비 수억 원 없이 월 79만~150만 원으로 도입하는 법무·회계·제조·컨설팅 전용 격리 GPU AI 워크스페이스.',
    type: 'website',
  },
};

export default function EnterpriseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
