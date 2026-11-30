// TUVAL v8.0 — 10 Human-Crafted Brand Style Remix Systems + 10 Photo-Rich Professional Website Templates
// + Multi-Page Sub-Page Starters (All using explicit longhand CSS so GrapesJS preserves every style cleanly!)

export const BRAND_REMIX_THEMES = [
  {
    id: 'swiss-paper',
    name: 'İsviçre Kâğıt & Kobalt',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#f7f6f1',
      surface: '#ffffff',
      ink: '#161614',
      muted: '#5e5c55',
      accent: '#2450e6',
      accentInk: '#ffffff',
      border: 'rgba(22, 22, 20, 0.13)',
      radius: '12px',
    },
  },
  {
    id: 'warm-terracotta',
    name: 'Sıcak Keten & Kiremit',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#faf6f0',
      surface: '#ffffff',
      ink: '#1f1a17',
      muted: '#6b6058',
      accent: '#c84b24',
      accentInk: '#ffffff',
      border: 'rgba(31, 26, 23, 0.13)',
      radius: '14px',
    },
  },
  {
    id: 'nordic-forest',
    name: 'İskandinav Orman',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#f3f6f3',
      surface: '#ffffff',
      ink: '#13221b',
      muted: '#50665b',
      accent: '#1b6e4c',
      accentInk: '#ffffff',
      border: 'rgba(19, 34, 27, 0.13)',
      radius: '12px',
    },
  },
  {
    id: 'matte-graphite',
    name: 'Mat Grafit & Kobalt',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#141413',
      surface: '#1e1e1b',
      ink: '#f5f3ec',
      muted: '#a29f95',
      accent: '#3f67ff',
      accentInk: '#ffffff',
      border: 'rgba(245, 243, 236, 0.14)',
      radius: '12px',
    },
  },
  {
    id: 'artisan-espresso',
    name: 'Zanaat Espresso & Pirinç',
    font: "Georgia, 'Times New Roman', serif",
    vars: {
      bg: '#191513',
      surface: '#241e1b',
      ink: '#f4efe6',
      muted: '#b2a698',
      accent: '#d08f3b',
      accentInk: '#191513',
      border: 'rgba(244, 239, 230, 0.14)',
      radius: '10px',
    },
  },
  {
    id: 'bauhaus-ochre',
    name: 'Bauhaus Hardal & Kömür',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#f5f1e6',
      surface: '#fffdf7',
      ink: '#181715',
      muted: '#615d54',
      accent: '#cc8206',
      accentInk: '#ffffff',
      border: 'rgba(24, 23, 21, 0.16)',
      radius: '6px',
    },
  },
  {
    id: 'monochrome-ink',
    name: 'Monokrom Dergi Siyah-Beyaz',
    font: "Georgia, 'Times New Roman', serif",
    vars: {
      bg: '#ffffff',
      surface: '#f5f5f3',
      ink: '#111111',
      muted: '#595954',
      accent: '#111111',
      accentInk: '#ffffff',
      border: 'rgba(17, 17, 17, 0.16)',
      radius: '4px',
    },
  },
  {
    id: 'mediterranean-olive',
    name: 'Akdeniz Zeytin & Kum',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#f5f4ec',
      surface: '#ffffff',
      ink: '#22261b',
      muted: '#606655',
      accent: '#596e2c',
      accentInk: '#ffffff',
      border: 'rgba(34, 38, 27, 0.14)',
      radius: '14px',
    },
  },
  {
    id: 'studio-vermilion',
    name: 'Stüdyo Vermilyon & Krem',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#faf7f3',
      surface: '#ffffff',
      ink: '#1c1918',
      muted: '#665e5b',
      accent: '#d63e24',
      accentInk: '#ffffff',
      border: 'rgba(28, 25, 24, 0.13)',
      radius: '10px',
    },
  },
  {
    id: 'midnight-brass',
    name: 'Gece Mürekkep & Altın',
    font: "'Plus Jakarta Sans', system-ui, sans-serif",
    vars: {
      bg: '#12151c',
      surface: '#1b202b',
      ink: '#f3f4f6',
      muted: '#9ca3af',
      accent: '#d6a038',
      accentInk: '#12151c',
      border: 'rgba(243, 244, 246, 0.14)',
      radius: '12px',
    },
  },
];

