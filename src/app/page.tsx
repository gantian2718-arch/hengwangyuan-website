import { buildPageMetadata, SITE_CONFIG } from "@/lib/site";
import Link from 'next/link';
import { productCategories } from '@/data/products';

export const metadata = buildPageMetadata({
    title: "HENGWANGYUAN | Commercial Steamer Trays & Baking Pans",
    description:
      "Compare commercial steamer trays, perforated and solid stainless steel plates and aluminum baking trays from Hengwangyuan in Boxing County, Shandong, China.",
    path: "/",
    image: SITE_CONFIG.defaultOgImage,
    imageAlt: SITE_CONFIG.defaultOgAlt,
  });

const strengths = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Clear Spec Verification',
    desc: 'Specify material grade (SS 201, SS 304, SS 410, or Aluminum depending on model), sheet thickness, finished depth, and unit weight for quotation.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: '28 Standard Catalog Models',
    desc: 'Six nominal footprints from 300×400mm to 500×700mm across drawn plates, non-stick trays, rice cake plates, special shapes, aluminum pans, and welded plates.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Drawing & Sample Review',
    desc: 'Send your cabinet rail dimensions, rim profile, or dimensioned drawing to check fit against available tooling before quoting bulk or custom orders.',
  },
];

export default function HomePage() {
  return (
    <div>
<section className="bg-[#0c1c24] text-white">
<div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 items-center px-5 md:px-10 py-10 md:py-16">
<div><div className="text-[#e7c589] font-semibold text-xs tracking-widest">BOXING, SHANDONG · CHINA</div>
<h1 className="text-4xl md:text-6xl font-bold tracking-tight mt-5 mb-6">Stainless steel trays for commercial kitchens</h1>
<p className="text-lg text-slate-300 max-w-lg">Source steamer trays and baking pans in bulk, or send your equipment dimensions for a custom fit.</p>
<div className="flex flex-wrap gap-3 mt-7"><Link className="bg-[#e7c589] text-black rounded-lg px-5 py-3 font-semibold" href="/products">View trays →</Link><Link className="border border-white/60 rounded-lg px-5 py-3" href="/contact">Get a quote</Link></div></div>
<Link href="/products/300x400-perforated" className="bg-white rounded-2xl overflow-hidden"><img className="w-full aspect-[1.65] object-contain p-4" src="/images/products-webp/300x400-perforated.webp" width={836} height={533} fetchPriority="high" decoding="async" alt="300x400mm perforated SS 304 stainless steel commercial steamer tray by Hengwangyuan"/><div className="flex justify-between bg-[#eaf0f1] p-4 text-gray-900 text-sm font-medium"><span>300 × 400 mm · Perforated tray</span><span>View →</span></div></Link>
</div></section>
            {/* Strengths */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Why Source With Hengwangyuan</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Compare material grade, sheet thickness, finished depth and unit weight when requesting a quote.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {strengths.map((s, i) => (
              <div key={i} className="text-center p-6 sm:p-8 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-14 h-14 bg-amber-50 text-primary rounded-xl flex items-center justify-center mx-auto mb-5">
                  {s.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2.5">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Our Product Range</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Commercial stainless steel trays and aluminum baking pans for kitchen equipment buyers and wholesale distributors.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/ranges/${cat.slug}`}
                className="group bg-white p-6 sm:p-8 rounded-xl border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-gray-900 text-primary rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-3">{cat.description}</p>
                <span className="text-sm font-medium text-primary group-hover:underline">
                  {cat.products.length} products →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-gray-950 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Confirm Tray Specifications?</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Send your outer rim dimensions, material grade, required thickness, quantity, and destination port for a tailored quotation.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Send Inquiry
            </Link>
            <a
              href="https://wa.me/8619015436877"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              WhatsApp Direct
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
