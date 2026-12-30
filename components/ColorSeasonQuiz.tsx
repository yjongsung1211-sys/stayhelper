'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { COLORHELPER_SEASONS } from '@/lib/colorhelper-seasons';
import ResultCardShareBar from '@/components/ResultCardShareBar';
import HelperSuiteMesh from '@/components/HelperSuiteMesh';

type AxisScore = {
  warm: number;
  light: number;
  clear: number;
};

interface QuizOption {
  label: string;
  desc: string;
  delta: Partial<AxisScore>;
}

interface QuizQuestion {
  id: string;
  title: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'vein',
    title: '1. Inner wrist veins in natural daylight',
    options: [
      { label: 'Green or olive tint', desc: 'Golden undertone leans warm', delta: { warm: 2 } },
      { label: 'Blue or violet tint', desc: 'Rosy/cool undertone leans cool', delta: { warm: -2 } },
      { label: 'Mix of blue and green', desc: 'Neutral balance — value & clarity decide', delta: { warm: 0 } },
    ],
  },
  {
    id: 'metal',
    title: '2. Jewelry that brightens your skin most',
    options: [
      { label: 'Warm gold / champagne', desc: 'Skin looks healthy and radiant', delta: { warm: 2 } },
      { label: 'Cool silver / platinum', desc: 'Redness looks calmer and clearer', delta: { warm: -2 } },
      { label: 'Brushed rose gold / satin', desc: 'Soft muted metals look harmonious', delta: { clear: -1 } },
    ],
  },
  {
    id: 'sun',
    title: '3. How your skin reacts to summer sun',
    options: [
      { label: 'Tans golden easily', desc: 'Rarely burns sharply', delta: { warm: 1, light: -1 } },
      { label: 'Turns pink or burns first', desc: 'Takes time to develop color', delta: { warm: -1, light: 1 } },
      { label: 'Subtle beige tan', desc: 'Moderate golden-neutral shift', delta: { warm: 0, clear: -1 } },
    ],
  },
  {
    id: 'contrast',
    title: '4. Natural hair, eyebrow, and eye contrast',
    options: [
      { label: 'Low contrast & soft', desc: 'Lighter brows/hair, airy feel', delta: { light: 2, clear: -1 } },
      { label: 'High contrast & sharp', desc: 'Deep hair/eyes vs lighter skin', delta: { light: -2, clear: 2 } },
      { label: 'Medium blended contrast', desc: 'Balanced soft depth', delta: { clear: -2 } },
    ],
  },
  {
    id: 'white',
    title: '5. Stark pure white vs creamy ivory tee',
    options: [
      { label: 'Creamy ivory / ecru wins', desc: 'Pure white feels harsh or cold', delta: { warm: 2, clear: -1 } },
      { label: 'Crisp pure white wins', desc: 'Cream makes skin look dull or yellow', delta: { warm: -2, clear: 1 } },
      { label: 'Soft off-white / stone', desc: 'Neither extreme feels ideal', delta: { clear: -2 } },
    ],
  },
  {
    id: 'lip',
    title: '6. Lip shade that looks effortless with zero makeup',
    options: [
      { label: 'Peach, coral, or warm brick', desc: 'Adds instant warmth and energy', delta: { warm: 2, clear: 1 } },
      { label: 'Cool rose, berry, or plum', desc: 'Sharpens features cleanly', delta: { warm: -2, clear: 1 } },
      { label: 'Muted mauve or dusty rose', desc: 'Bright shades overwhelm my face', delta: { clear: -2 } },
    ],
  },
];

function matchSeason(scores: AxisScore) {
  const baseFamily =
    scores.warm >= 0
      ? scores.light >= 0
        ? 'spring'
        : 'autumn'
      : scores.light >= 0
        ? 'summer'
        : 'winter';

  const candidates = COLORHELPER_SEASONS.filter((s) =>
    s.slug.toLowerCase().includes(baseFamily)
  );
  const pool = candidates.length > 0 ? candidates : COLORHELPER_SEASONS;

  const preferredKeyword =
    scores.clear >= 2
      ? ['bright', 'clear', 'vivid', 'true']
      : scores.clear <= -2
        ? ['soft', 'muted', 'dusty', 'deep']
        : scores.light >= 2
          ? ['light', 'pale', 'pastel']
          : scores.light <= -2
            ? ['deep', 'dark', 'rich']
            : ['true', 'warm', 'cool'];

  for (const kw of preferredKeyword) {
    const found = pool.find((s) => s.slug.toLowerCase().includes(kw));
    if (found) return found;
  }
  return pool[0] || COLORHELPER_SEASONS[0];
}

