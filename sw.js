const C='photolabs-v135';
const MODELS='photolabs-models-v2';
/* Core shell + content pages: precached so the app and its pages work
   offline after the first visit. shell.js is part of the shell. */
const ASSETS=['./','index.html','style.css?v=135','app.js?v=135','shell.js?v=135',
 'manifest.webmanifest','icon.svg','vendor/UTIF.js?v=135','vendor/pica.min.js?v=135',
 'about.html','guide.html','lightroom-alternative.html','presets.html','privacy.html','en.html','llms.txt'];
/* Optional: RAW decoder (LibRaw WASM). Added best-effort so a failure
   here never blocks installing the core shell. The AI upscale model is
   deliberately NOT precached: it downloads on first upscale use only
   (size shown in the UI) into the separate photolabs-models cache,
   which updates never delete. */
const OPTIONAL=['vendor/libraw/index.js','vendor/libraw/worker.js',
 'vendor/libraw/libraw.js','vendor/libraw/libraw.wasm'];
self.addEventListener('install',e=>e.waitUntil(
 caches.open(C).then(async c=>{
  await c.addAll(ASSETS);
  await Promise.allSettled(OPTIONAL.map(u=>c.add(u)));
 }).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(
 caches.keys().then(ks=>Promise.all(
  ks.filter(k=>k!==C&&k!==MODELS).map(k=>caches.delete(k))))
 .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET')return;
 /* Pinned CDN runtime (React shell, liquid-glass, onnxruntime, fonts):
    cache-first after first online load so repeat visits work offline. */
 if(u.origin!==location.origin){
  if(u.hostname==='cdn.jsdelivr.net'||u.hostname==='fonts.gstatic.com'||u.hostname==='fonts.googleapis.com'){
   /* HEIC decoder (~2.2MB) goes in the models cache so app updates
      never delete it and force a re-download. */
   /* Security (1.8.1): only cache verifiable OK responses; opaque
      responses can no longer be pinned into the cache. HEIC decoder goes
      in the versioned cache (SRI-checked in app.js), not the permanent
      models cache. */
   e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{
    if(n.ok&&n.type!=='opaque'){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}
    return n})));
  }
  return;
 }
 const immutable=/\.(wasm)$/.test(u.pathname)||u.search.includes('v=');
 if(immutable){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}return n})));return}
 e.respondWith(caches.match(e.request).then(r=>{
  const net=fetch(e.request).then(n=>{if(n.ok&&!u.search.includes('fresh=')){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}return n});
  if(r){net.catch(()=>{});return r}
  return net.catch(()=>{
   if(e.request.mode==='navigate')return caches.match('index.html');
   return new Response('',{status:504,statusText:'offline'})})}));
});
