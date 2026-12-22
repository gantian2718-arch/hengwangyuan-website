import {products,productCategories} from '@/data/products'
export const dynamic='force-static'
// Last significant content changes from the publication history. Update when copy changes.
function lastModified(path:string) {
  if (path === '/privacy') return '2026-12-23'
  if (['/about','/contact','/products'].includes(path)) return '2026-12-21'
  return '2026-12-22'
}
export default function sitemap(){return ['/', '/tray-guide','/measure-tray',...productCategories.map(c=>'/ranges/'+c.slug),'/about','/privacy','/contact','/products',...products.map(p=>'/products/'+p.id)].map(path=>({url:'https://www.hengwangyuan.xyz'+path,lastModified:lastModified(path)}))}
