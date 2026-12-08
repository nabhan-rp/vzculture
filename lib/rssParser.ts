import type {
  HealthFeedItem,
  HealthFeedScope,
  HealthFeedSourceStatus,
  HealthFeedsPayload,
} from './types';

export interface HealthFeedSourceDef {
  id: string;
  name: string;
  scope: HealthFeedScope;
  portalUrl: string;
  endpoint: string;
  category: string;
  limit: number;
}

/**
 * Locked server-side allowlist of official cultural ministries, UNESCO heritage, and museum RSS feeds.
 * Client-supplied URLs are never accepted (anti-SSRF, following vzgreen/worker/feeds.ts).
 */
export const OFFICIAL_HEALTH_FEED_SOURCES: HealthFeedSourceDef[] = [
  {
    id: 'kemendikbud-kebudayaan',
    name: 'Kemendikbudristek RI · Direktorat Jenderal Kebudayaan (Indonesiana)',
    scope: 'national_gov',
    portalUrl: 'https://kebudayaan.kemdikbud.go.id',
    endpoint: 'https://kebudayaan.kemdikbud.go.id/feed/',
    category: 'Kemendikbudristek RI',
    limit: 6,
  },
  {
    id: 'antara-kebudayaan',
    name: 'ANTARA News · Kanal Kebudayaan & Warisan Nusantara',
    scope: 'national_gov',
    portalUrl: 'https://www.antaranews.com/humaniora',
    endpoint: 'https://www.antaranews.com/rss/humaniora.xml',
    category: 'Kebudayaan Nasional',
    limit: 5,
  },
  {
    id: 'unesco-world-heritage',
    name: 'UNESCO World Heritage & Intangible Cultural Heritage News',
    scope: 'global_authority',
    portalUrl: 'https://whc.unesco.org/en/news',
    endpoint: 'https://whc.unesco.org/en/news/rss/',
    category: 'UNESCO Global',
    limit: 5,
  },
  {
    id: 'smithsonian-history-culture',
    name: 'Smithsonian Institution · History, Archaeology & World Culture',
    scope: 'medical_research',
    portalUrl: 'https://www.smithsonianmag.com/category/history/',
    endpoint: 'https://www.smithsonianmag.com/rss/history/',
    category: 'Smithsonian Archive',
    limit: 5,
  },
  {
    id: 'europeana-open-culture',
    name: 'Europeana Pro · Digital Cultural Heritage & Museum Collections',
    scope: 'global_authority',
    portalUrl: 'https://pro.europeana.eu',
    endpoint: 'https://pro.europeana.eu/feed.rss',
    category: 'Europeana Museum',
    limit: 4,
  },
];

export const CURATED_FALLBACK_HEALTH_ITEMS: HealthFeedItem[] = [
  {
    id: 'fallback-kemendikbud-1',
    sourceId: 'kemendikbud-kebudayaan',
    sourceName: 'Kemendikbudristek RI · Direktorat Jenderal Kebudayaan (Indonesiana)',
    scope: 'national_gov',
    title: 'Pemajuan Kebudayaan Nasional: Digitalisasi Naskah Kuno Nusantara dan Pelestarian Warisan Budaya Takbenda',
    summary:
      'Direktorat Jenderal Kebudayaan memperluas katalog digitalisasi manuskrip lontar, aksara daerah, serta penetapan Warisan Budaya Takbenda (WBTb) Indonesia bersama komunitas adat.',
    url: 'https://kebudayaan.kemdikbud.go.id/',
    publishedAt: '2026-12-06T07:30:00.000Z',
    category: 'Kemendikbudristek RI',
  },
  {
    id: 'fallback-kemendikbud-2',
    sourceId: 'kemendikbud-kebudayaan',
    sourceName: 'Kemendikbudristek RI · Direktorat Jenderal Kebudayaan (Indonesiana)',
    scope: 'national_gov',
    title: 'Ekspedisi Jalur Rempah Maritim: Rekonstruksi Jaringan Pelayaran Cengkih, Pala, dan Pertukaran Bahasa',
    summary:
      'Program Jalur Rempah menghubungkan peneliti sejarah, arkeolog bawah air, dan seniman lintas provinsi untuk mendokumentasikan jejak kosmopolitanisme maritim Nusantara.',
    url: 'https://jalurrempah.kemdikbud.go.id/',
    publishedAt: '2026-12-05T10:15:00.000Z',
    category: 'Kemendikbudristek RI',
  },
  {
    id: 'fallback-unesco-1',
    sourceId: 'unesco-world-heritage',
    sourceName: 'UNESCO World Heritage & Intangible Cultural Heritage News',
    scope: 'global_authority',
    title: 'UNESCO Safeguarding Intangible Cultural Heritage: Living Traditions, Oral Epics, and Indigenous Ecology',
    summary:
      'UNESCO highlights community-led preservation of traditional performing arts, acoustic instrument making, and customary water-and-marine stewardship systems worldwide.',
    url: 'https://ich.unesco.org/',
    publishedAt: '2026-12-05T06:00:00.000Z',
    category: 'UNESCO Global',
  },
  {
    id: 'fallback-smithsonian-1',
    sourceId: 'smithsonian-history-culture',
    sourceName: 'Smithsonian Institution · History, Archaeology & World Culture',
    scope: 'medical_research',
    title: 'How Ancient Script Systems and Maritime Trade Networks Shaped Global Civilizations',
    summary:
      'New epigraphic and archaeological findings reveal how palm-leaf manuscripts, stone inscriptions, and monsoon trade routes transmitted astronomy, botany, and poetics across oceans.',
    url: 'https://www.smithsonianmag.com/category/history/',
    publishedAt: '2026-12-04T14:20:00.000Z',
    category: 'Smithsonian Archive',
  },
  {
    id: 'fallback-antara-1',
    sourceId: 'antara-kebudayaan',
    sourceName: 'ANTARA News · Kanal Kebudayaan & Warisan Nusantara',
    scope: 'national_gov',
    title: 'Revitalisasi Bahasa Ibu dan Aksara Daerah bagi Generasi Muda melalui Kurikulum Literasi Digital',
    summary:
      'Kolaborasi balai bahasa, komunitas sastra, dan pengembang teknologi menghadirkan font Unicode aksara Nusantara serta ruang baca esai budaya terbuka.',
    url: 'https://www.antaranews.com/humaniora',
    publishedAt: '2026-12-03T04:45:00.000Z',
    category: 'Kebudayaan Nasional',
  },
  {
    id: 'fallback-europeana-1',
    sourceId: 'europeana-open-culture',
    sourceName: 'Europeana Pro · Digital Cultural Heritage & Museum Collections',
    scope: 'global_authority',
    title: 'Open Access Cultural Archives: Connecting High-Resolution Museum Manuscripts and Global Research',
    summary:
      'Open cultural heritage standards enable educators, students, and researchers to cross-reference historical maps, musical archives, and textile iconography across continents.',
    url: 'https://pro.europeana.eu/',
    publishedAt: '2026-12-02T16:10:00.000Z',
    category: 'Europeana Museum',
  },
];

