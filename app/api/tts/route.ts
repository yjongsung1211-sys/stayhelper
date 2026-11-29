import { NextRequest, NextResponse } from 'next/server';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { ALLOWED_VOICE_IDS, TTS_VOICES } from '@/lib/tts-voices';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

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

async function synthesizeOnce(text: string, voice: string, rate: string, pitch: string): Promise<Buffer> {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(escapeXml(text), { rate, pitch });

  return await new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];
    const timer = setTimeout(() => reject(new Error('TTS synthesis timeout')), 22000);
    audioStream.on('data', (chunk: Buffer) => chunks.push(Buffer.from(chunk)));
    audioStream.on('end', () => {
      clearTimeout(timer);
      const buf = Buffer.concat(chunks);
      if (buf.length < 100) {
        reject(new Error('Empty audio buffer returned'));
      } else {
        resolve(buf);
      }
    });
    audioStream.on('error', (err: Error) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

export async function GET() {
  return NextResponse.json({
    engine: 'Edge-TTS ($0 Zero-Cost)',
    count: TTS_VOICES.length,
    voices: TTS_VOICES,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawText = typeof body?.text === 'string' ? body.text.trim() : '';
    const voice = typeof body?.voice === 'string' && ALLOWED_VOICE_IDS.has(body.voice)
      ? body.voice
      : 'ko-KR-SunHiNeural';
    const rate = clampPercent(body?.rate ?? 0);
    const pitch = clampPitch(body?.pitch ?? 0);

    if (!rawText) {
      return NextResponse.json({ error: '합성할 텍스트를 입력해 주세요.' }, { status: 400 });
    }
    if (rawText.length > 3000) {
      return NextResponse.json({ error: '한 번에 최대 3,000자까지 합성할 수 있습니다.' }, { status: 400 });
    }

    let audioBuffer: Buffer | null = null;
    let lastError: unknown = null;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        audioBuffer = await synthesizeOnce(rawText, voice, rate, pitch);
        break;
      } catch (err) {
        lastError = err;
        if (attempt < 3) {
          await new Promise((r) => setTimeout(r, attempt * 600));
        }
      }
    }

    if (!audioBuffer) {
      return NextResponse.json(
        { error: `음성 합성 중 일시적 오류가 발생했습니다. (${String(lastError)})` },
        { status: 502 }
      );
    }

    return new NextResponse(new Uint8Array(audioBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': String(audioBuffer.length),
        'Content-Disposition': `inline; filename="tts_${voice}.mp3"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: `잘못된 요청입니다. (${String(err)})` },
      { status: 400 }
    );
  }
}
