// Multi-file Project Persistence, Compact Visual (#v=) & Code (#c=/#lz=) URL Sharing,
// Full-Screen Mobile Preview Links (?view=preview), Real .ZIP Export (JSZip) & File/ZIP Importer

import { buildPreviewDocument } from './bundler.js';
import { buildBaseSiteCss } from '../data/visual-templates.js';
import { DEFAULT_MOCK_ROUTES } from './mock-api.js';

const ACTIVE_KEY = 'haking_studio_pro_active_v4';
const SLOTS_KEY = 'haking_studio_pro_slots_v4';

  function getBasePath() {
    return `${window.location.origin}${window.location.pathname}`;
  }

  function minifyHtmlForUrl(html = '') {
    return String(html || '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/>\s+</g, '><')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  export function stripInlineDataImages(html = '') {
    // Replace huge uploaded data:image/... strings ONLY when generating an overflow-safe QR preview
    let stripped = false;
    const out = String(html || '').replace(/src=["']data:image\/[^"']{400,}["']/gi, () => {
      stripped = true;
      return 'src="https://web.haking.tr/assets/images/brand/poster-web.webp"';
    });
    return { html: out, stripped };
  }

  /**
   * Decodes #v= (Compact Visual), #c= (Compact Code), or legacy #lz= (Full Code) URLs.
   */
  export function decodeSharedHash(rawHash = window.location.hash || '') {
    try {
        const h = String(rawHash || '');
        if (!window.LZString) return null;

        // 1. Compact Visual Project (#v=...) — reconstructs buildBaseSiteCss(remixId) locally so QR stays super short!
        if (h.startsWith('#v=')) {
          const json = window.LZString.decompressFromEncodedURIComponent(h.slice(3));
          if (!json) return null;
          const p = JSON.parse(json);
          if (!p || typeof p.h !== 'string') return null;
          const remixId = p.r || 'swiss-paper';
          const extraCss = typeof p.x === 'string' ? p.x : '';
          const fullCss = `${buildBaseSiteCss(remixId).trim()}${extraCss ? `\n\n${extraCss}` : ''}\n`;
          return {
            kind: 'visual',
            name: p.n || 'TUVAL Görsel Site',
            remixId,
            html: p.h,
            extraCss,
            packages: [],
            customCdns: [],
            mockRoutes: [],
            activeFile: 'index.html',
            files: {
              'index.html': p.h,
              'styles.css': fullCss,
            },
          };
        }

        // 2. Compact Code Project (#c=...)
        if (h.startsWith('#c=')) {
          const json = window.LZString.decompressFromEncodedURIComponent(h.slice(3));
          if (!json) return null;
          const p = JSON.parse(json);
          if (!p || !p.f || typeof p.f !== 'object') return null;
          return {
            kind: 'code',
            name: p.n || 'TUVAL Kod Projesi',
            packages: Array.isArray(p.p) ? p.p : [],
            customCdns: Array.isArray(p.u) ? p.u : [],
            mockRoutes: Array.isArray(p.m) ? p.m : [],
            activeFile: p.a || Object.keys(p.f)[0],
            files: p.f,
          };
        }

        // 3. Legacy #lz= format (100% backward compatible)
        if (h.startsWith('#lz=')) {
          const json = window.LZString.decompressFromEncodedURIComponent(h.slice(4));
          if (!json) return null;
          const parsed = JSON.parse(json);
          if (parsed && parsed.files && typeof parsed.files === 'object') {
            return { kind: 'code', ...parsed };
          }
        }
    } catch { }
    return null;
  }

    /**
     * Builds ultra-compact Visual Share URL (#v=...) that easily fits in a scannable mobile QR!
     * viewMode: 'preview' (full-screen mobile live site!) | 'studio' (editable inside TUVAL)
     */
    export function buildVisualShareUrl({ name, remixId = 'swiss-paper', html = '', extraCss = '', viewMode = 'preview' }) {
      const payload = {
        n: name || 'TUVAL Site',
        r: remixId,
        h: minifyHtmlForUrl(html),
      };
      if (extraCss && extraCss.trim()) payload.x = extraCss.trim();
      const json = JSON.stringify(payload);
      const compressed = window.LZString
        ? window.LZString.compressToEncodedURIComponent(json)
        : encodeURIComponent(json);
      const query = viewMode === 'preview' ? '?view=preview' : '?mode=visual';
      return `${getBasePath()}${query}#v=${compressed}`;
    }

    /**
     * Builds compact Code IDE Share URL (#c=...).
     */
    export function buildShareUrl(state, viewMode = 'preview') {
      const payload = {
        n: state.name || 'TUVAL Proje',
        f: state.files,
      };
      if (state.packages?.length) payload.p = state.packages;
      if (state.customCdns?.length) payload.u = state.customCdns;
      if (state.activeFile && state.activeFile !== 'index.html') payload.a = state.activeFile;

      // Include mockRoutes ONLY if different from defaults or actually referenced by JS code
      const allCode = Object.values(state.files || {}).join('\n');
      const usesMock = (state.mockRoutes || []).some((r) => r.enabled && allCode.includes(r.path));
      const defaultStr = JSON.stringify(DEFAULT_MOCK_ROUTES);
      if (usesMock || (state.mockRoutes?.length && JSON.stringify(state.mockRoutes) !== defaultStr)) {
        payload.m = state.mockRoutes;
      }

      const json = JSON.stringify(payload);
      const compressed = window.LZString
        ? window.LZString.compressToEncodedURIComponent(json)
        : encodeURIComponent(json);
      const query = viewMode === 'preview' ? '?view=preview' : '?mode=code';
      return `${getBasePath()}${query}#c=${compressed}`;
    }

    export function saveActiveState(state) {
      try {
        localStorage.setItem(ACTIVE_KEY, JSON.stringify(state));
    } catch { }
  }

  export function loadActiveState() {
    try {
      const raw = localStorage.getItem(ACTIVE_KEY);
      if (!raw) return null;
      const p = JSON.parse(raw);
      if (p && p.files && Object.keys(p.files).length) return p;
  } catch { }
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
  const entry = {
    id: `ws_${Date.now()}`,
    name: (state.name || 'Adsız Proje').trim() || 'Adsız Proje',
    savedAt: new Date().toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' }),
    fileCount: Object.keys(state.files).length,
    packages: [...(state.packages || [])],
    customCdns: [...(state.customCdns || [])],
    activeFile: state.activeFile,
    files: { ...state.files },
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

function slugify(name) {
  return (
    String(name || 'tuval-project')
    .toLocaleLowerCase('tr-TR')
    .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'tuval-project'
  );
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

export function exportSingleHtml(state) {
  const html = buildPreviewDocument({
    files: state.files,
    packages: state.packages,
    customCdns: state.customCdns,
    runId: 0,
    includeBridge: false,
  });
  triggerDownload(new Blob([html], { type: 'text/html;charset=utf-8' }), `${slugify(state.name)}.html`);
}

export async function exportProjectZip(state) {
  if (!window.JSZip) throw new Error('JSZip yüklenemedi');
  const zip = new window.JSZip();
  const folder = zip.folder(slugify(state.name));

  Object.entries(state.files).forEach(([fname, content]) => {
    folder.file(fname, content);
  });

  folder.file(
    'standalone-bundle.html',
    buildPreviewDocument({
      files: state.files,
      packages: state.packages,
      customCdns: state.customCdns,
      runId: 0,
      includeBridge: false,
    })
  );

  folder.file(
    'README.md',
      `# ${state.name}\n\nBu proje [TUVAL — web.haking.tr](https://web.haking.tr/) ile oluşturulup dışa aktarıldı.\n\n## Dosyalar\n${Object.keys(state.files).map((f) => `- \`${f}\``).join('\n')}\n- \`standalone-bundle.html\` (Doğrudan tarayıcıda açılabilir birleşik sürüm)\n`
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  triggerDownload(blob, `${slugify(state.name)}.zip`);
}

export async function importLocalFile(file) {
  if (file.name.toLowerCase().endsWith('.zip') && window.JSZip) {
    const zip = await window.JSZip.loadAsync(file);
    const files = {};
    const entries = Object.values(zip.files).filter((f) => !f.dir && /\.(html|css|js|jsx|ts|json|svg|md)$/i.test(f.name));
    for (const ent of entries.slice(0, 20)) {
      const baseName = ent.name.split('/').pop();
      if (baseName && baseName !== 'standalone-bundle.html') {
        files[baseName] = await ent.async('string');
      }
    }
    return { type: 'zip', name: file.name.replace(/\.zip$/i, ''), files };
  }
  const text = await file.text();
  return { type: 'single', filename: file.name, content: text };
}
