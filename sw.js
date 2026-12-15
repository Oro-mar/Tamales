/* Service worker: red primero, caché como respaldo (funciona sin conexión) */
const CACHE = "co-v10";
const ASSETS = ["./", "index.html", "styles.css", "app.js", "data.js", "config.js", "favicon.svg", "manifest.webmanifest", "distancia.html", "distancia.css", "distancia.js", "tarjeta.html", "tarjeta.css", "tarjeta.js", "ocasiones.js",
  "img/icon-192.png", "img/apple-touch-icon.png",
  "fonts/great-vibes-latin-400-normal.woff2", "fonts/outfit-latin-400-normal.woff2", "fonts/outfit-latin-500-normal.woff2",
  "fonts/outfit-latin-700-normal.woff2", "fonts/playfair-display-latin-600-normal.woff2",
  "fonts/playfair-display-latin-600-italic.woff2", "fonts/playfair-display-latin-700-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === "navigate" ? caches.match("index.html") : undefined)))
  );
});
