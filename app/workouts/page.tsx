import type { Metadata } from 'next';
import { StudiesPageClient } from '@/components/pages/StudiesPageClient';
import { buildPageMetadata } from '@/lib/serviceBrand';

export function generateMetadata(): Metadata {
  return buildPageMetadata('culture', 'studies');
}

export default function WorkoutsAliasPage() {
  return <StudiesPageClient />;
}
