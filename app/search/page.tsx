import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getGames } from '@/lib/db/games';
import { PRIMARY_CATEGORY_SLUGS, CATEGORIES } from '@/lib/categories';
import { getCanonicalUrl } from '@/lib/seo/config';
import GameCard from '@/components/GameCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Search as SearchIcon, AlertCircle } from 'lucide-react';

interface SearchPageProps {
  searchParams: {
    q?: string;
    cat?: string;
    page?: string;
  };
}

export const metadata: Metadata = {
  title: 'Search Free Online Games | PlayGemo',
  description: 'Search through thousands of free online browser games on PlayGemo.',
  alternates: {
    canonical: getCanonicalUrl('/search'),
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = (searchParams.q || '').trim();
  const selectedCat = (searchParams.cat || '').toLowerCase().trim();
  const page = Math.max(1, parseInt(searchParams.page || '1', 10));

  const { games, total } = await getGames({
    search: query || undefined,
    category: selectedCat || undefined,
    limit: 24,
    page,
    activeOnly: true,
  });

  const breadcrumbsList = [
    {
      name: 'Search Games',
      item: '/search',
    },
  ];

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-6 space-y-8">
      <Breadcrumbs items={breadcrumbsList} />

      <div className="max-w-2xl mx-auto text-center space-y-4">
        <h1 className="text-3xl font-extrabold text-[#080B09] dark:text-[#F5F8F5]">Search GameMonetize Catalog</h1>
        <p className="text-sm text-[#4A5D52] dark:text-[#8E9E94]">
          Search thousands of real HTML5 games across racing, action, 3D, puzzle, and sports.
        </p>

        {/* Accessible Search Form */}
        <form method="GET" action="/search" className="relative flex items-center mt-4">
          <label htmlFor="search-games-input" className="sr-only">
            Search games by title, category, or tag
          </label>
          <SearchIcon className="absolute left-4 w-5 h-5 text-[#4A5D52] dark:text-[#8E9E94]" aria-hidden="true" />
          <input
            id="search-games-input"
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Type game title, car, parking, drift, farm..."
            className="w-full pl-12 pr-32 py-3.5 rounded-full bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 text-[#080B09] dark:text-[#F5F8F5] placeholder-[#4A5D52] dark:placeholder-[#8E9E94] focus:outline-none focus:ring-2 focus:ring-[#16A34A] dark:focus:ring-[#58F287] shadow-lg text-sm"
          />
          {selectedCat && (
            <input type="hidden" name="cat" value={selectedCat} />
          )}
          <button
            type="submit"
            className="absolute right-2 px-5 py-2 text-xs font-bold text-[#090D0C] bg-[#58F287] hover:bg-[#8DFFAF] rounded-full transition-colors shadow-md shadow-[#58F287]/20"
          >
            Search
          </button>
        </form>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <Link
            href={query ? `/search?q=${encodeURIComponent(query)}` : '/search'}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              !selectedCat
                ? 'bg-[#58F287] text-[#090D0C]'
                : 'bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 text-[#4A5D52] dark:text-[#8E9E94] hover:text-[#080B09] dark:hover:text-[#F5F8F5]'
            }`}
          >
            All Categories
          </Link>
          {PRIMARY_CATEGORY_SLUGS.map((slug) => {
            const cat = CATEGORIES[slug];
            const isSelected = selectedCat === slug;
            return (
              <Link
                key={slug}
                href={
                  query
                    ? `/search?q=${encodeURIComponent(query)}&cat=${slug}`
                    : `/search?cat=${slug}`
                }
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[#58F287] text-[#090D0C]'
                    : 'bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 text-[#4A5D52] dark:text-[#8E9E94] hover:text-[#080B09] dark:hover:text-[#F5F8F5]'
                }`}
              >
                {cat?.name || slug}
              </Link>
            );
          })}
        </div>
      </div>

      {(query || selectedCat) && (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
            <h2 className="text-xl font-bold text-[#080B09] dark:text-[#F5F8F5] flex items-center gap-2">
              <span>Results</span>
              {query && <span className="text-[#16A34A] dark:text-[#58F287]">&ldquo;{query}&rdquo;</span>}
              {selectedCat && (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 uppercase text-[#16A34A] dark:text-[#58F287]">
                  {selectedCat}
                </span>
              )}
            </h2>
            <span className="text-xs text-[#4A5D52] dark:text-[#8E9E94]">
              Found {total} matching game{total === 1 ? '' : 's'}
            </span>
          </div>

          {games.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
              {games.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 p-6 rounded-[14px] bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 space-y-3">
              <AlertCircle className="w-8 h-8 text-[#16A34A] dark:text-[#58F287] mx-auto" aria-hidden="true" />
              <p className="text-[#080B09] dark:text-[#F5F8F5] font-medium">No games matched your search criteria.</p>
              <p className="text-xs text-[#4A5D52] dark:text-[#8E9E94]">
                Try searching for broader keywords like &ldquo;car&rdquo;, &ldquo;drift&rdquo;, &ldquo;puzzle&rdquo;, or select a different category.
              </p>
              <Link
                href="/search"
                className="inline-block mt-2 text-xs text-[#16A34A] dark:text-[#58F287] hover:underline font-semibold"
              >
                Clear Filters & Browse All Games →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
