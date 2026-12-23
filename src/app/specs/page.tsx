import type { Metadata } from 'next';
import Link from 'next/link';
import { products, productCategories } from '@/data/products';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

const title = 'Corporate Entity & Complete 28-Model Tray Specification Reference | Hengwangyuan';
const description =
  'Verified corporate entity profile and complete 28-model specification matrix for Hengwangyuan Stretch Products Factory in Boxing County, Shandong, China.';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/specs',
  image: SITE_CONFIG.defaultOgImage,
  imageAlt: SITE_CONFIG.defaultOgAlt,
});

export default function SpecsPage() {
  const datasetLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Hengwangyuan Commercial Kitchen Tray Catalog Specifications',
    description,
    url: `${SITE_CONFIG.baseUrl}/specs`,
    creator: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
    distribution: [
      {
        '@type': 'DataDownload',
        encodingFormat: 'application/json',
        contentUrl: `${SITE_CONFIG.baseUrl}/specs.json`,
      },
      {
        '@type': 'DataDownload',
        encodingFormat: 'text/plain',
        contentUrl: `${SITE_CONFIG.baseUrl}/llms.txt`,
      },
    ],
  };

  const breadcrumbLd = buildBreadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Entity & Specifications', path: '/specs' },
  ]);

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([datasetLd, breadcrumbLd]),
        }}
      />
      <p className="text-sm font-semibold tracking-widest text-slate-600 uppercase">
        Hengwangyuan / Entity &amp; Specification Reference
      </p>
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
        Corporate Entity &amp; Complete 28-Model Tray Specifications
      </h1>
      <p className="mt-4 text-lg leading-8 text-slate-600 max-w-3xl">
        Canonical manufacturer details and full online catalog reference.
        Machine-readable copies are available at{' '}
        <a href="/specs.json" className="underline underline-offset-4">
          /specs.json
        </a>{' '}
        and{' '}
        <a href="/llms.txt" className="underline underline-offset-4">
          /llms.txt
        </a>
        .
      </p>

      {/* Entity Facts */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Verified Entity Profile</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-slate-200">
              <tr>
                <th className="py-3 px-4 bg-slate-50 font-semibold w-56">Manufacturer Name</th>
                <td className="py-3 px-4">{SITE_CONFIG.factoryName}</td>
              </tr>
              <tr>
                <th className="py-3 px-4 bg-slate-50 font-semibold">Brand Name</th>
                <td className="py-3 px-4">{SITE_CONFIG.brandName}</td>
              </tr>
              <tr>
                <th className="py-3 px-4 bg-slate-50 font-semibold">Official Website</th>
                <td className="py-3 px-4">{SITE_CONFIG.baseUrl}/</td>
              </tr>
              <tr>
                <th className="py-3 px-4 bg-slate-50 font-semibold">Location</th>
                <td className="py-3 px-4">{SITE_CONFIG.address.displayLine}</td>
              </tr>
              <tr>
                <th className="py-3 px-4 bg-slate-50 font-semibold">Sales Email</th>
                <td className="py-3 px-4">{SITE_CONFIG.email}</td>
              </tr>
              <tr>
                <th className="py-3 px-4 bg-slate-50 font-semibold">Phone / WhatsApp</th>
                <td className="py-3 px-4">{SITE_CONFIG.telephoneDisplay}</td>
              </tr>
              <tr>
                <th className="py-3 px-4 bg-slate-50 font-semibold">Official Instagram</th>
                <td className="py-3 px-4">{SITE_CONFIG.instagramUrl}</td>
              </tr>
              <tr>
                <th className="py-3 px-4 bg-slate-50 font-semibold">Online Catalog Scope</th>
                <td className="py-3 px-4">
                  {products.length} standard models across {productCategories.length} product ranges and 6 nominal footprints (300×400mm, 350×450mm, 400×600mm, 435×635mm, 500×500mm, 500×700mm)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Complete 28-SKU Table */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Complete 28-Model Specification Table</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
              <tr>
                <th className="py-3 px-4 font-semibold">SKU ID</th>
                <th className="py-3 px-4 font-semibold">Model Name</th>
                <th className="py-3 px-4 font-semibold">Range</th>
                <th className="py-3 px-4 font-semibold">Nominal Size</th>
                <th className="py-3 px-4 font-semibold">Type</th>
                <th className="py-3 px-4 font-semibold">Listed Materials</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-mono text-xs text-slate-600">{p.id}</td>
                  <td className="py-2.5 px-4 font-medium">
                    <Link
                      href={`/products/${p.id}`}
                      className="underline underline-offset-4 text-slate-900"
                    >
                      {p.name}
                    </Link>
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">{p.categoryName}</td>
                  <td className="py-2.5 px-4">{p.dimensions}</td>
                  <td className="py-2.5 px-4 text-slate-600">{p.type}</td>
                  <td className="py-2.5 px-4 text-slate-600">
                    {p.materials.map((m) => (m === 'Aluminum' ? m : `SS ${m}`)).join(', ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Confirmed Per Quotation */}
      <section className="mt-10 rounded-xl bg-slate-100 p-6 space-y-3">
        <h2 className="text-xl font-bold">Parameters Confirmed in Writing Per Quotation</h2>
        <p className="text-sm text-slate-700 leading-6">
          To prevent inaccurate assumptions, the following order-specific
          parameters are not published as fixed website values and are confirmed
          in writing for each quotation: sheet thickness (mm), finished internal
          depth (except 30mm and 45mm aluminum baking trays), finished unit
          weight (g/kg), hole diameter and pitch, dimensional tolerances, MOQ,
          sample terms, production lead time, third-party material test
          documentation, packing configuration, and freight/Incoterms.
        </p>
        <div className="pt-2 flex flex-wrap gap-4 items-center">
          <Link
            href="/contact?product=Specification%20Quotation%20Request"
            className="inline-block rounded-lg bg-gray-900 hover:bg-gray-800 px-5 py-3 text-sm font-medium text-white transition-colors"
          >
            Request Written Specifications &amp; Quote →
          </Link>
          <Link href="/faq" className="text-sm underline underline-offset-4">
            Read Procurement FAQ
          </Link>
        </div>
      </section>
    </article>
  );
}
