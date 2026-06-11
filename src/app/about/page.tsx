export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            About <span className="text-primary">Us</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            From China&apos;s Kitchen Capital to the world — our story of precision manufacturing since 2008.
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
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
                <p className="text-gray-500">Founded in 2008 in Xingfu Town, Boxing County — the heart of China&apos;s stainless steel kitchen equipment industry.</p>
              </div>
            </div>
            <div className="lg:col-span-3 space-y-5 text-gray-600 leading-relaxed">
              <p>
                <strong className="text-gray-900">HENGWANGYUAN Stretch Products Factory</strong> was established in 2008 in Xingfu Town, Boxing County, Binzhou City, Shandong Province — widely recognized as <strong className="text-gray-900">&ldquo;China&apos;s Kitchen Capital.&rdquo;</strong> For over two decades, we have specialized in one thing: precision deep-drawn stainless steel products for commercial kitchen equipment.
              </p>
              <p>
                Our 15-acre factory houses advanced hydraulic press lines ranging from 300 to 5,000 tons, supported by over 2,000 sets of custom stretching molds. This massive tooling library allows us to produce virtually any standard commercial kitchen plate configuration without additional mold costs for our clients.
              </p>
              <p>
                We were early adopters of robotic automation — introducing mechanical arms to our production lines over a decade ago. Today, a single production line operates with the efficiency of what previously required seven workers, while delivering tighter tolerances and consistent quality at every step.
              </p>
              <p>
                Our core philosophy is simple: <strong className="text-gray-900">&ldquo;Sell by weight, not by promise.&rdquo;</strong> Every plate that leaves our factory is measured and verified. We source food-grade 304 stainless steel from premium southern Chinese mills and maintain strict thickness control — our steamer plate depth tolerance is held to 4.8mm precision, exceeding industry standards.
              </p>
              <p>
                From steamer trays and freezer bases to custom-shaped components, our products serve leading commercial kitchen brands across Malaysia, the Philippines, India, and beyond. With daily production capacity exceeding 10,000 units, we deliver consistent quality at competitive factory-direct pricing.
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
              { value: '2008', label: 'Established' },
              { value: '15 Acres', label: 'Factory Size' },
              { value: '10,000+', label: 'Daily Output' },
              { value: '10+', label: 'Export Countries' },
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
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">What We Offer</h2>
            <p className="text-gray-500">Beyond standard products, we provide comprehensive customization services.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[
              { title: 'Custom Dimensions', desc: 'Need a non-standard size? We can produce plates to your exact specifications with our extensive mold library and in-house tooling capability.' },
              { title: 'Material Options', desc: 'Choose from SS 201, SS 304, or SS 410 stainless steel. Each material offers different properties for corrosion resistance, heat tolerance, and cost.' },
              { title: 'Surface Treatments', desc: 'Non-stick coating, polishing, brushing, and other surface finishes available to match your product requirements.' },
              { title: 'OEM / ODM', desc: 'Full OEM manufacturing with your branding and specifications. Our engineering team works with you from prototype to mass production.' },
              { title: 'Quality Assurance', desc: 'Every batch is inspected for dimensional accuracy, surface finish, and material composition. We stand behind every plate we produce.' },
              { title: 'Global Shipping', desc: 'Experienced in export logistics. We handle FCL and LCL shipments, with reliable freight partnerships to major ports worldwide.' },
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
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Visit Our Factory</h2>
          <p className="text-gray-400 mb-6">
            Located in Xingfu Town, Boxing County, Binzhou City, Shandong Province — the world&apos;s largest stainless steel kitchen equipment manufacturing hub.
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
              Schedule a Visit
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
