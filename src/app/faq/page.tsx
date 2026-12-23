import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

const title = 'Commercial Steamer Tray & Baking Pan Procurement FAQ | Hengwangyuan';
const description =
  'Answers for wholesale and OEM buyers on stainless steel grades (SS 304, 201, 410), solid vs. perforated trays, rack measurement, custom drawing review, and quotations.';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/faq',
  image: SITE_CONFIG.defaultOgImage,
  imageAlt: SITE_CONFIG.defaultOgAlt,
  type: 'article',
});

const faqItems = [
  {
    q: 'What stainless steel grades and materials are available in the catalog?',
    a: 'Hengwangyuan lists catalog models in SS 201, SS 304, SS 410, and Aluminum depending on the SKU. For example, 435×635mm drawn plates are listed in SS 304, aluminum baking trays (400×600×30mm and 400×600×45mm) are Aluminum, and standard 300×400mm, 350×450mm, 400×600mm, and 500×500mm drawn plates list SS 201, SS 304, and SS 410. Confirm the target grade and local food-contact requirements for your destination market before ordering.',
  },
  {
    q: 'How should buyers compare factory tray quotes accurately?',
    a: 'Do not compare quotes by nominal footprint alone (such as "400×600mm tray"). Always request written confirmation of four parameters: material grade, raw sheet thickness (mm), finished unit weight (g or kg), and finished internal depth plus rim dimensions.',
  },
  {
    q: 'Should I choose a perforated or solid steamer tray?',
    a: 'Use a perforated base when steam must pass through the bottom and condensate or liquids should drain. Choose a solid base when retaining liquids, sauces, or fine ingredients that could fall through openings. For rice cakes or fine particles, compare large-hole and small-hole 400×600mm rice cake plates and check liner compatibility.',
  },
  {
    q: 'Will a nominal 400×600mm tray automatically fit my steamer or oven rack?',
    a: 'No. Nominal dimensions alone cannot guarantee rack fit. Measure outer rim length and width edge-to-edge, overall height and internal depth, clear gap between the two supporting ledges, wall-to-wall spacing, rear stop position, and vertical clearance between tiers. Verify with a drawing or physical sample before bulk production.',
  },
  {
    q: 'Can a 400×600mm tray substitute for a Gastronorm GN 1/1 pan?',
    a: 'No. A 400×600mm tray and a GN 1/1 pan (530×325mm) have different footprints and rim support geometry. Always check the equipment drawing and rack support dimensions rather than assuming interchangeability.',
  },
  {
    q: 'What standard footprints and product ranges does Hengwangyuan offer?',
    a: 'Our online catalog includes 28 models across 6 ranges and 6 nominal footprints (300×400mm, 350×450mm, 400×600mm, 435×635mm, 500×500mm, and 500×700mm): Stainless Steel Drawn Plates, Non-stick Plates, Rice Cake Plates, Special Shape Plates, Aluminum Baking Trays (30mm and 45mm heights), and 500×700mm Welded Plates.',
  },
  {
    q: 'Can you review custom tray sizes or OEM drawings?',
    a: 'Yes. Send your dimensioned drawing (with outer rim, internal depth, corner radius, sheet thickness, grade, and hole pattern) or a physical sample. We review your specifications against available tooling before quoting standard or custom options.',
  },
  {
    q: 'What information is needed for non-stick or specialty surface requests?',
    a: 'Share your expected operating temperature, cooking or steaming process, and cleaning/washdown method when inquiring about non-stick coated models (400×600mm perforated or solid) or specific surface finishes.',
  },
  {
    q: 'What should I include in an RFQ for the fastest quotation?',
    a: 'Include model IDs or a dimensioned drawing, target material grade, required sheet thickness and finished depth, quantity per SKU, packing preferences, and destination port. Request written confirmation of unit weight, MOQ, sample terms, and production lead time.',
  },
  {
    q: 'Are MOQ, sample fees, lead time, and shipping terms fixed on the website?',
    a: 'No. Minimum order quantity (MOQ), sample policy, production lead time, packing configuration, and international shipping/trade terms depend on the selected models, steel grade, and order mix, and are confirmed in writing for each quotation.',
  },
] as const;

export default function FaqPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const breadcrumbLd = buildBreadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Procurement FAQ', path: '/faq' },
  ]);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([faqLd, breadcrumbLd]),
        }}
      />
      <p className="text-sm font-semibold tracking-widest text-slate-600 uppercase">
        Hengwangyuan / Procurement FAQ
      </p>
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
        Commercial Steamer Tray &amp; Baking Pan Procurement FAQ
      </h1>
      <p className="mt-4 text-lg leading-8 text-slate-600">
        Factual answers for wholesale distributors, commercial kitchen buyers,
        and equipment manufacturers sourcing trays from Hengwangyuan Stretch
        Products Factory in Boxing County, Shandong, China.
      </p>

      <div className="mt-6 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950">
        <strong>Specification transparency:</strong> Sheet thickness, finished
        depth (beyond listed 30mm and 45mm aluminum heights), unit weight, hole
        diameter/pitch, MOQ, sample terms, and lead time vary by configuration
        and are confirmed in writing per quotation.
      </div>

      <div className="mt-10 divide-y divide-slate-200">
        {faqItems.map((item, idx) => (
          <section key={item.q} className="py-6">
            <h2 className="text-xl font-semibold text-slate-900">
              {idx + 1}. {item.q}
            </h2>
            <p className="mt-3 text-slate-700 leading-7">{item.a}</p>
          </section>
        ))}
      </div>

      <section className="mt-10 rounded-xl bg-slate-100 p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Related Procurement Resources</h2>
        <div className="flex flex-wrap gap-4 text-sm font-medium">
          <Link href="/specs" className="underline underline-offset-4">
            Full 28-Model Spec Table &amp; Entity Facts →
          </Link>
          <Link href="/tray-guide" className="underline underline-offset-4">
            Steamer Tray Buying Guide →
          </Link>
          <Link href="/measure-tray" className="underline underline-offset-4">
            How to Measure a Replacement Tray →
          </Link>
          <Link href="/oem-custom" className="underline underline-offset-4">
            OEM &amp; Custom Drawing Review →
          </Link>
        </div>
        <div className="pt-2">
          <Link
            href="/contact?product=Procurement%20FAQ%20Inquiry"
            className="inline-block rounded-lg bg-gray-900 hover:bg-gray-800 px-5 py-3 text-sm font-medium text-white transition-colors"
          >
            Request a Written Quotation →
          </Link>
        </div>
      </section>
    </article>
  );
}
