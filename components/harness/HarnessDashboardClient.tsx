'use client';

import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Layers,
  Lock,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Terminal,
  XCircle,
} from 'lucide-react';
import type {
  HarnessPipelineStatus,
  HarnessPublicSnapshot,
} from '@/lib/harness-snapshot';

interface HarnessDashboardClientProps {
  initialSnapshot: HarnessPublicSnapshot;
}

type ViewMode = 'desktop' | 'reel';
type StatusFilter = 'ALL' | 'PASS' | 'WARN' | 'FAIL';

const KST_FORMATTER = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

function formatKst(iso: string): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return `${KST_FORMATTER.format(date)} KST`;
}

function StatusBadge({ status }: { status: string }) {
  const normalized = status.toUpperCase();
  if (normalized === 'PASS') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
        <CheckCircle2 className="h-3.5 w-3.5" />
        PASS
      </span>
    );
  }
  if (normalized === 'WARN') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
        <AlertTriangle className="h-3.5 w-3.5" />
        WARN
      </span>
    );
  }
  if (normalized === 'BLOCKED') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-900">
        <Lock className="h-3.5 w-3.5" />
        BLOCKED
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
      <XCircle className="h-3.5 w-3.5" />
      {normalized || 'FAIL'}
    </span>
  );
}

function StatusDot({ status }: { status: string }) {
  const normalized = status.toUpperCase();
  const color =
    normalized === 'PASS'
      ? 'bg-emerald-600'
      : normalized === 'WARN'
        ? 'bg-amber-500'
        : normalized === 'BLOCKED'
          ? 'bg-slate-900'
          : 'bg-rose-600';
  return <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${color}`} />;
}

function formatMetricChips(pipeline: HarnessPipelineStatus): string[] {
  const m = pipeline.metrics || {};
  const chips: string[] = [];

  if (typeof m.beautyhelper_skus === 'number') {
    chips.push(`SKU ${m.beautyhelper_skus}`);
  }
  if (typeof m.sites_http_200 === 'number' && typeof m.sites_total === 'number') {
    chips.push(`HTTP 200 ${m.sites_http_200}/${m.sites_total}`);
  }
  if (typeof m.dev_issues === 'number' && typeof m.design_issues === 'number') {
    chips.push(`결함 ${m.dev_issues + m.design_issues}건`);
  }
  if (typeof m.oauth_channels === 'number') {
    chips.push(`채널 ${m.oauth_channels}`);
  }
  if (typeof m.min_oauth_days_left === 'number') {
    chips.push(`OAuth D-${m.min_oauth_days_left}`);
  }
  if (typeof m.min_buffer_days_left === 'number') {
    chips.push(`버퍼 ${m.min_buffer_days_left}일`);
  }
  if (typeof m.slides_count === 'number') {
    chips.push(`슬라이드 ${m.slides_count}`);
  }
  if (typeof m.ai_label_checked === 'boolean') {
    chips.push(m.ai_label_checked ? 'AI 레이블 확인됨' : 'AI 레이블 확인 필요');
  }
  if (typeof m.duration_sec === 'number') {
    chips.push(`${m.duration_sec}s`);
  }
  if (typeof m.web_ok === 'boolean') {
    chips.push(m.web_ok ? 'Web 200' : 'Web DOWN');
  }
  if (typeof m.ollama_ok === 'boolean') {
    chips.push(m.ollama_ok ? 'Ollama ON' : 'Ollama OFF');
  }
  if (typeof m.tunnel_active === 'boolean') {
    chips.push(m.tunnel_active ? 'Tunnel ON' : 'Tunnel OFF');
  }
  if (typeof m.restarts_24h === 'number') {
    chips.push(`복구 ${m.restarts_24h}건`);
  }
  if (typeof m.inbox_managed === 'number') {
    chips.push(`인박스 ${m.inbox_managed}건`);
  }
  return chips;
}

const CONTROL_LOOP_STEPS = [
  {
    step: '01',
    title: 'Policy Guard',
    desc: '비용 $0 · 트랙 격리 · 시크릿 차단',
  },
  {
    step: '02',
    title: 'Unified Runner',
    desc: '타임아웃 · 자동 재시도 · 알림',
  },
  {
    step: '03',
    title: 'Gate Registry',
    desc: '쇼룸 · 유튜브 · 릴스 검증',
  },
  {
    step: '04',
    title: 'Allowlist Snapshot',
    desc: '화이트리스트 공개 격리',
  },
];

export default function HarnessDashboardClient({
  initialSnapshot,
}: HarnessDashboardClientProps) {
  const [snapshot, setSnapshot] = useState<HarnessPublicSnapshot>(initialSnapshot);
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await fetch('/api/harness/snapshot', { cache: 'no-store' });
      if (res.ok) {
        const next = (await res.json()) as HarnessPublicSnapshot;
        setSnapshot(next);
      }
    } finally {
      setRefreshing(false);
    }
  };

  const filteredPipelines = useMemo(() => {
    if (statusFilter === 'ALL') return snapshot.pipelines;
    return snapshot.pipelines.filter(
      (p) => p.status.toUpperCase() === statusFilter
    );
  }, [snapshot.pipelines, statusFilter]);

  const isReel = viewMode === 'reel';
  const { kpis } = snapshot;

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-4 py-6 sm:px-6 sm:py-10">
      <div
        className={
          isReel
            ? 'mx-auto w-full max-w-[430px] rounded-[28px] border border-[#CBD5E1] bg-[#FFFFFF] p-5 shadow-xl'
            : 'mx-auto w-full max-w-6xl space-y-6'
        }
      >
        {/* Header */}
        <header
          className={`flex flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] ${
            isReel ? 'p-4' : 'p-6 sm:flex-row sm:items-center sm:justify-between'
          }`}
        >
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white">
                <ShieldCheck className="h-3.5 w-3.5" />
                PUBLIC ALLOWLIST
              </span>
              <span className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F172A] tabular-nums">
                COST ${kpis.monthly_ai_cost_usd.toFixed(0)}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                {snapshot.project}
              </h1>
              <p className="mt-1 text-sm text-[#475569]">
                1인 기업 무인 운영 · 외부 콘텐츠 제어판
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2.5 sm:items-end">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    !isReel
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  데스크톱
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('reel')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isReel
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  9:16 릴스 뷰
                </button>
              </div>

              <button
                type="button"
                onClick={handleRefresh}
                disabled={refreshing}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                />
                새로고침
              </button>
            </div>
            <p className="text-xs text-[#64748B] tabular-nums">
              스냅샷 갱신: {formatKst(snapshot.generated_at)}
            </p>
          </div>
        </header>

        {/* KPI Cards */}
        <section
          className={`grid gap-3 ${
            isReel ? 'mt-4 grid-cols-2' : 'grid-cols-2 lg:grid-cols-4'
          }`}
        >
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-5">
            <p className="text-xs font-medium text-[#64748B]">
              {kpis.window_days}일 성공률
            </p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums sm:text-3xl">
              {kpis.success_rate_pct.toFixed(1)}%
            </p>
            <p className="mt-1 text-xs text-[#475569] tabular-nums">
              공개 실행 {kpis.total_public_runs}건 기준
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-5">
            <p className="text-xs font-medium text-[#64748B]">정책 차단</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums sm:text-3xl">
              {kpis.policy_blocks_caught}건
            </p>
            <p className="mt-1 text-xs text-[#475569]">실행 전·후 자동 방어</p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-5">
            <p className="text-xs font-medium text-[#64748B]">자가치유 복구</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums sm:text-3xl">
              {kpis.auto_healed_count}건
            </p>
            <p className="mt-1 text-xs text-[#475569]">백오프 재시도 통과</p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-5">
            <p className="text-xs font-medium text-[#64748B]">월 AI 비용</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums sm:text-3xl">
              ${kpis.monthly_ai_cost_usd.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-[#475569]">유료 API 호출 0원 잠금</p>
          </div>
        </section>

        {/* 4-Step Control Loop */}
        <section
          className={`rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] ${
            isReel ? 'mt-4 p-4' : 'p-5'
          }`}
        >
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#475569]">
            <Layers className="h-4 w-4 text-[#0F172A]" />
            4단계 하네스 제어 루프
          </div>
          <div
            className={`grid gap-2.5 ${
              isReel ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {CONTROL_LOOP_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#64748B] tabular-nums">
                    STEP {item.step}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pipelines */}
        <section
          className={`rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] ${
            isReel ? 'mt-4 p-4' : 'p-6'
          }`}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#0F172A]" />
              <h2 className="text-base font-bold text-[#0F172A]">
                파이프라인 상태
              </h2>
              <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-xs font-medium text-[#475569] tabular-nums">
                {filteredPipelines.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'PASS', 'WARN', 'FAIL'] as StatusFilter[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStatusFilter(key)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                    statusFilter === key
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {key === 'ALL' ? '전체' : key}
                </button>
              ))}
            </div>
          </div>

          {filteredPipelines.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-6 text-center text-sm text-[#64748B]">
              표시할 공개 파이프라인 데이터가 없습니다.
            </div>
          ) : (
            <div
              className={`mt-4 grid gap-3 ${
                isReel ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {filteredPipelines.map((pipeline) => {
                const chips = formatMetricChips(pipeline);
                return (
                  <article
                    key={pipeline.job_id}
                    className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 transition-colors hover:border-[#CBD5E1]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <StatusBadge status={pipeline.status} />
                          {pipeline.healed && (
                            <span className="rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-semibold text-[#0F172A]">
                              AUTO-HEALED
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-medium text-[#64748B] tabular-nums">
                          {pipeline.duration_ms}ms
                        </span>
                      </div>

                      <h3 className="mt-3 text-sm font-bold text-[#0F172A]">
                        {pipeline.public_label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                        {pipeline.gate_summary}
                      </p>

                      {chips.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {chips.map((chip) => (
                            <span
                              key={chip}
                              className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#334155] tabular-nums"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-3 border-t border-[#F1F5F9] pt-2.5 text-[11px] text-[#64748B] tabular-nums">
                      완료 시각: {formatKst(pipeline.finished_at)}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Recent Guardrail & Run Timeline */}
        <section
          className={`rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] ${
            isReel ? 'mt-4 p-4' : 'p-6'
          }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0F172A]">
              최근 가드레일 · 실행 타임라인
            </h2>
            <span className="text-xs text-[#64748B] tabular-nums">
              최근 {snapshot.recent_events.length}건
            </span>
          </div>

          {snapshot.recent_events.length === 0 ? (
            <p className="text-sm text-[#64748B]">기록된 이벤트가 없습니다.</p>
          ) : (
            <ul className="divide-y divide-[#F1F5F9]">
              {snapshot.recent_events.map((ev, idx) => (
                <li
                  key={`${ev.job_id}-${ev.finished_at}-${idx}`}
                  className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <StatusDot status={ev.status} />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-[#0F172A]">
                          {ev.public_label}
                        </span>
                        <span className="text-[11px] font-semibold text-[#64748B]">
                          [{ev.status}]
                        </span>
                      </div>
                      <p className="mt-0.5 break-words text-xs text-[#475569]">
                        {ev.summary}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] text-[#64748B] tabular-nums">
                    {formatKst(ev.finished_at)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Minimal Footer */}
        <footer
          className={`flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 text-xs text-[#64748B] ${
            isReel ? 'mt-4' : 'sm:flex-row sm:items-center sm:justify-between'
          }`}
        >
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#334155]">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-[#0F172A]" />
            <span className="truncate">
              python -m harness run --job showrooms_integrity && python -m harness snapshot
            </span>
          </div>
          <span className="shrink-0 text-[11px] font-medium text-[#475569]">
            Zero External Python Dependencies · Public Safe Mode
          </span>
        </footer>
      </div>
    </main>
  );
}
