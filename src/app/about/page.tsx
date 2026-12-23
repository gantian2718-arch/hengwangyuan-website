import { SITE_CONFIG, buildBreadcrumbLd, serializeJsonLd } from '@/lib/site';

export default function AboutPage() {
  const aboutLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'Inside Our Tray Factory in Boxing, Shandong',
      url: `${SITE_CONFIG.baseUrl}/about`,
      mainEntity: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
    },
    buildBreadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ]),
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutLd) }}
      />
      {/* Hero */}
      <section className="bg-gray-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            About <span className="text-primary">Us</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Hengwangyuan Stretch Products Factory manufactures commercial steamer trays, drawn stainless steel plates, and aluminum baking pans in Boxing County, Shandong, China.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            <div className="lg:col-span-2">
              <div className="lg:sticky lg:top-24">
                <div className="w-20 h-1 bg-primary mb-6" />
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Our Factory</h2>
                <img className="w-full h-72 object-cover rounded-xl mt-6" src="/images/press.webp" width={760} height={1352} loading="lazy" decoding="async" alt="Hydraulic presses on the Hengwangyuan shop floor in Boxing County, Shandong" />
                <p className="text-gray-500 mt-4">Located in Xingfu Town, Boxing County, Binzhou, Shandong, China.</p>
              </div>
            </div>
            <div className="lg:col-span-3 space-y-5 text-gray-600 leading-relaxed">
              <p>
                <strong className="text-gray-900">Hengwangyuan Stretch Products Factory</strong> operates in Xingfu Town, Boxing County, Binzhou City, Shandong Province, China. We manufacture deep-drawn stainless steel plates, perforated and solid steamer trays, non-stick trays, rice cake plates, special-shape plates, aluminum baking trays, and welded trays for commercial kitchen equipment buyers and wholesale distributors.
              </p>
              <p>
                Our standard online catalog covers 28 models across 6 product ranges and 6 nominal footprints (300×400mm, 350×450mm, 400×600mm, 435×635mm, 500×500mm, and 500×700mm). Material availability varies by model across SS 201, SS 304, SS 410, and Aluminum.
              </p>
              <p>
                Please specify the material grade, sheet thickness, finished depth, rim dimensions, and hole pattern you need. We review your drawing or physical sample against available tooling before preparing a quotation.
              </p>
              <p>
                Unit weight, minimum order quantity (MOQ), sample terms, surface finish, packing details, lead time, and delivery terms are confirmed in writing for each order based on your target models and quantities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: 'Boxing', label: 'Shandong, China' },
              { value: '6 Ranges', label: 'Product Categories' },
              { value: '28 Models', label: 'Online Catalog' },
              { value: '6 Sizes', label: '300×400 to 500×700mm' },
            ].map((fact) => (
              <div key={fact.label} className="bg-white p-6 rounded-xl border border-gray-100">
                <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">{fact.value}</div>
                <div className="text-sm text-gray-500">{fact.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">What We Confirm Per Quotation</h2>
            <p className="text-gray-500">Share your specifications or drawings so we can match catalog models or review custom tooling options.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[
              { title: 'Standard & Custom Dimensions', desc: 'Compare 6 nominal catalog footprints or share a dimensioned drawing and rack rail measurements for equipment-fit review.' },
              { title: 'Material Options', desc: 'Catalog models list SS 201, SS 304, SS 410, or Aluminum depending on the SKU. Confirm target grade and sheet thickness before ordering.' },
              { title: 'Base & Surface Options', desc: 'Choose solid, standard perforated, large-hole/small-hole rice cake patterns, welded corners, or non-stick coated models listed in the catalog.' },
              { title: 'Drawing & Sample Review', desc: 'Verify rim width, corner radius, internal depth, and rail overlap with a drawing or sample prior to bulk production.' },
              { title: 'Weight & Thickness Clarity', desc: 'Request finished unit weight, sheet thickness, and dimensional details alongside your quotation rather than comparing nominal size labels alone.' },
              { title: 'Order & Delivery Terms', desc: 'MOQ, packing preferences, labeling requirements, delivery schedule, and trade terms are confirmed per destination port and order mix.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-3">
                <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map / Location */}
      <section className="py-16 sm:py-20 bg-gray-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Factory Location</h2>
          <p className="text-gray-400 mb-6">
            Contact our sales team in advance to share specifications, request samples, or arrange a factory visit.
          </p>
          <p className="text-lg text-white font-medium">
            Xingfu Town, Boxing County, Binzhou, Shandong, China
          </p>
          <div className="mt-8">
            <a
              href="https://wa.me/8619015436877"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
              </svg>
              Contact on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
