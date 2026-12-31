const root=self.registration.scope, cacheName='pulse-v1:'+root
const entry=new URL('index.html',root).href
const files=['index.html','manifest.webmanifest','pulse-192.png','pulse-512.png','pulse-180.png'].map(f=>new URL(f,root).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 url.search=''
 if(req.method!=='GET'||(url.href!==root&&!files.includes(url.href)))return
 const key=url.href===root?entry:url.href
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  try{
   const response=await fetch(req,{cache:'no-cache'})
   if(response.ok&&!response.redirected){
    try{await cache.put(key,response.clone())}catch{}
   }
   return response
  }catch{return await cache.match(key)||Response.error()}
 })())
})
