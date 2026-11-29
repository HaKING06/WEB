// Visual CSS Lab (4 Generators: Glass & Shadow, Gradient, CSS Grid, Keyframes Animation)

export function initCssLab({ onInjectCss, showToast }) {
  const body = document.getElementById('css-lab-body');
  const tabs = [...document.querySelectorAll('[data-lab-tab]')];
  if (!body || !tabs.length) return;

  let active = 'glass';

  const bindActions = (getCss) => {
    document.getElementById('lab-inject-btn')?.addEventListener('click', () => onInjectCss(getCss()));
    document.getElementById('lab-copy-btn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(getCss());
        showToast('CSS kodu kopyalandı ✓');
      } catch {}
    });
  };

  const renderGlass = () => {
    body.innerHTML = `
      <div class="lab-preview-stage" style="background:linear-gradient(135deg,#0d2538,#16384d,#0c2f29);">
        <div id="lab-glass-box" class="lab-sample-box" style="color:#f8fafc;">Glassmorphism Kart</div>
      </div>
      <div class="lab-form">
        <label class="lab-field"><span>Bulanıklık (<strong id="v-blur">14</strong>px)</span><input id="l-blur" type="range" min="0" max="32" value="14"></label>
        <label class="lab-field"><span>Opaklık (<strong id="v-alpha">0.14</strong>)</span><input id="l-alpha" type="range" min="0.04" max="0.45" step="0.02" value="0.14"></label>
        <label class="lab-field"><span>Köşe (<strong id="v-rad">16</strong>px)</span><input id="l-rad" type="range" min="0" max="32" value="16"></label>
        <label class="lab-field"><span>Gölge (<strong id="v-sh">32</strong>px)</span><input id="l-sh" type="range" min="0" max="64" value="32"></label>
      </div>
      <pre class="lab-code-out" id="lab-css-out"></pre>
      <div class="comp-actions">
        <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="lab-inject-btn">+ CSS'e Ekle</button>
        <button type="button" class="tbtn tbtn-xs" id="lab-copy-btn">Kopyala</button>
      </div>`;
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
      const borderAlpha = Math.min(0.45, Number(alpha) + 0.12).toFixed(2);
      box.style.background = `rgba(255, 255, 255, ${alpha})`;
      box.style.backdropFilter = `blur(${blur}px)`;
      box.style.borderRadius = `${rad}px`;
      box.style.border = `1px solid rgba(255, 255, 255, ${borderAlpha})`;
      box.style.boxShadow = `0 12px ${sh}px rgba(0, 0, 0, 0.35)`;
      out.textContent = `.glass-card {\n  background: rgba(255, 255, 255, ${alpha});\n  backdrop-filter: blur(${blur}px);\n  border: 1px solid rgba(255, 255, 255, ${borderAlpha});\n  border-radius: ${rad}px;\n  box-shadow: 0 12px ${sh}px rgba(0, 0, 0, 0.35);\n}`;
    };
    body.oninput = update;
    update();
    bindActions(() => out.textContent);
  };

  const renderGradient = () => {
    body.innerHTML = `
      <div id="lab-grad-stage" class="lab-preview-stage">
        <span style="padding:7px 12px;border-radius:7px;background:rgba(10,15,20,0.65);color:#fff;font-weight:700;font-size:0.78rem;">Canlı Gradient</span>
      </div>
      <div class="lab-form">
        <label class="lab-field"><span>Başlangıç</span><input id="g-c1" type="color" value="#0284c7"></label>
        <label class="lab-field"><span>Bitiş</span><input id="g-c2" type="color" value="#10b981"></label>
        <label class="lab-field" style="grid-column:span 2;"><span>Açı (<strong id="v-ang">135</strong>°)</span><input id="g-ang" type="range" min="0" max="360" value="135"></label>
      </div>
      <pre class="lab-code-out" id="lab-css-out"></pre>
      <div class="comp-actions">
        <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="lab-inject-btn">+ CSS'e Ekle</button>
        <button type="button" class="tbtn tbtn-xs" id="lab-copy-btn">Kopyala</button>
      </div>`;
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
    body.oninput = update;
    update();
    bindActions(() => out.textContent);
  };

  const renderGrid = () => {
    body.innerHTML = `
      <div class="lab-preview-stage"><div id="lab-grid-box" class="lab-grid-preview"></div></div>
      <div class="lab-form">
        <label class="lab-field"><span>Sütun (<strong id="v-cols">3</strong>)</span><input id="gr-cols" type="range" min="1" max="6" value="3"></label>
        <label class="lab-field"><span>Gap (<strong id="v-gap">10</strong>px)</span><input id="gr-gap" type="range" min="4" max="28" value="10"></label>
      </div>
      <pre class="lab-code-out" id="lab-css-out"></pre>
      <div class="comp-actions">
        <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="lab-inject-btn">+ CSS'e Ekle</button>
        <button type="button" class="tbtn tbtn-xs" id="lab-copy-btn">Kopyala</button>
      </div>`;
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
    body.oninput = update;
    update();
    bindActions(() => out.textContent);
  };

  const renderKeyframes = () => {
    const presets = {
      float: `@keyframes hkFloat {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-10px); }\n}\n.anim-float { animation: hkFloat 2.8s ease-in-out infinite; }`,
      pulse: `@keyframes hkPulse {\n  0%, 100% { box-shadow: 0 0 0 0 rgba(34, 211, 238, 0.55); }\n  70% { box-shadow: 0 0 0 14px rgba(34, 211, 238, 0); }\n}\n.anim-pulse { animation: hkPulse 1.8s infinite; }`,
      slide: `@keyframes hkSlideUp {\n  from { opacity: 0; transform: translateY(18px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n.anim-slide { animation: hkSlideUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards; }`,
    };
    body.innerHTML = `
      <div class="lab-preview-stage">
        <style id="kf-style-live"></style>
        <div id="kf-demo" class="lab-sample-box" style="background:var(--cyan-soft);border:1px solid var(--cyan);color:var(--ink);">Canlı Animasyon</div>
      </div>
      <div class="pill-tabs">
        <button type="button" class="pill-tab is-active" data-kf="float">Süzülme (Float)</button>
        <button type="button" class="pill-tab" data-kf="pulse">Nabız (Pulse)</button>
        <button type="button" class="pill-tab" data-kf="slide">Giriş (Slide)</button>
      </div>
      <pre class="lab-code-out" id="lab-css-out"></pre>
      <div class="comp-actions">
        <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="lab-inject-btn">+ CSS'e Ekle</button>
        <button type="button" class="tbtn tbtn-xs" id="lab-copy-btn">Kopyala</button>
      </div>`;
    const styleEl = document.getElementById('kf-style-live');
    const demo = document.getElementById('kf-demo');
    const out = document.getElementById('lab-css-out');
    const applyKf = (k) => {
      body.querySelectorAll('[data-kf]').forEach((b) => b.classList.toggle('is-active', b.dataset.kf === k));
      styleEl.textContent = presets[k];
      out.textContent = presets[k];
      demo.className = 'lab-sample-box';
      void demo.offsetWidth;
      demo.classList.add(k === 'float' ? 'anim-float' : k === 'pulse' ? 'anim-pulse' : 'anim-slide');
    };
    body.querySelectorAll('[data-kf]').forEach((b) => b.addEventListener('click', () => applyKf(b.dataset.kf)));
    applyKf('float');
    bindActions(() => out.textContent);
  };

  const render = () => {
    body.oninput = null;
    tabs.forEach((t) => t.classList.toggle('is-active', t.dataset.labTab === active));
    if (active === 'glass') renderGlass();
    else if (active === 'gradient') renderGradient();
    else if (active === 'grid') renderGrid();
    else renderKeyframes();
  };

  tabs.forEach((t) =>
    t.addEventListener('click', () => {
      active = t.dataset.labTab;
      render();
    })
  );
  render();
}
