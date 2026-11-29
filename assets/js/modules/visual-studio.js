// TUVAL No-Code Visual Website Studio (Powered by Open-Source GrapesJS + Brand Style Remix Engine!)
// Lets anyone with ZERO HTML/CSS knowledge drag-and-drop full websites, upload images, remix brands, and sync cleanly with Monaco IDE!

import { VISUAL_BLOCKS } from '../data/visual-blocks.js';
import { VISUAL_TEMPLATES, BRAND_REMIX_THEMES, buildBaseSiteCss } from '../data/visual-templates.js';

export function createVisualStudio({ onSyncToCode, onOpenPublish, showToast }) {
  let editor = null;
  let currentTemplateId = VISUAL_TEMPLATES[0].id;
  let currentRemixId = VISUAL_TEMPLATES[0].defaultRemix;
  let initialized = false;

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
        appendTo: '#gjs-blocks',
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

    // Register 22 categorized Turkish drag-and-drop blocks
    VISUAL_BLOCKS.forEach((b) => {
      editor.Blocks.add(b.id, {
        label: b.label,
        category: b.category,
        content: b.content,
      });
    });

    // Load default full-page Swiss template immediately
    loadTemplate(currentTemplateId, true);
    initialized = true;
    return editor;
  };

  const applyRemix = (remixId, silent = false) => {
    const ed = ensureInit();
    if (!ed) return;
    currentRemixId = remixId;
    const baseCss = buildBaseSiteCss(remixId);
    // Replace existing CSS rules cleanly while preserving custom inline rules if any
    const currentHtml = ed.getHtml();
    ed.setComponents(currentHtml);
    ed.setStyle(baseCss);
    document.querySelectorAll('[data-remix-id]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.remixId === remixId);
    });
    if (!silent) {
      const themeObj = BRAND_REMIX_THEMES.find((x) => x.id === remixId);
      showToast(`Marka stili uygulandı: ${themeObj?.name || remixId} 🎨`);
    }
  };

  const loadTemplate = (templateId, silent = false) => {
    const tpl = VISUAL_TEMPLATES.find((t) => t.id === templateId) || VISUAL_TEMPLATES[0];
    const ed = editor || ensureInit();
    if (!ed) return;
    currentTemplateId = tpl.id;
    currentRemixId = tpl.defaultRemix || 'swiss-paper';
    ed.setComponents(tpl.html);
    ed.setStyle(buildBaseSiteCss(currentRemixId));
    document.querySelectorAll('[data-remix-id]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.remixId === currentRemixId);
    });
    if (!silent) showToast(`Kodsuz şablon yüklendi: ${tpl.name} ✓`);
  };

  const getCleanCode = () => {
    const ed = ensureInit();
    if (!ed) return null;
    const rawHtml = ed.getHtml() || '';
    // Strip outer <body> wrapper if GrapesJS wrapped it
    const cleanHtml = rawHtml.replace(/^<body[^>]*>/i, '').replace(/<\/body>$/i, '').trim();
    const css = (ed.getCss() || '').trim();
    const tpl = VISUAL_TEMPLATES.find((t) => t.id === currentTemplateId);
    return {
      name: tpl?.name || 'TUVAL Görsel Proje',
      html: cleanHtml,
      css,
    };
  };

  const loadFromCode = (html, css) => {
    const ed = ensureInit();
    if (!ed) return;
    ed.setComponents(html || '');
    ed.setStyle(css || buildBaseSiteCss(currentRemixId));
  };

  const bindUI = () => {
    // Left Panel Tabs (Bloklar / Şablonlar / Stil Remix)
    const leftTabs = [...document.querySelectorAll('[data-vleft-tab]')];
    const leftViews = [...document.querySelectorAll('[data-vleft-view]')];
    leftTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.vleftTab;
        leftTabs.forEach((b) => b.classList.toggle('is-active', b === btn));
        leftViews.forEach((v) => {
          v.hidden = v.dataset.vleftView !== key;
        });
      });
    });

    // Right Panel Tabs (Stil / Katman / Özellik)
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

    // Populate 6 No-Code Templates
    const tplHost = document.getElementById('visual-templates-list');
    if (tplHost) {
      tplHost.innerHTML = VISUAL_TEMPLATES.map(
        (t) => `<button type="button" class="vtpl-card" data-vtpl-id="${t.id}">
          <span class="vtpl-tag">${t.tag}</span>
          <strong>${t.name}</strong>
          <small>${t.desc}</small>
        </button>`
      ).join('');
      tplHost.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-vtpl-id]');
        if (btn) loadTemplate(btn.dataset.vtplId);
      });
    }

    // Populate 10 Brand Style Remix Themes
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

    // Device Switcher in Visual Toolbar
    const devBtns = [...document.querySelectorAll('[data-vdev]')];
    devBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const ed = ensureInit();
        if (!ed) return;
        ed.setDevice(btn.dataset.vdev);
        devBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });

    // Undo / Redo / Clear / Grid Outlines
    document.getElementById('v-undo-btn')?.addEventListener('click', () => ensureInit()?.UndoManager.undo());
    document.getElementById('v-redo-btn')?.addEventListener('click', () => ensureInit()?.UndoManager.redo());
    document.getElementById('v-outline-btn')?.addEventListener('click', (e) => {
      const ed = ensureInit();
      if (!ed) return;
      const active = e.currentTarget.classList.toggle('is-active');
      if (active) ed.runCommand('sw-visibility');
      else ed.stopCommand('sw-visibility');
    });

    // Local Image Upload -> Insert or Replace Selected Image directly on Canvas!
    document.getElementById('v-upload-img-input')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      const ed = ensureInit();
      if (!file || !ed) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        const sel = ed.getSelected();
        if (sel && sel.is('image')) {
          sel.setAttributes({ src: dataUrl, alt: file.name });
        } else {
          ed.addComponents(`<img src="${dataUrl}" alt="${file.name}" style="max-width:100%;border-radius:var(--tv-radius);display:block;margin:16px auto;">`);
        }
        showToast(`Görsel tuvale eklendi: ${file.name} ✓`);
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });

    // Sync Visual Design -> Monaco Code IDE
    document.getElementById('v-to-code-btn')?.addEventListener('click', () => {
      const code = getCleanCode();
      if (code) onSyncToCode?.(code);
    });

    // Open Production SEO .ZIP Publish Wizard directly from Visual Toolbar
    document.getElementById('v-publish-btn')?.addEventListener('click', () => {
      const code = getCleanCode();
      if (code) onOpenPublish?.(code);
    });

    // Mobile Visual Panel Toggle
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
    loadFromCode,
    isInitialized: () => initialized,
  };
}
