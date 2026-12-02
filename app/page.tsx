import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getCategorySections } from '@/lib/db/games';
import { getCanonicalUrl, DEFAULT_METADATA } from '@/lib/seo/config';
import GameCard from '@/components/GameCard';
import FaqSection from '@/components/FaqSection';
import {
  Search,
  ChevronRight,
  Zap,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

export const revalidate = 1800; // 30-minute ISR cache

export const metadata: Metadata = {
  title: DEFAULT_METADATA.title,
  description: DEFAULT_METADATA.description,
  alternates: {
    canonical: getCanonicalUrl('/'),
  },
  openGraph: {
    title: DEFAULT_METADATA.title,
    description: DEFAULT_METADATA.description,
    url: getCanonicalUrl('/'),
    siteName: DEFAULT_METADATA.siteName,
    type: 'website',
    images: [
      {
        url: `${getCanonicalUrl('/')}/images/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: 'PlayGemo - Play Free Online Games',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_METADATA.title,
    description: DEFAULT_METADATA.description,
    images: [`${getCanonicalUrl('/')}/images/og-default.jpg`],
  },
};

const HOMEPAGE_CATEGORIES = [
  { slug: 'racing', name: 'Racing Games', icon: '🏎️' },
  { slug: 'action', name: 'Action Games', icon: '⚔️' },
  { slug: 'shooting', name: 'Shooting Games', icon: '🎯' },
  { slug: 'puzzle', name: 'Puzzle Games', icon: '🧩' },
  { slug: 'sports', name: 'Sports Games', icon: '⚽' },
  { slug: '3d', name: '3D WebGL Games', icon: '🧊' },
  { slug: 'arcade', name: 'Arcade Games', icon: '🕹️' },
  { slug: 'adventure', name: 'Adventure Games', icon: '🗺️' },
  { slug: 'multiplayer', name: 'Multiplayer Games', icon: '👥' },
  { slug: 'hypercasual', name: 'Hypercasual Games', icon: '⚡' },
];

export default async function HomePage() {
  const categorySections = await getCategorySections(HOMEPAGE_CATEGORIES, 12);

  return (
    <div className="w-full relative min-h-screen text-[#080B09] dark:text-[#F5F8F5] pb-24 overflow-hidden bg-[#F5F8F5] dark:bg-[#090D0C] nilo-bg-grid transition-colors">
      {/* Nilo Signature Hero Section with Background Image & Ambient Glows */}
      <section className="relative w-full pt-14 sm:pt-24 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 dark:border-b dark:border-white/10 overflow-hidden bg-[#090D0C]">
        {/* Hero Background Image + Balanced Vignette Overlay */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <Image
            src="/images/hero-bg-nilo.jpg"
            alt="PlayGemo Online Games Showcase Background"
            fill
            priority
            unoptimized
            className="object-cover object-center opacity-80 sm:opacity-85 brightness-105 contrast-105"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,13,12,0.82)_0%,rgba(9,13,12,0.45)_55%,rgba(9,13,12,0.78)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F5F8F5] dark:from-[#090D0C] to-transparent" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] sm:w-[900px] h-[450px] bg-[#58F287]/10 blur-[140px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          {/* Bold Nilo-style Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Your games.{' '}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#58F287] via-[#8DFFAF] to-[#5865F2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
              Playable.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-white/95 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            Discover thousands of high-speed racing, 3D simulations, action battles, and brain puzzles directly in your browser. Zero downloads, 100% free.
          </p>

          {/* Search Box (Nilo Styled) */}
          <div className="max-w-xl mx-auto pt-2">
            <form method="GET" action="/search" className="relative flex items-center">
              <label htmlFor="home-search-input" className="sr-only">
                Search games
              </label>
              <Search className="absolute left-4 w-5 h-5 text-[#8E9E94]" aria-hidden="true" />
              <input
                id="home-search-input"
                type="search"
                name="q"
                placeholder="Search games: car, drift, parking, puzzle, sniper..."
                className="w-full pl-12 pr-32 py-4 rounded-full bg-[#0E1611] text-[#F5F8F5] placeholder-[#8E9E94] focus:outline-none focus:ring-2 focus:ring-[#58F287] text-sm border border-white/10 shadow-2xl backdrop-blur-xl transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 px-5 py-2.5 text-xs font-bold text-[#090D0C] bg-[#58F287] hover:bg-[#8DFFAF] rounded-full transition-all shadow-md shadow-[#58F287]/30 active:scale-95"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div id="games" className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12 space-y-16 pt-12">
        {/* Category-Wise Game Sections */}
        {categorySections.map((section, sectionIdx) => {
          if (!section.games || section.games.length === 0) return null;

          return (
            <section
              key={section.slug}
              id={section.slug}
              className="space-y-6 scroll-mt-24"
              aria-labelledby={`heading-${section.slug}`}
            >
              {/* Category Header Bar */}
              <div className="flex flex-row items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-4">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <span className="text-2xl sm:text-3xl flex-shrink-0" role="img" aria-label={section.name}>
                    {section.icon}
                  </span>
                  <div className="min-w-0">
                    <h2
                      id={`heading-${section.slug}`}
                      className="text-lg sm:text-2xl font-black text-[#080B09] dark:text-[#F5F8F5] tracking-tight flex items-center gap-2.5 truncate"
                    >
                      <span className="truncate">{section.name}</span>
                      <span className="hidden sm:inline-flex text-[11px] px-2.5 py-0.5 rounded-full bg-[#16A34A]/10 dark:bg-[#58F287]/10 font-bold text-[#16A34A] dark:text-[#58F287] border border-[#16A34A]/25 dark:border-[#58F287]/25 flex-shrink-0">
                        {section.total} Games
                      </span>
                    </h2>
                  </div>
                </div>

                <Link
                  href={`/categories/${section.slug}`}
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-bold text-[#090D0C] bg-[#58F287] hover:bg-[#8DFFAF] transition-all shadow-md shadow-[#58F287]/20 active:scale-95 flex-shrink-0 whitespace-nowrap"
                >
                  <span>
                    View All <span className="hidden sm:inline">({section.total})</span>
                  </span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              {/* 2-Row Smooth Infinite Marquee (Row 1: Right -> Left, Row 2: Left -> Right) */}
              {(() => {
                const half = Math.ceil(section.games.length / 2);
                const row1 = section.games.slice(0, half);
                const row2 = section.games.length > 1 ? section.games.slice(half) : section.games;
                const ensureMin = (items: typeof section.games) => {
                  let list = [...items];
                  while (list.length > 0 && list.length < 6) {
                    list = [...list, ...items];
                  }
                  return list;
                };
                const row1Loop = ensureMin(row1);
                const row2Loop = ensureMin(row2);

                return (
                  <div className="space-y-5 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_2%,black_98%,transparent)]">
                    {/* Row 1: Right to Left */}
                    <div className="marquee-row overflow-hidden">
                      <div className="marquee-track-rtl">
                        {[...row1Loop, ...row1Loop].map((game, idx) => (
                          <div
                            key={`r1-${game.id}-${idx}`}
                            className="w-[260px] sm:w-[280px] lg:w-[300px] flex-shrink-0 px-2.5"
                          >
                            <GameCard
                              game={game}
                              priority={sectionIdx === 0 && idx < 4}
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Row 2: Left to Right */}
                    {row2Loop.length > 0 && (
                      <div className="marquee-row overflow-hidden">
                        <div className="marquee-track-ltr">
                          {[...row2Loop, ...row2Loop].map((game, idx) => (
                            <div
                              key={`r2-${game.id}-${idx}`}
                              className="w-[260px] sm:w-[280px] lg:w-[300px] flex-shrink-0 px-2.5"
                            >
                              <GameCard game={game} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </section>
          );
        })}

        {/* Nilo Value Props / Features Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="p-6 rounded-[14px] bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 space-y-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#16A34A]/10 dark:bg-[#58F287]/10 border border-[#16A34A]/25 dark:border-[#58F287]/25 flex items-center justify-center text-[#16A34A] dark:text-[#58F287]">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#080B09] dark:text-[#F5F8F5]">Zero Friction Play</h3>
            <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#8E9E94] leading-relaxed">
              No account creation, no hefty downloads, and no updates. Hit play and enjoy smooth gameplay powered by HTML5 and WebGL.
            </p>
          </div>

          <div className="p-6 rounded-[14px] bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 space-y-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#16A34A]/10 dark:bg-[#58F287]/10 border border-[#16A34A]/25 dark:border-[#58F287]/25 flex items-center justify-center text-[#16A34A] dark:text-[#58F287]">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#080B09] dark:text-[#F5F8F5]">Cross-Device Freedom</h3>
            <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#8E9E94] leading-relaxed">
              Designed from the ground up to support responsive touch controls on mobile devices as well as keyboard and mouse controls on PC.
            </p>
          </div>

          <div className="p-6 rounded-[14px] bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 space-y-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#16A34A]/10 dark:bg-[#58F287]/10 border border-[#16A34A]/25 dark:border-[#58F287]/25 flex items-center justify-center text-[#16A34A] dark:text-[#58F287]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#080B09] dark:text-[#F5F8F5]">100% Free Forever</h3>
            <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#8E9E94] leading-relaxed">
              All titles in the library are completely free to enjoy with no paywalls or unexpected microtransactions.
            </p>
          </div>
        </section>

        {/* Interactive FAQ Section with Schema.org JSON-LD */}
        <FaqSection />

        {/* Editorial SEO Section */}
        <section className="p-8 sm:p-10 rounded-[16px] bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 space-y-4 text-xs sm:text-sm text-[#4A5D52] dark:text-[#8E9E94] leading-relaxed shadow-sm">
          <h2 className="text-xl sm:text-2xl font-black text-[#080B09] dark:text-[#F5F8F5] tracking-tight">
            Play Free Online Browser Games on PlayGemo – Fast & No Downloads
          </h2>
          <p>
            PlayGemo is an advanced HTML5 online gaming platform designed to provide lightning-fast, zero-friction access to thousands of high-definition web games. By leveraging modern WebGL and WebAssembly technologies, we eliminate the need for lengthy downloads, software installations, or subscriptions.
          </p>
          <p>
            Whether you are competing in extreme <Link href="/categories/racing" className="text-[#16A34A] dark:text-[#58F287] font-bold hover:underline">racing games</Link>, engaging in tactical combat in <Link href="/categories/shooting" className="text-[#16A34A] dark:text-[#58F287] font-bold hover:underline">shooting games</Link>, or testing your mind with <Link href="/categories/puzzle" className="text-[#16A34A] dark:text-[#58F287] font-bold hover:underline">puzzle games</Link>, our catalog is powered by official GameMonetize verified developer releases.
          </p>
          <div className="pt-2 text-xs text-[#4A5D52] dark:text-[#8E9E94] flex flex-wrap items-center gap-3">
            <span className="font-semibold text-[#080B09] dark:text-[#B6C4BA]">Popular Game Categories:</span>
            {HOMEPAGE_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors underline"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
