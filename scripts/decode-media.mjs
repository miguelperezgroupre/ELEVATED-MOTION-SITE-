// Decodes base64-encoded media bundles in media-src/*.b64.json into public/media/ before the build.
// Why: these images were added through a text-only Git API (no binary push available), so they are stored as base64 text.
// Bundle format: {"yachts/foo.webp": "<base64>", ...} -> public/media/yachts/foo.webp
// Keys starting with "assets/" are written to public/assets/ instead (e.g. headshot v1 backup and v2).
import fs from 'node:fs';
import path from 'node:path';
const SRC = 'media-src';
const OUT = path.join('public', 'media');
let n = 0;
if (fs.existsSync(SRC)) {
  for (const name of fs.readdirSync(SRC).filter((f) => f.endsWith('.b64.json')).sort()) {
    const bundle = JSON.parse(fs.readFileSync(path.join(SRC, name), 'utf8'));
    for (const [rel, b64] of Object.entries(bundle)) {
      if (rel.includes('..')) throw new Error(`[decode-media] bad path ${rel}`);
      const dest = rel.startsWith('assets/') ? path.join('public', rel) : path.join(OUT, rel);
      fs.mkdirSync(path.dirname(dest), {recursive: true});
      fs.writeFileSync(dest, Buffer.from(b64, 'base64'));
      n++;
    }
  }
}
console.log(`[decode-media] wrote ${n} files from ${SRC}/*.b64.json to ${OUT}/`);
