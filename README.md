# TUVAL (web.haking.tr) — Sıfır Bulut Kodsuz Web Tasarım Tuvali, AES-256-GCM Şifreli Paylaşım & VS Code Web IDE

**Canlı Uygulama:** [web.haking.tr](https://web.haking.tr/) · **36 Şablon:** [sablonlar.html](https://web.haking.tr/sablonlar.html) · **Makaleler & Güncellemeler:** [makaleler.html](https://web.haking.tr/makaleler.html) · **Yayın Rehberi:** [rehber.html](https://web.haking.tr/rehber.html) · **CV Sitesi:** [cv-sitesi-yap.html](https://web.haking.tr/cv-sitesi-yap.html) · **İşletme Sitesi:** [isletme-sitesi-yap.html](https://web.haking.tr/isletme-sitesi-yap.html) · **Hakkında & Çerezler:** [hakkinda.html](https://web.haking.tr/hakkinda.html) · **İletişim:** [iletisim.html](https://web.haking.tr/iletisim.html)

**TUVAL v16.0**, verilerinizi bulut sunucularına hapsetmeden **%100 tarayıcı içi (Local-First) ve sonsuza dek ücretsiz** çalışan modern web tasarım & geliştirme stüdyosudur. **30 fotoğraflı şablon, 74 sürükle-bırak blok, 6'lı Hızlı Öğe Şeridi, Serbest (X/Y) Bırakma Modu, Tekil Görsel Boyutlandırma, Framer Satır İçi `+ Buraya Ekle` Barı, AES-256-GCM Parolalı Şifreli URL Paylaşımı (`#enc`), %100 Kendi `web.haking.tr/s/...` SQLite Mini QR Altyapısı, Fotoğraftan Marka Paleti, Apple Scroll-Reveal Cilası, Figma-to-Code (React/Tailwind/Vue)** ve **Emmet destekli VS Code Monaco Web IDE** tek sekmede bir araya gelir.

![TUVAL Studio](assets/images/brand/poster-web.webp)

## Temel Yetenekler (v16.0)

- **Sıfır Bulut Güvenliği & AES-256-GCM Şifreli URL Paylaşımı (`#enc`):** Projeleriniz bulut veritabanlarına yüklenmeden yerel tarayıcınızda (veya kendi PC klasörünüzde) kalır. Parolalı Paylaşım ile projeniz Web Crypto API (PBKDF2 150.000 tur + AES-256-GCM) ile tarayıcı içinde şifrelenir; parola asla ağa gitmez.
- **%100 Kendi `web.haking.tr/s/...` Edge Mini QR Altyapımız:** TinyURL veya üçüncü taraf reklamlı kısaltıcılar yok! Cloudflare Workers Free-Tier SQLite Durable Objects (`TuvalShortener`) + Global Edge Cache ile fotoğraf ve video içeren projeler bile 30 karakterlik `https://web.haking.tr/s/xxxxxx` linkine dönüşüp telefon kamerasında milisaniyede açılır.
- **74 Sürükle-Bırak Web Bloğu + 6'lı Hızlı Şerit + Serbest (X/Y) Bırakma:** Sol panelden ister **Akışa Hizala** ile bölümler arasına/kartların içine (fazladan `div` sarmalamadan!), ister **⌖ Serbest (X/Y)** moduyla fareyi bıraktığınız tam koordinata yerleştirin; bölüm arası Framer tarzı `+ Buraya Ekle` ve hızlı `↑ ↓ ⧉ ✕` araçlarını kullanın.
- **Tekil Görsel Boyutlandırma İzolasyonu:** Aynı `<div>` veya galeri ızgarasındaki görsellerden birini boyutlandırdığınızda yalnızca o görsel değişir; kardeş görseller %100 sabit kalır (`selectorManager: { componentFirst: true }` + benzersiz bileşen ID koruması).
- **Obsidian Koyu & Alabaster Açık Raycast/Framer Stüdyo Arayüzü:** Figma/Framer kalitesinde buzlu cam seçim çubuğu, dairesel boyutlandırma noktaları, özel sürgüler ve sıfır taşmalı Cursor seviyesi Kod IDE.
- **Fotoğraftan Marka Paleti + 1-Tık Apple Scroll-Reveal Cilası + Figma-to-Code (React/Tailwind/Vue 3) + Emmet VS Code Web IDE.**
- **36 Hazır Şablon (30 Kodsuz + 6 Kod) · 10 Makale · 51 SEO Sayfası · Sıfır Takip Çerezi · Sonsuza Dek Ücretsiz.**

## Doğrulama

```bash
node scripts/generate-articles.mjs
node scripts/generate-seo-hubs.mjs
node scripts/verify.mjs
```

## Yardım, İş Birliği & Reklam

Teknik destek, şablon önerisi, eğitim/kurum iş birliği veya reklam/sponsorluk için resmi iletişim adresimiz: **[web@haking.tr](mailto:web@haking.tr)**

---

Geliştirici: **Halit Güneş** · [haking.tr](https://haking.tr/) · [ai.haking.tr](https://ai.haking.tr/)
