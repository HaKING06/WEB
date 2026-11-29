# HaKING WEB Studio PRO (v5.0)

**Canlı Uygulama:** [web.haking.tr](https://web.haking.tr/) · **Hakkında & Karşılaştırma:** [web.haking.tr/hakkinda.html](https://web.haking.tr/hakkinda.html)

Kayıtsız, limitsiz ve %100 ücretsiz tarayıcı içi Frontend Geliştirme, Çoklu Cihaz Test ve Sanal API Laboratuvarı — **CodePen + Polypane + Sanal Mock API + Monaco Diff + AES-GCM Şifreli Paylaşım** tek sekmede.

![HaKING WEB Studio PRO](assets/images/brand/poster-web.webp)

## Diğer Platformlardan Ayıran 6 Ücretsiz Yenilik

1. **Polypane Tarzı Eşzamanlı 3 Cihaz Matrisi (`Matris 3×`) + Görme/WCAG Simülatörü**
   - Mobil (`390px`), Tablet (`768px`) ve Masaüstü (`1280px`) ekranlarını aynı anda yan yana senkron kaydırmayla test edin.
   - Protanopi, Deuteranopi, Tritanopi, Akromatopsi ve Düşük Görme simülasyonu + CSS Izgara Röntgeni + gerçek WCAG 2.1 kontrast oranı denetimi.
2. **Tarayıcı İçi Sanal Mock REST API Sunucusu + Canlı `Ağ (Network)` Sekmesi**
   - Backend kurmadan `/api/...` uç noktaları (`GET`, `POST`, `PUT`, `DELETE`), özel JSON gövdesi, HTTP durum kodu (`200/404/429/500`), yapay ağ gecikmesi (`0–2000ms`) ve Kaos Modu (`503`) tanımlayın.
3. **Canlı Görsel Düzenleyici & Otomatik Tasarım Token Çıkarıcı**
   - Önizlemede metne tıklayıp anında düzenleyin (`index.html`'e işlenir), öğe kaydırıcılarıyla canlı stil verip `styles.css`'e ekleyin, projenin renk/tipografi/yarıçap token'larını **`:root CSS`**, **Tailwind** veya **W3C Design Tokens JSON** olarak dışa aktarın.
4. **Zaman Yolculuğu Snapshot & Gerçek Monaco Yan Yana Diff**
   - Sürüm anlık görüntüleri alın, önceki sürümleri gerçek VS Code Diff editöründe satır satır kıyaslayıp tek tıkla geri yükleyin.
5. **AES-GCM 256-Bit Parolalı Özel Paylaşım (`#enc=`) + Mobil QR Kod**
   - Web Crypto API (`PBKDF2` + `AES-GCM 256`) ile kodunuzu tarayıcıda şifreleyip sunucusuz paylaşın ve canlı QR kodunu telefonunuzdan okutup test edin.
6. **2. Monitörde Canlı Hot-Reload Sekmesi (`live.html`) + Gerçek `.ZIP` Export**
   - `BroadcastChannel` üzerinden çift monitörde kod yazdıkça yenilenen tam ekran Debug sekmesi + JSZip ile çok dosyalı proje arşivi.

## Kurulum & Doğrulama

```bash
npm install
npm run sync:vendor
npm run verify
```

---

Geliştirici: **Halit Güneş** · [haking.tr](https://haking.tr/) · [ai.haking.tr](https://ai.haking.tr/)
