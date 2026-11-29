// Live Sandboxed Preview Runner (v5.0):
// Single Viewport + 3-Device Sync Matrix ("Polypane Mode"),
// 4-Tab DevTools (Console REPL, Network Inspector, Visual DOM Inspector, WCAG 2.1 Audit),
// Vision Simulator, Layout X-Ray, Visual Live Edit & Dual-Monitor BroadcastChannel Hot-Reload!

import { buildPreviewDocument } from './bundler.js';

  const LIVE_CHANNEL_NAME = 'haking_web_studio_live_v5';

    function rgbStrToHex(str) {
      const m = String(str || '').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!m) return '#0f172a';
      return (
        '#' +
        [+m[1], +m[2], +m[3]]
          .map((n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0'))
          .join('')
      );
    }

    export function createRunner({
      iframe,
      matrixFrames = {},
      consoleLogs,
      consoleBadge,
      networkLogs,
      networkBadge,
      runTimeEl,
      inspectorBody,
      auditBody,
      onLog,
      onTokens,
      onTextEdited,
      onCommitCssRule,
    }) {
      let runSeq = 0;
      let logCount = 0;
      let errCount = 0;
      let netCount = 0;
      let filterLevel = 'all';
      let lastStart = 0;
      let inspectActive = false;
      let visualEditActive = false;
      let matrixMode = false;
      let visionMode = 'normal';
      let xrayActive = false;
      let lastStateStats = { sizeKb: 0, pkgCount: 0, fileCount: 0 };
      let lastCompiledHtml = '';
      let lastProjectName = 'HaKING WEB Studio';

      const liveChannel = 'BroadcastChannel' in window ? new BroadcastChannel(LIVE_CHANNEL_NAME) : null;
      if (liveChannel) {
        liveChannel.onmessage = (ev) => {
          if (ev.data?.type === 'hello' && lastCompiledHtml) {
            liveChannel.postMessage({ type: 'render', title: lastProjectName, html: lastCompiledHtml });
          }
        };
      }

      const activeIframes = () => {
        if (matrixMode) return Object.values(matrixFrames).filter(Boolean);
        return iframe ? [iframe] : [];
      };

        const broadcastCmd = (cmd) => {
          activeIframes().forEach((fr) => {
            try {
              fr.contentWindow?.postMessage(cmd, '*');
            } catch { }
          });
        };

      const updateBadge = () => {
        if (!consoleBadge) return;
        consoleBadge.textContent = String(logCount);
        consoleBadge.classList.toggle('has-error', errCount > 0);
      };

      const updateNetBadge = () => {
        if (!networkBadge) return;
        networkBadge.textContent = String(netCount);
      };

  const applyFilter = () => {
    if (!consoleLogs) return;
    consoleLogs.querySelectorAll('.log-row').forEach((row) => {
      row.hidden = filterLevel !== 'all' && row.dataset.lvl !== filterLevel;
    });
  };

  const appendLog = (level, text) => {
    if (!consoleLogs) return;
    const row = document.createElement('div');
    row.className = `log-row log-${level}`;
    row.dataset.lvl = level === 'repl' ? 'info' : level;
    const ts = document.createElement('span');
    ts.className = 'log-ts';
    ts.textContent = new Date().toTimeString().slice(0, 8);
    const msg = document.createElement('span');
    msg.textContent = text;
    row.append(ts, msg);
    consoleLogs.appendChild(row);
    applyFilter();
    consoleLogs.scrollTop = consoleLogs.scrollHeight;

    logCount += 1;
    if (level === 'error') errCount += 1;
    updateBadge();
    onLog?.(level);
  };

  const appendNetwork = (d) => {
    if (!networkLogs) return;
    const empty = networkLogs.querySelector('.net-empty');
    if (empty) empty.remove();

    const row = document.createElement('details');
    row.className = 'net-row';
    const statusCls = d.ok ? 'net-ok' : 'net-err';
    const srcTag = d.isMock
      ? `<span class="net-tag net-mock"> ${ d.chaosFail ? 'CHAOS 503' : 'MOCK API' }</span> `
      : '<span class="net-tag">LIVE</span>';
    const sizeLabel = d.size >= 1024 ? `${ (d.size / 1024).toFixed(1) } KB` : `${ d.size } B`;

    row.innerHTML = `
      <summary class="net-summary">
        <span class="net-method">${d.method}</span>
        <span class="net-status ${statusCls}">${d.status || 'ERR'}</span>
        ${srcTag}
        <span class="net-url" title="${d.url}">${d.url}</span>
        <span class="net-meta">${d.ms} ms · ${sizeLabel}</span>
      </summary>
      <pre class="net-preview">${String(d.responsePreview || '(boş yanıt)').replace(/</g, '&lt;')}</pre>
    `;
    networkLogs.appendChild(row);
    networkLogs.scrollTop = networkLogs.scrollHeight;

    netCount += 1;
    updateNetBadge();
  };

  const clearConsole = () => {
    if (consoleLogs) consoleLogs.innerHTML = '';
    logCount = 0;
    errCount = 0;
    updateBadge();
  };

  const clearNetwork = () => {
    if (networkLogs) {
      networkLogs.innerHTML =
        '<div class="net-empty" style="color:var(--ink-muted);padding:8px 2px;">Henüz ağ isteği yok. Kodunuzda <code>fetch(\'/api/telemetry\')</code> çağrıldığında istekler burada canlı görünür.</div>';
    }
    netCount = 0;
    updateNetBadge();
  };

  const renderInspector = (d) => {
    if (!inspectorBody) return;
    const sel = d.selector || `${ d.tag }${ d.id ? '#' + d.id : '' } `;
    const fgHex = rgbStrToHex(d.color);
    const bgHex = rgbStrToHex(d.bg);

    inspectorBody.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="color:var(--cyan);font-weight:700;">&lt;${sel}&gt;</div>
        <button type="button" class="tbtn tbtn-cyan tbtn-xs" id="insp-commit-css">+ CSS'e Yaz (styles.css)</button>
      </div>
      <div class="insp-grid">
        <div class="insp-box"><small>BOYUT (BOX)</small><strong>${d.width} × ${d.height} px</strong></div>
        <div class="insp-box"><small>DISPLAY</small><strong>${d.display}</strong></div>
        <div class="insp-box"><small>PADDING / MARGIN</small><strong>${d.padding} / ${d.margin}</strong></div>
        <div class="insp-box"><small>TİPOGRAFİ</small><strong>${d.font}</strong></div>
        <div class="insp-box"><small>METİN RENGİ</small><strong><span class="swatch-dot" style="background:${d.color}"></span>${d.color}</strong></div>
        <div class="insp-box"><small>ARKA PLAN</small><strong><span class="swatch-dot" style="background:${d.bg}"></span>${d.bg}</strong></div>
      </div>
      <div class="insp-live-bar">
        <label><span>Yazı (<b id="iv-fs">${d.fontSizePx}</b>px)</span><input id="il-fs" type="range" min="10" max="56" value="${d.fontSizePx}"></label>
        <label><span>Padding (<b id="iv-pad">${d.paddingPx}</b>px)</span><input id="il-pad" type="range" min="0" max="48" value="${d.paddingPx}"></label>
        <label><span>Köşe (<b id="iv-rad">${d.radiusPx}</b>px)</span><input id="il-rad" type="range" min="0" max="40" value="${d.radiusPx}"></label>
        <label><span>Metin</span><input id="il-fg" type="color" value="${fgHex}"></label>
        <label><span>Zemin</span><input id="il-bg" type="color" value="${bgHex}"></label>
      </div>
      <pre class="lab-code-out" style="margin:0;">${d.html.replace(/</g, '&lt;')}</pre>
  `;

  const touched = {};
  const sendLive = () => {
    const fs = document.getElementById('il-fs').value;
    const pad = document.getElementById('il-pad').value;
    const rad = document.getElementById('il-rad').value;
    document.getElementById('iv-fs').textContent = fs;
    document.getElementById('iv-pad').textContent = pad;
    document.getElementById('iv-rad').textContent = rad;
    broadcastCmd({ __studioCmd: 'applyLiveStyle', styles: touched });
  };

  document.getElementById('il-fs')?.addEventListener('input', (e) => {
    touched.fontSize = `${e.target.value}px`;
    sendLive();
  });
  document.getElementById('il-pad')?.addEventListener('input', (e) => {
    touched.padding = `${e.target.value}px`;
    sendLive();
  });
  document.getElementById('il-rad')?.addEventListener('input', (e) => {
    touched.borderRadius = `${e.target.value}px`;
    sendLive();
  });
  document.getElementById('il-fg')?.addEventListener('input', (e) => {
    touched.color = e.target.value;
    sendLive();
  });
  document.getElementById('il-bg')?.addEventListener('input', (e) => {
    touched.backgroundColor = e.target.value;
    sendLive();
  });

  document.getElementById('insp-commit-css')?.addEventListener('click', () => {
    const entries = Object.entries(touched);
    if (!entries.length) {
      onCommitCssRule?.(`${sel} {\n  /* Canlı stil değişikliği yapmak için kaydırıcıları oynatın */\n}`, false);
      return;
    }
    const cssProps = entries
      .map(([k, v]) => `  ${k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}: ${v};`)
      .join('\n');
    onCommitCssRule?.(`${sel} {\n${cssProps}\n}`, true);
  });
};

const renderAudit = (d, ms) => {
  if (!auditBody) return;
  const okAlt = d.imgsNoAlt === 0;
  const okBtn = d.emptyBtns === 0;
  const okH1 = d.h1Count >= 1;
  const totalWcag = (d.wcagPass || 0) + (d.wcagFail || 0);
  const wcagPct = totalWcag ? Math.round((d.wcagPass / totalWcag) * 100) : 100;
  const okWcag = (d.wcagFail || 0) === 0;

  const issuesHtml =
    d.wcagIssues && d.wcagIssues.length
      ? `<div class="wcag-issues">
            <div style="font-size:0.68rem;color:var(--warn);font-weight:700;margin-bottom:4px;">WCAG AA Kontrast Uyarıları (&lt; 4.5:1):</div>
            ${d.wcagIssues
        .map(
          (i) =>
            `<div class="wcag-row"><code>${i.tag}</code> <span>"${i.text}"</span> <span class="swatch-dot" style="background:${i.fg}"></span>/<span class="swatch-dot" style="background:${i.bg}"></span> <b>${i.ratio}:1</b></div>`
        )
        .join('')}
          </div>`
      : '';

  auditBody.innerHTML = `
      <div class="insp-grid">
        <div class="insp-box"><small>YÜKLEME SÜRESİ</small><strong style="color:var(--run);">⚡ ${ms} ms</strong></div>
        <div class="insp-box"><small>DOM DÜĞÜMÜ</small><strong>${d.domNodes} eleman</strong></div>
        <div class="insp-box"><small>WCAG 2.1 KONTRAST</small><strong style="color:${okWcag ? 'var(--run)' : 'var(--warn)'};">${wcagPct}% (${d.wcagPass || 0}/${totalWcag})</strong></div>
        <div class="insp-box"><small>KAYNAK &amp; CDN</small><strong>${lastStateStats.sizeKb} KB · ${lastStateStats.pkgCount} CDN</strong></div>
      </div>
      <div class="insp-grid">
        <div class="insp-box"><small>GÖRSEL ALT ETİKETİ</small><strong style="color:${okAlt ? 'var(--run)' : 'var(--warn)'};">${okAlt ? '✓ Sorun yok' : `${d.imgsNoAlt} eksik alt`}</strong></div>
        <div class="insp-box"><small>DÜĞME ERİŞİLEBİLİRLİĞİ</small><strong style="color:${okBtn ? 'var(--run)' : 'var(--warn)'};">${okBtn ? '✓ Tüm düğmeler etiketli' : `${d.emptyBtns} etiketsiz`}</strong></div>
        <div class="insp-box"><small>H1 BAŞLIK HİYERARŞİSİ</small><strong style="color:${okH1 ? 'var(--run)' : 'var(--warn)'};">${okH1 ? `✓ ${d.h1Count} adet H1` : 'H1 önerilir'}</strong></div>
      </div>
      ${issuesHtml}
    `;
  };

    window.addEventListener('message', (ev) => {
      const d = ev.data;
      if (!d || d.__hakingStudio !== true || d.runId !== runSeq) return;

      if (d.type === 'syncScroll' && matrixMode) {
        Object.entries(matrixFrames).forEach(([paneKey, fr]) => {
          if (paneKey !== d.paneId && fr?.contentWindow) {
            fr.contentWindow.postMessage({ __studioCmd: 'scrollToRatio', ratio: d.ratio }, '*');
          }
        });
        return;
      }
      if (d.type === 'ready') {
        const ms = Math.max(1, Math.round(performance.now() - lastStart));
        if (runTimeEl) runTimeEl.textContent = `⚡ ${ms} ms`;
        renderAudit(d, ms);
        if (d.tokens) onTokens?.(d.tokens);
        if (inspectActive) broadcastCmd({ __studioCmd: 'inspect', enabled: true });
        if (visualEditActive) broadcastCmd({ __studioCmd: 'visualEdit', enabled: true });
        if (xrayActive) broadcastCmd({ __studioCmd: 'xray', enabled: true });
        return;
      }
      if (d.type === 'tokens' && d.tokens) {
        onTokens?.(d.tokens);
        return;
      }
      if (d.type === 'clear') {
        clearConsole();
        return;
      }
      if (d.type === 'log') {
        appendLog(d.level || 'info', d.text || '');
        return;
      }
      if (d.type === 'network') {
        appendNetwork(d);
        return;
      }
      if (d.type === 'inspected') {
        renderInspector(d);
        return;
      }
      if (d.type === 'textEdited') {
        onTextEdited?.(d);
      }
    });

    return {
      run(projectState) {
        runSeq += 1;
        clearConsole();
        clearNetwork();
        lastStart = performance.now();
        lastProjectName = projectState.name || 'HaKING WEB Studio';
        const totalChars = Object.values(projectState.files).reduce((a, b) => a + b.length, 0);
        lastStateStats = {
          sizeKb: (totalChars / 1024).toFixed(1),
          pkgCount: (projectState.packages?.length || 0) + (projectState.customCdns?.length || 0),
          fileCount: Object.keys(projectState.files).length,
        };

        const baseOpts = {
          files: projectState.files,
          packages: projectState.packages,
          customCdns: projectState.customCdns,
          mockRoutes: projectState.mockRoutes || [],
          runId: runSeq,
          includeBridge: true,
        };

        const replaceFrameDoc = (fr, docHtml) => {
          if (!fr || !fr.parentNode) return fr;
          const fresh = fr.cloneNode(false);
          fresh.srcdoc = docHtml;
          fr.replaceWith(fresh);
          return fresh;
        };

        if (matrixMode) {
          Object.entries(matrixFrames).forEach(([paneKey, fr]) => {
            if (fr) matrixFrames[paneKey] = replaceFrameDoc(fr, buildPreviewDocument({ ...baseOpts, paneId: paneKey }));
          });
        } else if (iframe) {
          iframe = replaceFrameDoc(iframe, buildPreviewDocument({ ...baseOpts, paneId: 'main' }));
        }

        // Broadcast hot-reload to any Dual-Monitor Live Tab!
        lastCompiledHtml = buildPreviewDocument({
          files: projectState.files,
          packages: projectState.packages,
          customCdns: projectState.customCdns,
          mockRoutes: projectState.mockRoutes || [],
          runId: 0,
          paneId: 'live',
          includeBridge: true,
        });
        liveChannel?.postMessage({ type: 'render', title: lastProjectName, html: lastCompiledHtml });
      },
      setMatrixMode(enabled) {
        matrixMode = Boolean(enabled);
      },
      evalRepl(expr) {
        appendLog('info', `> ${expr}`);
        const target = matrixMode ? matrixFrames['matrix-desktop'] : iframe;
        target?.contentWindow?.postMessage({ __studioCmd: 'eval', code: expr }, '*');
      },
      setInspectMode(enabled) {
        inspectActive = Boolean(enabled);
        if (inspectActive) visualEditActive = false;
        broadcastCmd({ __studioCmd: 'inspect', enabled: inspectActive });
      },
      setVisualEditMode(enabled) {
        visualEditActive = Boolean(enabled);
        if (visualEditActive) inspectActive = false;
        broadcastCmd({ __studioCmd: 'visualEdit', enabled: visualEditActive });
      },
      setVisionMode(mode) {
        visionMode = mode || 'normal';
        const map = {
          normal: '',
          blur: 'blur(1.8px) contrast(0.92)',
          achromatopsia: 'grayscale(100%)',
          protanopia: 'url(#__hk_vis_protanopia)',
          deuteranopia: 'url(#__hk_vis_deuteranopia)',
          tritanopia: 'url(#__hk_vis_tritanopia)',
        };
        if (map[visionMode]?.startsWith('url(') && !document.getElementById('__hk_vision_defs')) {
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.id = '__hk_vision_defs';
          svg.setAttribute('aria-hidden', 'true');
          svg.style.cssText = 'position:fixed;width:0;height:0;pointer-events:none;';
          svg.innerHTML = `<defs>
            <filter id="__hk_vis_protanopia"><feColorMatrix type="matrix" values="0.567,0.433,0,0,0 0.558,0.442,0,0,0 0,0.242,0.758,0,0 0,0,0,1,0"/></filter>
            <filter id="__hk_vis_deuteranopia"><feColorMatrix type="matrix" values="0.625,0.375,0,0,0 0.7,0.3,0,0,0 0,0.3,0.7,0,0 0,0,0,1,0"/></filter>
            <filter id="__hk_vis_tritanopia"><feColorMatrix type="matrix" values="0.95,0.05,0,0,0 0,0.433,0.567,0,0 0,0.475,0.525,0,0 0,0,0,1,0"/></filter>
          </defs>`;
          document.body.appendChild(svg);
        }
        const f = map[visionMode] ?? '';
        [iframe?.parentElement, document.querySelector('.matrix-grid')].filter(Boolean).forEach((el) => {
          el.style.filter = f;
        });
      },
      setXrayMode(enabled) {
        xrayActive = Boolean(enabled);
        broadcastCmd({ __studioCmd: 'xray', enabled: xrayActive });
      },
      requestTokens() {
        const target = matrixMode ? matrixFrames['matrix-desktop'] : iframe;
        target?.contentWindow?.postMessage({ __studioCmd: 'extractTokens' }, '*');
      },
      setFilter(lvl) {
        filterLevel = lvl;
        applyFilter();
      },
      getLatestStandaloneHtml(projectState) {
        return buildPreviewDocument({
          files: projectState.files,
          packages: projectState.packages,
          customCdns: projectState.customCdns,
          mockRoutes: projectState.mockRoutes || [],
          runId: 0,
          includeBridge: false,
        });
      },
      clearConsole,
      clearNetwork,
      appendLog,
    };
  }
