'use client';

import React, { useEffect, useRef, useState } from 'react';

export interface ShadowDeckPhrase {
  id: string;
  targetText: string;
  phonetic: string;
  translation: string;
  bcp47: string;
  tip?: string;
}

interface WebAudioShadowDeckProps {
  phrase: ShadowDeckPhrase;
  uiLocale?: 'en' | 'es' | 'ko';
  speed: number;
  onSpeedChange: (rate: number) => void;
  onMastered?: (id: string) => void;
  onClose?: () => void;
}

interface StreakState {
  lastDate: string;
  streak: number;
  todayCount: number;
  masteredIds: string[];
}

const STORAGE_KEY = 'loopshadow_streak_v1';
const SPEEDS = [0.7, 0.85, 1.0, 1.15];

function todayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

function loadStreak(): StreakState {
  if (typeof window === 'undefined') {
    return { lastDate: '', streak: 0, todayCount: 0, masteredIds: [] };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { lastDate: '', streak: 0, todayCount: 0, masteredIds: [] };
    const parsed = JSON.parse(raw) as StreakState;
    const today = todayKey();
    if (parsed.lastDate === today) return parsed;
    return {
      lastDate: parsed.lastDate,
      streak: parsed.streak || 0,
      todayCount: 0,
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
    };
  } catch {
    return { lastDate: '', streak: 0, todayCount: 0, masteredIds: [] };
  }
}

