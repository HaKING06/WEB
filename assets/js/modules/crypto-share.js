// Browser-Native AES-GCM 256-Bit Encrypted Private Share Links (#enc=...) + Guaranteed Exact-URL Scannable QR Code!
// NEVER silently falls back to the homepage URL — the QR ALWAYS encodes the exact project link (or clearly explains QR byte limit).

const QR_MAX_BYTES = 2850; // QR Version 40-L supports up to 2,953 UTF-8 bytes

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
     * Renders a scannable QR SVG that ALWAYS encodes the EXACT project URL (or optional qrLiteUrl if
     * base64 photos made the primary URL >2850 bytes). NEVER falls back to the bare homepage!
     */
    export function renderQrSvg(container, url, { qrLiteUrl = '', note = '' } = {}) {
      if (!container) return { ok: false, encodedUrl: '' };
      if (typeof window.qrcode !== 'function') {
        container.innerHTML = '<small style="color:var(--ink-muted);">QR motoru yüklenemedi</small>';
        return { ok: false, encodedUrl: '' };
      }

      const encoder = new TextEncoder();
      const primaryBytes = encoder.encode(url).length;
      let targetUrl = url;
      let usedLite = false;

      if (primaryBytes > QR_MAX_BYTES && qrLiteUrl && encoder.encode(qrLiteUrl).length <= QR_MAX_BYTES) {
        targetUrl = qrLiteUrl;
        usedLite = true;
      }

      const targetBytes = encoder.encode(targetUrl).length;
      if (targetBytes > QR_MAX_BYTES) {
        container.dataset.qrTargetUrl = '';
        container.innerHTML = `<div style="padding:12px;border-radius:8px;border:1px dashed var(--warn);background:var(--warn-soft);color:var(--ink);font-size:0.72rem;line-height:1.45;text-align:center;">
      <strong style="display:block;margin-bottom:4px;color:var(--warn);">QR Boyut Sınırı (${Math.round(targetBytes / 102.4) / 10} KB / 2.8 KB)</strong>
      Bu proje çok büyük (QR standardı en fazla 2.8 KB taşır).<br>Üstteki <strong>tam bağlantıyı kopyalayarak</strong> WhatsApp/Telegram'dan telefona gönderebilirsin.
    </div>`;
        return { ok: false, encodedUrl: '', bytes: targetBytes };
      }

      try {
        const qr = window.qrcode(0, 'L');
        qr.addData(targetUrl, 'Byte');
        qr.make();
        const badgeText = usedLite
          ? '✓ Proje QR içinde (görseller hafifletildi)'
          : note || `✓ Projenin tam linki QR içinde (${targetBytes} bayt)`;

        container.dataset.qrTargetUrl = targetUrl;
        container.innerHTML =
          qr.createSvgTag({ cellSize: 3, margin: 3, scalable: true }) +
          `<span style="font-family:var(--font-mono);font-size:0.64rem;color:var(--run);text-align:center;line-height:1.35;">${badgeText}</span>`;
        const svg = container.querySelector('svg');
        if (svg) {
          svg.style.width = '168px';
          svg.style.height = '168px';
          svg.style.borderRadius = '10px';
          svg.style.background = '#ffffff';
          svg.style.padding = '6px';
          svg.style.boxShadow = '0 6px 20px rgba(0,0,0,0.22)';
        }
        return { ok: true, encodedUrl: targetUrl, bytes: targetBytes, usedLite };
      } catch (err) {
        container.dataset.qrTargetUrl = '';
        container.innerHTML = `<div style="padding:10px;font-size:0.72rem;color:var(--danger);text-align:center;">QR oluşturulamadı (${err.message || 'kapasite aşımı'}). Üstteki linki kopyalayın.</div>`;
        return { ok: false, encodedUrl: '' };
      }
    }
