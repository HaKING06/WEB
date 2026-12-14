import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const errors = [];

const requiredFiles = [
  'index.html',
  'hakkinda.html',
  'kodsuz-site-yap.html',
  'ucretsiz-kod-editoru.html',
  'sablonlar.html',
  'makaleler.html',
  'rehber.html',
  'cv-sitesi-yap.html',
  'isletme-sitesi-yap.html',
  'codepen-alternatifi.html',
  'iletisim.html',
  'live.html',
  '404.html',
  'package.json',
  'README.md',
  'LICENSE',
  'robots.txt',
  'sitemap-index.xml',
  'sitemap.xml',
  'sitemap-sablonlar.xml',
  'sitemap-makaleler.xml',
  'llms.txt',
  'manifest.webmanifest',
  '_headers',
  'favicon.ico',
  'assets/css/tokens.css',
  'assets/css/workbench.css',
  'assets/css/drawers.css',
  'assets/css/visual-studio.css',
  'assets/css/about.css',
  'assets/js/theme-init.js',
  'assets/js/about-theme.js',
  'assets/js/apple-motion.js',
  'assets/js/gallery-filter.js',
  'assets/js/main.js',
  'assets/js/data/starters.js',
  'assets/js/data/components.js',
  'assets/js/data/packages.js',
  'assets/js/data/visual-templates.js',
  'assets/js/data/visual-blocks.js',
  'assets/js/modules/theme.js',
  'assets/js/modules/monaco-editor.js',
  'assets/js/modules/prettier-fmt.js',
  'assets/js/modules/bundler.js',
  'assets/js/modules/runner.js',
  'assets/js/modules/viewport.js',
  'assets/js/modules/storage.js',
  'assets/js/modules/css-lab.js',
  'assets/js/modules/library.js',
  'assets/js/modules/mock-api.js',
  'assets/js/modules/tokens-extractor.js',
  'assets/js/modules/snapshots.js',
  'assets/js/modules/crypto-share.js',
  'assets/js/modules/visual-studio.js',
  'assets/js/modules/publish-and-disk.js',
  'assets/js/modules/code-cleaner.js',
  'assets/js/modules/router.js',
  'assets/js/modules/site-audit.js',
  'assets/js/modules/project-store.js',
  'assets/js/modules/qr-shortener.js',
  'assets/js/modules/brand-extractor.js',
  'assets/js/modules/site-runtime.js',
  'worker.js',
  'wrangler.jsonc',
  '.assetsignore',
  'assets/vendor/grapes.min.js',
  'assets/vendor/grapesjs-touch.min.js',
  'assets/vendor/grapes.min.css',
  'assets/vendor/jszip.min.js',
  'assets/vendor/lz-string.min.js',
  'assets/vendor/qrcode.min.js',
  'assets/vendor/lucide.min.js',
  'assets/vendor/prettier-standalone.js',
  'assets/vendor/prettier-html.js',
  'assets/vendor/prettier-postcss.js',
  'assets/vendor/prettier-babel.js',
  'assets/vendor/prettier-estree.js',
  'assets/images/brand/logo-64.png',
  'assets/images/brand/logo-192.png',
  'assets/images/brand/logo-512.png',
  'assets/images/brand/apple-touch-icon.png',
  'assets/images/brand/poster-web.webp',
  'assets/images/brand/og-web.png',
  'assets/images/templates/cv-portrait.webp',
  'assets/images/templates/agency-studio.webp',
  'assets/images/templates/cafe-artisan.webp',
  'assets/images/templates/boutique-product.webp',
  'assets/images/templates/workspace-laptop.webp',
  'assets/images/templates/editorial-grid.webp',
  'assets/images/templates/architecture-interior.webp',
  'assets/images/templates/clinic-wellness.webp',
  'assets/images/templates/fitness-studio.webp',
  'assets/images/templates/auto-detailing.webp',
  'assets/images/templates/culinary-dining.webp',
  'assets/images/templates/team-creative.webp',
];

for (const rel of requiredFiles) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    errors.push(`Missing required file: ${rel}`);
  }
}

