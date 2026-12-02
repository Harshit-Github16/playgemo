import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo/config';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/games/',
          '/categories/',
          '/about',
          '/contact',
          '/privacy-policy',
          '/terms-and-conditions',
        ],
        disallow: [
          '/admin/',
          '/api/',
          '/search',
          '/private/',
          '/dashboard/',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
