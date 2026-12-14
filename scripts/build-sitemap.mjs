import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://web.haking.tr/';
const TODAY = new Date().toISOString().slice(0, 10);

const xmlEsc = (s) =>
  String(s || '')
    .replace(/&amp;/g, '&')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const hubMeta = [
  ['index.html', '1.0', 'weekly'],
  ['sablonlar.html', '0.96', 'weekly'],
  ['makaleler.html', '0.96', 'weekly'],
  ['kodsuz-site-yap.html', '0.95', 'weekly'],
  ['ucretsiz-kod-editoru.html', '0.95', 'weekly'],
  ['cv-sitesi-yap.html', '0.93', 'monthly'],
  ['isletme-sitesi-yap.html', '0.93', 'monthly'],
  ['codepen-alternatifi.html', '0.91', 'monthly'],
  ['hakkinda.html', '0.90', 'monthly'],
  ['rehber.html', '0.89', 'monthly'],
  ['iletisim.html', '0.80', 'monthly'],
];

const sablonFiles = fs
  .readdirSync(path.join(ROOT, 'sablon'))
  .filter((f) => f.endsWith('.html'))
  .sort()
  .map((f) => [`sablon/${f}`, '0.88', 'monthly']);

const makaleFiles = fs
  .readdirSync(path.join(ROOT, 'makale'))
  .filter((f) => f.endsWith('.html'))
  .sort()
  .map((f) => [`makale/${f}`, f === 'tuval-guncelleme-notlari.html' ? '0.92' : '0.87', f === 'tuval-guncelleme-notlari.html' ? 'weekly' : 'monthly']);

const allEntries = [...hubMeta, ...sablonFiles, ...makaleFiles];

const urlBlocks = allEntries.map(([rel, priority, changefreq]) => {
  const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = (titleM?.[1] || 'TUVAL — web.haking.tr').trim();
  const ogImgM = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i);
  const imgUrl = ogImgM?.[1] || `${BASE}assets/images/brand/og-web.png`;
  const loc = rel === 'index.html' ? BASE : `${BASE}${rel}`;
  return [
    '  <url>',
    `    <loc>${xmlEsc(loc)}</loc>`,
    `    <lastmod>${TODAY}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '    <image:image>',
    `      <image:loc>${xmlEsc(imgUrl)}</image:loc>`,
    `      <image:title>${xmlEsc(title)}</image:title>`,
    '    </image:image>',
    '  </url>',
  ].join('\n');
});

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...urlBlocks,
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf8');
console.log(`BUILT sitemap.xml OK | ${allEntries.length} URLs (all with <image:image> & lastmod=${TODAY})`);
