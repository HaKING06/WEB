// 6 Multi-File Pro Starter Workspaces showcasing Tailwind, Chart.js, React 18 JSX, Three.js, GSAP & Vanilla ES Modules

export const STARTERS = [
  {
    id: 'saas-analytics',
    name: 'SaaS Analitik Panosu (Tailwind + Chart.js)',
    badge: 'Tailwind · Chart.js',
    packages: ['tailwind', 'chartjs'],
    customCdns: [],
    activeFile: 'index.html',
    files: {
      'index.html': `<div class="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-5">
  <div class="max-w-5xl mx-auto space-y-4">
    <!-- Üst Başlık & Dönem Seçici -->
    <header class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 pb-3.5">
      <div>
        <span class="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-cyan-400">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span id="apiStatusPill">Mock API bağlanıyor…</span>
        </span>
        <h1 class="text-xl md:text-2xl font-bold tracking-tight mt-0.5">Ürün Analitik &amp; Gelir Panosu</h1>
      </div>
      <div class="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800" id="rangeTabs">
        <button data-range="7d" class="range-btn px-3 py-1 text-xs font-semibold rounded-lg bg-cyan-400 text-slate-950">7 Gün</button>
        <button data-range="30d" class="range-btn px-3 py-1 text-xs font-semibold rounded-lg text-slate-300 hover:text-white">30 Gün</button>
        <button data-range="1y" class="range-btn px-3 py-1 text-xs font-semibold rounded-lg text-slate-300 hover:text-white">1 Yıl</button>
      </div>
    </header>

    <!-- KPI Kartları (3 Sütun Kompakt) -->
    <section class="grid grid-cols-3 gap-2.5" id="kpiGrid"></section>

    <!-- Canlı Chart.js Grafik Kartı -->
    <section class="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 shadow-xl">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h2 class="text-sm font-semibold">Aktif Trafik &amp; Dönüşüm Trendi</h2>
          <p class="text-[11px] text-slate-400">Dönem düğmelerine tıklayarak Chart.js grafiğini canlı güncelleyin</p>
        </div>
        <span id="chartBadge" class="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">+18.4% Haftalık</span>
      </div>
      <div class="h-44"><canvas id="revenueChart"></canvas></div>
    </section>

    <!-- Son İşlemler Tablosu -->
    <section class="rounded-2xl bg-slate-900/90 border border-slate-800 overflow-hidden">
      <div class="flex items-center justify-between px-4 py-3 border-b border-slate-800">
        <h3 class="text-xs font-semibold">Son Dağıtımlar &amp; Uç Nokta Sağlığı</h3>
        <input id="txSearch" type="search" placeholder="Servis ara..." class="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-100 focus:outline-none focus:border-cyan-400">
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/70 text-slate-400 font-mono uppercase">
            <tr><th class="px-4 py-2.5">Servis</th><th class="px-4 py-2.5">Bölge</th><th class="px-4 py-2.5">Gecikme</th><th class="px-4 py-2.5">Durum</th></tr>
          </thead>
          <tbody id="txBody" class="divide-y divide-slate-800/80"></tbody>
        </table>
      </div>
    </section>
  </div>
</div>`,
      'styles.css': `/* Özel ince dokunuşlar (Tailwind ile birlikte çalışır) */
body {
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
}
.kpi-card {
  transition: transform 160ms ease, border-color 160ms ease;
}
.kpi-card:hover {
  transform: translateY(-2px);
  border-color: rgba(34, 211, 238, 0.5);
}`,
      'data.json': `{
  "ranges": {
    "7d": {
      "badge": "+18.4% Haftalık",
      "labels": ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"],
      "visits": [1420, 1680, 1590, 2140, 2490, 2210, 2780],
      "kpis": [
        { "label": "Toplam Ziyaret", "value": "14.310", "delta": "+18.4%" },
        { "label": "Ortalama Süre", "value": "3d 42s", "delta": "+11.2%" },
        { "label": "Edge Önbellek", "value": "%98.7", "delta": "14 ms" }
      ]
    },
    "30d": {
      "badge": "+29.1% Aylık",
      "labels": ["Hft 1", "Hft 2", "Hft 3", "Hft 4"],
      "visits": [9200, 11850, 14120, 17640],
      "kpis": [
        { "label": "Toplam Ziyaret", "value": "52.810", "delta": "+29.1%" },
        { "label": "Ortalama Süre", "value": "4d 05s", "delta": "+15.0%" },
        { "label": "Edge Önbellek", "value": "%99.1", "delta": "12 ms" }
      ]
    },
    "1y": {
      "badge": "+142% Yıllık",
      "labels": ["Oca", "Mar", "May", "Tem", "Eyl", "Kas"],
      "visits": [18000, 26500, 34200, 41800, 49600, 62400],
      "kpis": [
        { "label": "Yıllık Oturum", "value": "486.200", "delta": "+142%" },
        { "label": "Aktif Ürün", "value": "15", "delta": "14 Canlı" },
        { "label": "Uptime SLA", "value": "%99.96", "delta": "Edge" }
      ]
    }
  },
  "services": [
    { "name": "haking.tr", "region": "FRA / IST", "latency": "14 ms", "status": "Aktif" },
    { "name": "ai.haking.tr", "region": "EU-Central", "latency": "48 ms", "status": "Aktif" },
    { "name": "spread.haking.tr", "region": "Workers Edge", "latency": "19 ms", "status": "Aktif" },
    { "name": "web.haking.tr", "region": "Cloudflare", "latency": "11 ms", "status": "Aktif" },
    { "name": "chat.haking.tr", "region": "Socket.IO", "latency": "32 ms", "status": "Aktif" }
  ]
}`,
      'app.js': `import data from './data.json';

const kpiGrid = document.getElementById('kpiGrid');
const chartBadge = document.getElementById('chartBadge');
const txBody = document.getElementById('txBody');
const txSearch = document.getElementById('txSearch');
let chartInstance = null;

function renderRange(key) {
  const r = data.ranges[key];
  chartBadge.textContent = r.badge;

  kpiGrid.innerHTML = r.kpis
    .map(
      (k) => \`<div class="kpi-card rounded-xl bg-slate-900/90 border border-slate-800 p-3">
        <div class="text-[11px] text-slate-400 truncate">\${k.label}</div>
        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 mt-1.5">
          <strong class="text-base sm:text-lg font-bold text-white leading-tight">\${k.value}</strong>
          <span class="text-[11px] font-mono text-emerald-400 whitespace-nowrap">\${k.delta}</span>
        </div>
      </div>\`
    )
    .join('');

  const ctx = document.getElementById('revenueChart').getContext('2d');
  if (chartInstance) chartInstance.destroy();
  chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: r.labels,
      datasets: [
        {
          label: 'Ziyaretçi',
          data: r.visits,
          borderColor: '#22d3ee',
          backgroundColor: 'rgba(34, 211, 238, 0.16)',
          fill: true,
          tension: 0.36,
          pointRadius: 4,
          pointBackgroundColor: '#10b981',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8' } },
        y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8' } },
      },
    },
  });
  console.log('Dönem güncellendi:', key, '-> son değer:', r.visits[r.visits.length - 1]);
}

function renderServices(filter = '') {
  const q = filter.toLowerCase();
  const rows = data.services.filter((s) => s.name.toLowerCase().includes(q) || s.region.toLowerCase().includes(q));
  txBody.innerHTML = rows
    .map(
      (s) => \`<tr class="hover:bg-slate-800/40">
        <td class="px-4 py-2.5 font-mono font-semibold text-cyan-300">\${s.name}</td>
        <td class="px-4 py-2.5 text-slate-300">\${s.region}</td>
        <td class="px-4 py-2.5 font-mono text-slate-300">\${s.latency}</td>
        <td class="px-4 py-2.5"><span class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-mono">● \${s.status}</span></td>
      </tr>\`
    )
    .join('');
}

document.getElementById('rangeTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-range]');
  if (!btn) return;
  document.querySelectorAll('.range-btn').forEach((b) => {
    const active = b === btn;
    b.className = active
      ? 'range-btn px-3 py-1 text-xs font-semibold rounded-lg bg-cyan-400 text-slate-950'
      : 'range-btn px-3 py-1 text-xs font-semibold rounded-lg text-slate-300 hover:text-white';
  });
  renderRange(btn.dataset.range);
});

txSearch.addEventListener('input', () => renderServices(txSearch.value));

async function syncMockTelemetry() {
  const pill = document.getElementById('apiStatusPill');
  try {
    const res = await fetch('/api/telemetry');
    const payload = await res.json();
    if (!res.ok) throw new Error('HTTP ' + res.status + (payload.error ? ' — ' + payload.error : ''));
    if (pill) {
      pill.textContent = \`Mock API 200 · \${payload.region} · \${payload.activeUsers} aktif\`;
    }
  } catch (err) {
    if (pill) {
      pill.textContent = 'API Hatası: ' + err.message;
      pill.className = 'text-amber-400';
    }
    console.warn('Mock API durum testi:', err.message);
  }
}

renderRange('7d');
renderServices();
      syncMockTelemetry();
console.info('SaaS Analitik Panosu yüklendi! Sol Mock API panelinden /api/telemetry durumunu 500 yapıp test edebilirsin.');`,
    },
  },
  {
    id: 'react-kanban',
    name: 'React 18 + JSX İnteraktif Kanban',
    badge: 'React 18 · JSX · Babel',
    packages: ['tailwind', 'react18'],
    customCdns: [],
    activeFile: 'App.jsx',
    files: {
      'index.html': `<div id="root"></div> `,
      'styles.css': `body { background: #090f16; color: #f1f5f9; font-family: system-ui, sans-serif; }`,
      'App.jsx': `const { useState } = React;

const INITIAL_TASKS = [
  { id: 1, title: 'Monaco Editor & IntelliSense kur', col: 'done', tag: 'IDE' },
  { id: 2, title: 'React 18 JSX canlı derleme ekle', col: 'done', tag: 'Babel' },
  { id: 3, title: 'DOM Öğe İnceleyici aracını test et', col: 'doing', tag: 'DevTools' },
  { id: 4, title: 'Projeyi .ZIP olarak dışa aktar', col: 'todo', tag: 'Export' },
];

const COLS = [
  { id: 'todo', label: 'Yapılacak', accent: 'text-amber-400' },
  { id: 'doing', label: 'Devam Eden', accent: 'text-cyan-400' },
  { id: 'done', label: 'Tamamlandı', accent: 'text-emerald-400' },
];

function KanbanApp() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [draft, setDraft] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const item = { id: Date.now(), title: draft.trim(), col: 'todo', tag: 'Yeni' };
    setTasks([item, ...tasks]);
    setDraft('');
    console.log('Görev eklendi:', item.title);
  };

  const moveTask = (id, dir) => {
    const order = ['todo', 'doing', 'done'];
    setTasks(
      tasks.map((t) => {
        if (t.id !== id) return t;
        const idx = order.indexOf(t.col) + dir;
        const nextCol = order[Math.min(order.length - 1, Math.max(0, idx))];
        return { ...t, col: nextCol };
      })
    );
  };

  return (
    <div className="min-h-screen p-5 md:p-6 max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">REACT 18 · CANLI JSX SANDBOX</span>
          <h1 className="text-2xl font-bold mt-1">Sprint Kanban Panosu</h1>
        </div>
        <form onSubmit={addTask} className="flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Yeni görev yaz..."
            className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm focus:outline-none focus:border-cyan-400"
          />
          <button className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400">
            + Ekle
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {COLS.map((c) => {
          const items = tasks.filter((t) => t.col === c.id);
          return (
            <div key={c.id} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className={'text-sm font-bold ' + c.accent}>{c.label}</h2>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">{items.length}</span>
              </div>
              {items.map((t) => (
                <div key={t.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-medium">{t.title}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300">{t.tag}</span>
                  </div>
                  <div className="flex gap-1.5">
                    {c.id !== 'todo' && (
                      <button onClick={() => moveTask(t.id, -1)} className="text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700">← Geri</button>
                    )}
                    {c.id !== 'done' && (
                      <button onClick={() => moveTask(t.id, 1)} className="text-xs px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30">İleri →</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<KanbanApp />);
console.info('React 18 JSX bileşeni tarayıcıda canlı derlendi!'); `,
    },
  },
  {
    id: 'threejs-3d',
    name: 'Three.js 3D Etkileşimli Sahne',
    badge: 'Three.js · WebGL',
    packages: ['threejs'],
    customCdns: [],
    activeFile: 'app.js',
    files: {
      'index.html': `<div id="canvasHost"></div>
  <div class="hud">
    <span class="badge">THREE.JS · WEBGL</span>
    <h1>3D Geometrik Sahne</h1>
    <p>Fareyi sahne üzerinde hareket ettirerek kamerayı kontrol et.</p>
    <label>Dönüş Hızı <input id="speed" type="range" min="0" max="4" step="0.2" value="1.2"></label>
    <button id="wireBtn">Tel Kafes (Wireframe)</button>
  </div>`,
      'styles.css': `* { box-sizing: border-box; margin: 0; padding: 0; }
body { overflow: hidden; background: #070d14; font-family: system-ui, sans-serif; color: #f1f5f9; }
#canvasHost { position: fixed; inset: 0; }
.hud {
  position: fixed; left: 20px; bottom: 20px; width: 270px;
  padding: 18px; border-radius: 16px;
  background: rgba(10, 17, 26, 0.78); backdrop-filter: blur(12px);
  border: 1px solid rgba(34, 211, 238, 0.32);
  display: flex; flex-direction: column; gap: 10px;
}
.badge { font: 700 11px monospace; letter-spacing: 0.12em; color: #22d3ee; }
h1 { font-size: 1.15rem; }
p { font-size: 12px; color: #94a3b8; line-height: 1.5; }
label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; }
input[type="range"] { accent-color: #22d3ee; }
button {
  padding: 9px; border: 0; border-radius: 9px; background: #10b981;
  color: #04131c; font-weight: 700; cursor: pointer;
} `,
      'app.js': `const host = document.getElementById('canvasHost');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 5.2;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
host.appendChild(renderer.domElement);

const geo = new THREE.TorusKnotGeometry(1.3, 0.42, 160, 28);
const mat = new THREE.MeshStandardMaterial({
  color: 0x0ea5e9,
  metalness: 0.65,
  roughness: 0.22,
  emissive: 0x072636,
});
const mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);

const l1 = new THREE.PointLight(0x22d3ee, 35, 25);
l1.position.set(4, 4, 5);
const l2 = new THREE.PointLight(0x10b981, 30, 25);
l2.position.set(-4, -3, 4);
scene.add(l1, l2, new THREE.AmbientLight(0xffffff, 0.6));

let speed = 1.2;
let mx = 0;
let my = 0;
document.getElementById('speed').addEventListener('input', (e) => {
  speed = Number(e.target.value);
});
document.getElementById('wireBtn').addEventListener('click', () => {
  mat.wireframe = !mat.wireframe;
  console.log('Wireframe:', mat.wireframe);
});
window.addEventListener('mousemove', (e) => {
  mx = (e.clientX / window.innerWidth - 0.5) * 2;
  my = (e.clientY / window.innerHeight - 0.5) * 2;
});
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function tick() {
  requestAnimationFrame(tick);
  mesh.rotation.x += 0.006 * speed;
  mesh.rotation.y += 0.01 * speed;
  camera.position.x += (mx * 1.4 - camera.position.x) * 0.05;
  camera.position.y += (-my * 1.1 - camera.position.y) * 0.05;
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}
tick();
console.info('Three.js WebGL sahnesi 60 FPS aktif!'); `,
    },
  },
  {
    id: 'gsap-landing',
    name: 'GSAP 3 Animasyonlu Ürün Vitrini',
    badge: 'Tailwind · GSAP 3',
    packages: ['tailwind', 'gsap'],
    customCdns: [],
    activeFile: 'index.html',
    files: {
      'index.html': `<div class="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
  <div class="max-w-3xl w-full space-y-6">
    <div class="hero-item inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
      GSAP 3 · KOREOGRAFİLİ GİRİŞ
    </div>
    <h1 class="hero-item text-4xl md:text-5xl font-bold tracking-tight leading-tight">
      Hızlı prototiple, <span class="text-cyan-400">canlı test et</span>, tek tıkla yayınla.
    </h1>
    <p class="hero-item text-slate-400 text-base max-w-xl">
      GSAP 3 zaman çizelgesiyle akıcı 60 FPS hareketli arayüzler tasarlayın. Aşağıdaki düğmeyle animasyonu istediğiniz zaman yeniden oynatın.
    </p>
    <div class="hero-item flex gap-3">
      <button id="replayBtn" class="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400">↻ Animasyonu Tekrarla</button>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
      <div class="feat-card p-5 rounded-2xl bg-slate-900 border border-slate-800"><strong class="text-cyan-400 font-mono text-sm">01 / MONACO</strong><p class="text-xs text-slate-400 mt-2">VS Code sözdizimi ve otomatik tamamlama.</p></div>
      <div class="feat-card p-5 rounded-2xl bg-slate-900 border border-slate-800"><strong class="text-emerald-400 font-mono text-sm">02 / PRETTIER</strong><p class="text-xs text-slate-400 mt-2">Tek tıkla AST tabanlı temiz kod biçimlendirme.</p></div>
      <div class="feat-card p-5 rounded-2xl bg-slate-900 border border-slate-800"><strong class="text-amber-400 font-mono text-sm">03 / ZIP EXPORT</strong><p class="text-xs text-slate-400 mt-2">Çok dosyalı gerçek proje arşivi çıktısı.</p></div>
    </div>
  </div>
</div> `,
      'styles.css': `body { font-family: system-ui, sans-serif; } `,
      'app.js': `function playIntro() {
  const tl = gsap.timeline();
  tl.fromTo('.hero-item', { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.55, ease: 'power3.out' })
    .fromTo('.feat-card', { y: 28, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.5, ease: 'back.out(1.4)' }, '-=0.25');
  console.log('GSAP zaman çizelgesi oynatıldı');
}

document.getElementById('replayBtn').addEventListener('click', playIntro);
playIntro(); `,
    },
  },
  {
    id: 'vanilla-multifile',
    name: 'Çok Dosyalı Saf HTML/CSS/ES Modül',
    badge: 'Vanilla ES6 · Zero CDN',
    packages: [],
    customCdns: [],
    activeFile: 'index.html',
    files: {
      'index.html': `<main class="app">
  <span class="tag">SIFIR KÜTÜPHANE · ES MODÜL</span>
  <h1>Anlık Kur &amp; Komisyon Hesaplayıcı</h1>
  <div class="grid">
    <label>Tutar ($)<input id="amt" type="number" value="120" min="1"></label>
    <label>Komisyon (%)<input id="fee" type="number" value="15" min="0" max="50"></label>
  </div>
  <div id="result" class="result"></div>
</main> `,
      'styles.css': `* { box-sizing: border-box; margin: 0; padding: 0; }
body { min-height: 100vh; display: grid; place-items: center; background: #0b121a; color: #f1f5f9; font-family: system-ui, sans-serif; padding: 20px; }
.app { width: min(460px, 100%); padding: 28px; border-radius: 18px; background: #111b27; border: 1px solid rgba(56, 189, 248, 0.28); display: flex; flex-direction: column; gap: 16px; }
.tag { font: 700 11px monospace; color: #22d3ee; letter-spacing: 0.1em; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #cbd5e1; }
input { padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(148, 184, 218, 0.28); background: #0a1017; color: #fff; font-size: 15px; }
.result { padding: 16px; border-radius: 12px; background: rgba(16, 185, 129, 0.14); border: 1px solid rgba(16, 185, 129, 0.38); font-size: 15px; line-height: 1.6; } `,
      'utils.js': `export function computeNet(amount, feePct) {
  const cut = (amount * feePct) / 100;
  return { cut: cut.toFixed(2), net: (amount - cut).toFixed(2) };
} `,
      'app.js': `import { computeNet } from './utils.js';

const amt = document.getElementById('amt');
const fee = document.getElementById('fee');
const res = document.getElementById('result');

const update = () => {
  const { cut, net } = computeNet(Number(amt.value) || 0, Number(fee.value) || 0);
  res.innerHTML = \`Kesinti: <strong>$\${cut}</strong><br>Net Kalan: <strong style="color:#34d399;font-size:1.3em">$\${net}</strong>\`;
  console.log('utils.js modülü hesapladı -> Net:', net);
};

amt.addEventListener('input', update);
fee.addEventListener('input', update);
update();`,
    },
  },
{
  id: 'blank',
    name: 'Boş Proje (Sıfırdan Başla)',
      badge: 'Boş',
        packages: [],
          customCdns: [],
            activeFile: 'index.html',
              files: {
    'index.html': `<main class="center">
  <h1>Merhaba HaKING WEB Studio!</h1>
  <p>Sol dosya ağacından yeni dosya ekle veya paket yöneticisinden Tailwind / React etkinleştir.</p>
</main>`,
      'styles.css': `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0c1219; color: #f8fafc; font-family: system-ui, sans-serif; }
.center { text-align: center; padding: 24px; }`,
        'app.js': `console.log('Boş proje hazır!');`,
    },
},
];
