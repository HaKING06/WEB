import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  VISUAL_TEMPLATES,
  BRAND_REMIX_THEMES,
  TEMPLATE_PALETTE_PRESETS,
} from '../assets/js/data/visual-templates.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SABLON_DIR = path.join(ROOT, 'sablon');
const TODAY = '2026-12-05';
const VER = '20261205-2';
const TOTAL_TPL = VISUAL_TEMPLATES.length + 6;

fs.mkdirSync(SABLON_DIR, { recursive: true });

const CAT_GROUP = {
  'ajans-portfoy': 'isletme',
  'kafe-restoran': 'isletme',
  'restoran-qr-menu': 'isletme',
  'butik-magaza': 'isletme',
  'mimarlik-emlak': 'isletme',
  'emlak-danismani': 'isletme',
  'oto-detailing': 'isletme',
  'berber-kuafor': 'isletme',
  'butik-otel': 'isletme',
  'dugun-organizasyon': 'isletme',
  'lojistik-nakliyat': 'isletme',
  'kisisel-cv': 'kisisel',
  'link-in-bio': 'kisisel',
  'fotograf-studyo': 'kisisel',
  'klinik-danismanlik': 'saglik',
  'psikolog-terapi': 'saglik',
  'veteriner-klinik': 'saglik',
  'hukuk-finans': 'saglik',
  'dis-klinigi': 'saglik',
  'spor-fitness': 'saglik',
  'saas-urun': 'dijital',
  'etkinlik-lansman': 'dijital',
  'kurs-egitim': 'dijital',
  'mobil-uygulama': 'dijital',
  'diyetisyen-beslenme': 'saglik',
  'cicekci-butik': 'isletme',
  'oto-galeri-kiralama': 'isletme',
  'pastane-tatlici': 'isletme',
  'yazilim-freelancer': 'kisisel',
  'oyun-espor-yayinci': 'dijital',
};

const CODE_STARTERS_META = [
  {
    id: 'tailwind-saas',
    badge: 'KOD IDE · TAILWIND + CHART.JS',
    title: 'SaaS Analitik Panosu',
    desc: 'Tailwind CSS ve Chart.js ile canlı grafikler, gelir metrikleri ve koyu/açık tema uyumlu dashboard.',
    cta: 'Kod IDE\'de Aç →',
  },
  {
    id: 'react-kanban',
    badge: 'KOD IDE · REACT 18 + JSX',
    title: 'React 18 Görev & Kanban',
    desc: 'Babel JSX dönüşümlü etkileşimli görev panosu — kurulumsuz tarayıcı içinde anlık React geliştirme.',
    cta: 'Kod IDE\'de Aç →',
  },
  {
    id: 'vue-shop',
    badge: 'KOD IDE · VUE 3 + MOCK API',
    title: 'Vue 3 Mini Mağaza & Sepet',
    desc: 'Reaktif sepet yönetimi ve Sanal Mock REST API bağlantısıyla frontend e-ticaret prototipi.',
    cta: 'Kod IDE\'de Aç →',
  },
  {
    id: 'threejs-3d',
    badge: 'KOD IDE · THREE.JS WEBGL',
    title: 'Three.js 3D İnteraktif Sahne',
    desc: 'Fareye duyarlı 3B WebGL geometrileri, ışıklandırma ve canlı FPS optimizasyonlu sahne.',
    cta: 'Kod IDE\'de Aç →',
  },
  {
    id: 'gsap-editorial',
    badge: 'KOD IDE · GSAP 3 ANİMASYON',
    title: 'GSAP Editoryal Hareketli Sayfa',
    desc: 'Zaman çizelgesi destekli akıcı başlık, kart ve mikro etkileşim animasyonları.',
    cta: 'Kod IDE\'de Aç →',
  },
  {
    id: 'vanilla-starter',
    badge: 'KOD IDE · SAF HTML5 + CSS3 + JS',
    title: 'Temiz Başlangıç (Saf Web)',
    desc: 'Sıfır bağımlılıklı, Prettier biçimli, 3 Cihaz Matrisinde test edilmeye hazır yalın çalışma alanı.',
    cta: 'Kod IDE\'de Aç →',
  },
];

function esc(s = '') {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function firstPhotoFromHtml(html = '') {
  const m = html.match(/src="(assets\/images\/templates\/[^"]+)"/);
  return m ? m[1] : 'assets/images/templates/agency-studio.webp';
}

function extractSections(html = '') {
  const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)]
    .map((m) => m[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim())
    .filter(Boolean);
  return h2s.slice(0, 4);
}

function getPaletteObj(pid) {
  return BRAND_REMIX_THEMES.find((r) => r.id === pid) || BRAND_REMIX_THEMES[0];
}

