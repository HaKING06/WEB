const STORAGE_KEY = 'haking_web_theme_v2';

export function initTheme() {
  const html = document.documentElement;
  const toggleBtn = document.querySelector('[data-theme-toggle]');
  const iconEl = document.querySelector('[data-theme-icon]');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const apply = (theme) => {
    html.setAttribute('data-theme', theme);
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f5f2ea' : '#0b0d0f');
    }
    if (toggleBtn) {
      const isLight = theme === 'light';
      toggleBtn.setAttribute('aria-pressed', String(isLight));
      toggleBtn.setAttribute('aria-label', isLight ? 'Koyu obsidyen temasına geç' : 'Açık fildişi temasına geç');
    }
    if (iconEl) {
      iconEl.textContent = theme === 'light' ? '☾' : '☀';
    }
  };

  const saved = localStorage.getItem(STORAGE_KEY);
  apply(saved === 'light' ? 'light' : 'dark');

  toggleBtn?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    localStorage.setItem(STORAGE_KEY, next);
    apply(next);
  });
}
