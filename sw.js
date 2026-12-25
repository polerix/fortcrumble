// Keeps Fort Crumble playable offline. The network wins when it is there, so updates arrive on the next launch.
// The film is not cached: it is large, and video needs byte ranges.
const CACHE = 'fort-crumble-4';
const SHELL = ['./', 'art.js', 'skins.js', 'game.js', 'bed.mp3', 'bed-normal.mp3', 'bed-hard.mp3', 'poster.jpg', 'manifest.webmanifest', 'fonts/titan-one.css', 'fonts/titan-one.woff2', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fort-crumble-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range') || u.pathname.endsWith('.mp4')) return;
  e.respondWith(fetch(r).then(a => {
    if (a.ok) { const b = a.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, b))); }
    return a;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then(a => a || (r.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
