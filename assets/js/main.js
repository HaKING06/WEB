import { STARTERS } from './data/starters.js';
import { CURATED_PACKAGES, searchCdnjs } from './data/packages.js';
import { initTheme } from './modules/theme.js';
import { createCodeEditor, languageForFile } from './modules/monaco-editor.js';
import { formatWithPrettier } from './modules/prettier-fmt.js';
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
  exportSingleHtml,
  exportProjectZip,
  importLocalFile,
} from './modules/storage.js';
import { initCssLab } from './modules/css-lab.js';
import { initLibrary } from './modules/library.js';

  const extClass = (name) => {
    const e = String(name || '').split('.').pop().toLowerCase();
    if (e === 'html') return 'ext-html';
    if (e === 'css') return 'ext-css';
    if (e === 'js' || e === 'mjs') return 'ext-js';
    if (e === 'jsx' || e === 'tsx' || e === 'ts') return 'ext-jsx';
    if (e === 'json') return 'ext-json';
    return 'ext-other';
  };

  document.addEventListener('DOMContentLoaded', async () => {
    window.lucide?.createIcons();

    // Default state -> SaaS Analytics Dashboard (Tailwind + Chart.js!)
    const starter0 = STARTERS[0];
    const state = {
      name: starter0.name,
      packages: [...starter0.packages],
      customCdns: [...starter0.customCdns],
      activeFile: starter0.activeFile,
      files: { ...starter0.files },
    };

    let autoRun = true;
    let debounceTimer = null;
    let editorApi = null;
    let inspectOn = false;
    let activeSidebar = window.innerWidth > 960 ? 'explorer' : null;

    const toastEl = document.getElementById('studio-toast');
    let toastTimer = null;
    const showToast = (msg) => {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add('is-show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2300);
    };

      // Theme manager (syncs Monaco Editor theme too!)
      const themeCtrl = initTheme((mode) => {
        editorApi?.setTheme(mode);
      });

      // Hydrate from #lz= share URL or localStorage
      const shared = decodeSharedHash();
      const persisted = shared || loadActiveState();
      if (persisted) {
        state.name = persisted.name || state.name;
        state.packages = Array.isArray(persisted.packages) ? persisted.packages : [];
        state.customCdns = Array.isArray(persisted.customCdns) ? persisted.customCdns : [];
        state.files = { ...persisted.files };
        state.activeFile = state.files[persisted.activeFile] !== undefined ? persisted.activeFile : Object.keys(state.files)[0];
        if (shared) showToast('Paylaşılan çok dosyalı proje yüklendi ✓');
      }

      // DOM Elements
      const nameInput = document.getElementById('project-name');
      const starterSelect = document.getElementById('starter-select');
      const fileTreeEl = document.getElementById('file-tree');
      const explorerPkgsEl = document.getElementById('explorer-active-pkgs');
      const openTabsEl = document.getElementById('open-tabs');
      const cursorPosEl = document.getElementById('cursor-pos');
      const diagEl = document.getElementById('diag-status');
      const fileLangEl = document.getElementById('file-lang-status');
      const pkgRailBadge = document.getElementById('pkg-rail-badge');
      const workspaceEl = document.getElementById('workspace');
      const devtoolsPanel = document.getElementById('devtools-panel');
      const inspectBtn = document.getElementById('inspect-btn');

      if (nameInput) nameInput.value = state.name;
      if (starterSelect) {
        starterSelect.innerHTML = STARTERS.map((s) => `<option value="${s.id}">${s.name}</option>`).join('');
      }

      // Viewport + Splitter
      const vpCtrl = initViewportAndSplitter({
        onResizeEditor: () => editorApi?.layout(),
      });

      // Runner + 3-Tab DevTools
      const runner = createRunner({
        iframe: document.getElementById('preview-iframe'),
        consoleLogs: document.getElementById('console-logs'),
        consoleBadge: document.getElementById('console-badge'),
        runTimeEl: document.getElementById('run-time'),
        inspectorBody: document.getElementById('inspector-body'),
        auditBody: document.getElementById('audit-body'),
        onLog: (lvl) => {
          if (lvl === 'error' && devtoolsPanel?.classList.contains('is-collapsed')) {
            devtoolsPanel.classList.remove('is-collapsed');
          }
        },
      });

      const scheduleRun = (immediate = false) => {
        saveActiveState(state);
        clearTimeout(debounceTimer);
        if (immediate) {
          runner.run(state);
          return;
        }
        if (!autoRun) return;
        debounceTimer = setTimeout(() => runner.run(state), 340);
      };

      // Render Explorer File Tree + Open Editor Tabs + Active Package Badges
      const renderFileUI = () => {
        const names = Object.keys(state.files);
        if (fileTreeEl) {
          fileTreeEl.innerHTML = names
            .map(
              (fn) => `<div class="file-row${fn === state.activeFile ? ' is-active' : ''}" data-select-file="${fn}">
            <div class="file-row-left"><i class="file-ext-dot ${extClass(fn)}"></i><span>${fn}</span></div>
            <div class="file-row-actions">
              <button type="button" class="mini-icon-btn" data-rename-file="${fn}" title="Yeniden adlandır">✎</button>
              ${fn !== 'index.html' ? `<button type="button" class="mini-icon-btn" data-delete-file="${fn}" title="Sil">✕</button>` : ''}
            </div>
          </div>`
            )
            .join('');
        }

        if (openTabsEl) {
          openTabsEl.innerHTML = names
            .map(
              (fn) => `<button type="button" class="ed-tab${fn === state.activeFile ? ' is-active' : ''}" data-select-file="${fn}">
            <i class="file-ext-dot ${extClass(fn)}"></i>${fn}
          </button>`
            )
            .join('');
        }

        if (fileLangEl) {
          fileLangEl.textContent = `${state.activeFile} (${languageForFile(state.activeFile).toUpperCase()})`;
        }

        const pkgCount = state.packages.length + state.customCdns.length;
        if (pkgRailBadge) {
          pkgRailBadge.textContent = String(pkgCount);
          pkgRailBadge.hidden = pkgCount === 0;
        }
        if (explorerPkgsEl) {
          const namesList = [
            ...CURATED_PACKAGES.filter((p) => state.packages.includes(p.id)).map((p) => p.name),
            ...state.customCdns.map((c) => c.name),
          ];
          explorerPkgsEl.innerHTML = namesList.length
            ? namesList.map((n) => `<span class="comp-tag">${n}</span>`).join(' ')
            : '<span style="font-size:0.72rem;color:var(--ink-muted);">Harici paket yok (Saf Web)</span>';
        }
      };

      const openFile = (fname) => {
        if (!(fname in state.files)) return;
        state.activeFile = fname;
        editorApi?.openFile(fname, state.files[fname]);
        renderFileUI();
        saveActiveState(state);
      };

      // Initialize Real VS Code Monaco Editor!
      editorApi = await createCodeEditor({
        container: document.getElementById('monaco-host'),
        initialFiles: state.files,
        activeFile: state.activeFile,
        theme: themeCtrl.getCurrent(),
        onChange: (fname, val) => {
          state.files[fname] = val;
          scheduleRun(false);
        },
        onCursor: (ln, col) => {
          if (cursorPosEl) cursorPosEl.textContent = `Satır ${ln}, Sütun ${col}`;
        },
        onDiagnostics: (errs, warns) => {
          if (!diagEl) return;
          diagEl.textContent = errs ? `${errs} Hata` : warns ? `${warns} Uyarı` : '0 Hata';
          diagEl.style.color = errs ? 'var(--danger)' : warns ? 'var(--warn)' : 'var(--run)';
        },
      });

      // File Explorer & Tab Click Handlers
      const handleFileSelect = (e) => {
        const del = e.target.closest('[data-delete-file]');
        if (del) {
          const target = del.dataset.deleteFile;
          if (target === 'index.html') return;
          delete state.files[target];
          if (state.activeFile === target) state.activeFile = Object.keys(state.files)[0];
          editorApi.syncAllFiles(state.files, state.activeFile);
          renderFileUI();
          scheduleRun(true);
          showToast(`${target} silindi`);
          return;
        }
        const ren = e.target.closest('[data-rename-file]');
        if (ren) {
          const oldName = ren.dataset.renameFile;
          if (oldName === 'index.html') { showToast('index.html ana dosya olduğu için yeniden adlandırılamaz'); return; }
          const nextName = window.prompt('Yeni dosya adı:', oldName)?.trim();
          if (!nextName || nextName === oldName || nextName in state.files) return;
          state.files[nextName] = state.files[oldName];
          delete state.files[oldName];
          if (state.activeFile === oldName) state.activeFile = nextName;
          editorApi.syncAllFiles(state.files, state.activeFile);
          renderFileUI();
          scheduleRun(true);
          showToast(`${oldName} → ${nextName}`);
          return;
        }
        const sel = e.target.closest('[data-select-file]');
        if (sel) openFile(sel.dataset.selectFile);
      };

      fileTreeEl?.addEventListener('click', handleFileSelect);
      openTabsEl?.addEventListener('click', handleFileSelect);

      document.getElementById('new-file-btn')?.addEventListener('click', () => {
        const raw = window.prompt('Yeni dosya adı (ör. helpers.js, theme.css, data.json, Card.jsx):', 'module.js')?.trim();
        if (!raw) return;
        const clean = raw.replace(/[^a-zA-Z0-9._-]/g, '');
        if (!clean || clean in state.files) { showToast('Geçersiz veya zaten mevcut dosya adı'); return; }
        const starterContent = clean.endsWith('.json')
          ? '{\n  "title": "Yeni Veri"\n}\n'
          : clean.endsWith('.css')
            ? '/* Yeni stil dosyası */\n'
            : clean.endsWith('.jsx')
              ? 'function YeniBilesen() {\n  return <div className="p-4">Merhaba JSX</div>;\n}\n'
              : '// Yeni modül\nexport const version = "1.0";\n';
        state.files[clean] = starterContent;
        state.activeFile = clean;
        editorApi.syncAllFiles(state.files, clean);
        renderFileUI();
        scheduleRun(true);
        showToast(`${clean} oluşturuldu ✓`);
      });

      // Activity Rail & Docked Sidebar Switching
      const sidebarEl = document.getElementById('sidebar-panel');
      const sidebarTitle = document.getElementById('sidebar-title');
      const sidebarViews = [...document.querySelectorAll('[data-sidebar-view]')];
      const railBtns = [...document.querySelectorAll('[data-rail]')];

      const SIDEBAR_META = {
        explorer: { title: 'Dosya Gezgini', wide: false },
        packages: { title: 'Paketler & CDN', wide: true },
        library: { title: 'UI Bileşenleri', wide: true },
        csslab: { title: 'Görsel CSS Lab', wide: true },
        saved: { title: 'Kayıtlar & İçe Aktar', wide: false },
        settings: { title: 'IDE Ayarları', wide: false },
      };

      const setSidebar = (key) => {
        activeSidebar = activeSidebar === key ? null : key;
        railBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.rail === activeSidebar));
        if (!sidebarEl) return;
        if (!activeSidebar) {
          sidebarEl.hidden = true;
        } else {
          sidebarEl.hidden = false;
          const meta = SIDEBAR_META[activeSidebar];
          sidebarEl.classList.toggle('is-wide', Boolean(meta?.wide));
          if (sidebarTitle) sidebarTitle.textContent = meta?.title || activeSidebar;
          sidebarViews.forEach((v) => { v.hidden = v.dataset.sidebarView !== activeSidebar; });
          if (activeSidebar === 'saved') renderSavedSlots();
          if (activeSidebar === 'packages') renderPackages();
        }
        setTimeout(() => { editorApi?.layout(); vpCtrl.applyViewport(); }, 40);
      };

      railBtns.forEach((b) => b.addEventListener('click', () => setSidebar(b.dataset.rail)));
      document.getElementById('sidebar-close-btn')?.addEventListener('click', () => setSidebar(activeSidebar));

      // Apply initial sidebar state
      if (activeSidebar) {
        const initKey = activeSidebar;
        activeSidebar = null;
        setSidebar(initKey);
      } else if (sidebarEl) {
        sidebarEl.hidden = true;
      }

      // Package & CDN Manager (10 curated + Live cdnjs Search!)
      const pkgListEl = document.getElementById('pkg-curated-list');
      const cdnResultsEl = document.getElementById('cdnjs-results');
      const cdnInput = document.getElementById('cdnjs-search');
      const customCdnListEl = document.getElementById('custom-cdn-list');

  const renderPackages = () => {
    if (pkgListEl) {
      pkgListEl.innerHTML = CURATED_PACKAGES.map((p) => {
        const on = state.packages.includes(p.id);
        return `<div class="pkg-card${on ? ' is-enabled' : ''}">
          <div>
            <strong>${p.name} <span class="pkg-ver">${p.version}</span></strong>
            <small>${p.desc}</small>
          </div>
          <button type="button" class="tbtn tbtn-xs${on ? ' tbtn-run' : ''}" data-toggle-pkg="${p.id}">${on ? 'Aktif ✓' : '+ Ekle'}</button>
        </div>`;
    }).join('');
}
    if (customCdnListEl) {
  customCdnListEl.innerHTML = state.customCdns.length
    ? state.customCdns
      .map(
        (c, idx) => `<div class="slot-card">
                <div><strong>${c.name}</strong><small>${c.isCss ? 'CSS' : 'JS'} · cdnjs</small></div>
                <button type="button" class="tbtn tbtn-xs" data-rm-cdn="${idx}">Kaldır</button>
              </div>`
      )
      .join('')
    : '<small style="color:var(--ink-muted);">Henüz özel cdnjs paketi eklenmedi.</small>';
}
renderFileUI();
  };

pkgListEl?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-toggle-pkg]');
  if (!btn) return;
  const id = btn.dataset.togglePkg;
  if (state.packages.includes(id)) state.packages = state.packages.filter((x) => x !== id);
  else state.packages.push(id);
  renderPackages();
  scheduleRun(true);
  showToast('Paket yapılandırması güncellendi ✓');
});

