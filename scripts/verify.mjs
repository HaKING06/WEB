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
  'assets/css/base.css',
  'assets/css/components.css',
  'assets/js/main.js',
  'assets/js/data/projects.js',
  'assets/js/modules/theme.js',
  'assets/js/modules/catalog.js',
  'assets/js/modules/command.js',
  'assets/js/modules/github-sync.js',
  'assets/js/modules/telemetry.js',
  'assets/js/modules/contact.js',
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

// Validate ES module syntax
const jsFiles = [
  'assets/js/main.js',
  'assets/js/data/projects.js',
  'assets/js/modules/theme.js',
  'assets/js/modules/catalog.js',
  'assets/js/modules/command.js',
  'assets/js/modules/github-sync.js',
  'assets/js/modules/telemetry.js',
  'assets/js/modules/contact.js',
];

for (const js of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', path.join(ROOT, js)], { stdio: 'pipe' });
  } catch (err) {
    errors.push(`JS syntax error in ${js}: ${err.message}`);
  }
}

// Inspect index.html for broken assets, JSON-LD, and forbidden legacy AI/secret patterns
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
if (!html.startsWith('<!doctype html>')) errors.push('index.html missing <!doctype html>');
if (/generativelanguage\.googleapis\.com|BENIM_GIZLI_API_ANAHTARIM|ai-overlay|_AI_SOHBET|cursor:\s*none/i.test(html)) {
  errors.push('index.html still contains removed legacy AI chat / secret / cursor:none code');
}

const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
if (!ldMatches.length) errors.push('index.html missing JSON-LD');
for (const m of ldMatches) {
  try {
    JSON.parse(m[1]);
  } catch (e) {
    errors.push(`Invalid JSON-LD: ${e.message}`);
  }
}

const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
for (const ref of refs) {
  if (/^(https?:|mailto:|#|data:)/i.test(ref)) continue;
  const clean = ref.split('#')[0].split('?')[0];
  if (clean && !fs.existsSync(path.join(ROOT, clean))) {
    errors.push(`Broken local reference in index.html: ${ref}`);
  }
}

// Validate all poster references in projects.js
const projSrc = fs.readFileSync(path.join(ROOT, 'assets/js/data/projects.js'), 'utf8');
for (const m of projSrc.matchAll(/poster:\s*'([^']+)'/g)) {
  if (!fs.existsSync(path.join(ROOT, m[1]))) {
    errors.push(`Missing project poster: ${m[1]}`);
  }
}

JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));

if (errors.length) {
  console.error('VERIFY FAILED:');
  errors.forEach((e) => console.error('  X', e));
  process.exit(1);
}
console.log(`VERIFIED HaKING WEB v2.0 | ${requiredFiles.length} core files + 15 project posters | 0 errors`);
