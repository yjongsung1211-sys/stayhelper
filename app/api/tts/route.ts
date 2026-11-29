import { NextRequest, NextResponse } from 'next/server';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { ALLOWED_VOICE_IDS, TTS_VOICES } from '@/lib/tts-voices';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// Short alias map for multi-speaker scripts: [선희], [Jenny], [Dalia], etc.
const VOICE_ALIAS_MAP: Record<string, string> = {
  선희: 'ko-KR-SunHiNeural',
  sunhi: 'ko-KR-SunHiNeural',
  인준: 'ko-KR-InJoonNeural',
  injoon: 'ko-KR-InJoonNeural',
  현수: 'ko-KR-HyunsuMultilingualNeural',
  hyunsu: 'ko-KR-HyunsuMultilingualNeural',
  jenny: 'en-US-JennyNeural',
  andrew: 'en-US-AndrewMultilingualNeural',
  ava: 'en-US-AvaMultilingualNeural',
  sonia: 'en-GB-SoniaNeural',
  dalia: 'es-MX-DaliaNeural',
  elvira: 'es-ES-ElviraNeural',
  jorge: 'es-MX-JorgeNeural',
  nanami: 'ja-JP-NanamiNeural',
  keita: 'ja-JP-KeitaNeural',
  xiaoxiao: 'zh-CN-XiaoxiaoNeural',
  yunxi: 'zh-CN-YunxiNeural',
};

interface WordMark {
  offsetMs: number;
  durationMs: number;
  text: string;
}

interface ScriptSegment {
  type: 'speech' | 'pause';
  voice: string;
  text: string;
  pauseMs?: number;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function clampPercent(val: unknown): string {
  const n = typeof val === 'number' ? val : parseInt(String(val ?? '0'), 10);
  if (Number.isNaN(n)) return '+0%';
  const clamped = Math.max(-50, Math.min(80, Math.round(n)));
  return `${clamped >= 0 ? '+' : ''}${clamped}%`;
}

function clampPitch(val: unknown): string {
  const n = typeof val === 'number' ? val : parseInt(String(val ?? '0'), 10);
  if (Number.isNaN(n)) return '+0Hz';
  const clamped = Math.max(-25, Math.min(25, Math.round(n)));
  return `${clamped >= 0 ? '+' : ''}${clamped}Hz`;
}

function resolveVoice(tag: string, fallback: string): string {
  const cleaned = tag.trim();
  if (ALLOWED_VOICE_IDS.has(cleaned)) return cleaned;
  const alias = VOICE_ALIAS_MAP[cleaned.toLowerCase()];
  if (alias && ALLOWED_VOICE_IDS.has(alias)) return alias;
  return fallback;
}

function splitLongText(text: string, maxLen = 750): string[] {
  if (text.length <= maxLen) return [text];
  const parts: string[] = [];
  let rest = text.trim();
  while (rest.length > maxLen) {
    let cut = -1;
    for (const sep of ['\n', '. ', '! ', '? ', '。', '！', '？', ', ', ' ']) {
      const idx = rest.lastIndexOf(sep, maxLen);
      if (idx > Math.floor(maxLen * 0.45)) {
        cut = idx + sep.length;
        break;
      }
    }
    if (cut === -1) cut = maxLen;
    const head = rest.slice(0, cut).trim();
    if (head) parts.push(head);
    rest = rest.slice(cut).trim();
  }
  if (rest) parts.push(rest);
  return parts;
}

/**
 * Parse raw script into speech & pause segments.
 * Supports:
 *   [선희] 안녕하세요!
 *   [pause 1.0s]
 *   [Jenny] Welcome to Seoul!
 */
function parseScript(rawText: string, defaultVoice: string): ScriptSegment[] {
  const lines = rawText.replace(/\r\n/g, '\n').split('\n');
  const segments: ScriptSegment[] = [];
  let activeVoice = defaultVoice;
  let bufferLines: string[] = [];

  const flushBuffer = () => {
    const joined = bufferLines.join(' ').trim();
    bufferLines = [];
    if (!joined) return;
    for (const chunk of splitLongText(joined, 750)) {
      segments.push({ type: 'speech', voice: activeVoice, text: chunk });
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushBuffer();
      continue;
    }

    // Inline or standalone [pause 1.0s] / [pause 500ms]
    const pauseMatch = line.match(/^\[pause\s+([0-9.]+)\s*(ms|s)?\]$/i);
    if (pauseMatch) {
      flushBuffer();
      const val = parseFloat(pauseMatch[1]);
      const unit = (pauseMatch[2] || 's').toLowerCase();
      const ms = Math.max(200, Math.min(5000, Math.round(unit === 'ms' ? val : val * 1000)));
      segments.push({ type: 'pause', voice: activeVoice, text: '', pauseMs: ms });
      continue;
    }

    // Speaker tag at start of line: [선희] Hello... or [en-US-JennyNeural] Hello...
    const speakerMatch = line.match(/^\[([^\]]+)\]\s*(.*)$/);
    if (speakerMatch) {
      const candidate = speakerMatch[1].trim();
      const resolved = resolveVoice(candidate, '');
      if (resolved) {
        flushBuffer();
        activeVoice = resolved;
        const remainder = speakerMatch[2].trim();
        if (remainder) {
          bufferLines.push(remainder);
          flushBuffer();
        }
        continue;
      }
    }

    bufferLines.push(line);
  }
  flushBuffer();
  return segments;
}

