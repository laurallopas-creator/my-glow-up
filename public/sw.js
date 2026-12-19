// Service worker mínimo de MY GLOW UP.
// Guarda la "carcasa" de la app para que abra sin conexión.
// Los datos personales NUNCA se guardan en caché: las peticiones a /api y a Supabase van siempre a la red.
const CACHE = "glowup-shell-v1";
const SHELL = ["/", "/alimentacion", "/entrenamiento", "/progreso", "/perfil", "/hoy-no-puedo", "/offline"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Supabase y terceros: sin caché
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/auth/")) return;

  // Recursos estáticos con hash: caché primero
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      }))
    );
    return;
  }

  // Páginas: red primero; sin conexión, la copia guardada o la página offline
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).catch(() => caches.match(req).then((hit) => hit || caches.match("/offline")))
    );
  }
});
