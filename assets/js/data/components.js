// 12 ready-to-insert zero-dependency UI components

export const COMPONENT_CATS = [
  { id: 'all', label: 'Tümü (12)' },
  { id: 'Düzen', label: 'Düzen & Hero' },
  { id: 'Kartlar', label: 'Kartlar' },
  { id: 'Etkileşim', label: 'Etkileşim' },
  { id: 'Form & Durum', label: 'Form & Durum' },
];

export const UI_COMPONENTS = [
  {
    id: 'navbar-glass',
    name: 'Yapışkan Cam Navigasyon',
    category: 'Düzen',
    desc: 'Backdrop-blur efektli, mobil uyumlu sade üst gezinme çubuğu.',
    html: `<nav class="hk-nav">
  <strong>Marka</strong>
  <div class="hk-nav-links"><a href="#">Özellikler</a><a href="#">Fiyatlar</a><a class="hk-cta" href="#">Başla</a></div>
</nav>`,
    css: `.hk-nav{position:sticky;top:0;display:flex;align-items:center;justify-content:space-between;padding:14px 22px;background:rgba(15,23,42,.82);backdrop-filter:blur(12px);border-bottom:1px solid rgba(148,184,218,.18);color:#f8fafc}
.hk-nav-links{display:flex;gap:14px;align-items:center}.hk-nav-links a{color:#cbd5e1;text-decoration:none;font-size:14px}
.hk-cta{padding:7px 14px;border-radius:8px;background:#22d3ee;color:#04131c!important;font-weight:700}`,
  },
  {
    id: 'hero-split',
    name: '2 Sütunlu Modern Hero',
    category: 'Düzen',
    desc: 'Başlık, aksiyon düğmeleri ve sağ kart alanı içeren giriş bölümü.',
    html: `<section class="hk-hero">
  <div><span class="hk-eyebrow">YENİ SÜRÜM</span><h1>Daha hızlı modern arayüzler üret.</h1><p>Sıfır bağımlılıklı temiz HTML ve CSS bileşenleriyle dakikalar içinde prototip çıkar.</p><button class="hk-btn">Hemen Dene →</button></div>
  <div class="hk-hero-card">Canlı Önizleme Alanı</div>
</section>`,
    css: `.hk-hero{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px;align-items:center;padding:36px 24px;color:#f8fafc}
.hk-eyebrow{font-size:11px;font-weight:700;letter-spacing:.12em;color:#22d3ee}.hk-hero h1{font-size:2rem;margin:8px 0 12px}.hk-hero p{color:#94a3b8;line-height:1.6;margin-bottom:16px}
.hk-btn{padding:11px 18px;border:0;border-radius:10px;background:#10b981;color:#04131c;font-weight:700;cursor:pointer}
.hk-hero-card{min-height:180px;display:grid;place-items:center;border-radius:16px;background:rgba(34,211,238,.1);border:1px solid rgba(34,211,238,.35);font-weight:700}`,
  },
  {
    id: 'bento-stats',
    name: '4lü KPI İstatistik Şeridi',
    category: 'Kartlar',
    desc: 'Ürün metriklerini yüksek kontrastlı grid içinde sergiler.',
    html: `<div class="hk-stats">
  <div class="hk-stat"><span>99.9%</span><small>Erişilebilirlik</small></div>
  <div class="hk-stat"><span>12 ms</span><small>Ortalama Yanıt</small></div>
  <div class="hk-stat"><span>0 KB</span><small>Harici Framework</small></div>
  <div class="hk-stat"><span>MIT</span><small>Açık Kaynak</small></div>
</div>`,
    css: `.hk-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin:16px 0}
.hk-stat{padding:16px;border-radius:12px;background:#131c27;border:1px solid rgba(148,184,218,.18);color:#f8fafc}
.hk-stat span{display:block;font-size:1.6rem;font-weight:800;color:#38bdf8}.hk-stat small{color:#94a3b8;font-size:12px}`,
  },
  {
    id: 'feature-card',
    name: 'Vurgulu Özellik Kartı',
    category: 'Kartlar',
    desc: 'Hover geçişli ve üst şeritli ürün özellik kartı.',
    html: `<article class="hk-fcard">
  <span class="hk-ftag">PERFORMANS</span>
  <h3>Anlık Edge Önbellekleme</h3>
  <p>Küresel kenar düğümlerinden statik varlıkları milisaniyeler içinde teslim eder.</p>
</article>`,
    css: `.hk-fcard{padding:22px;border-radius:14px;background:#111924;border:1px solid rgba(148,184,218,.16);border-top:3px solid #22d3ee;color:#f8fafc;transition:transform .16s ease}
.hk-fcard:hover{transform:translateY(-3px)}.hk-ftag{font-size:11px;font-weight:700;color:#22d3ee;letter-spacing:.08em}
.hk-fcard h3{margin:8px 0 6px}.hk-fcard p{color:#94a3b8;font-size:14px;line-height:1.55}`,
  },
  {
    id: 'accordion-faq',
    name: 'Saf HTML Akordeon (SSS)',
    category: 'Etkileşim',
    desc: 'JavaScript gerektirmeyen erişilebilir details/summary akordeonu.',
    html: `<div class="hk-faq">
  <details open><summary>Kodlarım sunucuya kaydediliyor mu?</summary><p>Hayır, tüm çalışmalar yalnızca kendi tarayıcınızda saklanır.</p></details>
  <details><summary>Tek dosya HTML indirebilir miyim?</summary><p>Evet, üst menüdeki İndir düğmesiyle tek dosya çıktı alabilirsiniz.</p></details>
</div>`,
    css: `.hk-faq{display:flex;flex-direction:column;gap:8px;margin:14px 0}
.hk-faq details{padding:14px 16px;border-radius:10px;background:#121b26;border:1px solid rgba(148,184,218,.18);color:#f8fafc}
.hk-faq summary{font-weight:700;cursor:pointer}.hk-faq p{margin:10px 0 0;color:#94a3b8;font-size:14px}`,
  },
  {
    id: 'toast-banner',
    name: 'Canlı Bildirim (Toast)',
    category: 'Etkileşim',
    desc: 'Tıklanınca sağ altta beliren animasyonlu durum bildirimi.',
    html: `<button class="hk-toast-btn" onclick="showHkToast('Değişiklikler kaydedildi ✓')">Bildirim Göster</button>
<div id="hkToast" class="hk-toast"></div>`,
    css: `.hk-toast-btn{padding:10px 16px;border:0;border-radius:9px;background:#22d3ee;color:#04131c;font-weight:700;cursor:pointer}
.hk-toast{position:fixed;right:18px;bottom:18px;padding:12px 16px;border-radius:10px;background:#0f172a;border:1px solid #10b981;color:#f8fafc;font-weight:600;opacity:0;transform:translateY(10px);transition:.2s}
.hk-toast.show{opacity:1;transform:translateY(0)}`,
    js: `window.showHkToast = (msg) => {
  const el = document.getElementById('hkToast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
};`,
  },
  {
    id: 'switch-toggle',
    name: 'Modern Aç/Kapa Anahtarı',
    category: 'Form & Durum',
    desc: 'Saf CSS ile yumuşak geçişli ayar anahtarı (Switch).',
    html: `<label class="hk-switch"><input type="checkbox" checked><span class="hk-slider"></span><span>Otomatik Senkronizasyon</span></label>`,
    css: `.hk-switch{display:inline-flex;align-items:center;gap:10px;cursor:pointer;color:#f8fafc;font-size:14px}
.hk-switch input{display:none}.hk-slider{width:44px;height:24px;border-radius:99px;background:#334155;position:relative;transition:.2s}
.hk-slider::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.2s}
.hk-switch input:checked + .hk-slider{background:#10b981}.hk-switch input:checked + .hk-slider::after{transform:translateX(20px)}`,
  },
  {
    id: 'status-badges',
    name: 'Durum & Sürüm Rozet Seti',
    category: 'Form & Durum',
    desc: 'Aktif, uyarı, hata ve sürüm etiketleri için hazır rozet paketi.',
    html: `<div class="hk-badges">
  <span class="hk-b ok">● Yayında</span>
  <span class="hk-b info">v2.4.0</span>
  <span class="hk-b warn">Beta</span>
  <span class="hk-b err">Hata</span>
</div>`,
    css: `.hk-badges{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.hk-b{padding:4px 11px;border-radius:99px;font-size:12px;font-weight:700;font-family:monospace}
.hk-b.ok{background:rgba(16,185,129,.16);color:#34d399}.hk-b.info{background:rgba(56,189,248,.16);color:#38bdf8}
.hk-b.warn{background:rgba(245,158,11,.16);color:#fbbf24}.hk-b.err{background:rgba(244,63,94,.16);color:#fb7185}`,
  },
  {
    id: 'timeline-steps',
    name: 'Dikey Sürüm Zaman Çizelgesi',
    category: 'Düzen',
    desc: 'Ürün kilometre taşları ve değişiklik günlüğü için temiz çizelge.',
    html: `<ol class="hk-tl">
  <li><small>v2.0</small><strong>Canlı Sandbox &amp; CSS Lab</strong><p>Gerçek zamanlı önizleme ve konsol eklendi.</p></li>
  <li><small>v1.5</small><strong>Responsive Kırılım Testçisi</strong><p>Mobil, tablet ve masaüstü çerçeveleri.</p></li>
</ol>`,
    css: `.hk-tl{list-style:none;border-left:2px solid #22d3ee;padding-left:18px;display:flex;flex-direction:column;gap:16px;color:#f8fafc}
.hk-tl small{display:block;color:#22d3ee;font-family:monospace;font-weight:700}.hk-tl p{margin:4px 0 0;color:#94a3b8;font-size:13px}`,
  },
  {
    id: 'command-btn',
    name: 'Klavye Kısayollu Arama Düğmesi',
    category: 'Form & Durum',
    desc: 'IDE tarzı Ctrl+K göstergeli modern arama tetikleyicisi.',
    html: `<button class="hk-cmd-btn"><span>Hızlı Ara…</span><kbd>Ctrl K</kbd></button>`,
    css: `.hk-cmd-btn{display:inline-flex;align-items:center;justify-content:space-between;gap:28px;padding:9px 14px;border-radius:10px;border:1px solid rgba(148,184,218,.26);background:#111924;color:#cbd5e1;cursor:pointer}
.hk-cmd-btn kbd{padding:2px 6px;border-radius:5px;background:#1e293b;color:#38bdf8;font-size:11px;font-family:monospace}`,
  },
  {
    id: 'progress-meter',
    name: 'Yüzdeli İlerleme Çubuğu',
    category: 'Form & Durum',
    desc: 'Veri yükleme veya hedef takibi için parlak ilerleme göstergesi.',
    html: `<div class="hk-prog"><div class="hk-prog-top"><span>Optimizasyon</span><strong>%84</strong></div><div class="hk-prog-bar"><i style="width:84%"></i></div></div>`,
    css: `.hk-prog{padding:14px;border-radius:12px;background:#121b26;border:1px solid rgba(148,184,218,.18);color:#f8fafc}
.hk-prog-top{display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px}
.hk-prog-bar{height:8px;border-radius:99px;background:#1e293b;overflow:hidden}.hk-prog-bar i{display:block;height:100%;background:linear-gradient(90deg,#0ea5e9,#10b981)}`,
  },
  {
    id: 'dialog-modal',
    name: 'Yerel HTML Dialog Penceresi',
    category: 'Etkileşim',
    desc: 'Yerleşik <dialog> etiketiyle erişilebilir modern açılır pencere.',
    html: `<button class="hk-btn" onclick="document.getElementById('hkDlg').showModal()">Pencereyi Aç</button>
<dialog id="hkDlg" class="hk-dlg"><h3>Onay Penceresi</h3><p>Yerel &lt;dialog&gt; elementi Esc tuşunu otomatik destekler.</p><button class="hk-btn" onclick="this.closest('dialog').close()">Kapat</button></dialog>`,
    css: `.hk-dlg{border:1px solid #22d3ee;border-radius:14px;padding:24px;background:#0f172a;color:#f8fafc;max-width:380px}
.hk-dlg::backdrop{background:rgba(0,0,0,.7);backdrop-filter:blur(4px)}.hk-dlg p{color:#94a3b8;margin:10px 0 18px}`,
  },
];
