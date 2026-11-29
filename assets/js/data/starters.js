// Curated starter sandboxes for HaKING WEB Studio

export const STARTERS = [
  {
    id: 'interactive-kpi',
    name: 'Canlı KPI & Görev Panosu',
    html: `<main class="board">
  <header class="top">
    <div>
      <span class="badge">CANLI ÖNİZLEME</span>
      <h1>Ürün Metrik &amp; Görev Panosu</h1>
    </div>
    <button id="addBtn" class="btn">+ Yeni Görev Ekle</button>
  </header>

  <section class="kpis">
    <div class="card">
      <small>Tamamlanan</small>
      <strong id="doneCount">2</strong>
    </div>
    <div class="card">
      <small>Aktif Görev</small>
      <strong id="openCount">1</strong>
    </div>
    <div class="card">
      <small>Tamamlanma</small>
      <strong id="pctCount">%67</strong>
    </div>
  </section>

  <ul id="taskList" class="tasks">
    <li class="done"><button class="chk">✓</button><span>Responsive grid sistemini oluştur</span></li>
    <li class="done"><button class="chk">✓</button><span>Koyu / açık tema tokenlarını bağla</span></li>
    <li><button class="chk">○</button><span>Canlı önizlemede bu göreve tıkla ve test et</span></li>
  </ul>
</main>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  min-height: 100vh;
  padding: 28px;
  font-family: system-ui, -apple-system, sans-serif;
  background: radial-gradient(circle at top right, #0e2436, #080e14 68%);
  color: #f1f5f9;
}
.board {
  max-width: 680px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.badge {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #22d3ee;
  margin-bottom: 4px;
}
h1 { font-size: 1.5rem; letter-spacing: -0.02em; }
.btn {
  padding: 10px 16px;
  border: 0;
  border-radius: 10px;
  background: #10b981;
  color: #04131c;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease;
}
.btn:hover { transform: translateY(-1px); background: #34d399; }
.kpis {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.card {
  padding: 16px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(148, 184, 218, 0.18);
}
.card small { display: block; color: #94a3b8; font-size: 12px; }
.card strong { font-size: 1.8rem; color: #38bdf8; }
.tasks {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.tasks li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  background: rgba(15, 23, 35, 0.9);
  border: 1px solid rgba(148, 184, 218, 0.16);
  cursor: pointer;
  transition: border-color 0.15s ease;
}
.tasks li:hover { border-color: #22d3ee; }
.tasks li.done span { text-decoration: line-through; color: #64748b; }
.chk {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 1px solid #38bdf8;
  background: transparent;
  color: #38bdf8;
  font-weight: 700;
  cursor: pointer;
}
.tasks li.done .chk { background: #10b981; border-color: #10b981; color: #04131c; }
@media (max-width: 520px) {
  .kpis { grid-template-columns: 1fr; }
}`,
    js: `const list = document.getElementById('taskList');
const addBtn = document.getElementById('addBtn');
const samples = [
  'CSS Lab ile yeni cam efekti ekle',
  'Mobil 390px kırılımını test et',
  'Tek dosya .html olarak dışa aktar',
  'URL bağlantısıyla projeyi paylaş'
];
let sampleIdx = 0;

function updateStats() {
  const all = list.querySelectorAll('li').length;
  const done = list.querySelectorAll('li.done').length;
  const pct = all ? Math.round((done / all) * 100) : 0;
  document.getElementById('doneCount').textContent = done;
  document.getElementById('openCount').textContent = all - done;
  document.getElementById('pctCount').textContent = '%' + pct;
  console.log('Pano güncellendi ->', done + '/' + all, '(%' + pct + ')');
}

list.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  li.classList.toggle('done');
  li.querySelector('.chk').textContent = li.classList.contains('done') ? '✓' : '○';
  updateStats();
});

addBtn.addEventListener('click', () => {
  const text = samples[sampleIdx++ % samples.length];
  const li = document.createElement('li');
  li.innerHTML = '<button class="chk">○</button><span>' + text + '</span>';
  list.appendChild(li);
  updateStats();
});

console.info('HaKING WEB Studio hazır! Sol panelden kodu düzenleyip anında deneyebilirsin.');`,
  },
  {
    id: 'saas-pricing',
    name: 'SaaS Fiyatlandırma Kartları',
    html: `<section class="pricing">
  <div class="head">
    <h1>Şeffaf Planlar</h1>
    <label class="toggle">
      <span>Aylık</span>
      <input id="yearly" type="checkbox">
      <span>Yıllık <em>%20 İndirim</em></span>
    </label>
  </div>
  <div class="grid">
    <article class="plan">
      <h2>Başlangıç</h2>
      <p class="price" data-m="₺0" data-y="₺0">₺0</p>
      <ul><li>Sınırsız yerel proje</li><li>Canlı önizleme</li><li>.html dışa aktarma</li></ul>
      <button>Ücretsiz Başla</button>
    </article>
    <article class="plan featured">
      <span class="pill">EN POPÜLER</span>
      <h2>Stüdyo Pro</h2>
      <p class="price" data-m="₺249" data-y="₺199">₺249</p>
      <ul><li>Ekip paylaşım bağlantıları</li><li>Özel bileşen kütüphanesi</li><li>Öncelikli CI kontrolü</li></ul>
      <button class="primary">Pro'yu Seç</button>
    </article>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; background: #0c1219; color: #f8fafc; padding: 32px 20px; }
.pricing { max-width: 760px; margin: 0 auto; }
.head { text-align: center; margin-bottom: 28px; }
h1 { font-size: 2rem; margin-bottom: 12px; }
.toggle { display: inline-flex; align-items: center; gap: 10px; font-size: 14px; color: #cbd5e1; cursor: pointer; }
.toggle em { font-style: normal; background: rgba(16,185,129,0.2); color: #34d399; padding: 2px 8px; border-radius: 99px; font-size: 12px; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
.plan { padding: 26px; border-radius: 16px; background: #131c27; border: 1px solid rgba(148,184,218,0.16); display: flex; flex-direction: column; gap: 14px; position: relative; }
.plan.featured { border-color: #22d3ee; box-shadow: 0 18px 44px rgba(34,211,238,0.14); }
.pill { position: absolute; top: 14px; right: 14px; font-size: 11px; font-weight: 700; color: #04131c; background: #22d3ee; padding: 3px 9px; border-radius: 99px; }
.price { font-size: 2.3rem; font-weight: 800; color: #38bdf8; }
ul { list-style: none; display: flex; flex-direction: column; gap: 8px; color: #cbd5e1; font-size: 14px; }
ul li::before { content: '✓ '; color: #10b981; font-weight: 700; }
button { margin-top: auto; padding: 11px; border-radius: 10px; border: 1px solid rgba(148,184,218,0.28); background: transparent; color: #f8fafc; font-weight: 700; cursor: pointer; }
button.primary { background: #22d3ee; color: #04131c; border-color: #22d3ee; }`,
    js: `const yearly = document.getElementById('yearly');
yearly.addEventListener('change', () => {
  document.querySelectorAll('.price').forEach((el) => {
    el.textContent = yearly.checked ? el.dataset.y : el.dataset.m;
  });
  console.log('Fatura dönemi:', yearly.checked ? 'Yıllık (%20 indirim)' : 'Aylık');
});`,
  },
  {
    id: 'glass-hero',
    name: 'Glassmorphism Ürün Kartı',
    html: `<div class="scene">
  <article class="glass" id="tiltCard">
    <span class="chip">WEBGL · CSS 3D</span>
    <h2>Tasarım + Performans</h2>
    <p>Fareyi kartın üzerinde gezdirerek 3D perspektif eğimini ve cam ışık yansımasını anlık deneyimle.</p>
    <div class="meta"><span>60 FPS</span><span>Sıfır Kütüphane</span></div>
  </article>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { min-height: 100vh; display: grid; place-items: center; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 20%, #0e3a52, #091017 55%, #07221d); color: #f8fafc; padding: 20px; }
.glass {
  width: min(380px, 100%);
  padding: 28px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
  transition: transform 0.14s ease-out;
}
.chip { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; color: #22d3ee; }
h2 { font-size: 1.7rem; margin: 10px 0; }
p { font-size: 0.95rem; line-height: 1.6; color: #cbd5e1; margin-bottom: 18px; }
.meta { display: flex; justify-content: space-between; font-size: 12px; color: #34d399; font-weight: 700; border-top: 1px solid rgba(255,255,255,0.14); padding-top: 12px; }`,
    js: `const card = document.getElementById('tiltCard');
card.addEventListener('mousemove', (e) => {
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.transform = \`perspective(700px) rotateY(\${x * 16}deg) rotateX(\${-y * 16}deg)\`;
});
card.addEventListener('mouseleave', () => { card.style.transform = ''; });`,
  },
  {
    id: 'pomodoro-timer',
    name: 'Odaklanma Zamanlayıcı (JS)',
    html: `<main class="timer-app">
  <span class="lbl">ODAKLANMA SEANSI</span>
  <div id="clock" class="clock">25:00</div>
  <div class="controls">
    <button id="toggleBtn" class="primary">Başlat</button>
    <button id="resetBtn">Sıfırla</button>
  </div>
</main>`,
    css: `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0b1118; color: #f8fafc; font-family: system-ui, sans-serif; }
.timer-app { text-align: center; padding: 36px 44px; border-radius: 22px; background: #121b26; border: 1px solid rgba(56,189,248,0.28); }
.lbl { font-size: 12px; letter-spacing: 0.14em; color: #38bdf8; font-weight: 700; }
.clock { font-size: 4rem; font-weight: 800; font-variant-numeric: tabular-nums; margin: 12px 0 22px; }
.controls { display: flex; gap: 10px; justify-content: center; }
button { padding: 10px 20px; border-radius: 10px; border: 1px solid rgba(148,184,218,0.28); background: transparent; color: #f8fafc; font-weight: 700; cursor: pointer; }
button.primary { background: #10b981; border-color: #10b981; color: #04131c; }`,
    js: `let sec = 25 * 60;
let timer = null;
const clock = document.getElementById('clock');
const toggleBtn = document.getElementById('toggleBtn');
const render = () => {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  clock.textContent = m + ':' + s;
};
toggleBtn.addEventListener('click', () => {
  if (timer) { clearInterval(timer); timer = null; toggleBtn.textContent = 'Devam Et'; console.log('Duraklatıldı'); }
  else {
    toggleBtn.textContent = 'Duraklat';
    console.log('Zamanlayıcı başlatıldı');
    timer = setInterval(() => { if (sec > 0) { sec--; render(); } else { clearInterval(timer); timer = null; console.info('Seans tamamlandı!'); } }, 1000);
  }
});
document.getElementById('resetBtn').addEventListener('click', () => {
  clearInterval(timer); timer = null; sec = 25 * 60; toggleBtn.textContent = 'Başlat'; render();
});`,
  },
  {
    id: 'blank',
    name: 'Boş Başlangıç (Sıfırdan)',
    html: `<main class="wrap">
  <h1>Merhaba HaKING WEB Studio!</h1>
  <p>HTML, CSS ve JavaScript yazmaya hemen başla.</p>
</main>`,
    css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
  background: #0f172a;
  color: #f8fafc;
}
.wrap { text-align: center; padding: 24px; }`,
    js: `console.log('Sıfırdan çalışma hazır!');`,
  },
];
