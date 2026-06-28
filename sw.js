// ponytail: network-first — la dernière version gagne en ligne, le cache ne sert
// qu'en hors-ligne. Évite le piège "mes modifs ne s'appliquent pas". Bump CACHE pour purger.
const CACHE = "points-v2";
const ASSETS = ["./", "index.html", "manifest.json", "icon.svg"];

self.addEventListener("install", e =>
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));

self.addEventListener("activate", e =>
  e.waitUntil(caches.keys().then(ks =>
    Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener("fetch", e =>
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request))
  ));
