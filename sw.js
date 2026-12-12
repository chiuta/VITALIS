/* VITALIS service worker — offline cache. Network-first for the page (always fresh when online), cache-first for static files. */
const V = 'vitalis-1.1.5-kit';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  if (r.mode === 'navigate') {
    // Doar pagina aplicației (rădăcina sau index.html), primită cu 200 de la aceeași origine și fără redirecționare, intră în cache
    // sub cheia 'index.html'. Altfel o navigare către o cale inexistentă (404) sau către o imagine ar înlocui copia offline a aplicației.
    const p = new URL(r.url).pathname, root = new URL('./', self.location).pathname;
    const isApp = p === root || p === root + 'index.html';
    e.respondWith(fetch(r).then(res => {
      if (isApp && res.status === 200 && res.type === 'basic' && !res.redirected) { const cp = res.clone(); caches.open(V).then(c => c.put('index.html', cp)); }
      return res;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
    return res;
  })));
});
