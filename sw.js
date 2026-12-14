const C='ff-v5',F=['./','index.html','manifest.webmanifest','icon.svg','icon.png','figures.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).then(r=>{if(r.status===200&&e.request.method==='GET'){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))});
