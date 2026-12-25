const scope=self.registration.scope
const version='rush-v2-rc7-'+encodeURIComponent(scope)
const files=['index.html','app.webmanifest','icon180.png','icon192.png','icon512.png']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(files.map(name=>new Request(new URL(name,scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await caches.delete('rush-v1-2-'+encodeURIComponent(scope))
 await caches.delete('rush-v2-rc4-'+encodeURIComponent(scope))
 await caches.delete('rush-v2-rc4-lyrawake-'+encodeURIComponent(scope))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==self.location.origin)return
 const name=u.pathname===new URL(scope).pathname?'index.html':files.find(file=>new URL(file,scope).pathname===u.pathname)
 if(!name)return
 event.respondWith((async()=>{
 const cache=await caches.open(version)
 try{
 const res=await fetch(req)
 if(res.ok&&!res.redirected)await cache.put(name,res.clone()).catch(()=>{})
 if(res.ok||res.status<500)return res
 return await cache.match(name)||res
 }catch{return await cache.match(name)||Response.error()}
 })())
})
