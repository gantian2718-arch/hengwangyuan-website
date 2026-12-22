import {products,getProductById} from '@/data/products'
import {notFound} from 'next/navigation'
import Detail from './detail'
type Args={params:Promise<{id:string}>}
export const generateStaticParams=()=>products.map(({id})=>({id}))
export async function generateMetadata({params}:Args){
 const p=getProductById((await params).id);if(!p)notFound()
 return {title:p.name+' | Hengwangyuan',description:p.description,alternates:{canonical:'/products/'+p.id},openGraph:{url:'/products/'+p.id,title:p.name,description:p.description,images:[p.images[0].image]}}
}
export default async function Page({params}:Args){
 const p=getProductById((await params).id);if(!p)notFound()
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Product',name:p.name,sku:p.id,url:'https://www.hengwangyuan.xyz/products/'+p.id,manufacturer:{'@id':'https://www.hengwangyuan.xyz/#organization'},material:p.materials.map(m=>m==='Aluminum'?m:'Stainless steel '+m),additionalProperty:{'@type':'PropertyValue',name:'Footprint',value:p.dimensions},description:p.description,image:'https://www.hengwangyuan.xyz'+p.images[0].image,brand:{'@type':'Brand',name:'Hengwangyuan'}}).replace(/</g,'\\u003c')}}/><Detail p={p}/></>
}
