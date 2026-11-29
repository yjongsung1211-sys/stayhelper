'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';

const PLANS = [
  {
    name: 'Serverless',
    badge: '10인 이하 전문직 추천',
    price: '월 79만 원',
    setup: '초기 셋업 150만 원 (파일럿 50% 할인 시 75만 원)',
    gpu: '요청 시 전용 GPU 초당 오토스케일링',
    features: [
      '외부 AI API 호출 0% (100% 격리 추론)',
      '로컬 Faster-Whisper 기밀 회의록 자동 요약',
      '사내 계약서·PDF 문서 프라이빗 RAG 검색',
      '모바일·PC 전용 웹 포털 + NDA/DPA 보안 서약서',
    ],
    cta: 'Serverless 파일럿 신청',
    highlight: false,
  },
  {
    name: 'Standard',
    badge: '가장 인기 · 중소·중견기업 표준',
    price: '월 150만 원',
    setup: '초기 셋업 300만 원 (선착순 3개사 150만 원)',
    gpu: '전용 NVIDIA L40S 48GB (평일 업무시간 풀가동 + 야간 절전)',
    features: [
      '고객사 100% 전용 격리 GPU 컨테이너 & 암호화 볼륨',
      '한국어 특화 Qwen 2.5 32B/72B 고속 추론 (대기 0초)',
      '무제한 회의록 전사 + 사내 PDF/문서 RAG 무제한 색인',
      '사내 IP 화이트리스트 · 계약 해지 시 24시간 내 영구 파기 확인서',
    ],
    cta: 'Standard 15분 데모 신청',
    highlight: true,
  },
  {
    name: 'Enterprise 24/7',
    badge: '글로벌·야간 상시 조직',
    price: '월 280만 원',
    setup: '초기 셋업 300만 원 (커스텀 연동 포함)',
    gpu: '24시간 365일 상시 전용 L40S / A100 80GB',
    features: [
      '국내 데이터 주권 클라우드(엘리스·NHN·KT) 선택 배포 가능',
      '사내 ERP · 그룹웨어 · 옵시디언/노션 커스텀 연동',
      '전담 보안 관리자 온보딩 & 임직원 실무 교육 포함',
      'SLA 99.5% 가동률 보장 & 우선 기술 지원',
    ],
    cta: 'Enterprise 맞춤 견적',
    highlight: false,
  },
];

