const C='bobine-1',F=["./", "index.html", "data.json", "manifest.webmanifest", "icon-192.png", "f0.woff2", "f1.woff2", "f2.woff2", "f3.woff2"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bobine-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Réseau d'abord, copie gardée pour le hors connexion
addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
