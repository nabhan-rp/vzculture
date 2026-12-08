export type ChangelogCategory = 'feature' | 'security' | 'seo_ai' | 'edge_d1';

export interface ChangelogItem {
  id: string;
  category: ChangelogCategory;
  portal: 'all' | 'culture' | 'fit' | 'health';
  titleId: string;
  titleEn: string;
  detailId: string;
  detailEn: string;
}

export interface ChangelogRelease {
  version: string;
  dateIso: string;
  dateDisplayId: string;
  dateDisplayEn: string;
  channel: 'dev' | 'alpha';
  headlineId: string;
  headlineEn: string;
  summaryId: string;
  summaryEn: string;
  items: ChangelogItem[];
}

export const CURRENT_DEV_VERSION = 'v0.4.0-dev';

export const CHANGELOG_RELEASES: ChangelogRelease[] = [
  {
    version: 'v0.4.0-dev',
    dateIso: '2026-12-07',
    dateDisplayId: '7 Desember 2026',
    dateDisplayEn: 'December 7, 2026',
    channel: 'dev',
    headlineId:
      'Peluncuran VZ Culture (culture.vz.gay): Atlas Warisan Budaya, Pustaka Kajian Kultural, Laboratorium Aksara, & SSO Auth0 JWKS',
    headlineEn:
      'VZ Culture (culture.vz.gay) Launch: Cultural Heritage Atlas, Cultural Studies Library, Script Lab, & Auth0 JWKS SSO',
    summaryId:
      'Mentransformasi fondasi layanan menjadi VZ Culture (culture.vz.gay) sesuai blueprint resmi vz.gay: Portal Edukasi Budaya Global seputar sejarah, tradisi, seni, bahasa, dan warisan budaya dunia dengan verifikasi SSO Auth0 RS256 JWKS, brankas API museum terenkripsi AES-256-GCM, serta indeks AI crawler lengkap.',
    summaryEn:
      'Launched VZ Culture (culture.vz.gay) following the official vz.gay blueprint: International Culture Education portal covering history, traditions, arts, languages, and world cultural heritage with RS256 JWKS Auth0 SSO, AES-256-GCM encrypted museum API vault, and complete AI crawler indexing.',
    items: [
      {
        id: 'v040-culture-atlas-studies',
        category: 'feature',
        portal: 'all',
        titleId: 'Atlas Warisan Budaya 5 Pilar (/atlas) & Pustaka Kajian Budaya (/studies)',
        titleEn: '5-Pillar Cultural Heritage Atlas (/atlas) & Cultural Studies Library (/studies)',
        detailId:
          'Menghadirkan ensiklopedia warisan budaya lintas benua (Sejarah, Tradisi, Seni, Bahasa, Warisan UNESCO) serta ruang baca esai kultural, sastra, modul kajian, bedah buku, dan generator sitasi akademik (APA 7th, MLA 9th, Chicago, BibTeX).',
        detailEn:
          'Delivered a cross-continental cultural heritage encyclopedia (History, Traditions, Arts, Languages, UNESCO Heritage) alongside a reading room for cultural essays, poetics, study modules, book reviews, and academic citation generation (APA 7th, MLA 9th, Chicago, BibTeX).',
      },
      {
        id: 'v040-script-lab',
        category: 'feature',
        portal: 'all',
        titleId: 'Laboratorium Bahasa, Transliterasi Aksara Nusantara & Vitalitas Bahasa (/languages)',
        titleEn: 'Linguistics Lab, Archipelago Script Transliterator & Language Vitality (/languages)',
        detailId:
          'Menyediakan simulator transliterasi interaktif untuk Aksara Jawa (Hanacaraka), Aksara Sunda, Lontara Bugis, Aksara Bali, Jawi/Pegon, dan fonetik IPA, dilengkapi matriks rumpun bahasa dunia.',
        detailEn:
          'Built an interactive transliteration sandbox for Javanese Hanacaraka, Sundanese, Bugis Lontara, Balinese, Jawi/Pegon, and IPA phonetics, paired with a global language family comparative matrix.',
      },
      {
        id: 'v040-jwks-aes',
        category: 'security',
        portal: 'all',
        titleId: 'Keamanan SSO Auth0 RS256 JWKS & Brankas Konektor Museum AES-256-GCM',
        titleEn: 'Server-Side RS256 JWKS Auth0 SSO & AES-256-GCM Museum Connector Vault',
        detailId:
          'Memvalidasi token JWT Auth0 (accounts.vz.gay) secara kriptografis melalui kunci publik JWKS RS256 serta mengenkripsi kredensial integrasi arsip budaya (Europeana, Smithsonian, Wikidata, UNESCO) per pengguna dengan AES-256-GCM.',
        detailEn:
          'Cryptographically validates Auth0 JWT tokens (accounts.vz.gay) via RS256 JWKS public keys and encrypts cultural archive credentials (Europeana, Smithsonian, Wikidata, UNESCO) per user using AES-256-GCM.',
      },
      {
        id: 'v040-seo-llms',
        category: 'seo_ai',
        portal: 'all',
        titleId: 'Ikon Monogram Kompas VZ Culture, OpenGraph 1200×630 & Indeks AI Crawler',
        titleEn: 'VZ Culture Compass Monogram, Dynamic 1200×630 OpenGraph & AI Crawler Index',
        detailId:
          'Menyesuaikan identitas visual culture.vz.gay (Terracotta-Bronze kuratorial), kartu pratinjau sosial /api/og, serta manifest /llms.txt, /llms-full.txt, /llvm.txt, /llvm-full.txt, dan /humans.txt.',
        detailEn:
          'Tailored the culture.vz.gay visual identity (curatorial Terracotta-Bronze), dynamic /api/og social preview cards, and /llms.txt, /llms-full.txt, /llvm.txt, /llvm-full.txt, and /humans.txt manifests.',
      },
    ],
  },
  {
    version: 'v0.3.0-dev',
    dateIso: '2026-12-05',
    dateDisplayId: '5 Desember 2026',
    dateDisplayEn: 'December 5, 2026',
    channel: 'dev',
    headlineId: 'Arsitektur Multi-Halaman Next.js 15 & Integrasi Pipeline OpenNext Cloudflare',
    headlineEn: 'Next.js 15 Multi-Page Architecture & OpenNext Cloudflare Build Pipeline',
    summaryId:
      'Memisahkan setiap modul edukasi budaya menjadi halaman mandiri dengan pemuatan malas (lazy loading) serta mengintegrasikan pipeline build @opennextjs/cloudflare untuk worker vzculture.',
    summaryEn:
      'Split cultural education modules into dedicated multi-page routes with lazy loading and integrated the @opennextjs/cloudflare build pipeline for the vzculture worker.',
    items: [
      {
        id: 'v030-multipage',
        category: 'feature',
        portal: 'all',
        titleId: 'Rute Multi-Halaman Mandiri (/atlas, /studies, /languages, /feeds, /community)',
        titleEn: 'Dedicated Multi-Page Routes (/atlas, /studies, /languages, /feeds, /community)',
        detailId:
          'Setiap pilar layanan VZ Culture dimuat pada rute terpisah agar waktu muat halaman awal tetap instan di jaringan seluler maupun desktop.',
        detailEn:
          'Each VZ Culture pillar loads on its own dedicated route so initial page loads remain fast across mobile and desktop networks.',
      },
      {
        id: 'v030-opennext-routes',
        category: 'edge_d1',
        portal: 'all',
        titleId: 'Konfigurasi Single-Subdomain Route culture.vz.gay/* di Cloudflare Workers',
        titleEn: 'Single-Subdomain Route culture.vz.gay/* Configuration on Cloudflare Workers',
        detailId:
          'Menautkan rute top-level culture.vz.gay/* pada zona vz.gay ke worker vzculture dengan database D1 terisolasi vz_culture_db (DB_CULTURE).',
        detailEn:
          'Bound top-level route culture.vz.gay/* on zone vz.gay to the vzculture worker with isolated D1 database vz_culture_db (DB_CULTURE).',
      },
    ],
  },
  {
    version: 'v0.2.0-dev',
    dateIso: '2026-12-04',
    dateDisplayId: '4 Desember 2026',
    dateDisplayEn: 'December 4, 2026',
    channel: 'dev',
    headlineId: 'SSO Auth0 Universal Login, Auto-Bind Catatan Kurasi Tamu, & Kebijakan Zero-Dummy',
    headlineEn: 'Auth0 Universal Login SSO, Guest Curatorial Note Auto-Binding, & Zero-Dummy Policy',
    summaryId:
      'Menghubungkan autentikasi SSO Auth0 (accounts.vz.gay) dengan isolasi sesi khusus culture.vz.gay, penautan otomatis catatan kurasi lokal perangkat saat pengguna masuk, serta linimasa diskusi yang bersih tanpa data contoh palsu.',
    summaryEn:
      'Connected Auth0 Universal Login SSO (accounts.vz.gay) with culture.vz.gay session isolation, automatic local device curatorial note binding upon login, and a clean discussion timeline with zero synthetic dummy posts.',
    items: [
      {
        id: 'v020-auth0-idb',
        category: 'security',
        portal: 'all',
        titleId: 'Isolasi Sesi SSO culture.vz.gay & Penautan Otomatis Catatan Tamu',
        titleEn: 'culture.vz.gay SSO Session Isolation & Automatic Guest Note Binding',
        detailId:
          'Pengguna tamu dapat menyimpan catatan kurasi warisan budaya dan refleksi kajian di penyimpanan lokal perangkat, yang otomatis ditautkan ke profil akun vz.gay saat login.',
        detailEn:
          'Guest users can save cultural heritage curatorial notes and study reflections in local device storage, automatically binding them to their vz.gay account profile upon sign-in.',
      },
      {
        id: 'v020-zero-dummy',
        category: 'edge_d1',
        portal: 'all',
        titleId: 'Linimasa Forum Budaya Bersih (Zero-Dummy Production Policy)',
        titleEn: 'Clean Cultural Forum Timeline (Zero-Dummy Production Policy)',
        detailId:
          'Memastikan forum diskusi publik /community dan buku catatan pribadi dimulai dalam kondisi bersih tanpa kiriman rekayasa.',
        detailEn:
          'Ensured the public /community discussion forum and personal notebooks start clean without fabricated sample posts.',
      },
    ],
  },
  {
    version: 'v0.1.0-dev',
    dateIso: '2026-12-01',
    dateDisplayId: '1 Desember 2026',
    dateDisplayEn: 'December 1, 2026',
    channel: 'dev',
    headlineId: 'Fondasi Awal VZ Culture (culture.vz.gay) & Agregator RSS Budaya Resmi',
    headlineEn: 'Initial VZ Culture (culture.vz.gay) Foundation & Official Cultural RSS Aggregator',
    summaryId:
      'Rilis arsitektur dasar VZ Culture dengan katalog warisan budaya lima pilar, agregator RSS kebudayaan resmi anti-SSRF, serta pemantauan iklim & pelestarian kawasan cagar budaya.',
    summaryEn:
      'Initial architectural release of VZ Culture featuring the five-pillar heritage catalog, SSRF-safe official cultural RSS aggregator, and heritage site climate & preservation monitoring.',
    items: [
      {
        id: 'v010-culture-d1',
        category: 'edge_d1',
        portal: 'all',
        titleId: 'Skema Database D1 vz_culture_db & Lapisan Cache KV',
        titleEn: 'vz_culture_db D1 Database Schema & KV Cache Layer',
        detailId:
          'Menyiapkan penyimpanan D1 terisolasi untuk catatan kurasi, forum komunitas budaya, brankas konektor museum terenkripsi, dan cache umpan RSS resmi.',
        detailEn:
          'Provisioned isolated D1 storage for curatorial notes, cultural community forum posts, encrypted museum connector vaults, and official RSS feed caches.',
      },
    ],
  },
];

export function filterChangelogReleases(
  releases: ChangelogRelease[],
  category: ChangelogCategory | 'all',
  query: string
): ChangelogRelease[] {
  const normalizedQuery = query.trim().toLowerCase();

  return releases
    .map((release) => {
      const filteredItems = release.items.filter((item) => {
        const matchesCategory = category === 'all' || item.category === category;
        if (!matchesCategory) return false;
        if (!normalizedQuery) return true;

        const haystack = [
          release.version,
          release.headlineId,
          release.headlineEn,
          item.titleId,
          item.titleEn,
          item.detailId,
          item.detailEn,
        ]
          .join(' ')
          .toLowerCase();

        return haystack.includes(normalizedQuery);
      });

      return {
        ...release,
        items: filteredItems,
      };
    })
    .filter((release) => release.items.length > 0);
}
