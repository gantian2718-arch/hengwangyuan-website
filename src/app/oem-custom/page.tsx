import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

const title = 'OEM & Custom Deep-Drawn Stainless Steel Trays | Hengwangyuan';
const description =
  'Submit dimensioned drawings or physical samples for custom commercial steamer trays, deep-drawn stainless steel plates, and equipment-specific trays from Boxing, Shandong.';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/oem-custom',
  image: SITE_CONFIG.factoryOgImage,
  imageAlt: SITE_CONFIG.factoryOgAlt,
});

export default function OemCustomPage() {
  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'OEM & Custom Commercial Kitchen Tray Manufacturing',
    serviceType: 'Deep-drawn stainless steel and aluminum tray manufacturing',
    provider: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
    url: `${SITE_CONFIG.baseUrl}/oem-custom`,
    description,
  };

  const breadcrumbLd = buildBreadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'OEM & Custom', path: '/oem-custom' },
  ]);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([serviceLd, breadcrumbLd]),
        }}
      />
      <p className="text-sm font-semibold tracking-widest text-slate-600 uppercase">
        Hengwangyuan / OEM &amp; Custom Manufacturing
      </p>
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
        OEM &amp; Custom Commercial Tray Manufacturing
      </h1>
      <p className="mt-4 text-lg leading-8 text-slate-600">
        Designed for commercial steamer manufacturers, bakery oven builders,
        and food equipment makers who need catalog-matched or custom-drawn trays
        verified against equipment rail dimensions before bulk production.
      </p>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold">What Can Be Reviewed for OEM Orders</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            {
              title: 'Footprint & Depth Verification',
              body: 'Compare your cabinet rails against our 6 standard catalog footprints (300×400mm to 500×700mm) or send a CAD drawing for tooling review.',
            },
            {
              title: 'Material Grade & Thickness',
              body: 'Catalog models span SS 201, SS 304, SS 410, and Aluminum. Specify your target grade, sheet thickness (mm), and target unit weight.',
            },
            {
              title: 'Base & Perforation Patterns',
              body: 'Choose solid bases, standard drainage perforations, large-hole or small-hole rice cake patterns, welded corners, or custom profiles.',
            },
            {
              title: 'Surface & Coating Requests',
              body: 'Catalog includes non-stick coated 400×600mm trays. Share operating temperature and cleaning chemistry when requesting coated or brushed finishes.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200 p-5 bg-white"
            >
              <h3 className="font-semibold text-lg text-slate-900">
                {card.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-6">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold">4-Step OEM Quotation Workflow</h2>
        <ol className="space-y-3 list-decimal pl-5 text-slate-700 leading-7">
          <li>
            <strong>Share drawing or measurements:</strong> Send outer rim
            length × width, overall height, internal depth, rim width, corner
            radius, hole pattern, material grade, and required thickness.
          </li>
          <li>
            <strong>Available tooling check:</strong> We check your drawing
            against available factory tooling before quoting so you know whether
            an existing profile fits or custom tooling is needed.
          </li>
          <li>
            <strong>Sample &amp; rack-fit verification:</strong> Confirm rail
            overlap, side-wall clearance, door clearance, and finished unit
            weight on a sample before bulk production.
          </li>
          <li>
            <strong>Written order confirmation:</strong> Confirm MOQ, unit
            weight, packing, lead time, and delivery terms in writing per order.
          </li>
        </ol>
      </section>

      <section className="mt-10 rounded-xl bg-slate-100 p-6 space-y-4">
        <h2 className="text-xl font-bold">OEM RFQ Checklist</h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
          <li>Dimensioned drawing (PDF/CAD) or physical sample details</li>
          <li>Material grade (SS 304 / SS 201 / SS 410 / Aluminum) and target thickness</li>
          <li>Solid or perforated base (include hole diameter and pitch if applicable)</li>
          <li>Estimated batch quantity, packing preference, and destination port</li>
        </ul>
        <div className="flex flex-wrap gap-4 pt-2 items-center">
          <Link
            href="/contact?product=OEM%20Custom%20Tray%20Inquiry"
            className="inline-block rounded-lg bg-gray-900 hover:bg-gray-800 px-5 py-3 text-sm font-medium text-white transition-colors"
          >
            Submit an OEM Drawing Inquiry →
          </Link>
          <Link href="/ranges/special-shape" className="text-sm underline underline-offset-4">
            View Special Shape Catalog Models
          </Link>
          <Link href="/measure-tray" className="text-sm underline underline-offset-4">
            How to Measure a Replacement Tray
          </Link>
        </div>
      </section>
    </article>
  );
}
