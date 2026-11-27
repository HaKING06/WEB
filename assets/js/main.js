import { PROJECTS } from './data/projects.js';
import { initTheme } from './modules/theme.js';
import { initCatalog } from './modules/catalog.js';
import { initCommandPalette } from './modules/command.js';
import { initGitHubSync } from './modules/github-sync.js';
import { initTelemetry } from './modules/telemetry.js';
import { initContact } from './modules/contact.js';

function initHeroStage() {
  const stage = document.querySelector('[data-hero-stage]');
  const tabsWrap = document.getElementById('stage-tabs');
  if (!stage || !tabsWrap) return;

  const imgEl = stage.querySelector('[data-stage-img]');
  const urlEl = stage.querySelector('[data-stage-url]');
  const statusEl = stage.querySelector('[data-stage-status]');
  const catEl = stage.querySelector('[data-stage-cat]');
  const verEl = stage.querySelector('[data-stage-ver]');
  const titleEl = stage.querySelector('[data-stage-title]');
  const descEl = stage.querySelector('[data-stage-desc]');
  const liveBtn = stage.querySelector('[data-stage-live]');
  const detailBtn = stage.querySelector('[data-stage-detail]');

  const spotlightItems = [
    {
      id: 'web-hub',
      tab: 'HaKING WEB',
      poster: 'assets/images/brand/poster-web.webp',
      url: 'web.haking.tr · v2.0 mimari vitrin',
      status: '14 Servis Aktif',
      category: 'AÇIK KAYNAK PORTFOLYO',
      version: 'v2.0',
      title: 'HaKING WEB Ekosistemi',
      desc: '15 public GitHub ürünü, sıfır bağımlılıklı modüler ES6 arayüz ve canlı servis başlatıcı.',
      liveUrl: '#projeler',
      liveLabel: '15 Projeyi Keşfet ↓',
      ext: false,
      detailHref: 'https://haking.tr/',
      detailLabel: 'haking.tr ↗',
    },
    ...PROJECTS.filter((p) => p.spotlight).map((p) => ({
      id: p.id,
      tab: p.name.replace(' Universe', ''),
      poster: p.poster,
      url: p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''),
      status: 'Canlı · 200 OK',
      category: p.category,
      version: p.version,
      title: p.name,
      desc: p.tagline,
      liveUrl: p.liveUrl,
      liveLabel: 'Canlı Siteye Git ↗',
      ext: true,
      detailId: p.id,
      detailLabel: 'Mimari Detay',
    })),
  ];

  tabsWrap.innerHTML = spotlightItems
    .map(
      (it, idx) =>
        `<button type="button" class="stage-tab${idx === 0 ? ' is-active' : ''}" data-spot-idx="${idx}">${it.tab}</button>`
    )
    .join('');

  const select = (idx) => {
    const item = spotlightItems[idx] || spotlightItems[0];
    tabsWrap.querySelectorAll('.stage-tab').forEach((b, i) => b.classList.toggle('is-active', i === idx));

    if (imgEl) {
      imgEl.classList.add('is-swapping');
      setTimeout(() => {
        imgEl.src = item.poster;
        imgEl.alt = `${item.title} vitrin görseli`;
        imgEl.classList.remove('is-swapping');
      }, 90);
    }
    if (urlEl) urlEl.textContent = item.url;
    if (statusEl) statusEl.textContent = item.status;
    if (catEl) catEl.textContent = item.category;
    if (verEl) verEl.textContent = item.version;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;

    if (liveBtn) {
      liveBtn.href = item.liveUrl;
      liveBtn.textContent = item.liveLabel;
      if (item.ext) {
        liveBtn.target = '_blank';
        liveBtn.rel = 'noopener noreferrer';
      } else {
        liveBtn.removeAttribute('target');
        liveBtn.removeAttribute('rel');
      }
    }

    if (detailBtn) {
      if (item.detailId) {
        detailBtn.dataset.openProject = item.detailId;
        detailBtn.removeAttribute('href');
        detailBtn.textContent = item.detailLabel;
      } else {
        delete detailBtn.dataset.openProject;
        detailBtn.href = item.detailHref;
        detailBtn.target = '_blank';
        detailBtn.rel = 'noopener noreferrer';
        detailBtn.textContent = item.detailLabel;
      }
    }
  };

  tabsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-spot-idx]');
    if (btn) select(Number(btn.dataset.spotIdx));
  });
}

function initNavAndScroll() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-links');
  const bar = document.getElementById('scroll-progress');

  const setOpen = (open) => {
    if (!menu || !toggle) return;
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle?.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
  menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));

  // Ambient cursor light (passive, respects reduced-motion)
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener(
      'pointermove',
      (e) => {
        document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
        document.documentElement.style.setProperty('--my', `${e.clientY}px`);
      },
      { passive: true }
    );
  }

  // Scroll progress + active section nav highlight
  const sections = [...document.querySelectorAll('main section[id]')];
  const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];

  const onScroll = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (bar) bar.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;

    let current = sections[0]?.id || '';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 140) current = sec.id;
    }
    navAnchors.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${current}`));
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavAndScroll();
  initHeroStage();
  const catalog = initCatalog();
  initCommandPalette(catalog?.openModal);
  initGitHubSync();
  initTelemetry();
  initContact();
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
});
