# HaKING WEB Studio PRO (`web.haking.tr`) — v4.0

![HaKING WEB Studio PRO Resmi Afişi](assets/images/brand/poster-web.webp)

**HaKING WEB Studio PRO**, tarayıcı içinde kurulum ve üyelik gerektirmeden çalışan, **VS Code Monaco Editor**, **Prettier 3 AST biçimlendirici**, **çok dosyalı sanal ES modül paketleyici**, **React 18 JSX (Babel) / Tailwind CSS / Chart.js / Three.js / GSAP CDN yöneticisi**, **canlı JS REPL konsolu**, **DOM Öğe İnceleyici** ve **`.ZIP` proje dışa aktarıcısı** sunan tam kapsamlı web geliştirme stüdyosudur.

- **Canlı Stüdyo:** [https://web.haking.tr/](https://web.haking.tr/)
- **Ana Yayın & Proje Merkezi:** [https://haking.tr/](https://haking.tr/)
- **Bağımsız Yapay Zekâ Platformu:** [https://ai.haking.tr/](https://ai.haking.tr/)

## Mimari & Üretim Kütüphaneleri

- **Editör Motoru:** Resmi VS Code **Monaco Editor (`0.52.2`)** — IntelliSense, dosya bazlı geri alma geçmişi, çoklu imleç, kod katlama, hata tanılama, özel Blueprint Dark/Light temaları.
- **Kod Biçimlendirici:** Yerel paketlenmiş **Prettier 3** (`html`, `postcss`, `babel`, `estree`) — `Shift+Alt+F`.
- **Çok Dosyalı Paketleyici (`bundler.js`):** `.html`, `.css`, `.js`, `.jsx`, `.json` dosyaları arasında sanal modül çözümleme (`import data from './data.json'`) + gerektiğinde otomatik `@babel/standalone` React JSX derlemesi.
- **Paket & CDN Yöneticisi:** 10 hazır framework (Tailwind CSS, React 18, Chart.js, Three.js, GSAP 3, Lucide, Alpine.js, Bootstrap 5, Animate.css, Confetti) + canlı **`cdnjs` API araması**.
- **3 Sekmeli DevTools:** Canlı JavaScript **REPL (`>`)** konsolu, Chrome DevTools tarzı **DOM Öğe İnceleyici (`Öğe Seç`)** ve anlık **DOM / Erişilebilirlik Denetimi**.
- **Dışa / İçe Aktarma & Paylaşım:** **JSZip** ile çok dosyalı `.ZIP` arşivi, tek dosya `.HTML`, yerel `.ZIP / .HTML / .JS` içe aktarma ve **LZ-String** sıkıştırılmış paylaşım bağlantıları (`#lz=...`).

## Geliştirici Komutları

```bash
npm install
npm run sync-vendor
npm run verify
```

## Lisans

[MIT Lisansı](LICENSE) — Halit Güneş (`HaKING06`).
