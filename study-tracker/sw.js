
const CACHE_NAME = "nxty-study-tracker-v2";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json"
];

const APP_SCOPE = self.registration.scope;

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(
        APP_FILES.map(file => new URL(file, APP_SCOPE).href)
      ))
  );

  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key =>
            key.startsWith("nxty-study-tracker-") &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // External websites ko service worker se handle nahi karna.
  if (url.origin !== self.location.origin) return;

  // HTML navigation: pehle network, offline hone par cached app.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        return (
          await cache.match(new URL("./index.html", APP_SCOPE).href)
        ) || Response.error();
      })
    );
    return;
  }

  // App ke same-origin files: cache first, phir network.
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;

      return fetch(request).then(response => {
        if (response && response.status === 200) {
          const copy = response.clone();

          caches.open(CACHE_NAME).then(cache => {
            cache.put(request, copy);
          });
        }

        return response;
      });
    })
  );
});
