'use client';

import { useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Check,
  Clock,
  Copy,
  FileText,
  Quote,
  Search,
  Trash2,
} from 'lucide-react';
import { PageHeaderStrip } from '@/components/PageHeaderStrip';
import { useVzWorkspace } from '@/components/VzWorkspaceProvider';
import {
  CULTURAL_STUDIES_CATALOG,
  filterCulturalStudies,
  formatAcademicCitation,
} from '@/lib/cultureEngine';
import type { CulturalStudyArticle, CulturalStudyCategory } from '@/lib/types';

const STUDY_CATEGORIES: Array<{
  id: CulturalStudyCategory | 'all';
  labelId: string;
  labelEn: string;
}> = [
  { id: 'all', labelId: 'Semua Kajian (5)', labelEn: 'All Studies (5)' },
  { id: 'cultural_essay', labelId: 'Esai Kebudayaan', labelEn: 'Cultural Essays' },
  {
    id: 'tradition_modernity',
    labelId: 'Tradisi & Modernitas',
    labelEn: 'Tradition & Modernity',
  },
  { id: 'literature_poetics', labelId: 'Sastra & Puitika', labelEn: 'Literature & Poetics' },
  {
    id: 'study_module',
    labelId: 'Modul Pengantar Budaya',
    labelEn: 'Introductory Study Modules',
  },
  {
    id: 'book_review_bulletin',
    labelId: 'Buletin & Bedah Buku',
    labelEn: 'Book Review Bulletins',
  },
];

