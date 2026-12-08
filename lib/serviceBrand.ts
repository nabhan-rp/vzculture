import type { Metadata } from 'next';
import { CURRENT_DEV_VERSION } from './changelogData';
import { CULTURE_HOST, FIT_HOST, HEALTH_HOST, resolvePortalFromRequest } from './hostRouter';
import type { PortalHost, PortalService } from './types';

export type SeoPageKey =
  | 'overview'
  | 'atlas'
  | 'studies'
  | 'languages'
  | 'feeds'
  | 'community'
  | 'changelog'
  // Legacy compatibility keys mapped cleanly
  | 'bmi'
  | 'workouts'
  | 'connectors'
  | 'recovery'
  | 'checkin'
  | 'directory';

export interface PageSeoEntry {
  key: SeoPageKey;
  portal: PortalService;
  path: string;
  title: string;
  ogHeadline: string;
  description: string;
  keywords: string[];
}

export interface PortalBrandMeta {
  host: PortalHost;
  service: PortalService;
  brandName: string;
  shortName: string;
  taglineId: string;
  taglineEn: string;
  pageTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  alternateHost: PortalHost;
  alternateName: string;
  accentHex: string;
  themeColorDark: string;
  ogImagePath: string;
  ogImageAlt: string;
  schemaCategory: string;
  keywords: string[];
}

const CULTURE_BRAND_META: PortalBrandMeta = {
  host: CULTURE_HOST,
  service: 'culture',
  brandName: 'VZ Culture',
  shortName: 'VZ Culture',
  taglineId: 'Portal Edukasi Budaya Global — Sejarah, Tradisi, Seni, Bahasa & Warisan Budaya',
  taglineEn: 'International Culture Education — History, Traditions, Arts, Languages & Heritage',
  pageTitle: 'VZ Culture — Portal Edukasi Budaya Global | culture.vz.gay',
  seoDescription:
    'Portal edukasi terbuka seputar sejarah, tradisi, seni, bahasa, aksara, kajian kultural, agregator RSS museum resmi, dan warisan budaya dari berbagai penjuru dunia di culture.vz.gay.',
  canonicalUrl: 'https://culture.vz.gay/',
  alternateHost: CULTURE_HOST,
  alternateName: 'VZ Culture',
  accentHex: '#B45309',
  themeColorDark: '#0B1220',
  ogImagePath: '/api/og?portal=culture&page=overview',
  ogImageAlt:
    'VZ Culture — Portal Edukasi Budaya Global: Sejarah, Tradisi, Seni, Bahasa & Warisan Budaya (culture.vz.gay)',
  schemaCategory: 'EducationalApplication',
  keywords: [
    'VZ Culture',
    'culture.vz.gay',
    'portal edukasi budaya global',
    'warisan budaya dunia UNESCO',
    'sejarah dan tradisi Nusantara',
    'kajian budaya dan esai kultural',
    'transliterasi aksara Nusantara',
    'aksara Jawa Sunda Lontara',
    'vz.gay',
  ],
};

export const PORTAL_BRANDS: Record<PortalHost, PortalBrandMeta> = {
  'culture.vz.gay': CULTURE_BRAND_META,
  'fit.vz.gay': CULTURE_BRAND_META,
  'health.vz.gay': CULTURE_BRAND_META,
};