customCdnListEl?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-rm-cdn]');
  if (!btn) return;
  state.customCdns.splice(Number(btn.dataset.rmCdn), 1);
  renderPackages();
  scheduleRun(true);
});

document.getElementById('cdnjs-search-btn')?.addEventListener('click', async () => {
  const q = cdnInput?.value.trim();
  if (!q || !cdnResultsEl) return;
  cdnResultsEl.innerHTML = '<small style="color:var(--cyan);">cdnjs aranıyor…</small>';
  try {
    const items = await searchCdnjs(q);
    if (!items.length) {
      cdnResultsEl.innerHTML = '<small style="color:var(--ink-muted);">Sonuç bulunamadı.</small>';
      return;
    }
    cdnResultsEl.innerHTML = items
      .map(
        (it, idx) => `<div class="pkg-card">
            <div><strong>${it.name} <span class="pkg-ver">${it.version}</span></strong><small>${it.desc.slice(0, 75)}</small></div>
            <button type="button" class="tbtn tbtn-xs tbtn-cyan" data-add-cdn="${idx}">+ Ekle</button>
          </div>`
      )
      .join('');
    cdnResultsEl.onclick = (ev) => {
      const b = ev.target.closest('[data-add-cdn]');
      if (!b) return;
      const chosen = items[Number(b.dataset.addCdn)];
      if (chosen && !state.customCdns.some((c) => c.url === chosen.url)) {
        state.customCdns.push({ name: chosen.name, url: chosen.url, isCss: chosen.isCss });
        renderPackages();
        scheduleRun(true);
        showToast(`${chosen.name} CDN eklendi ✓`);
      }
    };
  } catch {
    cdnResultsEl.innerHTML = '<small style="color:var(--danger);">cdnjs API erişilemedi.</small>';
  }
});

