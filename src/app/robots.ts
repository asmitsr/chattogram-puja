import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/login', '/auth', '/api'],
    },
    sitemap: 'https://chattogram-puja.vercel.app/sitemap.xml',
  };
}
