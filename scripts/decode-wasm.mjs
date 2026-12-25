// Restores vendor/libraw/libraw.wasm from its stored text form.
// The repository stores the WASM as text so it can be pushed through
// text-only tooling; Vercel runs this as the build command.
// Preferred form: gzip+base64 split into libraw.wasm.gz.b64.NN parts
// (keeps every file small enough for connector upload limits).
// Fallback: single libraw.wasm.b64 (plain base64).
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const librawDir = join(root, 'vendor/libraw');
const wasmPath = join(librawDir, 'libraw.wasm');

let buf = null;
const parts = readdirSync(librawDir)
  .filter((f) => /^libraw\.wasm\.gz\.b64\.\d+$/.test(f))
  .sort();
if (parts.length > 0) {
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
writeFileSync(wasmPath, buf);
console.log(`photolabs: libraw.wasm restored (${buf.length} bytes)`);
