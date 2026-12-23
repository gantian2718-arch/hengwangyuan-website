import type { Metadata } from 'next';
import Link from 'next/link';
import { productCategories } from '@/data/products';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

const title = 'Wholesale & Distributor Supply — Commercial Kitchen Trays | Hengwangyuan';
const description =
  'Factory-direct wholesale catalog of 28 commercial stainless steel steamer trays and aluminum baking pans across 6 product ranges for kitchenware distributors and importers.';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/distributors',
  image: SITE_CONFIG.defaultOgImage,
  imageAlt: SITE_CONFIG.defaultOgAlt,
});

export default function DistributorsPage() {
  const breadcrumbLd = buildBreadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Distributors & Wholesale', path: '/distributors' },
  ]);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
      />
      <p className="text-sm font-semibold tracking-widest text-slate-600 uppercase">
        Hengwangyuan / Wholesale &amp; Distributors
      </p>
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
        Wholesale &amp; Distributor Supply for Commercial Kitchen Trays
      </h1>
      <p className="mt-4 text-lg leading-8 text-slate-600 max-w-3xl">
        Source standard replacement trays and baking pans directly from
        Hengwangyuan Stretch Products Factory in Xingfu Town, Boxing County,
        Shandong, China. Compare all 6 catalog ranges below and request a
        written multi-SKU quotation.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Catalog Assortment Matrix (28 Models)</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
              <tr>
                <th className="py-3 px-4 font-semibold">Product Range</th>
                <th className="py-3 px-4 font-semibold">Models</th>
                <th className="py-3 px-4 font-semibold">Catalog Footprints</th>
                <th className="py-3 px-4 font-semibold">Listed Materials</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {productCategories.map((cat) => {
                const footprints = Array.from(
                  new Set(cat.products.map((p) => p.dimensions))
                ).join(', ');
                const mats = Array.from(
                  new Set(cat.products.flatMap((p) => p.materials))
                )
                  .map((m) => (m === 'Aluminum' ? m : `SS ${m}`))
                  .join(' / ');
                return (
                  <tr key={cat.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-medium">
                      <Link
                        href={`/ranges/${cat.slug}`}
                        className="underline underline-offset-4 text-slate-900"
                      >
                        {cat.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4">{cat.products.length}</td>
                    <td className="py-3 px-4 text-slate-600">{footprints}</td>
                    <td className="py-3 px-4 text-slate-600">{mats}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 grid sm:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 p-6">
          <h2 className="text-xl font-bold">What to Include in a Wholesale RFQ</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-slate-700">
            <li>Selected catalog model IDs, footprints, and solid/perforated base types</li>
            <li>Target material grade per SKU (SS 201, SS 304, SS 410, or Aluminum)</li>
            <li>Estimated quantity per SKU and desired sheet thickness or unit weight</li>
            <li>Packing preferences and destination port or city</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 p-6">
          <h2 className="text-xl font-bold">Confirmed in Writing Per Quote</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-slate-700">
            <li>Unit pricing by grade, thickness, and order volume</li>
            <li>Finished unit weight (g/kg) and dimensional details</li>
            <li>Per-SKU minimum order quantity (MOQ) and sample terms</li>
            <li>Production lead time, carton packing, and delivery terms</li>
          </ul>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-4 items-center">
        <Link
          href="/contact?product=Distributor%20Wholesale%20Inquiry"
          className="inline-block rounded-lg bg-gray-900 hover:bg-gray-800 px-5 py-3 text-sm font-medium text-white transition-colors"
        >
          Request a Wholesale Quotation →
        </Link>
        <Link href="/products" className="text-sm underline underline-offset-4">
          Browse All 28 Catalog Models
        </Link>
        <Link href="/specs" className="text-sm underline underline-offset-4">
          View Full Spec Sheet
        </Link>
      </div>
    </article>
  );
}
