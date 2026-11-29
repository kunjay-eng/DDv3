const C='dd-v3.1.0',F=['./','./index.html','./manifest.webmanifest','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('script.google'))return;
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
