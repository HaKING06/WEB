import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MAKALE_DIR = path.join(ROOT, 'makale');
const TODAY = '2026-12-05';
const VER = '20261205-4';

fs.mkdirSync(MAKALE_DIR, { recursive: true });

function esc(s = '') {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const ARTICLES = [
  {
    slug: 'tuval-guncelleme-notlari',
    cat: 'guncelleme',
    catLabel: 'Güncelleme Notları',
    date: '5 Aralık 2026',
    isoDate: '2026-12-05',
    readMin: '6 dk okuma',
    image: 'assets/images/brand/poster-web.webp',
    title: 'TUVAL v16.0 Güncelleme Notları: Serbest X/Y Bırakma, 74 Blok, Kendi web.haking.tr/s QR Altyapımız & Obsidian Stüdyo',
    seoTitle: 'TUVAL Güncelleme Notları (v16.0 → v10.0) — Yeni Özellikler & Sürüm Günlüğü',
    desc: 'TUVAL v16.0 ile gelen 6\'lı Hızlı Öğe Şeridi, Serbest (X/Y) Bırakma Modu, 74 web bloğu, %100 kendi web.haking.tr/s SQLite Mini QR altyapımız, tekil görsel boyutlandırma, Obsidian/Alabaster arayüzü ve sıfır bulut AES-256-GCM şifreli paylaşım.',
    keywords: 'tuval güncelleme notları, tuval v16, serbest xy sürükle bırak web sitesi, şifreli url paylaşım, kendi kısa link qr altyapısı, tekil görsel boyutlandırma, web.haking.tr changelog',
    ctaHref: '../index.html',
    ctaLabel: 'TUVAL v16.0 Stüdyoyu Dene →',
    toc: [
      { id: 'v16', label: 'v16.0 — 74 Blok, 6\'lı Hızlı Şerit & Serbest X/Y Bırakma' },
      { id: 'v15', label: 'v15.1 & v15.0 — Kendi web.haking.tr/s QR, Tekil Görsel & Obsidian UI' },
      { id: 'v14', label: 'v14.0 — Fotoğraftan Palet, Apple Cilası & 66 Blok' },
      { id: 'v13', label: 'v13.0 — Figma-to-Code & Emmet VS Code Pro' },
      { id: 'v12', label: 'v12.0 → v10.0 — 30 Şablon & Cross-Iframe Motor' },
    ],
    bodyHtml: `
      <div class="art-callout">
        <strong>TUVAL v16.0 yayında!</strong>
        Artık <strong>TinyURL veya üçüncü taraf kısaltıcılar olmadan %100 kendi <code>web.haking.tr/s/...</code> Edge SQLite QR altyapımızı</strong> kullanıyoruz; sol panelde <strong>6'lı Hızlı Öğe Şeridi</strong>, <strong>⌖ Serbest (X/Y) Bırakma Modu</strong>, <strong>74 hazır blok</strong>, <strong>tekil görsel boyutlandırma</strong> ve <strong>Raycast/Framer kalitesinde yeni Obsidian &amp; Alabaster arayüz</strong> aktif!
      </div>

      <h2 id="v16">v16.0 — 74 Blok, 6'lı Hızlı Öğe Şeridi, Serbest (X/Y) Bırakma &amp; Bölüm Hızlı Araçları</h2>
      <div class="art-changelog-item">
        <div class="art-cl-head"><span class="art-ver-pill">v16.0 · 5 Aralık 2026</span><strong>Sıfırdan Özgürce Site Kurma Motoru</strong></div>
        <ul>
          <li><strong>Sol Panelde 6'lı Hızlı Öğe Şeridi &amp; 1-Tık Boş Sayfa:</strong> En sık kullanılan 6 temel yapı taşı (<em>Başlık, Metin, Buton, Görsel, 2 Sütun, Serbest Cam Kutu</em>) sol panelin en üstüne sabitlendi — ister tek tıkla ekleyin ister tuvalde tam istediğiniz noktaya sürükleyin.</li>
          <li><strong>Akışa Hizala ↔ ⌖ Serbest (X/Y) Bırakma Modu:</strong> Sol paneldeki tek düğmeyle düzenli akıştan <strong>Figma/Canva tarzı Serbest (X/Y)</strong> moda geçin; fareyi tuvalde bıraktığınız tam <code>(X, Y)</code> piksel koordinatına öğe anında yerleşsin, çift eksenli manyetik hizalama kılavuzlarıyla kusursuz otursun.</li>
          <li><strong>66 → 74 Yeni Modern Web Bloğu:</strong> <em>Sinematik Cam Hero</em>, <em>Tarihçe &amp; Yol Haritası (Timeline)</em>, <em>Ödül &amp; Sertifika Kartları</em>, <em>Paket Özellik Karşılaştırma Tablosu</em>, <em>Görselli Bülten &amp; İndirim Kartı</em>, <em>Serbest Cam / Renkli Kutu</em>, <em>Profil Avatar Rozeti</em> ve <em>Yapışkan Alt Teklif Barı</em> eklendi.</li>
          <li><strong>Framer Satır İçi Bölüm Araçları:</strong> Bölümler arası <code>+ Buraya Ekle</code> çubuğunun yanına tek tıkla <code>↑ Yukarı</code>, <code>↓ Aşağı</code>, <code>⧉ Çoğalt</code> ve <code>✕ Sil</code> kısayolları eklendi.</li>
        </ul>
      </div>

      <h2 id="v15">v15.1 &amp; v15.0 — %100 Kendi web.haking.tr/s Mini QR Altyapımız, Tekil Görsel İzolasyonu &amp; Flagship UI</h2>
      <div class="art-changelog-item">
        <div class="art-cl-head"><span class="art-ver-pill">v15.1 · 5 Aralık 2026</span><strong>Kendi Cloudflare Edge SQLite Kısa Link &amp; Mini QR Altyapısı</strong></div>
        <ul>
          <li><strong>Sıfır Üçüncü Taraf · %100 <code>web.haking.tr/s/xxxxxx</code>:</strong> TinyURL ve tüm harici yönlendiriciler tamamen kaldırıldı. Cloudflare Workers ücretsiz planındaki yerleşik <strong>SQLite Durable Object (<code>TuvalShortener</code>)</strong> + Global Edge Cache ile 30 karakterlik kendi markalı kısa linklerimizi milisaniyede üretiyoruz (SHA-256 tekilleştirme + 240 KB fotoğraf/video canlı önizleme destekli).</li>
        </ul>
      </div>
      <div class="art-changelog-item">
        <div class="art-cl-head"><span class="art-ver-pill">v15.0 · 5 Aralık 2026</span><strong>Tekil Görsel Boyutlandırma, Ekstra Div Temizliği &amp; Yeni Arayüz</strong></div>
        <ul>
          <li><strong>Tekil Görsel Boyutlandırma İzolasyonu:</strong> Aynı <code>&lt;div&gt;</code> veya galeri ızgarasındaki görsellerden birini boyutlandırdığınızda artık yalnızca o görsel değişir; sağdaki Kolay Düzenle'de görsele özel Genişlik (%), Yükseklik (px) ve Kapla/Sığdır sürgüleri eklendi.</li>
          <li><strong>Ekstra <code>&lt;div&gt;</code> Sarmalamadan Akıllı Ekleme:</strong> Kartların ve sütunların içine eklenen görsel, buton ve metinler artık gereksiz dış <code>&lt;div class="tv-wrap"&gt;</code> olmadan saf hâliyle eklenir.</li>
          <li><strong>Obsidian Koyu &amp; Alabaster Açık Stüdyo Arayüzü:</strong> Eski mavi tuval seçim çubuğu Figma/Framer kalitesinde buzlu cam mini araç çubuğu ve beyaz dairesel köşe tutamaçlarıyla değiştirildi; Raycast cam modallar ve sıfır taşmalı Cursor seviyesi Kod IDE getirildi.</li>
        </ul>
      </div>

      <h2 id="v14">v14.0 — Fotoğraftan Marka Paleti, Apple Premium Cila, 66 Blok &amp; İnteraktif Rehber</h2>
      <div class="art-changelog-item">
        <div class="art-cl-head"><span class="art-ver-pill">v14.0 · 5 Aralık 2026</span><strong>Apple-Seviyesi Modernlik &amp; Devrimsel Tasarım Motoru</strong></div>
        <ul>
          <li><strong>Fotoğraftan / Logodan Otomatik Marka Paleti Çıkarıcı:</strong> Sol paneldeki <em>Paletler</em> sekmesinden kendi logonuzu yükleyin ya da "Tuval Fotosundan" düğmesine basın; TUVAL piksel analiziyle 5 baskın marka rengini anında çıkarır ve tüm çok sayfalı sitenize WCAG kontrast uyumlu olarak uygular.</li>
          <li><strong>1-Tık Apple Premium Cila &amp; İhraç Edilebilir Scroll-Reveal Motoru:</strong> Üst araç çubuğundaki <em>Premium Cila</em> penceresinden <strong>Apple Glass &amp; Squircle</strong>, <strong>Linear Obsidian</strong>, <strong>Warm Luxury</strong> veya <strong>Swiss Editorial</strong> tasarım dilini tek tıkla uygulayın; tüm bölümler indirilen <code>.ZIP</code> paketinde bile kaydırdıkça yumuşak animasyonla canlanır.</li>
          <li><strong>62 → 66 Yeni Apple-Seviyesi İnteraktif Blok:</strong> <em>Apple Cam Üst Menü (Glass)</em>, <em>Apple Bento Vitrin (Asimetrik)</em>, <em>Kaydırdıkça Değişen Hikâye (Sticky)</em> ve gerçek kaydırılabilir <em>Sürgülü Öncesi / Sonrası</em> eklendi.</li>
          <li><strong>Tamamen Yenilenen Apple-Seviyesi Editorial Sayfalar:</strong> <a href="../rehber.html">Yayın Rehberi</a> başta olmak üzere tüm bilgi sayfalarına kaydırdıkça değişen Sticky Hikâye sahnesi, tıklanabilir <code>.ZIP</code> dosya inceleyici, canlı yayın kontrol listesi ve cam efektli kavisli UI eklendi.</li>
        </ul>
      </div>

      <h2 id="v13">v13.0 — Figma-to-Code Motoru, 62 Web Bloğu, VS Code Web Pro &amp; Makaleler</h2>
      <div class="art-changelog-item">
        <div class="art-cl-head"><span class="art-ver-pill">v13.0 · 5 Aralık 2026</span><strong>Büyük Stüdyo &amp; IDE Sıçraması</strong></div>
        <ul>
          <li><strong>Figma-to-Code Çoklu Framework Aktarımı:</strong> Kodsuz tuvalde tasarladığınız herhangi bir sayfayı <em>React (App.jsx)</em>, <em>Tailwind CSS v3</em>, <em>Vue 3 SFC</em> veya <em>HTML5 + CSS3</em> olarak üretin ve tek tıkla "Monaco IDE'de Canlı Çalıştır" ile düzenlemeye devam edin.</li>
          <li><strong>VS Code Web Pro IDE Yükseltmesi:</strong> Kurulumsuz tarayıcı içinde <code>! + Tab</code>, <code>div.card&gt;h2+p+a.btn + Tab</code>, <code>ul&gt;li*4 + Tab</code> HTML Emmet ve <code>df</code>, <code>flc</code>, <code>m16</code>, <code>br12</code> CSS Emmet kısaltmaları; otomatik kapanan HTML/JSX etiketleri; eşzamanlı kapanış etiketi güncelleme (<code>linkedEditing</code>); satır içi renk seçicileri; 120+ Tailwind/TUVAL sınıf önerisi; tüm proje dosyalarında <strong>Ara &amp; Değiştir (Ctrl+Shift+F)</strong>; hızlı Satır Kaydır / Minimap / A- A+ kontrolleri eklendi.</li>
          <li><strong>43 → 62 Tam Web Sitesi Bloğu:</strong> Canlı Geri Sayım Sayacı, Fotoğraf Slider (Carousel), Sekmeli İçerik (Tabs), Aylık/Yıllık İndirimli Fiyat Anahtarı, Zig-Zag Sol Foto Bölümü, Öncesi/Sonrası Kıyaslama, 3'lü Blog Kartları, 4'lü Güven Rozetleri, Çalışma Saatleri &amp; Şube, Menü/Fiyat Satırları, PDF/Katalog İndirme Bandı, Kayan Yazı (Marquee), 4 Sütunlu Kurumsal Footer, Alıntı Kutusu, HTML5 Modal Pencere, Kod Kutusu ve Podcast Oynatıcı eklendi.</li>
          <li><strong>Figma Tuval Kontrolleri:</strong> %75–%115 Tuval Yakınlaştırma (Zoom), tek tıkla <strong>Cam Efekti (Glassmorphism)</strong> ve <strong>Gradyan Yazı</strong> anahtarları, boş sayfadan başlayanlar için 1 tıkla Hızlı Bölüm Kurucu çubuğu eklendi.</li>
          <li><strong>Makaleler &amp; Güncelleme Merkezi:</strong> Arama ve filtre destekli <a href="../makaleler.html">Makaleler</a> bölümü ile 8 kapsamlı Türkçe rehber yayına alındı.</li>
        </ul>
      </div>

      <h2 id="v12">v12.0 — Cloudflare Edge Mini QR Köprüsü &amp; 30 Kodsuz Şablon</h2>
      <div class="art-changelog-item">
        <div class="art-cl-head"><span class="art-ver-pill">v12.0 · 2 Aralık 2026</span><strong>Kısa Yönlendirmeli Mini QR &amp; Hassas Sürükleme</strong></div>
        <ul>
          <li><strong>Video ve Fotoğraflı Projelerde Ultra Net Mini QR:</strong> Büyük projeler artık <code>/s/...</code> Cloudflare Edge yönlendiricisi üzerinden 34 karakterlik bağlantıya dönüştürülerek telefon kamerasının anında okuduğu 29×29 mini QR üretir.</li>
          <li><strong>Satır İçi (Inline) Öğe Serbest Taşıma Düzeltmesi:</strong> Footer linkleri ve <code>&lt;a&gt;</code>/<code>&lt;span&gt;</code> öğelerinin X/Y sürükleme ve döndürme hareketleri <code>inline-block</code> yükseltmesiyle kusursuzlaştırıldı.</li>
          <li><strong>30 Kodsuz + 6 Kod = 36 Hazır Şablon:</strong> Diyetisyen, Çiçekçi, Oto Galeri, Pastane, Yazılım Freelancer ve Oyun/Yayıncı şablonları eklendi.</li>
        </ul>
      </div>

      <h2 id="v11">v11.0 — Pointer Tabanlı Gerçek Sürükle-Bırak Motoru &amp; 30 Şablon SEO Sayfası</h2>
      <div class="art-changelog-item">
        <div class="art-cl-head"><span class="art-ver-pill">v11.0 · 1 Aralık 2026</span><strong>Cross-Iframe Sürükle-Bırak</strong></div>
        <ul>
          <li>Sol panelden tutulan her bölüm veya ikon artık sayfanın tam istediğiniz çizgisine (canlı mavi kılavuz çizgisi ve kutu vurgulama ile) pürüzsüz bırakılır.</li>
          <li>Her hazır şablon için özel <code>/sablon/*.html</code> detay sayfası ve görsel destekli <code>sitemap.xml</code> oluşturuldu.</li>
        </ul>
      </div>

      <h2 id="v10">v10.0 — 12 Stüdyo Fotoğrafı, Canlı Video/Harita &amp; Sağ Tık Menüsü</h2>
      <div class="art-changelog-item">
        <div class="art-cl-head"><span class="art-ver-pill">v10.0 · 30 Kasım 2026</span><strong>Zengin Medya ve Akıllı Alt Sayfalar</strong></div>
        <ul>
          <li>12 yerleşik WebP stüdyo fotoğraf galerisi, masaüstünden doğrudan sürükleyerek fotoğraf bırakma, 0 kodla YouTube/Vimeo video ve Google Harita gömme, 10 Google Fontu, 64 aranabilir SVG ikonu, sağ tık menüsü ve sektöre özel akıllı alt sayfa üreticisi eklendi.</li>
        </ul>
      </div>
    `,
    faqs: [
      { q: 'TUVAL güncellemeleri ücretli mi olacak?', a: 'Hayır. TUVAL görsel tasarım tuvali, 74 blok, 36 hazır şablon, AES-256-GCM şifreli paylaşım, kendi web.haking.tr/s mini QR altyapısı, Figma-to-Code aktarımı ve VS Code Web IDE sonsuza dek %100 ücretsiz ve üyeliksiz sunulur.' },
      { q: 'Yeni özellik veya şablon önerisini nereye iletebilirim?', a: 'Öneri, hata bildirimi, iş birliği veya reklam taleplerinizi doğrudan web@haking.tr adresine e-posta gönderebilirsiniz.' },
    ],
  },
  {
    slug: 'sifreli-url-paylasim-ve-guvenli-web-tasarim',
    cat: 'rehber',
    catLabel: 'Güvenlik & Şifreli URL',
    date: '5 Aralık 2026',
    isoDate: '2026-12-05',
    readMin: '6 dk okuma',
    image: 'assets/images/templates/workspace-laptop.webp',
    title: 'Buluta Göndermeden %100 Güvenli Web Tasarımı, AES-256-GCM Şifreli URL (#enc) & Kendi web.haking.tr/s QR Altyapımız',
    seoTitle: 'AES-256-GCM Şifreli URL Paylaşımı & Bulutsuz Güvenli Web Sitesi Tasarımı | TUVAL',
    desc: 'Projelerinizi buluta yüklemeden nasıl %100 güvenle tasarlar ve AES-256-GCM parolalı şifreli URL (#enc) ile paylaşırsınız? Sıfır takip çerezi, Local-First mimari ve kendi web.haking.tr/s mini QR sistemimiz.',
    keywords: 'aes-256-gcm şifreli url, buluta göndermeden web sitesi yapma, güvenli web tasarım aracı, parolalı site önizleme linki, local first web studio, web.haking.tr mini qr, ücretsiz reklamsız site kurucu',
    ctaHref: '../index.html?mode=visual',
    ctaLabel: 'Şifreli & Güvenli Stüdyoyu Aç →',
    toc: [
      { id: 'sifir-bulut', label: '1. Buluta Bağımlı Olmadan (Local-First) Tasarım Neden Önemli?' },
      { id: 'aes-256-gcm', label: '2. AES-256-GCM Parolalı Şifreli URL (#enc) Nasıl Çalışır?' },
      { id: 'kendi-qr', label: '3. Üçüncü Taraf Kısaltıcı Yok: Kendi web.haking.tr/s Altyapımız' },
      { id: 'sonsuza-dek-ucretsiz', label: '4. Neden Sonsuza Dek %100 Ücretsiz, Hesapsız ve Filigransız?' },
    ],
    bodyHtml: `
      <div class="art-callout">
        <strong>Verin senin cihazında kalır — buluta mecbur değilsin!</strong>
        Klasik web sitesi oluşturucuların aksine <strong>TUVAL</strong>, senden kredi kartı veya hesap istemez, tasarımlarını kapalı bulut veritabanlarına hapsetmez ve siteni paylaşmak istediğinde doğrudan tarayıcının içinde <strong>AES-256-GCM</strong> ile şifreler.
      </div>

      <h2 id="sifir-bulut">1. Buluta Bağımlı Olmadan (Local-First) Tasarım Neden Önemli?</h2>
      <p>Çoğu online site oluşturucuda (Wix, Squarespace, Webflow vb.) hazırladığınız her metin, fotoğraf ve kaynak kodu şirketin kendi sunucularında saklanır. Hesabınız kısıtlandığında veya aylık ödemeyi durdurduğunuzda kendi sitenize erişiminiz kesilir.</p>
      <p><strong>TUVAL (web.haking.tr)</strong> tamamen <strong>Local-First (Yerel Öncelikli)</strong> bir mimariyle tasarlanmıştır:</p>
      <ul>
        <li><strong>Sıfır Hesap · Sıfır İzleme Çerezi:</strong> Üye olmadan stüdyoyu açarsınız; reklam, profilleme veya üçüncü taraf takip çerezi kullanılmaz.</li>
        <li><strong>F5 Korumalı Son 3 Yerel Proje:</strong> Yaptığınız tüm sayfalar, özel paletler ve kodlar yalnızca kendi tarayıcınızın yerel belleğinde saklanır.</li>
        <li><strong>Doğrudan PC Klasörüne Senkron:</strong> Kod IDE tarafında <em>PC Klasörü</em> özelliğiyle doğrudan bilgisayarınızdaki gerçek klasör üzerinde çalışabilirsiniz.</li>
        <li><strong>Saf .ZIP Çıktısı ile %100 Mülkiyet:</strong> Sitenizi tek tıkla standart <code>HTML5 + CSS3 + JS</code> (veya React/Tailwind/Vue) olarak indirir, dilediğiniz yerde sonsuza dek barındırırsınız.</li>
      </ul>

      <h2 id="aes-256-gcm">2. AES-256-GCM Parolalı Şifreli URL (<code>#enc</code>) Nasıl Çalışır?</h2>
      <p>Bir müşteriye henüz yayına alınmamış taslağı göstermek veya ekip arkadaşınızla gizli bir prototip paylaşmak istediğinizde, dosyayı üçüncü taraf bulut disklerine yüklemenize gerek yoktur. TUVAL'in üst çubuğundaki <strong>Paylaş &amp; QR → Parolalı (#enc)</strong> sekmesi kriptografik olarak şöyle çalışır:</p>
      <ol>
        <li><strong>Tarayıcı İçi Sıkıştırma:</strong> Projenizin tüm sayfaları ve stilleri cihazınızdan çıkmadan sıkıştırılır.</li>
        <li><strong>PBKDF2 (150.000 Tur) + Rastgele Salt &amp; IV:</strong> Belirlediğiniz paroladan tarayıcının yerleşik <code>Web Crypto API</code> motoruyla 256-bit benzersiz anahtar türetilir.</li>
        <li><strong>AES-256-GCM Uçtan Uca Şifreleme:</strong> İçerik kurcalamaya karşı doğrulamalı (Authenticated Encryption) şekilde şifrelenip yalnızca URL'nin <code>#enc=...</code> hash bölümüne yazılır.</li>
        <li><strong>Sıfır Sunucu Bilgisi:</strong> URL'deki <code>#</code> (hash) kısmı HTTP protokolü gereği hiçbir sunucuya gönderilmez; parola da ağa çıkmaz. Bağlantıyı açan kişi doğru parolayı kendi tarayıcısına girmeden içeriği hiç kimse okuyamaz.</li>
      </ol>

      <h2 id="kendi-qr">3. Üçüncü Taraf Link Kısaltıcı Yok: Kendi <code>web.haking.tr/s/...</code> Mini QR Altyapımız</h2>
      <p>Video veya fotoğraf içeren zengin projelerde standart URL uzadığı için telefon kamerasının okuyabileceği mini QR üretmek gerekir. Başka sitelerin reklamlı kısaltıcılarını (TinyURL, Bitly vb.) kullanmak yerine <strong>%100 kendi <code>web.haking.tr/s/xxxxxx</code></strong> Edge SQLite yönlendirme altyapımızı kurduk:</p>
      <ul>
        <li><strong>30 Karakterlik Ultra Net Mini QR:</strong> Her proje <code>https://web.haking.tr/s/a7k2m9</code> gibi yalnızca 30 karakterlik kendi markalı linkimize dönüşerek telefon kamerasında saniyesinde okunur.</li>
        <li><strong>Fotoğraf ve Video Desteği (240 KB):</strong> Kendi bilgisayarınızdan yüklediğiniz sıkıştırılmış WebP fotoğraflar ve YouTube videoları mobil QR önizlemesinde eksiksiz görüntülenir.</li>
        <li><strong>Global Edge Cache ile Milisaniyede Açılış:</strong> Bağlantı tıklandığında Cloudflare Edge önbelleğinden milisaniyede açılır; 30 gün sonunda otomatik olarak temizlenir.</li>
      </ul>

      <h2 id="sonsuza-dek-ucretsiz">4. Neden Sonsuza Dek %100 Ücretsiz, Hesapsız ve Filigransız?</h2>
      <p>TUVAL'in tüm tasarım motoru, kod derleyicisi, Prettier biçimlendiricisi, şifreleme motoru ve ZIP paketleyicisi doğrudan kullanıcının tarayıcısında çalışır. Bu sayede ağır sunucu maliyetleri oluşmaz ve her öğrenci, girişimci, esnaf ve geliştirici <strong>üyelik, gizli ücret veya köşe filigranı olmadan</strong> en üst düzey web sitesini özgürce kurabilir.</p>
    `,
    faqs: [
      { q: 'Parolalı (#enc) paylaşım linkinde parolam sunucuya kaydediliyor mu?', a: 'Hayır. Şifreleme ve çözme tamamen tarayıcınızın yerleşik Web Crypto API (PBKDF2 + AES-256-GCM) motorunda yapılır. Parola hiçbir zaman sunucuya gönderilmez.' },
      { q: 'web.haking.tr/s/... kısa QR bağlantıları ne kadar süre aktif kalır?', a: 'Kendi Cloudflare Edge SQLite altyapımızda üretilen kısa önizleme bağlantıları 30 gün boyunca aktif kalır, ardından veritabanı temizliği için otomatik olarak silinir.' },
    ],
  },
  {
    slug: 'serbest-surukle-birak-sifirdan-web-sitesi-tasarimi',
    cat: 'rehber',
    catLabel: 'Sıfır Kod Rehberi',
    date: '5 Aralık 2026',
    isoDate: '2026-12-05',
    readMin: '6 dk okuma',
    image: 'assets/images/templates/editorial-grid.webp',
    title: 'Sıfırdan Kendi Web Siteni Özgürce Tasarla: Serbest X/Y Bırakma, 6\'lı Hızlı Şerit & Tekil Görsel Boyutlandırma',
    seoTitle: 'Sıfırdan Serbest Sürükle-Bırak Web Sitesi Tasarımı (74 Blok & X/Y Modu) | TUVAL',
    desc: 'Hazır kalıplara sıkışmadan sıfırdan kendi web sitenizi nasıl tasarlarsınız? TUVAL v16.0 ile gelen 6\'lı Hızlı Öğe Şeridi, Serbest (X/Y) bırakma modu, tekil görsel boyutlandırma ve Framer satır içi + Buraya Ekle rehberi.',
    keywords: 'sıfırdan web sitesi tasarlama, serbest sürükle bırak web sitesi, figma gibi site yapma, tekil görsel boyutlandırma, kodsuz tasarım tuvali, 74 hazır web bloğu',
    ctaHref: '../index.html?mode=visual',
    ctaLabel: 'Serbest Tasarım Tuvalini Aç →',
    toc: [
      { id: 'bos-tuval', label: '1. Tek Tıkla Boş Sayfa & 6\'lı Hızlı Öğe Şeridi' },
      { id: 'akis-vs-serbest', label: '2. Akışa Hizala vs ⌖ Serbest (X/Y) Bırakma Modu' },
      { id: 'tekil-gorsel', label: '3. Aynı Kutudaki Görselleri Birbirinden Bağımsız Boyutlandırma' },
      { id: 'satir-ici-bar', label: '4. Bölüm Arası + Buraya Ekle & Hızlı Sıralama' },
    ],
    bodyHtml: `
      <div class="art-callout">
        <strong>Kalıplara sıkışma — istediğin öğeyi tam istediğin yere koy!</strong>
        TUVAL v16.0, hem düzenli responsive satır-sütun kurmak isteyenler hem de <strong>Figma / Canva</strong> gibi piksel koordinatıyla serbest tasarım yapmak isteyenler için iki dünyayı tek sol panelde birleştirdi.
      </div>

      <h2 id="bos-tuval">1. Tek Tıkla Boş Sayfa &amp; 6'lı Hızlı Öğe Şeridi</h2>
      <p>Hazır bir şablonu düzenlemek yerine tamamen kendi hayalinizdeki sayfayı sıfırdan kurmak istiyorsanız sol panelin en üstündeki <strong>Boş Sayfa</strong> bağlantısına tıklayın. Hemen altındaki <strong>6'lı Hızlı Öğe Şeridi</strong> (<em>Başlık, Metin, Buton, Görsel, 2 Sütun, Serbest Cam Kutu</em>) ile temel yapı taşlarına liste kaydırmadan 1 saniyede erişebilirsiniz.</p>
      <p>Ayrıca <strong>74 hazır web bloğu</strong> (Apple Bento, Sinematik Cam Hero, Tarihçe Yol Haritası, Sürgülü Öncesi/Sonrası, Paket Karşılaştırma Tablosu, Canlı YouTube &amp; Google Harita dahil) ve <strong>64 SVG ikonu</strong> anında arayıp sürükleyebilirsiniz.</p>

      <h2 id="akis-vs-serbest">2. Akışa Hizala vs ⌖ Serbest (X/Y) Bırakma Modu</h2>
      <p>Sol paneldeki iki konumlu anahtar size tam kontrol verir:</p>
      <ul>
        <li><strong>Akışa Hizala (Varsayılan):</strong> Sürüklediğiniz öğe bölümlerin üstüne/altına veya kartların içine canlı kobalt kılavuz çizgisi ve hedef adı (<code>↓ "Hero Bölümü" Altına Bırak</code>, <code>+ "Kart" İçine Bırak</code>) göstererek fazladan <code>&lt;div&gt;</code> sarmalamadan pürüzsüz yerleşir.</li>
        <li><strong>⌖ Serbest (X/Y) Modu:</strong> Sol panelden sürüklediğiniz herhangi bir başlık, buton, fotoğraf, ikon veya cam kutu; fareyi bıraktığınız <strong>tam <code>(X, Y)</code> koordinatına</strong> yerleşir, otomatik 8 tutamaçlı boyutlandırma açılır ve çift eksenli manyetik merkez çizgileriyle hizalanır.</li>
      </ul>

      <h2 id="tekil-gorsel">3. Aynı Kutudaki Görselleri Birbirinden Bağımsız Boyutlandırma</h2>
      <p>3'lü fotoğraf galerisi veya aynı kart içine eklediğiniz birden fazla görselde, bir görselin köşesinden çektiğinizde ya da sağdaki <strong>Kolay Düzenle</strong> panelindeki <strong>Genişlik (%) / Yükseklik (px)</strong> sürgülerini oynattığınızda <strong>yalnızca seçili görsel</strong> değişir. Diğer görsellerin boyutu, oranı ve konumu %100 korunur.</p>

      <h2 id="satir-ici-bar">4. Bölüm Arası <code>+ Buraya Ekle</code> &amp; Hızlı Sıralama</h2>
      <p>Tuvalde bir bölümün üzerine geldiğinizde alt kenarında açılan <strong>Framer tarzı cam bar</strong> üzerinden tek tıkla <strong>+ Buraya Ekle</strong> penceresini (kategori sekmeli) açabilir ya da yanındaki <code>↑ ↓ ⧉ ✕</code> düğmeleriyle bölümü yukarı/aşağı taşıyıp çoğaltabilirsiniz.</p>
    `,
    faqs: [
      { q: 'Serbest (X/Y) modunda eklediğim öğeler indirilen .ZIP sitesinde aynı yerde kalır mı?', a: 'Evet. Her öğenin konumu ve boyutu benzersiz ID CSS kuralı olarak kaydedilir; hem canlı mobil QR önizlemede hem indirilen .ZIP dosyasında birebir aynı yerde görünür.' },
      { q: 'Yeni öğe eklerken arkasına gereksiz div ekleniyor mu?', a: 'Hayır. TUVAL v15–v16 akıllı yerleştirme motoru, kart/sütun/bölüm içine bırakılan görsel, buton ve metinleri fazladan dış div sarmalamadan saf HTML etiketi olarak ekler.' },
    ],
  },
  {
    slug: 'sifir-kodla-ucretsiz-web-sitesi-nasil-yapilir',
    cat: 'rehber',
    catLabel: 'Sıfır Kod Rehberi',
    date: '5 Aralık 2026',
    isoDate: '2026-12-05',
    readMin: '7 dk okuma',
    image: 'assets/images/templates/agency-studio.webp',
    title: 'Hiç Kod Bilmeden Ücretsiz Web Sitesi Nasıl Yapılır? (2026 Adım Adım Rehber)',
    seoTitle: 'Hiç Kod Bilmeden Ücretsiz Web Sitesi Nasıl Yapılır? (2026 Rehberi) | TUVAL',
    desc: 'HTML veya CSS bilmeden 10 dakikada profesyonel, mobil uyumlu ve çok sayfalı ücretsiz web sitesi kurmanın en kolay yolu: şablon seçimi, sürükle-bırak düzenleme, QR test ve ücretsiz yayınlama.',
    keywords: 'kod bilmeden ücretsiz web sitesi nasıl yapılır, sıfır kod web sitesi yapma, ücretsiz site kurma 2026, sürükle bırak web sitesi, TUVAL rehber',
    ctaHref: '../index.html?mode=visual',
    ctaLabel: 'Kodsuz Tuvalde Hemen Başla →',
    toc: [
      { id: 'adim-1', label: '1. Sektörüne Uygun Şablon veya Otonom Kurucu' },
      { id: 'adim-2', label: '2. Renk Paleti ve Marka Kimliğini Ayarla' },
      { id: 'adim-3', label: '3. 62 Hazır Blokla Sürükle-Bırak Tasarla' },
      { id: 'adim-4', label: '4. Akıllı Alt Sayfalar & WhatsApp Bağlantısı' },
      { id: 'adim-5', label: '5. Mobil QR Testi & Ücretsiz Yayınlama' },
    ],
    bodyHtml: `
      <p>Kendi işletmeniz, portföyünüz veya kişisel markanız için profesyonel bir web sitesi kurmak artık pahalı ajanslara ya da aylık abonelikli sistemlere bağlı değil. <strong>TUVAL</strong> ile tarayıcınızdan hiç kod yazmadan 10 dakikada çok sayfalı, Google SEO uyumlu ve reklamsız web sitenizi hazırlayabilirsiniz.</p>

      <h2 id="adim-1">1. Adım: 30 Hazır Şablondan Seç veya Otonom Kurucuyu Çalıştır</h2>
      <p>Başlamanın iki hızlı yolu vardır:</p>
      <ul>
        <li><strong>Hazır Şablonla Başla:</strong> <a href="../sablonlar.html">36 Hazır Şablon Galerisi</a>nden sektörünüze (CV, Kafe, Restoran QR Menü, Klinik, Hukuk, Emlak, Berber, SaaS, Butik vb.) uygun tasarımı tek tıkla açın.</li>
        <li><strong>Otonom Kurucu ile 10 Saniyede 4 Sayfa:</strong> Sol paneldeki <em>Otonom</em> sekmesine marka adınızı, şehrinizi, WhatsApp numaranızı ve e-postanızı girin. TUVAL sizin için <code>Ana Sayfa</code>, <code>Hakkımızda</code>, <code>Hizmetler</code> ve <code>İletişim</code> sayfalarını birbirine bağlı menüleriyle otomatik üretir.</li>
      </ul>

      <h2 id="adim-2">2. Adım: Tek Tıkla Renk Paleti ve Yazı Tipini Belirle</h2>
      <p>Sol paneldeki <strong>Paletler</strong> sekmesinde 12 hazır tasarım sistemi (İsviçre Kâğıt, Mat Grafit, Zanaat Espresso, İskandinav Orman vb.) yer alır. Kendi logonuzun ana rengini seçmek isterseniz <strong>Özel Marka Paleti</strong> bölümünden renginizi seçin; TUVAL okunabilirliği koruyan WCAG uyumlu kontrast renklerini tüm sayfalara anında uygular.</p>

      <h2 id="adim-3">3. Adım: 62 Hazır Web Bloğuyla Sürükle-Bırak Özelleştir</h2>
      <p>Sol paneldeki <strong>Bölümler</strong> sekmesinde bir web sitesinin ihtiyaç duyabileceği 74 hazır blok bulunur: Fotoğraflı Hero, Canlı Geri Sayım Sayacı, Fotoğraf Slider, Sekmeli İçerik (Tabs), Aylık/Yıllık Fiyatlandırma, Canlı YouTube Video, Canlı Google Harita, Menü Fiyat Listesi ve İletişim Formu.</p>
      <div class="art-callout">
        <strong>İpucu — Serbest Sürükleme &amp; Masaüstünden Fotoğraf Bırakma:</strong>
        Bilgisayarınızdaki herhangi bir fotoğrafı doğrudan tuvaldeki resmin üzerine sürükleyip bırakabilirsiniz; TUVAL görseli otomatik WebP olarak optimize edip yerleştirir. Üst araç çubuğundaki <strong>Serbest Sürükle</strong> moduyla öğeleri X/Y ekseninde serbestçe konumlandırabilirsiniz.
      </div>

      <h2 id="adim-4">4. Adım: Butonlara WhatsApp, Telefon &amp; Sayfa Linki Ata</h2>
      <p>Tuvalde herhangi bir butona, karta veya fotoğrafa tıkladığınızda sağda <strong>Kolay Düzenle</strong> paneli açılır. Tek tıkla WhatsApp sohbet linki (<code>https://wa.me/90...</code>), telefon araması (<code>tel:+90...</code>), e-posta (<code>mailto:...</code>) veya sitenizin diğer sayfalarına geçiş bağlantısı atayabilirsiniz.</p>

      <h2 id="adim-5">5. Adım: Canlı SEO Röntgeni, Mobil QR Testi &amp; Ücretsiz Yayın</h2>
      <p>Tasarımınız bittiğinde üst çubuktaki <strong>Skor: 100/100</strong> düğmesine tıklayarak boş butonları veya eksik görsel açıklamalarını tek tıkla düzeltin. <strong>Mobil QR</strong> ile telefon kameranızdan sitenizi canlı inceleyin ve <strong>Yayınla (.ZIP)</strong> düğmesiyle paketinizi indirin. Paket içinden çıkan görsel <code>BASLANGIC-REHBERI.html</code> dosyası, Cloudflare Pages veya Netlify Drop ile sitenizi 2 dakikada ücretsiz internete açmanızı gösterir.</p>
    `,
    faqs: [
      { q: 'F5 yaptığımda veya tarayıcıyı kapattığımda sitem silinir mi?', a: 'Hayır. TUVAL tüm değişikliklerinizi anlık olarak tarayıcınızın yerel belleğine (localStorage) kaydeder ve son 3 projenizi güvenle saklar.' },
      { q: 'İndirdiğim sitede TUVAL logosu veya reklam çıkar mı?', a: 'Kesinlikle hayır. İndirdiğiniz HTML, CSS ve görsel dosyaları %100 temiz, reklamsız ve filigransızdır; tüm hakları size aittir.' },
    ],
  },
  {
    slug: 'ucretsiz-alan-adi-ve-hosting-cloudflare-pages',
    cat: 'seo',
    catLabel: 'SEO & Yayınlama',
    date: '5 Aralık 2026',
    isoDate: '2026-12-05',
    readMin: '6 dk okuma',
    image: 'assets/images/templates/workspace-laptop.webp',
    title: 'Ücretsiz Web Sitesi Nasıl Yayınlanır? Cloudflare Pages, Netlify Drop ve GitHub Pages',
    seoTitle: 'Ücretsiz Web Sitesi Yayınlama Rehberi: Cloudflare Pages, Netlify & GitHub Pages',
    desc: 'TUVAL ile indirdiğiniz .ZIP web sitesini 0 TL maliyetle, sınırsız bant genişliği ve ücretsiz HTTPS SSL sertifikasıyla Cloudflare Pages, Netlify Drop veya GitHub Pages üzerinden canlıya alma rehberi.',
    keywords: 'ücretsiz web sitesi yayınlama, cloudflare pages ücretsiz hosting, netlify drop zip yayınlama, github pages rehberi, ücretsiz ssl web sitesi',
    ctaHref: '../rehber.html',
    ctaLabel: 'İnteraktif Yayın Rehberini Aç →',
    toc: [
      { id: 'neden-statik', label: 'Neden Statik Yayınlama Daha Hızlı ve Ücretsiz?' },
      { id: 'cloudflare', label: 'Yöntem 1: Cloudflare Pages (Sınırsız Trafik)' },
      { id: 'netlify', label: 'Yöntem 2: Netlify Drop (10 Saniyede Sürükle-Bırak)' },
      { id: 'github', label: 'Yöntem 3: GitHub Pages (Açık Kaynak & Ücretsiz)' },
      { id: 'domain', label: 'Özel .com / .com.tr Alan Adı Bağlama' },
    ],
    bodyHtml: `
      <p>TUVAL'de tasarladığınız web sitesi saf <strong>HTML5 + CSS3 + JavaScript</strong> olarak dışa aktarıldığı için veritabanı veya ağır sunucu ücreti gerektirmez. Bu sayede dünyanın en hızlı global CDN altyapılarında <strong>tamamen ücretsiz</strong> barındırabilirsiniz.</p>

      <h2 id="neden-statik">Neden Statik Barındırma (Hosting) Tercih Etmelisiniz?</h2>
      <ul>
        <li><strong>Sıfır Aylık Sunucu Ücreti:</strong> Cloudflare Pages, Netlify ve GitHub Pages statik siteler için cömert ücretsiz katmanlar sunar.</li>
        <li><strong>Otomatik HTTPS (SSL):</strong> Kilit simgeli güvenli bağlantı dakikalar içinde otomatik tanımlanır.</li>
        <li><strong>Yüksek Güvenlik ve Hız:</strong> Saldırıya açık sunucu yazılımı olmadığı için hacklenme riski sıfıra yakındır ve sayfalar milisaniyede açılır.</li>
      </ul>

      <h2 id="cloudflare">Yöntem 1: Cloudflare Pages (Önerilen · Sınırsız Bant Genişliği)</h2>
      <ol>
        <li>TUVAL'de <strong>Yayınla (.ZIP İndir)</strong> düğmesine basarak sitenizin <code>.ZIP</code> paketini bilgisayarınıza indirin.</li>
        <li>Ücretsiz bir Cloudflare hesabı açın ve <em>Workers &amp; Pages → Create → Pages → Direct Upload</em> seçeneğine tıklayın.</li>
        <li>Projenize bir ad verin (ör. <code>markam</code> → <code>markam.pages.dev</code>) ve indirdiğiniz <code>.ZIP</code> dosyasını sürükleyip bırakın.</li>
        <li><strong>Deploy site</strong> dediğiniz anda siteniz 300+ küresel veri merkezinde HTTPS ile yayına girer!</li>
      </ol>

      <h2 id="netlify">Yöntem 2: Netlify Drop (10 Saniyede Sürükle-Bırak)</h2>
      <p>Kayıt olmadan bile hızlıca denemek için <code>app.netlify.com/drop</code> sayfasını açın, TUVAL'den indirdiğiniz klasörü ekrana sürükleyin. 10 saniye içinde herkese açık bir <code>.netlify.app</code> adresi üretilir.</p>

      <h2 id="github">Yöntem 3: GitHub Pages</h2>
      <p>Özellikle geliştiriciler, öğrenciler ve CV siteleri için idealdir. Yeni bir GitHub deposu oluşturun, <code>index.html</code> ve <code>assets/</code> klasörünü yükleyin, <em>Settings → Pages → Branch: main</em> ayarını açın. Siteniz <code>kullaniciadiniz.github.io</code> adresinde süresiz yayında kalır.</p>

      <h2 id="domain">Özel Alan Adı (.com / .tr) Nasıl Bağlanır?</h2>
      <p>İleride kendi <code>sitem.com</code> veya <code>markam.tr</code> adresinizi aldığınızda Cloudflare Pages içindeki <strong>Custom Domains</strong> sekmesine alan adınızı yazmanız yeterlidir. DNS kayıtları otomatik ayarlanır ve SSL sertifikanız 2 dakikada aktifleşir.</p>
    `,
    faqs: [
      { q: 'Cloudflare Pages ücretsiz planda trafik sınırı var mı?', a: 'Hayır. Cloudflare Pages statik dosyalar için sınırsız istek ve sınırsız bant genişliğini ücretsiz planda sunar.' },
      { q: 'TUVAL .ZIP paketinde SEO dosyaları da geliyor mu?', a: 'Evet. İndirdiğiniz pakette tüm HTML sayfalarına ek olarak robots.txt, sitemap.xml, OpenGraph etiketleri, README.md ve BASLANGIC-REHBERI.html otomatik oluşturulur.' },
    ],
  },
  {
    slug: 'figma-webflow-wix-tuval-karsilastirma',
    cat: 'karsilastirma',
    catLabel: 'Platform Karşılaştırma',
    date: '5 Aralık 2026',
    isoDate: '2026-12-05',
    readMin: '6 dk okuma',
    image: 'assets/images/templates/editorial-grid.webp',
    title: 'Figma, Webflow, Wix ve TUVAL Karşılaştırması: Hangisi Neden Daha Avantajlı?',
    seoTitle: 'Figma vs Webflow vs Wix vs TUVAL Karşılaştırması (2026) — Ücretsiz Alternatif',
    desc: 'Tasarım yapıp koda aktarmak veya 0 kodla web sitesi yayınlamak isteyenler için Figma, Webflow, Wix ve TUVAL (web.haking.tr) özellik, kod çıktısı, hız ve maliyet karşılaştırması.',
    keywords: 'figma alternatifi ücretsiz, webflow ücretsiz alternatifi, wix yerine ne kullanılır, figma kod aktarma, tuval vs webflow, tuval vs figma',
    ctaHref: '../index.html',
    ctaLabel: 'TUVAL Figma-to-Code Motorunu Dene →',
    toc: [
      { id: 'tablo', label: 'Özellik Karşılaştırma Tablosu' },
      { id: 'figma-farki', label: 'Figma Yerine Neden TUVAL?' },
      { id: 'webflow-wix', label: 'Webflow ve Wix Sınırları vs TUVAL Özgürlüğü' },
      { id: 'kimler-icin', label: 'Kim Hangi Aracı Seçmeli?' },
    ],
    bodyHtml: `
      <p>Web tasarımı dünyasında araçlar genellikle ikiye bölünür: <strong>Figma</strong> gibi harika tasarım yapan ama canlı çalışan siteyi doğrudan kodlamayan araçlar veya <strong>Wix / Webflow</strong> gibi görsel site kuran ama temiz kodu dışa aktarmak için aylık yüksek dolar bazlı abonelik isteyen platformlar. <strong>TUVAL</strong> bu iki dünyayı tek ücretsiz sekmede birleştirir.</p>

      <h2 id="tablo">2026 Platform Karşılaştırma Tablosu</h2>
      <div class="compare-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Özellik</th>
              <th class="col-tuval">TUVAL (web.haking.tr)</th>
              <th>Figma</th>
              <th>Webflow</th>
              <th>Wix</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Üyelik &amp; Kredi Kartı</td><td class="col-tuval"><strong>Gerekmez (%100 Ücretsiz)</strong></td><td>Hesap Zorunlu</td><td>Hesap + Plan Sınırı</td><td>Hesap Zorunlu</td></tr>
            <tr><td>Filigransız Temiz HTML/CSS .ZIP</td><td class="col-tuval"><strong>Ücretsiz &amp; Sınırsız</strong></td><td>Üçüncü Parti Eklenti</td><td>Ücretli Plan</td><td>Desteklemiyor</td></tr>
            <tr><td>React (JSX) / Tailwind / Vue 3 Aktarımı</td><td class="col-tuval"><strong>Dahili (1 Tık)</strong></td><td>Dev Mode (Ücretli)</td><td>Yok</td><td>Yok</td></tr>
            <tr><td>Dahili VS Code Monaco + Emmet IDE</td><td class="col-tuval"><strong>Var (Canlı Önizleme)</strong></td><td>Yok</td><td>Sadece Embed</td><td>Kısıtlı Velo</td></tr>
            <tr><td>Sanal Mock REST API + 3 Cihaz Matrisi</td><td class="col-tuval"><strong>Var</strong></td><td>Yok</td><td>Yok</td><td>Yok</td></tr>
            <tr><td>İzleme / Reklam Çerezi</td><td class="col-tuval"><strong>0 Takip Çerezi</strong></td><td>Var</td><td>Var</td><td>Var</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="figma-farki">Figma Kullanıcıları Neden TUVAL'i Tercih Ediyor?</h2>
      <p>Figma'da bir arayüz çizdiğinizde onu gerçek çalışan bir web sitesine çevirmek için ya <em>Dev Mode</em> ücreti ödersiniz ya da CSS'i baştan yazarsınız. TUVAL'de ise tuvalde tasarladığınız her bileşen zaten gerçek, mobil uyumlu DOM elementidir. Üst çubuktaki <strong>React / Tailwind</strong> düğmesine bastığınızda tasarımınız anında temiz <code>App.jsx</code>, <code>Tailwind CSS</code> veya <code>App.vue</code> koduna dönüşür ve dahili Monaco IDE'de canlı çalışır.</p>

      <h2 id="webflow-wix">Webflow ve Wix'in Kilitlenmesine Karşı Tam Kod Sahipliği</h2>
      <p>Wix'te sitenizi başka bir sunucuya taşıyamazsınız; abonelik bittiğinde siteniz kapanır. Webflow'da ise kod indirme özelliği ücretli çalışma alanı gerektirir. TUVAL'de ise <strong>tüm kaynak kodları her an ücretsiz indirir</strong>, Cloudflare Pages veya kendi sunucunuzda ömür boyu özgürce barındırırsınız.</p>

      <h2 id="kimler-icin">Özet: Kimler İçin İdeal?</h2>
      <ul>
        <li><strong>Sıfır kod bilgisi olan girişimci &amp; esnaf:</strong> 30 şablon + 62 blokla dakikalar içinde işletme sitesi.</li>
        <li><strong>UI tasarımcıları:</strong> Görsel tasarımı doğrudan React/Tailwind/Vue koduna çevirme.</li>
        <li><strong>Yazılım geliştiriciler &amp; öğrenciler:</strong> Kurulumsuz tarayıcı içi VS Code IDE + Mock API + 3 Cihaz Matrisi.</li>
      </ul>
    `,
    faqs: [
      { q: 'TUVAL ile üretilen React veya Tailwind kodlarını kendi Next.js / Vite projemde kullanabilir miyim?', a: 'Evet! Figma-to-Code penceresinden Kodu Kopyala düğmesine basıp üretilen JSX bileşenini veya Tailwind HTML yapısını doğrudan Vite, Next.js veya Remix projenize yapıştırabilirsiniz.' },
    ],
  },
  {
    slug: 'tarayicida-vscode-alternatifi-online-kod-editoru',
    cat: 'gelistirici',
    catLabel: 'VS Code & Geliştirici',
    date: '5 Aralık 2026',
    isoDate: '2026-12-05',
    readMin: '6 dk okuma',
    image: 'assets/images/templates/workspace-laptop.webp',
    title: 'Bilgisayara VS Code Kurmadan Tarayıcıda Kod Yazma: Emmet, IntelliSense, React & Mock API',
    seoTitle: 'Tarayıcıda VS Code Alternatifi: Emmet & React Destekli Online Kod Editörü | TUVAL',
    desc: 'Bilgisayara hiçbir program kurmadan tarayıcıda masaüstü VS Code konforuyla HTML, CSS, JavaScript, React ve Vue yazın: Emmet Tab, otomatik etiket kapama, global arama ve Sanal Mock API.',
    keywords: 'tarayıcıda vscode, online kod editörü, webde ücretsiz kod yazma sitesi, online emmet html editör, ücretsiz codepen alternatifi, online react ide',
    ctaHref: '../index.html?mode=code',
    ctaLabel: 'VS Code Web IDE\'yi Hemen Aç →',
    toc: [
      { id: 'emmet', label: 'Emmet Kısaltmaları (Tab ile Anında Kod Üret)' },
      { id: 'oto-tamamlama', label: 'Otomatik Etiket Kapatma, Renk Seçici & Tailwind' },
      { id: 'global-arama', label: 'Çok Dosyalı Global Arama (Ctrl+Shift+F) & PC Klasörü' },
      { id: 'mock-matris', label: 'Sanal Mock REST API & 3 Cihaz Senkron Matrisi' },
    ],
    bodyHtml: `
      <p>Okul bilgisayarında, iş yerinde veya hızlı bir prototip geliştirirken bilgisayara VS Code, Node.js ve paket yöneticisi kurmak dakikalar alabilir. <strong>TUVAL Kod &amp; Test IDE</strong>, masaüstü VS Code'un kendi editör çekirdeği olan <strong>Monaco Engine</strong> üzerine kurulu gelişmiş web çalışma alanıdır.</p>

      <h2 id="emmet">1. Emmet Kısaltmaları ile Saniyeler İçinde HTML &amp; CSS Yazın</h2>
      <p>TUVAL Monaco Editörde Emmet yerleşik ve sıfır gecikmeyle çalışır. Aşağıdaki kısaltmaları yazıp <code>Tab</code> tuşuna basmanız yeterlidir:</p>
      <pre><code>/* HTML Dosyasında Yaz + Tab Bas */
!                       → Tam Türkçe HTML5 şablonu
div.card&gt;h2+p+a.btn     → Kart + başlık + paragraf + buton
ul.menu&gt;li*4&gt;a{Link $}  → 4 öğeli numaralı menü listesi
.tv-grid-3&gt;.tv-card*3   → 3 sütunlu duyarlı kart ızgarası

/* CSS Dosyasında Yaz + Tab Bas */
df      → display: flex;
flc     → display: flex; align-items: center; justify-content: center;
m16     → margin: 16px;
p24     → padding: 24px;
br12    → border-radius: 12px;
glass   → Glassmorphism cam efekti CSS bloğu</code></pre>

      <h2 id="oto-tamamlama">2. Otomatik Kapanan Etiketler, Linked Editing &amp; Tailwind IntelliSense</h2>
      <ul>
        <li><strong>Auto-Close &amp; Auto-Rename Tags:</strong> <code>&lt;section&gt;</code> yazdığınızda kapanış etiketi <code>&lt;/section&gt;</code> otomatik eklenir; açılış etiketini <code>&lt;article&gt;</code> diye değiştirdiğinizde kapanışı eşzamanlı güncellenir.</li>
        <li><strong>120+ Tailwind &amp; TUVAL Sınıf Önerisi:</strong> <code>class=""</code> veya <code>className=""</code> içine yazarken tüm Tailwind utility sınıfları otomatik listelenir.</li>
        <li><strong>Satır İçi Renk Seçici &amp; Sticky Scroll:</strong> CSS renk kodlarının yanında tıklanabilir renk kutuları görünür; uzun dosyalarda içinde bulunduğunuz fonksiyon/bölüm üstte sabitlenir.</li>
      </ul>

      <h2 id="global-arama">3. Tüm Proje Dosyalarında Ara &amp; Değiştir (Ctrl+Shift+F) + Yerel PC Klasörü</h2>
      <p>Sol araç çubuğundaki büyüteç ikonuna veya <code>Ctrl+Shift+F</code> kısayoluna basarak projenizdeki tüm HTML, CSS, JS ve JSX dosyalarında anında arama yapabilir, satıra zıplayabilir veya tek tıkla toplu değiştirme uygulayabilirsiniz. Ayrıca <strong>PC Klasörü</strong> düğmesiyle bilgisayarınızdaki gerçek klasörü doğrudan açıp diske kaydedebilirsiniz.</p>

      <h2 id="mock-matris">4. Backend Kurmadan Sanal Mock REST API &amp; 3 Cihaz Matrisi</h2>
      <p>Frontend geliştirirken backend'i beklemek zorunda değilsiniz: <strong>Sanal Mock REST API</strong> panelinden <code>GET /api/urunler</code> gibi sahte uç noktalar tanımlayıp gecikme (ms) ve <code>500</code> hata kaosu test edebilirsiniz. Üstteki <strong>Matris 3×</strong> düğmesiyle aynı anda Mobil (390px), Tablet (768px) ve Masaüstü (1280px) ekranlarını senkron kaydırmayla test edersiniz.</p>
    `,
    faqs: [
      { q: 'React, Vue, Tailwind veya Three.js paketlerini nasıl eklerim?', a: 'Sol araç çubuğundaki Paketler (CDN) simgesinden 16 hazır framework arasında tek tıkla seçim yapabilir veya cdnjs üzerinden binlerce paketi anında arayıp projenize dahil edebilirsiniz.' },
      { q: 'Prettier otomatik biçimlendirme var mı?', a: 'Evet. Shift+Alt+F kısayolu veya editör üstündeki Prettier düğmesiyle HTML, CSS, JS ve JSX dosyalarınızı Prettier 3 standartlarında anında düzenleyebilirsiniz.' },
    ],
  },
  {
    slug: 'restoran-kafe-ucretsiz-qr-menu-sitesi-yapma',
    cat: 'rehber',
    catLabel: 'İşletme Rehberi',
    date: '5 Aralık 2026',
    isoDate: '2026-12-05',
    readMin: '5 dk okuma',
    image: 'assets/images/templates/cafe-artisan.webp',
    title: 'Restoran ve Kafeler İçin Komisyonsuz, Ücretsiz QR Menü Web Sitesi Nasıl Yapılır?',
    seoTitle: 'Ücretsiz QR Menü Web Sitesi Nasıl Yapılır? Restoran & Kafe Rehberi | TUVAL',
    desc: 'Aylık abonelik ve komisyon ödemeden restoran, kafe veya pastaneniz için mobil uyumlu fotoğraflı QR menü web sitesi hazırlayın ve masalara basılabilir mini QR kodunuzu üretin.',
    keywords: 'ücretsiz qr menü yapma, kafe qr menü sitesi, restoran web sitesi şablonu, komisyonsuz dijital menü, ücretsiz kafe sitesi',
    ctaHref: '../index.html?mode=visual&tpl=restoran-qr-menu',
    ctaLabel: 'Restoran QR Menü Şablonunu Aç →',
    toc: [
      { id: 'neden-kendi-qr', label: 'Neden Aylık QR Menü Platformlarına Bağlı Kalmamalısınız?' },
      { id: 'menu-olusturma', label: '3 Dakikada Kategorili & Fiyatlı Menü Hazırlama' },
      { id: 'qr-cikti', label: 'Masaüstü Baskı İçin Net QR Kod & WhatsApp Sipariş' },
    ],
    bodyHtml: `
      <p>Kafe ve restoranlarda basılı menüler fiyat güncellemelerinde yüksek matbaa maliyeti çıkarırken, ücretli QR menü uygulamaları her ay düzenli aidat talep eder. <strong>TUVAL</strong> ile kendi işletmenize ait, süresiz ücretsiz ve reklamsız bir QR menü web sitesi kurabilirsiniz.</p>

      <h2 id="neden-kendi-qr">Neden Kendi QR Menü Sitenize Sahip Olmalısınız?</h2>
      <ul>
        <li><strong>Sıfır Aylık Aidat:</strong> Cloudflare Pages veya Netlify'a yüklediğinizde yıllık hiçbir yazılım kirası ödemezsiniz.</li>
        <li><strong>Anında Fiyat Güncelleme:</strong> TUVAL'de projeniz tarayıcınızda saklı kalır; tek bir rakamı değiştirip 10 saniyede güncelleyebilirsiniz.</li>
        <li><strong>Google Haritalar &amp; WhatsApp Rezervasyon:</strong> Müşteriler menüye bakarken aynı sayfadan tek tıkla WhatsApp'tan masa ayırtabilir.</li>
      </ul>

      <h2 id="menu-olusturma">3 Dakikada Fotoğraflı QR Menü Kurulumu</h2>
      <ol>
        <li><a href="../sablon/restoran-qr-menu.html">Restoran QR Menü</a> veya <a href="../sablon/kafe-restoran.html">Zanaat Kafe</a> şablonunu tuvalde açın.</li>
        <li>Sol paneldeki <strong>Menü &amp; Fiyat Listesi</strong> ve <strong>Sekmeli İçerik (Tabs)</strong> bloklarıyla Kahveler, Tatlılar ve Ana Yemekler kategorilerini düzenleyin.</li>
        <li><strong>Çalışma Saatleri &amp; Şube</strong> ve <strong>Canlı Google Harita</strong> bloklarını sürükleyip bırakarak adresinizi ekleyin.</li>
      </ol>

      <h2 id="qr-cikti">Canlı Mobil Önizleme ve Baskıya Hazır Mini QR</h2>
      <p>Üst menüdeki <strong>Mobil QR</strong> düğmesiyle hazırladığınız menüyü hemen kendi telefonunuzda canlı test edin. Cloudflare Pages ile ücretsiz yayınladıktan sonra sitenizin adresini QR koda dönüştürüp masalara yerleştirin — müşterileriniz uygulama indirmeden 1 saniyede menünüzü açsın.</p>
    `,
    faqs: [
      { q: 'Menüye kendi yemek ve kahve fotoğraflarımı ekleyebilir miyim?', a: 'Evet. Telefonunuzdan veya bilgisayarınızdan çektiğiniz fotoğrafları doğrudan tuvaldeki görsellerin üzerine sürükleyip bırakmanız yeterlidir.' },
    ],
  },
  {
    slug: 'google-seo-100-puan-web-sitesi-nasil-hazirlanir',
    cat: 'seo',
    catLabel: 'SEO & Yayınlama',
    date: '5 Aralık 2026',
    isoDate: '2026-12-05',
    readMin: '6 dk okuma',
    image: 'assets/images/templates/architecture-interior.webp',
    title: 'Google\'da İlk Sayfaya Çıkmak İçin 100/100 Teknik SEO Kontrol Listesi',
    seoTitle: 'Google SEO 100 Puan Web Sitesi Nasıl Hazırlanır? (2026 Teknik SEO Rehberi)',
    desc: 'Web sitenizin Google aramalarında üst sıralara çıkması için başlık hiyerarşisi (H1-H2), meta description, WebP görseller, alt etiketleri, JSON-LD yapısal veri ve sitemap.xml kontrol listesi.',
    keywords: 'google seo 100 puan, web sitesi seo nasıl yapılır, teknik seo kontrol listesi 2026, json-ld sitemap rehberi, site hızı artırma',
    ctaHref: '../index.html?mode=visual',
    ctaLabel: 'Canlı SEO Röntgeni ile Test Et →',
    toc: [
      { id: 'baslik-meta', label: '1. Tek H1 Başlık, Net Title ve Meta Açıklama' },
      { id: 'hiz-webp', label: '2. Görsel Boyutu, WebP ve Alt Etiketleri' },
      { id: 'sitemap-jsonld', label: '3. sitemap.xml, robots.txt ve JSON-LD' },
      { id: 'tuval-rontgen', label: '4. TUVAL Canlı SEO Röntgeni Nasıl Kullanılır?' },
    ],
    bodyHtml: `
      <p>Harika görünen bir web sitesi, Google tarafından doğru anlaşılmadığında organik ziyaretçi çekemez. İyi haber şu: Teknik SEO'nun %90'ı birkaç net mühendislik kuralına dayanır ve TUVAL bunların çoğunu sizin yerinize otomatikleştirir.</p>

      <h2 id="baslik-meta">1. Sayfa Başına Tek H1, 55 Karakter Title ve 155 Karakter Açıklama</h2>
      <p>Google her sayfanın ne hakkında olduğunu ilk olarak <code>&lt;title&gt;</code>, <code>&lt;meta name="description"&gt;</code> ve ana <code>&lt;h1&gt;</code> başlığından okur. Hedef anahtar kelimenizi doğal bir cümle içinde bu üç alanda mutlaka geçirin.</p>

      <h2 id="hiz-webp">2. Hafif WebP Görseller ve Eksiksiz alt="" Açıklamaları</h2>
      <p>3–5 MB boyutunda sıkıştırılmamış PNG fotoğraflar mobil hızı öldürür. TUVAL'e masaüstünden fotoğraf sürüklediğinizde görsel otomatik olarak hafif <strong>WebP</strong> formatına küçültülür. Sağ paneldeki <em>Google SEO görsel açıklaması (alt)</em> alanını doldurarak Google Görseller'den de trafik kazanabilirsiniz.</p>

      <h2 id="sitemap-jsonld">3. sitemap.xml, robots.txt ve JSON-LD Yapısal Veri</h2>
      <p>Çok sayfalı bir siteniz varsa (Ana Sayfa, Hakkımızda, Hizmetler, İletişim), arama botlarının tüm sayfaları hızlıca keşfetmesi için <code>sitemap.xml</code> dosyası şarttır. TUVAL'de <strong>Yayınla (.ZIP)</strong> dediğinizde tüm sayfalarınız otomatik <code>sitemap.xml</code>, <code>robots.txt</code>, OpenGraph kartları ve JSON-LD şemasıyla birlikte paketlenir.</p>

      <h2 id="tuval-rontgen">4. Yayınlamadan Önce TUVAL Canlı SEO Röntgeni'ni Çalıştırın</h2>
      <p>Tuval üst barındaki <strong>Skor: 100/100</strong> düğmesine tıkladığınızda TUVAL sayfanızı gerçek zamanlı tarar; Google arama sonucu önizlemesini gösterir, link atanmamış boş butonları listeler ve eksik görsel <code>alt</code> etiketlerini tek tıkla otomatik tamamlar.</p>
    `,
    faqs: [
      { q: 'Sitemi Google\'a nasıl hızlıca kaydettiririm?', a: 'Sitenizi Cloudflare Pages veya Netlify ile yayınladıktan sonra Google Search Console hesabınıza sitenizi ekleyin ve TUVAL\'in otomatik ürettiği sitemap.xml bağlantısını gönderin.' },
    ],
  },
  {
    slug: 'fotografli-cv-ve-portfoy-sitesi-hazirlama',
    cat: 'rehber',
    catLabel: 'Kariyer & CV',
    date: '5 Aralık 2026',
    isoDate: '2026-12-05',
    readMin: '5 dk okuma',
    image: 'assets/images/templates/cv-portrait.webp',
    title: 'İş Başvurularında Öne Çıkaran Ücretsiz Fotoğraflı Kişisel CV & Portföy Sitesi Hazırlama',
    seoTitle: 'Ücretsiz Fotoğraflı CV ve Portföy Web Sitesi Nasıl Yapılır? | TUVAL',
    desc: 'Klasik PDF özgeçmişin ötesine geçin: portre fotoğraf alanı, yetenek barları, deneyim zaman çizelgesi, indirilebilir PDF CV butonu ve canlı proje vitrini içeren ücretsiz kişisel web sitesi kurun.',
    keywords: 'ücretsiz cv sitesi yapma, fotoğraflı cv web sitesi, kişisel portföy sitesi ücretsiz, öğrenci portföy sitesi, yazılımcı cv şablonu',
    ctaHref: '../index.html?mode=visual&tpl=kisisel-cv',
    ctaLabel: 'Fotoğraflı Pro CV Şablonunu Aç →',
    toc: [
      { id: 'neden-cv-site', label: 'İşe Alım Uzmanları Neden Kişisel Web Sitesi Sever?' },
      { id: 'olmazsa-olmaz', label: 'Etkili Bir CV Sitesinde Bulunması Gereken 5 Bölüm' },
      { id: 'hizli-kurulum', label: '5 Dakikada Yayına Hazırlama' },
    ],
    bodyHtml: `
      <p>LinkedIn profilinizde veya iş başvuru e-postanızda kendi adınızı taşıyan temiz, hızlı ve fotoğraflı bir kişisel CV web sitesi paylaşmak, yüzlerce standart PDF başvurusu arasından ilk saniyede sıyrılmanızı sağlar.</p>

      <h2 id="neden-cv-site">İşe Alım Uzmanları Neden Kişisel CV Sitesine Dikkat Eder?</h2>
      <ul>
        <li><strong>Canlı Proje Kanıtı:</strong> Yaptığınız işleri, ekran görüntülerini, GitHub veya Behance bağlantılarını tek ekranda gösterirsiniz.</li>
        <li><strong>Tek Tıkla İletişim:</strong> İK uzmanları telefon numaranızı kopyalamakla uğraşmadan tek tıkla e-posta veya LinkedIn üzerinden ulaşır.</li>
        <li><strong>Güncel Kalır:</strong> Yeni bir proje bitirdiğinizde PDF'i yeniden göndermek yerine web sitenizi güncellemeniz yeterlidir.</li>
      </ul>

      <h2 id="olmazsa-olmaz">Etkili Bir Kişisel CV &amp; Portföy Sitesinin 5 Temel Bölümü</h2>
      <ol>
        <li><strong>Portreli Giriş (Hero):</strong> Net bir portre fotoğrafı, uzmanlık unvanınız, 2 cümlelik değer özetiniz ve "İletişime Geç" butonu.</li>
        <li><strong>Yetenek &amp; Uzmanlık Barları:</strong> Sol paneldeki <em>Yetenek / İlerleme Çubuğu</em> bloğuyla teknik ve dil becerilerinizi görselleştirin.</li>
        <li><strong>Öne Çıkan 3 Proje Kartı:</strong> Her projenin görseli, rolünüz ve ölçülebilir çıktısı.</li>
        <li><strong>PDF Özgeçmiş İndirme Bandı:</strong> Geleneksel PDF talep eden firmalar için <em>PDF İndirme Bandı</em> bloğu ekleyin.</li>
        <li><strong>Sosyal Medya &amp; İletişim Barı:</strong> LinkedIn, GitHub, e-posta ve WhatsApp bağlantıları.</li>
      </ol>

      <h2 id="hizli-kurulum">5 Dakikada Başla ve Ücretsiz Yayınla</h2>
      <p><a href="../sablon/kisisel-cv.html">Fotoğraflı Pro CV</a> veya <a href="../sablon/yazilim-freelancer.html">Yazılım &amp; Freelancer Portföy</a> şablonunu açın, portre fotoğrafınızı masaüstünden sürükleyip bırakın, metinleri güncelleyin ve GitHub Pages veya Cloudflare Pages üzerinde ömür boyu ücretsiz yayınlayın.</p>
    `,
    faqs: [
      { q: 'Üniversite öğrencisi veya yeni mezun olarak ücretsiz kullanabilir miyim?', a: 'Evet. TUVAL %100 ücretsizdir ve üyelik gerektirmez. Öğrenciler, yazılımcılar, tasarımcılar ve akademisyenler için sınırsız kullanım sunar.' },
    ],
  },
];

// 1. Generate each /makale/<slug>.html article page
for (const art of ARTICLES) {
  const canonical = `https://web.haking.tr/makale/${art.slug}.html`;
  const ogImg = `https://web.haking.tr/${art.image}`;
  const related = ARTICLES.filter((a) => a.slug !== art.slug).slice(0, 3);

  const tocHtml = art.toc
    .map((t) => `<a href="#${t.id}">${esc(t.label)}</a>`)
    .join('\n              ');

  const faqHtml = art.faqs
    .map(
      (f, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}>
            <summary>${esc(f.q)}</summary>
            <p>${esc(f.a)}</p>
          </details>`
    )
    .join('\n          ');

  const relatedHtml = related
    .map(
      (r) => `<article class="diff-card tpl-card">
            <div class="tpl-card-media"><img src="../${r.image}" alt="${esc(r.title)}" loading="lazy"></div>
            <div class="tpl-card-body">
              <span class="diff-badge">${esc(r.catLabel.toLocaleUpperCase('tr-TR'))} · ${esc(r.readMin)}</span>
              <h3>${esc(r.title)}</h3>
              <p>${esc(r.desc)}</p>
              <div class="tpl-card-actions">
                <a class="diff-try" href="${r.slug}.html">Makaleyi Oku →</a>
              </div>
            </div>
          </article>`
    )
    .join('\n          ');

  const ldGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: art.title,
        description: art.desc,
        image: ogImg,
        datePublished: art.isoDate,
        dateModified: TODAY,
        inLanguage: 'tr-TR',
        mainEntityOfPage: canonical,
        author: { '@type': 'Person', name: 'Halit Güneş', url: 'https://haking.tr/hakkimda.html' },
        publisher: {
          '@type': 'Organization',
          name: 'TUVAL by HaKING',
          url: 'https://web.haking.tr/',
          logo: { '@type': 'ImageObject', url: 'https://web.haking.tr/assets/images/brand/logo-192.png' },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'TUVAL Stüdyo', item: 'https://web.haking.tr/' },
          { '@type': 'ListItem', position: 2, name: 'Makaleler & Güncellemeler', item: 'https://web.haking.tr/makaleler.html' },
          { '@type': 'ListItem', position: 3, name: art.title, item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: art.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const pageHtml = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(art.seoTitle)}</title>
  <meta name="description" content="${esc(art.desc)}">
  <meta name="keywords" content="${esc(art.keywords)}">
  <meta name="author" content="Halit Güneş">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#141413">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="../favicon.ico?v=${VER}" sizes="any">
  <link rel="apple-touch-icon" href="../assets/images/brand/apple-touch-icon.png?v=${VER}">

  <meta property="og:type" content="article">
  <meta property="og:site_name" content="TUVAL — web.haking.tr">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(art.seoTitle)}">
  <meta property="og:description" content="${esc(art.desc)}">
  <meta property="og:image" content="${ogImg}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(art.seoTitle)}">
  <meta name="twitter:description" content="${esc(art.desc)}">
  <meta name="twitter:image" content="${ogImg}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap&subset=latin,latin-ext" rel="stylesheet">
  <script src="../assets/js/theme-init.js?v=${VER}"></script>
  <link rel="stylesheet" href="../assets/css/tokens.css?v=${VER}">
  <link rel="stylesheet" href="../assets/css/about.css?v=${VER}">

  <script type="application/ld+json">
${JSON.stringify(ldGraph, null, 2)}
  </script>
</head>
<body>
  <header class="about-nav">
    <div class="about-nav-inner">
      <a class="about-brand" href="../index.html">
        <img src="../assets/images/brand/logo-64.png?v=${VER}" alt="TUVAL logosu" width="34" height="34">
        <div>TUVAL <small>Makaleler &amp; Rehber</small></div>
      </a>
      <nav class="about-nav-links" aria-label="Ana menü">
        <a class="abtn hide-mob" href="../makaleler.html">Tüm Makaleler</a>
        <a class="abtn hide-mob" href="../sablonlar.html">36 Şablon</a>
        <a class="abtn hide-mob" href="../kodsuz-site-yap.html">Kodsuz Site</a>
        <a class="abtn hide-mob" href="../ucretsiz-kod-editoru.html">Kod IDE</a>
        <a class="abtn hide-mob" href="../hakkinda.html">Hakkında</a>
        <button type="button" class="abtn" id="about-theme-btn">Tema</button>
        <a class="abtn abtn-primary" href="${art.ctaHref}">Stüdyoyu Aç →</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="about-hero" style="padding-bottom:32px;">
      <div class="wrap">
        <nav class="tpl-detail-bc" aria-label="Sayfa konumu">
          <a href="../index.html">TUVAL Stüdyo</a><span>›</span>
          <a href="../makaleler.html">Makaleler &amp; Güncellemeler</a><span>›</span>
          <strong>${esc(art.catLabel)}</strong>
        </nav>
        <span class="eyebrow">${esc(art.catLabel.toLocaleUpperCase('tr-TR'))} · TUVAL REHBERİ</span>
        <h1 style="max-width:24ch;">${esc(art.title)}</h1>
        <div class="art-meta-row">
          <span>Yazar: <strong>Halit Güneş (HaKING)</strong></span>
          <span>·</span>
          <time datetime="${art.isoDate}">${esc(art.date)}</time>
          <span>·</span>
          <span>${esc(art.readMin)}</span>
        </div>
        <div class="hero-ctas">
          <a class="abtn abtn-primary" href="${art.ctaHref}">${esc(art.ctaLabel)}</a>
          <a class="abtn" href="../sablonlar.html">36 Ücretsiz Şablonu Gör</a>
        </div>
      </div>
    </section>

    <section class="sec" style="padding-top:34px;">
      <div class="wrap art-shell">
        <article class="art-prose">
          <div class="art-feature-media" style="max-height:380px;">
            <img src="../${art.image}" alt="${esc(art.title)}" width="1200" height="750">
          </div>
          ${art.bodyHtml}

          <div style="margin-top:16px;">
            <h2>Sıkça Sorulan Sorular</h2>
            <div class="faq-list" style="margin-top:12px;">
              ${faqHtml}
            </div>
          </div>
        </article>

        <aside class="art-aside">
          <div class="art-toc-card">
            <h3>İçindekiler</h3>
            <nav class="art-toc-list">
              ${tocHtml}
            </nav>
          </div>
          <div class="art-toc-card" style="background:linear-gradient(145deg, color-mix(in srgb, var(--cyan-soft) 68%, var(--bg-panel)), var(--bg-panel));border-color:rgba(59,99,255,0.4);">
            <h3>Hemen Ücretsiz Dene</h3>
            <p style="margin:0;font-size:0.83rem;color:var(--ink-2);line-height:1.5;">74 hazır blok, 36 şablon, Figma-to-Code (React/Tailwind/Vue) ve Emmet'li VS Code Web IDE tek sekmede.</p>
            <a class="abtn abtn-primary" href="${art.ctaHref}" style="width:100%;justify-content:center;">${esc(art.ctaLabel)}</a>
            <a class="abtn" href="../makaleler.html" style="width:100%;justify-content:center;">← Tüm Makaleler</a>
          </div>
        </aside>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow">Okumaya Devam Et</span>
          <h2>Diğer TUVAL Rehberleri ve Güncellemeler</h2>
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
        <a href="../makaleler.html">Makaleler</a>
        <a href="../sablonlar.html">36 Şablon</a>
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

  fs.writeFileSync(path.join(MAKALE_DIR, `${art.slug}.html`), pageHtml, 'utf8');
}

// 2. Generate makaleler.html (Main Blog, Guides & Changelog Hub)
const featured = ARTICLES[0];
const cardsHtml = ARTICLES.map(
  (a) => `          <article class="diff-card tpl-card" data-cat="${a.cat}">
            <div class="tpl-card-media"><img src="${a.image}" alt="${esc(a.title)}" loading="lazy"></div>
            <div class="tpl-card-body">
              <span class="diff-badge">${esc(a.catLabel.toLocaleUpperCase('tr-TR'))} · ${esc(a.readMin)}</span>
              <h3>${esc(a.title)}</h3>
              <p>${esc(a.desc)}</p>
              <div class="tpl-card-actions">
                <span style="font-size:0.75rem;color:var(--ink-muted);">${esc(a.date)}</span>
                <a class="diff-try" href="makale/${a.slug}.html">Makaleyi Oku →</a>
              </div>
            </div>
          </article>`
).join('\n\n');

const hubLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      name: 'TUVAL Makaleler, Ücretsiz Web Sitesi Rehberleri & Güncelleme Notları',
      url: 'https://web.haking.tr/makaleler.html',
      description: 'Hiç kod bilmeden ücretsiz web sitesi yapma, Cloudflare Pages yayınlama, Figma-Webflow-Wix karşılaştırması, tarayıcıda VS Code kullanımı ve TUVAL sürüm güncelleme notları.',
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: ARTICLES.length,
        itemListElement: ARTICLES.map((a, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: a.title,
          url: `https://web.haking.tr/makale/${a.slug}.html`,
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'TUVAL Stüdyo', item: 'https://web.haking.tr/' },
        { '@type': 'ListItem', position: 2, name: 'Makaleler & Güncellemeler', item: 'https://web.haking.tr/makaleler.html' },
      ],
    },
  ],
};

