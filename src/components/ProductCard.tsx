'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types';

const materialColors: Record<string, string> = {
  '201': 'bg-slate-100 text-slate-700 border-slate-300',
  '304': 'bg-amber-50 text-amber-800 border-amber-300',
  '410': 'bg-zinc-100 text-zinc-700 border-zinc-300',
  'Aluminum': 'bg-sky-50 text-sky-800 border-sky-300',
};

const materialLabels: Record<string, string> = {
  '201': 'SS 201',
  '304': 'SS 304',
  '410': 'SS 410',
  'Aluminum': 'Aluminum',
};

export default function ProductCard({ product }: { product: Product }) {
  const [selectedMaterial, setSelectedMaterial] = useState(product.materials[0]);
  const currentImg =
    product.images.find((i) => i.material === selectedMaterial) ||
    product.images[0];
  const productHref =
    selectedMaterial === product.materials[0]
      ? `/products/${product.id}`
      : `/products/${product.id}?grade=${selectedMaterial}`;
  const imageAlt = `${product.name} (${materialLabels[selectedMaterial]}, ${product.dimensions})`;

  return (
    <div className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg hover:border-gray-200 transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
        <Link href={productHref} className="block w-full h-full">
          <img
            src={currentImg?.image}
            alt={imageAlt}
            width={currentImg?.width || 800}
            height={currentImg?.height || 600}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            decoding="async"
          />
        </Link>

        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <span className="text-[11px] font-medium px-2.5 py-1 bg-black/70 text-white rounded-full backdrop-blur-sm">
            {product.type}
          </span>
        </div>

        {/* WhatsApp quick inquiry */}
        <a
          href={`https://wa.me/8619015436877?text=${encodeURIComponent(
            `Hi, I'm interested in ${product.name} (${materialLabels[selectedMaterial]}). Could you provide a quote?`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-3 w-10 h-10 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-lg"
          title="Inquire on WhatsApp"
          aria-label={`Inquire about ${product.name} on WhatsApp`}
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
          </svg>
        </a>
      </div>

      {/* Info */}
      <div className="p-4 sm:p-5">
        <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-1.5">
          <Link href={productHref}>{product.name} →</Link>
        </h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Material selector */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          {product.materials.map((mat) => (
            <button
              key={mat}
              type="button"
              onClick={() => setSelectedMaterial(mat)}
              className={`text-[11px] font-medium px-2.5 py-1 min-h-[32px] rounded border transition-all cursor-pointer ${
                selectedMaterial === mat
                  ? materialColors[mat] + ' ring-1 ring-offset-1 ring-gray-400'
                  : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300 hover:text-gray-600'
              }`}
            >
              {materialLabels[mat]}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
          <Link
            href={`/contact?product=${encodeURIComponent(
              product.name + ' / ' + materialLabels[selectedMaterial]
            )}`}
            className="flex-1 text-center text-xs sm:text-sm font-medium px-3 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-colors"
          >
            Inquire Now
          </Link>
        </div>
      </div>
    </div>
  );
}
