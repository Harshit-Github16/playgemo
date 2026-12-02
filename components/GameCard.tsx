import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { GameItem } from '@/lib/db/games';
import { Play } from 'lucide-react';

interface GameCardProps {
  game: GameItem;
  priority?: boolean;
}

export default function GameCard({ game, priority = false }: GameCardProps) {
  const imageAltText = `${game.title} - Play Free Online on PlayGemo`;

  return (
    <article className="group relative nilo-card rounded-[14px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0E1611] overflow-hidden transition-all duration-300 hover:border-[#16A34A] dark:hover:border-[#58F287] hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(22,163,74,0.18)] dark:hover:shadow-[0_20px_40px_-15px_rgba(88,242,135,0.22)] flex flex-col cursor-pointer">
      {/* Thumbnail Aspect Box */}
      <Link
        href={`/games/${game.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-black/10 dark:bg-black/60 select-none"
        aria-label={`Play ${game.title} online`}
      >
        {game.thumbnail ? (
          <Image
            src={game.thumbnail}
            alt={imageAltText}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
            loading={priority ? 'eager' : 'lazy'}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-106"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#E9F0EA] dark:bg-[#151D18] text-[#4A5D52] dark:text-[#8E9E94] text-xs font-semibold">
            {game.title}
          </div>
        )}

        {/* Ambient Gradient on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 dark:from-[#0E1611] via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-300" />

        {/* Category Pill Tag */}
        <div className="absolute top-3 left-3 z-10">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 dark:bg-[#090D0C]/85 text-[#16A34A] dark:text-[#58F287] border border-[#16A34A]/30 dark:border-[#58F287]/30 backdrop-blur-md shadow-sm">
            {game.category}
          </span>
        </div>

        {/* Floating Nilo Play Button on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 z-10">
          <span className="w-12 h-12 rounded-full bg-[#58F287] text-[#090D0C] flex items-center justify-center shadow-2xl shadow-[#58F287]/50 ring-4 ring-[#58F287]/30 transition-transform hover:scale-110">
            <Play className="w-5 h-5 fill-[#090D0C] ml-0.5" aria-hidden="true" />
          </span>
        </div>
      </Link>

      {/* Card Info Section (Nilo Style) */}
      <div className="p-4 sm:p-5 flex flex-col justify-between flex-grow bg-white dark:bg-[#0E1611]">
        <div>
          {/* Header Row: Title & Arrow */}
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-base sm:text-lg text-[#080B09] dark:text-[#F5F8F5] group-hover:text-[#16A34A] dark:group-hover:text-[#58F287] transition-colors line-clamp-1">
              <Link href={`/games/${game.slug}`} title={game.title}>
                {game.title}
              </Link>
            </h3>
            <span
              aria-hidden="true"
              className="text-[#4A5D52] dark:text-[#8E9E94] group-hover:text-[#16A34A] dark:group-hover:text-[#58F287] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-base font-bold shrink-0"
            >
              ↗
            </span>
          </div>

          {/* Description */}
          <p className="text-xs text-[#4A5D52] dark:text-[#8E9E94] line-clamp-2 mt-1.5 leading-relaxed font-normal">
            {game.description || `Instant free browser game on PlayGemo.`}
          </p>
        </div>

        {/* Bottom Details Row */}
        <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between text-xs">
          <Link
            href={`/categories/${game.category}`}
            className="text-[#4A5D52] dark:text-[#8E9E94] hover:text-[#16A34A] dark:hover:text-[#58F287] text-[11px] font-medium flex items-center gap-1.5 capitalize transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] dark:bg-[#58F287]" />
            {game.category}
          </Link>

          <span className="text-[11px] font-bold text-[#16A34A] dark:text-[#58F287] group-hover:underline transition-colors">
            Play Now
          </span>
        </div>
      </div>
    </article>
  );
}
