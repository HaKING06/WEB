// 10 Human-Crafted Brand Style Remix Systems (Zero AI Neon/Purple) + 6 Full-Page No-Code Website Templates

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
body { margin: 0; background-color: ${v.bg}; color: ${v.ink}; font-family: ${r.font}; line-height: 1.6; }
a { color: inherit; text-decoration: none; }
.tv-wrap { max-width: 1040px; margin: 0 auto; padding-left: 24px; padding-right: 24px; }
.tv-nav { border-bottom-width: 1px; border-bottom-style: solid; border-bottom-color: ${v.border}; background-color: ${v.surface}; padding-top: 15px; padding-bottom: 15px; }
.tv-nav-in { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.tv-logo { font-weight: 800; font-size: 1.12rem; letter-spacing: -0.02em; color: ${v.ink}; }
.tv-links { display: flex; gap: 20px; align-items: center; font-size: 0.9rem; color: ${v.muted}; }
.tv-btn { display: inline-block; padding-top: 11px; padding-bottom: 11px; padding-left: 22px; padding-right: 22px; border-radius: ${v.radius}; background-color: ${v.accent}; color: ${v.accentInk}; font-weight: 700; font-size: 0.92rem; border-width: 0; cursor: pointer; }
.tv-btn-ghost { display: inline-block; padding-top: 10px; padding-bottom: 10px; padding-left: 21px; padding-right: 21px; border-radius: ${v.radius}; background-color: ${v.surface}; color: ${v.ink}; font-weight: 700; font-size: 0.92rem; border-width: 1px; border-style: solid; border-color: ${v.border}; cursor: pointer; }
.tv-sec { padding-top: 40px; padding-bottom: 44px; }
.tv-hero { padding-top: 52px; padding-bottom: 42px; }
.tv-eyebrow { display: inline-block; padding-top: 4px; padding-bottom: 4px; padding-left: 12px; padding-right: 12px; border-radius: 99px; border-width: 1px; border-style: solid; border-color: ${v.border}; background-color: ${v.surface}; font-size: 0.76rem; font-weight: 700; color: ${v.accent}; margin-bottom: 14px; }
.tv-h1 { margin-top: 0; margin-bottom: 14px; font-size: 2.65rem; line-height: 1.12; letter-spacing: -0.03em; color: ${v.ink}; }
.tv-h2 { margin-top: 0; margin-bottom: 10px; font-size: 1.75rem; line-height: 1.2; letter-spacing: -0.02em; color: ${v.ink}; }
.tv-lead { margin-top: 0; margin-bottom: 22px; color: ${v.muted}; font-size: 1.02rem; max-width: 58ch; }
.tv-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.tv-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.tv-card { padding-top: 22px; padding-bottom: 22px; padding-left: 22px; padding-right: 22px; border-radius: ${v.radius}; background-color: ${v.surface}; border-width: 1px; border-style: solid; border-color: ${v.border}; color: ${v.ink}; }
.tv-card h3 { margin-top: 0; margin-bottom: 8px; font-size: 1.05rem; color: ${v.ink}; }
.tv-card p { margin-top: 0; margin-bottom: 0; color: ${v.muted}; font-size: 0.9rem; }
.tv-price { font-size: 1.85rem; font-weight: 800; margin-top: 10px; margin-bottom: 10px; color: ${v.accent}; }
.tv-list { padding-left: 18px; margin-top: 10px; margin-bottom: 18px; color: ${v.muted}; font-size: 0.9rem; }
.tv-cta-box { padding-top: 38px; padding-bottom: 38px; padding-left: 28px; padding-right: 28px; border-radius: ${v.radius}; background-color: ${v.surface}; border-width: 1px; border-style: solid; border-color: ${v.border}; text-align: center; }
.tv-footer { border-top-width: 1px; border-top-style: solid; border-top-color: ${v.border}; padding-top: 24px; padding-bottom: 24px; font-size: 0.85rem; color: ${v.muted}; }
.tv-input { width: 100%; padding-top: 10px; padding-bottom: 10px; padding-left: 14px; padding-right: 14px; border-radius: ${v.radius}; border-width: 1px; border-style: solid; border-color: ${v.border}; background-color: ${v.bg}; color: ${v.ink}; font-size: 0.92rem; margin-bottom: 12px; }
@media (max-width: 768px) {
  .tv-grid-3, .tv-grid-2 { grid-template-columns: 1fr; }
  .tv-h1 { font-size: 1.95rem; }
  .tv-hero { padding-top: 36px; padding-bottom: 30px; }
  .tv-sec { padding-top: 32px; padding-bottom: 32px; }
}`;
}

export const VISUAL_TEMPLATES = [
  {
    id: 'ajans-portfoy',
    name: 'Modern Ajans & Portföy',
    tag: 'Kurumsal / Portföy',
    desc: 'Üst menü, çarpıcı başlık, 3 hizmet kartı, seçilmiş işler, iletişim CTA ve alt bilgi.',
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
  <div class="tv-wrap">
    <span class="tv-eyebrow">İSTANBUL · BAĞIMSIZ TASARIM STÜDYOSU</span>
    <h1 class="tv-h1">Markanız için kalıcı, hızlı ve ölçülebilir web deneyimleri tasarlıyoruz.</h1>
    <p class="tv-lead">Herhangi bir metne çift tıklayarak doğrudan değiştirin. Soldan yeni bloklar sürükleyip bırakın veya Marka Stili Remix ile renkleri tek tıkla yenileyin.</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap;">
      <a href="#iletisim" class="tv-btn">Proje Başlat →</a>
      <a href="#projeler" class="tv-btn-ghost">İşlerimizi İncele</a>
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
        <span class="tv-eyebrow">FİNTECH · WEB UYGULAMASI</span>
        <h3>Vega Ödeme Paneli</h3>
        <p>KOBİ'ler için anlık nakit akışı ve fatura takibi sunan sade masaüstü/mobil arayüz.</p>
      </div>
      <div class="tv-card">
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
      <a href="mailto:merhaba@ornek.com" class="tv-btn">merhaba@ornek.com →</a>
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
    id: 'kafe-restoran',
    name: 'Zanaat Kafe & Restoran',
    tag: 'Yeme-İçme / İşletme',
    desc: 'Kahve/restoran işletmeleri için menü, fiyat listesi, adres ve masa rezervasyonu sitesi.',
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
  <div class="tv-wrap">
    <span class="tv-eyebrow">KADIKÖY · NİTELİKLİ KAHVE &amp; EKŞİ MAYA</span>
    <h1 class="tv-h1">Her sabah taze kavrulmuş çekirdekler ve taş fırın lezzetleri.</h1>
    <p class="tv-lead">Mevsimlik malzemeler, günlük ekşi maya ekmekler ve sakin çalışma ortamıyla şehrin kalbinde küçük bir mola.</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap;">
      <a href="#menu" class="tv-btn">Günün Menüsü</a>
      <a href="#saatler" class="tv-btn-ghost">Yol Tarifi Al</a>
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
        <p>Tereyağlı, 48 saat soğuk fermantasyonla her sabah 08:00'de sıcak çıkar.</p>
      </div>
      <div class="tv-card">
        <h3>Avokadolu Sourdough Tost</h3>
        <div class="tv-price">260 ₺</div>
        <p>Poşe yumurta, limon kabuğu, çörek otu ve ev yapımı baharatlı zeytinyağı.</p>
      </div>
    </div>
  </div>
</section>

<section class="tv-sec" id="saatler">
  <div class="tv-wrap tv-grid-2">
    <div class="tv-card">
      <h3>Çalışma Saatleri</h3>
      <p>Hafta içi: 08:00 – 22:00<br>Hafta sonu: 09:00 – 23:00</p>
    </div>
    <div class="tv-card" id="rezervasyon">
      <h3>Konum &amp; İletişim</h3>
      <p>Moda Caddesi No: 42, Kadıköy / İstanbul<br>Tel: 0216 000 00 00</p>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in">
    <span>© 2026 Kavurma &amp; Fırın</span>
    <span>Instagram · Harita · Menü</span>
  </div>
</footer>`,
  },
  {
    id: 'saas-urun',
    name: 'SaaS Uygulama & Fiyatlandırma',
    tag: 'Teknoloji / Girişim',
    desc: 'Yazılım ürünleri için hero, istatistikler, 3 paketli fiyatlandırma ve SSS sayfası.',
    defaultRemix: 'matte-graphite',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">METRİK.IO</a>
    <nav class="tv-links">
      <a href="#ozellikler">Özellikler</a>
      <a href="#fiyatlar">Fiyatlar</a>
      <a href="#fiyatlar" class="tv-btn">Ücretsiz Dene</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap">
    <span class="tv-eyebrow">YENİ SÜRÜM 2.0 · EKİP ANALİTİĞİ</span>
    <h1 class="tv-h1">Tüm ürün metriklerinizi tek sade ekranda izleyin.</h1>
    <p class="tv-lead">Karmaşık panolarla vakit kaybetmeyin. 2 dakikalık kurulumla anlık trafik, gelir ve hata alarmlarını takip edin.</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap;">
      <a href="#fiyatlar" class="tv-btn">14 Gün Ücretsiz Başla</a>
      <a href="#ozellikler" class="tv-btn-ghost">Nasıl Çalışır?</a>
    </div>
  </div>
</section>

<section class="tv-sec" id="ozellikler">
  <div class="tv-wrap tv-grid-3">
    <div class="tv-card"><h3>99.98% Kesintisiz</h3><p>Küresel uç sunucularla milisaniye seviyesinde veri toplama.</p></div>
    <div class="tv-card"><h3>Çerezsiz Gizlilik</h3><p>KVKK ve GDPR uyumlu, ziyaretçileri takip etmeyen analitik.</p></div>
    <div class="tv-card"><h3>Anlık Slack Uyarısı</h3><p>Hata oranları yükseldiğinde ekibinize saniyeler içinde bildirim.</p></div>
  </div>
</section>

<section class="tv-sec" id="fiyatlar">
  <div class="tv-wrap">
    <h2 class="tv-h2">Şeffaf Fiyatlandırma</h2>
    <div class="tv-grid-3">
      <div class="tv-card">
        <h3>Başlangıç</h3>
        <div class="tv-price">₺0 / ay</div>
        <ul class="tv-list"><li>10.000 aylık olay</li><li>1 ekip üyesi</li><li>7 gün veri saklama</li></ul>
        <a href="#ust" class="tv-btn-ghost" style="width:100%;text-align:center;">Başla</a>
      </div>
      <div class="tv-card" style="border-color:var(--tv-accent);">
        <h3>Profesyonel</h3>
        <div class="tv-price">₺490 / ay</div>
        <ul class="tv-list"><li>500.000 aylık olay</li><li>5 ekip üyesi</li><li>1 yıl veri saklama</li></ul>
        <a href="#ust" class="tv-btn" style="width:100%;text-align:center;">Hemen Seç</a>
      </div>
      <div class="tv-card">
        <h3>Kurumsal</h3>
        <div class="tv-price">Özel</div>
        <ul class="tv-list"><li>Sınırsız trafik</li><li>SLA &amp; özel destek</li><li>Yerinde kurulum</li></ul>
        <a href="#ust" class="tv-btn-ghost" style="width:100%;text-align:center;">İletişime Geç</a>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in"><span>© 2026 Metrik.io</span><span>Gizlilik · Koşullar</span></div>
</footer>`,
  },
  {
    id: 'kisisel-cv',
    name: 'Kişisel CV & Freelancer',
    tag: 'Kişisel / Özgeçmiş',
    desc: 'Yazılımcılar, tasarımcılar ve öğrenciler için şık tek sayfalık dijital özgeçmiş.',
    defaultRemix: 'nordic-forest',
    html: `<section class="tv-hero">
  <div class="tv-wrap">
    <span class="tv-eyebrow">AÇIK POZİSYONLARA UYGUN · UZAKTAN / HİBRİT</span>
    <h1 class="tv-h1">Merhaba, ben Deniz Kaya — Ürün Tasarımcısı &amp; Frontend Geliştirici.</h1>
    <p class="tv-lead">Kullanıcı dostu web arayüzleri, tasarım sistemleri ve yüksek performanslı internet siteleri geliştiriyorum.</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap;">
      <a href="mailto:deniz@ornek.com" class="tv-btn">E-posta Gönder</a>
      <a href="#deneyim" class="tv-btn-ghost">Deneyim &amp; Yetenekler</a>
    </div>
  </div>
</section>

<section class="tv-sec" id="deneyim">
  <div class="tv-wrap tv-grid-2">
    <div class="tv-card">
      <h3>Deneyim</h3>
      <ul class="tv-list">
        <li><strong>Kıdemli UI Geliştirici — Nova Tech (2024–2026)</strong><br>Tasarım sistemi ve 12 ürün arayüzü yenilemesi.</li>
        <li><strong>Frontend Geliştirici — Stüdyo 42 (2022–2024)</strong><br>Kurumsal e-ticaret ve SaaS panelleri.</li>
      </ul>
    </div>
    <div class="tv-card">
      <h3>Yetenekler &amp; Araçlar</h3>
      <ul class="tv-list">
        <li>HTML5, Modern CSS Grid/Flexbox, JavaScript, React</li>
        <li>Figma, Tasarım Tokenları, Erişilebilirlik (WCAG 2.1)</li>
        <li>SEO, Performans Optimizasyonu, Git &amp; Cloudflare</li>
      </ul>
    </div>
  </div>
</section>

<footer class="tv-footer">
  <div class="tv-wrap tv-nav-in"><span>Deniz Kaya · 2026</span><span>GitHub · LinkedIn · İletişim</span></div>
</footer>`,
  },
  {
    id: 'butik-magaza',
    name: 'Butik E-Ticaret Vitrini',
    tag: 'E-Ticaret / Ürün',
    desc: 'El yapımı ürünler, giyim veya dijital ürünler için sade katalog ve sipariş vitrini.',
    defaultRemix: 'bauhaus-ochre',
    html: `<header class="tv-nav">
  <div class="tv-wrap tv-nav-in">
    <a class="tv-logo" href="#ust">ATÖLYE SERAMİK</a>
    <nav class="tv-links">
      <a href="#urunler">Koleksiyon</a>
      <a href="#hakkimizda">Hikâyemiz</a>
      <a href="#urunler" class="tv-btn">Sipariş Ver</a>
    </nav>
  </div>
</header>

<section class="tv-hero" id="ust">
  <div class="tv-wrap">
    <span class="tv-eyebrow">EL YAPIMI · SINIRLI KOLEKSİYON</span>
    <h1 class="tv-h1">Zamansız formlar, doğal kil ve günlük kullanım için el işçiliği.</h1>
    <p class="tv-lead">Her parça atölyemizde tek tek şekillendirilir ve 1220°C'de fırınlanır. Türkiye içi ücretsiz kargo.</p>
    <a href="#urunler" class="tv-btn">Koleksiyonu Keşfet →</a>
  </div>
</section>

<section class="tv-sec" id="urunler">
  <div class="tv-wrap">
    <h2 class="tv-h2">Çok Satan Parçalar</h2>
    <div class="tv-grid-3">
      <div class="tv-card">
        <span class="tv-eyebrow">STOKTA</span>
        <h3>Mat Kum Espresso Fincanı</h3>
        <div class="tv-price">480 ₺</div>
        <p>120 ml kapasite, bulaşık makinesine uygun mat sırlı yüzey.</p>
      </div>
      <div class="tv-card">
        <span class="tv-eyebrow">YENİ</span>
        <h3>V60 Seramik Dripper</h3>
        <div class="tv-price">890 ₺</div>
        <p>Isıyı koruyan kalın cidarlı el yapımı kahve demleyici.</p>
      </div>
      <div class="tv-card">
        <span class="tv-eyebrow">SET</span>
        <h3>2'li Kahvaltı Tabağı Seti</h3>
        <div class="tv-price">1.150 ₺</div>
        <p>22 cm çap, doğal benekli taş kili dokusu.</p>
      </div>
    </div>
  </div>
</section>

<footer class="tv-footer" id="hakkimizda">
  <div class="tv-wrap tv-nav-in"><span>© 2026 Atölye Seramik</span><span>WhatsApp Sipariş · Kargo &amp; İade</span></div>
</footer>`,
  },
  {
    id: 'link-in-bio',
    name: 'Link-in-Bio Profil Merkezi',
    tag: 'Sosyal Medya / Mobil',
    desc: 'Instagram, YouTube ve X biyografiniz için reklamsız, tamamen size ait bağlantı sayfası.',
    defaultRemix: 'studio-vermilion',
    html: `<section class="tv-sec" style="min-height:100vh;display:flex;align-items:center;">
  <div class="tv-wrap" style="max-width:480px;width:100%;">
    <div class="tv-card" style="text-align:center;">
      <span class="tv-eyebrow">@KULLANICIADINIZ</span>
      <h1 class="tv-h2" style="margin-top:6px;">Adınız Soyadınız</h1>
      <p style="margin-bottom:22px;">İçerik üretici, geliştirici ve tasarımcı. Tüm projelerime ve bağlantılarıma buradan ulaşın.</p>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <a href="#" class="tv-btn" style="width:100%;">🌐 Kişisel Web Sitem</a>
        <a href="#" class="tv-btn-ghost" style="width:100%;">🎬 Son YouTube Videom</a>
        <a href="#" class="tv-btn-ghost" style="width:100%;">💻 GitHub Projelerim</a>
        <a href="#" class="tv-btn-ghost" style="width:100%;">📩 İş Birliği &amp; İletişim</a>
      </div>
    </div>
  </div>
</section>`,
  },
];
