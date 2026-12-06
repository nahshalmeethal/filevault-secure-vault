/* FileVault service worker — cache the app shell for offline use.
   Encrypted files themselves are never cached. */
const CACHE = "filevault-v2";
const SHELL = ["/", "/index.html", "/styles/app.css", "/app.js", "/manifest.webmanifest", "/icons/icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.pathname.startsWith("/api/")) return; // never cache API calls
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request))
  );
});
