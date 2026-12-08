'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight, Compass, Globe, Moon, Sun } from 'lucide-react';
import { AccountModal } from '@/components/AccountModal';
import { Auth0VzProvider, useAuth0Vz } from '@/components/Auth0ProviderClient';
import { BrandFooter } from '@/components/BrandFooter';
import { TopBar } from '@/components/TopBar';
import { computeAccountStorageChecksum, getGuestOwnerKey } from '@/lib/auth0Config';
import {
  bindGuestBmiLogsToAccount,
  deleteBmiLogFromIdb,
  readBmiLogsFromIdb,
  saveBmiLogToIdb,
} from '@/lib/localBmiIdb';
import {
  findRouteMetaByPath,
  getPortalHomeHref,
  inferPortalFromPathname,
} from '@/lib/routeMap';
import {
  SEED_BMI_HISTORY,
  SEED_CONNECTORS,
  SEED_CULTURAL_COMMUNITY_TIMELINE,
  SEED_LOGGED_MEALS,
  SEED_RECOVERY_TIMELINE,
  SEED_SAVED_STUDY_REFLECTIONS,
  SEED_SPORTS_TIMELINE,
  SEED_WELLNESS_CHECKINS,
  SEED_WORKOUTS,
} from '@/lib/seedData';
import type {
  BmiLogEntry,
  ConnectorVaultSummary,
  CulturalCommunityPost,
  DailyWellnessCheckin,
  EnvironmentReadinessData,
  FitnessConnector,
  HealthFeedsPayload,
  Language,
  LoggedMeal,
  NusantaraMealItem,
  PortalService,
  RecoveryTimelinePost,
  SavedStudyReflection,
  SportsTimelinePost,
  ThemeMode,
  WorkoutEntry,
} from '@/lib/types';

const PREFS_STORAGE_KEY = 'vz_culture_prefs_v1';

interface PersistedPrefs {
  lang?: Language;
  theme?: ThemeMode;
  cityId?: string;
  savedFeedIds?: string[];
}

interface AccountWorkspaceState {
  savedReflections?: SavedStudyReflection[];
  culturePosts?: CulturalCommunityPost[];
  workouts?: WorkoutEntry[];
  connectors?: FitnessConnector[];
  loggedMeals?: LoggedMeal[];
  sportsPosts?: SportsTimelinePost[];
  recoveryPosts?: RecoveryTimelinePost[];
  checkins?: DailyWellnessCheckin[];
}

function getAccountStateStorageKey(ownerKey: string): string {
  return `vz_culture_account_v1_${ownerKey}`;
}

export interface VzWorkspaceContextValue {
  portal: PortalService;
  requestHostname: string;
  lang: Language;
  theme: ThemeMode;
  setLang: (next: Language) => void;
  setTheme: (next: ThemeMode) => void;
  openAccountModal: () => void;
  syncRootPortalOverride: (portal: PortalService) => void;
  switchPortal: (nextPortal: PortalService) => void;
  getHomeHref: (targetPortal?: PortalService) => string;

  // Environment & Official Cultural RSS
  cityId: string;
  envData: EnvironmentReadinessData | null;
  envLoading: boolean;
  seedEnvironment: (data: EnvironmentReadinessData) => void;
  refreshEnvironment: (nextCityId: string) => Promise<void>;

  feedsPayload: HealthFeedsPayload | null;
  feedsLoading: boolean;
  savedFeedIds: string[];
  seedFeeds: (payload: HealthFeedsPayload) => void;
  refreshHealthFeeds: () => Promise<void>;
  toggleSaveFeed: (id: string) => void;

  // VZ Culture Domain State
  savedReflections: SavedStudyReflection[];
  addStudyReflection: (entry: SavedStudyReflection) => void;
  removeStudyReflection: (id: string) => void;

  culturePosts: CulturalCommunityPost[];
  createCulturePost: (
    draft: Omit<
      CulturalCommunityPost,
      'id' | 'createdAt' | 'appreciations' | 'appreciatedByMe' | 'replies'
    >
  ) => void;
  toggleCultureAppreciation: (postId: string) => void;
  addCultureReply: (
    postId: string,
    authorName: string,
    body: string,
    isAnonymous?: boolean
  ) => void;

  // Local device records (Curatorial Field Notes / BMI compatibility) backed by IndexedDB
  bmiHistory: BmiLogEntry[];
  migratedBmiCount: number;
  addBmiLog: (entry: BmiLogEntry) => void;
  deleteBmiLog: (id: string) => void;

