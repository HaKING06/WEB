// Multi-file virtual bundler: resolves CSS files, local ES/JSON imports, CDN frameworks, and React JSX via Babel

import { CURATED_PACKAGES } from '../data/packages.js';

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function resolveVirtualImports(entryCode, filesMap) {
  // Rewrite local relative ES imports (e.g. `import data from './data.json'` or `import { x } from './utils.js'`)
  // directly into inline `data:text/javascript;base64,...` module URIs so they execute natively inside about:srcdoc!
  const cache = new Map();

  const compileModuleToDataUri = (fname, stack = new Set()) => {
    if (cache.has(fname)) return cache.get(fname);
    if (stack.has(fname)) return '';
    stack.add(fname);
    const raw = filesMap[fname];
    if (raw === undefined) return null;

    let jsBody = raw;
    if (fname.endsWith('.json')) {
      jsBody = `export default ${raw.trim() || '{}'};`;
    } else {
      jsBody = rewriteImports(raw, stack);
    }
    const uri = `data:text/javascript;base64,${toBase64Utf8(jsBody)}`;
    cache.set(fname, uri);
    return uri;
  };

  const rewriteImports = (src, stack) =>
    src.replace(/(\bfrom\s*|import\s*\(\s*)(['"])\.\/([^'"]+)\2/g, (full, prefix, quote, relName) => {
      const candidates = [relName, `${relName}.js`, `${relName}.json`];
      const match = candidates.find((c) => Object.prototype.hasOwnProperty.call(filesMap, c));
      if (!match) return full;
      const uri = compileModuleToDataUri(match, new Set(stack));
      return uri ? `${prefix}${quote}${uri}${quote}` : full;
    });

  return rewriteImports(entryCode, new Set());
}

export function buildPreviewDocument({ files, packages = [], customCdns = [], runId, includeBridge = true }) {
  const fileNames = Object.keys(files);
  const htmlFile = files['index.html'] ?? '';
  const cssBundle = fileNames
    .filter((f) => f.endsWith('.css'))
    .map((f) => `/* === ${f} === */\n${files[f]}`)
    .join('\n\n');

  const jsxFiles = fileNames.filter((f) => f.endsWith('.jsx') || f.endsWith('.tsx'));
  const jsFiles = fileNames.filter((f) => f.endsWith('.js') || f.endsWith('.mjs'));
  const entryJsName = jsFiles.includes('app.js') ? 'app.js' : jsFiles.includes('main.js') ? 'main.js' : jsFiles[0];

  const activePkgs = CURATED_PACKAGES.filter((p) => packages.includes(p.id));
  const needsBabel = jsxFiles.length > 0 || activePkgs.some((p) => p.needsBabel);

  const headStyles = [
    ...activePkgs.flatMap((p) => p.styles || []),
    ...customCdns.filter((c) => c.isCss).map((c) => c.url),
  ]
    .map((u) => `<link rel="stylesheet" href="${u}">`)
    .join('\n');

  const headScripts = [
    ...activePkgs.flatMap((p) => p.scripts || []),
    ...(needsBabel ? ['https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js'] : []),
    ...customCdns.filter((c) => !c.isCss).map((c) => c.url),
  ]
    .map((u) => `<script src="${u}"><\/script>`)
    .join('\n');

  const bridgeScript = includeBridge
    ? `<script>
(function(){
  const RUN_ID = ${runId};
  const send = (type, payload) => {
    try { parent.postMessage(Object.assign({ __hakingStudio: true, runId: RUN_ID, type }, payload), '*'); } catch {}
  };
  const fmt = (v) => {
    if (v === undefined) return 'undefined';
    if (v === null) return 'null';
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
  console.clear = () => send('clear', {});
  window.addEventListener('error', (e) => {
    send('log', { level: 'error', text: (e.message || 'Çalışma zamanı hatası') + (e.lineno ? ' (satır ' + e.lineno + ')' : '') });
  });
  window.addEventListener('unhandledrejection', (e) => {
    send('log', { level: 'error', text: 'Promise hatası: ' + fmt(e.reason) });
  });

  // Live DOM Inspector Overlay
  let inspectOn = false;
  let box = null;
  let tip = null;
  const ensureOverlay = () => {
    if (box) return;
    box = document.createElement('div');
    box.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483646;border:2px solid #22d3ee;background:rgba(34,211,238,0.14);border-radius:4px;display:none;transition:all 45ms linear;';
    tip = document.createElement('div');
    tip.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483647;padding:3px 7px;border-radius:4px;background:#0a0f14;color:#22d3ee;border:1px solid #22d3ee;font:700 11px monospace;display:none;';
    document.body.append(box, tip);
  };
  const hideOverlay = () => { if (box) box.style.display = 'none'; if (tip) tip.style.display = 'none'; };

  document.addEventListener('mousemove', (e) => {
    if (!inspectOn) return;
    ensureOverlay();
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || el === box || el === tip || el === document.documentElement) { hideOverlay(); return; }
    const r = el.getBoundingClientRect();
    box.style.display = 'block';
    box.style.left = r.left + 'px'; box.style.top = r.top + 'px';
    box.style.width = r.width + 'px'; box.style.height = r.height + 'px';
    const cls = el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).slice(0,2).join('.') : '';
    tip.textContent = el.tagName.toLowerCase() + cls + ' · ' + Math.round(r.width) + '×' + Math.round(r.height);
    tip.style.display = 'block';
    tip.style.left = Math.max(4, Math.min(window.innerWidth - 200, r.left)) + 'px';
    tip.style.top = Math.max(4, r.top - 26) + 'px';
  }, true);

  document.addEventListener('click', (e) => {
    if (!inspectOn) return;
    e.preventDefault(); e.stopPropagation();
    const el = e.target;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    send('inspected', {
      tag: el.tagName.toLowerCase(),
      id: el.id || '',
      classes: typeof el.className === 'string' ? el.className.trim() : '',
      width: Math.round(r.width),
      height: Math.round(r.height),
      padding: cs.padding,
      margin: cs.margin,
      radius: cs.borderRadius,
      display: cs.display,
      color: cs.color,
      bg: cs.backgroundColor,
      font: cs.fontSize + ' ' + cs.fontFamily.split(',')[0],
      html: el.outerHTML.slice(0, 260)
    });
  }, true);

  window.addEventListener('message', (ev) => {
    const m = ev.data;
    if (!m || !m.__studioCmd) return;
    if (m.__studioCmd === 'inspect') {
      inspectOn = Boolean(m.enabled);
      document.documentElement.style.cursor = inspectOn ? 'crosshair' : '';
      if (!inspectOn) hideOverlay();
    } else if (m.__studioCmd === 'eval') {
      try {
        const res = (0, eval)(m.code);
        send('log', { level: 'repl', text: '← ' + fmt(res) });
      } catch (err) {
        send('log', { level: 'error', text: fmt(err) });
      }
    }
  });

  window.addEventListener('load', () => {
    const imgsNoAlt = document.querySelectorAll('img:not([alt])').length;
    const emptyBtns = [...document.querySelectorAll('button')].filter(b => !b.textContent.trim() && !b.getAttribute('aria-label')).length;
    const h1Count = document.querySelectorAll('h1').length;
    send('ready', {
      domNodes: document.querySelectorAll('*').length,
      imgsNoAlt,
      emptyBtns,
      h1Count
    });
  });
})();
<\/script>`
    : '';

  let scriptTags = '';
  if (jsxFiles.length) {
    // Transpile and execute JSX files cleanly via Babel standalone
    scriptTags = jsxFiles
      .map((f) => {
        const safe = String(files[f] || '').replace(/<\/script>/gi, '<\\/script>');
        return `<script type="text/babel" data-presets="react">\n${safe}\n<\/script>`;
      })
      .join('\n');
  } else if (entryJsName) {
    const resolved = resolveVirtualImports(files[entryJsName] || '', files);
    const safe = resolved.replace(/<\/script>/gi, '<\\/script>');
    const usesModule = /\b(import|export)\b/.test(files[entryJsName] || '');
    scriptTags = usesModule
      ? `<script type="module">\n${safe}\n<\/script>`
      : `<script>\ntry {\n${safe}\n} catch (e) { console.error(e); }\n<\/script>`;
  }

  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${headStyles}
<style>
${cssBundle}
</style>
${headScripts}
${bridgeScript}
</head>
<body>
${htmlFile}
${scriptTags}
</body>
</html>`;
}
