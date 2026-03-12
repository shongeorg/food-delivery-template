/* global workbox */

// Load Workbox from Google CDN
importScripts("https://storage.googleapis.com/workbox-cdn/releases/6.6.0/workbox-sw.js");

if (self.workbox) {
  workbox.setConfig({ debug: false });

  // Cache HTML, CSS, and JS with a stale-while-revalidate strategy
  workbox.routing.registerRoute(
    ({ request }) =>
      request.destination === "document" ||
      request.destination === "style" ||
      request.destination === "script",
    new workbox.strategies.StaleWhileRevalidate({
      cacheName: "static-resources",
    }),
  );

  // Cache images with a cache-first strategy
  workbox.routing.registerRoute(
    ({ request }) => request.destination === "image",
    new workbox.strategies.CacheFirst({
      cacheName: "images",
      plugins: [
        new workbox.expiration.ExpirationPlugin({
          maxEntries: 60,
          maxAgeSeconds: 7 * 24 * 60 * 60, // 7 days
        }),
      ],
    }),
  );
}

