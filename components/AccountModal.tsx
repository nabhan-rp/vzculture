'use client';

import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  ExternalLink,
  Lock,
  LogIn,
  LogOut,
  Moon,
  RefreshCw,
  ShieldCheck,
  Sun,
  UserCog,
  UserPlus,
  X,
} from 'lucide-react';
import { useVzAccount } from '@/components/Auth0ProviderClient';
import type { Language, PortalService, ThemeMode } from '@/lib/types';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  portal: PortalService;
  lang: Language;
  theme: ThemeMode;
  setLang: (next: Language) => void;
  setTheme: (next: ThemeMode) => void;
  guestBmiCount: number;
  migratedBmiCount: number;
}

export function AccountModal({
  open,
  onClose,
  portal,
  lang,
  theme,
  setLang,
  setTheme,
  guestBmiCount,
  migratedBmiCount,
}: AccountModalProps) {
  const {
    user,
    isAuthenticated,
    isLoading,
    authError,
    config,
    sessionSecurity,
    login,
    signup,
    logout,
    verifyServerSession,
  } = useVzAccount();

  const [verifyingNow, setVerifyingNow] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const activeHost =
    portal === 'culture'
      ? 'culture.vz.gay'
      : portal === 'health'
        ? 'health.vz.gay'
        : 'fit.vz.gay';
  const brandLabel =
    portal === 'culture' ? 'VZ Culture' : portal === 'health' ? 'VZ Health' : 'VZ Fit';
  const myAccountUrl = config.myAccountUrl || 'https://myaccount.vz.gay';

  const handleManualVerify = async () => {
    setVerifyingNow(true);
    try {
      await verifyServerSession();
    } finally {
      setVerifyingNow(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171310] text-stone-900 dark:text-stone-100 overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-stone-800">
          <div>
            <h2 id="account-modal-title" className="font-display text-base font-semibold">
              {lang === 'id' ? 'Akun VZ' : 'VZ Account'}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              {brandLabel} · {activeHost}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup jendela akun' : 'Close account dialog'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Akun VZ Identity Block */}
          {isLoading ? (
            <div className="py-4 text-sm text-stone-500 dark:text-stone-400">
              {lang === 'id' ? 'Memeriksa sesi Akun VZ...' : 'Checking your VZ Account session...'}
            </div>
          ) : isAuthenticated && user ? (
            <div className="space-y-4 pb-5 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  {user.picture ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.picture}
                      alt={user.name}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-lg object-cover border border-stone-200 dark:border-stone-700 shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-lg bg-amber-600/15 border border-amber-500/30 text-amber-800 dark:text-amber-400 font-display font-semibold flex items-center justify-center shrink-0">
                      {user.avatarInitials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-medium text-stone-900 dark:text-white truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-400 truncate">
                      {user.email || user.vzMail || user.preferredUsername || 'Akun VZ'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => void logout({ localSubdomainOnly: true })}
                    title={
                      lang === 'id'
                        ? `Keluar hanya dari ${brandLabel}`
                        : `Sign out from ${brandLabel} only`
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{lang === 'id' ? 'Kunci Sesi' : 'Lock Session'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void logout()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{lang === 'id' ? 'Keluar' : 'Sign Out'}</span>
                  </button>
                </div>
              </div>

              <div className="text-xs text-stone-600 dark:text-stone-300 space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {lang === 'id'
                      ? `Masuk sebagai anggota Akun VZ di ${brandLabel}.`
                      : `Signed in with your VZ Account on ${brandLabel}.`}
                  </span>
                </p>
                {migratedBmiCount > 0 && (
                  <p className="inline-flex items-center gap-1.5 text-amber-800 dark:text-amber-400">
                    <Database className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {lang === 'id'
                        ? `${migratedBmiCount} catatan kurasi lokal perangkat telah otomatis ditautkan ke akun Anda.`
                        : `${migratedBmiCount} local device curatorial note(s) automatically linked to your account.`}
                    </span>
                  </p>
                )}
              </div>

              {/* Account Management & Session Status Card */}
              <div className="p-3.5 rounded-lg bg-stone-50 dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-stone-900 dark:text-white">
                    <ShieldCheck className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                    <span>
                      {sessionSecurity.verified
                        ? lang === 'id'
                          ? 'Sesi Akun Terverifikasi'
                          : 'Verified Account Session'
                        : lang === 'id'
                          ? 'Sesi Aktif di Perangkat Ini'
                          : 'Active Session on This Device'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleManualVerify()}
                    disabled={verifyingNow}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-[11px] font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3 h-3 ${verifyingNow ? 'animate-spin' : ''}`} />
                    <span>{lang === 'id' ? 'Periksa Sesi' : 'Verify Session'}</span>
                  </button>
                </div>
                <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-stone-600 dark:text-stone-400">
                    {lang === 'id'
                      ? 'Kelola profil, privasi, dan ringkasan layanan Anda di satu tempat.'
                      : 'Manage your profile, privacy, and service summary in one place.'}
                  </span>
                  <a
                    href={myAccountUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-semibold transition-colors whitespace-nowrap"
                  >
                    <UserCog className="w-3.5 h-3.5" />
                    <span>{lang === 'id' ? 'Kelola Akun VZ' : 'Manage VZ Account'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 pb-5 border-b border-stone-200 dark:border-stone-800">
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-stone-900 dark:text-white">
                  {lang === 'id'
                    ? `Masuk ke ${brandLabel} dengan Akun VZ`
                    : `Sign in to ${brandLabel} with your VZ Account`}
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  {lang === 'id'
                    ? 'Masuk untuk ikut berdiskusi di Forum Budaya, menyimpan catatan kurasi lintas perangkat, dan mengelola sumber referensi arsip museum pilihan Anda.'
                    : 'Sign in to join discussions on the Cultural Forum, keep your curatorial notes synced across devices, and manage your preferred museum archive connections.'}
                </p>
              </div>

              {guestBmiCount > 0 && (
                <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-start gap-2.5 text-xs text-stone-700 dark:text-stone-300">
                  <Database className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                  <p>
                    {lang === 'id'
                      ? `${guestBmiCount} catatan kurasi lokal Anda tersimpan di perangkat ini dan akan otomatis ditautkan ke Akun VZ begitu Anda masuk.`
                      : `${guestBmiCount} local curatorial note(s) saved on this device will automatically link to your VZ Account when you sign in.`}
                  </p>
                </div>
              )}

              {authError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-lg px-3 py-2"
                >
                  {authError}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => void login()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{lang === 'id' ? 'Masuk Akun VZ' : 'Sign In with VZ Account'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void signup()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-100 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{lang === 'id' ? 'Daftar Akun Baru' : 'Create VZ Account'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Theme & Language Preferences */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-stone-600 dark:text-stone-400">
                {lang === 'id' ? 'Tampilan Tema' : 'Appearance'}
              </p>
              <div className="flex items-center p-1 rounded-lg bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    theme === 'light'
                      ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-white shadow-xs'
                      : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>{lang === 'id' ? 'Terang' : 'Light'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-white shadow-xs'
                      : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>{lang === 'id' ? 'Gelap' : 'Dark'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-stone-600 dark:text-stone-400">
                {lang === 'id' ? 'Bahasa Antarmuka' : 'Language'}
              </p>
              <div className="flex items-center p-1 rounded-lg bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                <button
                  type="button"
                  onClick={() => setLang('id')}
                  className={`flex-1 py-1.5 px-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    lang === 'id'
                      ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-white shadow-xs'
                      : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  Indonesia
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`flex-1 py-1.5 px-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    lang === 'en'
                      ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-white shadow-xs'
                      : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>

          {/* Ecosystem Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-500 dark:text-stone-400">
            <a
              href={myAccountUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-amber-800 dark:text-amber-400 hover:underline whitespace-nowrap"
            >
              <UserCog className="w-4 h-4" />
              <span>{lang === 'id' ? 'Kelola Akun (myaccount.vz.gay)' : 'Manage Account (myaccount.vz.gay)'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://vz.gay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:underline whitespace-nowrap shrink-0"
            >
              <span>Portal vz.gay</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
