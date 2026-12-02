/**
 * SEO Configuration & Canonical URL Utilities
 * 
 * Production-grade canonical URL generation:
 * - Always uses trusted NEXT_PUBLIC_SITE_URL environment variable.
 * - Never uses untrusted request headers (X-Forwarded-Host, Host).
 * - Enforces clean lowercase paths and trims trailing slashes.
 */

export const SITE_NAME = 'PlayGemo';
export const DEFAULT_SITE_URL = 'https://playgemo.com';

/**
 * Returns the trusted base URL of the site.
 */
export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (envUrl && envUrl.trim().length > 0) {
    return envUrl.trim().replace(/\/+$/, '');
  }
  return DEFAULT_SITE_URL;
}

/**
 * Constructs a fully qualified canonical URL.
 * 
 * @param path - Relative path (e.g. '/games/moto-x3m' or '/categories/racing')
 * @param params - Optional query parameters for pagination (e.g. { page: 2 })
 */
export function getCanonicalUrl(
  path = '/',
  params?: Record<string, string | number | undefined | null>
): string {
  const baseUrl = getSiteUrl();
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const normalizedPath = cleanPath === '/' ? '' : cleanPath.replace(/\/+$/, '').toLowerCase();
  
  const url = new URL(`${baseUrl}${normalizedPath}`);

  if (params) {
    Object.entries(params).forEach(([key, val]) => {
      // Omit page=1 to avoid duplicate canonical URLs with root category pages
      if (key === 'page' && (val === 1 || val === '1')) {
        return;
      }
      if (val !== undefined && val !== null && val !== '') {
        url.searchParams.set(key, String(val));
      }
    });
  }

  return url.toString();
}

export const DEFAULT_METADATA = {
  title: 'PlayGemo - Play Free Online Games | Action, Racing & Puzzle Games',
  description:
    'Discover and play free online games on PlayGemo. Explore exciting action, racing, puzzle, sports, arcade and adventure games directly in your browser.',
  siteName: SITE_NAME,
  locale: 'en_US',
  type: 'website',
  defaultOgImage: '/images/og-default.jpg',
  twitterHandle: '@PlayGemo',
};

