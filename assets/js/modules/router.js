// SPA History API Router for TUVAL — keeps clean shareable URLs & makes Browser Back/Forward
// step through previous studio stages (mode, template, remix, file, panel, matrix, modal) instead of leaving the site!

export function createStudioRouter({ onApplyStage }) {
  let applyingPopState = false;
  let lastKey = '';

  const buildUrl = (stage = {}) => {
    const params = new URLSearchParams();
    if (stage.view === 'preview') {
      params.set('view', 'preview');
    } else {
      params.set('mode', stage.mode === 'code' ? 'code' : 'visual');
      if (stage.mode === 'visual') {
        if (stage.tpl) params.set('tpl', stage.tpl);
        if (stage.remix) params.set('remix', stage.remix);
      } else {
        if (stage.starter) params.set('starter', stage.starter);
        if (stage.file && stage.file !== 'index.html') params.set('file', stage.file);
        if (stage.panel) params.set('panel', stage.panel);
        if (stage.matrix) params.set('matrix', '1');
      }
      if (stage.modal) params.set('modal', stage.modal);
    }

    const qs = params.toString();
    // Preserve shared hash (#v=, #c=, #lz=, #enc=) ONLY if still in preview or initial shared state
    const hash = stage.keepHash ? window.location.hash || '' : '';
    return `${window.location.pathname}${qs ? `?${qs}` : ''}${hash}`;
  };

  const stageKey = (stage = {}) =>
    JSON.stringify([
      stage.view || '',
      stage.mode || 'visual',
      stage.tpl || '',
      stage.remix || '',
      stage.starter || '',
      stage.file || '',
      stage.panel || '',
      Boolean(stage.matrix),
      stage.modal || '',
    ]);

  const syncStage = (stage, { replace = false } = {}) => {
    if (applyingPopState) return;
    const key = stageKey(stage);
    if (!replace && key === lastKey) return;
    lastKey = key;
    const url = buildUrl(stage);
    try {
      if (replace) {
        window.history.replaceState(stage, '', url);
      } else {
        window.history.pushState(stage, '', url);
      }
    } catch {}
  };

  const readStageFromLocation = () => {
    const p = new URLSearchParams(window.location.search);
    return {
      view: p.get('view') || '',
      mode: p.get('mode') === 'code' || p.get('mode') === 'matrix' || p.get('starter') || p.get('panel') ? 'code' : 'visual',
      tpl: p.get('tpl') || '',
      remix: p.get('remix') || '',
      starter: p.get('starter') || '',
      file: p.get('file') || '',
      panel: p.get('panel') || '',
      matrix: p.get('matrix') === '1' || p.get('mode') === 'matrix',
      modal: p.get('modal') || '',
    };
  };

  window.addEventListener('popstate', async (ev) => {
    const target = ev.state && typeof ev.state === 'object' ? ev.state : readStageFromLocation();
    applyingPopState = true;
    lastKey = stageKey(target);
    try {
      await onApplyStage?.(target);
    } finally {
      applyingPopState = false;
    }
  });

  return {
    pushStage: (stage) => syncStage(stage, { replace: false }),
    replaceStage: (stage) => syncStage(stage, { replace: true }),
    readStageFromLocation,
    isApplyingPopState: () => applyingPopState,
  };
}
