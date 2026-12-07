// Caches only the tiny launcher shell. config.json is ALWAYS fetched fresh from the network so a new URL is picked up at once.
const C='btps-launcher-v1',SHELL=['./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||u.pathname.endsWith('config.json'))return;
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