const makalelerHtml = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>TUVAL Makaleler, Ücretsiz Web Sitesi Rehberleri &amp; Güncelleme Notları | web.haking.tr</title>
  <meta name="description" content="Kod bilmeden ücretsiz web sitesi nasıl yapılır, Cloudflare Pages ile ücretsiz nasıl yayınlanır, Figma vs Webflow vs TUVAL karşılaştırması, tarayıcıda VS Code kullanımı ve TUVAL v13.0 güncelleme notları.">
  <meta name="keywords" content="ücretsiz web sitesi nasıl yapılır, tuval güncelleme notları, cloudflare pages ücretsiz yayınlama, figma alternatifi, tarayıcıda vscode, ücretsiz qr menü yapma, teknik seo rehberi, TUVAL makaleler">
  <meta name="author" content="Halit Güneş">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#141413">
  <link rel="canonical" href="https://web.haking.tr/makaleler.html">
  <link rel="icon" href="favicon.ico?v=${VER}" sizes="any">
  <link rel="apple-touch-icon" href="assets/images/brand/apple-touch-icon.png?v=${VER}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://web.haking.tr/makaleler.html">
  <meta property="og:title" content="TUVAL Makaleler, Rehberler &amp; v13.0 Güncelleme Notları">
  <meta property="og:description" content="Sıfır kodla ücretsiz web sitesi kurma, yayınlama, Google SEO 100/100 ve TUVAL yenilik günlüğü.">
  <meta property="og:image" content="https://web.haking.tr/assets/images/brand/og-web.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap&subset=latin,latin-ext" rel="stylesheet">
  <script src="assets/js/theme-init.js?v=${VER}"></script>
  <link rel="stylesheet" href="assets/css/tokens.css?v=${VER}">
  <link rel="stylesheet" href="assets/css/about.css?v=${VER}">

  <script type="application/ld+json">
