// App Bipagem: sempre busca a versão mais nova na internet; o cache só serve se a rede cair.
const CACHE = 'bipagem-app-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['app.html', 'icon-192.png', 'icon-512.png']).catch(() => {}))); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // dados (Supabase) vão direto
  if (!/\/(app\.html|app\.webmanifest|icon-[a-z0-9]+\.png)$/.test(u.pathname)) return; // só os arquivos do app; o resto do Blue Jay não passa por aqui
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
