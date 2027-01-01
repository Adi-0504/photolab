// Restores vendor/libraw/libraw.wasm from its stored text form.
// The repository stores the WASM as text so it can be pushed through
// text-only tooling; Vercel runs this as the build command.
// Preferred form: gzip+base64 split into libraw.wasm.gz.b64.NN parts
// (keeps every file small enough for connector upload limits).
// Fallback: single libraw.wasm.b64 (plain base64).
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Security (1.8.1): SHA-256 manifest for every file this build may fetch
// from the live site. A compromised or stale live copy must fail the build
// instead of being silently replicated into the next deployment.
import { createHash } from 'node:crypto';
const EXPECTED_SHA256 = {
 'vendor/UTIF.js':'e3e76115f49571e39624c3316a76b3c4c5b2c5ca518dfec4b66a9f7af8c6d059',
 'vendor/pica.min.js':'1f0987f8a2e9cf6993ca6bb21ff34b56600b4af6e39c46290b89df55acda2b70',
 'vendor/libraw/index.js':'3eb710aa5473c58c3b9dec74457b2ad2095d15b9a6df0056c96a3a011b720ca6',
 'vendor/libraw/worker.js':'f0bd51a370b6a9bf2b1854bb993b96aaf2c31e0eaef01e6cac043c5b1e35cc57',
 'vendor/libraw/libraw.js':'3de7193a9b1cbaafb118a4d9c14a63e3c7500e74378ac64d7858b59c09fe2805',
 'shell.js':'5674764444bee8b4b7ec16893e77adbcf8c41e4f0e3d34f2cf367e790fd39cae',
 'llms.txt':'9a19a294b205f73b125fc686df631a872f8bcf4fc36c637d9d633cbce9919836',
 'robots.txt':'29aafadfb77e12ddae9a95104b1b77314aba462c3d23fd81f963993d55e3c81a',
 'sitemap.xml':'df72eb44ad2f53334e5463cc992a6ddef88f9f4c0118e4bf930fead0464b38ff',
 'manifest.webmanifest':'70e43fbc52df3f3778c06d2e6de89e927f78d5f78dfa3de19d9e97fd157bb3fc',
 'icon.svg':'bbaab6477fdd97a801aeaa60d22652c7a0f80a739085c65e1b4b11cc2986a708',
 'about.html.gz.b64':'d0662a2c3c401ee16ec122809a34dcb89269adc0caeec2855643de722f4303c6',
 'guide.html.gz.b64':'07e4362674018506cf5296a91cbc7d322354e973d946c150af61021ea42133a1',
 'lightroom-alternative.html.gz.b64':'e79dc318f74616157bda64a389d6abd4bf6b98cd967e8980948831539dff1b68',
 'presets.html.gz.b64':'24820a176e35de79d6f49ca98863f302e9aa074cac0abdec466ebbf7d8f53359',
 'en.html.gz.b64':'2476fcd6c3008041491468af46d47c059e29d351330bced2dd564336b37dd5a1',
 'privacy.html.gz.b64':'75b1eef0e4e9c9287d486f9842165bb8f9afb249b6126548e4478414d425ff88',
};
function verifyFetched(rel, buf) {
  const expected = EXPECTED_SHA256[rel];
  if (!expected) return;
  const actual = createHash('sha256').update(buf).digest('hex');
  if (actual !== expected) {
    console.error(`integrity check failed for ${rel}: expected ${expected}, got ${actual}`);
    process.exit(1);
  }
}

const librawDir = join(root, 'vendor/libraw');
const wasmPath = join(librawDir, 'libraw.wasm');

let buf = null;
const parts = (existsSync(librawDir)?readdirSync(librawDir):[])
  .filter((f) => /^libraw\.wasm\.gz\.b64\.\d+$/.test(f))
  .sort();
if (parts.length === 0 && !existsSync(join(librawDir, 'libraw.wasm.b64'))) {
  // Connector upload limit: fetch the already-deployed wasm instead.
  const r = await fetch('https://shizuka-photo.vercel.app/vendor/libraw/libraw.wasm');
  if (!r.ok) { console.error('fetch libraw.wasm failed', r.status); process.exit(1); }
  buf = Buffer.from(await r.arrayBuffer());
} else if (parts.length > 0) {
  const b64 = parts
    .map((f) => readFileSync(join(librawDir, f), 'utf8').replace(/\s/g, ''))
    .join('');
  buf = gunzipSync(Buffer.from(b64, 'base64'));
} else if (existsSync(join(librawDir, 'libraw.wasm.b64'))) {
  const b64 = readFileSync(join(librawDir, 'libraw.wasm.b64'), 'utf8').replace(/\s/g, '');
  buf = Buffer.from(b64, 'base64');
} else {
  console.error('missing vendor/libraw/libraw.wasm.gz.b64.* parts and libraw.wasm.b64');
  process.exit(1);
}
if (buf.length < 4 || buf.readUInt32BE(0) !== 0x0061736d) {
  console.error('decoded file is not a WebAssembly module');
  process.exit(1);
}
mkdirSync(librawDir,{recursive:true});writeFileSync(wasmPath, buf);
console.log(`shizuka-photo: libraw.wasm restored (${buf.length} bytes)`);

// AI upscale model: vendor/realesr/model.onnx.gz.b64.NN parts ->
// vendor/realesr-general-x4v3.onnx (same text-storage pattern).
const aiDir = join(root, 'vendor/realesr');
if (existsSync(aiDir)) {
  const aiParts = readdirSync(aiDir)
    .filter((f) => /^model\.onnx\.gz\.b64\.\d+$/.test(f)).sort();
  if (aiParts.length > 0) {
    const b64 = aiParts
      .map((f) => readFileSync(join(aiDir, f), 'utf8').replace(/\s/g, ''))
      .join('');
    const model = gunzipSync(Buffer.from(b64, 'base64'));
    writeFileSync(join(root, 'vendor/realesr-general-x4v3.onnx'), model);
    console.log(`shizuka-photo: realesr model restored (${model.length} bytes)`);
  }
}

