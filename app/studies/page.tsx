import type { Metadata } from 'next';
import { StudiesPageClient } from '@/components/pages/StudiesPageClient';
import { buildPageMetadata, buildPortalJsonLd, getPortalBrandMeta } from '@/lib/serviceBrand';

export function generateMetadata(): Metadata {
  return buildPageMetadata('culture', 'studies');
}

export default function StudiesPage() {
  const brand = getPortalBrandMeta('culture.vz.gay');
  const jsonLd = buildPortalJsonLd(brand, 'studies');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StudiesPageClient />
    </>
  );
}
