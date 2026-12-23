import type { Metadata } from 'next';

export const SITE_CONFIG = {
  brandName: 'Hengwangyuan',
  factoryName: 'Hengwangyuan Stretch Products Factory',
  baseUrl: 'https://www.hengwangyuan.xyz',
  email: 'gantian2718@gmail.com',
  telephone: '+8619015436877',
  telephoneDisplay: '+86 190 1543 6877',
  whatsappUrl: 'https://wa.me/8619015436877',
  instagramUrl: 'https://www.instagram.com/hengwangyuan/',
  address: {
    streetAddress: 'Xingfu Town, Boxing County',
    addressLocality: 'Binzhou',
    addressRegion: 'Shandong',
    addressCountry: 'CN',
    displayLine: 'Xingfu Town, Boxing County, Binzhou, Shandong, China',
  },
  defaultOgImage: '/images/og/default-tray.jpg',
  defaultOgAlt: 'Hengwangyuan commercial stainless steel perforated steamer tray',
  factoryOgImage: '/press.jpg',
  factoryOgAlt: 'Hydraulic press workshop at Hengwangyuan Stretch Products Factory in Boxing County, Shandong',
  lastModified: '2026-12-22',
} as const;

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function getVerificationMetadata(): Metadata['verification'] | undefined {
  const gsc = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || '7WjsakGH41-5C7cYds0-l2pmkMcZepLlfk4y_8LvgB0';
  const bing = process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim();
  if (!gsc && !bing) return undefined;
  return {
    ...(gsc ? { google: gsc } : {}),
    ...(bing ? { other: { 'msvalidate.01': bing } } : {}),
  };
}

const GA4_ID_PATTERN = /^G-[A-Z0-9]{6,15}$/;

export function getActiveGa4Id(): string | null {
  if (process.env.NEXT_PUBLIC_GA4_ENABLED !== 'true') return null;
  const id = process.env.NEXT_PUBLIC_GA4_ID?.trim() || '';
  return GA4_ID_PATTERN.test(id) ? id : null;
}

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
}): Metadata {
  const image = input.image || SITE_CONFIG.defaultOgImage;
  const imageAlt = input.imageAlt || input.title;
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: input.path },
    openGraph: {
      title: input.title,
      description: input.description,
      url: input.path,
      siteName: SITE_CONFIG.brandName,
      locale: 'en_US',
      type: input.type || 'website',
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: input.title,
      description: input.description,
      images: [image],
    },
  };
}

export function buildOrganizationAndWebsiteLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.baseUrl}/#organization`,
      name: SITE_CONFIG.factoryName,
      alternateName: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.baseUrl}/`,
      email: SITE_CONFIG.email,
      telephone: SITE_CONFIG.telephone,
      sameAs: [SITE_CONFIG.instagramUrl],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.telephone,
        email: SITE_CONFIG.email,
        contactType: 'sales',
        availableLanguage: ['en', 'zh'],
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.address.streetAddress,
        addressLocality: SITE_CONFIG.address.addressLocality,
        addressRegion: SITE_CONFIG.address.addressRegion,
        addressCountry: SITE_CONFIG.address.addressCountry,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_CONFIG.baseUrl}/#website`,
      url: `${SITE_CONFIG.baseUrl}/`,
      name: SITE_CONFIG.brandName,
      publisher: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
    },
  ];
}

export function buildBreadcrumbLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_CONFIG.baseUrl}/` : `${SITE_CONFIG.baseUrl}${item.path}`,
    })),
  };
}
