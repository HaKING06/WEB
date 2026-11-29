// Browser-Native AES-GCM 256-Bit Encrypted Private Share Links (#enc=...) + Real Scannable QR Code!
// Zero server, zero login, zero paywall — CodePen Pro's paid "Private Pen" feature, free & end-to-end encrypted.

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

export async function buildEncryptedShareUrl(state, password) {
  if (!crypto?.subtle) throw new Error('Web Crypto API bu tarayıcıda desteklenmiyor');
  const payload = JSON.stringify({
    name: state.name,
    packages: state.packages,
    customCdns: state.customCdns,
    mockRoutes: state.mockRoutes || [],
    activeFile: state.activeFile,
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

  return `${window.location.origin}${window.location.pathname}#enc=${bytesToBase64Url(packed)}`;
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

export function renderQrSvg(container, url, fallbackUrl = 'https://web.haking.tr/') {
  if (!container) return;
  if (typeof window.qrcode !== 'function') {
    container.innerHTML = '<small style="color:var(--ink-muted);">QR motoru yüklenemedi</small>';
    return;
  }
  const fitsDirect = url.length <= 2600;
  const target = fitsDirect ? url : fallbackUrl;
  try {
    const qr = window.qrcode(0, 'L');
    qr.addData(target);
    qr.make();
    const caption = fitsDirect
      ? '<span style="font-family:var(--font-mono);font-size:0.63rem;color:var(--run);">✓ Tam proje QR içinde</span>'
      : '<span style="font-family:var(--font-mono);font-size:0.62rem;color:var(--ink-muted);text-align:center;">Stüdyo QR · Tam kod için üstteki linki kopyala</span>';
    container.innerHTML = qr.createSvgTag({ cellSize: 3, margin: 2, scalable: true }) + caption;
    const svg = container.querySelector('svg');
    if (svg) {
      svg.style.width = '148px';
      svg.style.height = '148px';
      svg.style.borderRadius = '8px';
      svg.style.background = '#ffffff';
      svg.style.padding = '5px';
    }
  } catch {
    container.innerHTML =
      '<div style="padding:10px;font-size:0.72rem;color:var(--ink-muted);text-align:center;">Bağlantıyı üstten kopyalayın.</div>';
  }
}
