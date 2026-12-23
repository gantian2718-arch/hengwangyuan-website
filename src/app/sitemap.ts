import type { MetadataRoute } from 'next';
import { products, productCategories } from '@/data/products';
import { SITE_CONFIG } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE_CONFIG.lastModified);
  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/products', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/tray-guide', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/measure-tray', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/faq', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/oem-custom', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/distributors', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/applications', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/export-markets', changeFrequency: 'monthly', priority: 0.75 },
    { path: '/specs', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
  ];

  return [
    ...staticRoutes.map(({ path, changeFrequency, priority }) => ({
      url: SITE_CONFIG.baseUrl + path,
      lastModified,
      changeFrequency,
      priority,
    })),
    ...productCategories.map((c) => ({
      url: `${SITE_CONFIG.baseUrl}/ranges/${c.slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    ...products.map((p) => ({
      url: `${SITE_CONFIG.baseUrl}/products/${p.id}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
  ];
}