function recordPractice(phraseId: string): StreakState {
  const prev = loadStreak();
  const today = todayKey();
  const yesterday = new Date(Date.now() - 86400000);
  const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(yesterday.getDate()).padStart(2, '0')}`;

  const nextStreak =
    prev.lastDate === today ? Math.max(1, prev.streak) : prev.lastDate === yKey ? prev.streak + 1 : 1;
  const mastered = Array.from(new Set([...prev.masteredIds, phraseId]));
  const next: StreakState = {
    lastDate: today,
    streak: nextStreak,
    todayCount: prev.lastDate === today ? prev.todayCount + 1 : 1,
    masteredIds: mastered,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota
  }
  return next;
}

function estimateExpectedMs(text: string, bcp47: string, rate: number): number {
  const clean = text.replace(/[\s.,!?;:'"¿¡()[\]{}。、！？，\-]/g, '');
  const isCjk = bcp47.startsWith('ko') || bcp47.startsWith('ja') || bcp47.startsWith('zh');
  const msPerUnit = isCjk ? 235 : 95;
  const raw = Math.max(950, clean.length * msPerUnit);
  return Math.round(raw / Math.max(0.6, rate));
}

function detectPitchHz(samples: Float32Array, sampleRate: number): number | null {
  let rms = 0;
  for (let i = 0; i < samples.length; i++) rms += samples[i] * samples[i];
  rms = Math.sqrt(rms / samples.length);
  if (rms < 0.015) return null;

  const minLag = Math.floor(sampleRate / 420);
  const maxLag = Math.floor(sampleRate / 75);
  let bestLag = -1;
  let bestCorr = 0;

  for (let lag = minLag; lag <= maxLag && lag < samples.length; lag++) {
    let corr = 0;
    for (let i = 0; i < samples.length - lag; i += 2) {
      corr += samples[i] * samples[i + lag];
    }
    if (corr > bestCorr) {
      bestCorr = corr;
      bestLag = lag;
    }
  }
  if (bestLag <= 0) return null;
  const hz = sampleRate / bestLag;
  return hz >= 75 && hz <= 420 ? Math.round(hz) : null;
}

export default function WebAudioShadowDeck({
  phrase,
  uiLocale = 'en',
  speed,
  onSpeedChange,
  onMastered,
  onClose,
}: WebAudioShadowDeckProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const abTimerRef = useRef<number | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [isPlayingNative, setIsPlayingNative] = useState(false);
  const [isPlayingAb, setIsPlayingAb] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recordedMs, setRecordedMs] = useState<number>(0);
  const [pitchHz, setPitchHz] = useState<number | null>(null);
  const [energyPct, setEnergyPct] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [streak, setStreak] = useState<StreakState>({
    lastDate: '',
    streak: 0,
    todayCount: 0,
    masteredIds: [],
  });

  const t = (en: string, es: string, ko: string) =>
    uiLocale === 'ko' ? ko : uiLocale === 'es' ? es : en;

  const expectedMs = estimateExpectedMs(phrase.targetText, phrase.bcp47, speed);
  const paceMatch =
    recordedMs > 0
      ? Math.max(
          42,
          Math.min(100, Math.round(100 - (Math.abs(recordedMs - expectedMs) / expectedMs) * 65))
        )
      : null;

  const paceLabel =
    paceMatch === null
      ? ''
      : paceMatch >= 85
        ? t('Natural Cadence', 'Ritmo Natural', '자연스러운 속도')
        : recordedMs > expectedMs
          ? t('Slightly Slow · Try 1.0x', 'Un poco lento', '조금 느림 · 살짝 빠르게')
          : t('Slightly Fast · Breathe & Stretch', 'Un poco rápido', '조금 빠름 · 끝음을 늘려보세요');

  const cleanupAudio = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (abTimerRef.current !== null) {
      window.clearTimeout(abTimerRef.current);
      abTimerRef.current = null;
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    recorderRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
    }
    audioCtxRef.current = null;
  };

  useEffect(() => {
    setStreak(loadStreak());
    return () => {
      cleanupAudio();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    // Reset recording when phrase changes
    cleanupAudio();
    setIsRecording(false);
    setIsPlayingAb(false);
    setPitchHz(null);
    setEnergyPct(0);
    setRecordedMs(0);
    setErrorMsg('');
    setRecordedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  }, [phrase.id]);

  // Draw clean idle waveform baseline
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRecording) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();

    // Subtle rhythm bar ticks indicating expected pace
    const bars = 28;
    const gap = canvas.width / bars;
    ctx.fillStyle = '#E2E8F0';
    for (let i = 0; i < bars; i++) {
      const h = 8 + Math.round(Math.abs(Math.sin(i * 0.65)) * (recordedUrl ? 28 : 14));
      ctx.fillRect(i * gap + gap * 0.25, canvas.height / 2 - h / 2, gap * 0.5, h);
    }
  }, [isRecording, recordedUrl, phrase.id]);

  const playNative = (onEnd?: () => void) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(phrase.targetText);
    utter.lang = phrase.bcp47;
    utter.rate = speed;
    utter.onstart = () => setIsPlayingNative(true);
    utter.onend = () => {
      setIsPlayingNative(false);
      onEnd?.();
    };
    utter.onerror = () => {
      setIsPlayingNative(false);
      onEnd?.();
    };
    window.speechSynthesis.speak(utter);
  };

  const stopRecording = () => {
    if (recorderRef.current && recorderRef.current.state === 'recording') {
      recorderRef.current.stop();
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsRecording(false);
  };

  const startRecording = async () => {
    setErrorMsg('');
    if (
      typeof window === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setErrorMsg(
        t(
          'Live microphone waveform needs Chrome, Edge, or Safari over HTTPS/localhost.',
          'El micrófono requiere Chrome, Edge o Safari con HTTPS o localhost.',
          '실시간 마이크 파형은 Chrome·Edge·Safari(HTTPS/로컬) 환경에서 작동합니다.'
        )
      );
      return;
    }

    try {
      window.speechSynthesis?.cancel();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioContextCtor();
      audioCtxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);

      const timeData = new Float32Array(analyser.fftSize);
      const freqData = new Uint8Array(analyser.frequencyBinCount);

      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      startTimeRef.current = performance.now();

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const elapsed = Math.max(250, Math.round(performance.now() - startTimeRef.current));
        setRecordedMs(elapsed);
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        const updated = recordPractice(phrase.id);
        setStreak(updated);
        onMastered?.(phrase.id);
      };

      recorder.start();
      setIsRecording(true);

      const draw = () => {
        const canvas = canvasRef.current;
        if (!canvas || !audioCtxRef.current) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        analyser.getFloatTimeDomainData(timeData);
        analyser.getByteFrequencyData(freqData);

        // Energy & pitch readout
        let rms = 0;
        for (let i = 0; i < timeData.length; i++) rms += timeData[i] * timeData[i];
        rms = Math.sqrt(rms / timeData.length);
        setEnergyPct(Math.min(100, Math.round(rms * 380)));
        const hz = detectPitchHz(timeData, audioCtx.sampleRate);
        if (hz) setPitchHz(hz);

        // Render clean monochrome bar waveform
        ctx.fillStyle = '#F8FAFC';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const bars = 40;
        const step = Math.floor(freqData.length / bars);
        const barW = canvas.width / bars;
        ctx.fillStyle = '#0F172A';
        for (let i = 0; i < bars; i++) {
          let sum = 0;
          for (let j = 0; j < step; j++) sum += freqData[i * step + j];
          const avg = sum / step / 255;
          const h = Math.max(6, Math.round(avg * (canvas.height - 18)));
          const x = i * barW + barW * 0.2;
          const y = (canvas.height - h) / 2;
          ctx.fillRect(x, y, barW * 0.6, h);
        }

        rafRef.current = requestAnimationFrame(draw);
      };

      rafRef.current = requestAnimationFrame(draw);
    } catch {
      cleanupAudio();
      setIsRecording(false);
      setErrorMsg(
        t(
          'Microphone permission was denied. Allow mic access in your browser bar to record.',
          'Permiso de micrófono denegado. Permite el acceso en tu navegador.',
          '마이크 권한이 거부되었습니다. 브라우저 주소창에서 마이크를 허용해주세요.'
        )
      );
    }
  };

  const playAbCompare = () => {
    if (!recordedUrl) return;
    setIsPlayingAb(true);
    playNative(() => {
      abTimerRef.current = window.setTimeout(() => {
        const audio = new Audio(recordedUrl);
        audio.onended = () => setIsPlayingAb(false);
        audio.onerror = () => setIsPlayingAb(false);
        audio.play().catch(() => setIsPlayingAb(false));
      }, 360);
    });
  };

  return (
    <section
      aria-label="Web Audio Shadowing Studio"
      className="mb-8 rounded-3xl border border-[#0F172A] bg-white p-5 shadow-sm md:p-6"
    >
      {/* Top Studio Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#0F172A] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
            Web Audio Studio · ₩0
          </span>
          <span className="rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-[11px] font-semibold text-[#0F172A]">
            {t(
              `Streak: ${streak.streak}d · Today: ${streak.todayCount}`,
              `Racha: ${streak.streak}d · Hoy: ${streak.todayCount}`,
              `연속 ${streak.streak}일 · 오늘 ${streak.todayCount}회`
            )}
          </span>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-600">
            {t(
              `Mastered: ${streak.masteredIds.length}`,
              `Dominadas: ${streak.masteredIds.length}`,
              `연습 완료: ${streak.masteredIds.length}문장`
            )}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-slate-200 bg-[#F8FAFC] p-0.5">
            {SPEEDS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => onSpeedChange(r)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition cursor-pointer ${
                  speed === r ? 'bg-[#0F172A] text-white' : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {r}x
              </button>
            ))}
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-[#0F172A] cursor-pointer"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Phrase & Canvas */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            {t('ACTIVE SHADOW TARGET', 'FRASE ACTIVA', '현재 쉐도잉 문장')}
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0F172A]">
            {phrase.targetText}
          </h2>
          <p className="mt-1 text-xs font-medium text-slate-500">{phrase.phonetic}</p>
          <p className="mt-1.5 text-sm font-semibold text-slate-800">{phrase.translation}</p>
          {phrase.tip && (
            <p className="mt-3 rounded-xl bg-[#F8FAFC] px-3 py-2 text-[11px] leading-relaxed text-slate-600">
              {phrase.tip}
            </p>
          )}
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-2">
            <canvas
              ref={canvasRef}
              width={640}
              height={110}
              className="h-[104px] w-full rounded-xl"
            />
          </div>

          {/* Live Readout Badges */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
            <div className="flex flex-wrap gap-3">
              <span>
                {t('Target Pace', 'Ritmo meta', '권장 길이')}:{' '}
                <strong className="font-mono text-[#0F172A]">
                  {(expectedMs / 1000).toFixed(1)}s
                </strong>
              </span>
              <span>
                {t('Voice Energy', 'Energía', '발성 에너지')}:{' '}
                <strong className="font-mono text-[#0F172A]">{energyPct}%</strong>
              </span>
              <span>
                {t('Pitch', 'Tono', '피치')}:{' '}
                <strong className="font-mono text-[#0F172A]">
                  {pitchHz ? `${pitchHz} Hz` : '—'}
                </strong>
              </span>
            </div>

            {paceMatch !== null && (
              <span className="rounded-full bg-[#0F172A] px-2.5 py-0.5 text-[10px] font-bold text-white">
                {paceMatch}% {paceLabel} ({(recordedMs / 1000).toFixed(1)}s)
              </span>
            )}
          </div>

          {/* Controls */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => playNative()}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#0F172A] cursor-pointer"
            >
              {isPlayingNative
                ? t('Playing Native...', 'Reproduciendo...', '원어민 재생 중...')
                : t(`1. Listen Native (${speed}x)`, `1. Escuchar (${speed}x)`, `1. 원어민 듣기 (${speed}x)`)}
            </button>

            <button
              type="button"
              onClick={isRecording ? stopRecording : startRecording}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                isRecording
                  ? 'border border-rose-600 bg-rose-600 text-white'
                  : 'bg-[#0F172A] text-white hover:bg-slate-800'
              }`}
            >
              {isRecording
                ? t('■ Stop Take', '■ Detener', '■ 녹음 중지')
                : t('2. Record Shadow Take', '2. Grabar voz', '2. 내 발음 녹음')}
            </button>

            <button
              type="button"
              disabled={!recordedUrl || isPlayingAb || isRecording}
              onClick={playAbCompare}
              className="rounded-full border border-[#0F172A] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition hover:bg-[#F8FAFC] disabled:opacity-35 cursor-pointer"
            >
              {isPlayingAb
                ? t('Playing A → B...', 'Comparando A → B...', 'A → B 비교 재생 중...')
                : t('3. A/B Compare Loop', '3. Comparar A/B', '3. A/B 비교 듣기')}
            </button>
          </div>

          {errorMsg && (
            <p className="mt-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-[11px] text-slate-700">
              {errorMsg}
            </p>
          )}
          <p className="mt-2.5 text-[10px] text-slate-400">
            {t(
              '100% browser-local Web Audio API. Your voice recording stays in memory and is never uploaded.',
              '100% local en tu navegador. Tu audio nunca sale de tu dispositivo.',
              '100% 브라우저 로컬 Web Audio 처리. 녹음 음성은 서버로 전송되지 않습니다.'
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
