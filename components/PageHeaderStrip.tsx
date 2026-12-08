'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useVzWorkspace } from '@/components/VzWorkspaceProvider';
import type { PortalService } from '@/lib/types';

interface PageHeaderStripProps {
  portal: PortalService;
  routePath: string;
  breadcrumbLabel: string;
  title: string;
  description: string;
}

export function PageHeaderStrip({
  portal,
  routePath,
  breadcrumbLabel,
  title,
  description,
}: PageHeaderStripProps) {
  const { lang, getHomeHref } = useVzWorkspace();
  const homeHref = getHomeHref(portal);
  const accentText =
    portal === 'culture'
      ? 'text-amber-800 dark:text-amber-400'
      : portal === 'fit'
        ? 'text-emerald-700 dark:text-emerald-400'
        : 'text-sky-700 dark:text-sky-400';

  const domainText =
    portal === 'culture'
      ? 'culture.vz.gay'
      : portal === 'fit'
        ? 'fit.vz.gay'
        : 'health.vz.gay';

  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
      <div className="space-y-2 max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400"
        >
          <Link
            href={homeHref}
            className="hover:text-stone-900 dark:hover:text-white transition-colors"
          >
            {domainText}
          </Link>
          <span aria-hidden="true">/</span>
          <span className={`font-mono font-medium ${accentText}`}>{routePath}</span>
          <span aria-hidden="true">·</span>
          <span className="text-stone-700 dark:text-stone-300 font-medium">{breadcrumbLabel}</span>
        </nav>

        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-white text-balance">
          {title}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">{description}</p>
      </div>

      <Link
        href={homeHref}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 self-start sm:self-end"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{lang === 'id' ? 'Kembali ke Beranda' : 'Back to Overview'}</span>
      </Link>
    </div>
  );
}
