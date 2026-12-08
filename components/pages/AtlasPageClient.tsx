'use client';

import { useMemo, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Compass,
  Copy,
  Database,
  Globe2,
  MapPin,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { PageHeaderStrip } from '@/components/PageHeaderStrip';
import { useVzWorkspace } from '@/components/VzWorkspaceProvider';
import {
  CULTURAL_HERITAGE_CATALOG,
  CULTURE_PILLARS,
  WORLD_REGIONS,
  filterCulturalHeritage,
} from '@/lib/cultureEngine';
import type {
  CulturePillar,
  CulturalHeritageEntry,
  UnescoDesignation,
  WorldRegionId,
} from '@/lib/types';

function formatUnescoStatus(status: UnescoDesignation, lang: 'id' | 'en', year?: number): string {
  const suffix = year ? ` (${year})` : '';
  switch (status) {
    case 'intangible_heritage':
      return (lang === 'id' ? 'Warisan Budaya Takbenda UNESCO' : 'UNESCO Intangible Heritage') + suffix;
    case 'world_heritage_site':
      return (lang === 'id' ? 'Situs Warisan Dunia UNESCO' : 'UNESCO World Heritage Site') + suffix;
    case 'memory_of_the_world':
      return (lang === 'id' ? 'Ingatan Kolektif Dunia (MoW)' : 'Memory of the World (MoW)') + suffix;
    case 'living_tradition':
      return (lang === 'id' ? 'Tradisi Hidup Komunitas' : 'Living Community Tradition') + suffix;
  }
}

export function AtlasPageClient() {
  const { lang, bmiHistory, migratedBmiCount, addBmiLog, deleteBmiLog } = useVzWorkspace();

  const [selectedPillar, setSelectedPillar] = useState<CulturePillar | 'all'>('all');
  const [selectedRegion, setSelectedRegion] = useState<WorldRegionId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [pageSize, setPageSize] = useState<3 | 6 | 9 | 'all'>(6);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeEntryId, setActiveEntryId] = useState<string>(CULTURAL_HERITAGE_CATALOG[0]?.id ?? '');
  const [noteInput, setNoteInput] = useState('');
  const [copiedAccession, setCopiedAccession] = useState<string | null>(null);

  const filteredEntries = useMemo(
    () =>
      filterCulturalHeritage(CULTURAL_HERITAGE_CATALOG, {
        pillar: selectedPillar,
        region: selectedRegion,
        query: searchQuery,
      }),
    [selectedPillar, selectedRegion, searchQuery]
  );

  const totalCount = filteredEntries.length;
  const effectivePageSize = pageSize === 'all' ? Math.max(1, totalCount) : pageSize;
  const totalPages =
    pageSize === 'all' ? 1 : Math.max(1, Math.ceil(totalCount / effectivePageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = pageSize === 'all' ? 0 : (safePage - 1) * effectivePageSize;
  const paginatedEntries =
    pageSize === 'all'
      ? filteredEntries
      : filteredEntries.slice(startIndex, startIndex + effectivePageSize);
  const rangeStart = totalCount === 0 ? 0 : startIndex + 1;
  const rangeEnd =
    pageSize === 'all' ? totalCount : Math.min(totalCount, startIndex + effectivePageSize);

  const activeEntry: CulturalHeritageEntry = useMemo(() => {
    return (
      filteredEntries.find((item) => item.id === activeEntryId) ??
      paginatedEntries[0] ??
      filteredEntries[0] ??
      CULTURAL_HERITAGE_CATALOG[0]
    );
  }, [filteredEntries, paginatedEntries, activeEntryId]);

  const handleSaveFieldNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = noteInput.trim();
    if (!cleaned || !activeEntry) return;

    addBmiLog({
      id: `vzc-note-${Date.now()}`,
      recordedAt: new Date().toISOString().slice(0, 10),
      weightKg: 65,
      heightCm: 170,
      bmi: 22.5,
      standard: 'asia_pacific',
      category: 'normal',
      note: cleaned,
      heritageTitle: `${activeEntry.accessionCode} · ${lang === 'id' ? activeEntry.titleId : activeEntry.titleEn}`,
      pillar: activeEntry.pillar,
      region: activeEntry.region,
    });
    setNoteInput('');
  };

  const handleCopyCitation = async (entry: CulturalHeritageEntry) => {
    const title = lang === 'id' ? entry.titleId : entry.titleEn;
    const origin = lang === 'id' ? entry.countryOrOriginId : entry.countryOrOriginEn;
    const text = `${title} [${entry.accessionCode}] (${origin}, ${entry.eraOrCentury}). VZ Culture — Portal Edukasi Budaya Global (https://culture.vz.gay/atlas).`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAccession(entry.accessionCode);
      setTimeout(() => setCopiedAccession(null), 2000);
    } catch {
      // ignore clipboard error
    }
  };

  return (
    <div className="space-y-8">
      <PageHeaderStrip
        portal="culture"
        routePath="/atlas"
        breadcrumbLabel={lang === 'id' ? 'Atlas Warisan Budaya' : 'Cultural Heritage Atlas'}
        title={
          lang === 'id'
            ? 'Atlas Warisan Budaya Nusantara & Dunia'
            : 'Nusantara & World Cultural Heritage Atlas'
        }
        description={
          lang === 'id'
            ? 'Direktori kuratorial seputar sejarah, tradisi, seni, bahasa, dan situs warisan budaya lintas benua. Terbuka untuk mencatat kurasi lapangan di penyimpanan lokal perangkat (otomatis tertaut saat masuk akun vz.gay).'
            : 'Curatorial directory covering history, traditions, arts, languages, and heritage sites across continents. Open to guests for saving local device field notes (automatically bound upon vz.gay account sign-in).'
        }
      />

      {/* Filter Bar: 5 Official Blueprint Pillars + 5 World Regions + Search + Per Page All Switcher */}
      <section
        aria-label={lang === 'id' ? 'Saring Koleksi Atlas' : 'Filter Atlas Collection'}
        className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Search Input */}
          <div className="lg:col-span-5 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={
                lang === 'id'
                  ? 'Cari koleksi (misal: Borobudur, Wayang, La Galigo, Al-Qarawiyyin)...'
                  : 'Search collection (e.g. Borobudur, Wayang, La Galigo, Al-Qarawiyyin)...'
              }
              className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-700/30"
            />
          </div>

          {/* World Region Selector */}
          <div className="lg:col-span-4 flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-stone-400 shrink-0" />
            <select
              aria-label={lang === 'id' ? 'Pilih Kawasan Dunia' : 'Select World Region'}
              value={selectedRegion}
              onChange={(e) => {
                setSelectedRegion(e.target.value as WorldRegionId | 'all');
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-700/30"
            >
              <option value="all">
                {lang === 'id' ? 'Semua Kawasan Dunia (5 Kawasan)' : 'All World Regions (5 Regions)'}
              </option>
              {WORLD_REGIONS.map((reg) => (
                <option key={reg.id} value={reg.id}>
                  {lang === 'id' ? reg.labelId : reg.labelEn}
                </option>
              ))}
            </select>
          </div>

          {/* Page Size Switcher (3 / 6 / 9 / All — matching vz.gay commit c3c71b2) */}
          <div className="lg:col-span-3 flex flex-wrap items-center lg:justify-end gap-2">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-stone-100 dark:bg-stone-950 border border-stone-200/80 dark:border-stone-800 text-xs">
              <span className="px-2 text-stone-500 dark:text-stone-400">
                {lang === 'id' ? 'Per halaman:' : 'Per page:'}
              </span>
              {([3, 6, 9, 'all'] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setPageSize(size);
                    setCurrentPage(1);
                  }}
                  className={`px-2 py-1 rounded-md font-mono font-semibold transition-colors cursor-pointer ${
                    pageSize === size
                      ? 'bg-amber-700 text-white'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {size === 'all' ? 'All' : size}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 5 Blueprint Pillar Tabs + Count Summary */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100 dark:border-stone-800">
          <div
            role="tablist"
            aria-label={lang === 'id' ? 'Lima Pilar Budaya' : 'Five Cultural Pillars'}
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedPillar === 'all'}
              onClick={() => {
                setSelectedPillar('all');
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                selectedPillar === 'all'
                  ? 'bg-amber-700 text-white'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
              }`}
            >
              {lang === 'id' ? 'Semua Pilar (5)' : 'All Pillars (5)'}
            </button>
            {CULTURE_PILLARS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={selectedPillar === p.id}
                onClick={() => {
                  setSelectedPillar(p.id);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedPillar === p.id
                    ? 'bg-amber-700 text-white'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                }`}
              >
                {lang === 'id' ? p.labelId : p.labelEn}
              </button>
            ))}
          </div>

          <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
            {lang === 'id'
              ? `Menampilkan ${rangeStart}–${rangeEnd} dari ${totalCount} entri · Halaman ${safePage} / ${totalPages}`
              : `Showing ${rangeStart}–${rangeEnd} of ${totalCount} entries · Page ${safePage} / ${totalPages}`}
          </div>
        </div>
      </section>

      {/* Main Split View: Left Catalog Grid (7 cols) + Right Curatorial Reader & Local Note Logger (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Curated Heritage Entries */}
        <div className="lg:col-span-7 space-y-4">
          {paginatedEntries.map((entry) => {
            const isSelected = activeEntry?.id === entry.id;
            const pillarSpec = CULTURE_PILLARS.find((p) => p.id === entry.pillar);
            return (
              <article
                key={entry.id}
                onClick={() => setActiveEntryId(entry.id)}
                className={`rounded-xl border p-5 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-amber-600 dark:border-amber-500 bg-amber-50/35 dark:bg-amber-950/20'
                    : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-amber-400 dark:hover:border-amber-700'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono font-semibold text-amber-800 dark:text-amber-400">
                      {entry.accessionCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-stone-700 dark:text-stone-300">
                      {pillarSpec
                        ? lang === 'id'
                          ? pillarSpec.labelId
                          : pillarSpec.labelEn
                        : entry.pillar}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {lang === 'id' ? entry.countryOrOriginId : entry.countryOrOriginEn}
                    </span>
                  </div>
                  <span className="font-mono text-[11px]">{entry.eraOrCentury}</span>
                </div>

                <h2 className="mt-2 font-display text-lg font-bold text-stone-900 dark:text-white">
                  {lang === 'id' ? entry.titleId : entry.titleEn}
                </h2>
                <p className="text-xs font-medium text-amber-800 dark:text-amber-400 mt-0.5">
                  {lang === 'id' ? entry.subtitleId : entry.subtitleEn}
                </p>

                <p className="mt-2.5 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {lang === 'id' ? entry.summaryId : entry.summaryEn}
                </p>

                <div className="mt-3.5 pt-3 border-t border-stone-100 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                  <span>
                    {formatUnescoStatus(entry.unescoStatus, lang, entry.unescoYear)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                    <MapPin className="w-3 h-3 text-amber-700 dark:text-amber-400" />
                    {entry.coordinates.placeLabel}
                  </span>
                </div>
              </article>
            );
          })}

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 disabled:opacity-40 cursor-pointer"
                >
                  {lang === 'id' ? 'Sebelumnya' : 'Prev'}
                </button>
                <span className="font-mono text-xs text-stone-600 dark:text-stone-400">
                  {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 disabled:opacity-40 cursor-pointer"
                >
                  {lang === 'id' ? 'Berikutnya' : 'Next'}
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPageSize('all');
                  setCurrentPage(1);
                }}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-stone-100 dark:bg-stone-800 text-amber-800 dark:text-amber-400 hover:bg-stone-200 dark:hover:bg-stone-700 cursor-pointer"
              >
                {lang === 'id' ? 'Tampilkan Semua (All)' : 'View All Entries (All)'}
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Curatorial Deep-Dive Plate + Local Device Field Note Logger */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-20">
          {activeEntry && (
            <section
              aria-label={lang === 'id' ? 'Lembar Kuratorial Lengkap' : 'Full Curatorial Sheet'}
              className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800">
                <div>
                  <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
                    {activeEntry.accessionCode} · {activeEntry.eraOrCentury}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-white">
                    {lang === 'id' ? activeEntry.titleId : activeEntry.titleEn}
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {lang === 'id'
                      ? activeEntry.countryOrOriginId
                      : activeEntry.countryOrOriginEn}{' '}
                    · {formatUnescoStatus(activeEntry.unescoStatus, lang, activeEntry.unescoYear)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopyCitation(activeEntry)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 cursor-pointer shrink-0"
                >
                  {copiedAccession === activeEntry.accessionCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{lang === 'id' ? 'Tersalin' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{lang === 'id' ? 'Salin Sitasi' : 'Copy Citation'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Curatorial Essay Paragraphs */}
              <div className="space-y-3 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {(lang === 'id'
                  ? activeEntry.curatorialEssayId
                  : activeEntry.curatorialEssayEn
                ).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Key Elements */}
              <div className="pt-3 border-t border-stone-100 dark:border-stone-800 space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  {lang === 'id' ? 'Unsur & Struktur Utama' : 'Key Curatorial Elements'}
                </h3>
                <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
                  {(lang === 'id' ? activeEntry.keyElementsId : activeEntry.keyElementsEn).map(
                    (el) => (
                      <li key={el} className="flex items-center gap-2">
                        <Compass className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
                        <span>{el}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </section>
          )}

          {/* Local Device Curatorial Field Note Logger (Open to Guests -> Auto-binds on Auth0 Login) */}
          <section
            aria-labelledby="field-note-heading"
            className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="field-note-heading"
                  className="font-display text-base font-bold text-stone-900 dark:text-white flex items-center gap-2"
                >
                  <BookmarkPlus className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  <span>
                    {lang === 'id'
                      ? 'Catatan Kurasi & Lapangan Lokal'
                      : 'Local Curatorial Field Notes'}
                  </span>
                </h2>
                <span className="font-mono text-xs text-amber-800 dark:text-amber-400">
                  {bmiHistory.length} {lang === 'id' ? 'catatan' : 'notes'}
                </span>
              </div>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                {lang === 'id'
                  ? 'Terbuka untuk pengunjung tamu tanpa login. Catatan Anda disimpan di penyimpanan lokal perangkat dan otomatis ditautkan ke akun Auth0 vz.gay saat Anda masuk.'
                  : 'Open to guests without sign-in. Notes are saved in your local device storage and automatically bound to your vz.gay Auth0 account upon sign-in.'}
              </p>
            </div>

            {migratedBmiCount > 0 && (
              <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300">
                <Database className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'id'
                    ? `${migratedBmiCount} catatan tamu lokal perangkat telah ditautkan ke akun Anda.`
                    : `${migratedBmiCount} local guest note(s) bound to your account.`}
                </span>
              </div>
            )}

            <form onSubmit={handleSaveFieldNote} className="space-y-3">
              <div>
                <label
                  htmlFor="curatorial-note-input"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1"
                >
                  {lang === 'id'
                    ? `Refleksi atau catatan lapangan untuk ${activeEntry?.accessionCode ?? ''}`
                    : `Reflection or field note for ${activeEntry?.accessionCode ?? ''}`}
                </label>
                <textarea
                  id="curatorial-note-input"
                  rows={3}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder={
                    lang === 'id'
                      ? 'Tulis pengamatan arsitektur, perbandingan tradisi, atau rujukan literatur...'
                      : 'Write architectural observations, comparative traditions, or literature notes...'
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-700/30"
                />
              </div>

              <button
                type="submit"
                disabled={!noteInput.trim()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {lang === 'id'
                    ? 'Simpan Catatan di Perangkat Lokal'
                    : 'Save Note to Local Device Storage'}
                </span>
              </button>
            </form>

            {bmiHistory.length > 0 && (
              <div className="pt-3 border-t border-stone-100 dark:border-stone-800 space-y-2.5">
                <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                  {lang === 'id' ? 'Riwayat Catatan Tersimpan' : 'Saved Curatorial Notes'}
                </p>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {bmiHistory.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/70 border border-stone-200/80 dark:border-stone-800 flex items-start justify-between gap-2 text-xs"
                    >
                      <div className="space-y-1">
                        <p className="font-mono font-semibold text-amber-800 dark:text-amber-400">
                          {item.heritageTitle || 'VZC-NOTE'} · {item.recordedAt}
                        </p>
                        <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
                          {item.note || `${item.bmi} (${item.category})`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteBmiLog(item.id)}
                        aria-label={lang === 'id' ? 'Hapus catatan' : 'Delete note'}
                        className="p-1 text-stone-400 hover:text-rose-600 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
