'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useAuth0Vz } from '@/components/Auth0ProviderClient';
import { ModuleLoadingSkeleton } from '@/components/ModuleLoadingSkeleton';
import { PageHeaderStrip } from '@/components/PageHeaderStrip';
import { useVzWorkspace } from '@/components/VzWorkspaceProvider';
import type { HealthFeedsPayload } from '@/lib/types';

const HealthRssPanel = dynamic(
  () => import('@/components/health/HealthRssPanel').then((mod) => mod.HealthRssPanel),
  {
    loading: () => <ModuleLoadingSkeleton rows={4} />,
  }
);

const ConnectorsAndNutritionPanel = dynamic(
  () =>
    import('@/components/fit/ConnectorsAndNutritionPanel').then(
      (mod) => mod.ConnectorsAndNutritionPanel
    ),
  {
    loading: () => <ModuleLoadingSkeleton rows={5} />,
  }
);

interface FeedsPageClientProps {
  initialFeeds: HealthFeedsPayload;
}

export function FeedsPageClient({ initialFeeds }: FeedsPageClientProps) {
  const { user: authUser } = useAuth0Vz();
  const {
    lang,
    feedsPayload,
    feedsLoading,
    savedFeedIds,
    seedFeeds,
    refreshHealthFeeds,
    toggleSaveFeed,
    connectors,
    connectorVaultLoading,
    loggedMeals,
    bmiHistory,
    openAccountModal,
    saveConnectorVars,
    deleteConnectorVar,
    syncConnectorViaWorker,
    addWorkout,
    addMeal,
    removeMeal,
  } = useVzWorkspace();

  useEffect(() => {
    seedFeeds(initialFeeds);
  }, [initialFeeds, seedFeeds]);

  const latestWeightKg = bmiHistory[0]?.weightKg ?? 67.2;

  return (
    <div className="space-y-8">
      <PageHeaderStrip
        portal="culture"
        routePath="/feeds"
        breadcrumbLabel={
          lang === 'id' ? 'RSS Budaya & Brankas Arsip' : 'Cultural RSS & Archive Vault'
        }
        title={
          lang === 'id'
            ? 'Agregasi RSS Budaya Resmi & Brankas Konektor Arsip'
            : 'Official Cultural RSS Aggregator & Museum Archive Connectors'
        }
        description={
          lang === 'id'
            ? 'Umpan langsung dari Kemendikbudristek Indonesiana, ANTARA Kebudayaan, UNESCO World Heritage, Smithsonian, dan Europeana, dilengkapi brankas akses koleksi terbuka yang terlindungi serta katalog warisan kuliner Nusantara.'
            : 'Live bulletins from Kemendikbudristek Indonesiana, ANTARA Culture, UNESCO World Heritage, Smithsonian, and Europeana, paired with a protected open culture archive vault and Nusantara culinary heritage catalog.'
        }
      />

      <HealthRssPanel
        lang={lang}
        payload={feedsPayload ?? initialFeeds}
        loading={feedsLoading}
        savedIds={savedFeedIds}
        onRefresh={refreshHealthFeeds}
        onToggleSave={toggleSaveFeed}
      />

      <ConnectorsAndNutritionPanel
        lang={lang}
        authUser={authUser}
        connectors={connectors}
        vaultLoading={connectorVaultLoading}
        loggedMeals={loggedMeals}
        userWeightKg={latestWeightKg}
        onOpenAccountModal={openAccountModal}
        onSaveConnectorVars={saveConnectorVars}
        onDeleteConnectorVar={deleteConnectorVar}
        onSyncConnectorViaWorker={syncConnectorViaWorker}
        onImportGpxWorkout={addWorkout}
        onAddMeal={addMeal}
        onRemoveMeal={removeMeal}
      />
    </div>
  );
}
