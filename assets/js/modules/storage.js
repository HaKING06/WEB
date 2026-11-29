// Multi-file Project Persistence, LZ-String URL Sharing, Real .ZIP Project Export (JSZip) & File/ZIP Importer

import { buildPreviewDocument } from './bundler.js';

const ACTIVE_KEY = 'haking_studio_pro_active_v4';
const SLOTS_KEY = 'haking_studio_pro_slots_v4';

export function decodeSharedHash() {
  try {
    const h = window.location.hash || '';
      if (h.startsWith('#lz=') && window.LZString) {
        const json = window.LZString.decompressFromEncodedURIComponent(h.slice(4));
        if (!json) return null;
        const parsed = JSON.parse(json);
        if (parsed && parsed.files && typeof parsed.files === 'object') return parsed;
      }
    } catch { }
    return null;
  }

export function buildShareUrl(state) {
    const payload = JSON.stringify({
      name: state.name,
      packages: state.packages,
      customCdns: state.customCdns,
      activeFile: state.activeFile,
      files: state.files,
    });
    const compressed = window.LZString
      ? window.LZString.compressToEncodedURIComponent(payload)
      : encodeURIComponent(payload);
    return `${window.location.origin}${window.location.pathname}#lz=${compressed}`;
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
        String(name || 'haking-project')
          .toLocaleLowerCase('tr-TR')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'haking-project'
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

        // Add complete standalone index.html + all separate source files + README.md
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
          `# ${state.name}\n\nBu proje [HaKING WEB Studio](https://web.haking.tr/) ile oluşturulup dışa aktarıldı.\n\n## Dosyalar\n${Object.keys(state.files).map((f) => `- \`${f}\``).join('\n')}\n- \`standalone-bundle.html\` (Doğrudan tarayıcıda açılabilir birleşik sürüm)\n`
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
