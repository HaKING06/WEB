// TUVAL v8.0 Production Multi-Page SEO Site Packager (.ZIP with meta, OpenGraph, JSON-LD,
// robots.txt, multi-page sitemap.xml, manifest.webmanifest, detailed README.md & visual BASLANGIC-REHBERI.html)
// + Native PC Local Folder Sync (File System Access API)

import { CURATED_PACKAGES } from '../data/packages.js';

function slugify(name) {
  return (
    String(name || 'tuval-site')
      .toLocaleLowerCase('tr-TR')
      .replace(/ç/g, 'c')
      .replace(/ğ/g, 'g')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ş/g, 's')
      .replace(/ü/g, 'u')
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

  function absolutizeTemplateAssets(html = '') {
    // Ensure starter template images resolve cleanly even when user uploads ZIP standalone to Cloudflare/Netlify
    return String(html || '').replace(
      /(src|href)=(["'])assets\/images\/templates\/([^"']+)\2/gi,
      '$1=$2https://web.haking.tr/assets/images/templates/$3$2'
    );
  }

function buildHtmlShell({ pageTitle, desc, author, canonicalUrl, bodyHtml, headStyles, headScripts, hasAppJs }) {
  const safeBody = absolutizeTemplateAssets(bodyHtml);
  // If user already supplied a full <!doctype html> document, keep it intact
  if (/^\s*<!doctype\s+html/i.test(safeBody)) return safeBody;
  return `< !doctype html>
    <html lang="tr">
      <head>
        <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
                <title>${escapeHtml(pageTitle)}</title>
                <meta name="description" content="${escapeHtml(desc)}">
                  <meta name="author" content="${escapeHtml(author)}">
                    <meta name="robots" content="index, follow">
                        <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
                          <link rel="manifest" href="manifest.webmanifest">
                            <meta property="og:type" content="website">
                                    <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
                                      <meta property="og:title" content="${escapeHtml(pageTitle)}">
                                        <meta property="og:description" content="${escapeHtml(desc)}">
                                          <meta name="twitter:card" content="summary_large_image">
                                            <link rel="preconnect" href="https://fonts.googleapis.com">
                                              <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
                                                <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
                                                  ${headStyles}
                                                  <link rel="stylesheet" href="styles.css">
                                                    ${headScripts}
                                                    <script type="application/ld+json">
                                                      {
                                                        "@context": "https://schema.org",
                                                      "@type": "WebSite",
                                                      "name": ${JSON.stringify(pageTitle)},
                                                      "url": ${JSON.stringify(canonicalUrl)},
                                                      "description": ${JSON.stringify(desc)}
  }
                                                    </script>
                                                  </head>
                                                  <body>
                                                    ${safeBody}
                                                    ${hasAppJs ? '<script src="app.js" defer></script>' : ''}
                                                  </body>
                                                </html>
                                                `;
}

                                                export async function exportProductionSeoZip({
                                                  title,
                                                  description,
                                                  domain,
                                                  author,
                                                  files,
                                                  pages = null,
                                                  packages = [],
                                                  customCdns = [],
}) {
  if (!window.JSZip) throw new Error('JSZip yüklenemedi');
                                                const cleanTitle = (title || 'Web Sitem').trim();
                                                const cleanDesc = (description || 'TUVAL ile oluşturulan modern, hızlı ve mobil uyumlu web sitesi.').trim();
                                                const cleanDomain = (domain || 'https://sitem.com').trim().replace(/\/+$/, '');
                                                const canonicalBase = /^https?:\/\//i.test(cleanDomain) ? `${cleanDomain}/` : `https://${cleanDomain}/`;
                                                const cleanAuthor = (author || 'Web Sitesi Sahibi').trim();
                                                const today = new Date().toISOString().slice(0, 10);

  const activePkgs = CURATED_PACKAGES.filter((p) => packages.includes(p.id));
                                                const headStyles = [
    ...activePkgs.flatMap((p) => p.styles || []),
    ...customCdns.filter((c) => c.isCss).map((c) => c.url),
                                                ]
    .map((u) => `<link rel="stylesheet" href="${u}">`)
                                                  .join('\n  ');
                                                  const headScripts = [
    ...activePkgs.flatMap((p) => p.scripts || []),
    ...customCdns.filter((c) => !c.isCss).map((c) => c.url),
                                                  ]
    .map((u) => `<script src="${u}" defer></script>`)
                                                  .join('\n  ');

                                                  const cssCode = Object.entries(files || { })
    .filter(([k]) => k.endsWith('.css'))
    .map(([, v]) => v)
                                                  .join('\n\n');
                                                  const jsCode = Object.entries(files || { })
    .filter(([k]) => k.endsWith('.js') && !k.endsWith('.json'))
    .map(([, v]) => v)
                                                  .join('\n\n');
                                                  const hasAppJs = Boolean(jsCode.trim());

                                                  const zip = new window.JSZip();
                                                  const slug = slugify(cleanTitle);
                                                  // Keep index.html at ZIP root so Cloudflare Pages Direct Upload works at '/' with zero nesting!
                                                  const folder = zip;

                                                  // Collect HTML pages (either multi-page Visual Studio pages OR single/multi .html files from Code IDE)
                                                  const htmlEntries = [];
                                                  if (Array.isArray(pages) && pages.length) {
                                                    pages.forEach((pg) => {
                                                      const fname = pg.filename || 'index.html';
                                                      const pgTitle = fname === 'index.html' ? cleanTitle : `${pg.title} — ${cleanTitle}`;
                                                      const pgUrl = fname === 'index.html' ? canonicalBase : `${canonicalBase}${fname}`;
                                                      htmlEntries.push({
                                                        filename: fname,
                                                        title: pg.title || cleanTitle,
                                                        url: pgUrl,
                                                        content: buildHtmlShell({
                                                          pageTitle: pgTitle,
                                                          desc: cleanDesc,
                                                          author: cleanAuthor,
                                                          canonicalUrl: pgUrl,
                                                          bodyHtml: pg.html || '',
                                                          headStyles,
                                                          headScripts,
                                                          hasAppJs,
                                                        }),
                                                      });
                                                    });
  } else {
    const htmlKeys = Object.keys(files || { }).filter((k) => k.endsWith('.html'));
                                                  if (!htmlKeys.length) htmlKeys.push('index.html');
    htmlKeys.forEach((fname) => {
      const pgUrl = fname === 'index.html' ? canonicalBase : `${canonicalBase}${fname}`;
                                                  htmlEntries.push({
                                                    filename: fname,
                                                  title: fname === 'index.html' ? cleanTitle : fname.replace(/\.html$/i, ''),
                                                  url: pgUrl,
                                                  content: buildHtmlShell({
                                                    pageTitle: fname === 'index.html' ? cleanTitle : `${fname.replace(/\.html$/i, '')} — ${cleanTitle}`,
                                                  desc: cleanDesc,
                                                  author: cleanAuthor,
                                                  canonicalUrl: pgUrl,
                                                  bodyHtml: files?.[fname] || '',
                                                  headStyles,
                                                  headScripts,
                                                  hasAppJs,
        }),
      });
    });
  }

  htmlEntries.forEach((p) => folder.file(p.filename, p.content));
                                                  folder.file('styles.css', cssCode || '/* Özel stiller */\n');
                                                  if (hasAppJs) folder.file('app.js', jsCode);

  const extraFileNames = [];
                                                  Object.entries(files || { }).forEach(([k, v]) => {
    if (!k.endsWith('.html') && k !== 'styles.css' && k !== 'app.js') {
                                                    folder.file(k, v);
                                                  extraFileNames.push(k);
    }
  });

                                                  folder.file('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${canonicalBase}sitemap.xml\n`);

                                                  const sitemapUrls = htmlEntries
                                                  .map(
      (p) =>
                                                  `  <url>\n    <loc>${escapeHtml(p.url)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${p.filename === 'index.html' ? '1.0' : '0.8'}</priority>\n  </url>`
                                                  )
                                                  .join('\n');
                                                  folder.file(
                                                  'sitemap.xml',
                                                  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`
                                                  );

                                                  folder.file(
                                                  'manifest.webmanifest',
                                                  JSON.stringify(
                                                  {
                                                    name: cleanTitle,
                                                  short_name: cleanTitle.slice(0, 14),
                                                  start_url: '/',
                                                  display: 'standalone',
                                                  lang: 'tr',
      },
                                                  null,
                                                  2
                                                  )
                                                  );

                                                  const fileGuideRows = [
    ...htmlEntries.map((p) => `- \`${p.filename}\` — ${p.filename === 'index.html' ? 'Ziyaretçilerin ilk açtığı ana web sayfanız.' : `"${p.title}" alt sayfanız.`}`),
                                                  '- `styles.css` — Sitenizin tüm renk, yazı tipi, kart, buton ve mobil uyum stilleri.',
                                                  ...(hasAppJs ? ['- `app.js` — Sayfa içi etkileşim ve özel JavaScript kodları.'] : []),
    ...extraFileNames.map((f) => `- \`${f}\` — Ek proje dosyası.`),
                                                  '- `sitemap.xml` — Google ve diğer arama motorlarının tüm sayfalarınızı hızlıca bulması için site haritası.',
                                                  '- `robots.txt` — Arama motoru botlarına sitenizi indeksleme izni veren yönerge dosyası.',
                                                  '- `manifest.webmanifest` — Mobil cihazlarda "Ana Ekrana Ekle" (PWA) desteği için uygulama kimliği.',
                                                  '- `BASLANGIC-REHBERI.html` — Tarayıcıda çift tıklayıp okuyabileceğiniz görsel yayınlama rehberi.',
                                                  ].join('\n');

                                                  const readmeMd = `# ${cleanTitle}

                                                  Bu web sitesi **[TUVAL (web.haking.tr)](https://web.haking.tr/)** ile oluşturulmuş; Google SEO etiketleri, OpenGraph sosyal paylaşım kartı, \`sitemap.xml\` ve \`robots.txt\` dâhil **yayına hazır statik paket** olarak dışa aktarılmıştır.

> 💡 **İpucu:** Markdown okumak yerine renkli görsel rehberi açmak için klasördeki \`BASLANGIC-REHBERI.html\` dosyasına çift tıklayabilirsiniz.

                                                  ---

                                                  ## 📁 Bu Klasördeki Dosyalar Ne İşe Yarar?

                                                  ${fileGuideRows}

                                                  ---

                                                  ## 🚀 Siteni 0₺ (Tamamen Ücretsiz) Nasıl Public Yayınlarsın?

                                                  Kod, sunucu veya kredi kartı gerekmeden 1 dakikada herkese açık **HTTPS** adresin olur:

                                                  ### Seçenek 1: Cloudflare Pages (Önerilen — Ücretsiz & Sınırsız Trafik)
                                                  1. [dash.cloudflare.com](https://dash.cloudflare.com) adresinde ücretsiz hesap açın.
                                                  2. Sol menüden **Workers & Pages → Create → Pages → Direct Upload** seçin.
                                                  3. Projenize bir isim verin ve bu ZIP dosyasını (veya içindeki klasörü) sürükleyip bırakın.
                                                  4. **Deploy site** dediğinizde ~20 saniyede \`https://projeniz.pages.dev\` adresiniz canlıya geçer! (İsterseniz kendi \`.com\` / \`.tr\` alan adınızı ücretsiz bağlayabilirsiniz.)

                                                  ### Seçenek 2: Netlify Drop (En Hızlı — 10 Saniye)
                                                  1. [app.netlify.com/drop](https://app.netlify.com/drop) adresini açın.
                                                  2. ZIP içinden çıkardığınız \`${slug}\` klasörünü doğrudan tarayıcı penceresine sürükleyin.
                                                  3. Anında herkese açık HTTPS linkiniz oluşur.

                                                  ### Seçenek 3: GitHub Pages (Açık Kaynak & Ücretsiz)
                                                  1. GitHub'da yeni bir public depo (repository) oluşturun ve bu klasördeki dosyaları yükleyin.
                                                  2. **Settings → Pages → Branch: main → Save** adımını izleyin.
                                                  3. 1 dakika içinde \`https://kullaniciadiniz.github.io/depo-adi/\` adresinde yayına alınır.

                                                  ---

                                                  ## 🔍 Google'da Görünmek İçin (Opsiyonel)
                                                  1. Siteniz yayına girdikten sonra [Google Search Console](https://search.google.com/search-console) üzerinden alan adınızı doğrulayın.
                                                  2. **Site Haritaları (Sitemaps)** bölümüne \`sitemap.xml\` yazıp gönderin.

                                                  ---

                                                  ## ✉️ Yardım, İş Birliği ve Reklam İletişimi
                                                  Sitenizi düzenlerken takıldığınız bir yer olursa veya TUVAL hakkında destek, iş birliği ya da reklam için bize ulaşın:
                                                  - **E-posta:** [web@haking.tr](mailto:web@haking.tr)
                                                  - **Stüdyo:** https://web.haking.tr/
                                                  - **Yayın Rehberi:** https://web.haking.tr/rehber.html
                                                  `;

                                                  const visualGuideHtml = `<!doctype html>
                                                  <html lang="tr">
                                                    <head>
                                                      <meta charset="utf-8">
                                                        <meta name="viewport" content="width=device-width, initial-scale=1">
                                                          <title>${escapeHtml(cleanTitle)} — Yayınlama &amp; Dosya Rehberi (TUVAL)</title>
                                                          <style>
                                                            body{margin:0;background:#f7f6f1;color:#161614;font-family:'Plus Jakarta Sans',system-ui,sans-serif;line-height:1.65;padding:32px 18px}
                                                            .box{max - width:780px;margin:0 auto;background:#fff;border:1px solid rgba(22,22,20,.14);border-radius:16px;padding:30px}
                                                            h1{margin:0 0 8px;font-size:1.7rem;letter-spacing:-.02em}
                                                            h2{margin:26px 0 10px;font-size:1.15rem;border-top:1px solid rgba(22,22,20,.1);padding-top:18px}
                                                            .tag{display:inline-block;padding:4px 10px;border-radius:99px;background:rgba(36,79,230,.1);color:#244fe6;font:700 12px monospace;margin-bottom:10px}
                                                            .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:12px}
                                                            .card{padding:14px;border-radius:12px;background:#f7f6f1;border:1px solid rgba(22,22,20,.12)}
                                                            .card strong{display:block;margin-bottom:4px}
                                                            code{background:#efede6;padding:2px 6px;border-radius:5px;font-size:.88em}
                                                            .btn{display:inline-block;margin-top:10px;padding:9px 16px;border-radius:9px;background:#244fe6;color:#fff;text-decoration:none;font-weight:700;font-size:.9rem}
                                                            ul{padding - left:20px}
                                                            li{margin - bottom:6px}
                                                          </style>
                                                        </head>
                                                        <body>
                                                          <div class="box">
                                                            <span class="tag">TUVAL · YAYINA HAZIR SİTE PAKETİ</span>
                                                            <h1>${escapeHtml(cleanTitle)}</h1>
                                                            <p>Tebrikler! Siteniz tamamen temiz HTML, CSS ve Google SEO dosyalarıyla paketlendi. Bilgisayarınızda test etmek için hemen <a href="index.html"><strong>index.html</strong></a> dosyasını açabilirsiniz.</p>
                                                            <a class="btn" href="index.html">Sitemi Şimdi Tarayıcıda Aç →</a>

                                                            <h2>1. Dosyalar Ne İşe Yarar?</h2>
                                                            <ul>
                                                              ${htmlEntries.map((p) => `<li><code>${escapeHtml(p.filename)}</code> — ${p.filename === 'index.html' ? 'Ana sayfanız' : escapeHtml(p.title)}</li>`).join('')}
                                                              <li><code>styles.css</code> — Tüm tasarım, renk, yazı tipi ve mobil uyumluluk kuralları</li>
                                                              ${hasAppJs ? '<li><code>app.js</code> — Sayfa etkileşimleri ve JavaScript kodları</li>' : ''}
                                                              <li><code>sitemap.xml</code> &amp; <code>robots.txt</code> — Google arama motoru indeksleme dosyaları</li>
                                                              <li><code>README.md</code> — GitHub veya ekip paylaşımı için teknik açıklama dosyası</li>
                                                            </ul>

                                                            <h2>2. İnternette Ücretsiz Yayınla (30 Saniye)</h2>
                                                            <div class="grid">
                                                              <div class="card"><strong>Cloudflare Pages (Önerilen)</strong>dash.cloudflare.com → Workers &amp; Pages → Direct Upload → Bu ZIP'i sürükle. Ücretsiz &amp; sınırsız trafik.</div>
                                                              <div class="card"><strong>Netlify Drop</strong>app.netlify.com/drop sayfasına bu klasörü sürükle, 10 saniyede HTTPS linkin hazır.</div>
                                                              <div class="card"><strong>GitHub Pages</strong>Dosyaları yeni bir GitHub deposuna yükle → Settings → Pages → main seç.</div>
                                                            </div>

                                                            <h2>3. Destek &amp; İletişim</h2>
                                                            <p>Yardım, iş birliği veya geri bildirim için bize <a href="mailto:web@haking.tr"><strong>web@haking.tr</strong></a> adresinden ulaşabilir, siteni düzenlemek için her zaman <a href="https://web.haking.tr/" target="_blank" rel="noopener">web.haking.tr</a> adresine dönebilirsin.</p>
                                                          </div>
                                                        </body>
                                                      </html>`;

                                                      folder.file('README.md', readmeMd);
                                                      folder.file('BASLANGIC-REHBERI.html', visualGuideHtml);

                                                      const blob = await zip.generateAsync({type: 'blob' });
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
                                                      export function createDiskFolderSync({showToast}) {
                                                        let dirHandle = null;

  const isSupported = () => typeof window.showDirectoryPicker === 'function';

  const openFolder = async () => {
    if (!isSupported()) {
                                                        showToast('Doğrudan disk erişimi Chrome/Edge masaüstünde desteklenir (alternatif: .ZIP İçe Aktar)');
                                                      return null;
    }
                                                      try {
                                                        dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
                                                      const loadedFiles = { };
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
                                                      return {name: dirHandle.name, files: loadedFiles };
    } catch (err) {
      if (err?.name !== 'AbortError') showToast('Klasör açılamadı');
                                                      return null;
    }
  };

  const saveFolder = async (files) => {
    if (!dirHandle) return false;
                                                      try {
      for (const [fname, content] of Object.entries(files)) {
        const fh = await dirHandle.getFileHandle(fname, {create: true });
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
