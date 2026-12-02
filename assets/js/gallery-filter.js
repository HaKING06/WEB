document.addEventListener('DOMContentLoaded', () => {
  const btns = [...document.querySelectorAll('[data-tpl-filter]')];
  const cards = [...document.querySelectorAll('#gallery-grid [data-cat]')];
  const search = document.getElementById('gallery-search');
  let activeFilter = 'all';

  const applyFilter = () => {
    const q = String(search?.value || '').toLocaleLowerCase('tr-TR').trim();
    cards.forEach((c) => {
      const cats = String(c.dataset.cat || '').split(/\s+/);
      const catOk = activeFilter === 'all' || cats.includes(activeFilter);
      const textOk = !q || (c.textContent || '').toLocaleLowerCase('tr-TR').includes(q);
      c.hidden = !(catOk && textOk);
    });
  };

  btns.forEach((b) => {
    b.addEventListener('click', () => {
      activeFilter = b.dataset.tplFilter || 'all';
      btns.forEach((x) => x.classList.toggle('is-active', x === b));
      applyFilter();
    });
  });

  search?.addEventListener('input', applyFilter);
});
