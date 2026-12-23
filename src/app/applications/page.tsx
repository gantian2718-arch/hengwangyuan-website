import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

const title = 'Commercial Kitchen & Food Equipment Tray Applications | Hengwangyuan';
const description =
  'Match stainless steel drawn plates, perforated steamer trays, non-stick trays, rice cake plates, and aluminum baking pans to commercial kitchen and food equipment applications.';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/applications',
  image: SITE_CONFIG.defaultOgImage,
  imageAlt: SITE_CONFIG.defaultOgAlt,
});

const applications = [
  {
    heading: '1. Commercial Steamer Cabinets & Rice Steam Carts',
    summary:
      'Use perforated drawn plates when steam needs to pass through the base and condensate can drain; choose solid drawn plates for liquid-retaining dishes or fine ingredients.',
    links: [
      { label: 'Stainless Steel Drawn Plates (18 models)', href: '/ranges/drawn-plates' },
      { label: 'Steamer Tray Buying Guide', href: '/tray-guide' },
      { label: 'How to Measure a Replacement Tray', href: '/measure-tray' },
    ],
  },
  {
    heading: '2. Commercial Bakeries & Convection / Deck Ovens',
    summary:
      'Compare 400×600×30mm and 400×600×45mm aluminum baking trays for rack height clearance, or select 400×600mm non-stick solid/perforated plates for easy-release bakery prep.',
    links: [
      { label: 'Aluminum Baking Trays (30mm & 45mm)', href: '/ranges/aluminum' },
      { label: '400×600mm Non-stick Plates', href: '/ranges/non-stick' },
    ],
  },
  {
    heading: '3. Steamed Rice Cake & Specialty Perforated Lines',
    summary:
      'Compare 400×600mm large-hole and small-hole rice cake steaming plates (SS 201 / SS 304). Check how your product or steaming liner sits over the openings before ordering.',
    links: [
      { label: 'Rice Cake Plates (Large & Small Hole)', href: '/ranges/rice-cake' },
    ],
  },
  {
    heading: '4. High-Capacity Central Kitchens & Heavy-Duty Prep',
    summary:
      'Larger catalog footprints include 435×635mm (SS 304), 500×700mm drawn plates (Variants A/B/C in SS 201 / SS 304), and 500×700mm welded stainless steel plates (SS 201) with reinforced corners.',
    links: [
      { label: '500×700mm Welded Plate', href: '/ranges/welded' },
      { label: '435×635mm SS 304 Perforated Plate', href: '/products/435x635-perforated' },
    ],
  },
  {
    heading: '5. Equipment-Specific & Custom OEM Profiles',
    summary:
      'When standard flat-rim trays do not match proprietary rails or equipment compartments, compare 400×600mm Special Shape Plates (Variants A/B/C) or submit a dimensioned drawing for OEM review.',
    links: [
      { label: 'Special Shape Plates (Variants A/B/C)', href: '/ranges/special-shape' },
      { label: 'OEM & Custom Drawing Review', href: '/oem-custom' },
    ],
  },
] as const;

export default function ApplicationsPage() {
  const breadcrumbLd = buildBreadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Applications', path: '/applications' },
  ]);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
      />
      <p className="text-sm font-semibold tracking-widest text-slate-600 uppercase">
        Hengwangyuan / Applications
      </p>
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
        Commercial Kitchen &amp; Food Equipment Tray Applications
      </h1>
      <p className="mt-4 text-lg leading-8 text-slate-600">
        Match your cooking process, drainage requirement, and rack geometry to
        verified models in the Hengwangyuan catalog.
      </p>

      <div className="mt-10 space-y-6">
        {applications.map((app) => (
          <section
            key={app.heading}
            className="rounded-xl border border-slate-200 p-6 bg-white"
          >
            <h2 className="text-xl font-bold text-slate-900">{app.heading}</h2>
            <p className="mt-2 text-slate-700 leading-7">{app.summary}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
              {app.links.map((lnk) => (
                <Link
                  key={lnk.href}
                  href={lnk.href}
                  className="underline underline-offset-4 text-slate-900 hover:text-primary"
                >
                  {lnk.label} →
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/contact?product=Application%20Tray%20Consultation"
          className="inline-block rounded-lg bg-gray-900 hover:bg-gray-800 px-5 py-3 text-sm font-medium text-white transition-colors"
        >
          Ask About Your Equipment Application →
        </Link>
      </div>
    </article>
  );
}
