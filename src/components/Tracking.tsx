'use client'
import {useEffect} from 'react'
export default function Tracking(){
 useEffect(()=>{
 function tag(e:Event){
 const q=new URLSearchParams(location.search)
 let ref=''
 try{
 if(q.get('utm_source'))sessionStorage.setItem('source', ['utm_source','utm_medium','utm_campaign','utm_content'].map(k=>(q.get(k)||'').replace(/[^a-z0-9_-]/ig,'').slice(0,50)).join('/'))
 ref=sessionStorage.getItem('source')||''
 }catch{}
 const el=e.target as HTMLElement
 if(el instanceof HTMLFormElement){const input=el.querySelector<HTMLInputElement>('input[name="ref"]');if(input)input.value=ref}
 const link=el.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]')
 if(link){
 const u=new URL(link.href)
 const original=link.dataset.text??u.searchParams.get('text')??'Hello, I would like a quote.'
 link.dataset.text=original
 u.searchParams.set('text',original+' '+location.pathname+(ref?' [ref '+ref+']':''))
 link.href=u.href
 }
 }
 for(const name of ['click','submit','auxclick','hwy'])document.addEventListener(name,tag,true)
 document.body.dispatchEvent(new Event('hwy'))
 return ()=>{for(const name of ['click','submit','auxclick','hwy'])document.removeEventListener(name,tag,true)}
 },[])
 return null
}