export function buildBaseSiteCss(remixId = 'swiss-paper') {
  const r = BRAND_REMIX_THEMES.find((x) => x.id === remixId) || BRAND_REMIX_THEMES[0];
  const v = r.vars;
  return `/* TUVAL Marka Stil Sistemi: ${r.name} */
:root {
  --tv-bg: ${v.bg};
  --tv-surface: ${v.surface};
  --tv-ink: ${v.ink};
  --tv-muted: ${v.muted};
  --tv-accent: ${v.accent};
  --tv-accent-ink: ${v.accentInk};
  --tv-border: ${v.border};
  --tv-radius: ${v.radius};
  --tv-font: ${r.font};
}
* { box-sizing: border-box; }
body { margin: 0; background-color: ${v.bg}; color: ${v.ink}; font-family: ${r.font}; line-height: 1.62; }
a { color: inherit; text-decoration: none; }
img { max-width: 100%; }
.tv-wrap { max-width: 1060px; margin: 0 auto; padding-left: 24px; padding-right: 24px; }
.tv-nav { border-bottom-width: 1px; border-bottom-style: solid; border-bottom-color: ${v.border}; background-color: ${v.surface}; padding-top: 14px; padding-bottom: 14px; }
.tv-nav-in { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.tv-logo { font-weight: 800; font-size: 1.1rem; letter-spacing: -0.02em; color: ${v.ink}; }
.tv-links { display: flex; gap: 20px; align-items: center; font-size: 0.9rem; color: ${v.muted}; flex-wrap: wrap; }
.tv-btn { display: inline-block; padding-top: 11px; padding-bottom: 11px; padding-left: 22px; padding-right: 22px; border-radius: ${v.radius}; background-color: ${v.accent}; color: ${v.accentInk}; font-weight: 700; font-size: 0.92rem; border-width: 0; cursor: pointer; transition: opacity 160ms ease, transform 160ms ease; }
.tv-btn:hover { opacity: 0.92; transform: translateY(-1px); }
.tv-btn-ghost { display: inline-block; padding-top: 10px; padding-bottom: 10px; padding-left: 21px; padding-right: 21px; border-radius: ${v.radius}; background-color: ${v.surface}; color: ${v.ink}; font-weight: 700; font-size: 0.92rem; border-width: 1px; border-style: solid; border-color: ${v.border}; cursor: pointer; }
.tv-actions { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
.tv-sec { padding-top: 42px; padding-bottom: 44px; }
.tv-hero { padding-top: 48px; padding-bottom: 42px; }
.tv-hero-split { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr); gap: 32px; align-items: center; }
.tv-eyebrow { display: inline-block; padding-top: 4px; padding-bottom: 4px; padding-left: 12px; padding-right: 12px; border-radius: 99px; border-width: 1px; border-style: solid; border-color: ${v.border}; background-color: ${v.surface}; font-size: 0.74rem; font-weight: 700; color: ${v.accent}; margin-bottom: 14px; }
.tv-h1 { margin-top: 0; margin-bottom: 14px; font-size: 2.55rem; line-height: 1.12; letter-spacing: -0.03em; color: ${v.ink}; }
.tv-h2 { margin-top: 0; margin-bottom: 10px; font-size: 1.72rem; line-height: 1.2; letter-spacing: -0.02em; color: ${v.ink}; }
.tv-lead { margin-top: 0; margin-bottom: 22px; color: ${v.muted}; font-size: 1.01rem; max-width: 58ch; }
.tv-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.tv-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.tv-card { padding-top: 22px; padding-bottom: 22px; padding-left: 22px; padding-right: 22px; border-radius: ${v.radius}; background-color: ${v.surface}; border-width: 1px; border-style: solid; border-color: ${v.border}; color: ${v.ink}; }
.tv-card h3 { margin-top: 0; margin-bottom: 8px; font-size: 1.05rem; color: ${v.ink}; }
.tv-card p { margin-top: 0; margin-bottom: 0; color: ${v.muted}; font-size: 0.9rem; }
.tv-photo { width: 100%; height: auto; display: block; border-radius: ${v.radius}; border-width: 1px; border-style: solid; border-color: ${v.border}; object-fit: cover; }
.tv-card-img { width: 100%; height: 185px; object-fit: cover; border-radius: ${v.radius}; margin-bottom: 14px; display: block; border-width: 1px; border-style: solid; border-color: ${v.border}; }
.tv-avatar { width: 104px; height: 104px; border-radius: 999px; object-fit: cover; border-width: 3px; border-style: solid; border-color: ${v.accent}; display: block; }
.tv-avatar-lg { width: 228px; height: 228px; max-width: 100%; border-radius: 22px; object-fit: cover; border-width: 2px; border-style: solid; border-color: ${v.border}; display: block; margin: 0 auto; }
.tv-chip-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.tv-chip { display: inline-block; padding-top: 5px; padding-bottom: 5px; padding-left: 11px; padding-right: 11px; border-radius: 99px; background-color: ${v.bg}; border-width: 1px; border-style: solid; border-color: ${v.border}; font-size: 0.78rem; font-weight: 600; color: ${v.ink}; }
.tv-skill-item { margin-bottom: 12px; }
.tv-skill-head { display: flex; justify-content: space-between; font-size: 0.84rem; font-weight: 700; margin-bottom: 5px; color: ${v.ink}; }
.tv-skill-track { width: 100%; height: 8px; border-radius: 99px; background-color: ${v.bg}; overflow: hidden; border-width: 1px; border-style: solid; border-color: ${v.border}; }
.tv-skill-fill { height: 100%; border-radius: 99px; background-color: ${v.accent}; }
.tv-price { font-size: 1.85rem; font-weight: 800; margin-top: 10px; margin-bottom: 10px; color: ${v.accent}; }
.tv-list { padding-left: 18px; margin-top: 10px; margin-bottom: 18px; color: ${v.muted}; font-size: 0.9rem; }
.tv-cta-box { padding-top: 38px; padding-bottom: 38px; padding-left: 28px; padding-right: 28px; border-radius: ${v.radius}; background-color: ${v.surface}; border-width: 1px; border-style: solid; border-color: ${v.border}; text-align: center; }
.tv-footer { border-top-width: 1px; border-top-style: solid; border-top-color: ${v.border}; padding-top: 24px; padding-bottom: 24px; font-size: 0.85rem; color: ${v.muted}; }
.tv-input { width: 100%; padding-top: 10px; padding-bottom: 10px; padding-left: 14px; padding-right: 14px; border-radius: ${v.radius}; border-width: 1px; border-style: solid; border-color: ${v.border}; background-color: ${v.bg}; color: ${v.ink}; font-size: 0.92rem; margin-bottom: 12px; }
@keyframes tvFadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes tvSlideUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
@keyframes tvZoomIn { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }
@keyframes tvFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
.tv-anim-fade { animation: tvFadeIn 650ms ease both; }
.tv-anim-up { animation: tvSlideUp 650ms ease both; }
.tv-anim-zoom { animation: tvZoomIn 550ms ease both; }
.tv-anim-float { animation: tvFloat 3.4s ease-in-out infinite; }
@media (max-width: 660px) {
  .tv-hero-split, .tv-grid-3, .tv-grid-2 { grid-template-columns: 1fr; }
  .tv-h1 { font-size: 1.95rem; }
  .tv-hero { padding-top: 34px; padding-bottom: 28px; }
  .tv-sec { padding-top: 30px; padding-bottom: 30px; }
}`;
}

