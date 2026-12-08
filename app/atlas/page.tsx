import type { Metadata } from 'next';
import { AtlasPageClient } from '@/components/pages/AtlasPageClient';
import { buildPageMetadata, buildPortalJsonLd, getPortalBrandMeta } from '@/lib/serviceBrand';

export function generateMetadata(): Metadata {
  return buildPageMetadata('culture', 'atlas');
}

export default function AtlasPage() {
  const brand = getPortalBrandMeta('culture.vz.gay');
  const jsonLd = buildPortalJsonLd(brand, 'atlas');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AtlasPageClient />
    </>
  );
}
