// Multi-file virtual bundler (v5.0):
// Resolves CSS files, local ES/JSON imports, CDN frameworks, React JSX via Babel,
// Virtual Mock REST API Server (fetch/XHR interceptor), Network telemetry,
// Multi-device Sync Scroll, Visual Live Edit, Layout X-Ray, Vision/Color-Blindness Simulators,
// Real WCAG 2.1 Contrast Auditor, and Automatic Design Token Extractor!

import { CURATED_PACKAGES } from '../data/packages.js';
import { buildInteractiveRuntimeScript } from './site-runtime.js';

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function resolveVirtualImports(entryCode, filesMap) {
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

export function buildPreviewDocument({
  files,
  activeHtml = 'index.html',
  packages = [],
  customCdns = [],
  mockRoutes = [],
  runId = 0,
  paneId = 'main',
  includeBridge = true,
}) {
  const fileNames = Object.keys(files);
  const htmlFile = (activeHtml && activeHtml.endsWith('.html') && files[activeHtml] !== undefined ? files[activeHtml] : files['index.html']) ?? '';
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

  const serializedRoutes = JSON.stringify(
    (mockRoutes || []).filter((r) => r && r.enabled !== false)
  ).replace(/<\/script>/gi, '<\\/script>');

  const bridgeScript = includeBridge
    ? `<script>
(function(){
  const RUN_ID = ${Number(runId) || 0};
  const PANE_ID = ${JSON.stringify(paneId)};
  const IS_PRIMARY = PANE_ID === 'main' || PANE_ID === 'matrix-desktop';
  const MOCK_ROUTES = ${serializedRoutes};

  const send = (type, payload) => {
    try { parent.postMessage(Object.assign({ __hakingStudio: true, runId: RUN_ID, paneId: PANE_ID, type }, payload), '*'); } catch {}
  };

  const fmt = (v) => {
    if (v === undefined) return 'undefined';
    if (v === null) return 'null';
    if (typeof v === 'string') return v;
    if (v instanceof Error) return v.name + ': ' + v.message;
    try { return JSON.stringify(v); } catch { return String(v); }
  };

  // -------------------------------------------------------------------------
  // 1. VIRTUAL MOCK REST API SERVER + LIVE NETWORK INSPECTOR
  // -------------------------------------------------------------------------
  let reqSeq = 0;
  const origFetch = window.fetch ? window.fetch.bind(window) : null;

  const matchRoute = (urlStr, method) => {
    const cleanMethod = String(method || 'GET').toUpperCase();
    let pathname = urlStr;
    try {
      if (/^https?:\\/\\//i.test(urlStr)) pathname = new URL(urlStr).pathname;
      else pathname = urlStr.split('?')[0];
    } catch {}
    return MOCK_ROUTES.find((r) => {
      const m = String(r.method || 'GET').toUpperCase();
      if (m !== 'ALL' && m !== cleanMethod) return false;
      const p = String(r.path || '').trim();
      if (!p) return false;
      if (p.endsWith('*')) return pathname.startsWith(p.slice(0, -1));
      return pathname === p || urlStr === p;
    });
  };

  if (origFetch) {
    window.fetch = async function(input, init) {
      const urlStr = typeof input === 'string' ? input : (input && input.url) || '';
      const method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      const id = ++reqSeq;
      const t0 = performance.now();
      const matched = matchRoute(urlStr, method);

      if (matched) {
        const delay = Math.max(0, Math.min(4000, Number(matched.delayMs) || 0));
        if (delay > 0) await new Promise((r) => setTimeout(r, delay));
        const chaosFail = Boolean(matched.chaos) && Math.random() < 0.35;
        const status = chaosFail ? 503 : (Number(matched.status) || 200);
        const bodyText = chaosFail
          ? JSON.stringify({ error: 'Chaos Modu: Simüle edilmiş 503 servis kesintisi', path: matched.path })
          : String(matched.body ?? '{}');
        const ms = Math.max(1, Math.round(performance.now() - t0));
        if (IS_PRIMARY) {
          send('network', {
            id, method, url: urlStr, status, ok: status >= 200 && status < 300,
            ms, size: bodyText.length, isMock: true, chaosFail,
            responsePreview: bodyText.slice(0, 600)
          });
        }
        return new Response(bodyText, {
          status,
          headers: { 'Content-Type': 'application/json; charset=utf-8', 'X-HaKING-Mock-API': '1' }
        });
      }

      try {
        const resp = await origFetch(input, init);
        const ms = Math.max(1, Math.round(performance.now() - t0));
        let preview = '';
        let size = 0;
        try {
          const clone = resp.clone();
          const txt = await clone.text();
          size = txt.length;
          preview = txt.slice(0, 600);
        } catch {}
        if (IS_PRIMARY) {
          send('network', {
            id, method, url: urlStr, status: resp.status, ok: resp.ok,
            ms, size, isMock: false, responsePreview: preview
          });
        }
        return resp;
      } catch (err) {
        const ms = Math.max(1, Math.round(performance.now() - t0));
        if (IS_PRIMARY) {
          send('network', {
            id, method, url: urlStr, status: 0, ok: false,
            ms, size: 0, isMock: false, responsePreview: fmt(err)
          });
        }
        throw err;
      }
    };
  }

  // -------------------------------------------------------------------------
  // 2. CONSOLE & RUNTIME ERROR BRIDGE (primary pane avoids 3x duplicate logs)
  // -------------------------------------------------------------------------
  ['log','info','warn','error'].forEach((lvl) => {
    const orig = console[lvl];
    console[lvl] = function(...args) {
      if (IS_PRIMARY) {
        send('log', { level: lvl === 'log' ? 'info' : lvl, text: args.map(fmt).join(' ') });
      }
      if (orig) orig.apply(console, args);
    };
  });
  console.clear = () => { if (IS_PRIMARY) send('clear', {}); };
  window.addEventListener('error', (e) => {
    if (IS_PRIMARY) send('log', { level: 'error', text: (e.message || 'Çalışma zamanı hatası') + (e.lineno ? ' (satır ' + e.lineno + ')' : '') });
  });
  window.addEventListener('unhandledrejection', (e) => {
    if (IS_PRIMARY) send('log', { level: 'error', text: 'Promise hatası: ' + fmt(e.reason) });
  });

  // -------------------------------------------------------------------------
  // 3. MULTI-DEVICE SYNCHRONIZED SCROLL
  // -------------------------------------------------------------------------
  let ignoreScroll = false;
  let scrollRaf = 0;
  window.addEventListener('scroll', () => {
    if (ignoreScroll) return;
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      send('syncScroll', { ratio: Math.min(1, Math.max(0, window.scrollY / maxY)) });
    });
  }, { passive: true });

  // -------------------------------------------------------------------------
  // 4. DOM INSPECTOR + VISUAL LIVE EDIT + LIVE STYLE TWEAKER
  // -------------------------------------------------------------------------
  let inspectOn = false;
  let visualEditOn = false;
  let selectedEl = null;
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

  const uniqueSelector = (el) => {
    if (!el || el === document.body) return 'body';
    if (el.id) return '#' + el.id;
    const tag = el.tagName.toLowerCase();
    const cls = typeof el.className === 'string' && el.className.trim()
      ? '.' + el.className.trim().split(/\\s+/).filter((c) => /^[a-zA-Z_-][a-zA-Z0-9_-]*$/.test(c)).slice(0, 2).join('.')
      : '';
    return tag + cls;
  };

  document.addEventListener('mousemove', (e) => {
    if (!inspectOn && !visualEditOn) return;
    ensureOverlay();
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || el === box || el === tip || el === document.documentElement || el === document.body) { hideOverlay(); return; }
    const r = el.getBoundingClientRect();
    box.style.borderColor = visualEditOn ? '#10b981' : '#22d3ee';
    box.style.background = visualEditOn ? 'rgba(16,185,129,0.14)' : 'rgba(34,211,238,0.14)';
    box.style.display = 'block';
    box.style.left = r.left + 'px'; box.style.top = r.top + 'px';
    box.style.width = r.width + 'px'; box.style.height = r.height + 'px';
    tip.style.color = visualEditOn ? '#10b981' : '#22d3ee';
    tip.style.borderColor = visualEditOn ? '#10b981' : '#22d3ee';
    tip.textContent = (visualEditOn ? '✎ Düzenle: ' : '') + uniqueSelector(el) + ' · ' + Math.round(r.width) + '×' + Math.round(r.height);
    tip.style.display = 'block';
    tip.style.left = Math.max(4, Math.min(window.innerWidth - 220, r.left)) + 'px';
    tip.style.top = Math.max(4, r.top - 26) + 'px';
  }, true);

  document.addEventListener('click', (e) => {
    if (!inspectOn && !visualEditOn) return;
    const el = e.target;
    if (!el || el === document.body || el === document.documentElement) return;
    selectedEl = el;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);

    if (visualEditOn) {
      if (el.isContentEditable) return;
      e.preventDefault();
      e.stopPropagation();
      const oldText = (el.textContent || '').trim();
      if (oldText && el.children.length === 0) {
        el.setAttribute('contenteditable', 'true');
        el.style.outline = '2px dashed #10b981';
        el.style.outlineOffset = '3px';
        el.focus();
        const finish = () => {
          el.removeAttribute('contenteditable');
          el.style.outline = '';
          el.style.outlineOffset = '';
          const newText = (el.textContent || '').trim();
          if (newText && newText !== oldText) {
            send('textEdited', { tag: el.tagName.toLowerCase(), oldText, newText });
          }
        };
        el.addEventListener('blur', finish, { once: true });
        el.addEventListener('keydown', (ke) => {
          if (ke.key === 'Enter' && !ke.shiftKey) { ke.preventDefault(); el.blur(); }
        });
      }
    } else {
      e.preventDefault();
      e.stopPropagation();
    }

    send('inspected', {
      tag: el.tagName.toLowerCase(),
      selector: uniqueSelector(el),
      id: el.id || '',
      classes: typeof el.className === 'string' ? el.className.trim() : '',
      width: Math.round(r.width),
      height: Math.round(r.height),
      padding: cs.padding,
      paddingPx: parseInt(cs.paddingTop, 10) || 0,
      margin: cs.margin,
      radius: cs.borderRadius,
      radiusPx: parseInt(cs.borderRadius, 10) || 0,
      fontSizePx: parseInt(cs.fontSize, 10) || 14,
      display: cs.display,
      color: cs.color,
      bg: cs.backgroundColor,
      font: cs.fontSize + ' ' + cs.fontFamily.split(',')[0],
      html: el.outerHTML.slice(0, 260)
    });
  }, true);

  // -------------------------------------------------------------------------
  // 5. VISION SIMULATOR (Color Blindness SVG Filters) + LAYOUT X-RAY
  // -------------------------------------------------------------------------
  const VISION_MATRICES = {
    protanopia: '0.567,0.433,0,0,0 0.558,0.442,0,0,0 0,0.242,0.758,0,0 0,0,0,1,0',
    deuteranopia: '0.625,0.375,0,0,0 0.7,0.3,0,0,0 0,0.3,0.7,0,0 0,0,0,1,0',
    tritanopia: '0.95,0.05,0,0,0 0,0.433,0.567,0,0 0,0.475,0.525,0,0 0,0,0,1,0',
    achromatopsia: '0.299,0.587,0.114,0,0 0.299,0.587,0.114,0,0 0.299,0.587,0.114,0,0 0,0,0,1,0',
  };
  let visionSvg = null;
  const applyVision = (mode) => {
    if (!mode || mode === 'normal') {
      document.documentElement.style.filter = '';
      return;
    }
    if (mode === 'blur') {
      document.documentElement.style.filter = 'blur(1.8px) contrast(0.92)';
      return;
    }
    if (VISION_MATRICES[mode]) {
      if (!visionSvg) {
        visionSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        visionSvg.setAttribute('style', 'position:fixed;width:0;height:0;pointer-events:none;');
        visionSvg.innerHTML = '<defs>' + Object.entries(VISION_MATRICES).map(([k, v]) =>
          '<filter id="__hk_vis_' + k + '"><feColorMatrix type="matrix" values="' + v + '"/></filter>'
        ).join('') + '</defs>';
        document.body.appendChild(visionSvg);
      }
      document.documentElement.style.filter = 'url(#__hk_vis_' + mode + ')';
    }
  };

  let xrayStyle = null;
  const applyXray = (enabled) => {
    if (enabled) {
      if (!xrayStyle) {
        xrayStyle = document.createElement('style');
        xrayStyle.id = '__hk_xray';
        xrayStyle.textContent = '* { outline: 1px solid rgba(34,211,238,0.42) !important; } section,article,header,footer,main,nav { outline: 1.5px solid rgba(16,185,129,0.78) !important; background-image: linear-gradient(rgba(34,211,238,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.04) 1px, transparent 1px) !important; background-size: 16px 16px !important; } button,a,input,select { outline: 1.5px dashed rgba(245,158,11,0.85) !important; }';
        document.head.appendChild(xrayStyle);
      }
    } else if (xrayStyle) {
      xrayStyle.remove();
      xrayStyle = null;
    }
  };

  // -------------------------------------------------------------------------
  // 6. REAL WCAG 2.1 CONTRAST AUDITOR & AUTOMATIC DESIGN TOKEN EXTRACTOR
  // -------------------------------------------------------------------------
  const parseRgb = (str) => {
    const m = String(str || '').match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
    if (!m) return null;
    return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
  };
  const rgbToHex = (c) => '#' + [c.r, c.g, c.b].map((n) => n.toString(16).padStart(2, '0')).join('');
  const relLum = (c) => {
    const f = (v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const contrastRatio = (c1, c2) => {
    const l1 = relLum(c1), l2 = relLum(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const effectiveBg = (el) => {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const bg = parseRgb(getComputedStyle(cur).backgroundColor);
      if (bg && bg.a > 0.25) return bg;
      cur = cur.parentElement;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };

  const scanAuditAndTokens = () => {
    const imgsNoAlt = document.querySelectorAll('img:not([alt])').length;
    const emptyBtns = [...document.querySelectorAll('button')].filter((b) => !b.textContent.trim() && !b.getAttribute('aria-label')).length;
    const h1Count = document.querySelectorAll('h1').length;

    const colorCounts = new Map();
    const fonts = new Set();
    const sizes = new Set();
    const radii = new Set();
    const shadows = new Set();
    let wcagPass = 0;
    let wcagFail = 0;
    const wcagIssues = [];

    const nodes = [...document.querySelectorAll('body *')].slice(0, 260);
    for (const el of nodes) {
      if (el === box || el === tip || el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.tagName === 'SVG') continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;

      const fg = parseRgb(cs.color);
      const bg = parseRgb(cs.backgroundColor);
      if (fg && fg.a > 0.2) { const h = rgbToHex(fg); colorCounts.set(h, (colorCounts.get(h) || 0) + 1); }
      if (bg && bg.a > 0.2) { const h = rgbToHex(bg); colorCounts.set(h, (colorCounts.get(h) || 0) + 1); }

      const fam = (cs.fontFamily || '').split(',')[0].replace(/['"]/g, '').trim();
      if (fam) fonts.add(fam);
      if (cs.fontSize) sizes.add(cs.fontSize);
      if (cs.borderRadius && cs.borderRadius !== '0px') radii.add(cs.borderRadius);
      if (cs.boxShadow && cs.boxShadow !== 'none') shadows.add(cs.boxShadow);

      const hasDirectText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
      if (hasDirectText && fg) {
        const eff = effectiveBg(el);
        const ratio = contrastRatio(fg, eff);
        const sz = parseFloat(cs.fontSize) || 14;
        const large = sz >= 18.6 || (sz >= 14 && parseInt(cs.fontWeight, 10) >= 700);
        const threshold = large ? 3.0 : 4.5;
        if (ratio >= threshold) wcagPass += 1;
        else {
          wcagFail += 1;
          if (wcagIssues.length < 5) {
            wcagIssues.push({
              tag: uniqueSelector(el),
              text: el.textContent.trim().slice(0, 28),
              ratio: Number(ratio.toFixed(2)),
              fg: rgbToHex(fg),
              bg: rgbToHex(eff)
            });
          }
        }
      }
    }

    const palette = [...colorCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([hex, count]) => ({ hex, count }));

    return {
      domNodes: document.querySelectorAll('*').length,
      imgsNoAlt,
      emptyBtns,
      h1Count,
      wcagPass,
      wcagFail,
      wcagIssues,
      tokens: {
        colors: palette,
        fonts: [...fonts].slice(0, 6),
        fontSizes: [...sizes].sort((a, b) => parseFloat(a) - parseFloat(b)).slice(0, 10),
        radii: [...radii].slice(0, 8),
        shadows: [...shadows].slice(0, 4),
      }
    };
  };

  window.addEventListener('message', (ev) => {
    const m = ev.data;
    if (!m || !m.__studioCmd) return;
    if (m.__studioCmd === 'inspect') {
      inspectOn = Boolean(m.enabled);
      if (inspectOn) visualEditOn = false;
      document.documentElement.style.cursor = inspectOn ? 'crosshair' : '';
      if (!inspectOn) hideOverlay();
    } else if (m.__studioCmd === 'visualEdit') {
      visualEditOn = Boolean(m.enabled);
      if (visualEditOn) inspectOn = false;
      document.documentElement.style.cursor = visualEditOn ? 'text' : '';
      if (!visualEditOn) hideOverlay();
    } else if (m.__studioCmd === 'applyLiveStyle' && selectedEl) {
      Object.assign(selectedEl.style, m.styles || {});
    } else if (m.__studioCmd === 'vision') {
      applyVision(m.mode);
    } else if (m.__studioCmd === 'xray') {
      applyXray(Boolean(m.enabled));
    } else if (m.__studioCmd === 'scrollToRatio') {
      ignoreScroll = true;
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo(0, Math.round((Number(m.ratio) || 0) * maxY));
      setTimeout(() => { ignoreScroll = false; }, 60);
    } else if (m.__studioCmd === 'extractTokens') {
      send('tokens', scanAuditAndTokens());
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
    setTimeout(() => {
      if (IS_PRIMARY) send('ready', scanAuditAndTokens());
    }, 180);
  });
})();
<\/script>`
    : '';

  let scriptTags = '';
  if (jsxFiles.length) {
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

  const runtimeTag = buildInteractiveRuntimeScript(`${htmlFile}\n${cssBundle}`);

  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
${headStyles}
<style>
${cssBundle}
</style>
${headScripts}
${bridgeScript}
</head>
<body>
${htmlFile}
${runtimeTag}
${scriptTags}
</body>
</html>`;
}
