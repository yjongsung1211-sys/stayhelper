'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  FileText,
  Image as ImageIcon,
  Layers,
  Mic,
  MicOff,
  Paperclip,
  RefreshCw,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import type { HarnessPublicSnapshot } from '@/lib/harness-snapshot';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  tag?: string;
  citations?: Array<{ id: string; title: string; date: string; category: string }>;
  executedBy?: string;
}

interface PcStatus {
  online: boolean;
  lastHeartbeat: string;
  tunnelUrl?: string;
  hostname: string;
  skillsCount?: number;
  vaultDocsCount?: number;
}

interface UploadingFileItem {
  id: string;
  name: string;
  size: number;
  type: string;
  previewUrl?: string;
  b64Content: string;
}

interface SharedArrival {
  title?: string;
  status: 'processing' | 'success' | 'error';
  message: string;
}

type ActiveTab = 'chat' | 'control';
type DeviceRole = 'main' | 'sub';

const KST_TIME_FMT = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

const KST_DATETIME_FMT = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

function formatKstTime(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '—' : KST_TIME_FMT.format(d);
}

function formatKstDateTime(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '—' : `${KST_DATETIME_FMT.format(d)} KST`;
}

function renderMessageText(text: string): React.ReactNode {
  const parts = String(text || '').split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function GateStatusPill({ status }: { status: string }) {
  const norm = status.toUpperCase();
  if (norm === 'PASS') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
        <CheckCircle2 className="h-3 w-3" />
        PASS
      </span>
    );
  }
  if (norm === 'WARN') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
        <AlertTriangle className="h-3 w-3" />
        WARN
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
      <XCircle className="h-3 w-3" />
      {norm || 'FAIL'}
    </span>
  );
}

