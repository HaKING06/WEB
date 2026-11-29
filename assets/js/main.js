import { STARTERS } from './data/starters.js';
import { initTheme } from './modules/theme.js';
import { highlightCode, renderLineNumbers, formatCode, attachEditorBehaviors } from './modules/syntax.js';
import { createRunner } from './modules/runner.js';
import { initViewportAndSplitter } from './modules/viewport.js';
import {
  decodeSharedHash,
  buildShareUrl,
  saveActiveState,
  loadActiveState,
  getSavedSlots,
  saveSlot,
  deleteSlot,
  downloadStandaloneHtml,
} from './modules/storage.js';
import { initCssLab } from './modules/css-lab.js';
import { initLibrary } from './modules/library.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initViewportAndSplitter();

  const state = {
    name: STARTERS[0].name,
    html: STARTERS[0].html,
    css: STARTERS[0].css,
    js: STARTERS[0].js,
  };

  let activeLang = 'html';
  let autoRun = true;
  let debounceTimer = null;

  // DOM refs
  const nameInput = document.getElementById('project-name');
  const starterSelect = document.getElementById('starter-select');
  const langTabs = [...document.querySelectorAll('[data-lang]')];
  const codeInput = document.getElementById('code-input');
  const codeHighlight = document.getElementById('code-highlight');
  const codeGutter = document.getElementById('code-gutter');
  const cursorPosEl = document.getElementById('cursor-pos');
  const charCountEl = document.getElementById('char-count');
  const autoRunChk = document.getElementById('auto-run-chk');
  const consolePanel = document.getElementById('console-panel');
  const toastEl = document.getElementById('studio-toast');

  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2200);
  };

  // Populate starter template dropdown
  if (starterSelect) {
    starterSelect.innerHTML = STARTERS.map((s) => `<option value="${s.id}">${s.name}</option>`).join('');
  }

  // Hydrate from URL share hash -> localStorage -> default starter
  const shared = decodeSharedHash();
  const saved = shared || loadActiveState();
  if (saved) {
    state.name = saved.name || state.name;
    state.html = saved.html ?? state.html;
    state.css = saved.css ?? state.css;
    state.js = saved.js ?? state.js;
    if (shared) showToast('Paylaşılan canlı kod yüklendi ✓');
  }
  if (nameInput) nameInput.value = state.name;

  // Runner
  const runner = createRunner({
    iframe: document.getElementById('preview-iframe'),
    consoleBody: document.getElementById('console-body'),
    consoleBadge: document.getElementById('console-badge'),
    runTimeEl: document.getElementById('run-time'),
    onLog: (lvl) => {
      if (lvl === 'error' && consolePanel?.classList.contains('is-collapsed')) {
        consolePanel.classList.remove('is-collapsed');
      }
    },
  });

  const syncEditorView = () => {
    const val = state[activeLang] || '';
    if (codeInput.value !== val) codeInput.value = val;
    codeHighlight.innerHTML = highlightCode(activeLang, val);
    codeGutter.textContent = renderLineNumbers(val);
    if (charCountEl) {
      const lines = val.split('\n').length;
      charCountEl.textContent = `${activeLang.toUpperCase()} · ${lines} satır · ${val.length} karakter`;
    }
  };

  const updateCursorMeta = () => {
    if (!cursorPosEl) return;
    const pos = codeInput.selectionStart || 0;
    const before = codeInput.value.slice(0, pos);
    const line = before.split('\n').length;
    const col = before.length - before.lastIndexOf('\n');
    cursorPosEl.textContent = `Satır ${line}, Sütun ${col}`;
  };

  const scheduleRun = (immediate = false) => {
    saveActiveState(state);
    clearTimeout(debounceTimer);
    if (immediate) {
      runner.run(state);
      return;
    }
    if (!autoRun) return;
    debounceTimer = setTimeout(() => runner.run(state), 260);
  };

  const onCodeEdited = () => {
    state[activeLang] = codeInput.value;
    syncEditorView();
    updateCursorMeta();
    scheduleRun(false);
  };

  codeInput.addEventListener('input', onCodeEdited);
  codeInput.addEventListener('click', updateCursorMeta);
  codeInput.addEventListener('keyup', updateCursorMeta);
  codeInput.addEventListener('scroll', () => {
    codeHighlight.scrollTop = codeInput.scrollTop;
    codeHighlight.scrollLeft = codeInput.scrollLeft;
    codeGutter.scrollTop = codeInput.scrollTop;
  });
  attachEditorBehaviors(codeInput, onCodeEdited);

  // Switch HTML / CSS / JS tabs
  const switchLang = (lang) => {
    activeLang = lang;
    langTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.lang === lang));
    syncEditorView();
    codeInput.scrollTop = 0;
    codeHighlight.scrollTop = 0;
    codeGutter.scrollTop = 0;
    updateCursorMeta();
  };
  langTabs.forEach((t) => t.addEventListener('click', () => switchLang(t.dataset.lang)));

  // Starter switcher
  starterSelect?.addEventListener('change', () => {
    const found = STARTERS.find((s) => s.id === starterSelect.value);
    if (!found) return;
    state.name = found.name;
    state.html = found.html;
    state.css = found.css;
    state.js = found.js;
    if (nameInput) nameInput.value = state.name;
    syncEditorView();
    scheduleRun(true);
    showToast(`Şablon yüklendi: ${found.name}`);
  });

  nameInput?.addEventListener('input', () => {
    state.name = nameInput.value;
    saveActiveState(state);
  });

  // Topbar actions
  document.getElementById('run-btn')?.addEventListener('click', () => scheduleRun(true));
  document.getElementById('format-btn')?.addEventListener('click', () => {
    state[activeLang] = formatCode(activeLang, state[activeLang]);
    syncEditorView();
    scheduleRun(true);
    showToast(`${activeLang.toUpperCase()} biçimlendirildi ✓`);
  });
  document.getElementById('copy-active-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(state[activeLang]);
      showToast(`${activeLang.toUpperCase()} kodu kopyalandı ✓`);
    } catch {}
  });
  document.getElementById('export-btn')?.addEventListener('click', () => {
    downloadStandaloneHtml(state);
    showToast('Tek dosya .html indirildi ✓');
  });
  document.getElementById('share-btn')?.addEventListener('click', async () => {
    const url = buildShareUrl(state);
    try {
      window.history.replaceState(null, '', url);
      await navigator.clipboard.writeText(url);
      showToast('Paylaşılabilir canlı link kopyalandı ✓');
    } catch {
      showToast('Link adres çubuğuna işlendi ✓');
    }
  });

  autoRunChk?.addEventListener('change', () => {
    autoRun = autoRunChk.checked;
    showToast(autoRun ? 'Otomatik çalıştırma açık' : 'Manuel çalıştırma modu (Ctrl+Enter)');
  });

  // Console controls
  document.getElementById('console-toggle-btn')?.addEventListener('click', () => {
    consolePanel?.classList.toggle('is-collapsed');
  });
  document.getElementById('console-clear-btn')?.addEventListener('click', () => runner.clearConsole());

  // Drawers & Modals manager
  const drawers = {
    library: document.getElementById('drawer-library'),
    csslab: document.getElementById('drawer-csslab'),
    saved: document.getElementById('drawer-saved'),
    shortcuts: document.getElementById('modal-shortcuts'),
  };

  const closeAllOverlays = () => {
    Object.values(drawers).forEach((el) => { if (el) el.hidden = true; });
    document.querySelectorAll('[data-open-drawer]').forEach((b) => b.classList.remove('is-active'));
  };

  const openOverlay = (key) => {
    const target = drawers[key];
    if (!target) return;
    const wasHidden = target.hidden;
    closeAllOverlays();
    if (wasHidden) {
      target.hidden = false;
      document.querySelector(`[data-open-drawer="${key}"]`)?.classList.add('is-active');
      if (key === 'saved') renderSavedSlots();
    }
  };

  document.querySelectorAll('[data-open-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => openOverlay(btn.dataset.openDrawer));
  });
  document.querySelectorAll('[data-close-overlay]').forEach((btn) => {
    btn.addEventListener('click', closeAllOverlays);
  });
  Object.values(drawers).forEach((ov) => {
    ov?.addEventListener('click', (e) => { if (e.target === ov) closeAllOverlays(); });
  });

  // Saved Projects Drawer
  const slotsListEl = document.getElementById('saved-slots-list');
  const renderSavedSlots = () => {
    if (!slotsListEl) return;
    const list = getSavedSlots();
    if (!list.length) {
      slotsListEl.innerHTML = '<p style="color:var(--ink-muted);text-align:center;padding:24px 0;">Henüz kayıtlı çalışmanız yok. Üstteki <strong>Mevcut Çalışmayı Kaydet</strong> düğmesini kullanın.</p>';
      return;
    }
    slotsListEl.innerHTML = list
      .map(
        (s) => `<div class="slot-card">
          <div><strong>${s.name}</strong><small>${s.savedAt}</small></div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="tbtn tbtn-cyan" data-load-slot="${s.id}">Aç</button>
            <button type="button" class="tbtn" data-del-slot="${s.id}" aria-label="Sil">Sil</button>
          </div>
        </div>`
      )
      .join('');
  };

  document.getElementById('save-slot-btn')?.addEventListener('click', () => {
    saveSlot(state);
    renderSavedSlots();
    showToast(`"${state.name}" tarayıcıya kaydedildi ✓`);
  });

  slotsListEl?.addEventListener('click', (e) => {
    const loadBtn = e.target.closest('[data-load-slot]');
    if (loadBtn) {
      const slot = getSavedSlots().find((x) => x.id === loadBtn.dataset.loadSlot);
      if (!slot) return;
      state.name = slot.name;
      state.html = slot.html;
      state.css = slot.css;
      state.js = slot.js;
      if (nameInput) nameInput.value = state.name;
      syncEditorView();
      scheduleRun(true);
      closeAllOverlays();
      showToast(`"${slot.name}" yüklendi ✓`);
      return;
    }
    const delBtn = e.target.closest('[data-del-slot]');
    if (delBtn) {
      deleteSlot(delBtn.dataset.delSlot);
      renderSavedSlots();
      showToast('Kayıt silindi');
    }
  });

  // Initialize CSS Lab & UI Component Library
  initCssLab({
    showToast,
    onInjectCss: (snippet) => {
      state.css = `${state.css.trim()}\n\n/* CSS Lab */\n${snippet}\n`;
      switchLang('css');
      scheduleRun(true);
      closeAllOverlays();
      showToast('CSS kodu editöre eklendi ✓');
    },
  });

  initLibrary({
    showToast,
    onInsert: (comp) => {
      state.html = `${state.html.trim()}\n\n<!-- ${comp.name} -->\n${comp.html}\n`;
      state.css = `${state.css.trim()}\n\n/* ${comp.name} */\n${comp.css}\n`;
      if (comp.js) state.js = `${state.js.trim()}\n\n// ${comp.name}\n${comp.js}\n`;
      syncEditorView();
      scheduleRun(true);
      closeAllOverlays();
      showToast(`"${comp.name}" editöre eklendi ✓`);
    },
  });

  // Mobile Editor / Preview toggle
  const workspace = document.getElementById('workspace');
  const mobileBtns = [...document.querySelectorAll('[data-mobile-view]')];
  mobileBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mobileView;
      if (workspace) workspace.dataset.mobilePane = mode;
      mobileBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  // Global IDE Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      scheduleRun(true);
      showToast('Çalıştırıldı ⚡');
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      saveSlot(state);
      showToast(`"${state.name}" kaydedildi ✓`);
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
      e.preventDefault();
      openOverlay('library');
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
      e.preventDefault();
      consolePanel?.classList.toggle('is-collapsed');
    } else if (e.key === 'Escape') {
      closeAllOverlays();
    }
  });

  // Initial render & execute
  syncEditorView();
  updateCursorMeta();
  scheduleRun(true);
});
