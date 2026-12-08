import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const culturePages = ['/', '/atlas', '/studies', '/languages', '/feeds', '/community', '/changelog'];
  const crawlerPaths = [
    '/llms.txt',
    '/llms-full.txt',
    '/llvm.txt',
    '/llvm-full.txt',
    '/humans.txt',
  ];

  return [
    ...culturePages.map((path) => ({
      url: `https://culture.vz.gay${path}`,
      lastModified: now,
      changeFrequency: 'daily' as const,
      priority: path === '/' ? 1 : path === '/changelog' ? 0.8 : 0.9,
    })),
    ...crawlerPaths.map((path) => ({
      url: `https://culture.vz.gay${path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ];
}
