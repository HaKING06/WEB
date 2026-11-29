import { UI_COMPONENTS, COMPONENT_CATS } from '../data/components.js';

const trLower = (s) => String(s || '').toLocaleLowerCase('tr-TR').trim();

export function initLibrary({ onInsert, showToast }) {
  const listEl = document.getElementById('lib-list');
  const catsEl = document.getElementById('lib-cats');
  const searchEl = document.getElementById('lib-search');
  if (!listEl || !catsEl) return;

  let activeCat = 'all';

  catsEl.innerHTML = COMPONENT_CATS.map(
    (c, idx) => `<button type="button" class="pill-tab${idx === 0 ? ' is-active' : ''}" data-lib-cat="${c.id}">${c.label}</button>`
  ).join('');

  const render = () => {
    const q = trLower(searchEl?.value || '');
    const items = UI_COMPONENTS.filter((c) => {
      const okCat = activeCat === 'all' || c.category === activeCat;
      const okQ = !q || trLower(`${c.name} ${c.desc} ${c.category}`).includes(q);
      return okCat && okQ;
    });

    if (!items.length) {
      listEl.innerHTML = '<p style="text-align:center;color:var(--ink-muted);padding:20px;">Eşleşen UI bileşeni bulunamadı.</p>';
      return;
    }

    listEl.innerHTML = items
      .map(
        (c) => `<div class="comp-card">
          <div class="comp-card-top">
            <strong>${c.name}</strong>
            <span class="comp-tag">${c.category}</span>
          </div>
          <p>${c.desc}</p>
          <div class="comp-actions">
            <button type="button" class="tbtn tbtn-cyan" data-insert-comp="${c.id}">+ Editöre Ekle</button>
            <button type="button" class="tbtn" data-copy-comp="${c.id}">Kodu Kopyala</button>
          </div>
        </div>`
      )
      .join('');
  };

  catsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lib-cat]');
    if (!b) return;
    activeCat = b.dataset.libCat;
    catsEl.querySelectorAll('.pill-tab').forEach((x) => x.classList.toggle('is-active', x === b));
    render();
  });

  searchEl?.addEventListener('input', render);

  listEl.addEventListener('click', async (e) => {
    const ins = e.target.closest('[data-insert-comp]');
    if (ins) {
      const comp = UI_COMPONENTS.find((x) => x.id === ins.dataset.insertComp);
      if (comp) onInsert(comp);
      return;
    }
    const cpy = e.target.closest('[data-copy-comp]');
    if (cpy) {
      const comp = UI_COMPONENTS.find((x) => x.id === cpy.dataset.copyComp);
      if (comp) {
        const bundle = `<!-- ${comp.name} -->\n${comp.html}\n\n<style>\n${comp.css}\n</style>${comp.js ? `\n\n<script>\n${comp.js}\n<\/script>` : ''}`;
        try {
          await navigator.clipboard.writeText(bundle);
          showToast(`${comp.name} kodu kopyalandı ✓`);
        } catch {}
      }
    }
  });

  render();
}
