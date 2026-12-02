import { getCanonicalUrl, SITE_NAME } from './config';

/**
 * Valid Schema.org Organization markup
 */
export function generateOrganizationSchema() {
  const siteUrl = getCanonicalUrl('/');
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    sameAs: [
      'https://twitter.com/PlayGemo',
      'https://facebook.com/PlayGemo',
      'https://youtube.com/@PlayGemo',
    ],
  };
}

/**
 * Valid Schema.org WebSite markup with internal search action
 */
export function generateWebSiteSchema() {
  const siteUrl = getCanonicalUrl('/');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  item: string; // URL path or full URL
}

/**
 * Valid Schema.org BreadcrumbList markup
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((crumb, index) => {
      const fullUrl = crumb.item.startsWith('http')
        ? crumb.item
        : getCanonicalUrl(crumb.item);
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: fullUrl,
      };
    }),
  };
}

export interface VideoGameSchemaInput {
  title: string;
  description: string;
  slug: string;
  thumbnail: string;
  category: string;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

/**
 * Valid Schema.org VideoGame markup
 * Note: Only factual, supported properties are included.
 * Never fabricates ratings, prices, or fake reviews.
 */
export function generateVideoGameSchema(game: VideoGameSchemaInput) {
  const gameUrl = getCanonicalUrl(`/games/${game.slug}`);
  const imageUrl = game.thumbnail.startsWith('http')
    ? game.thumbnail
    : getCanonicalUrl(game.thumbnail);

  const schema: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.title,
    description: game.description,
    url: gameUrl,
    image: imageUrl,
    genre: game.category,
    gamePlatform: ['Web Browser', 'HTML5', 'WebGL'],
    applicationCategory: 'Game',
    operatingSystem: 'Any',
    inLanguage: 'en',
    isAccessibleForFree: true,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  };

  if (game.createdAt) {
    schema.datePublished = new Date(game.createdAt).toISOString();
  }
  if (game.updatedAt) {
    schema.dateModified = new Date(game.updatedAt).toISOString();
  }

  return schema;
}

