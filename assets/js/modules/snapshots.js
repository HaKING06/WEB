// Time-Travel Snapshots & Real Monaco Side-by-Side Diff Viewer

import { languageForFile } from './monaco-editor.js';

const SNAP_KEY = 'haking_studio_snapshots_v5';

export function initSnapshots({ getState, onRestore, getTheme, showToast }) {
  const listEl = document.getElementById('snapshots-list');
  const captureBtn = document.getElementById('snapshot-capture-btn');
  const diffModal = document.getElementById('diff-modal');
  const diffHost = document.getElementById('diff-editor-host');
  const diffTitle = document.getElementById('diff-modal-title');
  const diffFileSel = document.getElementById('diff-file-select');
  const diffRestoreBtn = document.getElementById('diff-restore-btn');
  const diffCloseBtn = document.getElementById('diff-close-btn');

  let diffEditor = null;
  let origModel = null;
  let modModel = null;
  let activeSnap = null;

  const loadList = () => {
    try {
      return JSON.parse(localStorage.getItem(SNAP_KEY) || '[]');
    } catch {
      return [];
    }
  };

  const saveList = (items) => {
    try {
      localStorage.setItem(SNAP_KEY, JSON.stringify(items.slice(0, 18)));
    } catch {}
  };

  const capture = (label = '') => {
    const st = getState();
    const list = loadList();
    const snap = {
      id: `sn_${Date.now()}`,
      label: label || `Anlık Görüntü #${list.length + 1}`,
      projectName: st.name,
      time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      fileCount: Object.keys(st.files).length,
      files: { ...st.files },
      packages: [...(st.packages || [])],
      customCdns: [...(st.customCdns || [])],
      activeFile: st.activeFile,
    };
    const next = [snap, ...list].slice(0, 18);
    saveList(next);
    render();
    return snap;
  };

  const disposeDiffModels = () => {
    if (diffEditor) {
      try {
        diffEditor.setModel(null);
      } catch {}
    }
    try {
      origModel?.dispose();
    } catch {}
    try {
      modModel?.dispose();
    } catch {}
    origModel = null;
    modModel = null;
  };

  const renderDiffForFile = (fname) => {
    if (!diffHost || !activeSnap) return;
    const curState = getState();
    const oldCode = activeSnap.files[fname] ?? '';
    const newCode = curState.files[fname] ?? '';

    if (window.monaco?.editor) {
      disposeDiffModels();
      if (!diffEditor) {
        diffHost.innerHTML = '';
        diffEditor = window.monaco.editor.createDiffEditor(diffHost, {
          theme: getTheme() === 'light' ? 'haking-light' : 'haking-dark',
          readOnly: true,
          automaticLayout: true,
          renderSideBySide: true,
          fontFamily: "'JetBrains Mono', ui-monospace, Consolas, monospace",
          fontSize: 12.5,
          minimap: { enabled: false },
        });
      } else {
        window.monaco.editor.setTheme(getTheme() === 'light' ? 'haking-light' : 'haking-dark');
      }
      const lang = languageForFile(fname);
      origModel = window.monaco.editor.createModel(oldCode, lang);
      modModel = window.monaco.editor.createModel(newCode, lang);
      diffEditor.setModel({ original: origModel, modified: modModel });
    } else {
      diffHost.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px;height:100%;overflow:auto;">
        <pre class="lab-code-out">/* ESKİ: ${activeSnap.label} */\n${oldCode.replace(/</g, '&lt;')}</pre>
        <pre class="lab-code-out">/* GÜNCEL */\n${newCode.replace(/</g, '&lt;')}</pre>
      </div>`;
    }
  };

  const openDiff = (snap) => {
    if (!diffModal) return;
    activeSnap = snap;
    const curFiles = getState().files;
    const allNames = [...new Set([...Object.keys(snap.files), ...Object.keys(curFiles)])];
    if (diffTitle) diffTitle.textContent = `Zaman Çizelgesi Diff: ${snap.label} (${snap.time}) ↔ Güncel Kod`;
    if (diffFileSel) {
      diffFileSel.innerHTML = allNames.map((n) => `<option value="${n}">${n}</option>`).join('');
      const initial = allNames.includes(getState().activeFile) ? getState().activeFile : allNames[0];
      diffFileSel.value = initial;
    }
    diffModal.hidden = false;
    setTimeout(() => renderDiffForFile(diffFileSel?.value || allNames[0]), 30);
  };

  const closeDiff = () => {
    if (diffModal) diffModal.hidden = true;
  };

  diffFileSel?.addEventListener('change', () => renderDiffForFile(diffFileSel.value));
  diffCloseBtn?.addEventListener('click', closeDiff);
  diffModal?.addEventListener('click', (e) => {
    if (e.target === diffModal) closeDiff();
  });
  diffRestoreBtn?.addEventListener('click', () => {
    if (!activeSnap) return;
    onRestore(activeSnap);
    closeDiff();
    showToast(`"${activeSnap.label}" geri yüklendi ⏪`);
  });

  const render = () => {
    if (!listEl) return;
    const items = loadList();
    if (!items.length) {
      listEl.innerHTML =
        '<small style="color:var(--ink-muted);">Henüz anlık görüntü yok. Değişiklik yapmadan önce kayıt alıp daha sonra Monaco Diff ile satır satır karşılaştırabilirsiniz.</small>';
      return;
    }
    listEl.innerHTML = items
      .map(
        (s) => `
      <div class="slot-card" style="flex-direction:column;align-items:stretch;gap:6px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
          <div>
            <strong>${s.label}</strong>
            <small>${s.time} · ${s.fileCount} dosya · ${s.projectName}</small>
          </div>
          <button type="button" class="mini-icon-btn" data-snap-del="${s.id}" title="Sil">✕</button>
        </div>
        <div class="comp-actions">
          <button type="button" class="tbtn tbtn-cyan tbtn-xs" data-snap-diff="${s.id}">Farkı Gör (Diff)</button>
          <button type="button" class="tbtn tbtn-xs" data-snap-restore="${s.id}">Geri Yükle</button>
        </div>
      </div>`
      )
      .join('');
  };

  captureBtn?.addEventListener('click', () => {
    const label = `Kayıt ${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}`;
    capture(label);
    showToast('Zaman çizelgesi anlık görüntüsü alındı ✓');
  });

  listEl?.addEventListener('click', (e) => {
    const diffBtn = e.target.closest('[data-snap-diff]');
    if (diffBtn) {
      const snap = loadList().find((x) => x.id === diffBtn.dataset.snapDiff);
      if (snap) openDiff(snap);
      return;
    }
    const restBtn = e.target.closest('[data-snap-restore]');
    if (restBtn) {
      const snap = loadList().find((x) => x.id === restBtn.dataset.snapRestore);
      if (snap) {
        onRestore(snap);
        showToast(`"${snap.label}" geri yüklendi ⏪`);
      }
      return;
    }
    const delBtn = e.target.closest('[data-snap-del]');
    if (delBtn) {
      saveList(loadList().filter((x) => x.id !== delBtn.dataset.snapDel));
      render();
    }
  });

  // Ensure an initial baseline snapshot exists so users can test Monaco Diff immediately!
  if (!loadList().length) {
    capture('Başlangıç Sürümü (Otomatik)');
  } else {
    render();
  }

  return { capture, render, closeDiff };
}