${JSON.stringify(hubLd, null, 2)}
  </script>
</head>
<body>
  <header class="about-nav">
    <div class="about-nav-inner">
      <a class="about-brand" href="index.html">
        <img src="assets/images/brand/logo-64.png?v=${VER}" alt="TUVAL logosu" width="34" height="34">
        <div>TUVAL <small>Makaleler &amp; Güncellemeler</small></div>
      </a>
      <nav class="about-nav-links" aria-label="Ana menü">
        <a class="abtn hide-mob" href="sablonlar.html">36 Şablon</a>
        <a class="abtn hide-mob" href="kodsuz-site-yap.html">Kodsuz Site</a>
        <a class="abtn hide-mob" href="ucretsiz-kod-editoru.html">Kod IDE</a>
        <a class="abtn hide-mob" href="rehber.html">Yayın Rehberi</a>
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
          <span class="eyebrow">Bilgi Merkezi · Sürüm Günlüğü · Türkçe Web Rehberleri</span>
          <h1 style="margin:10px 0 10px;font-size:clamp(1.85rem,3.4vw,2.55rem);line-height:1.15;">TUVAL Makaleler &amp; Güncelleme Notları</h1>
          <p>Sıfır kodla ücretsiz web sitesi kurma, Cloudflare Pages üzerinde ücretsiz HTTPS yayınlama, Figma-to-Code karşılaştırmaları, tarayıcı içi VS Code ipuçları ve tüm TUVAL sürüm yenilikleri.</p>
        </div>

        <article class="art-feature-card">
          <div>
            <span class="art-ver-pill">YENİ · TUVAL v16.0 YAYINDA</span>
            <h2 style="margin:12px 0 10px;font-size:clamp(1.35rem,2.4vw,1.9rem);line-height:1.2;">${esc(featured.title)}</h2>
            <p style="margin:0 0 16px;color:var(--ink-2);line-height:1.6;">${esc(featured.desc)}</p>
            <div class="hero-ctas">
              <a class="abtn abtn-primary" href="makale/${featured.slug}.html">Güncelleme Notlarını Oku →</a>
              <a class="abtn" href="index.html">v16.0 Stüdyoyu Aç</a>
            </div>
          </div>
          <div class="art-feature-media">
            <img src="${featured.image}" alt="TUVAL v16.0 yenilik görseli" width="1200" height="750">
          </div>
        </article>

        <div class="gallery-toolbar">
          <div class="filter-bar" role="tablist" aria-label="Makale kategorileri">
            <button type="button" class="filter-btn is-active" data-tpl-filter="all">Tümü (${ARTICLES.length})</button>
            <button type="button" class="filter-btn" data-tpl-filter="guncelleme">Güncelleme Notları</button>
            <button type="button" class="filter-btn" data-tpl-filter="rehber">Sıfır Kod &amp; İşletme</button>
            <button type="button" class="filter-btn" data-tpl-filter="seo">SEO &amp; Yayınlama</button>
            <button type="button" class="filter-btn" data-tpl-filter="gelistirici">VS Code &amp; IDE</button>
            <button type="button" class="filter-btn" data-tpl-filter="karsilastirma">Karşılaştırma</button>
          </div>
          <label for="gallery-search" class="sr-only">Makale ara</label>
          <input id="gallery-search" class="gallery-search" type="search" placeholder="Makale ara (ücretsiz site, QR menü, VS Code, SEO)...">
        </div>

        <div class="diff-grid" id="gallery-grid">
${cardsHtml}
        </div>
      </div>
    </section>
  </main>

  <footer class="about-footer">
    <div class="wrap about-footer-inner">
      <span>© 2026 TUVAL by HaKING · <a href="mailto:web@haking.tr">web@haking.tr</a></span>
      <div class="about-footer-links">
        <a href="index.html">Stüdyo</a>
        <a href="sablonlar.html">36 Şablon</a>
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

fs.writeFileSync(path.join(ROOT, 'makaleler.html'), makalelerHtml, 'utf8');
console.log(`GENERATED makaleler.html + ${ARTICLES.length} SEO articles under /makale/*.html!`);