const PAGE_SEO_CATALOG: Record<string, PageSeoEntry> = {
  overview: {
    key: 'overview',
    portal: 'culture',
    path: '/',
    title: 'VZ Culture — Portal Edukasi Budaya Global | culture.vz.gay',
    ogHeadline: 'Portal Edukasi Terbuka Sejarah, Tradisi, Seni, Bahasa & Warisan Budaya Dunia',
    description:
      'Jelajahi atlas warisan budaya dunia & Nusantara, kajian kultural, laboratorium bahasa & aksara, agregator RSS museum resmi, serta forum budaya di culture.vz.gay.',
    keywords: CULTURE_BRAND_META.keywords,
  },
  atlas: {
    key: 'atlas',
    portal: 'culture',
    path: '/atlas',
    title: 'Atlas Warisan Budaya Dunia & Nusantara | VZ Culture',
    ogHeadline: 'Ensiklopedia & Atlas Warisan Budaya Dunia, UNESCO, dan Tradisi Nusantara',
    description:
      'Telusuri direktori sejarah, tradisi lisan, seni pertunjukan, manuskrip bahasa, dan situs warisan budaya UNESCO lintas benua dengan buku catatan kurasi lokal perangkat.',
    keywords: [
      'atlas warisan budaya',
      'warisan budaya takbenda UNESCO',
      'sejarah Nusantara',
      'culture.vz.gay',
      'VZ Culture',
    ],
  },
  studies: {
    key: 'studies',
    portal: 'culture',
    path: '/studies',
    title: 'Pustaka Kajian Budaya, Esai, Sastra & Modul | VZ Culture',
    ogHeadline: 'Pustaka Kajian Kultural, Esai Tradisi & Modernitas, Sastra, dan Generator Sitasi',
    description:
      'Ruang baca terbuka untuk esai studi budaya, tradisi & modernitas, sastra, modul pengantar kebudayaan, bedah buku, serta ekspor sitasi akademik APA/MLA/Chicago/BibTeX.',
    keywords: [
      'kajian budaya',
      'esai kultural',
      'modul studi budaya',
      'bedah buku budaya',
      'generator sitasi APA BibTeX',
      'culture.vz.gay',
    ],
  },
  languages: {
    key: 'languages',
    portal: 'culture',
    path: '/languages',
    title: 'Laboratorium Bahasa, Aksara & Etimologi | VZ Culture',
    ogHeadline: 'Simulator Transliterasi Aksara Nusantara (Jawa, Sunda, Lontara, Bali) & Rumpun Bahasa',
    description:
      'Konversi dan pelajari struktur fonetik aksara tradisional Nusantara & dunia, pohon perbandingan rumpun bahasa Austronesia hingga Indo-Eropa, serta indeks vitalitas bahasa.',
    keywords: [
      'transliterasi aksara Jawa Hanacaraka',
      'aksara Sunda Lontara',
      'rumpun bahasa Austronesia',
      'etimologi bahasa',
      'culture.vz.gay',
    ],
  },
  feeds: {
    key: 'feeds',
    portal: 'culture',
    path: '/feeds',
    title: 'Agregator RSS Budaya & Brankas API Museum | VZ Culture',
    ogHeadline: 'Umpan RSS Resmi Kemendikbudristek, UNESCO, Smithsonian & Brankas API Museum AES-256-GCM',
    description:
      'Baca buletin kebudayaan resmi dari Kemendikbudristek, UNESCO, Smithsonian, Antara, dan Europeana serta hubungkan API arsip museum terenkripsi AES-256-GCM.',
    keywords: [
      'RSS kebudayaan Kemendikbud',
      'berita warisan dunia UNESCO',
      'Europeana Smithsonian API',
      'culture.vz.gay',
    ],
  },
  community: {
    key: 'community',
    portal: 'culture',
    path: '/community',
    title: 'Forum Diskusi Budaya & Bedah Buku Terbuka | VZ Culture',
    ogHeadline: 'Linimasa Diskusi Budaya, Catatan Tradisi Daerah & Pertukaran Literasi Publik',
    description:
      'Ruang diskusi kronologis terbuka untuk berbagi catatan lapangan tradisi lokal, ulasan bedah buku sejarah, dokumentasi bahasa daerah, dan dialog budaya di culture.vz.gay.',
    keywords: [
      'forum diskusi budaya',
      'komunitas literasi budaya',
      'bedah buku sejarah',
      'culture.vz.gay',
      'VZ Culture',
    ],
  },
  changelog: {
    key: 'changelog',
    portal: 'culture',
    path: '/changelog',
    title: `Changelog Pengembangan (${CURRENT_DEV_VERSION}) | VZ Culture`,
    ogHeadline: `Riwayat Rilis & Changelog Pengembangan VZ Culture (${CURRENT_DEV_VERSION})`,
    description:
      'Catatan rilis teknis dan riwayat versi pengembangan (v0.1.0-dev s.d. v0.4.0-dev) portal edukasi budaya global VZ Culture (culture.vz.gay) di Cloudflare Workers.',
    keywords: ['changelog VZ Culture', CURRENT_DEV_VERSION, 'culture.vz.gay', 'vz.gay'],
  },
};

function mapPageKeyToCanonical(pageKey: SeoPageKey): string {
  if (pageKey === 'bmi') return 'atlas';
  if (pageKey === 'workouts' || pageKey === 'checkin') return 'studies';
  if (pageKey === 'connectors' || pageKey === 'directory') return 'languages';
  if (pageKey === 'recovery') return 'community';
  return pageKey;
}

export function getPageSeoEntry(_portal: PortalService, pageKey: SeoPageKey): PageSeoEntry {
  const canonicalKey = mapPageKeyToCanonical(pageKey);
  return PAGE_SEO_CATALOG[canonicalKey] || PAGE_SEO_CATALOG.overview;
}

