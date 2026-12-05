// Primero pide la version nueva a internet; si no hay, usa la copia guardada.
const CAJA='oremos';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CAJA).then(c=>c.addAll(['./','manifest.json','icono-180.png','icono-192.png','icono-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
const r=e.request;
if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const copia=res.clone();caches.open(CAJA).then(c=>c.put(r,copia))}return res})
.catch(()=>caches.match(r,{ignoreSearch:true})));
});
