// Generated at build time. Cache version b9e11955d6f8.
const CACHE = 'pdv-b9e11955d6f8';
const URLS = ["./","./assets/bungee-inline-latin-400-normal-DbnS7Vcy.woff","./assets/bungee-inline-latin-400-normal-o2cXPa_i.woff2","./assets/bungee-latin-400-normal-DA8IEVW_.woff","./assets/bungee-latin-400-normal-Dfnurram.woff2","./assets/index-CuzZuWIE.js","./assets/index-DAOFiI9p.css","./assets/outfit-latin-ext-wght-normal-DdQaqQDo.woff2","./assets/outfit-latin-wght-normal-Bc-8i84L.woff2","./backgrounds/casino-bg-1080.webp","./backgrounds/casino-bg.jpg","./backgrounds/casino-bg.webp","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./index.html","./manifest.webmanifest","./models/wheel.glb"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(URLS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('pdv-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