export function buildPageMetadata(portal: PortalService, pageKey: SeoPageKey): Metadata {
  const brand = getPortalBrandMeta(portal);
  const entry = getPageSeoEntry('culture', pageKey);
  const origin = `https://${brand.host}`;
  const canonicalUrl = entry.path === '/' ? `${origin}/` : `${origin}${entry.path}`;
  const ogImageUrl = `${origin}/api/og?portal=culture&page=${entry.key}`;
  const faviconPath = '/favicon.svg';

  return {
    metadataBase: new URL(origin),
    title: entry.title,
    description: entry.description,
    applicationName: brand.brandName,
    keywords: entry.keywords,
    manifest: `/api/pwa-manifest?portal=culture`,
    icons: {
      icon: [
        { url: faviconPath, type: 'image/svg+xml' },
        { url: `/api/icon?portal=culture`, type: 'image/svg+xml' },
      ],
      shortcut: [faviconPath],
      apple: [{ url: `/api/icon?portal=culture` }],
    },
    alternates: {
      canonical: canonicalUrl,
      types: {
        'text/plain': [
          { url: `${origin}/llms.txt`, title: `${brand.brandName} AI Crawler Guide (llms.txt)` },
          {
            url: `${origin}/llms-full.txt`,
            title: `${brand.brandName} Full AI Reference (llms-full.txt)`,
          },
          { url: `${origin}/llvm.txt`, title: `${brand.brandName} AI Alias Guide (llvm.txt)` },
          {
            url: `${origin}/llvm-full.txt`,
            title: `${brand.brandName} Full AI Alias Reference (llvm-full.txt)`,
          },
        ],
      },
    },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      alternateLocale: ['en_US'],
      url: canonicalUrl,
      siteName: `${brand.brandName} (${brand.host})`,
      title: entry.title,
      description: entry.description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: `${brand.brandName} — ${entry.ogHeadline}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: entry.title,
      description: entry.description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function getPortalBrandMeta(_hostOrService?: PortalHost | PortalService): PortalBrandMeta {
  return CULTURE_BRAND_META;
}

export function resolvePortalBrandFromHeaders(input: {
  hostHeader?: string | null;
  portalQuery?: string | null;
  hostQuery?: string | null;
  pathname?: string | null;
}): PortalBrandMeta {
  resolvePortalFromRequest(input);
  return CULTURE_BRAND_META;
}

export function buildPortalJsonLd(
  meta: PortalBrandMeta = CULTURE_BRAND_META,
  pageKey: SeoPageKey = 'overview'
): Record<string, unknown> {
  const origin = meta.canonicalUrl.replace(/\/+$/, '');
  const entry = getPageSeoEntry('culture', pageKey);
  const pageUrl = entry.path === '/' ? `${origin}/` : `${origin}${entry.path}`;
  const ogUrl = `${origin}/api/og?portal=culture&page=${entry.key}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${meta.canonicalUrl}#app`,
        name: `${meta.brandName} (${meta.host})`,
        alternateName: ['VZ Culture', 'culture.vz.gay', 'Portal Edukasi Budaya Global VZ'],
        softwareVersion: CURRENT_DEV_VERSION,
        slogan: meta.taglineId,
        url: pageUrl,
        image: ogUrl,
        applicationCategory: meta.schemaCategory,
        operatingSystem: 'All',
        inLanguage: ['id-ID', 'en-US'],
        description: entry.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'IDR',
        },
        publisher: {
          '@type': 'Organization',
          name: 'PT Galeri Langkah Bahagia Yuwana (galbay)',
          url: 'https://vz.gay',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${meta.canonicalUrl}#website`,
        url: meta.canonicalUrl,
        name: meta.brandName,
        description: meta.seoDescription,
        inLanguage: ['id-ID', 'en-US'],
        publisher: {
          '@type': 'Organization',
          name: 'PT Galeri Langkah Bahagia Yuwana (galbay)',
          url: 'https://vz.gay',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Ekosistem VZ (vz.gay)',
            item: 'https://vz.gay/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: `${meta.brandName} (${meta.host})`,
            item: meta.canonicalUrl,
          },
          ...(entry.path !== '/'
            ? [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: entry.title,
                  item: pageUrl,
                },
              ]
            : []),
        ],
      },
    ],
  };
}

