/* Asphalt King: internet yokken oyunu cihazdan acar, internet varken yeni surumu kendisi indirir. */
const V = "ak-20261230093310";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-32.png"];
const PARTS = ["js/ses.a3d6b807c3.js", "js/model.fdd85247c5.js", "js/model3d.b5ee403da3.js", "js/oyun.a8369ebfc9.js"];
self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    /* adı aynı kalan parça değişmemiştir: eldeki kopya kullanılır, yalnızca değişen iner */
    for (const f of PARTS) {
      const r = await caches.match(f);
      if (r) await c.put(f, r);
      else await c.add(f);
    }
    await c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("ak-") && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then((c) => c.match(e.request.mode === "navigate" ? "index.html" : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
