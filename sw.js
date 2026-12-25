const C='photolabs-v2';const ASSETS=['./','index.html','style.css','app.js','manifest.webmanifest','icon.svg','vendor/UTIF.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
