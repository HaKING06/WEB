// Curated external frameworks & CDN libraries + live cdnjs search support

export const CURATED_PACKAGES = [
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    version: 'v3 CDN',
    category: 'CSS',
    desc: 'Utility-first modern CSS framework — sınıfları anında tarayıcıda derler.',
    scripts: ['https://cdn.tailwindcss.com'],
    styles: [],
  },
  {
    id: 'react18',
    name: 'React 18 + ReactDOM',
    version: '18.3.1',
    category: 'Framework',
    desc: 'Bileşen tabanlı UI kütüphanesi (.jsx dosyaları Babel ile otomatik derlenir).',
    scripts: [
      'https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js',
      'https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js',
    ],
    styles: [],
    needsBabel: true,
  },
  {
    id: 'chartjs',
    name: 'Chart.js',
    version: '4.4.7',
    category: 'Veri & Grafik',
    desc: 'Etkileşimli çizgi, sütun, pasta ve radar grafikleri için Canvas motoru.',
    scripts: ['https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js'],
    styles: [],
  },
  {
    id: 'threejs',
    name: 'Three.js',
    version: '0.160.0',
    category: '3D & WebGL',
    desc: 'Tarayıcı içi 3D sahneler, PBR materyaller ve WebGL animasyon kütüphanesi.',
    scripts: ['https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'],
    styles: [],
  },
  {
    id: 'gsap',
    name: 'GSAP 3',
    version: '3.12.5',
    category: 'Animasyon',
    desc: 'Endüstri standardı akıcı 60 FPS zaman çizelgesi ve mikro-etkileşim motoru.',
    scripts: ['https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js'],
    styles: [],
  },
  {
    id: 'lucide',
    name: 'Lucide Icons',
    version: '0.469.0',
    category: 'İkon',
    desc: '1.500+ keskin, özelleştirilebilir açık kaynak SVG arayüz ikonu.',
    scripts: ['https://cdn.jsdelivr.net/npm/lucide@0.469.0/dist/umd/lucide.min.js'],
    styles: [],
  },
  {
    id: 'alpinejs',
    name: 'Alpine.js',
    version: '3.14.8',
    category: 'Framework',
    desc: 'HTML içinde doğrudan reaktif x-data / x-on sözdizimi sunan hafif framework.',
    scripts: ['https://cdn.jsdelivr.net/npm/alpinejs@3.14.8/dist/cdn.min.js'],
    styles: [],
  },
  {
    id: 'bootstrap5',
    name: 'Bootstrap 5',
    version: '5.3.3',
    category: 'CSS',
    desc: 'Hazır grid, bileşen ve responsive yardımcı sınıflarıyla klasik CSS seti.',
    styles: ['https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css'],
    scripts: ['https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js'],
  },
  {
    id: 'animatecss',
    name: 'Animate.css',
    version: '4.1.1',
    category: 'Animasyon',
    desc: 'Tek CSS sınıfıyla eklenen hazır giriş/vurgulama animasyonları.',
    styles: ['https://cdn.jsdelivr.net/npm/animate.css@4.1.1/animate.min.css'],
    scripts: [],
  },
  {
    id: 'confetti',
    name: 'Canvas Confetti',
    version: '1.9.3',
    category: 'Etkileşim',
    desc: 'Kutlama ve etkileşimli geri bildirimler için yüksek performanslı konfeti efekti.',
    scripts: ['https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js'],
    styles: [],
  },
];

export async function searchCdnjs(query) {
  const q = encodeURIComponent(String(query || '').trim());
  if (!q) return [];
  const res = await fetch(`https://api.cdnjs.com/libraries?search=${q}&fields=version,description,latest&limit=8`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return (data.results || []).map((lib) => ({
    name: lib.name,
    version: lib.version || '',
    desc: lib.description || 'cdnjs paketi',
    url: lib.latest || '',
    isCss: String(lib.latest || '').endsWith('.css'),
  }));
}
