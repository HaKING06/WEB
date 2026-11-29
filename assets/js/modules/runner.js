// Live Sandboxed Preview Runner + 3-Tab DevTools Bridge (Console REPL, DOM Inspector, Audit Metrics)

  import { buildPreviewDocument } from './bundler.js';

  export function createRunner({ iframe, consoleLogs, consoleBadge, runTimeEl, inspectorBody, auditBody, onLog }) {
    let runSeq = 0;
    let logCount = 0;
    let errCount = 0;
    let filterLevel = 'all';
    let lastStart = 0;
    let inspectActive = false;
    let lastStateStats = { sizeKb: 0, pkgCount: 0, fileCount: 0 };

    const updateBadge = () => {
      if (!consoleBadge) return;
      consoleBadge.textContent = String(logCount);
      consoleBadge.classList.toggle('has-error', errCount > 0);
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

      const clearConsole = () => {
        if (consoleLogs) consoleLogs.innerHTML = '';
        logCount = 0;
        errCount = 0;
        updateBadge();
      };

      const renderInspector = (d) => {
        if (!inspectorBody) return;
        const sel = `${d.tag}${d.id ? '#' + d.id : ''}${d.classes ? '.' + d.classes.split(/\s+/).slice(0, 3).join('.') : ''}`;
        inspectorBody.innerHTML = `
      <div style="color:var(--cyan);font-weight:700;">&lt;${sel}&gt;</div>
      <div class="insp-grid">
        <div class="insp-box"><small>BOYUT (BOX)</small><strong>${d.width} × ${d.height} px</strong></div>
        <div class="insp-box"><small>DISPLAY</small><strong>${d.display}</strong></div>
        <div class="insp-box"><small>PADDING / MARGIN</small><strong>${d.padding} / ${d.margin}</strong></div>
        <div class="insp-box"><small>TİPOGRAFİ</small><strong>${d.font}</strong></div>
        <div class="insp-box"><small>METİN RENGİ</small><strong><span class="swatch-dot" style="background:${d.color}"></span>${d.color}</strong></div>
        <div class="insp-box"><small>ARKA PLAN</small><strong><span class="swatch-dot" style="background:${d.bg}"></span>${d.bg}</strong></div>
      </div>
      <pre class="lab-code-out" style="margin:0;">${d.html.replace(/</g, '&lt;')}</pre>
    `;
      };

      const renderAudit = (d, ms) => {
        if (!auditBody) return;
        const okAlt = d.imgsNoAlt === 0;
        const okBtn = d.emptyBtns === 0;
        const okH1 = d.h1Count >= 1;
        auditBody.innerHTML = `
      <div class="insp-grid">
        <div class="insp-box"><small>YÜKLEME SÜRESİ</small><strong style="color:var(--run);">⚡ ${ms} ms</strong></div>
        <div class="insp-box"><small>DOM DÜĞÜMÜ</small><strong>${d.domNodes} eleman</strong></div>
        <div class="insp-box"><small>KAYNAK BOYUTU</small><strong>${lastStateStats.sizeKb} KB (${lastStateStats.fileCount} dosya)</strong></div>
        <div class="insp-box"><small>HARİCİ PAKET</small><strong>${lastStateStats.pkgCount} aktif CDN</strong></div>
      </div>
      <div class="insp-grid">
        <div class="insp-box"><small>GÖRSEL ALT ETİKETİ</small><strong style="color:${okAlt ? 'var(--run)' : 'var(--warn)'};">${okAlt ? '✓ Sorun yok' : `${d.imgsNoAlt} eksik alt`}</strong></div>
        <div class="insp-box"><small>DÜĞME ERİŞİLEBİLİRLİĞİ</small><strong style="color:${okBtn ? 'var(--run)' : 'var(--warn)'};">${okBtn ? '✓ Tüm düğmeler etiketli' : `${d.emptyBtns} etiketsiz`}</strong></div>
        <div class="insp-box"><small>H1 BAŞLIK HİYERARŞİSİ</small><strong style="color:${okH1 ? 'var(--run)' : 'var(--warn)'};">${okH1 ? `✓ ${d.h1Count} adet H1` : 'H1 önerilir'}</strong></div>
      </div>
    `;
      };

      window.addEventListener('message', (ev) => {
        const d = ev.data;
        if (!d || d.__hakingStudio !== true || d.runId !== runSeq) return;
        if (d.type === 'ready') {
          const ms = Math.max(1, Math.round(performance.now() - lastStart));
          if (runTimeEl) runTimeEl.textContent = `⚡ ${ms} ms`;
          renderAudit(d, ms);
          if (inspectActive) {
            iframe.contentWindow?.postMessage({ __studioCmd: 'inspect', enabled: true }, '*');
          }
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
        if (d.type === 'inspected') {
          renderInspector(d);
        }
      });

        return {
          run(projectState) {
            runSeq += 1;
            clearConsole();
            lastStart = performance.now();
            const totalChars = Object.values(projectState.files).reduce((a, b) => a + b.length, 0);
            lastStateStats = {
              sizeKb: (totalChars / 1024).toFixed(1),
              pkgCount: (projectState.packages?.length || 0) + (projectState.customCdns?.length || 0),
              fileCount: Object.keys(projectState.files).length,
            };
            iframe.srcdoc = buildPreviewDocument({
              files: projectState.files,
              packages: projectState.packages,
              customCdns: projectState.customCdns,
              runId: runSeq,
              includeBridge: true,
            });
          },
          evalRepl(expr) {
            appendLog('info', `> ${expr}`);
            iframe.contentWindow?.postMessage({ __studioCmd: 'eval', code: expr }, '*');
          },
          setInspectMode(enabled) {
            inspectActive = Boolean(enabled);
            iframe.contentWindow?.postMessage({ __studioCmd: 'inspect', enabled: inspectActive }, '*');
          },
          setFilter(lvl) {
            filterLevel = lvl;
            applyFilter();
          },
          clearConsole,
          appendLog,
        };
      }
