'use client';

import dynamic from 'next/dynamic';
import { useAuth0Vz } from '@/components/Auth0ProviderClient';
import { ModuleLoadingSkeleton } from '@/components/ModuleLoadingSkeleton';
import { PageHeaderStrip } from '@/components/PageHeaderStrip';
import { useVzWorkspace } from '@/components/VzWorkspaceProvider';

const ConnectorsAndNutritionPanel = dynamic(
  () =>
    import('@/components/fit/ConnectorsAndNutritionPanel').then(
      (mod) => mod.ConnectorsAndNutritionPanel
    ),
  {
    loading: () => <ModuleLoadingSkeleton rows={6} />,
  }
);

export function ConnectorsPageClient() {
  const { user: authUser } = useAuth0Vz();
  const {
    lang,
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

  const latestWeightKg = bmiHistory[0]?.weightKg ?? 67.2;

  return (
    <div className="space-y-6">
      <PageHeaderStrip
        portal="culture"
        routePath="/feeds"
        breadcrumbLabel={
          lang === 'id' ? 'Brankas Konektor Arsip' : 'Encrypted Archive Connectors'
        }
        title={
          lang === 'id'
            ? 'Brankas Konektor Museum Terenkripsi AES-256-GCM & Warisan Kuliner'
            : 'AES-256-GCM Encrypted Museum Connectors Vault & Culinary Heritage'
        }
        description={
          lang === 'id'
            ? 'Kelola kredensial OAuth 2.0 dan kunci API koleksi terbuka (Europeana, Smithsonian, UNESCO, Wikidata, VZ Green) dengan enkripsi AES-256-GCM per akun.'
            : 'Manage OAuth 2.0 credentials and open culture API keys (Europeana, Smithsonian, UNESCO, Wikidata, VZ Green) with per-account AES-256-GCM encryption.'
        }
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
