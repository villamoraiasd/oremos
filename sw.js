// Primero pide la version nueva a internet; si no hay, usa la copia guardada.
const CAJA='oremos-3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CAJA).then(c=>c.addAll(['./','manifest.json','manos-180.png','manos-192.png','manos-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
const r=e.request;
if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const copia=res.clone();caches.open(CAJA).then(c=>c.put(r,copia))}return res})
.catch(()=>caches.match(r,{ignoreSearch:true})));
});
