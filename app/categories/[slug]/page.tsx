import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getGames } from '@/lib/db/games';
import {
  CATEGORIES,
  PRIMARY_CATEGORY_SLUGS,
  VALID_CATEGORY_SLUGS,
  getCategoryBySlug,
} from '@/lib/categories';
import { getCanonicalUrl, SITE_NAME } from '@/lib/seo/config';
import GameCard from '@/components/GameCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import Pagination from '@/components/Pagination';
import { Sparkles, Gamepad2, ArrowRight } from 'lucide-react';

interface CategoryPageProps {
  params: {
    slug: string;
  };
  searchParams: {
    page?: string;
  };
}

export const revalidate = 3600; // 1-hour ISR revalidation

export function generateStaticParams() {
  return PRIMARY_CATEGORY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: CategoryPageProps): Promise<Metadata> {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    return {
      title: 'Category Not Found | PlayGemo',
      description: 'The requested game category does not exist.',
      robots: { index: false, follow: false },
    };
  }

  const pageNum = parseInt(searchParams.page || '1', 10);
  const isPaginated = !isNaN(pageNum) && pageNum > 1;

  const title = isPaginated
    ? `${category.seoTitle} - Page ${pageNum}`
    : category.seoTitle;

  const description = isPaginated
    ? `${category.seoDescription} - Page ${pageNum} of our online ${category.name.toLowerCase()} catalog.`
    : category.seoDescription;

  const canonical = getCanonicalUrl(
    `/categories/${category.slug}`,
    isPaginated ? { page: pageNum } : undefined
  );

  return {
    title,
    description,
    keywords: [
      ...category.metaKeywords,
      'free online games',
      'html5 browser games',
      SITE_NAME,
    ],
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: 'website',
      images: [
        {
          url: `${getCanonicalUrl('/')}/images/og-default.jpg`,
          width: 1200,
          height: 630,
          alt: `${category.name} Games - Play Free on PlayGemo`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [`${getCanonicalUrl('/')}/images/og-default.jpg`],
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    notFound();
  }

  const currentPage = Math.max(1, parseInt(searchParams.page || '1', 10));
  const PAGE_LIMIT = 16;

  const { games, total, totalPages } = await getGames({
    category: category.slug,
    page: currentPage,
    limit: PAGE_LIMIT,
    activeOnly: true,
    indexableOnly: true,
  });

  const otherCategories = PRIMARY_CATEGORY_SLUGS.filter(
    (slug) => slug !== category.slug
  );

  const breadcrumbsList = [
    {
      name: `${category.name} Games`,
      item: `/categories/${category.slug}`,
    },
  ];

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-8">
      {/* Breadcrumb Navigation */}
      <Breadcrumbs items={breadcrumbsList} />

      {/* Category Header & Introductory SEO Content */}
      <section className="p-8 rounded-[16px] bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 space-y-4 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#16A34A]/10 dark:bg-[#58F287]/10 border border-[#16A34A]/30 dark:border-[#58F287]/30 text-[#16A34A] dark:text-[#58F287] text-xs font-semibold uppercase tracking-wider">
          <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Category Catalog</span>
        </div>

        {/* Unique Meaningful H1 */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#080B09] dark:text-[#F5F8F5] tracking-tight">
          {category.h1}
        </h1>

        {/* Introductory SEO Content */}
        <p className="text-[#35463D] dark:text-[#B6C4BA] text-sm sm:text-base leading-relaxed max-w-4xl">
          {category.introContent}
        </p>

        <div className="text-xs text-[#4A5D52] dark:text-[#8E9E94] pt-2">
          Showing {games.length} of {total} {category.name.toLowerCase()} games available for instant browser play.
        </div>
      </section>

      {/* Game Listings Grid */}
      <section aria-label={`${category.name} game listings`}>
        {games.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {games.map((game, index) => (
              <GameCard
                key={game.id}
                game={game}
                priority={currentPage === 1 && index === 0}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 p-8 rounded-[16px] bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 space-y-4">
            <p className="text-[#4A5D52] dark:text-[#8E9E94]">No active games found in this category right now.</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#58F287] text-[#090D0C] font-bold text-sm hover:bg-[#8DFFAF] transition-colors"
            >
              Browse All Games
            </Link>
          </div>
        )}
      </section>

      {/* Pagination Controls */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        basePath={`/categories/${category.slug}`}
      />

      {/* Internal Linking: Explore Other Categories */}
      <section className="pt-8 border-t border-black/10 dark:border-white/10 space-y-4">
        <h2 className="text-xl font-bold text-[#080B09] dark:text-[#F5F8F5] flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#16A34A] dark:text-[#58F287]" aria-hidden="true" />
          <span>Explore Other Popular Game Categories</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {otherCategories.map((slug) => {
            const cat = CATEGORIES[slug] || getCategoryBySlug(slug);
            if (!cat) return null;
            return (
              <Link
                key={slug}
                href={`/categories/${slug}`}
                className="p-4 rounded-[14px] bg-white dark:bg-[#0E1611] border border-black/10 dark:border-white/10 hover:border-[#16A34A] dark:hover:border-[#58F287] hover:bg-[#E9F0EA] dark:hover:bg-[#151D18] transition-all flex items-center justify-between text-sm font-semibold text-[#35463D] dark:text-[#B6C4BA] hover:text-[#080B09] dark:hover:text-[#F5F8F5]"
              >
                <span>{cat.name} Games</span>
                <ArrowRight className="w-4 h-4 text-[#4A5D52] dark:text-[#8E9E94]" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
