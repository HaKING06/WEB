// Browser-Native AES-GCM 256-Bit Encrypted Private Share Links (#enc=...) + High-Contrast Instant-Scan QR Renderer!
// Features razor-sharp crispEdges rendering, ISO 4-module white quiet zone, automatic scan-ease meter & 380px Zoom lightbox!

const QR_MAX_SCAN_BYTES = 1800; // Above ~1800 bytes phone cameras struggle on laptop screens; keep QR clean & honest!
const QR_HARD_LIMIT = 2850;

function bytesToBase64Url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(str) {
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const bin = atob(pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function deriveAesKey(password, salt) {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

  export async function buildEncryptedShareUrl(state, password, viewMode = 'studio') {
    if (!crypto?.subtle) throw new Error('Web Crypto API bu tarayıcıda desteklenmiyor');
    const payload = JSON.stringify({
      kind: state.kind || 'code',
      name: state.name,
      remixId: state.remixId,
      html: state.html,
      extraCss: state.extraCss,
      packages: state.packages || [],
      customCdns: state.customCdns || [],
      mockRoutes: state.mockRoutes || [],
      activeFile: state.activeFile || 'index.html',
      files: state.files,
    });
    const compressed = window.LZString
      ? window.LZString.compressToUint8Array(payload)
      : new TextEncoder().encode(payload);

    const salt = crypto.getRandomValues(new Uint8Array(12));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(password, salt);
    const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, compressed);
    const cipher = new Uint8Array(cipherBuf);

    const packed = new Uint8Array(salt.length + iv.length + cipher.length);
    packed.set(salt, 0);
    packed.set(iv, salt.length);
    packed.set(cipher, salt.length + iv.length);

    const query = viewMode === 'preview' ? '?view=preview' : '';
    return `${window.location.origin}${window.location.pathname}${query}#enc=${bytesToBase64Url(packed)}`;
  }

  export async function decryptSharedHash(password) {
    const h = window.location.hash || '';
    if (!h.startsWith('#enc=')) return null;
    const packed = base64UrlToBytes(h.slice(5));
    if (packed.length < 28) throw new Error('Şifreli veri bozuk');
    const salt = packed.slice(0, 12);
    const iv = packed.slice(12, 24);
    const cipher = packed.slice(24);
    const key = await deriveAesKey(password, salt);
    const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
    const bytes = new Uint8Array(plainBuf);
    const json = window.LZString
      ? window.LZString.decompressFromUint8Array(bytes)
      : new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    if (!parsed || !parsed.files) throw new Error('Geçersiz proje yapısı');
    return parsed;
  }

  export function hasEncryptedHash() {
    return (window.location.hash || '').startsWith('#enc=');
  }

  /**
   * Generates an ultra-crisp, ISO-compliant (4-module quiet zone, pure black/white crispEdges) QR SVG.
   */
  function buildCrispQrSvg(targetUrl) {
    const bytes = new TextEncoder().encode(targetUrl).length;
    // Use 'M' error correction for compact URLs (<= 380 bytes) -> extra phone reliability & still low density!
    const ecLevel = bytes <= 380 ? 'M' : 'L';
    const qr = window.qrcode(0, ecLevel);
    qr.addData(targetUrl, 'Byte');
    qr.make();

    const modules = qr.getModuleCount();
    const quiet = 4; // Strict ISO QR 4-module white border!
    const total = modules + quiet * 2;

    // Build single crisp SVG <path> with shape-rendering="crispEdges" (ZERO subpixel gaps or blur!)
    let d = '';
    for (let r = 0; r < modules; r++) {
      for (let c = 0; c < modules; c++) {
        if (qr.isDark(r, c)) {
          d += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="Proje QR Kodu">
    <rect width="100%" height="100%" fill="#ffffff"/>
    <path d="${d}" fill="#000000"/>
  </svg>`;

      return { svg, modules, bytes, ecLevel };
    }

    function openQrZoomOverlay(svgMarkup, metaLabel) {
      const existing = document.getElementById('tuval-qr-zoom');
      if (existing) existing.remove();

      const overlay = document.createElement('div');
      overlay.id = 'tuval-qr-zoom';
      overlay.className = 'qr-zoom-overlay';
      overlay.innerHTML = `
    <div class="qr-zoom-card" role="dialog" aria-modal="true" aria-label="Büyük QR Kod Görünümü">
      <div class="qr-zoom-svg">${svgMarkup}</div>
      <div class="qr-zoom-meta">
        <strong>Telefon Kamerasını Buraya Tut</strong>
        <span>${metaLabel}</span>
      </div>
      <button type="button" class="tbtn tbtn-cyan" style="width:100%;height:34px;">Kapat</button>
    </div>`;
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target.closest('button')) overlay.remove();
      });
      document.body.appendChild(overlay);
    }

    /**
     * Renders a gorgeous, high-contrast, instant-scanning QR SVG inside container.
     * NEVER falls back to the bare homepage!
     */
    export function renderQrSvg(container, url, { qrLiteUrl = '' } = {}) {
      if (!container) return { ok: false, encodedUrl: '' };
      if (typeof window.qrcode !== 'function') {
        container.innerHTML = '<small style="color:var(--ink-muted);">QR motoru yüklenemedi</small>';
        return { ok: false, encodedUrl: '' };
      }

        const encoder = new TextEncoder();
        const primaryBytes = encoder.encode(url).length;
        let targetUrl = url;
        let usedLite = false;

        if (primaryBytes > QR_MAX_SCAN_BYTES && qrLiteUrl && encoder.encode(qrLiteUrl).length <= QR_HARD_LIMIT) {
          targetUrl = qrLiteUrl;
          usedLite = true;
        }

          const targetBytes = encoder.encode(targetUrl).length;
          if (targetBytes > QR_HARD_LIMIT) {
            container.dataset.qrTargetUrl = '';
            container.innerHTML = `<div style="padding:14px;border-radius:10px;border:1px dashed var(--warn);background:var(--warn-soft);color:var(--ink);font-size:0.74rem;line-height:1.5;text-align:center;">
      <strong style="display:block;margin-bottom:4px;color:var(--warn);">QR Boyutu Çok Yüksek (${Math.round(targetBytes / 102.4) / 10} KB)</strong>
      Bu kadar büyük kod kamera tarafından okunamaz.<br>Üstteki <strong>Kopyala</strong> düğmesiyle bağlantıyı WhatsApp veya Telegram'dan telefona gönderin.
    </div>`;
            return { ok: false, encodedUrl: '', bytes: targetBytes };
          }

          try {
            const { svg, modules, bytes } = buildCrispQrSvg(targetUrl);

            let qualityHtml = '';
            if (bytes <= 420) {
              qualityHtml = `<span class="qr-badge qr-badge-fast">● Süper Net QR · Anında Okunur (${bytes} bayt · ${modules}×${modules})</span>`;
            } else if (bytes <= 1150) {
              qualityHtml = `<span class="qr-badge qr-badge-good">● Net QR · Kolay Taranır (${bytes} bayt · ${modules}×${modules})</span>`;
            } else {
              qualityHtml = `<span class="qr-badge qr-badge-dense">● Yoğun QR · Okutmak için Büyüt (${bytes} bayt · ${modules}×${modules})</span>`;
            }

            container.dataset.qrTargetUrl = targetUrl;
            container.dataset.qrModules = String(modules);
            container.innerHTML = `
      <div class="qr-frame-white" title="Büyütmek için tıkla">${svg}</div>
      ${qualityHtml}
      <button type="button" class="tbtn tbtn-xs qr-zoom-btn" style="width:100%;">🔍 QR'ı Tam Ekran Büyüt</button>`;

              const metaLabel = usedLite
                ? `${bytes} bayt · ${modules}×${modules} modül (görseller hafifletildi)`
                : `${bytes} bayt · ${modules}×${modules} modül`;

    const zoomHandler = () => openQrZoomOverlay(svg, metaLabel);
          container.querySelector('.qr-zoom-btn')?.addEventListener('click', zoomHandler);
          container.querySelector('.qr-frame-white')?.addEventListener('click', zoomHandler);

          return { ok: true, encodedUrl: targetUrl, bytes, modules, usedLite };
        } catch (err) {
          container.dataset.qrTargetUrl = '';
          container.innerHTML = `<div style="padding:10px;font-size:0.72rem;color:var(--danger);text-align:center;">QR oluşturulamadı (${err.message || 'kapasite aşımı'}). Üstteki linki kopyalayın.</div>`;
          return { ok: false, encodedUrl: '' };
        }
      }
