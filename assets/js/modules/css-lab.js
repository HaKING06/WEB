// Visual CSS Generator Lab: Glass/Shadow, Gradient Studio, CSS Grid Builder

export function initCssLab({ onInjectCss, showToast }) {
  const body = document.getElementById('css-lab-body');
  const tabs = [...document.querySelectorAll('[data-lab-tab]')];
  if (!body || !tabs.length) return;

  let active = 'glass';

  const renderGlass = () => {
    body.innerHTML = `
      <div class="lab-preview-stage" style="background:linear-gradient(135deg,#0f2027,#203a43,#2c5364);">
        <div id="lab-glass-box" class="lab-sample-box" style="color:#f8fafc;">Glassmorphism Kart</div>
      </div>
      <div class="lab-form">
        <label class="lab-field"><span>Bulanıklık (<strong id="v-blur">14</strong>px)</span><input id="l-blur" type="range" min="0" max="32" value="14"></label>
        <label class="lab-field"><span>Opaklık (<strong id="v-alpha">0.14</strong>)</span><input id="l-alpha" type="range" min="0.04" max="0.45" step="0.02" value="0.14"></label>
        <label class="lab-field"><span>Köşe Yarıçapı (<strong id="v-rad">16</strong>px)</span><input id="l-rad" type="range" min="0" max="32" value="16"></label>
        <label class="lab-field"><span>Gölge Yayılımı (<strong id="v-sh">32</strong>px)</span><input id="l-sh" type="range" min="0" max="64" value="32"></label>
      </div>
      <pre class="lab-code-out" id="lab-css-out"></pre>
      <div class="comp-actions">
        <button type="button" class="tbtn tbtn-cyan" id="lab-inject-btn">CSS Sekmesine Ekle</button>
        <button type="button" class="tbtn" id="lab-copy-btn">CSS Kopyala</button>
      </div>
    `;

    const box = document.getElementById('lab-glass-box');
    const out = document.getElementById('lab-css-out');
    const update = () => {
      const blur = document.getElementById('l-blur').value;
      const alpha = document.getElementById('l-alpha').value;
      const rad = document.getElementById('l-rad').value;
      const sh = document.getElementById('l-sh').value;
      document.getElementById('v-blur').textContent = blur;
      document.getElementById('v-alpha').textContent = alpha;
      document.getElementById('v-rad').textContent = rad;
      document.getElementById('v-sh').textContent = sh;

      box.style.background = `rgba(255, 255, 255, ${alpha})`;
      box.style.backdropFilter = `blur(${blur}px)`;
      box.style.borderRadius = `${rad}px`;
      box.style.border = `1px solid rgba(255, 255, 255, ${Math.min(0.45, Number(alpha) + 0.12).toFixed(2)})`;
      box.style.boxShadow = `0 12px ${sh}px rgba(0, 0, 0, 0.35)`;

      const css = `.glass-card {\n  background: rgba(255, 255, 255, ${alpha});\n  backdrop-filter: blur(${blur}px);\n  -webkit-backdrop-filter: blur(${blur}px);\n  border: 1px solid rgba(255, 255, 255, ${Math.min(0.45, Number(alpha) + 0.12).toFixed(2)});\n  border-radius: ${rad}px;\n  box-shadow: 0 12px ${sh}px rgba(0, 0, 0, 0.35);\n}`;
      out.textContent = css;
      return css;
    };

    body.addEventListener('input', update);
    const initialCss = update();
    document.getElementById('lab-inject-btn').addEventListener('click', () => onInjectCss(out.textContent || initialCss));
    document.getElementById('lab-copy-btn').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(out.textContent); showToast('Glass CSS panoya kopyalandı ✓'); } catch {}
    });
  };

  const renderGradient = () => {
    body.innerHTML = `
      <div id="lab-grad-stage" class="lab-preview-stage" style="min-height:150px;">
        <span style="padding:8px 14px;border-radius:8px;background:rgba(10,15,20,0.62);color:#fff;font-weight:700;">Canlı Gradient Önizleme</span>
      </div>
      <div class="lab-form">
        <label class="lab-field">Başlangıç Rengi<input id="g-c1" type="color" value="#0284c7"></label>
        <label class="lab-field">Bitiş Rengi<input id="g-c2" type="color" value="#10b981"></label>
        <label class="lab-field" style="grid-column:span 2;"><span>Açı (<strong id="v-ang">135</strong>°)</span><input id="g-ang" type="range" min="0" max="360" value="135"></label>
      </div>
      <pre class="lab-code-out" id="lab-css-out"></pre>
      <div class="comp-actions">
        <button type="button" class="tbtn tbtn-cyan" id="lab-inject-btn">CSS Sekmesine Ekle</button>
        <button type="button" class="tbtn" id="lab-copy-btn">CSS Kopyala</button>
      </div>
    `;
    const stage = document.getElementById('lab-grad-stage');
    const out = document.getElementById('lab-css-out');
    const update = () => {
      const c1 = document.getElementById('g-c1').value;
      const c2 = document.getElementById('g-c2').value;
      const ang = document.getElementById('g-ang').value;
      document.getElementById('v-ang').textContent = ang;
      const grad = `linear-gradient(${ang}deg, ${c1}, ${c2})`;
      stage.style.background = grad;
      out.textContent = `.gradient-surface {\n  background: ${grad};\n}`;
    };
    body.addEventListener('input', update);
    update();
    document.getElementById('lab-inject-btn').addEventListener('click', () => onInjectCss(out.textContent));
    document.getElementById('lab-copy-btn').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(out.textContent); showToast('Gradient CSS panoya kopyalandı ✓'); } catch {}
    });
  };

  const renderGrid = () => {
    body.innerHTML = `
      <div class="lab-preview-stage">
        <div id="lab-grid-box" class="lab-grid-preview"></div>
      </div>
      <div class="lab-form">
        <label class="lab-field"><span>Sütun Sayısı (<strong id="v-cols">3</strong>)</span><input id="gr-cols" type="range" min="1" max="6" value="3"></label>
        <label class="lab-field"><span>Boşluk / Gap (<strong id="v-gap">12</strong>px)</span><input id="gr-gap" type="range" min="4" max="32" value="12"></label>
      </div>
      <pre class="lab-code-out" id="lab-css-out"></pre>
      <div class="comp-actions">
        <button type="button" class="tbtn tbtn-cyan" id="lab-inject-btn">CSS Sekmesine Ekle</button>
        <button type="button" class="tbtn" id="lab-copy-btn">CSS Kopyala</button>
      </div>
    `;
    const box = document.getElementById('lab-grid-box');
    const out = document.getElementById('lab-css-out');
    const update = () => {
      const cols = Number(document.getElementById('gr-cols').value);
      const gap = document.getElementById('gr-gap').value;
      document.getElementById('v-cols').textContent = String(cols);
      document.getElementById('v-gap').textContent = gap;
      box.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
      box.style.gap = `${gap}px`;
      box.innerHTML = Array.from({ length: cols * 2 }, (_, i) => `<div class="lab-grid-cell">0${i + 1}</div>`).join('');
      out.textContent = `.responsive-grid {\n  display: grid;\n  grid-template-columns: repeat(${cols}, minmax(0, 1fr));\n  gap: ${gap}px;\n}\n@media (max-width: 768px) {\n  .responsive-grid { grid-template-columns: 1fr; }\n}`;
    };
    body.addEventListener('input', update);
    update();
    document.getElementById('lab-inject-btn').addEventListener('click', () => onInjectCss(out.textContent));
    document.getElementById('lab-copy-btn').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(out.textContent); showToast('CSS Grid kodu kopyalandı ✓'); } catch {}
    });
  };

  const render = () => {
    tabs.forEach((t) => t.classList.toggle('is-active', t.dataset.labTab === active));
    if (active === 'glass') renderGlass();
    else if (active === 'gradient') renderGradient();
    else renderGrid();
  };

  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      active = t.dataset.labTab;
      render();
    });
  });
  render();
}
