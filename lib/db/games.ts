import { connectToDatabase } from '../mongodb';
import { Game } from '../models/Game';
import { fetchGameMonetizeFeed, generateGameSlug } from '../gamemonetize';

export interface GameItem {
  id: string;
  gameMonetizeId?: string;
  title: string;
  slug: string;
  description: string;
  instructions: string;
  controls: string;
  category: string;
  tags: string[];
  thumbnail: string;
  thumb?: string;
  url: string;
  embedUrl?: string;
  width?: string | number;
  height?: string | number;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  isActive: boolean;
  isIndexable: boolean;
  playCount: number;
  featured?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

function mapDocToGame(doc: any): GameItem {
  const id = doc.gameMonetizeId || doc._id?.toString() || doc.id;
  return {
    id,
    gameMonetizeId: doc.gameMonetizeId || id,
    title: doc.title,
    slug: doc.slug,
    description: doc.description || '',
    instructions: doc.instructions || '',
    controls: doc.controls || doc.instructions || '',
    category: (doc.category || 'arcade').toLowerCase().trim(),
    tags: doc.tags || [],
    thumbnail: doc.thumbnail || doc.thumb || '',
    thumb: doc.thumb || doc.thumbnail || '',
    url: doc.url || doc.embedUrl || '',
    embedUrl: doc.embedUrl || doc.url || '',
    width: doc.width || 800,
    height: doc.height || 600,
    seoTitle: doc.seoTitle,
    seoDescription: doc.seoDescription,
    canonicalUrl: doc.canonicalUrl,
    isActive: doc.isActive !== false,
    isIndexable: doc.isIndexable !== false,
    playCount: doc.playCount || 0,
    featured: doc.featured || false,
    createdAt: doc.createdAt ? new Date(doc.createdAt) : new Date(),
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
  };
}

/**
 * Fetch a single game by slug or ID.
 * Supports:
 * 1. Full slug (e.g. valetpro-parking-rush-92041)
 * 2. Raw GameMonetize ID (e.g. 92041)
 * 3. Title-only slug matching
 */
export async function getGameBySlug(
  slugOrId: string,
  options: { includeInactive?: boolean } = {}
): Promise<GameItem | null> {
  const normalized = (slugOrId || '').toLowerCase().trim();
  if (!normalized) return null;

  // Extract trailing numeric ID if slug ends with -<digits>
  const matchId = normalized.match(/-(\d+)$/);
  const candidateId = matchId ? matchId[1] : /^\d+$/.test(normalized) ? normalized : null;

  try {
    const mongooseConn = await connectToDatabase();
    if (mongooseConn) {
      const orConditions: any[] = [{ slug: normalized }];
      if (candidateId) {
        orConditions.push({ gameMonetizeId: candidateId });
      }

      const query: Record<string, any> = { $or: orConditions };
      if (!options.includeInactive) {
        query.isActive = true;
      }

      const doc = await Game.findOne(query).lean();
      if (doc) {
        return mapDocToGame(doc);
      }
    }
  } catch (err) {
    console.warn('MongoDB query failed, checking GameMonetize feed:', err);
  }

  // Check GameMonetize feed (page 1)
  const feedGames = await fetchGameMonetizeFeed(1);
  const found = feedGames.find((g) => {
    if (g.slug === normalized) return true;
    if (g.id === normalized) return true;
    if (candidateId && g.id === candidateId) return true;
    return false;
  });

  if (found) {
    if (!options.includeInactive && !found.isActive) return null;
    return found;
  }

  return null;
}

export interface GetGamesOptions {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
  feedPage?: number;
  activeOnly?: boolean;
  indexableOnly?: boolean;
  featured?: boolean;
  sortBy?: 'playCount' | 'createdAt' | 'title';
}

export interface PaginatedGames {
  games: GameItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  feedPage?: number;
}

/**
 * Query games with pagination, category filter, and search filter.
 * Uses MongoDB if connected with synced games, or directly uses GameMonetize feed.
 */
export async function getGames(options: GetGamesOptions = {}): Promise<PaginatedGames> {
  const {
    category,
    search,
    page = 1,
    limit = 12,
    feedPage = 1,
    activeOnly = true,
    indexableOnly = false,
    featured,
    sortBy = 'createdAt',
  } = options;

  const validPage = Math.max(1, page);
  const validLimit = Math.min(100, Math.max(1, limit));
  const skip = (validPage - 1) * validLimit;

  try {
    const mongooseConn = await connectToDatabase();
    if (mongooseConn) {
      const query: Record<string, any> = {};
      if (activeOnly) query.isActive = true;
      if (indexableOnly) query.isIndexable = true;
      if (typeof featured === 'boolean') query.featured = featured;

      if (category) {
        query.category = new RegExp(`^${category.toLowerCase().trim()}`, 'i');
      }

      if (search) {
        const cleanSearch = search.trim();
        query.$or = [
          { title: { $regex: cleanSearch, $options: 'i' } },
          { description: { $regex: cleanSearch, $options: 'i' } },
          { tags: { $regex: cleanSearch, $options: 'i' } },
          { category: { $regex: cleanSearch, $options: 'i' } },
        ];
      }

      const total = await Game.countDocuments(query);
      if (total > 0) {
        const docs = await Game.find(query)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(validLimit)
          .lean();

        return {
          games: docs.map(mapDocToGame),
          total,
          page: validPage,
          limit: validLimit,
          totalPages: Math.ceil(total / validLimit) || 1,
          feedPage,
        };
      }
    }
  } catch (err) {
    console.warn('MongoDB query failed, falling back to GameMonetize feed:', err);
  }

  // Fallback / Direct GameMonetize feed integration
  const feedGames = await fetchGameMonetizeFeed(feedPage);

  let filtered = feedGames.filter((g) => {
    if (activeOnly && !g.isActive) return false;
    if (indexableOnly && !g.isIndexable) return false;

    if (category) {
      const targetCat = category.toLowerCase().trim();
      const gameCat = g.category.toLowerCase().trim();
      // Match exact category or tags
      const matchesCategory = gameCat === targetCat || gameCat.includes(targetCat);
      const matchesTags = g.tags.some((t) => t.toLowerCase().includes(targetCat));
      if (!matchesCategory && !matchesTags) return false;
    }

    if (search) {
      const q = search.toLowerCase().trim();
      const inTitle = g.title.toLowerCase().includes(q);
      const inDesc = g.description.toLowerCase().includes(q);
      const inCategory = g.category.toLowerCase().includes(q);
      const inTags = g.tags.some((t) => t.toLowerCase().includes(q));
      if (!inTitle && !inDesc && !inCategory && !inTags) return false;
    }

    return true;
  });

  const total = filtered.length;
  const sliced = filtered.slice(skip, skip + validLimit);

  return {
    games: sliced,
    total,
    page: validPage,
    limit: validLimit,
    totalPages: Math.ceil(total / validLimit) || 1,
    feedPage,
  };
}

/**
 * Fetch related games from same category or feed.
 */
export async function getRelatedGames(category: string, currentSlugOrId: string, limit = 4): Promise<GameItem[]> {
  const result = await getGames({
    category,
    limit: limit + 2,
    activeOnly: true,
    indexableOnly: true,
  });

  return result.games
    .filter((g) => g.slug !== currentSlugOrId && g.id !== currentSlugOrId)
    .slice(0, limit);
}

export interface CategorySectionData {
  slug: string;
  name: string;
  icon: string;
  total: number;
  games: GameItem[];
}

/**
 * Fetch games organized category-wise for the homepage,
 * with each category displaying exactly 2 rows (12 games) on desktop.
 */
export async function getCategorySections(
  categoriesConfig: { slug: string; name: string; icon: string }[],
  limitPerCategory = 12
): Promise<CategorySectionData[]> {
  const feedGames = await fetchGameMonetizeFeed(1);

  return categoriesConfig.map((cat) => {
    const targetSlug = cat.slug.toLowerCase().trim();
    const matching = feedGames.filter((g) => {
      if (!g.isActive) return false;
      const gameCat = g.category.toLowerCase().trim();
      return (
        gameCat === targetSlug ||
        gameCat.includes(targetSlug) ||
        g.tags.some((t) => t.toLowerCase() === targetSlug)
      );
    });

    return {
      slug: cat.slug,
      name: cat.name,
      icon: cat.icon,
      total: matching.length,
      games: matching.slice(0, limitPerCategory),
    };
  });
}

/**
 * Fetch all indexable game slugs for dynamic sitemap generation.
 */
export async function getIndexableGameSlugs(): Promise<{ slug: string; updatedAt: Date }[]> {
  try {
    const mongooseConn = await connectToDatabase();
    if (mongooseConn) {
      const docs = await Game.find(
        { isActive: true, isIndexable: true },
        { slug: 1, updatedAt: 1 }
      )
        .limit(2000)
        .lean();

      if (docs && docs.length > 0) {
        return docs.map((d: any) => ({
          slug: d.slug,
          updatedAt: d.updatedAt ? new Date(d.updatedAt) : new Date(),
        }));
      }
    }
  } catch (err) {
    console.warn('MongoDB query failed, using GameMonetize feed:', err);
  }

  const feedGames = await fetchGameMonetizeFeed(1);
  return feedGames.map((g) => ({
    slug: g.slug,
    updatedAt: g.updatedAt,
  }));
}
