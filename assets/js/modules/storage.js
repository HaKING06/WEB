// Multi-file Project Persistence, Ultra-Compact QR Sharing (Direct ?tpl=, Template-Delta #d=, DEFLATE-RAW #zv=/#zc=),
// Legacy #v=/#c=/#lz= Compatibility, Full-Screen Mobile Preview Links (?view=preview), Real .ZIP Export & Importer

import { buildPreviewDocument } from './bundler.js';
import { VISUAL_TEMPLATES, buildBaseSiteCss } from '../data/visual-templates.js';
import { VISUAL_BLOCKS } from '../data/visual-blocks.js';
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

  function bytesToB64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  function b64UrlToBytes(str) {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
    const bin = atob(pad);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function deflateToB64Url(text) {
    if (typeof CompressionStream === 'function') {
      const stream = new Blob([text]).stream().pipeThrough(new CompressionStream('deflate-raw'));
      const buf = await new Response(stream).arrayBuffer();
      return bytesToB64Url(new Uint8Array(buf));
    }
    return null;
  }

    async function inflateFromB64Url(b64u) {
      if (typeof DecompressionStream !== 'function') return null;
      const bytes = b64UrlToBytes(b64u);
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return await new Response(stream).text();
    }

    function parseIdCssRules(extraCss = '') {
      const map = new Map();
      const re = /#([A-Za-z_][\w-]*)\s*\{([^}]+)\}/g;
      let m;
      while ((m = re.exec(extraCss || '')) !== null) {
        const id = m[1];
        const decls = m[2].replace(/\s+/g, ' ').trim();
        if (decls) map.set(id, (map.get(id) ? `${map.get(id)};` : '') + decls);
      }
      return map;
    }

      const UPLOAD_IMAGE_HTML = '<div class="tv-wrap" style="padding:12px 24px;"><img src="" alt="" style="max-width:100%;border-radius:var(--tv-radius);display:block;margin:0 auto;"></div>';

function buildBaseTemplateHtml(tplId, appendedBlocks = []) {
        const tpl = VISUAL_TEMPLATES.find((t) => t.id === tplId);
        if (!tpl) return null;
        let html = tpl.html;
        if (Array.isArray(appendedBlocks) && appendedBlocks.length) {
          for (const bid of appendedBlocks) {
      if (bid === 'upload-image') {
        html += `\n${UPLOAD_IMAGE_HTML}`;
        continue;
      }
            const blk = VISUAL_BLOCKS.find((b) => b.id === bid);
            if (blk && typeof blk.content === 'string') html += `\n${blk.content}`;
          }
        }
        return html;
      }

          /**
           * Computes a tiny Template-Delta object if the user's visual HTML has the same element structure
           * as the base template (+ optional appended standard blocks). Reduces URL from 2,700 bytes to ~70-320 bytes!
           */
          function computeTemplateDelta({ tplId, remixId, name, html, extraCss = '', appendedBlocks = [] }) {
            const baseHtml = buildBaseTemplateHtml(tplId, appendedBlocks);
            if (!baseHtml || typeof DOMParser === 'undefined') return null;

            const parser = new DOMParser();
            const baseDoc = parser.parseFromString(`<div>${baseHtml}</div>`, 'text/html');
            const curDoc = parser.parseFromString(`<div>${html}</div>`, 'text/html');
            const baseEls = [...baseDoc.body.firstElementChild.querySelectorAll('*')];
            const curEls = [...curDoc.body.firstElementChild.querySelectorAll('*')];

            if (baseEls.length !== curEls.length) return null;
            for (let i = 0; i < baseEls.length; i++) {
              if (baseEls[i].tagName !== curEls[i].tagName) return null;
            }

          const idRules = parseIdCssRules(extraCss);
          const tx = [];
          const hr = [];
          const st = [];
          const sr = [];

          for (let i = 0; i < curEls.length; i++) {
            const bEl = baseEls[i];
            const cEl = curEls[i];

            // Leaf text diff
            if (cEl.children.length === 0 && bEl.children.length === 0) {
              const bt = bEl.textContent.replace(/\s+/g, ' ').trim();
              const ct = cEl.textContent.replace(/\s+/g, ' ').trim();
              if (ct !== bt) tx.push([i, ct]);
            }

            // Link href diff
            if (cEl.tagName === 'A') {
              const bh = bEl.getAttribute('href') || '';
              const ch = cEl.getAttribute('href') || '';
              if (ch !== bh) hr.push([i, ch]);
            }

            // Image src diff (skip giant inline base64 images so QR stays clean!)
            if (cEl.tagName === 'IMG') {
              const bs = bEl.getAttribute('src') || '';
              const cs = cEl.getAttribute('src') || '';
              if (cs !== bs) {
                if (cs.startsWith('data:image/') && cs.length > 400) return null;
                sr.push([i, cs]);
              }
            }

            // Style diff (inline style + GrapesJS #id CSS rule folded in!)
            const bStyle = (bEl.getAttribute('style') || '').replace(/\s+/g, ' ').trim();
            const cInline = (cEl.getAttribute('style') || '').replace(/\s+/g, ' ').trim();
            const cid = cEl.getAttribute('id') || '';
            const idRule = cid && idRules.has(cid) ? idRules.get(cid) : '';
            const mergedStyle = [cInline, idRule].filter(Boolean).join('; ').replace(/;;+/g, ';').trim();
            if (mergedStyle && mergedStyle !== bStyle) {
              st.push([i, mergedStyle]);
            }
          }

              const tpl = VISUAL_TEMPLATES.find((t) => t.id === tplId);
              const delta = { t: tplId, r: remixId };
              if(name && name !== tpl?.name) delta.n = name;
            if (appendedBlocks.length) delta.a = appendedBlocks;
            if (tx.length) delta.tx = tx;
            if (hr.length) delta.hr = hr;
            if (st.length) delta.st = st;
            if (sr.length) delta.sr = sr;

            const isExactUnmodified = !delta.n && !delta.a && !delta.tx && !delta.hr && !delta.st && !delta.sr;
            return { delta, isExactUnmodified };
          }

          function reconstructTemplateFromDelta(delta) {
            const baseHtml = buildBaseTemplateHtml(delta.t, delta.a || []);
            if (!baseHtml || typeof DOMParser === 'undefined') return null;

            const parser = new DOMParser();
            const doc = parser.parseFromString(`<div>${baseHtml}</div>`, 'text/html');
            const root = doc.body.firstElementChild;
            const els = [...root.querySelectorAll('*')];

            if (Array.isArray(delta.tx)) {
              for (const [idx, val] of delta.tx) {
                if (els[idx]) els[idx].textContent = val;
              }
            }
            if (Array.isArray(delta.hr)) {
              for (const [idx, val] of delta.hr) {
                if (els[idx]) els[idx].setAttribute('href', val);
              }
            }
            if (Array.isArray(delta.sr)) {
              for (const [idx, val] of delta.sr) {
                if (els[idx]) els[idx].setAttribute('src', val);
              }
            }
            if (Array.isArray(delta.st)) {
              for (const [idx, val] of delta.st) {
                if (els[idx]) els[idx].setAttribute('style', val);
              }
            }

            const tpl = VISUAL_TEMPLATES.find((t) => t.id === delta.t);
            const remixId = delta.r || tpl?.defaultRemix || 'swiss-paper';
            const html = root.innerHTML;
            const fullCss = `${buildBaseSiteCss(remixId).trim()}\n`;

            return {
              kind: 'visual',
              tplId: delta.t,
              name: delta.n || tpl?.name || 'TUVAL Site',
              remixId,
              html,
              extraCss: '',
              packages: [],
              customCdns: [],
              mockRoutes: [],
              activeFile: 'index.html',
              files: { 'index.html': html, 'styles.css': fullCss },
            };
          }

export function stripInlineDataImages(html = '') {
  // Removes every embedded base64 image (<img src>, CSS url()) so share links/QR stay tiny.
  let stripped = false;
  const PLACEHOLDER = 'https://web.haking.tr/assets/images/brand/poster-web.webp';
  let out = String(html || '').replace(/(src|href)=(["'])data:image\/[^"']{100,}\2/gi, (m, attr, q) => {
    stripped = true;
    return attr + '=' + q + PLACEHOLDER + q;
  });
  out = out.replace(/url\((["']?)data:image\/[^)]{100,}\)/gi, () => {
    stripped = true;
    return 'url(' + PLACEHOLDER + ')';
  });
  return { html: out, stripped };
}

          /**
           * Decodes direct ?view=preview&tpl=...&remix=... OR #d= (Template-Delta) OR #zv=/#zc= (DEFLATE-RAW)
           * OR legacy #v= / #c= / #lz= URLs!
           */
          export async function decodeSharedHash(rawHash = window.location.hash || '', rawSearch = window.location.search || '') {
            try {
              const h = String(rawHash || '');
              const p = new URLSearchParams(rawSearch);

              // 0. Direct zero-hash unmodified template preview (?view=preview&tpl=...&remix=...) — ONLY ~72 BYTES!
              if (!h && p.get('view') === 'preview' && p.get('tpl')) {
                const tpl = VISUAL_TEMPLATES.find((t) => t.id === p.get('tpl'));
                if (tpl) {
                  const remixId = p.get('remix') || tpl.defaultRemix || 'swiss-paper';
                  const fullCss = `${buildBaseSiteCss(remixId).trim()}\n`;
                  return {
                    kind: 'visual',
                    tplId: tpl.id,
                    name: tpl.name,
                    remixId,
                    html: tpl.html,
                    extraCss: '',
                    packages: [],
                    customCdns: [],
                    mockRoutes: [],
                    activeFile: 'index.html',
                    files: { 'index.html': tpl.html, 'styles.css': fullCss },
                  };
                }
              }

              // 1. Ultra-compact Template-Delta (#d=...) using DEFLATE-RAW!
              if (h.startsWith('#d=')) {
                const json = await inflateFromB64Url(h.slice(3));
                if (!json) return null;
                const delta = JSON.parse(json);
                if (delta && delta.t) return reconstructTemplateFromDelta(delta);
              }

              // 2. DEFLATE-RAW full visual site (#zv=...)
              if (h.startsWith('#zv=')) {
                const json = await inflateFromB64Url(h.slice(4));
                if (!json) return null;
                const d = JSON.parse(json);
                if (!d || typeof d.h !== 'string') return null;
                const remixId = d.r || 'swiss-paper';
                const extraCss = typeof d.x === 'string' ? d.x : '';
                const fullCss = `${buildBaseSiteCss(remixId).trim()}${extraCss ? `\n\n${extraCss}` : ''}\n`;
                return {
                  kind: 'visual',
                  name: d.n || 'TUVAL Görsel Site',
                  remixId,
                  html: d.h,
                  extraCss,
                  packages: [],
                  customCdns: [],
                  mockRoutes: [],
                  activeFile: 'index.html',
                  files: { 'index.html': d.h, 'styles.css': fullCss },
                };
              }

                  // 3. DEFLATE-RAW full code project (#zc=...)
                  if(h.startsWith('#zc=')) {
                    const json = await inflateFromB64Url(h.slice(4));
                if (!json) return null;
                const d = JSON.parse(json);
                if (!d || !d.f || typeof d.f !== 'object') return null;
                return {
                  kind: 'code',
                  name: d.n || 'TUVAL Kod Projesi',
                  packages: Array.isArray(d.p) ? d.p : [],
                  customCdns: Array.isArray(d.u) ? d.u : [],
                  mockRoutes: Array.isArray(d.m) ? d.m : [],
                  activeFile: d.a || Object.keys(d.f)[0],
                  files: d.f,
                };
              }

                // 4. Legacy LZString formats (#v=, #c=, #lz=) — 100% backward compatible!
                if (!window.LZString) return null;
                if (h.startsWith('#v=')) {
                  const json = window.LZString.decompressFromEncodedURIComponent(h.slice(3));
                  if (!json) return null;
                  const d = JSON.parse(json);
                  if (!d || typeof d.h !== 'string') return null;
                  const remixId = d.r || 'swiss-paper';
                  const extraCss = typeof d.x === 'string' ? d.x : '';
                  const fullCss = `${buildBaseSiteCss(remixId).trim()}${extraCss ? `\n\n${extraCss}` : ''}\n`;
                  return {
                    kind: 'visual',
                    name: d.n || 'TUVAL Görsel Site',
                    remixId,
                    html: d.h,
                    extraCss,
                    packages: [],
                    customCdns: [],
                    mockRoutes: [],
                    activeFile: 'index.html',
                    files: { 'index.html': d.h, 'styles.css': fullCss },
                  };
                }

                if (h.startsWith('#c=')) {
                  const json = window.LZString.decompressFromEncodedURIComponent(h.slice(3));
                  if (!json) return null;
                  const d = JSON.parse(json);
                  if (!d || !d.f || typeof d.f !== 'object') return null;
                  return {
                    kind: 'code',
                    name: d.n || 'TUVAL Kod Projesi',
                    packages: Array.isArray(d.p) ? d.p : [],
                    customCdns: Array.isArray(d.u) ? d.u : [],
                    mockRoutes: Array.isArray(d.m) ? d.m : [],
                    activeFile: d.a || Object.keys(d.f)[0],
                    files: d.f,
                  };
                }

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
             * Builds the SHORTEST POSSIBLE Visual Share URL:
             *   1) Unmodified template + remix -> ?view=preview&tpl=...&remix=... (~72 bytes! Giant QR blocks!)
             *   2) Edited template / Quick Wizard -> ?view=preview#d=<DEFLATE-delta> (~160-380 bytes! Instant scan!)
             *   3) Custom multi-section HTML -> ?view=preview#zv=<DEFLATE-full> (half the size of LZString!)
             */
            export async function buildVisualShareUrl({
              tplId = '',
              name = '',
              remixId = 'swiss-paper',
              html = '',
              extraCss = '',
              appendedBlocks = [],
              viewMode = 'preview',
            }) {
              const base = getBasePath();
              const modeQs = viewMode === 'preview' ? 'view=preview' : 'mode=visual';

              // Strategy 1 & 2: Try Template-Delta encoding!
              if (tplId) {
                const res = computeTemplateDelta({ tplId, remixId, name, html, extraCss, appendedBlocks });
                if (res) {
                  if (res.isExactUnmodified) {
                    return `${base}?${modeQs}&tpl=${encodeURIComponent(tplId)}&remix=${encodeURIComponent(remixId)}`;
                  }
                  const def = await deflateToB64Url(JSON.stringify(res.delta));
                  if (def) {
                    return `${base}?${modeQs}#d=${def}`;
                  }
                }
              }

                // Strategy 3: Full DEFLATE-RAW (#zv=) — ~2× smaller than LZString!
                const payload = { n: name || 'TUVAL Site', r: remixId, h: minifyHtmlForUrl(html) };
                if (extraCss && extraCss.trim()) payload.x = extraCss.trim();
                const json = JSON.stringify(payload);
                const def = await deflateToB64Url(json);
                if (def) {
                  return `${base}?${modeQs}#zv=${def}`;
                }

                  // Fallback for legacy browsers without CompressionStream
                  const lz = window.LZString ? window.LZString.compressToEncodedURIComponent(json) : encodeURIComponent(json);
                  return `${base}?${modeQs}#v=${lz}`;
                }

                /**
                 * Builds ultra-compact DEFLATE-RAW Code IDE Share URL (#zc=...).
                 */
                export async function buildShareUrl(state, viewMode = 'preview') {
                  const payload = {
                    n: state.name || 'TUVAL Proje',
                    f: state.files,
                  };
                  if (state.packages?.length) payload.p = state.packages;
                  if (state.customCdns?.length) payload.u = state.customCdns;
                  if (state.activeFile && state.activeFile !== 'index.html') payload.a = state.activeFile;

                  const allCode = Object.values(state.files || {}).join('\n');
                  const usesMock = (state.mockRoutes || []).some((r) => r.enabled && allCode.includes(r.path));
                  const defaultStr = JSON.stringify(DEFAULT_MOCK_ROUTES);
                  if (usesMock || (state.mockRoutes?.length && JSON.stringify(state.mockRoutes) !== defaultStr)) {
                    payload.m = state.mockRoutes;
                  }

                  const json = JSON.stringify(payload);
                  const query = viewMode === 'preview' ? '?view=preview' : '?mode=code';
                  const def = await deflateToB64Url(json);
                  if (def) {
                    return `${getBasePath()}${query}#zc=${def}`;
                  }

                  const compressed = window.LZString
                    ? window.LZString.compressToEncodedURIComponent(json)
                    : encodeURIComponent(json);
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

                function absolutizeTemplateAssetsForDownload(html = '') {
                  return String(html || '').replace(
                    /(src|href)=(["'])assets\/images\/templates\/([^"']+)\2/gi,
                    '$1=$2https://web.haking.tr/assets/images/templates/$3$2'
                  );
                }

                export function exportSingleHtml(state) {
                  const html = absolutizeTemplateAssetsForDownload(
                    buildPreviewDocument({
                      files: state.files,
                      packages: state.packages,
                      customCdns: state.customCdns,
                      runId: 0,
                      includeBridge: false,
                    })
                  );
                  triggerDownload(new Blob([html], { type: 'text/html;charset=utf-8' }), `${slugify(state.name)}.html`);
                }

                export async function exportProjectZip(state) {
                  if (!window.JSZip) throw new Error('JSZip yüklenemedi');
                  const zip = new window.JSZip();
                  const folder = zip;

                  Object.entries(state.files).forEach(([fname, content]) => {
                    folder.file(fname, fname.endsWith('.html') ? absolutizeTemplateAssetsForDownload(content) : content);
                  });

                  folder.file(
                    'standalone-bundle.html',
                    absolutizeTemplateAssetsForDownload(
                      buildPreviewDocument({
                        files: state.files,
                        packages: state.packages,
                        customCdns: state.customCdns,
                        runId: 0,
                        includeBridge: false,
                      })
                    )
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
