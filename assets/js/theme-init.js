(function () {
  try {
    if (localStorage.getItem('haking_web_studio_theme_v4') === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  } catch (e) {}
})();
