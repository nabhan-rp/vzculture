'use client';

import { useState } from 'react';
import { ArrowUpRight, Bookmark, RefreshCw, Search } from 'lucide-react';
import { formatRelativeTime } from '@/lib/i18n';
import type {
  HealthFeedScope,
  HealthFeedsPayload,
  Language,
} from '@/lib/types';

interface HealthRssPanelProps {
  lang: Language;
  payload: HealthFeedsPayload;
  loading: boolean;
  savedIds: string[];
  onRefresh: () => void;
  onToggleSave: (id: string) => void;
}

export function HealthRssPanel({
  lang,
  payload,
  loading,
  savedIds,
  onRefresh,
  onToggleSave,
}: HealthRssPanelProps) {
  const [scope, setScope] = useState<'all' | 'saved' | HealthFeedScope>('all');
  const [query, setQuery] = useState('');

  const liveSourcesCount = payload.sources.filter((s) => s.status === 'live').length;

  const filteredItems = payload.items.filter((item) => {
    const matchScope =
      scope === 'all'
        ? true
        : scope === 'saved'
          ? savedIds.includes(item.id)
          : item.scope === scope;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.sourceName.toLowerCase().includes(q);
    return matchScope && matchQuery;
  });

  return (
    <section
      id="health-rss-section"
      aria-labelledby="health-rss-heading"
      className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 sm:p-6 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-100 dark:border-stone-800">
        <div>
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
            {lang === 'id'
              ? 'Agregasi RSS Budaya Resmi Anti-SSRF · Kemendikbudristek, UNESCO, Smithsonian & Europeana'
              : 'SSRF-Safe Official Cultural RSS Aggregator · Kemendikbudristek, UNESCO, Smithsonian & Europeana'}
            <span aria-hidden="true"> · </span>
            <span className="font-mono tabular-nums">
              {liveSourcesCount}/{payload.sources.length}{' '}
              {lang === 'id' ? 'kanal langsung' : 'live feeds'}
            </span>
          </p>
          <h2
            id="health-rss-heading"
            className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-white"
          >
            {lang === 'id'
              ? 'Portal Buletin RSS Kebudayaan, Sejarah & Museum Resmi'
              : 'Official Cultural, Historical & Museum RSS Bulletins'}
          </h2>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>{lang === 'id' ? 'Muat Ulang RSS' : 'Refresh RSS'}</span>
        </button>
      </div>

      {/* Controls: Search + Scope Filter */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <label htmlFor="rss-search" className="sr-only">
            {lang === 'id' ? 'Cari buletin kebudayaan resmi' : 'Search official cultural bulletins'}
          </label>
          <input
            id="rss-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'id'
                ? 'Cari buletin Kemendikbud, UNESCO, naskah kuno, arkeologi, atau museum...'
                : 'Search Kemendikbud, UNESCO, manuscripts, archaeology, or museum bulletins...'
            }
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-white"
          />
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-100 dark:bg-stone-800 overflow-x-auto">
          {[
            { id: 'all', idLabel: 'Semua', enLabel: 'All' },
            { id: 'national_gov', idLabel: 'Kemendikbud & Nasional', enLabel: 'National Culture' },
            { id: 'global_authority', idLabel: 'UNESCO World Heritage', enLabel: 'UNESCO Heritage' },
            { id: 'medical_research', idLabel: 'Smithsonian & Europeana', enLabel: 'Museums & Archives' },
            {
              id: 'saved',
              idLabel: `Tersimpan (${savedIds.length})`,
              enLabel: `Saved (${savedIds.length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScope(tab.id as typeof scope)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                scope === tab.id
                  ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              {lang === 'id' ? tab.idLabel : tab.enLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Feed */}
      {filteredItems.length === 0 ? (
        <div className="py-10 text-center rounded-lg border border-dashed border-stone-200 dark:border-stone-800">
          <p className="text-sm text-stone-600 dark:text-stone-400">
            {scope === 'saved'
              ? lang === 'id'
                ? 'Belum ada buletin budaya yang disimpan ke daftar bacaan.'
                : 'No cultural bulletins saved to your reading list yet.'
              : lang === 'id'
                ? 'Tidak ditemukan buletin kebudayaan yang sesuai.'
                : 'No matching cultural bulletins found.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredItems.slice(0, 10).map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="p-4 rounded-lg border border-stone-200 dark:border-stone-800 flex flex-col justify-between gap-3 hover:border-amber-400 dark:hover:border-amber-700 transition-colors"
              >
                <div className="space-y-2">
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    <span className="font-medium text-amber-800 dark:text-amber-400">
                      {item.category}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{formatRelativeTime(item.publishedAt, lang)}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="truncate">{item.sourceName}</span>
                  </p>
                  <h3 className="font-display text-base font-semibold text-stone-900 dark:text-white leading-snug">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-amber-800 dark:hover:text-amber-400 transition-colors"
                    >
                      {item.title}
                    </a>
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between gap-3">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 dark:text-amber-400 hover:underline"
                  >
                    <span>{lang === 'id' ? 'Baca di Sumber Resmi' : 'Read Official Source'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onToggleSave(item.id)}
                    aria-label={`${isSaved ? 'Remove bookmark' : 'Save article'}: ${item.title}`}
                    className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer ${
                      isSaved
                        ? 'text-amber-800 dark:text-amber-400'
                        : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    <span>
                      {isSaved
                        ? lang === 'id'
                          ? 'Tersimpan'
                          : 'Saved'
                        : lang === 'id'
                          ? 'Simpan'
                          : 'Save'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Source Transparency Strip */}
      <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-500 dark:text-stone-400">
        <span className="font-medium text-stone-700 dark:text-stone-300">
          {lang === 'id' ? 'Sumber Lembaga Terverifikasi:' : 'Verified Institutional Sources:'}
        </span>
        {payload.sources.map((src) => (
          <a
            key={src.id}
            href={src.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-stone-900 dark:hover:text-white underline decoration-stone-300 dark:decoration-stone-700"
          >
            {src.name} ({src.count})
          </a>
        ))}
      </div>
    </section>
  );
}
