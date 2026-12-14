// Clean HTML5 / CSS3 Extractor & Multi-Line Prettier Formatter for Visual -> Code Sync & Compact QR Sharing
import { buildBaseSiteCss } from '../data/visual-templates.js';
import { formatWithPrettier } from './prettier-fmt.js';

const VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

/**
 * Strips GrapesJS boilerplate and unused auto-generated IDs (e.g. id="i9k2x") while preserving
 * every ID referenced in CSS (#id) or anchor links (href="#id").
 */
export function cleanVisualHtml(rawHtml = '', rawCss = '') {
  let html = String(rawHtml || '')
    .replace(/^\s*<body[^>]*>/i, '')
    .replace(/<\/body>\s*$/i, '')
    .trim();

  // Collect IDs actually referenced in CSS rules or href="#..."
  const usedIds = new Set();
  const cssIdRe = /#([A-Za-z_][\w-]*)/g;
  let m;
  while ((m = cssIdRe.exec(rawCss || '')) !== null) usedIds.add(m[1]);
  const hrefIdRe = /href=["']#([A-Za-z_][\w-]*)["']/gi;
  while ((m = hrefIdRe.exec(html)) !== null) usedIds.add(m[1]);

  // Remove unused random GrapesJS ids (typically id="i..." 4-9 chars)
  html = html.replace(/\s+id="([^"]+)"/g, (full, idVal) => {
    if (usedIds.has(idVal)) return full;
    if (/^i[a-z0-9]{2,9}$/i.test(idVal)) return '';
    return full;
  });

  // Clean empty class/style attributes
  html = html.replace(/\s+(?:class|style)=""/g, '');
  return html.trim();
}

function parseTopLevelCssRules(src = '') {
  const rules = [];
  let i = 0;
  const len = src.length;
  while (i < len) {
    while (i < len && /\s/.test(src[i])) i++;
    if (i >= len) break;
    if (src.startsWith('/*', i)) {
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? len : end + 2;
      continue;
    }
    if (src.startsWith('@import', i)) {
      const semi = src.indexOf(';', i);
      i = semi === -1 ? len : semi + 1;
      continue;
    }
    const braceStart = src.indexOf('{', i);
    if (braceStart === -1) break;
    const selector = src.slice(i, braceStart).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim();
    let depth = 1;
    let j = braceStart + 1;
    while (j < len && depth > 0) {
      if (src[j] === '{') depth++;
      else if (src[j] === '}') depth--;
      j++;
    }
    const body = src.slice(braceStart + 1, j - 1).trim();
    const block = src.slice(i, j).trim();
    i = j;
    if (selector) rules.push({ selector, body, block });
  }
  return rules;
}