// 1. Generate ALL 24 Dedicated SEO Landing Pages under /sablon/<id>.html
for (let i = 0; i < VISUAL_TEMPLATES.length; i++) {
  const tpl = VISUAL_TEMPLATES[i];
  const photo = firstPhotoFromHtml(tpl.html);
  const isPortrait = photo.includes('cv-portrait');
  const palIds = TEMPLATE_PALETTE_PRESETS[tpl.id] || [tpl.defaultRemix, 'swiss-paper', 'matte-graphite', 'nordic-forest'];
  const sections = extractSections(tpl.html);
  const group = CAT_GROUP[tpl.id] || 'isletme';

  // Pick 6 related templates (prioritizing same group first, then diverse high-intent sectors)
  const sameGroup = VISUAL_TEMPLATES.filter((x) => x.id !== tpl.id && CAT_GROUP[x.id] === group);
  const others = VISUAL_TEMPLATES.filter((x) => x.id !== tpl.id && CAT_GROUP[x.id] !== group);
  const related = [...sameGroup, ...others].slice(0, 6);

  const canonical = `https://web.haking.tr/sablon/${tpl.id}.html`;
  const ogImg = `https://web.haking.tr/${photo}`;
  const kwName = tpl.name.toLocaleLowerCase('tr-TR');
  const seoTitle = `Ücretsiz ${tpl.name} Web Sitesi Şablonu — 0 Kodla Tasarla | TUVAL`;
  const seoDesc = `${tpl.name} için %100 ücretsiz, mobil uyumlu ve SEO hazır web sitesi şablonu. ${tpl.desc} Sürükle-bırak tuvalde düzenle, QR ile test et ve .ZIP indir.`;
  const seoKw = `ücretsiz ${kwName} web sitesi, ${kwName} şablonu, ${tpl.tag.toLocaleLowerCase('tr-TR')} site yapma, kodsuz web sitesi oluşturucu, sürükle bırak site yapma, TUVAL, web.haking.tr`;

  const palLaunchHtml = palIds
    .map((pid) => {
      const p = getPaletteObj(pid);
      return `<a class="pal-launch-pill" href="../index.html?mode=visual&amp;tpl=${tpl.id}&amp;remix=${p.id}" title="${esc(p.name)} renk paletiyle doğrudan aç"><span class="pal-launch-dot" style="background:linear-gradient(135deg, ${p.vars.bg} 45%, ${p.vars.accent} 45%);"></span>${esc(p.name)}</a>`;
    })
    .join('\n              ');

  const sectionChips = (sections.length ? sections : ['Fotoğraflı Giriş (Hero)', 'Hizmet & Paket Kartları', 'İletişim & WhatsApp'])
    .map((s) => `<div class="arch-card"><h3>${esc(s)}</h3><p>Tuvalde metne çift tıklayarak veya sol panelden 66 hazır blok sürükleyip bırakarak anında özelleştirilebilir.</p></div>`)
    .join('\n          ');

  const relatedHtml = related
    .map((r) => {
      const rPhoto = firstPhotoFromHtml(r.html);
      const rPortrait = rPhoto.includes('cv-portrait');
      return `<article class="diff-card tpl-card">
            <div class="tpl-card-media${rPortrait ? ' is-portrait' : ''}"><img src="../${rPhoto}" alt="${esc(r.name)} web sitesi şablonu" loading="lazy"></div>
            <div class="tpl-card-body">
              <span class="diff-badge">KODSUZ · ${esc(r.tag.toLocaleUpperCase('tr-TR'))}</span>
              <h3>${esc(r.name)}</h3>
              <p>${esc(r.desc)}</p>
              <div class="tpl-card-actions">
                <a class="tpl-card-detail-link" href="${r.id}.html">Şablon Detayı</a>
                <a class="diff-try" href="../index.html?mode=visual&amp;tpl=${r.id}">Tuvalde Aç →</a>
              </div>
            </div>
          </article>`;
    })
    .join('\n          ');

  const pageHtml = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(seoTitle)}</title>
  <meta name="description" content="${esc(seoDesc)}">
  <meta name="keywords" content="${esc(seoKw)}">
  <meta name="author" content="Halit Güneş">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#141413">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="../favicon.ico?v=${VER}" sizes="any">
  <link rel="apple-touch-icon" href="../assets/images/brand/apple-touch-icon.png?v=${VER}">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="TUVAL — web.haking.tr">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(seoTitle)}">
  <meta property="og:description" content="${esc(seoDesc)}">
  <meta property="og:image" content="${ogImg}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(seoTitle)}">
  <meta name="twitter:description" content="${esc(seoDesc)}">
  <meta name="twitter:image" content="${ogImg}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap&subset=latin,latin-ext" rel="stylesheet">
  <script src="../assets/js/theme-init.js?v=${VER}"></script>
  <link rel="stylesheet" href="../assets/css/tokens.css?v=${VER}">
  <link rel="stylesheet" href="../assets/css/about.css?v=${VER}">

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "${esc(tpl.name)} — TUVAL Ücretsiz Şablon",
        "url": "${canonical}",
        "image": "${ogImg}",
        "applicationCategory": "DesignApplication",
        "operatingSystem": "Web",
        "inLanguage": "tr-TR",
        "description": "${esc(seoDesc)}",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "TRY" },
        "author": { "@type": "Person", "name": "Halit Güneş" }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "TUVAL Stüdyo", "item": "https://web.haking.tr/" },
          { "@type": "ListItem", "position": 2, "name": "30 Hazır Şablon", "item": "https://web.haking.tr/sablonlar.html" },
          { "@type": "ListItem", "position": 3, "name": "${esc(tpl.name)}", "item": "${canonical}" }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "${esc(tpl.name)} şablonu gerçekten ücretsiz mi?",
            "acceptedAnswer": { "@type": "Answer", "text": "Evet. TUVAL üzerindeki tüm ${VISUAL_TEMPLATES.length} kodsuz web sitesi şablonu %100 ücretsizdir, üyelik gerektirmez ve indirilen HTML/CSS dosyalarında hiçbir filigran bulunmaz." }
          },
          {
            "@type": "Question",
            "name": "Hiç kod bilmeden bu şablonu nasıl düzenleyip yayınlarım?",
            "acceptedAnswer": { "@type": "Answer", "text": "Tuvalde Aç düğmesine basıp metinleri, fotoğrafları, renk paletini ve WhatsApp/e-posta bağlantılarını sürükle-bırak ile değiştirdikten sonra .ZIP İndir ile paketi alıp Cloudflare Pages veya Netlify'a ücretsiz yükleyebilirsiniz." }
          },
          {
            "@type": "Question",
            "name": "Hakkımızda, Hizmetler ve İletişim alt sayfalarını otomatik ekleyebilir miyim?",
            "acceptedAnswer": { "@type": "Answer", "text": "Evet. TUVAL'in akıllı alt sayfa motoru bu şablonun sektörüne, marka adına ve görsellerine uyumlu Hakkımızda, Hizmetler, İletişim, Galeri ve SSS sayfalarını tek tıkla 100/100 SEO skoruyla oluşturur." }
          }
        ]
      }
    ]
  }
  </script>
