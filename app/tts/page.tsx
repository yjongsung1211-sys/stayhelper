'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { TTS_VOICES, TtsVoice } from '@/lib/tts-voices';

interface HistoryItem {
  id: string;
  text: string;
  voiceId: string;
  voiceName: string;
  rate: number;
  pitch: number;
  url: string;
  sizeKb: number;
  createdAt: string;
}

const LANG_TABS: Array<{ key: 'all' | TtsVoice['lang']; label: string }> = [
  { key: 'all', label: '전체' },
  { key: 'ko', label: '한국어' },
  { key: 'en', label: 'English' },
  { key: 'es', label: 'Español' },
  { key: 'ja', label: '日本語' },
  { key: 'zh', label: '中文' },
];

export default function TtsStudioPage() {
  const [langTab, setLangTab] = useState<'all' | TtsVoice['lang']>('ko');
  const [voiceId, setVoiceId] = useState<string>('ko-KR-SunHiNeural');
  const [text, setText] = useState<string>(TTS_VOICES[0].sample);
  const [rate, setRate] = useState<number>(0);
  const [pitch, setPitch] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [currentAudio, setCurrentAudio] = useState<{ url: string; filename: string; sizeKb: number } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const visibleVoices = useMemo(() => {
    if (langTab === 'all') return TTS_VOICES;
    return TTS_VOICES.filter((v) => v.lang === langTab);
  }, [langTab]);

  const selectedVoice = useMemo(
    () => TTS_VOICES.find((v) => v.id === voiceId) || TTS_VOICES[0],
    [voiceId]
  );

  const handleSelectVoice = (v: TtsVoice) => {
    setVoiceId(v.id);
    // 현재 텍스트가 다른 성우의 기본 샘플 그대로라면 새 성우 샘플로 자동 전환
    const isDefaultSample = TTS_VOICES.some((item) => item.sample === text.trim());
    if (!text.trim() || isDefaultSample) {
      setText(v.sample);
    }
  };

  const handleSynthesize = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setError('합성할 대본을 입력해 주세요.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed, voice: voiceId, rate, pitch }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `HTTP ${res.status}`);
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const sizeKb = Math.max(1, Math.round(blob.size / 1024));
      const ts = new Date().toISOString().slice(11, 19).replace(/:/g, '');
      const filename = `tts_${voiceId}_${ts}.mp3`;

      setCurrentAudio({ url, filename, sizeKb });
      setHistory((prev) => [
        {
          id: `${Date.now()}`,
          text: trimmed.slice(0, 70) + (trimmed.length > 70 ? '...' : ''),
          voiceId,
          voiceName: selectedVoice.name,
          rate,
          pitch,
          url,
          sizeKb,
          createdAt: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        },
        ...prev.slice(0, 9),
      ]);

      setTimeout(() => {
        audioRef.current?.play().catch(() => {});
      }, 80);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : '음성 생성 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const cliSnippet = `python scripts/tts_engine.py "${text.replace(/"/g, '\\"').slice(0, 60)}" --voice ${voiceId} --rate "${rate >= 0 ? '+' : ''}${rate}%" --pitch "${pitch >= 0 ? '+' : ''}${pitch}Hz" --out output/narration.mp3 --srt`;

  return (
    <div className="min-h-screen bg-white text-neutral-950 selection:bg-neutral-900 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold tracking-tight text-neutral-950">TTS STUDIO</span>
            <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-700">
              $0 Zero-Cost · 5개국어 {TTS_VOICES.length} 성우
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/antigravity"
              className="rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-700 transition hover:border-neutral-900"
            >
              셀하나 사령탑
            </Link>
            <Link
              href="/loopshadow"
              className="rounded-full bg-neutral-950 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-neutral-800"
            >
              LoopShadow &rarr;
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        {/* Title */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            ENTERPRISE SHARED TTS SYSTEM · EDGE-TTS NEURAL VOICES
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950 md:text-4xl">
            대표님 전용 무비용($0) 다국어 AI 성우 스튜디오
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            릴스·유튜브·프레젠테이션 대본을 입력하면 24kHz 고음질 MP3를 즉시 생성·미리듣기·다운로드할 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Voice Selector */}
          <section className="lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5">
              <h2 className="text-sm font-bold text-neutral-950">1. 언어 및 성우 선택</h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {LANG_TABS.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setLangTab(t.key)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      langTab === t.key
                        ? 'bg-neutral-950 text-white'
                        : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="mt-4 max-h-[420px] space-y-2 overflow-y-auto pr-1">
                {visibleVoices.map((v) => {
                  const active = v.id === voiceId;
                  return (
                    <button
                      key={v.id}
                      onClick={() => handleSelectVoice(v)}
                      className={`w-full rounded-xl border p-3.5 text-left transition cursor-pointer ${
                        active
                          ? 'border-neutral-950 bg-neutral-950 text-white shadow-sm'
                          : 'border-neutral-200 bg-white text-neutral-900 hover:border-neutral-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold">{v.name}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            active ? 'bg-white/15 text-white' : 'bg-neutral-100 text-neutral-600'
                          }`}
                        >
                          {v.langLabel} · {v.gender === 'Female' ? '여성' : '남성'}
                        </span>
                      </div>
                      <p className={`mt-1 text-xs ${active ? 'text-neutral-300' : 'text-neutral-500'}`}>
                        {v.style}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Right: Script & Controls */}
          <section className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-neutral-950">
                  2. 대본 입력 ({selectedVoice.name})
                </h2>
                <span className="text-xs font-medium text-neutral-400">
                  {text.length} / 3,000자
                </span>
              </div>

              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                    e.preventDefault();
                    handleSynthesize();
                  }
                }}
                rows={6}
                placeholder="음성으로 변환할 대본을 입력하세요... (Ctrl+Enter 즉시 생성)"
                className="mt-3 w-full rounded-xl border border-neutral-300 bg-neutral-50/50 p-4 text-sm leading-relaxed text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
              />

              {/* Sliders */}
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-3.5">
                  <div className="flex justify-between text-xs font-semibold text-neutral-700">
                    <span>말하기 속도 (Rate)</span>
                    <span className="font-mono text-neutral-950">
                      {rate >= 0 ? `+${rate}%` : `${rate}%`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-40}
                    max={50}
                    step={5}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="mt-2 w-full accent-neutral-950 cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[10px] text-neutral-400">
                    <span>느리게 (-40%)</span>
                    <span>기본 (0%)</span>
                    <span>빠르게 (+50%)</span>
                  </div>
                </div>

                <div className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-3.5">
                  <div className="flex justify-between text-xs font-semibold text-neutral-700">
                    <span>목소리 톤 (Pitch)</span>
                    <span className="font-mono text-neutral-950">
                      {pitch >= 0 ? `+${pitch}Hz` : `${pitch}Hz`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-15}
                    max={15}
                    step={1}
                    value={pitch}
                    onChange={(e) => setPitch(Number(e.target.value))}
                    className="mt-2 w-full accent-neutral-950 cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[10px] text-neutral-400">
                    <span>낮게 (-15Hz)</span>
                    <span>기본 (0Hz)</span>
                    <span>높게 (+15Hz)</span>
                  </div>
                </div>
              </div>

              {error && (
                <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                  {error}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  onClick={handleSynthesize}
                  disabled={loading}
                  className="flex-1 rounded-xl bg-neutral-950 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-neutral-800 disabled:opacity-50 cursor-pointer"
                >
                  {loading ? '음성 합성 중...' : '🎙️ 음성 생성 및 바로 듣기 (Ctrl+Enter)'}
                </button>
                <button
                  onClick={() => {
                    setRate(0);
                    setPitch(0);
                  }}
                  className="rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-xs font-semibold text-neutral-700 transition hover:border-neutral-950 cursor-pointer"
                >
                  속도·톤 초기화
                </button>
              </div>

              {/* Active Audio Player */}
              {currentAudio && (
                <div className="mt-6 rounded-xl border border-neutral-900 bg-neutral-50 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-neutral-950">
                      생성 완료 ({currentAudio.sizeKb} KB · 24kHz MP3)
                    </span>
                    <a
                      href={currentAudio.url}
                      download={currentAudio.filename}
                      className="rounded-full bg-neutral-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-neutral-800"
                    >
                      MP3 다운로드 &darr;
                    </a>
                  </div>
                  <audio ref={audioRef} controls src={currentAudio.url} className="mt-3 w-full" />
                </div>
              )}
            </div>

            {/* Session History */}
            {history.length > 0 && (
              <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  최근 생성 기록 ({history.length})
                </h3>
                <div className="mt-3 space-y-2.5">
                  {history.map((h) => (
                    <div
                      key={h.id}
                      className="flex flex-col justify-between gap-2 rounded-xl border border-neutral-100 bg-neutral-50/70 p-3 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-neutral-900">{h.text}</p>
                        <p className="mt-0.5 text-[11px] text-neutral-500">
                          {h.voiceName} · {h.sizeKb} KB · {h.createdAt}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <audio controls src={h.url} className="h-8 w-44" />
                        <a
                          href={h.url}
                          download={`tts_${h.voiceId}_${h.id}.mp3`}
                          className="rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-neutral-800 hover:border-neutral-950"
                        >
                          저장
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Shared Local CLI Box */}
            <div className="rounded-2xl border border-neutral-200 bg-neutral-950 p-5 text-neutral-100">
              <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                전사 공용 로컬 자동화 CLI (MP3 · 48kHz WAV · SRT 자막 동시 지원)
              </p>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-neutral-900 p-3 text-xs text-emerald-300">
                <code>{cliSnippet}</code>
              </pre>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
