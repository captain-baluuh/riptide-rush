
const version='rush-v6-0-1-'+encodeURIComponent(self.registration.scope)
const files=['index.html','app.webmanifest','icon180.png','icon192.png','icon512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.addAll(files))))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||!files.some(name=>new URL(name,self.registration.scope).href===url.href))return
 e.respondWith(fetch(e.request).then(async r=>{
 if(r.ok&&!r.redirected){const c=await caches.open(version);await c.put(e.request,r.clone())}return r
 }).catch(async()=>await (await caches.open(version)).match(e.request)||Response.error()))
})