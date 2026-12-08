import { NextResponse } from 'next/server';
import { CURRENT_DEV_VERSION } from '@/lib/changelogData';

export async function GET() {
  const body = `/* TEAM & ORGANIZATION */
Operator: PT Galeri Langkah Bahagia Yuwana (galbay)
Ecosystem: vz.gay (https://vz.gay)
Companion App: VZ Green (https://green.vz.gay)
Primary Domain: https://culture.vz.gay (VZ Culture — Portal Edukasi Budaya Global)

/* SITE & ARCHITECTURE */
Version: ${CURRENT_DEV_VERSION}
Changelog: https://culture.vz.gay/changelog
Framework: Next.js 15 App Router (Single-Subdomain Architecture)
Runtime: Cloudflare Workers (@opennextjs/cloudflare)
Database: Isolated Cloudflare D1 (vz_culture_db) + Workers KV (CULTURE_CACHE_KV)
Authentication: Auth0 Universal Login (accounts.vz.gay) with RS256 JWKS Verification & Per-Subdomain Isolation
AI Indexing: /llms.txt, /llms-full.txt, /llvm.txt, /llvm-full.txt, /sitemap.xml, /robots.txt
Language: Bahasa Indonesia (id-ID) & English (en-US)
`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