// Starter Switcher
const loadStarter = (starterId) => {
  const s = STARTERS.find((x) => x.id === starterId);
  if (!s) return;
  state.name = s.name;
  state.packages = [...s.packages];
  state.customCdns = [...s.customCdns];
  state.files = { ...s.files };
  state.activeFile = s.activeFile;
  if (nameInput) nameInput.value = state.name;
  if (starterSelect) starterSelect.value = s.id;
  editorApi.syncAllFiles(state.files, state.activeFile);
  renderPackages();
  scheduleRun(true);
  showToast(`Şablon açıldı: ${s.name}`);
};
starterSelect?.addEventListener('change', () => loadStarter(starterSelect.value));
nameInput?.addEventListener('input', () => { state.name = nameInput.value; saveActiveState(state); });

// Prettier AST Formatter
const runPrettier = async () => {
  try {
    const formatted = await formatWithPrettier(state.activeFile, state.files[state.activeFile]);
    state.files[state.activeFile] = formatted;
    editorApi.setValue(formatted);
    scheduleRun(true);
    showToast(`Prettier: ${state.activeFile} biçimlendirildi ✓`);
  } catch (err) {
    showToast(`Biçimlendirme hatası: ${err.message?.slice(0, 48) || 'Sözdizimi kontrol edin'}`);
  }
};
document.getElementById('format-btn')?.addEventListener('click', runPrettier);
document.getElementById('copy-active-btn')?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(state.files[state.activeFile]); showToast(`${state.activeFile} kopyalandı ✓`); } catch { }
});