const ownCss = requiredFiles.filter((f) => f.startsWith('assets/css/') && f.endsWith('.css'));
for (const css of ownCss) {
  const raw = fs.readFileSync(path.join(ROOT, css), 'utf8');
  const opens = (raw.match(/\{/g) || []).length;
  const closes = (raw.match(/\}/g) || []).length;
  if (opens !== closes) {
    errors.push(`Unbalanced CSS braces in ${css}: ${opens} '{' vs ${closes} '}'`);
  }
}

const ownJs = requiredFiles.filter((f) => (f.startsWith('assets/js/') || f === 'worker.js') && f.endsWith('.js'));
for (const js of ownJs) {
  try {
    execFileSync(process.execPath, ['--check', path.join(ROOT, js)], { stdio: 'pipe' });
  } catch (err) {
    errors.push(`JS syntax error in ${js}: ${err.message}`);
  }
  const src = fs.readFileSync(path.join(ROOT, js), 'utf8');
    if (/<\s+(?:!doctype|html|head|body|meta|link|title|div|span|button|section|header|main|article|aside|footer|script|style|summary|details|pre|!--|\/)|<\/[a-z0-9-]+\s+>/i.test(src)) {
      errors.push(`Corrupted spaced HTML tag in ${js}`);
    }
    if (/(?:max|min|padding|margin|border|font|background|text|line|letter|box)\s+-\s+(?:width|height|left|right|top|bottom|radius|color|size|weight|family|align|shadow)/i.test(src)) {
      errors.push(`Corrupted spaced CSS property in ${js}`);
    }
  }

  const sablonDir = path.join(ROOT, 'sablon');
  const sablonPages = fs.existsSync(sablonDir)
    ? fs.readdirSync(sablonDir).filter((f) => f.endsWith('.html')).sort().map((f) => `sablon/${f}`)
    : [];
  if (sablonPages.length < 30) {
    errors.push(`Expected >= 30 /sablon/*.html SEO pages, found ${sablonPages.length}`);
  }

  const makaleDir = path.join(ROOT, 'makale');
  const makalePages = fs.existsSync(makaleDir)
    ? fs.readdirSync(makaleDir).filter((f) => f.endsWith('.html')).sort().map((f) => `makale/${f}`)
    : [];
  if (makalePages.length < 12) {
    errors.push(`Expected >= 12 /makale/*.html SEO article pages, found ${makalePages.length}`);
  }

  const indexableHtmls = [
    'index.html',
    'hakkinda.html',
    'kodsuz-site-yap.html',
    'ucretsiz-kod-editoru.html',
    'sablonlar.html',
    'makaleler.html',
    'rehber.html',
    'cv-sitesi-yap.html',
    'isletme-sitesi-yap.html',
    'codepen-alternatifi.html',
    'iletisim.html',
    ...sablonPages,
    ...makalePages,
  ];

  for (const htmlRel of [...indexableHtmls, 'live.html', '404.html']) {
    const absHtml = path.join(ROOT, htmlRel);
    const htmlDir = path.dirname(absHtml);
    const html = fs.readFileSync(absHtml, 'utf8');
    if (!html.startsWith('<!doctype html>')) errors.push(`${htmlRel} missing <!doctype html>`);
    if (/generativelanguage\.googleapis\.com|BENIM_GIZLI_API_ANAHTARIM|ai-overlay|_AI_SOHBET|cursor:\s*none/i.test(html)) {
      errors.push(`${htmlRel} contains forbidden legacy code`);
    }

    const inlineScripts = [...html.matchAll(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/gi)];
    for (const m of inlineScripts) {
      if (/type="application\/ld\+json"/i.test(m[0]) || /\bsrc="/i.test(m[0])) continue;
      try {
        new Function(m[1]);
      } catch (e) {
        errors.push(`Invalid inline script in ${htmlRel}: ${e.message}`);
      }
    }

    if (indexableHtmls.includes(htmlRel)) {
      const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
      if (!ldMatches.length) errors.push(`${htmlRel} missing JSON-LD`);
      for (const m of ldMatches) {
        try {
          JSON.parse(m[1]);
        } catch (e) {
          errors.push(`Invalid JSON-LD in ${htmlRel}: ${e.message}`);
        }
      }
    }

    const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
    for (const ref of refs) {
      if (/^(https?:|mailto:|tel:|#|data:)/i.test(ref)) continue;
      const clean = ref.split('#')[0].split('?')[0];
      if (clean && !fs.existsSync(path.resolve(htmlDir, clean))) {
        errors.push(`Broken local reference in ${htmlRel}: ${ref}`);
      }
    }
  }

  // Validate 4-file Enterprise Sitemap XML ecosystem (100% bidirectional parity + strict XML integrity)
  const validateUrlset = (fileName, expectedSet, minCount) => {
    const raw = fs.readFileSync(path.join(ROOT, fileName), 'utf8');
    if (!raw.startsWith('<?xml version="1.0" encoding="UTF-8"?>') || !raw.includes('</urlset>')) {
      errors.push(`${fileName} has invalid XML envelope`);
    }
    if (!raw.includes('xmlns:image=') || !raw.includes('xmlns:xhtml=')) {
      errors.push(`${fileName} missing xmlns:image or xmlns:xhtml namespaces`);
    }
    const openCount = (raw.match(/<url>/g) || []).length;
    const closeCount = (raw.match(/<\/url>/g) || []).length;
    if (openCount !== closeCount) {
      errors.push(`${fileName} mismatched <url> tags: ${openCount} open vs ${closeCount} close`);
    }
    const locs = [...raw.matchAll(/<loc>https:\/\/web\.haking\.tr\/([^<]*)<\/loc>/g)].map((m) => m[1] || 'index.html');
    if (locs.length < minCount) {
      errors.push(`Expected >= ${minCount} URLs in ${fileName}, found ${locs.length}`);
    }
    const locSet = new Set(locs);
    if (locSet.size !== locs.length) {
      errors.push(`${fileName} contains duplicate <loc> URLs`);
    }
    for (const loc of locs) {
      if (!fs.existsSync(path.join(ROOT, loc))) {
        errors.push(`${fileName} URL missing on disk: ${loc}`);
      }
    }
    for (const expected of expectedSet) {
      if (!locSet.has(expected)) {
        errors.push(`Expected page missing from ${fileName}: ${expected}`);
      }
    }
    return locs;
  };

  const sitemapLocs = validateUrlset('sitemap.xml', indexableHtmls, 53);
  validateUrlset('sitemap-sablonlar.xml', sablonPages, 30);
  validateUrlset('sitemap-makaleler.xml', makalePages, 12);

  const sitemapIndexRaw = fs.readFileSync(path.join(ROOT, 'sitemap-index.xml'), 'utf8');
  if (!sitemapIndexRaw.startsWith('<?xml version="1.0" encoding="UTF-8"?>') || !sitemapIndexRaw.includes('</sitemapindex>')) {
    errors.push('sitemap-index.xml has invalid XML envelope');
  }
  for (const child of ['sitemap.xml', 'sitemap-sablonlar.xml', 'sitemap-makaleler.xml']) {
    if (!sitemapIndexRaw.includes(`<loc>https://web.haking.tr/${child}</loc>`)) {
      errors.push(`sitemap-index.xml missing child sitemap: ${child}`);
    }
  }

  if (fs.existsSync(path.join(ROOT, 'functions'))) {
    errors.push('Legacy Pages functions/ directory must not exist (breaks Cloudflare Workers wrangler deploy); use worker.js + wrangler.jsonc');
  }
  JSON.parse(fs.readFileSync(path.join(ROOT, 'wrangler.jsonc'), 'utf8'));
  JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));
  JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

  if (errors.length) {
    console.error('VERIFY FAILED:');
    errors.forEach((e) => console.error('  X', e));
    process.exit(1);
  }
  console.log(`VERIFIED TUVAL v18.0 | ${requiredFiles.length + sablonPages.length + makalePages.length} verified files | ${indexableHtmls.length} SEO pages | 4 XML sitemaps (${sitemapLocs.length} URLs) | 0 errors`);
