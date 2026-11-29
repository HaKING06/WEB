// TUVAL Production SEO Site Packager (.ZIP with meta, OpenGraph, JSON-LD, robots.txt, sitemap.xml, manifest)
// + Native PC Local Folder Sync (File System Access API — edit real folders on your computer!)

function slugify(name) {
  return (
    String(name || 'tuval-site')
      .toLocaleLowerCase('tr-TR')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'tuval-site'
  );
}

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function exportProductionSeoZip({ title, description, domain, author, files, packages = [], customCdns = [] }) {
  if (!window.JSZip) throw new Error('JSZip yüklenemedi');
  const cleanTitle = (title || 'Web Sitem').trim();
  const cleanDesc = (description || 'TUVAL ile oluşturulan modern ve hızlı web sitesi.').trim();
  const cleanDomain = (domain || 'https://ornek.com').trim().replace(/\/+$/, '');
  const canonical = /^https?:\/\//i.test(cleanDomain) ? `${cleanDomain}/` : `https://${cleanDomain}/`;
  const cleanAuthor = (author || 'Web Sitesi Sahibi').trim();

  const htmlBody = files['index.html'] || '';
  const cssCode = Object.entries(files)
    .filter(([k]) => k.endsWith('.css'))
    .map(([, v]) => v)
    .join('\n\n');
  const jsCode = Object.entries(files)
    .filter(([k]) => k.endsWith('.js') && !k.endsWith('.json'))
    .map(([, v]) => v)
    .join('\n\n');

  const today = new Date().toISOString().slice(0, 10);
  const fullIndex = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(cleanTitle)}</title>
  <meta name="description" content="${escapeHtml(cleanDesc)}">
  <meta name="author" content="${escapeHtml(cleanAuthor)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <link rel="manifest" href="manifest.webmanifest">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:title" content="${escapeHtml(cleanTitle)}">
  <meta property="og:description" content="${escapeHtml(cleanDesc)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": ${JSON.stringify(cleanTitle)},
    "url": ${JSON.stringify(canonical)},
    "description": ${JSON.stringify(cleanDesc)}
  }
  </script>
</head>
<body>
${htmlBody}
${jsCode.trim() ? '<script src="app.js" defer></script>' : ''}
</body>
</html>
`;

  const zip = new window.JSZip();
  const slug = slugify(cleanTitle);
  const folder = zip.folder(slug);

  folder.file('index.html', fullIndex);
  folder.file('styles.css', cssCode || '/* Özel stiller */\n');
  if (jsCode.trim()) folder.file('app.js', jsCode);

  // Include extra project files (e.g. data.json, utils.js)
  Object.entries(files).forEach(([k, v]) => {
    if (!['index.html', 'styles.css', 'app.js'].includes(k)) {
      folder.file(k, v);
    }
  });

  folder.file('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${canonical}sitemap.xml\n`);
  folder.file(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${canonical}</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n</urlset>\n`
  );
  folder.file(
    'manifest.webmanifest',
    JSON.stringify({ name: cleanTitle, short_name: cleanTitle.slice(0, 14), start_url: '/', display: 'standalone', lang: 'tr' }, null, 2)
  );
  folder.file(
    'YAYINLAMA-REHBERI.md',
    `# ${cleanTitle} — Ücretsiz Yayınlama Rehberi (TUVAL)\n\nBu klasör SEO meta etiketleri, OpenGraph, JSON-LD, \`robots.txt\` ve \`sitemap.xml\` ile birlikte doğrudan yayına hazırdır.\n\n## Seçenek 1: Cloudflare Pages (Ücretsiz & Sınırsız Trafik)\n1. https://dash.cloudflare.com → Workers & Pages → Create → Pages → Direct Upload.\n2. Bu ZIP dosyasını sürükleyip bırakın — 30 saniyede HTTPS linkiniz hazır!\n\n## Seçenek 2: Netlify Drop (Ücretsiz)\n1. https://app.netlify.com/drop adresini açın.\n2. Bu klasörü tarayıcıya sürükleyip bırakın.\n\n## Seçenek 3: GitHub Pages (Ücretsiz)\n1. Dosyaları yeni bir GitHub deposuna yükleyin.\n2. Settings → Pages → Branch: main seçip kaydedin.\n`
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug}-yayina-hazir.zip`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

// Native PC Local Folder Sync (File System Access API)
export function createDiskFolderSync({ showToast }) {
  let dirHandle = null;

  const isSupported = () => typeof window.showDirectoryPicker === 'function';

  const openFolder = async () => {
    if (!isSupported()) {
      showToast('Doğrudan disk erişimi Chrome/Edge masaüstünde desteklenir (alternatif: .ZIP İçe Aktar)');
      return null;
    }
    try {
      dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
      const loadedFiles = {};
      for await (const [name, handle] of dirHandle.entries()) {
        if (handle.kind === 'file' && /\.(html|htm|css|js|mjs|jsx|ts|json|md|svg)$/i.test(name)) {
          const f = await handle.getFile();
          if (f.size < 400_000) {
            loadedFiles[name] = await f.text();
          }
        }
      }
      if (!Object.keys(loadedFiles).length) {
        showToast('Seçilen klasörde düzenlenebilir HTML/CSS/JS dosyası bulunamadı');
        return null;
      }
      showToast(`Yerel klasör bağlandı: ${dirHandle.name} (${Object.keys(loadedFiles).length} dosya) ✓`);
      return { name: dirHandle.name, files: loadedFiles };
    } catch (err) {
      if (err?.name !== 'AbortError') showToast('Klasör açılamadı');
      return null;
    }
  };

  const saveFolder = async (files) => {
    if (!dirHandle) return false;
    try {
      for (const [fname, content] of Object.entries(files)) {
        const fh = await dirHandle.getFileHandle(fname, { create: true });
        const writable = await fh.createWritable();
        await writable.write(content);
        await writable.close();
      }
      showToast(`Yerel klasöre (${dirHandle.name}) kaydedildi 💾`);
      return true;
    } catch {
      showToast('Yerel klasöre yazma izni alınamadı');
      return false;
    }
  };

  return {
    isSupported,
    openFolder,
    saveFolder,
    getFolderName: () => dirHandle?.name || null,
  };
}
