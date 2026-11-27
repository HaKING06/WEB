import { SITE_META } from '../data/projects.js';

// Non-blocking GitHub profile & repository freshness sync (never blocks initial render!)
export function initGitHubSync() {
  const btn = document.getElementById('gh-sync-btn');
  const statusEl = document.getElementById('gh-sync-status');
  const avatarEl = document.getElementById('gh-avatar');
  const reposStat = document.getElementById('gh-stat-repos');
  const followersStat = document.getElementById('gh-stat-followers');

  const sync = async (isManual = false) => {
    if (btn) btn.disabled = true;
    if (statusEl && isManual) statusEl.textContent = 'GitHub API üzerinden canlı veriler alınıyor…';
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${SITE_META.handle}`),
        fetch(`https://api.github.com/users/${SITE_META.handle}/repos?per_page=100&sort=pushed`),
      ]);
      if (!userRes.ok) throw new Error(`HTTP ${userRes.status}`);
      const user = await userRes.json();
      if (avatarEl && user.avatar_url) avatarEl.src = user.avatar_url;
      if (reposStat && typeof user.public_repos === 'number') reposStat.textContent = String(user.public_repos);
      if (followersStat && typeof user.followers === 'number') followersStat.textContent = String(user.followers);

      let matched = 0;
      if (reposRes.ok) {
        const repos = await reposRes.json();
        const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
        document.querySelectorAll('[data-repo-date]').forEach((el) => {
          const r = byName.get(el.dataset.repoDate.toLowerCase());
          if (r && r.pushed_at) {
            el.textContent = r.pushed_at.slice(0, 10);
            matched += 1;
          }
        });
      }
      if (statusEl) {
        statusEl.textContent = `GitHub API senkronize edildi (${matched} proje tarihi güncellendi).`;
        statusEl.style.color = 'var(--live)';
      }
    } catch {
      if (statusEl && isManual) {
        statusEl.textContent = 'GitHub API oran sınırına ulaşıldı; gömülü güncel veriler gösteriliyor.';
        statusEl.style.color = 'var(--gold)';
      }
    } finally {
      if (btn) btn.disabled = false;
    }
  };

  btn?.addEventListener('click', () => sync(true));
}
