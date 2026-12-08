import type { PortalService } from './types';

export interface PortalNavRoute {
  id: string;
  path: string;
  labelId: string;
  labelEn: string;
  titleId: string;
  titleEn: string;
  descId: string;
  descEn: string;
  portal: PortalService;
}

export const CULTURE_MODULE_ROUTES: PortalNavRoute[] = [
  {
    id: 'atlas',
    path: '/atlas',
    labelId: 'Atlas Warisan',
    labelEn: 'Heritage Atlas',
    titleId: 'Ensiklopedia & Atlas Warisan Budaya Dunia dan Nusantara',
    titleEn: 'Global & Archipelago Cultural Heritage Atlas',
    descId:
      'Jelajahi lima pilar VZ Culture—Sejarah, Tradisi, Seni, Bahasa, dan Warisan Budaya UNESCO—lintas kawasan dunia beserta buku catatan kurasi lokal perangkat.',
    descEn:
      'Explore the five VZ Culture pillars—History, Traditions, Arts, Languages, and UNESCO Cultural Heritage—across global regions with local device curatorial notes.',
    portal: 'culture',
  },
  {
    id: 'studies',
    path: '/studies',
    labelId: 'Kajian & Esai',
    labelEn: 'Cultural Studies',
    titleId: 'Pustaka Kajian Budaya, Esai Kritis, Sastra & Modul Pengantar',
    titleEn: 'Cultural Studies Library, Critical Essays, Literature & Modules',
    descId:
      'Ruang baca terbuka untuk esai kajian budaya, tradisi dan modernitas, apresiasi sastra, modul pengantar studi kultural, bedah buku, serta generator sitasi akademik (APA, MLA, Chicago, BibTeX).',
    descEn:
      'Open reading room for cultural studies essays, tradition and modernity, literary poetics, introductory study modules, book reviews, and academic citation export (APA, MLA, Chicago, BibTeX).',
    portal: 'culture',
  },
  {
    id: 'languages',
    path: '/languages',
    labelId: 'Bahasa & Aksara',
    labelEn: 'Languages & Scripts',
    titleId: 'Laboratorium Bahasa, Transliterasi Aksara Nusantara & Etimologi',
    titleEn: 'Linguistics Lab, Archipelago Script Transliterator & Etymology',
    descId:
      'Simulasi interaktif transliterasi aksara tradisional (Hanacaraka Jawa, Sunda, Lontara Bugis, Bali, Jawi/Pegon, fonetik IPA), matriks rumpun bahasa dunia, dan kalkulator vitalitas bahasa.',
    descEn:
      'Interactive script transliteration sandbox (Javanese Hanacaraka, Sundanese, Bugis Lontara, Balinese, Jawi/Pegon, IPA phonetics), global language family trees, and vitality index.',
    portal: 'culture',
  },
  {
    id: 'feeds',
    path: '/feeds',
    labelId: 'RSS & Arsip',
    labelEn: 'RSS & Archives',
    titleId: 'Agregator RSS Budaya Resmi & Brankas Konektor Museum AES-256-GCM',
    titleEn: 'Official Cultural RSS Aggregator & AES-256-GCM Museum Connectors',
    descId:
      'Buletin budaya dan sejarah resmi dari Kemendikbudristek, UNESCO World Heritage, Smithsonian, Antara Kebudayaan, dan Europeana, dilengkapi brankas konektor API arsip terenkripsi AES-256-GCM.',
    descEn:
      'Verified cultural and historical feeds from Kemendikbudristek, UNESCO World Heritage, Smithsonian, Antara Culture, and Europeana, paired with an AES-256-GCM encrypted museum API vault.',
    portal: 'culture',
  },
  {
    id: 'community',
    path: '/community',
    labelId: 'Forum Budaya',
    labelEn: 'Cultural Forum',
    titleId: 'Linimasa Diskusi Budaya, Bedah Buku & Pertukaran Tradisi',
    titleEn: 'Open Cultural Discussion Timeline, Book Reviews & Tradition Exchange',
    descId:
      'Forum kronologis terbuka untuk berbagi catatan lapangan tradisi daerah, ulasan bedah buku sejarah, pelestarian bahasa ibu, dan diskusi lintas budaya di culture.vz.gay.',
    descEn:
      'Open chronological forum for sharing regional tradition field notes, historical book reviews, mother-tongue preservation, and cross-cultural dialogue on culture.vz.gay.',
    portal: 'culture',
  },
];

export const FIT_MODULE_ROUTES: PortalNavRoute[] = CULTURE_MODULE_ROUTES;
export const HEALTH_MODULE_ROUTES: PortalNavRoute[] = CULTURE_MODULE_ROUTES;

export function getModuleRoutesForPortal(_portal: PortalService = 'culture'): PortalNavRoute[] {
  return CULTURE_MODULE_ROUTES;
}

export function inferPortalFromPathname(
  pathname: string | null | undefined
): PortalService | null {
  const normalized = (pathname ?? '').trim().toLowerCase();
  if (!normalized || normalized === '/') return 'culture';
  if (normalized === '/fit' || normalized.startsWith('/fit/')) return 'fit';
  if (normalized === '/health' || normalized.startsWith('/health/')) return 'health';
  return 'culture';
}

export function getPortalHomeHref(
  _portal: PortalService = 'culture',
  _currentHostname?: string | null
): string {
  return '/';
}

export function isNavHrefActive(
  pathname: string,
  targetHref: string,
  _portal: PortalService = 'culture'
): boolean {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const cleanTarget = targetHref.replace(/\/+$/, '') || '/';

  if (cleanTarget === '/' || cleanTarget === '/culture') {
    return cleanPath === '/' || cleanPath === '/culture';
  }

  return cleanPath === cleanTarget || cleanPath.startsWith(`${cleanTarget}/`);
}

export function findRouteMetaByPath(pathname: string): PortalNavRoute | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return (
    CULTURE_MODULE_ROUTES.find((r) => clean === r.path || clean.startsWith(`${r.path}/`)) ?? null
  );
}
