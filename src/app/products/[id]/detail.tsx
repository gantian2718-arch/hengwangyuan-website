'use client'
import type {Product} from '@/types'
import {useState,useEffect} from 'react'
export default function Detail({p}:{p:Product}){
 const [grade,set]=useState(p.materials[0])
 useEffect(()=>{const g=new URLSearchParams(location.search).get('grade');if(g&&p.materials.includes(g))set(g)},[p])
 const label=(g:string)=>g==='Aluminum'?g:'SS '+g
 const item=p.name+' / '+label(grade)+' ('+p.id+')'
 return <div className="max-w-6xl mx-auto px-6 py-10"><a href={'/products?category='+p.categoryId}>← {p.categoryName}</a>
 <div className="grid md:grid-cols-2 gap-10 mt-7 items-center">
 <img className="w-full aspect-[4/3] object-contain" src={p.images.find(i=>i.material===grade)?.image||p.images[0].image} alt={item}/>
 <div className="space-y-5"><p className="text-sm uppercase tracking-wide text-gray-500">{p.id}</p><h1 className="text-3xl font-bold">{p.name}</h1><p>{p.description}</p>
 <p>Footprint · {p.dimensions}</p><div className="flex gap-2">{p.materials.map(g=><button key={g} aria-pressed={grade===g} className="border rounded-lg px-3 py-2 aria-pressed:bg-gray-900 aria-pressed:text-white" onClick={()=>{set(g);const u=new URL(location.href);u.searchParams.set('grade',g);history.replaceState(null,'',u)}}>{label(g)}</button>)}</div>
  {p.categoryId==='drawn-plates'&&<a href="/tray-guide" className="block underline">How to check rail fit and choose a tray →</a>}
 <p className="bg-slate-50 rounded-lg p-4 text-sm">Tell us your required depth, thickness, quantity and destination. Request unit weight, sample terms, minimum order and lead time with your quote.</p>
 <a className="block bg-gray-900 rounded-lg text-white text-center p-3" href={'/contact?product='+encodeURIComponent(item)}>Request a quote →</a>
 <a className="block font-medium text-green-800" target="_blank" rel="noopener noreferrer" href={'https://wa.me/8619015436877?text='+encodeURIComponent('Please quote '+item+'. Quantity: ___ pcs. Destination: ___.')}>Ask on WhatsApp ↗</a></div></div></div>
}