export function StudiesPageClient() {
  const { lang, savedReflections, addStudyReflection, removeStudyReflection } = useVzWorkspace();

  const [selectedCategory, setSelectedCategory] = useState<CulturalStudyCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStudyId, setActiveStudyId] = useState<string>(CULTURAL_STUDIES_CATALOG[0]?.id ?? '');
  const [citationStyle, setCitationStyle] = useState<'APA' | 'MLA' | 'CHICAGO' | 'BIBTEX'>('APA');
  const [copiedCitation, setCopiedCitation] = useState(false);
  const [reflectionDraft, setReflectionDraft] = useState('');

  const filteredStudies = useMemo(
    () =>
      filterCulturalStudies(CULTURAL_STUDIES_CATALOG, {
        category: selectedCategory,
        query: searchQuery,
      }),
    [selectedCategory, searchQuery]
  );

  const activeStudy: CulturalStudyArticle = useMemo(() => {
    return (
      filteredStudies.find((s) => s.id === activeStudyId) ??
      filteredStudies[0] ??
      CULTURAL_STUDIES_CATALOG[0]
    );
  }, [filteredStudies, activeStudyId]);

  const formattedCitation = useMemo(() => {
    if (!activeStudy) return '';
    return formatAcademicCitation(activeStudy, citationStyle, lang);
  }, [activeStudy, citationStyle, lang]);

  const handleCopyCitation = async () => {
    if (!formattedCitation) return;
    try {
      await navigator.clipboard.writeText(formattedCitation);
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2000);
    } catch {
      // ignore clipboard error
    }
  };

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = reflectionDraft.trim();
    if (!cleaned || !activeStudy) return;

    addStudyReflection({
      id: `vzc-refl-${Date.now()}`,
      studyId: activeStudy.id,
      studyTitle: lang === 'id' ? activeStudy.titleId : activeStudy.titleEn,
      category: activeStudy.category,
      noteBody: cleaned,
      formattedCitation,
      savedAt: new Date().toISOString().slice(0, 10),
    });
    setReflectionDraft('');
  };

  const getCategoryLabel = (cat: CulturalStudyCategory) => {
    const found = STUDY_CATEGORIES.find((c) => c.id === cat);
    return found ? (lang === 'id' ? found.labelId : found.labelEn) : cat;
  };

  return (
    <div className="space-y-8">
      <PageHeaderStrip
        portal="culture"
        routePath="/studies"
        breadcrumbLabel={lang === 'id' ? 'Kajian & Esai Budaya' : 'Cultural Studies & Essays'}
        title={
          lang === 'id'
            ? 'Pustaka Kajian Budaya, Sastra, Modul Pengantar & Bedah Buku'
            : 'Cultural Studies Library, Literary Poetics, Introductory Modules & Book Reviews'
        }
        description={
          lang === 'id'
            ? 'Ruang baca kuratorial untuk esai sejarah budaya, dialektika tradisi dan modernitas, puitika sastra, modul pengantar ilmu budaya, serta buletin bedah buku lengkap dengan generator sitasi akademik (APA, MLA, Chicago, BibTeX).'
            : 'Curatorial reading room featuring cultural history essays, tradition & modernity dialectics, literary poetics, introductory study modules, and book review bulletins with an automated academic citation generator (APA, MLA, Chicago, BibTeX).'
        }
      />

      {/* Filter & Search Bar */}
      <section
        aria-label={lang === 'id' ? 'Saring Pustaka Kajian' : 'Filter Study Library'}
        className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'id'
                  ? 'Cari judul esai, konsep kunci, atau rujukan buku (misal: Jalur Rempah, Pantun, Braudel)...'
                  : 'Search essay titles, key concepts, or book references (e.g. Spice Route, Pantun, Braudel)...'
              }
              className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-700/30"
            />
          </div>

          <p className="text-xs font-mono text-stone-500 dark:text-stone-400">
            {lang === 'id'
              ? `${filteredStudies.length} naskah kajian tersedia`
              : `${filteredStudies.length} study manuscripts available`}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={lang === 'id' ? 'Kategori Kajian Budaya' : 'Cultural Study Categories'}
          className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-100 dark:border-stone-800"
        >
          {STUDY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-amber-700 text-white'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
              }`}
            >
              {lang === 'id' ? cat.labelId : cat.labelEn}
            </button>
          ))}
        </div>
      </section>

      {/* Main Split Reader: Left Catalog List (4 cols) + Right Long-Form Editorial Reader & Citation Tool (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Catalog List */}
        <div className="lg:col-span-4 space-y-3">
          {filteredStudies.map((study) => {
            const isActive = activeStudy?.id === study.id;
            return (
              <article
                key={study.id}
                onClick={() => setActiveStudyId(study.id)}
                className={`rounded-xl border p-4 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-amber-600 dark:border-amber-500 bg-amber-50/40 dark:bg-amber-950/25'
                    : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-amber-400 dark:hover:border-amber-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                  <span className="font-semibold text-amber-800 dark:text-amber-400">
                    {getCategoryLabel(study.category)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                    <Clock className="w-3 h-3" />
                    {study.readingMinutes} {lang === 'id' ? 'mnt' : 'min'}
                  </span>
                </div>

                <h2 className="mt-1.5 font-display text-base font-bold text-stone-900 dark:text-white leading-snug">
                  {lang === 'id' ? study.titleId : study.titleEn}
                </h2>

                <p className="mt-1.5 text-xs text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed">
                  {lang === 'id' ? study.abstractId : study.abstractEn}
                </p>

                <p className="mt-2.5 pt-2 border-t border-stone-100 dark:border-stone-800 text-[11px] font-mono text-stone-500 dark:text-stone-400">
                  {study.authorName} · {study.publishedDate}
                </p>
              </article>
            );
          })}
        </div>

        {/* Right Editorial Reader + Academic Citation Generator + Reflection Notes */}
        <div className="lg:col-span-8 space-y-6">
          {activeStudy && (
            <article className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8 space-y-6">
              {/* Article Header */}
              <header className="space-y-3 pb-5 border-b border-stone-200 dark:border-stone-800">
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                  <span className="font-semibold text-amber-800 dark:text-amber-400">
                    {getCategoryLabel(activeStudy.category)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{activeStudy.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">
                    {activeStudy.readingMinutes} {lang === 'id' ? 'menit baca' : 'min read'}
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-white leading-tight text-balance">
                  {lang === 'id' ? activeStudy.titleId : activeStudy.titleEn}
                </h2>

                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                  <strong className="font-semibold text-stone-900 dark:text-stone-200">
                    {activeStudy.authorName}
                  </strong>
                  <span aria-hidden="true"> · </span>
                  <span>
                    {lang === 'id'
                      ? activeStudy.authorAffiliationId
                      : activeStudy.authorAffiliationEn}
                  </span>
                </p>

                {/* Abstract Box */}
                <div className="p-4 rounded-lg bg-stone-50 dark:bg-stone-950/70 border border-stone-200/80 dark:border-stone-800 text-xs sm:text-sm text-stone-700 dark:text-stone-300 italic leading-relaxed">
                  <strong className="not-italic font-semibold text-stone-900 dark:text-white mr-1.5">
                    {lang === 'id' ? 'Abstrak:' : 'Abstract:'}
                  </strong>
                  {lang === 'id' ? activeStudy.abstractId : activeStudy.abstractEn}
                </div>
              </header>

              {/* Editorial Body with Drop-Cap on First Paragraph */}
              <div className="space-y-4 text-sm sm:text-base text-stone-800 dark:text-stone-200 leading-[1.78] max-w-[68ch]">
                {(lang === 'id' ? activeStudy.paragraphsId : activeStudy.paragraphsEn).map(
                  (para, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? 'first-letter:float-left first-letter:text-4xl first-letter:font-bold first-letter:pr-3 first-letter:leading-none first-letter:text-amber-800 dark:first-letter:text-amber-400'
                          : ''
                      }
                    >
                      {para}
                    </p>
                  )
                )}
              </div>

              {/* Key Concepts & Reference Work Footer */}
              <footer className="pt-5 border-t border-stone-200 dark:border-stone-800 space-y-3 text-xs">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-stone-600 dark:text-stone-400">
                  <span className="font-semibold text-stone-900 dark:text-white">
                    {lang === 'id' ? 'Konsep Kunci:' : 'Key Concepts:'}
                  </span>
                  {activeStudy.keyConcepts.map((concept, idx) => (
                    <span key={concept}>
                      {idx > 0 && <span className="mr-2 text-stone-300 dark:text-stone-700">·</span>}
                      <span className="font-mono text-amber-800 dark:text-amber-400">{concept}</span>
                    </span>
                  ))}
                </div>

                <div className="flex items-start gap-2 text-stone-600 dark:text-stone-400">
                  <BookOpen className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold text-stone-900 dark:text-white">
                      {lang === 'id' ? 'Rujukan Utama:' : 'Primary Reference:'}
                    </strong>{' '}
                    {activeStudy.referenceSource}
                  </span>
                </div>
              </footer>
            </article>
          )}

          {/* Automated Academic Citation Generator + Study Reflection Logger */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Academic Citation Generator */}
            <section
              aria-labelledby="citation-gen-heading"
              className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3
                  id="citation-gen-heading"
                  className="font-display text-base font-bold text-stone-900 dark:text-white flex items-center gap-2"
                >
                  <Quote className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  <span>
                    {lang === 'id' ? 'Generator Sitasi Akademik' : 'Academic Citation Generator'}
                  </span>
                </h3>

                <div className="inline-flex items-center p-0.5 rounded-lg bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700">
                  {(['APA', 'MLA', 'CHICAGO', 'BIBTEX'] as const).map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setCitationStyle(style)}
                      className={`px-2 py-1 text-[11px] font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                        citationStyle === style
                          ? 'bg-amber-700 text-white'
                          : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <pre className="p-3.5 rounded-lg bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 font-mono text-xs text-stone-800 dark:text-stone-200 whitespace-pre-wrap break-words leading-relaxed">
                {formattedCitation}
              </pre>

              <button
                type="button"
                onClick={() => void handleCopyCitation()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors cursor-pointer"
              >
                {copiedCitation ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>
                      {lang === 'id' ? 'Sitasi Tersalin ke Papan Klip' : 'Citation Copied'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>
                      {lang === 'id'
                        ? `Salin Format ${citationStyle}`
                        : `Copy ${citationStyle} Citation`}
                    </span>
                  </>
                )}
              </button>
            </section>

            {/* Personal Study Reflection & Reading Log */}
            <section
              aria-labelledby="study-reflection-heading"
              className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3
                  id="study-reflection-heading"
                  className="font-display text-base font-bold text-stone-900 dark:text-white flex items-center gap-2"
                >
                  <BookMarked className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  <span>
                    {lang === 'id' ? 'Catatan Bacaan & Refleksi' : 'Reading Reflection Notes'}
                  </span>
                </h3>
                <span className="font-mono text-xs text-amber-800 dark:text-amber-400">
                  {savedReflections.length}
                </span>
              </div>

              <form onSubmit={handleSaveReflection} className="space-y-3">
                <textarea
                  rows={3}
                  value={reflectionDraft}
                  onChange={(e) => setReflectionDraft(e.target.value)}
                  placeholder={
                    lang === 'id'
                      ? 'Simpan ringkasan argumen, kutipan penting, atau tanggapan kritis atas naskah ini...'
                      : 'Save argument summaries, key quotes, or critical reflections on this manuscript...'
                  }
                  className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-700/30"
                />
                <button
                  type="submit"
                  disabled={!reflectionDraft.trim()}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  <FileText className="w-4 h-4" />
                  <span>
                    {lang === 'id'
                      ? 'Simpan Refleksi & Sitasi'
                      : 'Save Reflection & Citation'}
                  </span>
                </button>
              </form>

              {savedReflections.length > 0 && (
                <div className="pt-2 border-t border-stone-100 dark:border-stone-800 space-y-2 max-h-44 overflow-y-auto">
                  {savedReflections.map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-lg bg-stone-50 dark:bg-stone-950/70 border border-stone-200/80 dark:border-stone-800 flex items-start justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5">
                        <p className="font-semibold text-stone-900 dark:text-white">
                          {item.studyTitle}
                        </p>
                        <p className="text-stone-600 dark:text-stone-300">{item.noteBody}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeStudyReflection(item.id)}
                        aria-label={lang === 'id' ? 'Hapus refleksi' : 'Remove reflection'}
                        className="p-1 text-stone-400 hover:text-rose-600 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
