import type { Metadata } from 'next';
import { LanguagesPageClient } from '@/components/pages/LanguagesPageClient';
import { buildPageMetadata } from '@/lib/serviceBrand';

export function generateMetadata(): Metadata {
  return buildPageMetadata('culture', 'languages');
}

export default function DirectoryAliasPage() {
  return <LanguagesPageClient />;
}
