// Virtual In-Browser Mock REST API Server Panel (Zero-Backend fetch/XHR Simulator!)

export const DEFAULT_MOCK_ROUTES = [
  {
    id: 'mock_telemetry',
    enabled: true,
    method: 'GET',
    path: '/api/telemetry',
    status: 200,
    delayMs: 140,
    chaos: false,
    body: JSON.stringify(
      {
        region: 'eu-central-ist',
        uptime: '99.98%',
        activeUsers: 1428,
        edgeLatencyMs: 11,
        status: 'healthy',
      },
      null,
      2
    ),
  },
  {
    id: 'mock_users',
    enabled: true,
    method: 'GET',
    path: '/api/users',
    status: 200,
    delayMs: 260,
    chaos: false,
    body: JSON.stringify(
      [
        { id: 1, name: 'Halit Güneş', role: 'Lead Engineer', active: true },
        { id: 2, name: 'Selin Kaya', role: 'UI Architect', active: true },
        { id: 3, name: 'Kerem Arslan', role: 'Frontend QA', active: false },
      ],
      null,
      2
    ),
  },
];

export function initMockApiPanel({ getRoutes, onChange, showToast }) {
  const listEl = document.getElementById('mock-api-list');
  const addBtn = document.getElementById('mock-add-btn');
  if (!listEl) return { render: () => {} };

  const render = () => {
    const routes = getRoutes();
    if (!routes.length) {
      listEl.innerHTML =
        '<small style="color:var(--ink-muted);">Henüz sanal API uç noktası yok. Yukarıdan yeni endpoint ekleyin.</small>';
      return;
    }

    listEl.innerHTML = routes
      .map(
        (r, i) => `
      <div class="mock-card${r.enabled ? '' : ' is-off'}" data-mock-i="${i}">
        <div class="mock-card-top">
          <div style="display:flex;align-items:center;gap:6px;flex:1;min-width:0;">
            <input type="checkbox" data-mock-field="enabled" ${r.enabled ? 'checked' : ''} title="Aktif/Pasif">
            <select class="zoom-select" data-mock-field="method">
              ${['GET', 'POST', 'PUT', 'DELETE', 'ALL']
                .map((m) => `<option value="${m}"${r.method === m ? ' selected' : ''}>${m}</option>`)
                .join('')}
            </select>
            <input class="panel-search" style="height:26px;font-family:var(--font-mono);font-size:0.74rem;" data-mock-field="path" value="${r.path}" placeholder="/api/ornegin">
          </div>
          <button type="button" class="mini-icon-btn" data-mock-del="${i}" title="Sil">✕</button>
        </div>
        <div class="mock-controls">
          <label>Durum
            <select class="zoom-select" data-mock-field="status">
              ${[200, 201, 400, 401, 404, 429, 500, 503]
                .map((st) => `<option value="${st}"${Number(r.status) === st ? ' selected' : ''}>${st}</option>`)
                .join('')}
            </select>
          </label>
          <label>Gecikme (<b data-delay-lbl="${i}">${r.delayMs}</b>ms)
            <input type="range" min="0" max="2000" step="50" value="${r.delayMs}" data-mock-field="delayMs">
          </label>
          <label class="auto-toggle" title="Rastgele %35 ihtimalle 503 hatası döndür">
            <input type="checkbox" data-mock-field="chaos" ${r.chaos ? 'checked' : ''}> Kaos
          </label>
        </div>
        <textarea class="mock-body" rows="4" spellcheck="false" data-mock-field="body">${r.body}</textarea>
        <div class="comp-actions">
          <button type="button" class="tbtn tbtn-xs" data-mock-copy="${i}">fetch() Kopyala</button>
          <button type="button" class="tbtn tbtn-cyan tbtn-xs" data-mock-apply="${i}">Uygula &amp; Yenile</button>
        </div>
      </div>`
      )
      .join('');
  };

  addBtn?.addEventListener('click', () => {
    const routes = getRoutes();
    routes.unshift({
      id: `mock_${Date.now()}`,
      enabled: true,
      method: 'GET',
      path: `/api/data-${routes.length + 1}`,
      status: 200,
      delayMs: 250,
      chaos: false,
      body: '{\n  "ok": true,\n  "message": "HaKING Sanal Mock API yanıtı"\n}',
    });
    render();
    onChange(true);
    showToast('Yeni sanal API uç noktası eklendi ✓');
  });

  listEl.addEventListener('input', (e) => {
    const card = e.target.closest('[data-mock-i]');
    const field = e.target.dataset.mockField;
    if (!card || !field) return;
    const idx = Number(card.dataset.mockI);
    const r = getRoutes()[idx];
    if (!r) return;
    if (field === 'enabled' || field === 'chaos') r[field] = e.target.checked;
    else if (field === 'status' || field === 'delayMs') {
      r[field] = Number(e.target.value);
      const lbl = card.querySelector(`[data-delay-lbl="${idx}"]`);
      if (lbl && field === 'delayMs') lbl.textContent = String(r.delayMs);
    } else {
      r[field] = e.target.value;
    }
    onChange(false);
  });

  listEl.addEventListener('change', (e) => {
    const field = e.target.dataset.mockField;
    if (field === 'enabled' || field === 'status' || field === 'method' || field === 'chaos') {
      onChange(true);
    }
  });

  listEl.addEventListener('click', async (e) => {
    const del = e.target.closest('[data-mock-del]');
    if (del) {
      getRoutes().splice(Number(del.dataset.mockDel), 1);
      render();
      onChange(true);
      showToast('Mock API uç noktası silindi');
      return;
    }
    const copy = e.target.closest('[data-mock-copy]');
    if (copy) {
      const r = getRoutes()[Number(copy.dataset.mockCopy)];
      if (!r) return;
      const snippet = `const res = await fetch('${r.path}', { method: '${r.method === 'ALL' ? 'GET' : r.method}' });\nconst data = await res.json();\nconsole.log('${r.path}', res.status, data);`;
      try {
        await navigator.clipboard.writeText(snippet);
        showToast(`${r.path} için fetch() kodu kopyalandı ✓`);
      } catch {}
      return;
    }
    const apply = e.target.closest('[data-mock-apply]');
    if (apply) {
      onChange(true);
      showToast('Mock API kuralları canlı önizlemeye uygulandı ⚡');
    }
  });

  render();
  return { render };
}