</head>
<body>
  <header class="about-nav">
    <div class="about-nav-inner">
      <a class="about-brand" href="../index.html">
        <img src="../assets/images/brand/logo-64.png?v=${VER}" alt="TUVAL logosu" width="34" height="34">
        <div>TUVAL <small>${TOTAL_TPL} Hazır Şablon</small></div>
      </a>
      <nav class="about-nav-links" aria-label="Ana menü">
        <a class="abtn hide-mob" href="../sablonlar.html">Tüm Şablonlar (${TOTAL_TPL})</a>
        <a class="abtn hide-mob" href="../makaleler.html">Makaleler</a>
        <a class="abtn hide-mob" href="../kodsuz-site-yap.html">Kodsuz Tasarım</a>
        <a class="abtn hide-mob" href="../rehber.html">Yayın Rehberi</a>
        <a class="abtn hide-mob" href="../hakkinda.html">Hakkında</a>
        <button type="button" class="abtn" id="about-theme-btn">Tema</button>
        <a class="abtn abtn-primary" href="../index.html?mode=visual&amp;tpl=${tpl.id}">Bu Şablonu Aç →</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="about-hero">
      <div class="wrap">
        <nav class="tpl-detail-bc" aria-label="Sayfa konumu">
          <a href="../index.html">TUVAL Stüdyo</a><span>›</span>
          <a href="../sablonlar.html">${TOTAL_TPL} Hazır Şablon</a><span>›</span>
          <strong>${esc(tpl.name)}</strong>
        </nav>
        <div class="hero-grid">
          <div>
            <span class="eyebrow">ÜCRETSİZ KODSUZ ŞABLON · ${esc(tpl.tag.toLocaleUpperCase('tr-TR'))}</span>
            <h1>${esc(tpl.name)} <em>Ücretsiz Web Sitesi Şablonu</em></h1>
            <p class="hero-lead">${esc(tpl.desc)} Üyelik açmadan doğrudan tarayıcıda sürükle-bırak düzenleyin, <strong>Hakkımızda · Hizmetler · İletişim</strong> alt sayfalarını sektöre özel otomatik ekleyin ve temiz <strong>.ZIP</strong> olarak indirip ücretsiz yayınlayın.</p>
            <div class="hero-ctas">
              <a class="abtn abtn-primary" href="../index.html?mode=visual&amp;tpl=${tpl.id}">Bu Şablonu Tuvalde Hemen Aç →</a>
              <a class="abtn abtn-run" href="../index.html?view=preview&amp;tpl=${tpl.id}" target="_blank" rel="noopener">Canlı Tam Ekran Önizle ↗</a>
              <a class="abtn" href="../sablonlar.html">Diğer ${VISUAL_TEMPLATES.length - 1} Şablon</a>
            </div>
            <div class="pal-launch-row" aria-label="Renk paletiyle doğrudan aç">
              ${palLaunchHtml}
            </div>
          </div>
          <div class="hero-shot-card">
            <img src="../${photo}" alt="${esc(tpl.name)} şablon önizleme görseli" width="1200" height="750" style="${isPortrait ? 'object-position:center top;' : ''}">
            <div class="hero-shot-cap">
              <span>${esc(tpl.name)} · Mobil Uyumlu + Akıllı Alt Sayfalar</span>
              <span style="color:var(--run);font-weight:700;">● %100 Ücretsiz</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow">Şablonda Neler Hazır Geliyor?</span>
          <h2>Sektöre özel bölümler + 66 sürükle-bırak blok + 12 stüdyo fotoğrafı</h2>
          <p>Bu şablonu açtığınızda hem temel bölümler hazır gelir hem de sol panelden Apple Bento, sürgülü öncesi/sonrası, canlı YouTube video, Google Harita, geri sayım, slider veya 64+ ikon sürükleyebilir; logonuzdan otomatik marka paleti çıkarıp tek tıkla Apple Premium Cilası veya React/Tailwind/Vue aktarımı uygulayabilirsiniz.</p>
        </div>
        <div class="arch-grid">
          ${sectionChips}
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow">5 Dakikada Canlı Yayın</span>
          <h2>Hiç kod bilmeden 3 adımda kendi sitenizi yayınlayın</h2>
        </div>
        <div class="step-grid">
          <div class="arch-card"><span class="step-num">ADIM 01</span><h3>Şablonu &amp; Paleti Seç</h3><p>Yukarıdaki <strong>Tuvalde Hemen Aç</strong> düğmesine basın; 12 hazır renk paletinden veya kendi marka renginizden anında stil oluşturun.</p></div>
          <div class="arch-card"><span class="step-num">ADIM 02</span><h3>Sürükle-Bırak Düzenle</h3><p>Metinlere tıklayıp düzenleyin, masaüstünüzden fotoğraf sürükleyin, canlı Harita/YouTube ekleyin ve <strong>+ Sayfa Ekle</strong> ile akıllı alt sayfalar üretin.</p></div>
          <div class="arch-card"><span class="step-num">ADIM 03</span><h3>.ZIP İndir &amp; Yayınla</h3><p>Otomatik <code>sitemap.xml</code>, <code>README.md</code> ve <code>BASLANGIC-REHBERI.html</code> içeren paketi indirip Cloudflare Pages veya Netlify'a ücretsiz sürükleyin.</p></div>
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow">Sıkça Sorulan Sorular</span>
          <h2>${esc(tpl.name)} şablonu hakkında merak edilenler</h2>
        </div>
        <div class="faq-list">
          <details class="faq-item" open>
            <summary>${esc(tpl.name)} şablonunu ticari sitemde ücretsiz kullanabilir miyim?</summary>
            <p>Evet. TUVAL'de oluşturduğunuz tüm web sitelerinin HTML, CSS ve görsel çıktıları tamamen size aittir; ticari ve kişisel projelerde filigransız, ücretsiz ve süresiz kullanabilirsiniz.</p>
          </details>
          <details class="faq-item">
            <summary>Kendi fotoğraflarımı ve WhatsApp / telefon butonlarımı ekleyebilir miyim?</summary>
            <p>Elbette. Bilgisayarınızdaki herhangi bir fotoğrafı doğrudan tuvale sürükleyip bırakabilir, herhangi bir butona tıklayıp sağ paneldeki tek tıkla WhatsApp, Telefon veya E-posta bağlantısı atayabilirsiniz.</p>
          </details>
          <details class="faq-item">
            <summary>Sonradan kodla özelleştirmek istersem ne olur?</summary>
            <p>Üstteki <strong>Kodu Gör</strong> düğmesine tıkladığınızda tüm sayfalar Prettier ile biçimlendirilmiş temiz HTML5 + CSS3 olarak VS Code Monaco Kod IDE'ye aktarılır.</p>
          </details>
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow">Benzer Hazır Şablonlar</span>
          <h2>Diğer ücretsiz sektör şablonlarını da inceleyin</h2>
        </div>
        <div class="diff-grid">
          ${relatedHtml}
        </div>
      </div>
    </section>
  </main>

  <footer class="about-footer">
    <div class="wrap about-footer-inner">
      <span>© 2026 TUVAL by HaKING · <a href="mailto:web@haking.tr">web@haking.tr</a></span>
      <div class="about-footer-links">
        <a href="../index.html">Stüdyo</a>
        <a href="../sablonlar.html">${TOTAL_TPL} Şablon</a>
        <a href="../makaleler.html">Makaleler</a>
        <a href="../kodsuz-site-yap.html">Kodsuz Site</a>
        <a href="../rehber.html">Yayın Rehberi</a>
        <a href="../hakkinda.html">Hakkında</a>
        <a href="../iletisim.html">İletişim</a>
      </div>
    </div>
  </footer>
  <script src="../assets/js/about-theme.js?v=${VER}" defer></script>
  <script src="../assets/js/apple-motion.js?v=${VER}" defer></script>
