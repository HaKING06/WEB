// TUVAL v8.0 Next-Gen No-Code Visual Studio
// Features:
// - 10 Photo-Rich Professional Templates + 26 Wireframe Blocks + 12 Inline SVG Icons
// - True Freeform Positioning ("Serbest Sürükle" Figma Mode + Corner Resize) & X/Y Micro-Nudge Cross-Pad!
// - Direct Link Assignment on ANY Button, Link, Image or Card (URL / WhatsApp / Email / Phone / Section / Sub-Page!)
// - Multi-Page No-Code Site Manager (Ana Sayfa + Hakkımızda + Hizmetler + İletişim -> exports linked multi-page .ZIP!)
// - Live Site Health, SEO, Broken-Link & Google SERP Auditor with 1-Click Focus & Auto-Fix!
// - Entrance Animations + Brand-Harmonized Color Swatches + 10-Second Quick Brand Wizard!

import { VISUAL_BLOCKS, QUICK_ICONS } from '../data/visual-blocks.js';
import { VISUAL_TEMPLATES, EXTRA_PAGE_STARTERS, BRAND_REMIX_THEMES, buildBaseSiteCss } from '../data/visual-templates.js';
import { cleanVisualHtml, extractExtraVisualCss, buildFormattedVisualCode } from './code-cleaner.js';
import { analyzeVisualDocument } from './site-audit.js';

const TAG_LABELS_TR = {
  h1: 'Ana Başlık (H1)',
  h2: 'Bölüm Başlığı (H2)',
  h3: 'Kart Başlığı (H3)',
  p: 'Paragraf Metni',
  a: 'Buton / Bağlantı',
  button: 'Düğme',
  img: 'Görsel / Fotoğraf',
  section: 'Sayfa Bölümü',
  header: 'Üst Menü (Navbar)',
  footer: 'Alt Bilgi (Footer)',
  div: 'Kutu / Kart',
  span: 'Etiket / İkon',
  nav: 'Gezinme Menüsü',
  form: 'İletişim Formu',
  input: 'Form Alanı',
  textarea: 'Mesaj Kutusu',
  details: 'Açılır Soru (SSS)',
  summary: 'Soru Başlığı',
  hr: 'Ayırıcı Çizgi',
};

const ANIM_CLASSES = ['tv-anim-fade', 'tv-anim-up', 'tv-anim-zoom', 'tv-anim-float'];

function rgbToHex(val) {
  if (!val) return '#161614';
  if (val.startsWith('#')) {
    if (val.length === 4) return `#${val[1]}${val[1]}${val[2]}${val[2]}${val[3]}${val[3]}`;
    return val.slice(0, 7);
  }
  const m = String(val).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return '#161614';
  return '#' + [m[1], m[2], m[3]].map((x) => Number(x).toString(16).padStart(2, '0')).join('');
}

function parsePx(val, fallback = 0) {
  const n = parseFloat(String(val || ''));
  return Number.isFinite(n) ? Math.round(n) : fallback;
}

function parseTranslateXY(transformStr = '') {
  const s = String(transformStr || '');
  const m = s.match(/translate\(\s*(-?\d+(?:\.\d+)?)px(?:\s*,\s*(-?\d+(?:\.\d+)?)px)?\s*\)/i);
  if (m) return { x: Math.round(parseFloat(m[1]) || 0), y: Math.round(parseFloat(m[2]) || 0) };
  const mx = s.match(/translateX\(\s*(-?\d+(?:\.\d+)?)px\s*\)/i);
  const my = s.match(/translateY\(\s*(-?\d+(?:\.\d+)?)px\s*\)/i);
  return { x: mx ? Math.round(parseFloat(mx[1])) : 0, y: my ? Math.round(parseFloat(my[1])) : 0 };
}

function compressImageFile(file, maxSide = 1400, quality = 0.82) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve('');
    reader.onload = () => {
      const src = String(reader.result || '');
      if (!/^data:image\/(png|jpe?g|webp|bmp|gif)/i.test(src)) {
        resolve(src);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const cv = document.createElement('canvas');
          cv.width = w;
          cv.height = h;
          cv.getContext('2d').drawImage(img, 0, 0, w, h);
          const out = cv.toDataURL('image/webp', quality);
          resolve(out.length < src.length ? out : src);
        } catch {
          resolve(src);
        }
      };
      img.onerror = () => resolve(src);
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

function slugifyFile(name) {
  const s = String(name || 'sayfa')
    .toLocaleLowerCase('tr-TR')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `${s || 'sayfa'}.html`;
}

