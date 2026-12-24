// Hämtar alltid senaste versionen när det finns nät, annars den sparade.
const LAGER='domherren';
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(LAGER).then(c=>c.addAll(['./','manifest.webmanifest','ikon-192.png'])));
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const egen=new URL(e.request.url).origin===location.origin;
  e.respondWith(fetch(e.request,egen?{cache:'no-cache'}:undefined).then(r=>{
    if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(LAGER).then(c=>c.put(e.request,k)))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:egen}).then(r=>r||Response.error())));
});
