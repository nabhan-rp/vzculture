import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const allowedPaths = [
    '/',
    '/atlas',
    '/studies',
    '/languages',
    '/feeds',
    '/community',
    '/changelog',
    '/llms.txt',
    '/llms-full.txt',
    '/llvm.txt',
    '/llvm-full.txt',
    '/humans.txt',
    '/api/og',
    '/api/icon',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: allowedPaths,
        disallow: ['/api/private/'],
      },
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-Web',
          'PerplexityBot',
          'Google-Extended',
          'Googlebot',
          'Applebot-Extended',
          'CCBot',
        ],
        allow: allowedPaths,
      },
    ],
    sitemap: ['https://culture.vz.gay/sitemap.xml'],
  };
}