export default function CellHanaMobileRemotePage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('chat');
  const [deviceRole, setDeviceRole] = useState<DeviceRole>('main');
  const [dispatchToPc, setDispatchToPc] = useState(true);

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [pcStatus, setPcStatus] = useState<PcStatus>({
    online: true,
    lastHeartbeat: '',
    hostname: 'PC',
  });
  const [harnessSnap, setHarnessSnap] = useState<HarnessPublicSnapshot | null>(null);

  const [inputText, setInputText] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<UploadingFileItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [sharedArrival, setSharedArrival] = useState<SharedArrival | null>(null);
  const [showReelPrompt, setShowReelPrompt] = useState(false);
  const [reelTopic, setReelTopic] = useState('');

  const chatBottomRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  const isBusyRef = useRef(false);

  useEffect(() => {
    isBusyRef.current = isLoading || isUploading;
  }, [isLoading, isUploading]);

  const deviceLabel = deviceRole === 'main' ? '[메인폰]' : '[서브폰]';

  const fetchBridgeData = async (silent = false) => {
    if (silent && isBusyRef.current) return;
    if (!silent) setIsSyncing(true);
    try {
      const [bridgeRes, snapRes] = await Promise.all([
        fetch('/api/antigravity', { cache: 'no-store' }),
        fetch('/api/harness/snapshot', { cache: 'no-store' }).catch(() => null),
      ]);
      if (silent && isBusyRef.current) return;
      if (bridgeRes.ok) {
        const data = await bridgeRes.json();
        if (data.pcStatus) setPcStatus(data.pcStatus);
        if (Array.isArray(data.chatHistory)) {
          const serverList = data.chatHistory as ChatMessage[];
          if (silent) {
            setChatHistory((prev) => {
              const serverIds = new Set(serverList.map((m) => m.id));
              const nowMs = Date.now();
              const recentLocal = prev.filter((m) => {
                if (serverIds.has(m.id)) return false;
                const ts = new Date(m.timestamp).getTime();
                return !Number.isNaN(ts) && nowMs - ts < 20000;
              });
              return recentLocal.length > 0 ? [...serverList, ...recentLocal] : serverList;
            });
          } else {
            setChatHistory(serverList);
          }
        }
      }
      if (snapRes && snapRes.ok) {
        const snap = (await snapRes.json()) as HarnessPublicSnapshot;
        setHarnessSnap(snap);
      }
    } finally {
      if (!silent) setIsSyncing(false);
    }
  };

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('cellhana_device_role');
      if (saved === 'main' || saved === 'sub') setDeviceRole(saved);
    } catch {}
    fetchBridgeData();
    const timer = setInterval(() => fetchBridgeData(true), 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const sharedUrl = params.get('shared_url') || params.get('url') || '';
    const sharedText = params.get('shared_text') || params.get('text') || '';
    const sharedTitle = params.get('shared_title') || params.get('title') || '';
    const targetText = sharedUrl || sharedText;
    if (!targetText) return;

    window.history.replaceState({}, '', window.location.pathname);
    setSharedArrival({
      title: sharedTitle || '공유 링크 저장 중...',
      status: 'processing',
      message: targetText,
    });
    fetch('/api/antigravity/vault', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: sharedUrl, text: sharedText, title: sharedTitle }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || '저장 실패');
        setSharedArrival({
          title: data.title || sharedTitle || '세컨브레인 저장 완료',
          status: 'success',
          message: `${data.message || '00_Inbox 저장 완료'}`,
        });
      })
      .catch((err) => {
        setSharedArrival({
          title: '공유 저장 실패',
          status: 'error',
          message: err?.message || '오류가 발생했습니다.',
        });
      });
  }, []);

  useEffect(() => {
    if (activeTab === 'chat') {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory.length, activeTab]);

  const toggleDeviceRole = (next?: DeviceRole) => {
    const resolved: DeviceRole = next || (deviceRole === 'main' ? 'sub' : 'main');
    setDeviceRole(resolved);
    try {
      window.localStorage.setItem('cellhana_device_role', resolved);
    } catch {}
  };

  const toggleVoiceInput = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('음성 인식을 지원하지 않는 브라우저입니다. 키보드 마이크를 이용해 주세요.');
      return;
    }
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'ko-KR';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event?.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInputText((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognitionRef.current = recognition;
    recognition.start();
  };

  const toggleSpeakMessage = (msg: ChatMessage) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingMsgId === msg.id) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const clean = msg.text.replace(/\*\*/g, '').replace(/[#*`•]/g, '').slice(0, 1200);
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'ko-KR';
    utter.rate = 1.05;
    utter.onend = () => setSpeakingMsgId(null);
    utter.onerror = () => setSpeakingMsgId(null);
    setSpeakingMsgId(msg.id);
    window.speechSynthesis.speak(utter);
  };

  const processSelectedFile = async (file: File): Promise<UploadingFileItem> => {
    let b64 = '';
    let previewUrl: string | undefined;

    if (file.type.startsWith('image/')) {
      b64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          const rawB64 = reader.result as string;
          if (file.size < 1.5 * 1024 * 1024) {
            resolve(rawB64);
            return;
          }
          try {
            const img = new Image();
            img.onload = () => {
              const canvas = document.createElement('canvas');
              let { width, height } = img;
              const maxDim = 1920;
              if (width > maxDim || height > maxDim) {
                if (width > height) {
                  height = Math.round((height * maxDim) / width);
                  width = maxDim;
                } else {
                  width = Math.round((width * maxDim) / height);
                  height = maxDim;
                }
              }
              canvas.width = width;
              canvas.height = height;
              canvas.getContext('2d')?.drawImage(img, 0, 0, width, height);
              resolve(canvas.toDataURL('image/jpeg', 0.85));
            };
            img.onerror = () => resolve(rawB64);
            img.src = rawB64;
          } catch {
            resolve(rawB64);
          }
        };
        reader.readAsDataURL(file);
      });
      previewUrl = b64;
    } else {
      b64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    }

    return {
      id: `f-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      size: file.size,
      type: file.type || 'application/octet-stream',
      previewUrl,
      b64Content: b64,
    };
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsUploading(true);
    try {
      const processed: UploadingFileItem[] = [];
      for (let i = 0; i < files.length; i++) {
        if (files[i].size > 25 * 1024 * 1024) {
          alert(`"${files[i].name}"은 25MB를 초과해 제외되었습니다.`);
          continue;
        }
        processed.push(await processSelectedFile(files[i]));
      }
      setAttachedFiles((prev) => [...prev, ...processed]);
      setActiveTab('chat');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleSendChat = async (overrideQuery?: string) => {
    const rawText = (overrideQuery ?? inputText).trim();
    if ((!rawText && attachedFiles.length === 0) || isLoading || isUploading) return;

    if (attachedFiles.length > 0) {
      setIsLoading(true);
      const taggedCaption = rawText ? `${deviceLabel} ${rawText}` : deviceLabel;
      try {
        for (const f of attachedFiles) {
          const res = await fetch('/api/antigravity', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              mode: 'file_upload',
              fileName: f.name,
              fileType: f.type,
              fileSize: f.size,
              content: f.b64Content,
              caption: taggedCaption,
            }),
          });
          const data = await res.json();
          if (Array.isArray(data.chatHistory)) setChatHistory(data.chatHistory);
          if (!res.ok || data.savedToCloud === false) {
            setChatHistory((prev) => [
              ...prev,
              {
                id: `warn-${Date.now()}`,
                role: 'assistant',
                text: `⚠️ 클라우드 저장에 실패했습니다(${res.status}). 네트워크 또는 토큰 상태를 확인해 주세요.`,
                timestamp: new Date().toISOString(),
              },
            ]);
          }
        }
        setAttachedFiles([]);
        if (!overrideQuery) setInputText('');
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (!overrideQuery) setInputText('');
    setIsLoading(true);
    setActiveTab('chat');

    const queryWithDevice = `${deviceLabel} ${rawText}`;
    setChatHistory((prev) => [
      ...prev,
      {
        id: `temp-u-${Date.now()}`,
        role: 'user',
        text: queryWithDevice,
        timestamp: new Date().toISOString(),
      },
    ]);

    try {
      const res = await fetch('/api/antigravity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'chat',
          query: queryWithDevice,
          dispatchToPc,
        }),
      });
      const data = await res.json();
      if (Array.isArray(data.chatHistory)) setChatHistory(data.chatHistory);
      if (!res.ok || data.savedToCloud === false) {
        setChatHistory((prev) => [
          ...prev,
          {
            id: `warn-${Date.now()}`,
            role: 'assistant',
            text: `⚠️ 클라우드 저장이 완료되지 않았습니다(${res.status}). 다시 시도하거나 PC 연결 상태를 확인해 주세요.`,
            timestamp: new Date().toISOString(),
          },
        ]);
      }
    } catch {
      setChatHistory((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: '⚠️ 서버 응답이 지연되거나 연결이 끊어졌습니다. 잠시 후 새로고침해 주세요.',
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = async (actionId: string, topicStr = '') => {
    if (isLoading) return;
    setIsLoading(true);
    setShowReelPrompt(false);
    setReelTopic('');
    setActiveTab('chat');

    const label = topicStr ? `${deviceLabel} [${actionId}] ${topicStr}` : `${deviceLabel} [${actionId}]`;
    setChatHistory((prev) => [
      ...prev,
      {
        id: `temp-act-${Date.now()}`,
        role: 'user',
        text: label,
        timestamp: new Date().toISOString(),
      },
    ]);

    try {
      const res = await fetch('/api/antigravity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'quick_action',
          action: actionId,
          topic: topicStr,
          dispatchToPc,
        }),
      });
      const data = await res.json();
      if (Array.isArray(data.chatHistory)) setChatHistory(data.chatHistory);
      if (!res.ok || data.savedToCloud === false) {
        setChatHistory((prev) => [
          ...prev,
          {
            id: `warn-${Date.now()}`,
            role: 'assistant',
            text: `⚠️ 클라우드 저장이 완료되지 않았습니다(${res.status}).`,
            timestamp: new Date().toISOString(),
          },
        ]);
      }
      if (actionId === 'refresh_snapshot' || actionId === 'harness_check') {
        const snapRes = await fetch('/api/harness/snapshot', { cache: 'no-store' }).catch(() => null);
        if (snapRes && snapRes.ok) {
          setHarnessSnap((await snapRes.json()) as HarnessPublicSnapshot);
        }
      }
    } catch {
      setChatHistory((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: '⚠️ 원격 명령 전송 중 연결 오류가 발생했습니다.',
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = async () => {
    const res = await fetch('/api/antigravity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'clear_chat' }),
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.chatHistory)) setChatHistory(data.chatHistory);
    }
  };

  return (
    <div className="mx-auto flex h-[100dvh] w-full max-w-md flex-col overflow-hidden border-x border-slate-200 bg-[#F8FAFC] text-[#0F172A]">
      {/* Zero-Overlap Single-Row Header */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3.5">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold tracking-tight text-[#0F172A]">
              셀하나
            </h1>
            <button
              type="button"
              onClick={() => setDispatchToPc(!dispatchToPc)}
              className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600"
              title="PC 직결 모드 전환"
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  dispatchToPc ? 'bg-emerald-500' : 'bg-slate-400'
                }`}
              />
              <span className="truncate">
                {dispatchToPc ? 'PC 연결됨' : '클라우드 모드'}
              </span>
            </button>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleDeviceRole()}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100"
            title="기기 역할 전환"
          >
            <Smartphone className="h-3.5 w-3.5 text-slate-600" />
            <span>{deviceRole === 'main' ? '메인폰' : '서브폰'}</span>
          </button>

          <button
            type="button"
            onClick={() => fetchBridgeData(false)}
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50"
            title="새로고침"
          >
            <RefreshCw className={`h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </header>

      {/* Share Target Arrival Banner */}
      {sharedArrival && (
        <div className="mx-3 mt-2.5 shrink-0 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-xs font-bold text-[#0F172A]">
              {sharedArrival.title}
            </span>
            <button
              type="button"
              onClick={() => setSharedArrival(null)}
              className="text-slate-400 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1 break-all text-xs text-slate-600">{sharedArrival.message}</p>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-3 py-3">
        {activeTab === 'chat' && (
          <div className="flex flex-col space-y-3">
            {/* Compact 1-Row Quick Action Strip */}
            <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <ImageIcon className="h-3.5 w-3.5" />
                사진·파일
              </button>
              <button
                type="button"
                onClick={() => handleQuickAction('harness_check')}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                하네스 점검
              </button>
              <button
                type="button"
                onClick={() => setShowReelPrompt((v) => !v)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                <Sparkles className="h-3.5 w-3.5" />
                릴스 소재
              </button>
              <button
                type="button"
                onClick={() => handleQuickAction('status')}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                <Cpu className="h-3.5 w-3.5" />
                실시간 현황
              </button>
            </div>

            {/* Inline 1-Line Reel Idea Prompt */}
            {showReelPrompt && (
              <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-2">
                <input
                  type="text"
                  value={reelTopic}
                  onChange={(e) => setReelTopic(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleQuickAction('reel_idea', reelTopic);
                  }}
                  placeholder="릴스 주제나 기사 한 줄 입력..."
                  className="min-w-0 flex-1 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs text-[#0F172A] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleQuickAction('reel_idea', reelTopic)}
                  className="shrink-0 rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  초안 생성
                </button>
              </div>
            )}

            {/* Clear chat link */}
            {chatHistory.length > 1 && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-slate-700"
                >
                  <Trash2 className="h-3 w-3" />
                  대화 비우기
                </button>
              </div>
            )}

            {/* Chat Stream */}
            <div className="space-y-3">
              {chatHistory.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-3.5 py-3 text-[14px] leading-relaxed ${
                        isUser
                          ? 'rounded-tr-xs bg-[#0F172A] text-white'
                          : 'rounded-tl-xs border border-slate-200 bg-white text-[#0F172A]'
                      }`}
                    >
                      {!isUser && (
                        <div className="mb-1.5 flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                          <span className="text-xs font-bold text-[#0F172A]">하나</span>
                          <button
                            type="button"
                            onClick={() => toggleSpeakMessage(msg)}
                            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-[#0F172A]"
                            title="음성으로 듣기"
                          >
                            {speakingMsgId === msg.id ? (
                              <VolumeX className="h-3.5 w-3.5 text-[#0F172A]" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      )}

                      <div className="whitespace-pre-wrap break-words">
                        {renderMessageText(msg.text)}
                      </div>

                      {!isUser && msg.citations && msg.citations.length > 0 && (
                        <div className="mt-2.5 space-y-1 border-t border-slate-100 pt-2">
                          <p className="text-[11px] font-semibold text-slate-500">
                            참고 문서
                          </p>
                          {msg.citations.slice(0, 2).map((cit) => (
                            <div
                              key={cit.id}
                              className="truncate rounded-md bg-slate-50 px-2 py-1 text-[11px] text-slate-600"
                            >
                              • {cit.title}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="mt-1 px-1 text-[11px] text-slate-400 tabular-nums">
                      {formatKstTime(msg.timestamp)}
                    </span>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700">
                  <RefreshCw className="h-3.5 w-3.5 shrink-0 animate-spin text-[#0F172A]" />
                  <span>PC에서 실행 중입니다...</span>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>
          </div>
        )}

        {activeTab === 'control' && (
          <div className="space-y-3">
            {/* Live SoloHarness 5-Gate Summary */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-[#0F172A]">
                    SoloHarness 5대 게이트
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                    성공률 {harnessSnap?.kpis.success_rate_pct.toFixed(1) ?? '—'}% · 비용 $
                    {harnessSnap?.kpis.monthly_ai_cost_usd.toFixed(0) ?? '0'}
                  </p>
                </div>
                <Link
                  href="/harness"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100"
                >
                  대시보드
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-3 space-y-2">
                {(harnessSnap?.pipelines || []).length === 0 ? (
                  <p className="text-xs text-slate-500">스냅샷 로딩 중...</p>
                ) : (
                  harnessSnap!.pipelines.map((p) => (
                    <div
                      key={p.job_id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#0F172A]">
                          {p.public_label}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">
                          {p.gate_summary}
                        </p>
                      </div>
                      <GateStatusPill status={p.status} />
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* 2x2 Remote Control Buttons */}
            <section className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickAction('harness_check')}
                className="flex flex-col items-start gap-1 rounded-xl border border-slate-200 bg-white p-3.5 text-left hover:bg-slate-50"
              >
                <ShieldCheck className="h-4 w-4 text-[#0F172A]" />
                <span className="text-xs font-bold text-[#0F172A]">5대 게이트 점검</span>
                <span className="text-[11px] text-slate-500">쇼룸·유튜브·셀하나</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickAction('refresh_snapshot')}
                className="flex flex-col items-start gap-1 rounded-xl border border-slate-200 bg-white p-3.5 text-left hover:bg-slate-50"
              >
                <Layers className="h-4 w-4 text-[#0F172A]" />
                <span className="text-xs font-bold text-[#0F172A]">스냅샷 갱신</span>
                <span className="text-[11px] text-slate-500">/harness 즉시 반영</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickAction('restart_web')}
                className="flex flex-col items-start gap-1 rounded-xl border border-slate-200 bg-white p-3.5 text-left hover:bg-slate-50"
              >
                <RefreshCw className="h-4 w-4 text-[#0F172A]" />
                <span className="text-xs font-bold text-[#0F172A]">웹서버 재기동</span>
                <span className="text-[11px] text-slate-500">워치독 복구 실행</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickAction('youtube')}
                className="flex flex-col items-start gap-1 rounded-xl border border-slate-200 bg-white p-3.5 text-left hover:bg-slate-50"
              >
                <Cpu className="h-4 w-4 text-[#0F172A]" />
                <span className="text-xs font-bold text-[#0F172A]">유튜브 OAuth·버퍼</span>
                <span className="text-[11px] text-slate-500">5채널 만료일 확인</span>
              </button>
            </section>

            {/* Device & PC Bridge Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#0F172A]">기기 및 PC 브릿지</h3>
                <span className="text-[11px] text-slate-500 tabular-nums">
                  {pcStatus.hostname || 'PC'} · {formatKstDateTime(pcStatus.lastHeartbeat)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => toggleDeviceRole('main')}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                    deviceRole === 'main'
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-slate-200 bg-slate-50 text-[#0F172A]'
                  }`}
                >
                  <p className="font-bold">메인폰</p>
                  <p className={`text-[11px] ${deviceRole === 'main' ? 'text-slate-300' : 'text-slate-500'}`}>
                    외근 리모컨 · 전송
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => toggleDeviceRole('sub')}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                    deviceRole === 'sub'
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-slate-200 bg-slate-50 text-[#0F172A]'
                  }`}
                >
                  <p className="font-bold">서브폰</p>
                  <p className={`text-[11px] ${deviceRole === 'sub' ? 'text-slate-300' : 'text-slate-500'}`}>
                    책상 워커 · 모니터
                  </p>
                </button>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2">
                <span className="text-xs font-medium text-slate-700">PC 원격 실행</span>
                <button
                  type="button"
                  onClick={() => setDispatchToPc(!dispatchToPc)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    dispatchToPc
                      ? 'bg-[#0F172A] text-white'
                      : 'border border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  {dispatchToPc ? 'ON' : 'OFF'}
                </button>
              </div>
            </section>

            {/* Clean Shortcuts (2 rows) */}
            <section className="space-y-2">
              <Link
                href="/harness"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  SoloHarness 9:16 대시보드 열기
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </Link>
              <Link
                href="/secondbrain"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                <span className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  세컨브레인 노트 열기
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </Link>
            </section>
          </div>
        )}
      </main>

      {/* Attached Files Preview Strip */}
      {activeTab === 'chat' && attachedFiles.length > 0 && (
        <div className="flex shrink-0 gap-2 overflow-x-auto border-t border-slate-200 bg-slate-50 px-3 py-2">
          {attachedFiles.map((f) => (
            <div
              key={f.id}
              className="flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
            >
              {f.previewUrl ? (
                <img
                  src={f.previewUrl}
                  alt={f.name}
                  className="h-7 w-7 rounded object-cover"
                />
              ) : (
                <FileText className="h-4 w-4 text-slate-600" />
              )}
              <span className="max-w-[110px] truncate font-medium text-[#0F172A]">
                {f.name}
              </span>
              <button
                type="button"
                onClick={() =>
                  setAttachedFiles((prev) => prev.filter((item) => item.id !== f.id))
                }
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Zero-Clip Bottom Input Bar */}
      {activeTab === 'chat' && (
        <div className="flex shrink-0 items-center gap-1.5 border-t border-slate-200 bg-white px-3 py-2.5">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,.pdf,.txt,.md,.json,.csv,.doc,.docx,.xlsx,.zip"
            onChange={handleFileSelected}
            className="hidden"
          />

          <button
            type="button"
            onClick={toggleVoiceInput}
            className={`shrink-0 rounded-xl border p-2 ${
              isListening
                ? 'border-rose-300 bg-rose-50 text-rose-600'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
            title="음성 입력"
          >
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
            title="사진·파일 첨부"
          >
            <Paperclip className="h-4 w-4" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendChat();
              }
            }}
            placeholder={
              attachedFiles.length > 0
                ? '파일 메모 입력 후 전송...'
                : isListening
                  ? '듣고 있습니다...'
                  : '지시하거나 메모 입력...'
            }
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:bg-white focus:outline-none"
          />

          <button
            type="button"
            onClick={() => handleSendChat()}
            disabled={
              isLoading || isUploading || (!inputText.trim() && attachedFiles.length === 0)
            }
            className="shrink-0 rounded-xl bg-[#0F172A] p-2.5 text-white hover:bg-slate-800 disabled:opacity-40"
            title="전송"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Clean 2-Tab Bottom Dock */}
      <nav className="grid shrink-0 grid-cols-2 border-t border-slate-200 bg-white py-2">
        <button
          type="button"
          onClick={() => setActiveTab('chat')}
          className={`flex flex-col items-center py-1 text-xs transition ${
            activeTab === 'chat'
              ? 'font-bold text-[#0F172A]'
              : 'font-medium text-slate-500 hover:text-[#0F172A]'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span className="mt-1">채팅 · 전송</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('control')}
          className={`flex flex-col items-center py-1 text-xs transition ${
            activeTab === 'control'
              ? 'font-bold text-[#0F172A]'
              : 'font-medium text-slate-500 hover:text-[#0F172A]'
          }`}
        >
          <ShieldCheck className="h-4 w-4" />
          <span className="mt-1">하네스 · PC</span>
        </button>
      </nav>
    </div>
  );
}
