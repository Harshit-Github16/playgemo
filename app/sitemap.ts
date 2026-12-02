import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo/config';
import { getIndexableGameSlugs } from '@/lib/db/games';
import { VALID_CATEGORY_SLUGS } from '@/lib/categories';

export const revalidate = 3600; // Cache and revalidate sitemap once per hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const currentDate = new Date();

  // 1. Homepage
  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: baseUrl,
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: 1.0,
  };

  // 2. Active Category Pages
  const categoryEntries: MetadataRoute.Sitemap = VALID_CATEGORY_SLUGS.map((slug) => ({
    url: `${baseUrl}/categories/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  // 3. Active Indexable Game Pages (accurately pulling from DB, excluding inactive games)
  const games = await getIndexableGameSlugs();
  const gameEntries: MetadataRoute.Sitemap = games.map((game) => ({
    url: `${baseUrl}/games/${game.slug}`,
    lastModified: game.updatedAt || currentDate,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // 4. Important Static Pages (excluding search, admin, login)
  const staticPages = [
    { path: '/about', priority: 0.5, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.5, changeFrequency: 'monthly' as const },
    { path: '/privacy-policy', priority: 0.3, changeFrequency: 'monthly' as const },
    { path: '/terms-and-conditions', priority: 0.3, changeFrequency: 'monthly' as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${baseUrl}${page.path}`,
    lastModified: currentDate,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  return [homeEntry, ...categoryEntries, ...gameEntries, ...staticEntries];
}