function fmtSrtTime(ms: number): string {
  const total = Math.max(0, Math.round(ms));
  const h = Math.floor(total / 3600000);
  const m = Math.floor((total % 3600000) / 60000);
  const s = Math.floor((total % 60000) / 1000);
  const rem = total % 1000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(rem).padStart(3, '0')}`;
}

function buildSrtFromWords(words: WordMark[]): string {
  if (words.length === 0) return '';
  const cues: Array<{ start: number; end: number; text: string }> = [];
  let curText = '';
  let curStart = words[0].offsetMs;
  let curEnd = words[0].offsetMs + words[0].durationMs;

  const flush = () => {
    if (!curText.trim()) return;
    cues.push({ start: curStart, end: Math.max(curEnd, curStart + 250), text: curText.trim() });
    curText = '';
  };

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const gap = w.offsetMs - curEnd;
    const candidate = curText ? `${curText} ${w.text}` : w.text;
    const endsSentence = /[.!?。！？]$/.test(w.text);

    if (curText && (gap > 650 || candidate.length > 36)) {
      flush();
      curStart = w.offsetMs;
      curText = w.text;
      curEnd = w.offsetMs + w.durationMs;
    } else {
      if (!curText) curStart = w.offsetMs;
      curText = candidate;
      curEnd = w.offsetMs + w.durationMs;
    }

    if (endsSentence && curText.length >= 12) {
      flush();
    }
  }
  flush();

  return cues
    .map((c, idx) => `${idx + 1}\n${fmtSrtTime(c.start)} --> ${fmtSrtTime(c.end)}\n${c.text}\n`)
    .join('\n');
}

async function synthesizeSpeechChunk(
  text: string,
  voice: string,
  rate: string,
  pitch: string,
  wantWords: boolean
): Promise<{ audio: Buffer; words: WordMark[]; durationMs: number }> {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(
    voice,
    OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3,
    wantWords ? { wordBoundaryEnabled: true } : undefined
  );

  const { audioStream, metadataStream } = tts.toStream(escapeXml(text), { rate, pitch });
  const audioChunks: Buffer[] = [];
  const words: WordMark[] = [];

  if (wantWords && metadataStream) {
    metadataStream.on('data', (chunk: Buffer) => {
      try {
        const parsed = JSON.parse(chunk.toString('utf-8'));
        for (const item of parsed?.Metadata || []) {
          if (item?.Type === 'WordBoundary' && item?.Data?.text?.Text) {
            words.push({
              offsetMs: Math.round((item.Data.Offset || 0) / 10000),
              durationMs: Math.round((item.Data.Duration || 0) / 10000),
              text: String(item.Data.text.Text),
            });
          }
        }
      } catch {
        // Ignore partial metadata JSON frames
      }
    });
  }

  const audio = await new Promise<Buffer>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('TTS chunk timeout')), 25000);
    audioStream.on('data', (chunk: Buffer) => audioChunks.push(Buffer.from(chunk)));
    audioStream.on('end', () => {
      clearTimeout(timer);
      const buf = Buffer.concat(audioChunks);
      if (buf.length < 100) reject(new Error('Empty audio buffer'));
      else resolve(buf);
    });
    audioStream.on('error', (err: Error) => {
      clearTimeout(timer);
      reject(err);
    });
  });

  // 96 kbps CBR MP3 = 12,000 bytes/sec
  const byteDurationMs = Math.round((audio.length / 12000) * 1000);
  const lastWord = words[words.length - 1];
  const wordEndMs = lastWord ? lastWord.offsetMs + lastWord.durationMs + 120 : 0;
  const durationMs = Math.max(byteDurationMs, wordEndMs);

  return { audio, words, durationMs };
}

async function synthesizePauseChunk(pauseMs: number, voice: string): Promise<Buffer> {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(`<break time="${pauseMs}ms"/>`);
  const chunks: Buffer[] = [];
  return await new Promise<Buffer>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Pause synth timeout')), 12000);
    audioStream.on('data', (c: Buffer) => chunks.push(Buffer.from(c)));
    audioStream.on('end', () => {
      clearTimeout(timer);
      resolve(Buffer.concat(chunks));
    });
    audioStream.on('error', (err: Error) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

async function runWithRetry<T>(fn: () => Promise<T>, maxAttempts = 3): Promise<T> {
  let lastErr: unknown;
  for (let i = 1; i <= maxAttempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (i < maxAttempts) await new Promise((r) => setTimeout(r, i * 600));
    }
  }
  throw lastErr;
}

export async function GET() {
  return NextResponse.json({
    engine: 'Edge-TTS Pro ($0 Zero-Cost · Multi-Speaker · SRT · 15K Chars)',
    count: TTS_VOICES.length,
    voices: TTS_VOICES,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawText = typeof body?.text === 'string' ? body.text.trim() : '';
    const defaultVoice =
      typeof body?.voice === 'string' && ALLOWED_VOICE_IDS.has(body.voice)
        ? body.voice
        : 'ko-KR-SunHiNeural';
    const rate = clampPercent(body?.rate ?? 0);
    const pitch = clampPitch(body?.pitch ?? 0);
    const includeSrt = Boolean(body?.includeSrt);

    if (!rawText) {
      return NextResponse.json({ error: '합성할 대본을 입력해 주세요.' }, { status: 400 });
    }
    if (rawText.length > 15000) {
      return NextResponse.json({ error: '한 번에 최대 15,000자까지 합성할 수 있습니다.' }, { status: 400 });
    }

    const segments = parseScript(rawText, defaultVoice);
    if (segments.length === 0) {
      return NextResponse.json({ error: '유효한 대본 문장이 없습니다.' }, { status: 400 });
    }
    if (segments.length > 25) {
      return NextResponse.json({ error: '한 번에 최대 25개 구간(화자 전환/무음 포함)까지 지원합니다.' }, { status: 400 });
    }

    const audioBuffers: Buffer[] = [];
    const allWords: WordMark[] = [];
    let cursorMs = 0;

    for (const seg of segments) {
      if (seg.type === 'pause') {
        const ms = seg.pauseMs || 800;
        const pBuf = await runWithRetry(() => synthesizePauseChunk(ms, seg.voice));
        if (pBuf.length > 0) audioBuffers.push(pBuf);
        cursorMs += ms;
      } else {
        const res = await runWithRetry(() =>
          synthesizeSpeechChunk(seg.text, seg.voice, rate, pitch, includeSrt)
        );
        audioBuffers.push(res.audio);
        if (includeSrt) {
          for (const w of res.words) {
            allWords.push({
              offsetMs: cursorMs + w.offsetMs,
              durationMs: w.durationMs,
              text: w.text,
            });
          }
        }
        cursorMs += res.durationMs;
      }
    }

    const mergedAudio = Buffer.concat(audioBuffers);
    if (mergedAudio.length < 100) {
      return NextResponse.json({ error: '오디오 생성 결과가 비어 있습니다.' }, { status: 502 });
    }

    if (includeSrt) {
      const srt = buildSrtFromWords(allWords);
      return NextResponse.json({
        audioBase64: mergedAudio.toString('base64'),
        mimeType: 'audio/mpeg',
        srt,
        durationSec: Number((cursorMs / 1000).toFixed(2)),
        segmentCount: segments.length,
        byteLength: mergedAudio.length,
      });
    }

    return new NextResponse(new Uint8Array(mergedAudio), {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': String(mergedAudio.length),
        'Content-Disposition': `inline; filename="tts_${defaultVoice}.mp3"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: `음성 합성 중 오류가 발생했습니다. (${String(err)})` },
      { status: 502 }
    );
  }
}