</body>
</html>
`;

  fs.writeFileSync(path.join(SABLON_DIR, `${tpl.id}.html`), pageHtml, 'utf8');
}
console.log(`GENERATED ${VISUAL_TEMPLATES.length} dedicated /sablon/*.html SEO landing pages!`);

// 2. Regenerate sablonlar.html (All 30 Templates: 24 Visual + 6 Code Starters with search, categories, palette dots & detail page links!)
const visualCardsHtml = VISUAL_TEMPLATES.map((tpl) => {
  const photo = firstPhotoFromHtml(tpl.html);
  const isPortrait = photo.includes('cv-portrait');
  const group = CAT_GROUP[tpl.id] || 'isletme';
  const palIds = TEMPLATE_PALETTE_PRESETS[tpl.id] || [tpl.defaultRemix, 'swiss-paper', 'matte-graphite', 'nordic-forest'];
  const palDots = palIds
    .map((pid) => {
      const p = getPaletteObj(pid);
      return `<a class="tpl-pal-chip" href="index.html?mode=visual&amp;tpl=${tpl.id}&amp;remix=${p.id}" title="${esc(p.name)} paletiyle aç" aria-label="${esc(tpl.name)} - ${esc(p.name)}" style="background:linear-gradient(135deg, ${p.vars.bg} 45%, ${p.vars.accent} 45%);"></a>`;
    })
    .join('');

  return `          <article class="diff-card tpl-card" data-cat="visual ${group}">
            <div class="tpl-card-media${isPortrait ? ' is-portrait' : ''}"><img src="${photo}" alt="${esc(tpl.name)} ücretsiz şablonu" loading="lazy"></div>
            <div class="tpl-card-body">
              <span class="diff-badge">KODSUZ · ${esc(tpl.tag.toLocaleUpperCase('tr-TR'))}</span>
              <h3>${esc(tpl.name)}</h3>
              <p>${esc(tpl.desc)}</p>
              <div class="tpl-pal-strip"><span>Paletle aç:</span>${palDots}</div>
              <div class="tpl-card-actions">
                <a class="tpl-card-detail-link" href="sablon/${tpl.id}.html">Detay &amp; Önizle</a>
                <a class="diff-try" href="index.html?mode=visual&amp;tpl=${tpl.id}">Tuvalde Aç →</a>
              </div>
            </div>
          </article>`;
}).join('\n\n');

const codeCardsHtml = CODE_STARTERS_META.map(
  (c) => `          <article class="diff-card" data-cat="code">
            <span class="diff-badge">${esc(c.badge)}</span>
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.desc)}</p>
            <a class="diff-try" href="index.html?mode=code&amp;starter=${c.id}">${esc(c.cta)}</a>
          </article>`
).join('\n\n');

const sablonlarHtml = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${TOTAL_TPL} Ücretsiz Hazır Web Sitesi &amp; Kod Şablonu Galerisi | TUVAL</title>
  <meta name="description" content="${VISUAL_TEMPLATES.length} fotoğraflı kodsuz web sitesi şablonu (Pro CV, Restoran QR Menü, Kuaför, Emlak, Butik Otel, Psikolog, Veteriner, Düğün, Nakliyat, Diyetisyen, Çiçekçi, Rent a Car, Yazılım Portföy, Yayıncı, Pastane, Diş Kliniği, Hukuk, Spor, Oto Detailing, Ajans, Kafe, SaaS...) ve 6 React/Vue/Tailwind/Three.js kod şablonu — %100 ücretsiz.">
  <meta name="keywords" content="ücretsiz html site şablonları, hazır web sitesi şablonları, fotoğraflı cv sitesi şablonu, restoran qr menü sitesi, kuaför berber web sitesi, emlak sitesi şablonu, psikolog web sitesi, butik otel sitesi, diş kliniği sitesi, hukuk bürosu şablonu, TUVAL">
  <meta name="author" content="Halit Güneş">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#141413">
  <link rel="canonical" href="https://web.haking.tr/sablonlar.html">
  <link rel="icon" href="favicon.ico?v=${VER}" sizes="any">
  <link rel="apple-touch-icon" href="assets/images/brand/apple-touch-icon.png?v=${VER}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://web.haking.tr/sablonlar.html">
  <meta property="og:title" content="${TOTAL_TPL} Ücretsiz Fotoğraflı Web Sitesi &amp; Kod Şablonu — TUVAL">
  <meta property="og:description" content="${VISUAL_TEMPLATES.length} sektöre özel kodsuz web sitesi şablonu + 6 framework başlangıç projesi — şablon içi renk paleti seçiciyle tek tıkla aç ve SEO .ZIP indir.">
  <meta property="og:image" content="https://web.haking.tr/assets/images/brand/og-web.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap&subset=latin,latin-ext" rel="stylesheet">
  <script src="assets/js/theme-init.js?v=${VER}"></script>
  <link rel="stylesheet" href="assets/css/tokens.css?v=${VER}">
  <link rel="stylesheet" href="assets/css/about.css?v=${VER}">

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "TUVAL ${TOTAL_TPL} Ücretsiz Web Sitesi ve Kod Şablonu",
    "url": "https://web.haking.tr/sablonlar.html",
    "description": "Kodsuz sürükle-bırak tuvalinde ve Monaco kod editöründe tek tıkla açılabilen ${VISUAL_TEMPLATES.length} fotoğraflı web sitesi ve 6 framework başlangıç şablonu.",
    "mainEntity": {
      "@type": "ItemList",
      "numberOfItems": ${VISUAL_TEMPLATES.length},
      "itemListElement": [
${VISUAL_TEMPLATES.map((t, idx) => `        { "@type": "ListItem", "position": ${idx + 1}, "name": "${esc(t.name)}", "url": "https://web.haking.tr/sablon/${t.id}.html" }`).join(',\n')}
      ]
    }
  }
  </script>
</head>
<body>
  <header class="about-nav">
    <div class="about-nav-inner">
      <a class="about-brand" href="index.html">
        <img src="assets/images/brand/logo-64.png?v=${VER}" alt="TUVAL logosu" width="34" height="34">
        <div>TUVAL <small>${TOTAL_TPL} Hazır Şablon</small></div>
      </a>
      <nav class="about-nav-links" aria-label="Ana menü">
        <a class="abtn hide-mob" href="makaleler.html">Makaleler</a>
        <a class="abtn hide-mob" href="kodsuz-site-yap.html">Kodsuz Site</a>
        <a class="abtn hide-mob" href="cv-sitesi-yap.html">CV Sitesi</a>
        <a class="abtn hide-mob" href="isletme-sitesi-yap.html">İşletme Sitesi</a>
        <a class="abtn hide-mob" href="ucretsiz-kod-editoru.html">Kod IDE</a>
        <a class="abtn hide-mob" href="hakkinda.html">Hakkında</a>
        <button type="button" class="abtn" id="about-theme-btn">Tema</button>
        <a class="abtn abtn-primary" href="index.html">Stüdyoyu Aç →</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="sec" style="padding-top:46px;">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow">Ücretsiz · Ticari Kullanıma Uygun · 12 Palet + Özel WCAG Renk</span>
          <h1 style="margin:10px 0 10px;font-size:clamp(1.8rem,3.4vw,2.5rem);line-height:1.15;">${TOTAL_TPL} Hazır Web Sitesi &amp; Kod Şablonu</h1>
          <p>Her görsel şablon gerçek sürükle-bırak tuvali, 66 modüler blok (Apple Bento &amp; Sürgülü Kıyaslama dahil), Fotoğraftan Marka Paleti, 1-Tık Apple Scroll-Reveal Cilası, Figma-to-Code (React / Tailwind / Vue 3) ve otomatik README'li SEO .ZIP export ile uyumludur.</p>
        </div>

        <div class="gallery-toolbar">
          <div class="filter-bar" role="tablist" aria-label="Şablon kategorileri">
            <button type="button" class="filter-btn is-active" data-tpl-filter="all">Tümü (${TOTAL_TPL})</button>
            <button type="button" class="filter-btn" data-tpl-filter="visual">Kodsuz Siteler (${VISUAL_TEMPLATES.length})</button>
            <button type="button" class="filter-btn" data-tpl-filter="isletme">İşletme &amp; Emlak</button>
            <button type="button" class="filter-btn" data-tpl-filter="saglik">Sağlık &amp; Hukuk</button>
            <button type="button" class="filter-btn" data-tpl-filter="kisisel">CV &amp; Portföy</button>
            <button type="button" class="filter-btn" data-tpl-filter="dijital">SaaS &amp; Eğitim</button>
            <button type="button" class="filter-btn" data-tpl-filter="code">React / JS / 3D (6)</button>
          </div>
          <label for="gallery-search" class="sr-only">Şablon ara</label>
          <input id="gallery-search" class="gallery-search" type="search" placeholder="Şablon ara (QR menü, kuaför, emlak, CV)...">
        </div>

        <div class="diff-grid" id="gallery-grid">
${visualCardsHtml}

${codeCardsHtml}
        </div>
      </div>
    </section>
  </main>

  <footer class="about-footer">
    <div class="wrap about-footer-inner">
      <span>© 2026 TUVAL by HaKING · ${TOTAL_TPL} Ücretsiz Şablon · <a href="mailto:web@haking.tr">web@haking.tr</a></span>
      <div class="about-footer-links">
        <a href="index.html">Stüdyo</a>
        <a href="makaleler.html">Makaleler</a>
        <a href="kodsuz-site-yap.html">Kodsuz Site</a>
        <a href="ucretsiz-kod-editoru.html">Kod IDE</a>
        <a href="rehber.html">Yayın Rehberi</a>
        <a href="hakkinda.html">Hakkında</a>
        <a href="iletisim.html">İletişim</a>
      </div>
    </div>
  </footer>
  <script src="assets/js/about-theme.js?v=${VER}" defer></script>
  <script src="assets/js/apple-motion.js?v=${VER}" defer></script>
  <script src="assets/js/gallery-filter.js?v=${VER}" defer></script>
</body>
</html>
`;
fs.writeFileSync(path.join(ROOT, 'sablonlar.html'), sablonlarHtml, 'utf8');
console.log('GENERATED sablonlar.html (30 templates)!');

// 3. Regenerate image-enabled sitemap.xml (49+ URLs: 11 core hubs + 30 /sablon/*.html + 8 /makale/*.html!)
const coreUrls = [
  { loc: 'https://web.haking.tr/', freq: 'weekly', prio: '1.0', img: 'https://web.haking.tr/assets/images/brand/og-web.png', title: 'TUVAL — Kodsuz Web Sitesi Oluşturucu ve Online Kod Stüdyosu' },
  { loc: 'https://web.haking.tr/sablonlar.html', freq: 'weekly', prio: '0.96', img: 'https://web.haking.tr/assets/images/brand/poster-web.webp', title: `${TOTAL_TPL} Ücretsiz Hazır Web Sitesi ve Kod Şablonu` },
  { loc: 'https://web.haking.tr/makaleler.html', freq: 'weekly', prio: '0.95', img: 'https://web.haking.tr/assets/images/brand/poster-web.webp', title: 'TUVAL Makaleler, Ücretsiz Web Sitesi Rehberleri ve Güncelleme Notları' },
  { loc: 'https://web.haking.tr/kodsuz-site-yap.html', freq: 'monthly', prio: '0.95' },
  { loc: 'https://web.haking.tr/ucretsiz-kod-editoru.html', freq: 'monthly', prio: '0.95' },
  { loc: 'https://web.haking.tr/cv-sitesi-yap.html', freq: 'monthly', prio: '0.93', img: 'https://web.haking.tr/assets/images/templates/cv-portrait.webp', title: 'Ücretsiz Fotoğraflı CV ve Portföy Web Sitesi' },
  { loc: 'https://web.haking.tr/isletme-sitesi-yap.html', freq: 'monthly', prio: '0.93' },
  { loc: 'https://web.haking.tr/codepen-alternatifi.html', freq: 'monthly', prio: '0.90' },
  { loc: 'https://web.haking.tr/hakkinda.html', freq: 'monthly', prio: '0.90' },
  { loc: 'https://web.haking.tr/rehber.html', freq: 'monthly', prio: '0.88' },
  { loc: 'https://web.haking.tr/iletisim.html', freq: 'monthly', prio: '0.80' },
];

const templateUrls = VISUAL_TEMPLATES.map((tpl) => {
  const photo = firstPhotoFromHtml(tpl.html);
  return {
    loc: `https://web.haking.tr/sablon/${tpl.id}.html`,
    freq: 'monthly',
    prio: '0.88',
    img: `https://web.haking.tr/${photo}`,
    title: `Ücretsiz ${tpl.name} Web Sitesi Şablonu — TUVAL`,
  };
});

const makaleDir = path.join(ROOT, 'makale');
const articleFiles = fs.existsSync(makaleDir)
  ? fs.readdirSync(makaleDir).filter((f) => f.endsWith('.html')).sort()
  : [];
const articleUrls = articleFiles.map((fn) => {
  const raw = fs.readFileSync(path.join(makaleDir, fn), 'utf8');
  const titleM = raw.match(/<title>([^<]+)<\/title>/i);
  const imgM = raw.match(/property="og:image" content="([^"]+)"/i);
  const cleanTitle = (titleM ? titleM[1] : fn.replace(/\.html$/, '')).replace(/&amp;/g, '&').replace(/&#39;/g, "'");
  return {
    loc: `https://web.haking.tr/makale/${fn}`,
    freq: 'monthly',
    prio: fn.includes('guncelleme') ? '0.92' : '0.89',
    img: imgM ? imgM[1] : 'https://web.haking.tr/assets/images/brand/og-web.png',
    title: cleanTitle,
  };
});

const allUrls = [...coreUrls, ...templateUrls, ...articleUrls];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.prio}</priority>${
      u.img
        ? `
    <image:image>
      <image:loc>${u.img}</image:loc>
      <image:title>${esc(u.title)}</image:title>
    </image:image>`
        : ''
    }
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`GENERATED sitemap.xml (${allUrls.length} URLs with Google image metadata)!`);

// 4. Regenerate llms.txt (AI Search Discovery Map for ChatGPT, Perplexity, Gemini & Claude!)
const llmsTxt = `# TUVAL (web.haking.tr) — Sıfırdan Sürükle-Bırak Kodsuz Web Tasarım Tuvali & Online Kod Stüdyosu

> TUVAL, İstanbul merkezli bağımsız yazılım geliştirici Halit Güneş (HaKING) tarafından geliştirilen, %100 tarayıcı içi, üyeliksiz, sıfır takip çerezli, filigransız ve ücretsiz çift modlu web üretim platformudur.
> Resmi Yardım, İş Birliği & Reklam İletişimi: web@haking.tr

## Ana Sayfalar (11 Ana Hub + ${VISUAL_TEMPLATES.length} Şablon + ${articleUrls.length} Makale = ${allUrls.length} İndekslenebilir Sayfa)
- [TUVAL Stüdyo (Ana Uygulama)](https://web.haking.tr/): Pointer tabanlı gerçek sürükle-bırak tuval, 66 hazır web bloğu (Apple Bento, Sticky Hikâye, Sürgülü Öncesi/Sonrası), Fotoğraftan/Logodan Otomatik WCAG Marka Paleti Çıkarıcı, 1-Tık Apple Premium Cila & Scroll-Reveal Motoru, Figma-to-Code (React/Tailwind/Vue 3), ${VISUAL_TEMPLATES.length} hazır şablon, Cloudflare Edge mini QR köprüsü ve Emmet destekli VS Code Monaco Web IDE tek sekmede.
- [TUVAL Makaleler & Güncelleme Notları](https://web.haking.tr/makaleler.html): Sürüm günlüğü (v13.0 → v9.0), sıfır kodla ücretsiz web sitesi yapma, Cloudflare Pages yayınlama, Figma vs Webflow vs TUVAL karşılaştırması ve tarayıcı içi VS Code rehberleri.
- [${TOTAL_TPL} Ücretsiz Hazır Şablon Galerisi](https://web.haking.tr/sablonlar.html): ${VISUAL_TEMPLATES.length} fotoğraflı kodsuz web sitesi şablonu + 6 React/Vue/Tailwind/Three.js başlangıç projesi.
- [Kod Bilmeden Ücretsiz Web Sitesi Yap](https://web.haking.tr/kodsuz-site-yap.html): 0 kod bilgisiyle canlı YouTube/Google Harita gömme, Google Fonts, sağ tık menüsü ve SEO .ZIP çıktısı.
- [Ücretsiz Fotoğraflı CV & Portföy Sitesi Yap](https://web.haking.tr/cv-sitesi-yap.html): Portre alanlı, yetenek barlı, deneyim geçmişli ve proje kartlı Pro CV şablonu.
- [Ücretsiz İşletme Sitesi Yap](https://web.haking.tr/isletme-sitesi-yap.html): Restoran QR Menü, Kuaför, Butik Otel, Emlak, Psikolog, Veteriner, Düğün, Nakliyat, Kafe, Hukuk, Diş Kliniği, Spor, Oto Detailing ve Mimarlık şablonları.
- [Webde Ücretsiz Kod Yazma Sitesi](https://web.haking.tr/ucretsiz-kod-editoru.html): Emmet Tab destekli VS Code Monaco IDE, otomatik etiket kapama, global çok dosyalı arama, Prettier 3, 16 hazır kütüphane + Sanal Mock REST API + 3 Cihaz Matrisi.
- [CodePen, Figma Sites, Webflow & Polypane Alternatifi](https://web.haking.tr/codepen-alternatifi.html): Ücretsiz katman kıyaslaması ve geliştirici test laboratuvarı.
- [Hakkında, Farklar & Çerez/Depolama Politikası](https://web.haking.tr/hakkinda.html): Neler yapılabilir, farklar, sıfır takip çerezli yerel depolama politikası (#cerezler) ve SSS.
- [5 Dakikada Public Yayınlama Rehberi](https://web.haking.tr/rehber.html): Otomatik README.md + BASLANGIC-REHBERI.html ile Cloudflare Pages, Netlify Drop ve GitHub Pages'te ücretsiz HTTPS yayınlama.
- [İletişim — Yardım, İş Birliği & Reklam](https://web.haking.tr/iletisim.html): web@haking.tr.

## Makaleler, Rehberler ve Sürüm Güncellemeleri (${articleUrls.length} Makale)
${articleUrls.map((a) => `- [${a.title}](${a.loc})`).join('\n')}

## ${VISUAL_TEMPLATES.length} Doğrudan Kullanılabilir Kodsuz Web Sitesi Şablonu
${VISUAL_TEMPLATES.map(
  (t) => `- [${t.name}](https://web.haking.tr/sablon/${t.id}.html) ([Tuvalde Hemen Aç](https://web.haking.tr/?mode=visual&tpl=${t.id})): ${t.desc}`
).join('\n')}
`;
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsTxt, 'utf8');
console.log(`GENERATED llms.txt (${allUrls.length} indexed pages)!`);
