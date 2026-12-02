/**
 * GameMonetize Official JSON Feed Service
 * 
 * Strict server-side implementation:
 * - Uses GAMEMONETIZE_FEED_URL environment variable.
 * - Never exposes feed URL to client bundles.
 * - Maps: id, title, description, instructions, url, category, tags, thumb, width, height.
 * - Uses Node https client to avoid Next.js 2MB fetch cache constraint.
 * - In-memory + disk cache ensures high speed and prevents 429 rate-limiting.
 */

import https from 'https';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { GameItem } from './db/games';

export interface RawGameMonetizeItem {
  id: string;
  title: string;
  description: string;
  instructions: string;
  url: string;
  category: string;
  tags: string;
  thumb: string;
  width: string | number;
  height: string | number;
}

const DEFAULT_FEED_URL = 'https://gamemonetize.com/feed.php?format=0&page=1';

export function getGameMonetizeFeedUrl(page = 1): string {
  const base = process.env.GAMEMONETIZE_FEED_URL || DEFAULT_FEED_URL;
  try {
    const url = new URL(base);
    url.searchParams.set('format', '0');
    url.searchParams.set('page', String(page));
    return url.toString();
  } catch (e) {
    return `https://gamemonetize.com/feed.php?format=0&page=${page}`;
  }
}

export function generateGameSlug(title: string, id: string): string {
  const cleanTitle = (title || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (!cleanTitle) {
    return `game-${id}`;
  }
  return `${cleanTitle}-${id}`;
}

export function decodeHtmlEntities(str: string): string {
  if (!str) return '';
  return str
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .trim();
}

export function mapGameMonetizeToGameItem(raw: RawGameMonetizeItem): GameItem {
  const id = String(raw.id || '').trim();
  const title = decodeHtmlEntities(raw.title || `Game ${id}`);
  const slug = generateGameSlug(title, id);
  const description = decodeHtmlEntities(raw.description || `Play ${title} online for free on PlayGemo.`);
  const instructions = decodeHtmlEntities(raw.instructions || 'Use mouse, keyboard, or touchscreen controls to play.');
  const category = (raw.category || 'Arcade').toLowerCase().trim();

  const tags = (raw.tags || '')
    .split(',')
    .map((t) => decodeHtmlEntities(t).trim())
    .filter(Boolean);

  return {
    id,
    gameMonetizeId: id,
    title,
    slug,
    description,
    instructions,
    controls: instructions,
    category,
    tags,
    thumbnail: raw.thumb,
    thumb: raw.thumb,
    url: raw.url,
    embedUrl: raw.url,
    width: raw.width || 800,
    height: raw.height || 600,
    isActive: true,
    isIndexable: true,
    playCount: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

// Global process-level memory cache
declare global {
  // eslint-disable-next-line no-var
  var __gmFeedCache: Map<number, { timestamp: number; games: GameItem[] }> | undefined;
}

const memoryCache = global.__gmFeedCache || new Map<number, { timestamp: number; games: GameItem[] }>();
if (!global.__gmFeedCache) {
  global.__gmFeedCache = memoryCache;
}

const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes cache

function getDiskCache(page: number): GameItem[] | null {
  try {
    const cacheDir = path.join(process.cwd(), '.cache');
    const filePath = path.join(cacheDir, `feed-p${page}.json`);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    // Ignore disk read error
  }
  return null;
}

function saveDiskCache(page: number, games: GameItem[]) {
  try {
    const cacheDir = path.join(process.cwd(), '.cache');
    if (!fs.existsSync(cacheDir)) {
      fs.mkdirSync(cacheDir, { recursive: true });
    }
    const filePath = path.join(cacheDir, `feed-p${page}.json`);
    fs.writeFileSync(filePath, JSON.stringify(games), 'utf-8');
  } catch (e) {
    // Ignore disk write error
  }
}

/**
 * Fetch raw JSON text over HTTP/HTTPS natively without Next.js fetch interceptors
 */
function fetchRawJson(urlStr: string): Promise<RawGameMonetizeItem[]> {
  return new Promise((resolve, reject) => {
    const client = urlStr.startsWith('https') ? https : http;
    const req = client.get(
      urlStr,
      {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Mozilla/5.0 (compatible; PlayGemo/1.0)',
        },
      },
      (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          fetchRawJson(res.headers.location).then(resolve).catch(reject);
          return;
        }

        if (res.statusCode !== 200) {
          reject(new Error(`HTTP status ${res.statusCode}`));
          return;
        }

        let body = '';
        res.setEncoding('utf-8');
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => {
          try {
            const data = JSON.parse(body);
            resolve(Array.isArray(data) ? data : []);
          } catch (e) {
            reject(e);
          }
        });
      }
    );

    req.on('error', reject);
    req.setTimeout(15000, () => {
      req.destroy();
      reject(new Error('Feed request timed out'));
    });
  });
}

/**
 * Fetch games directly from the official GameMonetize feed for a specific page.
 */
export async function fetchGameMonetizeFeed(page = 1): Promise<GameItem[]> {
  const now = Date.now();
  const cached = memoryCache.get(page);

  if (cached && now - cached.timestamp < CACHE_TTL_MS && cached.games.length > 0) {
    return cached.games;
  }

  const diskGames = getDiskCache(page);

  const feedUrl = getGameMonetizeFeedUrl(page);

  try {
    const data = await fetchRawJson(feedUrl);

    const mappedGames: GameItem[] = [];
    const seenIds = new Set<string>();

    for (const raw of data) {
      if (!raw || !raw.id || !raw.title || !raw.url) continue;
      const id = String(raw.id).trim();
      if (seenIds.has(id)) continue;
      seenIds.add(id);

      mappedGames.push(mapGameMonetizeToGameItem(raw));
    }

    if (mappedGames.length > 0) {
      memoryCache.set(page, { timestamp: now, games: mappedGames });
      saveDiskCache(page, mappedGames);
      return mappedGames;
    }
  } catch (err: any) {
    console.warn(`Error fetching GameMonetize feed page ${page} (${err.message}). Using fallback snapshot.`);
  }

  if (cached?.games && cached.games.length > 0) {
    return cached.games;
  }
  if (diskGames && diskGames.length > 0) {
    memoryCache.set(page, { timestamp: now, games: diskGames });
    return diskGames;
  }

  return [];
}
