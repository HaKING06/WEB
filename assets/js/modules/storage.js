// Auto-save, multi-project slots, UTF-8 safe URL hash sharing & standalone HTML export

const ACTIVE_KEY = 'haking_studio_active_v3';
const SLOTS_KEY = 'haking_studio_slots_v3';

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Utf8(b64) {
  const pad = b64.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function decodeSharedHash() {
  try {
    const h = window.location.hash || '';
    if (!h.startsWith('#s=')) return null;
    const raw = fromBase64Utf8(h.slice(3));
    const parsed = JSON.parse(raw);
    if (typeof parsed.html === 'string' && typeof parsed.css === 'string' && typeof parsed.js === 'string') {
      return parsed;
    }
  } catch {}
  return null;
}

export function buildShareUrl(state) {
  const payload = JSON.stringify({
    name: state.name || 'HaKING Çalışması',
    html: state.html,
    css: state.css,
    js: state.js,
  });
  const encoded = toBase64Utf8(payload);
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#s=${encoded}`;
}

export function saveActiveState(state) {
  try {
    localStorage.setItem(ACTIVE_KEY, JSON.stringify(state));
  } catch {}
}

export function loadActiveState() {
  try {
    const raw = localStorage.getItem(ACTIVE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (typeof p.html === 'string') return p;
  } catch {}
  return null;
}

export function getSavedSlots() {
  try {
    return JSON.parse(localStorage.getItem(SLOTS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveSlot(state) {
  const list = getSavedSlots();
  const id = `slot_${Date.now()}`;
  const entry = {
    id,
    name: (state.name || 'Adsız Çalışma').trim() || 'Adsız Çalışma',
    savedAt: new Date().toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' }),
    html: state.html,
    css: state.css,
    js: state.js,
  };
  const next = [entry, ...list.filter((x) => x.name !== entry.name)].slice(0, 20);
  localStorage.setItem(SLOTS_KEY, JSON.stringify(next));
  return next;
}

export function deleteSlot(id) {
  const next = getSavedSlots().filter((x) => x.id !== id);
  localStorage.setItem(SLOTS_KEY, JSON.stringify(next));
  return next;
}

export function buildStandaloneHtml(state) {
  const title = (state.name || 'HaKING WEB Studio Çalışması').replace(/</g, '&lt;');
  return `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>
${state.css}
  </style>
</head>
<body>
${state.html}
  <script>
${state.js}
  <\/script>
</body>
</html>
`;
}

export function downloadStandaloneHtml(state) {
  const content = buildStandaloneHtml(state);
  const slug = (state.name || 'haking-calisma')
    .toLocaleLowerCase('tr-TR')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'haking-calisma';
  const blob = new Blob([content], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
