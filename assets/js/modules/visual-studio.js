// TUVAL v7.0 No-Code Visual Website Studio (Framer / Canva-Simple UI powered by Open-Source GrapesJS!)
import { VISUAL_BLOCKS } from '../data/visual-blocks.js';
import { VISUAL_TEMPLATES, BRAND_REMIX_THEMES, buildBaseSiteCss } from '../data/visual-templates.js';
import { cleanVisualHtml, extractExtraVisualCss, buildFormattedVisualCode } from './code-cleaner.js';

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
  span: 'Etiket / Metin',
  nav: 'Gezinme Menüsü',
  form: 'İletişim Formu',
  input: 'Form Alanı',
  textarea: 'Mesaj Kutusu',
  details: 'Açılır Soru (SSS)',
  summary: 'Soru Başlığı',
  hr: 'Ayırıcı Çizgi',
};

function rgbToHex(val) {
  if (!val) return '#161614';
  if (val.startsWith('#')) {
    if (val.length === 4) {
      return `#${val[1]}${val[1]}${val[2]}${val[2]}${val[3]}${val[3]}`;
    }
    return val.slice(0, 7);
  }
  const m = String(val).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return '#161614';
  return '#' + [m[1], m[2], m[3]].map((x) => Number(x).toString(16).padStart(2, '0')).join('');
}

// Shrinks uploaded photos (max 1400px, WebP) so the editor, autosave and exports stay fast & light.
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

