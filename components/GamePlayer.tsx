'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, Maximize2, RotateCcw, Volume2, ShieldCheck } from 'lucide-react';

interface GamePlayerProps {
  title: string;
  thumbnail: string;
  embedUrl?: string;
  width?: string | number;
  height?: string | number;
}

export default function GamePlayer({
  title,
  thumbnail,
  embedUrl,
  width = 800,
  height = 600,
}: GamePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loadingIframe, setLoadingIframe] = useState(true);

  const handleStartGame = () => {
    setIsPlaying(true);
    setLoadingIframe(true);
  };

  const handleToggleFullscreen = () => {
    const container = document.getElementById('game-embed-container');
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen?.().catch((err) => {
        console.warn('Fullscreen request denied:', err);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch((err) => {
        console.warn('Exit fullscreen failed:', err);
      });
      setIsFullscreen(false);
    }
  };

  return (
    <div
      id="game-embed-container"
      className="relative w-full aspect-[16/9] max-h-[700px] bg-[#0E1611] rounded-[16px] overflow-hidden border border-white/10 shadow-2xl"
    >
      {!isPlaying ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none">
          {thumbnail && (
            <Image
              src={thumbnail}
              alt={`Play ${title} now`}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover blur-sm opacity-35 transform scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090D0C] via-[#090D0C]/70 to-transparent" />

          <div className="relative z-10 max-w-md mx-auto space-y-4">
            <button
              onClick={handleStartGame}
              aria-label={`Start playing ${title}`}
              className="inline-flex items-center gap-3 px-8 py-4 text-lg font-black text-[#090D0C] bg-[#58F287] hover:bg-[#8DFFAF] rounded-full shadow-xl shadow-[#58F287]/30 hover:shadow-[#58F287]/50 transform hover:scale-105 active:scale-95 transition-all focus:outline-none focus:ring-4 focus:ring-[#58F287]/40"
            >
              <Play className="w-6 h-6 fill-[#090D0C]" aria-hidden="true" />
              <span>PLAY NOW</span>
            </button>
            <p className="text-xs text-[#8E9E94] flex items-center justify-center gap-1.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#58F287] inline" aria-hidden="true" />
              Instant Browser Play • GameMonetize Verified • Free Online Game
            </p>
          </div>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col relative">
          {loadingIframe && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#090D0C] text-white gap-3">
              <div className="w-10 h-10 border-4 border-[#58F287] border-t-transparent rounded-full animate-spin" />
              <p className="text-sm font-medium text-[#8E9E94]">Loading {title}...</p>
            </div>
          )}

          <iframe
            src={embedUrl}
            title={`${title} - Game Player`}
            className="w-full flex-grow border-0 bg-black"
            allow="autoplay; fullscreen; keyboard; focus-without-user-activation *"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-pointer-lock"
            onLoad={() => setLoadingIframe(false)}
          />

          <div className="h-11 bg-[#151D18] border-t border-white/10 px-4 flex items-center justify-between text-xs text-[#8E9E94] select-none z-10">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-[#F5F8F5] truncate max-w-xs">{title}</span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="hidden sm:inline flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5 text-[#58F287]" aria-hidden="true" /> Audio Supported
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setTimeout(() => setIsPlaying(true), 100);
                }}
                className="hover:text-[#58F287] p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors flex items-center gap-1.5"
                title="Restart Game"
                aria-label="Restart Game"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reload</span>
              </button>
              <button
                onClick={handleToggleFullscreen}
                className="hover:text-[#58F287] p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors flex items-center gap-1.5"
                title="Toggle Fullscreen"
                aria-label="Toggle Fullscreen"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
