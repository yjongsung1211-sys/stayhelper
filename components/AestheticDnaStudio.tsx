'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  AESTHETIC_ARCHETYPES,
  DNA_QUESTIONS,
  computeAestheticDna,
  normalizeAxisPercent,
  type AestheticArchetype,
  type DnaAxes,
} from '@/lib/aesthetic-dna';
import ResultCardShareBar, { type ResultCardSpec } from '@/components/ResultCardShareBar';
import HelperSuiteMesh from '@/components/HelperSuiteMesh';

export default function AestheticDnaStudio() {
  const searchParams = useSearchParams();
  const initialArchParam = searchParams.get('archetype');
  const sharedArchetype = useMemo(
    () => AESTHETIC_ARCHETYPES.find((a) => a.id === initialArchParam) || null,
    [initialArchParam]
  );

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [step, setStep] = useState<number>(0);
  const [showShared, setShowShared] = useState<boolean>(Boolean(sharedArchetype));

  const answeredCount = Object.keys(answers).length;
  const quizComplete = answeredCount === DNA_QUESTIONS.length;

  const computed = useMemo(() => {
    const totals: DnaAxes = { warmth: 0, contrast: 0, pace: 0, texture: 0 };
    for (const q of DNA_QUESTIONS) {
      const choiceId = answers[q.id];
      const opt = q.options.find((o) => o.id === choiceId);
      if (!opt) continue;
      totals.warmth += opt.delta.warmth || 0;
      totals.contrast += opt.delta.contrast || 0;
      totals.pace += opt.delta.pace || 0;
      totals.texture += opt.delta.texture || 0;
    }
    const archetype = computeAestheticDna(totals);
    return { totals, archetype };
  }, [answers]);

  const activeArchetype: AestheticArchetype | null = quizComplete
    ? computed.archetype
    : showShared
      ? sharedArchetype
      : null;

  const activeAxes: DnaAxes = quizComplete
    ? computed.totals
    : activeArchetype?.target || { warmth: 0, contrast: 0, pace: 0, texture: 0 };

  const shareUrl = activeArchetype
    ? `https://personalcolorhelper.com/aesthetic-dna?archetype=${activeArchetype.id}`
    : 'https://personalcolorhelper.com/aesthetic-dna';

  const cardSpec: ResultCardSpec | null = useMemo(() => {
    if (!activeArchetype) return null;
    return {
      brand: 'AESTHETIC DNA STUDIO',
      badge: activeArchetype.kelvin,
      title: activeArchetype.name,
      subtitle: activeArchetype.tagline,
      swatches: activeArchetype.swatches,
      metrics: [
        { label: 'Warmth', value: `${normalizeAxisPercent(activeAxes.warmth)}%` },
        { label: 'Contrast', value: `${normalizeAxisPercent(activeAxes.contrast)}%` },
        { label: 'Pace', value: `${normalizeAxisPercent(activeAxes.pace)}%` },
        { label: 'Texture', value: `${normalizeAxisPercent(activeAxes.texture)}%` },
      ],
      footerUrl: shareUrl,
      shareText: `My Aesthetic DNA archetype is "${activeArchetype.name}" — ${activeArchetype.tagline} Find yours free across Stay, Style, Room, Color & K-Beauty:`,
      filename: `aesthetic-dna-${activeArchetype.id}.png`,
    };
  }, [activeArchetype, activeAxes, shareUrl]);

  const currentQuestion = DNA_QUESTIONS[Math.min(step, DNA_QUESTIONS.length - 1)];

  const handleSelect = (questionId: string, optionId: string) => {
    setShowShared(false);
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    if (step < DNA_QUESTIONS.length - 1) {
      setStep((s) => s + 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setStep(0);
    setShowShared(false);
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-tight text-[#0F172A]">AESTHETIC DNA</span>
            <span className="rounded-full border border-slate-200 bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
              7-Helper Unified Taste Studio
            </span>
          </div>
          {activeArchetype ? (
            <button
              type="button"
              onClick={handleReset}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#0F172A] cursor-pointer"
            >
              Retake Quiz
            </button>
          ) : (
            <span className="text-xs font-semibold text-slate-500">
              {answeredCount} / {DNA_QUESTIONS.length}
            </span>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        {!activeArchetype ? (
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              45-Second Cross-Platform Diagnostic · Zero Login · 100% Free
            </p>
            <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] md:text-5xl md:leading-[1.12]">
              Discover Your Aesthetic DNA Across Stays, Style, Interiors &amp; K-Beauty
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
              Seven intuitive visual choices match you to one of 8 editorial archetypes—generating a shareable
              passport card and direct prescriptions across StayHelper, StylingHelper, RoomHelper, ColorHelper, BeautyHelper, and SeoulHelper.
            </p>

            {/* Progress Bar */}
            <div className="mt-8">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span>
                  Question {Math.min(step + 1, DNA_QUESTIONS.length)} of {DNA_QUESTIONS.length}
                </span>
                <span>{Math.round((answeredCount / DNA_QUESTIONS.length) * 100)}% complete</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#0F172A] transition-all duration-300"
                  style={{ width: `${Math.max(8, (answeredCount / DNA_QUESTIONS.length) * 100)}%` }}
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {DNA_QUESTIONS.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setStep(idx)}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition cursor-pointer ${
                      idx === step
                        ? 'bg-[#0F172A] text-white'
                        : answers[q.id]
                          ? 'border border-[#0F172A] bg-white text-[#0F172A]'
                          : 'border border-slate-200 bg-[#F8FAFC] text-slate-500'
                    }`}
                  >
                    Q{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Question Card */}
            <section className="mt-6 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 md:p-8">
              <h2 className="text-xl font-bold tracking-tight text-[#0F172A] md:text-2xl">
                {currentQuestion.prompt}
              </h2>
              <p className="mt-1.5 text-xs text-slate-600 md:text-sm">{currentQuestion.subtitle}</p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((opt) => {
                  const selected = answers[currentQuestion.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelect(currentQuestion.id, opt.id)}
                      className={`group flex flex-col items-start rounded-2xl border p-5 text-left transition cursor-pointer ${
                        selected
                          ? 'border-[#0F172A] bg-[#0F172A] text-white'
                          : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#0F172A]'
                      }`}
                    >
                      <span
                        className="h-9 w-9 rounded-full border border-black/10"
                        style={{ backgroundColor: opt.swatch }}
                      />
                      <span className="mt-3 text-sm font-bold leading-snug">{opt.label}</span>
                      <span
                        className={`mt-1 text-xs leading-relaxed ${
                          selected ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {opt.detail}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#0F172A] disabled:opacity-35 cursor-pointer"
                >
                  &larr; Previous
                </button>
                <span className="text-[11px] text-slate-500">
                  Tip: pick instinctively—your first reaction is most accurate.
                </span>
              </div>
            </section>

            {/* Preview all 8 archetypes */}
            <section className="mt-12 border-t border-slate-200 pt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Or Preview Any of the 8 Archetypes
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {AESTHETIC_ARCHETYPES.map((arch) => (
                  <Link
                    key={arch.id}
                    href={`/aesthetic-dna?archetype=${arch.id}`}
                    onClick={() => setShowShared(true)}
                    className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-[#0F172A] hover:text-[#0F172A]"
                  >
                    {arch.name}
                  </Link>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Result Passport Header */}
            <section className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 md:grid-cols-12 md:p-10">
              <div className="md:col-span-7">
                <span className="inline-block rounded-full bg-[#0F172A] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                  {activeArchetype.kelvin}
                </span>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] md:text-5xl">
                  {activeArchetype.name}
                </h1>
                <p className="mt-2 text-base font-medium text-slate-700">{activeArchetype.tagline}</p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
                  {activeArchetype.manifesto}
                </p>

                {/* Signature Palette */}
                <div className="mt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500">
                    Signature Palette
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3">
                    {activeArchetype.swatches.map((hex) => (
                      <div key={hex} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3">
                        <span
                          className="h-6 w-6 rounded-full border border-slate-300"
                          style={{ backgroundColor: hex }}
                        />
                        <span className="font-mono text-[11px] font-semibold text-slate-700">
                          {hex.toUpperCase()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Materials */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {activeArchetype.materials.map((m) => (
                    <span
                      key={m}
                      className="rounded-full border border-slate-300 bg-white px-3 py-1 text-[11px] font-semibold text-[#0F172A]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4-Axis Spectrum Bars */}
              <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-6 md:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">
                  Your 4-Axis Aesthetic Profile
                </p>
                <div className="mt-5 space-y-5">
                  {[
                    { left: 'Cool Mineral', right: 'Warm Golden', val: normalizeAxisPercent(activeAxes.warmth) },
                    { left: 'Soft Muted', right: 'Crisp Contrast', val: normalizeAxisPercent(activeAxes.contrast) },
                    { left: 'Serene Retreat', right: 'Urban Editorial', val: normalizeAxisPercent(activeAxes.pace) },
                    { left: 'Organic Tactile', right: 'Architectural Sleek', val: normalizeAxisPercent(activeAxes.texture) },
                  ].map((axis) => (
                    <div key={axis.right}>
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
                        <span>{axis.left}</span>
                        <span className="font-mono text-[#0F172A]">{axis.val}%</span>
                        <span>{axis.right}</span>
                      </div>
                      <div className="relative mt-2 h-2 w-full rounded-full bg-slate-100">
                        <div
                          className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#0F172A] shadow-sm"
                          style={{ left: `${axis.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Viral PNG Card Export */}
            {cardSpec && <ResultCardShareBar spec={cardSpec} />}

            {/* Unified 6-Platform Prescriptions */}
            <section>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Personalized Across the Helper Family
                  </p>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">
                    Your 6-Platform Curated Prescription
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-semibold text-[#0F172A] underline underline-offset-4 hover:opacity-75 cursor-pointer"
                >
                  Retake for another mood &rarr;
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {activeArchetype.recommendations.map((rec) => (
                  <article
                    key={rec.platform}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#0F172A]"
                  >
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                        {rec.platform}
                      </p>
                      <h3 className="mt-1.5 text-base font-bold text-[#0F172A]">{rec.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">{rec.reason}</p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                      <Link
                        href={rec.href}
                        className="rounded-full bg-[#0F172A] px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-slate-800"
                      >
                        Read Match Guide &rarr;
                      </Link>
                      <Link
                        href={rec.toolHref}
                        className="rounded-full border border-slate-300 bg-white px-4 py-2 text-[11px] font-semibold text-[#0F172A] transition hover:border-[#0F172A]"
                      >
                        {rec.toolLabel}
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        <HelperSuiteMesh current="dna" />
      </main>
    </div>
  );
}