// Run, Export ZIP, Export HTML, Share LZ URL
document.getElementById('run-btn')?.addEventListener('click', () => { scheduleRun(true); showToast('Çalıştırıldı ⚡'); });
document.getElementById('export-zip-btn')?.addEventListener('click', async () => {
  try { await exportProjectZip(state); showToast('Çok dosyalı .ZIP proje indirildi ✓'); }
  catch (e) { showToast('ZIP oluşturulamadı: ' + e.message); }
});
document.getElementById('export-html-btn')?.addEventListener('click', () => {
  exportSingleHtml(state);
  showToast('Tek dosya .HTML indirildi ✓');
});
document.getElementById('share-btn')?.addEventListener('click', async () => {
  const url = buildShareUrl(state);
  try {
    window.history.replaceState(null, '', url);
    await navigator.clipboard.writeText(url);
    showToast('Sıkıştırılmış canlı link kopyalandı ✓');
  } catch { showToast('Canlı link adres çubuğuna yazıldı ✓'); }
});

// Layout Switcher (Horizontal / Vertical / Full Preview)
const layoutBtns = [...document.querySelectorAll('[data-layout-btn]')];
const setLayout = (mode) => {
  if (workspaceEl) workspaceEl.dataset.layout = mode;
  layoutBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.layoutBtn === mode));
  setTimeout(() => { editorApi?.layout(); vpCtrl.applyViewport(); }, 40);
};
layoutBtns.forEach((b) => b.addEventListener('click', () => setLayout(b.dataset.layoutBtn)));

