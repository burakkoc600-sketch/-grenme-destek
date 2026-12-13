// Önce ağ, internet yoksa önbellek
self.addEventListener('install',e=>e.waitUntil(caches.open('bd1').then(c=>c.addAll(['./','index.html','manifest.json','icon.svg']))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{if(r.status===200){const k=r.clone();caches.open('bd1').then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request))));