function parseDeclMap(declText = '') {
  const map = new Map();
  let cur = '';
  let paren = 0;
  let quote = '';
  const pushDecl = (raw) => {
    const idx = raw.indexOf(':');
    if (idx === -1) return;
    const k = raw.slice(0, idx).trim().toLowerCase();
    const v = raw.slice(idx + 1).replace(/\s+/g, ' ').trim();
    if (k && v) map.set(k, v);
  };
  for (let i = 0; i < declText.length; i++) {
    const ch = declText[i];
    if (quote) {
      cur += ch;
      if (ch === quote && declText[i - 1] !== '\\') quote = '';
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
    } else if (ch === '(') {
      paren++;
      cur += ch;
    } else if (ch === ')') {
      paren = Math.max(0, paren - 1);
      cur += ch;
    } else if (ch === ';' && paren === 0) {
      pushDecl(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) pushDecl(cur);
  return map;
}

/**
 * Losslessly extracts ONLY user-modified / custom CSS rules (including #id rules AND any modified
 * declarations on base classes like .tv-btn, .tv-card, body) that differ from buildBaseSiteCss!
 */
export function extractExtraVisualCss(rawCss = '', remixId = 'swiss-paper', customPalette = null) {
  const src = String(rawCss || '').trim();
  if (!src) return '';

  const baseCss = buildBaseSiteCss(remixId, customPalette);
  const baseDeclBySel = new Map();
  const baseAtBlocks = new Set();
  for (const r of parseTopLevelCssRules(baseCss)) {
    if (r.selector.startsWith('@')) {
      baseAtBlocks.add(r.block.replace(/\s+/g, ' ').trim());
    } else {
      const prev = baseDeclBySel.get(r.selector) || new Map();
      for (const [k, v] of parseDeclMap(r.body)) prev.set(k, v);
      baseDeclBySel.set(r.selector, prev);
    }
  }

  const extraBlocks = [];
  for (const r of parseTopLevelCssRules(src)) {
    const { selector, body, block } = r;
    if (selector === '*' || selector === ':root') continue;
    if (selector.startsWith('@')) {
      const norm = block.replace(/\s+/g, ' ').trim();
      if (baseAtBlocks.has(norm)) continue;
      if (selector.startsWith('@media') && !body.includes('#') && body.includes('.tv-grid-3') && /grid-template-columns\s*:\s*1fr/.test(body)) {
        continue;
      }
      if (selector.startsWith('@keyframes') && baseCss.includes(selector)) continue;
      extraBlocks.push(block);
      continue;
    }
    if (!baseDeclBySel.has(selector)) {
      if (body) extraBlocks.push(block);
      continue;
    }
    // Declaration-level diff: preserve EVERY property the user customized on a base selector!
    const baseDecls = baseDeclBySel.get(selector);
    const curDecls = parseDeclMap(body);
    const diffs = [];
    for (const [k, v] of curDecls) {
      const bv = baseDecls.get(k);
      if (bv === undefined || bv.replace(/\s+/g, '') !== v.replace(/\s+/g, '')) {
        diffs.push(`${k}: ${v};`);
      }
    }
    if (diffs.length) {
      extraBlocks.push(`${selector} { ${diffs.join(' ')} }`);
    }
  }

  return extraBlocks.join('\n').trim();
}

/**
 * Deterministic multi-line HTML formatter fallback (used if Prettier throws or isn't loaded yet).
 */
export function basicFormatHtml(html = '') {
  const tokens = String(html || '')
    .replace(/>\s+</g, '><')
    .trim()
    .split(/(<[^>]+>)/g)
    .filter((t) => t.trim().length > 0);

  let indent = 0;
  const lines = [];
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i].trim();
    if (!tok) continue;
    if (tok.startsWith('</')) {
      indent = Math.max(0, indent - 1);
      lines.push(`${'  '.repeat(indent)}${tok}`);
    } else if (tok.startsWith('<!--') || tok.startsWith('<!')) {
      lines.push(`${'  '.repeat(indent)}${tok}`);
    } else if (tok.startsWith('<')) {
      const tagMatch = tok.match(/^<([a-zA-Z0-9-]+)/);
      const tagName = tagMatch ? tagMatch[1].toLowerCase() : '';
      const selfClose = tok.endsWith('/>') || VOID_TAGS.has(tagName);

      // Keep short inline text inside same line: <h3>Title</h3>
      const next = tokens[i + 1]?.trim() || '';
      const after = tokens[i + 2]?.trim() || '';
      if (!selfClose && next && !next.startsWith('<') && after.toLowerCase() === `</${tagName}>` && next.length < 90) {
        lines.push(`${'  '.repeat(indent)}${tok}${next}${after}`);
        i += 2;
      } else {
        lines.push(`${'  '.repeat(indent)}${tok}`);
        if (!selfClose) indent++;
      }
    } else {
      lines.push(`${'  '.repeat(indent)}${tok}`);
    }
  }
  return lines.join('\n') + '\n';
}

export function basicFormatCss(css = '') {
  const s = String(css || '').trim();
  if (!s) return '';
  if (s.includes('\n') && s.split('\n').length > 8) return s + '\n';
  return (
    s
      .replace(/\s*\{\s*/g, ' {\n  ')
      .replace(/;\s*/g, ';\n  ')
      .replace(/\s*\}\s*/g, '\n}\n\n')
      .replace(/  \n\}/g, '\n}')
      .replace(/\n{3,}/g, '\n\n')
      .trim() + '\n'
  );
}

/**
 * Produces genuinely readable, multi-line, production-ready HTML5 & CSS3 from GrapesJS output.
 */
  export async function buildFormattedVisualCode({ rawHtml, rawCss, remixId, customPalette = null, name }) {
    const extraCss = extractExtraVisualCss(rawCss, remixId, customPalette);
    const fullCssRaw = `${buildBaseSiteCss(remixId, customPalette).trim()}${extraCss ? `\n\n/* Görsel Düzenleyici Özel Stilleri */\n${extraCss}` : ''}\n`;
    const cleanHtmlRaw = cleanVisualHtml(rawHtml, `${fullCssRaw}\n${rawCss || ''}`);

    let html = '';
    let css = '';
    try {
      html = await formatWithPrettier('index.html', cleanHtmlRaw);
    } catch {
      html = basicFormatHtml(cleanHtmlRaw);
    }
    if (!html || html.split('\n').length <= 2) {
      html = basicFormatHtml(cleanHtmlRaw);
    }

    try {
      css = await formatWithPrettier('styles.css', fullCssRaw);
    } catch {
      css = basicFormatCss(fullCssRaw);
    }
    if (!css || css.split('\n').length <= 2) {
      css = basicFormatCss(fullCssRaw);
    }

    return {
      name: name || 'TUVAL Görsel Proje',
      remixId,
      html: html.trim() + '\n',
      css: css.trim() + '\n',
      extraCss,
    };
  }

