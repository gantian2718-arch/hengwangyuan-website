import type { Metadata } from 'next';
import ProductsClient from './ProductsClient';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Commercial Steamer Tray & Baking Pan Catalog | Hengwangyuan',
  description:
    'Browse 28 commercial tray models across 6 ranges: stainless steel drawn plates, non-stick trays, rice cake plates, special shapes, aluminum pans, and welded trays.',
  path: '/products',
});

export default function ProductsPage() {
  const collectionLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Commercial Steamer Tray & Baking Pan Catalog',
      url: `${SITE_CONFIG.baseUrl}/products`,
      isPartOf: { '@id': `${SITE_CONFIG.baseUrl}/#website` },
    },
    buildBreadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionLd) }}
      />
      <ProductsClient />
    </>
  );
}
