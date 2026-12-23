import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

const title = 'International Export & Shipping Preparation Guide | Hengwangyuan';
const description =
  'Practical export sourcing checklist for international commercial kitchen tray buyers: specification confirmation, sample fit checks, packing preferences, and destination port quoting.';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/export-markets',
  image: SITE_CONFIG.defaultOgImage,
  imageAlt: SITE_CONFIG.defaultOgAlt,
});

export default function ExportMarketsPage() {
  const breadcrumbLd = buildBreadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Export & Shipping Guide', path: '/export-markets' },
  ]);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
      />
      <p className="text-sm font-semibold tracking-widest text-slate-600 uppercase">
        Hengwangyuan / International Buyers
      </p>
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
        International Export &amp; Shipping Preparation Guide
      </h1>
      <p className="mt-4 text-lg leading-8 text-slate-600">
        A concise preparation checklist for overseas importers, kitchenware
        wholesalers, and food equipment builders ordering stainless steel
        steamer trays and aluminum baking pans from Boxing County, Shandong,
        China.
      </p>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold">
          1. Confirm Technical Specifications Before Freight Quoting
        </h2>
        <p className="text-slate-700 leading-7">
          Commercial trays nest during packing, so carton volume and gross
          weight depend directly on sheet thickness, finished depth, rim
          profile, and material grade. Finalize your model list and dimensions
          first so export packing estimates are accurate.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-slate-700">
          <li>Confirm exact outer rim length × width and internal depth (mm)</li>
          <li>Confirm material grade per SKU (SS 201, SS 304, SS 410, or Aluminum)</li>
          <li>Confirm solid vs. perforated base (and hole pattern where applicable)</li>
          <li>Verify rack fit with a drawing or sample before bulk production</li>
        </ul>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold">
          2. Information to Include for Export Quotations
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            {
              title: 'Destination Port & Trade Terms',
              body: 'Specify your receiving seaport or delivery city and preferred Incoterms (confirmed in writing per quotation).',
            },
            {
              title: 'Order Mix & Quantities',
              body: 'List estimated quantities per SKU so we can confirm MOQ, carton counts, and whether LCL or FCL consolidation fits your shipment.',
            },
            {
              title: 'Packing & Labeling Preferences',
              body: 'Advise any palletization, carton marking, barcode, or protective interleaving preferences for transit.',
            },
            {
              title: 'Destination Compliance Requirements',
              body: 'Confirm any local customs documents or food-contact material requirements needed by your import broker prior to order confirmation.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 p-5 bg-white"
            >
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-6">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-xl bg-slate-100 p-6 space-y-4">
        <h2 className="text-xl font-bold">Ready to Request an Export Quote?</h2>
        <p className="text-sm text-slate-700">
          Shipping routing, transit time, export port, packing specs, MOQ, and
          payment terms are confirmed in writing for each order.
        </p>
        <div className="flex flex-wrap gap-4 items-center">
          <Link
            href="/contact?product=International%20Export%20Inquiry"
            className="inline-block rounded-lg bg-gray-900 hover:bg-gray-800 px-5 py-3 text-sm font-medium text-white transition-colors"
          >
            Request an Export Quotation →
          </Link>
          <Link href="/distributors" className="text-sm underline underline-offset-4">
            Wholesale Assortment Matrix
          </Link>
          <Link href="/specs" className="text-sm underline underline-offset-4">
            Full Catalog Specs
          </Link>
        </div>
      </section>
    </article>
  );
}
