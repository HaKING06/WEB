// Shared light/dark theme toggle for TUVAL editorial & SEO landing pages
document.addEventListener('DOMContentLoaded', () => {
  const key = 'haking_web_studio_theme_v4';
  const btn = document.getElementById('about-theme-btn');
  const sync = () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (btn) btn.textContent = isLight ? 'Koyu Tema' : 'Açık Tema';
  };
  sync();
  btn?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(key, next);
    } catch {}
    sync();
  });
});