export default function EnterpriseLandingPage() {
  const [employees, setEmployees] = useState<number>(30);
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [contact, setContact] = useState('');
  const [teamSize, setTeamSize] = useState('10~50명');
  const [plan, setPlan] = useState('Standard (월 150만 원)');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const roi = useMemo(() => {
    const legacyYearly = 6000; // 구축형 초기 5,000만 + 유지보수 1,000만 (만원)
    const ourYearly = employees <= 10 ? 79 * 12 + 75 : 150 * 12 + 150;
    const saved = Math.max(0, legacyYearly - ourYearly);
    const savedHoursPerMonth = employees * 6; // 1인당 월 6시간 회의록·문서검색 절감
    return { legacyYearly, ourYearly, saved, savedHoursPerMonth };
  }, [employees]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    setSubmittedMsg('');
    try {
      const res = await fetch('/api/enterprise/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company, contactName, contact, teamSize, plan, note }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '접수 실패');
      setSubmittedMsg(data.message);
      setCompany('');
      setContactName('');
      setContact('');
      setNote('');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : '오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-950 selection:bg-slate-900 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="text-lg font-extrabold tracking-tight text-slate-950">
              CELLHANA <span className="text-blue-700">PRIVATE</span>
            </span>
            <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 sm:inline-block">
              Zero-Leakage Enterprise AI
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#pricing"
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-950"
            >
              요금제
            </a>
            <a
              href="#inquiry"
              className="rounded-full bg-slate-950 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700"
            >
              15분 라이브 데모 신청 &rarr;
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-slate-100 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            네오클라우드 전용 GPU 격리 아키텍처 · 외부 AI API 호출 0%
          </p>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 md:text-5xl md:leading-[1.15]">
            기밀 유출 0%, 계약 후 3영업일 만에 여는
            <br />
            우리 회사 전용 프라이빗 AI 회의록 &amp; 문서 비서.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
            의뢰인 녹취·계약서·단가표를 퍼블릭 ChatGPT나 클로바노트에 올릴 수 없는{' '}
            <strong className="text-slate-900">법무·회계·제조·M&amp;A 자문사</strong>를 위해 설계했습니다.
            수억 원대 구축비 대신 <strong>월 79만~150만 원</strong>으로 100% 격리된 전용 GPU AI를 바로 도입하세요.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#inquiry"
              className="rounded-full bg-slate-950 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              선착순 3개사 파일럿(셋업비 50% 할인) 신청 &rarr;
            </a>
            <a
              href="#compare"
              className="rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-slate-950"
            >
              기존 솔루션과 비교 보기
            </a>
          </div>

          {/* 3 Trust Pillars */}
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                k: '0% DATA LEAKAGE',
                t: '외부 LLM·STT API 호출 원천 차단',
                d: 'OpenAI·Claude·Google 서버로 단 1바이트도 전송하지 않으며, AI 재학습에도 절대 쓰이지 않습니다.',
              },
              {
                k: 'ALL-IN-ONE WORKSPACE',
                t: '회의록 + 사내 PDF RAG 올인원',
                d: '1시간 회의 녹음을 15초 만에 액션 아이템으로 요약하고, 수백 페이지 계약서를 3초 만에 근거와 함께 찾습니다.',
              },
              {
                k: '3-DAY DEPLOYMENT',
                t: '3영업일 오픈 & 해지 시 1초 파기',
                d: '고객사 전용 격리 GPU 컨테이너를 3일 만에 열어드리며, 계약 종료 시 영구 파기 확인서를 발급합니다.',
              },
            ].map((item) => (
              <div key={item.k} className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-[11px] font-bold tracking-widest text-blue-700">{item.k}</p>
                <h2 className="mt-2 text-base font-bold text-slate-950">{item.t}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section id="compare" className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">COMPETITIVE COMPARISON</p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-950 md:text-3xl">
          왜 중소·중견기업은 CellHana Private을 선택할까요?
        </h2>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-4">항목</th>
                <th className="px-5 py-4">대기업 구축형 (올거나이즈 등)</th>
                <th className="px-5 py-4">퍼블릭 회의록 (클로바노트 등)</th>
                <th className="bg-slate-950 px-5 py-4 text-white">CellHana Private (당사)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ['초기 구축비', '5,000만 ~ 3억 원+', '0원', '150만 ~ 300만 원 (파일럿 50% 할인)'],
                ['월 이용료', '연 수천만 원 라이선스', '월 42만 ~ 165만 원', '월 79만 ~ 150만 원'],
                ['데이터 보안', '온프레미스 (고비용)', '퍼블릭 클라우드 전송', '고객사 전용 격리 GPU (외부 API 0%)'],
                ['기능 범위', '문서 RAG 중심 (회의록 별도)', '음성 회의록 단일 기능', '기밀 회의록 + 사내 PDF RAG + 모바일 비서'],
                ['도입 기간', '3 ~ 6개월', '즉시', '계약 후 3영업일 내 전용 오픈'],
              ].map(([k, c1, c2, ours]) => (
                <tr key={k} className="hover:bg-slate-50/60">
                  <td className="px-5 py-4 font-bold text-slate-900">{k}</td>
                  <td className="px-5 py-4 text-slate-600">{c1}</td>
                  <td className="px-5 py-4 text-slate-600">{c2}</td>
                  <td className="bg-blue-50/40 px-5 py-4 font-bold text-slate-950">{ours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive ROI Calculator */}
      <section className="border-y border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              ENTERPRISE ROI CALCULATOR
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-950">
              우리 회사 도입 시 예상 비용 절감액 계산기
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>임직원(AI 사용자) 규모</span>
                  <span className="text-base text-blue-700">{employees}명</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={150}
                  step={5}
                  value={employees}
                  onChange={(e) => setEmployees(Number(e.target.value))}
                  className="mt-3 w-full accent-slate-950 cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                  <span>5명 (소규모 법인)</span>
                  <span>50명</span>
                  <span>150명 (중견기업)</span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:col-span-7">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-[11px] font-semibold text-slate-500">구축형 대비 1년차 절감</p>
                  <p className="mt-1 text-2xl font-extrabold text-emerald-700">
                    {roi.saved.toLocaleString()}만 원
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-[11px] font-semibold text-slate-500">당사 1년차 총 도입비</p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-950">
                    {roi.ourYearly.toLocaleString()}만 원
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-[11px] font-semibold text-slate-500">월 절감 업무시간</p>
                  <p className="mt-1 text-2xl font-extrabold text-blue-700">
                    {roi.savedHoursPerMonth.toLocaleString()}시간/월
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">TRANSPARENT PRICING</p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-950 md:text-3xl">
          투명한 월 정액 요금제 (토큰 추가 과금 0원)
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col justify-between rounded-2xl border p-6 ${
                p.highlight
                  ? 'border-slate-950 bg-slate-950 text-white shadow-xl'
                  : 'border-slate-200 bg-white text-slate-950'
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold ${
                    p.highlight ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {p.badge}
                </span>
                <h3 className="mt-4 text-xl font-extrabold">{p.name}</h3>
                <p className="mt-2 text-3xl font-extrabold">{p.price}</p>
                <p className={`mt-1 text-xs ${p.highlight ? 'text-slate-300' : 'text-slate-500'}`}>
                  {p.setup}
                </p>
                <p
                  className={`mt-4 rounded-xl px-3 py-2 text-xs font-semibold ${
                    p.highlight ? 'bg-white/10 text-blue-200' : 'bg-slate-50 text-slate-700'
                  }`}
                >
                  GPU: {p.gpu}
                </p>
                <ul className="mt-5 space-y-2.5 text-xs">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className={p.highlight ? 'text-emerald-400' : 'text-emerald-600'}>&#10003;</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#inquiry"
                onClick={() => setPlan(`${p.name} (${p.price})`)}
                className={`mt-7 block rounded-xl py-3 text-center text-xs font-bold transition ${
                  p.highlight
                    ? 'bg-white text-slate-950 hover:bg-blue-50'
                    : 'bg-slate-950 text-white hover:bg-blue-700'
                }`}
              >
                {p.cta} &rarr;
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry" className="border-t border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              LIVE DEMO &amp; PILOT REQUEST
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-950">
              15분 라이브 시연 &amp; 2주 파일럿 상담 신청
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              실제 전용 GPU 환경에서 회의 녹음 15초 요약과 PDF 계약서 검색을 직접 시연해 드립니다. (선착순 3개사 초기 셋업비 50% 할인)
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">회사 / 법인명 *</label>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="예: 법무법인 OO / (주)OO테크"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-slate-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">담당자 성함 / 직함 *</label>
                  <input
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="예: 홍길동 대표 / 이사"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-slate-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">연락처 (이메일 또는 휴대폰) *</label>
                  <input
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="예: ceo@company.co.kr / 010-0000-0000"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-slate-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">희망 요금제</label>
                  <select
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-slate-950"
                  >
                    <option>Serverless (월 79만 원)</option>
                    <option>Standard (월 150만 원)</option>
                    <option>Enterprise 24/7 (월 280만 원)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">조직 규모</label>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {['10인 이하', '10~50명', '50~150명', '150명 이상'].map((sz) => (
                    <button
                      type="button"
                      key={sz}
                      onClick={() => setTeamSize(sz)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        teamSize === sz
                          ? 'bg-slate-950 text-white'
                          : 'border border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">주요 활용 목적 / 보안 요건 (선택)</label>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="예: 의뢰인 상담 녹취록 정리, 사내 계약서/제안서 검색, 국내 데이터센터 희망 등"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-slate-950"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">{errorMsg}</p>
              )}
              {submittedMsg && (
                <p className="rounded-xl bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">{submittedMsg}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-slate-950 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? '접수 중...' : '무료 15분 라이브 데모 및 파일럿 상담 신청하기'}
              </button>
            </form>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>© 2026 CellHana Private · Zero-Leakage Enterprise AI</span>
            <div className="flex gap-4">
              <Link href="/tts" className="hover:text-slate-700">TTS Studio Pro</Link>
              <Link href="/seoulhelper" className="hover:text-slate-700">SeoulHelper</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
