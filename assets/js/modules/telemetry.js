import { PROJECTS, SITE_META } from '../data/projects.js';

export function initTelemetry() {
  const container = document.getElementById('telemetry-grid');
  const btn = document.getElementById('telemetry-run-btn');
  const summary = document.getElementById('telemetry-summary');
  if (!container) return;

  const endpoints = [
    { name: 'haking.tr (Ana Yayın)', url: SITE_META.hubUrl, host: 'haking.tr' },
    ...PROJECTS.filter((p) => Boolean(p.liveUrl)).map((p) => ({
      name: p.name,
      url: p.liveUrl,
      host: p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''),
    })),
  ];

  container.innerHTML = endpoints
    .map(
      (ep) => `<a class="telemetry-node" href="${ep.url}" target="_blank" rel="noopener noreferrer" data-ping-url="${ep.url}">
        <div>
          <strong>${ep.name}</strong>
          <small>${ep.host}</small>
        </div>
        <span class="telemetry-rtt" data-rtt>Hazır</span>
      </a>`
    )
    .join('');

  btn?.addEventListener('click', async () => {
    btn.disabled = true;
    const nodes = [...container.querySelectorAll('[data-ping-url]')];
    let ok = 0;
    if (summary) summary.textContent = `${nodes.length} canlı uç nokta tarayıcınızdan paralel test ediliyor…`;

    await Promise.all(
      nodes.map(async (node) => {
        const out = node.querySelector('[data-rtt]');
        if (out) {
          out.textContent = '…';
          out.style.color = 'var(--gold)';
        }
        const t0 = performance.now();
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 7000);
        try {
          await fetch(node.dataset.pingUrl, { mode: 'no-cors', cache: 'no-store', signal: ctrl.signal });
          const ms = Math.max(1, Math.round(performance.now() - t0));
          ok += 1;
          if (out) {
            out.textContent = `● ${ms} ms`;
            out.style.color = 'var(--live)';
          }
        } catch {
          if (out) {
            out.textContent = '✕ Engel';
            out.style.color = 'var(--accent)';
          }
        } finally {
          clearTimeout(timer);
        }
      })
    );

    if (summary) {
      summary.textContent = `Doğrulama tamamlandı: ${ok}/${nodes.length} aktif *.haking.tr servisi yanıt verdi.`;
    }
    btn.disabled = false;
  });
}
