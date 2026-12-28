// Bump the number when you change the list of files.
const CACHE = 'fx-shell-v4';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('fx-shell-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// App files: newest from the network, saved copy if offline or slow (4 s).
// Rate requests are not handled here.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const saved = () => caches.match(e.request, { ignoreSearch: true });
  const fresh = fetch(e.request.url, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(e.request.url, res.clone());
    return res;
  });
  const slow = new Promise(done => setTimeout(done, 4000)).then(saved);
  e.respondWith(Promise.race([fresh, slow.then(hit => hit || fresh)])
    .then(async res => res.ok ? res : (await saved()) || res)
    .catch(async () => (await saved()) || Response.error()));
  e.waitUntil(fresh.catch(() => {}));
});
