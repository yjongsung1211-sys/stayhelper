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
  srt: string;
  durationSec: number;
  segmentCount: number;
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

const DIALOGUE_TEMPLATE = `[선희] 안녕하세요! 오늘은 서울 올리브영에서 바로 쓰는 핵심 표현을 배워볼게요.
[pause 0.8s]
[Jenny] How do you ask for instant Tax-Free refund in Korean?
[pause 0.6s]
[선희] 계산대에서 여권을 보여주며 "택스프리 돼요?"라고 말해보세요!
[pause 0.8s]
[Dalia] ¡Muy fácil! Recuerda llevar siempre tu pasaporte físico.`;

const REELS_TEMPLATE = `2026년 서울 여행, 이거 모르면 최대 8% 손해 봅니다.
[pause 0.5s]
올리브영이나 명동 매장에서 만 오천 원 이상 결제할 때, 실물 여권만 보여주면 그 자리에서 바로 세금이 할인됩니다.
[pause 0.6s]
지금 프로필 링크에서 무료 환급 계산기를 바로 써보세요!`;

function base64ToBlob(base64: string, mimeType: string): Blob {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

function downloadTextFile(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function TtsStudioPage() {
  const [langTab, setLangTab] = useState<'all' | TtsVoice['lang']>('ko');
  const [voiceId, setVoiceId] = useState<string>('ko-KR-SunHiNeural');
  const [text, setText] = useState<string>(TTS_VOICES[0].sample);
  const [rate, setRate] = useState<number>(0);
  const [pitch, setPitch] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [showSrt, setShowSrt] = useState<boolean>(false);
  const [copiedSrt, setCopiedSrt] = useState<boolean>(false);
  const [currentAudio, setCurrentAudio] = useState<{
    url: string;
    filename: string;
    srt: string;
    srtFilename: string;
    sizeKb: number;
    durationSec: number;
    segmentCount: number;
  } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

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
    const isDefaultSample = TTS_VOICES.some((item) => item.sample === text.trim());
    if (!text.trim() || isDefaultSample) {
      setText(v.sample);
    }
  };

  const insertAtCursor = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      setText((prev) => `${prev}\n${snippet}`.trim());
      return;
    }
    const start = el.selectionStart ?? text.length;
    const end = el.selectionEnd ?? text.length;
    const next = text.slice(0, start) + snippet + text.slice(end);
    setText(next);
    setTimeout(() => {
      el.focus();
      const pos = start + snippet.length;
      el.setSelectionRange(pos, pos);
    }, 20);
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
        body: JSON.stringify({ text: trimmed, voice: voiceId, rate, pitch, includeSrt: true }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      const blob = base64ToBlob(data.audioBase64, data.mimeType || 'audio/mpeg');
      const url = URL.createObjectURL(blob);
      const sizeKb = Math.max(1, Math.round(blob.size / 1024));
      const ts = new Date().toISOString().slice(11, 19).replace(/:/g, '');
      const baseName = `tts_${voiceId}_${ts}`;

      setCurrentAudio({
        url,
        filename: `${baseName}.mp3`,
        srt: data.srt || '',
        srtFilename: `${baseName}.srt`,
        sizeKb,
        durationSec: data.durationSec || 0,
        segmentCount: data.segmentCount || 1,
      });

      setHistory((prev) => [
        {
          id: `${Date.now()}`,
          text: trimmed.replace(/\s+/g, ' ').slice(0, 72) + (trimmed.length > 72 ? '...' : ''),
          voiceId,
          voiceName: data.segmentCount > 1 ? `멀티 구간 (${data.segmentCount})` : selectedVoice.name,
          rate,
          pitch,
          url,
          srt: data.srt || '',
          durationSec: data.durationSec || 0,
          segmentCount: data.segmentCount || 1,
          sizeKb,
          createdAt: new Date().toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }),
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

  const cliSnippet = `python scripts/tts_engine.py "${text.replace(/"/g, '\\"').replace(/\n/g, ' ').slice(0, 60)}" --voice ${voiceId} --rate "${rate >= 0 ? '+' : ''}${rate}%" --pitch "${pitch >= 0 ? '+' : ''}${pitch}Hz" --out output/narration.mp3 --srt`;

  return (
    <div className="min-h-screen bg-white text-neutral-950 selection:bg-neutral-900 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold tracking-tight text-neutral-950">TTS STUDIO PRO</span>
            <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-700">
              $0 · MP3 + SRT · 장문 15,000자 · 멀티화자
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
            ENTERPRISE SHARED TTS SYSTEM · EDGE-TTS NEURAL VOICES + AUTO SRT
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950 md:text-4xl">
            대표님 전용 무비용($0) 다국어 AI 성우 스튜디오 Pro
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            최대 15,000자 장문 자동 분할, <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs">[선희]</code> / <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs">[Jenny]</code> 멀티 화자 대화, <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs">[pause 1.0s]</code> 무음 삽입과 <strong>SRT 자막 동시 생성</strong>을 지원합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Voice Selector */}
          <section className="lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5">
              <h2 className="text-sm font-bold text-neutral-950">1. 기본 언어 및 성우 선택</h2>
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

              <div className="mt-4 max-h-[460px] space-y-2 overflow-y-auto pr-1">
                {visibleVoices.map((v) => {
                  const active = v.id === voiceId;
                  const shortTag = v.name.split(' ')[0];
                  return (
                    <div
                      key={v.id}
                      onClick={() => handleSelectVoice(v)}
                      className={`w-full rounded-xl border p-3.5 text-left transition cursor-pointer ${
                        active
                          ? 'border-neutral-950 bg-neutral-950 text-white shadow-sm'
                          : 'border-neutral-200 bg-white text-neutral-900 hover:border-neutral-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{v.name}</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              insertAtCursor(`\n[${shortTag}] `);
                            }}
                            className={`rounded-md px-2 py-0.5 text-[10px] font-bold transition cursor-pointer ${
                              active
                                ? 'bg-white/20 text-white hover:bg-white/30'
                                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                            }`}
                          >
                            +[{shortTag}]
                          </button>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              active ? 'bg-white/15 text-white' : 'bg-neutral-100 text-neutral-600'
                            }`}
                          >
                            {v.langLabel}
                          </span>
                        </div>
                      </div>
                      <p className={`mt-1 text-xs ${active ? 'text-neutral-300' : 'text-neutral-500'}`}>
                        {v.style}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Right: Script & Controls */}
          <section className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-neutral-950">
                  2. 대본 입력 (기본 성우: {selectedVoice.name})
                </h2>
                <span className="text-xs font-medium text-neutral-400">
                  {text.length.toLocaleString()} / 15,000자
                </span>
              </div>

              {/* Quick Insert Toolbar */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => insertAtCursor('\n[pause 0.5s]\n')}
                  className="rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] font-semibold text-neutral-700 hover:border-neutral-900 cursor-pointer"
                >
                  + 무음 0.5초
                </button>
                <button
                  type="button"
                  onClick={() => insertAtCursor('\n[pause 1.0s]\n')}
                  className="rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] font-semibold text-neutral-700 hover:border-neutral-900 cursor-pointer"
                >
                  + 무음 1.0초
                </button>
                <button
                  type="button"
                  onClick={() => setText(DIALOGUE_TEMPLATE)}
                  className="rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] font-semibold text-neutral-700 hover:border-neutral-900 cursor-pointer"
                >
                  한·영·스 3인 대화 샘플
                </button>
                <button
                  type="button"
                  onClick={() => setText(REELS_TEMPLATE)}
                  className="rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] font-semibold text-neutral-700 hover:border-neutral-900 cursor-pointer"
                >
                  릴스 나레이션 샘플
                </button>
              </div>

              <textarea
                ref={textareaRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                    e.preventDefault();
                    handleSynthesize();
                  }
                }}
                rows={7}
                placeholder="대본을 입력하세요. 여러 성우 대화는 [선희] ... / [Jenny] ... 로 줄을 나누고, 쉬는 구간은 [pause 1.0s]를 넣으세요. (Ctrl+Enter 즉시 생성)"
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
                  {loading ? '음성 + SRT 자막 합성 중...' : '🎙️ MP3 + SRT 자막 동시 생성 (Ctrl+Enter)'}
                </button>
                <button
                  onClick={() => {
                    setRate(0);
                    setPitch(0);
                  }}
                  className="rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-xs font-semibold text-neutral-700 transition hover:border-neutral-950 cursor-pointer"
                >
                  초기화
                </button>
              </div>

              {/* Active Audio + SRT Player */}
              {currentAudio && (
                <div className="mt-6 rounded-xl border border-neutral-900 bg-neutral-50 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-neutral-950">
                      생성 완료 · 약 {currentAudio.durationSec}초 ({currentAudio.sizeKb} KB · {currentAudio.segmentCount}구간)
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={currentAudio.url}
                        download={currentAudio.filename}
                        className="rounded-full bg-neutral-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-neutral-800"
                      >
                        MP3 다운로드 &darr;
                      </a>
                      {currentAudio.srt && (
                        <>
                          <button
                            type="button"
                            onClick={() => downloadTextFile(currentAudio.srt, currentAudio.srtFilename)}
                            className="rounded-full border border-neutral-900 bg-white px-4 py-1.5 text-xs font-semibold text-neutral-950 transition hover:bg-neutral-100 cursor-pointer"
                          >
                            SRT 자막 다운로드 &darr;
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowSrt((v) => !v)}
                            className="rounded-full border border-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-700 hover:border-neutral-900 cursor-pointer"
                          >
                            {showSrt ? '자막 닫기' : '자막 보기'}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  <audio ref={audioRef} controls src={currentAudio.url} className="mt-3 w-full" />

                  {showSrt && currentAudio.srt && (
                    <div className="mt-3 rounded-lg border border-neutral-200 bg-white p-3">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-neutral-500">생성된 SRT 자막 미리보기</span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(currentAudio.srt);
                            setCopiedSrt(true);
                            setTimeout(() => setCopiedSrt(false), 1500);
                          }}
                          className="text-[11px] font-bold text-neutral-900 underline cursor-pointer"
                        >
                          {copiedSrt ? '복사 완료!' : 'SRT 복사'}
                        </button>
                      </div>
                      <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap text-xs text-neutral-700">
                        {currentAudio.srt}
                      </pre>
                    </div>
                  )}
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
                          {h.voiceName} · {h.durationSec}s · {h.sizeKb} KB · {h.createdAt}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <audio controls src={h.url} className="h-8 w-40" />
                        <a
                          href={h.url}
                          download={`tts_${h.voiceId}_${h.id}.mp3`}
                          className="rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-neutral-800 hover:border-neutral-950"
                        >
                          MP3
                        </a>
                        {h.srt && (
                          <button
                            type="button"
                            onClick={() => downloadTextFile(h.srt, `tts_${h.voiceId}_${h.id}.srt`)}
                            className="rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-neutral-800 hover:border-neutral-950 cursor-pointer"
                          >
                            SRT
                          </button>
                        )}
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
