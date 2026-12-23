import type { Metadata } from 'next';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Request a Factory Quote for Commercial Trays | Hengwangyuan',
  description:
    'Request a quotation for commercial stainless steel steamer trays, drawn plates, aluminum baking pans, or custom-sized trays directly from Boxing County, Shandong.',
  path: '/contact',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  const contactLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Request a Factory Quote for Commercial Trays',
      url: `${SITE_CONFIG.baseUrl}/contact`,
      mainEntity: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
    },
    buildBreadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactLd) }}
      />
      {children}
    </>
  );
}
