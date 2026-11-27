import { PROJECTS, SITE_META } from '../data/projects.js';

const trLower = (s) => String(s || '').toLocaleLowerCase('tr-TR').trim();

export function initCommandPalette(openProjectModal) {
  const modal = document.getElementById('cmd-modal');
  const input = document.getElementById('cmd-input');
  const listEl = document.getElementById('cmd-results');
  if (!modal || !input || !listEl) return;

  const entries = [
    { title: 'haking.tr — Ana Yazılım Stüdyosu & Teknoloji Yayını', desc: '64 sayfalık yayın, 33 haber/rehber ve 5 online araç', url: SITE_META.hubUrl, badge: 'Ana Site', ext: true },
    { title: 'HaKING AI (ai.haking.tr)', desc: 'Türkçe çoklu model AI asistanı ve Prompt Modu', url: SITE_META.aiUrl, badge: 'Canlı AI', ext: true },
    { title: 'GitHub Profili — github.com/HaKING06', desc: 'Tüm açık kaynak depolar ve katkı rehberi', url: SITE_META.githubUrl, badge: 'GitHub', ext: true },
    ...PROJECTS.map((p) => ({
      title: `${p.name} (${p.version})`,
      desc: p.tagline,
      url: p.liveUrl || p.repoUrl,
      projectId: p.id,
      badge: p.liveUrl ? 'Canlı ↗' : 'GitHub',
      ext: true,
      tags: `${p.category} ${p.language} ${p.stack.join(' ')}`,
    })),
  ];

  let activeIdx = 0;

  const render = () => {
    const q = trLower(input.value);
    const matches = !q
      ? entries.slice(0, 10)
      : entries.filter((it) => trLower(`${it.title} ${it.desc} ${it.tags || ''}`).includes(q)).slice(0, 12);

    activeIdx = 0;
    if (!matches.length) {
      listEl.innerHTML = '<div style="padding:18px;text-align:center;color:var(--ink-muted);font-size:0.88rem;">Eşleşen proje veya bağlantı bulunamadı.</div>';
      return;
    }

    listEl.innerHTML = matches
      .map(
        (m, idx) => `<a class="cmd-item${idx === 0 ? ' is-selected' : ''}" href="${m.url}" target="_blank" rel="noopener noreferrer" data-cmd-idx="${idx}">
          <span><strong>${m.title}</strong><small>${m.desc}</small></span>
          <span class="tag">${m.badge}</span>
        </a>`
      )
      .join('');
  };

  const open = () => {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    input.value = '';
    render();
    setTimeout(() => input.focus(), 20);
  };

  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-cmd]').forEach((b) => b.addEventListener('click', open));
  document.querySelectorAll('[data-close-cmd]').forEach((b) => b.addEventListener('click', close));
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  input.addEventListener('input', render);

  input.addEventListener('keydown', (e) => {
    const items = [...listEl.querySelectorAll('.cmd-item')];
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIdx = (activeIdx + 1) % items.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIdx = (activeIdx - 1 + items.length) % items.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      items[activeIdx]?.click();
      close();
      return;
    } else {
      return;
    }
    items.forEach((el, i) => el.classList.toggle('is-selected', i === activeIdx));
    items[activeIdx]?.scrollIntoView({ block: 'nearest' });
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      modal.hidden ? open() : close();
    } else if (e.key === 'Escape' && !modal.hidden) {
      close();
    }
  });

  void openProjectModal;
}