export function createVisualStudio({ onSyncToCode, onOpenPublish, onOpenQr, onStateChange, showToast }) {
  let editor = null;
  let currentTemplateId = VISUAL_TEMPLATES[0].id;
  let currentRemixId = VISUAL_TEMPLATES[0].defaultRemix;
  let currentSiteName = VISUAL_TEMPLATES[0].name;
  let appendedBlocks = [];
  let initialized = false;
  let dirty = false;
  let selectedComp = null;
  let freeDragOn = false;
  let auditTimer = null;

  // Multi-Page Site State (starts with Ana Sayfa = index.html; users can add Hakkımızda, İletişim, etc.!)
  let pages = [{ id: 'index', title: 'Ana Sayfa', filename: 'index.html', html: VISUAL_TEMPLATES[0].html }];
  let activePageIdx = 0;

  const markDirty = (notifyRouter = false) => {
    dirty = true;
    scheduleAuditScore();
    onStateChange?.({
      tplId: currentTemplateId,
      remixId: currentRemixId,
      name: currentSiteName,
      dirty: true,
      pushHistory: notifyRouter,
    });
  };

  const getSimulatedDomain = () => {
    const slug =
      String(currentSiteName || 'seninsiten')
        .toLocaleLowerCase('tr-TR')
        .replace(/ç/g, 'c')
        .replace(/ğ/g, 'g')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ş/g, 's')
        .replace(/ü/g, 'u')
        .replace(/[^a-z0-9]+/g, '') || 'seninsiten';
    return `https://${slug.slice(0, 22)}.com`;
  };

  const updateArtboardMeta = (deviceId = 'desktop') => {
    const dimEl = document.getElementById('v-artboard-dim');
    const domEl = document.getElementById('v-artboard-domain');
    if (dimEl) {
      dimEl.textContent =
        deviceId === 'mobile' ? 'Mobil · 390px' : deviceId === 'tablet' ? 'Tablet · 768px' : 'Masaüstü · 100%';
    }
    if (domEl) {
      const pg = pages[activePageIdx];
      const suffix = pg && pg.filename !== 'index.html' ? `/${pg.filename}` : '';
      domEl.textContent = `${getSimulatedDomain()}${suffix}`;
    }
  };

  const renderPageTabs = () => {
    const host = document.getElementById('v-pages-tabs');
    if (!host) return;
    host.innerHTML =
      pages
        .map(
          (pg, i) => `<span class="vpage-pill${i === activePageIdx ? ' is-active' : ''}" data-vpage-i="${i}" title="${pg.filename}">
            <button type="button" class="vpage-switch" data-vpage-switch="${i}">${pg.title}</button>
            ${i > 0 ? `<button type="button" class="vpage-del" data-vpage-del="${i}" title="Sayfayı sil">×</button>` : ''}
          </span>`
        )
        .join('') +
      `<button type="button" class="vpage-add-btn" id="vpage-add-trigger" title="Yeni alt sayfa ekle (Hakkımızda, İletişim, Hizmetler...)">+ Sayfa</button>`;
  };

  const saveCurrentCanvasToActivePage = () => {
    if (!editor || !pages[activePageIdx]) return;
    const rawHtml = editor.getHtml() || '';
    const rawCss = editor.getCss() || '';
    pages[activePageIdx].html = cleanVisualHtml(rawHtml, rawCss);
  };

  const switchToPage = (idx) => {
    if (!editor || idx < 0 || idx >= pages.length || idx === activePageIdx) return;
    saveCurrentCanvasToActivePage();
    activePageIdx = idx;
    const baseCss = buildBaseSiteCss(currentRemixId);
    const extraCss = extractExtraVisualCss(editor.getCss() || '', currentRemixId);
    editor.setComponents(pages[activePageIdx].html);
    editor.setStyle(`${baseCss}${extraCss ? `\n${extraCss}` : ''}`);
    renderPageTabs();
    updateArtboardMeta();
    renderEasyInspector(null);
    scheduleAuditScore();
    showToast(`Sayfa açıldı: ${pages[activePageIdx].title} (${pages[activePageIdx].filename})`);
  };

  const addNewPage = (starterId = 'hakkimizda', customTitle = '') => {
    const ed = ensureInit();
    if (!ed) return;
    saveCurrentCanvasToActivePage();
    const st = EXTRA_PAGE_STARTERS.find((x) => x.id === starterId) || EXTRA_PAGE_STARTERS[0];
    const title = (customTitle || st.title).trim() || 'Yeni Sayfa';
    let filename = customTitle ? slugifyFile(title) : st.filename;
    let n = 2;
    while (pages.some((p) => p.filename === filename)) {
      filename = filename.replace(/\.html$/, '') + `-${n++}.html`;
    }
    const brandName = (currentSiteName || 'MARKA').split('—')[0].trim().toUpperCase();
    const pageHtml = st.html.replace(/>MARKA</g, `>${brandName}<`);
    pages.push({ id: `pg_${Date.now()}`, title, filename, html: pageHtml });
    activePageIdx = pages.length - 1;
    const baseCss = buildBaseSiteCss(currentRemixId);
    ed.setComponents(pageHtml);
    ed.setStyle(baseCss);
    renderPageTabs();
    updateArtboardMeta();
    renderEasyInspector(null);
    markDirty(false);
    showToast(`Yeni sayfa eklendi: ${title} (${filename}) ✓`);
  };

  const getCurrentPaletteSwatches = () => {
    const theme = BRAND_REMIX_THEMES.find((x) => x.id === currentRemixId) || BRAND_REMIX_THEMES[0];
    const v = theme.vars;
    return [v.ink, v.muted, v.accent, v.bg, v.surface, '#e85d2a', '#1f925c'];
  };

  const applyElementLink = (comp, hrefVal, openNewTab) => {
    if (!comp) return;
    const tag = (comp.get('tagName') || 'div').toLowerCase();
    const cleanHref = String(hrefVal || '').trim();
    if (tag === 'a') {
      comp.addAttributes({ href: cleanHref || '#' });
      if (openNewTab) comp.addAttributes({ target: '_blank', rel: 'noopener noreferrer' });
      else comp.removeAttributes(['target', 'rel']);
    } else {
      // Allow direct click link assignment on ANY <button>, card, or image!
      if (cleanHref) {
        const safeUrl = cleanHref.replace(/'/g, "\\'");
        const js = openNewTab ? `window.open('${safeUrl}','_blank','noopener')` : `window.location.href='${safeUrl}'`;
        comp.addAttributes({ 'data-href': cleanHref, onclick: js });
        comp.addStyle({ cursor: 'pointer' });
      } else {
        comp.removeAttributes(['data-href', 'onclick']);
      }
    }
    markDirty(false);
  };

  const setTranslateXY = (comp, x, y) => {
    if (!comp) return;
    if (x === 0 && y === 0) {
      comp.removeStyle('transform');
    } else {
      comp.addStyle({ transform: `translate(${x}px, ${y}px)` });
    }
    const xLbl = document.getElementById('ei-tx-val');
    const yLbl = document.getElementById('ei-ty-val');
    const xRng = document.getElementById('ei-tx-range');
    const yRng = document.getElementById('ei-ty-range');
    if (xLbl) xLbl.textContent = `${x}px`;
    if (yLbl) yLbl.textContent = `${y}px`;
    if (xRng) xRng.value = String(Math.max(-260, Math.min(260, x)));
    if (yRng) yRng.value = String(Math.max(-160, Math.min(160, y)));
    markDirty(false);
  };

  const renderEasyInspector = (comp) => {
    selectedComp = comp || null;
    const host = document.getElementById('easy-inspector');
    if (!host) return;

    if (!comp || comp.get('type') === 'wrapper') {
      const theme = BRAND_REMIX_THEMES.find((x) => x.id === currentRemixId) || BRAND_REMIX_THEMES[0];
      host.innerHTML = `
        <div class="ei-empty">
          <div class="ei-empty-badge">KOLAY DÜZENLEME MODU</div>
          <h4>Herhangi bir öğeye tıkla</h4>
          <p>Bir başlığa, butona, fotoğrafa veya karta tıkladığında <strong>link atama, sağa/sola oynatma, renk, boyut ve animasyon</strong> kontrolleri burada açılır.</p>
          <ol class="ei-steps">
            <li><strong>1.</strong> Değiştirmek istediğin butona, yazıya veya fotoğrafa tıkla.</li>
            <li><strong>2.</strong> Sağdan <strong>Link Ata</strong>, <strong>← → X/Y Oynat</strong> veya <strong>Fotoğraf Değiştir</strong>.</li>
            <li><strong>3.</strong> Üstten <strong>✥ Serbest Sürükle</strong> açarak Figma gibi istediğin yere taşı!</li>
          </ol>
          <div class="ei-active-palette">
            <span>Aktif Renk Kimliği:</span>
            <strong>${theme.name}</strong>
          </div>
          <div class="ei-empty-actions">
            <button type="button" class="tbtn tbtn-cyan tbtn-xs" data-ei-goto-left="wizard">✨ 10 Sn Hızlı Kurulum</button>
            <button type="button" class="tbtn tbtn-xs" data-ei-goto-left="templates">📄 10 Hazır Şablonu Gör</button>
            <button type="button" class="tbtn tbtn-xs" data-ei-goto-left="remix">🎨 10 Marka Renk Teması</button>
          </div>
        </div>`;
      return;
    }

    const tag = (comp.get('tagName') || 'div').toLowerCase();
    const label = TAG_LABELS_TR[tag] || `Öğe (<${tag}>)`;
    const el = comp.getEl();
    const win = el?.ownerDocument?.defaultView;
    const cs = el && win ? win.getComputedStyle(el) : null;
    const style = comp.getStyle() || {};
    const attrs = comp.getAttributes() || {};

    const isImg = tag === 'img' || comp.is('image');
    const canLink = ['a', 'button', 'img', 'div', 'span'].includes(tag);
    const hasOnlyTextChildren =
      !isImg &&
      !['section', 'header', 'footer', 'nav', 'form', 'hr'].includes(tag) &&
      comp.components().every((ch) => ch.is('textnode') || ch.get('type') === 'textnode');
    const currentText = hasOnlyTextChildren ? (el?.innerText || el?.textContent || '').trim() : '';
    const currentHref = attrs.href || attrs['data-href'] || '';
    const currentTarget = attrs.target === '_blank' || String(attrs.onclick || '').includes('window.open');
    const currentSrc = attrs.src || '';

    const fontSizePx = parsePx(style['font-size'] || cs?.fontSize, 16);
    const radiusPx = parsePx(style['border-radius'] || cs?.borderRadius, 0);
    const padPx = parsePx(style['padding'] || style['padding-top'] || cs?.paddingTop, 0);
    const fontWeight = String(style['font-weight'] || cs?.fontWeight || '400');
    const textAlign = String(style['text-align'] || cs?.textAlign || 'left');
    const textColorHex = rgbToHex(style['color'] || cs?.color || '#161614');
    const bgColorHex = rgbToHex(style['background-color'] || cs?.backgroundColor || '#ffffff');
    const { x: tx, y: ty } = parseTranslateXY(style['transform'] || '');
    const classes = comp.getClasses ? comp.getClasses() : [];
    const activeAnim = ANIM_CLASSES.find((c) => classes.includes(c)) || '';
    const swatches = getCurrentPaletteSwatches();

    const pageChips = pages
      .filter((_, i) => i !== activePageIdx)
      .map((p) => `<button type="button" class="ei-link-chip" data-ei-qlink="${p.filename}">📄 ${p.title}</button>`)
      .join('');

    host.innerHTML = `
      <div class="ei-card">
        <div class="ei-sel-head">
          <div>
            <span class="ei-tag-pill">&lt;${tag}&gt;</span>
            <strong>${label}</strong>
          </div>
          <div class="ei-act-row">
            <button type="button" class="mini-icon-btn" data-ei-act="up" title="Yukarı Taşı">↑</button>
            <button type="button" class="mini-icon-btn" data-ei-act="down" title="Aşağı Taşı">↓</button>
            <button type="button" class="mini-icon-btn" data-ei-act="dup" title="Çoğalt">⧉</button>
            <button type="button" class="mini-icon-btn ei-del-btn" data-ei-act="del" title="Sil">✕</button>
          </div>
        </div>

        ${
          hasOnlyTextChildren
            ? `<label class="ei-field">
                <span>Metin İçeriği</span>
                <textarea id="ei-text-input" rows="2" placeholder="Metni buraya yazın...">${currentText.replace(/</g, '&lt;')}</textarea>
              </label>`
            : ''
        }

        ${
          canLink
            ? `<div class="ei-field ei-field-highlight">
                <div class="ei-row-between"><span>🔗 Tıklama Bağlantısı (Link Ata)</span></div>
                <input id="ei-href-input" type="text" value="${currentHref.replace(/"/g, '&quot;')}" placeholder="https://..., #iletisim, mailto:..., tel:...">
                <div class="ei-chip-grid">
                  <button type="button" class="ei-link-chip" data-ei-qlink="https://wa.me/905550000000">💬 WhatsApp</button>
                  <button type="button" class="ei-link-chip" data-ei-qlink="mailto:merhaba@sitem.com">✉ E-posta</button>
                  <button type="button" class="ei-link-chip" data-ei-qlink="tel:+905550000000">📞 Telefon</button>
                  <button type="button" class="ei-link-chip" data-ei-qlink="#iletisim">⬇ İletişim</button>
                  ${pageChips}
                </div>
                <label class="ei-check">
                  <input id="ei-target-chk" type="checkbox" ${currentTarget ? 'checked' : ''}> Yeni sekmede aç
                </label>
              </div>`
            : ''
        }

        ${
          isImg
            ? `<div class="ei-field ei-field-highlight">
                <span>📷 Görsel / Fotoğraf</span>
                <label class="tbtn tbtn-cyan tbtn-xs" style="width:100%;cursor:pointer;height:30px;">
                  Bilgisayardan Fotoğraf Yükle
                  <input id="ei-img-file" type="file" accept="image/*" hidden>
                </label>
                <input id="ei-img-src" type="text" value="${currentSrc.startsWith('data:') ? '(Yerel fotoğraf yüklendi)' : currentSrc.replace(/"/g, '&quot;')}" placeholder="https://... görsel adresi">
                <input id="ei-img-alt" type="text" value="${(attrs.alt || '').replace(/"/g, '&quot;')}" placeholder="Google SEO görsel açıklaması (alt)">
              </div>`
            : ''
        }

        <div class="ei-field">
          <div class="ei-row-between">
            <span>✥ Konum &amp; Sağa/Sola Oynat</span>
            <button type="button" class="ei-mini-link" data-ei-nudge="reset">Sıfırla</button>
          </div>
          <div class="ei-nudge-pad">
            <button type="button" class="ei-nudge-btn" data-ei-nudge="left" title="Sola 8px kaydır">← Sol</button>
            <button type="button" class="ei-nudge-btn" data-ei-nudge="up" title="Yukarı 8px kaydır">↑</button>
            <button type="button" class="ei-nudge-btn" data-ei-nudge="down" title="Aşağı 8px kaydır">↓</button>
            <button type="button" class="ei-nudge-btn" data-ei-nudge="right" title="Sağa 8px kaydır">Sağ →</button>
          </div>
          <div class="ei-row-between" style="margin-top:4px;"><span>Yatay (X)</span><code id="ei-tx-val">${tx}px</code></div>
          <input id="ei-tx-range" type="range" min="-260" max="260" step="2" value="${Math.max(-260, Math.min(260, tx))}">
          <div class="ei-row-between"><span>Dikey (Y)</span><code id="ei-ty-val">${ty}px</code></div>
          <input id="ei-ty-range" type="range" min="-160" max="160" step="2" value="${Math.max(-160, Math.min(160, ty))}">
        </div>

        ${
          !isImg
            ? `<div class="ei-field">
                <div class="ei-row-between"><span>Yazı Boyutu</span><code id="ei-fs-val">${fontSizePx}px</code></div>
                <input id="ei-fs-range" type="range" min="12" max="72" value="${Math.min(72, Math.max(12, fontSizePx))}">
                <div class="ei-seg-row">
                  <button type="button" class="ei-seg${Number(fontWeight) < 600 ? ' is-active' : ''}" data-ei-fw="400">Normal</button>
                  <button type="button" class="ei-seg${Number(fontWeight) >= 600 && Number(fontWeight) < 750 ? ' is-active' : ''}" data-ei-fw="700">Kalın</button>
                  <button type="button" class="ei-seg${Number(fontWeight) >= 750 ? ' is-active' : ''}" data-ei-fw="800">Ekstra</button>
                </div>
                <div class="ei-seg-row">
                  <button type="button" class="ei-seg${textAlign === 'left' || textAlign === 'start' ? ' is-active' : ''}" data-ei-align="left">Sola</button>
                  <button type="button" class="ei-seg${textAlign === 'center' ? ' is-active' : ''}" data-ei-align="center">Orta</button>
                  <button type="button" class="ei-seg${textAlign === 'right' || textAlign === 'end' ? ' is-active' : ''}" data-ei-align="right">Sağa</button>
                </div>
              </div>

              <div class="ei-field">
                <div class="ei-row-between"><span>Yazı Rengi</span><input id="ei-color-pick" type="color" value="${textColorHex}" class="ei-color-input"></div>
                <div class="ei-swatches">
                  ${swatches.map((c) => `<button type="button" class="ei-swatch" data-ei-color="${c}" style="background:${c};" title="${c}"></button>`).join('')}
                </div>
              </div>`
            : ''
        }

        <div class="ei-field">
          <div class="ei-row-between"><span>Arka Plan Rengi</span><input id="ei-bg-pick" type="color" value="${bgColorHex}" class="ei-color-input"></div>
          <div class="ei-swatches">
            <button type="button" class="ei-swatch ei-swatch-none" data-ei-bg="transparent" title="Şeffaf">∅</button>
            ${swatches.map((c) => `<button type="button" class="ei-swatch" data-ei-bg="${c}" style="background:${c};" title="${c}"></button>`).join('')}
          </div>
        </div>

        <div class="ei-field">
          <div class="ei-row-between"><span>Köşe Yuvarlaklığı</span><code id="ei-rad-val">${radiusPx}px</code></div>
          <input id="ei-rad-range" type="range" min="0" max="44" value="${Math.min(44, Math.max(0, radiusPx))}">
          <div class="ei-row-between" style="margin-top:4px;"><span>İç Boşluk (Padding)</span><code id="ei-pad-val">${padPx}px</code></div>
          <input id="ei-pad-range" type="range" min="0" max="80" value="${Math.min(80, Math.max(0, padPx))}">
        </div>

        <div class="ei-field">
          <span>✨ Giriş Animasyonu</span>
          <select id="ei-anim-select" class="zoom-select" style="width:100%;height:28px;">
            <option value=""${activeAnim === '' ? ' selected' : ''}>Yok (Sabit)</option>
            <option value="tv-anim-fade"${activeAnim === 'tv-anim-fade' ? ' selected' : ''}>Yumuşak Belir (Fade)</option>
            <option value="tv-anim-up"${activeAnim === 'tv-anim-up' ? ' selected' : ''}>Yukarı Kay (Slide Up)</option>
            <option value="tv-anim-zoom"${activeAnim === 'tv-anim-zoom' ? ' selected' : ''}>Yakınlaş (Zoom In)</option>
            <option value="tv-anim-float"${activeAnim === 'tv-anim-float' ? ' selected' : ''}>Hafif Yüz (Float)</option>
          </select>
        </div>

        <button type="button" class="tbtn tbtn-xs" data-ei-act="reset-style" style="width:100%;">↺ Bu Öğenin Özel Stilini Sıfırla</button>
      </div>`;
  };

  // Live Site Health / SEO Audit Badge + Interactive Modal
  const runLiveAudit = () => {
    if (!editor) return null;
    const doc = editor.Canvas.getDocument();
    return analyzeVisualDocument(doc, { siteName: currentSiteName, domain: getSimulatedDomain() });
  };

  const scheduleAuditScore = () => {
    clearTimeout(auditTimer);
    auditTimer = setTimeout(() => {
      const res = runLiveAudit();
      const pill = document.getElementById('v-audit-score-pill');
      if (res && pill) {
        pill.textContent = `${res.score}/100`;
        pill.dataset.tier = res.score >= 85 ? 'good' : res.score >= 60 ? 'warn' : 'low';
      }
    }, 350);
  };

  const renderAuditModal = () => {
    const body = document.getElementById('audit-modal-body');
    const modal = document.getElementById('audit-modal');
    if (!body || !modal) return;
    const res = runLiveAudit();
    if (!res) return;

    const tierColor = res.score >= 85 ? 'var(--run)' : res.score >= 60 ? 'var(--warn)' : 'var(--danger)';

    body.innerHTML = `
      <div class="audit-hero-row">
        <div class="audit-score-ring" style="border-color:${tierColor};color:${tierColor};">
          <strong>${res.score}</strong><span>/100</span>
        </div>
        <div style="flex:1;min-width:0;">
          <strong style="display:block;font-size:0.95rem;color:var(--ink);">Canlı Site Sağlık, SEO &amp; Link Röntgeni</strong>
          <p style="margin:3px 0 0;font-size:0.76rem;color:var(--ink-muted);">Yayınlamadan önce boş butonları, eksik fotoğraf açıklamalarını ve Google arama görünümünü tek tıkla denetle.</p>
        </div>
      </div>

      <div class="audit-serp-card">
        <div class="audit-serp-lbl">GOOGLE ARAMA ÖNİZLEMESİ</div>
        <div class="audit-serp-url">${res.serp.url}</div>
        <div class="audit-serp-title">${res.serp.title.replace(/</g, '&lt;')}</div>
        <div class="audit-serp-desc">${res.serp.desc.replace(/</g, '&lt;')}</div>
      </div>

      <div class="audit-checks-list">
        ${res.checks
          .map(
            (c) => `<div class="audit-row ${c.ok ? 'is-ok' : c.warn ? 'is-warn' : 'is-bad'}">
              <span class="audit-ico">${c.ok ? '✓' : c.warn ? '!' : '✕'}</span>
              <div><strong>${c.title}</strong><small>${c.detail}</small></div>
            </div>`
          )
          .join('')}
      </div>

      ${
        res.brokenLinks.length
          ? `<div class="audit-broken-box">
              <strong>🔗 Henüz Link Atanmamış Butonlar (${res.brokenLinks.length})</strong>
              <div class="audit-broken-list">
                ${res.brokenLinks
                  .slice(0, 6)
                  .map(
                    (b, i) => `<button type="button" class="tbtn tbtn-xs" data-audit-focus-link="${i}">🎯 "${b.label.replace(/</g, '&lt;')}" → Seç &amp; Link Ata</button>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${
          res.missingAlts > 0
            ? `<button type="button" class="tbtn tbtn-cyan" id="audit-autofix-alt-btn" style="flex:1;height:34px;">✨ Eksik Görsel Alt Etiketlerini Otomatik Düzelt (${res.missingAlts})</button>`
            : ''
        }
        <button type="button" class="tbtn tbtn-run" id="audit-go-publish-btn" style="flex:1;height:34px;">🚀 Siteyi SEO .ZIP Olarak Yayınla</button>
      </div>`;

    body.querySelectorAll('[data-audit-focus-link]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = res.brokenLinks[Number(btn.dataset.auditFocusLink)];
        if (!item?.el || !editor) return;
        const wrapper = editor.getWrapper();
        const findCompByEl = (c) => {
          if (c.getEl() === item.el) return c;
          const children = c.components();
          for (let i = 0; i < children.length; i++) {
            const hit = findCompByEl(children.at(i));
            if (hit) return hit;
          }
          return null;
        };
        const targetComp = findCompByEl(wrapper);
        modal.hidden = true;
        if (targetComp) {
          editor.select(targetComp);
          try {
            item.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          } catch {}
          setTimeout(() => document.getElementById('ei-href-input')?.focus(), 120);
          showToast(`"${item.label}" seçildi — sağdan hemen linkini ata 🔗`);
        }
      });
    });

    document.getElementById('audit-autofix-alt-btn')?.addEventListener('click', () => {
      if (!editor) return;
      const fixAlt = (c) => {
        if ((c.get('tagName') || '').toLowerCase() === 'img' && !(c.getAttributes()?.alt || '').trim()) {
          c.addAttributes({ alt: `${currentSiteName} görseli` });
        }
        c.components().forEach(fixAlt);
      };
      fixAlt(editor.getWrapper());
      markDirty(false);
      renderAuditModal();
      showToast('Tüm görsellere SEO alt açıklaması eklendi ✓');
    });

    document.getElementById('audit-go-publish-btn')?.addEventListener('click', async () => {
      modal.hidden = true;
      const code = await getCleanCode();
      if (code) onOpenPublish?.(code);
    });

    modal.hidden = false;
  };

  const ensureInit = () => {
    if (initialized && editor) return editor;
    if (typeof window.grapesjs === 'undefined') {
      showToast('Görsel stüdyo motoru (GrapesJS) henüz yükleniyor…');
      return null;
    }

    editor = window.grapesjs.init({
      container: '#gjs-canvas',
      height: '100%',
      width: '100%',
      storageManager: false,
      noticeOnUnload: false,
      canvas: {
        styles: [
          'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
        ],
      },
      blockManager: { appendTo: '#gjs-blocks-hidden' },
      layerManager: { appendTo: '#gjs-layers' },
      traitManager: { appendTo: '#gjs-traits' },
      styleManager: {
        appendTo: '#gjs-styles',
        sectors: [
          { name: 'Tipografi', open: true, buildProps: ['font-family', 'font-size', 'font-weight', 'line-height', 'color', 'text-align'] },
          { name: 'Boşluk & Boyut', open: false, buildProps: ['width', 'max-width', 'min-height', 'padding', 'margin'] },
          { name: 'Arka Plan & Kenarlık', open: false, buildProps: ['background-color', 'border-radius', 'border', 'box-shadow', 'opacity'] },
          { name: 'Yerleşim (Flex)', open: false, buildProps: ['display', 'flex-direction', 'justify-content', 'align-items', 'gap'] },
        ],
      },
      deviceManager: {
        devices: [
          { id: 'desktop', name: 'Masaüstü', width: '' },
          { id: 'tablet', name: 'Tablet', width: '768px', widthMedia: '900px' },
          { id: 'mobile', name: 'Mobil', width: '390px', widthMedia: '480px' },
        ],
      },
      panels: { defaults: [] },
    });

    VISUAL_BLOCKS.forEach((b) => {
      editor.Blocks.add(b.id, { label: b.label, category: b.category, content: b.content });
    });

    editor.on('component:selected', (comp) => {
      if (freeDragOn && comp && comp.get('type') !== 'wrapper') {
        comp.set('resizable', { tl: 0, tc: 0, tr: 0, cl: 1, cr: 1, bl: 0, bc: 1, br: 1 });
      }
      renderEasyInspector(comp);
    });
    editor.on('component:deselected', () => {
      if (!editor.getSelected()) renderEasyInspector(null);
    });
    editor.on('component:update:components', () => {
      if (initialized) markDirty(false);
    });
    editor.on('style:property:update', () => {
      if (initialized) markDirty(false);
    });
    editor.on('component:update:content', () => {
      if (initialized) markDirty(false);
    });
    editor.on('component:drag:end', () => {
      if (initialized) {
        renderEasyInspector(editor.getSelected());
        markDirty(false);
      }
    });

    editor.on('load', () => {
      const frameDoc = editor.Canvas.getDocument();
      if (frameDoc?.body) {
        frameDoc.body.addEventListener('dragover', (e) => {
          if (e.dataTransfer?.types?.includes('text/x-tuval-block') || e.dataTransfer?.types?.includes('text/x-tuval-icon')) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
          }
        });
        frameDoc.body.addEventListener('drop', (e) => {
          const bid = e.dataTransfer?.getData('text/x-tuval-block');
          const iid = e.dataTransfer?.getData('text/x-tuval-icon');
          if (bid) {
            e.preventDefault();
            insertBlockById(bid);
          } else if (iid) {
            e.preventDefault();
            insertIconById(iid);
          }
        });
      }
      scheduleAuditScore();
    });

    loadTemplate(currentTemplateId, { silent: true, pushHistory: false });
    initialized = true;
    renderEasyInspector(null);
    renderPageTabs();
    return editor;
  };

  const insertContentSmart = (htmlContent, labelText, blockTrackId = '') => {
    const ed = ensureInit();
    if (!ed) return;
    const sel = ed.getSelected();
    let target = null;

    // Insert right after selected block/section if one is selected (not blindly at page bottom!)
    if (sel && sel.get('type') !== 'wrapper' && sel.parent()) {
      const parent = sel.parent();
      const idx = sel.index();
      const added = parent.components().add(htmlContent, { at: idx + 1 });
      target = Array.isArray(added) ? added[0] : added;
    } else {
      const added = ed.getWrapper().append(htmlContent);
      target = Array.isArray(added) ? added[0] : added;
      if (blockTrackId) appendedBlocks.push(blockTrackId);
    }

    if (target) {
      ed.select(target);
      try {
        target.getEl()?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } catch {}
    }
    markDirty(false);
    showToast(`"${labelText}" sayfaya eklendi ✓`);
  };

  const insertBlockById = (blockId) => {
    const b = VISUAL_BLOCKS.find((x) => x.id === blockId);
    if (!b) return;
    insertContentSmart(b.content, b.label, b.id);
  };

  const insertIconById = (iconId) => {
    const ic = QUICK_ICONS.find((x) => x.id === iconId);
    if (!ic) return;
    const html = `<span style="display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:10px;background-color:var(--tv-surface);border:1px solid var(--tv-border);color:var(--tv-accent);margin:6px;">${ic.svg}</span>`;
    insertContentSmart(html, `${ic.label} İkonu`);
  };

  const applyRemix = (remixId, { silent = false, pushHistory = true } = {}) => {
    const ed = ensureInit();
    if (!ed) return;
    currentRemixId = remixId;
    const extraCss = extractExtraVisualCss(ed.getCss() || '', currentRemixId);
    const baseCss = buildBaseSiteCss(remixId);
    const currentHtml = ed.getHtml();
    ed.setComponents(currentHtml);
    ed.setStyle(`${baseCss}${extraCss ? `\n${extraCss}` : ''}`);
    document.querySelectorAll('[data-remix-id]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.remixId === remixId);
    });
    const qwRemix = document.getElementById('qw-remix');
    if (qwRemix) qwRemix.value = remixId;
    renderEasyInspector(ed.getSelected());
    markDirty(pushHistory);
    if (!silent) {
      const themeObj = BRAND_REMIX_THEMES.find((x) => x.id === remixId);
      showToast(`Marka renk kimliği uygulandı: ${themeObj?.name || remixId} 🎨`);
    }
  };

  const loadTemplate = (templateId, { silent = false, pushHistory = true, remixOverride = '' } = {}) => {
    const tpl = VISUAL_TEMPLATES.find((t) => t.id === templateId) || VISUAL_TEMPLATES[0];
    const ed = editor || ensureInit();
    if (!ed) return;
    currentTemplateId = tpl.id;
    currentSiteName = tpl.name;
    currentRemixId = remixOverride || tpl.defaultRemix || 'swiss-paper';
    appendedBlocks = [];
    pages = [{ id: 'index', title: 'Ana Sayfa', filename: 'index.html', html: tpl.html }];
    activePageIdx = 0;

    ed.setComponents(tpl.html);
    ed.setStyle(buildBaseSiteCss(currentRemixId));
    document.querySelectorAll('[data-vtpl-id]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.vtplId === currentTemplateId);
    });
    document.querySelectorAll('[data-remix-id]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.remixId === currentRemixId);
    });
    const nameInput = document.getElementById('project-name');
    if (nameInput) nameInput.value = currentSiteName;
    renderPageTabs();
    updateArtboardMeta();
    renderEasyInspector(null);
    scheduleAuditScore();
    if (!silent) {
      markDirty(pushHistory);
      showToast(`Şablon yüklendi: ${tpl.name} ✓`);
    } else {
      onStateChange?.({
        tplId: currentTemplateId,
        remixId: currentRemixId,
        name: currentSiteName,
        dirty: false,
        pushHistory: false,
      });
    }
  };

  const runQuickBrandWizard = ({ brand, headline, sub, cta, contact, tplId, remixId }) => {
    const tpl = VISUAL_TEMPLATES.find((t) => t.id === tplId) || VISUAL_TEMPLATES[0];
    const ed = ensureInit();
    if (!ed) return;

    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${tpl.html}</div>`, 'text/html');
    const root = doc.body.firstElementChild;

    if (brand) {
      const logo = root.querySelector('.tv-logo');
      if (logo) logo.textContent = brand.toUpperCase();
      const footSpan = root.querySelector('.tv-footer span');
      if (footSpan) footSpan.textContent = `© 2026 ${brand} · Tüm hakları saklıdır.`;
    }
    if (headline) {
      const h1 = root.querySelector('h1');
      if (h1) h1.textContent = headline;
    }
    if (sub) {
      const lead = root.querySelector('.tv-lead');
      if (lead) lead.textContent = sub;
    }
    if (cta) {
      const btn = root.querySelector('.tv-hero .tv-btn') || root.querySelector('.tv-btn');
      if (btn) btn.textContent = cta;
    }
    if (contact) {
      const footSpans = root.querySelectorAll('.tv-footer span');
      if (footSpans.length > 1) footSpans[1].textContent = contact;
      const mailLinks = root.querySelectorAll('a[href^="mailto:"]');
      mailLinks.forEach((a) => {
        if (contact.includes('@')) {
          a.setAttribute('href', `mailto:${contact}`);
          a.textContent = contact;
        }
      });
    }

    currentTemplateId = tpl.id;
    currentRemixId = remixId || tpl.defaultRemix || 'swiss-paper';
    currentSiteName = brand ? `${brand} — Web Sitesi` : tpl.name;
    appendedBlocks = [];
    pages = [{ id: 'index', title: 'Ana Sayfa', filename: 'index.html', html: root.innerHTML }];
    activePageIdx = 0;

    ed.setComponents(root.innerHTML);
    ed.setStyle(buildBaseSiteCss(currentRemixId));

    const nameInput = document.getElementById('project-name');
    if (nameInput) nameInput.value = currentSiteName;
    document.querySelectorAll('[data-remix-id]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.remixId === currentRemixId);
    });
    document.querySelectorAll('[data-vtpl-id]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.vtplId === currentTemplateId);
    });

    renderPageTabs();
    updateArtboardMeta();
    renderEasyInspector(null);
    markDirty(true);
    showToast(`✨ "${brand || tpl.name}" web siten hazır! Metinlere tıklayıp düzenle veya QR ile telefonda gör.`);
  };

  const getCleanCode = async () => {
    const ed = ensureInit();
    if (!ed) return null;
    saveCurrentCanvasToActivePage();
    const rawCss = ed.getCss() || '';
    const siteName = document.getElementById('project-name')?.value?.trim() || currentSiteName;

    // Format every page cleanly through Prettier 3!
    const formattedPages = [];
    let sharedCss = '';
    for (let i = 0; i < pages.length; i++) {
      const pg = pages[i];
      const fmt = await buildFormattedVisualCode({
        rawHtml: pg.html,
        rawCss: i === activePageIdx ? rawCss : '',
        remixId: currentRemixId,
        name: siteName,
      });
      if (i === activePageIdx || !sharedCss) sharedCss = fmt.css;
      formattedPages.push({ title: pg.title, filename: pg.filename, html: fmt.html });
    }

    const indexPage = formattedPages.find((p) => p.filename === 'index.html') || formattedPages[0];
    return {
      name: siteName,
      remixId: currentRemixId,
      html: indexPage.html,
      css: sharedCss,
      pages: formattedPages,
    };
  };

  const getShareData = () => {
    const ed = ensureInit();
    if (!ed) return null;
    const rawHtml = ed.getHtml() || '';
    const rawCss = ed.getCss() || '';
    const extraCss = extractExtraVisualCss(rawCss, currentRemixId);
    const html = cleanVisualHtml(rawHtml, `${buildBaseSiteCss(currentRemixId)}\n${extraCss}`);
    return {
      kind: 'visual',
      tplId: activePageIdx === 0 ? currentTemplateId : '',
      appendedBlocks: [...appendedBlocks],
      name: document.getElementById('project-name')?.value?.trim() || currentSiteName,
      remixId: currentRemixId,
      html,
      extraCss,
      files: {
        'index.html': html,
        'styles.css': `${buildBaseSiteCss(currentRemixId).trim()}${extraCss ? `\n\n${extraCss}` : ''}\n`,
      },
    };
  };

  const loadFromCode = (html, css, { remixId = '', name = '' } = {}) => {
    const ed = ensureInit();
    if (!ed) return;
    if (remixId) currentRemixId = remixId;
    if (name) currentSiteName = name;
    pages = [{ id: 'index', title: 'Ana Sayfa', filename: 'index.html', html: html || '' }];
    activePageIdx = 0;
    ed.setComponents(html || '');
    ed.setStyle(css || buildBaseSiteCss(currentRemixId));
    document.querySelectorAll('[data-remix-id]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.remixId === currentRemixId);
    });
    renderPageTabs();
    updateArtboardMeta();
    renderEasyInspector(null);
    scheduleAuditScore();
  };

  const switchLeftTab = (key) => {
    const leftTabs = [...document.querySelectorAll('[data-vleft-tab]')];
    const leftViews = [...document.querySelectorAll('[data-vleft-view]')];
    leftTabs.forEach((b) => b.classList.toggle('is-active', b.dataset.vleftTab === key));
    leftViews.forEach((v) => {
      v.hidden = v.dataset.vleftView !== key;
    });
  };

  const renderBlockPicker = (query = '', cat = 'all') => {
    const host = document.getElementById('visual-blocks-list');
    if (!host) return;
    const q = String(query || '').toLocaleLowerCase('tr-TR').trim();

    if (cat === 'icons') {
      const iconItems = QUICK_ICONS.filter((ic) => !q || ic.label.toLocaleLowerCase('tr-TR').includes(q));
      host.innerHTML = `<div class="vicon-grid">${iconItems
        .map(
          (ic) => `<button type="button" class="vicon-tile" draggable="true" data-vicon-id="${ic.id}" title="Tıkla veya sürükle: ${ic.label}">
            ${ic.svg}<span>${ic.label}</span>
          </button>`
        )
        .join('')}</div>`;
      return;
    }

    const items = VISUAL_BLOCKS.filter((b) => {
      const catOk = cat === 'all' || b.catKey === cat;
      const qOk = !q || `${b.label} ${b.shortDesc} ${b.category}`.toLocaleLowerCase('tr-TR').includes(q);
      return catOk && qOk;
    });
    if (!items.length) {
      host.innerHTML = '<small style="color:var(--ink-muted);padding:8px;">Eşleşen bölüm bulunamadı.</small>';
      return;
    }
    host.innerHTML = items
      .map(
        (b) => `<div class="vblock-card" draggable="true" data-vblock-id="${b.id}" title="Tıkla ekle veya tuvale sürükle">
          <div class="vblock-thumb">${b.thumb}</div>
          <div class="vblock-info">
            <strong>${b.label}</strong>
            <small>${b.shortDesc}</small>
          </div>
          <span class="vblock-add-pill">+ Ekle</span>
        </div>`
      )
      .join('');
  };

  const bindUI = () => {
    document.querySelectorAll('[data-vleft-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchLeftTab(btn.dataset.vleftTab));
    });

    const rightTabs = [...document.querySelectorAll('[data-vright-tab]')];
    const rightViews = [...document.querySelectorAll('[data-vright-view]')];
    rightTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.vrightTab;
        rightTabs.forEach((b) => b.classList.toggle('is-active', b === btn));
        rightViews.forEach((v) => {
          v.hidden = v.dataset.vrightView !== key;
        });
      });
    });

    // Multi-page tabs click delegation
    const pagesHost = document.getElementById('v-pages-tabs');
    const newPageModal = document.getElementById('new-page-modal');
    pagesHost?.addEventListener('click', (e) => {
      const addBtn = e.target.closest('#vpage-add-trigger');
      if (addBtn) {
        if (newPageModal) newPageModal.hidden = false;
        return;
      }
      const delBtn = e.target.closest('[data-vpage-del]');
      if (delBtn) {
        const idx = Number(delBtn.dataset.vpageDel);
        if (idx > 0 && idx < pages.length) {
          const removed = pages[idx].title;
          pages.splice(idx, 1);
          if (activePageIdx >= pages.length) activePageIdx = pages.length - 1;
          const ed = ensureInit();
          ed?.setComponents(pages[activePageIdx].html);
          renderPageTabs();
          updateArtboardMeta();
          showToast(`"${removed}" sayfası silindi`);
        }
        return;
      }
      const swBtn = e.target.closest('[data-vpage-switch]');
      if (swBtn) switchToPage(Number(swBtn.dataset.vpageSwitch));
    });

    document.getElementById('new-page-close-btn')?.addEventListener('click', () => {
      if (newPageModal) newPageModal.hidden = true;
    });
    newPageModal?.addEventListener('click', (e) => {
      if (e.target === newPageModal) newPageModal.hidden = true;
    });
    document.querySelectorAll('[data-add-page-starter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (newPageModal) newPageModal.hidden = true;
        addNewPage(btn.dataset.addPageStarter);
      });
    });
    document.getElementById('custom-page-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('custom-page-name');
      const val = inp?.value.trim();
      if (!val) return;
      if (newPageModal) newPageModal.hidden = true;
      addNewPage('bos-sayfa', val);
      inp.value = '';
    });

    // Free-Drag Mode Toggle ("✥ Serbest Sürükle" Figma Mode)
    document.getElementById('v-freedrag-btn')?.addEventListener('click', (e) => {
      const ed = ensureInit();
      if (!ed) return;
      freeDragOn = !freeDragOn;
      e.currentTarget.classList.toggle('is-active', freeDragOn);
      ed.setDragMode(freeDragOn ? 'translate' : '');
      const sel = ed.getSelected();
      if (sel && sel.get('type') !== 'wrapper') {
        sel.set('resizable', freeDragOn ? { tl: 0, tc: 0, tr: 0, cl: 1, cr: 1, bl: 0, bc: 1, br: 1 } : false);
      }
      showToast(
        freeDragOn
          ? '✥ Serbest Sürükle Modu AÇIK — öğeleri tutup istediğin yere sürükle veya köşeden boyutlandır!'
          : 'Serbest Sürükle kapatıldı (Otomatik hizalı düzen aktif)'
      );
    });

    // Live Site Health / SEO Audit Button
    document.getElementById('v-audit-btn')?.addEventListener('click', renderAuditModal);
    document.getElementById('audit-close-btn')?.addEventListener('click', () => {
      const m = document.getElementById('audit-modal');
      if (m) m.hidden = true;
    });
    document.getElementById('audit-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'audit-modal') e.target.hidden = true;
    });

    // Block + Icon Picker
    let blockCat = 'all';
    const blockSearch = document.getElementById('vblock-search');
    const blockCats = [...document.querySelectorAll('[data-vblock-cat]')];
    blockSearch?.addEventListener('input', () => renderBlockPicker(blockSearch.value, blockCat));
    blockCats.forEach((cBtn) => {
      cBtn.addEventListener('click', () => {
        blockCat = cBtn.dataset.vblockCat;
        blockCats.forEach((x) => x.classList.toggle('is-active', x === cBtn));
        renderBlockPicker(blockSearch?.value || '', blockCat);
      });
    });
    renderBlockPicker('', 'all');

    const blocksHost = document.getElementById('visual-blocks-list');
    blocksHost?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-vblock-id]');
      if (card) {
        insertBlockById(card.dataset.vblockId);
        return;
      }
      const iconTile = e.target.closest('[data-vicon-id]');
      if (iconTile) insertIconById(iconTile.dataset.viconId);
    });
    blocksHost?.addEventListener('dragstart', (e) => {
      const card = e.target.closest('[data-vblock-id]');
      if (card && e.dataTransfer) {
        e.dataTransfer.setData('text/x-tuval-block', card.dataset.vblockId);
        e.dataTransfer.effectAllowed = 'copy';
        return;
      }
      const iconTile = e.target.closest('[data-vicon-id]');
      if (iconTile && e.dataTransfer) {
        e.dataTransfer.setData('text/x-tuval-icon', iconTile.dataset.viconId);
        e.dataTransfer.effectAllowed = 'copy';
      }
    });

    // Quick Brand Wizard selects
    const qwTpl = document.getElementById('qw-tpl');
    const qwRemix = document.getElementById('qw-remix');
    if (qwTpl) qwTpl.innerHTML = VISUAL_TEMPLATES.map((t) => `<option value="${t.id}">${t.name}</option>`).join('');
    if (qwRemix) qwRemix.innerHTML = BRAND_REMIX_THEMES.map((r) => `<option value="${r.id}">${r.name}</option>`).join('');
    document.getElementById('quick-site-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      runQuickBrandWizard({
        brand: document.getElementById('qw-brand')?.value.trim(),
        headline: document.getElementById('qw-headline')?.value.trim(),
        sub: document.getElementById('qw-sub')?.value.trim(),
        cta: document.getElementById('qw-cta')?.value.trim(),
        contact: document.getElementById('qw-contact')?.value.trim(),
        tplId: qwTpl?.value || VISUAL_TEMPLATES[0].id,
        remixId: qwRemix?.value || BRAND_REMIX_THEMES[0].id,
      });
    });
    document.getElementById('v-wizard-btn')?.addEventListener('click', () => {
      switchLeftTab('wizard');
      const vBody = document.getElementById('visual-body');
      if (window.innerWidth <= 820 && vBody) vBody.dataset.mobPanel = 'left';
      document.getElementById('qw-brand')?.focus();
    });

    // 10 Photo-Rich Visual Templates List
    const tplHost = document.getElementById('visual-templates-list');
    if (tplHost) {
      tplHost.innerHTML = VISUAL_TEMPLATES.map((t) => {
        const rm = BRAND_REMIX_THEMES.find((r) => r.id === t.defaultRemix) || BRAND_REMIX_THEMES[0];
        return `<button type="button" class="vtpl-card${t.id === currentTemplateId ? ' is-active' : ''}" data-vtpl-id="${t.id}">
          <div class="vtpl-top">
            <span class="vtpl-tag">${t.tag}</span>
            <span class="remix-dots">
              <i style="background:${rm.vars.bg};"></i>
              <i style="background:${rm.vars.ink};"></i>
              <i style="background:${rm.vars.accent};"></i>
            </span>
          </div>
          <strong>${t.name}</strong>
          <small>${t.desc}</small>
        </button>`;
      }).join('');
      tplHost.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-vtpl-id]');
        if (btn) loadTemplate(btn.dataset.vtplId);
      });
    }

    // 10 Brand Style Remix Themes
    const remixHost = document.getElementById('visual-remix-list');
    if (remixHost) {
      remixHost.innerHTML = BRAND_REMIX_THEMES.map(
        (r) => `<button type="button" class="remix-card${r.id === currentRemixId ? ' is-active' : ''}" data-remix-id="${r.id}">
          <div><strong>${r.name}</strong><small>${r.vars.bg} · ${r.vars.accent}</small></div>
          <span class="remix-dots">
            <i style="background:${r.vars.bg};"></i>
            <i style="background:${r.vars.surface};"></i>
            <i style="background:${r.vars.accent};"></i>
          </span>
        </button>`
      ).join('');
      remixHost.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-remix-id]');
        if (btn) applyRemix(btn.dataset.remixId);
      });
    }

    // Easy Inspector delegation
    const easyHost = document.getElementById('easy-inspector');
    easyHost?.addEventListener('click', (e) => {
      const goto = e.target.closest('[data-ei-goto-left]');
      if (goto) {
        switchLeftTab(goto.dataset.eiGotoLeft);
        return;
      }
      const comp = selectedComp;
      const ed = editor;
      if (!comp || !ed) return;

      // Quick Link Chips (WhatsApp / Email / Phone / Section / Sub-page!)
      const qlink = e.target.closest('[data-ei-qlink]');
      if (qlink) {
        const val = qlink.dataset.eiQlink;
        const inp = document.getElementById('ei-href-input');
        const chk = document.getElementById('ei-target-chk');
        const isExt = /^https?:\/\//i.test(val);
        if (inp) inp.value = val;
        if (chk) chk.checked = isExt;
        applyElementLink(comp, val, isExt);
        showToast(`Bağlantı atandı: ${val} 🔗`);
        return;
      }

      // Precision Micro-Nudge Cross-Pad (← ↑ ↓ → / Reset)
      const nudge = e.target.closest('[data-ei-nudge]');
      if (nudge) {
        const dir = nudge.dataset.eiNudge;
        const step = e.shiftKey ? 24 : 8;
        const cur = parseTranslateXY(comp.getStyle()?.transform || '');
        if (dir === 'reset') setTranslateXY(comp, 0, 0);
        else if (dir === 'left') setTranslateXY(comp, cur.x - step, cur.y);
        else if (dir === 'right') setTranslateXY(comp, cur.x + step, cur.y);
        else if (dir === 'up') setTranslateXY(comp, cur.x, cur.y - step);
        else if (dir === 'down') setTranslateXY(comp, cur.x, cur.y + step);
        return;
      }

      const actBtn = e.target.closest('[data-ei-act]');
      if (actBtn) {
        const act = actBtn.dataset.eiAct;
        const parent = comp.parent();
        if (act === 'del') {
          comp.remove();
          renderEasyInspector(null);
          markDirty(false);
          showToast('Öğe silindi (Geri almak için Ctrl+Z)');
        } else if (act === 'dup' && parent) {
          const idx = comp.index();
          const clone = comp.clone();
          parent.components().add(clone, { at: idx + 1 });
          ed.select(clone);
          markDirty(false);
          showToast('Öğe çoğaltıldı ✓');
        } else if ((act === 'up' || act === 'down') && parent) {
          const col = parent.components();
          const idx = comp.index();
          const nextIdx = act === 'up' ? Math.max(0, idx - 1) : Math.min(col.length - 1, idx + 1);
          if (nextIdx !== idx) {
            comp.move(parent, { at: nextIdx });
            ed.select(comp);
            markDirty(false);
          }
        } else if (act === 'reset-style') {
          comp.setStyle({});
          ANIM_CLASSES.forEach((c) => comp.removeClass(c));
          renderEasyInspector(comp);
          markDirty(false);
          showToast('Öğe stili sıfırlandı');
        }
        return;
      }

      const fwBtn = e.target.closest('[data-ei-fw]');
      if (fwBtn) {
        comp.addStyle({ 'font-weight': fwBtn.dataset.eiFw });
        renderEasyInspector(comp);
        markDirty(false);
        return;
      }

      const alignBtn = e.target.closest('[data-ei-align]');
      if (alignBtn) {
        comp.addStyle({ 'text-align': alignBtn.dataset.eiAlign });
        renderEasyInspector(comp);
        markDirty(false);
        return;
      }

      const colorBtn = e.target.closest('[data-ei-color]');
      if (colorBtn) {
        comp.addStyle({ color: colorBtn.dataset.eiColor });
        const pick = document.getElementById('ei-color-pick');
        if (pick) pick.value = rgbToHex(colorBtn.dataset.eiColor);
        markDirty(false);
        return;
      }

      const bgBtn = e.target.closest('[data-ei-bg]');
      if (bgBtn) {
        const bg = bgBtn.dataset.eiBg;
        comp.addStyle({ 'background-color': bg });
        const pick = document.getElementById('ei-bg-pick');
        if (pick && bg !== 'transparent') pick.value = rgbToHex(bg);
        markDirty(false);
      }
    });

    easyHost?.addEventListener('input', (e) => {
      const comp = selectedComp;
      if (!comp) return;
      const t = e.target;

      if (t.id === 'ei-text-input') {
        comp.components(t.value);
        markDirty(false);
      } else if (t.id === 'ei-href-input') {
        const chk = document.getElementById('ei-target-chk');
        applyElementLink(comp, t.value, Boolean(chk?.checked));
      } else if (t.id === 'ei-img-src') {
        if (t.value && !t.value.startsWith('(Yerel')) {
          comp.addAttributes({ src: t.value });
          markDirty(false);
        }
      } else if (t.id === 'ei-img-alt') {
        comp.addAttributes({ alt: t.value });
        markDirty(false);
      } else if (t.id === 'ei-tx-range') {
        const cur = parseTranslateXY(comp.getStyle()?.transform || '');
        setTranslateXY(comp, Number(t.value), cur.y);
      } else if (t.id === 'ei-ty-range') {
        const cur = parseTranslateXY(comp.getStyle()?.transform || '');
        setTranslateXY(comp, cur.x, Number(t.value));
      } else if (t.id === 'ei-fs-range') {
        comp.addStyle({ 'font-size': `${t.value}px` });
        const lbl = document.getElementById('ei-fs-val');
        if (lbl) lbl.textContent = `${t.value}px`;
        markDirty(false);
      } else if (t.id === 'ei-rad-range') {
        comp.addStyle({ 'border-radius': `${t.value}px` });
        const lbl = document.getElementById('ei-rad-val');
        if (lbl) lbl.textContent = `${t.value}px`;
        markDirty(false);
      } else if (t.id === 'ei-pad-range') {
        comp.addStyle({ padding: `${t.value}px` });
        const lbl = document.getElementById('ei-pad-val');
        if (lbl) lbl.textContent = `${t.value}px`;
        markDirty(false);
      } else if (t.id === 'ei-color-pick') {
        comp.addStyle({ color: t.value });
        markDirty(false);
      } else if (t.id === 'ei-bg-pick') {
        comp.addStyle({ 'background-color': t.value });
        markDirty(false);
      }
    });

    easyHost?.addEventListener('change', (e) => {
      const comp = selectedComp;
      if (!comp) return;
      const t = e.target;
      if (t.id === 'ei-target-chk') {
        const inp = document.getElementById('ei-href-input');
        applyElementLink(comp, inp?.value || '', t.checked);
      } else if (t.id === 'ei-anim-select') {
        ANIM_CLASSES.forEach((c) => comp.removeClass(c));
        if (t.value) comp.addClass(t.value);
        markDirty(false);
        showToast(t.value ? 'Giriş animasyonu eklendi ✨' : 'Animasyon kaldırıldı');
      } else if (t.id === 'ei-img-file') {
        const file = t.files?.[0];
        if (!file) return;
        compressImageFile(file).then((dataUrl) => {
          comp.addAttributes({ src: dataUrl, alt: file.name });
          renderEasyInspector(comp);
          markDirty(false);
          showToast(`Görsel güncellendi (WebP küçültüldü): ${file.name} ✓`);
        });
      }
    });

    const devBtns = [...document.querySelectorAll('[data-vdev]')];
    devBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const ed = ensureInit();
        if (!ed) return;
        ed.setDevice(btn.dataset.vdev);
        devBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        updateArtboardMeta(btn.dataset.vdev);
      });
    });

    document.getElementById('v-undo-btn')?.addEventListener('click', () => ensureInit()?.UndoManager.undo());
    document.getElementById('v-redo-btn')?.addEventListener('click', () => ensureInit()?.UndoManager.redo());
    document.getElementById('v-outline-btn')?.addEventListener('click', (e) => {
      const ed = ensureInit();
      if (!ed) return;
      const active = e.currentTarget.classList.toggle('is-active');
      if (active) ed.runCommand('sw-visibility');
      else ed.stopCommand('sw-visibility');
    });

    document.getElementById('v-upload-img-input')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      const ed = ensureInit();
      if (!file || !ed) return;
      compressImageFile(file).then((dataUrl) => {
        const sel = ed.getSelected();
        if (sel && (sel.is('image') || sel.get('tagName') === 'img')) {
          sel.addAttributes({ src: dataUrl, alt: file.name });
          renderEasyInspector(sel);
        } else {
          const added = ed.getWrapper().append(
            `<div class="tv-wrap" style="padding:12px 24px;"><img src="${dataUrl}" alt="${file.name}" style="max-width:100%;border-radius:var(--tv-radius);display:block;margin:0 auto;"></div>`
          );
          appendedBlocks.push('upload-image');
          if (added?.[0]) ed.select(added[0]);
        }
        markDirty(false);
        showToast(`Görsel tuvale eklendi (WebP küçültüldü): ${file.name} ✓`);
      });
      e.target.value = '';
    });

    document.getElementById('v-qr-btn')?.addEventListener('click', () => onOpenQr?.());
    document.getElementById('v-artboard-qr-btn')?.addEventListener('click', () => onOpenQr?.());

    document.getElementById('v-to-code-btn')?.addEventListener('click', async () => {
      const code = await getCleanCode();
      if (code) onSyncToCode?.(code);
    });

    document.getElementById('v-publish-btn')?.addEventListener('click', async () => {
      const code = await getCleanCode();
      if (code) onOpenPublish?.(code);
    });

    const vBody = document.getElementById('visual-body');
    document.querySelectorAll('[data-vmob-panel]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!vBody) return;
        const target = b.dataset.vmobPanel;
        vBody.dataset.mobPanel = vBody.dataset.mobPanel === target ? '' : target;
      });
    });
  };

  bindUI();

  return {
    ensureInit,
    loadTemplate,
    applyRemix,
    addNewPage,
    getCleanCode,
    getShareData,
    loadFromCode,
    openAuditModal: renderAuditModal,
    isInitialized: () => initialized,
    isDirty: () => dirty,
    clearDirty: () => {
      dirty = false;
    },
    getStateMeta: () => ({
      tplId: currentTemplateId,
      remixId: currentRemixId,
      name: currentSiteName,
      pageCount: pages.length,
    }),
  };
}
