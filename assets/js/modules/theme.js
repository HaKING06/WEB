const THEME_KEY = 'haking_web_studio_theme_v4';

  export function initTheme(onThemeChange) {
    const html = document.documentElement;
    const btn = document.querySelector('[data-theme-toggle]');
    const meta = document.querySelector('meta[name="theme-color"]');

    const apply = (mode) => {
      html.setAttribute('data-theme', mode);
      if (meta) meta.setAttribute('content', mode === 'light' ? '#efede6' : '#141413');
      if (btn) {
        btn.setAttribute('aria-pressed', String(mode === 'light'));
        btn.title = mode === 'light' ? 'Koyu grafit temaya geç' : 'Açık kâğıt temasına geç';
      }
      onThemeChange?.(mode);
    };

    const saved = localStorage.getItem(THEME_KEY);
    const initial = saved === 'light' ? 'light' : 'dark';
    apply(initial);

    btn?.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      localStorage.setItem(THEME_KEY, next);
      apply(next);
    });

    return {
      getCurrent: () => (html.getAttribute('data-theme') === 'light' ? 'light' : 'dark'),
      toggle: () => btn?.click(),
    };
  }
