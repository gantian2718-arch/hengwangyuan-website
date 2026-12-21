import {products} from '@/data/products'
export const dynamic='force-static'
export default function sitemap(){return ['/', '/tray-guide','/about','/privacy','/contact','/products',...products.map(p=>'/products/'+p.id)].map(path=>({url:'https://www.hengwangyuan.xyz'+path}))}
