import type { Metadata } from 'next';
import { PortalOverviewHub } from '@/components/PortalOverviewHub';
import { fetchOutdoorEnvironmentReadiness } from '@/lib/environmentMonitor';
import { aggregateOfficialHealthFeeds } from '@/lib/rssParser';
import { buildPortalJsonLd, getPortalBrandMeta } from '@/lib/serviceBrand';

export const dynamic = 'force-dynamic';

const brand = getPortalBrandMeta('culture.vz.gay');

export const metadata: Metadata = {
  title: brand.pageTitle,
  description: brand.seoDescription,
  alternates: { canonical: brand.canonicalUrl },
};

export default async function CulturePortalPage() {
  const [initialEnvironment, initialFeeds] = await Promise.all([
    fetchOutdoorEnvironmentReadiness('yogyakarta'),
    aggregateOfficialHealthFeeds(),
  ]);
  const jsonLd = buildPortalJsonLd(brand);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortalOverviewHub
        portal="culture"
        initialEnvironment={initialEnvironment}
        initialFeeds={initialFeeds}
      />
    </>
  );
}
