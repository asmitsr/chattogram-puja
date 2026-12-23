import type { MetadataRoute } from 'next';

const SITE_URL = 'https://chattogram-puja.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number }[] = [
    { path: '/', priority: 1 },
    { path: '/map', priority: 0.9 },
    { path: '/mandapa', priority: 0.9 },
    { path: '/schedule', priority: 0.8 },
    { path: '/archive', priority: 0.5 },
    { path: '/submit', priority: 0.4 },
  ];
  return routes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: 'weekly',
    priority,
  }));
}