function parsePx(val, fallback = 0) {
  const n = parseFloat(String(val || ''));
  return Number.isFinite(n) ? Math.round(n) : fallback;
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

  const markDirty = (notifyRouter = false) => {
    dirty = true;
    onStateChange?.({
      tplId: currentTemplateId,
      remixId: currentRemixId,
      name: currentSiteName,
      dirty: true,
      pushHistory: notifyRouter,
    });
  };

  const updateArtboardMeta = (deviceId = 'desktop') => {
    const dimEl = document.getElementById('v-artboard-dim');
    const domEl = document.getElementById('v-artboard-domain');
    if (dimEl) {
      dimEl.textContent =
        deviceId === 'mobile' ? 'Mobil · 390px' : deviceId === 'tablet' ? 'Tablet · 768px' : 'Masaüstü · 100%';
    }
    if (domEl) {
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
      domEl.textContent = `https://${slug.slice(0, 22)}.com`;
    }
  };

  const getCurrentPaletteSwatches = () => {
    const theme = BRAND_REMIX_THEMES.find((x) => x.id === currentRemixId) || BRAND_REMIX_THEMES[0];
    const v = theme.vars;
    return [v.ink, v.muted, v.accent, v.bg, v.surface, '#e85d2a', '#1f925c'];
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
          <p>Tuvaldeki bir başlığa, butona, karta veya fotoğrafa tıkladığında metin, renk, boyut ve bağlantı ayarları anında burada açılır.</p>
          <ol class="ei-steps">
            <li><strong>1.</strong> Değiştirmek istediğin yazıya veya kutuya tıkla.</li>
            <li><strong>2.</strong> Sağdan metni yaz, rengi veya boyutu kaydır.</li>
            <li><strong>3.</strong> <strong>Mobil QR</strong> ile telefonundan canlı dene veya <strong>Yayınla</strong>!</li>
          </ol>
          <div class="ei-active-palette">
            <span>Aktif Renk Kimliği:</span>
            <strong>${theme.name}</strong>
          </div>
          <div class="ei-empty-actions">
            <button type="button" class="tbtn tbtn-cyan tbtn-xs" data-ei-goto-left="wizard">✨ 10 Sn Hızlı Kurulum</button>
            <button type="button" class="tbtn tbtn-xs" data-ei-goto-left="remix">🎨 Renk Teması Değiştir</button>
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

    const isImg = tag === 'img' || comp.is('image');
    const isLink = tag === 'a';
    const hasOnlyTextChildren =
      !isImg &&
      !['section', 'header', 'footer', 'nav', 'form', 'hr'].includes(tag) &&
      comp.components().every((ch) => ch.is('textnode') || ch.get('type') === 'textnode');
    const currentText = hasOnlyTextChildren ? (el?.innerText || el?.textContent || '').trim() : '';
    const currentHref = comp.getAttributes()?.href || '';
    const currentTarget = comp.getAttributes()?.target === '_blank';
    const currentSrc = comp.getAttributes()?.src || '';

    const fontSizePx = parsePx(style['font-size'] || cs?.fontSize, 16);
    const radiusPx = parsePx(style['border-radius'] || cs?.borderRadius, 0);
    const padPx = parsePx(style['padding'] || style['padding-top'] || cs?.paddingTop, 0);
    const fontWeight = String(style['font-weight'] || cs?.fontWeight || '400');
    const textAlign = String(style['text-align'] || cs?.textAlign || 'left');
    const textColorHex = rgbToHex(style['color'] || cs?.color || '#161614');
    const bgColorHex = rgbToHex(style['background-color'] || cs?.backgroundColor || '#ffffff');
    const swatches = getCurrentPaletteSwatches();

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
          isLink
            ? `<label class="ei-field">
                <span>Bağlantı (Link / URL)</span>
                <input id="ei-href-input" type="text" value="${currentHref.replace(/"/g, '&quot;')}" placeholder="https://... veya #iletisim">
              </label>
              <label class="ei-check">
                <input id="ei-target-chk" type="checkbox" ${currentTarget ? 'checked' : ''}> Yeni sekmede aç
              </label>`
            : ''
        }

        ${
          isImg
            ? `<div class="ei-field">
                <span>Görsel / Fotoğraf</span>
                <label class="tbtn tbtn-cyan tbtn-xs" style="width:100%;cursor:pointer;height:30px;">
                  📷 Bilgisayardan Fotoğraf Seç
                  <input id="ei-img-file" type="file" accept="image/*" hidden>
                </label>
                <input id="ei-img-src" type="text" value="${currentSrc.startsWith('data:') ? '(Yerel fotoğraf yüklendi)' : currentSrc.replace(/"/g, '&quot;')}" placeholder="https://... görsel bağlantısı">
              </div>`
            : ''
        }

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
        </div>

        <div class="ei-field">
          <div class="ei-row-between"><span>İç Boşluk (Padding)</span><code id="ei-pad-val">${padPx}px</code></div>
          <input id="ei-pad-range" type="range" min="0" max="80" value="${Math.min(80, Math.max(0, padPx))}">
        </div>

        <button type="button" class="tbtn tbtn-xs" data-ei-act="reset-style" style="width:100%;">↺ Bu Öğenin Özel Stilini Sıfırla</button>
      </div>`;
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
      blockManager: {
        appendTo: '#gjs-blocks-hidden',
      },
      layerManager: {
        appendTo: '#gjs-layers',
      },
      traitManager: {
        appendTo: '#gjs-traits',
      },
      styleManager: {
        appendTo: '#gjs-styles',
        sectors: [
          {
            name: 'Tipografi',
            open: true,
            buildProps: ['font-family', 'font-size', 'font-weight', 'line-height', 'color', 'text-align'],
          },
          {
            name: 'Boşluk & Boyut',
            open: false,
            buildProps: ['width', 'max-width', 'min-height', 'padding', 'margin'],
          },
          {
            name: 'Arka Plan & Kenarlık',
            open: false,
            buildProps: ['background-color', 'border-radius', 'border', 'box-shadow', 'opacity'],
          },
          {
            name: 'Yerleşim (Flex)',
            open: false,
            buildProps: ['display', 'flex-direction', 'justify-content', 'align-items', 'gap'],
          },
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
      editor.Blocks.add(b.id, {
        label: b.label,
        category: b.category,
        content: b.content,
      });
    });

    editor.on('component:selected', (comp) => renderEasyInspector(comp));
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

    editor.on('load', () => {
      const frameDoc = editor.Canvas.getDocument();
      if (frameDoc?.body) {
        frameDoc.body.addEventListener('dragover', (e) => {
          if (e.dataTransfer?.types?.includes('text/x-tuval-block')) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
          }
        });
        frameDoc.body.addEventListener('drop', (e) => {
          const bid = e.dataTransfer?.getData('text/x-tuval-block');
          if (bid) {
            e.preventDefault();
            insertBlockById(bid);
          }
        });
      }
    });

    loadTemplate(currentTemplateId, { silent: true, pushHistory: false });
    initialized = true;
    renderEasyInspector(null);
    return editor;
  };

  const insertBlockById = (blockId) => {
    const b = VISUAL_BLOCKS.find((x) => x.id === blockId);
    const ed = ensureInit();
    if (!b || !ed) return;
    const wrapper = ed.getWrapper();
    const added = wrapper.append(b.content);
    appendedBlocks.push(blockId);
    const target = Array.isArray(added) ? added[0] : added;
    if (target) {
      ed.select(target);
      try {
        target.getEl()?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } catch {}
    }
    markDirty(false);
    showToast(`"${b.label}" sayfaya eklendi ✓`);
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
    updateArtboardMeta();
    renderEasyInspector(null);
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

    updateArtboardMeta();
    renderEasyInspector(null);
    markDirty(true);
    showToast(`✨ "${brand || tpl.name}" web siten hazır! Metinlere tıklayıp düzenle veya QR ile telefonda gör.`);
  };

  const getCleanCode = async () => {
    const ed = ensureInit();
    if (!ed) return null;
    const rawHtml = ed.getHtml() || '';
    const rawCss = ed.getCss() || '';
    return await buildFormattedVisualCode({
      rawHtml,
      rawCss,
      remixId: currentRemixId,
      name: document.getElementById('project-name')?.value?.trim() || currentSiteName,
    });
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
      tplId: currentTemplateId,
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
    ed.setComponents(html || '');
    ed.setStyle(css || buildBaseSiteCss(currentRemixId));
    document.querySelectorAll('[data-remix-id]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.remixId === currentRemixId);
    });
    updateArtboardMeta();
    renderEasyInspector(null);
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
      if (card) insertBlockById(card.dataset.vblockId);
    });
    blocksHost?.addEventListener('dragstart', (e) => {
      const card = e.target.closest('[data-vblock-id]');
      if (card && e.dataTransfer) {
        e.dataTransfer.setData('text/x-tuval-block', card.dataset.vblockId);
        e.dataTransfer.effectAllowed = 'copy';
      }
    });

    const qwTpl = document.getElementById('qw-tpl');
    const qwRemix = document.getElementById('qw-remix');
    if (qwTpl) {
      qwTpl.innerHTML = VISUAL_TEMPLATES.map((t) => `<option value="${t.id}">${t.name}</option>`).join('');
    }
    if (qwRemix) {
      qwRemix.innerHTML = BRAND_REMIX_THEMES.map((r) => `<option value="${r.id}">${r.name}</option>`).join('');
    }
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
        comp.addAttributes({ href: t.value });
        markDirty(false);
      } else if (t.id === 'ei-img-src') {
        if (t.value && !t.value.startsWith('(Yerel')) {
          comp.addAttributes({ src: t.value });
          markDirty(false);
        }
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
        if (t.checked) comp.addAttributes({ target: '_blank', rel: 'noopener noreferrer' });
        else comp.removeAttributes(['target', 'rel']);
        markDirty(false);
      } else if (t.id === 'ei-img-file') {
        const file = t.files?.[0];
        if (!file) return;
        compressImageFile(file).then((dataUrl) => {
          comp.addAttributes({ src: dataUrl, alt: file.name });
          renderEasyInspector(comp);
          markDirty(false);
          showToast(`Görsel güncellendi (küçültüldü): ${file.name} ✓`);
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
        showToast(`Görsel tuvale eklendi (küçültüldü): ${file.name} ✓`);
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
    getCleanCode,
    getShareData,
    loadFromCode,
    isInitialized: () => initialized,
    isDirty: () => dirty,
    clearDirty: () => {
      dirty = false;
    },
    getStateMeta: () => ({
      tplId: currentTemplateId,
      remixId: currentRemixId,
      name: currentSiteName,
    }),
  };
}
