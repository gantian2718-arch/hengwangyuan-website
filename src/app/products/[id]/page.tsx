import type { Metadata } from 'next';
import { products, getProductById } from '@/data/products';
import { notFound } from 'next/navigation';
import Detail from './detail';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

type Args = { params: Promise<{ id: string }> };

export const generateStaticParams = () => products.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const p = getProductById((await params).id);
  if (!p) notFound();
  return buildPageMetadata({
    title: `${p.name} | Hengwangyuan`,
    description: p.description,
    path: `/products/${p.id}`,
    image: p.images[0].image,
    imageAlt: `${p.name} (${p.dimensions})`,
  });
}

export default async function Page({ params }: Args) {
  const p = getProductById((await params).id);
  if (!p) notFound();

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    sku: p.id,
    category: p.categoryName,
    url: `${SITE_CONFIG.baseUrl}/products/${p.id}`,
    manufacturer: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
    material: p.materials.map((m) =>
      m === 'Aluminum' ? m : `Stainless steel ${m}`
    ),
    additionalProperty: {
      '@type': 'PropertyValue',
      name: 'Footprint',
      value: p.dimensions,
    },
    description: p.description,
    image: `${SITE_CONFIG.baseUrl}${p.images[0].image}`,
    brand: { '@type': 'Brand', name: SITE_CONFIG.brandName },
  };

  const breadcrumbLd = buildBreadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: p.categoryName, path: `/ranges/${p.categoryId}` },
    { name: p.name, path: `/products/${p.id}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([productLd, breadcrumbLd]),
        }}
      />
      <Detail p={p} />
    </>
  );
}
