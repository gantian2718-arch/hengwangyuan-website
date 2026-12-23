import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { productCategories } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import {
  SITE_CONFIG,
  buildBreadcrumbLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/site';

const copy: Record<string, [string, string, string]> = {
  'drawn-plates': [
    'Stainless steel steamer trays',
    'Choose a perforated base for drainage or a solid base for liquids. Compare the outer rim with the rack before selecting a footprint. Steel grades vary by model.',
    'Which steel grade, depth and outside dimensions does your equipment require?',
  ],
  'non-stick': [
    'Non-stick trays for commercial kitchens',
    'Both catalog models have a 400 × 600 mm footprint. The perforated model provides drainage. Choose a solid base for small pieces or liquid ingredients.',
    'What operating temperature and cleaning method should we review for the coating?',
  ],
  'rice-cake': [
    'Rice cake steaming trays',
    'Compare large and small hole patterns for 400 × 600 mm trays. Check how the food or liner sits over the openings before choosing a pattern.',
    'Which hole diameter and spacing work with your recipe and liner?',
  ],
  'special-shape': [
    'Special shape equipment trays',
    'These 400 × 600 mm models have different profiles. Match the shape to a drawing or a sample and check the corners and rim before ordering.',
    'Can you share the profile, critical dimensions and estimated order quantity?',
  ],
  aluminum: [
    'Aluminum baking trays',
    'Both trays measure 400 × 600 mm across the rim. Compare the 30 mm and 45 mm heights and allow space above the product when checking the oven rack.',
    'Which height and rim profile suit your rack spacing?',
  ],
  welded: [
    'Welded stainless steel plates',
    'The catalog model has a 500 × 700 mm footprint. If replacing an existing plate, check the corner details and the contact surfaces against the original.',
    'Which edge height, weld finish and thickness should we review?',
  ],
};

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () =>
  productCategories.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!copy[slug]) notFound();
  const [name, description] = copy[slug];
  const cat = productCategories.find((v) => v.slug === slug);
  const ogImg = cat?.products[0]?.images[0]?.image || SITE_CONFIG.defaultOgImage;
  return buildPageMetadata({
    title: `${name} | Hengwangyuan`,
    description,
    path: `/ranges/${slug}`,
    image: ogImg,
    imageAlt: name,
  });
}

export default async function Range({ params }: Props) {
  const { slug } = await params;
  const c = productCategories.find((v) => v.slug === slug);
  if (!c) notFound();
  const [name, answer, question] = copy[slug];

  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: c.products.length,
    itemListElement: c.products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_CONFIG.baseUrl}/products/${p.id}`,
      name: p.name,
    })),
  };

  const breadcrumbLd = buildBreadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name, path: `/ranges/${slug}` },
  ]);

  return (
    <article className="max-w-6xl mx-auto px-5 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([itemListLd, breadcrumbLd]),
        }}
      />
      <Link href="/products" className="text-sm underline">
        ← All products
      </Link>
      <h1 className="my-5 text-4xl font-bold">{name}</h1>
      <p className="max-w-3xl text-lg leading-8 text-slate-700">{answer}</p>
      <div className="my-7 space-y-3 rounded-xl bg-slate-100 p-6">
        <p className="font-semibold">{question}</p>
        <div className="flex flex-wrap gap-5">
          <Link className="underline" href="/measure-tray">
            How to measure
          </Link>
          <Link
            className="underline"
            href={'/contact?product=' + encodeURIComponent(name)}
          >
            Request a quote →
          </Link>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {c.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </article>
  );
}
