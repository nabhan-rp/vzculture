import type { Metadata } from 'next';
import { AtlasPageClient } from '@/components/pages/AtlasPageClient';
import { buildPageMetadata } from '@/lib/serviceBrand';

export function generateMetadata(): Metadata {
  return buildPageMetadata('culture', 'atlas');
}

export default function BmiAliasPage() {
  return <AtlasPageClient />;
}
