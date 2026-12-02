import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getGameBySlug, getRelatedGames, getIndexableGameSlugs } from '@/lib/db/games';
import { getCategoryBySlug } from '@/lib/categories';
import { getCanonicalUrl, SITE_NAME } from '@/lib/seo/config';
import { generateVideoGameSchema } from '@/lib/seo/schema';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import GamePlayer from '@/components/GamePlayer';
import GameCard from '@/components/GameCard';
import {
  Gamepad2,
  Info,
  Sliders,
  Sparkles,
  Tag,
} from 'lucide-react';

interface GamePageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 3600; // 1-hour ISR cache revalidation

/**
 * Static generation for top games to optimize crawl efficiency and TTFB
 */
export async function generateStaticParams() {
  const games = await getIndexableGameSlugs();
  // Prerender first 25 games at build time; others generated on-demand
  return games.slice(0, 25).map((g) => ({
    slug: g.slug,
  }));
}

/**
 * Generate unique, production-grade dynamic metadata from GameMonetize feed / MongoDB
 */
export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const game = await getGameBySlug(params.slug);

  if (!game) {
    return {
      title: 'Game Not Found | PlayGemo',
      description: 'The requested game could not be found on PlayGemo.',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const rawTitle =
    game.seoTitle ||
    `${game.title} - Play Free Online Game`;

  const title = rawTitle.includes(SITE_NAME)
    ? { absolute: rawTitle }
    : `${game.title} - Play Free Online Game`;

  const description =
    game.seoDescription ||
    (game.description
      ? `${game.description.slice(0, 150)}... Play free on ${SITE_NAME}.`
      : `Play ${game.title} online for free on ${SITE_NAME}. Instant browser play, instructions, and gameplay.`);

  const canonical = game.canonicalUrl || getCanonicalUrl(`/games/${game.slug}`);
  const imageUrl = game.thumbnail.startsWith('http')
    ? game.thumbnail
    : `${getCanonicalUrl('/')}${game.thumbnail}`;

  const displayTitle = typeof title === 'object' ? title.absolute : `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    keywords: [
      game.title,
      `play ${game.title} online`,
      `${game.title} free game`,
      `${game.category} games`,
      ...(game.tags || []),
      'free html5 games',
      'browser games',
      SITE_NAME,
    ],
    alternates: {
      canonical,
    },
    robots: {
      index: game.isIndexable,
      follow: true,
      googleBot: {
        index: game.isIndexable,
        follow: true,
      },
    },
    openGraph: {
      title: displayTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: 'website',
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 500,
          alt: `${game.title} - Free Online Browser Game`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: displayTitle,
      description,
      images: [imageUrl],
    },
  };
}

export default async function GamePage({ params }: GamePageProps) {
  const game = await getGameBySlug(params.slug);

  // Inactive or unavailable games trigger HTTP 404 (Requirement 10 & 11)
  if (!game || !game.isActive) {
    notFound();
  }

  const category = getCategoryBySlug(game.category);
  const relatedGames = await getRelatedGames(game.category, game.slug, 5);

  const cleanGameText = (text?: string) =>
    (text || '')
      .replace(/\bndash\b/gi, '–')
      .replace(/\bmdash\b/gi, '—')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim();

  const cleanDescription = cleanGameText(game.description);
  const cleanInstructions = cleanGameText(game.instructions);
  const cleanControls = cleanGameText(game.controls);
  const showSeparateControls = cleanControls && cleanControls !== cleanInstructions;

  // Valid Schema.org VideoGame markup without fabricated reviews
  const videoGameSchema = generateVideoGameSchema({
    title: game.title,
    description: game.description,
    slug: game.slug,
    thumbnail: game.thumbnail,
    category: category?.name || game.category,
    createdAt: game.createdAt,
    updatedAt: game.updatedAt,
  });

  const categoryDisplayName = category?.name || game.category.charAt(0).toUpperCase() + game.category.slice(1);

  const breadcrumbsList = [
    {
      name: `${categoryDisplayName} Games`,
      item: `/categories/${game.category}`,
    },
    {
      name: game.title,
      item: `/games/${game.slug}`,
    },
  ];

  return (
    <>
      <JsonLd data={videoGameSchema} />

      <div className="w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-6 space-y-8">
        {/* Semantic Breadcrumbs with Schema */}
        <Breadcrumbs items={breadcrumbsList} />

        {/* Game Title & Category Badge */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-black/10 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link
                href={`/categories/${game.category}`}
                className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-[#16A34A]/10 dark:bg-[#58F287]/10 text-[#16A34A] dark:text-[#58F287] border border-[#16A34A]/30 dark:border-[#58F287]/30 hover:bg-[#16A34A]/20 dark:hover:bg-[#58F287]/20 transition-colors"
              >
                {categoryDisplayName}
              </Link>
              <span className="text-xs text-[#4A5D52] dark:text-[#8E9E94]">
                • Verified HTML5 Game
              </span>
            </div>
            {/* Primary H1 for the Game */}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#080B09] dark:text-[#F5F8F5] tracking-tight">
              {game.title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 text-xs text-[#4A5D52] dark:text-[#B6C4BA] font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#58F287]" aria-hidden="true" />
              GameMonetize Partner Game
            </span>
          </div>
        </div>

        {/* Dedicated Game Player Component with confirmed embedding permissions */}
        <section aria-label={`Play ${game.title}`}>
          <GamePlayer
            title={game.title}
            thumbnail={game.thumbnail}
            embedUrl={game.url || game.embedUrl}
            width={game.width}
            height={game.height}
          />
        </section>

        {/* Indexable Server-Rendered Game Details (Balanced Full-Width Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* About / Description */}
          <section
            aria-labelledby="heading-about"
            className="p-6 rounded-[14px] bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 space-y-3 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <Info className="w-5 h-5 text-[#16A34A] dark:text-[#58F287]" aria-hidden="true" />
              <h2 id="heading-about" className="text-xl font-bold text-[#080B09] dark:text-[#F5F8F5]">
                About {game.title}
              </h2>
            </div>
            <p className="text-[#35463D] dark:text-[#B6C4BA] text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {cleanDescription || `Experience ${game.title} directly in your browser on PlayGemo.`}
            </p>
          </section>

          {/* How to Play & Instructions */}
          <section
            aria-labelledby="heading-instructions"
            className="p-6 rounded-[14px] bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 space-y-3 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-5 h-5 text-[#16A34A] dark:text-[#58F287]" aria-hidden="true" />
              <h2 id="heading-instructions" className="text-xl font-bold text-[#080B09] dark:text-[#F5F8F5]">
                How to Play & Controls
              </h2>
            </div>
            <p className="text-[#35463D] dark:text-[#B6C4BA] text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {cleanInstructions || 'Follow on-screen visual prompts and controls to play.'}
            </p>
            {showSeparateControls && (
              <p className="text-[#080B09] dark:text-[#F5F8F5] text-xs sm:text-sm leading-relaxed font-mono bg-[#E9F0EA] dark:bg-[#151D18] p-3.5 rounded-xl border border-black/10 dark:border-white/10 whitespace-pre-line mt-2">
                {cleanControls}
              </p>
            )}
          </section>
        </div>

        {/* Tags / Keywords */}
        {game.tags && game.tags.length > 0 && (
          <section aria-labelledby="heading-tags" className="flex flex-wrap items-center gap-2.5 pt-1">
            <span id="heading-tags" className="text-xs font-semibold text-[#4A5D52] dark:text-[#8E9E94] uppercase tracking-wider flex items-center gap-1.5 mr-1">
              <Tag className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#58F287]" aria-hidden="true" />
              Tags:
            </span>
            {game.tags.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="px-3 py-1 rounded-full bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 hover:border-[#16A34A]/50 dark:hover:border-[#58F287]/50 text-xs text-[#35463D] dark:text-[#B6C4BA] hover:text-[#16A34A] dark:hover:text-[#58F287] font-medium transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </section>
        )}

        {/* Full-Width Related Games Row (Zero Empty Space) */}
        {relatedGames.length > 0 && (
          <section aria-label="Related games" className="pt-8 border-t border-black/10 dark:border-white/10 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-[#080B09] dark:text-[#F5F8F5] tracking-tight">
                  More {categoryDisplayName} Games
                </h2>
                <p className="text-xs sm:text-sm text-[#4A5D52] dark:text-[#8E9E94] mt-0.5">
                  Explore more titles in the {categoryDisplayName} collection.
                </p>
              </div>
              <Link
                href={`/categories/${game.category}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#090D0C] bg-[#58F287] hover:bg-[#8DFFAF] transition-all shadow-md shadow-[#58F287]/20"
              >
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
              {relatedGames.map((related) => (
                <GameCard key={related.id} game={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
