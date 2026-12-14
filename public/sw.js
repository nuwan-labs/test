/* AutoNest service worker — offline shell + runtime caching (prototype).
   Production: generate with Serwist/Workbox, add push handlers, background sync for enquiries. */
const VERSION = "v2";
const SHELL = `shell-${VERSION}`;
const RUNTIME = `runtime-${VERSION}`;
const LOCALES = ["en", "si", "ta"];
const PRECACHE = [
  "/en", "/en/vehicles",
  ...LOCALES.map((l) => `/${l}/offline`),
  "/manifest.webmanifest", "/icons/icon.svg",
];

// Offline fallback in the language the visitor was browsing.
const offlineLocale = (path) => {
  const seg = path.split("/")[1];
  return LOCALES.includes(seg) ? seg : "en";
};

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(SHELL).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => ![SHELL, RUNTIME].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Never cache the staff portal or API responses (may contain PII).
  if (/^\/(admin|api)(\/|$)/.test(url.pathname) || /^\/[a-z]{2}\/account(\/|$)/.test(url.pathname)) return;

  // Static assets: cache-first
  if (url.pathname.startsWith("/_next/static") || url.pathname.startsWith("/_next/image") || url.pathname.startsWith("/icons")) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(RUNTIME).then((c) => c.put(req, copy));
        return res;
      })),
    );
    return;
  }

  // Pages: network-first, fall back to cache, then offline page
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(RUNTIME).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match(`/${offlineLocale(url.pathname)}/offline`))),
    );
  }
});

self.addEventListener("push", (event) => {
  if (!event.data) return;
  const data = event.data.json();
  event.waitUntil(
    self.registration.showNotification(data.title || "AutoNest", {
      body: data.body,
      icon: "/icons/icon.svg",
      badge: "/icons/icon.svg",
      data: { url: data.url || "/" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(event.notification.data?.url || "/"));
});