const REACT_ATTR_MAP = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  autocomplete: 'autoComplete',
  autofocus: 'autoFocus',
  allowfullscreen: 'allowFullScreen',
  referrerpolicy: 'referrerPolicy',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'fill-rule': 'fillRule',
  'clip-rule': 'clipRule',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-opacity': 'strokeOpacity',
};

function cssPropToCamel(prop) {
  const clean = prop.trim();
  if (clean.startsWith('--')) return clean;
  return clean.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
}

function inlineStyleToJsxObj(styleText) {
  const pairs = [];
  String(styleText || '')
    .split(';')
    .forEach((decl) => {
      const idx = decl.indexOf(':');
      if (idx === -1) return;
      const k = cssPropToCamel(decl.slice(0, idx));
      const v = decl.slice(idx + 1).trim();
      if (!k || !v) return;
      const keyStr = /^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k);
      pairs.push(`${keyStr}: ${JSON.stringify(v)}`);
    });
  return `{{ ${pairs.join(', ')} }}`;
}

function htmlToJsxBody(rawHtml = '') {
  let jsx = String(rawHtml || '').trim();
  // Remove HTML comments or convert to JSX comments
  jsx = jsx.replace(/<!--([\s\S]*?)-->/g, (_, body) => `{/* ${body.trim()} */}`);
  // Convert inline style="..." -> style={{ ... }}
  jsx = jsx.replace(/\sstyle="([^"]*)"/g, (_, s) => ` style=${inlineStyleToJsxObj(s)}`);
  jsx = jsx.replace(/\sstyle='([^']*)'/g, (_, s) => ` style=${inlineStyleToJsxObj(s)}`);
  // Convert inline event handlers so JSX compiles cleanly
  jsx = jsx.replace(/\sonsubmit="[^"]*"/gi, ` onSubmit={(e) => { e.preventDefault(); alert('Mesajınız alındı!'); }}`);
  jsx = jsx.replace(/\sonclick="[^"]*"/gi, '');
  // Rename HTML attributes -> React JSX attributes
  Object.entries(REACT_ATTR_MAP).forEach(([htmlAttr, jsxAttr]) => {
    const re = new RegExp(`(\\s)${htmlAttr}=`, 'gi');
    jsx = jsx.replace(re, `$1${jsxAttr}=`);
  });
  // Self-close void tags (<img ...>, <input ...>, <br>, <hr>)
  jsx = jsx.replace(/<(img|input|br|hr|meta|link|source|area|col|embed|param|track|wbr)(\b[^>]*?)(?<!\/)>/gi, '<$1$2 />');
  return jsx;
}

const TAILWIND_CLASS_MAP = {
  'tv-nav': 'sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md',
  'tv-wrap': 'mx-auto max-w-6xl px-6',
  'tv-nav-in': 'flex items-center justify-between gap-4 py-4',
  'tv-logo': 'text-lg font-extrabold tracking-tight text-slate-900 no-underline',
  'tv-links': 'flex flex-wrap items-center gap-5 text-sm font-semibold text-slate-700',
  'tv-hero': 'py-20 md:py-24',
  'tv-hero-split': 'grid grid-cols-1 items-center gap-12 md:grid-cols-2',
  'tv-eyebrow': 'inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700',
  'tv-h1': 'mt-4 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl leading-tight',
  'tv-h2': 'text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl mb-6',
  'tv-lead': 'mt-4 text-lg leading-relaxed text-slate-600 max-w-2xl',
  'tv-actions': 'mt-7 flex flex-wrap items-center gap-3',
  'tv-btn': 'inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition no-underline',
  'tv-btn-ghost': 'inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition no-underline',
  'tv-sec': 'py-16 border-t border-slate-200/70',
  'tv-grid-2': 'grid grid-cols-1 gap-6 md:grid-cols-2',
  'tv-grid-3': 'grid grid-cols-1 gap-6 md:grid-cols-3',
  'tv-grid-4': 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4',
  'tv-card': 'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md',
  'tv-card-img': 'mb-4 h-48 w-full rounded-xl object-cover',
  'tv-photo': 'w-full rounded-2xl object-cover shadow-lg',
  'tv-avatar': 'h-24 w-24 rounded-full object-cover ring-4 ring-blue-100',
  'tv-price': 'my-3 text-4xl font-extrabold tracking-tight text-slate-900',
  'tv-cta-box': 'rounded-3xl border border-slate-200 bg-slate-50 p-10 text-center',
  'tv-input': 'mb-3 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none',
  'tv-footer': 'border-t border-slate-200 bg-slate-50 py-8 text-sm text-slate-500',
  'tv-glass': 'bg-white/15 backdrop-blur-lg border border-white/25',
  'tv-grad-text': 'bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent',
};