export default function ColorSeasonQuiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const complete = answeredCount === QUESTIONS.length;

  const scores = useMemo<AxisScore>(() => {
    const total: AxisScore = { warm: 0, light: 0, clear: 0 };
    QUESTIONS.forEach((q) => {
      const idx = answers[q.id];
      if (idx === undefined) return;
      const d = q.options[idx].delta;
      total.warm += d.warm ?? 0;
      total.light += d.light ?? 0;
      total.clear += d.clear ?? 0;
    });
    return total;
  }, [answers]);

  const matched = useMemo(() => matchSeason(scores), [scores]);

  const undertoneLabel =
    scores.warm > 1 ? 'Warm' : scores.warm < -1 ? 'Cool' : 'Neutral';
  const valueLabel =
    scores.light > 1 ? 'Light' : scores.light < -1 ? 'Deep' : 'Medium';
  const clarityLabel =
    scores.clear > 1 ? 'Clear / Bright' : scores.clear < -1 ? 'Soft / Muted' : 'Balanced';

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-sm font-bold tracking-tight text-[#0F172A] hover:opacity-75">
            &larr; COLORHELPER
          </Link>
          <Link
            href="/"
            className="rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Free Virtual Draping &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 md:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Free Interactive Tool &middot; No Login Required
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] md:text-5xl md:leading-[1.12]">
            16-Season Personal Color Self-Quiz
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
            Answer 6 quick daylight questions to find your undertone, contrast level, and closest
            seasonal palette—then test drapes directly on your face for free.
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-600">
          <span>
            Progress: <strong className="text-[#0F172A]">{answeredCount} / {QUESTIONS.length}</strong> answered
          </span>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="underline underline-offset-2 transition hover:text-[#0F172A]"
          >
            Reset quiz
          </button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            {QUESTIONS.map((q) => (
              <section key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
                <h2 className="text-base font-bold text-[#0F172A]">{q.title}</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {q.options.map((opt, idx) => {
                    const selected = answers[q.id] === idx;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`rounded-xl border p-3.5 text-left transition ${
                          selected
                            ? 'border-[#0F172A] bg-[#0F172A] text-white'
                            : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-400'
                        }`}
                      >
                        <div className="text-xs font-bold leading-snug">{opt.label}</div>
                        <div className={`mt-1 text-[11px] leading-snug ${selected ? 'text-slate-300' : 'text-slate-500'}`}>
                          {opt.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-6 rounded-2xl border border-[#0F172A] bg-white p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                {complete ? 'Your Best Match' : 'Live Preview'}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]">
                {matched.heroHeadline}
              </h2>
              <p className="mt-2 text-xs text-slate-600">{matched.seoDescription}</p>

              <div className="mt-5 grid grid-cols-3 gap-2 border-y border-slate-200 py-4 text-center">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Tone</div>
                  <div className="mt-0.5 text-xs font-bold">{undertoneLabel}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Value</div>
                  <div className="mt-0.5 text-xs font-bold">{valueLabel}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Clarity</div>
                  <div className="mt-0.5 text-xs font-bold">{clarityLabel}</div>
                </div>
              </div>

              {matched.bestSwatches.length > 0 && (
                <div className="mt-4">
                  <div className="text-[11px] font-semibold text-slate-500">Top Best Swatches</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {matched.bestSwatches.slice(0, 4).map((sw) => (
                      <div key={sw.name} className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                        <span className="h-2.5 w-2.5 rounded-full border border-slate-300" style={{ backgroundColor: sw.hex }} />
                        <span>{sw.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matched.subTones.length > 0 && (
                <div className="mt-4">
                  <div className="text-[11px] font-semibold text-slate-500">Related Sub-Tones</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {matched.subTones.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  href={`/colorhelper/${matched.slug}`}
                  className="inline-flex items-center justify-center rounded-full bg-[#0F172A] px-5 py-3 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  Open Full Season Guide &rarr;
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 px-5 py-3 text-xs font-semibold text-[#0F172A] transition hover:border-[#0F172A]"
                >
                  Confirm with Free Virtual Draping
                </Link>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                Self-quizzes narrow your top 1–2 seasons. Always verify in indirect daylight with zero filters.
              </p>
            </div>
          </aside>
        </div>

        <section className="mt-10">
          <ResultCardShareBar
            spec={{
              brand: 'COLORHELPER',
              badge: `${undertoneLabel} · ${valueLabel}`,
              title: matched.seasonName,
              subtitle: matched.seoDescription,
              swatches: matched.bestSwatches.slice(0, 5).map((sw) => sw.hex),
              metrics: [
                { label: 'Undertone', value: undertoneLabel },
                { label: 'Value', value: valueLabel },
                { label: 'Clarity', value: clarityLabel },
                { label: 'Quiz Status', value: complete ? 'Complete (6/6)' : `${answeredCount}/6 Answered` },
              ],
              footerUrl: 'https://personalcolorhelper.com/colorhelper/season-quiz',
              shareText: `My ColorHelper personal color match is ${matched.seasonName} (${undertoneLabel} · ${clarityLabel}). Try the free 16-season quiz:`,
              filename: `colorhelper-${matched.slug}.png`,
            }}
          />
        </section>

        <section className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="text-lg font-bold text-[#0F172A]">Explore All Season Guides</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {COLORHELPER_SEASONS.map((s) => (
              <Link
                key={s.slug}
                href={`/colorhelper/${s.slug}`}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-[#0F172A] hover:text-[#0F172A]"
              >
                {s.seasonName}
              </Link>
            ))}
          </div>
        </section>

        <HelperSuiteMesh current="color" />
      </main>
    </div>
  );
}