// 3-Tab DevTools + Live JS REPL + DOM Inspector Toggle
const dtTabs = [...document.querySelectorAll('[data-dt-tab]')];
const dtPanes = [...document.querySelectorAll('[data-dt-pane]')];
const switchDtTab = (tab) => {
  devtoolsPanel?.classList.remove('is-collapsed');
  dtTabs.forEach((b) => b.classList.toggle('is-active', b.dataset.dtTab === tab));
  dtPanes.forEach((p) => { p.hidden = p.dataset.dtPane !== tab; });
};
dtTabs.forEach((b) => b.addEventListener('click', () => switchDtTab(b.dataset.dtTab)));
document.getElementById('dt-toggle-btn')?.addEventListener('click', () => devtoolsPanel?.classList.toggle('is-collapsed'));
document.getElementById('dt-clear-btn')?.addEventListener('click', () => runner.clearConsole());

document.querySelectorAll('[data-log-filter]').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('[data-log-filter]').forEach((x) => x.classList.toggle('is-active', x === b));
    runner.setFilter(b.dataset.logFilter);
  });
});

const replInput = document.getElementById('repl-input');
replInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && replInput.value.trim()) {
    runner.evalRepl(replInput.value.trim());
    replInput.value = '';
  }
});

inspectBtn?.addEventListener('click', () => {
  inspectOn = !inspectOn;
  inspectBtn.classList.toggle('is-active', inspectOn);
  runner.setInspectMode(inspectOn);
  if (inspectOn) {
    switchDtTab('inspector');
    showToast('DOM İnceleyici aktif — önizlemede herhangi bir öğeye tıklayın');
  }
});