export function buildLlmsTxt(_activeHost: PortalHost = CULTURE_HOST): string {
  const primaryOrigin = 'https://culture.vz.gay';

  return `# VZ Culture (culture.vz.gay) — ${CURRENT_DEV_VERSION}

> Portal Edukasi Budaya Global (International Culture Education) in the vz.gay ecosystem (operated by PT Galeri Langkah Bahagia Yuwana / galbay). Open educational portal exploring history, traditions, arts, languages, scripts, critical cultural studies, and UNESCO cultural heritage from around the world. Deployed on Cloudflare Workers with isolated Cloudflare D1 (vz_culture_db) and Auth0 JWKS SSO security.

## Active Portal & Ecosystem
- Canonical Host: ${primaryOrigin}/
- Release Version: ${CURRENT_DEV_VERSION} ([Changelog](${primaryOrigin}/changelog))
- Ecosystem Directory: https://vz.gay/
- Related VZ Education & Media Services: https://library.vz.gay/ · https://green.vz.gay/ · https://games.vz.gay/

## Core Multi-Page Routes (Single-Subdomain Architecture: culture.vz.gay)
- [VZ Culture Overview (culture.vz.gay)](https://culture.vz.gay/): Curatorial hub overview, five cultural pillars, and live heritage site climate & preservation monitor.
- [Global & Archipelago Heritage Atlas (/atlas)](https://culture.vz.gay/atlas): Interactive encyclopedia across History, Traditions, Arts, Languages, and UNESCO Cultural Heritage across 5 global regions, with guest local device curatorial field notes auto-bound to Auth0 accounts.
- [Cultural Studies, Critical Essays & Poetics (/studies)](https://culture.vz.gay/studies): Open reading room for cultural essays, tradition & modernity studies, literary poetics, introductory study modules, book reviews, and academic citation generator (APA 7th, MLA 9th, Chicago, BibTeX).
- [Languages, Scripts & Etymology Lab (/languages)](https://culture.vz.gay/languages): Interactive Archipelago & global script transliterator (Javanese Hanacaraka, Sundanese, Bugis Lontara, Balinese, Jawi/Pegon, IPA phonetics), language family comparative matrix, and vitality index calculator.
- [Official Cultural RSS & Museum API Vault (/feeds)](https://culture.vz.gay/feeds): Server-side SSRF-safe RSS/Atom aggregator (Kemendikbudristek Indonesiana, UNESCO World Heritage, Smithsonian History & Culture, Antara Kebudayaan, Europeana) plus AES-256-GCM encrypted museum archive connectors.
- [Open Cultural Discussion Forum (/community)](https://culture.vz.gay/community): Chronological public cultural forum for regional field notes, historical book reviews, and cross-cultural dialogue.
- [Development Changelog (/changelog)](${primaryOrigin}/changelog): SemVer release history from v0.1.0-dev to ${CURRENT_DEV_VERSION}.

## Public Discovery & Machine-Readable Endpoints
- [Concise AI Guide (llms.txt)](${primaryOrigin}/llms.txt)
- [Full Technical & Domain Reference (llms-full.txt)](${primaryOrigin}/llms-full.txt)
- [Alias AI Guide (llvm.txt)](${primaryOrigin}/llvm.txt)
- [Alias Full Reference (llvm-full.txt)](${primaryOrigin}/llvm-full.txt)
- [Team & Stack Attribution (humans.txt)](${primaryOrigin}/humans.txt)
- [Robots Policy (robots.txt)](${primaryOrigin}/robots.txt)
- [XML Sitemap (sitemap.xml)](${primaryOrigin}/sitemap.xml)
- [Dynamic OpenGraph Card Generator (/api/og)](${primaryOrigin}/api/og?portal=culture&page=overview)
- [Adaptive VZ Culture Monogram Icon (/api/icon)](${primaryOrigin}/api/icon?portal=culture)
- [Heritage Site Climate & Preservation Readiness API](${primaryOrigin}/api/environment?city=yogyakarta)
- [Official Cultural & Museum RSS Aggregator API](${primaryOrigin}/api/health-feeds)
- [Dynamic PWA Manifest](${primaryOrigin}/api/pwa-manifest?portal=culture)
`;
}

