const C='photolabs-v13';
const ASSETS=['./','index.html','style.css?v=13','app.js?v=13','manifest.webmanifest','icon.svg','vendor/UTIF.js?v=13','vendor/pica.min.js?v=13'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const immutable=/\.(wasm)$/.test(u.pathname);
 if(immutable){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(e.request,c));return n})));return}
 e.respondWith(fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}return n})
  .catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
