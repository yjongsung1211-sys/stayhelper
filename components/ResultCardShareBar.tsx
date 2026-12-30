'use client';

import React, { useState } from 'react';

export interface ResultCardSpec {
  brand: string;
  badge: string;
  title: string;
  subtitle: string;
  swatches?: string[];
  metrics: { label: string; value: string }[];
  footerUrl: string;
  shareText: string;
  filename: string;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 2
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines.slice(0, maxLines);
}

function renderCardToPng(spec: ResultCardSpec): string {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 675;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Clean eye-comfort editorial white base
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 1200, 675);

  // Outer subtle hairline frame
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, 1128, 603);

  // Top inner header accent bar
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(72, 76, 48, 4);

  // Brand name
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 20px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(spec.brand.toUpperCase(), 134, 85);

  // Badge pill on top-right
  ctx.font = '600 16px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const badgeText = spec.badge.toUpperCase();
  const badgeW = ctx.measureText(badgeText).width + 36;
  const badgeX = 1128 - badgeW;
  ctx.fillStyle = '#F1F5F9';
  ctx.beginPath();
  ctx.roundRect(badgeX, 60, badgeW, 38, 19);
  ctx.fill();
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#0F172A';
  ctx.fillText(badgeText, badgeX + 18, 84);

  // Title
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 50px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const titleLines = wrapCanvasText(ctx, spec.title, 1040, 2);
  let y = 178;
  for (const line of titleLines) {
    ctx.fillText(line, 72, y);
    y += 60;
  }

  // Subtitle
  ctx.fillStyle = '#475569';
  ctx.font = '400 24px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const subLines = wrapCanvasText(ctx, spec.subtitle, 1020, 2);
  y += 10;
  for (const line of subLines) {
    ctx.fillText(line, 72, y);
    y += 34;
  }

  // Optional swatches
  const swatches = (spec.swatches || []).slice(0, 5);
  if (swatches.length > 0) {
    const sy = Math.max(y + 30, 342);
    swatches.forEach((hex, idx) => {
      const cx = 100 + idx * 64;
      ctx.beginPath();
      ctx.arc(cx, sy, 22, 0, Math.PI * 2);
      ctx.fillStyle = hex;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#CBD5E1';
      ctx.stroke();
    });
    ctx.fillStyle = '#64748B';
    ctx.font = '500 15px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(swatches.join('  ·  ').toUpperCase(), 100 + swatches.length * 64 + 12, sy + 5);
  }

  // Metric cards grid (3-4 metrics)
  const metrics = spec.metrics.slice(0, 4);
  if (metrics.length > 0) {
    const gap = 20;
    const totalW = 1056;
    const cardW = (totalW - gap * (metrics.length - 1)) / metrics.length;
    const cardY = 415;
    const cardH = 128;

    metrics.forEach((m, i) => {
      const x = 72 + i * (cardW + gap);
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.roundRect(x, cardY, cardW, cardH, 16);
      ctx.fill();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#64748B';
      ctx.font = '600 14px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(m.label.toUpperCase().slice(0, 22), x + 22, cardY + 38);

      ctx.fillStyle = '#0F172A';
      const valFont = m.value.length > 14 ? '700 24px' : '700 30px';
      ctx.font = `${valFont} system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
      const valText = m.value.length > 22 ? `${m.value.slice(0, 21)}…` : m.value;
      ctx.fillText(valText, x + 22, cardY + 86);
    });
  }

  // Footer hairline & URL watermark
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(72, 578);
  ctx.lineTo(1128, 578);
  ctx.stroke();

  ctx.fillStyle = '#0F172A';
  ctx.font = '600 17px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(spec.footerUrl.replace(/^https?:\/\//, ''), 72, 610);

  ctx.fillStyle = '#64748B';
  ctx.font = '500 16px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const note = '100% Free Interactive Studio · No Login Required';
  const nw = ctx.measureText(note).width;
  ctx.fillText(note, 1128 - nw, 610);

  return canvas.toDataURL('image/png');
}

export default function ResultCardShareBar({
  spec,
  compact = false,
}: {
  spec: ResultCardSpec;
  compact?: boolean;
}) {
  const [downloaded, setDownloaded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    const dataUrl = renderCardToPng(spec);
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = spec.filename.endsWith('.png') ? spec.filename : `${spec.filename}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2200);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(spec.footerUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = spec.footerUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    spec.shareText
  )}&url=${encodeURIComponent(spec.footerUrl)}`;
  const pinUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
    spec.footerUrl
  )}&description=${encodeURIComponent(spec.shareText)}`;
  const redditUrl = `https://www.reddit.com/submit?url=${encodeURIComponent(
    spec.footerUrl
  )}&title=${encodeURIComponent(spec.shareText)}`;

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-[#F8FAFC] ${
        compact ? 'p-4' : 'p-5'
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Export &amp; Share Your Result
          </p>
          <p className="mt-0.5 text-xs text-slate-600">
            Instant 1200×675 clean PNG card generated in your browser—zero upload or login.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDownload}
          className="shrink-0 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 cursor-pointer"
        >
          {downloaded ? 'Saved PNG Card ✓' : 'Save Result Card (PNG)'}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-200/80 pt-3">
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0F172A] transition hover:border-[#0F172A] cursor-pointer"
        >
          {copied ? 'Link Copied ✓' : 'Copy Link'}
        </button>
        <a
          href={xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0F172A] transition hover:border-[#0F172A]"
        >
          Share on X ↗
        </a>
        <a
          href={pinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0F172A] transition hover:border-[#0F172A]"
        >
          Pin to Pinterest ↗
        </a>
        <a
          href={redditUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0F172A] transition hover:border-[#0F172A]"
        >
          Post to Reddit ↗
        </a>
      </div>
    </div>
  );
}