export function buildLlmsFullTxt(_activeHost: PortalHost = CULTURE_HOST): string {
  const primaryOrigin = 'https://culture.vz.gay';

  return `# VZ Culture (culture.vz.gay) — Complete Architecture, Security, SEO & Cultural Education Reference (${CURRENT_DEV_VERSION})

> Canonical Subdomain: https://culture.vz.gay (VZ Culture)
> Blueprint ID in vz.gay: \`culture\` (Category: \`education\`, Short Type: \`Portal Edukasi Budaya Global\` / \`International Culture Education\`)
> Version: ${CURRENT_DEV_VERSION} (${primaryOrigin}/changelog)
> Operator: PT Galeri Langkah Bahagia Yuwana (galbay) — https://vz.gay
> Deployment Target: Cloudflare Workers (@opennextjs/cloudflare, Worker \`vzculture\` + Isolated D1 \`vz_culture_db\` + KV \`CULTURE_CACHE_KV\` + Cron)

---

## 1. Single-Subdomain Architecture (1 Repo, 1 Worker, 1 Subdomain, 1 D1 Database)

Following the VZ ecosystem single-domain service standard (matching \`vzgreen\` & \`vzgames\`):
- Cloudflare Worker \`vzculture\` serves \`culture.vz.gay/*\` on zone \`vz.gay\` backed by dedicated Cloudflare D1 database \`DB_CULTURE\` (\`vz_culture_db\`, APAC) and Workers KV \`CULTURE_CACHE_KV\`.
- Five Core Educational Pillars defined by the \`vz.gay\` blueprint:
  1. **Sejarah (History)**: Maritime Silk Road, classical Nusantara kingdoms, global civilizations, and historiographical archives.
  2. **Tradisi (Traditions)**: Living rituals, indigenous ecological wisdom (Subak, Sasi Laut), culinary heritage, and oral customs.
  3. **Seni (Arts)**: Performing arts (Wayang, Gamelan, Tari Tradisional), textile motifs (Batik, Tenun Ikat), and architectural aesthetics.
  4. **Bahasa & Aksara (Languages & Scripts)**: Nusantara palaeography (Hanacaraka, Sunda, Lontara, Bali, Jawi), global language families, and phonology.
  5. **Warisan Budaya (Cultural Heritage)**: UNESCO Tangible & Intangible Cultural Heritage, Memory of the World registers, and conservation studies.

---

## 2. Hardened Auth0 SSO & Edge Security Architecture (${CURRENT_DEV_VERSION})

- **Identity Provider**: \`accounts.vz.gay\` (Auth0 Universal Login with PKCE).
- **Volatile Memory Token Policy**: Access tokens are kept strictly in volatile JavaScript memory (\`cacheLocation: 'memory'\`).
- **Strict Subdomain Session Isolation**: Sessions on \`culture.vz.gay\` require explicit subdomain opt-in (\`vz_auth_subdomain_optin_culture\`) and never auto-authenticate across sibling subdomains.
- **Server-Side RS256 JWKS Signature Verification**: \`GET /api/auth/session\` validates 3-segment JWT access tokens cryptographically against \`https://accounts.vz.gay/.well-known/jwks.json\` using Web Crypto API (\`RSASSA-PKCS1-v1_5\` SHA-256).
- **AES-256-GCM Encrypted Archive Connector Vault**: Museum & open-culture API keys (Europeana, Smithsonian Open Access, Wikidata, UNESCO, Digital Public Library, VZ Library) are encrypted per user with Web Crypto AES-256-GCM (\`PBKDF2-SHA256\`, 100,000 iterations, AAD binding) and masked as \`••••••••••••abcd\`.

---

## 3. Core Educational Modules & Routes

- \`/\` — Curatorial Overview Hub, 4-column cultural telemetry strip, 5-pillar navigator, and Heritage Site Climate/Conservation monitor.
- \`/atlas\` — Global & Archipelago Cultural Heritage Encyclopedia with curatorial accession cards and local device field-note storage (auto-bound on Auth0 sign-in).
- \`/studies\` — Cultural Studies, Critical Essays, Literary Poetics, Introductory Modules, Book Reviews, and Academic Citation Generator (APA 7th, MLA 9th, Chicago 17th, BibTeX).
- \`/languages\` — Interactive Script Transliteration Sandbox (Aksara Jawa, Sunda, Lontara, Bali, Jawi, IPA), Language Family Matrix, and Language Vitality Calculator.
- \`/feeds\` — SSRF-Safe Official Cultural & Museum RSS Aggregator (Kemendikbudristek, UNESCO, Smithsonian, Antara Kebudayaan, Europeana) + AES-256-GCM Museum API Vault.
- \`/community\` — Open Chronological Cultural Forum for regional tradition notes, book discussions, and cross-cultural exchange.
- \`/changelog\` — SemVer release history (\`v0.1.0-dev\` through \`${CURRENT_DEV_VERSION}\`).
`;
}
