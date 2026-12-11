'use client';

import Link from 'next/link';
import { Loader2, ArrowLeft } from 'lucide-react';
import { useVzAccount } from '@/components/Auth0ProviderClient';

export default function VzAuthCallbackPage() {
  const { isLoading, authError, isAuthenticated } = useVzAccount();

  return (
    <section className="max-w-md mx-auto my-12 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 text-center space-y-4">
      {isLoading ? (
        <>
          <Loader2 className="w-7 h-7 animate-spin text-amber-700 dark:text-amber-400 mx-auto" />
          <h1 className="font-display text-lg font-bold text-stone-900 dark:text-white">
            Menyelesaikan Masuk Akun VZ
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-300">
            Mohon tunggu sebentar, kami sedang menyiapkan sesi Anda di VZ Culture.
          </p>
        </>
      ) : authError ? (
        <>
          <h1 className="font-display text-lg font-bold text-stone-900 dark:text-white">
            Proses Masuk Belum Selesai
          </h1>
          <p className="text-sm text-rose-600 dark:text-rose-400">{authError}</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda VZ Culture</span>
          </Link>
        </>
      ) : (
        <>
          <h1 className="font-display text-lg font-bold text-stone-900 dark:text-white">
            {isAuthenticated ? 'Berhasil Masuk dengan Akun VZ' : 'Mengalihkan ke Beranda'}
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-300">
            Anda dapat melanjutkan penjelajahan warisan budaya sekarang.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Buka Beranda VZ Culture</span>
          </Link>
        </>
      )}
    </section>
  );
}
