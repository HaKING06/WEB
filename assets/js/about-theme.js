// Shared light/dark theme toggle + clipboard email copy for TUVAL editorial & SEO pages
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
    } catch { }
    sync();
  });

  document.querySelectorAll('[data-copy-email]').forEach((el) => {
    el.addEventListener('click', async () => {
      const addr = el.getAttribute('data-copy-email') || 'web@haking.tr';
      const orig = el.textContent;
      try {
        await navigator.clipboard.writeText(addr);
        el.textContent = '✓ Kopyalandı (' + addr + ')';
      } catch {
        const ta = document.createElement('textarea');
        ta.value = addr;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        el.textContent = '✓ Kopyalandı';
      }
      setTimeout(() => {
        el.textContent = orig;
      }, 2200);
    });
  });
});