  workouts: WorkoutEntry[];
  addWorkout: (entry: WorkoutEntry) => void;
  deleteWorkout: (id: string) => void;

  connectors: FitnessConnector[];
  connectorVaultLoading: boolean;
  toggleConnector: (id: string) => void;
  refreshConnectorVault: () => Promise<void>;
  saveConnectorVars: (
    providerId: FitnessConnector['id'],
    vars: Record<string, string>
  ) => Promise<{ ok: boolean; error?: string; savedCount?: number }>;
  deleteConnectorVar: (
    providerId: FitnessConnector['id'],
    varKey?: string
  ) => Promise<{ ok: boolean; error?: string }>;
  syncConnectorViaWorker: (
    providerId: FitnessConnector['id'],
    xmlOrGpxPayload?: string
  ) => Promise<{
    ok: boolean;
    messageId: string;
    messageEn: string;
    syncedCount: number;
    decryptedVarsUsed: string[];
  }>;

  loggedMeals: LoggedMeal[];
  addMeal: (meal: NusantaraMealItem) => void;
  removeMeal: (id: string) => void;

  sportsPosts: SportsTimelinePost[];
  createSportsPost: (
    draft: Omit<SportsTimelinePost, 'id' | 'createdAt' | 'cheers' | 'cheeredByMe' | 'replies'>
  ) => void;
  toggleSportsCheer: (postId: string) => void;
  addSportsReply: (postId: string, authorName: string, body: string) => void;

  recoveryPosts: RecoveryTimelinePost[];
  createRecoveryPost: (
    draft: Omit<
      RecoveryTimelinePost,
      'id' | 'createdAt' | 'encouragements' | 'myReactions' | 'replies'
    >
  ) => void;
  reactRecoveryPost: (postId: string, kind: 'semangat' | 'peluk' | 'bangga') => void;
  addRecoveryReply: (
    postId: string,
    authorName: string,
    body: string,
    isAnonymous: boolean
  ) => void;

  checkins: DailyWellnessCheckin[];
  saveCheckin: (entry: DailyWellnessCheckin) => void;
}

const VzWorkspaceContext = createContext<VzWorkspaceContextValue | null>(null);

export function useVzWorkspace(): VzWorkspaceContextValue {
  const ctx = useContext(VzWorkspaceContext);
  if (!ctx) {
    throw new Error('useVzWorkspace must be used inside <VzWorkspaceProvider>');
  }
  return ctx;
}

interface VzWorkspaceProviderProps {
  initialPortal: PortalService;
  requestHostname: string;
  children: ReactNode;
}

export function VzWorkspaceProvider({
  initialPortal,
  requestHostname,
  children,
}: VzWorkspaceProviderProps) {
  const pathname = usePathname() || '/';
  const [rootPortalOverride, setRootPortalOverride] = useState<PortalService | null>(null);

  const pathPortal = inferPortalFromPathname(pathname);
  const activePortal: PortalService = pathPortal ?? rootPortalOverride ?? initialPortal ?? 'culture';

  return (
    <Auth0VzProvider portal={activePortal}>
      <VzWorkspaceInner
        portal={activePortal}
        requestHostname={requestHostname}
        pathname={pathname}
        onSyncRootPortal={setRootPortalOverride}
      >
        {children}
      </VzWorkspaceInner>
    </Auth0VzProvider>
  );
}

interface VzWorkspaceInnerProps {
  portal: PortalService;
  requestHostname: string;
  pathname: string;
  onSyncRootPortal: (portal: PortalService) => void;
  children: ReactNode;
}