// Saved Workspaces & Local File/ZIP Importer
const slotsListEl = document.getElementById('saved-slots-list');
const renderSavedSlots = () => {
  if (!slotsListEl) return;
  const list = getSavedSlots();
  slotsListEl.innerHTML = list.length
    ? list
      .map(
        (s) => `<div class="slot-card">
              <div><strong>${s.name}</strong><small>${s.fileCount || 3} dosya · ${s.savedAt}</small></div>
              <div style="display:flex;gap:4px;">
                <button type="button" class="tbtn tbtn-xs tbtn-cyan" data-load-slot="${s.id}">Aç</button>
                <button type="button" class="tbtn tbtn-xs" data-del-slot="${s.id}">Sil</button>
              </div>
            </div>`
      )
      .join('')
    : '<small style="color:var(--ink-muted);">Henüz kayıtlı çalışma yok.</small>';
};

document.getElementById('save-slot-btn')?.addEventListener('click', () => {
  saveSlot(state);
  renderSavedSlots();
  showToast(`"${state.name}" tarayıcıya kaydedildi ✓`);
});

slotsListEl?.addEventListener('click', (e) => {
  const load = e.target.closest('[data-load-slot]');
  if (load) {
    const s = getSavedSlots().find((x) => x.id === load.dataset.loadSlot);
    if (!s) return;
    state.name = s.name;
    state.packages = [...(s.packages || [])];
    state.customCdns = [...(s.customCdns || [])];
    state.files = { ...s.files };
    state.activeFile = s.activeFile || Object.keys(s.files)[0];
    if (nameInput) nameInput.value = state.name;
    editorApi.syncAllFiles(state.files, state.activeFile);
    renderPackages();
    scheduleRun(true);
    showToast(`"${s.name}" yüklendi ✓`);
    return;
  }
  const del = e.target.closest('[data-del-slot]');
  if (del) {
    deleteSlot(del.dataset.delSlot);
    renderSavedSlots();
  }
});

document.getElementById('import-file-input')?.addEventListener('change', async (e) => {
  const f = e.target.files?.[0];
  if (!f) return;
  try {
    const res = await importLocalFile(f);
    if (res.type === 'zip' && Object.keys(res.files).length) {
      state.name = res.name;
      state.files = res.files;
      state.activeFile = state.files['index.html'] !== undefined ? 'index.html' : Object.keys(state.files)[0];
      if (nameInput) nameInput.value = state.name;
    } else if (res.type === 'single') {
      state.files[res.filename] = res.content;
      state.activeFile = res.filename;
    }
    editorApi.syncAllFiles(state.files, state.activeFile);
    renderFileUI();
    scheduleRun(true);
    showToast(`İçe aktarıldı: ${f.name} ✓`);
  } catch {
    showToast('Dosya içe aktarılamadı');
  }
  e.target.value = '';
});

