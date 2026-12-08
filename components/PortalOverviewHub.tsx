'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, BookOpen, Compass, Globe2, Languages, ScrollText } from 'lucide-react';
import { EnvironmentReadinessBar } from '@/components/EnvironmentReadinessBar';
import { useVzWorkspace } from '@/components/VzWorkspaceProvider';
import {
  CULTURAL_HERITAGE_CATALOG,
  CULTURAL_STUDIES_CATALOG,
  CULTURE_PILLARS,
  LANGUAGE_FAMILY_CATALOG,
  SCRIPT_SYSTEMS,
} from '@/lib/cultureEngine';
import { formatRelativeTime } from '@/lib/i18n';
import { getModuleRoutesForPortal } from '@/lib/routeMap';
import type {
  EnvironmentReadinessData,
  HealthFeedsPayload,
  PortalService,
} from '@/lib/types';

interface PortalOverviewHubProps {
  portal: PortalService;
  initialEnvironment: EnvironmentReadinessData;
  initialFeeds?: HealthFeedsPayload | null;
}

export function PortalOverviewHub({
  portal,
  initialEnvironment,
  initialFeeds = null,
}: PortalOverviewHubProps) {
  const {
    lang,
    cityId,
    envData,
    envLoading,
    seedEnvironment,
    refreshEnvironment,
    feedsPayload,
    seedFeeds,
    syncRootPortalOverride,
    bmiHistory,
    savedReflections,
    connectors,
    culturePosts,
  } = useVzWorkspace();

  useEffect(() => {
    syncRootPortalOverride(portal);
  }, [portal, syncRootPortalOverride]);

  useEffect(() => {
    seedEnvironment(initialEnvironment);
  }, [initialEnvironment, seedEnvironment]);

  useEffect(() => {
    if (initialFeeds) {
      seedFeeds(initialFeeds);
    }
  }, [initialFeeds, seedFeeds]);

  const activeEnv = envData ?? initialEnvironment;
  const activeFeeds = feedsPayload ?? initialFeeds;
  const moduleRoutes = getModuleRoutesForPortal('culture');

  const connectedCount = connectors.filter((c) => c.connected).length;
  const totalCuratorialNotes = bmiHistory.length + savedReflections.length;
  const featuredStudy = CULTURAL_STUDIES_CATALOG[0];

  return (
    <div className="space-y-10">
      {/* Hero Section (2-column split, items-stretch, Museum Editorial Institutional aesthetic) */}
      <motion.section
        key={portal}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
      >
        <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-2">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-400">
              <span>Ekosistem vz.gay · culture.vz.gay</span>
              <span aria-hidden="true"> · </span>
              <span>
                {lang === 'id'
                  ? 'Portal Edukasi Budaya Global'
                  : 'International Culture Education'}
              </span>
              <span aria-hidden="true"> · </span>
              <span>AES-256-GCM Encrypted</span>
            </p>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-stone-900 dark:text-white leading-[1.12] text-balance">
              {lang === 'id'
                ? 'Menjelajahi Sejarah, Tradisi, Seni, Bahasa, dan Warisan Budaya Dunia dalam Satu Portal Terbuka'
                : 'Exploring World History, Traditions, Arts, Languages, and Cultural Heritage in One Open Portal'}
            </h1>

            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-2xl">
              {lang === 'id'
                ? 'Portal edukasi terbuka seputar sejarah, tradisi, seni, bahasa, dan warisan budaya dari berbagai penjuru dunia. Setiap modul dipisahkan per halaman agar ringan: Atlas Warisan Nusantara & Dunia, Pustaka Kajian Budaya & Sastra, Laboratorium Aksara & Bahasa, Umpan RSS Budaya Resmi, hingga Forum Diskusi Terbuka.'
                : 'Open educational portal exploring history, traditions, arts, languages, and cultural heritage from around the world. Each module runs on its own focused route: Global Heritage Atlas, Cultural Studies & Literary Library, Script & Language Lab, Official Cultural RSS & Encrypted Archive Vault, and Open Cultural Forum.'}
            </p>

            {/* 5 Official Blueprint Pillars Strip (Zero-pill clean text separator format) */}
            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-stone-700 dark:text-stone-300">
              {CULTURE_PILLARS.map((pillar, idx) => (
                <span key={pillar.id} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">
                      ·
                    </span>
                  )}
                  <Link
                    href={`/atlas?pillar=${pillar.id}`}
                    className="hover:text-amber-800 dark:hover:text-amber-400 transition-colors"
                  >
                    <strong className="font-semibold text-stone-900 dark:text-white">
                      {lang === 'id' ? pillar.labelId : pillar.labelEn}
                    </strong>
                  </Link>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/atlas"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors whitespace-nowrap"
            >
              <Compass className="w-4 h-4" />
              <span>
                {lang === 'id' ? 'Jelajahi Atlas Warisan' : 'Explore Heritage Atlas'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/studies"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-100 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              <span>
                {lang === 'id' ? 'Baca Kajian & Esai' : 'Read Cultural Studies'}
              </span>
            </Link>

            <Link
              href="/languages"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-100 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors whitespace-nowrap"
            >
              <Languages className="w-4 h-4" />
              <span>
                {lang === 'id' ? 'Lab Aksara Nusantara' : 'Archipelago Script Lab'}
              </span>
            </Link>
          </div>
        </div>

        {/* Right Hero Column: Curatorial Exhibition Showcase Plate */}
        <div className="lg:col-span-5 rounded-xl border border-stone-200 dark:border-stone-800 bg-gradient-to-br from-[#1C140D] via-[#261A10] to-[#110D09] text-stone-100 p-6 flex flex-col justify-between gap-6 relative overflow-hidden">
          <div className="space-y-3 relative z-10">
            <div className="flex items-center justify-between gap-2 text-xs font-mono text-amber-400">
              <span>ACCESSION · VZC-2026-ID-01</span>
              <span>culture.vz.gay</span>
            </div>

            <div className="pt-1 space-y-1.5">
              <p className="text-xs uppercase tracking-wider text-stone-300 font-medium">
                {lang === 'id'
                  ? 'Pameran Kuratorial Pilihan · Warisan Nusantara & Dunia'
                  : 'Featured Curatorial Plate · Nusantara & World Heritage'}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                {lang === 'id'
                  ? 'Kosmologi Mandala Borobudur, Naskah La Galigo & Jaringan Jalur Rempah'
                  : 'Borobudur Mandala Cosmology, La Galigo Manuscripts & Spice Route Networks'}
              </h2>
            </div>

            {/* Classical Script Exhibition Inscription Box */}
            <div className="p-3.5 rounded-lg bg-black/35 border border-amber-500/25 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-amber-300/90">
                <span>
                  {lang === 'id'
                    ? 'Inskripsi Aksara Jawa (Kakawin Sutasoma)'
                    : 'Javanese Script Inscription (Kakawin Sutasoma)'}
                </span>
                <span>abad ke-14 M</span>
              </div>
              <p className="text-lg sm:text-xl font-semibold tracking-wide text-amber-100">
                ꦨꦶꦤ꧀ꦤꦺꦏ ꦠꦸꦁꦒꦭ꧀ ꦆꦏ ꦠꦤ꧀ ꦲꦤ ꦣꦂꦩ ꦩꦁꦂꦮ
              </p>
              <p className="text-xs text-stone-300 italic">
                &ldquo;Bhinneka Tunggal Ika, tan hana dharma mangrwa&rdquo; — Mpu Tantular
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-300 relative z-10">
            <div>
              <span className="font-mono font-semibold text-amber-400">
                {CULTURAL_HERITAGE_CATALOG.length}
              </span>{' '}
              {lang === 'id' ? 'koleksi kurasi' : 'curated collections'}
              <span aria-hidden="true"> · </span>
              <span className="font-mono font-semibold text-amber-400">
                {CULTURAL_STUDIES_CATALOG.length}
              </span>{' '}
              {lang === 'id' ? 'esai & modul kajian' : 'essays & study modules'}
            </div>
            <Link
              href="/atlas"
              className="inline-flex items-center gap-1 font-semibold text-amber-400 hover:text-amber-300 transition-colors"
            >
              <span>{lang === 'id' ? 'Buka Katalog' : 'Open Catalog'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Full-Width 4-Column KPI Strip */}
      <section
        aria-label={lang === 'id' ? 'Ringkasan Koleksi & Kajian' : 'Collection & Study Metrics'}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Link
          href="/atlas"
          className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 transition-colors hover:border-amber-400 dark:hover:border-amber-700"
        >
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {lang === 'id' ? 'Atlas Warisan Budaya' : 'Cultural Heritage Atlas'}
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-stone-900 dark:text-white tabular-nums">
            {CULTURAL_HERITAGE_CATALOG.length}
          </p>
          <p className="mt-0.5 text-xs text-amber-800 dark:text-amber-400 font-medium">
            {lang === 'id'
              ? `5 kawasan dunia · ${totalCuratorialNotes} catatan lokal`
              : `5 world regions · ${totalCuratorialNotes} local notes`}
          </p>
        </Link>

        <Link
          href="/studies"
          className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 transition-colors hover:border-amber-400 dark:hover:border-amber-700"
        >
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {lang === 'id' ? 'Pustaka Kajian & Modul' : 'Cultural Studies & Modules'}
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-stone-900 dark:text-white tabular-nums">
            {CULTURAL_STUDIES_CATALOG.length}
          </p>
          <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
            {lang === 'id'
              ? 'Esai · Sastra · Modul · Bedah Buku'
              : 'Essays · Poetics · Modules · Reviews'}
          </p>
        </Link>

        <Link
          href="/languages"
          className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 transition-colors hover:border-amber-400 dark:hover:border-amber-700"
        >
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {lang === 'id' ? 'Sistem Aksara & Bahasa' : 'Script & Language Systems'}
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-stone-900 dark:text-white tabular-nums">
            {SCRIPT_SYSTEMS.length} / {LANGUAGE_FAMILY_CATALOG.length}
          </p>
          <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
            {lang === 'id'
              ? 'Transliterasi Jawa, Sunda, Lontara, Bali'
              : 'Javanese, Sundanese, Lontara, Balinese'}
          </p>
        </Link>

        <Link
          href="/feeds"
          className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 transition-colors hover:border-amber-400 dark:hover:border-amber-700"
        >
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {lang === 'id' ? 'Umpan RSS & Konektor Arsip' : 'Cultural RSS & Archive Vault'}
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-amber-800 dark:text-amber-400 tabular-nums">
            {activeFeeds ? activeFeeds.items.length : 5}{' '}
            <span className="text-xs font-normal text-stone-500">
              ({connectedCount}/{connectors.length})
            </span>
          </p>
          <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
            {lang === 'id'
              ? 'Kemendikbud · UNESCO · Smithsonian'
              : 'Kemendikbud · UNESCO · Smithsonian'}
          </p>
        </Link>
      </section>

      {/* Five Core Modules Directory of VZ Culture */}
      <section aria-labelledby="pillars-heading" className="space-y-5">
        <div className="space-y-1.5">
          <h2
            id="pillars-heading"
            className="font-display text-2xl font-bold tracking-tight text-stone-900 dark:text-white"
          >
            {lang === 'id'
              ? 'Lima Ruang Edukasi & Kurasi VZ Culture'
              : 'Five Core Curatorial & Educational Spaces of VZ Culture'}
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-300 max-w-2xl">
            {lang === 'id'
              ? 'Setiap modul disusun pada rutenya masing-masing untuk menjaga pengalaman baca dan eksplorasi tetap fokus, cepat, dan terstruktur.'
              : 'Each module lives on its dedicated route to keep reading, script transliteration, and archival exploration fast and structured.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {moduleRoutes.map((route) => (
            <Link
              key={route.id}
              href={route.path}
              className="group rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 flex flex-col justify-between gap-4 transition-colors hover:border-amber-400 dark:hover:border-amber-700"
            >
              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
                  culture.vz.gay{route.path}
                </p>
                <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  {lang === 'id' ? route.titleId : route.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {lang === 'id' ? route.descId : route.descEn}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-400">
                <span>{lang === 'id' ? 'Buka Modul' : 'Open Module'}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}

          {/* 6th Card: Curatorial Spotlight on Cultural Studies & Book Review Bulletin */}
          {featuredStudy && (
            <Link
              href="/studies"
              className="group rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-900/60 p-5 flex flex-col justify-between gap-4 transition-colors hover:border-amber-400 dark:hover:border-amber-700"
            >
              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
                  <ScrollText className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'id' ? 'Sorotan Kajian Budaya' : 'Featured Cultural Study'} ·{' '}
                    {featuredStudy.readingMinutes} mnt
                  </span>
                </p>
                <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  {lang === 'id' ? featuredStudy.titleId : featuredStudy.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-3">
                  {lang === 'id' ? featuredStudy.abstractId : featuredStudy.abstractEn}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-400">
                <span>{lang === 'id' ? 'Baca Esai Lengkap & Sitasi' : 'Read Full Essay & Cite'}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* Live Heritage Site Microclimate & Conservation Readiness Widget (VZ Green Open-Meteo integration) */}
      <EnvironmentReadinessBar
        portal="culture"
        lang={lang}
        cityId={cityId}
        data={activeEnv}
        loading={envLoading}
        onChangeCity={(nextCity) => refreshEnvironment(nextCity)}
        onRefresh={() => refreshEnvironment(cityId)}
      />

      {/* Official Cultural & Museum RSS Headlines + Local Device Guest Persistence Notice */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section
          aria-labelledby="culture-rss-heading"
          className="lg:col-span-7 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-5"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800">
            <div>
              <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
                culture.vz.gay/feeds · Kemendikbudristek · UNESCO · Smithsonian · Europeana
              </p>
              <h2
                id="culture-rss-heading"
                className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-white"
              >
                {lang === 'id'
                  ? 'Buletin RSS Budaya & Museum Resmi Terbaru'
                  : 'Latest Official Cultural & Museum RSS Bulletins'}
              </h2>
            </div>
            <Link
              href="/feeds"
              className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 dark:text-amber-400 hover:underline whitespace-nowrap"
            >
              <span>{lang === 'id' ? 'Semua RSS & Brankas Arsip' : 'All RSS & Archive Vault'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {activeFeeds && activeFeeds.items.length > 0 ? (
            <div className="divide-y divide-stone-100 dark:divide-stone-800">
              {activeFeeds.items.slice(0, 3).map((item) => (
                <article
                  key={item.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-1">
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      <span className="font-semibold text-stone-700 dark:text-stone-300">
                        {item.sourceName}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{formatRelativeTime(item.publishedAt, lang)}</span>
                    </p>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-stone-900 dark:text-white hover:text-amber-800 dark:hover:text-amber-400 inline-flex items-center gap-1"
                    >
                      <span>{item.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-sm text-stone-500 dark:text-stone-400">
              {lang === 'id'
                ? 'Buka halaman RSS & Arsip untuk memuat buletin kebudayaan resmi dari Kemendikbudristek, UNESCO, Smithsonian, dan Europeana.'
                : 'Open the RSS & Archives page to browse official cultural bulletins from Kemendikbudristek, UNESCO, Smithsonian, and Europeana.'}
            </p>
          )}
        </section>

        <section
          aria-labelledby="culture-guest-sync-heading"
          className="lg:col-span-5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 flex flex-col justify-between gap-5"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5" />
              <span>culture.vz.gay/atlas · culture.vz.gay/community</span>
            </p>
            <h2
              id="culture-guest-sync-heading"
              className="font-display text-xl font-bold text-stone-900 dark:text-white"
            >
              {lang === 'id'
                ? 'Catat Kurasi Lokal sebagai Tamu, Sinkronkan dengan Akun vz.gay'
                : 'Save Curatorial Notes Locally as a Guest, Bind Anytime with vz.gay'}
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              {lang === 'id'
                ? 'Catatan lapangan kuratorial dan sitasi kajian Anda tersimpan aman di penyimpanan lokal perangkat dan otomatis tertaut saat login akun Auth0 vz.gay. Masuk untuk berdiskusi di Forum Budaya terbuka atau mengelola brankas kredensial API museum terenkripsi AES-256-GCM.'
                : 'Your curatorial field notes and study citations are saved in local device storage and automatically bind upon signing in with your vz.gay Auth0 account. Sign in to post in the open Cultural Forum or manage your AES-256-GCM encrypted museum API vault.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100 dark:border-stone-800">
            <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
              {culturePosts.length}{' '}
              {lang === 'id' ? 'diskusi publik aktif' : 'active public discussions'}
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/atlas"
                className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors whitespace-nowrap"
              >
                {lang === 'id' ? 'Catat di Atlas' : 'Log Field Note'}
              </Link>
              <Link
                href="/community"
                className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-100 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors whitespace-nowrap"
              >
                {lang === 'id' ? 'Forum Budaya' : 'Cultural Forum'}
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* VZ Edu & Literasi Ecosystem Synergy Strip (Reflecting latest vz.gay commit 33f7edb: 63 services, VZ Library 5-DB cluster, VZ Journal OJS 3.6, VZ Unify Sundanese Tiers) */}
      <section
        aria-labelledby="vzedu-synergy-heading"
        className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800">
          <div>
            <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
              {lang === 'id'
                ? 'Payung Edukasi & Literasi VZ Edu (vz.gay/#edu · 63 Layanan Ekosistem)'
                : 'VZ Edu & Literacy Umbrella (vz.gay/#edu · 63 Ecosystem Services)'}
            </p>
            <h2
              id="vzedu-synergy-heading"
              className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-white"
            >
              {lang === 'id'
                ? 'Sinergi VZ Culture dengan VZ Library, VZ Books, VZ Journal & VZ Unify'
                : 'VZ Culture Synergy Across VZ Library, VZ Books, VZ Journal & VZ Unify'}
            </h2>
          </div>
          <a
            href="https://vz.gay/#edu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 dark:text-amber-400 hover:underline whitespace-nowrap"
          >
            <span>{lang === 'id' ? 'Direktori VZ Edu di vz.gay' : 'VZ Edu Directory on vz.gay'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
          <a
            href="https://library.vz.gay"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-stone-200/80 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-950/60 hover:border-amber-400 dark:hover:border-amber-700 transition-colors space-y-1.5"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-amber-800 dark:text-amber-400">
              <span>library.vz.gay · Live</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <p className="font-display text-sm font-bold text-stone-900 dark:text-white">
              VZ Library & VZ Books
            </p>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              {lang === 'id'
                ? 'Master Hub perpustakaan digital 5-Database D1 (books.vz.gay, comic.vz.gay, manga.vz.gay, science.vz.gay) untuk literatur sejarah & naskah.'
                : '5-Database D1 digital library master hub (books.vz.gay, comic.vz.gay, manga.vz.gay, science.vz.gay) for historical literature & manuscripts.'}
            </p>
          </a>

          <a
            href="https://journal.vz.gay"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-stone-200/80 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-950/60 hover:border-amber-400 dark:hover:border-amber-700 transition-colors space-y-1.5"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-amber-800 dark:text-amber-400">
              <span>journal.vz.gay · Live</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <p className="font-display text-sm font-bold text-stone-900 dark:text-white">
              VZ Journal (Open DOI & OJS 3.6)
            </p>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              {lang === 'id'
                ? 'Penerbitan jurnal ilmiah humaniora & kebudayaan hybrid serverless dengan Open DOI, matriks sitasi, serta mesin OJS 3.6.'
                : 'Hybrid serverless scholarly humanities & cultural journal publishing with Open DOI, citation matrix, and OJS 3.6 engine.'}
            </p>
          </a>

          <a
            href="https://science.vz.gay"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-stone-200/80 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-950/60 hover:border-amber-400 dark:hover:border-amber-700 transition-colors space-y-1.5"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-amber-800 dark:text-amber-400">
              <span>science.vz.gay · Live</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <p className="font-display text-sm font-bold text-stone-900 dark:text-white">
              VZ Science & Knowledge
            </p>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              {lang === 'id'
                ? 'Pusat monograf riset, dataset terbuka CSV/XLSX, dan Kelas Kepenulisan (alias knowledge.vz.gay) di bawah payung VZ Edu.'
                : 'Research monographs, open CSV/XLSX datasets, and Writing Classes (knowledge.vz.gay alias) under the VZ Edu umbrella.'}
            </p>
          </a>

          <a
            href="https://vz.gay/unify"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-stone-200/80 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-950/60 hover:border-amber-400 dark:hover:border-amber-700 transition-colors space-y-1.5"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-amber-800 dark:text-amber-400">
              <span>vz.gay/unify · Filosofi Sunda</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <p className="font-display text-sm font-bold text-stone-900 dark:text-white">
              VZ Unify (Tier Bahasa Sunda)
            </p>
            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
              {lang === 'id'
                ? 'Pelestarian kosa kata daerah pada ekosistem teknologi: tier VZ Haratis, Leutik Teuing, Leutik, Sedeng, Badag, hingga Badag Pisan.'
                : 'Regional language preservation in tech: Sundanese tiers VZ Haratis, Leutik Teuing, Leutik, Sedeng, Badag, and Badag Pisan.'}
            </p>
          </a>
        </div>
      </section>
    </div>
  );
}
