/* Sightline — fonctionnement hors connexion et partage Android. © Tristan Zanchi */
const APP = 'sightline-app-v1', LIBS = 'sightline-libs-v1', SHARE = 'sightline-partage';
const CORE = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const CDN = ['https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4', 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js', 'https://cdn.jsdelivr.net/npm/opensheetmusicdisplay@3.0.0/build/opensheetmusicdisplay.min.js'];

self.addEventListener('install', e => e.waitUntil((async () => {
  await (await caches.open(APP)).addAll(CORE);
  const l = await caches.open(LIBS); await Promise.all(CDN.map(u => lib(u, l).catch(() => {})));
  await self.skipWaiting();
})()));
// ne touche pas à « sightline-scan-v1 » : c'est le moteur de lecture déjà téléchargé
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (/^sightline-(app|libs)-/.test(k) && k !== APP && k !== LIBS) await caches.delete(k);
  await self.clients.claim();
})()));

async function lib(url, c) {                 // bibliothèques à version figée : cache d'abord
  c = c || await caches.open(LIBS); const hit = await c.match(url); if (hit) return hit;
  const r = await fetch(url, { mode: 'cors', credentials: 'omit' }); if (r.ok) c.put(url, r.clone()).catch(() => {}); return r;
}
async function page(req) {                    // l'appli : toujours la version en ligne si possible
  const c = await caches.open(APP), key = new URL('./', self.registration.scope).href;
  try { const r = await fetch(req, { cache: 'no-cache' }); if (r.ok) c.put(key, r.clone()).catch(() => {}); return r; }
  catch (e) { const hit = await c.match(key); if (hit) return hit; throw e; }
}
async function share(req) {
  const c = await caches.open(SHARE); for (const k of await c.keys()) await c.delete(k);
  const d = await req.formData(); let i = 0;
  for (const f of d.getAll('fichiers')) if (f && f.size) await c.put(new URL('partage-' + (i++), self.registration.scope).href, new Response(f, { headers: { 'content-type': f.type || 'application/octet-stream', 'x-nom': encodeURIComponent(f.name || 'partage') } }));
  return Response.redirect(new URL('./?partage=' + i, self.registration.scope).href, 303);
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method === 'POST' && u.origin === location.origin && u.pathname.endsWith('/partager')) { e.respondWith(share(e.request)); return; }
  if (e.request.method !== 'GET') return;
  if (u.hostname === 'cdn.jsdelivr.net') { e.respondWith(lib(e.request.url)); return; }
  if (u.origin !== location.origin || u.pathname.endsWith('.bin')) return;
  if (e.request.mode === 'navigate') { e.respondWith(page(e.request)); return; }
  if (/\/(manifest\.webmanifest|icon-[\w-]+\.png)$/.test(u.pathname)) e.respondWith(caches.match(e.request).then(h => h || fetch(e.request)));
});
