const THEME_KEY = 'haking_web_studio_theme_v3';

export function initTheme() {
  const html = document.documentElement;
  const btn = document.querySelector('[data-theme-toggle]');
  const icon = document.querySelector('[data-theme-icon]');
  const meta = document.querySelector('meta[name="theme-color"]');

  const apply = (mode) => {
    html.setAttribute('data-theme', mode);
    if (meta) meta.setAttribute('content', mode === 'light' ? '#eef3f8' : '#0a0f14');
    if (btn) {
      btn.setAttribute('aria-pressed', String(mode === 'light'));
      btn.title = mode === 'light' ? 'Koyu IDE temasına geç' : 'Açık IDE temasına geç';
    }
    if (icon) icon.textContent = mode === 'light' ? '☾' : '☀';
  };

  const saved = localStorage.getItem(THEME_KEY);
  apply(saved === 'light' ? 'light' : 'dark');

  btn?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, next);
    apply(next);
  });
}
