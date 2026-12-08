'use client';

import { useMemo, useState } from 'react';
import {
  Activity,
  Building2,
  Check,
  Copy,
  ExternalLink,
  Globe2,
  Languages,
  Sparkles,
} from 'lucide-react';
import { PageHeaderStrip } from '@/components/PageHeaderStrip';
import { useVzWorkspace } from '@/components/VzWorkspaceProvider';
import {
  LANGUAGE_FAMILY_CATALOG,
  SCRIPT_SYSTEMS,
  calculateLanguageVitalityIndex,
  transliterateToArchipelagoScript,
} from '@/lib/cultureEngine';
import { OFFICIAL_HEALTH_HOTLINES } from '@/lib/seedData';
import type { ScriptSystemId } from '@/lib/types';

const PRESET_PHRASES = [
  {
    label: 'Bhinneka Tunggal Ika',
    noteId: 'Semboyan Jawa Kuno (Kakawin Sutasoma)',
    noteEn: 'Old Javanese Motto (Kakawin Sutasoma)',
  },
  {
    label: 'Haratis Leutik Sedeng Badag Pisan',
    noteId: 'Leksikon Bahasa Sunda VZ Unify (vz.gay/unify)',
    noteEn: 'Sundanese Lexicon in VZ Unify Tiers (vz.gay/unify)',
  },
  {
    label: 'Sipakatau Sipakainge',
    noteId: 'Falsafah Etika Bugis-Makassar',
    noteEn: 'Bugis-Makassar Ethical Philosophy',
  },
  {
    label: 'Silih Asah Silih Asih Silih Asuh',
    noteId: 'Falsafah Harmoni Sunda',
    noteEn: 'Sundanese Harmony Philosophy',
  },
  {
    label: 'Tri Hita Karana',
    noteId: 'Kosmologi Ekologi Bali',
    noteEn: 'Balinese Ecological Cosmology',
  },
];

