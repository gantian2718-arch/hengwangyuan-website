import type { Metadata } from 'next';
import Link from 'next/link';
import { products } from '@/data/products';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

const title = 'How to Choose a Commercial Steamer Tray | Hengwangyuan';
const description =
  'Compare solid and perforated trays, check a 400 × 600 mm tray against rack rails, and prepare a drawing for an OEM quotation.';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/tray-guide',
  image: SITE_CONFIG.defaultOgImage,
  imageAlt: SITE_CONFIG.defaultOgAlt,
  type: 'article',
});

const questions = [
  [
    'Should I order a solid or perforated tray?',
    'Use a perforated tray when steam needs to pass through the base and liquid can drain. Choose a solid tray when the food must retain liquid or small pieces could fall through. For fine ingredients, confirm hole diameter and spacing against a sample.',
  ],
  [
    'Will a 400 × 600 mm tray fit my steamer?',
    'The footprint alone cannot confirm fit. Measure the outside rim in both directions, the clear gap between rail supports, the distance between side walls and the vertical spacing between levels. Check the corner radius and the position of any rear stop. Compare a sample with the rack before a production order.',
  ],
  [
    'Can I substitute a Gastronorm pan?',
    'Check the equipment drawing first. A 400 × 600 mm tray and a GN 1/1 pan (530 × 325 mm) have different footprints. A GN label also does not specify the depth, rim shape or rail clearance.',
  ],
  [
    'What should I send for a quotation?',
    'Equipment makers can send a dimensioned drawing with tolerances, material grade, thickness, depth and hole pattern. Distributors can list each model, quantities per size, packing preferences and destination port. Ask for unit weight, sample terms and lead time for each variant.',
  ],
] as const;

export default function Guide() {
  const sizes = Array.from(
    new Set(
      products
        .filter((p) => p.categoryId === 'drawn-plates')
        .map((p) => p.dimensions)
    )
  );

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(([name, text]) => ({
      '@type': 'Question',
      name,
      acceptedAnswer: { '@type': 'Answer', text },
    })),
  };

  const breadcrumbLd = buildBreadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Steamer Tray Buying Guide', path: '/tray-guide' },
  ]);

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([faqLd, breadcrumbLd]),
        }}
      />
      <p className="text-sm font-semibold tracking-widest text-slate-600">
        HENGWANGYUAN / BUYING GUIDE
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight">
        Choosing a commercial steamer tray
      </h1>
      <p className="mt-5 text-lg leading-8">
        Start with how the food drains, then check the rim against the rack.
        Hengwangyuan makes stainless steel trays in Boxing County, Shandong,
        China.
      </p>
      {questions.map(([heading, answer], i) => (
        <section className="mt-9" key={heading}>
          <h2 className="text-2xl font-semibold">{heading}</h2>
          <p className="mt-3 leading-7">{answer}</p>
          {i === 0 && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {products
                .filter((p) =>
                  ['300x400-solid', '300x400-perforated'].includes(p.id)
                )
                .map((p) => (
                  <Link
                    key={p.id}
                    className="rounded-xl border border-slate-200 p-4 hover:bg-slate-50"
                    href={'/products/' + p.id}
                  >
                    <img
                      className="h-44 w-full object-contain"
                      width={p.images[0].width || 800}
                      height={p.images[0].height || 600}
                      loading="lazy"
                      decoding="async"
                      alt={`${p.name} (${p.dimensions})`}
                      src={p.images[0].image}
                    />
                    <strong>{p.name} →</strong>
                  </Link>
                ))}
            </div>
          )}
          {i === 1 && (
            <Link className="block mt-3 underline" href="/measure-tray">
              Measure an existing tray and cabinet →
            </Link>
          )}
          {i === 1 && (
            <div className="mt-6 rounded-xl bg-slate-50 p-5">
              <h3 className="font-bold">Compare catalog footprints</h3>
              {sizes.map((size) => (
                <div
                  className="flex flex-wrap gap-3 border-b border-slate-200 py-3"
                  key={size}
                >
                  <strong className="min-w-32">{size}</strong>
                  {products
                    .filter(
                      (p) =>
                        p.categoryId === 'drawn-plates' &&
                        p.dimensions === size
                    )
                    .map((p) => (
                      <Link
                        key={p.id}
                        className="underline underline-offset-4"
                        href={'/products/' + p.id}
                      >
                        {p.name.replace(size, '').trim()}
                      </Link>
                    ))}
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
      <Link
        className="mt-8 inline-block rounded-lg bg-gray-900 px-5 py-3 text-white"
        href="/contact?product=Commercial%20steamer%20tray"
      >
        Request a tray quote →
      </Link>
    </article>
  );
}