export function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, num) => {
      const code = Number(num);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sanitizeExternalHttpUrl(rawUrl: string, fallbackUrl: string): string {
  const cleaned = rawUrl
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .trim();
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // ignore malformed URL
  }
  return fallbackUrl;
}

function extractTag(block: string, tagName: string): string {
  const regex = new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(regex);
  return match ? match[1] : '';
}

function extractAtomLink(block: string): string {
  const hrefMatch = block.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/i);
  if (hrefMatch) return hrefMatch[1];
  return extractTag(block, 'link');
}

/**
 * Parses standard RSS 2.0 (<item>) and Atom (<entry>) XML documents into normalized feed items.
 */
export function parseRssOrAtomXml(
  xml: string,
  source: HealthFeedSourceDef
): HealthFeedItem[] {
  if (!xml || typeof xml !== 'string') return [];

  const blocks: string[] = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi);
  if (itemMatches && itemMatches.length > 0) {
    blocks.push(...itemMatches);
  } else {
    const entryMatches = xml.match(/<entry\b[\s\S]*?<\/entry>/gi);
    if (entryMatches && entryMatches.length > 0) {
      blocks.push(...entryMatches);
    }
  }

  const parsed: HealthFeedItem[] = [];
  for (let i = 0; i < blocks.length && parsed.length < source.limit; i++) {
    const block = blocks[i];
    const title = decodeHtmlEntities(extractTag(block, 'title'));
    if (!title) continue;

    const rawDesc =
      extractTag(block, 'description') ||
      extractTag(block, 'summary') ||
      extractTag(block, 'content:encoded') ||
      extractTag(block, 'content');
    const summaryFull = decodeHtmlEntities(rawDesc);
    const summary =
      summaryFull.length > 210 ? `${summaryFull.slice(0, 207).trim()}...` : summaryFull;

    const rawLink = extractAtomLink(block);
    const url = sanitizeExternalHttpUrl(rawLink, source.portalUrl);

    const rawDate =
      extractTag(block, 'pubDate') ||
      extractTag(block, 'published') ||
      extractTag(block, 'updated') ||
      extractTag(block, 'dc:date');
    const parsedTs = rawDate ? Date.parse(decodeHtmlEntities(rawDate)) : NaN;
    const publishedAt = !Number.isNaN(parsedTs)
      ? new Date(parsedTs).toISOString()
      : new Date().toISOString();

    parsed.push({
      id: `${source.id}-${i}-${title.slice(0, 18).replace(/[^a-z0-9]/gi, '').toLowerCase()}`,
      sourceId: source.id,
      sourceName: source.name,
      scope: source.scope,
      title,
      summary:
        summary ||
        `Publikasi budaya resmi dari ${source.name}. Klik untuk membaca artikel lengkap di portal sumber.`,
      url,
      publishedAt,
      category: source.category,
    });
  }

  return parsed;
}

async function fetchXmlWithTimeout(url: string, timeoutMs = 4500): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'VZCulture-RSSAggregator/1.0 (+https://culture.vz.gay)',
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml',
      },
      next: { revalidate: 900 },
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function aggregateOfficialHealthFeeds(): Promise<HealthFeedsPayload> {
  const results = await Promise.all(
    OFFICIAL_HEALTH_FEED_SOURCES.map(async (source) => {
      const xml = await fetchXmlWithTimeout(source.endpoint);
      const liveItems = xml ? parseRssOrAtomXml(xml, source) : [];
      if (liveItems.length > 0) {
        return {
          items: liveItems,
          status: {
            id: source.id,
            name: source.name,
            scope: source.scope,
            portalUrl: source.portalUrl,
            status: 'live' as const,
            count: liveItems.length,
          },
        };
      }
      const fallbackItems = CURATED_FALLBACK_HEALTH_ITEMS.filter(
        (item) => item.sourceId === source.id
      );
      return {
        items: fallbackItems,
        status: {
          id: source.id,
          name: source.name,
          scope: source.scope,
          portalUrl: source.portalUrl,
          status: 'fallback' as const,
          count: fallbackItems.length,
        },
      };
    })
  );

  const items: HealthFeedItem[] = [];
  const sources: HealthFeedSourceStatus[] = [];

  for (const res of results) {
    items.push(...res.items);
    sources.push(res.status);
  }

  items.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  return {
    fetchedAt: new Date().toISOString(),
    items,
    sources,
  };
}
