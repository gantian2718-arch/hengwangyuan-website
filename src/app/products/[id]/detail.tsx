'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type { Product } from '@/types';

function DetailInner({
  p,
  initialGrade,
}: {
  p: Product;
  initialGrade: string;
}) {
  const [grade, setGrade] = useState(initialGrade);
  const label = (g: string) => (g === 'Aluminum' ? g : 'SS ' + g);
  const item = `${p.name} / ${label(grade)} (${p.id})`;
  const currentImg =
    p.images.find((i) => i.material === grade) || p.images[0];

  const handleSelectGrade = (g: string) => {
    setGrade(g);
    const u = new URL(window.location.href);
    if (g === p.materials[0]) {
      u.searchParams.delete('grade');
    } else {
      u.searchParams.set('grade', g);
    }
    window.history.replaceState(null, '', u);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Link
        href={'/ranges/' + p.categoryId}
        className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 underline underline-offset-4"
      >
        ← {p.categoryName}
      </Link>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-10 mt-7 items-center">
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
          <img
            className="w-full aspect-[4/3] object-contain"
            width={currentImg.width || 800}
            height={currentImg.height || 600}
            fetchPriority="high"
            decoding="async"
            src={currentImg.image}
            alt={`${p.name} (${label(grade)}, ${p.dimensions})`}
          />
        </div>
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-wide text-gray-500">
            {p.id}
          </p>
          <h1 className="text-3xl font-bold text-gray-900">{p.name}</h1>
          <p className="text-gray-600 leading-relaxed">{p.description}</p>
          <p className="text-sm font-medium text-gray-800">
            Footprint · {p.dimensions}
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Material grade options">
            {p.materials.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={grade === g}
                className="min-h-[44px] border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium transition-colors aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:border-gray-900 hover:border-gray-500"
                onClick={() => handleSelectGrade(g)}
              >
                {label(g)}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            {p.categoryId === 'drawn-plates' && (
              <Link href="/tray-guide" className="underline underline-offset-4">
                How to check rail fit and choose a tray →
              </Link>
            )}
            <Link href="/measure-tray" className="underline underline-offset-4">
              How to measure a replacement tray →
            </Link>
          </div>
          <p className="bg-slate-50 rounded-lg p-4 text-sm text-gray-700">
            Tell us your required depth, thickness, quantity and destination.
            Request unit weight, sample terms, minimum order and lead time with
            your quote.
          </p>
          <Link
            className="block bg-gray-900 hover:bg-gray-800 rounded-lg text-white text-center font-medium py-3.5 px-4 transition-colors"
            href={'/contact?product=' + encodeURIComponent(item)}
          >
            Request a quote →
          </Link>
          <a
            className="block font-medium text-green-800 hover:text-green-900 py-1"
            target="_blank"
            rel="noopener noreferrer"
            href={
              'https://wa.me/8619015436877?text=' +
              encodeURIComponent(
                'Please quote ' + item + '. Quantity: ___ pcs. Destination: ___.'
              )
            }
          >
            Ask on WhatsApp ↗
          </a>
        </div>
      </div>
    </div>
  );
}

function DetailWithParams({ p }: { p: Product }) {
  const searchParams = useSearchParams();
  const paramGrade = searchParams.get('grade');
  const initialGrade =
    paramGrade && p.materials.includes(paramGrade)
      ? paramGrade
      : p.materials[0];
  return <DetailInner key={initialGrade} p={p} initialGrade={initialGrade} />;
}

export default function Detail({ p }: { p: Product }) {
  return (
    <Suspense fallback={<DetailInner p={p} initialGrade={p.materials[0]} />}>
      <DetailWithParams p={p} />
    </Suspense>
  );
}
