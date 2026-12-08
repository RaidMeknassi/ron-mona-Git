/* App service worker.
   Pages (HTML): always the live website first, so every update shows up at once.
   Versioned files (file.js?v=hash): from the saved copy, because a changed file gets a new address.
   Images and other assets: saved copy at once, refreshed in the background for the next visit.
   Saved copies also let a page you already opened show when you have no internet. */
const CACHE = "itroadmap-app-v2";
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
function save(req, res) { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; }
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (req.headers.has("range")) return;
  const versioned = /[?&]v=[A-Za-z0-9]+/.test(url.search) && /\.(js|css)$/.test(url.pathname);
  const asset = url.pathname.indexOf("/assets/") !== -1 && /\.(png|jpg|jpeg|svg|webp|gif|ico|woff2?)$/.test(url.pathname);
  if (versioned) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => save(req, res))));
  } else if (asset) {
    e.respondWith(caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => save(req, res)).catch(() => hit);
      if (hit) { e.waitUntil(net); return hit; }
      return net;
    }));
  } else {
    e.respondWith(fetch(req, { cache: "no-cache" }).then((res) => save(req, res))
      .catch(() => caches.match(req).then((r) => r || caches.match("index.html"))));
  }
});