export const EXTRA_PAGE_STARTERS = [
  {
    id: 'hakkimizda',
    title: 'Hakkımızda',
    filename: 'hakkimizda.html',
    html: `<header class="tv-nav"><div class="tv-wrap tv-nav-in"><a class="tv-logo" href="index.html">MARKA</a><nav class="tv-links"><a href="index.html">Ana Sayfa</a><a href="hakkimizda.html">Hakkımızda</a><a href="iletisim.html" class="tv-btn">İletişim</a></nav></div></header>
<section class="tv-hero"><div class="tv-wrap tv-hero-split"><div><span class="tv-eyebrow">HİKÂYEMİZ</span><h1 class="tv-h1">İşimizi ölçülebilir kalite ve sadelikle kuruyoruz.</h1><p class="tv-lead">Buraya markanızın kuruluş hikâyesini, değerlerini ve ekibinizi tanıtacak 2-3 cümle yazabilirsiniz.</p><a href="iletisim.html" class="tv-btn">Bizimle Tanışın →</a></div><div><img class="tv-photo" src="assets/images/templates/agency-studio.webp" alt="Stüdyo çalışma ortamı"></div></div></section>
<section class="tv-sec"><div class="tv-wrap tv-grid-3"><div class="tv-card"><div class="tv-price" style="margin:0;">6+ Yıl</div><p>Sektör tecrübesi</p></div><div class="tv-card"><div class="tv-price" style="margin:0;">140+</div><p>Mutlu müşteri &amp; teslim</p></div><div class="tv-card"><div class="tv-price" style="margin:0;">%99</div><p>Memnuniyet skoru</p></div></div></section>
<footer class="tv-footer"><div class="tv-wrap tv-nav-in"><span>© 2026 Markanız</span><a href="index.html">Ana Sayfaya Dön ↑</a></div></footer>`,
  },
  {
    id: 'iletisim',
    title: 'İletişim',
    filename: 'iletisim.html',
    html: `<header class="tv-nav"><div class="tv-wrap tv-nav-in"><a class="tv-logo" href="index.html">MARKA</a><nav class="tv-links"><a href="index.html">Ana Sayfa</a><a href="hakkimizda.html">Hakkımızda</a><a href="iletisim.html" class="tv-btn">İletişim</a></nav></div></header>
<section class="tv-hero"><div class="tv-wrap tv-grid-2"><div><span class="tv-eyebrow">BİZE ULAŞIN</span><h1 class="tv-h1">Projenizi konuşalım.</h1><p class="tv-lead">E-posta, WhatsApp veya form üzerinden yazın; aynı gün içinde dönüş yapalım.</p><div class="tv-actions"><a href="mailto:merhaba@sitem.com" class="tv-btn">E-posta Gönder</a><a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn-ghost">WhatsApp'tan Yaz</a></div></div><div class="tv-card"><h3>Hızlı Mesaj Formu</h3><form onsubmit="event.preventDefault();alert('Mesajınız alındı!');"><input class="tv-input" type="text" placeholder="Adınız Soyadınız" required><input class="tv-input" type="email" placeholder="E-posta Adresiniz" required><textarea class="tv-input" rows="4" placeholder="Kısa mesajınız..."></textarea><button type="submit" class="tv-btn" style="width:100%;">Gönder →</button></form></div></div></section>
<footer class="tv-footer"><div class="tv-wrap tv-nav-in"><span>© 2026 Markanız</span><a href="index.html">Ana Sayfa</a></div></footer>`,
  },
  {
    id: 'hizmetler',
    title: 'Hizmetler',
    filename: 'hizmetler.html',
    html: `<header class="tv-nav"><div class="tv-wrap tv-nav-in"><a class="tv-logo" href="index.html">MARKA</a><nav class="tv-links"><a href="index.html">Ana Sayfa</a><a href="hizmetler.html">Hizmetler</a><a href="iletisim.html" class="tv-btn">Teklif Al</a></nav></div></header>
<section class="tv-hero"><div class="tv-wrap"><span class="tv-eyebrow">UZMANLIK ALANLARI</span><h1 class="tv-h1">İhtiyacınıza göre şekillenen hizmet paketleri.</h1><p class="tv-lead">Her adımı şeffaf, hızlı ve sonuç odaklı çözümler.</p></div></section>
<section class="tv-sec"><div class="tv-wrap tv-grid-3"><div class="tv-card"><h3>Paket 01 · Başlangıç</h3><div class="tv-price">₺4.500</div><p>Hızlı kurulum ve temel danışmanlık.</p><a href="iletisim.html" class="tv-btn-ghost" style="margin-top:14px;">Detay Al</a></div><div class="tv-card" style="border-color:var(--tv-accent);"><h3>Paket 02 · Profesyonel</h3><div class="tv-price">₺9.900</div><p>Tam kapsamlı tasarım, uygulama ve destek.</p><a href="iletisim.html" class="tv-btn" style="margin-top:14px;">Hemen Başla</a></div><div class="tv-card"><h3>Paket 03 · Kurumsal</h3><div class="tv-price">Özel</div><p>Büyük ekipler için özel yol haritası.</p><a href="iletisim.html" class="tv-btn-ghost" style="margin-top:14px;">Görüşme Planla</a></div></div></section>
<footer class="tv-footer"><div class="tv-wrap tv-nav-in"><span>© 2026 Markanız</span><a href="index.html">Ana Sayfa</a></div></footer>`,
  },
  {
    id: 'bos-sayfa',
    title: 'Yeni Sayfa',
    filename: 'yeni-sayfa.html',
    html: `<header class="tv-nav"><div class="tv-wrap tv-nav-in"><a class="tv-logo" href="index.html">MARKA</a><nav class="tv-links"><a href="index.html">Ana Sayfa</a><a href="iletisim.html" class="tv-btn">İletişim</a></nav></div></header>
<section class="tv-hero"><div class="tv-wrap"><span class="tv-eyebrow">YENİ SAYFA</span><h1 class="tv-h1">Bu sayfayı dilediğiniz gibi şekillendirin.</h1><p class="tv-lead">Soldaki Bölümler listesinden yeni kartlar, fotoğraflar veya formlar ekleyebilirsiniz.</p><a href="index.html" class="tv-btn">Ana Sayfaya Dön</a></div></section>`,
  },
];

