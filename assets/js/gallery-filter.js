document.addEventListener('DOMContentLoaded', () => {
  const btns = [...document.querySelectorAll('[data-tpl-filter]')];
  const cards = [...document.querySelectorAll('#gallery-grid [data-cat]')];
  btns.forEach((b) => {
    b.addEventListener('click', () => {
      const f = b.dataset.tplFilter;
      btns.forEach((x) => x.classList.toggle('is-active', x === b));
      cards.forEach((c) => {
        c.hidden = f !== 'all' && c.dataset.cat !== f;
      });
    });
  });
});