function htmlToTailwind(rawHtml = '') {
  return String(rawHtml || '').replace(/class="([^"]*)"/g, (_, clsStr) => {
    const mapped = clsStr
      .split(/\s+/)
      .filter(Boolean)
      .map((c) => TAILWIND_CLASS_MAP[c] || c);
    return `class="${mapped.join(' ')}"`;
  });
}

/**
 * Figma-to-Code Multi-Framework Exporter:
 * Converts TUVAL visual design into clean React (App.jsx), Tailwind CSS, Vue 3 SFC, or HTML5+CSS3.
 */
export function convertVisualToFramework({ html = '', css = '', name = 'TuvalSite', framework = 'react' }) {
  const safeTitle = String(name || 'TUVAL Tasarım').trim();
  const trMap = { ç: 'c', Ç: 'C', ğ: 'g', Ğ: 'G', ı: 'i', İ: 'I', ö: 'o', Ö: 'O', ş: 's', Ş: 'S', ü: 'u', Ü: 'U' };
  const compName =
    safeTitle
      .replace(/[çÇğĞıİöÖşŞüÜ]/g, (ch) => trMap[ch] || ch)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9]+/g, ' ')
      .trim()
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join('')
      .replace(/^[^a-zA-Z]+/, '') || 'TuvalApp';

  const cleanBody = cleanVisualHtml(html, css);

  if (framework === 'react') {
    const jsxInner = htmlToJsxBody(cleanBody)
      .split('\n')
      .map((l) => `      ${l}`)
      .join('\n');
    const appJsx = `// TUVAL Figma-to-Code — React Fonksiyonel Bileşeni (${safeTitle})
function ${compName}() {
  return (
    <div className="tuval-react-root">
${jsxInner}
    </div>
  );
}

const rootEl = document.getElementById('root');
if (rootEl && window.ReactDOM?.createRoot) {
  ReactDOM.createRoot(rootEl).render(<${compName} />);
}
`;
    return {
      framework: 'react',
      filename: 'App.jsx',
      code: appJsx,
      idePackages: ['react18'],
      ideActiveFile: 'App.jsx',
      ideFiles: {
        'index.html': `<div id="root"></div>\n`,
        'styles.css': css,
        'App.jsx': appJsx,
      },
    };
  }

  if (framework === 'tailwind') {
    const twHtml = `<!-- TUVAL Figma-to-Code — Tailwind CSS v3 Çıktısı (${safeTitle}) -->\n${htmlToTailwind(cleanBody)}\n`;
    return {
      framework: 'tailwind',
      filename: 'index.html',
      code: twHtml,
      idePackages: ['tailwind'],
      ideActiveFile: 'index.html',
      ideFiles: {
        'index.html': twHtml,
        'styles.css': `/* Tailwind CSS utility sınıflarına ek özel stiller */\nbody { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }\n`,
        'app.js': `console.info('TUVAL Tailwind CSS projesi hazır!');\n`,
      },
    };
  }

  if (framework === 'vue') {
    const vueSfc = `<!-- TUVAL Figma-to-Code — Vue 3 Single File Component (${safeTitle}) -->
<script setup>
import { ref } from 'vue';
const siteTitle = ref(${JSON.stringify(safeTitle)});
</script>

<template>
  <div class="tuval-vue-root">
${cleanBody
  .split('\n')
  .map((l) => `    ${l}`)
  .join('\n')}
  </div>
</template>

<style scoped>
${css.trim()}
</style>
`;
    const vueAppJs = `const { createApp, ref } = Vue;\ncreateApp({\n  setup() {\n    const siteTitle = ref(${JSON.stringify(safeTitle)});\n    return { siteTitle };\n  },\n}).mount('#app');\n`;
    return {
      framework: 'vue',
      filename: 'App.vue',
      code: vueSfc,
      idePackages: ['vue3'],
      ideActiveFile: 'App.vue',
      ideFiles: {
        'index.html': `<div id="app">\n${cleanBody}\n</div>\n`,
        'styles.css': css,
        'app.js': vueAppJs,
        'App.vue': vueSfc,
      },
    };
  }

  // Default: HTML5 + CSS3
  const fullHtml = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
${cleanBody}
</body>
</html>
`;
  return {
    framework: 'html',
    filename: 'index.html',
    code: fullHtml,
    idePackages: [],
    ideActiveFile: 'index.html',
    ideFiles: {
      'index.html': cleanBody + '\n',
      'styles.css': css,
      'app.js': `console.info('TUVAL HTML5 projesi hazır!');\n`,
    },
  };
}