export const VISUAL_TEMPLATES = [
  {
    id: 'ajans-portfoy',
    name: 'Modern Ajans & Yazılım Stüdyosu',
    tag: 'Kurumsal / Ajans',
    desc: 'Stüdyo kapak fotoğraflı giriş, 3 hizmet kartı, görselli proje vitrini ve teklif CTA.',
    defaultRemix: 'swiss-paper',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">ATÖLYE NORD</a>
    <nav class="tv-links">
      <a href="#hizmetler">Hizmetler</a>
      <a href="#projeler">Projeler</a>
      <a href="#iletisim" class="tv-btn">Teklif Al</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">İSTANBUL · BAĞIMSIZ TASARIM STÜDYOSU</span>
      <h1 class="tv-h1">Markanız için kalıcı, hızlı ve ölçülebilir web deneyimleri tasarlıyoruz.</h1>
      <p class="tv-lead">Herhangi bir metne veya fotoğrafa tıklayıp sağdaki Kolay Düzenle panelinden anında değiştirin. Üstteki Serbest Sürükle ile öğeleri dilediğiniz yere taşıyın.</p>
      <div class="tv-actions">
        <a href="#iletisim" class="tv-btn">Proje Başlat →</a>
        <a href="#projeler" class="tv-btn-ghost">İşlerimizi İncele</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/agency-studio.webp" alt="Modern tasarım stüdyosu çalışma masası">
    </div>
  </div>
</section>

<section class="tv-sec" id="hizmetler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Neler Yapıyoruz?</h2>
    <p class="tv-lead">Karmaşadan uzak, net ve dönüşüm odaklı dijital ürünler.</p>
    <div class="tv-grid-3">
      <div class="tv-card">
        <h3>01 · Marka &amp; Arayüz Tasarımı</h3>
        <p>Kullanıcı araştırmasına dayalı, her ekranda kusursuz çalışan modern tasarım sistemleri.</p>
      </div>
      <div class="tv-card">
        <h3>02 · Hızlı Web Geliştirme</h3>
        <p>Temiz HTML, CSS ve JavaScript mimarisiyle 100/100 performans ve Google SEO uyumu.</p>
      </div>
      <div class="tv-card">
        <h3>03 · Ürün &amp; Dönüşüm Analizi</h3>
        <p>Gerçek verilerle açılış sayfalarınızı hızlandırıyor, müşteri dönüşümünü artırıyoruz.</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="projeler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Seçilmiş Projeler</h2>
    <div class="tv-grid-2">
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/workspace-laptop.webp" alt="Vega Ödeme Paneli ekran önizlemesi">
        <span class="tv-eyebrow">FİNTECH · WEB UYGULAMASI</span>
        <h3>Vega Ödeme Paneli</h3>
        <p>KOBİ'ler için anlık nakit akışı ve fatura takibi sunan sade masaüstü/mobil arayüz.</p>
      </div>
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/editorial-grid.webp" alt="Kuzey Mimarlık Ofisi portföy vitrini">
        <span class="tv-eyebrow">MİMARLIK · KURUMSAL SİTE</span>
        <h3>Kuzey Mimarlık Ofisi</h3>
        <p>Minimalist ızgara düzeni ve yüksek çözünürlüklü proje arşivine sahip portföy sitesi.</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="iletisim">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Birlikte harika bir proje üretelim</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Kısa bir mesaj bırakın, 24 saat içinde dönüş yapalım.</p>
      <a href="mailto:merhaba@atolyenord.com" class="tv-btn">merhaba@atolyenord.com →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Atölye Nord · Tüm hakları saklıdır.</span>
    <span>TUVAL ile kodsuz tasarlandı</span>
  </div>
</footer>`,
  },
  {
    id: 'kisisel-cv',
    name: 'Kişisel CV & Portföy (Fotoğraflı Pro)',
    tag: 'CV / Portföy',
    desc: 'Büyük portre fotoğrafı, yetenek çubukları, deneyim geçmişi, görselli projeler ve doğrudan iletişim.',
    defaultRemix: 'nordic-forest',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">EMRE YILMAZ</a>
    <nav class="tv-links">
      <a href="#yetenekler">Yetenekler</a>
      <a href="#deneyim">Deneyim</a>
      <a href="#projeler">Projeler</a>
      <a href="mailto:emre@ornek.com" class="tv-btn">İletişime Geç</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">● YENİ FIRSATLARA AÇIK · İSTANBUL / UZAKTAN</span>
      <h1 class="tv-h1">Merhaba, ben Emre — Ürün Tasarımcısı &amp; Frontend Geliştirici.</h1>
      <p class="tv-lead">6 yıldır SaaS girişimleri ve teknoloji markaları için hızlı, erişilebilir ve yüksek dönüşümlü web arayüzleri geliştiriyorum. Sağdaki fotoğrafa tıklayıp kendi portrenizi tek tıkla yükleyebilirsiniz.</p>
      <div class="tv-actions">
        <a href="mailto:emre@ornek.com" class="tv-btn">E-posta Gönder →</a>
        <a href="https://linkedin.com" target="_blank" rel="noopener" class="tv-btn-ghost">LinkedIn Profilim</a>
        <a href="https://github.com" target="_blank" rel="noopener" class="tv-btn-ghost">GitHub</a>
      </div>
      <div class="tv-chip-row">
        <span class="tv-chip">React &amp; TypeScript</span>
        <span class="tv-chip">Figma UI/UX</span>
        <span class="tv-chip">Design Systems</span>
        <span class="tv-chip">SEO &amp; Performans</span>
      </div>
    </div>
    <div style="text-align:center;">
      <img class="tv-avatar-lg" src="assets/images/templates/cv-portrait.webp" alt="Emre Yılmaz profil portre fotoğrafı">
      <p style="margin-top:10px;font-size:0.82rem;color:var(--tv-muted);">📷 Fotoğrafa tıklayıp sağdan kendi fotoğrafını yükle</p>
    </div>
  </div>
</section>

<section class="tv-sec" id="yetenekler">
  <div class="tv-wrap tv-grid-2">
    <div class="tv-card">
      <h2 class="tv-h2" style="font-size:1.3rem;">Teknik Yetkinlikler</h2>
      <div class="tv-skill-item">
        <div class="tv-skill-head"><span>HTML5 / Modern CSS / Tailwind</span><span>%96</span></div>
        <div class="tv-skill-track"><div class="tv-skill-fill" style="width:96%;"></div></div>
      </div>
      <div class="tv-skill-item">
        <div class="tv-skill-head"><span>JavaScript (ES2024) &amp; React</span><span>%92</span></div>
        <div class="tv-skill-track"><div class="tv-skill-fill" style="width:92%;"></div></div>
      </div>
      <div class="tv-skill-item">
        <div class="tv-skill-head"><span>Figma Arayüz &amp; Prototipleme</span><span>%90</span></div>
        <div class="tv-skill-track"><div class="tv-skill-fill" style="width:90%;"></div></div>
      </div>
      <div class="tv-skill-item" style="margin-bottom:0;">
        <div class="tv-skill-head"><span>Node.js &amp; REST API Entegrasyonu</span><span>%84</span></div>
        <div class="tv-skill-track"><div class="tv-skill-fill" style="width:84%;"></div></div>
      </div>
    </div>
    <div class="tv-card" id="deneyim">
      <h2 class="tv-h2" style="font-size:1.3rem;">İş Deneyimi &amp; Eğitim</h2>
      <div style="margin-bottom:14px;">
        <strong>Kıdemli Frontend Geliştirici · Nova Labs</strong>
        <p>2023 – Günümüz · Tasarım sistemi ve 40+ bileşen kütüphanesi liderliği.</p>
      </div>
      <div style="margin-bottom:14px;">
        <strong>Arayüz Geliştirici · Dijital Stüdyo</strong>
        <p>2020 – 2023 · 25+ kurumsal web sitesi ve e-ticaret hız optimizasyonu.</p>
      </div>
      <div>
        <strong>Bilgisayar Mühendisliği · İTÜ</strong>
        <p>2016 – 2020 · Lisans Derecesi (Onur Öğrencisi).</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="projeler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Çalışmalarım</h2>
    <div class="tv-grid-2">
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/workspace-laptop.webp" alt="Finans Analitik Paneli proje görseli">
        <h3>FinPulse SaaS Dashboard</h3>
        <p>Gerçek zamanlı gelir takibi ve karanlık mod desteğiyle %42 daha hızlı kullanıcı akışı.</p>
      </div>
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/boutique-product.webp" alt="Minimal e-ticaret tasarım görseli">
        <h3>Sade Seramik E-Ticaret</h3>
        <p>Mobil dönüşüm oranını %31 artıran yalın ürün vitrini ve tek sayfa sepet deneyimi.</p>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Emre Yılmaz · Kişisel CV &amp; Portföy</span>
    <span><a href="mailto:emre@ornek.com">emre@ornek.com</a></span>
  </div>
</footer>`,
  },
  {
    id: 'kafe-restoran',
    name: 'Zanaat Kafe & Restoran',
    tag: 'Yeme-İçme',
    desc: 'Gerçek kahve fotoğrafı, fiyatlı menü kartları, çalışma saatleri ve masa rezervasyonu.',
    defaultRemix: 'warm-terracotta',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">KAVURMA &amp; FIRIN</a>
    <nav class="tv-links">
      <a href="#menu">Menü</a>
      <a href="#saatler">Saatler &amp; Adres</a>
      <a href="#rezervasyon" class="tv-btn">Masa Ayırt</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">KADIKÖY · NİTELİKLİ KAHVE &amp; EKŞİ MAYA</span>
      <h1 class="tv-h1">Her sabah taze kavrulan çekirdekler, taş fırından sıcak kruvasanlar.</h1>
      <p class="tv-lead">Günün her saati sakin çalışma masaları, nitelikli filtre demlemeler ve artizan lezzetler sizi bekliyor.</p>
      <div class="tv-actions">
        <a href="#menu" class="tv-btn">Menüyü Gör →</a>
        <a href="#saatler" class="tv-btn-ghost">Yol Tarifi Al</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/cafe-artisan.webp" alt="Özel demleme latte ve taze kruvasan">
    </div>
  </div>
</section>

<section class="tv-sec" id="menu">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Menü</h2>
    <div class="tv-grid-3">
      <div class="tv-card">
        <h3>V60 Demleme Kahve</h3>
        <div class="tv-price">145 ₺</div>
        <p>Etiyopya Yirgacheffe çekirdeklerinden el yapımı filtre demleme.</p>
      </div>
      <div class="tv-card">
        <h3>Ekşi Maya Kruvasan</h3>
        <div class="tv-price">120 ₺</div>
        <p>Tereyağlı, 48 saat soğuk fermantasyonla her sabah 07:30'da fırından.</p>
      </div>
      <div class="tv-card">
        <h3>Soğuk Cortado</h3>
        <div class="tv-price">135 ₺</div>
        <p>Çift shot espresso ve kadifemsi soğuk süt dengesi.</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="saatler">
  <div class="tv-wrap tv-grid-2">
    <div class="tv-card">
      <h3>Çalışma Saatleri</h3>
      <p>Hafta içi: 07:30 – 22:00<br>Cumartesi &amp; Pazar: 08:30 – 23:00</p>
    </div>
    <div class="tv-card" id="rezervasyon">
      <h3>Adres &amp; Rezervasyon</h3>
      <p>Caferağa Mah. Moda Cad. No: 42, Kadıköy / İstanbul</p>
      <a href="tel:+902160000000" class="tv-btn" style="margin-top:14px;">Hemen Ara: 0216 000 00 00</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Kavurma &amp; Fırın · Kadıköy</span>
    <span>Instagram · Google Haritalar</span>
  </div>
</footer>`,
  },
  {
    id: 'saas-urun',
    name: 'SaaS Ürün & Uygulama Lansmanı',
    tag: 'Yazılım / SaaS',
    desc: 'Ürün önizleme görseli, başarı metrikleri, 3 paketli fiyat tablosu ve SSS akordeon.',
    defaultRemix: 'matte-graphite',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">METRİK.IO</a>
    <nav class="tv-links">
      <a href="#ozellikler">Özellikler</a>
      <a href="#fiyatlar">Fiyatlar</a>
      <a href="#sss">SSS</a>
      <a href="#fiyatlar" class="tv-btn">Ücretsiz Dene</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">v3.2 YAYINDA · ÇEREZSİZ ANALİTİK</span>
      <h1 class="tv-h1">Ekibinizin tüm büyüme verileri tek bir hızlı panelde.</h1>
      <p class="tv-lead">KVKK uyumlu, sıfır yavaşlama yapan ve 2 dakikada kurulan gerçek zamanlı ürün analitiği.</p>
      <div class="tv-actions">
        <a href="#fiyatlar" class="tv-btn">14 Gün Ücretsiz Başla →</a>
        <a href="#ozellikler" class="tv-btn-ghost">Özellikleri Gör</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/workspace-laptop.webp" alt="Metrik.io ürün paneli görünümü">
    </div>
  </div>
</section>

<section class="tv-sec" id="ozellikler">
  <div class="tv-wrap tv-grid-3">
    <div class="tv-card"><h3>⚡ 1.4 KB Betik</h3><p>Sayfa hız skorunuzu düşürmeden tüm olayları anlık yakalar.</p></div>
    <div class="tv-card"><h3>🔒 Çerezsiz Gizlilik</h3><p>Kullanıcı izni banner'ına gerek kalmadan KVKK/GDPR tam uyumlu.</p></div>
    <div class="tv-card"><h3>📊 Otomatik Rapor</h3><p>Her Pazartesi sabahı ekip özetiniz e-posta ve Slack'te.</p></div>
  </div>
</section>

<section class="tv-sec" id="fiyatlar">
  <div class="tv-wrap">
    <h2 class="tv-h2">Şeffaf Fiyatlandırma</h2>
    <div class="tv-grid-3">
      <div class="tv-card">
        <h3>Başlangıç</h3>
        <div class="tv-price">₺0</div>
        <ul class="tv-list"><li>Aylık 10.000 görüntüleme</li><li>1 web sitesi</li><li>Canlı raporlama</li></ul>
        <a href="mailto:satis@metrik.io" class="tv-btn-ghost">Ücretsiz Başla</a>
      </div>
      <div class="tv-card" style="border-color:var(--tv-accent);">
        <h3>Büyüme (Popüler)</h3>
        <div class="tv-price">₺490/ay</div>
        <ul class="tv-list"><li>Aylık 250.000 görüntüleme</li><li>Sınırsız ekip üyesi</li><li>Özel dönüşüm hunisi</li></ul>
        <a href="mailto:satis@metrik.io" class="tv-btn">Hemen Seç →</a>
      </div>
      <div class="tv-card">
        <h3>Kurumsal</h3>
        <div class="tv-price">Özel</div>
        <ul class="tv-list"><li>Sınırsız trafik</li><li>Özel sunucu &amp; SLA</li><li>7/24 mühendis desteği</li></ul>
        <a href="mailto:satis@metrik.io" class="tv-btn-ghost">Teklif İste</a>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Metrik.io · Tüm hakları saklıdır.</span>
    <span>Gizlilik · Durum · Dokümantasyon</span>
  </div>
</footer>`,
  },
  {
    id: 'butik-magaza',
    name: 'Butik Mağaza & Ürün Vitrini',
    tag: 'E-Ticaret / Vitrin',
    desc: 'Editorial ürün fotoğrafı, fiyatlı ürün kartları ve tek tık WhatsApp / Sipariş butonları.',
    defaultRemix: 'bauhaus-ochre',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">TOPRAK SERAMİK</a>
    <nav class="tv-links">
      <a href="#koleksiyon">Koleksiyon</a>
      <a href="#kargo">Kargo &amp; İade</a>
      <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Sipariş</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">EL YAPIMI · SINIRLI KOLEKSİYON</span>
      <h1 class="tv-h1">Doğal taş dokulu, her biri tek ve zamansız sofra seramikleri.</h1>
      <p class="tv-lead">Atölyemizde 1240°C'de pişirilen el yapımı vazolar, fincanlar ve doğal bakım şişeleri.</p>
      <div class="tv-actions">
        <a href="#koleksiyon" class="tv-btn">Koleksiyonu Keşfet →</a>
        <a href="#kargo" class="tv-btn-ghost">Atölyemiz</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/boutique-product.webp" alt="El yapımı seramik vazo ve amber şişe">
    </div>
  </div>
</section>

<section class="tv-sec" id="koleksiyon">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Ürünler</h2>
    <div class="tv-grid-3">
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/boutique-product.webp" alt="Kireçtaşı Mat Vazo">
        <h3>Kireçtaşı Mat Vazo</h3>
        <div class="tv-price">890 ₺</div>
        <p>22 cm yükseklik, su geçirmez iç sır kaplama.</p>
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn" style="margin-top:14px;">Sipariş Ver →</a>
      </div>
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/cafe-artisan.webp" alt="Benekli Espresso Fincanı">
        <h3>Benekli Fincan Seti</h3>
        <div class="tv-price">640 ₺</div>
        <p>2'li el yapımı fincan, bulaşık makinesine uygun.</p>
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn-ghost" style="margin-top:14px;">Sipariş Ver →</a>
      </div>
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/editorial-grid.webp" alt="Doğal Keten Masa Örtüsü">
        <h3>Ham Keten Runner</h3>
        <div class="tv-price">780 ₺</div>
        <p>%100 yerli keten, 45×160 cm doğal taş rengi.</p>
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn-ghost" style="margin-top:14px;">Sipariş Ver →</a>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="kargo">
  <div class="tv-wrap tv-grid-3">
    <div class="tv-card"><h3>📦 Kırılmaz Paketleme</h3><p>Özel korumalı kutu ile Türkiye'nin her yerine güvenli teslimat.</p></div>
    <div class="tv-card"><h3>🚚 24 Saatte Kargo</h3><p>Stoktaki ürünlerde ertesi iş günü kargoya teslim.</p></div>
    <div class="tv-card"><h3>↺ 14 Gün Kolay İade</h3><p>Koşulsuz değişim ve iade güvencesi.</p></div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Toprak Seramik Atölyesi</span>
    <span>Instagram · WhatsApp · Kargo Bilgisi</span>
  </div>
</footer>`,
  },
  {
    id: 'link-in-bio',
    name: 'Link-in-Bio & İçerik Üreticisi',
    tag: 'Sosyal / Profil',
    desc: 'Yuvarlak portre fotoğrafı, sosyal link kartları ve reklamsız kişisel profil merkezi.',
    defaultRemix: 'midnight-brass',
    html: `<section class="tv-hero">
  <div class="tv-wrap" style="max-width:560px;text-align:center;">
    <img class="tv-avatar" src="assets/images/templates/cv-portrait.webp" alt="Profil fotoğrafı" style="margin:0 auto 16px;">
    <span class="tv-eyebrow">@DENİZKAYA · TASARIM &amp; TEKNOLOJİ</span>
    <h1 class="tv-h1" style="font-size:2rem;">Deniz Kaya</h1>
    <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Haftalık tasarım rehberleri, YouTube videoları, dijital şablonlar ve birebir danışmanlık bağlantılarım.</p>

    <div style="display:flex;flex-direction:column;gap:12px;margin-top:24px;">
      <a href="https://youtube.com" target="_blank" rel="noopener" class="tv-btn" style="width:100%;">▶ YouTube Kanalım — Yeni Video Yayında</a>
      <a href="https://web.haking.tr/" target="_blank" rel="noopener" class="tv-btn-ghost" style="width:100%;">🎨 Ücretsiz Web Şablonlarım</a>
      <a href="https://instagram.com" target="_blank" rel="noopener" class="tv-btn-ghost" style="width:100%;">📷 Instagram · Günlük Tasarım Notları</a>
      <a href="https://linkedin.com" target="_blank" rel="noopener" class="tv-btn-ghost" style="width:100%;">💼 LinkedIn · İş Birliği &amp; Danışmanlık</a>
      <a href="mailto:merhaba@denizkaya.com" class="tv-btn-ghost" style="width:100%;">✉ E-posta: merhaba@denizkaya.com</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap" style="text-align:center;">
    <span>© 2026 Deniz Kaya · Reklamsız profil sayfası (TUVAL)</span>
  </div>
</footer>`,
  },
  {
    id: 'klinik-danismanlik',
    name: 'Klinik, Doktor & Uzman Randevu',
    tag: 'Sağlık / Danışmanlık',
    desc: 'Uzman doktor, psikolog, diyetisyen ve avukatlar için güven veren randevu & hizmet sitesi.',
    defaultRemix: 'mediterranean-olive',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">UZM. DR. SELİN ARSLAN</a>
    <nav class="tv-links">
      <a href="#uzmanlik">Uzmanlıklar</a>
      <a href="#sss">Sık Sorulanlar</a>
      <a href="#randevu" class="tv-btn">Randevu Al</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">NİŞANTAŞI KLİNİK · YÜZ YÜZE &amp; ONLİNE</span>
      <h1 class="tv-h1">Bilimsel yaklaşım, kişiye özel tedavi ve sakin bir klinik deneyimi.</h1>
      <p class="tv-lead">12 yıllık klinik tecrübemizle modern tanı yöntemlerini şeffaf iletişimle birleştiriyoruz. İlk ön görüşme ve randevu için doğrudan ulaşın.</p>
      <div class="tv-actions">
        <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp Randevu →</a>
        <a href="tel:+902120000000" class="tv-btn-ghost">0212 000 00 00</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/editorial-grid.webp" alt="Modern klinik çalışma ve danışmanlık ortamı">
    </div>
  </div>
</section>

<section class="tv-sec" id="uzmanlik">
  <div class="tv-wrap">
    <h2 class="tv-h2">Hizmet &amp; Uzmanlık Alanları</h2>
    <div class="tv-grid-3">
      <div class="tv-card"><h3>Bireysel Değerlendirme</h3><p>Kapsamlı ilk muayene ve kişiye özel takip planı oluşturma.</p></div>
      <div class="tv-card"><h3>Online Danışmanlık</h3><p>Yurt içi ve yurt dışından görüntülü görüşme ile düzenli takip.</p></div>
      <div class="tv-card"><h3>Koruyucu Programlar</h3><p>Sürdürülebilir yaşam alışkanlıkları ve dönemsel kontroller.</p></div>
    </div>
  </div>
</section>

<section class="tv-sec" id="sss">
  <div class="tv-wrap">
    <h2 class="tv-h2">Danışanların En Çok Sordukları</h2>
    <div class="tv-grid-2">
      <details class="tv-card" open><summary style="font-weight:700;cursor:pointer;">İlk görüşme ne kadar sürer?</summary><p style="margin-top:8px;">İlk değerlendirme ortalama 45–50 dakika sürer ve detaylı yol haritası paylaşılır.</p></details>
      <details class="tv-card"><summary style="font-weight:700;cursor:pointer;">Online randevu alabilir miyim?</summary><p style="margin-top:8px;">Evet, WhatsApp veya telefon üzerinden uygun gün ve saati 1 dakikada netleştirebilirsiniz.</p></details>
    </div>
  </div>
</section>

<section class="tv-sec" id="randevu">
  <div class="tv-wrap">
    <div class="tv-cta-box">
      <h2 class="tv-h2">Randevunuzu Hemen Oluşturun</h2>
      <p class="tv-lead" style="margin-left:auto;margin-right:auto;">Hafta içi 09:00 – 18:30 · Cumartesi 10:00 – 15:00</p>
      <a href="https://wa.me/905550000000" target="_blank" rel="noopener" class="tv-btn">WhatsApp ile Randevu Al →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Uzm. Dr. Selin Arslan Kliniği</span>
    <span>Nişantaşı, İstanbul</span>
  </div>
</footer>`,
  },
  {
    id: 'mimarlik-emlak',
    name: 'Mimarlık & Emlak Portföyü',
    tag: 'Mimarlık / Gayrimenkul',
    desc: 'Büyük mimari görseller, proje metrekare kartları ve keşif/danışmanlık talep formu.',
    defaultRemix: 'monochrome-ink',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">FORM MİMARLIK</a>
    <nav class="tv-links">
      <a href="#projeler">Projeler</a>
      <a href="#surec">Süreç</a>
      <a href="#iletisim" class="tv-btn">Keşif Talep Et</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap">
    <span class="tv-eyebrow">MİMARİ TASARIM &amp; İÇ MEKÂN · İSTANBUL / BODRUM</span>
    <h1 class="tv-h1">Doğal ışık, yalın malzeme ve zamansız yaşam alanları.</h1>
    <p class="tv-lead">Konut, butik otel ve ticari mekânlar için konsept tasarımdan anahtar teslim uygulamaya uçtan uca mimarlık hizmeti.</p>
    <div style="margin-top:24px;">
      <img class="tv-photo" src="assets/images/templates/agency-studio.webp" alt="Minimalist mimarlık stüdyosu ve maketler" style="max-height:420px;">
    </div>
  </div>
</section>

<section class="tv-sec" id="projeler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Tamamlanan Projeler</h2>
    <div class="tv-grid-2">
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/boutique-product.webp" alt="Urla Taş Ev iç mekân detayı">
        <h3>Urla Taş Ev · 280 m²</h3>
        <p>Doğal traverten, meşe doğrama ve pasif havalandırmalı çağdaş konut projesi.</p>
      </div>
      <div class="tv-card">
        <img class="tv-card-img" src="assets/images/templates/cafe-artisan.webp" alt="Moda Konsept Kafe iç mimari">
        <h3>Moda Konsept Kafe · 145 m²</h3>
        <p>Ham ahşap tezgâh, akustik tavan ve sıcak gün ışığı odaklı ticari mekân tasarımı.</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="iletisim">
  <div class="tv-wrap" style="max-width:640px;">
    <div class="tv-card">
      <h2 class="tv-h2">Projeniz İçin Ön Görüşme</h2>
      <form onsubmit="event.preventDefault();alert('Talebiniz alındı!');">
        <input class="tv-input" type="text" placeholder="Adınız Soyadınız" required>
        <input class="tv-input" type="email" placeholder="E-posta veya Telefon" required>
        <textarea class="tv-input" rows="3" placeholder="Proje konumu, metrekare ve beklentiniz..."></textarea>
        <button type="submit" class="tv-btn" style="width:100%;">Keşif Talebi Gönder →</button>
      </form>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Form Mimarlık Ltd.</span>
    <span>İstanbul · Bodrum</span>
  </div>
</footer>`,
  },
  {
    id: 'etkinlik-lansman',
    name: 'Etkinlik, Konferans & Workshop',
    tag: 'Etkinlik / Zirve',
    desc: 'Konuşmacı portreleri, gün içi program akışı ve erken kayıt bilet kartları.',
    defaultRemix: 'studio-vermilion',
    html: `<header class="tv-nav">
      <div class="tv-wrap tv-nav-in">
        <a class="tv-logo" href="#ust">TASARIM ZİRVESİ '26</a>
        <nav class="tv-links">
          <a href="#program">Program</a>
          <a href="#konusmacilar">Konuşmacılar</a>
          <a href="#biletler" class="tv-btn">Bilet Al</a>
        </nav>
      </div>
</header>

  <section class="tv-hero" id="ust">
    <div class="tv-wrap tv-hero-split">
      <div>
        <span class="tv-eyebrow">14 KASIM 2026 · İSTANBUL KONGRE MERKEZİ</span>
        <h1 class="tv-h1">Türkiye'nin en kapsamlı web tasarım ve ürün mühendisliği buluşması.</h1>
        <p class="tv-lead">1 tam gün, 12 konuşmacı, 4 uygulamalı atölye ve 800+ geliştirici &amp; tasarımcı ile gerçek network.</p>
        <div class="tv-actions">
          <a href="#biletler" class="tv-btn">Erken Kayıt Bileti Al →</a>
          <a href="#program" class="tv-btn-ghost">Programı İncele</a>
        </div>
      </div>
      <div>
        <img class="tv-photo" src="assets/images/templates/workspace-laptop.webp" alt="Tasarım Zirvesi sahne ve atölye görseli">
      </div>
    </div>
</section>

<section class="tv-sec" id="konusmacilar">
  <div class="tv-wrap">
    <h2 class="tv-h2">Öne Çıkan Konuşmacılar</h2>
    <div class="tv-grid-3">
      <div class="tv-card" style="text-align:center;">
        <img class="tv-avatar" src="assets/images/templates/cv-portrait.webp" alt="Konuşmacı portresi" style="margin:0 auto 12px;">
        <h3>Kerem Demir</h3>
        <p>Tasarım Sistemleri Lideri · "Ölçeklenebilir Arayüzler"</p>
      </div>
      <div class="tv-card" style="text-align:center;">
        <img class="tv-avatar" src="assets/images/templates/cv-portrait.webp" alt="Konuşmacı portresi" style="margin:0 auto 12px;">
        <h3>Mert Karahan</h3>
        <p>Baş Mühendis · "Sıfır Gecikmeli Web Performansı"</p>
      </div>
      <div class="tv-card" style="text-align:center;">
        <img class="tv-avatar" src="assets/images/templates/cv-portrait.webp" alt="Konuşmacı portresi" style="margin:0 auto 12px;">
        <h3>Caner Aydın</h3>
        <p>Kurucu · "Bağımsız Yazılım Ürünlerini Büyütmek"</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="program">
  <div class="tv-wrap tv-grid-2">
    <div class="tv-card"><h3>09:30 · Açılış &amp; Keynote</h3><p>2026'da modern web mimarisi ve yeni nesil araçlar.</p></div>
    <div class="tv-card"><h3>13:30 · Canlı Tasarım Atölyesi</h3><p>30 dakikada kodsuz prototipten canlı ürüne geçiş.</p></div>
  </div>
</section>

<section class="tv-sec" id="biletler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Bilet Seçenekleri</h2>
    <div class="tv-grid-2">
      <div class="tv-card"><h3>Öğrenci &amp; Erken Kayıt</h3><div class="tv-price">₺450</div><p>Tüm oturumlara giriş, kahve ikramı ve dijital sertifika.</p><a href="mailto:kayit@zirve.com" class="tv-btn-ghost" style="margin-top:14px;">Kayıt Ol</a></div>
      <div class="tv-card" style="border-color:var(--tv-accent);"><h3>Pro + Atölye Bileti</h3><div class="tv-price">₺950</div><p>Tüm oturumlar + uygulamalı atölyeler + konuşmacı yemeği.</p><a href="mailto:kayit@zirve.com" class="tv-btn" style="margin-top:14px;">Hemen Al →</a></div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Tasarım Zirvesi</span>
    <span>Sponsorluk &amp; İletişim</span>
  </div>
</footer>`,
  },
{
  id: 'kurs-egitim',
    name: 'Online Kurs & Dijital Ürün',
      tag: 'Eğitim / Kurs',
        desc: 'Eğitmen portresi, müfredat akordeonu, öğrenci yorumları ve kayıt satış sayfası.',
          defaultRemix: 'artisan-espresso',
            html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">AKADEMİ PRO</a>
    <nav class="tv-links">
      <a href="#mufredat">Müfredat</a>
      <a href="#egitmen">Eğitmen</a>
      <a href="#kayit" class="tv-btn">Kursa Katıl</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap tv-hero-split">
    <div>
      <span class="tv-eyebrow">42 VİDEO DERS · ÖMÜR BOYU ERİŞİM</span>
      <h1 class="tv-h1">Sıfırdan Modern Web Tasarımı ve Freelance Gelir Rehberi.</h1>
      <p class="tv-lead">Gerçek müşteri projeleri üzerinden adım adım arayüz tasarımı, hızlı yayına alma ve portföy oluşturma eğitimi.</p>
      <div class="tv-actions">
        <a href="#kayit" class="tv-btn">Hemen Kayıt Ol (₺690) →</a>
        <a href="#mufredat" class="tv-btn-ghost">Müfredatı Gör</a>
      </div>
    </div>
    <div>
      <img class="tv-photo" src="assets/images/templates/agency-studio.webp" alt="Online eğitim çalışma masası">
    </div>
  </div>
</section>

<section class="tv-sec" id="mufredat">
  <div class="tv-wrap">
    <h2 class="tv-h2">Eğitim Müfredatı</h2>
    <div style="display:flex;flex-direction:column;gap:10px;">
      <details class="tv-card" open><summary style="font-weight:700;cursor:pointer;">Bölüm 1: Renk Sistemleri, Tipografi ve Grid Mimarisi (8 Ders)</summary><p style="margin-top:8px;">AI şablon görünümünden uzak, özgün marka kimliği ve okunaklı düzen kurma temelleri.</p></details>
      <details class="tv-card"><summary style="font-weight:700;cursor:pointer;">Bölüm 2: Gerçek 3 Müşteri Projesi Uygulaması (18 Ders)</summary><p style="margin-top:8px;">Kafe, kişisel CV ve SaaS ürün sitelerini sıfırdan yayına alma.</p></details>
      <details class="tv-card"><summary style="font-weight:700;cursor:pointer;">Bölüm 3: Ücretsiz Hosting, Google SEO &amp; Müşteri Bulma (16 Ders)</summary><p style="margin-top:8px;">Cloudflare Pages, Search Console kurulumu ve fiyatlandırma stratejileri.</p></details>
    </div>
  </div>
</section>

<section class="tv-sec" id="egitmen">
  <div class="tv-wrap tv-grid-2" style="align-items:center;">
    <div style="text-align:center;">
      <img class="tv-avatar-lg" src="assets/images/templates/cv-portrait.webp" alt="Eğitmen portre fotoğrafı">
    </div>
    <div class="tv-card" id="kayit">
      <span class="tv-eyebrow">EĞİTMEN</span>
      <h3>Burak Yalçın · 10+ Yıl Ürün Tasarımı</h3>
      <p style="margin-bottom:14px;">3.500+ öğrencinin ilk web projesini yayınlamasına rehberlik ettim. Tek seferlik ödeme ile tüm güncellemelere ömür boyu erişirsin.</p>
      <div class="tv-price">₺690 <span style="font-size:0.85rem;color:var(--tv-muted);font-weight:500;">(Tek seferlik)</span></div>
      <a href="mailto:akademi@ornek.com" class="tv-btn" style="width:100%;text-align:center;">Eğitime Hemen Başla →</a>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Akademi Pro · 14 Gün İade Garantisi</span>
    <span>Destek · SSS</span>
  </div>
</footer>`,
  },
];
