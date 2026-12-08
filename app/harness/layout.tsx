import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'SoloHarness · 1인 기업 무인 운영 제어판',
  description:
    '비용 $0 · 순수 Python 표준 라이브러리 기반 1인 기업 AI 운영·콘텐츠 검증 하네스 실시간 현황판',
};

export default function HarnessLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">{children}</div>;
}