function VzWorkspaceInner({
  portal,
  requestHostname,
  pathname,
  onSyncRootPortal,
  children,
}: VzWorkspaceInnerProps) {
  const router = useRouter();
  const { user: authUser, isLoading: authLoading, authFetch } = useAuth0Vz();

  const [lang, setLang] = useState<Language>('id');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [prefsHydrated, setPrefsHydrated] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  const [cityId, setCityId] = useState<string>('yogyakarta');
  const [envData, setEnvData] = useState<EnvironmentReadinessData | null>(null);
  const [envLoading, setEnvLoading] = useState(false);

  const [feedsPayload, setFeedsPayload] = useState<HealthFeedsPayload | null>(null);
  const [feedsLoading, setFeedsLoading] = useState(false);
  const [savedFeedIds, setSavedFeedIds] = useState<string[]>([]);

  const [savedReflections, setSavedReflections] = useState<SavedStudyReflection[]>(
    SEED_SAVED_STUDY_REFLECTIONS
  );
  const [culturePosts, setCulturePosts] = useState<CulturalCommunityPost[]>(
    SEED_CULTURAL_COMMUNITY_TIMELINE
  );

  const [bmiHistory, setBmiHistory] = useState<BmiLogEntry[]>(SEED_BMI_HISTORY);
  const [migratedBmiCount, setMigratedBmiCount] = useState(0);
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>(SEED_WORKOUTS);
  const [connectors, setConnectors] = useState<FitnessConnector[]>(SEED_CONNECTORS);
  const [connectorVaultLoading, setConnectorVaultLoading] = useState(false);
  const [loggedMeals, setLoggedMeals] = useState<LoggedMeal[]>(SEED_LOGGED_MEALS);
  const [sportsPosts, setSportsPosts] = useState<SportsTimelinePost[]>(SEED_SPORTS_TIMELINE);
  const [recoveryPosts, setRecoveryPosts] =
    useState<RecoveryTimelinePost[]>(SEED_RECOVERY_TIMELINE);
  const [checkins, setCheckins] = useState<DailyWellnessCheckin[]>(SEED_WELLNESS_CHECKINS);

  const mergeVaultSummariesIntoConnectors = useCallback((summaries: ConnectorVaultSummary[]) => {
    const byId = new Map(summaries.map((s) => [s.providerId, s]));
    setConnectors(
      SEED_CONNECTORS.map((seed) => {
        const remote = byId.get(seed.id);
        if (!remote) return seed;
        return {
          ...seed,
          connected: remote.connected,
          lastSyncedAt: remote.lastSyncedAt,
          syncedActivitiesCount: remote.syncedActivitiesCount,
          configuredVars: remote.configuredVars,
          lastSyncStatus: remote.lastSyncStatus ?? null,
          lastSyncMessage: remote.lastSyncMessage ?? null,
        };
      })
    );
  }, []);

  // Hydrate lightweight UI preferences once
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as PersistedPrefs;
          if (parsed.lang === 'id' || parsed.lang === 'en') setLang(parsed.lang);
          if (parsed.theme === 'light' || parsed.theme === 'dark') setTheme(parsed.theme);
          if (typeof parsed.cityId === 'string' && parsed.cityId) setCityId(parsed.cityId);
          if (Array.isArray(parsed.savedFeedIds)) setSavedFeedIds(parsed.savedFeedIds);
        }
      } catch {
        // ignore storage errors
      } finally {
        if (!cancelled) setPrefsHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Load local device curatorial records from IndexedDB & auto-bind guest records when Auth0 user signs in
  const authOwnerKey = authUser?.ownerKey ?? null;
  const authSub = authUser?.sub ?? null;

  useEffect(() => {
    let active = true;
    const guestKey = getGuestOwnerKey('culture');

    (async () => {
      if (authOwnerKey && authSub) {
        const { merged, migratedCount } = await bindGuestBmiLogsToAccount(
          guestKey,
          authOwnerKey,
          authSub
        );
        if (!active) return;
        setBmiHistory(merged);
        if (migratedCount > 0) {
          setMigratedBmiCount(migratedCount);
        }

        try {
          const raw = window.localStorage.getItem(getAccountStateStorageKey(authOwnerKey));
          if (raw) {
            const parsed = JSON.parse(raw) as AccountWorkspaceState & {
              _checksum?: string;
            };
            const { _checksum, ...stateOnly } = parsed;
            const expectedChecksum = computeAccountStorageChecksum(
              authOwnerKey,
              JSON.stringify(stateOnly)
            );
            if (!_checksum || _checksum === expectedChecksum) {
              if (Array.isArray(stateOnly.savedReflections)) {
                setSavedReflections(stateOnly.savedReflections);
              }
              if (Array.isArray(stateOnly.culturePosts)) {
                setCulturePosts(stateOnly.culturePosts);
              }
              if (Array.isArray(stateOnly.workouts)) setWorkouts(stateOnly.workouts);
              if (Array.isArray(stateOnly.loggedMeals)) setLoggedMeals(stateOnly.loggedMeals);
              if (Array.isArray(stateOnly.sportsPosts)) setSportsPosts(stateOnly.sportsPosts);
              if (Array.isArray(stateOnly.recoveryPosts)) setRecoveryPosts(stateOnly.recoveryPosts);
              if (Array.isArray(stateOnly.checkins)) setCheckins(stateOnly.checkins);
            }
          }
        } catch {
          // ignore storage errors
        }

        setConnectorVaultLoading(true);
        try {
          const res = await authFetch('/api/connectors/vault', { method: 'GET' });
          if (res.ok && active) {
            const json = (await res.json()) as { connectors?: ConnectorVaultSummary[] };
            if (Array.isArray(json.connectors)) {
              mergeVaultSummariesIntoConnectors(json.connectors);
            }
          }
        } catch {
          // keep local state if offline
        } finally {
          if (active) setConnectorVaultLoading(false);
        }
      } else {
        const guestLogs = await readBmiLogsFromIdb(guestKey);
        if (!active) return;
        setBmiHistory(guestLogs);
        setMigratedBmiCount(0);
        setConnectors(SEED_CONNECTORS);
      }
    })();

    return () => {
      active = false;
    };
  }, [authOwnerKey, authSub, authFetch, mergeVaultSummariesIntoConnectors]);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Dynamically sync browser tab favicon (<link rel="icon">)
  useEffect(() => {
    const iconHref = '/favicon.svg';
    let linkEl = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!linkEl) {
      linkEl = document.createElement('link');
      linkEl.rel = 'icon';
      linkEl.type = 'image/svg+xml';
      document.head.appendChild(linkEl);
    }
    linkEl.type = 'image/svg+xml';
    linkEl.href = iconHref;
  }, [portal]);

  // Persist UI preferences
  useEffect(() => {
    if (!prefsHydrated) return;
    const payload: PersistedPrefs = {
      lang,
      theme,
      cityId,
      savedFeedIds,
    };
    try {
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota error
    }
  }, [prefsHydrated, lang, theme, cityId, savedFeedIds]);

  // Persist authenticated user's workspace records scoped strictly to Auth0 ownerKey with FNV-1a integrity checksum
  useEffect(() => {
    if (!authOwnerKey) return;
    const stateOnly: AccountWorkspaceState = {
      savedReflections,
      culturePosts,
      workouts,
      connectors,
      loggedMeals,
      sportsPosts,
      recoveryPosts,
      checkins,
    };
    const _checksum = computeAccountStorageChecksum(authOwnerKey, JSON.stringify(stateOnly));
    try {
      window.localStorage.setItem(
        getAccountStateStorageKey(authOwnerKey),
        JSON.stringify({ ...stateOnly, _checksum })
      );
    } catch {
      // ignore quota error
    }
  }, [
    authOwnerKey,
    savedReflections,
    culturePosts,
    workouts,
    connectors,
    loggedMeals,
    sportsPosts,
    recoveryPosts,
    checkins,
  ]);

  const seedEnvironment = useCallback((data: EnvironmentReadinessData) => {
    setEnvData((prev) => prev ?? data);
    setCityId((prev) => prev || data.cityId);
  }, []);

  const refreshEnvironment = useCallback(async (nextCityId: string) => {
    setCityId(nextCityId);
    setEnvLoading(true);
    try {
      const res = await fetch(`/api/environment?city=${encodeURIComponent(nextCityId)}`);
      if (res.ok) {
        const json = (await res.json()) as EnvironmentReadinessData;
        setEnvData(json);
      }
    } catch {
      // keep existing state
    } finally {
      setEnvLoading(false);
    }
  }, []);

  const seedFeeds = useCallback((payload: HealthFeedsPayload) => {
    setFeedsPayload((prev) => prev ?? payload);
  }, []);

  const refreshHealthFeeds = useCallback(async () => {
    setFeedsLoading(true);
    try {
      const res = await fetch('/api/health-feeds');
      if (res.ok) {
        const json = (await res.json()) as HealthFeedsPayload;
        setFeedsPayload(json);
      }
    } catch {
      // keep existing feeds
    } finally {
      setFeedsLoading(false);
    }
  }, []);

  const toggleSaveFeed = useCallback((id: string) => {
    setSavedFeedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const addStudyReflection = useCallback((entry: SavedStudyReflection) => {
    setSavedReflections((prev) => [entry, ...prev]);
  }, []);

  const removeStudyReflection = useCallback((id: string) => {
    setSavedReflections((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const createCulturePost = useCallback(
    (
      draft: Omit<
        CulturalCommunityPost,
        'id' | 'createdAt' | 'appreciations' | 'appreciatedByMe' | 'replies'
      >
    ) => {
      setCulturePosts((prev) => [
        {
          ...draft,
          id: `vzc-post-${Date.now()}`,
          createdAt: new Date().toISOString(),
          appreciations: 1,
          appreciatedByMe: true,
          replies: [],
        },
        ...prev,
      ]);
    },
    []
  );

  const toggleCultureAppreciation = useCallback((postId: string) => {
    setCulturePosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const next = !p.appreciatedByMe;
        return {
          ...p,
          appreciatedByMe: next,
          appreciations: Math.max(0, p.appreciations + (next ? 1 : -1)),
        };
      })
    );
  }, []);

  const addCultureReply = useCallback(
    (postId: string, authorName: string, body: string, isAnonymous = false) => {
      setCulturePosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                replies: [
                  ...p.replies,
                  {
                    id: `vzc-reply-${Date.now()}`,
                    authorName,
                    isAnonymous,
                    body,
                    createdAt: new Date().toISOString(),
                  },
                ],
              }
            : p
        )
      );
    },
    []
  );

  const addBmiLog = useCallback(
    (entry: BmiLogEntry) => {
      const targetOwnerKey = authOwnerKey ?? getGuestOwnerKey('culture');
      setBmiHistory((prev) => [entry, ...prev]);
      void saveBmiLogToIdb(targetOwnerKey, entry, authSub ?? undefined);
    },
    [authOwnerKey, authSub]
  );

  const deleteBmiLog = useCallback(
    (id: string) => {
      const targetOwnerKey = authOwnerKey ?? getGuestOwnerKey('culture');
      setBmiHistory((prev) => prev.filter((item) => item.id !== id));
      void deleteBmiLogFromIdb(targetOwnerKey, id);
    },
    [authOwnerKey]
  );

  const addWorkout = useCallback(
    (entry: WorkoutEntry) => {
      if (!authUser) {
        setAccountModalOpen(true);
        return;
      }
      setWorkouts((prev) => [entry, ...prev]);
    },
    [authUser]
  );

  const deleteWorkout = useCallback((id: string) => {
    setWorkouts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const refreshConnectorVault = useCallback(async () => {
    if (!authUser) return;
    setConnectorVaultLoading(true);
    try {
      const res = await authFetch('/api/connectors/vault', { method: 'GET' });
      if (res.ok) {
        const json = (await res.json()) as { connectors?: ConnectorVaultSummary[] };
        if (Array.isArray(json.connectors)) {
          mergeVaultSummariesIntoConnectors(json.connectors);
        }
      }
    } catch {
      // ignore network error
    } finally {
      setConnectorVaultLoading(false);
    }
  }, [authFetch, authUser, mergeVaultSummariesIntoConnectors]);

  const saveConnectorVars = useCallback(
    async (
      providerId: FitnessConnector['id'],
      vars: Record<string, string>
    ): Promise<{ ok: boolean; error?: string; savedCount?: number }> => {
      if (!authUser) {
        setAccountModalOpen(true);
        return { ok: false, error: 'Authentication required' };
      }
      setConnectorVaultLoading(true);
      try {
        const res = await authFetch('/api/connectors/vault', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ providerId, vars }),
        });
        const json = (await res.json()) as {
          ok?: boolean;
          error?: string;
          savedCount?: number;
          connectors?: ConnectorVaultSummary[];
        };
        if (!res.ok || !json.ok) {
          return { ok: false, error: json.error || `HTTP ${res.status}` };
        }
        if (Array.isArray(json.connectors)) {
          mergeVaultSummariesIntoConnectors(json.connectors);
        }
        return { ok: true, savedCount: json.savedCount ?? 0 };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'Failed to save encrypted variables',
        };
      } finally {
        setConnectorVaultLoading(false);
      }
    },
    [authFetch, authUser, mergeVaultSummariesIntoConnectors]
  );

  const deleteConnectorVar = useCallback(
    async (
      providerId: FitnessConnector['id'],
      varKey?: string
    ): Promise<{ ok: boolean; error?: string }> => {
      if (!authUser) {
        setAccountModalOpen(true);
        return { ok: false, error: 'Authentication required' };
      }
      setConnectorVaultLoading(true);
      try {
        const qs = new URLSearchParams({ providerId });
        if (varKey) qs.set('varKey', varKey);
        const res = await authFetch(`/api/connectors/vault?${qs.toString()}`, {
          method: 'DELETE',
        });
        const json = (await res.json()) as {
          ok?: boolean;
          error?: string;
          connectors?: ConnectorVaultSummary[];
        };
        if (!res.ok || !json.ok) {
          return { ok: false, error: json.error || `HTTP ${res.status}` };
        }
        if (Array.isArray(json.connectors)) {
          mergeVaultSummariesIntoConnectors(json.connectors);
        }
        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'Failed to delete encrypted variable',
        };
      } finally {
        setConnectorVaultLoading(false);
      }
    },
    [authFetch, authUser, mergeVaultSummariesIntoConnectors]
  );

  const syncConnectorViaWorker = useCallback(
    async (
      providerId: FitnessConnector['id'],
      xmlOrGpxPayload?: string
    ): Promise<{
      ok: boolean;
      messageId: string;
      messageEn: string;
      syncedCount: number;
      decryptedVarsUsed: string[];
    }> => {
      if (!authUser) {
        setAccountModalOpen(true);
        return {
          ok: false,
          messageId: 'Silakan masuk ke akun Auth0 terlebih dahulu.',
          messageEn: 'Please sign in with your Auth0 account first.',
          syncedCount: 0,
          decryptedVarsUsed: [],
        };
      }

      setConnectorVaultLoading(true);
      try {
        const userWeightKg = bmiHistory[0]?.weightKg ?? 67.2;
        const res = await authFetch('/api/connectors/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            providerId,
            userWeightKg,
            ...(xmlOrGpxPayload ? { xmlOrGpxPayload } : {}),
          }),
        });

        const json = (await res.json()) as {
          ok?: boolean;
          error?: string;
          messageId?: string;
          messageEn?: string;
          syncedWorkouts?: WorkoutEntry[];
          decryptedVarsUsed?: string[];
          connectors?: ConnectorVaultSummary[];
        };

        if (Array.isArray(json.connectors)) {
          mergeVaultSummariesIntoConnectors(json.connectors);
        }

        if (Array.isArray(json.syncedWorkouts) && json.syncedWorkouts.length > 0) {
          setWorkouts((prev) => [...json.syncedWorkouts!, ...prev]);
        }

        return {
          ok: Boolean(res.ok && json.ok),
          messageId:
            json.messageId ||
            json.error ||
            (res.ok ? 'Sinkronisasi konektor selesai.' : `Kode status ${res.status}`),
          messageEn:
            json.messageEn ||
            json.error ||
            (res.ok ? 'Connector sync complete.' : `Status ${res.status}`),
          syncedCount: Array.isArray(json.syncedWorkouts) ? json.syncedWorkouts.length : 0,
          decryptedVarsUsed: Array.isArray(json.decryptedVarsUsed) ? json.decryptedVarsUsed : [],
        };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Network error';
        return {
          ok: false,
          messageId: `Gagal menjalankan sinkronisasi konektor: ${msg}`,
          messageEn: `Failed to execute connector sync: ${msg}`,
          syncedCount: 0,
          decryptedVarsUsed: [],
        };
      } finally {
        setConnectorVaultLoading(false);
      }
    },
    [authFetch, authUser, bmiHistory, mergeVaultSummariesIntoConnectors]
  );

  const toggleConnector = useCallback(
    (id: string) => {
      if (!authUser) {
        setAccountModalOpen(true);
        return;
      }
      void syncConnectorViaWorker(id as FitnessConnector['id']);
    },
    [authUser, syncConnectorViaWorker]
  );

  const addMeal = useCallback(
    (meal: NusantaraMealItem) => {
      if (!authUser) {
        setAccountModalOpen(true);
        return;
      }
      setLoggedMeals((prev) => [
        {
          id: `lm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          mealId: meal.id,
          nameId: meal.nameId,
          nameEn: meal.nameEn,
          caloriesKcal: meal.caloriesKcal,
          proteinG: meal.proteinG,
          carbsG: meal.carbsG,
          fatG: meal.fatG,
          carbonKgCo2e: meal.carbonKgCo2e,
          loggedAt: new Date().toISOString(),
        },
        ...prev,
      ]);
    },
    [authUser]
  );

  const removeMeal = useCallback((id: string) => {
    setLoggedMeals((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const createSportsPost = useCallback(
    (
      draft: Omit<SportsTimelinePost, 'id' | 'createdAt' | 'cheers' | 'cheeredByMe' | 'replies'>
    ) => {
      setSportsPosts((prev) => [
        {
          ...draft,
          id: `sp-${Date.now()}`,
          createdAt: new Date().toISOString(),
          cheers: 1,
          cheeredByMe: true,
          replies: [],
        },
        ...prev,
      ]);
    },
    []
  );

  const toggleSportsCheer = useCallback((postId: string) => {
    setSportsPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const next = !p.cheeredByMe;
        return {
          ...p,
          cheeredByMe: next,
          cheers: Math.max(0, p.cheers + (next ? 1 : -1)),
        };
      })
    );
  }, []);

  const addSportsReply = useCallback((postId: string, authorName: string, body: string) => {
    setSportsPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              replies: [
                ...p.replies,
                {
                  id: `spr-${Date.now()}`,
                  authorName,
                  body,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : p
      )
    );
  }, []);

  const createRecoveryPost = useCallback(
    (
      draft: Omit<
        RecoveryTimelinePost,
        'id' | 'createdAt' | 'encouragements' | 'myReactions' | 'replies'
      >
    ) => {
      setRecoveryPosts((prev) => [
        {
          ...draft,
          id: `rec-${Date.now()}`,
          createdAt: new Date().toISOString(),
          encouragements: { semangat: 1, peluk: 0, bangga: 0 },
          myReactions: ['semangat'],
          replies: [],
        },
        ...prev,
      ]);
    },
    []
  );

  const reactRecoveryPost = useCallback(
    (postId: string, kind: 'semangat' | 'peluk' | 'bangga') => {
      setRecoveryPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          const current = p.myReactions ?? [];
          const has = current.includes(kind);
          return {
            ...p,
            myReactions: has ? current.filter((k) => k !== kind) : [...current, kind],
            encouragements: {
              ...p.encouragements,
              [kind]: Math.max(0, p.encouragements[kind] + (has ? -1 : 1)),
            },
          };
        })
      );
    },
    []
  );

  const addRecoveryReply = useCallback(
    (postId: string, authorName: string, body: string, isAnonymous: boolean) => {
      setRecoveryPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                replies: [
                  ...p.replies,
                  {
                    id: `recr-${Date.now()}`,
                    authorName,
                    isAnonymous,
                    body,
                    createdAt: new Date().toISOString(),
                  },
                ],
              }
            : p
        )
      );
    },
    []
  );

  const saveCheckin = useCallback((entry: DailyWellnessCheckin) => {
    setCheckins((prev) => [entry, ...prev]);
  }, []);

  const getHomeHref = useCallback(
    (targetPortal: PortalService = portal) => getPortalHomeHref(targetPortal, requestHostname),
    [portal, requestHostname]
  );

  const switchPortal = useCallback(
    (nextPortal: PortalService) => {
      onSyncRootPortal(nextPortal);
      router.push('/');
    },
    [onSyncRootPortal, router]
  );

  const activeRouteMeta = findRouteMetaByPath(pathname);

  const contextValue = useMemo<VzWorkspaceContextValue>(
    () => ({
      portal,
      requestHostname,
      lang,
      theme,
      setLang,
      setTheme,
      openAccountModal: () => setAccountModalOpen(true),
      syncRootPortalOverride: onSyncRootPortal,
      switchPortal,
      getHomeHref,
      cityId,
      envData,
      envLoading,
      seedEnvironment,
      refreshEnvironment,
      feedsPayload,
      feedsLoading,
      savedFeedIds,
      seedFeeds,
      refreshHealthFeeds,
      toggleSaveFeed,
      savedReflections,
      addStudyReflection,
      removeStudyReflection,
      culturePosts,
      createCulturePost,
      toggleCultureAppreciation,
      addCultureReply,
      bmiHistory,
      migratedBmiCount,
      addBmiLog,
      deleteBmiLog,
      workouts,
      addWorkout,
      deleteWorkout,
      connectors,
      connectorVaultLoading,
      toggleConnector,
      refreshConnectorVault,
      saveConnectorVars,
      deleteConnectorVar,
      syncConnectorViaWorker,
      loggedMeals,
      addMeal,
      removeMeal,
      sportsPosts,
      createSportsPost,
      toggleSportsCheer,
      addSportsReply,
      recoveryPosts,
      createRecoveryPost,
      reactRecoveryPost,
      addRecoveryReply,
      checkins,
      saveCheckin,
    }),
    [
      portal,
      requestHostname,
      lang,
      theme,
      onSyncRootPortal,
      switchPortal,
      getHomeHref,
      cityId,
      envData,
      envLoading,
      seedEnvironment,
      refreshEnvironment,
      feedsPayload,
      feedsLoading,
      savedFeedIds,
      seedFeeds,
      refreshHealthFeeds,
      toggleSaveFeed,
      savedReflections,
      addStudyReflection,
      removeStudyReflection,
      culturePosts,
      createCulturePost,
      toggleCultureAppreciation,
      addCultureReply,
      bmiHistory,
      migratedBmiCount,
      addBmiLog,
      deleteBmiLog,
      workouts,
      addWorkout,
      deleteWorkout,
      connectors,
      connectorVaultLoading,
      toggleConnector,
      refreshConnectorVault,
      saveConnectorVars,
      deleteConnectorVar,
      syncConnectorViaWorker,
      loggedMeals,
      addMeal,
      removeMeal,
      sportsPosts,
      createSportsPost,
      toggleSportsCheer,
      addSportsReply,
      recoveryPosts,
      createRecoveryPost,
      reactRecoveryPost,
      addRecoveryReply,
      checkins,
      saveCheckin,
    ]
  );

  return (
    <VzWorkspaceContext.Provider value={contextValue}>
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] dark:bg-[#12100E] text-stone-900 dark:text-stone-100">
        <TopBar
          portal={portal}
          lang={lang}
          pathname={pathname}
          homeHref={getHomeHref(portal)}
          authUser={authUser}
          authLoading={authLoading}
          onOpenAccountModal={() => setAccountModalOpen(true)}
        />

        {/* Sub-Header Context Strip (Single-Subdomain VZ Culture pattern: vz.gay / culture.vz.gay + active route + ID/EN + Light/Dark) */}
        <div className="border-b border-stone-200/80 dark:border-stone-800/80 bg-white/75 dark:bg-stone-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <a
                href="https://vz.gay"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white transition-colors"
              >
                <span>vz.gay</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">
                /
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-amber-800 dark:text-amber-400 shadow-2xs">
                <Compass className="w-3.5 h-3.5" />
                <span>culture.vz.gay</span>
              </span>
              <span className="hidden sm:inline text-stone-500 dark:text-stone-400">
                <span aria-hidden="true" className="mr-2 text-stone-300 dark:text-stone-700">
                  ·
                </span>
                {lang === 'id'
                  ? 'Portal Edukasi Budaya Global'
                  : 'International Culture Education'}
              </span>
              {activeRouteMeta && (
                <span className="hidden lg:inline text-stone-600 dark:text-stone-300 font-medium">
                  <span aria-hidden="true" className="mr-2 text-stone-300 dark:text-stone-700">
                    /
                  </span>
                  {lang === 'id' ? activeRouteMeta.labelId : activeRouteMeta.labelEn}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div
                role="group"
                aria-label={lang === 'id' ? 'Bahasa' : 'Language'}
                className="inline-flex items-center p-0.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900"
              >
                <button
                  type="button"
                  aria-pressed={lang === 'id'}
                  onClick={() => setLang('id')}
                  className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    lang === 'id'
                      ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-900'
                      : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  <Globe className="w-3 h-3" />
                  <span>ID</span>
                </button>
                <button
                  type="button"
                  aria-pressed={lang === 'en'}
                  onClick={() => setLang('en')}
                  className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    lang === 'en'
                      ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-900'
                      : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
                aria-label={
                  theme === 'light'
                    ? lang === 'id'
                      ? 'Aktifkan mode gelap'
                      : 'Enable dark mode'
                    : lang === 'id'
                      ? 'Aktifkan mode terang'
                      : 'Enable light mode'
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
              >
                {theme === 'light' ? (
                  <Moon className="w-3.5 h-3.5" />
                ) : (
                  <Sun className="w-3.5 h-3.5" />
                )}
                <span>
                  {theme === 'light'
                    ? lang === 'id'
                      ? 'Gelap'
                      : 'Dark'
                    : lang === 'id'
                      ? 'Terang'
                      : 'Light'}
                </span>
              </button>
            </div>
          </div>
        </div>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>

        <BrandFooter
          portal={portal}
          lang={lang}
          homeHref={getHomeHref(portal)}
          onSwitchPortal={switchPortal}
        />

        <AccountModal
          open={accountModalOpen}
          onClose={() => setAccountModalOpen(false)}
          portal={portal}
          lang={lang}
          theme={theme}
          setLang={setLang}
          setTheme={setTheme}
          guestBmiCount={!authUser ? bmiHistory.length : 0}
          migratedBmiCount={migratedBmiCount}
        />
      </div>
    </VzWorkspaceContext.Provider>
  );
}
