import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

const title = 'How to Measure a Replacement Steamer Tray | Hengwangyuan';
const description =
  'Measure the outside rim, internal depth, support gap and rack clearance before requesting a replacement commercial steamer tray.';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/measure-tray',
  image: SITE_CONFIG.defaultOgImage,
  imageAlt: SITE_CONFIG.defaultOgAlt,
  type: 'article',
});

const steps = [
  [
    'Measure the outer rim',
    'Place the empty tray on a flat surface. Measure its maximum length and width from outside edge to outside edge. Measure the base separately if it narrows.',
  ],
  [
    'Separate height from depth',
    'Measure overall height from the table to the top of the rim. For internal depth, measure from the inside base to the plane of the rim. Record both in millimeters.',
  ],
  [
    'Check the supports',
    'With the cabinet off and cool, measure the clear gap between the two supporting ledges. Record the space between the walls, usable front-to-back depth, rear stops and vertical clearance between levels.',
  ],
  [
    'Review the fit',
    'For rim-supported trays, the rim must overlap both supports and clear the walls. Check the body below the rim too. Verify corner radius, rail shape and door clearance with a drawing or sample before a production order.',
  ],
] as const;

export default function Measure() {
  const howToLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to measure a replacement steamer tray',
    description,
    step: steps.map(([name, text], i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name,
      text,
    })),
  };

  const breadcrumbLd = buildBreadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Steamer Tray Buying Guide', path: '/tray-guide' },
    { name: 'How to Measure a Replacement Steamer Tray', path: '/measure-tray' },
  ]);

  return (
    <article className="max-w-3xl mx-auto px-5 py-12 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([howToLd, breadcrumbLd]),
        }}
      />
      <Link className="underline" href="/tray-guide">
        Steamer tray buying guide
      </Link>
      <h1 className="mt-6 text-4xl font-bold">
        How to measure a replacement steamer tray
      </h1>
      <p className="my-6 text-xl leading-8">
        Start with the outside rim and the gap between the supports. A nominal
        size such as 400 × 600 mm alone cannot confirm a fit.
      </p>
      {steps.map(([label, body], i) => (
        <section className="my-7" key={label}>
          <h2 className="text-2xl font-semibold">
            {i + 1}. {label}
          </h2>
          <p className="mt-2 leading-7">{body}</p>
        </section>
      ))}
      <section className="rounded-xl bg-slate-100 p-6">
        <h2 className="text-xl font-bold">What to include in your request</h2>
        <ul className="my-4 list-disc pl-5 space-y-2">
          <li>Outer length and width, overall height and internal depth</li>
          <li>Rim width, support gap and a side photo or drawing</li>
          <li>Solid or perforated base, hole diameter and spacing if applicable</li>
          <li>Steel grade, thickness, quantity and destination port</li>
        </ul>
        <Link
          className="underline"
          href="/contact?product=Replacement%20steamer%20tray"
        >
          Request a replacement tray quote →
        </Link>
      </section>
      <Link className="block mt-6 underline" href="/ranges/drawn-plates">
        Compare stainless steel tray sizes
      </Link>
    </article>
  );
}
