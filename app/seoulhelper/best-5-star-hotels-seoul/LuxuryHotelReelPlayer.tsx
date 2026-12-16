'use client';

import { useState } from 'react';

export function LuxuryHotelReelPlayer({
  soundOnLabel = 'Sound On',
  muteLabel = 'Mute',
}: {
  soundOnLabel?: string;
  muteLabel?: string;
}) {
  const [isUnmuted, setIsUnmuted] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[240px] overflow-hidden rounded-2xl border border-[#DFD2BC] bg-[#14181C] shadow-md">
      <video
        src="/videos/seoulhelper/seoul_luxury_hotels.mp4"
        poster="/images/seoulhelper/poster_luxury_hotels.jpg"
        autoPlay
        muted={!isUnmuted}
        loop
        playsInline
        preload="metadata"
        className="aspect-[9/16] w-full object-cover"
      />
      <button
        type="button"
        onClick={() => setIsUnmuted((prev) => !prev)}
        className="absolute bottom-3 right-3 rounded-full border border-white/25 bg-[#14181C]/75 px-3 py-1 text-[11px] font-semibold text-[#FAF6EE] backdrop-blur-sm transition hover:bg-[#B83B2A]"
      >
        {isUnmuted ? `🔊 ${muteLabel}` : `🔇 ${soundOnLabel}`}
      </button>
    </div>
  );
}
