'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  Cpu,
  FileCode2,
  GitBranch,
  Globe,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useVzWorkspace } from '@/components/VzWorkspaceProvider';
import {
  CHANGELOG_RELEASES,
  CURRENT_DEV_VERSION,
  filterChangelogReleases,
  type ChangelogCategory,
} from '@/lib/changelogData';

export function ChangelogPageClient() {
  const { portal, lang, getHomeHref } = useVzWorkspace();
  const [selectedCategory, setSelectedCategory] = useState<ChangelogCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReleases = useMemo(
    () => filterChangelogReleases(CHANGELOG_RELEASES, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const activeAccentBtn = 'bg-amber-700 text-white border-amber-700';

  const categories: Array<{
    key: ChangelogCategory | 'all';
    labelId: string;
    labelEn: string;
  }> = [
    { key: 'all', labelId: 'Semua Perubahan', labelEn: 'All Changes' },
    { key: 'feature', labelId: 'Fitur & UI Budaya', labelEn: 'Cultural Features & UI' },
    { key: 'security', labelId: 'Keamanan SSO & JWKS', labelEn: 'SSO & JWKS Security' },
    { key: 'seo_ai', labelId: 'SEO, OG & AI Crawler', labelEn: 'SEO, OG & AI Crawler' },
    { key: 'edge_d1', labelId: 'Cloudflare Edge & D1', labelEn: 'Cloudflare Edge & D1' },
  ];

  const getCategoryMeta = (cat: ChangelogCategory) => {
    switch (cat) {
      case 'security':
        return {
          icon: ShieldCheck,
          labelId: 'KEAMANAN SSO',
          labelEn: 'SSO SECURITY',
          colorClass:
            'text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800/70',
        };
      case 'seo_ai':
        return {
          icon: Globe,
          labelId: 'SEO & AI CRAWLER',
          labelEn: 'SEO & AI CRAWLER',
          colorClass:
            'text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800/70',
        };
      case 'edge_d1':
        return {
          icon: Cpu,
          labelId: 'EDGE & D1 CULTURE',
          labelEn: 'EDGE & D1 CULTURE',
          colorClass:
            'text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/50 border-purple-200 dark:border-purple-800/70',
        };
      default:
        return {
          icon: Sparkles,
          labelId: 'FITUR KURATORIAL',
          labelEn: 'CURATORIAL FEATURE',
          colorClass:
            'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/70',
        };
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Breadcrumb & Header */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/90 p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={getHomeHref(portal)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'Kembali ke Beranda' : 'Back to Overview'}</span>
          </Link>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/80 font-mono text-xs font-semibold text-stone-800 dark:text-stone-200">
            <GitBranch className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
            <span>{CURRENT_DEV_VERSION}</span>
            <span className="text-stone-400">·</span>
            <span>culture.vz.gay</span>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-white">
            {lang === 'id'
              ? 'Riwayat Versi & Changelog Pengembangan VZ Culture'
              : 'VZ Culture Development Release History & Changelog'}
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
            {lang === 'id'
              ? 'Dokumentasi kronologis pengembangan VZ Culture (culture.vz.gay) — Portal Edukasi Budaya Global, penguatan keamanan SSO Auth0 JWKS, brankas konektor museum terenkripsi AES-256-GCM, serta indeks SEO & AI crawler.'
              : 'Chronological release log covering VZ Culture (culture.vz.gay) — International Culture Education Portal, Auth0 JWKS SSO security hardening, AES-256-GCM encrypted museum archive connectors, and SEO & AI crawler indexing.'}
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="pt-2 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div
            role="group"
            aria-label={lang === 'id' ? 'Filter kategori changelog' : 'Filter changelog category'}
            className="flex flex-wrap items-center gap-1.5"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? activeAccentBtn
                      : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  {lang === 'id' ? cat.labelId : cat.labelEn}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'id'
                  ? 'Cari versi, Aksara, JWKS, OpenGraph, D1...'
                  : 'Search version, Script, JWKS, OG, D1...'
              }
              aria-label={lang === 'id' ? 'Cari catatan rilis' : 'Search release notes'}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-700/40"
            />
          </div>
        </div>
      </div>

      {/* Release Cards */}
      {filteredReleases.length === 0 ? (
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-stone-800 dark:text-stone-200">
            {lang === 'id'
              ? 'Tidak ada catatan perubahan yang cocok dengan filter Anda.'
              : 'No changelog entries match your current filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="text-xs font-semibold text-amber-800 dark:text-amber-400 hover:underline cursor-pointer"
          >
            {lang === 'id' ? 'Reset pencarian & filter' : 'Reset search & filter'}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredReleases.map((release, idx) => {
            const isLatest = release.version === CURRENT_DEV_VERSION && idx === 0;
            return (
              <section
                key={release.version}
                aria-labelledby={`release-${release.version}`}
                className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/90 overflow-hidden"
              >
                {/* Release Header */}
                <div className="px-6 py-5 border-b border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-950/50 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      id={`release-${release.version}`}
                      className="font-mono text-base font-bold text-stone-900 dark:text-white"
                    >
                      {release.version}
                    </span>
                    {isLatest && (
                      <span className="px-2 py-0.5 text-[11px] font-mono font-semibold rounded-md bg-amber-700 text-white">
                        {lang === 'id' ? 'VERSI AKTIF' : 'CURRENT DEV'}
                      </span>
                    )}
                    <span className="px-2 py-0.5 text-[11px] font-mono rounded-md border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300">
                      channel: {release.channel}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <time dateTime={release.dateIso}>
                      {lang === 'id' ? release.dateDisplayId : release.dateDisplayEn}
                    </time>
                  </div>
                </div>

                {/* Release Summary & Items */}
                <div className="p-6 space-y-5">
                  <div className="space-y-1.5">
                    <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                      {lang === 'id' ? release.headlineId : release.headlineEn}
                    </h2>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                      {lang === 'id' ? release.summaryId : release.summaryEn}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {release.items.map((item) => {
                      const meta = getCategoryMeta(item.category);
                      const Icon = meta.icon;
                      return (
                        <div
                          key={item.id}
                          className="p-4 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-950/40 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[11px] font-mono font-semibold ${meta.colorClass}`}
                            >
                              <Icon className="w-3 h-3" />
                              <span>{lang === 'id' ? meta.labelId : meta.labelEn}</span>
                            </span>
                            <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                              culture.vz.gay
                            </span>
                          </div>
                          <h3 className="text-sm font-semibold text-stone-900 dark:text-white">
                            {lang === 'id' ? item.titleId : item.titleEn}
                          </h3>
                          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                            {lang === 'id' ? item.detailId : item.detailEn}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Machine-Readable & AI Crawler Discovery Reference Box */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/90 p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-white">
          <FileCode2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
          <span>
            {lang === 'id'
              ? 'Endpoint Indeks Mesin Pencari, OpenGraph & AI Crawler'
              : 'Search Engine, OpenGraph & AI Crawler Discovery Endpoints'}
          </span>
        </div>
        <p className="text-xs text-stone-600 dark:text-stone-400">
          {lang === 'id'
            ? 'Seluruh dokumen di bawah ini melayani domain utama culture.vz.gay:'
            : 'All machine-readable documents below serve the primary domain culture.vz.gay:'}
        </p>
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {[
            { href: '/llms.txt', label: '/llms.txt' },
            { href: '/llms-full.txt', label: '/llms-full.txt' },
            { href: '/llvm.txt', label: '/llvm.txt' },
            { href: '/llvm-full.txt', label: '/llvm-full.txt' },
            { href: '/humans.txt', label: '/humans.txt' },
            { href: '/robots.txt', label: '/robots.txt' },
            { href: '/sitemap.xml', label: '/sitemap.xml' },
            { href: `/api/og?portal=culture&page=changelog`, label: '/api/og (1200×630)' },
            { href: `/api/icon?portal=culture`, label: '/api/icon (SVG)' },
          ].map((endpoint) => (
            <a
              key={endpoint.href}
              href={endpoint.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-600 transition-colors"
            >
              {endpoint.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
