/* Kırılma Noktası — service worker
   - Navigasyonlar network-first (her deploy'da taze index.html), çevrimdışıysa önbellekten
   - Diğer varlıklar cache-first + arka planda tazeleme (waitUntil ile garantili)
   - Kur API'leri (cross-origin) hiç önbelleklenmez
   - Önbellek anahtarı query'siz normalize edilir (utm'li linkler şişirmez)
   - Yollar göreli: alt dizinde de çalışır */
const CACHE = "kirilma-v4"; // v4: kullanicinin logosu (Breakpoint.jpg)
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./favicon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const key = url.origin + url.pathname; // query'siz anahtar

  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            e.waitUntil(caches.open(CACHE).then((c) => c.put(key, copy)));
          }
          return res;
        })
        .catch(() =>
          caches.match(key, { ignoreSearch: true }).then((h) => h || caches.match("./index.html"))
        )
    );
    return;
  }

  e.respondWith(
    caches.match(key, { ignoreSearch: true }).then((hit) => {
      const net = fetch(e.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            return caches.open(CACHE).then((c) => c.put(key, copy)).then(() => res);
          }
          return res;
        })
        .catch(() => hit);
      e.waitUntil(net.then(() => undefined, () => undefined));
      return hit || net;
    })
  );
});