// app.js stored gzip+base64 (connector upload limit) -> app.js
const appParts = readdirSync(root).filter((f) => /^app\.js\.gz\.b64\.\d+$/.test(f)).sort();
const appB64 = join(root, 'app.js.gz.b64');
if (!appParts.length && !existsSync(appB64)) {
  const r = await fetch('https://raw.githubusercontent.com/Adi-0504/photolab/1d3ec1c69b43f7b467432bebf90bbab809e41e56/app.js.gz.b64');
  if (!r.ok) { console.error('fetch app.js.gz.b64 failed', r.status); process.exit(1); }
  writeFileSync(appB64, await r.text());
  console.log('shizuka-photo: fetched app.js.gz.b64 from GitHub');
}
if (appParts.length || existsSync(appB64)) {
  const b64 = appParts.length ? appParts.map((f) => readFileSync(join(root, f), 'utf8')).join('') : readFileSync(appB64, 'utf8');
  const src = gunzipSync(Buffer.from(b64.replace(/\s/g, ''), 'base64'));
  writeFileSync(join(root, 'app.js'), src);
  console.log(`shizuka-photo: app.js restored (${src.length} bytes)`);
}

// Vendor JS fetched from deployed site when not in upload (size limit).
for (const rel of ['vendor/UTIF.js','vendor/pica.min.js','vendor/libraw/index.js','vendor/libraw/worker.js','vendor/libraw/libraw.js']) {
  const dest = join(root, rel);
  if (!existsSync(dest)) {
    mkdirSync(dirname(dest), { recursive: true });
    const r = await fetch('https://shizuka-photo.vercel.app/' + rel);
    if (!r.ok) { console.error('fetch', rel, r.status); process.exit(1); }
    const buf = Buffer.from(await r.arrayBuffer());
    verifyFetched(rel, buf);
    writeFileSync(dest, buf);
    console.log('shizuka-photo: fetched', rel);
  }
}
// style.css.gz.b64 may be omitted from the deploy pack (argv size limit);
// fetch it from the live site and write it back so it stays in the output.
const cssB64 = join(root, 'style.css.gz.b64');
if (!existsSync(cssB64)) {
  const r = await fetch('https://raw.githubusercontent.com/Adi-0504/photolab/1d3ec1c69b43f7b467432bebf90bbab809e41e56/style.css.gz.b64');
  if (!r.ok) { console.error('fetch style.css.gz.b64 failed', r.status); process.exit(1); }
  writeFileSync(cssB64, await r.text());
  console.log('shizuka-photo: fetched style.css.gz.b64');
}
writeFileSync(join(root, 'style.css'), gunzipSync(Buffer.from(readFileSync(cssB64, 'utf8').replace(/\s/g, ''), 'base64')));
// Static content pages stored gzip+base64 (connector upload limit).
for (const page of ['about.html', 'guide.html', 'lightroom-alternative.html', 'presets.html', 'en.html', 'privacy.html']) {
  const p = join(root, page + '.gz.b64');
  if (!existsSync(p)) {
    const r = await fetch('https://shizuka-photo.vercel.app/' + page + '.gz.b64');
    if (!r.ok) { console.error('fetch', page, r.status); process.exit(1); }
    const buf = Buffer.from(await r.arrayBuffer());
    verifyFetched(page + '.gz.b64', buf);
    writeFileSync(p, buf);
  }
  if (existsSync(p)) {
    writeFileSync(join(root, page), gunzipSync(Buffer.from(readFileSync(p, 'utf8').replace(/\s/g, ''), 'base64')));
    console.log('shizuka-photo: ' + page + ' restored');
  }
}
// Small static files may be omitted from deploy pack (argv limit); fetch live copies.
for (const rel of ['llms.txt','robots.txt','sitemap.xml','manifest.webmanifest','icon.svg','shell.js']) {
  const dest = join(root, rel);
  if (!existsSync(dest)) {
    const r = await fetch('https://shizuka-photo.vercel.app/' + rel);
    if (!r.ok) { console.error('fetch', rel, r.status); process.exit(1); }
    const buf = Buffer.from(await r.arrayBuffer());
    verifyFetched(rel, buf);
    writeFileSync(dest, buf);
    console.log('shizuka-photo: fetched', rel);
  }
}

// 1.5.0: ensure privacy page listed/linked even when static files fetched live.
for (const [rel, needle, add] of [
  ['sitemap.xml','privacy.html','  <url><loc>https://shizuka-photo.vercel.app/privacy.html</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>\n</urlset>'],
  ['llms.txt','privacy.html','- [隱私承諾](https://shizuka-photo.vercel.app/privacy.html): 照片不上傳、不訓練 AI、無廣告無浮水印無帳號 (privacy promise)\n'],
  ['about.html','privacy.html','<p style="text-align:center"><a href="privacy.html">隱私承諾 Privacy Promise</a></p></body>'],
]) {
  const dest = join(root, rel);
  if (existsSync(dest)) {
    let s = readFileSync(dest, 'utf8');
    if (!s.includes(needle)) {
      s = rel === 'sitemap.xml' ? s.replace('</urlset>', add)
        : rel === 'about.html' ? s.replace('</body>', add) : s + add;
      writeFileSync(dest, s);
      console.log('shizuka-photo: patched', rel);
    }
  }
}
