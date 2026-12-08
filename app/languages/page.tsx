import type { Metadata } from 'next';
import { LanguagesPageClient } from '@/components/pages/LanguagesPageClient';
import { buildPageMetadata, buildPortalJsonLd, getPortalBrandMeta } from '@/lib/serviceBrand';

export function generateMetadata(): Metadata {
  return buildPageMetadata('culture', 'languages');
}

export default function LanguagesPage() {
  const brand = getPortalBrandMeta('culture.vz.gay');
  const jsonLd = buildPortalJsonLd(brand, 'languages');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LanguagesPageClient />
    </>
  );
}
