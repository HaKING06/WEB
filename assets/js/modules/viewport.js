// Responsive device frame controller + live px dimensions + draggable split-pane resizer

const PRESETS = {
  fluid: { w: null, h: null, label: 'Esnek' },
  desktop: { w: 1280, h: 720, label: 'Masaüstü' },
  tablet: { w: 768, h: 1024, label: 'Tablet' },
  mobile: { w: 390, h: 844, label: 'Mobil' },
};

export function initViewportAndSplitter() {
  const canvas = document.getElementById('preview-canvas');
  const frame = document.getElementById('device-frame');
  const dimEl = document.getElementById('vp-dimensions');
  const vpBtns = [...document.querySelectorAll('[data-vp]')];
  const rotateBtn = document.getElementById('vp-rotate-btn');

  let current = 'fluid';
  let landscape = false;

  const updateDimReadout = () => {
    if (!frame || !dimEl) return;
    const rect = frame.getBoundingClientRect();
    dimEl.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)} px`;
  };

  const applyViewport = () => {
    if (!canvas || !frame) return;
    const p = PRESETS[current] || PRESETS.fluid;
    vpBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.vp === current));

    if (!p.w) {
      canvas.classList.remove('is-framed');
      frame.style.width = '100%';
      frame.style.height = '100%';
      if (rotateBtn) rotateBtn.disabled = true;
    } else {
      canvas.classList.add('is-framed');
      const w = landscape ? p.h : p.w;
      const h = landscape ? p.w : p.h;
      frame.style.width = `${w}px`;
      frame.style.height = `${h}px`;
      if (rotateBtn) rotateBtn.disabled = false;
    }
    setTimeout(updateDimReadout, 240);
    updateDimReadout();
  };

  vpBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      current = btn.dataset.vp;
      landscape = false;
      applyViewport();
    });
  });

  rotateBtn?.addEventListener('click', () => {
    if (current === 'fluid') return;
    landscape = !landscape;
    applyViewport();
  });

  if (frame && 'ResizeObserver' in window) {
    new ResizeObserver(updateDimReadout).observe(frame);
  }
  applyViewport();

  // Draggable vertical split handle
  const handle = document.getElementById('split-handle');
  const workspace = document.getElementById('workspace');
  const editorPane = document.getElementById('pane-editor');
  const iframe = document.getElementById('preview-iframe');

  if (handle && workspace && editorPane) {
    let dragging = false;

    const onMove = (e) => {
      if (!dragging) return;
      const rect = workspace.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.min(72, Math.max(24, pct));
      editorPane.style.width = `${clamped.toFixed(2)}%`;
      updateDimReadout();
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      handle.classList.remove('is-dragging');
      if (iframe) iframe.style.pointerEvents = '';
      document.body.style.userSelect = '';
    };

    handle.addEventListener('mousedown', () => {
      dragging = true;
      handle.classList.add('is-dragging');
      if (iframe) iframe.style.pointerEvents = 'none';
      document.body.style.userSelect = 'none';
    });
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }
}
