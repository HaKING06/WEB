import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const NM = path.join(ROOT, 'node_modules');
const VENDOR = path.join(ROOT, 'assets', 'vendor');

fs.mkdirSync(VENDOR, { recursive: true });

const copies = [
  ['jszip/dist/jszip.min.js', 'jszip.min.js'],
  ['lz-string/libs/lz-string.min.js', 'lz-string.min.js'],
  ['lucide/dist/umd/lucide.min.js', 'lucide.min.js'],
  ['qrcode-generator/dist/qrcode.js', 'qrcode.min.js'],
  ['grapesjs/dist/grapes.min.js', 'grapes.min.js'],
  ['grapesjs/dist/css/grapes.min.css', 'grapes.min.css'],
  ['prettier/standalone.js', 'prettier-standalone.js'],
  ['prettier/plugins/html.js', 'prettier-html.js'],
  ['prettier/plugins/postcss.js', 'prettier-postcss.js'],
  ['prettier/plugins/babel.js', 'prettier-babel.js'],
  ['prettier/plugins/estree.js', 'prettier-estree.js'],
];

for (const [srcRel, dstName] of copies) {
  const src = path.join(NM, srcRel);
  const dst = path.join(VENDOR, dstName);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing vendor file in node_modules: ${srcRel}`);
  }
  fs.copyFileSync(src, dst);
  const kb = Math.round(fs.statSync(dst).size / 1024);
  console.log(`Vendored ${dstName} (${kb} KB)`);
}
console.log('ALL VENDOR BUNDLES SYNCED OK');
