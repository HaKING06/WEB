import { PROJECTS, CATEGORIES } from '../data/projects.js';

const trLower = (s) => String(s || '').toLocaleLowerCase('tr-TR').trim();

export function initCatalog() {
  const grid = document.getElementById('projects-grid');
  const filterBar = document.getElementById('filter-pills');
  const searchInput = document.getElementById('catalog-search');
  const sortSelect = document.getElementById('catalog-sort');
  const countEl = document.getElementById('catalog-count');
  const emptyEl = document.getElementById('catalog-empty');
  const viewBtns = [...document.querySelectorAll('[data-view-mode]')];

  if (!grid || !filterBar) return;

  let activeCategory = 'all';
  let sortMode = 'featured';
  let query = '';
  let viewMode = 'grid';

  // Render category filter pills
  filterBar.innerHTML = CATEGORIES.map(
    (c, idx) =>
      `<button type="button" class="filter-pill${idx === 0 ? ' is-active' : ''}" data-cat="${c.id}">${c.label}</button>`
  ).join('');

  const getFiltered = () => {
    const q = trLower(query);
    const list = PROJECTS.filter((p) => {
      const catOk = activeCategory === 'all' || p.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      const hay = trLower(`${p.name} ${p.tagline} ${p.language} ${p.category} ${p.stack.join(' ')} ${p.repoName}`);
      return hay.includes(q);
    });

    if (sortMode === 'recent') {
      return [...list].sort((a, b) => b.updated.localeCompare(a.updated));
    }
    if (sortMode === 'alpha') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, 'tr-TR'));
    }
    return [...list].sort((a, b) => a.featuredRank - b.featuredRank);
  };

  const renderCard = (p) => {
    const liveBtn = p.liveUrl
      ? `<a class="btn btn-accent btn-sm" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">Canlı Siteye Git ↗</a>`
      : `<a class="btn btn-accent btn-sm" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub'da Aç ↗</a>`;

    return `<article class="project-card" data-project-id="${p.id}">
      <a class="project-thumb" href="${p.liveUrl || p.repoUrl}" target="_blank" rel="noopener noreferrer" aria-label="${p.name} canlı önizleme">
        <img src="${p.poster}" alt="${p.name} proje afişi" width="1200" height="675" loading="lazy">
        <span class="project-ver">${p.version}</span>
      </a>
      <div class="project-body">
        <div class="project-top">
          <span class="tag">${p.category}</span>
          <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);" data-repo-date="${p.repoName}">${p.updated}</span>
        </div>
        <h3>${p.name}</h3>
        <p>${p.tagline}</p>
        <div class="chips">${p.stack.slice(0, 3).map((s) => `<span class="chip">${s}</span>`).join('')}</div>
        <div class="project-foot">
          ${liveBtn}
          <button type="button" class="btn btn-secondary btn-sm" data-open-project="${p.id}">Mimari &amp; Detay</button>
          <a class="mono" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" style="margin-left:auto;font-size:0.76rem;color:var(--ink-muted);text-decoration:none;">GitHub ↗</a>
        </div>
      </div>
    </article>`;
  };

  const render = () => {
    const items = getFiltered();
    grid.classList.toggle('is-list', viewMode === 'list');
    grid.innerHTML = items.map(renderCard).join('');
    if (countEl) countEl.textContent = `${items.length} / ${PROJECTS.length} açık kaynak proje`;
    if (emptyEl) emptyEl.hidden = items.length > 0;
  };

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    filterBar.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
    render();
  });

  searchInput?.addEventListener('input', () => {
    query = searchInput.value;
    render();
  });

  sortSelect?.addEventListener('change', () => {
    sortMode = sortSelect.value;
    render();
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      viewMode = btn.dataset.viewMode;
      viewBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      render();
    });
  });

  // Inspector Modal
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  const openModal = (id) => {
    const p = PROJECTS.find((item) => item.id === id);
    if (!p || !modal || !modalBody || !modalTitle) return;
    modalTitle.textContent = `${p.name} · ${p.version}`;
    modalBody.innerHTML = `
      <img class="modal-poster" src="${p.poster}" alt="${p.name} afişi" width="1200" height="675">
      <div class="actions" style="margin-bottom:14px;">
        <span class="tag tag-accent">${p.category}</span>
        <span class="tag tag-gold">${p.language}</span>
        <span class="tag tag-live">${p.liveUrl ? 'Canlı Servis Aktif' : 'Masaüstü Açık Kaynak'}</span>
      </div>
      <p style="font-size:0.98rem;color:var(--ink);">${p.summary}</p>
      <h4 style="margin-top:16px;font-family:var(--font-mono);font-size:0.78rem;letter-spacing:0.08em;text-transform:uppercase;color:var(--gold);">Öne Çıkan Mimari Özellikler</h4>
      <ul class="modal-list">${p.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
      <div class="chips" style="margin-bottom:20px;">${p.stack.map((s) => `<span class="chip">${s}</span>`).join('')}</div>
      <div class="actions">
        ${p.liveUrl ? `<a class="btn btn-accent" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">Canlı Siteye Git ↗</a>` : ''}
        ${p.secondaryUrl ? `<a class="btn btn-secondary" href="${p.secondaryUrl}" target="_blank" rel="noopener noreferrer">${p.secondaryLabel}</a>` : ''}
        <a class="btn btn-secondary" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub Deposu ↗</a>
        <a class="btn btn-secondary" href="${p.hubDocUrl}" target="_blank" rel="noopener noreferrer">haking.tr İncelemesi ↗</a>
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger) {
      openModal(trigger.dataset.openProject);
      return;
    }
    if (e.target.closest('[data-close-project-modal]') || e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  render();
  return { openModal };
}
