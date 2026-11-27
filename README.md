# HaKING WEB (`web.haking.tr`) — v2.0

![HaKING WEB v2.0 Resmi Afişi](assets/images/brand/poster-web.webp)

**HaKING WEB**, Halit Güneş (`HaKING06`) tarafından geliştirilen **15 açık kaynak GitHub projesini** ve **14 canlı `*.haking.tr` web servisini** sıfır harici çalışma zamanı bağımlılığıyla tek merkezde sunan modüler web portfolyosu ve canlı ürün lansman platformudur.

- **Canlı Adres:** [https://web.haking.tr/](https://web.haking.tr/)
- **Ana Yayın & Araçlar Merkezi:** [https://haking.tr/](https://haking.tr/)
- **HaKING AI (Bağımsız Yapay Zekâ Platformu):** [https://ai.haking.tr/](https://ai.haking.tr/)

## v2.0 Mimari Yenilikler

- **Modüler ES6 & Token Tabanlı CSS Mimarisi:** Tek dosyalık eski monolitik yapı ayrıştırılarak `assets/css/{tokens,base,components}.css` ve `assets/js/{data,modules}/*` düzenine taşındı.
- **Gömülü AI Sohbet Kaldırıldı:** Eski API anahtarı enjeksiyonlu gömülü sohbet katmanı ve `deploy.yml` içindeki `sed` yapısı güvenlik ve sade mimari gereği tamamen kaldırıldı; yapay zekâ erişimi doğrudan bağımsız **[ai.haking.tr](https://ai.haking.tr/)** servisine bağlandı.
- **Kürasyonlu 15 Public Ürün Kataloğu:** Kategori filtresi, anlık arama, sıralama (`Öne Çıkanlar / En Güncel / A–Z`), **Izgara / Liste** görünümü ve **Mimari Detay İnceleyici Modalı**.
- **`Ctrl+K` Hızlı Başlatıcı (Command Palette):** Klavyeden saniyeler içinde tüm canlı `*.haking.tr` servislerine ve GitHub depolarına erişim.
- **Tarayıcı İçi Canlı Erişim Telemetrisi:** 15 aktif uç nokta için paralel `no-cors` RTT (ms) doğrulaması ve isteğe bağlı canlı GitHub API tarih senkronizasyonu.
- **Erişilebilirlik & Çift Tema:** Koyu Obsidyen (varsayılan) ve Açık Fildişi tema anahtarı, tam klavye desteği ve sıfır yapay yükleme ekranı.

## Klasör Yapısı

```text
WEB/
├── index.html                    # Ana semantik HTML5 arayüzü
├── 404.html                      # Özel 404 hata sayfası
├── _headers                      # Cloudflare Pages güvenlik & önbellek başlıkları
├── manifest.webmanifest          # PWA manifest
├── robots.txt & sitemap.xml      # Arama motoru yapılandırması
├── assets/
│   ├── css/                      # tokens.css, base.css, components.css
│   ├── js/                       # main.js, data/projects.js, modules/*
│   └── images/                   # Yeni HK Taç logosu, poster-web.webp, og-web.png, 15 proje afişi
├── scripts/
│   └── verify.mjs                # Otomatik bütünlük ve güvenlik doğrulayıcısı
└── .github/workflows/
    └── verify.yml                # GitHub Actions CI doğrulama hattı
```

## Yerel Doğrulama

```bash
node scripts/verify.mjs
```

## Lisans

Bu depo [MIT Lisansı](LICENSE) ile yayımlanmaktadır.
