// 22 Categorized Drag-and-Drop Visual Blocks (100% Turkish UI, inherits active --tv-* Brand Remix tokens!)

export const VISUAL_BLOCKS = [
  // HAZIR BÖLÜMLER
  {
    id: 'sec-navbar',
    label: 'Üst Menü',
    category: 'Hazır Bölümler',
    content: `<header class="tv-nav"><div class="tv-wrap tv-nav-in"><a class="tv-logo" href="#">MARKA</a><nav class="tv-links"><a href="#">Hakkında</a><a href="#">Hizmetler</a><a href="#" class="tv-btn">İletişim</a></nav></div></header>`,
  },
  {
    id: 'sec-hero',
    label: 'Hero Giriş',
    category: 'Hazır Bölümler',
    content: `<section class="tv-hero"><div class="tv-wrap"><span class="tv-eyebrow">YENİ BÖLÜM</span><h1 class="tv-h1">Etkileyici ana başlığınızı buraya yazın.</h1><p class="tv-lead">Ziyaretçilere ne sunduğunuzu 2 cümlede açık ve net anlatın.</p><a href="#" class="tv-btn">Hemen Başla →</a></div></section>`,
  },
  {
    id: 'sec-features',
    label: '3\'lü Özellikler',
    category: 'Hazır Bölümler',
    content: `<section class="tv-sec"><div class="tv-wrap"><h2 class="tv-h2">Öne Çıkan Özellikler</h2><div class="tv-grid-3"><div class="tv-card"><h3>Hızlı Kurulum</h3><p>Dakikalar içinde yayına hazır modern tasarım.</p></div><div class="tv-card"><h3>Mobil Uyumlu</h3><p>Telefon, tablet ve bilgisayarda kusursuz görünüm.</p></div><div class="tv-card"><h3>Tam Kontrol</h3><p>Her renk ve metin tek tıkla düzenlenebilir.</p></div></div></div></section>`,
  },
  {
    id: 'sec-pricing',
    label: 'Fiyatlandırma',
    category: 'Hazır Bölümler',
    content: `<section class="tv-sec"><div class="tv-wrap"><h2 class="tv-h2">Paketler</h2><div class="tv-grid-3"><div class="tv-card"><h3>Temel</h3><div class="tv-price">₺0</div><p>Kişisel başlangıç projeleri için.</p></div><div class="tv-card" style="border-color:var(--tv-accent);"><h3>Pro</h3><div class="tv-price">₺390</div><p>Büyüyen markalar ve ekipler için.</p></div><div class="tv-card"><h3>Kurumsal</h3><div class="tv-price">Özel</div><p>Özel destek ve yüksek trafik için.</p></div></div></div></section>`,
  },
  {
    id: 'sec-testimonials',
    label: 'Yorumlar',
    category: 'Hazır Bölümler',
    content: `<section class="tv-sec"><div class="tv-wrap"><h2 class="tv-h2">Müşteri Yorumları</h2><div class="tv-grid-2"><div class="tv-card"><p>"Hiç kod bilmeden 20 dakikada işletmemizin web sitesini hazırlayıp yayınladık."</p><strong style="display:block;margin-top:12px;">— Selin A., Kafe Sahibi</strong></div><div class="tv-card"><p>"Temiz HTML çıktısı sayesinde sayfa açılış hızımız 99 puana çıktı."</p><strong style="display:block;margin-top:12px;">— Mert K., Tasarımcı</strong></div></div></div></section>`,
  },
  {
    id: 'sec-stats',
    label: 'İstatistikler',
    category: 'Hazır Bölümler',
    content: `<section class="tv-sec"><div class="tv-wrap tv-grid-3"><div class="tv-card" style="text-align:center;"><div class="tv-price" style="margin:0;">120+</div><p>Tamamlanan Proje</p></div><div class="tv-card" style="text-align:center;"><div class="tv-price" style="margin:0;">%99</div><p>Müşteri Memnuniyeti</p></div><div class="tv-card" style="text-align:center;"><div class="tv-price" style="margin:0;">24s</div><p>Ortalama Dönüş Süresi</p></div></div></section>`,
  },
  {
    id: 'sec-faq',
    label: 'SSS Akordeon',
    category: 'Hazır Bölümler',
    content: `<section class="tv-sec"><div class="tv-wrap"><h2 class="tv-h2">Sıkça Sorulan Sorular</h2><div style="display:flex;flex-direction:column;gap:10px;"><details class="tv-card" open><summary style="font-weight:700;cursor:pointer;">Sitemi nasıl ücretsiz yayınlarım?</summary><p style="margin-top:8px;">Üstteki Yayınla (.ZIP) düğmesiyle paketi indirip Cloudflare Pages veya Netlify'a sürüklemeniz yeterli.</p></details><details class="tv-card"><summary style="font-weight:700;cursor:pointer;">Kod bilmem gerekiyor mu?</summary><p style="margin-top:8px;">Hayır! Tüm metin, renk ve düzenleri fareyle doğrudan düzenleyebilirsiniz.</p></details></div></div></section>`,
  },
  {
    id: 'sec-contact',
    label: 'İletişim Formu',
    category: 'Hazır Bölümler',
    content: `<section class="tv-sec"><div class="tv-wrap" style="max-width:620px;"><div class="tv-card"><h2 class="tv-h2">İletişime Geçin</h2><form onsubmit="event.preventDefault();alert('Mesajınız alındı!');"><input class="tv-input" type="text" placeholder="Adınız Soyadınız" required><input class="tv-input" type="email" placeholder="E-posta Adresiniz" required><textarea class="tv-input" rows="4" placeholder="Mesajınız..."></textarea><button type="submit" class="tv-btn" style="width:100%;">Gönder →</button></form></div></div></section>`,
  },
  {
    id: 'sec-cta',
    label: 'Çağrı Bandı',
    category: 'Hazır Bölümler',
    content: `<section class="tv-sec"><div class="tv-wrap"><div class="tv-cta-box"><h2 class="tv-h2">Hemen Başlamaya Hazır mısınız?</h2><p class="tv-lead" style="margin-left:auto;margin-right:auto;">Kısa bir çağrıyla projenizi planlayalım.</p><a href="#" class="tv-btn">Ücretsiz Görüşme Al</a></div></div></section>`,
  },
  {
    id: 'sec-footer',
    label: 'Alt Bilgi',
    category: 'Hazır Bölümler',
    content: `<footer class="tv-footer"><div class="tv-wrap tv-nav-in"><span>© 2026 Marka Adınız</span><span>Gizlilik · İletişim · Instagram</span></div></footer>`,
  },

  // DÜZEN (LAYOUT)
  {
    id: 'lay-2col',
    label: '2 Sütun',
    category: 'Düzen & Izgara',
    content: `<div class="tv-wrap" style="padding-top:16px;padding-bottom:16px;"><div class="tv-grid-2"><div class="tv-card">Sol Sütun</div><div class="tv-card">Sağ Sütun</div></div></div>`,
  },
  {
    id: 'lay-3col',
    label: '3 Sütun',
    category: 'Düzen & Izgara',
    content: `<div class="tv-wrap" style="padding-top:16px;padding-bottom:16px;"><div class="tv-grid-3"><div class="tv-card">Sütun 1</div><div class="tv-card">Sütun 2</div><div class="tv-card">Sütun 3</div></div></div>`,
  },
  {
    id: 'lay-card',
    label: 'Kart Kutusu',
    category: 'Düzen & Izgara',
    content: `<div class="tv-card" style="margin:12px 0;"><h3>Kart Başlığı</h3><p>Kart açıklamanızı buraya yazın.</p></div>`,
  },
  {
    id: 'lay-divider',
    label: 'Ayırıcı Çizgi',
    category: 'Düzen & Izgara',
    content: `<hr style="border:0;border-top:1px solid var(--tv-border);margin:28px 0;">`,
  },

  // TEMEL ÖĞELER
  {
    id: 'el-heading',
    label: 'Başlık',
    category: 'Temel Öğeler',
    content: `<h2 class="tv-h2">Yeni Başlık</h2>`,
  },
  {
    id: 'el-text',
    label: 'Paragraf',
    category: 'Temel Öğeler',
    content: `<p style="color:var(--tv-muted);">Çift tıklayarak bu paragrafı dilediğiniz gibi düzenleyin.</p>`,
  },
  {
    id: 'el-btn-primary',
    label: 'Ana Buton',
    category: 'Temel Öğeler',
    content: `<a href="#" class="tv-btn">Buton Metni</a>`,
  },
  {
    id: 'el-btn-ghost',
    label: 'Çerçeveli Buton',
    category: 'Temel Öğeler',
    content: `<a href="#" class="tv-btn-ghost">İkincil Buton</a>`,
  },
  {
    id: 'el-badge',
    label: 'Rozet Etiket',
    category: 'Temel Öğeler',
    content: `<span class="tv-eyebrow">YENİ ETİKET</span>`,
  },
  {
    id: 'el-image',
    label: 'Görsel',
    category: 'Temel Öğeler',
    content: {
      type: 'image',
      attributes: {
        alt: 'Görsel açıklaması',
        style: 'max-width:100%;border-radius:var(--tv-radius);display:block;margin:12px 0;',
      },
    },
  },
  {
    id: 'el-video',
    label: 'Video Kutusu',
    category: 'Temel Öğeler',
    content: `<div class="tv-card" style="text-align:center;padding:42px 20px;"><strong>▶ Video Alanı</strong><p>Sağdaki Özellikler veya Kod Modundan YouTube iframe bağlantınızı yapıştırabilirsiniz.</p></div>`,
  },
  {
    id: 'el-map',
    label: 'Konum Kartı',
    category: 'Temel Öğeler',
    content: `<div class="tv-card"><h3>📍 Konum &amp; Ulaşım</h3><p>Adres bilgilerinizi ve Google Haritalar bağlantınızı buraya ekleyin.</p><a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" class="tv-btn-ghost" style="margin-top:12px;">Haritada Aç ↗</a></div>`,
  },
];
