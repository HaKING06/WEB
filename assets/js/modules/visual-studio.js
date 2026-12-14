// TUVAL v8.0 Next-Gen No-Code Visual Studio
// Features:
// - 10 Photo-Rich Professional Templates + 26 Wireframe Blocks + 12 Inline SVG Icons
// - True Freeform Positioning ("Serbest Sürükle" Figma Mode + Corner Resize) & X/Y Micro-Nudge Cross-Pad!
// - Direct Link Assignment on ANY Button, Link, Image or Card (URL / WhatsApp / Email / Phone / Section / Sub-Page!)
// - Multi-Page No-Code Site Manager (Ana Sayfa + Hakkımızda + Hizmetler + İletişim -> exports linked multi-page .ZIP!)
// - Live Site Health, SEO, Broken-Link & Google SERP Auditor with 1-Click Focus & Auto-Fix!
// - Entrance Animations + Brand-Harmonized Color Swatches + 10-Second Quick Brand Wizard!

import {
  VISUAL_BLOCKS,
  QUICK_ICONS,
  STOCK_MEDIA_LIBRARY,
  GOOGLE_FONT_PRESETS,
  GRADIENT_PRESETS,
  SHADOW_PRESETS,
} from '../data/visual-blocks.js';
import {
  BRAND_REMIX_THEMES,
  VISUAL_TEMPLATES,
  BLANK_PROJECT_TEMPLATE,
  EXTRA_PAGE_STARTERS,
  TEMPLATE_PALETTE_PRESETS,
  PREMIUM_POLISH_PRESETS,
  buildBaseSiteCss,
  resolveSiteTheme,
  generateAutonomousMultiPageSite,
  buildSmartSubPageHtml,
} from '../data/visual-templates.js';
import { cleanVisualHtml, extractExtraVisualCss, buildFormattedVisualCode } from './code-cleaner.js';
import { analyzeVisualDocument } from './site-audit.js';
import { extractBrandPaletteFromImage } from './brand-extractor.js';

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
  ul: 'Madde Listesi',
  li: 'Liste Maddesi',
  table: 'Karşılaştırma Tablosu',
  iframe: 'Gömülü Medya',
  svg: 'Vektör İkon',
};

const ANIM_CLASSES = [
  'tv-anim-fade',
  'tv-anim-up',
  'tv-anim-left',
  'tv-anim-right',
  'tv-anim-zoom',
  'tv-anim-flip',
  'tv-anim-bounce',
  'tv-anim-float',
  'tv-anim-pulse',
  'tv-anim-sway',
];
const ANIM_BG_CLASSES = ['tv-bg-aurora', 'tv-bg-orbs', 'tv-bg-cyber'];
const HOVER_CLASSES = ['tv-hover-lift', 'tv-hover-scale', 'tv-hover-glow'];

