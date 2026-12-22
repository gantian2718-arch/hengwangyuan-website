import {readFileSync, writeFileSync} from 'node:fs'
const xml=readFileSync('out/sitemap.xml','utf8')
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1].trim().replaceAll('&amp;','&'))
if(!urls.length || new Set(urls).size!==urls.length || urls.some(s=>!s.startsWith('https://www.hengwangyuan.xyz/') || /\s/.test(s))) throw Error('Invalid sitemap URLs')
writeFileSync('out/sitemap.txt',urls.join('\n')+'\n')
