import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const errors = [];

const requiredFiles = [
  'index.html',
  '404.html',
  'README.md',
  'LICENSE',
  'robots.txt',
  'sitemap.xml',
  'manifest.webmanifest',
  '_headers',
  'favicon.ico',
  'assets/css/tokens.css',
  'assets/css/workbench.css',
  'assets/css/drawers.css',
  'assets/js/main.js',
  'assets/js/data/starters.js',
  'assets/js/data/components.js',
  'assets/js/modules/theme.js',
  'assets/js/modules/syntax.js',
  'assets/js/modules/runner.js',
  'assets/js/modules/viewport.js',
  'assets/js/modules/storage.js',
  'assets/js/modules/css-lab.js',
  'assets/js/modules/library.js',
  'assets/images/brand/logo-64.png',
  'assets/images/brand/logo-192.png',
  'assets/images/brand/logo-512.png',
  'assets/images/brand/apple-touch-icon.png',
  'assets/images/brand/poster-web.webp',
  'assets/images/brand/og-web.png',
];

for (const rel of requiredFiles) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    errors.push(`Missing required file: ${rel}`);
  }
}

const jsFiles = requiredFiles.filter((f) => f.endsWith('.js'));
for (const js of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', path.join(ROOT, js)], { stdio: 'pipe' });
  } catch (err) {
    errors.push(`JS syntax error in ${js}: ${err.message}`);
  }
}

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
if (!html.startsWith('<!doctype html>')) errors.push('index.html missing <!doctype html>');
if (/generativelanguage\.googleapis\.com|BENIM_GIZLI_API_ANAHTARIM|ai-overlay|_AI_SOHBET|cursor:\s*none/i.test(html)) {
  errors.push('index.html contains forbidden legacy AI chat / secret / cursor:none code');
}

const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
if (!ldMatches.length) errors.push('index.html missing JSON-LD');
for (const m of ldMatches) {
  try { JSON.parse(m[1]); }
  catch (e) { errors.push(`Invalid JSON-LD: ${e.message}`); }
}

const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
for (const ref of refs) {
  if (/^(https?:|mailto:|#|data:)/i.test(ref)) continue;
  const clean = ref.split('#')[0].split('?')[0];
  if (clean && !fs.existsSync(path.join(ROOT, clean))) {
    errors.push(`Broken local reference in index.html: ${ref}`);
  }
}

JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));

if (errors.length) {
  console.error('VERIFY FAILED:');
  errors.forEach((e) => console.error('  X', e));
  process.exit(1);
}
console.log(`VERIFIED HaKING WEB Studio v3.0 | ${requiredFiles.length} verified files | 0 errors`);
