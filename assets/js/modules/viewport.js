// Responsive Breakpoint + Zoom Scale Tester + Horizontal/Vertical Draggable Splitter

const PRESETS = {
  fluid: { w: null, h: null },
  mobile: { w: 390, h: 844 },
  tablet: { w: 768, h: 1024 },
  laptop: { w: 1280, h: 800 },
  fhd: { w: 1440, h: 900 },
};

  export function initViewportAndSplitter({ onResizeEditor }) {
    const canvas = document.getElementById('preview-canvas');
    const frame = document.getElementById('device-frame');
    const dimEl = document.getElementById('vp-dimensions');
    const vpBtns = [...document.querySelectorAll('[data-vp]')];
    const rotateBtn = document.getElementById('vp-rotate-btn');
    const zoomSel = document.getElementById('zoom-select');

    let current = 'fluid';
    let landscape = false;
    let zoomMode = 'auto';

    const applyViewport = () => {
      if (!canvas || !frame) return;
      const p = PRESETS[current] || PRESETS.fluid;
      vpBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.vp === current));

      if (!p.w) {
        canvas.classList.remove('is-framed');
        frame.style.width = '100%';
        frame.style.height = '100%';
        frame.style.transform = '';
        if (rotateBtn) rotateBtn.disabled = true;
        const r = frame.getBoundingClientRect();
        if (dimEl) dimEl.textContent = `${Math.round(r.width)} × ${Math.round(r.height)} px`;
      } else {
        canvas.classList.add('is-framed');
        const w = landscape ? p.h : p.w;
        const h = landscape ? p.w : p.h;
        frame.style.width = `${w}px`;
        frame.style.height = `${h}px`;
        if (rotateBtn) rotateBtn.disabled = false;

        let scale = 1;
        if (zoomMode === 'auto') {
          const availW = Math.max(240, canvas.clientWidth - 44);
          scale = Math.min(1, availW / w);
        } else {
          scale = Number(zoomMode) || 1;
        }
        frame.style.transform = scale < 0.995 ? `scale(${scale.toFixed(3)})` : '';
        if (dimEl) dimEl.textContent = `${w}×${h} (${Math.round(scale * 100)}%)`;
      }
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

      zoomSel?.addEventListener('change', () => {
        zoomMode = zoomSel.value;
        applyViewport();
      });

      if (canvas && 'ResizeObserver' in window) {
        new ResizeObserver(applyViewport).observe(canvas);
      }
      applyViewport();

      // Horizontal & Vertical Draggable Splitter
      const handle = document.getElementById('split-handle');
      const workspace = document.getElementById('workspace');
      const editorPane = document.getElementById('pane-editor');
      const iframe = document.getElementById('preview-iframe');

      if (handle && workspace && editorPane) {
        let dragging = false;

        const onMove = (e) => {
          if (!dragging) return;
          const rect = workspace.getBoundingClientRect();
          const vertical = workspace.dataset.layout === 'vertical';
          if (vertical) {
            const pct = ((e.clientY - rect.top) / rect.height) * 100;
            editorPane.style.height = `${Math.min(72, Math.max(22, pct)).toFixed(2)}%`;
          } else {
            const pct = ((e.clientX - rect.left) / rect.width) * 100;
            editorPane.style.width = `${Math.min(74, Math.max(22, pct)).toFixed(2)}%`;
          }
          onResizeEditor?.();
          applyViewport();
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

      return { applyViewport };
    }
