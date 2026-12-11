'use client';

import Link from 'next/link';
import { CURRENT_DEV_VERSION } from '@/lib/changelogData';
import { getModuleRoutesForPortal } from '@/lib/routeMap';
import type { Language, PortalService } from '@/lib/types';

interface BrandFooterProps {
  portal: PortalService;
  lang: Language;
  homeHref: string;
  onSwitchPortal?: (next: PortalService) => void;
}

export function BrandFooter({ portal, lang, homeHref }: BrandFooterProps) {
  const routes = getModuleRoutesForPortal(portal);

  return (
    <footer className="mt-16 border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-12 gap-8 text-xs text-stone-600 dark:text-stone-400">
        <div className="md:col-span-4 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={homeHref}
              className="font-display text-sm font-bold text-stone-900 dark:text-white hover:underline"
            >
              VZ Culture (culture.vz.gay)
            </Link>
            <Link
              href="/changelog"
              className="px-2 py-0.5 rounded-md border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 font-mono text-[11px] font-semibold text-amber-800 dark:text-amber-400 hover:underline"
            >
              {CURRENT_DEV_VERSION} · Changelog
            </Link>
          </div>
          <p className="leading-relaxed max-w-md">
            {lang === 'id'
              ? 'Portal edukasi terbuka seputar sejarah, tradisi, seni, bahasa, dan warisan budaya dari berbagai penjuru dunia di ekosistem vz.gay.'
              : 'Open educational portal exploring history, traditions, arts, languages, and cultural heritage from around the world in the vz.gay ecosystem.'}
          </p>
          <p className="text-stone-500 dark:text-stone-500">
            © {new Date().getUTCFullYear()} PT Galeri Langkah Bahagia Yuwana (galbay) · vz.gay
          </p>
        </div>

        <div className="md:col-span-3 space-y-2">
          <h3 className="font-semibold text-stone-900 dark:text-white">
            {lang === 'id' ? 'Modul VZ Culture' : 'VZ Culture Modules'}
          </h3>
          <ul className="space-y-1.5">
            <li>
              <Link
                href={homeHref}
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                {lang === 'id' ? 'Beranda' : 'Overview'}
              </Link>
            </li>
            {routes.map((route) => (
              <li key={route.id}>
                <Link
                  href={route.path}
                  className="hover:text-stone-900 dark:hover:text-white hover:underline"
                >
                  {lang === 'id' ? route.labelId : route.labelEn}{' '}
                  <span className="font-mono text-[11px] text-stone-400 dark:text-stone-500">
                    {route.path}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/changelog"
                className="hover:text-stone-900 dark:hover:text-white hover:underline font-medium"
              >
                {lang === 'id' ? 'Riwayat Versi' : 'Release Changelog'}{' '}
                <span className="font-mono text-[11px] text-stone-400 dark:text-stone-500">
                  /changelog
                </span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-2">
          <h3 className="font-semibold text-stone-900 dark:text-white">
            {lang === 'id' ? 'Ekosistem VZ Edu' : 'VZ Edu Ecosystem'}
          </h3>
          <ul className="space-y-1.5">
            <li>
              <a
                href="https://myaccount.vz.gay"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 dark:hover:text-white hover:underline font-medium text-amber-800 dark:text-amber-400"
              >
                {lang === 'id' ? 'Kelola Akun (myaccount.vz.gay)' : 'VZ Account (myaccount.vz.gay)'}
              </a>
            </li>
            <li>
              <a
                href="https://vz.gay/#edu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                vz.gay/#edu (63 Layanan)
              </a>
            </li>
            <li>
              <a
                href="https://library.vz.gay"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                library.vz.gay
              </a>
            </li>
            <li>
              <a
                href="https://books.vz.gay"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                books.vz.gay
              </a>
            </li>
            <li>
              <a
                href="https://journal.vz.gay"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                journal.vz.gay (OJS 3.6)
              </a>
            </li>
            <li>
              <a
                href="https://science.vz.gay"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                science.vz.gay
              </a>
            </li>
            <li>
              <a
                href="https://vz.gay/unify"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                vz.gay/unify (VZ Unify)
              </a>
            </li>
            <li>
              <a
                href="https://green.vz.gay"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                green.vz.gay
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2">
          <h3 className="font-semibold text-stone-900 dark:text-white">
            {lang === 'id' ? 'Indeks SEO & Crawler AI' : 'SEO & AI Crawler'}
          </h3>
          <ul className="grid grid-cols-2 gap-1.5 font-mono">
            <li>
              <a href="/llms.txt" className="hover:text-stone-900 dark:hover:text-white hover:underline">
                /llms.txt
              </a>
            </li>
            <li>
              <a
                href="/llms-full.txt"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                /llms-full.txt
              </a>
            </li>
            <li>
              <a href="/llvm.txt" className="hover:text-stone-900 dark:hover:text-white hover:underline">
                /llvm.txt
              </a>
            </li>
            <li>
              <a
                href="/llvm-full.txt"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                /llvm-full.txt
              </a>
            </li>
            <li>
              <a
                href="/humans.txt"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                /humans.txt
              </a>
            </li>
            <li>
              <a
                href="/robots.txt"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                /robots.txt
              </a>
            </li>
            <li>
              <a
                href="/sitemap.xml"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                /sitemap.xml
              </a>
            </li>
            <li>
              <Link
                href="/changelog"
                className="hover:text-stone-900 dark:hover:text-white hover:underline"
              >
                /changelog
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
