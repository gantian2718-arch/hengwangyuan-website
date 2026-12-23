'use client';

import { Suspense,useState } from 'react';
import { useSearchParams } from 'next/navigation';

function ContactForm() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product') || '';

  const [result,setResult]=useState('')
  if(result==='success')return <p role="status">Thank you. Your inquiry has been submitted. Keep a copy of your specifications for our reply.</p>
  if(typeof window!=='undefined' && location.hostname==='127.0.0.1' && searchParams.get('received')==='local')return <p>Saved to your local CRM. No email was sent.</p>;
  return (
    <form
      action="https://formspree.io/f/mqeodjwn" onSubmit={async e=>{
e.preventDefault()
const local=['127.0.0.1','localhost'].includes(location.hostname)
const f=e.currentTarget
const btn=f.querySelector('button')!
btn.disabled=true
setResult('sending')
try{
 const data=new FormData(f)
 const r=await fetch(local?'/inquiry':f.action,{method:'POST',headers:local?{'Content-Type':'application/json'}:{Accept:'application/json'},body:local?JSON.stringify(Object.fromEntries(data)):data,signal:AbortSignal.timeout(20000)})
 if(!r.ok)throw Error()
 if(local)location.assign('/contact?received=local')
 else setResult('success')
}catch{btn.disabled=false;setResult(local?'localError':'error')}}}
      method="POST"
      className="space-y-5"
    >
      <input type="hidden" name="ref" />
      <label className="block text-sm">Buyer type<select className="block border p-3 w-full rounded-lg mt-2" name="buyer"><option>Distributor / wholesale</option><option>Equipment manufacturer / OEM</option><option>Other</option></select></label>
      <div className="grid sm:grid-cols-2 gap-4">{[['country','Destination country'],['qty','Quantity (pieces)'],['spec','Depth / thickness (mm)'],['port','Port or delivery city']].map(([name,label])=><label className="text-sm" key={name}>{label}<input name={name} type={name==='qty'?'number':'text'} min="1" required={name==='country'} className="border rounded-lg p-3 mt-2 w-full"/></label>)}</div>
      <input type="hidden" name="_subject" value="New Inquiry from Hengwangyuan Website" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
            Your Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
            placeholder="john@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1.5">
            Company
          </label>
          <input
            type="text"
            id="company"
            name="company"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
            placeholder="Your Company Ltd."
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
            placeholder="+1 234 567 890"
          />
        </div>
      </div>

      <div>
        <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-1.5">
          Product of Interest
        </label>
        <input
          type="text"
          id="product"
          name="product"
          defaultValue={productParam}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
          placeholder="e.g., 300×400mm Perforated Plate"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-y"
          placeholder="Tell us about your requirements — quantity, material preference, target price, delivery timeline..."
        />
      </div>

      <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" hidden/>
      <p className="text-xs text-gray-600">We use your details to respond to this inquiry. Please do not include payment details. <a className="underline" href="/privacy" target="_blank" rel="noreferrer">Privacy notice</a></p>
      {result==='error'&&<p role="alert">We could not confirm receipt. Please email <a className="underline" href="mailto:gantian2718@gmail.com">gantian2718@gmail.com</a> or use WhatsApp.</p>}
      {result==='localError'&&<p role="alert">Could not save to the local CRM.</p>}
      <button
        type="submit" 
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        {result==='sending'?'Sending…':'Send Inquiry'}
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Get in <span className="text-primary">Touch</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Ready to discuss your requirements? Fill out the form below or reach us directly via WhatsApp.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Send an Inquiry</h2>
              <Suspense fallback={<div className="text-gray-400">Loading form...</div>}>
                <ContactForm />
              </Suspense>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2">
              <div className="lg:sticky lg:top-24 space-y-8">
                {/* WhatsApp Card */}
                <div className="bg-green-50 border border-green-100 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">WhatsApp</div>
                      <div className="text-xs text-gray-500">Fastest response</div>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/8619015436877"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center bg-green-500 hover:bg-green-600 text-white font-medium py-2.5 rounded-lg transition-colors text-sm"
                  >
                    Chat Now
                  </a>
                </div>

                {/* Contact Info */}
                <div className="space-y-5">
                  <h3 className="font-semibold text-gray-900">Contact Information</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <div className="font-medium text-gray-700">Email</div>
                        <a href="mailto:gantian2718@gmail.com" className="text-gray-500 hover:text-primary transition-colors">
                          gantian2718@gmail.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                      </svg>
                      <div>
                        <div className="font-medium text-gray-700">Phone / WhatsApp</div>
                        <a href="tel:+8619015436877" className="text-gray-500 hover:text-primary transition-colors">
                          +86 190 1543 6877
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                      </svg>
                      <div>
                        <div className="font-medium text-gray-700">Address</div>
                        <p className="text-gray-500">
                          Xingfu Town, Boxing County<br />
                          Binzhou City, Shandong<br />
                          China
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Instagram */}
                <div className="border-t border-gray-100 pt-6">
                  <a
                    href="https://www.instagram.com/hengwangyuan/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium px-4 py-2.5 rounded-lg transition-opacity hover:opacity-90 text-sm"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                    Follow on Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
