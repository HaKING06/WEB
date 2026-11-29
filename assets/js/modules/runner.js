// Sandboxed live iframe runner with intercepted console & runtime error capture

export function createRunner({ iframe, consoleBody, consoleBadge, runTimeEl, onLog }) {
  let runSeq = 0;
  let logCount = 0;
  let errorCount = 0;
  let lastStart = 0;

  const updateBadge = () => {
    if (!consoleBadge) return;
    consoleBadge.textContent = String(logCount);
    consoleBadge.classList.toggle('has-error', errorCount > 0);
  };

  const appendLog = (level, message) => {
    if (!consoleBody) return;
    const now = new Date();
    const ts = now.toTimeString().slice(0, 8);
    const row = document.createElement('div');
    row.className = `log-row log-${level}`;
    const tsSpan = document.createElement('span');
    tsSpan.className = 'log-ts';
    tsSpan.textContent = ts;
    const msgSpan = document.createElement('span');
    msgSpan.textContent = message;
    row.append(tsSpan, msgSpan);
    consoleBody.appendChild(row);
    consoleBody.scrollTop = consoleBody.scrollHeight;

    logCount += 1;
    if (level === 'error') errorCount += 1;
    updateBadge();
    if (onLog) onLog(level);
  };

  const clearConsole = () => {
    if (consoleBody) consoleBody.innerHTML = '';
    logCount = 0;
    errorCount = 0;
    updateBadge();
  };

  window.addEventListener('message', (ev) => {
    const d = ev.data;
    if (!d || d.__hakingStudio !== true || d.runId !== runSeq) return;
    if (d.type === 'ready') {
      const elapsed = Math.max(1, Math.round(performance.now() - lastStart));
      if (runTimeEl) runTimeEl.textContent = `⚡ ${elapsed} ms`;
      return;
    }
    if (d.type === 'clear') {
      clearConsole();
      return;
    }
    if (d.type === 'log') {
      appendLog(d.level || 'info', d.text || '');
    }
  });

  const buildSrcdoc = ({ html, css, js, runId }) => {
    const safeJs = String(js || '').replace(/<\/script>/gi, '<\\/script>');
    const bridge = `
      (function(){
        const RUN_ID = ${runId};
        const send = (type, payload) => {
          try { parent.postMessage(Object.assign({ __hakingStudio: true, runId: RUN_ID, type }, payload), '*'); } catch {}
        };
        const fmt = (v) => {
          if (typeof v === 'string') return v;
          if (v instanceof Error) return v.name + ': ' + v.message;
          try { return JSON.stringify(v); } catch { return String(v); }
        };
        ['log','info','warn','error'].forEach((lvl) => {
          const orig = console[lvl];
          console[lvl] = function(...args) {
            send('log', { level: lvl === 'log' ? 'info' : lvl, text: args.map(fmt).join(' ') });
            if (orig) orig.apply(console, args);
          };
        });
        console.clear = function(){ send('clear', {}); };
        window.addEventListener('error', (e) => {
          send('log', { level: 'error', text: (e.message || 'Runtime error') + (e.lineno ? ' (satır ' + e.lineno + ')' : '') });
        });
        window.addEventListener('unhandledrejection', (e) => {
          send('log', { level: 'error', text: 'Promise reddedildi: ' + fmt(e.reason) });
        });
        window.addEventListener('DOMContentLoaded', () => send('ready', {}));
      })();
    `;

    return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
${css || ''}
</style>
<script>${bridge}<\/script>
</head>
<body>
${html || ''}
<script>
try {
${safeJs}
} catch (err) {
  console.error(err);
}
<\/script>
</body>
</html>`;
  };

  const run = ({ html, css, js }) => {
    runSeq += 1;
    clearConsole();
    lastStart = performance.now();
    iframe.srcdoc = buildSrcdoc({ html, css, js, runId: runSeq });
  };

  return { run, clearConsole, appendLog };
}