function toVideoEmbedUrl(raw = '') {
  const s = String(raw || '').trim();
  if (!s) return 'https://www.youtube.com/embed/LXb3EKWsInQ';
  if (/youtube\.com\/embed\//i.test(s) || /player\.vimeo\.com\/video\//i.test(s)) return s;
  const ytWatch = s.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/);
  if (ytWatch) return `https://www.youtube.com/embed/${ytWatch[1]}`;
  const vm = s.match(/vimeo\.com\/(?:video\/)?(\d{5,})/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  return s;
}

function toGoogleMapEmbedUrl(query = '') {
  const q = String(query || 'İstanbul, Türkiye').trim() || 'İstanbul, Türkiye';
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
}

function parseRotateDeg(transformStr = '') {
  const m = String(transformStr || '').match(/rotate\(\s*(-?\d+(?:\.\d+)?)deg\s*\)/i);
  return m ? Math.round(parseFloat(m[1]) || 0) : 0;
}

function buildTransformString(x, y, deg) {
  const parts = [];
  if (x !== 0 || y !== 0) parts.push(`translate(${x}px, ${y}px)`);
  if (deg !== 0) parts.push(`rotate(${deg}deg)`);
  return parts.join(' ');
}

function ensureCanvasGoogleFont(frameDoc, fontId) {
  if (!frameDoc?.head || !fontId) return;
  const preset = GOOGLE_FONT_PRESETS.find((f) => f.id === fontId);
  if (!preset) return;
  const linkId = `tv-gfont-${preset.id.replace(/\s+/g, '-').toLowerCase()}`;
  if (frameDoc.getElementById(linkId)) return;
  const link = frameDoc.createElement('link');
  link.id = linkId;
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${preset.importName}&display=swap`;
  frameDoc.head.appendChild(link);
}

function buildGoogleFontImportsCss(rawCss = '') {
  const imports = [];
  GOOGLE_FONT_PRESETS.forEach((f) => {
    if (f.id === 'Plus Jakarta Sans') return;
    if (rawCss.includes(f.id)) {
      imports.push(`@import url('https://fonts.googleapis.com/css2?family=${f.importName}&display=swap');`);
    }
  });
  return imports.length ? `${imports.join('\n')}\n` : '';
}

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
  if (!s || s === 'none') return { x: 0, y: 0 };
  const m3 = s.match(/translate3d\(\s*(-?\d+(?:\.\d+)?)px\s*,\s*(-?\d+(?:\.\d+)?)px/i);
  if (m3) return { x: Math.round(parseFloat(m3[1]) || 0), y: Math.round(parseFloat(m3[2]) || 0) };
  const m = s.match(/translate\(\s*(-?\d+(?:\.\d+)?)px(?:\s*,\s*(-?\d+(?:\.\d+)?)px)?\s*\)/i);
  if (m) return { x: Math.round(parseFloat(m[1]) || 0), y: Math.round(parseFloat(m[2]) || 0) };
  const mx = s.match(/translateX\(\s*(-?\d+(?:\.\d+)?)px\s*\)/i);
  const my = s.match(/translateY\(\s*(-?\d+(?:\.\d+)?)px\s*\)/i);
  if (mx || my) return { x: mx ? Math.round(parseFloat(mx[1])) : 0, y: my ? Math.round(parseFloat(my[1])) : 0 };
  const mat = s.match(/matrix\([^,]+,[^,]+,[^,]+,[^,]+,\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)/i);
  if (mat) return { x: Math.round(parseFloat(mat[1]) || 0), y: Math.round(parseFloat(mat[2]) || 0) };
  return { x: 0, y: 0 };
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

function titleFromFilename(fname = '') {
  const map = {
    'index.html': 'Ana Sayfa',
    'hakkimizda.html': 'Hakkımızda',
    'hizmetler.html': 'Hizmetler',
    'iletisim.html': 'İletişim',
    'projeler.html': 'Projeler',
    'galeri.html': 'Galeri',
    'blog.html': 'Blog',
  };
  if (map[fname]) return map[fname];
  const base = String(fname || 'sayfa').replace(/\.html$/i, '').replace(/[-_]+/g, ' ').trim();
  return base ? base.charAt(0).toLocaleUpperCase('tr-TR') + base.slice(1) : 'Sayfa';
}

function extractBodyContent(html = '') {
  const s = String(html || '');
  const m = /<body[^>]*>([\s\S]*?)<\/body>/i.exec(s);
  return m ? m[1].trim() : s.trim();
}

const TPL_CAT_MAP = {
  'ajans-portfoy': 'isletme',
  'kafe-restoran': 'isletme',
  'butik-magaza': 'isletme',
  'mimarlik-emlak': 'isletme',
  'oto-detailing': 'isletme',
  'kisisel-cv': 'kisisel',
  'link-in-bio': 'kisisel',
  'fotograf-studyo': 'kisisel',
  'klinik-danismanlik': 'saglik',
  'hukuk-finans': 'saglik',
  'dis-klinigi': 'saglik',
  'spor-fitness': 'saglik',
  'saas-urun': 'dijital',
  'etkinlik-lansman': 'dijital',
  'kurs-egitim': 'dijital',
  'mobil-uygulama': 'dijital',
  'restoran-qr-menu': 'isletme',
  'berber-kuafor': 'isletme',
  'butik-otel': 'isletme',
  'dugun-organizasyon': 'isletme',
  'lojistik-nakliyat': 'isletme',
  'emlak-danismani': 'isletme',
  'psikolog-terapi': 'saglik',
  'veteriner-klinik': 'saglik',
  'diyetisyen-beslenme': 'saglik',
  'cicekci-butik': 'isletme',
  'oto-galeri-kiralama': 'isletme',
  'pastane-tatlici': 'isletme',
  'yazilim-freelancer': 'kisisel',
  'oyun-espor-yayinci': 'dijital',
};

export function createVisualStudio({
  onSyncToCode,
  onOpenPublish,
  onOpenQr,
  onStateChange,
  onPagesChanged,
  onWorkspaceMutated,
  showToast,
}) {
  let editor = null;
  let currentTemplateId = VISUAL_TEMPLATES[0].id;
  let currentRemixId = VISUAL_TEMPLATES[0].defaultRemix;
  let customPalette = null;
  let currentSiteName = VISUAL_TEMPLATES[0].name;
  let appendedBlocks = [];
  let initialized = false;
  let dirty = false;
  let selectedComp = null;
  let freeDragOn = false;
  let activeDockPlaceTool = '';
  let auditTimer = null;
  let suppressMutation = false;
  let copiedStyleObj = null;
  let mediaModalCtx = { mode: 'insert', targetComp: null };
  let mediaCatFilter = 'Tümü';
  let activeDropPlan = null;
  let dropMode = 'flow'; // 'flow' (hizalı akış) | 'free' (serbest X/Y konumlandırma)
  let pendingInsertPlan = null;
  let qiCatFilter = 'all';
  let inlineHoveredSec = null;
  let uidSeq = 1;
  let crossPageClipboard = null;
  let liveCodeScope = 'selected';
  let proportionalZoomMode = 'fit1280'; // 'fit1280' | 'fit1440' | ''
  const SAVED_COMPS_KEY = 'tuval_saved_components_v1';

  const loadSavedComponents = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVED_COMPS_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  };
  const persistSavedComponents = (list) => {
    try {
      localStorage.setItem(SAVED_COMPS_KEY, JSON.stringify((list || []).slice(0, 24)));
    } catch {}
  };

  const syncClipboardUI = () => {
    const hasClip = Boolean(crossPageClipboard?.html);
    const pagePasteBtn = document.getElementById('v-paste-page-btn');
    if (pagePasteBtn) {
      pagePasteBtn.hidden = !hasClip;
      if (hasClip) pagePasteBtn.title = `"${crossPageClipboard.label}" öğesini bu sayfaya birebir yapıştır (Ctrl+V)`;
    }
    const ctxPasteBtn = document.getElementById('ctx-paste-comp-btn');
    if (ctxPasteBtn) ctxPasteBtn.disabled = !hasClip;
  };

  const extractSubtreeCssRules = (rootComp) => {
    const ed = editor;
    if (!ed || !rootComp) return [];
    const byKey = new Map();
    const ids = new Set();
    const walkIds = (c) => {
      if (!c || c.get?.('type') === 'textnode') return;
      let cid = c.getId?.() || c.getAttributes?.()?.id || '';
      const directSt = c.getStyle?.() || {};
      if (Object.keys(directSt).length && !cid) {
        cid = ensureUniqueComponentId(c);
      }
      if (cid) {
        ids.add(cid);
        if (Object.keys(directSt).length) {
          byKey.set(`${cid}||`, { oldId: cid, mediaText: '', style: { ...directSt } });
        }
      }
      c.components?.()?.forEach?.(walkIds);
    };
    walkIds(rootComp);
    if (!ids.size) return [];
    try {
      const cssMgr = ed.Css || ed.CssComposer;
      const cssAll = cssMgr?.getAll?.() || [];
      cssAll.forEach((rule) => {
        const selStr = rule.selectorsToString?.() || '';
        const idMatch = selStr.match(/^#([A-Za-z_][\w-]*)$/);
        if (idMatch && ids.has(idMatch[1])) {
          const st = rule.getStyle?.() || {};
          if (Object.keys(st).length) {
            const mt = rule.get?.('mediaText') || '';
            const k = `${idMatch[1]}||${mt}`;
            const prev = byKey.get(k);
            byKey.set(k, { oldId: idMatch[1], mediaText: mt, style: { ...(prev?.style || {}), ...st } });
          }
        }
      });
    } catch {}
    return [...byKey.values()];
  };

  const remapClipHtmlAndCss = (clip) => {
    if (!clip?.html) return { html: '', cssRules: [] };
    let html = String(clip.html);
    const idMap = new Map();
    const idAttrRe = /\sid="([^"]+)"/g;
    let m;
    while ((m = idAttrRe.exec(html)) !== null) {
      const oldId = m[1];
      if (!idMap.has(oldId)) {
        // Keep semantic section anchor IDs only if they don't already exist on target page; remap generated/duplicate IDs!
        const doc = editor?.Canvas?.getDocument?.();
        const exists = Boolean(doc && doc.getElementById(oldId));
        if (exists || /^i[a-z0-9]{2,10}$/i.test(oldId) || /^tvcp_/i.test(oldId)) {
          idMap.set(oldId, `tvcp_${Date.now().toString(36).slice(-4)}${(uidSeq++).toString(36)}`);
        }
      }
    }
    idMap.forEach((newId, oldId) => {
      html = html.replace(new RegExp(`id="${oldId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g'), `id="${newId}"`);
    });
    const cssRules = (clip.cssRules || []).map((r) => ({
      id: idMap.get(r.oldId) || r.oldId,
      mediaText: r.mediaText || '',
      style: { ...r.style },
    }));
    return { html, cssRules };
  };

  const copyComponentToClipboard = (comp) => {
    if (!comp || comp.get?.('type') === 'wrapper') return false;
    ensureUniqueComponentId(comp);
    const tag = (comp.get?.('tagName') || 'div').toLowerCase();
    const label = TAG_LABELS_TR[tag] || 'Öğe';
    const cssRules = extractSubtreeCssRules(comp);
    crossPageClipboard = {
      html: comp.toHTML(),
      cssRules,
      tag,
      label,
      isSection: ['section', 'header', 'footer'].includes(tag),
    };
    try {
      window.__tuvalClipboard = crossPageClipboard;
    } catch {}
    syncClipboardUI();
    renderEasyInspector(comp);
    showToast(`"${label}" kopyalandı — başka sayfaya geçip Ctrl+V ile birebir yapıştırabilirsin ✓`);
    return true;
  };

  const resetProportionalCanvasFrame = () => {
    const framesEl = document.querySelector('.artboard-stage .gjs-cv-canvas__frames');
    if (framesEl) {
      framesEl.style.transformOrigin = '';
      framesEl.style.left = '';
      framesEl.style.top = '';
      framesEl.style.width = '';
      framesEl.style.height = '';
    }
  };

  const applyProportionalFitZoom = (ed, refWidth = 1280) => {
    if (!ed) return;
    const stage = document.querySelector('.artboard-stage');
    const stageW = Math.max(420, stage?.clientWidth || 820);
    const stageH = Math.max(360, stage?.clientHeight || 640);
    const fitPct = Math.max(45, Math.min(100, Math.floor(((stageW - 6) / refWidth) * 100)));
    ed.Canvas?.setZoom?.(fitPct);
    const framesEl = stage?.querySelector('.gjs-cv-canvas__frames');
    if (framesEl) {
      const scale = fitPct / 100;
      const leftPad = Math.max(0, Math.floor((stageW - refWidth * scale) / 2));
      framesEl.style.transformOrigin = 'top left';
      framesEl.style.left = `${leftPad}px`;
      framesEl.style.top = '0px';
      framesEl.style.width = `${refWidth}px`;
      framesEl.style.height = `${Math.ceil(stageH / scale)}px`;
    }
    const dim = document.getElementById('v-artboard-dim');
    if (dim) dim.textContent = `${refWidth}px · ${fitPct}%`;
    setTimeout(() => updateSelectionQuickbar(ed.getSelected?.()), 60);
  };

  const applyRemappedCssRules = (ed, cssRules = []) => {
    if (!ed || !cssRules.length) return;
    cssRules.forEach((r) => {
      if (!r.id || !r.style || !Object.keys(r.style).length) return;
      try {
        const opts = r.mediaText ? { atRuleType: 'media', atRuleParams: r.mediaText } : {};
        ed.Css.setRule(`#${r.id}`, r.style, opts);
      } catch {}
    });
  };

  const pasteComponentFromClipboard = (customClip = null, { targetComp = null } = {}) => {
    const ed = ensureInit();
    const clip = customClip || crossPageClipboard;
    if (!ed || !clip?.html) {
      showToast('Yapıştırılacak kopyalanmış öğe yok (önce bir öğe seçip Ctrl+C yapın)');
      return null;
    }
    const { html, cssRules } = remapClipHtmlAndCss(clip);
    const wrapper = ed.getWrapper();
    const refComp = targetComp || ed.getSelected();
    let inserted = null;
    if (clip.isSection || !refComp || refComp.get?.('type') === 'wrapper') {
      const topSec = refComp && refComp.get?.('type') !== 'wrapper' ? getTopLevelSectionComp(refComp) : null;
      if (topSec && topSec.parent?.() === wrapper) {
        const added = wrapper.components().add(html, { at: topSec.index() + 1 });
        inserted = Array.isArray(added) ? added[0] : added;
      } else {
        const added = wrapper.components().add(html);
        inserted = Array.isArray(added) ? added[0] : added;
      }
    } else if (isDropContainerComp(refComp)) {
      const added = refComp.components().add(html);
      inserted = Array.isArray(added) ? added[0] : added;
    } else if (refComp.parent?.()) {
      const added = refComp.parent().components().add(html, { at: refComp.index() + 1 });
      inserted = Array.isArray(added) ? added[0] : added;
    } else {
      const added = wrapper.components().add(html);
      inserted = Array.isArray(added) ? added[0] : added;
    }
    applyRemappedCssRules(ed, cssRules);
    if (inserted) {
      ed.select(inserted);
      try {
        inserted.getEl?.()?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
      } catch {}
    }
    markDirty(false);
    refreshLiveCodeDrawer();
    showToast(`"${clip.label || 'Öğe'}" tüm stilleriyle birebir yapıştırıldı ✓`);
    return inserted;
  };

  const pushComponentToAllPages = (comp) => {
    const ed = ensureInit();
    if (!ed || !comp || comp.get?.('type') === 'wrapper') return;
    if (pages.length < 2) {
      showToast('Diğer sayfalara kopyalamak için önce "+ Sayfa Ekle" ile alt sayfa oluşturun');
      return;
    }
    saveCurrentCanvasToActivePage();
    const tag = (comp.get?.('tagName') || 'div').toLowerCase();
    const cssRules = extractSubtreeCssRules(comp);
    const clip = { html: comp.toHTML(), cssRules, tag, label: TAG_LABELS_TR[tag] || 'Bölüm', isSection: true };
    const cssSnippet = cssRules
      .map((r) => {
        const decls = Object.entries(r.style || {}).map(([k, v]) => `${k}: ${v};`).join(' ');
        if (!decls) return '';
        const rule = `#${r.oldId} { ${decls} }`;
        return r.mediaText ? `@media ${r.mediaText} { ${rule} }` : rule;
      })
      .filter(Boolean)
      .join('\n');

    const parser = new DOMParser();
    let updatedCount = 0;
    pages = pages.map((pg, idx) => {
      if (idx === activePageIdx) return pg;
      const doc = parser.parseFromString(`<div>${pg.html}</div>`, 'text/html');
      const root = doc.body.firstElementChild;
      if (tag === 'header' || tag === 'footer') {
        const existing = root.querySelector(tag);
        const tmp = parser.parseFromString(`<div>${clip.html}</div>`, 'text/html').body.firstElementChild.firstElementChild;
        if (existing && tmp) existing.replaceWith(tmp);
        else if (tmp) {
          if (tag === 'header') root.prepend(tmp);
          else root.append(tmp);
        }
      } else {
        const footer = root.querySelector('footer');
        const tmp = parser.parseFromString(`<div>${clip.html}</div>`, 'text/html').body.firstElementChild.firstElementChild;
        if (tmp) {
          if (footer) footer.before(tmp);
          else root.append(tmp);
        }
      }
      updatedCount++;
      const mergedPageCss = cssSnippet ? `${pg.css || ''}\n${cssSnippet}`.trim() : pg.css || '';
      return { ...pg, html: root.innerHTML, css: mergedPageCss };
    });
    markDirty(false);
    onPagesChanged?.(pages);
    showToast(`"${clip.label}" diğer ${updatedCount} sayfaya birebir kopyalandı ✓`);
  };

  const saveComponentToLibrary = (comp) => {
    if (!comp || comp.get?.('type') === 'wrapper') return;
    const tag = (comp.get?.('tagName') || 'div').toLowerCase();
    const defName = (comp.getEl?.()?.querySelector?.('h1,h2,h3')?.textContent?.trim() || TAG_LABELS_TR[tag] || 'Özel Bileşen').slice(0, 32);
    const chosen = window.prompt('Bileşenlerim kütüphanesine hangi isimle kaydedilsin?', defName);
    if (chosen === null) return;
    const name = chosen.trim() || defName;
    const list = loadSavedComponents();
    list.unshift({
      id: `sv_${Date.now().toString(36)}`,
      label: name,
      tag,
      isSection: ['section', 'header', 'footer'].includes(tag),
      html: comp.toHTML(),
      cssRules: extractSubtreeCssRules(comp),
      savedAt: new Date().toLocaleDateString('tr-TR'),
    });
    persistSavedComponents(list);
    const curCat = document.querySelector('.vblock-cat-btn.is-active')?.dataset.vblockCat || 'all';
    if (curCat === 'saved') renderBlockPicker(document.getElementById('vblock-search')?.value || '', 'saved');
    showToast(`★ "${name}" Bileşenlerim kütüphanesine kaydedildi!`);
  };

  const refreshLiveCodeDrawer = () => {
    const drawer = document.getElementById('v-live-code-drawer');
    if (!drawer || drawer.hidden || !editor) return;
    const htmlPre = document.getElementById('v-lcd-html');
    const cssPre = document.getElementById('v-lcd-css');
    const titleEl = document.getElementById('v-lcd-title');
    const sel = editor.getSelected?.();
    const useSelected = liveCodeScope === 'selected' && sel && sel.get?.('type') !== 'wrapper';
    if (useSelected) {
      const tag = (sel.get?.('tagName') || 'div').toLowerCase();
      if (titleEl) titleEl.textContent = `Anlık Canlı Kod — <${tag}> ${TAG_LABELS_TR[tag] || ''}`;
      if (htmlPre) htmlPre.textContent = sel.toHTML();
      const rules = extractSubtreeCssRules(sel);
      const cssStr = rules
        .map((r) => `#${r.oldId} {\n${Object.entries(r.style).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`)
        .join('\n\n');
      if (cssPre) cssPre.textContent = cssStr || '/* Bu öğe doğrudan şablon/tema sınıflarını kullanıyor */';
    } else {
      if (titleEl) titleEl.textContent = `Anlık Canlı Kod — ${pages[activePageIdx]?.title || 'Sayfa'} (${pages[activePageIdx]?.filename || 'index.html'})`;
      const rawHtml = editor.getHtml() || '';
      const rawCss = editor.getCss() || '';
      const extraCss = extractExtraVisualCss(rawCss, currentRemixId, customPalette);
      if (htmlPre) htmlPre.textContent = cleanVisualHtml(rawHtml, rawCss);
      if (cssPre) cssPre.textContent = extraCss || '/* Özel CSS kuralı yok — temel tema aktif */';
    }
  };

  const syncGlobalSiteVarsToAllPages = ({ marka, telefon, eposta, whatsapp, adres }) => {
    const ed = ensureInit();
    if (!ed) return;
    saveCurrentCanvasToActivePage();
    const cleanPhone = String(telefon || '').trim();
    const cleanWa = String(whatsapp || cleanPhone).replace(/\D+/g, '');
    const cleanMail = String(eposta || '').trim();
    const cleanBrand = String(marka || '').trim();
    const cleanAddr = String(adres || '').trim();
    const parser = new DOMParser();
    pages = pages.map((pg) => {
      const doc = parser.parseFromString(`<div>${pg.html}</div>`, 'text/html');
      const root = doc.body.firstElementChild;
      if (cleanBrand) {
        root.querySelectorAll('.tv-logo, [data-tv-var="marka"]').forEach((el) => {
          el.textContent = cleanBrand;
        });
      }
      if (cleanMail) {
        root.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
          a.setAttribute('href', `mailto:${cleanMail}`);
          if (a.textContent.includes('@')) a.textContent = cleanMail;
        });
        root.querySelectorAll('[data-tv-var="eposta"]').forEach((el) => {
          if (el.hasAttribute('data-tv-copy')) {
            el.setAttribute('data-tv-copy', cleanMail);
            el.textContent = `📋 ${cleanMail} · Kopyala`;
          } else {
            el.textContent = cleanMail;
          }
        });
      }
      if (cleanPhone) {
        root.querySelectorAll('a[href^="tel:"]').forEach((a) => {
          a.setAttribute('href', `tel:${cleanPhone.replace(/\s+/g, '')}`);
          if (/\d{3,}/.test(a.textContent)) a.textContent = cleanPhone;
        });
        root.querySelectorAll('[data-tv-var="telefon"]').forEach((el) => {
          el.textContent = cleanPhone;
        });
      }
      if (cleanWa) {
        root.querySelectorAll('a[href*="wa.me/"]').forEach((a) => {
          a.setAttribute('href', `https://wa.me/${cleanWa}`);
        });
        root.querySelectorAll('[data-tv-wa]').forEach((el) => {
          el.setAttribute('data-tv-wa', cleanWa);
        });
      }
      if (cleanAddr) {
        root.querySelectorAll('[data-tv-var="adres"]').forEach((el) => {
          el.textContent = cleanAddr;
        });
      }
      return { ...pg, html: root.innerHTML };
    });
    if (cleanBrand) currentSiteName = cleanBrand;
    loadCanvasFromPage(ed, pages[activePageIdx]);
    markDirty(false);
    onPagesChanged?.(pages);
    showToast(`Bağlı marka verileri ${pages.length} sayfanın tamamında anında güncellendi ✓`);
  };

  // Guarantee every component has a unique DOM id so resizing/styling NEVER bleeds to sibling images/cards sharing .tv-card-img or .tv-photo!
  const ensureUniqueComponentId = (comp) => {
    if (!comp || comp.get?.('type') === 'wrapper') return '';
    try {
      const doc = editor?.Canvas?.getDocument?.();
      let curId = comp.getId?.() || comp.getAttributes?.()?.id || '';
      const isDuplicate =
        Boolean(curId && doc) &&
        doc.querySelectorAll(`[id="${curId.replace(/"/g, '\\"')}"]`).length > 1;
      if (!curId || isDuplicate) {
        curId = `i${Date.now().toString(36).slice(-4)}${(uidSeq++).toString(36)}`;
        comp.setId?.(curId);
        comp.addAttributes?.({ id: curId });
      }
      return curId;
    } catch {
      return '';
    }
  };

  const dedupeComponentTreeIds = (rootComp) => {
    if (!rootComp) return;
    const walk = (c) => {
      if (!c || c.get?.('type') === 'textnode') return;
      const newId = `i${Date.now().toString(36).slice(-4)}${(uidSeq++).toString(36)}`;
      try {
        c.setId?.(newId);
        c.addAttributes?.({ id: newId });
      } catch {}
      const kids = c.components?.();
      if (kids) {
        for (let i = 0; i < kids.length; i++) walk(kids.at(i));
      }
    };
    walk(rootComp);
  };

  // Multi-Page Site State (Ana Sayfa + unlimited sub-pages, 2-way synced with Code IDE!)
  let pages = [{ id: 'index', title: 'Ana Sayfa', filename: 'index.html', html: VISUAL_TEMPLATES[0].html, css: '' }];
  let activePageIdx = 0;

  const getActiveBaseCss = () => buildBaseSiteCss(currentRemixId, customPalette);

  const markDirty = (notifyRouter = false) => {
    if (suppressMutation) return;
    dirty = true;
    scheduleAuditScore();
    onStateChange?.({
      tplId: currentTemplateId,
      remixId: currentRemixId,
      name: currentSiteName,
      dirty: true,
      pushHistory: notifyRouter,
    });
    onWorkspaceMutated?.();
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
        deviceId === 'mobile'
          ? 'Mobil · 390px'
          : deviceId === 'tablet'
            ? 'Tablet · 768px'
            : deviceId === 'wide'
              ? 'Geniş · 1280px'
              : 'Masaüstü · 100%';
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
    host.innerHTML = pages
      .map(
        (pg, i) => `<span class="vpage-pill${i === activePageIdx ? ' is-active' : ''}" data-vpage-i="${i}" title="${pg.filename} (Çift tıkla yeniden adlandır)">
          <button type="button" class="vpage-switch" data-vpage-switch="${i}" role="tab" aria-selected="${i === activePageIdx}">${pg.title}</button>
          ${i > 0 ? `<button type="button" class="vpage-del" data-vpage-del="${i}" title="${pg.title} sayfasını sil" aria-label="${pg.title} sayfasını sil">×</button>` : ''}
        </span>`
      )
      .join('');
    // Scroll active pill into view smoothly so users never lose track of active page
    const activePill = host.querySelector('.vpage-pill.is-active');
    try {
      activePill?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    } catch {}
  };

  const loadCanvasFromPage = (ed, pg) => {
    if (!ed || !pg) return;
    const baseCss = getActiveBaseCss();
    const pageExtraCss = String(pg.css || '').trim();
    suppressMutation = true;
    try {
      ed.setComponents(pg.html || '');
      // Clear stale rules from other pages, then restore base theme + THIS page's exact custom CSS (#id positions, colors, sizes!)
      try {
        ed.Css?.clear();
      } catch {}
      ed.setStyle(`${baseCss}${pageExtraCss ? `\n${pageExtraCss}` : ''}`);
      const frameDoc = ed.Canvas?.getDocument?.();
      if (frameDoc && pageExtraCss) {
        GOOGLE_FONT_PRESETS.forEach((f) => {
          if (pageExtraCss.includes(f.id)) ensureCanvasGoogleFont(frameDoc, f.id);
        });
      }
    } finally {
      suppressMutation = false;
    }
  };

  const saveCurrentCanvasToActivePage = () => {
    if (!editor || !pages[activePageIdx]) return;
    const rawHtml = editor.getHtml() || '';
    const rawCss = editor.getCss() || '';
    const pageExtraCss = extractExtraVisualCss(rawCss, currentRemixId, customPalette);
    pages[activePageIdx].html = cleanVisualHtml(rawHtml, rawCss);
    pages[activePageIdx].css = pageExtraCss;
  };

  const flashNavbarHighlight = () => {
    try {
      const doc = editor?.Canvas?.getDocument();
      const navEl = doc?.querySelector('header.tv-nav, header');
      if (!navEl) return;
      const prev = navEl.style.outline;
      const prevOff = navEl.style.outlineOffset;
      navEl.style.outline = '3px solid #2f5bff';
      navEl.style.outlineOffset = '-3px';
      navEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        navEl.style.outline = prev;
        navEl.style.outlineOffset = prevOff;
      }, 1100);
    } catch {}
  };

  const extractNavbarState = () => {
    saveCurrentCanvasToActivePage();
    const refHtml = pages[activePageIdx]?.html || pages[0]?.html || '';
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${refHtml}</div>`, 'text/html');
    const root = doc.body.firstElementChild;
    const logoText = root.querySelector('.tv-logo')?.textContent?.trim() || currentSiteName.split('—')[0].trim().toLocaleUpperCase('tr-TR');
    const links = [...root.querySelectorAll('.tv-links a')].map((a) => ({
      label: a.textContent.trim() || 'Link',
      href: a.getAttribute('href') || '#',
      isCta: a.classList.contains('tv-btn'),
    }));
    return { brand: logoText, links };
  };

  const extractProjectContextFromHome = () => {
    const homeHtml = pages[0]?.html || '';
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${homeHtml}</div>`, 'text/html');
    const root = doc.body.firstElementChild;
    const brand =
      root.querySelector('.tv-logo')?.textContent?.trim() ||
      (currentSiteName || 'MARKA').split('—')[0].trim().toLocaleUpperCase('tr-TR');
    const mailHref = root.querySelector('a[href^="mailto:"]')?.getAttribute('href') || '';
    const email = mailHref.replace(/^mailto:/i, '').split('?')[0].trim();
    const telHref = root.querySelector('a[href^="tel:"]')?.getAttribute('href') || '';
    const waHref = root.querySelector('a[href*="wa.me/"]')?.getAttribute('href') || '';
    const phone = telHref
      ? telHref.replace(/^tel:/i, '').trim()
      : waHref
        ? waHref.split('wa.me/')[1]?.replace(/[^0-9]/g, '') || ''
        : '';
    const eyebrow = root.querySelector('.tv-eyebrow')?.textContent?.trim() || '';
    const cityMatch = eyebrow.match(/(İstanbul|Ankara|İzmir|Bursa|Antalya|Bodrum|Kadıköy|Levent|Maslak)/i);
    const city = cityMatch ? cityMatch[1] : 'İstanbul';
    return { brand, city, email, phone };
  };

  const applyNavbarToAllPages = ({ brand, links }, { silent = false, flash = true, skipSaveActive = false } = {}) => {
    const ed = ensureInit();
    if (!ed) return;
    if (!skipSaveActive) saveCurrentCanvasToActivePage();
    const cleanBrand = String(brand || '').trim();
    const cleanLinks = Array.isArray(links)
      ? links
          .filter((l) => String(l.label || '').trim())
          .map((l) => ({
            label: String(l.label).trim().replace(/</g, '&lt;'),
            href: String(l.href || '#').trim().replace(/"/g, '&quot;'),
            isCta: Boolean(l.isCta),
          }))
      : [];
    const navLinksHtml = cleanLinks
      .map((l) => `<a href="${l.href}"${l.isCta ? ' class="tv-btn"' : ''}>${l.label}</a>`)
      .join('');
    const parser = new DOMParser();
    pages = pages.map((pg) => {
      const doc = parser.parseFromString(`<div>${pg.html}</div>`, 'text/html');
      const root = doc.body.firstElementChild;
      const logo = root.querySelector('.tv-logo');
      if (logo && cleanBrand) {
        logo.textContent = cleanBrand;
        logo.setAttribute('href', 'index.html');
      }
      const nav = root.querySelector('.tv-links');
      if (nav && cleanLinks.length) nav.innerHTML = navLinksHtml;
      return { ...pg, html: root.innerHTML };
    });
    loadCanvasFromPage(ed, pages[activePageIdx]);
    onPagesChanged?.(pages, { syncedNav: true });
    markDirty(false);
    if (flash) setTimeout(flashNavbarHighlight, 80);
    if (!silent) {
      showToast(`Üst menü ${pages.length} sayfanın tamamında güncellendi`);
    }
  };

  const syncNavbarAcrossPages = () => {
    const cur = extractNavbarState();
    const links = pages.map((pg, idx) => ({
      label: pg.title,
      href: pg.filename,
      isCta: idx === pages.length - 1 && pages.length > 1,
    }));
    applyNavbarToAllPages({ brand: cur.brand, links }, { flash: true });
  };

  const switchToPage = (idx) => {
    if (!editor || idx < 0 || idx >= pages.length || idx === activePageIdx) return;
    saveCurrentCanvasToActivePage();
    activePageIdx = idx;
    loadCanvasFromPage(editor, pages[activePageIdx]);
    renderPageTabs();
    updateArtboardMeta();
    renderEasyInspector(null);
    scheduleAuditScore();
    onWorkspaceMutated?.();
    showToast(`Sayfa açıldı: ${pages[activePageIdx].title} (${pages[activePageIdx].filename})`);
  };

  const addNewPage = (starterId = 'hakkimizda', customTitle = '', { autoAddToNav = true } = {}) => {
    const ed = ensureInit();
    if (!ed) return;
    // 1. Save currently open page BEFORE creating & switching to the new page!
    saveCurrentCanvasToActivePage();
    const st = EXTRA_PAGE_STARTERS.find((x) => x.id === starterId) || EXTRA_PAGE_STARTERS[0];
    const title = (customTitle || st.title).trim() || 'Yeni Sayfa';
    let filename = customTitle ? slugifyFile(title) : st.filename;
    const stem = filename.replace(/\.html$/i, '');
    let n = 2;
    while (pages.some((p) => p.filename === filename)) {
      filename = `${stem}-${n++}.html`;
    }

    // 2. Read live project context (brand, city, email, phone) & generate smart sector-tailored sub-page!
    const ctx = extractProjectContextFromHome();
    const nextPagesPreview = [...pages, { title, filename }];
    const navLinksHtml = nextPagesPreview
      .map((pg, idx) =>
        idx === nextPagesPreview.length - 1 && nextPagesPreview.length > 1
          ? `<a href="${pg.filename}" class="tv-btn">${pg.title}</a>`
          : `<a href="${pg.filename}">${pg.title}</a>`
      )
      .join('');

    const pageHtml = buildSmartSubPageHtml({
      starterId: customTitle ? 'custom' : starterId,
      customTitle: title,
      tplId: currentTemplateId,
      brand: ctx.brand,
      city: ctx.city,
      email: ctx.email,
      phone: ctx.phone,
      navLinksHtml,
    });

    pages.push({
      id: `pg_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      title,
      filename,
      html: pageHtml,
      css: '',
    });
    activePageIdx = pages.length - 1;

    if (autoAddToNav) {
      const nextLinks = pages.map((pg, idx) => ({
        label: pg.title,
        href: pg.filename,
        isCta: idx === pages.length - 1 && pages.length > 1,
      }));
      // CRITICAL: skipSaveActive=true so Ana Sayfa still on canvas NEVER overwrites the newly created page!
      applyNavbarToAllPages(
        { brand: ctx.brand, links: nextLinks },
        { silent: true, flash: false, skipSaveActive: true }
      );
    } else {
      loadCanvasFromPage(ed, pages[activePageIdx]);
      onPagesChanged?.(pages, { added: filename });
      markDirty(false);
    }

    renderPageTabs();
    updateArtboardMeta();
    renderEasyInspector(null);
    scheduleAuditScore();
    showToast(
      autoAddToNav
        ? `Projeye özel "${title}" sayfası oluşturuldu ve üst menü güncellendi`
        : `Projeye özel "${title}" (${filename}) sayfası oluşturuldu`
    );
  };

  const deletePage = (idx) => {
    if (idx <= 0 || idx >= pages.length) {
      showToast('Ana Sayfa (index.html) silinemez');
      return false;
    }
    const ed = ensureInit();
    if (!ed) return false;
    saveCurrentCanvasToActivePage();
    const removed = pages[idx];
    pages.splice(idx, 1);
    if (activePageIdx === idx) {
      activePageIdx = Math.max(0, idx - 1);
    } else if (activePageIdx > idx) {
      activePageIdx -= 1;
    }
    // Automatically clean deleted page's dead link from every remaining page's navbar!
    const parser = new DOMParser();
    pages = pages.map((pg) => {
      const doc = parser.parseFromString(`<div>${pg.html}</div>`, 'text/html');
      const root = doc.body.firstElementChild;
      root.querySelectorAll(`.tv-links a[href="${removed.filename}"]`).forEach((a) => a.remove());
      return { ...pg, html: root.innerHTML };
    });
    loadCanvasFromPage(ed, pages[activePageIdx]);
    renderPageTabs();
    updateArtboardMeta();
    renderEasyInspector(null);
    onPagesChanged?.(pages, { deleted: removed.filename });
    markDirty(false);
    showToast(`"${removed.title}" (${removed.filename}) silindi`);
    return true;
  };

  const getCurrentPaletteSwatches = () => {
    const theme = resolveSiteTheme(currentRemixId, customPalette);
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
      // Allow direct click link assignment on ANY <button>, card, or image (survives GrapesJS via data-href + site-runtime.js!)
      if (cleanHref) {
        comp.addAttributes({ 'data-href': cleanHref, 'data-target': openNewTab ? '_blank' : '' });
        comp.addStyle({ cursor: 'pointer' });
      } else {
        comp.removeAttributes(['data-href', 'data-target', 'onclick']);
      }
    }
    markDirty(false);
  };

  const ensureTransformableDisplay = (comp) => {
    if (!comp || comp.get('type') === 'wrapper') return;
    try {
      const el = comp.getEl?.();
      const win = el?.ownerDocument?.defaultView;
      const curDisp = comp.getStyle?.()?.display || (el && win ? win.getComputedStyle(el).display : '');
      if (curDisp === 'inline') {
        comp.addStyle({ display: 'inline-block' });
      }
    } catch {}
  };

  const setTransformXYDeg = (comp, x, y, deg) => {
    if (!comp) return;
    ensureTransformableDisplay(comp);
    const tr = buildTransformString(x, y, deg);
    if (!tr) comp.removeStyle('transform');
    else comp.addStyle({ transform: tr });
    const xLbl = document.getElementById('ei-tx-val');
    const yLbl = document.getElementById('ei-ty-val');
    const rLbl = document.getElementById('ei-rot-val');
    const xRng = document.getElementById('ei-tx-range');
    const yRng = document.getElementById('ei-ty-range');
    const rRng = document.getElementById('ei-rot-range');
    if (xLbl) xLbl.textContent = `${x}px`;
    if (yLbl) yLbl.textContent = `${y}px`;
    if (rLbl) rLbl.textContent = `${deg}°`;
    if (xRng) xRng.value = String(Math.max(-260, Math.min(260, x)));
    if (yRng) yRng.value = String(Math.max(-160, Math.min(160, y)));
    if (rRng) rRng.value = String(Math.max(-15, Math.min(15, deg)));
    markDirty(false);
  };

  const setTranslateXY = (comp, x, y) => {
    if (!comp) return;
    const deg = parseRotateDeg(comp.getStyle()?.transform || '');
    setTransformXYDeg(comp, x, y, deg);
  };

  // TUVAL v16.2 — True Responsive Alignment, Sizing & Aspect Helpers (1:1 Parity between Studio & 1440px+ Live Preview!)
  const getElementAlignState = (comp) => {
    if (!comp) return '';
    const st = comp.getStyle?.() || {};
    const ml = String(st['margin-left'] || '').trim();
    const mr = String(st['margin-right'] || '').trim();
    if (st.width === '100%' && (!ml || ml === 'auto') && (!mr || mr === 'auto')) return 'full';
    if (ml === 'auto' && mr === 'auto') return 'center';
    if (ml === 'auto' && (mr === '0' || mr === '0px')) return 'right';
    if ((ml === '0' || ml === '0px') && mr === 'auto') return 'left';
    const cls = comp.getClasses?.() || [];
    if (cls.some((c) => ['tv-video-frame', 'tv-map-frame', 'tv-photo', 'tv-slider-cmp', 'tv-countdown'].includes(c))) {
      return 'center';
    }
    return '';
  };

  const getParentContentWidth = (el) => {
    const pe = el?.parentElement;
    if (!pe) return 0;
    const rectW = pe.getBoundingClientRect?.().width || 0;
    try {
      const pcs = pe.ownerDocument?.defaultView?.getComputedStyle?.(pe);
      const padH = (parseFloat(pcs?.paddingLeft || '0') || 0) + (parseFloat(pcs?.paddingRight || '0') || 0);
      return Math.max(20, rectW - padH);
    } catch {
      return rectW;
    }
  };

  const getElementWidthPct = (comp) => {
    if (!comp) return 100;
    const st = comp.getStyle?.() || {};
    const sw = String(st.width || '').trim();
    if (sw.endsWith('%')) return Math.min(100, Math.max(15, Math.round(parseFloat(sw) || 100)));
    const el = comp.getEl?.();
    const parentW = getParentContentWidth(el);
    const elW = el?.getBoundingClientRect?.().width || 0;
    if (parentW > 20 && elW > 10) return Math.min(100, Math.max(15, Math.round((elW / parentW) * 100)));
    return 100;
  };

  const applyBlockAlignment = (comp, mode) => {
    if (!comp || comp.get?.('type') === 'wrapper') return;
    ensureUniqueComponentId(comp);
    const tag = (comp.get?.('tagName') || '').toLowerCase();
    const st = comp.getStyle?.() || {};
    const curTr = parseTranslateXY(st.transform || '');
    const curDeg = parseRotateDeg(st.transform || '');

    // If element is intentionally in Free Absolute positioning mode, align proportionally inside its parent section!
    if (st.position === 'absolute') {
      comp.removeStyle('right');
      if (mode === 'left') {
        comp.addStyle({ left: '4%', transform: curDeg ? `rotate(${curDeg}deg)` : 'none' });
      } else if (mode === 'center') {
        comp.addStyle({ left: '50%', transform: `translateX(-50%)${curDeg ? ` rotate(${curDeg}deg)` : ''}` });
      } else if (mode === 'right') {
        comp.removeStyle('left');
        comp.addStyle({ right: '4%', transform: curDeg ? `rotate(${curDeg}deg)` : 'none' });
      } else if (mode === 'full') {
        comp.addStyle({ left: '0%', width: '100%', 'max-width': '100%', transform: curDeg ? `rotate(${curDeg}deg)` : 'none' });
      }
      renderEasyInspector(comp);
      updateSelectionQuickbar(comp);
      markDirty(false);
      showToast(mode === 'center' ? 'Serbest öğe %50 tam ortalandı ≡' : 'Serbest konum hizalandı ✓');
      return;
    }

    if (curTr.x !== 0) setTransformXYDeg(comp, 0, curTr.y, curDeg);

    const parent = comp.parent?.();
    const pTag = (parent?.get?.('tagName') || '').toLowerCase();
    const isDirectInWideParent = !parent || parent.get?.('type') === 'wrapper' || pTag === 'section';
    const next = {};
    if (['a', 'button', 'span'].includes(tag)) {
      next.display = 'block';
      if (!st.width || st.width === 'auto') next.width = 'fit-content';
    } else if (tag === 'img') {
      next.display = 'block';
    }

    if (mode === 'left') {
      next['margin-left'] = '0px';
      next['margin-right'] = 'auto';
    } else if (mode === 'right') {
      next['margin-left'] = 'auto';
      next['margin-right'] = '0px';
    } else if (mode === 'full') {
      next.width = '100%';
      next['max-width'] = isDirectInWideParent ? '1060px' : '100%';
      next['margin-left'] = 'auto';
      next['margin-right'] = 'auto';
    } else {
      // 'center'
      next['margin-left'] = 'auto';
      next['margin-right'] = 'auto';
      if (isDirectInWideParent && !st['max-width']) next['max-width'] = '1060px';
    }
    comp.addStyle(next);
    renderEasyInspector(comp);
    updateSelectionQuickbar(comp);
    markDirty(false);
    const lblMap = { left: 'Sola hizalandı ⇤', center: 'Tam ortalandı (1440px uyumlu) ≡', right: 'Sağa hizalandı ⇥', full: 'Tam genişliğe (%100) yayıldı ↔' };
    showToast(lblMap[mode] || 'Hizalama güncellendi ✓');
  };

  const applyBlockWidthPct = (comp, pctVal, { silent = false } = {}) => {
    if (!comp || comp.get?.('type') === 'wrapper') return;
    ensureUniqueComponentId(comp);
    const cls = comp.getClasses?.() || [];
    const st = comp.getStyle?.() || {};
    if (pctVal === 'auto') {
      comp.removeStyle('width');
      comp.removeStyle('max-width');
    } else {
      const pct = Math.min(100, Math.max(15, Math.round(Number(pctVal) || 100)));
      const next = { width: `${pct}%`, 'max-width': '100%' };
      if (cls.includes('tv-video-frame')) {
        next['padding-bottom'] = '0px';
        if (!st['aspect-ratio']) next['aspect-ratio'] = '16 / 9';
        if (st.height === '0px' || st.height === '0') next.height = 'auto';
      }
      // Preserve centered layout by default when shrinking width so block never drifts left on wide screens!
      if (!st['margin-left'] && !st['margin-right']) {
        next['margin-left'] = 'auto';
        next['margin-right'] = 'auto';
      }
      comp.addStyle(next);
    }
    const lbl = document.getElementById('ei-el-w-val');
    if (lbl) lbl.textContent = pctVal === 'auto' ? 'Oto' : `${Math.min(100, Math.max(15, Math.round(Number(pctVal) || 100)))}%`;
    const rng = document.getElementById('ei-el-w-range');
    if (rng && pctVal !== 'auto') rng.value = String(Math.min(100, Math.max(15, Math.round(Number(pctVal) || 100))));
    updateSelectionQuickbar(comp);
    markDirty(false);
    if (!silent && pctVal === 'auto') showToast('Genişlik otomatik yapıldı');
  };

  const applyBlockHeightPx = (comp, pxVal) => {
    if (!comp || comp.get?.('type') === 'wrapper') return;
    ensureUniqueComponentId(comp);
    const cls = comp.getClasses?.() || [];
    if (pxVal === 'auto') {
      comp.removeStyle('height');
      if (cls.includes('tv-video-frame')) {
        comp.addStyle({ height: 'auto', 'aspect-ratio': '16 / 9', 'padding-bottom': '0px' });
      }
      const lbl = document.getElementById('ei-el-h-val');
      if (lbl) lbl.textContent = 'Oto';
    } else {
      const px = Math.min(760, Math.max(80, Math.round(Number(pxVal) || 360)));
      const next = { height: `${px}px` };
      if (cls.includes('tv-video-frame')) {
        next['padding-bottom'] = '0px';
        next['aspect-ratio'] = 'auto';
      }
      comp.addStyle(next);
      const lbl = document.getElementById('ei-el-h-val');
      if (lbl) lbl.textContent = `${px}px`;
    }
    updateSelectionQuickbar(comp);
    markDirty(false);
  };

  const applyBlockAspectRatio = (comp, ratio) => {
    if (!comp || comp.get?.('type') === 'wrapper') return;
    ensureUniqueComponentId(comp);
    const cls = comp.getClasses?.() || [];
    const tag = (comp.get?.('tagName') || '').toLowerCase();
    if (ratio === 'auto') {
      comp.removeStyle('aspect-ratio');
      if (cls.includes('tv-video-frame')) comp.addStyle({ 'aspect-ratio': '16 / 9', height: 'auto', 'padding-bottom': '0px' });
      else comp.removeStyle('height');
    } else {
      const next = { 'aspect-ratio': ratio, height: 'auto', 'padding-bottom': '0px' };
      if (tag === 'img') next['object-fit'] = 'cover';
      // Smart ergonomic cap for vertical 9:16 Shorts/Reels so video stays sleek & centered instead of giant!
      if (ratio === '9 / 16' && getElementWidthPct(comp) > 55) {
        next.width = '42%';
        next['max-width'] = '380px';
        next['margin-left'] = 'auto';
        next['margin-right'] = 'auto';
      }
      comp.addStyle(next);
    }
    renderEasyInspector(comp);
    updateSelectionQuickbar(comp);
    markDirty(false);
    showToast(ratio === 'auto' ? 'Oran sıfırlandı' : `Oran uygulandı: ${ratio} ✓`);
  };

  // Interactive DOM Breadcrumb Trail at bottom of artboard
  const renderBreadcrumb = (comp) => {
    const trail = document.getElementById('v-bc-trail');
    if (!trail) return;
    if (!comp || comp.get('type') === 'wrapper') {
      trail.innerHTML =
        '<span class="v-bc-hint">İpucu: Soldan tuvale sürükle-bırak · Masaüstünden fotoğraf bırak · Sağ tıkla hızlı menü aç</span>';
      return;
    }
    const chain = [];
    let cur = comp;
    while (cur && cur.get('type') !== 'wrapper' && chain.length < 7) {
      chain.unshift(cur);
      cur = cur.parent();
    }
    const parts = [
      `<button type="button" class="v-bc-pill" data-bc-idx="-1">Sayfa</button>`,
      ...chain.map((c, idx) => {
        const tag = (c.get('tagName') || 'div').toLowerCase();
        const name = TAG_LABELS_TR[tag] || tag;
        const isLast = idx === chain.length - 1;
        return `<span class="v-bc-sep">›</span><button type="button" class="v-bc-pill${isLast ? ' is-current' : ''}" data-bc-idx="${idx}">${name.split(' (')[0]}</button>`;
      }),
    ];
    trail.innerHTML = parts.join('');
    trail._chain = chain;
  };

  const hideContextMenu = () => {
    const m = document.getElementById('canvas-ctx-menu');
    if (m) m.hidden = true;
  };

  const openContextMenu = (comp, clientX, clientY) => {
    const m = document.getElementById('canvas-ctx-menu');
    if (!m || !comp || comp.get('type') === 'wrapper') return;
    const pasteBtn = document.getElementById('ctx-paste-style-btn');
    if (pasteBtn) pasteBtn.disabled = !copiedStyleObj;
    m.hidden = false;
    const mw = m.offsetWidth || 220;
    const mh = m.offsetHeight || 310;
    const left = Math.max(8, Math.min(window.innerWidth - mw - 8, clientX));
    const top = Math.max(8, Math.min(window.innerHeight - mh - 8, clientY));
    m.style.left = `${left}px`;
    m.style.top = `${top}px`;
  };

  const copyStyleFrom = (comp) => {
    if (!comp || comp.get('type') === 'wrapper') return;
    const st = { ...(comp.getStyle() || {}) };
    delete st.transform;
    const classes = (comp.getClasses ? comp.getClasses() : []).filter(
      (c) => ANIM_CLASSES.includes(c) || HOVER_CLASSES.includes(c)
    );
    copiedStyleObj = { style: st, classes };
    showToast('Öğe stili kopyalandı — başka bir öğeye yapıştırabilirsin');
  };

  const pasteStyleTo = (comp) => {
    if (!comp || comp.get('type') === 'wrapper' || !copiedStyleObj) return;
    comp.addStyle({ ...copiedStyleObj.style });
    [...ANIM_CLASSES, ...HOVER_CLASSES].forEach((c) => comp.removeClass(c));
    copiedStyleObj.classes.forEach((c) => comp.addClass(c));
    renderEasyInspector(comp);
    markDirty(false);
    showToast('Kopyalanan stil uygulandı ✓');
  };

  const applyComponentAction = (comp, act) => {
    const ed = editor;
    if (!comp || !ed || comp.get('type') === 'wrapper') return;
    const parent = comp.parent();
    if (act === 'parent') {
      if (parent && parent.get('type') !== 'wrapper') ed.select(parent);
      else ed.select(null);
    } else if (act === 'insert-after') {
      openQuickInsertModal({ mode: 'after', target: comp });
    } else if (act === 'insert-inside') {
      openQuickInsertModal({ mode: 'inside', target: comp });
    } else if (act === 'copy-comp') {
      copyComponentToClipboard(comp);
    } else if (act === 'paste-comp') {
      pasteComponentFromClipboard(null, { targetComp: comp });
    } else if (act === 'push-all-pages') {
      pushComponentToAllPages(comp);
    } else if (act === 'save-comp') {
      saveComponentToLibrary(comp);
    } else if (act === 'copy-style') {
      copyStyleFrom(comp);
    } else if (act === 'paste-style') {
      pasteStyleTo(comp);
    } else if (act === 'del') {
      comp.remove();
      renderEasyInspector(null);
      markDirty(false);
      showToast('Öğe silindi (Geri almak için Ctrl+Z)');
    } else if (act === 'dup' && parent) {
      const idx = comp.index();
      const clone = comp.clone();
      dedupeComponentTreeIds(clone);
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
    } else if (act === 'front' || act === 'back') {
      const curZ = parseInt(comp.getStyle()?.['z-index'] || '0', 10) || 0;
      const nextZ = act === 'front' ? curZ + 1 : Math.max(-2, curZ - 1);
      comp.addStyle({ position: comp.getStyle()?.position || 'relative', 'z-index': String(nextZ) });
      markDirty(false);
      showToast(act === 'front' ? `Öne getirildi (Z-Index: ${nextZ})` : `Arkaya gönderildi (Z-Index: ${nextZ})`);
    } else if (act === 'reset-style') {
      comp.setStyle({});
      [...ANIM_CLASSES, ...HOVER_CLASSES].forEach((c) => comp.removeClass(c));
      renderEasyInspector(comp);
      markDirty(false);
      showToast('Öğe stili sıfırlandı');
    }
  };

  const updateGlobalSiteDesign = (patch = {}, toastMsg = '') => {
    const ed = ensureInit();
    if (!ed) return;
    // Save page BEFORE mutating customPalette so old base CSS is diffed cleanly against old theme!
    saveCurrentCanvasToActivePage();
    const cur = resolveSiteTheme(currentRemixId, customPalette);
    const prevPal = customPalette || {};
    customPalette = {
      name: prevPal.name || `${cur.name} (Özel)`,
      accent: patch.accent || prevPal.accent || cur.vars.accent,
      surfaceMode: patch.surfaceMode !== undefined ? patch.surfaceMode : prevPal.surfaceMode || '',
      radius: patch.radius !== undefined ? patch.radius : prevPal.radius || cur.vars.radius || '12px',
      fontStyle: patch.fontStyle !== undefined ? patch.fontStyle : prevPal.fontStyle || 'sans',
      fontId: patch.fontId !== undefined ? patch.fontId : prevPal.fontId || '',
      fontStack: patch.fontStack !== undefined ? patch.fontStack : prevPal.fontStack || '',
      spacingMode: patch.spacingMode !== undefined ? patch.spacingMode : prevPal.spacingMode || 'balanced',
      bgPattern: patch.bgPattern !== undefined ? patch.bgPattern : prevPal.bgPattern || 'none',
      buttonShape: patch.buttonShape !== undefined ? patch.buttonShape : prevPal.buttonShape || 'theme',
    };
    loadCanvasFromPage(ed, pages[activePageIdx]);
    if (customPalette.fontId) {
      ensureCanvasGoogleFont(ed.Canvas?.getDocument?.(), customPalette.fontId);
    }
    syncPaletteUIHighlights();
    renderEasyInspector(ed.getSelected());
    markDirty(false);
    if (toastMsg) showToast(toastMsg);
  };

  const applyElementPreset = (comp, presetId) => {
    if (!comp || comp.get?.('type') === 'wrapper') return;
    ensureUniqueComponentId(comp);
    const theme = resolveSiteTheme(currentRemixId, customPalette);
    const accent = theme.vars.accent || '#4c74ff';
    const accentInk = theme.vars.accentInk || '#ffffff';
    const map = {
      'btn-solid': { 'background-color': accent, 'background-image': 'none', color: accentInk, 'border-width': '0px', 'border-radius': theme.vars.radius || '12px', 'box-shadow': '0 8px 22px rgba(47,91,255,0.28)' },
      'btn-pill': { 'background-color': accent, 'background-image': 'none', color: accentInk, 'border-width': '0px', 'border-radius': '999px', 'padding-left': '26px', 'padding-right': '26px', 'box-shadow': '0 8px 20px rgba(15,23,42,0.18)' },
      'btn-glass': { 'background-color': 'rgba(255,255,255,0.16)', 'background-image': 'none', 'backdrop-filter': 'blur(14px)', color: theme.vars.ink, 'border-width': '1px', 'border-style': 'solid', 'border-color': 'rgba(148,163,184,0.4)', 'border-radius': '12px' },
      'btn-grad': { 'background-image': 'linear-gradient(135deg, #4c74ff 0%, #8b5cf6 55%, #ec4899 100%)', color: '#ffffff', 'border-width': '0px', 'border-radius': '999px', 'box-shadow': '0 10px 26px rgba(139,92,246,0.38)' },
      'btn-outline': { 'background-color': 'transparent', 'background-image': 'none', color: accent, 'border-width': '2px', 'border-style': 'solid', 'border-color': accent, 'border-radius': '12px', 'box-shadow': 'none' },
      'btn-neon': { 'background-color': '#0f172a', 'background-image': 'none', color: '#93c5fd', 'border-width': '1.5px', 'border-style': 'solid', 'border-color': '#4c74ff', 'border-radius': '12px', 'box-shadow': '0 0 24px rgba(76,116,255,0.52)' },
      'card-clean': { 'background-color': theme.vars.surface, 'background-image': 'none', color: theme.vars.ink, 'border-width': '1px', 'border-style': 'solid', 'border-color': theme.vars.border, 'border-radius': '16px', 'box-shadow': '0 4px 14px rgba(15,23,42,0.06)' },
      'card-glass': { 'background-color': 'rgba(255,255,255,0.14)', 'background-image': 'none', 'backdrop-filter': 'blur(18px)', 'border-width': '1px', 'border-style': 'solid', 'border-color': 'rgba(255,255,255,0.28)', 'border-radius': '20px', 'box-shadow': '0 14px 36px rgba(15,23,42,0.14)' },
      'card-dark': { 'background-color': '#11131a', 'background-image': 'linear-gradient(160deg,#181b25,#0f1117)', color: '#f8fafc', 'border-width': '1px', 'border-style': 'solid', 'border-color': 'rgba(255,255,255,0.12)', 'border-radius': '20px', 'box-shadow': '0 20px 44px rgba(0,0,0,0.34)' },
      'card-grad': { 'background-image': 'linear-gradient(135deg,#1e3a8a 0%,#4f46e5 55%,#7c3aed 100%)', color: '#ffffff', 'border-width': '0px', 'border-radius': '20px', 'box-shadow': '0 18px 42px rgba(79,70,229,0.32)' },
      'card-accent': { 'background-color': theme.vars.surface, 'background-image': 'none', 'border-width': '2px', 'border-style': 'solid', 'border-color': accent, 'border-radius': '16px', 'box-shadow': '0 10px 28px rgba(47,91,255,0.14)' },
      'card-elev': { 'background-color': theme.vars.surface, 'background-image': 'none', 'border-width': '0px', 'border-radius': '22px', 'box-shadow': '0 24px 56px rgba(15,23,42,0.18)' },
      'h-clean': { 'background-image': 'none', color: theme.vars.ink, 'text-shadow': 'none', 'letter-spacing': '-0.03em' },
      'h-grad': { 'background-image': `linear-gradient(135deg, ${accent}, #a855f7, #ec4899)`, '-webkit-background-clip': 'text', 'background-clip': 'text', color: 'transparent' },
      'h-apple': { 'font-size': '52px', 'font-weight': '800', 'line-height': '1.06', 'letter-spacing': '-0.04em' },
      'h-shadow': { 'text-shadow': '0 8px 26px rgba(15,23,42,0.28)' },
      'h-wide': { 'letter-spacing': '0.14em', 'text-transform': 'uppercase', 'font-weight': '800' },
      'h-glow': { color: accent, 'text-shadow': `0 0 24px ${accent}66` },
      'img-arch': { 'border-radius': '999px 999px 18px 18px', 'object-fit': 'cover', 'aspect-ratio': '3 / 4' },
      'img-polaroid': { padding: '10px 10px 32px 10px', 'background-color': '#ffffff', 'border-radius': '8px', 'box-shadow': '0 18px 40px rgba(15,23,42,0.22)' },
      'flt-none': { filter: 'none' },
      'flt-vivid': { filter: 'brightness(106%) contrast(114%) saturate(135%)' },
      'flt-cinema': { filter: 'contrast(118%) saturate(82%) brightness(95%)' },
      'flt-bw': { filter: 'grayscale(100%) contrast(112%)' },
      'flt-warm': { filter: 'sepia(28%) saturate(122%) brightness(104%)' },
      'flt-soft': { filter: 'brightness(108%) contrast(92%) saturate(90%)' },
    };
    const styleObj = map[presetId];
    if (!styleObj) return;
    if (presetId === 'h-clean') comp.removeClass('tv-grad-text');
    comp.addStyle(styleObj);
    renderEasyInspector(comp);
    updateSelectionQuickbar(comp);
    markDirty(false);
    showToast('Hazır stil uygulandı ✓');
  };

  const applyImageFilterValues = (comp) => {
    if (!comp) return;
    ensureUniqueComponentId(comp);
    const br = Number(document.getElementById('ei-flt-br')?.value ?? 100);
    const co = Number(document.getElementById('ei-flt-co')?.value ?? 100);
    const sa = Number(document.getElementById('ei-flt-sa')?.value ?? 100);
    const bl = Number(document.getElementById('ei-flt-bl')?.value ?? 0);
    const parts = [];
    if (br !== 100) parts.push(`brightness(${br}%)`);
    if (co !== 100) parts.push(`contrast(${co}%)`);
    if (sa !== 100) parts.push(`saturate(${sa}%)`);
    if (bl > 0) parts.push(`blur(${bl}px)`);
    comp.addStyle({ filter: parts.length ? parts.join(' ') : 'none' });
    const lBr = document.getElementById('ei-flt-br-val');
    const lCo = document.getElementById('ei-flt-co-val');
    const lSa = document.getElementById('ei-flt-sa-val');
    const lBl = document.getElementById('ei-flt-bl-val');
    if (lBr) lBr.textContent = `${br}%`;
    if (lCo) lCo.textContent = `${co}%`;
    if (lSa) lSa.textContent = `${sa}%`;
    if (lBl) lBl.textContent = `${bl}px`;
    markDirty(false);
  };

  const renderEasyInspector = (comp) => {
    selectedComp = comp || null;
    const host = document.getElementById('easy-inspector');
    if (!host) return;

    if (!comp || comp.get('type') === 'wrapper') {
      const theme = resolveSiteTheme(currentRemixId, customPalette);
      const activeGlobalFont = customPalette?.fontId || GOOGLE_FONT_PRESETS.find((f) => theme.font.includes(f.id))?.id || 'Plus Jakarta Sans';
      const activeSurf = customPalette?.surfaceMode || (theme.vars.bg.startsWith('#1') || theme.vars.bg.startsWith('#0') ? 'dark' : 'light');
      const activeRad = theme.vars.radius || '12px';
      const activeBtnShape = theme.buttonShape || 'theme';
      const activePattern = theme.bgPattern || 'none';
      const activeSpacing = theme.spacingMode || 'balanced';
      const quickColors = ['#4c74ff', '#2563eb', '#7c3aed', '#ec4899', '#e11d48', '#ea580c', '#059669', '#0f172a'];
      host.innerHTML = `
        <div class="ei-site-panel">
          <div class="ei-site-head">
            <strong>Site Geneli Tasarım Sistemi</strong>
            <small>Değişiklikler tüm sayfalara anında yansır. Herhangi bir öğeye tıklayarak onu tekil düzenleyebilirsin.</small>
          </div>

          <div class="ei-field ei-field-highlight">
            <div class="ei-row-between">
              <span>Marka Ana Rengi</span>
              <input id="ei-site-accent" type="color" value="${rgbToHex(theme.vars.accent)}" class="ei-color-input">
            </div>
            <div class="ei-swatches">
              ${quickColors.map((c) => `<button type="button" class="ei-swatch" data-ei-site-accent="${c}" style="background:${c};" title="${c}"></button>`).join('')}
            </div>
            <div class="ei-row-between" style="margin-top:4px;"><span>Yüzey Teması</span></div>
            <div class="ei-seg-row">
              <button type="button" class="ei-seg${activeSurf === 'light' ? ' is-active' : ''}" data-ei-site-surface="light">Açık</button>
              <button type="button" class="ei-seg${activeSurf === 'warm' ? ' is-active' : ''}" data-ei-site-surface="warm">Krem</button>
              <button type="button" class="ei-seg${activeSurf === 'dark' ? ' is-active' : ''}" data-ei-site-surface="dark">Koyu</button>
            </div>
          </div>

          <div class="ei-field">
            <span>Site Yazı Tipi (14 Google Font)</span>
            <select id="ei-site-font" class="zoom-select" style="width:100%;height:30px;">
              ${GOOGLE_FONT_PRESETS.map((f) => `<option value="${f.id}"${activeGlobalFont === f.id ? ' selected' : ''}>${f.label}</option>`).join('')}
            </select>
            <div class="ei-row-between" style="margin-top:4px;"><span>Köşe Yuvarlaklığı</span></div>
            <div class="ei-mini-grid-5">
              <button type="button" class="ei-seg${activeRad === '2px' ? ' is-active' : ''}" data-ei-site-radius="2px">Keskin</button>
              <button type="button" class="ei-seg${activeRad === '10px' ? ' is-active' : ''}" data-ei-site-radius="10px">10px</button>
              <button type="button" class="ei-seg${activeRad === '14px' || activeRad === '12px' ? ' is-active' : ''}" data-ei-site-radius="14px">14px</button>
              <button type="button" class="ei-seg${activeRad === '22px' ? ' is-active' : ''}" data-ei-site-radius="22px">22px</button>
              <button type="button" class="ei-seg${activeRad === '32px' ? ' is-active' : ''}" data-ei-site-radius="32px">Hap</button>
            </div>
            <div class="ei-row-between" style="margin-top:4px;"><span>Buton Şekli</span></div>
            <div class="ei-seg-row">
              <button type="button" class="ei-seg${activeBtnShape === 'sharp' ? ' is-active' : ''}" data-ei-site-btn="sharp">Keskin</button>
              <button type="button" class="ei-seg${activeBtnShape === 'rounded' || activeBtnShape === 'theme' ? ' is-active' : ''}" data-ei-site-btn="rounded">Dengeli</button>
              <button type="button" class="ei-seg${activeBtnShape === 'pill' ? ' is-active' : ''}" data-ei-site-btn="pill">Hap (Pill)</button>
            </div>
          </div>

          <div class="ei-field">
            <span>Sayfa Arka Plan Dokusu</span>
            <div class="ei-mini-grid-4">
              <button type="button" class="ei-seg${activePattern === 'none' ? ' is-active' : ''}" data-ei-site-pattern="none">Düz</button>
              <button type="button" class="ei-seg${activePattern === 'dots' ? ' is-active' : ''}" data-ei-site-pattern="dots">Nokta</button>
              <button type="button" class="ei-seg${activePattern === 'grid' ? ' is-active' : ''}" data-ei-site-pattern="grid">Izgara</button>
              <button type="button" class="ei-seg${activePattern === 'mesh' ? ' is-active' : ''}" data-ei-site-pattern="mesh">Mesh</button>
            </div>
            <div class="ei-row-between" style="margin-top:4px;"><span>Bölüm Ferahlığı</span></div>
            <div class="ei-seg-row">
              <button type="button" class="ei-seg${activeSpacing === 'compact' ? ' is-active' : ''}" data-ei-site-space="compact">Sıkı</button>
              <button type="button" class="ei-seg${activeSpacing === 'balanced' ? ' is-active' : ''}" data-ei-site-space="balanced">Dengeli</button>
              <button type="button" class="ei-seg${activeSpacing === 'airy' ? ' is-active' : ''}" data-ei-site-space="airy">Ferah</button>
            </div>
          </div>

          <div class="ei-field">
            <span>Bağlı Site Verileri (Tüm Sayfalara Senkron)</span>
            ${(() => {
              const ctx = extractProjectContextFromHome();
              return `<div style="display:flex;flex-direction:column;gap:5px;">
                <input id="ei-var-marka" type="text" value="${(ctx.brand || '').replace(/"/g, '&quot;')}" placeholder="Marka / Ad Soyad">
                <input id="ei-var-eposta" type="text" value="${(ctx.email || '').replace(/"/g, '&quot;')}" placeholder="E-posta (ör. info@markam.com)">
                <input id="ei-var-tel" type="text" value="${(ctx.phone || '').replace(/"/g, '&quot;')}" placeholder="Telefon / WhatsApp (90555...)">
                <input id="ei-var-adres" type="text" value="${(ctx.city || '').replace(/"/g, '&quot;')}" placeholder="Şehir / Adres">
                <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="ei-vars-sync-btn" style="height:28px;width:100%;">⇄ Tüm Sayfalarda Güncelle</button>
              </div>`;
            })()}
          </div>

          <div class="ei-field">
            <span>Tek Tıkla Hızlı Bölüm Ekle</span>
            <div class="ei-chip-grid">
              <button type="button" class="ei-link-chip" data-ei-quick-block="sec-anim-aurora-hero">+ Aurora Hero</button>
              <button type="button" class="ei-link-chip" data-ei-quick-block="sec-filter-gallery">+ Filtreli Vitrin</button>
              <button type="button" class="ei-link-chip" data-ei-quick-block="sec-quote-shop">+ Bağlı Sepet</button>
              <button type="button" class="ei-link-chip" data-ei-quick-block="sec-multistep-form">+ 3 Adım Form</button>
              <button type="button" class="ei-link-chip" data-ei-quick-block="sec-compare-slider">+ Öncesi/Sonrası</button>
              <button type="button" class="ei-link-chip" data-ei-quick-block="sec-pricing-toggle">+ Fiyatlar</button>
              <button type="button" class="ei-link-chip" data-ei-quick-block="sec-contact">+ İletişim</button>
              <button type="button" class="ei-link-chip" data-ei-quick-block="sec-footer-4col">+ Footer</button>
            </div>
          </div>

          <div class="ei-empty-actions">
            <button type="button" class="tbtn tbtn-cyan tbtn-xs" data-ei-goto-left="wizard">Otonom Site Kurucu</button>
            <button type="button" class="tbtn tbtn-xs" data-ei-goto-left="templates">30 Hazır Şablonu Gör</button>
            <button type="button" class="tbtn tbtn-xs" data-ei-goto-left="remix">12 Palet &amp; Fotodan Renk Çıkar</button>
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
    const classes = comp.getClasses ? comp.getClasses() : [];
    const parentCls = comp.parent()?.getClasses ? comp.parent().getClasses() : [];
    const videoBoxComp =
      attrs['data-tv-video'] !== undefined || classes.includes('tv-video-frame')
        ? comp
        : tag === 'iframe' && (comp.parent()?.getAttributes?.()?.['data-tv-video'] !== undefined || parentCls.includes('tv-video-frame'))
          ? comp.parent()
          : null;
    const mapBoxComp =
      attrs['data-tv-map'] !== undefined || classes.includes('tv-map-frame')
        ? comp
        : tag === 'iframe' && (comp.parent()?.getAttributes?.()?.['data-tv-map'] !== undefined || parentCls.includes('tv-map-frame'))
          ? comp.parent()
          : null;
    const progressComp =
      attrs['data-tv-progress'] !== undefined || classes.includes('tv-progress-box')
        ? comp
        : comp.parent()?.getAttributes?.()?.['data-tv-progress'] !== undefined
          ? comp.parent()
          : null;
    const findAncestorOrSelf = (startComp, predicate) => {
      let cur = startComp;
      while (cur && cur.get?.('type') !== 'wrapper') {
        if (predicate(cur)) return cur;
        cur = cur.parent?.();
      }
      return null;
    };

    const compareComp = findAncestorOrSelf(comp, (c) => (c.getClasses?.() || []).includes('tv-slider-cmp') || c.getAttributes?.()?.['data-tv-compare'] !== undefined);
    const tabsComp = findAncestorOrSelf(comp, (c) => (c.getClasses?.() || []).includes('tv-tabs') || c.getAttributes?.()?.['data-tv-tabs'] !== undefined);
    const billingComp =
      findAncestorOrSelf(comp, (c) => (c.getClasses?.() || []).includes('tv-billing-switch') || c.getAttributes?.()?.['data-tv-billing'] !== undefined) ||
      (tag === 'section' ? comp.find?.('.tv-billing-switch')?.[0] || null : null);
    const countdownComp = findAncestorOrSelf(comp, (c) => (c.getClasses?.() || []).includes('tv-countdown') || c.getAttributes?.()?.['data-tv-countdown'] !== undefined);
    const modalBoxComp =
      findAncestorOrSelf(comp, (c) => (c.getClasses?.() || []).includes('tv-modal-wrap') || c.getAttributes?.()?.['data-tv-modal-box'] !== undefined || (c.get?.('tagName') || '').toLowerCase() === 'dialog') ||
      (comp.getAttributes?.()?.['data-tv-modal-open'] !== undefined && comp.parent?.()?.find?.('dialog.tv-dialog')?.[0] ? comp.parent() : null);
    const audioBoxComp = findAncestorOrSelf(comp, (c) => (c.getClasses?.() || []).includes('tv-audio-box') || c.getAttributes?.()?.['data-tv-audio'] !== undefined || (c.get?.('tagName') || '').toLowerCase() === 'audio');
    const formComp = findAncestorOrSelf(comp, (c) => (c.get?.('tagName') || '').toLowerCase() === 'form');

    const getCompareImgs = (cmpBox) => {
      if (!cmpBox) return { beforeImg: null, afterImg: null };
      const afterImg = cmpBox.find?.('.tv-cmp-base')?.[0] || cmpBox.find?.('img')?.[0] || null;
      const beforeImg = cmpBox.find?.('.tv-cmp-top img')?.[0] || cmpBox.find?.('.tv-cmp-before')?.[0] || cmpBox.find?.('img')?.[1] || null;
      return { beforeImg, afterImg };
    };

    const isContainerLike =
      !isImg &&
      !videoBoxComp &&
      !mapBoxComp &&
      !compareComp &&
      (['section', 'header', 'footer'].includes(tag) ||
        classes.some((c) => ['tv-grid-2', 'tv-grid-3', 'tv-grid-4', 'tv-grid-sidebar', 'tv-card', 'tv-box', 'tv-cta-box', 'tv-cover-hero', 'tv-wrap'].includes(c)));
    const gridComp = classes.some((c) => ['tv-grid-2', 'tv-grid-3', 'tv-grid-4'].includes(c))
      ? comp
      : comp.find?.('.tv-grid-2, .tv-grid-3, .tv-grid-4')?.[0] || null;

    const canLink = ['a', 'button', 'img', 'div', 'span'].includes(tag) && !videoBoxComp && !mapBoxComp && !compareComp;
    const hasOnlyTextChildren =
      !isImg &&
      !videoBoxComp &&
      !mapBoxComp &&
      !compareComp &&
      !['section', 'header', 'footer', 'nav', 'form', 'hr', 'ul', 'table', 'iframe', 'svg', 'input', 'audio', 'video'].includes(tag) &&
      comp.components().every((ch) => ch.is('textnode') || ch.get('type') === 'textnode');
    const currentText = hasOnlyTextChildren ? (el?.innerText || el?.textContent || '').trim() : '';
    const currentHref = attrs.href || attrs['data-href'] || '';
    const currentTarget = attrs.target === '_blank' || attrs['data-target'] === '_blank' || String(attrs.onclick || '').includes('window.open');
    const currentSrc = attrs.src || '';

    const fontSizePx = parsePx(style['font-size'] || cs?.fontSize, 16);
    const radiusPx = parsePx(style['border-radius'] || cs?.borderRadius, 0);
    const padPx = parsePx(style['padding'] || style['padding-top'] || cs?.paddingTop, 0);
    const marYPx = parsePx(style['margin-top'] || cs?.marginTop, 0);
    const borderW = parsePx(style['border-width'] || cs?.borderWidth, 0);
    const borderColorHex = rgbToHex(style['border-color'] || cs?.borderColor || '#2f5bff');
    const opacityPct = Math.round((parseFloat(style.opacity ?? cs?.opacity ?? '1') || 1) * 100);
    const fontWeight = String(style['font-weight'] || cs?.fontWeight || '400');
    const textAlign = String(style['text-align'] || cs?.textAlign || 'left');
    const textColorHex = rgbToHex(style['color'] || cs?.color || '#161614');
    const bgColorHex = rgbToHex(style['background-color'] || cs?.backgroundColor || '#ffffff');
    const currentFontFam = String(style['font-family'] || cs?.fontFamily || '');
    const activeFontId = GOOGLE_FONT_PRESETS.find((f) => currentFontFam.includes(f.id))?.id || '';
    const { x: tx, y: ty } = parseTranslateXY(style['transform'] || cs?.transform || '');
    const rotDeg = parseRotateDeg(style['transform'] || '');
    const activeAnim = ANIM_CLASSES.find((c) => classes.includes(c)) || '';
    const activeHover = HOVER_CLASSES.find((c) => classes.includes(c)) || '';
    const hasGlass = classes.includes('tv-glass');
    const hasGradText = classes.includes('tv-grad-text');
    const swatches = getCurrentPaletteSwatches();

    const pageChips = pages
      .filter((_, i) => i !== activePageIdx)
      .map((p) => `<button type="button" class="ei-link-chip" data-ei-qlink="${p.filename}">${p.title}</button>`)
      .join('');

    const curVideoVal = videoBoxComp ? videoBoxComp.getAttributes()?.['data-tv-video'] || '' : '';
    const curMapVal = mapBoxComp ? mapBoxComp.getAttributes()?.['data-tv-map'] || 'İstanbul, Türkiye' : '';
    const curProgVal = progressComp ? parseInt(progressComp.getAttributes()?.['data-tv-progress'] || '85', 10) || 85 : 85;
    const getImgSrc = (img) => img?.get?.('src') || img?.getAttributes?.()?.src || img?.getEl?.()?.getAttribute?.('src') || '';
    const { beforeImg: cmpBeforeImg, afterImg: cmpAfterImg } = getCompareImgs(compareComp);
    const cmpBeforeSrc = getImgSrc(cmpBeforeImg);
    const cmpAfterSrc = getImgSrc(cmpAfterImg);
    const cmpPosVal = Math.min(95, Math.max(5, parseInt(compareComp?.getAttributes?.()?.['data-tv-pos'] || '50', 10) || 50));
    const cmpHeightPx = Math.min(560, Math.max(220, Math.round(parsePx(compareComp?.getStyle?.()?.height || compareComp?.getEl?.()?.getBoundingClientRect?.().height, 400))));
    const cmpLblL = compareComp?.find?.('.tv-cmp-badge-l')?.[0]?.getEl?.()?.textContent?.trim() || 'ÖNCESİ';
    const cmpLblR = compareComp?.find?.('.tv-cmp-badge-r')?.[0]?.getEl?.()?.textContent?.trim() || 'SONRASI';
    const tabBtnsList = tabsComp ? tabsComp.find?.('.tv-tab-bar .tv-tab-btn') || [] : [];
    const curCdDeadline = countdownComp?.getAttributes?.()?.['data-tv-deadline'] || '';
    const modalDlgComp = modalBoxComp ? ((modalBoxComp.get?.('tagName') || '').toLowerCase() === 'dialog' ? modalBoxComp : modalBoxComp.find?.('dialog.tv-dialog')?.[0]) : null;
    const isModalOpenInCanvas = Boolean(modalDlgComp?.getAttributes?.()?.open !== undefined && modalDlgComp?.getAttributes?.()?.open !== false);
    const audioElComp = audioBoxComp ? ((audioBoxComp.get?.('tagName') || '').toLowerCase() === 'audio' ? audioBoxComp : audioBoxComp.find?.('audio')?.[0]) : null;
    const curAudioSrc = audioElComp?.getAttributes?.()?.src || audioElComp?.find?.('source')?.[0]?.getAttributes?.()?.src || '';
    const curFormOk = formComp?.getAttributes?.()?.['data-tv-ok'] || '✓ Mesajınız başarıyla alındı!';
    const curFormWa = formComp?.getAttributes?.()?.['data-tv-wa'] || '';
    const typewriterComp = findAncestorOrSelf(comp, (c) => c.getAttributes?.()?.['data-tv-typewriter'] !== undefined) || comp.find?.('[data-tv-typewriter]')?.[0] || null;
    const curTypewriterVal = typewriterComp?.getAttributes?.()?.['data-tv-typewriter'] || '';
    const counterComp = findAncestorOrSelf(comp, (c) => c.getAttributes?.()?.['data-tv-count'] !== undefined);
    const curCountVal = counterComp?.getAttributes?.()?.['data-tv-count'] || '';
    const curCountPre = counterComp?.getAttributes?.()?.['data-tv-prefix'] || '';
    const curCountSuf = counterComp?.getAttributes?.()?.['data-tv-suffix'] || '';
    const curAnimDelay = String(attrs['data-tv-delay'] || '0');
    const curAnimDur = String(attrs['data-tv-dur'] || '');
    const activeAnimBg = ANIM_BG_CLASSES.find((c) => classes.includes(c)) || '';
    const activeParticles = String(attrs['data-tv-particles'] || '');
    const parentW = el?.parentElement?.getBoundingClientRect?.().width || 0;
    const elW = el?.getBoundingClientRect?.().width || 0;
    const elH = el?.getBoundingClientRect?.().height || 0;
    const imgWidthPct = getElementWidthPct(comp);
    const imgHeightPx = Math.min(720, Math.max(80, Math.round(parsePx(style.height || cs?.height, elH || 220))));
    const imgFit = String(style['object-fit'] || cs?.objectFit || 'cover');
    const alignState = getElementAlignState(comp);
    const marTopPx = Math.min(120, Math.max(0, Math.round(parsePx(style['margin-top'] || cs?.marginTop, 0))));
    const marBotPx = Math.min(120, Math.max(0, Math.round(parsePx(style['margin-bottom'] || cs?.marginBottom, 0))));
    const isTopFlowSection = ['section', 'header', 'footer', 'nav'].includes(tag) || classes.includes('tv-wrap');
    const supportsAspect = Boolean(videoBoxComp || mapBoxComp || isImg || classes.some((c) => ['tv-card', 'tv-box'].includes(c)));
    const curRatio = String(style['aspect-ratio'] || '').replace(/\s+/g, '');
    const headPillTag = compareComp ? 'kıyasla' : videoBoxComp ? 'video' : mapBoxComp ? 'harita' : audioBoxComp ? 'ses' : tag;
    const headTitle = compareComp
      ? 'Sürgülü Öncesi / Sonrası'
      : videoBoxComp
        ? 'Canlı Video (YouTube / Vimeo)'
        : mapBoxComp
          ? 'Canlı Google Harita'
          : audioBoxComp
            ? 'Ses / Podcast Oynatıcı'
            : label;

    host.innerHTML = `
      <div class="ei-card">
        <div class="ei-sel-head">
          <div>
            <span class="ei-tag-pill">&lt;${headPillTag}&gt;</span>
            <strong>${headTitle}</strong>
          </div>
          <div class="ei-act-row">
            ${isContainerLike ? `<button type="button" class="mini-icon-btn ei-add-inside-btn" data-ei-act="insert-inside" title="Bu kutunun içine doğrudan öğe/görsel ekle (ekstra div sarmalamadan)">+</button>` : ''}
            <button type="button" class="mini-icon-btn" data-ei-act="parent" title="Üst Kapsayıcıyı Seç (Esc)">↖</button>
            <button type="button" class="mini-icon-btn" data-ei-act="up" title="Yukarı Taşı">↑</button>
            <button type="button" class="mini-icon-btn" data-ei-act="down" title="Aşağı Taşı">↓</button>
            <button type="button" class="mini-icon-btn" data-ei-act="dup" title="Çoğalt (Ctrl+D)">⧉</button>
            <button type="button" class="mini-icon-btn ei-del-btn" data-ei-act="del" title="Sil (Del)">✕</button>
          </div>
        </div>

        <div class="ei-style-copy-row">
          <button type="button" class="tbtn tbtn-xs" data-ei-act="copy-comp" style="height:26px;" title="Bu öğeyi tüm stilleriyle kopyala ve istediğin sayfaya yapıştır (Ctrl+C)">Kopyala</button>
          <button type="button" class="tbtn tbtn-xs" data-ei-act="paste-comp" style="height:26px;" ${crossPageClipboard?.html ? '' : 'disabled'} title="Kopyalanan öğeyi birebir yapıştır (Ctrl+V)">Yapıştır</button>
          <button type="button" class="tbtn tbtn-xs" data-ei-act="push-all-pages" style="height:26px;" title="Bu bölümü veya öğeyi sitedeki tüm sayfalara kopyala">⇄ Tüm Sayfalar</button>
          <button type="button" class="tbtn tbtn-xs" data-ei-act="save-comp" style="height:26px;" title="Kendi Bileşenlerim kütüphanene kaydet">★ Kaydet</button>
        </div>
        <div class="ei-style-copy-row">
          <button type="button" class="tbtn tbtn-xs" data-ei-act="copy-style" style="height:25px;">Stil Kopyala</button>
          <button type="button" class="tbtn tbtn-xs" data-ei-act="paste-style" style="height:25px;" ${copiedStyleObj ? '' : 'disabled'}>Stil Yapıştır</button>
        </div>

        ${
          compareComp
            ? `<div class="ei-field ei-field-highlight">
                <div class="ei-row-between">
                  <span>Sürgülü Öncesi / Sonrası (2 Görsel)</span>
                  <button type="button" class="ei-mini-link" id="ei-cmp-swap-btn">⇄ Yer Değiştir</button>
                </div>
                <div class="ei-cmp-slot">
                  <div class="ei-cmp-slot-head">
                    <img src="${cmpBeforeSrc.replace(/"/g, '&quot;')}" alt="Öncesi önizleme">
                    <div><strong>1. Sol Görsel (Öncesi)</strong><small>Sürgünün sol tarafı</small></div>
                  </div>
                  <div class="ei-mini-grid-2">
                    <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="ei-cmp-before-stock" style="height:27px;">Stüdyo (30)</button>
                    <label class="tbtn tbtn-xs" style="cursor:pointer;height:27px;">PC Yükle<input id="ei-cmp-before-file" type="file" accept="image/*" hidden></label>
                  </div>
                  <input id="ei-cmp-before-src" type="text" value="${cmpBeforeSrc.startsWith('data:') ? '(Yerel fotoğraf yüklendi)' : cmpBeforeSrc.replace(/"/g, '&quot;')}" placeholder="Sol (Öncesi) görsel URL...">
                </div>
                <div class="ei-cmp-slot">
                  <div class="ei-cmp-slot-head">
                    <img src="${cmpAfterSrc.replace(/"/g, '&quot;')}" alt="Sonrası önizleme">
                    <div><strong>2. Sağ Görsel (Sonrası)</strong><small>Sürgünün sağ tarafı</small></div>
                  </div>
                  <div class="ei-mini-grid-2">
                    <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="ei-cmp-after-stock" style="height:27px;">Stüdyo (30)</button>
                    <label class="tbtn tbtn-xs" style="cursor:pointer;height:27px;">PC Yükle<input id="ei-cmp-after-file" type="file" accept="image/*" hidden></label>
                  </div>
                  <input id="ei-cmp-after-src" type="text" value="${cmpAfterSrc.startsWith('data:') ? '(Yerel fotoğraf yüklendi)' : cmpAfterSrc.replace(/"/g, '&quot;')}" placeholder="Sağ (Sonrası) görsel URL...">
                </div>
                <div class="ei-row-between" style="margin-top:2px;"><span>Canlı Sürgü Konumu</span><code id="ei-cmp-pos-val">%${cmpPosVal}</code></div>
                <input id="ei-cmp-pos-range" type="range" min="5" max="95" step="1" value="${cmpPosVal}">
                <div class="ei-row-between"><span>Kıyaslama Yüksekliği</span><code id="ei-cmp-h-val">${cmpHeightPx}px</code></div>
                <input id="ei-cmp-h-range" type="range" min="220" max="560" step="10" value="${cmpHeightPx}">
                <div class="ei-mini-grid-2">
                  <input id="ei-cmp-lbl-l" type="text" value="${cmpLblL.replace(/"/g, '&quot;')}" placeholder="Sol etiket (ÖNCESİ)">
                  <input id="ei-cmp-lbl-r" type="text" value="${cmpLblR.replace(/"/g, '&quot;')}" placeholder="Sağ etiket (SONRASI)">
                </div>
              </div>`
            : ''
        }

        ${
          tabsComp && tabBtnsList.length
            ? `<div class="ei-field ei-field-highlight">
                <div class="ei-row-between"><span>Sekme İçeriklerini Düzenle</span><button type="button" class="ei-mini-link" id="ei-tab-add-btn">+ Sekme Ekle</button></div>
                <div class="ei-chip-grid">
                  ${tabBtnsList
                    .map((b, i) => {
                      const active = (b.getClasses?.() || []).includes('is-active');
                      const txt = (b.getEl?.()?.textContent || `Sekme ${i + 1}`).trim().slice(0, 18);
                      return `<button type="button" class="ei-link-chip${active ? ' is-active-chip' : ''}" data-ei-switch-tab="${i}">${txt.replace(/</g, '&lt;')}</button>`;
                    })
                    .join('')}
                </div>
                <small style="font-size:0.66rem;color:var(--ink-muted);">Düzenlemek istediğin sekmeye tıkla — gizli içerik tuvalde anında görünür olur.</small>
              </div>`
            : ''
        }

        ${
          billingComp
            ? `<div class="ei-field ei-field-highlight">
                <span>Aylık / Yıllık Fiyat Önizleme</span>
                <div class="ei-mini-grid-2">
                  <button type="button" class="ei-seg" data-ei-bill-preview="mo">Aylık Fiyatlar</button>
                  <button type="button" class="ei-seg" data-ei-bill-preview="yr">Yıllık (%20)</button>
                </div>
              </div>`
            : ''
        }

        ${
          countdownComp
            ? `<div class="ei-field ei-field-highlight">
                <span>Canlı Geri Sayım Hedef Tarihi</span>
                <input id="ei-cd-deadline" type="datetime-local" value="${curCdDeadline.slice(0, 16)}" style="width:100%;padding:6px 8px;border-radius:7px;border:1px solid var(--border-strong);background:var(--bg-editor);color:var(--ink);font-size:0.75rem;">
                <div class="ei-mini-grid-4">
                  <button type="button" class="ei-seg" data-ei-cd-days="3">+3 Gün</button>
                  <button type="button" class="ei-seg" data-ei-cd-days="7">+7 Gün</button>
                  <button type="button" class="ei-seg" data-ei-cd-days="14">+14 Gün</button>
                  <button type="button" class="ei-seg" data-ei-cd-days="30">+30 Gün</button>
                </div>
              </div>`
            : ''
        }

        ${
          modalDlgComp
            ? `<div class="ei-field ei-field-highlight">
                <span>Açılır Pencere (Modal) Düzenleyici</span>
                <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="ei-modal-toggle-btn" style="height:29px;width:100%;">
                  ${isModalOpenInCanvas ? 'Pencereyi Kapat (Gizle)' : 'Pencereyi Tuvalde Aç &amp; Metnini Düzenle'}
                </button>
              </div>`
            : ''
        }

        ${
          audioElComp
            ? `<div class="ei-field ei-field-highlight">
                <span>Ses / Podcast Dosyası (MP3 / WAV)</span>
                <input id="ei-audio-src" type="text" value="${curAudioSrc.startsWith('data:') ? '(Yerel ses yüklendi)' : curAudioSrc.replace(/"/g, '&quot;')}" placeholder="https://.../ses.mp3">
                <div class="ei-mini-grid-2">
                  <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="ei-audio-apply" style="height:28px;">Linki Uygula</button>
                  <label class="tbtn tbtn-xs" style="cursor:pointer;height:28px;">PC Ses Yükle<input id="ei-audio-file" type="file" accept="audio/*" hidden></label>
                </div>
              </div>`
            : ''
        }

        ${
          typewriterComp
            ? `<div class="ei-field ei-field-highlight">
                <span>Canlı Daktilo (Typewriter) Kelimeleri</span>
                <input id="ei-tw-phrases" type="text" value="${curTypewriterVal.replace(/"/g, '&quot;')}" placeholder="ör. modern siteler|animasyonlu vitrinler|hızlı sayfalar">
                <small style="font-size:0.64rem;color:var(--ink-muted);">Kelimeleri <code>|</code> işaretiyle ayırın — canlı sitede otomatik yazıp siler.</small>
              </div>`
            : ''
        }

        ${
          counterComp
            ? `<div class="ei-field ei-field-highlight">
                <span>Canlı Artan Sayaç Ayarı</span>
                <div class="ei-mini-grid-3" style="display:grid;grid-template-columns:1.2fr 0.7fr 0.7fr;gap:5px;">
                  <input id="ei-cnt-target" type="text" value="${curCountVal.replace(/"/g, '&quot;')}" placeholder="12500" title="Hedef sayı">
                  <input id="ei-cnt-pre" type="text" value="${curCountPre.replace(/"/g, '&quot;')}" placeholder="%" title="Ön ek">
                  <input id="ei-cnt-suf" type="text" value="${curCountSuf.replace(/"/g, '&quot;')}" placeholder="+" title="Son ek">
                </div>
              </div>`
            : ''
        }

        ${
          formComp
            ? `<div class="ei-field ei-field-highlight">
                <span>Form Gönderim Ayarları (0 Kod)</span>
                <input id="ei-form-ok" type="text" value="${curFormOk.replace(/"/g, '&quot;')}" placeholder="Gönderim sonrası onay mesajı...">
                <input id="ei-form-wa" type="text" value="${curFormWa.replace(/"/g, '&quot;')}" placeholder="Opsiyonel WhatsApp No (ör. 905550000000)">
                <small style="font-size:0.65rem;color:var(--ink-muted);">Form gönderildiğinde sayfa yenilenmeden yeşil onay mesajı (ve istersen WhatsApp yönlendirmesi) çalışır.</small>
              </div>`
            : ''
        }

        ${
          videoBoxComp
            ? `<div class="ei-field ei-field-highlight">
                <span>Canlı Video Linki (YouTube / Vimeo)</span>
                <input id="ei-video-url" type="text" value="${curVideoVal.replace(/"/g, '&quot;')}" placeholder="https://youtube.com/watch?v=...">
                <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="ei-video-apply" style="height:28px;width:100%;">Videoyu Güncelle</button>
              </div>`
            : ''
        }

        ${
          mapBoxComp
            ? `<div class="ei-field ei-field-highlight">
                <span>Canlı Google Harita Adresi</span>
                <input id="ei-map-query" type="text" value="${curMapVal.replace(/"/g, '&quot;')}" placeholder="ör. Kadıköy, İstanbul">
                <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="ei-map-apply" style="height:28px;width:100%;">Haritayı Güncelle</button>
              </div>`
            : ''
        }

        ${
          progressComp
            ? `<div class="ei-field ei-field-highlight">
                <div class="ei-row-between"><span>Yetenek / İlerleme Yüzdesi</span><code id="ei-prog-val">%${curProgVal}</code></div>
                <input id="ei-prog-range" type="range" min="5" max="100" value="${Math.min(100, Math.max(5, curProgVal))}">
              </div>`
            : ''
        }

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
            ? (() => {
                const secAnchors = [];
                try {
                  const doc = editor?.Canvas?.getDocument?.();
                  doc?.querySelectorAll('section[id], header[id], footer[id], div[id]').forEach((s) => {
                    const sid = s.id || '';
                    if (sid && !/^i[a-z0-9]{2,10}$/i.test(sid) && !/^tvcp_/i.test(sid) && secAnchors.length < 10) {
                      secAnchors.push(sid);
                    }
                  });
                } catch {}
                const curAction =
                  attrs['data-tv-copy'] !== undefined
                    ? 'copy'
                    : attrs['data-tv-theme-toggle'] !== undefined
                      ? 'theme'
                      : attrs['data-tv-add-quote'] !== undefined
                        ? 'quote'
                        : attrs['data-tv-toast'] !== undefined
                          ? 'toast'
                          : 'link';
                return `<div class="ei-field ei-field-highlight">
                <div class="ei-row-between"><span>Sayfa Bağlantısı &amp; İnteraktif Eylem</span></div>
                <select id="ei-page-target-select" class="zoom-select" style="width:100%;height:28px;" title="Sitenin başka bir sayfasına veya bölümüne 1 tıkla bağla">
                  <option value="">↳ Sayfa veya Bölüm Seç (1-Tık Bağla)...</option>
                  <optgroup label="Sitedeki Sayfalar (${pages.length})">
                    ${pages.map((p) => `<option value="${p.filename}"${currentHref === p.filename ? ' selected' : ''}>📄 ${p.title} (${p.filename})</option>`).join('')}
                  </optgroup>
                  ${
                    secAnchors.length
                      ? `<optgroup label="Bu Sayfadaki Bölümler">${secAnchors.map((id) => `<option value="#${id}"${currentHref === '#' + id ? ' selected' : ''}># ${id}</option>`).join('')}</optgroup>`
                      : ''
                  }
                </select>
                <input id="ei-href-input" type="text" value="${currentHref.replace(/"/g, '&quot;')}" placeholder="hakkimizda.html, #iletisim, https://..., mailto:...">
                <div class="ei-chip-grid">
                  ${pageChips}
                  <button type="button" class="ei-link-chip" data-ei-qlink="https://wa.me/905550000000">WhatsApp</button>
                  <button type="button" class="ei-link-chip" data-ei-qlink="mailto:merhaba@sitem.com">E-posta</button>
                  <button type="button" class="ei-link-chip" data-ei-qlink="tel:+905550000000">Telefon</button>
                  <button type="button" class="ei-link-chip" data-ei-qlink="#iletisim">#İletişim</button>
                </div>
                <div class="ei-row-between" style="margin-top:4px;"><span>Özel Tıklama Eylemi</span></div>
                <select id="ei-action-select" class="zoom-select" style="width:100%;height:27px;">
                  <option value="link"${curAction === 'link' ? ' selected' : ''}>Standart Link / Sayfa Geçişi</option>
                  <option value="quote"${curAction === 'quote' ? ' selected' : ''}>🛒 Bağlı Sepete / Teklife Ekle</option>
                  <option value="copy"${curAction === 'copy' ? ' selected' : ''}>📋 Metni Panoya Kopyala</option>
                  <option value="toast"${curAction === 'toast' ? ' selected' : ''}>💬 Bildirim Mesajı Göster</option>
                  <option value="theme"${curAction === 'theme' ? ' selected' : ''}>◐ Koyu / Açık Tema Değiştir</option>
                </select>
                ${
                  curAction === 'quote'
                    ? `<div class="ei-mini-grid-2">
                        <input id="ei-act-quote-name" type="text" value="${(attrs['data-tv-add-quote'] || currentText || 'Ürün').replace(/"/g, '&quot;')}" placeholder="Ürün adı">
                        <input id="ei-act-quote-price" type="number" value="${(attrs['data-tv-price'] || '1000').replace(/"/g, '&quot;')}" placeholder="Fiyat (₺)">
                      </div>`
                    : curAction === 'copy'
                      ? `<input id="ei-act-copy-val" type="text" value="${(attrs['data-tv-copy'] || '').replace(/"/g, '&quot;')}" placeholder="Kopyalanacak metin (IBAN, e-posta, kod)...">`
                      : curAction === 'toast'
                        ? `<input id="ei-act-toast-val" type="text" value="${(attrs['data-tv-toast'] || 'İşlem tamamlandı ✓').replace(/"/g, '&quot;')}" placeholder="Tıklanınca görünecek mesaj...">`
                        : ''
                }
                <label class="ei-check">
                  <input id="ei-target-chk" type="checkbox" ${currentTarget ? 'checked' : ''}> Yeni sekmede aç
                </label>
              </div>`;
              })()
            : ''
        }

        ${
          isImg && !compareComp
            ? `<div class="ei-field ei-field-highlight">
                <div class="ei-row-between">
                  <span>Görsel / Fotoğraf</span>
                  <span class="ei-iso-tag" title="Çift tıkla değiştir · Ctrl+V yapıştır · Diğer görselleri etkilemez">Çift Tık / Ctrl+V ✓</span>
                </div>
                <div class="ei-mini-grid-2">
                  <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="ei-open-stock-btn" style="height:29px;">Stüdyo (30)</button>
                  <label class="tbtn tbtn-xs" style="cursor:pointer;height:29px;">
                    PC Yükle
                    <input id="ei-img-file" type="file" accept="image/*" hidden>
                  </label>
                </div>
                <input id="ei-img-src" type="text" value="${currentSrc.startsWith('data:') ? '(Yerel fotoğraf yüklendi)' : currentSrc.replace(/"/g, '&quot;')}" placeholder="https://... görsel adresi">
                <input id="ei-img-alt" type="text" value="${(attrs.alt || '').replace(/"/g, '&quot;')}" placeholder="Google SEO görsel açıklaması (alt)">
                <div class="ei-row-between" style="margin-top:4px;">
                  <span>Genişlik</span>
                  <code id="ei-img-w-val">${imgWidthPct}%</code>
                </div>
                <input id="ei-img-w-range" type="range" min="15" max="100" step="1" value="${imgWidthPct}">
                <div class="ei-row-between">
                  <span>Yükseklik</span>
                  <code id="ei-img-h-val">${style.height ? `${imgHeightPx}px` : 'Oto'}</code>
                </div>
                <input id="ei-img-h-range" type="range" min="80" max="560" step="4" value="${imgHeightPx}">
                <div class="ei-row-between" style="margin-top:2px;">
                  <span>Çerçeve &amp; Şekil (1-Tık)</span>
                  <button type="button" class="ei-mini-link" id="ei-img-size-reset">Sıfırla</button>
                </div>
                <div class="ei-mini-grid-2">
                  <button type="button" class="ei-seg${imgFit === 'cover' ? ' is-active' : ''}" data-ei-img-fit="cover">Kapla (Cover)</button>
                  <button type="button" class="ei-seg${imgFit === 'contain' ? ' is-active' : ''}" data-ei-img-fit="contain">Sığdır (Contain)</button>
                </div>
                <div class="ei-preset-grid">
                  <button type="button" class="ei-preset-btn" data-ei-img-ratio="auto">Doğal</button>
                  <button type="button" class="ei-preset-btn" data-ei-img-ratio="16/9">16:9 Sinema</button>
                  <button type="button" class="ei-preset-btn" data-ei-img-ratio="1/1">1:1 Kare</button>
                  <button type="button" class="ei-preset-btn" data-ei-img-ratio="circle">Daire</button>
                  <button type="button" class="ei-preset-btn" data-ei-preset="img-arch">Kemer</button>
                  <button type="button" class="ei-preset-btn" data-ei-preset="img-polaroid">Polaroid</button>
                </div>
                <details class="ei-acc" style="margin-top:4px;">
                  <summary>Canlı Fotoğraf Filtreleri</summary>
                  <div class="ei-acc-body">
                    <div class="ei-preset-grid">
                      <button type="button" class="ei-preset-btn" data-ei-preset="flt-none">Orijinal</button>
                      <button type="button" class="ei-preset-btn" data-ei-preset="flt-vivid">Canlı</button>
                      <button type="button" class="ei-preset-btn" data-ei-preset="flt-cinema">Sinematik</button>
                      <button type="button" class="ei-preset-btn" data-ei-preset="flt-bw">Siyah-Beyaz</button>
                      <button type="button" class="ei-preset-btn" data-ei-preset="flt-warm">Sıcak</button>
                      <button type="button" class="ei-preset-btn" data-ei-preset="flt-soft">Yumuşak</button>
                    </div>
                    <div class="ei-row-between"><span>Parlaklık</span><code id="ei-flt-br-val">100%</code></div>
                    <input id="ei-flt-br" type="range" min="50" max="160" value="100">
                    <div class="ei-row-between"><span>Kontrast</span><code id="ei-flt-co-val">100%</code></div>
                    <input id="ei-flt-co" type="range" min="60" max="160" value="100">
                    <div class="ei-row-between"><span>Doygunluk</span><code id="ei-flt-sa-val">100%</code></div>
                    <input id="ei-flt-sa" type="range" min="0" max="200" value="100">
                    <div class="ei-row-between"><span>Bulanıklık</span><code id="ei-flt-bl-val">0px</code></div>
                    <input id="ei-flt-bl" type="range" min="0" max="12" value="0">
                  </div>
                </details>
              </div>`
            : ''
        }

        ${
          ['a', 'button'].includes(tag) && !compareComp
            ? `<div class="ei-field">
                <span>1-Tık Buton Stilleri</span>
                <div class="ei-preset-grid">
                  <button type="button" class="ei-preset-btn" data-ei-preset="btn-solid">Ana Marka</button>
                  <button type="button" class="ei-preset-btn" data-ei-preset="btn-pill">Hap (Pill)</button>
                  <button type="button" class="ei-preset-btn" data-ei-preset="btn-grad">Gradyan</button>
                  <button type="button" class="ei-preset-btn" data-ei-preset="btn-glass">Buzlu Cam</button>
                  <button type="button" class="ei-preset-btn" data-ei-preset="btn-outline">Çizgili</button>
                  <button type="button" class="ei-preset-btn" data-ei-preset="btn-neon">Neon</button>
                </div>
              </div>`
            : ['h1', 'h2', 'h3', 'h4'].includes(tag) && !compareComp
              ? `<div class="ei-field">
                  <span>1-Tık Başlık Stilleri</span>
                  <div class="ei-preset-grid">
                    <button type="button" class="ei-preset-btn" data-ei-preset="h-clean">Temiz</button>
                    <button type="button" class="ei-preset-btn" data-ei-preset="h-apple">Apple Büyük</button>
                    <button type="button" class="ei-preset-btn" data-ei-preset="h-grad">Gradyan</button>
                    <button type="button" class="ei-preset-btn" data-ei-preset="h-shadow">Gölgeli</button>
                    <button type="button" class="ei-preset-btn" data-ei-preset="h-wide">Geniş Harf</button>
                    <button type="button" class="ei-preset-btn" data-ei-preset="h-glow">Vurgu</button>
                  </div>
                </div>`
              : isContainerLike
                ? `<div class="ei-field">
                    <span>1-Tık Kutu &amp; Kart Stilleri</span>
                    <div class="ei-preset-grid">
                      <button type="button" class="ei-preset-btn" data-ei-preset="card-clean">Minimal</button>
                      <button type="button" class="ei-preset-btn" data-ei-preset="card-glass">Buzlu Cam</button>
                      <button type="button" class="ei-preset-btn" data-ei-preset="card-dark">Koyu Lüks</button>
                      <button type="button" class="ei-preset-btn" data-ei-preset="card-grad">Gradyan</button>
                      <button type="button" class="ei-preset-btn" data-ei-preset="card-accent">Marka Kenar</button>
                      <button type="button" class="ei-preset-btn" data-ei-preset="card-elev">Yükseltilmiş</button>
                    </div>
                  </div>`
                : ''
        }

        ${
          isContainerLike
            ? `<div class="ei-field">
                <span>Figma Auto-Layout, Sütun &amp; Kapak Fotoğrafı</span>
                <div class="ei-mini-grid-5">
                  <button type="button" class="ei-seg" data-ei-autolayout="col" title="Öğeleri alt alta diz">↓ Dikey</button>
                  <button type="button" class="ei-seg" data-ei-autolayout="row" title="Öğeleri yan yana diz">→ Yatay</button>
                  <button type="button" class="ei-seg" data-ei-cols="2">2 Süt</button>
                  <button type="button" class="ei-seg" data-ei-cols="3">3 Süt</button>
                  <button type="button" class="ei-seg" data-ei-cols="4">4 Süt</button>
                </div>
                <div class="ei-mini-grid-4">
                  <button type="button" class="ei-seg" data-ei-justify="flex-start">Baş</button>
                  <button type="button" class="ei-seg" data-ei-justify="center">Orta</button>
                  <button type="button" class="ei-seg" data-ei-justify="flex-end">Son</button>
                  <button type="button" class="ei-seg" data-ei-justify="space-between">Aralıklı</button>
                </div>
                <div class="ei-row-between"><span>Öğeler Arası Boşluk (Gap)</span><code id="ei-gap-val">${parsePx(style.gap || cs?.gap, 16)}px</code></div>
                <input id="ei-gap-range" type="range" min="0" max="64" step="2" value="${Math.min(64, Math.max(0, parsePx(style.gap || cs?.gap, 16)))}">
                ${
                  gridComp
                    ? `<button type="button" class="tbtn tbtn-xs" data-ei-add-grid-card="1" style="width:100%;height:27px;">+ Bu Izgaraya Yeni Kart Ekle</button>`
                    : ''
                }
                <div class="ei-mini-grid-2">
                  <button type="button" class="tbtn tbtn-xs" id="ei-sec-bg-photo-btn" style="height:27px;">Arka Plan Fotoğrafı</button>
                  <button type="button" class="tbtn tbtn-xs" id="ei-sec-bg-clear-btn" style="height:27px;">Fotoyu Kaldır</button>
                </div>
              </div>`
            : ''
        }

        ${
          !isTopFlowSection && !compareComp
            ? `<div class="ei-field ei-field-highlight">
                <div class="ei-row-between">
                  <span>Hizalama &amp; Boyut (Akıcı)</span>
                  <span class="ei-iso-tag" title="Tüm ekran boyutlarında (1440px dahil) birebir aynı hizalanır">1:1 Canlı ✓</span>
                </div>
                <div class="ei-mini-grid-4">
                  <button type="button" class="ei-seg${alignState === 'left' ? ' is-active' : ''}" data-ei-balign="left" title="Sola hizala">⇤ Sol</button>
                  <button type="button" class="ei-seg${alignState === 'center' ? ' is-active' : ''}" data-ei-balign="center" title="Sayfada tam ortala (canlıda da tam ortalı kalır)">≡ Orta</button>
                  <button type="button" class="ei-seg${alignState === 'right' ? ' is-active' : ''}" data-ei-balign="right" title="Sağa hizala">Sağ ⇥</button>
                  <button type="button" class="ei-seg${alignState === 'full' ? ' is-active' : ''}" data-ei-balign="full" title="Tam genişlik (%100)">↔ %100</button>
                </div>
                ${
                  !isImg
                    ? `<div class="ei-row-between" style="margin-top:4px;"><span>Genişlik</span><code id="ei-el-w-val">${imgWidthPct}%</code></div>
                       <input id="ei-el-w-range" type="range" min="20" max="100" step="1" value="${imgWidthPct}">
                       <div class="ei-mini-grid-5">
                         <button type="button" class="ei-seg" data-ei-width="40%">%40</button>
                         <button type="button" class="ei-seg" data-ei-width="60%">%60</button>
                         <button type="button" class="ei-seg" data-ei-width="80%">%80</button>
                         <button type="button" class="ei-seg" data-ei-width="100%">%100</button>
                         <button type="button" class="ei-seg" data-ei-width="auto">Oto</button>
                       </div>
                       <div class="ei-row-between" style="margin-top:4px;">
                         <span>Yükseklik</span>
                         <div style="display:flex;align-items:center;gap:6px;"><code id="ei-el-h-val">${style.height && style.height !== 'auto' ? `${imgHeightPx}px` : 'Oto'}</code><button type="button" class="ei-mini-link" id="ei-el-h-auto">Sıfırla</button></div>
                       </div>
                       <input id="ei-el-h-range" type="range" min="100" max="720" step="8" value="${Math.min(720, Math.max(100, imgHeightPx))}">`
                    : ''
                }
                ${
                  supportsAspect && !isImg
                    ? `<div class="ei-row-between" style="margin-top:3px;"><span>En / Boy Oranı</span></div>
                       <div class="ei-mini-grid-6">
                         <button type="button" class="ei-seg${!curRatio || curRatio === 'auto' ? ' is-active' : ''}" data-ei-ratio="auto">Oto</button>
                         <button type="button" class="ei-seg${curRatio === '16/9' ? ' is-active' : ''}" data-ei-ratio="16 / 9">16:9</button>
                         <button type="button" class="ei-seg${curRatio === '21/9' ? ' is-active' : ''}" data-ei-ratio="21 / 9">21:9</button>
                         <button type="button" class="ei-seg${curRatio === '4/3' ? ' is-active' : ''}" data-ei-ratio="4 / 3">4:3</button>
                         <button type="button" class="ei-seg${curRatio === '1/1' ? ' is-active' : ''}" data-ei-ratio="1 / 1">1:1</button>
                         <button type="button" class="ei-seg${curRatio === '9/16' ? ' is-active' : ''}" data-ei-ratio="9 / 16">9:16</button>
                       </div>`
                    : ''
                }
                <div class="ei-row-between" style="margin-top:4px;"><span>Üst Boşluk</span><code id="ei-mt-val">${marTopPx}px</code></div>
                <input id="ei-mt-range" type="range" min="0" max="120" step="2" value="${marTopPx}">
                <div class="ei-row-between"><span>Alt Boşluk</span><code id="ei-mb-val">${marBotPx}px</code></div>
                <input id="ei-mb-range" type="range" min="0" max="120" step="2" value="${marBotPx}">
              </div>`
            : ''
        }

        <div class="ei-field">
          <div class="ei-row-between">
            <span>Konum Modu &amp; Hassas Yerleşim</span>
            <button type="button" class="ei-mini-link" data-ei-nudge="reset">Sıfırla</button>
          </div>
          ${(() => {
            const curPosMode = String(style.position || 'static');
            const isAbsPos = curPosMode === 'absolute';
            const absLeftPct = Math.max(0, Math.min(95, Math.round(parseFloat(String(style.left || '10').replace('%', '')) || 10)));
            const absTopPx = Math.max(0, Math.min(1200, parsePx(style.top, 24)));
            const padT = parsePx(style['padding-top'] || cs?.paddingTop, 0);
            const padR = parsePx(style['padding-right'] || cs?.paddingRight, 0);
            const padB = parsePx(style['padding-bottom'] || cs?.paddingBottom, 0);
            const padL = parsePx(style['padding-left'] || cs?.paddingLeft, 0);
            const curZIdx = parseInt(style['z-index'] || '0', 10) || 0;
            return `<div class="ei-mini-grid-4" style="margin-bottom:5px;">
              <button type="button" class="ei-seg${!['absolute', 'sticky', 'fixed'].includes(curPosMode) ? ' is-active' : ''}" data-ei-posmode="static" title="Normal duyarlı akış düzeni">Akış</button>
              <button type="button" class="ei-seg${isAbsPos ? ' is-active' : ''}" data-ei-posmode="absolute" title="Bölüm içinde %X / Ypx serbest konumlandırma">Serbest</button>
              <button type="button" class="ei-seg${curPosMode === 'sticky' ? ' is-active' : ''}" data-ei-posmode="sticky" title="Kaydırırken üstte yapışık kalır">Yapışkan</button>
              <button type="button" class="ei-seg${curPosMode === 'fixed' ? ' is-active' : ''}" data-ei-posmode="fixed" title="Ekranın köşesinde sabit yüzer">Sabit</button>
            </div>
            ${
              isAbsPos
                ? `<div class="ei-row-between"><span>Yatay Konum (Oransal %)</span><code id="ei-abs-left-val">${absLeftPct}%</code></div>
                   <input id="ei-abs-left-range" type="range" min="0" max="92" step="1" value="${absLeftPct}">
                   <div class="ei-row-between"><span>Dikey Konum (Üst)</span><code id="ei-abs-top-val">${absTopPx}px</code></div>
                   <input id="ei-abs-top-range" type="range" min="0" max="800" step="4" value="${Math.min(800, absTopPx)}">`
                : `<div class="ei-nudge-pad">
                     <button type="button" class="ei-nudge-btn" data-ei-nudge="left" title="Sola 8px kaydır">← Sol</button>
                     <button type="button" class="ei-nudge-btn" data-ei-nudge="up" title="Yukarı 8px kaydır">↑</button>
                     <button type="button" class="ei-nudge-btn" data-ei-nudge="down" title="Aşağı 8px kaydır">↓</button>
                     <button type="button" class="ei-nudge-btn" data-ei-nudge="right" title="Sağa 8px kaydır">Sağ →</button>
                   </div>
                   <div class="ei-row-between" style="margin-top:4px;"><span>Yatay Kaydır (X)</span><code id="ei-tx-val">${tx}px</code></div>
                   <input id="ei-tx-range" type="range" min="-260" max="260" step="2" value="${Math.max(-260, Math.min(260, tx))}">
                   <div class="ei-row-between"><span>Dikey Kaydır (Y)</span><code id="ei-ty-val">${ty}px</code></div>
                   <input id="ei-ty-range" type="range" min="-160" max="160" step="2" value="${Math.max(-160, Math.min(160, ty))}">`
            }
            <div class="ei-row-between" style="margin-top:4px;"><span>4 Yön İç Boşluk (Padding px)</span><code>Z:${curZIdx}</code></div>
            <div class="ei-pad-box-grid">
              <label class="ei-pad-cell"><small>Üst</small><input id="ei-pt-num" type="number" min="0" max="160" value="${padT}"></label>
              <label class="ei-pad-cell"><small>Sağ</small><input id="ei-pr-num" type="number" min="0" max="160" value="${padR}"></label>
              <label class="ei-pad-cell"><small>Alt</small><input id="ei-pb-num" type="number" min="0" max="160" value="${padB}"></label>
              <label class="ei-pad-cell"><small>Sol</small><input id="ei-pl-num" type="number" min="0" max="160" value="${padL}"></label>
            </div>`;
          })()}
          <div class="ei-row-between"><span>Döndür (Açı)</span><code id="ei-rot-val">${rotDeg}°</code></div>
          <input id="ei-rot-range" type="range" min="-45" max="45" step="1" value="${Math.max(-45, Math.min(45, rotDeg))}">
          <div class="ei-mini-grid-2" style="margin-top:4px;">
            <button type="button" class="tbtn tbtn-xs" data-ei-act="front" style="height:25px;">Öne Getir (Z+)</button>
            <button type="button" class="tbtn tbtn-xs" data-ei-act="back" style="height:25px;">Arkaya Gönder (Z-)</button>
          </div>
        </div>

        ${
          !isImg && !compareComp
            ? `<details class="ei-acc" open>
                <summary>Tipografi &amp; Yazı Rengi (14 Font)</summary>
                <div class="ei-acc-body">
                  <select id="ei-font-select" class="zoom-select" style="width:100%;height:28px;">
                    <option value="">Varsayılan Tema Fontu</option>
                    ${GOOGLE_FONT_PRESETS.map((f) => `<option value="${f.id}"${activeFontId === f.id ? ' selected' : ''}>${f.label}</option>`).join('')}
                  </select>
                  <div class="ei-row-between"><span>Yazı Boyutu</span><code id="ei-fs-val">${fontSizePx}px</code></div>
                  <input id="ei-fs-range" type="range" min="11" max="96" value="${Math.min(96, Math.max(11, fontSizePx))}">
                  <div class="ei-row-between"><span>Satır Yüksekliği</span><code id="ei-lh-val">${Number(parseFloat(style['line-height'] || '1.4') || 1.4).toFixed(2)}</code></div>
                  <input id="ei-lh-range" type="range" min="100" max="220" step="5" value="${Math.min(220, Math.max(100, Math.round((parseFloat(style['line-height'] || '1.4') || 1.4) * 100)))}">
                  <div class="ei-row-between"><span>Harf Aralığı</span><code id="ei-ls-val">${parsePx(style['letter-spacing'], 0)}px</code></div>
                  <input id="ei-ls-range" type="range" min="-3" max="12" step="1" value="${Math.min(12, Math.max(-3, parsePx(style['letter-spacing'], 0)))}">
                  <div class="ei-mini-grid-4">
                    <button type="button" class="ei-seg${Number(fontWeight) < 500 ? ' is-active' : ''}" data-ei-fw="400">Normal</button>
                    <button type="button" class="ei-seg${Number(fontWeight) >= 500 && Number(fontWeight) < 700 ? ' is-active' : ''}" data-ei-fw="600">Yarı</button>
                    <button type="button" class="ei-seg${Number(fontWeight) >= 700 && Number(fontWeight) < 800 ? ' is-active' : ''}" data-ei-fw="700">Kalın</button>
                    <button type="button" class="ei-seg${Number(fontWeight) >= 800 ? ' is-active' : ''}" data-ei-fw="800">Ekstra</button>
                  </div>
                  <div class="ei-seg-row">
                    <button type="button" class="ei-seg${textAlign === 'left' || textAlign === 'start' ? ' is-active' : ''}" data-ei-align="left">Sola</button>
                    <button type="button" class="ei-seg${textAlign === 'center' ? ' is-active' : ''}" data-ei-align="center">Orta</button>
                    <button type="button" class="ei-seg${textAlign === 'right' || textAlign === 'end' ? ' is-active' : ''}" data-ei-align="right">Sağa</button>
                  </div>
                  <div class="ei-seg-row">
                    <button type="button" class="ei-seg" data-ei-tcase="none">Aa</button>
                    <button type="button" class="ei-seg" data-ei-tcase="uppercase">BÜYÜK</button>
                    <button type="button" class="ei-seg" data-ei-tcase="lowercase">küçük</button>
                  </div>
                  <div class="ei-mini-grid-4">
                    <button type="button" class="ei-seg" data-ei-tsh="none">Gölge Yok</button>
                    <button type="button" class="ei-seg" data-ei-tsh="soft">Hafif</button>
                    <button type="button" class="ei-seg" data-ei-tsh="strong">Güçlü</button>
                    <button type="button" class="ei-seg" data-ei-tsh="neon">Neon</button>
                  </div>
                  <div class="ei-row-between" style="margin-top:2px;"><span>Yazı Rengi</span><input id="ei-color-pick" type="color" value="${textColorHex}" class="ei-color-input"></div>
                  <div class="ei-swatches">
                    ${swatches.map((c) => `<button type="button" class="ei-swatch" data-ei-color="${c}" style="background:${c};" title="${c}"></button>`).join('')}
                  </div>
                </div>
              </details>`
            : ''
        }

        <details class="ei-acc">
          <summary>Arka Plan, Özel Gradyan &amp; Cam Efekti</summary>
          <div class="ei-acc-body">
            <div class="ei-row-between"><span>Dolgu Rengi</span><input id="ei-bg-pick" type="color" value="${bgColorHex}" class="ei-color-input"></div>
            <div class="ei-swatches">
              <button type="button" class="ei-swatch ei-swatch-none" data-ei-bg="transparent" title="Şeffaf">∅</button>
              ${swatches.map((c) => `<button type="button" class="ei-swatch" data-ei-bg="${c}" style="background:${c};" title="${c}"></button>`).join('')}
            </div>
            <div class="ei-grad-grid">
              ${GRADIENT_PRESETS.map((g) => `<button type="button" class="ei-grad-chip" data-ei-grad="${g.id}" title="Gradyan: ${g.label}" style="background:${g.css === 'none' ? 'var(--bg-panel)' : g.css};">${g.id === 'none' ? 'Düz' : ''}</button>`).join('')}
            </div>
            <div class="ei-row-between" style="margin-top:2px;"><span>Özel 2 Renkli Gradyan</span><code id="ei-gang-val">135°</code></div>
            <div class="ei-grad-builder">
              <input id="ei-g1" type="color" value="#4c74ff" class="ei-color-input" title="Başlangıç rengi">
              <input id="ei-g2" type="color" value="#a855f7" class="ei-color-input" title="Bitiş rengi">
              <input id="ei-gang" type="range" min="0" max="360" step="15" value="135" title="Gradyan açısı">
              <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="ei-grad-apply" style="height:26px;">Uygula</button>
            </div>
            <div class="ei-row-between" style="margin-top:2px;"><span>Cam Bulanıklığı (Blur)</span><code id="ei-blur-val">0px</code></div>
            <input id="ei-blur-range" type="range" min="0" max="24" step="2" value="0">
            <div class="ei-mini-grid-2">
              <button type="button" class="tbtn tbtn-xs${hasGlass ? ' is-active' : ''}" data-ei-fx="tv-glass" style="height:27px;">Cam Efekti (Glass)</button>
              <button type="button" class="tbtn tbtn-xs${hasGradText ? ' is-active' : ''}" data-ei-fx="tv-grad-text" style="height:27px;">Gradyan Yazı</button>
            </div>
          </div>
        </details>

        <details class="ei-acc">
          <summary>Köşe, Kenarlık, Gölge &amp; Şeffaflık</summary>
          <div class="ei-acc-body">
            <div class="ei-row-between"><span>Köşe Yuvarlaklığı</span><code id="ei-rad-val">${radiusPx}px</code></div>
            <input id="ei-rad-range" type="range" min="0" max="64" value="${Math.min(64, Math.max(0, radiusPx))}">
            <div class="ei-row-between"><span>İç Boşluk (Padding)</span><code id="ei-pad-val">${padPx}px</code></div>
            <input id="ei-pad-range" type="range" min="0" max="80" value="${Math.min(80, Math.max(0, padPx))}">
            <div class="ei-row-between"><span>Gölge</span></div>
            <div class="ei-preset-grid">
              ${SHADOW_PRESETS.map((s) => `<button type="button" class="ei-preset-btn" data-ei-shadow="${s.id}">${s.label}</button>`).join('')}
            </div>
            <div class="ei-row-between"><span>Kenarlık: <code id="ei-bw-val">${borderW}px</code></span><input id="ei-bc-pick" type="color" value="${borderColorHex}" class="ei-color-input"></div>
            <input id="ei-bw-range" type="range" min="0" max="8" value="${Math.min(8, Math.max(0, borderW))}">
            <div class="ei-seg-row">
              <button type="button" class="ei-seg" data-ei-bstyle="solid">Düz</button>
              <button type="button" class="ei-seg" data-ei-bstyle="dashed">Kesikli</button>
              <button type="button" class="ei-seg" data-ei-bstyle="dotted">Noktalı</button>
            </div>
            <div class="ei-row-between"><span>Şeffaflık (Opacity)</span><code id="ei-op-val">%${opacityPct}</code></div>
            <input id="ei-op-range" type="range" min="20" max="100" value="${Math.min(100, Math.max(20, opacityPct))}">
          </div>
        </details>

        <details class="ei-acc" id="ei-anim-acc"${activeAnim || activeAnimBg || activeParticles ? ' open' : ''}>
          <summary>Animasyon Stüdyosu (10 Efekt + Canlı Arka Plan)</summary>
          <div class="ei-acc-body">
            <select id="ei-anim-select" class="zoom-select" style="width:100%;height:28px;">
              <option value=""${activeAnim === '' ? ' selected' : ''}>Giriş / Döngü Animasyonu: Yok</option>
              <option value="tv-anim-fade"${activeAnim === 'tv-anim-fade' ? ' selected' : ''}>Yumuşak Belir (Fade)</option>
              <option value="tv-anim-up"${activeAnim === 'tv-anim-up' ? ' selected' : ''}>Yukarı Kay (Slide Up)</option>
              <option value="tv-anim-left"${activeAnim === 'tv-anim-left' ? ' selected' : ''}>Soldan Gel (Slide Left)</option>
              <option value="tv-anim-right"${activeAnim === 'tv-anim-right' ? ' selected' : ''}>Sağdan Gel (Slide Right)</option>
              <option value="tv-anim-zoom"${activeAnim === 'tv-anim-zoom' ? ' selected' : ''}>Yakınlaş (Zoom In)</option>
              <option value="tv-anim-flip"${activeAnim === 'tv-anim-flip' ? ' selected' : ''}>3D Çevir (Flip Up)</option>
              <option value="tv-anim-bounce"${activeAnim === 'tv-anim-bounce' ? ' selected' : ''}>Yaylan (Bounce In)</option>
              <option value="tv-anim-float"${activeAnim === 'tv-anim-float' ? ' selected' : ''}>Sürekli Yüz (Float)</option>
              <option value="tv-anim-pulse"${activeAnim === 'tv-anim-pulse' ? ' selected' : ''}>Nabız Işıltı (Pulse Glow)</option>
              <option value="tv-anim-sway"${activeAnim === 'tv-anim-sway' ? ' selected' : ''}>Yavaş Sallan (Sway)</option>
            </select>
            <div class="ei-mini-grid-2">
              <select id="ei-anim-delay" class="zoom-select" style="width:100%;height:27px;" title="Animasyon gecikmesi">
                <option value="0"${curAnimDelay === '0' ? ' selected' : ''}>Gecikme: 0ms</option>
                <option value="150"${curAnimDelay === '150' ? ' selected' : ''}>Gecikme: 150ms</option>
                <option value="300"${curAnimDelay === '300' ? ' selected' : ''}>Gecikme: 300ms</option>
                <option value="500"${curAnimDelay === '500' ? ' selected' : ''}>Gecikme: 500ms</option>
                <option value="700"${curAnimDelay === '700' ? ' selected' : ''}>Gecikme: 700ms</option>
              </select>
              <select id="ei-anim-dur" class="zoom-select" style="width:100%;height:27px;" title="Animasyon hızı">
                <option value=""${curAnimDur === '' ? ' selected' : ''}>Hız: Dengeli</option>
                <option value="420ms"${curAnimDur === '420ms' ? ' selected' : ''}>Hızlı (0.4s)</option>
                <option value="720ms"${curAnimDur === '720ms' ? ' selected' : ''}>Normal (0.7s)</option>
                <option value="1250ms"${curAnimDur === '1250ms' ? ' selected' : ''}>Sinematik (1.2s)</option>
              </select>
            </div>
            <select id="ei-hover-select" class="zoom-select" style="width:100%;height:28px;">
              <option value=""${activeHover === '' ? ' selected' : ''}>Hover Efekti: Yok</option>
              <option value="tv-hover-lift"${activeHover === 'tv-hover-lift' ? ' selected' : ''}>Hover: Yukarı Kalk</option>
              <option value="tv-hover-scale"${activeHover === 'tv-hover-scale' ? ' selected' : ''}>Hover: Hafif Büyü</option>
              <option value="tv-hover-glow"${activeHover === 'tv-hover-glow' ? ' selected' : ''}>Hover: Marka Parıltısı</option>
            </select>
            ${
              isContainerLike
                ? `<div class="ei-row-between" style="margin-top:2px;"><span>Hareketli Canlı Arka Plan</span></div>
                   <div class="ei-preset-grid">
                     <button type="button" class="ei-preset-btn${!activeAnimBg && !activeParticles ? ' is-active' : ''}" data-ei-animbg="none">Düz</button>
                     <button type="button" class="ei-preset-btn${activeAnimBg === 'tv-bg-aurora' ? ' is-active' : ''}" data-ei-animbg="tv-bg-aurora">Aurora</button>
                     <button type="button" class="ei-preset-btn${activeAnimBg === 'tv-bg-orbs' ? ' is-active' : ''}" data-ei-animbg="tv-bg-orbs">Işık Küresi</button>
                     <button type="button" class="ei-preset-btn${activeAnimBg === 'tv-bg-cyber' ? ' is-active' : ''}" data-ei-animbg="tv-bg-cyber">Siber</button>
                     <button type="button" class="ei-preset-btn${activeParticles === 'network' ? ' is-active' : ''}" data-ei-animbg="particles:network">Parçacık Ağı</button>
                     <button type="button" class="ei-preset-btn${activeParticles === 'stars' ? ' is-active' : ''}" data-ei-animbg="particles:stars">Yıldızlar</button>
                   </div>`
                : ''
            }
          </div>
        </details>

        <details class="ei-acc">
          <summary>Cihaz Görünürlüğü (Masaüstü / Tablet / Mobil)</summary>
          <div class="ei-acc-body">
            <div class="ei-vis-grid">
              <button type="button" class="ei-seg${!classes.includes('tv-hide-desktop') ? ' is-active' : ''}" data-ei-vis="tv-hide-desktop" title="Masaüstünde göster/gizle">Masaüstü</button>
              <button type="button" class="ei-seg${!classes.includes('tv-hide-tablet') ? ' is-active' : ''}" data-ei-vis="tv-hide-tablet" title="Tablette göster/gizle">Tablet</button>
              <button type="button" class="ei-seg${!classes.includes('tv-hide-mobile') ? ' is-active' : ''}" data-ei-vis="tv-hide-mobile" title="Mobilde göster/gizle">Mobil</button>
            </div>
            <small style="font-size:0.66rem;color:var(--ink-muted);">Kapalı cihazlarda bu öğe canlı sitede otomatik gizlenir.</small>
          </div>
        </details>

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
              <strong>Henüz Link Atanmamış Butonlar (${res.brokenLinks.length})</strong>
              <div class="audit-broken-list">
                ${res.brokenLinks
                  .slice(0, 6)
                  .map(
                    (b, i) => `<button type="button" class="tbtn tbtn-xs" data-audit-focus-link="${i}">"${b.label.replace(/</g, '&lt;')}" → Seç &amp; Link Ata</button>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${
          res.missingAlts > 0
            ? `<button type="button" class="tbtn tbtn-cyan" id="audit-autofix-alt-btn" style="flex:1;height:34px;">Eksik Görsel Alt Etiketlerini Otomatik Düzelt (${res.missingAlts})</button>`
            : ''
        }
        <button type="button" class="tbtn tbtn-run" id="audit-go-publish-btn" style="flex:1;height:34px;">Siteyi SEO .ZIP Olarak Yayınla</button>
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
          showToast(`"${item.label}" seçildi — sağ panelden bağlantısını atayın`);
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

  // Hoisted DOM <-> GrapesJS Spatial Helpers (shared by Pointer Drag Engine, OS File Drop & Smart Insert)
  const findGjsComponentByDom = (domEl) => {
    if (!domEl || !editor) return null;
    const wrapper = editor.getWrapper();
    const wrapEl = wrapper?.getEl?.();
    let node = domEl;
    while (node && node !== wrapEl) {
      if (node.__gjsv?.model) return node.__gjsv.model;
      node = node.parentElement;
    }
    const domMap = new WeakMap();
    const indexTree = (cmp) => {
      if (!cmp) return;
      const el = cmp.getEl?.();
      if (el) domMap.set(el, cmp);
      const ch = cmp.components?.();
      if (ch) {
        for (let i = 0; i < ch.length; i++) indexTree(ch.at(i));
      }
    };
    indexTree(wrapper);
    node = domEl;
    while (node && node !== wrapEl) {
      if (domMap.has(node)) return domMap.get(node);
      node = node.parentElement;
    }
    return null;
  };

  const getTopLevelSectionComp = (comp) => {
    if (!comp || comp.get('type') === 'wrapper') return null;
    let cur = comp;
    while (cur.parent() && cur.parent().get('type') !== 'wrapper') {
      cur = cur.parent();
    }
    return cur;
  };

  const isDropContainerComp = (comp) => {
    if (!comp || comp.get('type') === 'wrapper') return false;
    const cls = comp.getClasses ? comp.getClasses() : [];
    const tag = (comp.get('tagName') || '').toLowerCase();
    if (['header', 'footer', 'nav', 'h1', 'h2', 'h3', 'h4', 'p', 'a', 'button', 'img', 'span', 'hr', 'iframe'].includes(tag)) {
      return false;
    }
    return (
      cls.some((c) => ['tv-wrap', 'tv-card', 'tv-box', 'tv-grid-2', 'tv-grid-3', 'tv-grid-4', 'tv-grid-sidebar', 'tv-cta-box'].includes(c)) ||
      (tag === 'div' && comp.components().length > 0 && !comp.components().every((c) => c.is('textnode')))
    );
  };

  const unwrapForNestedContainer = (htmlContent, isSectionBlock) => {
    if (isSectionBlock) return htmlContent;
    try {
      const doc = new DOMParser().parseFromString(`<div>${htmlContent}</div>`, 'text/html');
      let node = doc.body.firstElementChild?.firstElementChild;
      // Unwrap redundant outer <section class="tv-sec"><div class="tv-wrap">...</div></section> when placing media/elements inside a container
      if (node && node.tagName.toLowerCase() === 'section' && node.classList?.contains('tv-sec') && node.children.length === 1) {
        const inner = node.firstElementChild;
        if (inner && inner.classList?.contains('tv-wrap') && inner.children.length === 1) {
          return inner.innerHTML;
        }
      }
      // Unwrap ONLY plain redundant <div class="tv-wrap">...</div> (preserve semantic widget containers like .tv-modal-wrap / .tv-audio-box / data-tv-*)
      const hasSemanticAttr = node && [...(node.attributes || [])].some((a) => a.name.startsWith('data-tv-'));
      if (node && node.classList?.contains('tv-wrap') && node.classList.length === 1 && !hasSemanticAttr && node.children.length >= 1) {
        return node.innerHTML;
      }
    } catch {}
    return htmlContent;
  };

  // Unwrap standalone elements even on top-level <body> so adding an image/heading/button NEVER dumps an ugly outer <div class="tv-wrap"> behind it!
  const prepareCleanElementHtml = (htmlContent, { isSectionBlock = false, targetParent = null } = {}) => {
    if (isSectionBlock) return htmlContent;
    const isTopWrapper = !targetParent || targetParent.get?.('type') === 'wrapper';
    const unwrapped = unwrapForNestedContainer(htmlContent, false);
    if (!isTopWrapper) return unwrapped;
    // At top-level body, only unwrap single clean block/media tags (img, h1-h4, p, blockquote, pre, hr, .tv-card, .tv-video-frame, .tv-map-frame) and center cleanly
    try {
      const doc = new DOMParser().parseFromString(`<div>${unwrapped}</div>`, 'text/html');
      const wrapDiv = doc.body.firstElementChild;
      if (wrapDiv && wrapDiv.children.length === 1) {
        const only = wrapDiv.firstElementChild;
        const tag = only.tagName.toLowerCase();
        if (['img', 'h1', 'h2', 'h3', 'h4', 'p', 'blockquote', 'pre', 'hr'].includes(tag)) {
          const prevStyle = only.getAttribute('style') || '';
          const addCss =
            tag === 'img'
              ? 'display:block;width:min(680px,92%);margin:18px auto;'
              : 'max-width:min(1100px,calc(100% - 48px));margin-left:auto;margin-right:auto;';
          only.setAttribute('style', `${addCss}${prevStyle}`);
          return only.outerHTML;
        }
      }
    } catch {}
    return htmlContent;
  };

  const computePointerDropPlan = (clientX, clientY, { isSectionBlock = false } = {}) => {
    const ed = editor;
    if (!ed) return null;
    const frameEl = ed.Canvas?.getFrameEl?.();
    const frameDoc = ed.Canvas?.getDocument?.();
    if (!frameEl || !frameDoc?.body) return null;
    const fRect = frameEl.getBoundingClientRect();
    if (clientX < fRect.left || clientX > fRect.right || clientY < fRect.top || clientY > fRect.bottom) {
      return null;
    }

    // Smooth auto-scroll when dragging near top or bottom edge of canvas
    const win = frameDoc.defaultView;
    if (win) {
      if (clientY < fRect.top + 48) win.scrollBy(0, -14);
      else if (clientY > fRect.bottom - 48) win.scrollBy(0, 14);
    }

    const scaleX = fRect.width / Math.max(1, frameEl.offsetWidth || fRect.width);
    const scaleY = fRect.height / Math.max(1, frameEl.offsetHeight || fRect.height);
    const ix = (clientX - fRect.left) / scaleX;
    const iy = (clientY - fRect.top) / scaleY;

    const toParentRect = (r) => ({
      left: fRect.left + r.left * scaleX,
      top: fRect.top + r.top * scaleY,
      right: fRect.left + r.right * scaleX,
      bottom: fRect.top + r.bottom * scaleY,
      width: r.width * scaleX,
      height: r.height * scaleY,
    });

    const hitEl = frameDoc.elementFromPoint(ix, iy);
    let comp = findGjsComponentByDom(hitEl);
    const wrapper = ed.getWrapper();

    // Free X/Y Placement Mode (Figma / Canva Drop-Anywhere!) for non-section elements
    if (dropMode === 'free' && !isSectionBlock) {
      const hostSec = (comp && getTopLevelSectionComp(comp)) || wrapper;
      const hostEl = hostSec?.getEl?.();
      const hRect = hostEl?.getBoundingClientRect?.();
      const relX = hRect ? Math.max(8, Math.round(ix - hRect.left)) : Math.max(8, Math.round(ix));
      const relY = hRect ? Math.max(8, Math.round(iy - hRect.top)) : Math.max(8, Math.round(iy));
      return {
        mode: 'free',
        target: hostSec || wrapper,
        relX,
        relY,
        screenX: clientX,
        screenY: clientY,
        frameRect: fRect,
      };
    }

    // If pointer hit empty canvas margin, pick nearest top-level section vertically
    if (!comp || comp.get('type') === 'wrapper') {
      const topKids = wrapper?.components?.() || [];
      let best = null;
      let bestDist = Infinity;
      for (let i = 0; i < topKids.length; i++) {
        const c = topKids.at(i);
        const r = c.getEl?.()?.getBoundingClientRect?.();
        if (!r || r.height < 4) continue;
        const mid = r.top + r.height / 2;
        const dist = Math.abs(iy - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = { c, r };
        }
      }
      if (!best) {
        return { mode: 'append', target: wrapper, screenRect: null, frameRect: fRect };
      }
      const mode = iy < best.r.top + best.r.height / 2 ? 'before' : 'after';
      return { mode, target: best.c, screenRect: toParentRect(best.r), frameRect: fRect };
    }

    // Section blocks always snap cleanly ABOVE or BELOW top-level sections (never buried inside a text leaf!)
    if (isSectionBlock) {
      const topSec = getTopLevelSectionComp(comp) || comp;
      const r = topSec.getEl?.()?.getBoundingClientRect?.();
      if (!r || r.height < 4) {
        return { mode: 'append', target: wrapper, screenRect: null, frameRect: fRect };
      }
      const mode = iy < r.top + r.height / 2 ? 'before' : 'after';
      return { mode, target: topSec, screenRect: toParentRect(r), frameRect: fRect };
    }

    // Layout / Element / Media / Icon blocks: allow dropping INSIDE containers or BEFORE/AFTER any block!
    const elRect = comp.getEl?.()?.getBoundingClientRect?.();
    if (!elRect || elRect.height < 4) {
      return { mode: 'append', target: wrapper, screenRect: null, frameRect: fRect };
    }
    const relY = (iy - elRect.top) / Math.max(1, elRect.height);
    if (isDropContainerComp(comp) && relY > 0.2 && relY < 0.8) {
      return { mode: 'inside', target: comp, screenRect: toParentRect(elRect), frameRect: fRect };
    }
    let anchor = comp;
    const tag = (anchor.get('tagName') || '').toLowerCase();
    if (['span', 'strong', 'em', 'small'].includes(tag) && anchor.parent() && anchor.parent().get('type') !== 'wrapper') {
      anchor = anchor.parent();
    }
    const aRect = anchor.getEl?.()?.getBoundingClientRect?.() || elRect;
    const aRelY = (iy - aRect.top) / Math.max(1, aRect.height);
    return {
      mode: aRelY < 0.5 ? 'before' : 'after',
      target: anchor,
      screenRect: toParentRect(aRect),
      frameRect: fRect,
    };
  };

  const ensureInlineSectionAdder = () => {
    const stage = document.querySelector('.artboard-stage');
    if (!stage) return null;
    let bar = document.getElementById('tuval-inline-adder');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'tuval-inline-adder';
      bar.className = 'tv-inline-adder';
      bar.hidden = true;
      bar.innerHTML = `<div class="tv-inline-pill-group">
        <button type="button" class="tv-inline-adder-btn" id="tuval-inline-adder-btn" title="Bu bölümün hemen altına yeni bölüm, görsel veya öğe ekle">+ Buraya Ekle</button>
        <div class="tv-inline-sec-tools" role="group" aria-label="Bölüm hızlı işlemleri">
          <button type="button" class="tv-inline-sec-act" data-inline-sec-act="up" title="Bölümü Yukarı Taşı">↑</button>
          <button type="button" class="tv-inline-sec-act" data-inline-sec-act="down" title="Bölümü Aşağı Taşı">↓</button>
          <button type="button" class="tv-inline-sec-act" data-inline-sec-act="dup" title="Bölümü Çoğalt">⧉</button>
          <button type="button" class="tv-inline-sec-act is-del" data-inline-sec-act="del" title="Bölümü Sil">✕</button>
        </div>
      </div>`;
      stage.appendChild(bar);
      bar.querySelector('#tuval-inline-adder-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        const sec = inlineHoveredSec;
        if (sec) openQuickInsertModal({ mode: 'after', target: sec });
        else openQuickInsertModal();
      });
      bar.addEventListener('click', (e) => {
        const actBtn = e.target.closest('[data-inline-sec-act]');
        if (!actBtn) return;
        e.stopPropagation();
        const sec = inlineHoveredSec;
        if (sec) {
          applyComponentAction(sec, actBtn.dataset.inlineSecAct);
          if (actBtn.dataset.inlineSecAct === 'del') hideInlineSectionAdder();
          else setTimeout(() => updateInlineSectionAdder(sec), 80);
        }
      });
    }
    return bar;
  };

  const hideInlineSectionAdder = () => {
    const bar = document.getElementById('tuval-inline-adder');
    if (bar) bar.hidden = true;
    inlineHoveredSec = null;
  };

  const updateInlineSectionAdder = (secComp) => {
    const bar = ensureInlineSectionAdder();
    const stage = document.querySelector('.artboard-stage');
    const frameEl = editor?.Canvas?.getFrameEl?.();
    if (!bar || !stage || !frameEl || !secComp || secComp.get?.('type') === 'wrapper') {
      hideInlineSectionAdder();
      return;
    }
    const el = secComp.getEl?.();
    if (!el) {
      hideInlineSectionAdder();
      return;
    }
    const sRect = stage.getBoundingClientRect();
    const fRect = frameEl.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    const scaleY = fRect.height / Math.max(1, frameEl.offsetHeight || fRect.height);
    const yPos = fRect.top - sRect.top + eRect.bottom * scaleY;
    if (yPos < 26 || yPos > sRect.height - 74) {
      bar.hidden = true;
      return;
    }
    inlineHoveredSec = secComp;
    bar.style.top = `${Math.round(yPos)}px`;
    bar.hidden = false;
  };

  // TUVAL v20.0 — Framer / Canva-Style Floating Quick-Bar with Direct Drag-to-Move & Magnetic Center Snap!
  const ensureDragSnapOverlays = () => {
    const stage = document.querySelector('.artboard-stage');
    if (!stage) return null;
    let snapV = document.getElementById('tuval-drag-snap-v');
    if (!snapV) {
      snapV = document.createElement('div');
      snapV.id = 'tuval-drag-snap-v';
      snapV.className = 'tv-drag-snap-v';
      snapV.hidden = true;
      stage.appendChild(snapV);
    }
    let pill = document.getElementById('tuval-drag-coord-pill');
    if (!pill) {
      pill = document.createElement('div');
      pill.id = 'tuval-drag-coord-pill';
      pill.className = 'tv-drag-coord-pill';
      pill.hidden = true;
      stage.appendChild(pill);
    }
    return { stage, snapV, pill };
  };

  const ensureSelectionQuickbar = () => {
    const stage = document.querySelector('.artboard-stage');
    if (!stage) return null;
    let qb = document.getElementById('tuval-sel-quickbar');
    if (!qb) {
      qb = document.createElement('div');
      qb.id = 'tuval-sel-quickbar';
      qb.className = 'tv-sel-quickbar';
      qb.hidden = true;
      qb.innerHTML = `
        <button type="button" class="tv-sq-btn tv-sq-drag" id="tuval-sq-drag-handle" title="Tut ve tuvalde istediğin yere serbestçe sürükle (ortada mıknatıslı hizalar)">✥ Taşı</button>
        <span class="tv-sq-sep"></span>
        <button type="button" class="tv-sq-btn" data-sq-align="left" title="Sola Hizala">⇤</button>
        <button type="button" class="tv-sq-btn" data-sq-align="center" title="Tam Ortala">≡</button>
        <button type="button" class="tv-sq-btn" data-sq-align="right" title="Sağa Hizala">⇥</button>
        <button type="button" class="tv-sq-btn" data-sq-align="full" title="Tam Genişlik (%100)">↔</button>
        <span class="tv-sq-sep"></span>
        <button type="button" class="tv-sq-btn" data-sq-step="-10" title="Daralt (-%10)">−</button>
        <span class="tv-sq-dim" id="tuval-sq-dim">100%</span>
        <button type="button" class="tv-sq-btn" data-sq-step="10" title="Genişlet (+%10)">+</button>
        <span class="tv-sq-sep"></span>
        <button type="button" class="tv-sq-btn" data-sq-act="parent" title="Üst Kutuyu Seç (Esc)">↑</button>
        <button type="button" class="tv-sq-btn" data-sq-act="copy-comp" title="Kopyala (Sayfalar Arası · Ctrl+C)">⧉</button>
        <button type="button" class="tv-sq-btn is-danger" data-sq-act="del" title="Sil (Del)">✕</button>`;
      stage.appendChild(qb);

      // Direct Pointer Drag-to-Move with Live Magnetic Center Snap!
      qb.querySelector('#tuval-sq-drag-handle')?.addEventListener('pointerdown', (ev) => {
        if (ev.button !== 0) return;
        const sel = editor?.getSelected?.();
        const frameEl = editor?.Canvas?.getFrameEl?.();
        if (!sel || sel.get?.('type') === 'wrapper' || !frameEl) return;
        ev.preventDefault();
        ev.stopPropagation();
        ensureUniqueComponentId(sel);
        const ov = ensureDragSnapOverlays();
        const fRect = frameEl.getBoundingClientRect();
        const sRect = stage.getBoundingClientRect();
        const scaleX = fRect.width / Math.max(1, frameEl.offsetWidth || fRect.width);
        const scaleY = fRect.height / Math.max(1, frameEl.offsetHeight || fRect.height);
        const startX = ev.clientX;
        const startY = ev.clientY;
        const st = sel.getStyle?.() || {};
        const isAbs = st.position === 'absolute';
        const elDom = sel.getEl?.();
        const hostDom = elDom?.offsetParent || elDom?.parentElement;
        const hostW = Math.max(120, hostDom?.getBoundingClientRect?.().width || 800);
        const startLeftPct = isAbs ? parseFloat(String(st.left || '10').replace('%', '')) || 10 : 0;
        const startTopPx = isAbs ? parsePx(st.top, 20) : 0;
        const startTr = parseTranslateXY(st.transform || '');
        const startDeg = parseRotateDeg(st.transform || '');
        if (!isAbs) ensureTransformableDisplay(sel);
        const elW = elDom?.getBoundingClientRect?.().width || 120;

        const onMove = (me) => {
          me.preventDefault();
          const dx = (me.clientX - startX) / scaleX;
          const dy = (me.clientY - startY) / scaleY;
          let snapHit = false;
          let coordText = '';
          if (isAbs) {
            const rawPct = Math.max(0, Math.min(94, startLeftPct + (dx / hostW) * 100));
            const elHalfPct = ((elW / 2) / hostW) * 100;
            const centerPct = rawPct + elHalfPct;
            let finalPct = Math.round(rawPct * 10) / 10;
            if (Math.abs(centerPct - 50) < 2.2) {
              finalPct = Math.max(0, Math.round((50 - elHalfPct) * 10) / 10);
              snapHit = true;
            }
            const finalTop = Math.max(0, Math.round(startTopPx + dy));
            sel.addStyle({ left: `${finalPct}%`, top: `${finalTop}px` });
            coordText = snapHit ? `X: Orta (${finalPct}%) · Y: ${finalTop}px` : `X: ${finalPct}% · Y: ${finalTop}px`;
          } else {
            let nx = Math.round(startTr.x + dx);
            const ny = Math.round(startTr.y + dy);
            if (Math.abs(nx) < 8) {
              nx = 0;
              snapHit = true;
            }
            setTransformXYDeg(sel, nx, ny, startDeg);
            coordText = snapHit ? `X: 0px (Orta) · Y: ${ny}px` : `X: ${nx}px · Y: ${ny}px`;
          }
          if (ov) {
            ov.snapV.hidden = !snapHit;
            if (snapHit) {
              const centerScreenX = fRect.left - sRect.left + fRect.width / 2;
              ov.snapV.style.left = `${Math.round(centerScreenX)}px`;
            }
            ov.pill.textContent = coordText;
            ov.pill.style.left = `${Math.max(12, Math.min(sRect.width - 170, me.clientX - sRect.left + 14))}px`;
            ov.pill.style.top = `${Math.max(10, me.clientY - sRect.top - 34)}px`;
            ov.pill.hidden = false;
          }
          updateSelectionQuickbar(sel);
        };

        const onUp = () => {
          window.removeEventListener('pointermove', onMove, true);
          window.removeEventListener('pointerup', onUp, true);
          window.removeEventListener('pointercancel', onUp, true);
          if (ov) {
            ov.snapV.hidden = true;
            ov.pill.hidden = true;
          }
          renderEasyInspector(sel);
          markDirty(false);
        };

        window.addEventListener('pointermove', onMove, true);
        window.addEventListener('pointerup', onUp, true);
        window.addEventListener('pointercancel', onUp, true);
      });

      qb.addEventListener('click', (e) => {
        e.stopPropagation();
        const sel = editor?.getSelected?.();
        if (!sel || sel.get?.('type') === 'wrapper') return;
        const alignBtn = e.target.closest('[data-sq-align]');
        if (alignBtn) {
          applyBlockAlignment(sel, alignBtn.dataset.sqAlign);
          return;
        }
        const stepBtn = e.target.closest('[data-sq-step]');
        if (stepBtn) {
          const delta = Number(stepBtn.dataset.sqStep) || 0;
          const nextPct = Math.min(100, Math.max(20, getElementWidthPct(sel) + delta));
          applyBlockWidthPct(sel, nextPct, { silent: true });
          renderEasyInspector(sel);
          return;
        }
        const actBtn = e.target.closest('[data-sq-act]');
        if (actBtn) {
          applyComponentAction(sel, actBtn.dataset.sqAct);
          if (actBtn.dataset.sqAct === 'del') hideSelectionQuickbar();
          else setTimeout(() => updateSelectionQuickbar(editor?.getSelected?.()), 60);
        }
      });
    }
    return qb;
  };

  const hideSelectionQuickbar = () => {
    const qb = document.getElementById('tuval-sel-quickbar');
    if (qb) qb.hidden = true;
    document.querySelector('.artboard-stage')?.classList.remove('has-sel-quickbar');
  };

  const updateSelectionQuickbar = (comp) => {
    const qb = ensureSelectionQuickbar();
    const stage = document.querySelector('.artboard-stage');
    const frameEl = editor?.Canvas?.getFrameEl?.();
    if (!qb || !stage || !frameEl || !comp || comp.get?.('type') === 'wrapper') {
      hideSelectionQuickbar();
      return;
    }
    const tag = (comp.get?.('tagName') || '').toLowerCase();
    const cls = comp.getClasses?.() || [];
    if (['section', 'header', 'footer', 'nav'].includes(tag) || cls.includes('tv-wrap') || cls.includes('tv-cmp-range')) {
      hideSelectionQuickbar();
      return;
    }
    const el = comp.getEl?.();
    if (!el) {
      hideSelectionQuickbar();
      return;
    }
    const sRect = stage.getBoundingClientRect();
    const fRect = frameEl.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    if (eRect.width < 12 || eRect.height < 12) {
      hideSelectionQuickbar();
      return;
    }
    const scaleX = fRect.width / Math.max(1, frameEl.offsetWidth || fRect.width);
    const scaleY = fRect.height / Math.max(1, frameEl.offsetHeight || fRect.height);
    const leftX = fRect.left - sRect.left + eRect.left * scaleX;
    let topY = fRect.top - sRect.top + eRect.top * scaleY - 38;
    if (topY < 8) topY = fRect.top - sRect.top + eRect.bottom * scaleY + 8;
    if (topY > sRect.height - 38) topY = Math.max(8, sRect.height - 42);
    const clampedX = Math.max(10, Math.min(sRect.width - 340, leftX));

    const alignState = getElementAlignState(comp);
    qb.querySelectorAll('[data-sq-align]').forEach((b) => b.classList.toggle('is-active', b.dataset.sqAlign === alignState));
    const dimBadge = qb.querySelector('#tuval-sq-dim');
    if (dimBadge) dimBadge.textContent = `${getElementWidthPct(comp)}%`;
    qb.style.left = `${Math.round(clampedX)}px`;
    qb.style.top = `${Math.round(topY)}px`;
    qb.hidden = false;
    stage.classList.add('has-sel-quickbar');
  };

  // TUVAL v17.0: Figma Bottom Tool Dock State + Global Ctrl+V Image Paste Engine (shared by frameDoc & window)
  const setActiveDockTool = (toolId = 'select') => {
    activeDockPlaceTool = ['heading', 'text', 'button', 'frame', 'video'].includes(toolId) && freeDragOn ? toolId : '';
    document.querySelectorAll('#tuval-figma-dock [data-dock-tool]').forEach((b) => {
      if (b.dataset.dockTool === 'freedrag') {
        b.classList.toggle('is-active', freeDragOn);
      } else {
        b.classList.toggle('is-active', b.dataset.dockTool === (activeDockPlaceTool || 'select'));
      }
    });
    try {
      const doc = editor?.Canvas?.getDocument?.();
      if (doc?.body) doc.body.style.cursor = activeDockPlaceTool ? 'crosshair' : '';
    } catch {}
  };

  const handleImagePasteEvent = (e) => {
    const target = e.target;
    const isTextInput =
      (target && ['INPUT', 'TEXTAREA'].includes(target.tagName) && target.type !== 'file') ||
      Boolean(target?.isContentEditable);
    const items = Array.from(e.clipboardData?.items || []);
    const imgItem = items.find((it) => it.type && it.type.startsWith('image/'));
    if (!imgItem) return;
    if (isTextInput && target?.id !== 'media-url-input') return;
    const file = imgItem.getAsFile?.();
    if (!file) return;
    e.preventDefault();
    compressImageFile(file).then((dataUrl) => {
      if (!dataUrl) return;
      const ed = ensureInit();
      const sel = ed?.getSelected?.();
      const isImgSel = sel && (sel.is?.('image') || (sel.get?.('tagName') || '').toLowerCase() === 'img');
      const mm = document.getElementById('media-modal');
      if (mm && !mm.hidden) {
        applySelectedMediaImage(dataUrl, file.name || 'panodan-gorsel.webp');
        showToast('Panodan fotoğraf yapıştırıldı (WebP) ✓');
        return;
      }
      if (isImgSel) {
        setImageSrc(sel, dataUrl, file.name || 'panodan-gorsel.webp');
        renderEasyInspector(sel);
        markDirty(false);
        showToast('Seçili fotoğraf panodan değiştirildi ✓');
      } else {
        insertContentSmart(
          `<img class="tv-photo" src="${dataUrl}" alt="Panodan eklenen fotoğraf" style="width:min(680px,92%);margin:14px auto;">`,
          'Panodan Fotoğraf',
          'paste-image'
        );
        showToast('Panodan fotoğraf tuvale eklendi ✓');
      }
    });
  };

  const ensureInit = () => {
    if (initialized && editor) return editor;
    if (typeof window.grapesjs === 'undefined') {
      showToast('Görsel stüdyo motoru (GrapesJS) henüz yükleniyor…');
      return null;
    }

    const touchPlugins = typeof window['grapesjs-touch'] === 'function' ? ['grapesjs-touch'] : [];
    editor = window.grapesjs.init({
      container: '#gjs-canvas',
      height: '100%',
      width: '100%',
      plugins: touchPlugins,
      storageManager: false,
      noticeOnUnload: false,
      // CRITICAL: Target each component's unique #id FIRST so resizing/styling ONE image NEVER mutates shared classes (.tv-card-img, .tv-photo, .tv-card)!
      selectorManager: { componentFirst: true },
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
          { id: 'desktop', name: 'Esnek', width: '' },
          { id: 'wide', name: 'Masaüstü 1280px', width: '1280px' },
          { id: 'wide1440', name: 'Geniş 1440px', width: '1440px' },
          { id: 'tablet', name: 'Tablet', width: '768px', widthMedia: '900px' },
          { id: 'mobile', name: 'Mobil', width: '390px', widthMedia: '480px' },
        ],
      },
      panels: { defaults: [] },
    });

    VISUAL_BLOCKS.forEach((b) => {
      editor.Blocks.add(b.id, { label: b.label, category: b.category, content: b.content });
    });

    // Replace GrapesJS's default Asset Manager command so double-clicking ANY image opens our Kolay Fotoğraf Merkezi!
    editor.Commands.add('open-assets', {
      run(ed, sender, opts = {}) {
        const target = opts.target || ed.getSelected();
        if (target && target.getEl?.()?.closest?.('.tv-slider-cmp')) return;
        openMediaModal({ mode: 'replace-img', targetComp: target || null });
      },
    });

    const isDirectResizable = (comp) => {
      if (!comp || comp.get('type') === 'wrapper') return false;
      const tag = (comp.get('tagName') || '').toLowerCase();
      const cls = comp.getClasses ? comp.getClasses() : [];
      if (['section', 'header', 'footer', 'nav'].includes(tag) || cls.includes('tv-wrap') || cls.includes('tv-nav-in') || cls.includes('tv-cmp-range')) {
        return false;
      }
      if (freeDragOn) return true;
      return ['img', 'iframe', 'video', 'audio', 'div', 'button', 'a', 'h1', 'h2', 'h3', 'h4', 'p', 'blockquote', 'pre', 'form', 'table', 'ul', 'dialog'].includes(tag);
    };

    const RESIZE_HANDLES_CONFIG = {
      tl: 1,
      tc: 1,
      tr: 1,
      cl: 1,
      cr: 1,
      bl: 1,
      bc: 1,
      br: 1,
      autoHeight: false,
    };

    editor.on('component:selected', (comp) => {
      hideContextMenu();
      hideCanvasOverlayHud();
      if (comp && comp.get('type') !== 'wrapper') {
        ensureUniqueComponentId(comp);
        if (freeDragOn) ensureTransformableDisplay(comp);
        comp.set('resizable', isDirectResizable(comp) ? RESIZE_HANDLES_CONFIG : false);
      }
      renderBreadcrumb(comp);
      renderEasyInspector(comp);
      updateInlineSectionAdder(getTopLevelSectionComp(comp));
      updateSelectionQuickbar(comp);
      refreshLiveCodeDrawer();
    });
    editor.on('component:deselected', () => {
      hideContextMenu();
      hideCanvasOverlayHud();
      if (!editor.getSelected()) {
        renderBreadcrumb(null);
        renderEasyInspector(null);
        hideInlineSectionAdder();
        hideSelectionQuickbar();
        refreshLiveCodeDrawer();
      }
    });
    editor.on('component:resize:start', (ev) => {
      const target = ev?.target || editor.getSelected();
      if (target) ensureUniqueComponentId(target);
      hideInlineSectionAdder();
      hideSelectionQuickbar();
    });
    editor.on('component:update:components', () => {
      if (initialized) {
        markDirty(false);
        refreshLiveCodeDrawer();
      }
    });
    editor.on('style:property:update', () => {
      if (initialized) {
        markDirty(false);
        refreshLiveCodeDrawer();
      }
    });
    editor.on('component:update:content', () => {
      if (initialized) markDirty(false);
    });

    let dimHudTimer = null;
    const hideCanvasOverlayHud = () => {
      clearTimeout(dimHudTimer);
      try {
        const frameDoc = editor.Canvas.getDocument();
        const hud = frameDoc?.getElementById('tv-dim-hud');
        const snapV = frameDoc?.getElementById('tv-snap-v');
        const snapH = frameDoc?.getElementById('tv-snap-h');
        if (hud) hud.style.display = 'none';
        if (snapV) snapV.style.display = 'none';
        if (snapH) snapH.style.display = 'none';
      } catch {}
    };

    const updateCanvasOverlayHud = (comp, { showSnap = false } = {}) => {
      try {
        const frameDoc = editor.Canvas.getDocument();
        const el = comp?.getEl?.();
        if (!frameDoc || !el) return;
        const rect = el.getBoundingClientRect();
        const hud = frameDoc.getElementById('tv-dim-hud');
        if (hud) {
          hud.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)} px`;
          hud.style.left = `${Math.max(8, rect.left + rect.width / 2)}px`;
          hud.style.top = `${Math.max(8, rect.top - 28)}px`;
          hud.style.display = 'block';
          clearTimeout(dimHudTimer);
          dimHudTimer = setTimeout(hideCanvasOverlayHud, 900);
        }
        const snapV = frameDoc.getElementById('tv-snap-v');
        const snapH = frameDoc.getElementById('tv-snap-h');
        if (showSnap && el.parentElement) {
          const pRect = el.parentElement.getBoundingClientRect();
          if (snapV) {
            const elMidX = rect.left + rect.width / 2;
            const pMidX = pRect.left + pRect.width / 2;
            if (Math.abs(elMidX - pMidX) <= 14) {
              snapV.style.left = `${Math.round(pMidX)}px`;
              snapV.style.display = 'block';
            } else {
              snapV.style.display = 'none';
            }
          }
          if (snapH) {
            const elMidY = rect.top + rect.height / 2;
            const pMidY = pRect.top + pRect.height / 2;
            if (Math.abs(elMidY - pMidY) <= 10) {
              snapH.style.top = `${Math.round(pMidY)}px`;
              snapH.style.display = 'block';
            } else {
              snapH.style.display = 'none';
            }
          }
        } else {
          if (snapV) snapV.style.display = 'none';
          if (snapH) snapH.style.display = 'none';
        }
      } catch {}
    };

    editor.on('component:drag:start', (ev) => {
      ensureTransformableDisplay(ev?.target || editor.getSelected());
      hideSelectionQuickbar();
    });
    editor.on('component:drag', (ev) => {
      const target = ev?.target || editor.getSelected();
      ensureTransformableDisplay(target);
      updateCanvasOverlayHud(target, { showSnap: true });
    });
    editor.on('component:drag:end', (ev) => {
      hideCanvasOverlayHud();
      const target = ev?.target || editor.getSelected();
      // Magnetic Horizontal Center Snap: releasing near parent midpoint cleanly centers with responsive margin:0 auto (1:1 parity on 1440px live preview!)
      try {
        const el = target?.getEl?.();
        if (el && el.parentElement) {
          const rect = el.getBoundingClientRect();
          const pRect = el.parentElement.getBoundingClientRect();
          const diffX = Math.abs(rect.left + rect.width / 2 - (pRect.left + pRect.width / 2));
          const st = target.getStyle?.() || {};
          const curTr = parseTranslateXY(st.transform || '');
          if (diffX <= 14 && (curTr.x !== 0 || st.position === 'absolute')) {
            const curDeg = parseRotateDeg(st.transform || '');
            if (st.position === 'absolute') {
              target.removeStyle('position');
              target.removeStyle('left');
              target.removeStyle('top');
            }
            setTransformXYDeg(target, 0, curTr.y, curDeg);
            target.addStyle({ 'margin-left': 'auto', 'margin-right': 'auto' });
            showToast('Tam ortaya mıknatıslandı (1440px uyumlu) ⌖');
          }
        }
      } catch {}
      if (initialized) {
        renderEasyInspector(editor.getSelected());
        updateSelectionQuickbar(editor.getSelected());
        markDirty(false);
      }
    });
    editor.on('component:resize', (ev) => {
      updateCanvasOverlayHud(ev?.target || editor.getSelected(), { showSnap: false });
    });
    editor.on('component:resize:end', (ev) => {
      hideCanvasOverlayHud();
      const target = ev?.target || editor.getSelected();
      // Convert fixed px width written by GrapesJS resizer into responsive % width so Studio & 1440px Live Preview match 1:1!
      try {
        const el = target?.getEl?.();
        const st = target?.getStyle?.() || {};
        if (target && el && el.parentElement && typeof st.width === 'string' && st.width.endsWith('px')) {
          const pW = getParentContentWidth(el);
          const eW = el.getBoundingClientRect().width || 0;
          if (pW > 80 && eW > 24) {
            const pct = Math.min(100, Math.max(15, Math.round((eW / pW) * 100)));
            const cls = target.getClasses?.() || [];
            const next = { width: `${pct}%`, 'max-width': '100%' };
            if (cls.includes('tv-video-frame')) {
              next['padding-bottom'] = '0px';
              if (!st['aspect-ratio'] || st['aspect-ratio'] === '16 / 9') {
                next.height = 'auto';
                next['aspect-ratio'] = '16 / 9';
              }
            }
            if (!st['margin-left'] && !st['margin-right']) {
              next['margin-left'] = 'auto';
              next['margin-right'] = 'auto';
            }
            target.addStyle(next);
          }
        }
      } catch {}
      if (initialized) {
        renderEasyInspector(editor.getSelected());
        updateSelectionQuickbar(editor.getSelected());
        markDirty(false);
      }
    });

    editor.on('load', () => {
      const frameDoc = editor.Canvas.getDocument();
      if (!frameDoc?.body) return;

      // Inject studio-only visual drop/snap overlays & Figma-grade selection outline directly on <html> (OUTSIDE <body> so exported HTML stays 100% pure!)
      if (!frameDoc.getElementById('tv-studio-guide-css')) {
        const st = frameDoc.createElement('style');
        st.id = 'tv-studio-guide-css';
        st.textContent = `
          .gjs-selected { outline: 1.5px solid #4c74ff !important; outline-offset: -1.5px !important; }
          .gjs-hovered { outline: 1px solid rgba(76, 116, 255, 0.58) !important; outline-offset: -1px !important; }
          #tv-drop-line { position: fixed; left: 10px; right: 10px; height: 2.5px; background: #4c74ff; z-index: 99999; pointer-events: none; display: none; border-radius: 99px; box-shadow: 0 0 0 4px rgba(76,116,255,0.22); }
          #tv-drop-line::after { content: attr(data-label); position: absolute; left: 50%; top: -12px; transform: translateX(-50%); background: #4c74ff; color: #ffffff; font: 700 11px/1 'Plus Jakarta Sans', system-ui, sans-serif; padding: 5px 11px; border-radius: 99px; white-space: nowrap; box-shadow: 0 6px 18px rgba(76,116,255,0.42); }
          #tv-drop-box { position: fixed; border: 2px dashed #4c74ff; background: rgba(76,116,255,0.09); z-index: 99998; pointer-events: none; display: none; border-radius: 12px; }
          #tv-drop-box::after { content: '+ Kutunun İçine Bırak'; position: absolute; top: 8px; right: 8px; background: #4c74ff; color: #ffffff; font: 700 11px/1 'Plus Jakarta Sans', system-ui, sans-serif; padding: 5px 10px; border-radius: 99px; box-shadow: 0 4px 12px rgba(76,116,255,0.35); }
          #tv-snap-v { position: fixed; top: 0; bottom: 0; width: 1.5px; background: #ff2e63; z-index: 99997; pointer-events: none; display: none; }
          #tv-snap-v::after { content: 'ORTA'; position: absolute; top: 10px; left: 50%; transform: translateX(-50%); background: #ff2e63; color: #fff; font: 700 9px/1 'JetBrains Mono', monospace; padding: 3px 6px; border-radius: 99px; }
          #tv-snap-h { position: fixed; left: 0; right: 0; height: 1.5px; background: #ff2e63; z-index: 99997; pointer-events: none; display: none; }
          #tv-dim-hud { position: fixed; transform: translateX(-50%); background: rgba(14, 15, 20, 0.94); color: #f8fafc; border: 1px solid rgba(76, 116, 255, 0.45); font: 700 11px/1 'JetBrains Mono', monospace; padding: 5px 9px; border-radius: 7px; z-index: 99999; pointer-events: none; display: none; white-space: nowrap; box-shadow: 0 8px 20px rgba(0,0,0,0.38); }
          .tv-video-frame iframe, .tv-map-frame iframe { pointer-events: none !important; }
        `;
        frameDoc.head.appendChild(st);
      }

      // Framer / Webflow-style Inline Hover "+ Buraya Ekle" Floating Bar between sections (lives in parent overlay!)
      let inlineHoverRaf = 0;
      frameDoc.addEventListener('mousemove', (e) => {
        if (e.buttons !== 0) return;
        if (inlineHoverRaf) return;
        inlineHoverRaf = requestAnimationFrame(() => {
          inlineHoverRaf = 0;
          const hit = findGjsComponentByDom(e.target);
          const topSec = getTopLevelSectionComp(hit);
          if (topSec && (topSec.get('tagName') || '').toLowerCase() !== 'header') {
            updateInlineSectionAdder(topSec);
          } else if (!editor.getSelected()) {
            hideInlineSectionAdder();
          }
        });
      });
      frameDoc.defaultView?.addEventListener('scroll', () => {
        if (inlineHoveredSec) updateInlineSectionAdder(inlineHoveredSec);
        const sel = editor?.getSelected?.();
        if (sel) updateSelectionQuickbar(sel);
      }, { passive: true });
      const ensureOverlayEl = (id) => {
        let el = frameDoc.getElementById(id);
        if (!el) {
          el = frameDoc.createElement('div');
          el.id = id;
          frameDoc.documentElement.appendChild(el);
        }
        return el;
      };
      const dropLine = ensureOverlayEl('tv-drop-line');
      const dropBox = ensureOverlayEl('tv-drop-box');
      ensureOverlayEl('tv-snap-v');
      ensureOverlayEl('tv-snap-h');
      ensureOverlayEl('tv-dim-hud');

      const clearDropGuides = () => {
        dropLine.style.display = 'none';
        dropBox.style.display = 'none';
        activeDropPlan = null;
      };

      const computeSpatialDrop = (e) => {
        const types = Array.from(e.dataTransfer?.types || []);
        const isFile = types.includes('Files');
        const isTuval = types.includes('text/x-tuval-block') || types.includes('text/x-tuval-icon') || isFile;
        if (!isTuval) return null;

        let comp = findGjsComponentByDom(e.target);
        if (!comp || comp.get('type') === 'wrapper') {
          return { mode: 'append', target: editor.getWrapper(), rect: null };
        }
        // If hovering over an image during file drag, highlight replacing that image!
        if (isFile && (comp.get('tagName') || '').toLowerCase() === 'img') {
          const r = comp.getEl()?.getBoundingClientRect();
          return { mode: 'replace-img', target: comp, rect: r };
        }
        // For section-level blocks or text leaves, snap nicely to section/card boundaries
        const el = comp.getEl?.();
        const rect = el?.getBoundingClientRect?.();
        if (!rect || rect.height < 4) return { mode: 'append', target: editor.getWrapper(), rect: null };

        const relY = (e.clientY - rect.top) / Math.max(1, rect.height);
        if (isDropContainerComp(comp) && relY > 0.24 && relY < 0.76) {
          return { mode: 'inside', target: comp, rect };
        }
        // Walk up to meaningful block if inside a small inline text leaf
        let anchor = comp;
        const tag = (anchor.get('tagName') || '').toLowerCase();
        if (['span', 'strong', 'em', 'small', 'a'].includes(tag) && anchor.parent() && anchor.parent().get('type') !== 'wrapper') {
          anchor = anchor.parent();
        }
        const aRect = anchor.getEl?.()?.getBoundingClientRect?.() || rect;
        const aRelY = (e.clientY - aRect.top) / Math.max(1, aRect.height);
        return { mode: aRelY < 0.5 ? 'before' : 'after', target: anchor, rect: aRect };
      };

      frameDoc.addEventListener('dragover', (e) => {
        const plan = computeSpatialDrop(e);
        if (!plan) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
        activeDropPlan = plan;

        if (plan.mode === 'inside' && plan.rect) {
          dropLine.style.display = 'none';
          dropBox.style.display = 'block';
          dropBox.style.left = `${plan.rect.left}px`;
          dropBox.style.top = `${plan.rect.top}px`;
          dropBox.style.width = `${plan.rect.width}px`;
          dropBox.style.height = `${plan.rect.height}px`;
        } else if (plan.mode === 'replace-img' && plan.rect) {
          dropLine.style.display = 'none';
          dropBox.style.display = 'block';
          dropBox.style.left = `${plan.rect.left}px`;
          dropBox.style.top = `${plan.rect.top}px`;
          dropBox.style.width = `${plan.rect.width}px`;
          dropBox.style.height = `${plan.rect.height}px`;
        } else if ((plan.mode === 'before' || plan.mode === 'after') && plan.rect) {
          dropBox.style.display = 'none';
          dropLine.style.display = 'block';
          dropLine.style.left = `${Math.max(6, plan.rect.left)}px`;
          dropLine.style.right = `${Math.max(6, frameDoc.documentElement.clientWidth - plan.rect.right)}px`;
          dropLine.style.top = `${Math.max(6, plan.mode === 'before' ? plan.rect.top : plan.rect.bottom)}px`;
          dropLine.setAttribute('data-label', plan.mode === 'before' ? '↑ Buraya Bırak' : '↓ Buraya Bırak');
        } else {
          dropBox.style.display = 'none';
          dropLine.style.display = 'block';
          dropLine.style.left = '16px';
          dropLine.style.right = '16px';
          dropLine.style.top = `${Math.max(18, frameDoc.documentElement.clientHeight - 28)}px`;
          dropLine.setAttribute('data-label', '+ Sayfa Sonuna Bırak');
        }
      });

      frameDoc.addEventListener('dragleave', (e) => {
        if (!e.relatedTarget || e.relatedTarget === frameDoc.documentElement) clearDropGuides();
      });

      frameDoc.addEventListener('drop', (e) => {
        const plan = activeDropPlan || computeSpatialDrop(e);
        const bid = e.dataTransfer?.getData('text/x-tuval-block');
        const iid = e.dataTransfer?.getData('text/x-tuval-icon');
        const files = e.dataTransfer?.files ? Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith('image/')) : [];
        clearDropGuides();

        if (files.length > 0) {
          e.preventDefault();
          const file = files[0];
          compressImageFile(file).then((dataUrl) => {
            if (plan?.mode === 'replace-img' && plan.target) {
              plan.target.addAttributes({ src: dataUrl, alt: file.name });
              editor.select(plan.target);
              renderEasyInspector(plan.target);
              markDirty(false);
              showToast(`Fotoğraf değiştirildi: ${file.name} ✓`);
            } else {
              const imgHtml = `<img class="tv-photo" src="${dataUrl}" alt="${file.name.replace(/"/g, '&quot;')}" style="max-height:420px;">`;
              insertContentSmart(imgHtml, file.name, 'drop-image', plan);
            }
          });
          return;
        }
        if (bid) {
          e.preventDefault();
          insertBlockById(bid, plan);
        } else if (iid) {
          e.preventDefault();
          insertIconById(iid, plan);
        }
      });

      // Custom Right-Click Context Menu on Canvas Elements
      frameDoc.addEventListener('contextmenu', (e) => {
        const comp = findGjsComponentByDom(e.target);
        if (!comp || comp.get('type') === 'wrapper') return;
        e.preventDefault();
        editor.select(comp);
        const frameEl = editor.Canvas.getFrameEl();
        const fRect = frameEl ? frameEl.getBoundingClientRect() : { left: 0, top: 0 };
        openContextMenu(comp, fRect.left + e.clientX, fRect.top + e.clientY);
      });

      // Double-Click ANY Image on Canvas (capture phase!) -> Instantly open Kolay Fotoğraf Merkezi to swap it!
      frameDoc.addEventListener('dblclick', (e) => {
        const comp = findGjsComponentByDom(e.target);
        if (!comp) return;
        const isImgEl = comp.is?.('image') || (comp.get?.('tagName') || '').toLowerCase() === 'img';
        const insideCompare = Boolean(e.target?.closest?.('.tv-slider-cmp'));
        if (isImgEl && !insideCompare) {
          e.preventDefault();
          e.stopPropagation();
          editor.select(comp);
          openMediaModal({ mode: 'replace-img', targetComp: comp });
        }
      }, true);

      // Global Ctrl+V Image Paste directly inside Canvas!
      frameDoc.addEventListener('paste', (e) => handleImagePasteEvent(e));

      frameDoc.addEventListener('click', (e) => {
        hideContextMenu();
        if (activeDockPlaceTool) {
          const tool = activeDockPlaceTool;
          const map = {
            heading: { html: `<h2 class="tv-h2" style="margin:0;">Yeni Başlık</h2>`, label: 'Başlık (H2)' },
            text: { html: `<p style="margin:0;color:var(--tv-muted);max-width:440px;">Metninizi düzenlemek için çift tıklayın.</p>`, label: 'Paragraf Metni' },
            button: { html: `<a href="#iletisim" class="tv-btn">Hemen Başla →</a>`, label: 'Buton (CTA)' },
            frame: { html: `<div class="tv-card" style="width:320px;min-height:140px;display:flex;flex-direction:column;gap:8px;"><h3>Yeni Çerçeve</h3><p>İçine görsel, buton veya metin sürükleyebilirsin.</p></div>`, label: 'Auto-Layout Çerçeve' },
            video: { html: `<div class="tv-video-frame" style="width:520px;max-width:94%;" data-tv-video="https://www.youtube.com/watch?v=LXb3EKWsInQ"><iframe src="https://www.youtube.com/embed/LXb3EKWsInQ" title="Tanıtım Videosu" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`, label: 'Canlı Video' },
          };
          const spec = map[tool];
          if (spec) {
            e.preventDefault();
            e.stopPropagation();
            const hit = findGjsComponentByDom(e.target);
            const hostSec = getTopLevelSectionComp(hit) || editor.getWrapper();
            const hRect = hostSec?.getEl?.()?.getBoundingClientRect?.() || { left: 0, top: 0 };
            insertContentSmart(
              spec.html,
              spec.label,
              `dock-${tool}`,
              { mode: 'free', target: hostSec, relX: Math.max(8, Math.round(e.clientX - hRect.left - 40)), relY: Math.max(8, Math.round(e.clientY - hRect.top - 18)) },
              { isSectionBlock: false }
            );
            setActiveDockTool('select');
          }
        }
      });

      // Canvas Keyboard Power Shortcuts (Ctrl+D, Ctrl+Shift+C/V, Esc, Alt+Up/Down, Arrows, Del)
      frameDoc.addEventListener('keydown', (e) => {
        const t = e.target;
        const isTyping = Boolean(
          t?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t?.tagName || '')
        );
        const key = e.key.toLowerCase();
        if ((e.ctrlKey || e.metaKey) && e.key === '\\') {
          e.preventDefault();
          document.getElementById('v-focus-canvas-btn')?.click();
          return;
        }
        if (isTyping) return;
        const sel = editor.getSelected();
        if ((e.ctrlKey || e.metaKey) && !e.shiftKey && key === 'v' && crossPageClipboard?.html) {
          e.preventDefault();
          pasteComponentFromClipboard();
          return;
        }
        if (!sel || sel.get('type') === 'wrapper') return;

        if ((e.ctrlKey || e.metaKey) && !e.shiftKey && key === 'c') {
          e.preventDefault();
          copyComponentToClipboard(sel);
        } else if ((e.ctrlKey || e.metaKey) && !e.shiftKey && key === 'x') {
          e.preventDefault();
          if (copyComponentToClipboard(sel)) applyComponentAction(sel, 'del');
        } else if ((e.ctrlKey || e.metaKey) && key === 'd') {
          e.preventDefault();
          applyComponentAction(sel, 'dup');
        } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && key === 'c') {
          e.preventDefault();
          copyStyleFrom(sel);
        } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && key === 'v') {
          e.preventDefault();
          pasteStyleTo(sel);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          applyComponentAction(sel, 'parent');
        } else if (e.altKey && e.key === 'ArrowUp') {
          e.preventDefault();
          applyComponentAction(sel, 'up');
        } else if (e.altKey && e.key === 'ArrowDown') {
          e.preventDefault();
          applyComponentAction(sel, 'down');
        } else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) && !e.altKey && !e.ctrlKey) {
          e.preventDefault();
          const step = e.shiftKey ? 10 : 2;
          const cur = parseTranslateXY(sel.getStyle()?.transform || '');
          const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
          const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
          setTranslateXY(sel, cur.x + dx, cur.y + dy);
        } else if (e.key === 'Delete') {
          e.preventDefault();
          applyComponentAction(sel, 'del');
        }
      });

      scheduleAuditScore();
    });

    loadTemplate(currentTemplateId, { silent: true, pushHistory: false });
    initialized = true;
    // Start in canonical proportional 1280px desktop mode so collapsing panels scales the site proportionally with zero reflow!
    editor.setDevice('wide');
    proportionalZoomMode = 'fit1280';
    setTimeout(() => applyProportionalFitZoom(editor, 1280), 90);
    setTimeout(() => applyProportionalFitZoom(editor, 1280), 320);
    renderBreadcrumb(null);
    renderEasyInspector(null);
    renderPageTabs();
    syncClipboardUI();
    return editor;
  };

  const insertContentSmart = (htmlContent, labelText, blockTrackId = '', dropPlan = null, { isSectionBlock = false } = {}) => {
    const ed = ensureInit();
    if (!ed) return;
    let target = null;

    if (dropPlan && dropPlan.target && dropPlan.mode !== 'append') {
      const tComp = dropPlan.target;
      if (dropPlan.mode === 'free') {
        // Figma / Canva Drop-Anywhere Free X/Y Placement!
        const host = tComp;
        if (host.get?.('type') !== 'wrapper') {
          ensureUniqueComponentId(host);
          const curPos = host.getStyle?.()?.position;
          if (!curPos || curPos === 'static') host.addStyle({ position: 'relative' });
        }
        const cleanHtml = unwrapForNestedContainer(htmlContent, false);
        const added = host.components().add(cleanHtml);
        target = Array.isArray(added) ? added[0] : added;
        if (target) {
          ensureUniqueComponentId(target);
          const hostW = host.getEl?.()?.getBoundingClientRect?.().width || 720;
          const xPx = Math.min(Math.max(8, Math.round(dropPlan.relX || 40)), Math.max(8, Math.round(hostW - 140)));
          const leftPct = Math.min(82, Math.max(2, Math.round((xPx / Math.max(120, hostW)) * 1000) / 10));
          const yPx = Math.max(8, Math.round(dropPlan.relY || 40));
          target.addStyle({
            position: 'absolute',
            left: `${leftPct}%`,
            top: `${yPx}px`,
            'z-index': '12',
            'max-width': '90%',
          });
          if (!freeDragOn) {
            freeDragOn = true;
            document.getElementById('v-freedrag-btn')?.classList.add('is-active');
            ed.setDragMode('translate');
          }
        }
      } else if (dropPlan.mode === 'inside') {
        // If user clicked "+ İçine Ekle" on a <section>, insert directly into its inner .tv-wrap so no extra wrapper div is created!
        let dest = tComp;
        if ((tComp.get('tagName') || '').toLowerCase() === 'section') {
          const innerWrap = tComp.find?.('.tv-wrap')?.[0];
          if (innerWrap) dest = innerWrap;
        }
        const cleanHtml = prepareCleanElementHtml(htmlContent, { isSectionBlock, targetParent: dest });
        const added = dest.components().add(cleanHtml);
        target = Array.isArray(added) ? added[0] : added;
      } else if (tComp.parent()) {
        const parent = tComp.parent();
        const isWrapInSection =
          !isSectionBlock &&
          (tComp.getClasses?.() || []).includes('tv-wrap') &&
          (parent.get?.('tagName') || '').toLowerCase() === 'section';
        if (isWrapInSection) {
          const cleanHtml = prepareCleanElementHtml(htmlContent, { isSectionBlock: false, targetParent: tComp });
          const at = dropPlan.mode === 'before' ? 0 : tComp.components().length;
          const added = tComp.components().add(cleanHtml, { at });
          target = Array.isArray(added) ? added[0] : added;
        } else {
          const at = dropPlan.mode === 'before' ? Math.max(0, tComp.index()) : tComp.index() + 1;
          const cleanHtml = prepareCleanElementHtml(htmlContent, { isSectionBlock, targetParent: parent });
          const added = parent.components().add(cleanHtml, { at });
          target = Array.isArray(added) ? added[0] : added;
        }
      }
    }

    if (!target) {
      const sel = ed.getSelected();
      if (sel && sel.get('type') !== 'wrapper' && sel.parent()) {
        // For section blocks, walk up to top-level section so a new section NEVER nests inside a paragraph or button!
        let anchor = sel;
        if (isSectionBlock) {
          while (anchor.parent() && anchor.parent().get('type') !== 'wrapper') {
            anchor = anchor.parent();
          }
          const parent = anchor.parent();
          const idx = anchor.index();
          const added = parent.components().add(htmlContent, { at: idx + 1 });
          target = Array.isArray(added) ? added[0] : added;
        } else if (isDropContainerComp(sel)) {
          // Non-section element while a card/box/column is selected: insert pure unwrapped element cleanly INSIDE it (zero redundant div!)
          const cleanHtml = prepareCleanElementHtml(htmlContent, { isSectionBlock: false, targetParent: sel });
          const added = sel.components().add(cleanHtml);
          target = Array.isArray(added) ? added[0] : added;
        } else if ((sel.get('tagName') || '').toLowerCase() === 'section') {
          // Non-section element while a <section> is selected: insert cleanly inside its .tv-wrap (no nested wrapper div!)
          const innerWrap = sel.find?.('.tv-wrap')?.[0] || sel;
          const cleanHtml = prepareCleanElementHtml(htmlContent, { isSectionBlock: false, targetParent: innerWrap });
          const added = innerWrap.components().add(cleanHtml);
          target = Array.isArray(added) ? added[0] : added;
        } else {
          // Leaf element selected: insert unwrapped pure element right AFTER it inside the same parent!
          const parent = anchor.parent();
          const idx = anchor.index();
          const cleanHtml = prepareCleanElementHtml(htmlContent, { isSectionBlock: false, targetParent: parent });
          const added = parent.components().add(cleanHtml, { at: idx + 1 });
          target = Array.isArray(added) ? added[0] : added;
        }
      } else {
        // Nothing selected: insert right after the section currently visible in the center of viewport (NOT blindly at page bottom!)
        const wrapper = ed.getWrapper();
        const children = wrapper.components();
        let inserted = false;
        const cleanTopHtml = prepareCleanElementHtml(htmlContent, { isSectionBlock, targetParent: wrapper });
        try {
          const frameDoc = ed.Canvas?.getDocument?.();
          const fEl = ed.Canvas?.getFrameEl?.();
          if (frameDoc && fEl) {
            const hit = frameDoc.elementFromPoint(
              Math.max(40, (fEl.offsetWidth || 600) / 2),
              Math.max(80, Math.min((fEl.offsetHeight || 500) * 0.45, 360))
            );
            const hitComp = findGjsComponentByDom(hit);
            const visSec = getTopLevelSectionComp(hitComp);
            if (visSec && visSec.parent() === wrapper) {
              const isFoot =
                (visSec.get('tagName') || '').toLowerCase() === 'footer' ||
                (visSec.getClasses?.() || []).includes('tv-footer');
              const at = isFoot ? Math.max(0, visSec.index()) : visSec.index() + 1;
              const added = children.add(cleanTopHtml, { at });
              target = Array.isArray(added) ? added[0] : added;
              inserted = true;
            }
          }
        } catch {}

        if (!inserted) {
          const lastChild = children.length ? children.at(children.length - 1) : null;
          const lastIsFooter =
            isSectionBlock &&
            lastChild &&
            ((lastChild.get('tagName') || '').toLowerCase() === 'footer' ||
              (lastChild.getClasses?.() || []).includes('tv-footer'));
          const added = lastIsFooter
            ? children.add(cleanTopHtml, { at: Math.max(0, children.length - 1) })
            : wrapper.append(cleanTopHtml);
          target = Array.isArray(added) ? added[0] : added;
        }
        if (blockTrackId) appendedBlocks.push(blockTrackId);
      }
    }

    if (target) {
      // If a non-section element landed inside <section><div class="tv-wrap"><widget>, auto-select the real inner widget so Quick-Bar & resize handles open immediately!
      if (!isSectionBlock && (target.get?.('tagName') || '').toLowerCase() === 'section') {
        const innerFocus = target.find?.('.tv-video-frame, .tv-map-frame, .tv-audio-box, .tv-slider-cmp, .tv-card, img')?.[0];
        if (innerFocus) target = innerFocus;
      }
      if (!isSectionBlock && (target.getClasses?.() || []).includes('tv-wrap') && target.components?.().length === 1) {
        target = target.components().at(0);
      }
      ensureUniqueComponentId(target);
      ed.select(target);
      try {
        const el = target.getEl?.();
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const prevSh = el.style.boxShadow;
          el.style.boxShadow = '0 0 0 3px rgba(76, 116, 255, 0.55)';
          setTimeout(() => {
            el.style.boxShadow = prevSh;
          }, 750);
        }
      } catch {}
    }
    markDirty(false);
    showToast(`"${labelText}" eklendi ✓`);
  };

  const insertBlockById = (blockId, dropPlan = null) => {
    const b = VISUAL_BLOCKS.find((x) => x.id === blockId);
    if (!b) return;
    insertContentSmart(b.content, b.label, b.id, dropPlan, { isSectionBlock: b.catKey === 'sections' });
  };

  const insertIconById = (iconId, dropPlan = null) => {
    const ic = QUICK_ICONS.find((x) => x.id === iconId);
    if (!ic) return;
    const html = `<span style="display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:10px;background-color:var(--tv-surface);border:1px solid var(--tv-border);color:var(--tv-accent);margin:6px;">${ic.svg}</span>`;
    insertContentSmart(html, `${ic.label} İkonu`, '', dropPlan, { isSectionBlock: false });
  };

  const syncPaletteUIHighlights = () => {
    document.querySelectorAll('[data-remix-id]').forEach((b) => {
      b.classList.toggle('is-active', !customPalette && b.dataset.remixId === currentRemixId);
    });
    document.querySelectorAll('[data-vtpl-id]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.vtplId === currentTemplateId);
    });
    const qwRemix = document.getElementById('qw-remix');
    if (qwRemix && !customPalette) qwRemix.value = currentRemixId;
    if (customPalette?.accent) {
      const inp = document.getElementById('cp-accent-input');
      const hexLbl = document.getElementById('cp-accent-hex');
      if (inp) inp.value = customPalette.accent;
      if (hexLbl) hexLbl.textContent = customPalette.accent.toUpperCase();
    }
  };

  const applyRemix = (remixId, { silent = false, pushHistory = true } = {}) => {
    const ed = ensureInit();
    if (!ed) return;
    saveCurrentCanvasToActivePage();
    currentRemixId = remixId;
    customPalette = null;
    loadCanvasFromPage(ed, pages[activePageIdx]);
    syncPaletteUIHighlights();
    renderEasyInspector(ed.getSelected());
    markDirty(pushHistory);
    if (!silent) {
      const themeObj = BRAND_REMIX_THEMES.find((x) => x.id === remixId);
      showToast(`Renk paleti uygulandı: ${themeObj?.name || remixId}`);
    }
  };

  const applyCustomPalette = (palConfig, { silent = false } = {}) => {
    const ed = ensureInit();
    if (!ed || !palConfig?.accent) return;
    saveCurrentCanvasToActivePage();
    customPalette = {
      name: palConfig.name || 'Özel Marka Paleti',
      accent: palConfig.accent,
      surfaceMode: palConfig.surfaceMode || 'light',
      radius: palConfig.radius || '12px',
      fontStyle: palConfig.fontStyle || 'sans',
    };
    loadCanvasFromPage(ed, pages[activePageIdx]);
    syncPaletteUIHighlights();
    renderEasyInspector(ed.getSelected());
    markDirty(false);
    if (!silent) {
      showToast(`Özel WCAG marka paleti uygulandı (${customPalette.accent.toUpperCase()})`);
    }
  };

  const loadTemplate = (templateId, { silent = false, pushHistory = true, remixOverride = '' } = {}) => {
    const tpl =
      templateId === 'bos-proje'
        ? BLANK_PROJECT_TEMPLATE
        : VISUAL_TEMPLATES.find((t) => t.id === templateId) || VISUAL_TEMPLATES[0];
    const ed = editor || ensureInit();
    if (!ed) return;
    currentTemplateId = tpl.id;
    currentSiteName = tpl.name;
    currentRemixId = remixOverride || tpl.defaultRemix || 'swiss-paper';
    customPalette = null;
    appendedBlocks = [];
    pages = [{ id: 'index', title: 'Ana Sayfa', filename: 'index.html', html: tpl.html, css: '' }];
    activePageIdx = 0;

    suppressMutation = true;
    try {
      ed.setComponents(tpl.html);
      ed.setStyle(getActiveBaseCss());
    } finally {
      suppressMutation = false;
    }
    syncPaletteUIHighlights();
    const nameInput = document.getElementById('project-name');
    if (nameInput) nameInput.value = currentSiteName;
    renderPageTabs();
    updateArtboardMeta();
    renderEasyInspector(null);
    scheduleAuditScore();
    onPagesChanged?.(pages, { reset: true });
    if (!silent) {
      markDirty(pushHistory);
      showToast(`Şablon yüklendi: ${tpl.name}`);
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

  const runAutonomousWizard = ({ brand, city, headline, sub, cta, email, phone, tplId, remixId, includePages }) => {
    const tpl = VISUAL_TEMPLATES.find((t) => t.id === tplId) || VISUAL_TEMPLATES[0];
    const ed = ensureInit();
    if (!ed) return;

    const generatedPages = generateAutonomousMultiPageSite({
      tplId: tpl.id,
      brand,
      city,
      headline,
      sub,
      cta,
      email,
      phone,
      includePages,
    });

    currentTemplateId = tpl.id;
    currentRemixId = remixId || tpl.defaultRemix || 'swiss-paper';
    customPalette = null;
    currentSiteName = brand ? `${brand} — Web Sitesi` : tpl.name;
    appendedBlocks = [];
    pages = generatedPages.map((p) => ({ ...p, css: '' }));
    activePageIdx = 0;

    suppressMutation = true;
    try {
      ed.setComponents(pages[0].html);
      ed.setStyle(getActiveBaseCss());
    } finally {
      suppressMutation = false;
    }

    const nameInput = document.getElementById('project-name');
    if (nameInput) nameInput.value = currentSiteName;
    syncPaletteUIHighlights();
    renderPageTabs();
    updateArtboardMeta();
    renderEasyInspector(null);
    onPagesChanged?.(pages, { autonomous: true });
    markDirty(true);
    showToast(`"${brand || tpl.name}" için ${pages.length} sayfalı site otonom olarak oluşturuldu`);
  };

  const getCleanCode = async () => {
    const ed = ensureInit();
    if (!ed) return null;
    saveCurrentCanvasToActivePage();
    const allPagesExtraCss = pages
      .map((p) => String(p.css || '').trim())
      .filter(Boolean)
      .join('\n');
    const mergedRawCss = `${getActiveBaseCss()}${allPagesExtraCss ? `\n${allPagesExtraCss}` : ''}`;
    const fontImportsCss = buildGoogleFontImportsCss(mergedRawCss);
    const siteName = document.getElementById('project-name')?.value?.trim() || currentSiteName;

    const formattedPages = [];
    let sharedCss = '';
    for (let i = 0; i < pages.length; i++) {
      const pg = pages[i];
      const fmt = await buildFormattedVisualCode({
        rawHtml: pg.html,
        rawCss: mergedRawCss,
        remixId: currentRemixId,
        customPalette,
        name: siteName,
      });
      if (i === 0 || !sharedCss) sharedCss = `${fontImportsCss}${fmt.css}`;
      formattedPages.push({ title: pg.title, filename: pg.filename, html: fmt.html });
    }

    const indexPage = formattedPages.find((p) => p.filename === 'index.html') || formattedPages[0];
    return {
      name: siteName,
      remixId: currentRemixId,
      customPalette,
      html: indexPage.html,
      css: sharedCss,
      pages: formattedPages,
    };
  };

  const getShareData = () => {
    const ed = ensureInit();
    if (!ed) return null;
    saveCurrentCanvasToActivePage();
    const rawHtml = ed.getHtml() || '';
    const rawCss = ed.getCss() || '';
    const baseCss = getActiveBaseCss();
    const extraCss = extractExtraVisualCss(rawCss, currentRemixId, customPalette);
    const allExtraCss = [extraCss, ...pages.map((p) => p.css || '')].filter(Boolean).join('\n');
    const mergedCss = `${baseCss}\n${allExtraCss}`;
    const html = cleanVisualHtml(rawHtml, mergedCss);
    const fontImportsCss = buildGoogleFontImportsCss(mergedCss);
    const sharedStylesCss = `${fontImportsCss}${baseCss.trim()}${extraCss ? `\n\n${extraCss}` : ''}\n`;
    const allPages = pages.map((p, idx) => {
      const pExtra = idx === activePageIdx ? extraCss : p.css || '';
      const pHtml = cleanVisualHtml(idx === activePageIdx ? rawHtml : p.html || '', `${baseCss}\n${pExtra}`);
      return {
        filename: p.filename || (idx === 0 ? 'index.html' : `sayfa-${idx}.html`),
        title: p.title || titleFromFilename(p.filename),
        html: pHtml,
        extraCss: pExtra,
      };
    });
    return {
      kind: 'visual',
      tplId: activePageIdx === 0 && !customPalette && pages.length <= 1 ? currentTemplateId : '',
      appendedBlocks: [...appendedBlocks],
      name: document.getElementById('project-name')?.value?.trim() || currentSiteName,
      remixId: currentRemixId,
      customPalette: customPalette ? { ...customPalette } : null,
      html,
      extraCss,
      baseCss: `${fontImportsCss}${baseCss.trim()}\n`,
      pages: allPages,
      files: {
        'index.html': allPages[0]?.html || html,
        'styles.css': sharedStylesCss,
      },
    };
  };

  const serializeWorkspace = () => {
    if (initialized && editor) {
      saveCurrentCanvasToActivePage();
    }
    const rawCss = initialized && editor ? editor.getCss() || '' : '';
    const extraCss = extractExtraVisualCss(rawCss, currentRemixId, customPalette);
    const nameVal = document.getElementById('project-name')?.value?.trim() || currentSiteName;
    currentSiteName = nameVal;
    return {
      tplId: currentTemplateId,
      remixId: currentRemixId,
      customPalette: customPalette ? { ...customPalette } : null,
      name: currentSiteName,
      activePageIdx: Math.max(0, Math.min(activePageIdx, pages.length - 1)),
      pages: pages.map((p) => ({ id: p.id, title: p.title, filename: p.filename, html: p.html, css: p.css || '' })),
      extraCss,
      appendedBlocks: [...appendedBlocks],
      dirty,
    };
  };

  const restoreWorkspace = (saved = {}) => {
    const ed = editor || ensureInit();
    if (!ed || !saved) return;
    currentTemplateId = saved.tplId || VISUAL_TEMPLATES[0].id;
    currentRemixId = saved.remixId || 'swiss-paper';
    customPalette = saved.customPalette ? { ...saved.customPalette } : null;
    currentSiteName = saved.name || currentSiteName;
    appendedBlocks = Array.isArray(saved.appendedBlocks) ? [...saved.appendedBlocks] : [];
    const savedPages =
      Array.isArray(saved.pages) && saved.pages.length
        ? saved.pages.map((p, i) => ({
            id: p.id || (i === 0 ? 'index' : `pg_${i}`),
            title: p.title || titleFromFilename(p.filename),
            filename: p.filename || (i === 0 ? 'index.html' : `sayfa-${i}.html`),
            html: p.html || '',
            css: typeof p.css === 'string' ? p.css : i === Number(saved.activePageIdx || 0) ? (saved.extraCss || '') : '',
          }))
        : [{ id: 'index', title: 'Ana Sayfa', filename: 'index.html', html: VISUAL_TEMPLATES[0].html, css: '' }];

    pages = savedPages;
    activePageIdx = Math.max(0, Math.min(Number(saved.activePageIdx || 0), pages.length - 1));
    dirty = Boolean(saved.dirty);
    loadCanvasFromPage(ed, pages[activePageIdx]);

    const nameInput = document.getElementById('project-name');
    if (nameInput) nameInput.value = currentSiteName;
    syncPaletteUIHighlights();
    renderPageTabs();
    updateArtboardMeta();
    renderEasyInspector(null);
    scheduleAuditScore();
  };

  const syncFromCodeFiles = (filesObj = {}, cssText = '') => {
    if (!filesObj || typeof filesObj !== 'object') return;
    const htmlNames = Object.keys(filesObj).filter((k) => k.endsWith('.html'));
    if (!htmlNames.length) return;
    // Always keep index.html first
    htmlNames.sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)));

    const prevMap = new Map(pages.map((p) => [p.filename, p]));
    const activePrevFile = pages[activePageIdx]?.filename || 'index.html';

    const codeExtraCss = cssText ? extractExtraVisualCss(cssText, currentRemixId, customPalette) : '';
    pages = htmlNames.map((fn, i) => {
      const existing = prevMap.get(fn);
      return {
        id: existing?.id || (fn === 'index.html' ? 'index' : `pg_${Date.now()}_${i}`),
        title: existing?.title || titleFromFilename(fn),
        filename: fn,
        html: extractBodyContent(filesObj[fn] || ''),
        css: existing?.css || codeExtraCss || '',
      };
    });

    const nextIdx = pages.findIndex((p) => p.filename === activePrevFile);
    activePageIdx = nextIdx >= 0 ? nextIdx : 0;

    if (initialized && editor) {
      suppressMutation = true;
      try {
        editor.setComponents(pages[activePageIdx].html);
        if (cssText && cssText.trim()) {
          editor.setStyle(cssText);
        }
      } finally {
        suppressMutation = false;
      }
      renderPageTabs();
      updateArtboardMeta();
      renderEasyInspector(null);
      scheduleAuditScore();
    }
  };

  const loadFromCode = (html, css, { remixId = '', name = '', files = null } = {}) => {
    const ed = ensureInit();
    if (!ed) return;
    if (remixId) {
      currentRemixId = remixId;
      customPalette = null;
    }
    if (name) currentSiteName = name;
    if (files && typeof files === 'object' && Object.keys(files).some((k) => k.endsWith('.html'))) {
      syncFromCodeFiles(files, css || getActiveBaseCss());
    } else {
      pages = [{ id: 'index', title: 'Ana Sayfa', filename: 'index.html', html: extractBodyContent(html || '') }];
      activePageIdx = 0;
      suppressMutation = true;
      try {
        ed.setComponents(pages[0].html);
        ed.setStyle(css || getActiveBaseCss());
      } finally {
        suppressMutation = false;
      }
    }
    syncPaletteUIHighlights();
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

    if (cat === 'saved') {
      const saved = loadSavedComponents().filter((s) => !q || String(s.label || '').toLocaleLowerCase('tr-TR').includes(q));
      if (!saved.length) {
        host.innerHTML =
          '<div style="padding:12px 8px;font-size:0.72rem;color:var(--ink-muted);line-height:1.5;">Henüz kayıtlı özel bileşenin yok. Tuvalde herhangi bir bölümü veya kartı seçip sağ panelden <strong>★ Kaydet</strong> düğmesine basarak kendi tekrar kullanılabilir kütüphaneni oluşturabilirsin.</div>';
        return;
      }
      host.innerHTML = saved
        .map(
          (s) => `<div class="ei-saved-card" data-saved-comp-id="${s.id}" title="Tıkla ve aktif sayfaya tüm stilleriyle ekle">
            <div>
              <strong>★ ${String(s.label || 'Bileşen').replace(/</g, '&lt;')}</strong>
              <small>&lt;${s.tag || 'div'}&gt; · ${s.savedAt || ''}</small>
            </div>
            <div style="display:flex;gap:4px;">
              <button type="button" class="vblock-add-pill" data-saved-insert="${s.id}">+ Ekle</button>
              <button type="button" class="mini-icon-btn" data-saved-del="${s.id}" title="Sil">✕</button>
            </div>
          </div>`
        )
        .join('');
      return;
    }

    if (cat === 'icons') {
      const iconItems = QUICK_ICONS.filter((ic) => !q || (ic.kw || ic.label.toLocaleLowerCase('tr-TR')).includes(q));
      if (!iconItems.length) {
        host.innerHTML = '<small style="color:var(--ink-muted);padding:8px;">Eşleşen ikon bulunamadı.</small>';
        return;
      }
      host.innerHTML = `<div class="vicon-grid">${iconItems
        .map(
          (ic) => `<button type="button" class="vicon-tile" data-vicon-id="${ic.id}" title="Tıkla veya sürükleyip istediğin yere bırak: ${ic.label}">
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
        (b) => `<div class="vblock-card" data-vblock-id="${b.id}" title="Tut ve tuvalde istediğin çizgiye sürükle, ya da + Ekle'ye tıkla">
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

  const setImageSrc = (imgComp, src, alt) => {
    if (!imgComp || !src) return;
    try { imgComp.set('src', src); } catch {}
    const nextAttrs = { src };
    if (typeof alt === 'string') nextAttrs.alt = alt;
    imgComp.addAttributes(nextAttrs);
    const dom = imgComp.getEl?.();
    if (dom && dom.tagName === 'IMG') {
      dom.src = src;
      if (typeof alt === 'string') dom.alt = alt;
    }
  };

  const applySelectedMediaImage = (src, alt = 'Stüdyo fotoğrafı') => {
    const ed = ensureInit();
    if (!ed || !src) return;
    const { mode, targetComp } = mediaModalCtx || { mode: 'insert', targetComp: null };
    const comp = targetComp || ed.getSelected();
    if (mode === 'replace-img' && comp && (comp.is('image') || (comp.get('tagName') || '').toLowerCase() === 'img')) {
      setImageSrc(comp, src, alt);
      renderEasyInspector(ed.getSelected() || comp);
      markDirty(false);
      showToast('Fotoğraf güncellendi ✓');
    } else if (mode === 'section-bg' && comp && comp.get('type') !== 'wrapper') {
      comp.addStyle({
        'background-image': `linear-gradient(rgba(14,16,22,0.58), rgba(14,16,22,0.68)), url('${src}')`,
        'background-size': 'cover',
        'background-position': 'center',
        color: '#ffffff',
      });
      renderEasyInspector(comp);
      markDirty(false);
      showToast('Bölüm arka plan fotoğrafı uygulandı ✓');
    } else {
      insertContentSmart(
        `<div class="tv-wrap" style="padding-top:12px;padding-bottom:12px;"><img class="tv-photo" src="${src}" alt="${alt.replace(/"/g, '&quot;')}" style="max-height:420px;"></div>`,
        alt,
        'studio-media'
      );
    }
    const modal = document.getElementById('media-modal');
    if (modal) modal.hidden = true;
  };

  const renderMediaModalGrid = () => {
    const catBar = document.getElementById('media-cat-bar');
    const grid = document.getElementById('media-grid');
    if (!catBar || !grid) return;
    const cats = ['Tümü', ...new Set(STOCK_MEDIA_LIBRARY.map((m) => m.cat))];
    catBar.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="vblock-cat-btn${mediaCatFilter === c ? ' is-active' : ''}" data-media-cat="${c}">${c}</button>`
      )
      .join('');
    const list =
      mediaCatFilter === 'Tümü'
        ? STOCK_MEDIA_LIBRARY
        : STOCK_MEDIA_LIBRARY.filter((m) => m.cat === mediaCatFilter);
    grid.innerHTML = list
      .map(
        (m) => `<button type="button" class="media-card" data-media-pick="${m.id}">
          <img src="${m.src}" alt="${m.alt}" loading="lazy">
          <div class="media-card-meta"><strong>${m.title}</strong><small>${m.cat}</small></div>
        </button>`
      )
      .join('');
  };

  const openMediaModal = ({ mode = 'insert', targetComp = null } = {}) => {
    mediaModalCtx = { mode, targetComp };
    const modal = document.getElementById('media-modal');
    const hint = document.getElementById('media-mode-hint');
    if (hint) {
      hint.textContent =
        mode === 'replace-img'
          ? 'Seçtiğin fotoğraf aktif görselin yerine uygulanacak.'
          : mode === 'section-bg'
            ? 'Seçtiğin fotoğraf seçili bölümün arka plan kapağı olarak uygulanacak.'
            : 'Seçtiğin fotoğraf sayfaya yeni görsel bloğu olarak eklenecek.';
    }
    renderMediaModalGrid();
    if (modal) modal.hidden = false;
  };

  const renderQuickInsertGrid = (query = '', cat = qiCatFilter) => {
    const grid = document.getElementById('qi-grid');
    if (!grid) return;
    qiCatFilter = cat || 'all';
    document.querySelectorAll('[data-qi-cat]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.qiCat === qiCatFilter);
    });
    const q = String(query || '').toLocaleLowerCase('tr-TR').trim();
    const list = VISUAL_BLOCKS.filter((b) => {
      const catOk = qiCatFilter === 'all' || b.catKey === qiCatFilter;
      const qOk = !q || `${b.label} ${b.shortDesc} ${b.category}`.toLocaleLowerCase('tr-TR').includes(q);
      return catOk && qOk;
    });
    if (!list.length) {
      grid.innerHTML = '<small style="color:var(--ink-muted);padding:8px;">Eşleşen bölüm veya öğe bulunamadı.</small>';
      return;
    }
    grid.innerHTML = list
      .map(
        (b) => `<button type="button" class="qi-card" data-qi-block="${b.id}">
          <div class="qi-card-thumb">${b.thumb}</div>
          <strong>${b.label}</strong>
          <small>${b.shortDesc}</small>
        </button>`
      )
      .join('');
  };

  const openQuickInsertModal = (plan = null) => {
    pendingInsertPlan = plan && plan.target ? plan : null;
    const modal = document.getElementById('quick-insert-modal');
    const inp = document.getElementById('qi-search');
    const defaultCat = pendingInsertPlan?.mode === 'inside' ? 'elements' : 'all';
    if (inp) inp.value = '';
    renderQuickInsertGrid('', defaultCat);
    if (modal) modal.hidden = false;
    setTimeout(() => inp?.focus(), 40);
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

    // Dedicated Multi-Page Strip delegation (switch, always-visible delete, double-click rename, + Sayfa, Sync Nav)
    const pagesHost = document.getElementById('v-pages-tabs');
    const newPageModal = document.getElementById('new-page-modal');
    document.getElementById('vpage-add-trigger')?.addEventListener('click', () => {
      if (newPageModal) newPageModal.hidden = false;
    });
    // Visual Navbar (Üst Menü) Editor Modal
    const navbarModal = document.getElementById('navbar-modal');
    const navBrandInput = document.getElementById('nav-ed-brand');
    const navLinksHost = document.getElementById('nav-ed-links-list');
    let draftNavLinks = [];

    const renderNavEditorRows = () => {
      if (!navLinksHost) return;
      if (!draftNavLinks.length) {
        navLinksHost.innerHTML = '<div class="sidebar-hint">Henüz menü bağlantısı yok. "+ Yeni Link" veya "Tüm Sayfaları Ekle" ile ekleyin.</div>';
        return;
      }
      navLinksHost.innerHTML = draftNavLinks
        .map(
          (item, i) => `<div class="nav-ed-row" data-nav-row="${i}">
            <input type="text" data-nav-label="${i}" value="${String(item.label || '').replace(/"/g, '&quot;')}" placeholder="Menü yazısı (ör. Hakkımızda)">
            <input type="text" data-nav-href="${i}" value="${String(item.href || '').replace(/"/g, '&quot;')}" placeholder="hakkimizda.html veya https://...">
            <label class="nav-ed-cta-chk" title="Mavi/vurgu buton stili">
              <input type="checkbox" data-nav-cta="${i}" ${item.isCta ? 'checked' : ''}>Buton
            </label>
            <div class="nav-ed-acts">
              <button type="button" class="mini-icon-btn" data-nav-move="${i}:up" title="Yukarı">↑</button>
              <button type="button" class="mini-icon-btn" data-nav-move="${i}:down" title="Aşağı">↓</button>
              <button type="button" class="mini-icon-btn" data-nav-del="${i}" title="Sil" style="color:var(--danger);">✕</button>
            </div>
          </div>`
        )
        .join('');
    };

    const openNavbarModal = () => {
      const cur = extractNavbarState();
      if (navBrandInput) navBrandInput.value = cur.brand;
      draftNavLinks = cur.links.length
        ? cur.links.map((x) => ({ ...x }))
        : pages.map((pg, idx) => ({ label: pg.title, href: pg.filename, isCta: idx === pages.length - 1 && pages.length > 1 }));
      renderNavEditorRows();
      if (navbarModal) navbarModal.hidden = false;
    };

    document.getElementById('v-navbar-edit-btn')?.addEventListener('click', openNavbarModal);
    document.getElementById('navbar-close-btn')?.addEventListener('click', () => {
      if (navbarModal) navbarModal.hidden = true;
    });
    document.getElementById('nav-ed-cancel-btn')?.addEventListener('click', () => {
      if (navbarModal) navbarModal.hidden = true;
    });
    navbarModal?.addEventListener('click', (e) => {
      if (e.target === navbarModal) navbarModal.hidden = true;
    });

    navLinksHost?.addEventListener('input', (e) => {
      const lbl = e.target.closest('[data-nav-label]');
      if (lbl) draftNavLinks[Number(lbl.dataset.navLabel)].label = lbl.value;
      const hr = e.target.closest('[data-nav-href]');
      if (hr) draftNavLinks[Number(hr.dataset.navHref)].href = hr.value;
    });
    navLinksHost?.addEventListener('change', (e) => {
      const cta = e.target.closest('[data-nav-cta]');
      if (cta) draftNavLinks[Number(cta.dataset.navCta)].isCta = cta.checked;
    });
    navLinksHost?.addEventListener('click', (e) => {
      const del = e.target.closest('[data-nav-del]');
      if (del) {
        draftNavLinks.splice(Number(del.dataset.navDel), 1);
        renderNavEditorRows();
        return;
      }
      const mv = e.target.closest('[data-nav-move]');
      if (mv) {
        const [rawI, dir] = mv.dataset.navMove.split(':');
        const i = Number(rawI);
        const j = dir === 'up' ? i - 1 : i + 1;
        if (j >= 0 && j < draftNavLinks.length) {
          [draftNavLinks[i], draftNavLinks[j]] = [draftNavLinks[j], draftNavLinks[i]];
          renderNavEditorRows();
        }
      }
    });

    document.getElementById('nav-ed-fill-pages-btn')?.addEventListener('click', () => {
      draftNavLinks = pages.map((pg, idx) => ({
        label: pg.title,
        href: pg.filename,
        isCta: idx === pages.length - 1 && pages.length > 1,
      }));
      renderNavEditorRows();
    });
    document.getElementById('nav-ed-add-link-btn')?.addEventListener('click', () => {
      draftNavLinks.push({ label: 'Yeni Link', href: 'https://', isCta: false });
      renderNavEditorRows();
    });
    document.getElementById('nav-ed-apply-btn')?.addEventListener('click', () => {
      applyNavbarToAllPages({ brand: navBrandInput?.value || '', links: draftNavLinks }, { flash: true });
      if (navbarModal) navbarModal.hidden = true;
    });

    pagesHost?.addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-vpage-del]');
      if (delBtn) {
        e.stopPropagation();
        deletePage(Number(delBtn.dataset.vpageDel));
        return;
      }
      const swBtn = e.target.closest('[data-vpage-switch]');
      if (swBtn) switchToPage(Number(swBtn.dataset.vpageSwitch));
    });

    pagesHost?.addEventListener('dblclick', (e) => {
      const swBtn = e.target.closest('[data-vpage-switch]');
      if (!swBtn) return;
      const idx = Number(swBtn.dataset.vpageSwitch);
      if (idx <= 0 || idx >= pages.length) return;
      const nextTitle = window.prompt('Sayfa adını güncelle:', pages[idx].title);
      if (!nextTitle || !nextTitle.trim()) return;
      const clean = nextTitle.trim();
      const oldFn = pages[idx].filename;
      let nextFn = slugifyFile(clean);
      if (nextFn !== oldFn && pages.some((p, i) => i !== idx && p.filename === nextFn)) {
        nextFn = nextFn.replace(/\.html$/i, `-${idx + 1}.html`);
      }
      pages[idx].title = clean;
      pages[idx].filename = nextFn;
      const parser = new DOMParser();
      pages = pages.map((pg) => {
        const doc = parser.parseFromString(`<div>${pg.html}</div>`, 'text/html');
        const root = doc.body.firstElementChild;
        root.querySelectorAll(`.tv-links a[href="${oldFn}"]`).forEach((a) => {
          a.setAttribute('href', nextFn);
          a.textContent = clean;
        });
        return { ...pg, html: root.innerHTML };
      });
      loadCanvasFromPage(editor, pages[activePageIdx]);
      renderPageTabs();
      updateArtboardMeta();
      onPagesChanged?.(pages, { renamedFrom: oldFn, renamedTo: nextFn });
      markDirty(false);
      showToast(`Sayfa yeniden adlandırıldı: ${clean} (${nextFn})`);
    });

    document.getElementById('new-page-close-btn')?.addEventListener('click', () => {
      if (newPageModal) newPageModal.hidden = true;
    });
    newPageModal?.addEventListener('click', (e) => {
      if (e.target === newPageModal) newPageModal.hidden = true;
    });
    const getAutoNavOpt = () => Boolean(document.getElementById('newpage-autonav-chk')?.checked ?? true);
    document.querySelectorAll('[data-add-page-starter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (newPageModal) newPageModal.hidden = true;
        addNewPage(btn.dataset.addPageStarter, '', { autoAddToNav: getAutoNavOpt() });
      });
    });
    document.getElementById('custom-page-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('custom-page-name');
      const val = inp?.value.trim();
      if (!val) return;
      if (newPageModal) newPageModal.hidden = true;
      addNewPage('bos-sayfa', val, { autoAddToNav: getAutoNavOpt() });
      inp.value = '';
    });

    // Free-Drag Mode Toggle ("✥ Serbest Sürükle" Figma Mode) — synced with Bottom Figma Dock!
    const toggleFreeDragMode = () => {
      const ed = ensureInit();
      if (!ed) return;
      freeDragOn = !freeDragOn;
      document.getElementById('v-freedrag-btn')?.classList.toggle('is-active', freeDragOn);
      document.getElementById('dock-freedrag-toggle')?.classList.toggle('is-active', freeDragOn);
      ed.setDragMode(freeDragOn ? 'translate' : '');
      const sel = ed.getSelected();
      if (sel && sel.get('type') !== 'wrapper') {
        ensureUniqueComponentId(sel);
        if (freeDragOn) ensureTransformableDisplay(sel);
        const tag = (sel.get('tagName') || '').toLowerCase();
        const isFlow = ['section', 'header', 'footer', 'nav'].includes(tag);
        sel.set('resizable', freeDragOn || !isFlow ? { tl: 1, tc: 1, tr: 1, cl: 1, cr: 1, bl: 1, bc: 1, br: 1, autoHeight: false } : false);
      }
      if (!freeDragOn && activeDockPlaceTool) setActiveDockTool('select');
      showToast(
        freeDragOn
          ? 'Serbest Sürükle AÇIK — öğeleri istediğin yere koy, sürükle veya kenardan boyutlandır'
          : 'Serbest Sürükle kapatıldı (Otomatik hizalı düzen aktif)'
      );
    };
    document.getElementById('v-freedrag-btn')?.addEventListener('click', toggleFreeDragMode);

    // TUVAL v17.0: Bind window Ctrl+V paste + Figma Bottom Tool Dock clicks
    window.addEventListener('paste', handleImagePasteEvent);

    document.getElementById('tuval-figma-dock')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dock-tool]');
      if (!btn) return;
      const tool = btn.dataset.dockTool;
      const ed = ensureInit();
      if (!ed) return;
      if (tool === 'select') {
        setActiveDockTool('select');
      } else if (tool === 'freedrag') {
        toggleFreeDragMode();
      } else if (tool === 'site-settings') {
        setActiveDockTool('select');
        ed.select(null);
        renderEasyInspector(null);
        showToast('Site Geneli Tasarım Sistemi açıldı ⚙');
      } else if (tool === 'image') {
        setActiveDockTool('select');
        const sel = ed.getSelected?.();
        const isImgSel = sel && (sel.is?.('image') || (sel.get?.('tagName') || '').toLowerCase() === 'img');
        openMediaModal({ mode: isImgSel ? 'replace-img' : 'insert', targetComp: isImgSel ? sel : null });
      } else if (tool === 'section') {
        setActiveDockTool('select');
        openQuickInsertModal();
      } else if (['heading', 'text', 'button', 'frame', 'video'].includes(tool)) {
        if (freeDragOn) {
          setActiveDockTool(tool);
          showToast('Tuvalde yerleştirmek istediğin noktaya tıkla ⌖');
        } else {
          const quickMap = {
            heading: { html: `<h2 class="tv-h2" style="margin:12px auto;">Etkileyici Yeni Başlık</h2>`, label: 'Başlık (H2)' },
            text: { html: `<p style="margin:10px auto;color:var(--tv-muted);max-width:720px;">Buraya açıklamanızı yazın. Düzenlemek için çift tıklayabilir veya sağ panelden stilini özelleştirebilirsiniz.</p>`, label: 'Paragraf Metni' },
            button: { html: `<a href="#iletisim" class="tv-btn" style="margin:10px auto;">Hemen Başla →</a>`, label: 'Buton (CTA)' },
            frame: { html: `<div class="tv-card" style="display:flex;flex-direction:column;gap:10px;margin:12px auto;"><h3>Yeni Auto-Layout Çerçeve</h3><p>Sağ panelden Dikey/Yatay/Sütun düzenini ve cam/gradyan stilini tek tıkla değiştirebilirsin.</p></div>`, label: 'Auto-Layout Çerçeve' },
            video: { blockId: 'el-video' },
          };
          const q = quickMap[tool];
          if (q?.blockId) insertBlockById(q.blockId);
          else if (q) insertContentSmart(q.html, q.label, `dock-${tool}`, null, { isSectionBlock: false });
          setActiveDockTool('select');
        }
      }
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
    const quickStripHost = document.getElementById('vblock-quick-strip');
    let lastPointerDragEndedAt = 0;

    // 2-Mode Drop Switcher ("Akışa Hizala" vs "⌖ Serbest (X/Y)")
    const dropModeBtns = [...document.querySelectorAll('[data-vdrop-mode]')];
    dropModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        dropMode = btn.dataset.vdropMode === 'free' ? 'free' : 'flow';
        dropModeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        showToast(
          dropMode === 'free'
            ? '⌖ Serbest (X/Y) Bırakma AÇIK — soldan sürüklediğin her öğe fareyi bıraktığın tam koordinata yerleşir!'
            : 'Akışa Hizala aktif — öğeler bölümlerin arasına veya kartların içine düzenli yerleşir'
        );
      });
    });

    // 1-Click "Boş Sayfa" from Left Panel for designing 100% from scratch
    document.getElementById('v-blank-canvas-btn')?.addEventListener('click', () => {
      const ed = ensureInit();
      if (!ed) return;
      const cleanBlankHtml = `<header class="tv-nav"><div class="tv-wrap tv-nav-in"><a href="index.html" class="tv-logo">${currentSiteName || 'MARKANIZ'}</a><nav class="tv-links"><a href="#ust">Ana Sayfa</a><a href="#iletisim" class="tv-btn">İletişim →</a></nav></div></header><section id="ust" class="tv-sec" style="min-height:460px;position:relative;"><div class="tv-wrap" style="text-align:center;padding-top:44px;"><span class="tv-eyebrow">SIFIRDAN BOŞ TUVAL</span><h1 class="tv-h1" style="margin-top:10px;">Kendi tasarımını soldan sürükleyip kurmaya başla.</h1><p class="tv-lead" style="margin:0 auto 22px;">Akışa Hizala ile düzenli bölümler diz ya da Serbest (X/Y) açarak öğeleri istediğin noktaya bırak.</p></div></section>`;
      ed.setComponents(cleanBlankHtml);
      markDirty(false);
      renderEasyInspector(null);
      showToast('Temiz boş tuval hazır — soldan sürükle-bırakla sıfırdan tasarla ✓');
    });

    // Parent-Window Pointer-Based Silky Cross-Iframe Drag-and-Drop Engine (Flow + Free X/Y Mode!)
    const ensureParentDragOverlays = () => {
      const getOrMake = (id) => {
        let el = document.getElementById(id);
        if (!el) {
          el = document.createElement('div');
          el.id = id;
          el.hidden = true;
          document.body.appendChild(el);
        }
        return el;
      };
      return {
        shield: getOrMake('tuval-drag-shield'),
        ghost: getOrMake('tuval-drag-ghost'),
        dropLine: getOrMake('tuval-drop-line'),
        dropBox: getOrMake('tuval-drop-box'),
        freePin: getOrMake('tuval-free-pin'),
      };
    };

    const getFriendlyTargetName = (comp) => {
      if (!comp || comp.get?.('type') === 'wrapper') return 'Sayfa';
      const tag = (comp.get?.('tagName') || 'div').toLowerCase();
      const cls = comp.getClasses?.() || [];
      if (cls.includes('tv-card')) return 'Kart';
      if (cls.includes('tv-hero') || cls.includes('tv-cover-hero')) return 'Hero Bölümü';
      if (cls.includes('tv-grid-2') || cls.includes('tv-grid-3') || cls.includes('tv-grid-4')) return 'Izgara';
      if (cls.includes('tv-box')) return 'Özel Kutu';
      return (TAG_LABELS_TR[tag] || tag).split(' (')[0];
    };

    const attachBlockDragSource = (sourceEl) => {
      sourceEl?.addEventListener('pointerdown', (ev) => {
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        const card = ev.target.closest('[data-vblock-id]');
        const iconTile = !card ? ev.target.closest('[data-vicon-id]') : null;
        if (!card && !iconTile) return;
        if (ev.target.closest('.vblock-add-pill')) return;

        const kind = card ? 'block' : 'icon';
        const id = card ? card.dataset.vblockId : iconTile.dataset.viconId;
        const bObj = kind === 'block' ? VISUAL_BLOCKS.find((x) => x.id === id) : null;
        const icObj = kind === 'icon' ? QUICK_ICONS.find((x) => x.id === id) : null;
        const label = bObj?.label || icObj?.label || 'Öğe';
        const thumbHtml = bObj?.thumb || icObj?.svg || '';
        const isSection = bObj?.catKey === 'sections';

        const startX = ev.clientX;
        const startY = ev.clientY;
        let started = false;
        let curPlan = null;
        const ov = ensureParentDragOverlays();

        const cleanup = () => {
          window.removeEventListener('pointermove', onMove, true);
          window.removeEventListener('pointerup', onUp, true);
          window.removeEventListener('pointercancel', onCancel, true);
          window.removeEventListener('keydown', onKey, true);
          ov.shield.hidden = true;
          ov.ghost.hidden = true;
          ov.dropLine.hidden = true;
          ov.dropBox.hidden = true;
          ov.freePin.hidden = true;
          document.body.style.userSelect = '';
        };

        const renderDropOverlay = (plan) => {
          const subEl = ov.ghost.querySelector('small');
          if (!plan) {
            ov.dropLine.hidden = true;
            ov.dropBox.hidden = true;
            ov.freePin.hidden = true;
            if (subEl) subEl.textContent = 'Tuval üzerine sürükle…';
            return;
          }
          if (plan.mode === 'free') {
            ov.dropLine.hidden = true;
            ov.dropBox.hidden = true;
            ov.freePin.hidden = false;
            ov.freePin.style.left = `${plan.screenX}px`;
            ov.freePin.style.top = `${plan.screenY}px`;
            ov.freePin.setAttribute('data-coords', `⌖ X:${plan.relX} · Y:${plan.relY}`);
            if (subEl) subEl.textContent = `⌖ Serbest konum (${plan.relX}px, ${plan.relY}px)`;
            return;
          }
          ov.freePin.hidden = true;
          const tName = getFriendlyTargetName(plan.target);
          if (plan.mode === 'inside' && plan.screenRect) {
            ov.dropLine.hidden = true;
            ov.dropBox.hidden = false;
            ov.dropBox.style.left = `${plan.screenRect.left}px`;
            ov.dropBox.style.top = `${plan.screenRect.top}px`;
            ov.dropBox.style.width = `${plan.screenRect.width}px`;
            ov.dropBox.style.height = `${plan.screenRect.height}px`;
            if (subEl) subEl.textContent = `+ "${tName}" içine bırak`;
          } else if ((plan.mode === 'before' || plan.mode === 'after') && plan.screenRect) {
            ov.dropBox.hidden = true;
            ov.dropLine.hidden = false;
            const left = Math.max(plan.frameRect.left + 8, plan.screenRect.left);
            const right = Math.min(plan.frameRect.right - 8, plan.screenRect.right);
            const top = plan.mode === 'before' ? plan.screenRect.top : plan.screenRect.bottom;
            const clampedTop = Math.max(plan.frameRect.top + 8, Math.min(plan.frameRect.bottom - 8, top));
            ov.dropLine.style.left = `${left}px`;
            ov.dropLine.style.width = `${Math.max(80, right - left)}px`;
            ov.dropLine.style.top = `${clampedTop}px`;
            ov.dropLine.setAttribute('data-label', plan.mode === 'before' ? `↑ "${tName}" Üstüne Bırak` : `↓ "${tName}" Altına Bırak`);
            if (subEl) subEl.textContent = plan.mode === 'before' ? `↑ "${tName}" üstüne` : `↓ "${tName}" altına`;
          } else {
            ov.dropBox.hidden = true;
            ov.dropLine.hidden = false;
            ov.dropLine.style.left = `${plan.frameRect.left + 14}px`;
            ov.dropLine.style.width = `${Math.max(120, plan.frameRect.width - 28)}px`;
            ov.dropLine.style.top = `${plan.frameRect.bottom - 18}px`;
            ov.dropLine.setAttribute('data-label', '+ Sayfaya Bırak');
            if (subEl) subEl.textContent = 'Bırakınca sayfaya eklenecek';
          }
        };

        const onMove = (me) => {
          const dist = Math.hypot(me.clientX - startX, me.clientY - startY);
          if (!started) {
            if (dist < 6) return;
            started = true;
            ensureInit();
            document.body.style.userSelect = 'none';
            ov.ghost.innerHTML = `<div class="tv-dg-thumb">${thumbHtml}</div><div><strong>${label}</strong><small>Tuval üzerine sürükle…</small></div>`;
            ov.shield.hidden = false;
            ov.ghost.hidden = false;
          }
          me.preventDefault();
          ov.ghost.style.left = `${Math.min(window.innerWidth - 250, me.clientX + 14)}px`;
          ov.ghost.style.top = `${Math.min(window.innerHeight - 64, me.clientY + 14)}px`;
          curPlan = computePointerDropPlan(me.clientX, me.clientY, { isSectionBlock: isSection });
          renderDropOverlay(curPlan);
        };

        const onUp = (ue) => {
          const wasDrag = started;
          const finalPlan = wasDrag
            ? computePointerDropPlan(ue.clientX, ue.clientY, { isSectionBlock: isSection }) || curPlan
            : null;
          cleanup();
          if (wasDrag) {
            lastPointerDragEndedAt = Date.now();
            if (finalPlan) {
              if (kind === 'block') insertBlockById(id, finalPlan);
              else insertIconById(id, finalPlan);
            }
          }
        };

        const onCancel = () => {
          cleanup();
        };

        const onKey = (ke) => {
          if (ke.key === 'Escape') {
            cleanup();
            showToast('Sürükleme iptal edildi');
          }
        };

        window.addEventListener('pointermove', onMove, true);
        window.addEventListener('pointerup', onUp, true);
        window.addEventListener('pointercancel', onCancel, true);
        window.addEventListener('keydown', onKey, true);
      });

      sourceEl?.addEventListener('click', (e) => {
        if (Date.now() - lastPointerDragEndedAt < 320) return;
        const card = e.target.closest('[data-vblock-id]');
        if (card) {
          insertBlockById(card.dataset.vblockId);
          return;
        }
        const iconTile = e.target.closest('[data-vicon-id]');
        if (iconTile) insertIconById(iconTile.dataset.viconId);
      });
    };

    attachBlockDragSource(blocksHost);
    attachBlockDragSource(quickStripHost);

    // Autonomous Multi-Page Site Builder Form
    const qwTpl = document.getElementById('qw-tpl');
    const qwRemix = document.getElementById('qw-remix');
    if (qwTpl) qwTpl.innerHTML = VISUAL_TEMPLATES.map((t) => `<option value="${t.id}">${t.name}</option>`).join('');
    if (qwRemix) qwRemix.innerHTML = BRAND_REMIX_THEMES.map((r) => `<option value="${r.id}">${r.name}</option>`).join('');
    document.getElementById('quick-site-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const includePages = [...document.querySelectorAll('[data-auto-page]:checked')].map((el) => el.dataset.autoPage);
      runAutonomousWizard({
        brand: document.getElementById('qw-brand')?.value.trim(),
        city: document.getElementById('qw-city')?.value.trim() || 'İstanbul',
        headline: document.getElementById('qw-headline')?.value.trim(),
        sub: document.getElementById('qw-sub')?.value.trim(),
        cta: document.getElementById('qw-cta')?.value.trim(),
        email: document.getElementById('qw-email')?.value.trim(),
        phone: document.getElementById('qw-phone')?.value.trim(),
        tplId: qwTpl?.value || VISUAL_TEMPLATES[0].id,
        remixId: qwRemix?.value || BRAND_REMIX_THEMES[0].id,
        includePages,
      });
    });
    document.getElementById('v-wizard-btn')?.addEventListener('click', () => {
      switchLeftTab('wizard');
      const vBody = document.getElementById('visual-body');
      if (window.innerWidth <= 820 && vBody) vBody.dataset.mobPanel = 'left';
      document.getElementById('qw-brand')?.focus();
    });

    // 16 Photo-Rich Visual Templates List with Category Filter, Search & Per-Template Interactive Color Palettes!
    let tplCat = 'all';
    const tplSearch = document.getElementById('vtpl-search');
    const tplHost = document.getElementById('visual-templates-list');
    const renderTemplatesList = () => {
      if (!tplHost) return;
      const q = (tplSearch?.value || '').toLocaleLowerCase('tr-TR').trim();
      const filtered = VISUAL_TEMPLATES.filter((t) => {
        const catOk = tplCat === 'all' || TPL_CAT_MAP[t.id] === tplCat;
        const qOk = !q || `${t.name} ${t.tag} ${t.desc}`.toLocaleLowerCase('tr-TR').includes(q);
        return catOk && qOk;
      });
      if (!filtered.length) {
        tplHost.innerHTML = '<small style="color:var(--ink-muted);padding:8px;">Eşleşen şablon bulunamadı.</small>';
        return;
      }
      tplHost.innerHTML = filtered
        .map((t) => {
          const presetIds = TEMPLATE_PALETTE_PRESETS[t.id] || [t.defaultRemix, 'swiss-paper', 'matte-graphite', 'nordic-forest'];
          const swatchesHtml = presetIds
            .map((pid) => {
              const pObj = BRAND_REMIX_THEMES.find((r) => r.id === pid);
              if (!pObj) return '';
              const picked = t.id === currentTemplateId && !customPalette && currentRemixId === pid;
              return `<button type="button" class="vtpl-pal-dot${picked ? ' is-picked' : ''}" data-vtpl-pal="${t.id}::${pid}" title="${pObj.name} paletiyle aç" style="background:linear-gradient(135deg, ${pObj.vars.bg} 45%, ${pObj.vars.accent} 45%);"></button>`;
            })
            .join('');
          return `<div class="vtpl-card${t.id === currentTemplateId ? ' is-active' : ''}" data-vtpl-id="${t.id}" role="button" tabindex="0">
            <div class="vtpl-top">
              <span class="vtpl-tag">${t.tag}</span>
            </div>
            <strong>${t.name}</strong>
            <small>${t.desc}</small>
            <div class="vtpl-pal-row">
              <span class="vtpl-pal-lbl">Renk paleti seç:</span>
              <div class="vtpl-pal-dots">${swatchesHtml}</div>
            </div>
          </div>`;
        })
        .join('');
    };
    renderTemplatesList();

    tplSearch?.addEventListener('input', renderTemplatesList);
    const tplCatBtns = [...document.querySelectorAll('[data-vtpl-cat]')];
    tplCatBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        tplCat = btn.dataset.vtplCat || 'all';
        tplCatBtns.forEach((x) => x.classList.toggle('is-active', x === btn));
        renderTemplatesList();
      });
    });

    tplHost?.addEventListener('click', (e) => {
      const palDot = e.target.closest('[data-vtpl-pal]');
      if (palDot) {
        e.stopPropagation();
        const [tid, pid] = palDot.dataset.vtplPal.split('::');
        if (tid === currentTemplateId) {
          applyRemix(pid);
        } else {
          loadTemplate(tid, { remixOverride: pid });
        }
        renderTemplatesList();
        return;
      }
      const card = e.target.closest('[data-vtpl-id]');
      if (card) {
        loadTemplate(card.dataset.vtplId);
        renderTemplatesList();
      }
    });

    // Custom WCAG Brand Palette Studio + 12 Curated Brand Style Remix Themes
    let cpSurface = 'light';
    const cpSurfaceBtns = [...document.querySelectorAll('[data-cp-surface]')];
    cpSurfaceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        cpSurface = btn.dataset.cpSurface || 'light';
        cpSurfaceBtns.forEach((x) => x.classList.toggle('is-active', x === btn));
      });
    });
    const cpAccentInput = document.getElementById('cp-accent-input');
    const cpAccentHex = document.getElementById('cp-accent-hex');
    cpAccentInput?.addEventListener('input', () => {
      if (cpAccentHex) cpAccentHex.textContent = cpAccentInput.value.toUpperCase();
    });
    document.getElementById('cp-apply-btn')?.addEventListener('click', () => {
      applyCustomPalette({
        accent: cpAccentInput?.value || '#2450e6',
        surfaceMode: cpSurface,
        radius: document.getElementById('cp-radius-select')?.value || '12px',
        fontStyle: document.getElementById('cp-font-select')?.value || 'sans',
      });
    });

    // ---- TUVAL v14.0: Photo / Logo to WCAG Brand Color Palette Extractor ----
    const photoPalSwatches = document.getElementById('photo-pal-swatches');
    let lastPhotoSurface = 'light';

    const applyExtractedPhotoResult = (res, sourceLabel = 'Fotoğraftan') => {
      lastPhotoSurface = res.suggestedSurface || 'light';
      if (photoPalSwatches) {
        photoPalSwatches.hidden = false;
        photoPalSwatches.innerHTML = res.swatches
          .map(
            (hex) =>
              `<button type="button" class="photo-pal-chip" data-photo-hex="${hex}" style="background:${hex};" title="Bu rengi tüm siteye uygula: ${hex}"></button>`
          )
          .join('');
      }
      if (cpAccentInput) cpAccentInput.value = res.primaryAccent;
      if (cpAccentHex) cpAccentHex.textContent = res.primaryAccent.toUpperCase();
      cpSurface = lastPhotoSurface;
      cpSurfaceBtns.forEach((x) => x.classList.toggle('is-active', x.dataset.cpSurface === cpSurface));
      applyCustomPalette({
        name: `${sourceLabel} Marka Paleti`,
        accent: res.primaryAccent,
        surfaceMode: cpSurface,
        radius: document.getElementById('cp-radius-select')?.value || '16px',
        fontStyle: document.getElementById('cp-font-select')?.value || 'sans',
      });
      showToast(`Fotoğraftan ${res.swatches.length} marka rengi çıkarıldı ve WCAG paleti uygulandı ✓`);
    };

    photoPalSwatches?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-photo-hex]');
      if (!chip) return;
      const hex = chip.dataset.photoHex;
      if (cpAccentInput) cpAccentInput.value = hex;
      if (cpAccentHex) cpAccentHex.textContent = hex.toUpperCase();
      applyCustomPalette({
        name: `Özel Palet (${hex.toUpperCase()})`,
        accent: hex,
        surfaceMode: cpSurface,
        radius: document.getElementById('cp-radius-select')?.value || '16px',
        fontStyle: document.getElementById('cp-font-select')?.value || 'sans',
      });
    });

    document.getElementById('photo-pal-file')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const res = await extractBrandPaletteFromImage(file);
        applyExtractedPhotoResult(res, 'Logodan');
      } catch {
        showToast('Görselden renk çıkarılamadı — PNG/JPG/WebP deneyin');
      }
      e.target.value = '';
    });

    document.getElementById('photo-pal-from-canvas-btn')?.addEventListener('click', async () => {
      const ed = ensureInit();
      const doc = ed?.Canvas?.getDocument?.();
      const firstImg = doc?.querySelector('img[src]');
      const src = firstImg?.getAttribute('src') || 'assets/images/templates/agency-studio.webp';
      try {
        const res = await extractBrandPaletteFromImage(src);
        applyExtractedPhotoResult(res, 'Tuval Görselinden');
      } catch {
        showToast('Tuval görselinden renk okunamadı (harici CORS görseli olabilir)');
      }
    });

    // ---- TUVAL v14.0: 1-Click Apple Premium Design Polish & Exportable Scroll-Reveal Engine ----
    const polishModal = document.getElementById('polish-modal');
    const polishGrid = document.getElementById('polish-presets-grid');
    const polishScrollChk = document.getElementById('polish-scroll-chk');

    const applyScrollRevealToCanvas = () => {
      const ed = ensureInit();
      if (!ed) return 0;
      const wrapper = ed.getWrapper();
      let count = 0;
      wrapper?.components?.().forEach((c, idx) => {
        const tag = (c.get('tagName') || '').toLowerCase();
        if (tag === 'section' || (idx > 0 && (c.getClasses?.() || []).includes('tv-sec'))) {
          if (!(c.getClasses?.() || []).includes('tv-reveal')) c.addClass('tv-reveal');
          count++;
        }
      });
      return count;
    };

    const applyPremiumPolish = (presetId) => {
      const preset = PREMIUM_POLISH_PRESETS.find((p) => p.id === presetId);
      const ed = ensureInit();
      if (!preset || !ed) return;
      applyCustomPalette({ ...preset.palette });
      const wrapper = ed.getWrapper();
      wrapper?.components?.().forEach((c) => {
        const tag = (c.get('tagName') || '').toLowerCase();
        if (tag === 'header') {
          if (preset.glassNav) c.addClass('tv-nav-glass');
          else c.removeClass('tv-nav-glass');
        }
      });
      const wantScroll = Boolean(polishScrollChk?.checked ?? preset.scrollReveal);
      if (wantScroll) applyScrollRevealToCanvas();
      markDirty(true);
      if (polishModal) polishModal.hidden = true;
      showToast(`"${preset.name}" Premium Cilası${wantScroll ? ' + Apple Scroll-Reveal' : ''} uygulandı ✓`);
    };

    const openPolishModal = () => {
      if (!polishModal || !polishGrid) return;
      polishGrid.innerHTML = PREMIUM_POLISH_PRESETS.map((p) => {
        const bgDot = p.palette.surfaceMode === 'dark' ? '#141413' : p.palette.surfaceMode === 'warm' ? '#f8f4ec' : '#ffffff';
        return `<button type="button" class="polish-card" data-polish-id="${p.id}">
          <div class="polish-card-head">
            <span class="polish-badge">${p.badge}</span>
            <span class="polish-dots"><i style="background:${bgDot};"></i><i style="background:${p.palette.accent};"></i></span>
          </div>
          <strong>${p.name}</strong>
          <small>${p.desc}</small>
        </button>`;
      }).join('');
      polishModal.hidden = false;
    };

    document.getElementById('v-polish-btn')?.addEventListener('click', openPolishModal);
    document.getElementById('polish-close-btn')?.addEventListener('click', () => {
      if (polishModal) polishModal.hidden = true;
    });
    document.getElementById('polish-cancel-btn')?.addEventListener('click', () => {
      if (polishModal) polishModal.hidden = true;
    });
    polishModal?.addEventListener('click', (e) => {
      if (e.target === polishModal) polishModal.hidden = true;
    });
    polishGrid?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-polish-id]');
      if (card) applyPremiumPolish(card.dataset.polishId);
    });
    document.getElementById('polish-scroll-only-btn')?.addEventListener('click', () => {
      const n = applyScrollRevealToCanvas();
      markDirty(false);
      if (polishModal) polishModal.hidden = true;
      showToast(`${n} bölüme Apple Scroll-Reveal animasyonu eklendi (canlı .ZIP çıktısında çalışır) ✓`);
    });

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
        if (btn) {
          applyRemix(btn.dataset.remixId);
          renderTemplatesList();
        }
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
      // Empty-state 1-click Quick Section Builder (works even with nothing selected!)
      const qBlkBtn = e.target.closest('[data-ei-quick-block]');
      if (qBlkBtn) {
        insertBlockById(qBlkBtn.dataset.eiQuickBlock);
        return;
      }

      // Global Site Design System click handlers (work with nothing selected!)
      const siteAccBtn = e.target.closest('[data-ei-site-accent]');
      if (siteAccBtn) {
        updateGlobalSiteDesign({ accent: siteAccBtn.dataset.eiSiteAccent }, `Site marka rengi güncellendi (${siteAccBtn.dataset.eiSiteAccent}) ✓`);
        return;
      }
      const siteSurfBtn = e.target.closest('[data-ei-site-surface]');
      if (siteSurfBtn) {
        updateGlobalSiteDesign({ surfaceMode: siteSurfBtn.dataset.eiSiteSurface }, 'Site yüzey teması güncellendi ✓');
        return;
      }
      const siteRadBtn = e.target.closest('[data-ei-site-radius]');
      if (siteRadBtn) {
        updateGlobalSiteDesign({ radius: siteRadBtn.dataset.eiSiteRadius }, `Site köşe yuvarlaklığı: ${siteRadBtn.dataset.eiSiteRadius} ✓`);
        return;
      }
      const siteBtnShape = e.target.closest('[data-ei-site-btn]');
      if (siteBtnShape) {
        updateGlobalSiteDesign({ buttonShape: siteBtnShape.dataset.eiSiteBtn }, 'Site buton şekli güncellendi ✓');
        return;
      }
      const sitePatBtn = e.target.closest('[data-ei-site-pattern]');
      if (sitePatBtn) {
        updateGlobalSiteDesign({ bgPattern: sitePatBtn.dataset.eiSitePattern }, 'Sayfa arka plan dokusu uygulandı ✓');
        return;
      }
      const siteSpBtn = e.target.closest('[data-ei-site-space]');
      if (siteSpBtn) {
        updateGlobalSiteDesign({ spacingMode: siteSpBtn.dataset.eiSiteSpace }, 'Bölüm ferahlığı güncellendi ✓');
        return;
      }
      if (e.target.closest('#ei-vars-sync-btn')) {
        syncGlobalSiteVarsToAllPages({
          marka: document.getElementById('ei-var-marka')?.value,
          eposta: document.getElementById('ei-var-eposta')?.value,
          telefon: document.getElementById('ei-var-tel')?.value,
          whatsapp: document.getElementById('ei-var-tel')?.value,
          adres: document.getElementById('ei-var-adres')?.value,
        });
        return;
      }

      const comp = selectedComp;
      const ed = editor;
      if (!comp || !ed) return;

      // Responsive Per-Device Visibility Toggle (Desktop / Tablet / Mobile)
      const visBtn = e.target.closest('[data-ei-vis]');
      if (visBtn) {
        const clsName = visBtn.dataset.eiVis;
        const hasHide = (comp.getClasses?.() || []).includes(clsName);
        if (hasHide) comp.removeClass(clsName);
        else comp.addClass(clsName);
        renderEasyInspector(comp);
        markDirty(false);
        showToast(hasHide ? 'Cihaz görünürlüğü açıldı ✓' : 'Bu öğe seçili cihazda gizlenecek');
        return;
      }

      // TUVAL v20.0: 1-Click CSS Position Mode Switcher (Akış / Serbest % / Yapışkan / Sabit)
      const posBtn = e.target.closest('[data-ei-posmode]');
      if (posBtn) {
        const mode = posBtn.dataset.eiPosmode;
        ensureUniqueComponentId(comp);
        if (mode === 'static') {
          ['position', 'left', 'top', 'right', 'bottom', 'z-index'].forEach((k) => comp.removeStyle(k));
          setTranslateXY(comp, 0, 0);
          showToast('Normal duyarlı akış konumuna dönüldü ✓');
        } else if (mode === 'absolute') {
          const parent = comp.parent?.();
          const elDom = comp.getEl?.();
          const pDom = (parent && parent.get?.('type') !== 'wrapper' ? parent.getEl?.() : null) || elDom?.parentElement;
          let leftPct = 0;
          let topPx = 0;
          let widthPct = null;
          let parentMinH = 0;
          if (elDom && pDom) {
            const er = elDom.getBoundingClientRect();
            const pr = pDom.getBoundingClientRect();
            if (pr.width > 40) {
              leftPct = Math.max(0, Math.min(88, Math.round(((er.left - pr.left) / pr.width) * 1000) / 10));
              widthPct = Math.max(16, Math.min(100, Math.round((er.width / pr.width) * 100)));
            }
            const yScale = pDom.offsetHeight && pr.height > 10 ? pDom.offsetHeight / pr.height : 1;
            topPx = Math.max(0, Math.round((er.top - pr.top) * yScale));
            parentMinH = Math.round(pDom.offsetHeight || pr.height || 0);
          }
          if (parent && parent.get?.('type') !== 'wrapper') {
            ensureUniqueComponentId(parent);
            const pStyle = parent.getStyle?.() || {};
            const pPatch = {};
            if (!pStyle.position || pStyle.position === 'static') pPatch.position = 'relative';
            if (!pStyle['min-height'] && parentMinH > 40) pPatch['min-height'] = `${parentMinH}px`;
            if (Object.keys(pPatch).length) parent.addStyle(pPatch);
          }
          comp.removeStyle('right');
          comp.removeStyle('bottom');
          const absPatch = { position: 'absolute', left: `${leftPct}%`, top: `${topPx}px`, 'z-index': '12' };
          if (widthPct && !comp.getStyle?.()?.width) absPatch.width = `${widthPct}%`;
          comp.addStyle(absPatch);
          showToast('Serbest (%) konum aktif — ✥ Taşı ile tuvalde özgürce sürükle!');
        } else if (mode === 'sticky') {
          comp.removeStyle('left');
          comp.removeStyle('right');
          comp.removeStyle('bottom');
          comp.addStyle({ position: 'sticky', top: '24px', 'z-index': '25' });
          showToast('Yapışkan (Sticky) konum aktif — kaydırırken ekranda sabit kalır ✓');
        } else if (mode === 'fixed') {
          comp.removeStyle('left');
          comp.removeStyle('top');
          comp.addStyle({ position: 'fixed', right: '20px', bottom: '20px', 'z-index': '60' });
          showToast('Sabit (Fixed) yüzen konum aktif ✓');
        }
        renderEasyInspector(comp);
        updateSelectionQuickbar(comp);
        markDirty(false);
        return;
      }

      // 1-Click Element Style Presets (Button, Card, Heading, Image Shapes & Photo Filters)
      const presetBtn = e.target.closest('[data-ei-preset]');
      if (presetBtn) {
        applyElementPreset(comp, presetBtn.dataset.eiPreset);
        return;
      }

      // Figma Auto-Layout (Vertical / Horizontal Flex + Justify)
      const autoBtn = e.target.closest('[data-ei-autolayout]');
      if (autoBtn) {
        ensureUniqueComponentId(comp);
        const dir = autoBtn.dataset.eiAutolayout === 'row' ? 'row' : 'column';
        comp.addStyle({
          display: 'flex',
          'flex-direction': dir,
          'flex-wrap': dir === 'row' ? 'wrap' : 'nowrap',
          gap: comp.getStyle?.()?.gap || '16px',
        });
        renderEasyInspector(comp);
        markDirty(false);
        showToast(dir === 'row' ? 'Auto-Layout: Yatay dizilim →' : 'Auto-Layout: Dikey dizilim ↓');
        return;
      }
      const justBtn = e.target.closest('[data-ei-justify]');
      if (justBtn) {
        ensureUniqueComponentId(comp);
        const curDisp = comp.getStyle?.()?.display || '';
        const patch = { 'justify-content': justBtn.dataset.eiJustify };
        if (!curDisp.includes('flex') && !curDisp.includes('grid')) {
          patch.display = 'flex';
          patch['flex-wrap'] = 'wrap';
          patch.gap = comp.getStyle?.()?.gap || '14px';
        }
        comp.addStyle(patch);
        markDirty(false);
        showToast('İçerik hizalama güncellendi ✓');
        return;
      }

      // Typography Case & Text Shadow
      const tcBtn = e.target.closest('[data-ei-tcase]');
      if (tcBtn) {
        comp.addStyle({ 'text-transform': tcBtn.dataset.eiTcase });
        markDirty(false);
        return;
      }
      const tshBtn = e.target.closest('[data-ei-tsh]');
      if (tshBtn) {
        const shMap = {
          none: 'none',
          soft: '0 4px 14px rgba(15,23,42,0.22)',
          strong: '0 8px 28px rgba(0,0,0,0.45)',
          neon: '0 0 22px rgba(76,116,255,0.65)',
        };
        comp.addStyle({ 'text-shadow': shMap[tshBtn.dataset.eiTsh] || 'none' });
        markDirty(false);
        return;
      }

      // Custom 2-Color Live Gradient Builder Apply
      if (e.target.closest('#ei-grad-apply')) {
        ensureUniqueComponentId(comp);
        const c1 = document.getElementById('ei-g1')?.value || '#4c74ff';
        const c2 = document.getElementById('ei-g2')?.value || '#a855f7';
        const ang = Number(document.getElementById('ei-gang')?.value) || 135;
        comp.addStyle({ 'background-image': `linear-gradient(${ang}deg, ${c1} 0%, ${c2} 100%)` });
        markDirty(false);
        showToast(`Özel gradyan uygulandı (${ang}°) ✓`);
        return;
      }

      // Animated Section Background (Aurora / Orbs / Cyber / Live Canvas Particles)
      const abgBtn = e.target.closest('[data-ei-animbg]');
      if (abgBtn) {
        ensureUniqueComponentId(comp);
        const val = abgBtn.dataset.eiAnimbg;
        ANIM_BG_CLASSES.forEach((c) => comp.removeClass(c));
        comp.removeAttributes(['data-tv-particles']);
        if (val.startsWith('particles:')) {
          const mode = val.split(':')[1] || 'network';
          comp.addAttributes({ 'data-tv-particles': mode });
          comp.addStyle({ background: 'linear-gradient(160deg,#060913,#0f172a 60%,#1e1b4b)', color: '#f8fafc' });
          showToast(mode === 'stars' ? 'Canlı yıldız parçacıkları eklendi ✨' : 'Canlı parçacık ağı eklendi ✨');
        } else if (val !== 'none') {
          comp.addClass(val);
          showToast('Hareketli arka plan uygulandı ✨');
        } else {
          showToast('Hareketli arka plan kaldırıldı');
        }
        renderEasyInspector(comp);
        markDirty(false);
        return;
      }

      // Border Style (solid / dashed / dotted)
      const bsBtn = e.target.closest('[data-ei-bstyle]');
      if (bsBtn) {
        ensureUniqueComponentId(comp);
        const curBw = parsePx(comp.getStyle?.()?.['border-width'], 0);
        comp.addStyle({
          'border-style': bsBtn.dataset.eiBstyle,
          'border-width': `${Math.max(1, curBw)}px`,
          'border-color': comp.getStyle?.()?.['border-color'] || '#4c74ff',
        });
        markDirty(false);
        return;
      }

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
        showToast(`Bağlantı atandı: ${val}`);
        return;
      }

      // Precision Micro-Nudge Cross-Pad (← ↑ ↓ → / Reset)
      const nudge = e.target.closest('[data-ei-nudge]');
      if (nudge) {
        const dir = nudge.dataset.eiNudge;
        const step = e.shiftKey ? 24 : 8;
        const cur = parseTranslateXY(comp.getStyle()?.transform || comp.getEl()?.ownerDocument?.defaultView?.getComputedStyle(comp.getEl())?.transform || '');
        if (dir === 'reset') setTranslateXY(comp, 0, 0);
        else if (dir === 'left') setTranslateXY(comp, cur.x - step, cur.y);
        else if (dir === 'right') setTranslateXY(comp, cur.x + step, cur.y);
        else if (dir === 'up') setTranslateXY(comp, cur.x, cur.y - step);
        else if (dir === 'down') setTranslateXY(comp, cur.x, cur.y + step);
        return;
      }

      const actBtn = e.target.closest('[data-ei-act]');
      if (actBtn) {
        applyComponentAction(comp, actBtn.dataset.eiAct);
        return;
      }

      // 0-Code Before/After Slider Controls (Swap, Studio Pick Before/After)
      const findActiveCompare = () => {
        let cur = comp;
        while (cur && cur.get?.('type') !== 'wrapper') {
          if ((cur.getClasses?.() || []).includes('tv-slider-cmp') || cur.getAttributes?.()?.['data-tv-compare'] !== undefined) return cur;
          cur = cur.parent?.();
        }
        return null;
      };
      if (e.target.closest('#ei-cmp-before-stock') || e.target.closest('#ei-cmp-after-stock')) {
        const cmpBox = findActiveCompare();
        if (cmpBox) {
          const isBefore = Boolean(e.target.closest('#ei-cmp-before-stock'));
          const imgTarget = isBefore
            ? cmpBox.find?.('.tv-cmp-top img')?.[0] || cmpBox.find?.('img')?.[1]
            : cmpBox.find?.('.tv-cmp-base')?.[0] || cmpBox.find?.('img')?.[0];
          if (imgTarget) openMediaModal({ mode: 'replace-img', targetComp: imgTarget });
        }
        return;
      }
      if (e.target.closest('#ei-cmp-swap-btn')) {
        const cmpBox = findActiveCompare();
        if (cmpBox) {
          const beforeImg = cmpBox.find?.('.tv-cmp-top img')?.[0] || cmpBox.find?.('img')?.[1];
          const afterImg = cmpBox.find?.('.tv-cmp-base')?.[0] || cmpBox.find?.('img')?.[0];
          if (beforeImg && afterImg) {
            const s1 = beforeImg.get?.('src') || beforeImg.getAttributes()?.src || '';
            const s2 = afterImg.get?.('src') || afterImg.getAttributes()?.src || '';
            setImageSrc(beforeImg, s2);
            setImageSrc(afterImg, s1);
            renderEasyInspector(comp);
            markDirty(false);
            showToast('Öncesi ve Sonrası görselleri yer değiştirildi ⇄');
          }
        }
        return;
      }

      // 0-Code Tabs Switcher & Add Tab right inside Studio Canvas
      const tabSwitchBtn = e.target.closest('[data-ei-switch-tab]');
      if (tabSwitchBtn) {
        const idx = Number(tabSwitchBtn.dataset.eiSwitchTab) || 0;
        let tabsRoot = comp;
        while (tabsRoot && tabsRoot.get?.('type') !== 'wrapper' && !(tabsRoot.getClasses?.() || []).includes('tv-tabs')) {
          tabsRoot = tabsRoot.parent?.();
        }
        if (tabsRoot && (tabsRoot.getClasses?.() || []).includes('tv-tabs')) {
          const btns = tabsRoot.find?.('.tv-tab-bar .tv-tab-btn') || [];
          const panes = tabsRoot.find?.('.tv-tab-pane') || [];
          btns.forEach((b, i) => (i === idx ? b.addClass('is-active') : b.removeClass('is-active')));
          panes.forEach((p, i) => p.addStyle({ display: i === idx ? 'block' : 'none' }));
          if (panes[idx]) ed.select(panes[idx]);
          else renderEasyInspector(comp);
          markDirty(false);
        }
        return;
      }
      if (e.target.closest('#ei-tab-add-btn')) {
        let tabsRoot = comp;
        while (tabsRoot && tabsRoot.get?.('type') !== 'wrapper' && !(tabsRoot.getClasses?.() || []).includes('tv-tabs')) {
          tabsRoot = tabsRoot.parent?.();
        }
        if (tabsRoot && (tabsRoot.getClasses?.() || []).includes('tv-tabs')) {
          const bar = tabsRoot.find?.('.tv-tab-bar')?.[0];
          const count = (tabsRoot.find?.('.tv-tab-pane') || []).length;
          if (bar) {
            bar.components().add(`<button type="button" class="tv-tab-btn" data-tv-tab-idx="${count}">0${count + 1} · Yeni Sekme</button>`);
            tabsRoot.components().add(`<div class="tv-card tv-tab-pane" style="display:none;"><h3>Yeni Sekme Başlığı</h3><p>Bu sekmenin içeriğini düzenlemek için tıklayın.</p></div>`);
            renderEasyInspector(tabsRoot);
            markDirty(false);
            showToast('Yeni sekme eklendi ✓');
          }
        }
        return;
      }

      // 0-Code Pricing Monthly/Yearly Live Preview in Studio
      const billPrevBtn = e.target.closest('[data-ei-bill-preview]');
      if (billPrevBtn) {
        const mode = billPrevBtn.dataset.eiBillPreview === 'yr' ? 'yr' : 'mo';
        let sec = comp;
        while (sec && sec.get?.('type') !== 'wrapper' && (sec.get?.('tagName') || '').toLowerCase() !== 'section') {
          sec = sec.parent?.();
        }
        if (sec) {
          const swBtns = sec.find?.('.tv-billing-switch button') || [];
          swBtns.forEach((b, i) => ((mode === 'mo' ? i === 0 : i === 1) ? b.addClass('is-active') : b.removeClass('is-active')));
          (sec.find?.('[data-mo],[data-yr]') || []).forEach((p) => {
            const val = p.getAttributes?.()?.[`data-${mode}`];
            if (val) p.components(val);
          });
          markDirty(false);
          showToast(mode === 'yr' ? 'Yıllık fiyat görünümü önizleniyor' : 'Aylık fiyat görünümü önizleniyor');
        }
        return;
      }

      // 0-Code Countdown Quick Days Presets (+3 / +7 / +14 / +30 days)
      const cdDaysBtn = e.target.closest('[data-ei-cd-days]');
      if (cdDaysBtn) {
        const days = Number(cdDaysBtn.dataset.eiCdDays) || 7;
        let cdRoot = comp;
        while (cdRoot && cdRoot.get?.('type') !== 'wrapper' && !(cdRoot.getClasses?.() || []).includes('tv-countdown')) {
          cdRoot = cdRoot.parent?.();
        }
        if (cdRoot && (cdRoot.getClasses?.() || []).includes('tv-countdown')) {
          const dt = new Date(Date.now() + days * 86400 * 1000);
          const isoLocal = new Date(dt.getTime() - dt.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
          cdRoot.addAttributes({ 'data-tv-deadline': dt.toISOString() });
          const strongs = cdRoot.find?.('.tv-cd-box strong') || [];
          if (strongs[0]) strongs[0].components(String(days).padStart(2, '0'));
          if (strongs[1]) strongs[1].components('00');
          if (strongs[2]) strongs[2].components('00');
          if (strongs[3]) strongs[3].components('00');
          const inp = document.getElementById('ei-cd-deadline');
          if (inp) inp.value = isoLocal;
          markDirty(false);
          showToast(`Geri sayım +${days} gün sonrasına ayarlandı ✓`);
        }
        return;
      }

      // 0-Code Modal Popup Open/Close for Editing in Studio
      if (e.target.closest('#ei-modal-toggle-btn')) {
        let mRoot = comp;
        while (mRoot && mRoot.get?.('type') !== 'wrapper' && !(mRoot.getClasses?.() || []).includes('tv-modal-wrap') && mRoot.getAttributes?.()?.['data-tv-modal-box'] === undefined && (mRoot.get?.('tagName') || '').toLowerCase() !== 'dialog') {
          mRoot = mRoot.parent?.();
        }
        if (!mRoot || mRoot.get?.('type') === 'wrapper') mRoot = comp.parent?.();
        const dlg = (mRoot?.get?.('tagName') || '').toLowerCase() === 'dialog' ? mRoot : mRoot?.find?.('dialog.tv-dialog')?.[0];
        if (dlg) {
          const isOpen = dlg.getAttributes?.()?.open !== undefined && dlg.getAttributes?.()?.open !== false;
          if (isOpen) {
            dlg.removeAttributes(['open']);
            dlg.removeStyle('position');
            dlg.removeStyle('display');
          } else {
            dlg.addAttributes({ open: 'open' });
            dlg.addStyle({ position: 'relative', display: 'block', 'margin-top': '14px' });
          }
          renderEasyInspector(comp);
          markDirty(false);
        }
        return;
      }

      // 0-Code Audio Player URL Apply
      if (e.target.closest('#ei-audio-apply')) {
        const audioUrl = document.getElementById('ei-audio-src')?.value?.trim() || '';
        let aRoot = comp;
        while (aRoot && aRoot.get?.('type') !== 'wrapper' && !(aRoot.getClasses?.() || []).includes('tv-audio-box') && (aRoot.get?.('tagName') || '').toLowerCase() !== 'audio') {
          aRoot = aRoot.parent?.();
        }
        const aud = (aRoot?.get?.('tagName') || '').toLowerCase() === 'audio' ? aRoot : aRoot?.find?.('audio')?.[0];
        if (aud && audioUrl && !audioUrl.startsWith('(Yerel')) {
          aud.addAttributes({ src: audioUrl });
          markDirty(false);
          showToast('Ses / Podcast bağlantısı güncellendi ✓');
        }
        return;
      }

      // Live YouTube / Vimeo Embed Apply (0-Code!)
      if (e.target.closest('#ei-video-apply')) {
        const rawUrl = document.getElementById('ei-video-url')?.value?.trim() || '';
        const box = comp.getAttributes?.()?.['data-tv-video'] !== undefined || (comp.getClasses?.() || []).includes('tv-video-frame') ? comp : comp.parent();
        if (box) {
          const embedUrl = toVideoEmbedUrl(rawUrl);
          box.addAttributes({ 'data-tv-video': rawUrl || embedUrl });
          box.components(`<iframe src="${embedUrl.replace(/"/g, '&quot;')}" title="Tanıtım Videosu" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`);
          ed.select(box);
          markDirty(false);
          showToast('Video oynatıcı güncellendi ✓');
        }
        return;
      }

      // Live Google Maps Address Apply (0-Code!)
      if (e.target.closest('#ei-map-apply')) {
        const qAddr = document.getElementById('ei-map-query')?.value?.trim() || 'İstanbul, Türkiye';
        const box = comp.getAttributes?.()?.['data-tv-map'] !== undefined || (comp.getClasses?.() || []).includes('tv-map-frame') ? comp : comp.parent();
        if (box) {
          const mapSrc = toGoogleMapEmbedUrl(qAddr);
          box.addAttributes({ 'data-tv-map': qAddr });
          box.components(`<iframe src="${mapSrc}" title="Konum Haritası: ${qAddr.replace(/"/g, '&quot;')}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`);
          ed.select(box);
          markDirty(false);
          showToast(`Harita güncellendi: ${qAddr} ✓`);
        }
        return;
      }

      // Open Built-In 12-Photo Studio Gallery for Image Replace / Section Background
      if (e.target.closest('#ei-open-stock-btn')) {
        openMediaModal({ mode: 'replace-img', targetComp: comp });
        return;
      }
      if (e.target.closest('#ei-sec-bg-photo-btn')) {
        openMediaModal({ mode: 'section-bg', targetComp: comp });
        return;
      }
      if (e.target.closest('#ei-sec-bg-clear-btn')) {
        comp.removeStyle('background-image');
        comp.removeStyle('background-size');
        comp.removeStyle('background-position');
        renderEasyInspector(comp);
        markDirty(false);
        showToast('Bölüm arka plan fotoğrafı kaldırıldı');
        return;
      }

      // Isolated Per-Image Object-Fit & Size Reset
      const fitBtn = e.target.closest('[data-ei-img-fit]');
      if (fitBtn) {
        ensureUniqueComponentId(comp);
        comp.addStyle({ 'object-fit': fitBtn.dataset.eiImgFit });
        renderEasyInspector(comp);
        markDirty(false);
        return;
      }
      if (e.target.closest('#ei-img-size-reset')) {
        ensureUniqueComponentId(comp);
        comp.removeStyle('width');
        comp.removeStyle('height');
        comp.removeStyle('aspect-ratio');
        comp.removeStyle('object-fit');
        renderEasyInspector(comp);
        markDirty(false);
        showToast('Sadece bu görselin boyutu sıfırlandı ✓');
        return;
      }

      // Image Aspect Ratio / Crop Presets
      const ratioBtn = e.target.closest('[data-ei-img-ratio]');
      if (ratioBtn) {
        ensureUniqueComponentId(comp);
        const r = ratioBtn.dataset.eiImgRatio;
        if (r === 'auto') {
          comp.removeStyle('aspect-ratio');
          comp.removeStyle('object-fit');
          comp.addStyle({ 'border-radius': 'var(--tv-radius)' });
        } else if (r === 'circle') {
          comp.addStyle({ 'aspect-ratio': '1 / 1', 'object-fit': 'cover', 'border-radius': '999px' });
        } else {
          comp.addStyle({ 'aspect-ratio': r.replace('/', ' / '), 'object-fit': 'cover' });
        }
        renderEasyInspector(comp);
        markDirty(false);
        return;
      }

      // 1-Click Grid Column Switcher (1 / 2 / 3 / 4 Columns) & Add New Card
      const colBtn = e.target.closest('[data-ei-cols]');
      if (colBtn) {
        const n = Number(colBtn.dataset.eiCols) || 3;
        const gridTarget = (comp.getClasses?.() || []).some((c) => ['tv-grid-2', 'tv-grid-3', 'tv-grid-4'].includes(c))
          ? comp
          : comp.find?.('.tv-grid-2, .tv-grid-3, .tv-grid-4')?.[0];
        if (gridTarget) {
          gridTarget.addStyle({ display: 'grid', 'grid-template-columns': `repeat(${n}, minmax(0, 1fr))` });
          markDirty(false);
          showToast(`Izgara ${n} sütun olarak güncellendi ✓`);
        }
        return;
      }
      if (e.target.closest('[data-ei-add-grid-card]')) {
        const gridTarget = (comp.getClasses?.() || []).some((c) => ['tv-grid-2', 'tv-grid-3', 'tv-grid-4'].includes(c))
          ? comp
          : comp.find?.('.tv-grid-2, .tv-grid-3, .tv-grid-4')?.[0];
        if (gridTarget) {
          const children = gridTarget.components();
          const last = children.length ? children.at(children.length - 1) : null;
          let added;
          if (last) {
            const cloned = last.clone();
            dedupeComponentTreeIds(cloned);
            added = gridTarget.components().add(cloned);
          } else {
            added = gridTarget.components().add('<div class="tv-card"><h3>Yeni Kart</h3><p>İçeriği düzenlemek için tıklayın.</p></div>');
          }
          const nextCard = Array.isArray(added) ? added[0] : added;
          if (nextCard) ed.select(nextCard);
          markDirty(false);
          showToast('Izgaraya yeni kart eklendi ✓');
        }
        return;
      }

      // Figma Pro Effects Toggle (Glassmorphism / Gradient Text)
      const fxBtn = e.target.closest('[data-ei-fx]');
      if (fxBtn && comp) {
        const cls = fxBtn.dataset.eiFx;
        const curCls = comp.getClasses ? comp.getClasses() : [];
        if (curCls.includes(cls)) {
          comp.removeClass(cls);
          showToast(cls === 'tv-glass' ? 'Cam efekti kaldırıldı' : 'Gradyan yazı kaldırıldı');
        } else {
          comp.addClass(cls);
          showToast(cls === 'tv-glass' ? 'Cam efekti (Glassmorphism) uygulandı ✓' : 'Gradyan yazı efekti uygulandı ✓');
        }
        renderEasyInspector(comp);
        markDirty(false);
        return;
      }

      // Block Responsive Alignment (Sol / Orta / Sağ / %100) — 1:1 Parity on Studio & 1440px Live Preview!
      const bAlignBtn = e.target.closest('[data-ei-balign]');
      if (bAlignBtn) {
        applyBlockAlignment(comp, bAlignBtn.dataset.eiBalign);
        return;
      }

      // Block Aspect Ratio Presets (Oto / 16:9 / 21:9 / 4:3 / 1:1 / 9:16 Shorts)
      const blockRatioBtn = e.target.closest('[data-ei-ratio]');
      if (blockRatioBtn) {
        applyBlockAspectRatio(comp, blockRatioBtn.dataset.eiRatio);
        return;
      }

      // Height Auto Reset
      if (e.target.closest('#ei-el-h-auto')) {
        applyBlockHeightPx(comp, 'auto');
        return;
      }

      // Width Preset Buttons
      const wBtn = e.target.closest('[data-ei-width]');
      if (wBtn) {
        const w = wBtn.dataset.eiWidth;
        if (w === 'auto') applyBlockWidthPct(comp, 'auto');
        else applyBlockWidthPct(comp, parseInt(w, 10) || 100);
        return;
      }

      // Gradient Presets
      const gradBtn = e.target.closest('[data-ei-grad]');
      if (gradBtn) {
        const gObj = GRADIENT_PRESETS.find((g) => g.id === gradBtn.dataset.eiGrad);
        if (gObj) {
          if (gObj.css === 'none') comp.removeStyle('background-image');
          else comp.addStyle({ 'background-image': gObj.css });
          markDirty(false);
          showToast(gObj.css === 'none' ? 'Gradyan kaldırıldı' : `Gradyan uygulandı: ${gObj.label}`);
        }
        return;
      }

      // Shadow Presets
      const shBtn = e.target.closest('[data-ei-shadow]');
      if (shBtn) {
        const sObj = SHADOW_PRESETS.find((s) => s.id === shBtn.dataset.eiShadow);
        if (sObj) {
          if (sObj.css === 'none') comp.removeStyle('box-shadow');
          else comp.addStyle({ 'box-shadow': sObj.css });
          markDirty(false);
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
      const t = e.target;
      if (t.id === 'ei-site-accent') {
        updateGlobalSiteDesign({ accent: t.value });
        return;
      }
      const comp = selectedComp;
      if (!comp) return;

      if (t.id === 'ei-text-input') {
        comp.components(t.value);
        markDirty(false);
      } else if (t.id === 'ei-href-input') {
        const chk = document.getElementById('ei-target-chk');
        applyElementLink(comp, t.value, Boolean(chk?.checked));
      } else if (t.id === 'ei-act-quote-name') {
        comp.addAttributes({ 'data-tv-add-quote': t.value.trim() || 'Ürün' });
        markDirty(false);
      } else if (t.id === 'ei-act-quote-price') {
        comp.addAttributes({ 'data-tv-price': String(Math.max(0, Number(t.value) || 0)) });
        markDirty(false);
      } else if (t.id === 'ei-act-copy-val') {
        comp.addAttributes({ 'data-tv-copy': t.value });
        markDirty(false);
      } else if (t.id === 'ei-act-toast-val') {
        comp.addAttributes({ 'data-tv-toast': t.value });
        markDirty(false);
      } else if (t.id === 'ei-img-src') {
        if (t.value && !t.value.startsWith('(Yerel')) {
          setImageSrc(comp, t.value);
          markDirty(false);
        }
      } else if (t.id === 'ei-img-alt') {
        comp.addAttributes({ alt: t.value });
        markDirty(false);
      } else if (t.id === 'ei-img-w-range') {
        ensureUniqueComponentId(comp);
        const pct = Math.min(100, Math.max(15, Number(t.value) || 100));
        comp.addStyle({ width: `${pct}%` });
        const lbl = document.getElementById('ei-img-w-val');
        if (lbl) lbl.textContent = `${pct}%`;
        markDirty(false);
      } else if (t.id === 'ei-img-h-range') {
        ensureUniqueComponentId(comp);
        const px = Math.min(560, Math.max(80, Number(t.value) || 220));
        comp.addStyle({ height: `${px}px`, 'object-fit': comp.getStyle()?.['object-fit'] || 'cover' });
        const lbl = document.getElementById('ei-img-h-val');
        if (lbl) lbl.textContent = `${px}px`;
        markDirty(false);
      } else if (t.id === 'ei-cmp-before-src' || t.id === 'ei-cmp-after-src') {
        if (t.value && !t.value.startsWith('(Yerel')) {
          let cmpBox = comp;
          while (cmpBox && cmpBox.get?.('type') !== 'wrapper' && !(cmpBox.getClasses?.() || []).includes('tv-slider-cmp')) {
            cmpBox = cmpBox.parent?.();
          }
          if (cmpBox) {
            const img = t.id === 'ei-cmp-before-src'
              ? cmpBox.find?.('.tv-cmp-top img')?.[0] || cmpBox.find?.('img')?.[1]
              : cmpBox.find?.('.tv-cmp-base')?.[0] || cmpBox.find?.('img')?.[0];
            if (img) {
              setImageSrc(img, t.value);
              const thumb = t.closest('.ei-cmp-slot')?.querySelector('.ei-cmp-slot-head img');
              if (thumb) thumb.src = t.value;
              markDirty(false);
            }
          }
        }
      } else if (t.id === 'ei-cmp-pos-range') {
        let cmpBox = comp;
        while (cmpBox && cmpBox.get?.('type') !== 'wrapper' && !(cmpBox.getClasses?.() || []).includes('tv-slider-cmp')) {
          cmpBox = cmpBox.parent?.();
        }
        if (cmpBox) {
          const pct = Math.min(95, Math.max(5, Number(t.value) || 50));
          cmpBox.addAttributes({ 'data-tv-pos': String(pct) });
          const cmpEl = cmpBox.getEl?.();
          if (cmpEl) cmpEl.style.setProperty('--pos', `${pct}%`);
          ensureUniqueComponentId(cmpBox);
          cmpBox.addStyle({ '--pos': `${pct}%` });
          const rng = cmpBox.find?.('.tv-cmp-range')?.[0];
          if (rng) rng.addAttributes({ value: String(pct) });
          const lbl = document.getElementById('ei-cmp-pos-val');
          if (lbl) lbl.textContent = `%${pct}`;
          markDirty(false);
        }
      } else if (t.id === 'ei-cmp-h-range') {
        let cmpBox = comp;
        while (cmpBox && cmpBox.get?.('type') !== 'wrapper' && !(cmpBox.getClasses?.() || []).includes('tv-slider-cmp')) {
          cmpBox = cmpBox.parent?.();
        }
        if (cmpBox) {
          const h = Math.min(560, Math.max(220, Number(t.value) || 400));
          ensureUniqueComponentId(cmpBox);
          cmpBox.addStyle({ height: `${h}px` });
          const lbl = document.getElementById('ei-cmp-h-val');
          if (lbl) lbl.textContent = `${h}px`;
          markDirty(false);
        }
      } else if (t.id === 'ei-cmp-lbl-l' || t.id === 'ei-cmp-lbl-r') {
        let cmpBox = comp;
        while (cmpBox && cmpBox.get?.('type') !== 'wrapper' && !(cmpBox.getClasses?.() || []).includes('tv-slider-cmp')) {
          cmpBox = cmpBox.parent?.();
        }
        if (cmpBox) {
          const sel = t.id === 'ei-cmp-lbl-l' ? '.tv-cmp-badge-l' : '.tv-cmp-badge-r';
          const badge = cmpBox.find?.(sel)?.[0];
          if (badge) {
            badge.components(t.value || '');
            markDirty(false);
          }
        }
      } else if (t.id === 'ei-tw-phrases') {
        const tw = comp.getAttributes?.()?.['data-tv-typewriter'] !== undefined ? comp : comp.find?.('[data-tv-typewriter]')?.[0];
        if (tw) {
          tw.addAttributes({ 'data-tv-typewriter': t.value });
          const first = t.value.split('|')[0]?.trim();
          if (first) tw.components(first);
          markDirty(false);
        }
      } else if (['ei-cnt-target', 'ei-cnt-pre', 'ei-cnt-suf'].includes(t.id)) {
        let cRoot = comp;
        while (cRoot && cRoot.get?.('type') !== 'wrapper' && cRoot.getAttributes?.()?.['data-tv-count'] === undefined) {
          cRoot = cRoot.parent?.();
        }
        if (cRoot && cRoot.getAttributes?.()?.['data-tv-count'] !== undefined) {
          const num = (document.getElementById('ei-cnt-target')?.value || '100').trim();
          const pre = document.getElementById('ei-cnt-pre')?.value || '';
          const suf = document.getElementById('ei-cnt-suf')?.value || '';
          cRoot.addAttributes({ 'data-tv-count': num, 'data-tv-prefix': pre, 'data-tv-suffix': suf });
          cRoot.components(`${pre}${num}${suf}`);
          markDirty(false);
        }
      } else if (t.id === 'ei-form-ok' || t.id === 'ei-form-wa') {
        let fRoot = comp;
        while (fRoot && fRoot.get?.('type') !== 'wrapper' && (fRoot.get?.('tagName') || '').toLowerCase() !== 'form') {
          fRoot = fRoot.parent?.();
        }
        if (fRoot && (fRoot.get?.('tagName') || '').toLowerCase() === 'form') {
          if (t.id === 'ei-form-ok') fRoot.addAttributes({ 'data-tv-ok': t.value });
          else if (t.value.trim()) fRoot.addAttributes({ 'data-tv-wa': t.value.trim() });
          else fRoot.removeAttributes(['data-tv-wa']);
          markDirty(false);
        }
      } else if (t.id === 'ei-prog-range') {
        const pct = Math.min(100, Math.max(5, Number(t.value) || 85));
        const box = comp.getAttributes?.()?.['data-tv-progress'] !== undefined ? comp : comp.parent();
        if (box) {
          box.addAttributes({ 'data-tv-progress': String(pct) });
          const fill = box.find?.('.tv-progress-fill')?.[0];
          const span = box.find?.('.tv-progress-head span')?.[0];
          if (fill) fill.addStyle({ width: `${pct}%` });
          if (span) span.components(`%${pct}`);
        }
        const lbl = document.getElementById('ei-prog-val');
        if (lbl) lbl.textContent = `%${pct}`;
        markDirty(false);
      } else if (t.id === 'ei-abs-left-range') {
        ensureUniqueComponentId(comp);
        const pct = Math.max(0, Math.min(95, Number(t.value) || 0));
        comp.removeStyle('right');
        comp.addStyle({ position: 'absolute', left: `${pct}%` });
        const lbl = document.getElementById('ei-abs-left-val');
        if (lbl) lbl.textContent = `${pct}%`;
        updateSelectionQuickbar(comp);
        markDirty(false);
      } else if (t.id === 'ei-abs-top-range') {
        ensureUniqueComponentId(comp);
        const px = Math.max(0, Math.min(1200, Number(t.value) || 0));
        comp.addStyle({ position: 'absolute', top: `${px}px` });
        const lbl = document.getElementById('ei-abs-top-val');
        if (lbl) lbl.textContent = `${px}px`;
        updateSelectionQuickbar(comp);
        markDirty(false);
      } else if (['ei-pt-num', 'ei-pr-num', 'ei-pb-num', 'ei-pl-num'].includes(t.id)) {
        ensureUniqueComponentId(comp);
        const map = { 'ei-pt-num': 'padding-top', 'ei-pr-num': 'padding-right', 'ei-pb-num': 'padding-bottom', 'ei-pl-num': 'padding-left' };
        const px = Math.max(0, Math.min(200, Number(t.value) || 0));
        comp.addStyle({ [map[t.id]]: `${px}px` });
        updateSelectionQuickbar(comp);
        markDirty(false);
      } else if (t.id === 'ei-tx-range') {
        const cur = parseTranslateXY(comp.getStyle()?.transform || comp.getEl()?.ownerDocument?.defaultView?.getComputedStyle(comp.getEl())?.transform || '');
        setTranslateXY(comp, Number(t.value), cur.y);
      } else if (t.id === 'ei-ty-range') {
        const cur = parseTranslateXY(comp.getStyle()?.transform || comp.getEl()?.ownerDocument?.defaultView?.getComputedStyle(comp.getEl())?.transform || '');
        setTranslateXY(comp, cur.x, Number(t.value));
      } else if (t.id === 'ei-rot-range') {
        const cur = parseTranslateXY(comp.getStyle()?.transform || '');
        setTransformXYDeg(comp, cur.x, cur.y, Number(t.value) || 0);
      } else if (t.id === 'ei-fs-range') {
        comp.addStyle({ 'font-size': `${t.value}px` });
        const lbl = document.getElementById('ei-fs-val');
        if (lbl) lbl.textContent = `${t.value}px`;
        markDirty(false);
      } else if (t.id === 'ei-lh-range') {
        const lh = (Number(t.value) / 100).toFixed(2);
        comp.addStyle({ 'line-height': lh });
        const lbl = document.getElementById('ei-lh-val');
        if (lbl) lbl.textContent = lh;
        markDirty(false);
      } else if (t.id === 'ei-ls-range') {
        comp.addStyle({ 'letter-spacing': `${t.value}px` });
        const lbl = document.getElementById('ei-ls-val');
        if (lbl) lbl.textContent = `${t.value}px`;
        markDirty(false);
      } else if (t.id === 'ei-gap-range') {
        ensureUniqueComponentId(comp);
        comp.addStyle({ gap: `${t.value}px` });
        const lbl = document.getElementById('ei-gap-val');
        if (lbl) lbl.textContent = `${t.value}px`;
        markDirty(false);
      } else if (t.id === 'ei-gang') {
        const lbl = document.getElementById('ei-gang-val');
        if (lbl) lbl.textContent = `${t.value}°`;
      } else if (t.id === 'ei-blur-range') {
        ensureUniqueComponentId(comp);
        const px = Number(t.value) || 0;
        comp.addStyle({ 'backdrop-filter': px > 0 ? `blur(${px}px)` : 'none', '-webkit-backdrop-filter': px > 0 ? `blur(${px}px)` : 'none' });
        const lbl = document.getElementById('ei-blur-val');
        if (lbl) lbl.textContent = `${px}px`;
        markDirty(false);
      } else if (['ei-flt-br', 'ei-flt-co', 'ei-flt-sa', 'ei-flt-bl'].includes(t.id)) {
        applyImageFilterValues(comp);
      } else if (t.id === 'ei-rad-range') {
        comp.addStyle({ 'border-radius': `${t.value}px` });
        const lbl = document.getElementById('ei-rad-val');
        if (lbl) lbl.textContent = `${t.value}px`;
        markDirty(false);
      } else if (t.id === 'ei-el-w-range') {
        applyBlockWidthPct(comp, Number(t.value) || 100, { silent: true });
      } else if (t.id === 'ei-el-h-range') {
        applyBlockHeightPx(comp, Number(t.value) || 360);
      } else if (t.id === 'ei-mt-range') {
        ensureUniqueComponentId(comp);
        const px = Math.min(120, Math.max(0, Number(t.value) || 0));
        comp.addStyle({ 'margin-top': `${px}px` });
        const lbl = document.getElementById('ei-mt-val');
        if (lbl) lbl.textContent = `${px}px`;
        updateSelectionQuickbar(comp);
        markDirty(false);
      } else if (t.id === 'ei-mb-range') {
        ensureUniqueComponentId(comp);
        const px = Math.min(120, Math.max(0, Number(t.value) || 0));
        comp.addStyle({ 'margin-bottom': `${px}px` });
        const lbl = document.getElementById('ei-mb-val');
        if (lbl) lbl.textContent = `${px}px`;
        updateSelectionQuickbar(comp);
        markDirty(false);
      } else if (t.id === 'ei-pad-range') {
        comp.addStyle({ padding: `${t.value}px` });
        const lbl = document.getElementById('ei-pad-val');
        if (lbl) lbl.textContent = `${t.value}px`;
        markDirty(false);
      } else if (t.id === 'ei-my-range') {
        ensureTransformableDisplay(comp);
        comp.addStyle({ 'margin-top': `${t.value}px`, 'margin-bottom': `${t.value}px` });
        const lbl = document.getElementById('ei-my-val');
        if (lbl) lbl.textContent = `${t.value}px`;
        markDirty(false);
      } else if (t.id === 'ei-bw-range') {
        const w = Number(t.value) || 0;
        const bc = document.getElementById('ei-bc-pick')?.value || '#2f5bff';
        if (w === 0) comp.addStyle({ 'border-width': '0px', 'border-style': 'none' });
        else comp.addStyle({ 'border-width': `${w}px`, 'border-style': 'solid', 'border-color': bc });
        const lbl = document.getElementById('ei-bw-val');
        if (lbl) lbl.textContent = `${w}px`;
        markDirty(false);
      } else if (t.id === 'ei-bc-pick') {
        const w = Number(document.getElementById('ei-bw-range')?.value) || 1;
        comp.addStyle({ 'border-width': `${Math.max(1, w)}px`, 'border-style': 'solid', 'border-color': t.value });
        markDirty(false);
      } else if (t.id === 'ei-op-range') {
        const pct = Math.min(100, Math.max(20, Number(t.value) || 100));
        comp.addStyle({ opacity: (pct / 100).toFixed(2) });
        const lbl = document.getElementById('ei-op-val');
        if (lbl) lbl.textContent = `%${pct}`;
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
      const t = e.target;
      if (t.id === 'ei-site-font') {
        const preset = GOOGLE_FONT_PRESETS.find((f) => f.id === t.value);
        if (preset) {
          updateGlobalSiteDesign({ fontId: preset.id, fontStack: preset.stack }, `Site yazı tipi: ${preset.id} ✓`);
        }
        return;
      }
      const comp = selectedComp;
      if (!comp) return;
      if (t.id === 'ei-page-target-select') {
        if (t.value) {
          const inp = document.getElementById('ei-href-input');
          if (inp) inp.value = t.value;
          applyElementLink(comp, t.value, false);
          showToast(`Sayfa/bölüm bağlantısı atandı: ${t.value} ✓`);
        }
      } else if (t.id === 'ei-action-select') {
        comp.removeAttributes(['data-tv-add-quote', 'data-tv-price', 'data-tv-copy', 'data-tv-toast', 'data-tv-theme-toggle']);
        if (t.value === 'quote') {
          comp.addAttributes({ 'data-tv-add-quote': (comp.getEl?.()?.textContent || 'Ürün').trim().slice(0, 40), 'data-tv-price': '1000' });
        } else if (t.value === 'copy') {
          comp.addAttributes({ 'data-tv-copy': 'merhaba@sitem.com' });
        } else if (t.value === 'toast') {
          comp.addAttributes({ 'data-tv-toast': '✓ İşleminiz başarıyla alındı!' });
        } else if (t.value === 'theme') {
          comp.addAttributes({ 'data-tv-theme-toggle': '1' });
        }
        renderEasyInspector(comp);
        markDirty(false);
        showToast('Tıklama eylemi güncellendi ✓');
      } else if (t.id === 'ei-target-chk') {
        const inp = document.getElementById('ei-href-input');
        applyElementLink(comp, inp?.value || '', t.checked);
      } else if (t.id === 'ei-font-select') {
        const preset = GOOGLE_FONT_PRESETS.find((f) => f.id === t.value);
        if (preset) {
          ensureCanvasGoogleFont(editor?.Canvas?.getDocument(), preset.id);
          comp.addStyle({ 'font-family': preset.stack });
          showToast(`Yazı tipi uygulandı: ${preset.id}`);
        } else {
          comp.removeStyle('font-family');
          showToast('Tema varsayılan yazı tipine dönüldü');
        }
        markDirty(false);
      } else if (t.id === 'ei-hover-select') {
        HOVER_CLASSES.forEach((c) => comp.removeClass(c));
        if (t.value) comp.addClass(t.value);
        markDirty(false);
        showToast(t.value ? 'Hover efekti uygulandı' : 'Hover efekti kaldırıldı');
      } else if (t.id === 'ei-anim-select') {
        ANIM_CLASSES.forEach((c) => comp.removeClass(c));
        if (t.value) comp.addClass(t.value);
        markDirty(false);
        showToast(t.value ? 'Animasyon uygulandı ✨' : 'Animasyon kaldırıldı');
      } else if (t.id === 'ei-anim-delay') {
        if (t.value === '0') comp.removeAttributes(['data-tv-delay']);
        else comp.addAttributes({ 'data-tv-delay': t.value });
        markDirty(false);
      } else if (t.id === 'ei-anim-dur') {
        if (!t.value) comp.removeAttributes(['data-tv-dur']);
        else comp.addAttributes({ 'data-tv-dur': t.value });
        markDirty(false);
      } else if (t.id === 'ei-cmp-before-file' || t.id === 'ei-cmp-after-file') {
        const file = t.files?.[0];
        if (!file) return;
        let cmpBox = comp;
        while (cmpBox && cmpBox.get?.('type') !== 'wrapper' && !(cmpBox.getClasses?.() || []).includes('tv-slider-cmp')) {
          cmpBox = cmpBox.parent?.();
        }
        const isBefore = t.id === 'ei-cmp-before-file';
        const imgTarget = cmpBox
          ? isBefore
            ? cmpBox.find?.('.tv-cmp-top img')?.[0] || cmpBox.find?.('img')?.[1]
            : cmpBox.find?.('.tv-cmp-base')?.[0] || cmpBox.find?.('img')?.[0]
          : null;
        if (imgTarget) {
          compressImageFile(file).then((dataUrl) => {
            setImageSrc(imgTarget, dataUrl, file.name);
            renderEasyInspector(comp);
            markDirty(false);
            showToast(`${isBefore ? 'Sol (Öncesi)' : 'Sağ (Sonrası)'} görseli yüklendi: ${file.name} ✓`);
          });
        }
      } else if (t.id === 'ei-cd-deadline') {
        let cdRoot = comp;
        while (cdRoot && cdRoot.get?.('type') !== 'wrapper' && !(cdRoot.getClasses?.() || []).includes('tv-countdown')) {
          cdRoot = cdRoot.parent?.();
        }
        if (cdRoot && t.value) {
          const dt = new Date(t.value);
          if (!Number.isNaN(dt.getTime())) {
            cdRoot.addAttributes({ 'data-tv-deadline': dt.toISOString() });
            const diff = Math.max(0, Math.floor((dt.getTime() - Date.now()) / 1000));
            const strongs = cdRoot.find?.('.tv-cd-box strong') || [];
            if (strongs[0]) strongs[0].components(String(Math.floor(diff / 86400)).padStart(2, '0'));
            if (strongs[1]) strongs[1].components(String(Math.floor((diff % 86400) / 3600)).padStart(2, '0'));
            if (strongs[2]) strongs[2].components(String(Math.floor((diff % 3600) / 60)).padStart(2, '0'));
            if (strongs[3]) strongs[3].components(String(diff % 60).padStart(2, '0'));
            markDirty(false);
            showToast('Canlı geri sayım tarihi güncellendi ✓');
          }
        }
      } else if (t.id === 'ei-audio-file') {
        const file = t.files?.[0];
        if (!file) return;
        let aRoot = comp;
        while (aRoot && aRoot.get?.('type') !== 'wrapper' && !(aRoot.getClasses?.() || []).includes('tv-audio-box') && (aRoot.get?.('tagName') || '').toLowerCase() !== 'audio') {
          aRoot = aRoot.parent?.();
        }
        const aud = (aRoot?.get?.('tagName') || '').toLowerCase() === 'audio' ? aRoot : aRoot?.find?.('audio')?.[0];
        if (aud) {
          const fr = new FileReader();
          fr.onload = () => {
            aud.addAttributes({ src: String(fr.result || '') });
            renderEasyInspector(comp);
            markDirty(false);
            showToast(`Ses dosyası yüklendi: ${file.name} ✓`);
          };
          fr.readAsDataURL(file);
        }
      } else if (t.id === 'ei-img-file') {
        const file = t.files?.[0];
        if (!file) return;
        compressImageFile(file).then((dataUrl) => {
          setImageSrc(comp, dataUrl, file.name);
          renderEasyInspector(comp);
          markDirty(false);
          showToast(`Görsel güncellendi (WebP küçültüldü): ${file.name} ✓`);
        });
      }
    });

    // Interactive Breadcrumb Trail & Quick Inserter / Media Modals / Context Menu Delegation
    document.getElementById('v-bc-trail')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bc-idx]');
      if (!btn || !editor) return;
      const idx = Number(btn.dataset.bcIdx);
      if (idx < 0) {
        editor.select(null);
        return;
      }
      const chain = document.getElementById('v-bc-trail')?._chain || [];
      if (chain[idx]) editor.select(chain[idx]);
    });
    document.getElementById('v-bc-insert-btn')?.addEventListener('click', openQuickInsertModal);
    document.getElementById('v-quick-insert-btn')?.addEventListener('click', openQuickInsertModal);
    document.getElementById('v-media-btn')?.addEventListener('click', () => {
      const sel = editor?.getSelected?.();
      const isImg = sel && (sel.is('image') || (sel.get('tagName') || '').toLowerCase() === 'img');
      openMediaModal({ mode: isImg ? 'replace-img' : 'insert', targetComp: isImg ? sel : null });
    });

    // Right-Click Context Menu Actions
    document.getElementById('canvas-ctx-menu')?.addEventListener('click', (e) => {
      const item = e.target.closest('[data-ctx-act]');
      if (!item || item.disabled) return;
      const act = item.dataset.ctxAct;
      hideContextMenu();
      const sel = editor?.getSelected?.() || selectedComp;
      if (sel) applyComponentAction(sel, act);
    });
    document.addEventListener('click', (e) => {
      const menu = document.getElementById('canvas-ctx-menu');
      if (menu && !menu.hidden && !e.target.closest('#canvas-ctx-menu')) hideContextMenu();
    });

    // Modal 11: Studio Media & 12 Stock Photos Gallery
    const mediaModal = document.getElementById('media-modal');
    document.getElementById('media-close-btn')?.addEventListener('click', () => {
      if (mediaModal) mediaModal.hidden = true;
    });
    mediaModal?.addEventListener('click', (e) => {
      if (e.target === mediaModal) mediaModal.hidden = true;
    });
    document.getElementById('media-cat-bar')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-media-cat]');
      if (!btn) return;
      mediaCatFilter = btn.dataset.mediaCat || 'Tümü';
      renderMediaModalGrid();
    });
    document.getElementById('media-grid')?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-media-pick]');
      if (!card) return;
      const item = STOCK_MEDIA_LIBRARY.find((m) => m.id === card.dataset.mediaPick);
      if (item) applySelectedMediaImage(item.src, item.alt);
    });
    document.getElementById('media-pc-upload')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      compressImageFile(file).then((dataUrl) => {
        applySelectedMediaImage(dataUrl, file.name);
      });
      e.target.value = '';
    });
    const mediaDrop = document.getElementById('media-dropzone');
    mediaDrop?.addEventListener('dragover', (e) => {
      e.preventDefault();
      mediaDrop.classList.add('is-dragover');
    });
    mediaDrop?.addEventListener('dragleave', () => mediaDrop.classList.remove('is-dragover'));
    mediaDrop?.addEventListener('drop', (e) => {
      e.preventDefault();
      mediaDrop.classList.remove('is-dragover');
      const file = Array.from(e.dataTransfer?.files || []).find((f) => f.type.startsWith('image/'));
      if (!file) return;
      compressImageFile(file).then((dataUrl) => {
        applySelectedMediaImage(dataUrl, file.name);
      });
    });
    const applyMediaUrlFromInput = () => {
      const inp = document.getElementById('media-url-input');
      const url = inp?.value?.trim();
      if (!url) return;
      applySelectedMediaImage(url, 'Bağlantı görseli');
      if (inp) inp.value = '';
    };
    document.getElementById('media-url-apply')?.addEventListener('click', applyMediaUrlFromInput);
    document.getElementById('media-url-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyMediaUrlFromInput();
      }
    });

    // Modal 12: Quick Visual Section & Element Inserter (Category Tabs + Inline Slot Binding!)
    const qiModal = document.getElementById('quick-insert-modal');
    document.getElementById('quick-insert-close-btn')?.addEventListener('click', () => {
      pendingInsertPlan = null;
      if (qiModal) qiModal.hidden = true;
    });
    qiModal?.addEventListener('click', (e) => {
      if (e.target === qiModal) {
        pendingInsertPlan = null;
        qiModal.hidden = true;
      }
    });
    document.getElementById('qi-cat-bar')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qi-cat]');
      if (!btn) return;
      renderQuickInsertGrid(document.getElementById('qi-search')?.value || '', btn.dataset.qiCat);
    });
    document.getElementById('qi-search')?.addEventListener('input', (e) => renderQuickInsertGrid(e.target.value, qiCatFilter));
    document.getElementById('qi-grid')?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-qi-block]');
      if (!card) return;
      if (qiModal) qiModal.hidden = true;
      const plan = pendingInsertPlan;
      pendingInsertPlan = null;
      insertBlockById(card.dataset.qiBlock, plan);
    });

    const devBtns = [...document.querySelectorAll('[data-vdev]')];
    devBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const ed = ensureInit();
        if (!ed) return;
        const dev = btn.dataset.vdev;
        ed.setDevice(dev);
        devBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (dev === 'wide') {
          proportionalZoomMode = 'fit1280';
          applyProportionalFitZoom(ed, 1280);
          const zSel = document.getElementById('v-canvas-zoom');
          if (zSel) zSel.value = 'fit1280';
        } else {
          proportionalZoomMode = '';
          resetProportionalCanvasFrame();
          ed.Canvas?.setZoom?.(100);
          const zSel = document.getElementById('v-canvas-zoom');
          if (zSel) zSel.value = '1';
          updateArtboardMeta(dev);
        }
        setTimeout(() => updateSelectionQuickbar(ed.getSelected?.()), 80);
      });
    });

    // Figma-style Proportional Canvas Zoom selector (Orantılı 1280px / Orantılı 1440px / %75..%115)
    document.getElementById('v-canvas-zoom')?.addEventListener('change', (e) => {
      const ed = ensureInit();
      if (!ed) return;
      if (e.target.value === 'fit1280' || e.target.value === 'fit1440') {
        proportionalZoomMode = e.target.value;
        const refW = e.target.value === 'fit1440' ? 1440 : 1280;
        ed.setDevice(e.target.value === 'fit1440' ? 'wide1440' : 'wide');
        devBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.vdev === 'wide'));
        applyProportionalFitZoom(ed, refW);
        return;
      }
      proportionalZoomMode = '';
      resetProportionalCanvasFrame();
      if (['wide', 'wide1440'].includes(ed.getDevice?.())) {
        ed.setDevice('desktop');
        devBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.vdev === 'desktop'));
      }
      const z = Math.max(0.5, Math.min(1.5, Number(e.target.value) || 1));
      ed.Canvas?.setZoom?.(Math.round(z * 100));
      const dim = document.getElementById('v-artboard-dim');
      if (dim) {
        const devPart = (dim.textContent || 'Masaüstü').split('·')[0].trim();
        dim.textContent = `${devPart} · ${Math.round(z * 100)}%`;
      }
      setTimeout(() => updateSelectionQuickbar(ed.getSelected?.()), 80);
    });

    // Automatic Proportional Rescale whenever panels collapse/expand or window resizes!
    const stageElForRo = document.querySelector('.artboard-stage');
    if (stageElForRo && typeof ResizeObserver !== 'undefined') {
      let roTimer = null;
      const ro = new ResizeObserver(() => {
        if (!editor || !proportionalZoomMode) return;
        clearTimeout(roTimer);
        roTimer = setTimeout(() => {
          const refW = proportionalZoomMode === 'fit1440' ? 1440 : 1280;
          applyProportionalFitZoom(editor, refW);
        }, 45);
      });
      ro.observe(stageElForRo);
    }

    // TUVAL v19.0: Collapsible Left & Right Panels + Focus Canvas Mode (Ctrl+\)
    const vBodyEl = document.getElementById('visual-body');
    const toggleLeftBtn = document.getElementById('v-toggle-left-btn');
    const toggleRightBtn = document.getElementById('v-toggle-right-btn');
    const focusCanvasBtn = document.getElementById('v-focus-canvas-btn');
    const edgeOpenLeft = document.getElementById('v-edge-open-left');
    const edgeOpenRight = document.getElementById('v-edge-open-right');

    const syncPanelToggleUI = () => {
      if (!vBodyEl) return;
      const leftClosed = vBodyEl.classList.contains('is-left-collapsed');
      const rightClosed = vBodyEl.classList.contains('is-right-collapsed');
      toggleLeftBtn?.classList.toggle('is-active', !leftClosed);
      toggleRightBtn?.classList.toggle('is-active', !rightClosed);
      focusCanvasBtn?.classList.toggle('is-active', leftClosed && rightClosed);
      if (edgeOpenLeft) edgeOpenLeft.hidden = !leftClosed;
      if (edgeOpenRight) edgeOpenRight.hidden = !rightClosed;
      if (editor && proportionalZoomMode) {
        setTimeout(() => applyProportionalFitZoom(editor, proportionalZoomMode === 'fit1440' ? 1440 : 1280), 200);
      }
    };

    toggleLeftBtn?.addEventListener('click', () => {
      vBodyEl?.classList.toggle('is-left-collapsed');
      syncPanelToggleUI();
    });
    toggleRightBtn?.addEventListener('click', () => {
      vBodyEl?.classList.toggle('is-right-collapsed');
      syncPanelToggleUI();
    });
    edgeOpenLeft?.addEventListener('click', () => {
      vBodyEl?.classList.remove('is-left-collapsed');
      syncPanelToggleUI();
    });
    edgeOpenRight?.addEventListener('click', () => {
      vBodyEl?.classList.remove('is-right-collapsed');
      syncPanelToggleUI();
    });
    focusCanvasBtn?.addEventListener('click', () => {
      if (!vBodyEl) return;
      const bothClosed = vBodyEl.classList.contains('is-left-collapsed') && vBodyEl.classList.contains('is-right-collapsed');
      vBodyEl.classList.toggle('is-left-collapsed', !bothClosed);
      vBodyEl.classList.toggle('is-right-collapsed', !bothClosed);
      syncPanelToggleUI();
      showToast(bothClosed ? 'Paneller geri açıldı' : 'Geniş Tuval Modu — Orantılı tam ekran çalışma alanı (Ctrl+\\)');
    });

    // Global window keyboard shortcuts for Cross-Page Copy/Paste & Focus Canvas (Ctrl+\)
    window.addEventListener('keydown', (e) => {
      const vShell = document.getElementById('visual-shell');
      if (!vShell || vShell.hidden) return;
      if ((e.ctrlKey || e.metaKey) && e.key === '\\') {
        e.preventDefault();
        focusCanvasBtn?.click();
        return;
      }
      const tag = (e.target?.tagName || '').toLowerCase();
      if (['input', 'textarea', 'select'].includes(tag) || e.target?.isContentEditable) return;
      const key = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && key === 'c' && editor?.getSelected?.()) {
        const sel = editor.getSelected();
        if (sel && sel.get?.('type') !== 'wrapper') {
          e.preventDefault();
          copyComponentToClipboard(sel);
        }
      } else if ((e.ctrlKey || e.metaKey) && !e.shiftKey && key === 'v' && crossPageClipboard?.html) {
        e.preventDefault();
        pasteComponentFromClipboard();
      }
    });

    // Page-strip Paste button + Saved Personal Components click delegation
    document.getElementById('v-paste-page-btn')?.addEventListener('click', () => pasteComponentFromClipboard());
    document.getElementById('visual-blocks-list')?.addEventListener('click', (e) => {
      const delSaved = e.target.closest('[data-saved-del]');
      if (delSaved) {
        e.stopPropagation();
        const sid = delSaved.dataset.savedDel;
        persistSavedComponents(loadSavedComponents().filter((s) => s.id !== sid));
        renderBlockPicker(document.getElementById('vblock-search')?.value || '', 'saved');
        showToast('Kayıtlı bileşen silindi');
        return;
      }
      const insSaved = e.target.closest('[data-saved-insert],[data-saved-comp-id]');
      if (insSaved) {
        const sid = insSaved.dataset.savedInsert || insSaved.dataset.savedCompId;
        const item = loadSavedComponents().find((s) => s.id === sid);
        if (item) pasteComponentFromClipboard(item);
      }
    });

    // TUVAL v19.0: Toggleable Instant Live Code Peek Drawer
    const liveCodeDrawer = document.getElementById('v-live-code-drawer');
    const liveCodeBtn = document.getElementById('v-live-code-btn');
    const toggleLiveCodeDrawer = (forceOpen = null) => {
      if (!liveCodeDrawer) return;
      const nextOpen = forceOpen !== null ? forceOpen : liveCodeDrawer.hidden;
      liveCodeDrawer.hidden = !nextOpen;
      liveCodeBtn?.classList.toggle('is-active', nextOpen);
      if (nextOpen) refreshLiveCodeDrawer();
    };
    liveCodeBtn?.addEventListener('click', () => toggleLiveCodeDrawer());
    document.getElementById('v-lcd-close-btn')?.addEventListener('click', () => toggleLiveCodeDrawer(false));
    document.querySelectorAll('[data-lcd-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        liveCodeScope = btn.dataset.lcdScope || 'selected';
        document.querySelectorAll('[data-lcd-scope]').forEach((b) => b.classList.toggle('is-active', b === btn));
        refreshLiveCodeDrawer();
      });
    });
    document.getElementById('v-lcd-copy-btn')?.addEventListener('click', async () => {
      const htmlTxt = document.getElementById('v-lcd-html')?.textContent || '';
      const cssTxt = document.getElementById('v-lcd-css')?.textContent || '';
      try {
        await navigator.clipboard.writeText(`${htmlTxt}\n\n<style>\n${cssTxt}\n</style>`);
        showToast('Canlı HTML + CSS kodu panoya kopyalandı ✓');
      } catch {}
    });
    document.getElementById('v-lcd-ide-btn')?.addEventListener('click', async () => {
      const code = await getCleanCode();
      if (code) onSyncToCode?.(code);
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
          insertContentSmart(
            `<img class="tv-photo" src="${dataUrl}" alt="${file.name.replace(/"/g, '&quot;')}" style="max-height:420px;">`,
            file.name,
            'upload-image'
          );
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
    applyCustomPalette,
    addNewPage,
    deletePage,
    syncNavbarAcrossPages,
    switchLeftTab,
    getCleanCode,
    getShareData,
    serializeWorkspace,
    restoreWorkspace,
    syncFromCodeFiles,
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
      customPalette,
      name: currentSiteName,
      pageCount: pages.length,
      pages: pages.map((p) => ({ title: p.title, filename: p.filename })),
    }),
  };
}