// IDE Settings Controls
document.getElementById('set-fontsize')?.addEventListener('change', (e) => {
  editorApi?.updateOptions({ fontSize: Number(e.target.value) });
});
document.getElementById('set-minimap')?.addEventListener('change', (e) => {
  editorApi?.updateOptions({ minimap: e.target.checked });
});
document.getElementById('set-wrap')?.addEventListener('change', (e) => {
  editorApi?.updateOptions({ wordWrap: e.target.checked ? 'on' : 'off' });
});
document.getElementById('auto-run-chk')?.addEventListener('change', (e) => {
  autoRun = e.target.checked;
});

// CSS Lab & UI Component Library Integration
initCssLab({
  showToast,
  onInjectCss: (snippet) => {
    const cssFile = Object.keys(state.files).find((f) => f.endsWith('.css')) || 'styles.css';
    state.files[cssFile] = `${(state.files[cssFile] || '').trim()}\n\n/* CSS Lab */\n${snippet}\n`;
    editorApi.syncAllFiles(state.files, cssFile);
    openFile(cssFile);
    scheduleRun(true);
    showToast(`CSS kodu ${cssFile} dosyasına eklendi ✓`);
  },
});

initLibrary({
  showToast,
  onInsert: (comp) => {
    state.files['index.html'] = `${(state.files['index.html'] || '').trim()}\n\n<!-- ${comp.name} -->\n${comp.html}\n`;
    const cssFile = Object.keys(state.files).find((f) => f.endsWith('.css')) || 'styles.css';
    state.files[cssFile] = `${(state.files[cssFile] || '').trim()}\n\n/* ${comp.name} */\n${comp.css}\n`;
    if (comp.js) {
      const jsFile = Object.keys(state.files).find((f) => f.endsWith('.js')) || 'app.js';
      state.files[jsFile] = `${(state.files[jsFile] || '').trim()}\n\n// ${comp.name}\n${comp.js}\n`;
    }
    editorApi.syncAllFiles(state.files, 'index.html');
    openFile('index.html');
    scheduleRun(true);
    showToast(`"${comp.name}" projeye eklendi ✓`);
  },
});

// Mobile Editor/Preview Switcher
const mobileBtns = [...document.querySelectorAll('[data-mobile-view]')];
mobileBtns.forEach((b) => {
  b.addEventListener('click', () => {
    if (workspaceEl) workspaceEl.dataset.mobilePane = b.dataset.mobileView;
    mobileBtns.forEach((x) => x.classList.toggle('is-active', x === b));
    setTimeout(() => { editorApi?.layout(); vpCtrl.applyViewport(); }, 40);
  });
});

// VS Code Style Command Palette (Ctrl+Shift+P / F1)
const cmdModal = document.getElementById('cmd-modal');
const cmdInput = document.getElementById('cmd-input');
const cmdList = document.getElementById('cmd-list');