export function LanguagesPageClient() {
  const { lang } = useVzWorkspace();

  const [latinInput, setLatinInput] = useState('Bhinneka Tunggal Ika');
  const [activeScript, setActiveScript] = useState<ScriptSystemId>('aksara_jawa');
  const [copiedScript, setCopiedScript] = useState(false);

  // UNESCO Language Vitality Simulator State
  const [transmissionScore, setTransmissionScore] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [speakerCount, setSpeakerCount] = useState<number>(85000);
  const [docScore, setDocScore] = useState<1 | 2 | 3 | 4 | 5>(3);

  const primaryTransliteration = useMemo(
    () => transliterateToArchipelagoScript(latinInput, activeScript),
    [latinInput, activeScript]
  );

  const allScriptsMatrix = useMemo(
    () =>
      SCRIPT_SYSTEMS.map((spec) => ({
        spec,
        result: transliterateToArchipelagoScript(latinInput, spec.id),
      })),
    [latinInput]
  );

  const vitalityResult = useMemo(
    () =>
      calculateLanguageVitalityIndex({
        intergenerationalTransmission: transmissionScore,
        speakerCount,
        documentationScore: docScore,
      }),
    [transmissionScore, speakerCount, docScore]
  );

  const handleCopyTransliteration = async () => {
    try {
      await navigator.clipboard.writeText(primaryTransliteration.transliteratedOutput);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      // ignore clipboard error
    }
  };

  return (
    <div className="space-y-8">
      <PageHeaderStrip
        portal="culture"
        routePath="/languages"
        breadcrumbLabel={lang === 'id' ? 'Bahasa & Aksara' : 'Languages & Scripts'}
        title={
          lang === 'id'
            ? 'Laboratorium Bahasa, Aksara Nusantara & Etimologi Dunia'
            : 'Archipelago Scripts, World Language Families & Etymology Laboratory'
        }
        description={
          lang === 'id'
            ? 'Konverter transliterasi interaktif untuk Aksara Jawa (Hanacaraka), Aksara Sunda, Lontara Bugis-Makassar, Aksara Bali, Jawi/Pegon, dan fonetik IPA, dilengkapi matriks rumpun bahasa dunia serta simulator vitalitas bahasa UNESCO.'
            : 'Interactive transliteration engine for Javanese (Hanacaraka), Sundanese, Bugis-Makassar Lontara, Balinese, Jawi/Pegon, and phonetic IPA, complete with a global language family matrix and UNESCO language vitality simulator.'
        }
      />

      {/* Interactive Script Transliteration Workbench */}
      <section
        aria-labelledby="transliteration-lab-heading"
        className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-100 dark:border-stone-800">
          <div>
            <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
              culture.vz.gay/languages · Brahmi-Pallava · Jawi · IPA
            </p>
            <h2
              id="transliteration-lab-heading"
              className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-white flex items-center gap-2"
            >
              <Languages className="w-5 h-5 text-amber-700 dark:text-amber-400" />
              <span>
                {lang === 'id'
                  ? 'Konverter Transliterasi Aksara Nusantara & Fonetik'
                  : 'Archipelago Script & Phonetic Transliteration Converter'}
              </span>
            </h2>
          </div>

          {/* Preset Phrase Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {PRESET_PHRASES.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setLatinInput(preset.label)}
                title={lang === 'id' ? preset.noteId : preset.noteEn}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  latinInput === preset.label
                    ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                    : 'border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Input & Target Script Selector */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label
                htmlFor="latin-phrase-input"
                className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5"
              >
                {lang === 'id'
                  ? 'Teks Latin Masukan (Indonesia / Jawa / Sunda / Bugis / Sanskerta)'
                  : 'Input Latin Text (Indonesian / Javanese / Sundanese / Bugis / Sanskrit)'}
              </label>
              <input
                id="latin-phrase-input"
                type="text"
                value={latinInput}
                onChange={(e) => setLatinInput(e.target.value)}
                placeholder="Ketik kata atau semboyan..."
                className="w-full px-3.5 py-2.5 text-sm font-medium rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-700/30"
              />
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                {lang === 'id' ? 'Pilih Sistem Aksara Utama' : 'Select Target Script System'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SCRIPT_SYSTEMS.map((sys) => (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => setActiveScript(sys.id)}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      activeScript === sys.id
                        ? 'border-amber-600 bg-amber-50/60 dark:bg-amber-950/30 text-stone-900 dark:text-white'
                        : 'border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-950/50 text-stone-700 dark:text-stone-300 hover:border-amber-400'
                    }`}
                  >
                    <p className="text-xs font-semibold">
                      {lang === 'id' ? sys.nameId : sys.nameEn}
                    </p>
                    <p className="text-[11px] font-mono text-amber-800 dark:text-amber-400 mt-0.5">
                      {sys.unicodeRange}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Output Display Card */}
          <div className="lg:col-span-7 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/80 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-amber-800 dark:text-amber-400">
                  {lang === 'id'
                    ? primaryTransliteration.scriptNameId
                    : primaryTransliteration.scriptNameEn}
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  {lang === 'id'
                    ? primaryTransliteration.historicalOriginId
                    : primaryTransliteration.historicalOriginEn}
                </p>
              </div>

              <button
                type="button"
                onClick={() => void handleCopyTransliteration()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors cursor-pointer"
              >
                {copiedScript ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{lang === 'id' ? 'Aksara Tersalin' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{lang === 'id' ? 'Salin Aksara' : 'Copy Script'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Large Script Output Specimen */}
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
              <p
                data-testid="transliteration-output"
                className="text-2xl sm:text-3xl font-semibold tracking-wide text-stone-900 dark:text-amber-100 break-words leading-relaxed"
              >
                {primaryTransliteration.transliteratedOutput || '—'}
              </p>
            </div>

            {/* Syllable Tokenization & IPA Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800">
                <p className="text-stone-500 dark:text-stone-400">
                  {lang === 'id' ? 'Transkripsi Fonetik IPA' : 'Phonetic IPA Transcription'}
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-stone-900 dark:text-white">
                  {primaryTransliteration.phoneticIpa}
                </p>
              </div>

              <div className="p-3 rounded-lg bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800">
                <p className="text-stone-500 dark:text-stone-400">
                  {lang === 'id' ? 'Segmentasi Suku Kata' : 'Syllable Segmentation'} (
                  {primaryTransliteration.syllableCount})
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-amber-800 dark:text-amber-400">
                  {primaryTransliteration.syllables.join(' · ') || '—'}
                </p>
              </div>
            </div>

            {/* Simultaneous 6-Script Comparison Table */}
            <div className="pt-2 space-y-2">
              <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                {lang === 'id'
                  ? 'Perbandingan Paralel 6 Sistem Aksara'
                  : 'Parallel 6-Script Comparison'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {allScriptsMatrix.map(({ spec, result }) => (
                  <div
                    key={spec.id}
                    className="p-2.5 rounded-lg bg-white dark:bg-stone-900 border border-stone-200/70 dark:border-stone-800 flex flex-col justify-between gap-1"
                  >
                    <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                      {lang === 'id' ? spec.nameId : spec.nameEn}
                    </span>
                    <span className="text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                      {result.transliteratedOutput}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* World Language Families & Cognate Etymology Matrix + UNESCO Vitality Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Language Family & Etymology Matrix (7 cols) */}
        <section
          aria-labelledby="lang-families-heading"
          className="lg:col-span-7 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-5"
        >
          <div>
            <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
              {lang === 'id'
                ? 'Linguistik Historis Komparatif · 5 Rumpun Utama'
                : 'Comparative Historical Linguistics · 5 Major Families'}
            </p>
            <h2
              id="lang-families-heading"
              className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-white flex items-center gap-2"
            >
              <Globe2 className="w-5 h-5 text-amber-700 dark:text-amber-400" />
              <span>
                {lang === 'id'
                  ? 'Atlas Rumpun Bahasa & Kognat Etimologi'
                  : 'World Language Families & Cognate Etymology Matrix'}
              </span>
            </h2>
          </div>

          <div className="space-y-4">
            {LANGUAGE_FAMILY_CATALOG.map((fam) => (
              <article
                key={fam.id}
                className="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-950/60 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-stone-900 dark:text-white">
                    {lang === 'id' ? fam.familyNameId : fam.familyNameEn}
                  </h3>
                  <span className="font-mono text-xs text-amber-800 dark:text-amber-400">
                    ~{fam.estimatedLanguages} {lang === 'id' ? 'bahasa' : 'languages'} ·{' '}
                    {fam.estimatedSpeakersMillions}M {lang === 'id' ? 'penutur' : 'speakers'}
                  </span>
                </div>

                <p className="text-xs text-stone-600 dark:text-stone-300">
                  <strong className="font-semibold text-stone-800 dark:text-stone-200">
                    {lang === 'id' ? 'Sebaran Geografis:' : 'Geographic Spread:'}
                  </strong>{' '}
                  {lang === 'id' ? fam.geographicSpreadId : fam.geographicSpreadEn}
                </p>

                <div className="pt-2 border-t border-stone-200/70 dark:border-stone-800 space-y-1.5">
                  <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {lang === 'id' ? 'Perbandingan Kognat:' : 'Cognate Comparison:'}{' '}
                    <span className="font-mono text-amber-800 dark:text-amber-400">
                      {lang === 'id'
                        ? fam.sampleEtymology.conceptId
                        : fam.sampleEtymology.conceptEn}
                    </span>
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {fam.sampleEtymology.cognates.map((cog) => (
                      <div
                        key={cog.lang}
                        className="p-2 rounded-lg bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 text-xs"
                      >
                        <p className="text-[11px] text-stone-500 dark:text-stone-400">{cog.lang}</p>
                        <p className="font-mono font-semibold text-stone-900 dark:text-white mt-0.5">
                          {cog.word}
                        </p>
                        <p className="text-[11px] text-amber-800 dark:text-amber-400 mt-0.5">
                          {cog.script}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Right: UNESCO Language Vitality Simulator + Cultural Preservation Institutions Directory (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* UNESCO Vitality Simulator */}
          <section
            aria-labelledby="vitality-sim-heading"
            className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4"
          >
            <div>
              <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
                UNESCO Language Vitality & Endangerment (LVE)
              </p>
              <h2
                id="vitality-sim-heading"
                className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-white flex items-center gap-2"
              >
                <Activity className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                <span>
                  {lang === 'id'
                    ? 'Simulator Indeks Vitalitas Bahasa Daerah'
                    : 'Indigenous Language Vitality Index Simulator'}
                </span>
              </h2>
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-stone-300 mb-1">
                  <label htmlFor="transmission-range">
                    {lang === 'id'
                      ? 'Transmisi Antargenerasi (1-5)'
                      : 'Intergenerational Transmission (1-5)'}
                  </label>
                  <span className="font-mono font-bold">{transmissionScore} / 5</span>
                </div>
                <input
                  id="transmission-range"
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={transmissionScore}
                  onChange={(e) =>
                    setTransmissionScore(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)
                  }
                  className="w-full accent-amber-700"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-stone-300 mb-1">
                  <label htmlFor="speakers-input">
                    {lang === 'id' ? 'Estimasi Jumlah Penutur Aktif' : 'Estimated Active Speakers'}
                  </label>
                  <span className="font-mono font-bold">
                    {speakerCount.toLocaleString('id-ID')}
                  </span>
                </div>
                <input
                  id="speakers-input"
                  type="range"
                  min={200}
                  max={250000}
                  step={500}
                  value={speakerCount}
                  onChange={(e) => setSpeakerCount(Number(e.target.value))}
                  className="w-full accent-amber-700"
                />
              </div>

              <div>
                <div className="flex justify-between font-medium text-stone-700 dark:text-stone-300 mb-1">
                  <label htmlFor="doc-range">
                    {lang === 'id'
                      ? 'Kelengkapan Kamus & Dokumentasi Digital (1-5)'
                      : 'Lexicon & Digital Documentation Quality (1-5)'}
                  </label>
                  <span className="font-mono font-bold">{docScore} / 5</span>
                </div>
                <input
                  id="doc-range"
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={docScore}
                  onChange={(e) => setDocScore(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)}
                  className="w-full accent-amber-700"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  {lang === 'id' ? 'Skor Vitalitas UNESCO' : 'UNESCO Vitality Score'}
                </span>
                <span className="font-mono text-2xl font-bold text-amber-800 dark:text-amber-400 tabular-nums">
                  {vitalityResult.score}/100
                </span>
              </div>
              <p className="text-sm font-semibold text-stone-900 dark:text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                <span>
                  {lang === 'id' ? vitalityResult.labelId : vitalityResult.labelEn}
                </span>
              </p>
            </div>
          </section>

          {/* Official Cultural & Linguistic Preservation Institutions Directory */}
          <section
            aria-labelledby="institutions-dir-heading"
            className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4"
          >
            <div>
              <h2
                id="institutions-dir-heading"
                className="font-display text-base font-bold text-stone-900 dark:text-white flex items-center gap-2"
              >
                <Building2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                <span>
                  {lang === 'id'
                    ? 'Direktori Lembaga Pelestarian Budaya & Naskah'
                    : 'Cultural & Manuscript Preservation Directory'}
                </span>
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                {lang === 'id'
                  ? 'Rujukan lembaga resmi untuk pelaporan temuan cagar budaya, akses naskah kuno, dan revitalisasi bahasa daerah.'
                  : 'Official institutional directory for heritage site reporting, ancient manuscript access, and language revitalization.'}
              </p>
            </div>

            <div className="space-y-3">
              {OFFICIAL_HEALTH_HOTLINES.map((inst) => (
                <div
                  key={inst.id}
                  className="p-3.5 rounded-lg bg-stone-50 dark:bg-stone-950/70 border border-stone-200/80 dark:border-stone-800 space-y-1.5 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-stone-900 dark:text-white">
                      {lang === 'id' ? inst.nameId : inst.nameEn}
                    </p>
                    <a
                      href={inst.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-amber-800 dark:text-amber-400 hover:underline shrink-0"
                    >
                      <span>{inst.phone}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
                    {lang === 'id' ? inst.descId : inst.descEn}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
