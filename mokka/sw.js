// Ouverture immédiate depuis la copie du téléphone, mise à jour en arrière-plan pour la fois suivante.
const C = 'mokka-1', F = ['./','index.html','carnet.html','maison.html','mokka.js','carnet.webmanifest','maison.webmanifest','gluten.woff2','rubik.woff2','mochiy-pop-one.woff2','nunito.woff2','a180.png','a192.png','b180.png','b192.png','apercu-carnet.webp','apercu-maison.webp',...['assis','boule','chaton','marche','tofu','plisse','dos'].map(n => `s-${n}.webp`)];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))) });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mokka-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith(caches.open(C).then(async c => {
    const garde = await c.match(e.request, {ignoreSearch: true});
    const reseau = fetch(e.request).then(r => { if (r.status === 200) c.put(e.request, r.clone()); return r });
    if (!garde) return reseau;
    e.waitUntil(reseau.catch(() => {})); return garde;
  }));
});
