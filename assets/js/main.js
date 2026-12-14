// TUVAL v8.0 — Dual-Mode Orchestrator + Multi-Page No-Code + Live SEO Audit + Instant-Scan QR + Prettier Sync + SPA History Router
import { STARTERS } from './data/starters.js';
import { CURATED_PACKAGES, searchCdnjs } from './data/packages.js';
import { initTheme } from './modules/theme.js';
import { createCodeEditor, languageForFile } from './modules/monaco-editor.js';
import { formatWithPrettier } from './modules/prettier-fmt.js';
import { buildPreviewDocument } from './modules/bundler.js';
import { createRunner } from './modules/runner.js';
import { initViewportAndSplitter } from './modules/viewport.js';
import {
  decodeSharedHash,
  buildShareUrl,
  buildVisualShareUrl,
  stripInlineDataImages,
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
import { DEFAULT_MOCK_ROUTES, initMockApiPanel } from './modules/mock-api.js';
import { initTokensPanel } from './modules/tokens-extractor.js';
import { initSnapshots } from './modules/snapshots.js';
import {
  buildEncryptedShareUrl,
  decryptSharedHash,
  hasEncryptedHash,
  renderQrSvg,
} from './modules/crypto-share.js';
import { shortenShareForQr } from './modules/qr-shortener.js';
import { createVisualStudio } from './modules/visual-studio.js';
import { convertVisualToFramework } from './modules/code-cleaner.js';
import { exportProductionSeoZip, createDiskFolderSync } from './modules/publish-and-disk.js';
import { createStudioRouter } from './modules/router.js';
import {
  createProjectId,
  listLocalProjects,
  getActiveLocalProject,
  getLocalProjectById,
  upsertLocalProject,
  setActiveLocalProject,
  deleteLocalProject,
  formatRelativeTimeTr,
  MAX_LOCAL_PROJECTS,
} from './modules/project-store.js';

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

  const starter0 = STARTERS[0];
  const state = {
    name: starter0.name,
    packages: [...starter0.packages],
    customCdns: [...starter0.customCdns],
    mockRoutes: DEFAULT_MOCK_ROUTES.map((r) => ({ ...r })),
    activeFile: starter0.activeFile,
    files: { ...starter0.files },
  };

  let studioMode = 'visual';
  let currentStarterId = starter0.id;
  let autoRun = true;
  let debounceTimer = null;
  let activeProjectId = createProjectId();
  let autoSaveTimer = null;
  let codeDirtySinceVisual = false;
  let bootComplete = false;
  let editorApi = null;
  let codeEditorBootPromise = null;
  let inspectOn = false;
  let visualEditOn = false;
  let xrayOn = false;
  let matrixOn = false;
  let activeSidebar = window.innerWidth > 960 ? 'explorer' : null;
  let activeModal = '';
  let inStandalonePreview = false;

  const toastEl = document.getElementById('studio-toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2900);
  };

  const themeCtrl = initTheme((mode) => {
    editorApi?.setTheme(mode);
  });

  const shared = await decodeSharedHash();
  const persisted = shared || (!hasEncryptedHash() ? loadActiveState() : null);
  if (persisted && persisted.files) {
    state.name = persisted.name || state.name;
    state.packages = Array.isArray(persisted.packages) ? persisted.packages : [];
    state.customCdns = Array.isArray(persisted.customCdns) ? persisted.customCdns : [];
    if (Array.isArray(persisted.mockRoutes) && persisted.mockRoutes.length) {
      state.mockRoutes = persisted.mockRoutes;
    }
    state.files = { ...persisted.files };
    state.activeFile =
      state.files[persisted.activeFile] !== undefined ? persisted.activeFile : Object.keys(state.files)[0];
  }

  const studioShell = document.getElementById('studio-shell');
  const livePreviewShell = document.getElementById('live-preview-shell');
  const standaloneFrame = document.getElementById('standalone-preview-frame');
  const livePreviewBadge = document.getElementById('live-preview-badge');

  const visualShell = document.getElementById('visual-shell');
  const codeShell = document.getElementById('code-shell');
  const codeMobileBar = document.getElementById('code-mobile-bar');
  const codeTopActions = document.getElementById('code-only-top-actions');
  const autoRunWrap = document.getElementById('auto-run-wrap');
  const modeBtns = [...document.querySelectorAll('[data-studio-mode]')];

  const nameInput = document.getElementById('project-name');
  const starterSelect = document.getElementById('starter-select');
  const fileTreeEl = document.getElementById('file-tree');
  const explorerPkgsEl = document.getElementById('explorer-active-pkgs');
  const openTabsEl = document.getElementById('open-tabs');
  const cursorPosEl = document.getElementById('cursor-pos');
  const diagEl = document.getElementById('diag-status');
  const fileLangEl = document.getElementById('file-lang-status');
  const pkgRailBadge = document.getElementById('pkg-rail-badge');
  const mockRailBadge = document.getElementById('mock-rail-badge');
  const workspaceEl = document.getElementById('workspace');
  const devtoolsPanel = document.getElementById('devtools-panel');
  const inspectBtn = document.getElementById('inspect-btn');
  const visualEditBtn = document.getElementById('visual-edit-btn');
  const xrayBtn = document.getElementById('xray-btn');
  const visionSelect = document.getElementById('vision-select');
  const matrixBtn = document.getElementById('matrix-mode-btn');
  const previewCanvas = document.getElementById('preview-canvas');
  const matrixStage = document.getElementById('matrix-stage');

  if (starterSelect) {
    starterSelect.innerHTML = STARTERS.map((s) => `<option value="${s.id}">${s.name}</option>`).join('');
  }

  const vpCtrl = initViewportAndSplitter({
    onResizeEditor: () => editorApi?.layout(),
  });

  let tokensCtrl = null;
  let router = null;

  const getCurrentStage = (extra = {}) => {
    const vMeta = visualApi?.getStateMeta?.() || {};
    return {
      view: inStandalonePreview ? 'preview' : '',
      mode: studioMode,
      tpl: studioMode === 'visual' ? vMeta.tplId || '' : '',
      remix: studioMode === 'visual' ? vMeta.remixId || '' : '',
      starter: studioMode === 'code' ? currentStarterId : '',
      file: studioMode === 'code' ? state.activeFile : '',
      panel: studioMode === 'code' ? activeSidebar || '' : '',
      matrix: studioMode === 'code' ? matrixOn : false,
      modal: '',
      keepHash: inStandalonePreview,
      ...extra,
    };
  };

  const pushHistory = (extra = {}) => router?.pushStage(getCurrentStage(extra));
  const replaceHistory = (extra = {}) => router?.replaceStage(getCurrentStage(extra));

  const enterStandalonePreview = (projectData) => {
    if (!livePreviewShell || !standaloneFrame) return;
    inStandalonePreview = true;
    const filesCopy = { ...(projectData.files || {}) };
    if (Array.isArray(projectData.pages) && projectData.pages.length > 1) {
      const mpMap = {};
      projectData.pages.forEach((p) => {
        mpMap[p.filename || 'index.html'] = { title: p.title || projectData.name || 'Sayfa', html: p.html || '', extraCss: p.extraCss || '' };
      });
      const safeJson = JSON.stringify(mpMap).replace(/<\/script>/gi, '<\\/script>');
      filesCopy['index.html'] = `${filesCopy['index.html'] || ''}\n<script type="application/json" id="tuval-multipage-bundle">${safeJson}</script>`;
    }
    const docHtml = buildPreviewDocument({
      files: filesCopy,
      packages: projectData.packages || [],
      customCdns: projectData.customCdns || [],
      mockRoutes: projectData.mockRoutes || [],
      runId: Date.now(),
      includeBridge: false,
    });
    standaloneFrame.srcdoc = docHtml;
    livePreviewShell.hidden = false;
    if (studioShell) studioShell.hidden = true;
    const urlParams = new URLSearchParams(window.location.search || '');
    if (livePreviewBadge) {
      livePreviewBadge.hidden = urlParams.get('clean') === '1';
    }
    document.title = `${projectData.name || 'TUVAL Önizleme'} — TUVAL`;
  };

  const exitStandalonePreview = async (decodedData) => {
    inStandalonePreview = false;
    if (livePreviewShell) livePreviewShell.hidden = true;
    if (studioShell) studioShell.hidden = false;
    document.title = 'TUVAL — Ücretsiz Kodsuz Web Sitesi Oluşturucu & Online Kod Editörü | web.haking.tr';
    if (decodedData?.kind === 'visual') {
      await setStudioMode('visual', { push: false });
      visualApi.loadFromCode(decodedData.html, decodedData.files['styles.css'], {
        remixId: decodedData.remixId,
        name: decodedData.name,
      });
      pushHistory({ keepHash: false });
      showToast('Paylaşılan site Kodsuz Tasarım Tuvalinde açıldı ✓');
    } else {
      await setStudioMode('code', { skipAutoRun: false, push: false });
      editorApi?.syncAllFiles(state.files, state.activeFile);
      renderPackages();
      scheduleRun(true);
      pushHistory({ keepHash: false });
      showToast("Paylaşılan proje Monaco Kod IDE'de açıldı ✓");
    }
  };

  document.getElementById('lp-close-badge-btn')?.addEventListener('click', () => {
    if (livePreviewBadge) livePreviewBadge.hidden = true;
  });
  document.getElementById('lp-copy-link-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      const btn = document.getElementById('lp-copy-link-btn');
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = 'Kopyalandı ✓';
        setTimeout(() => { btn.textContent = prev; }, 1600);
      }
    } catch {}
  });
  let lastPreviewProject = shared;
  document.getElementById('lp-edit-btn')?.addEventListener('click', () => {
    exitStandalonePreview(lastPreviewProject);
  });

  const injectCssSnippet = (snippet, label = 'CSS') => {
    const cssFile = Object.keys(state.files).find((f) => f.endsWith('.css')) || 'styles.css';
    state.files[cssFile] = `${(state.files[cssFile] || '').trim()}\n\n/* ${label} */\n${snippet}\n`;
    editorApi?.syncAllFiles(state.files, cssFile);
    openFile(cssFile, false);
    scheduleRun(true);
    showToast(`${label} ${cssFile} dosyasına eklendi ✓`);
  };

  const runner = createRunner({
    iframe: document.getElementById('preview-iframe'),
    matrixFrames: {
      'matrix-mobile': document.getElementById('matrix-mobile'),
      'matrix-tablet': document.getElementById('matrix-tablet'),
      'matrix-desktop': document.getElementById('matrix-desktop'),
    },
    consoleLogs: document.getElementById('console-logs'),
    consoleBadge: document.getElementById('console-badge'),
    networkLogs: document.getElementById('network-logs'),
    networkBadge: document.getElementById('network-badge'),
    runTimeEl: document.getElementById('run-time'),
    inspectorBody: document.getElementById('inspector-body'),
    auditBody: document.getElementById('audit-body'),
    onLog: (lvl) => {
      if (lvl === 'error' && devtoolsPanel?.classList.contains('is-collapsed')) {
        devtoolsPanel.classList.remove('is-collapsed');
      }
    },
    onTokens: (tokens) => tokensCtrl?.update(tokens),
    onTextEdited: ({ oldText, newText }) => {
      const targetHtml = state.activeFile?.endsWith('.html') ? state.activeFile : 'index.html';
      const html = state.files[targetHtml] || '';
      if (oldText && html.includes(oldText)) {
        state.files[targetHtml] = html.replace(oldText, newText);
        editorApi?.syncAllFiles(state.files, state.activeFile);
        saveActiveState(state);
        showToast(`Görsel düzenleme ${targetHtml}'e işlendi ✓`);
      }
    },
    onCommitCssRule: (cssRule, hasChanges) => {
      if (!hasChanges) {
        showToast('Önce kaydırıcılardan bir stil değiştirin');
        return;
      }
      injectCssSnippet(cssRule, 'Görsel Stil Düzenleyici');
    },
  });

  tokensCtrl = initTokensPanel({
    showToast,
    onInjectCss: (css) => injectCssSnippet(css, 'Tasarım Token Değişkenleri'),
    onRefresh: () => runner.requestTokens(),
  });

  const scheduleRun = (immediate = false) => {
    saveActiveState(state);
    clearTimeout(debounceTimer);
    if (studioMode !== 'code') return;
    if (immediate) {
      runner.run(state);
      return;
    }
    if (!autoRun) return;
    debounceTimer = setTimeout(() => runner.run(state), 340);
  };

  const ensureCodeEditor = async () => {
    if (editorApi) return editorApi;
    if (!codeEditorBootPromise) {
      codeEditorBootPromise = createCodeEditor({
        container: document.getElementById('monaco-host'),
        initialFiles: state.files,
        activeFile: state.activeFile,
        theme: themeCtrl.getCurrent(),
        onChange: (fname, val) => {
          state.files[fname] = val;
          if (fname.endsWith('.html') || fname.endsWith('.css')) {
            codeDirtySinceVisual = true;
          }
          scheduleRun(false);
          scheduleAutoSave();
        },
        onCursor: (ln, col) => {
          if (cursorPosEl) cursorPosEl.textContent = `Satır ${ln}, Sütun ${col}`;
        },
        onDiagnostics: (errs, warns) => {
          if (!diagEl) return;
          diagEl.textContent = errs ? `${errs} Hata` : warns ? `${warns} Uyarı` : '0 Hata';
          diagEl.style.color = errs ? 'var(--danger)' : warns ? 'var(--warn)' : 'var(--run)';
        },
      }).then((api) => {
        editorApi = api;
        return api;
      });
    }
    return codeEditorBootPromise;
  };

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
    if (fileLangEl && studioMode === 'code') {
      fileLangEl.textContent = `${state.activeFile} (${languageForFile(state.activeFile).toUpperCase()})`;
    }
    const pkgCount = state.packages.length + state.customCdns.length;
    if (pkgRailBadge) {
      pkgRailBadge.textContent = String(pkgCount);
      pkgRailBadge.hidden = pkgCount === 0;
    }
    const activeMocks = (state.mockRoutes || []).filter((r) => r.enabled).length;
    if (mockRailBadge) {
      mockRailBadge.textContent = String(activeMocks);
      mockRailBadge.hidden = activeMocks === 0;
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

  const openFile = (fname, push = true) => {
    if (!(fname in state.files)) return;
    const prevWasHtml = state.activeFile?.endsWith('.html');
    state.activeFile = fname;
    editorApi?.openFile(fname, state.files[fname]);
    renderFileUI();
    saveActiveState(state);
    if (fname.endsWith('.html') || prevWasHtml) scheduleRun(true);
    if (push) pushHistory();
  };

  const publishModal = document.getElementById('publish-modal');
  const pubTitle = document.getElementById('pub-title');
  const pubDesc = document.getElementById('pub-desc');
  const pubDomain = document.getElementById('pub-domain');
  const pubAuthor = document.getElementById('pub-author');
  let publishPayloadOverride = null;

  const closeAllModals = () => {
    activeModal = '';
    if (publishModal) publishModal.hidden = true;
    if (shareModal) shareModal.hidden = true;
    if (mockHelpModal) mockHelpModal.hidden = true;
    if (cmdModal) cmdModal.hidden = true;
    const auditM = document.getElementById('audit-modal');
    if (auditM) auditM.hidden = true;
    const newPgM = document.getElementById('new-page-modal');
    if (newPgM) newPgM.hidden = true;
    const projM = document.getElementById('projects-modal');
    if (projM) projM.hidden = true;
    const navM = document.getElementById('navbar-modal');
    if (navM) navM.hidden = true;
    const fwM = document.getElementById('framework-export-modal');
    if (fwM) fwM.hidden = true;
    const polM = document.getElementById('polish-modal');
    if (polM) polM.hidden = true;
    const mediaM = document.getElementById('media-modal');
    if (mediaM) mediaM.hidden = true;
    const qiM = document.getElementById('quick-insert-modal');
    if (qiM) qiM.hidden = true;
    const qrzM = document.getElementById('qr-zoom-modal');
    if (qrzM) qrzM.hidden = true;
  };

  const openPublishModal = (overrideCode = null) => {
    publishPayloadOverride = overrideCode;
    if (pubTitle) pubTitle.value = overrideCode?.name || state.name || 'Web Sitem';
    if (publishModal) publishModal.hidden = false;
    activeModal = 'publish';
  };

  document.getElementById('publish-open-btn')?.addEventListener('click', async () => {
    if (studioMode === 'visual' && visualApi.isInitialized()) {
      openPublishModal(await visualApi.getCleanCode());
    } else {
      openPublishModal(null);
    }
  });
  document.getElementById('publish-close-btn')?.addEventListener('click', () => closeAllModals());
  publishModal?.addEventListener('click', (e) => {
    if (e.target === publishModal) closeAllModals();
  });

  document.getElementById('publish-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const filesForPub = publishPayloadOverride
      ? { 'index.html': publishPayloadOverride.html, 'styles.css': publishPayloadOverride.css }
      : state.files;
    try {
      await exportProductionSeoZip({
        title: pubTitle?.value,
        description: pubDesc?.value,
        domain: pubDomain?.value,
        author: pubAuthor?.value,
        files: filesForPub,
        pages: publishPayloadOverride?.pages || null,
        packages: publishPayloadOverride ? [] : state.packages,
        customCdns: publishPayloadOverride ? [] : state.customCdns,
      });
      closeAllModals();
      const count = publishPayloadOverride?.pages?.length || 1;
      showToast(`Yayına hazır SEO .ZIP + README (${count} sayfa) indirildi`);
    } catch (err) {
      showToast('Paketleme hatası: ' + err.message);
    }
  });

  const syncVisualIntoCodeState = async (codeObj) => {
    const code = codeObj || (await visualApi.getCleanCode());
    if (!code) return false;
    state.name = code.name || 'TUVAL Görsel Proje';
    state.packages = [];
    state.customCdns = [];
    const nextFiles = {};
    if (Array.isArray(code.pages) && code.pages.length) {
      code.pages.forEach((pg) => {
        nextFiles[pg.filename] = pg.html;
      });
    } else {
      nextFiles['index.html'] = code.html;
    }
    nextFiles['styles.css'] = code.css;
    nextFiles['app.js'] = '// TUVAL Görsel Tasarımından Prettier ile temiz aktarıldı\nconsole.info("TUVAL çok sayfalı proje hazır!");\n';
    state.files = nextFiles;
    state.activeFile = 'index.html';
    currentStarterId = '';
    if (nameInput) nameInput.value = state.name;
    visualApi.clearDirty();
    return true;
  };

  const projCountBadge = document.getElementById('projects-count-badge');
  const autoSaveText = document.getElementById('autosave-text');
  const projectsModal = document.getElementById('projects-modal');
  const projectsModalList = document.getElementById('projects-modal-list');

  const updateProjectBadges = () => {
    const list = listLocalProjects();
    if (projCountBadge) projCountBadge.textContent = `${list.length}/${MAX_LOCAL_PROJECTS}`;
  };

  const flushActiveProject = () => {
    if (!bootComplete || inStandalonePreview) return;
    const vis = visualApi.isInitialized() ? visualApi.serializeWorkspace() : null;
    const projName = nameInput?.value?.trim() || vis?.name || state.name || 'Adsız Proje';
    state.name = projName;

    const record = {
      id: activeProjectId,
      name: projName,
      mode: studioMode,
      tplId: vis?.tplId || 'ajans-portfoy',
      remixId: vis?.remixId || 'swiss-paper',
      customPalette: vis?.customPalette || null,
      activePageIdx: vis?.activePageIdx || 0,
      pages: vis?.pages || [],
      extraCss: vis?.extraCss || '',
      appendedBlocks: vis?.appendedBlocks || [],
      dirty: Boolean(vis?.dirty || codeDirtySinceVisual),
      files: { ...state.files },
      activeFile: state.activeFile,
      packages: [...state.packages],
      customCdns: [...state.customCdns],
      mockRoutes: (state.mockRoutes || []).map((r) => ({ ...r })),
    };

    upsertLocalProject(record, { makeActive: true });
    saveActiveState(state);
    updateProjectBadges();
    if (autoSaveText) autoSaveText.textContent = 'Kaydedildi';
  };

  const scheduleAutoSave = () => {
    if (!bootComplete || inStandalonePreview) return;
    if (autoSaveText) autoSaveText.textContent = 'Kaydediliyor…';
    clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(() => {
      flushActiveProject();
    }, 320);
  };

  window.addEventListener('beforeunload', () => {
    clearTimeout(autoSaveTimer);
    flushActiveProject();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      clearTimeout(autoSaveTimer);
      flushActiveProject();
    }
  });

  const visualApi = createVisualStudio({
    showToast,
    onOpenPublish: (code) => openPublishModal(code),
    onOpenQr: () => openShareModal('preview'),
    onStateChange: ({ pushHistory: shouldPush }) => {
      if (shouldPush && studioMode === 'visual') pushHistory();
    },
    onPagesChanged: (nextPages) => {
      // Immediately keep Code IDE state.files 100% synced with Visual pages (including deletions!)
      const keepHtmlSet = new Set(nextPages.map((p) => p.filename));
      Object.keys(state.files).forEach((fn) => {
        if (fn.endsWith('.html') && !keepHtmlSet.has(fn)) {
          delete state.files[fn];
        }
      });
      nextPages.forEach((pg) => {
        state.files[pg.filename] = pg.html;
      });
      if (!(state.activeFile in state.files)) {
        state.activeFile = 'index.html';
      }
      editorApi?.syncAllFiles(state.files, state.activeFile);
      renderFileUI();
      codeDirtySinceVisual = false;
      flushActiveProject();
    },
    onWorkspaceMutated: () => {
      scheduleAutoSave();
    },
    onSyncToCode: async (code) => {
      await syncVisualIntoCodeState(code);
      codeDirtySinceVisual = false;
      await setStudioMode('code', { skipAutoRun: true, push: true, fromVisualSync: true });
      editorApi?.syncAllFiles(state.files, 'index.html');
      renderPackages();
      scheduleRun(true);
      flushActiveProject();
      const pgCount = code.pages?.length || 1;
      showToast(`Görsel tasarımınız (${pgCount} sayfa) temiz çok satırlı HTML/CSS olarak Monaco IDE'ye aktarıldı`);
    },
  });

  const setStudioMode = async (mode, { skipAutoRun = false, push = true, fromVisualSync = false } = {}) => {
    const nextMode = mode === 'code' ? 'code' : 'visual';

    if (nextMode === 'code' && studioMode === 'visual' && !fromVisualSync && visualApi.isInitialized()) {
      await syncVisualIntoCodeState();
      codeDirtySinceVisual = false;
    }

    const comingFromCode = nextMode === 'visual' && studioMode === 'code';
    studioMode = nextMode;
    modeBtns.forEach((b) => {
      const on = b.dataset.studioMode === studioMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });

    const isCode = studioMode === 'code';
    if (visualShell) visualShell.hidden = isCode;
    if (codeShell) codeShell.hidden = !isCode;
    if (codeMobileBar) codeMobileBar.hidden = !isCode;
    if (codeTopActions) codeTopActions.hidden = !isCode;
    if (starterSelect) starterSelect.hidden = !isCode;
    if (autoRunWrap) autoRunWrap.hidden = !isCode;

    if (isCode) {
      if (nameInput) nameInput.value = state.name;
      await ensureCodeEditor();
      editorApi?.syncAllFiles(state.files, state.activeFile);
      renderPackages();
      renderFileUI();
      requestAnimationFrame(() => {
        editorApi?.layout();
        vpCtrl.applyViewport();
        if (!skipAutoRun) scheduleRun(true);
      });
    } else {
      if (fileLangEl) fileLangEl.textContent = 'TUVAL · Kodsuz Tasarım Tuvali';
      if (cursorPosEl) cursorPosEl.textContent = 'Otonom Kurucu · 30 Şablon · Son 3 Yerel Proje';
      visualApi.ensureInit();
      // 2-Way Sync: if HTML files were deleted/added/edited in Code IDE, mirror immediately back to Visual pages!
      if (comingFromCode && codeDirtySinceVisual) {
        const css = Object.entries(state.files)
          .filter(([k]) => k.endsWith('.css'))
          .map(([, v]) => v)
          .join('\n\n');
        visualApi.syncFromCodeFiles(state.files, css);
        codeDirtySinceVisual = false;
      }
    }

    if (bootComplete) scheduleAutoSave();
    if (push) pushHistory();
  };

  modeBtns.forEach((btn) =>
    btn.addEventListener('click', () => setStudioMode(btn.dataset.studioMode, { push: true }))
  );

  document.getElementById('code-to-visual-btn')?.addEventListener('click', async () => {
    const htmlFile = state.activeFile?.endsWith('.html') ? state.activeFile : 'index.html';
    const html = state.files[htmlFile] || '';
    const css = Object.entries(state.files)
      .filter(([k]) => k.endsWith('.css'))
      .map(([, v]) => v)
      .join('\n\n');
    codeDirtySinceVisual = false;
    await setStudioMode('visual', { push: true });
    visualApi.loadFromCode(html, css, { name: state.name, files: state.files });
    flushActiveProject();
    showToast('Kodunuz ve tüm HTML sayfaları Görsel Tasarım Tuvaline aktarıldı');
  });

  // ---- Local Last-3 Projects Manager & "+ Yeni Proje" ----
  const openLocalProjectRecord = async (proj) => {
    if (!proj) return;
    activeProjectId = proj.id;
    setActiveLocalProject(proj.id);

    if (proj.files && Object.keys(proj.files).length) {
      state.files = { ...proj.files };
      state.activeFile = proj.activeFile && proj.activeFile in state.files ? proj.activeFile : Object.keys(state.files)[0];
    }
    state.name = proj.name || 'Adsız Proje';
    if (Array.isArray(proj.packages)) state.packages = [...proj.packages];
    if (Array.isArray(proj.customCdns)) state.customCdns = [...proj.customCdns];
    if (Array.isArray(proj.mockRoutes)) state.mockRoutes = proj.mockRoutes.map((r) => ({ ...r }));
    if (nameInput) nameInput.value = state.name;

    await setStudioMode(proj.mode === 'code' ? 'code' : 'visual', { push: false, fromVisualSync: true });
    if (Array.isArray(proj.pages) && proj.pages.length) {
      visualApi.ensureInit();
      visualApi.restoreWorkspace(proj);
    } else if (proj.tplId) {
      visualApi.loadTemplate(proj.tplId, { silent: true, pushHistory: false, remixOverride: proj.remixId || '' });
    }
    if (proj.mode === 'code') {
      editorApi?.syncAllFiles(state.files, state.activeFile);
      renderPackages();
      renderFileUI();
      scheduleRun(true);
    }
    codeDirtySinceVisual = false;
    updateProjectBadges();
    replaceHistory();
  };

  const startFreshProject = async (kind = 'blank') => {
    flushActiveProject();
    activeProjectId = createProjectId();
    codeDirtySinceVisual = false;
    await setStudioMode('visual', { push: false, fromVisualSync: true });
    visualApi.ensureInit();

    if (kind === 'blank') {
      visualApi.loadTemplate('bos-proje', { silent: true, pushHistory: false });
      showToast('Yeni sıfır proje oluşturuldu (önceki çalışmaların Son 3 Proje içinde saklı)');
    } else if (kind === 'autonomous') {
      visualApi.loadTemplate('bos-proje', { silent: true, pushHistory: false });
      visualApi.switchLeftTab('wizard');
      setTimeout(() => document.getElementById('qw-brand')?.focus(), 80);
      showToast('Yeni proje hazır — soldaki Otonom Kurucudan bilgilerini gir');
    } else if (kind.startsWith('tpl:')) {
      const tid = kind.slice(4);
      visualApi.loadTemplate(tid, { silent: true, pushHistory: false });
      showToast('Yeni şablon projesi başlatıldı');
    }

    await syncVisualIntoCodeState();
    flushActiveProject();
    replaceHistory();
    closeAllModals();
  };

  const renderProjectsModal = () => {
    if (!projectsModalList) return;
    flushActiveProject();
    const list = listLocalProjects();
    if (!list.length) {
      projectsModalList.innerHTML = '<div class="sidebar-hint">Henüz kayıtlı yerel proje yok. Aşağıdan yeni bir proje başlatabilirsiniz.</div>';
      return;
    }
    projectsModalList.innerHTML = list
      .map((p) => {
        const isAct = p.id === activeProjectId;
        const pgCount = Array.isArray(p.pages) && p.pages.length ? p.pages.length : Object.keys(p.files || {}).filter((f) => f.endsWith('.html')).length || 1;
        const modeLbl = p.mode === 'code' ? 'Kod IDE' : 'Kodsuz Tuval';
        const safeName = String(p.name || 'Adsız Proje').replace(/</g, '&lt;');
        return `<div class="project-slot-card${isAct ? ' is-active' : ''}" data-proj-id="${p.id}">
          <div class="project-slot-meta">
            <div class="project-slot-title">
              <span>${safeName}</span>
              ${isAct ? '<span class="project-active-tag">AKTİF</span>' : ''}
            </div>
            <div class="project-slot-sub">${pgCount} sayfa · ${modeLbl} · ${formatRelativeTimeTr(p.updatedAt)}</div>
          </div>
          <div class="project-slot-actions">
            ${!isAct ? `<button type="button" class="tbtn tbtn-cyan tbtn-xs" data-proj-open="${p.id}">Aç</button>` : ''}
            <button type="button" class="tbtn tbtn-xs" data-proj-dup="${p.id}" title="Bu projeyi kopyala">Kopyala</button>
            <button type="button" class="tbtn tbtn-xs" data-proj-del="${p.id}" title="Yerel bellekten sil" style="color:var(--danger);">Sil</button>
          </div>
        </div>`;
      })
      .join('');
  };

  const openProjectsModal = () => {
    renderProjectsModal();
    if (projectsModal) projectsModal.hidden = false;
    activeModal = 'projects';
  };

  document.getElementById('projects-open-btn')?.addEventListener('click', openProjectsModal);
  document.getElementById('new-project-btn')?.addEventListener('click', openProjectsModal);
  document.getElementById('projects-close-btn')?.addEventListener('click', () => closeAllModals());
  projectsModal?.addEventListener('click', (e) => {
    if (e.target === projectsModal) closeAllModals();
  });

  projectsModalList?.addEventListener('click', async (e) => {
    const openBtn = e.target.closest('[data-proj-open]');
    if (openBtn) {
      const proj = getLocalProjectById(openBtn.dataset.projOpen);
      if (proj) {
        flushActiveProject();
        await openLocalProjectRecord(proj);
        closeAllModals();
        showToast(`"${proj.name}" projesine geçildi`);
      }
      return;
    }
    const dupBtn = e.target.closest('[data-proj-dup]');
    if (dupBtn) {
      const src = getLocalProjectById(dupBtn.dataset.projDup);
      if (src) {
        const copy = upsertLocalProject(
          { ...src, id: createProjectId(), name: `${src.name} (Kopya)` },
          { makeActive: false }
        );
        if (copy) {
          updateProjectBadges();
          renderProjectsModal();
          showToast(`"${copy.name}" kopyalandı`);
        }
      }
      return;
    }
    const delBtn = e.target.closest('[data-proj-del]');
    if (delBtn) {
      const delId = delBtn.dataset.projDel;
      const wasActive = delId === activeProjectId;
      const res = deleteLocalProject(delId);
      updateProjectBadges();
      if (wasActive) {
        if (res.active) {
          await openLocalProjectRecord(res.active);
        } else {
          await startFreshProject('blank');
        }
      }
      renderProjectsModal();
      showToast('Yerel proje silindi');
    }
  });

  document.querySelectorAll('[data-new-project]').forEach((btn) => {
    btn.addEventListener('click', () => startFreshProject(btn.dataset.newProject));
  });

  const diskSync = createDiskFolderSync({ showToast });
  const saveDiskBtn = document.getElementById('save-disk-folder-btn');
  document.getElementById('open-disk-folder-btn')?.addEventListener('click', async () => {
    const loaded = await diskSync.openFolder();
    if (!loaded) return;
    state.name = loaded.name;
    state.files = loaded.files;
    state.activeFile = state.files['index.html'] !== undefined ? 'index.html' : Object.keys(state.files)[0];
    if (nameInput) nameInput.value = state.name;
    if (saveDiskBtn) saveDiskBtn.hidden = false;
    await ensureCodeEditor();
    editorApi.syncAllFiles(state.files, state.activeFile);
    renderFileUI();
    scheduleRun(true);
  });
  saveDiskBtn?.addEventListener('click', () => diskSync.saveFolder(state.files));

  const syncCodeHtmlChangesToVisual = () => {
    const css = Object.entries(state.files)
      .filter(([k]) => k.endsWith('.css'))
      .map(([, v]) => v)
      .join('\n\n');
    visualApi.syncFromCodeFiles(state.files, css);
    codeDirtySinceVisual = false;
    flushActiveProject();
  };

  const handleFileSelect = (e) => {
    const del = e.target.closest('[data-delete-file]');
    if (del) {
      const target = del.dataset.deleteFile;
      if (target === 'index.html') return;
      delete state.files[target];
      if (state.activeFile === target) state.activeFile = Object.keys(state.files)[0];
      editorApi?.syncAllFiles(state.files, state.activeFile);
      renderFileUI();
      scheduleRun(true);
      if (target.endsWith('.html')) syncCodeHtmlChangesToVisual();
      else flushActiveProject();
      showToast(`${target} silindi (Görsel ve Kod IDE eşitlendi)`);
      return;
    }
    const ren = e.target.closest('[data-rename-file]');
    if (ren) {
      const oldName = ren.dataset.renameFile;
      if (oldName === 'index.html') {
        showToast('index.html ana dosya olduğu için yeniden adlandırılamaz');
        return;
      }
      const nextName = window.prompt('Yeni dosya adı:', oldName)?.trim();
      if (!nextName || nextName === oldName || nextName in state.files) return;
      state.files[nextName] = state.files[oldName];
      delete state.files[oldName];
      if (state.activeFile === oldName) state.activeFile = nextName;
      editorApi?.syncAllFiles(state.files, state.activeFile);
      renderFileUI();
      scheduleRun(true);
      if (oldName.endsWith('.html') || nextName.endsWith('.html')) syncCodeHtmlChangesToVisual();
      else flushActiveProject();
      showToast(`${oldName} → ${nextName}`);
      return;
    }
    const sel = e.target.closest('[data-select-file]');
    if (sel) openFile(sel.dataset.selectFile, true);
  };

  fileTreeEl?.addEventListener('click', handleFileSelect);
  openTabsEl?.addEventListener('click', handleFileSelect);

  document.getElementById('new-file-btn')?.addEventListener('click', () => {
    const raw = window.prompt('Yeni dosya adı (ör. hakkimizda.html, helpers.js, theme.css, Card.jsx):', 'module.js')?.trim();
    if (!raw) return;
    const clean = raw.replace(/[^a-zA-Z0-9._-]/g, '');
    if (!clean || clean in state.files) {
      showToast('Geçersiz veya zaten mevcut dosya adı');
      return;
    }
    const starterContent = clean.endsWith('.json')
      ? '{\n  "title": "Yeni Veri"\n}\n'
      : clean.endsWith('.css')
        ? '/* Yeni stil dosyası */\n'
        : clean.endsWith('.html')
          ? '<section class="tv-hero"><div class="tv-wrap"><h1 class="tv-h1">Yeni Sayfa</h1></div></section>\n'
          : clean.endsWith('.jsx')
            ? 'function YeniBilesen() {\n  return <div className="p-4">Merhaba JSX</div>;\n}\n'
            : '// Yeni modül\nexport const version = "1.0";\n';
    state.files[clean] = starterContent;
    state.activeFile = clean;
    editorApi?.syncAllFiles(state.files, clean);
    renderFileUI();
    scheduleRun(true);
    if (clean.endsWith('.html')) syncCodeHtmlChangesToVisual();
    else flushActiveProject();
    pushHistory();
    showToast(`${clean} oluşturuldu`);
  });

  const sidebarEl = document.getElementById('sidebar-panel');
  const sidebarTitle = document.getElementById('sidebar-title');
  const sidebarViews = [...document.querySelectorAll('[data-sidebar-view]')];
  const railBtns = [...document.querySelectorAll('[data-rail]')];

  const SIDEBAR_META = {
    explorer: { title: 'Dosya Gezgini', wide: false },
    search: { title: 'Tüm Dosyalarda Ara', wide: true },
    mockapi: { title: 'Sanal Mock REST API', wide: true },
    packages: { title: '16 Framework & CDN', wide: true },
    tokens: { title: 'Tasarım Token Çıkarıcı', wide: true },
    history: { title: 'Zaman Çizelgesi & Diff', wide: true },
    library: { title: 'UI Bileşenleri', wide: true },
    csslab: { title: 'Görsel CSS Lab', wide: true },
    saved: { title: 'Kayıtlar & Dışa Aktar', wide: false },
    settings: { title: 'IDE Ayarları', wide: false },
  };

  const openSidebar = (key, forceOpen = false, push = true) => {
    activeSidebar = !forceOpen && activeSidebar === key ? null : key;
    railBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.rail === activeSidebar));
    if (!sidebarEl) return;
    if (!activeSidebar) {
      sidebarEl.hidden = true;
    } else {
      sidebarEl.hidden = false;
      const meta = SIDEBAR_META[activeSidebar];
      sidebarEl.classList.toggle('is-wide', Boolean(meta?.wide));
      if (sidebarTitle) sidebarTitle.textContent = meta?.title || activeSidebar;
      sidebarViews.forEach((v) => {
        v.hidden = v.dataset.sidebarView !== activeSidebar;
      });
      if (activeSidebar === 'saved') renderSavedSlots();
      if (activeSidebar === 'search') {
        setTimeout(() => document.getElementById('global-search-input')?.focus(), 30);
        runGlobalSearch();
      }
      if (activeSidebar === 'packages') renderPackages();
      if (activeSidebar === 'mockapi') mockCtrl.render();
      if (activeSidebar === 'tokens') runner.requestTokens();
      if (activeSidebar === 'history') snapCtrl.render();
    }
    if (push && studioMode === 'code') pushHistory();
    setTimeout(() => {
      editorApi?.layout();
      vpCtrl.applyViewport();
    }, 40);
  };

  railBtns.forEach((b) => b.addEventListener('click', () => openSidebar(b.dataset.rail, false, true)));
  document.getElementById('sidebar-close-btn')?.addEventListener('click', () => openSidebar(activeSidebar, false, true));

  const mockCtrl = initMockApiPanel({
    getRoutes: () => state.mockRoutes,
    showToast,
    onChange: (immediate) => {
      renderFileUI();
      scheduleRun(immediate);
    },
  });

  const mockHelpModal = document.getElementById('mock-help-modal');
  const openMockHelpModal = () => {
    if (!mockHelpModal) return;
    mockHelpModal.hidden = false;
    activeModal = 'mock-help';
  };
  document.getElementById('mock-help-btn')?.addEventListener('click', () => openMockHelpModal());
  document.getElementById('quick-mock-help-btn')?.addEventListener('click', () => openMockHelpModal());
  document.getElementById('mock-help-close-btn')?.addEventListener('click', () => closeAllModals());
  mockHelpModal?.addEventListener('click', (e) => {
    if (e.target === mockHelpModal) closeAllModals();
  });
  document.getElementById('mock-copy-demo-btn')?.addEventListener('click', async () => {
    const demoCode = `const yanit = await fetch('/api/urunler');\nconst urunler = await yanit.json();\nconsole.log('Gelen ürünler:', urunler);`;
    try {
      await navigator.clipboard.writeText(demoCode);
      showToast('Örnek fetch() kodu kopyalandı ✓');
    } catch {}
  });
  document.getElementById('mock-try-demo-btn')?.addEventListener('click', async () => {
    if (!state.mockRoutes.some((r) => r.path === '/api/urunler')) {
      state.mockRoutes.unshift({
        id: `mock_demo_${Date.now()}`,
        enabled: true,
        method: 'GET',
        path: '/api/urunler',
        status: 200,
        delayMs: 180,
        chaos: false,
        body: JSON.stringify(
          [
            { id: 1, ad: 'Mekanik Klavye', fiyat: 2490, stok: true },
            { id: 2, ad: '4K Stüdyo Monitör', fiyat: 12900, stok: true },
          ],
          null,
          2
        ),
      });
    }
    closeAllModals();
    await setStudioMode('code', { skipAutoRun: false, push: false });
    openSidebar('mockapi', true, true);
    switchDtTab('network');
    scheduleRun(true);
    setTimeout(() => {
      runner.evalRepl("fetch('/api/urunler').then(r => r.json()).then(d => console.log('Mock API /api/urunler:', d))");
    }, 350);
    showToast('⚡ /api/urunler eklendi ve canlı çağrıldı — Ağ sekmesine bak!');
  });

  const snapCtrl = initSnapshots({
    getState: () => state,
    getTheme: () => themeCtrl.getCurrent(),
    showToast,
    onRestore: (snap) => {
      state.name = snap.projectName || state.name;
      state.files = { ...snap.files };
      state.packages = [...(snap.packages || [])];
      state.customCdns = [...(snap.customCdns || [])];
      state.activeFile = snap.activeFile && state.files[snap.activeFile] !== undefined ? snap.activeFile : Object.keys(state.files)[0];
      if (nameInput) nameInput.value = state.name;
      editorApi?.syncAllFiles(state.files, state.activeFile);
      renderPackages();
      scheduleRun(true);
    },
  });

  if (activeSidebar) {
    const initKey = activeSidebar;
    activeSidebar = null;
    openSidebar(initKey, true, false);
  } else if (sidebarEl) {
    sidebarEl.hidden = true;
  }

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
    cdnResultsEl.innerHTML = '<small style="color:var(--accent);">cdnjs aranıyor…</small>';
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

  const loadStarter = (starterId, push = true) => {
    const s = STARTERS.find((x) => x.id === starterId);
    if (!s) return;
    currentStarterId = s.id;
    state.name = s.name;
    state.packages = [...s.packages];
    state.customCdns = [...s.customCdns];
    state.files = { ...s.files };
    state.activeFile = s.activeFile;
    if (nameInput) nameInput.value = state.name;
    if (starterSelect) starterSelect.value = s.id;
    editorApi?.syncAllFiles(state.files, state.activeFile);
    renderPackages();
    scheduleRun(true);
    if (push) pushHistory();
    showToast(`Şablon açıldı: ${s.name}`);
  };
  starterSelect?.addEventListener('change', () => loadStarter(starterSelect.value, true));
  nameInput?.addEventListener('input', () => {
    state.name = nameInput.value;
    saveActiveState(state);
  });

  const runPrettier = async () => {
    try {
      const formatted = await formatWithPrettier(state.activeFile, state.files[state.activeFile]);
      state.files[state.activeFile] = formatted;
      editorApi?.setValue(formatted);
      scheduleRun(true);
      showToast(`Prettier: ${state.activeFile} biçimlendirildi ✓`);
    } catch (err) {
      showToast(`Biçimlendirme hatası: ${err.message?.slice(0, 48) || 'Sözdizimi kontrol edin'}`);
    }
  };
  document.getElementById('format-btn')?.addEventListener('click', runPrettier);
  document.getElementById('copy-active-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(state.files[state.activeFile]);
      showToast(`${state.activeFile} kopyalandı ✓`);
    } catch {}
  });

  let prevLayoutBeforeMatrix = 'horizontal';
  let prevSidebarBeforeMatrix = null;

  const setMatrixMode = (enabled, push = true) => {
    matrixOn = Boolean(enabled);
    runner.setMatrixMode(matrixOn);
    matrixBtn?.classList.toggle('is-active', matrixOn);
    if (previewCanvas) previewCanvas.hidden = matrixOn;
    if (matrixStage) matrixStage.hidden = !matrixOn;
    document.querySelectorAll('[data-vp]').forEach((b) => {
      if (matrixOn) b.classList.remove('is-active');
    });
    if (matrixOn) {
      prevLayoutBeforeMatrix = workspaceEl?.dataset.layout || 'horizontal';
      prevSidebarBeforeMatrix = activeSidebar;
      if (activeSidebar) openSidebar(activeSidebar, false, false);
      if (workspaceEl) workspaceEl.dataset.layout = 'preview';
      if (window.innerWidth <= 960 && workspaceEl) workspaceEl.dataset.mobilePane = 'preview';
      showToast('3 Cihaz Senkron Matrisi aktif (Mobil + Tablet + Masaüstü) ⚡');
      scheduleRun(true);
    } else {
      if (workspaceEl) workspaceEl.dataset.layout = prevLayoutBeforeMatrix === 'preview' ? 'horizontal' : prevLayoutBeforeMatrix;
      if (prevSidebarBeforeMatrix && window.innerWidth > 960) openSidebar(prevSidebarBeforeMatrix, true, false);
      document.querySelector('[data-vp="fluid"]')?.classList.add('is-active');
      requestAnimationFrame(() => {
        editorApi?.layout();
        vpCtrl.applyViewport();
        scheduleRun(true);
      });
    }
    if (push && studioMode === 'code') pushHistory();
  };

  matrixBtn?.addEventListener('click', () => setMatrixMode(!matrixOn, true));
  document.getElementById('matrix-exit-btn')?.addEventListener('click', () => setMatrixMode(false, true));
  document.querySelectorAll('[data-vp]').forEach((b) => {
    b.addEventListener('click', () => {
      if (matrixOn) setMatrixMode(false, true);
    });
  });

  document.getElementById('quick-matrix-btn')?.addEventListener('click', () => setMatrixMode(true, true));
  document.getElementById('quick-mock-btn')?.addEventListener('click', () => openSidebar('mockapi', true, true));
  document.getElementById('quick-tokens-btn')?.addEventListener('click', () => openSidebar('tokens', true, true));

  const openLiveTab = () => {
    try {
      const html = runner.getLatestStandaloneHtml(state);
      sessionStorage.setItem('haking_live_initial_v5', JSON.stringify({ title: state.name, html }));
    } catch {}
    window.open('live.html', '_blank', 'noopener');
    showToast('2. Monitör Canlı Sekmesi açıldı ⚡');
  };
  document.getElementById('live-tab-btn')?.addEventListener('click', openLiveTab);

  document.getElementById('run-btn')?.addEventListener('click', () => {
    scheduleRun(true);
    showToast('Çalıştırıldı');
  });
  document.getElementById('export-zip-btn')?.addEventListener('click', async () => {
    try {
      await exportProjectZip(state);
      showToast('Çok dosyalı .ZIP proje indirildi ✓');
    } catch (e) {
      showToast('ZIP oluşturulamadı: ' + e.message);
    }
  });
  document.getElementById('export-html-btn')?.addEventListener('click', () => {
    exportSingleHtml(state);
    showToast('Tek dosya .HTML indirildi ✓');
  });

  const shareModal = document.getElementById('share-modal');
  const shareUrlOut = document.getElementById('share-url-output');
  const shareQrBox = document.getElementById('share-qr-box');
  const shareMeta = document.getElementById('share-meta-info');
  const shareOpenLink = document.getElementById('share-open-link');
  const shareQrTitle = document.getElementById('share-qr-title');
  const shareQrDesc = document.getElementById('share-qr-desc');
  const sharePwWrap = document.getElementById('share-pw-wrap');
  const sharePwInput = document.getElementById('share-pw-input');
  const shareModeTabs = [...document.querySelectorAll('[data-share-mode]')];
  let shareMode = 'preview';
  let shareReqSeq = 0;

  const getActiveSharePayload = () => {
    if (studioMode === 'visual' && visualApi.isInitialized()) {
      const v = visualApi.getShareData();
      if (v) return v;
    }
    return { kind: 'code', ...state };
  };

  const buildFullPreviewPayloadForShortLink = (payload) => {
    try {
      const origin = window.location.origin;
      const absAssets = (s = '') =>
        String(s || '')
          .replace(/(["'(])assets\/images\//g, `$1${origin}/assets/images/`)
          .replace(/url\(\s*assets\/images\//g, `url(${origin}/assets/images/`);
      if (payload.kind === 'visual' && Array.isArray(payload.pages) && payload.pages.length > 1) {
        const pagesMap = {};
        const baseCss = absAssets(payload.baseCss || payload.files?.['styles.css'] || '');
        payload.pages.forEach((p) => {
          const fname = p.filename || 'index.html';
          const pageCss = `${baseCss}\n${absAssets(p.extraCss || '')}`;
          pagesMap[fname] = buildPreviewDocument({
            files: {
              'index.html': absAssets(p.html || ''),
              'styles.css': pageCss,
            },
            packages: [],
            customCdns: [],
            mockRoutes: [],
            includeBridge: false,
          });
        });
        return { fullHtml: pagesMap['index.html'] || Object.values(pagesMap)[0] || '', pages: pagesMap };
      }
      const files = {};
      Object.entries(payload.files || {}).forEach(([k, v]) => {
        files[k] = absAssets(v);
      });
      const fullHtml = buildPreviewDocument({
        files,
        packages: payload.packages || [],
        customCdns: payload.customCdns || [],
        mockRoutes: payload.mockRoutes || [],
        includeBridge: false,
      });
      return { fullHtml, pages: null };
    } catch {
      return { fullHtml: '', pages: null };
    }
  };

  const shareCleanChk = document.getElementById('share-clean-chk');
  const shareCleanWrap = document.getElementById('share-clean-wrap');
  shareCleanChk?.addEventListener('change', () => {
    if (shareMode === 'preview') refreshShareOpen('preview');
  });

  const refreshShareOpen = async (viewMode, { autoCopy = false } = {}) => {
    const mySeq = ++shareReqSeq;
    const payload = getActiveSharePayload();
    if (shareCleanWrap) shareCleanWrap.hidden = viewMode !== 'preview';
    let longUrl = '';
    let imagesStripped = false;

    if (payload.kind === 'visual') {
      const strippedHtml = stripInlineDataImages(payload.html);
      const strippedCss = stripInlineDataImages(payload.extraCss || '');
      imagesStripped = strippedHtml.stripped || strippedCss.stripped;
      const strippedPages = Array.isArray(payload.pages) && payload.pages.length > 1
        ? payload.pages.map((p) => {
            const ph = stripInlineDataImages(p.html || '');
            const pc = stripInlineDataImages(p.extraCss || '');
            if (ph.stripped || pc.stripped) imagesStripped = true;
            return { ...p, html: ph.html, extraCss: pc.html };
          })
        : null;
      longUrl = await buildVisualShareUrl({
        tplId: payload.tplId,
        appendedBlocks: payload.appendedBlocks,
        name: payload.name,
        remixId: payload.remixId,
        customPalette: payload.customPalette || null,
        html: strippedHtml.html,
        extraCss: strippedCss.html,
        pages: strippedPages,
        viewMode,
      });
    } else {
      const lightFiles = {};
      Object.entries(payload.files || {}).forEach(([fname, content]) => {
        const r = stripInlineDataImages(content);
        if (r.stripped) imagesStripped = true;
        lightFiles[fname] = r.html;
      });
      longUrl = await buildShareUrl({ ...payload, files: lightFiles }, viewMode);
    }

    if (viewMode === 'preview' && shareCleanChk?.checked) {
      const [beforeHash, hashPart] = longUrl.split('#');
      const sep = beforeHash.includes('?') ? '&' : '?';
      longUrl = `${beforeHash}${sep}clean=1${hashPart ? `#${hashPart}` : ''}`;
    }

    if (mySeq !== shareReqSeq) return;

    if (shareQrTitle) {
      shareQrTitle.textContent =
        viewMode === 'preview' ? 'Domainsiz Anlık Canlı Web Sitesi & Mobil QR' : 'Düzenlenebilir Stüdyo Linki (Mini QR)';
    }

    const needsShortening = longUrl.length > 120 || viewMode === 'preview';
    if (needsShortening) {
      if (shareUrlOut) shareUrlOut.value = 'web.haking.tr/s/... canlı yayın linki hazırlanıyor…';
      if (shareMeta) shareMeta.textContent = 'web.haking.tr domainsiz canlı yayın linki üretiliyor…';
      if (shareQrBox) {
        shareQrBox.innerHTML =
          '<div style="padding:26px 14px;font-size:0.75rem;color:var(--ink-2);text-align:center;">Canlı link &amp; QR hazırlanıyor…</div>';
      }
    }

    // Always supply 1:1 standalone fullHtml + ALL subpages for preview short links so users WITHOUT a domain get a working multi-page live site at web.haking.tr/s/xxxxxx!
    const previewBundle = viewMode === 'preview' ? buildFullPreviewPayloadForShortLink(payload) : { fullHtml: '', pages: null };
    const shortRes = await shortenShareForQr({
      url: longUrl,
      fullHtml: previewBundle.fullHtml,
      pages: previewBundle.pages,
      clean: Boolean(shareCleanChk?.checked),
      mode: viewMode,
    });
    if (mySeq !== shareReqSeq) return;

    const finalUrl = shortRes.shortUrl || longUrl;
    if (shareUrlOut) shareUrlOut.value = finalUrl;
    if (shareOpenLink) {
      shareOpenLink.href = finalUrl;
      shareOpenLink.hidden = false;
    }
    if (autoCopy) {
      try {
        await navigator.clipboard.writeText(finalUrl);
        showToast('Canlı web sitesi linkin kopyalandı! Domain almadan anında paylaşabilirsin 🌐');
      } catch {}
    }

    const pageCnt = Array.isArray(payload.pages) ? payload.pages.length : 1;
    if (shareQrDesc) {
      if (shortRes.shortened) {
        shareQrDesc.innerHTML =
          (viewMode === 'preview'
            ? `Domain veya hosting olmadan <strong>kendi web siteni anında bu <code>web.haking.tr/s/...</code> linkiyle yayınlayabilir</strong>, Instagram biyona, CV'ne veya müşterine gönderebilirsin!`
            : 'Bu <code>web.haking.tr/s/...</code> kısa bağlantısını açan kişi projenin <strong>birebir düzenlenebilir kopyasını</strong> doğrudan TUVAL stüdyosunda açar.') +
          (pageCnt > 1 && viewMode === 'preview'
            ? `<br><br><strong style="color:var(--run);">✓ ${pageCnt} sayfanın tamamı ve sayfa geçiş butonları bu canlı linkte çalışır!</strong>`
            : shortRes.withPhotos
              ? '<br><br><strong style="color:var(--run);">✓ Yüklediğin fotoğraflar, videolar ve animasyonlar bu linkte canlı korunur!</strong>'
              : '');
      } else {
        shareQrDesc.innerHTML =
          (viewMode === 'preview'
            ? 'Bu canlı linki paylaşarak domain almadan siteni tüm cihazlarda <strong>tam ekran canlı</strong> gösterebilirsin.'
            : 'Bu bağlantıyı açan kişi projenin <strong>birebir düzenlenebilir kopyasını</strong> doğrudan TUVAL stüdyosunda açar.') +
          (pageCnt > 1 && viewMode === 'preview'
            ? `<br><br><strong style="color:var(--run);">✓ ${pageCnt} sayfanın tamamı bu canlı önizlemede geçişli çalışır!</strong>`
            : '') +
          (imagesStripped
            ? '<br><br><strong style="color:var(--warn);">Not:</strong> Yerel test ortamında büyük fotoğraflar linke sığmaz; canlı <code>web.haking.tr</code> üzerinde otomatik kısa yayın köprüsü devreye girer.'
            : '');
      }
    }

    const res = renderQrSvg(shareQrBox, finalUrl);
    if (shareMeta) {
      if (res.ok) {
        shareMeta.textContent = shortRes.shortened
          ? `✓ web.haking.tr Kısa Link · ${finalUrl.length} karakter · ${res.modules}×${res.modules} ultra net QR`
          : `✓ ${viewMode === 'preview' ? 'Mobil Canlı Önizleme' : 'Stüdyo Linki'} · ${finalUrl.length} karakter · ${res.modules}×${res.modules} net QR`;
      } else {
        shareMeta.textContent = `${finalUrl.length} karakter (QR için çok büyük — üstten kopyalayın)`;
      }
    }
  };

  const openShareModal = (initialTab = 'preview', { autoCopy = false } = {}) => {
    if (!shareModal) return;
    shareMode = initialTab;
    shareModeTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.shareMode === shareMode));
    if (sharePwWrap) sharePwWrap.hidden = shareMode !== 'private';
    if (shareCleanWrap) shareCleanWrap.hidden = shareMode !== 'preview';
    shareModal.hidden = false;
    activeModal = 'share';
    if (shareMode === 'private') {
      if (shareUrlOut) shareUrlOut.value = 'Parola girip "Şifrele" düğmesine tıklayın…';
      if (shareOpenLink) shareOpenLink.hidden = true;
      if (shareMeta) shareMeta.textContent = 'PBKDF2 (100k) + AES-GCM 256-bit yerel şifreleme';
      if (shareQrBox) shareQrBox.innerHTML = '<div style="padding:14px;font-size:0.72rem;color:var(--ink-muted);text-align:center;">🔒 Şifreleme sonrası QR oluşur</div>';
      sharePwInput?.focus();
    } else {
      refreshShareOpen(shareMode, { autoCopy });
    }
  };
  document.getElementById('v-live-link-btn')?.addEventListener('click', () => openShareModal('preview', { autoCopy: true }));

  shareModeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      shareMode = tab.dataset.shareMode;
      shareModeTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      if (sharePwWrap) sharePwWrap.hidden = shareMode !== 'private';
      if (shareMode === 'private') {
        if (shareUrlOut) shareUrlOut.value = 'Parola girip "Şifrele" düğmesine tıklayın…';
        if (shareOpenLink) shareOpenLink.hidden = true;
        if (shareMeta) shareMeta.textContent = 'PBKDF2 (100k) + AES-GCM 256-bit yerel şifreleme';
        if (shareQrBox) shareQrBox.innerHTML = '<div style="padding:14px;font-size:0.72rem;color:var(--ink-muted);text-align:center;">🔒 Şifreleme sonrası QR oluşur</div>';
        sharePwInput?.focus();
      } else {
        refreshShareOpen(shareMode);
      }
    });
  });

  document.getElementById('share-encrypt-btn')?.addEventListener('click', async () => {
    const pw = sharePwInput?.value || '';
    if (pw.length < 4) {
      showToast('Parola en az 4 karakter olmalıdır');
      return;
    }
    try {
      const encUrl = await buildEncryptedShareUrl(getActiveSharePayload(), pw, 'studio');
      const shortRes = await shortenShareForQr({ url: encUrl, mode: 'private' });
      const finalEncUrl = shortRes.shortUrl || encUrl;
      if (shareUrlOut) shareUrlOut.value = finalEncUrl;
      if (shareOpenLink) {
        shareOpenLink.href = finalEncUrl;
        shareOpenLink.hidden = false;
      }
      const res = renderQrSvg(shareQrBox, finalEncUrl);
      if (shareMeta) {
        shareMeta.textContent = res.ok
          ? `AES-GCM 256 şifreli özel link · ${finalEncUrl.length} karakter · ${res.modules}×${res.modules} net QR`
          : `AES-GCM 256 şifreli özel link · ${finalEncUrl.length} karakter`;
      }
      showToast('AES-GCM 256 şifreli kısa link ve QR oluşturuldu');
    } catch (e) {
      showToast('Şifreleme başarısız: ' + e.message);
    }
  });

  document.getElementById('share-copy-btn')?.addEventListener('click', async () => {
    const val = shareUrlOut?.value || '';
    if (!val || val.startsWith('Parola')) return;
    try {
      await navigator.clipboard.writeText(val);
      showToast('Paylaşım bağlantısı kopyalandı ✓');
    } catch {
      shareUrlOut?.select();
    }
  });

  document.getElementById('share-btn')?.addEventListener('click', () => openShareModal('preview'));
  document.getElementById('share-close-btn')?.addEventListener('click', () => closeAllModals());
  shareModal?.addEventListener('click', (e) => {
    if (e.target === shareModal) closeAllModals();
  });

  const decryptModal = document.getElementById('decrypt-modal');
  const decryptForm = document.getElementById('decrypt-form');
  const decryptErr = document.getElementById('decrypt-error');
  if (hasEncryptedHash() && decryptModal) decryptModal.hidden = false;
  document.getElementById('decrypt-close-btn')?.addEventListener('click', () => {
    if (decryptModal) decryptModal.hidden = true;
  });
  decryptForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pw = document.getElementById('decrypt-pw-input')?.value || '';
    if (decryptErr) decryptErr.hidden = true;
    try {
      const decoded = await decryptSharedHash(pw);
      if (decoded) {
        state.name = decoded.name || state.name;
        state.packages = Array.isArray(decoded.packages) ? decoded.packages : [];
        state.customCdns = Array.isArray(decoded.customCdns) ? decoded.customCdns : [];
        if (Array.isArray(decoded.mockRoutes)) state.mockRoutes = decoded.mockRoutes;
        state.files = { ...decoded.files };
        state.activeFile = state.files[decoded.activeFile] !== undefined ? decoded.activeFile : Object.keys(state.files)[0];
        if (nameInput) nameInput.value = state.name;
        if (decryptModal) decryptModal.hidden = true;

        if (decoded.kind === 'visual') {
          await setStudioMode('visual', { push: true });
          visualApi.loadFromCode(decoded.html || decoded.files['index.html'], decoded.files['styles.css'], {
            remixId: decoded.remixId,
            name: decoded.name,
          });
        } else {
          await setStudioMode('code', { skipAutoRun: true, push: true });
          editorApi?.syncAllFiles(state.files, state.activeFile);
          renderPackages();
          mockCtrl.render();
          scheduleRun(true);
        }
        showToast('🔒 Şifreli proje çözüldü ve yüklendi ✓');
      }
    } catch {
      if (decryptErr) {
        decryptErr.textContent = 'Parola hatalı veya şifreli bağlantı bozuk.';
        decryptErr.hidden = false;
      }
    }
  });

  const layoutBtns = [...document.querySelectorAll('[data-layout-btn]')];
  const setLayout = (mode) => {
    if (workspaceEl) workspaceEl.dataset.layout = mode;
    layoutBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.layoutBtn === mode));
    setTimeout(() => {
      editorApi?.layout();
      vpCtrl.applyViewport();
    }, 40);
  };
  layoutBtns.forEach((b) => b.addEventListener('click', () => setLayout(b.dataset.layoutBtn)));

  const dtTabs = [...document.querySelectorAll('[data-dt-tab]')];
  const dtPanes = [...document.querySelectorAll('[data-dt-pane]')];
  const switchDtTab = (tab) => {
    devtoolsPanel?.classList.remove('is-collapsed');
    dtTabs.forEach((b) => b.classList.toggle('is-active', b.dataset.dtTab === tab));
    dtPanes.forEach((p) => {
      p.hidden = p.dataset.dtPane !== tab;
    });
  };
  dtTabs.forEach((b) => b.addEventListener('click', () => switchDtTab(b.dataset.dtTab)));
  document.getElementById('dt-toggle-btn')?.addEventListener('click', () => devtoolsPanel?.classList.toggle('is-collapsed'));
  document.getElementById('dt-clear-btn')?.addEventListener('click', () => {
    runner.clearConsole();
    runner.clearNetwork();
  });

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
    if (inspectOn) {
      visualEditOn = false;
      visualEditBtn?.classList.remove('is-active');
    }
    inspectBtn.classList.toggle('is-active', inspectOn);
    runner.setInspectMode(inspectOn);
    if (inspectOn) {
      switchDtTab('inspector');
      showToast('DOM İnceleyici aktif — önizlemeden öğe seçip canlı stil verin');
    }
  });

  visualEditBtn?.addEventListener('click', () => {
    visualEditOn = !visualEditOn;
    if (visualEditOn) {
      inspectOn = false;
      inspectBtn?.classList.remove('is-active');
    }
    visualEditBtn.classList.toggle('is-active', visualEditOn);
    runner.setVisualEditMode(visualEditOn);
    if (visualEditOn) showToast('Metin düzenleme aktif — önizlemede metne tıklayıp yazın ✎');
  });

  xrayBtn?.addEventListener('click', () => {
    xrayOn = !xrayOn;
    xrayBtn.classList.toggle('is-active', xrayOn);
    runner.setXrayMode(xrayOn);
  });

  visionSelect?.addEventListener('change', () => {
    runner.setVisionMode(visionSelect.value);
  });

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
      editorApi?.syncAllFiles(state.files, state.activeFile);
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
      editorApi?.syncAllFiles(state.files, state.activeFile);
      renderFileUI();
      scheduleRun(true);
      showToast(`İçe aktarıldı: ${f.name} ✓`);
    } catch {
      showToast('Dosya içe aktarılamadı');
    }
    e.target.value = '';
  });

  document.getElementById('set-fontsize')?.addEventListener('change', (e) => {
    editorApi?.updateOptions({ fontSize: Number(e.target.value) });
  });
  document.getElementById('set-minimap')?.addEventListener('change', (e) => {
    editorApi?.updateOptions({ minimap: e.target.checked });
  });
  document.getElementById('set-wrap')?.addEventListener('change', (e) => {
    editorApi?.updateOptions({ wordWrap: e.target.checked ? 'on' : 'off' });
  });

  // ---- VS Code Web Pro: Quick Editor Toolbar Controls & Global Multi-File Search (Ctrl+Shift+F) ----
  const syncEditorQuickButtons = () => {
    const o = editorApi?.getOptions?.() || { fontSize: 13, minimap: false, wordWrap: 'on' };
    document.getElementById('ed-wrap-btn')?.classList.toggle('is-active', o.wordWrap === 'on');
    document.getElementById('ed-minimap-btn')?.classList.toggle('is-active', Boolean(o.minimap));
    const fsSel = document.getElementById('set-fontsize');
    if (fsSel) fsSel.value = String(o.fontSize);
    const mmChk = document.getElementById('set-minimap');
    if (mmChk) mmChk.checked = Boolean(o.minimap);
    const wrChk = document.getElementById('set-wrap');
    if (wrChk) wrChk.checked = o.wordWrap === 'on';
  };

  document.getElementById('ed-wrap-btn')?.addEventListener('click', () => {
    const o = editorApi?.getOptions?.() || { wordWrap: 'on' };
    const next = o.wordWrap === 'on' ? 'off' : 'on';
    editorApi?.updateOptions({ wordWrap: next });
    syncEditorQuickButtons();
    showToast(next === 'on' ? 'Satır kaydırma (Word Wrap) açıldı' : 'Satır kaydırma kapatıldı');
  });
  document.getElementById('ed-minimap-btn')?.addEventListener('click', () => {
    const o = editorApi?.getOptions?.() || { minimap: false };
    const next = !o.minimap;
    editorApi?.updateOptions({ minimap: next });
    syncEditorQuickButtons();
    showToast(next ? 'VS Code Minimap haritası açıldı' : 'Minimap kapatıldı');
  });
  document.getElementById('ed-font-dec-btn')?.addEventListener('click', () => {
    const cur = editorApi?.getOptions?.().fontSize || 13;
    const next = Math.max(10, cur - 1);
    editorApi?.updateOptions({ fontSize: next });
    syncEditorQuickButtons();
  });
  document.getElementById('ed-font-inc-btn')?.addEventListener('click', () => {
    const cur = editorApi?.getOptions?.().fontSize || 13;
    const next = Math.min(22, cur + 1);
    editorApi?.updateOptions({ fontSize: next });
    syncEditorQuickButtons();
  });
  document.getElementById('ide-search-btn')?.addEventListener('click', () => {
    openSidebar('search', true, true);
  });
  document.getElementById('ide-replace-btn')?.addEventListener('click', () => {
    editorApi?.triggerReplace?.();
  });

  const gSearchIn = document.getElementById('global-search-input');
  const gReplaceIn = document.getElementById('global-replace-input');
  const gCaseChk = document.getElementById('global-search-case');
  const gSearchMeta = document.getElementById('global-search-meta');
  const gSearchRes = document.getElementById('global-search-results');

  const escHtmlG = (s) =>
    String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const runGlobalSearch = () => {
    if (!gSearchRes || !gSearchMeta) return;
    const q = gSearchIn?.value || '';
    if (q.length < 2) {
      gSearchMeta.textContent = 'Aramak için en az 2 karakter yazın.';
      gSearchRes.innerHTML = '';
      return;
    }
    const caseSens = Boolean(gCaseChk?.checked);
    const needle = caseSens ? q : q.toLowerCase();
    let totalHits = 0;
    let fileHits = 0;
    const groups = [];

    Object.entries(state.files).forEach(([fname, content]) => {
      const lines = String(content || '').split('\n');
      const hits = [];
      lines.forEach((line, idx) => {
        const hay = caseSens ? line : line.toLowerCase();
        const pos = hay.indexOf(needle);
        if (pos !== -1 && hits.length < 30) {
          hits.push({ lineNum: idx + 1, col: pos + 1, text: line, matchPos: pos });
          totalHits++;
        }
      });
      if (hits.length) {
        fileHits++;
        const rows = hits
          .map((h) => {
            const pre = escHtmlG(h.text.slice(Math.max(0, h.matchPos - 18), h.matchPos));
            const mid = escHtmlG(h.text.slice(h.matchPos, h.matchPos + q.length));
            const post = escHtmlG(h.text.slice(h.matchPos + q.length, h.matchPos + q.length + 34));
            return `<button type="button" class="gsearch-hit" data-gsearch-file="${escHtmlG(fname)}" data-gsearch-line="${h.lineNum}" data-gsearch-col="${h.col}" data-gsearch-len="${q.length}">
              <span class="gsearch-ln">${h.lineNum}</span>
              <span class="gsearch-txt">${pre}<mark>${mid}</mark>${post}</span>
            </button>`;
          })
          .join('');
        groups.push(`<div class="gsearch-file-group">
          <div class="gsearch-file-head"><span>${escHtmlG(fname)}</span><span>${hits.length}</span></div>
          ${rows}
        </div>`);
      }
    });

    gSearchMeta.textContent = totalHits
      ? `${fileHits} dosyada ${totalHits} eşleşme bulundu.`
      : `"${q}" için eşleşme bulunamadı.`;
    gSearchRes.innerHTML = groups.join('');
  };

  gSearchIn?.addEventListener('input', runGlobalSearch);
  gCaseChk?.addEventListener('change', runGlobalSearch);
  gSearchRes?.addEventListener('click', (e) => {
    const hit = e.target.closest('[data-gsearch-file]');
    if (!hit) return;
    const fn = hit.dataset.gsearchFile;
    const ln = Number(hit.dataset.gsearchLine) || 1;
    const col = Number(hit.dataset.gsearchCol) || 1;
    const len = Number(hit.dataset.gsearchLen) || 0;
    openFile(fn, false);
    setTimeout(() => editorApi?.goToLine?.(fn, ln, col, len), 30);
  });

  document.getElementById('global-replace-all-btn')?.addEventListener('click', () => {
    const q = gSearchIn?.value || '';
    const rep = gReplaceIn?.value ?? '';
    if (q.length < 2) {
      showToast('Değiştirmek için önce aranacak metni yazın');
      return;
    }
    const flags = gCaseChk?.checked ? 'g' : 'gi';
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags);
    let count = 0;
    Object.keys(state.files).forEach((fn) => {
      const prev = String(state.files[fn] || '');
      const matches = prev.match(re);
      if (matches?.length) {
        count += matches.length;
        state.files[fn] = prev.replace(re, rep);
      }
    });
    if (!count) {
      showToast('Değiştirilecek eşleşme bulunamadı');
      return;
    }
    editorApi?.syncAllFiles(state.files, state.activeFile);
    scheduleRun(true);
    flushActiveProject();
    runGlobalSearch();
    showToast(`Tüm projede ${count} eşleşme "${rep}" ile değiştirildi ✓`);
  });

  // ---- Figma-to-Code Multi-Framework Exporter Modal (HTML5 / React JSX / Tailwind / Vue 3) ----
  const fwModal = document.getElementById('framework-export-modal');
  const fwCodeOut = document.getElementById('fw-code-output');
  const fwHintEl = document.getElementById('fw-export-hint');
  const fwTabs = [...document.querySelectorAll('[data-fw-target]')];
  let activeFwTarget = 'react';
  let latestFwBundle = null;
  let latestVisualClean = null;

  const FW_HINTS = {
    react: 'Görsel tuvaldeki tüm bileşenler temiz React JSX (<code>className</code>, <code>htmlFor</code>, stil nesneleri ve fonksiyonel bileşen) olarak üretilir; tek tıkla Monaco IDE\'de canlı çalıştırabilirsin.',
    tailwind: 'TUVAL tasarım sınıfları modern <strong>Tailwind CSS v3</strong> utility sınıflarına dönüştürülür; Monaco IDE\'de Tailwind CDN ile anında çalışır.',
    vue: 'Tasarımın <strong>Vue 3 Single File Component (App.vue)</strong> formatında <code>&lt;script setup&gt;</code>, <code>&lt;template&gt;</code> ve <code>&lt;style scoped&gt;</code> olarak üretilir.',
    html: 'Sıfır bağımlılıklı, Prettier ile biçimlendirilmiş saf <strong>HTML5 + CSS3</strong> tam sayfa çıktısı.',
  };

  const renderFrameworkPreview = (fw) => {
    activeFwTarget = fw;
    fwTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.fwTarget === fw));
    if (fwHintEl) fwHintEl.innerHTML = FW_HINTS[fw] || '';
    if (!latestVisualClean) return;
    latestFwBundle = convertVisualToFramework({
      html: latestVisualClean.html,
      css: latestVisualClean.css,
      name: latestVisualClean.name,
      framework: fw,
    });
    if (fwCodeOut) fwCodeOut.textContent = latestFwBundle.code;
  };

  const openFrameworkExportModal = async (initialFw = 'react') => {
    if (!fwModal) return;
    if (visualApi.isInitialized()) {
      latestVisualClean = await visualApi.getCleanCode();
    } else {
      latestVisualClean = {
        name: state.name,
        html: state.files['index.html'] || '',
        css: state.files['styles.css'] || '',
      };
    }
    renderFrameworkPreview(initialFw);
    fwModal.hidden = false;
    activeModal = 'fw-export';
    window.lucide?.createIcons();
  };

  document.getElementById('v-framework-export-btn')?.addEventListener('click', () => openFrameworkExportModal('react'));
  document.getElementById('fw-export-close-btn')?.addEventListener('click', () => closeAllModals());
  fwModal?.addEventListener('click', (e) => {
    if (e.target === fwModal) closeAllModals();
  });
  fwTabs.forEach((tab) => {
    tab.addEventListener('click', () => renderFrameworkPreview(tab.dataset.fwTarget));
  });
  document.getElementById('fw-copy-code-btn')?.addEventListener('click', async () => {
    if (!latestFwBundle?.code) return;
    try {
      await navigator.clipboard.writeText(latestFwBundle.code);
      showToast(`${latestFwBundle.filename} panoya kopyalandı ✓`);
    } catch {}
  });
  document.getElementById('fw-open-ide-btn')?.addEventListener('click', async () => {
    if (!latestFwBundle) return;
    state.name = `${latestVisualClean?.name || state.name} (${activeFwTarget.toUpperCase()})`;
    state.packages = [...(latestFwBundle.idePackages || [])];
    state.customCdns = [];
    state.files = { ...latestFwBundle.ideFiles };
    state.activeFile = latestFwBundle.ideActiveFile || 'index.html';
    if (nameInput) nameInput.value = state.name;
    closeAllModals();
    await setStudioMode('code', { skipAutoRun: true, push: true, fromVisualSync: true });
    editorApi?.syncAllFiles(state.files, state.activeFile);
    renderPackages();
    renderFileUI();
    scheduleRun(true);
    flushActiveProject();
    showToast(`${latestFwBundle.filename} Monaco IDE'de canlı açıldı ✓`);
  });
  document.getElementById('auto-run-chk')?.addEventListener('change', (e) => {
    autoRun = e.target.checked;
  });

  initCssLab({
    showToast,
    onInjectCss: (snippet) => injectCssSnippet(snippet, 'CSS Lab'),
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
      editorApi?.syncAllFiles(state.files, 'index.html');
      openFile('index.html', false);
      scheduleRun(true);
      showToast(`"${comp.name}" projeye eklendi ✓`);
    },
  });

  const mobileBtns = [...document.querySelectorAll('[data-mobile-view]')];
  mobileBtns.forEach((b) => {
    b.addEventListener('click', () => {
      if (workspaceEl) workspaceEl.dataset.mobilePane = b.dataset.mobileView;
      mobileBtns.forEach((x) => x.classList.toggle('is-active', x === b));
      setTimeout(() => {
        editorApi?.layout();
        vpCtrl.applyViewport();
      }, 40);
    });
  });

  const cmdModal = document.getElementById('cmd-modal');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');

  const COMMANDS = [
    { label: 'Yerel Projelerim (Son 3 Proje) & Yeni Sıfır Proje', kbd: 'Projeler', run: openProjectsModal },
    { label: 'Kodsuz Görsel Tasarım Tuvaline Geç', kbd: 'Visual', run: () => setStudioMode('visual', { push: true }) },
    { label: 'Kod & Test IDE Moduna Geç (Monaco)', kbd: 'Code', run: () => setStudioMode('code', { push: true }) },
    { label: 'Canlı Site Sağlık, Boş Link & Google SEO Röntgeni', kbd: 'Skor', run: async () => { await setStudioMode('visual', { push: false }); visualApi.openAuditModal(); } },
    { label: 'Fotoğraflı Pro Kişisel CV Şablonunu Aç', kbd: 'Pro CV', run: async () => { await setStudioMode('visual', { push: false }); visualApi.loadTemplate('kisisel-cv'); } },
    { label: 'Mobil Canlı QR Önizleme & Paylaşım', kbd: 'QR', run: () => openShareModal('preview') },
    { label: 'Yayına Hazır Çok Sayfalı SEO .ZIP + README İndir', kbd: 'SEO ZIP', run: async () => openPublishModal(studioMode === 'visual' ? await visualApi.getCleanCode() : null) },
    { label: '3 Cihaz Senkron Matrisini Aç/Kapat (Polypane)', kbd: 'Matris 3×', run: async () => { await setStudioMode('code', { skipAutoRun: true, push: false }); setMatrixMode(!matrixOn, true); } },
    { label: 'Sanal Mock REST API Sunucusunu Aç', kbd: 'Mock API', run: async () => { await setStudioMode('code', { push: false }); openSidebar('mockapi', true, true); } },
    { label: 'Sanal Mock REST API Nasıl Kullanılır?', kbd: 'Rehber', run: () => openMockHelpModal() },
    { label: '16 Framework & CDN Paket Yöneticisini Aç', kbd: 'CDN', run: async () => { await setStudioMode('code', { push: false }); openSidebar('packages', true, true); } },
    { label: 'Otomatik Tasarım Token Çıkarıcıyı Aç', kbd: 'Tokens', run: async () => { await setStudioMode('code', { push: false }); openSidebar('tokens', true, true); } },
    { label: 'Zaman Çizelgesi Snapshot & Monaco Diff', kbd: 'Diff', run: async () => { await setStudioMode('code', { push: false }); openSidebar('history', true, true); } },
    { label: '2. Monitörde Canlı Hot-Reload Sekmesi Aç', kbd: 'Live Tab', run: openLiveTab },
    { label: 'Prettier 3 ile Kodu Biçimlendir', kbd: 'Shift+Alt+F', run: runPrettier },
    { label: 'Temayı Değiştir (Mat Grafit / İsviçre Kâğıt)', kbd: 'Theme', run: () => themeCtrl.toggle() },
    { label: 'Yardım, İş Birliği & Reklam (web@haking.tr)', kbd: 'İletişim', run: () => { window.location.href = 'iletisim.html'; } },
    { label: 'TUVAL Hakkında & Platform Karşılaştırması', kbd: 'Hakkında', run: () => { window.location.href = 'hakkinda.html'; } },
    { label: '1-Tık Apple Premium Cila & Kaydırdıkça Canlanan Scroll Animasyonu', kbd: 'Cila', run: async () => { await setStudioMode('visual', { push: false }); document.getElementById('v-polish-btn')?.click(); } },
    { label: 'Fotoğraftan / Logodan Otomatik WCAG Marka Paleti Çıkar', kbd: 'Palet', run: async () => { await setStudioMode('visual', { push: false }); visualApi.switchLeftTab('remix'); } },
    { label: 'Figma-to-Code: Tasarımı React (App.jsx) / Tailwind / Vue Koduna Aktar', kbd: 'React/TW', run: () => openFrameworkExportModal('react') },
    { label: 'Tüm Proje Dosyalarında Ara & Değiştir (VS Code Search)', kbd: 'Ctrl+Shift+F', run: async () => { await setStudioMode('code', { push: false }); openSidebar('search', true, true); } },
    { label: 'Makaleler, Ücretsiz Site Rehberleri & Güncelleme Notları', kbd: 'Blog', run: () => { window.location.href = 'makaleler.html'; } },
    { label: '36 Ücretsiz Hazır Şablon Galerisi', kbd: 'Şablonlar', run: () => { window.location.href = 'sablonlar.html'; } },
    ...STARTERS.map((s) => ({ label: `Kod Şablonu: ${s.name}`, kbd: s.badge, run: async () => { await setStudioMode('code', { skipAutoRun: true, push: false }); loadStarter(s.id, true); } })),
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
  const closeCmd = () => {
    if (cmdModal) cmdModal.hidden = true;
  };

  document.getElementById('cmd-open-btn')?.addEventListener('click', openCmd);
  cmdModal?.addEventListener('click', (e) => {
    if (e.target === cmdModal) closeCmd();
  });
  cmdInput?.addEventListener('input', renderCommands);
  cmdInput?.addEventListener('keydown', (e) => {
    const rows = [...(cmdList?.querySelectorAll('.cmd-row') || [])];
    if (!rows.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdIdx = (cmdIdx + 1) % rows.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdIdx = (cmdIdx - 1 + rows.length) % rows.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      rows[cmdIdx]?.click();
      return;
    } else {
      return;
    }
    rows.forEach((r, i) => r.classList.toggle('is-selected', i === cmdIdx));
    rows[cmdIdx]?.scrollIntoView({ block: 'nearest' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'F1' || ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'p')) {
      e.preventDefault();
      cmdModal?.hidden ? openCmd() : closeCmd();
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && studioMode === 'code') {
      e.preventDefault();
      scheduleRun(true);
      showToast('Çalıştırıldı');
    } else if (e.shiftKey && e.altKey && e.key.toLowerCase() === 'f' && studioMode === 'code') {
      e.preventDefault();
      runPrettier();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      if (diskSync.getFolderName()) {
        diskSync.saveFolder(state.files);
      } else {
        flushActiveProject();
        saveSlot(state);
        showToast(`"${state.name}" tarayıcı yerel belleğine kaydedildi`);
      }
    } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'f' && studioMode === 'code') {
      e.preventDefault();
      openSidebar('search', true, true);
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'h' && studioMode === 'code') {
      e.preventDefault();
      editorApi?.triggerReplace?.();
    } else if (e.altKey && e.key.toLowerCase() === 'z' && studioMode === 'code') {
      e.preventDefault();
      document.getElementById('ed-wrap-btn')?.click();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b' && studioMode === 'code') {
      e.preventDefault();
      openSidebar('explorer', false, true);
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j' && studioMode === 'code') {
      e.preventDefault();
      devtoolsPanel?.classList.toggle('is-collapsed');
    } else if (e.key === 'Escape') {
      closeAllModals();
      snapCtrl.closeDiff();
    }
  });

  router = createStudioRouter({
    onApplyStage: async (stage) => {
      closeAllModals();

      if (stage.view === 'preview' && lastPreviewProject) {
        enterStandalonePreview(lastPreviewProject);
        return;
      }
      if (inStandalonePreview) {
        inStandalonePreview = false;
        if (livePreviewShell) livePreviewShell.hidden = true;
        if (studioShell) studioShell.hidden = false;
      }

      if (stage.mode === 'code') {
        await setStudioMode('code', { skipAutoRun: Boolean(stage.starter), push: false, fromVisualSync: true });
        if (stage.starter && stage.starter !== currentStarterId) loadStarter(stage.starter, false);
        if (stage.file && stage.file in state.files && stage.file !== state.activeFile) openFile(stage.file, false);
        if (stage.panel && SIDEBAR_META[stage.panel]) openSidebar(stage.panel, true, false);
        else if (!stage.panel && activeSidebar) openSidebar(activeSidebar, false, false);
        if (Boolean(stage.matrix) !== matrixOn) setMatrixMode(Boolean(stage.matrix), false);
      } else {
        await setStudioMode('visual', { push: false });
        const meta = visualApi.getStateMeta();
        if (stage.tpl && stage.tpl !== meta.tplId) {
          visualApi.loadTemplate(stage.tpl, { silent: true, pushHistory: false, remixOverride: stage.remix || '' });
        } else if (stage.remix && stage.remix !== meta.remixId) {
          visualApi.applyRemix(stage.remix, { silent: true, pushHistory: false });
        }
      }
    },
  });

  const params = new URLSearchParams(window.location.search);
  const reqView = params.get('view');
  const reqMode = params.get('mode');
  const reqStarter = params.get('starter');
  const reqTpl = params.get('tpl');
  const reqRemix = params.get('remix');
  const reqPanel = params.get('panel');
  const reqFile = params.get('file');
  const reqMatrix = params.get('matrix') === '1' || reqMode === 'matrix';

  if (reqView === 'preview' && shared) {
    lastPreviewProject = shared;
    enterStandalonePreview(shared);
    replaceHistory({ view: 'preview', keepHash: true });
    return;
  }

  if (shared && shared.kind === 'visual') {
    await setStudioMode('visual', { push: false });
    visualApi.loadFromCode(shared.html, shared.files['styles.css'], {
      remixId: shared.remixId,
      name: shared.name,
    });
    replaceHistory({ mode: 'visual', remix: shared.remixId, keepHash: true });
    showToast(`Paylaşılan görsel tasarım yüklendi: ${shared.name} ✓`);
    return;
  }

  const wantsCode =
    reqMode === 'code' ||
    reqMatrix ||
    Boolean(reqStarter) ||
    Boolean(reqPanel) ||
    Boolean(shared && shared.kind === 'code') ||
    hasEncryptedHash();

  const savedLocal = !shared && !hasEncryptedHash() ? getActiveLocalProject() : null;

  if (wantsCode) {
    if (savedLocal && !reqStarter && !shared && !hasEncryptedHash()) {
      activeProjectId = savedLocal.id;
      if (savedLocal.files && Object.keys(savedLocal.files).length) {
        state.files = { ...savedLocal.files };
        state.activeFile = savedLocal.activeFile && savedLocal.activeFile in state.files ? savedLocal.activeFile : Object.keys(state.files)[0];
      }
      state.name = savedLocal.name || state.name;
      if (Array.isArray(savedLocal.packages)) state.packages = [...savedLocal.packages];
      if (Array.isArray(savedLocal.customCdns)) state.customCdns = [...savedLocal.customCdns];
      if (Array.isArray(savedLocal.mockRoutes)) state.mockRoutes = savedLocal.mockRoutes.map((r) => ({ ...r }));
      if (nameInput) nameInput.value = state.name;
      if (Array.isArray(savedLocal.pages) && savedLocal.pages.length) {
        visualApi.ensureInit();
        visualApi.restoreWorkspace(savedLocal);
      }
    }
    await setStudioMode('code', { skipAutoRun: Boolean(reqStarter) || reqMatrix, push: false, fromVisualSync: true });
    if (reqStarter) loadStarter(reqStarter, false);
    if (reqFile && reqFile in state.files) openFile(reqFile, false);
    if (reqMatrix) setMatrixMode(true, false);
    if (reqPanel && SIDEBAR_META[reqPanel]) openSidebar(reqPanel, true, false);
    bootComplete = true;
    flushActiveProject();
    replaceHistory({ keepHash: Boolean(shared || hasEncryptedHash()) });
    if (shared) showToast('Paylaşılan çok dosyalı proje yüklendi');
  } else {
    await setStudioMode('visual', { push: false });
    // F5 Protection: if a saved active project exists AND user didn't navigate to a DIFFERENT external template link,
    // restore their exact multi-page edits, custom color palette & project name!
    const shouldRestoreSaved = Boolean(savedLocal) && (!reqTpl || savedLocal.tplId === reqTpl);
    if (shouldRestoreSaved) {
      activeProjectId = savedLocal.id;
      state.name = savedLocal.name || state.name;
      if (savedLocal.files && Object.keys(savedLocal.files).length) {
        state.files = { ...savedLocal.files };
        state.activeFile = savedLocal.activeFile && savedLocal.activeFile in state.files ? savedLocal.activeFile : Object.keys(state.files)[0];
      }
      visualApi.restoreWorkspace(savedLocal);
    } else {
      // Opening a brand-new external template link (e.g. from sablonlar.html) -> preserve previous project in Last 3!
      activeProjectId = createProjectId();
      if (reqTpl) {
        visualApi.loadTemplate(reqTpl, { silent: true, pushHistory: false, remixOverride: reqRemix || '' });
      } else if (reqRemix) {
        visualApi.applyRemix(reqRemix, { silent: true, pushHistory: false });
      }
    }
    bootComplete = true;
    flushActiveProject();
    replaceHistory();
  }
  updateProjectBadges();

  if (params.get('modal') === 'share') setTimeout(() => openShareModal('preview'), 220);
  if (params.get('modal') === 'publish') setTimeout(() => openPublishModal(null), 220);
  if (params.get('modal') === 'audit') setTimeout(() => visualApi.openAuditModal(), 350);
});
