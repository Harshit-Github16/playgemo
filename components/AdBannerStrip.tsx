import React from 'react';

interface AdBannerStripProps {
  className?: string;
  format?: 'strip' | 'leaderboard';
}

export default function AdBannerStrip({
  className = '',
  format = 'strip',
}: AdBannerStripProps) {
  if (format === 'leaderboard') {
    return (
      <aside
        aria-label="Advertisement"
        className={`w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 my-4 select-none ${className}`}
      >
        <div className="w-full max-w-4xl mx-auto h-[90px] rounded-2xl bg-[#0c0d14] border border-zinc-800/80 flex flex-col items-center justify-center relative overflow-hidden shadow-inner group">
          <span className="absolute top-1.5 right-3 text-[9px] font-bold tracking-widest text-zinc-500 uppercase px-1.5 py-0.5 rounded bg-black/60">
            ADVERTISEMENT
          </span>
          <div className="flex items-center gap-2.5 text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-[#02fe02] animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-zinc-300">
              Google Ads Space • Leaderboard (728×90 / 970×90)
            </span>
          </div>
          <span className="text-[10px] text-zinc-600 mt-0.5">
            Ad slot ready for Google AdSense / GameMonetize Ads
          </span>
          <div className="absolute inset-0 border border-transparent group-hover:border-[#02fe02]/30 rounded-2xl transition-colors pointer-events-none" />
        </div>
      </aside>
    );
  }

  return (
    <div
      aria-label="Advertisement"
      className={`relative flex items-center justify-center rounded-xl bg-[#0c0d14] border border-zinc-800/80 px-4 overflow-hidden shadow-inner group select-none ${className}`}
    >
      <span className="absolute top-1 right-2 text-[8px] font-bold tracking-widest text-zinc-500 uppercase px-1 py-0.2 rounded bg-black/50">
        AD
      </span>
      <div className="flex items-center gap-2 text-zinc-400">
        <span className="w-1.5 h-1.5 rounded-full bg-[#02fe02] animate-pulse" />
        <span className="text-[11px] sm:text-xs font-semibold text-zinc-400 tracking-wide truncate">
          Google Ad Space • Banner (468×60 / Responsive)
        </span>
      </div>
      <div className="absolute inset-0 border border-transparent group-hover:border-[#02fe02]/30 rounded-xl transition-colors pointer-events-none" />
    </div>
  );
}