const COMMANDS = [
  { label: 'Kodu Çalıştır (Run Preview)', kbd: 'Ctrl+Enter', run: () => scheduleRun(true) },
  { label: 'Prettier ile Kodu Biçimlendir', kbd: 'Shift+Alt+F', run: runPrettier },
  { label: 'Projeyi .ZIP Olarak Dışa Aktar', kbd: 'ZIP', run: () => exportProjectZip(state) },
  { label: 'Tek Dosya .HTML Olarak İndir', kbd: 'HTML', run: () => exportSingleHtml(state) },
  { label: 'Paylaşılabilir Canlı Bağlantıyı Kopyala', kbd: 'LZ-URL', run: () => document.getElementById('share-btn')?.click() },
  { label: 'DOM Öğe İnceleyiciyi Aç / Kapat', kbd: 'Inspect', run: () => inspectBtn?.click() },
  { label: 'Paketler & CDN Yöneticisini Aç', kbd: 'CDN', run: () => setSidebar('packages') },
  { label: 'UI Bileşen Kütüphanesini Aç', kbd: 'Ctrl+B', run: () => setSidebar('library') },
  { label: 'Görsel CSS Laboratuvarını Aç', kbd: 'CSS Lab', run: () => setSidebar('csslab') },
  { label: 'Temayı Değiştir (Koyu / Açık IDE)', kbd: 'Theme', run: () => themeCtrl.toggle() },
  { label: 'Yerleşim: Yan Yana (Yatay)', kbd: 'Layout', run: () => setLayout('horizontal') },
  { label: 'Yerleşim: Alt Alta (Dikey)', kbd: 'Layout', run: () => setLayout('vertical') },
  { label: 'Yerleşim: Tam Ekran Önizleme', kbd: 'Layout', run: () => setLayout('preview') },
  { label: 'Editörde Bul (Find)', kbd: 'Ctrl+F', run: () => editorApi?.triggerFind() },
  ...STARTERS.map((s) => ({ label: `Şablon Yükle: ${s.name}`, kbd: s.badge, run: () => loadStarter(s.id) })),
];

let cmdIdx = 0;
const renderCommands = () => {
  if (!cmdList || !cmdInput) return;
  const q = cmdInput.value.toLocaleLowerCase('tr-TR').trim();
  const matches = !q ? COMMANDS : COMMANDS.filter((c) => `${c.label} ${c.kbd}`.toLocaleLowerCase('tr-TR').includes(q));
  cmdIdx = 0;
  cmdList.innerHTML = matches
    .map(
      (c, i) => `<button type="button" class="cmd-row${i === 0 ? ' is-selected' : ''}" data-cmd-i="${i}">
          <span>${c.label}</span><span class="kbd">${c.kbd}</span>
        </button>`
    )
    .join('');
  cmdList.onclick = (ev) => {
    const b = ev.target.closest('[data-cmd-i]');
    if (!b) return;
    closeCmd();
    matches[Number(b.dataset.cmdI)]?.run();
  };
};

const openCmd = () => {
  if (!cmdModal || !cmdInput) return;
  cmdModal.hidden = false;
  cmdInput.value = '';
  renderCommands();
  setTimeout(() => cmdInput.focus(), 20);
};
const closeCmd = () => { if (cmdModal) cmdModal.hidden = true; };

document.getElementById('cmd-open-btn')?.addEventListener('click', openCmd);
cmdModal?.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmd(); });
cmdInput?.addEventListener('input', renderCommands);
cmdInput?.addEventListener('keydown', (e) => {
  const rows = [...(cmdList?.querySelectorAll('.cmd-row') || [])];
  if (!rows.length) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); cmdIdx = (cmdIdx + 1) % rows.length; }
  else if (e.key === 'ArrowUp') { e.preventDefault(); cmdIdx = (cmdIdx - 1 + rows.length) % rows.length; }
  else if (e.key === 'Enter') { e.preventDefault(); rows[cmdIdx]?.click(); return; }
  else return;
  rows.forEach((r, i) => r.classList.toggle('is-selected', i === cmdIdx));
  rows[cmdIdx]?.scrollIntoView({ block: 'nearest' });
});

// Global IDE Shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === 'F1' || ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'p')) {
    e.preventDefault();
    cmdModal?.hidden ? openCmd() : closeCmd();
  } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    scheduleRun(true);
    showToast('Çalıştırıldı ⚡');
  } else if (e.shiftKey && e.altKey && e.key.toLowerCase() === 'f') {
    e.preventDefault();
    runPrettier();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    saveSlot(state);
    showToast(`"${state.name}" kaydedildi ✓`);
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
    e.preventDefault();
    setSidebar('explorer');
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
    e.preventDefault();
    devtoolsPanel?.classList.toggle('is-collapsed');
  } else if (e.key === 'Escape') {
    closeCmd();
  }
});

// Initial Render & First Execution
renderPackages();
scheduleRun(true);
});
