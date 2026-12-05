// VS Code Monaco Editor PRO Integration (Emmet Tab Expansion, Auto-Close/Auto-Rename Tags,
// HTML/CSS/JS/React/Tailwind IntelliSense, Inline Color Pickers, Sticky Scroll & Graceful Fallback)

const MONACO_BASE = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min';
const MONACO_CDN = `${MONACO_BASE}/vs`;

const VOID_HTML_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

const STANDARD_HTML_TAGS = new Set([
  'a', 'abbr', 'address', 'article', 'aside', 'audio', 'b', 'blockquote', 'body', 'br', 'button', 'canvas',
  'caption', 'code', 'col', 'colgroup', 'data', 'datalist', 'dd', 'del', 'details', 'dfn', 'dialog', 'div',
  'dl', 'dt', 'em', 'embed', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4',
  'h5', 'h6', 'head', 'header', 'hgroup', 'hr', 'html', 'i', 'iframe', 'img', 'input', 'ins', 'kbd', 'label',
  'legend', 'li', 'link', 'main', 'map', 'mark', 'menu', 'meta', 'meter', 'nav', 'noscript', 'object', 'ol',
  'optgroup', 'option', 'output', 'p', 'picture', 'pre', 'progress', 'q', 's', 'samp', 'script', 'search',
  'section', 'select', 'small', 'source', 'span', 'strong', 'style', 'sub', 'summary', 'sup', 'svg', 'table',
  'tbody', 'td', 'template', 'textarea', 'tfoot', 'th', 'thead', 'time', 'title', 'tr', 'track', 'u', 'ul',
  'var', 'video', 'wbr',
]);

const EMMET_TAG_ALIASES = {
  btn: 'button',
  hdr: 'header',
  ftr: 'footer',
  sec: 'section',
  art: 'article',
  inp: 'input',
  ta: 'textarea',
  bq: 'blockquote',
  fig: 'figure',
  figc: 'figcaption',
};

const TAILWIND_CLASSES = [
  'flex', 'inline-flex', 'grid', 'inline-grid', 'block', 'inline-block', 'hidden',
  'flex-col', 'flex-row', 'flex-wrap', 'items-center', 'items-start', 'items-end', 'items-stretch',
  'justify-center', 'justify-between', 'justify-around', 'justify-start', 'justify-end',
  'grid-cols-1', 'grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'md:grid-cols-2', 'md:grid-cols-3', 'lg:grid-cols-4',
  'gap-1', 'gap-2', 'gap-3', 'gap-4', 'gap-6', 'gap-8', 'space-y-2', 'space-y-4', 'space-y-6',
  'p-2', 'p-3', 'p-4', 'p-6', 'p-8', 'px-3', 'px-4', 'px-6', 'py-2', 'py-3', 'py-4', 'py-12', 'py-16',
  'm-0', 'mx-auto', 'my-4', 'mt-2', 'mt-4', 'mt-6', 'mb-2', 'mb-4', 'mb-6',
  'w-full', 'w-screen', 'w-1/2', 'max-w-md', 'max-w-lg', 'max-w-xl', 'max-w-4xl', 'max-w-6xl', 'max-w-7xl',
  'h-full', 'h-screen', 'min-h-screen', 'aspect-video', 'aspect-square',
  'text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl',
  'font-medium', 'font-semibold', 'font-bold', 'font-extrabold', 'tracking-tight', 'leading-relaxed',
  'text-left', 'text-center', 'text-right', 'uppercase', 'truncate',
  'text-white', 'text-slate-900', 'text-slate-600', 'text-slate-400', 'text-zinc-100', 'text-zinc-400',
  'text-blue-600', 'text-emerald-500', 'text-rose-500', 'text-amber-500',
  'bg-white', 'bg-slate-50', 'bg-slate-900', 'bg-zinc-950', 'bg-zinc-900', 'bg-blue-600', 'bg-emerald-600',
  'bg-gradient-to-r', 'from-blue-600', 'to-indigo-600', 'bg-clip-text', 'text-transparent',
  'border', 'border-slate-200', 'border-zinc-800', 'border-white/10', 'divide-y',
  'rounded', 'rounded-md', 'rounded-lg', 'rounded-xl', 'rounded-2xl', 'rounded-full',
  'shadow-sm', 'shadow', 'shadow-md', 'shadow-lg', 'shadow-xl', 'shadow-2xl',
  'backdrop-blur-md', 'backdrop-blur-lg', 'bg-white/10', 'bg-black/40',
  'relative', 'absolute', 'fixed', 'sticky', 'top-0', 'inset-0', 'z-10', 'z-50',
  'overflow-hidden', 'object-cover', 'cursor-pointer', 'select-none',
  'transition', 'transition-all', 'duration-200', 'hover:scale-105', 'hover:bg-blue-700', 'hover:opacity-90',
  // TUVAL built-in design system utility classes
  'tv-wrap', 'tv-sec', 'tv-hero', 'tv-hero-split', 'tv-h1', 'tv-h2', 'tv-lead', 'tv-eyebrow',
  'tv-btn', 'tv-btn-ghost', 'tv-actions', 'tv-card', 'tv-grid-2', 'tv-grid-3', 'tv-grid-4',
  'tv-nav', 'tv-nav-in', 'tv-logo', 'tv-links', 'tv-photo', 'tv-footer', 'tv-glass', 'tv-grad-text',
];

const CSS_EMMET_STATIC = {
  df: 'display: flex;',
  dif: 'display: inline-flex;',
  dg: 'display: grid;',
  db: 'display: block;',
  dib: 'display: inline-block;',
  dn: 'display: none;',
  fdc: 'flex-direction: column;',
  fdr: 'flex-direction: row;',
  fw: 'flex-wrap: wrap;',
  aic: 'align-items: center;',
  aifs: 'align-items: flex-start;',
  aife: 'align-items: flex-end;',
  jcc: 'justify-content: center;',
  jcsb: 'justify-content: space-between;',
  jcfe: 'justify-content: flex-end;',
  flc: 'display: flex;\n  align-items: center;\n  justify-content: center;',
  flb: 'display: flex;\n  align-items: center;\n  justify-content: space-between;',
  posr: 'position: relative;',
  posa: 'position: absolute;',
  posf: 'position: fixed;',
  poss: 'position: sticky;',
  tac: 'text-align: center;',
  tal: 'text-align: left;',
  tar: 'text-align: right;',
  tdn: 'text-decoration: none;',
  ttu: 'text-transform: uppercase;',
  curp: 'cursor: pointer;',
  ovh: 'overflow: hidden;',
  ova: 'overflow: auto;',
  wsnw: 'white-space: nowrap;',
  bgc: 'background-color: #${1:ffffff};',
  bg: 'background: ${1:#171715};',
  c: 'color: #${1:171715};',
  bd: 'border: 1px solid ${1:rgba(255,255,255,0.12)};',
  bsh: 'box-shadow: 0 14px 36px rgba(0, 0, 0, 0.14);',
  tr: 'transition: all 180ms ease;',
  gtc2: 'grid-template-columns: repeat(2, minmax(0, 1fr));',
  gtc3: 'grid-template-columns: repeat(3, minmax(0, 1fr));',
  gtc4: 'grid-template-columns: repeat(4, minmax(0, 1fr));',
  glass: 'background: rgba(255, 255, 255, 0.08);\n  backdrop-filter: blur(16px);\n  -webkit-backdrop-filter: blur(16px);\n  border: 1px solid rgba(255, 255, 255, 0.16);',
  gradtext: 'background: linear-gradient(135deg, ${1:#3b63ff}, ${2:#e85d2a});\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;',
};

const CSS_NUMERIC_MAP = {
  m: 'margin', mt: 'margin-top', mb: 'margin-bottom', ml: 'margin-left', mr: 'margin-right',
  mx: 'margin-inline', my: 'margin-block',
  p: 'padding', pt: 'padding-top', pb: 'padding-bottom', pl: 'padding-left', pr: 'padding-right',
  px: 'padding-inline', py: 'padding-block',
  g: 'gap', br: 'border-radius', w: 'width', h: 'height',
  mw: 'max-width', mh: 'max-height', minw: 'min-width', minh: 'min-height',
  fz: 'font-size', lh: 'line-height', fw: 'font-weight', z: 'z-index', op: 'opacity',
  t: 'top', b: 'bottom', l: 'left', r: 'right',
};

function expandCssEmmet(abbr) {
  if (!abbr) return null;
  if (CSS_EMMET_STATIC[abbr]) return CSS_EMMET_STATIC[abbr];
  const m = abbr.match(/^([a-z]+)(-?\d+(?:\.\d+)?)(p|rem|em|vh|vw|px)?$/);
  if (!m) return null;
  const [, key, rawNum, rawUnit] = m;
  const prop = CSS_NUMERIC_MAP[key];
  if (!prop) return null;
  const num = Number(rawNum);
  if (prop === 'font-weight' || prop === 'z-index') return `${prop}: ${num};`;
  if (prop === 'opacity') return `opacity: ${num > 1 ? +(num / 100).toFixed(2) : num};`;
  if (prop === 'line-height' && !rawUnit && num <= 5) return `line-height: ${num};`;
  const unit = rawUnit === 'p' ? '%' : rawUnit || (num === 0 ? '' : 'px');
  return `${prop}: ${num}${unit};`;
}

// Lightweight, zero-dependency HTML Emmet parser:
// Supports: !, div.card>h2+p+a.btn, ul.nav>li*4>a{Link $}, section#hero.tv-sec>.tv-wrap, input:email, a:mail, etc.
function expandHtmlEmmet(abbr) {
  if (!abbr || /\s/.test(abbr)) return null;
  const trimmed = abbr.trim();
  if (trimmed === '!' || trimmed === 'html:5') {
    return [
      '<!doctype html>',
      '<html lang="tr">',
      '<head>',
      '  <meta charset="UTF-8">',
      '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
      '  <title>${1:Yeni Web Sayfası}</title>',
      '  <link rel="stylesheet" href="styles.css">',
      '</head>',
      '<body>',
      '  ${2:<main><h1>Merhaba TUVAL</h1></main>}',
      '  <script src="app.js"></script>',
      '</body>',
      '</html>',
    ].join('\n');
  }
  if (trimmed === 'link:css') return '<link rel="stylesheet" href="${1:styles.css}">';
  if (trimmed === 'script:src') return '<script src="${1:app.js}"></script>';
  if (trimmed === 'a:mail') return '<a href="mailto:${1:info@sitem.com}">${2:E-posta Gönder}</a>';
  if (trimmed === 'a:tel') return '<a href="tel:${1:+905550000000}">${2:Bizi Arayın}</a>';
  if (trimmed.startsWith('input:')) {
    const t = trimmed.slice(6) || 'text';
    if (t === 'submit') return '<input type="submit" value="${1:Gönder}">';
    if (t === 'checkbox' || t === 'radio') return `<input type="${t}" name="\${1:secim}" id="\${2:secim1}">`;
    return `<input type="${t}" name="\${1:${t}}" placeholder="\${2:Buraya yazın...}">`;
  }

  // Must start with valid tag, .class, or #id and contain only Emmet syntax characters
  if (!/^[a-zA-Z.#][a-zA-Z0-9._#\-:>+*$\[\]="',{}()!?/]*$/.test(trimmed)) return null;

  let tabIdx = 1;
  const nextStop = (def = '') => (def ? `\${${tabIdx++}:${def}}` : `\$${tabIdx++}`);

  const parseSegment = (seg) => {
    // Check repeat *N
    let count = 1;
    const multMatch = seg.match(/\*(\d+)$/);
    if (multMatch) {
      count = Math.min(20, Math.max(1, parseInt(multMatch[1], 10)));
      seg = seg.slice(0, -multMatch[0].length);
    }

    // Extract {text}
    let innerText = '';
    const textMatch = seg.match(/\{([^}]*)\}/);
    if (textMatch) {
      innerText = textMatch[1];
      seg = seg.replace(textMatch[0], '');
    }

    // Extract [attr=val]
    const extraAttrs = [];
    seg = seg.replace(/\[([^\]]+)\]/g, (_, body) => {
      extraAttrs.push(body.trim());
      return '';
    });

    // Extract tag name (default div if starts with . or #)
    let tag = '';
    const tagMatch = seg.match(/^([a-zA-Z][a-zA-Z0-9-]*)/);
    if (tagMatch) {
      tag = tagMatch[1].toLowerCase();
      seg = seg.slice(tagMatch[0].length);
    } else if (seg.startsWith('.') || seg.startsWith('#')) {
      tag = 'div';
    } else {
      return null;
    }

    tag = EMMET_TAG_ALIASES[tag] || tag;
    // If single bare token without modifiers/combinators, require known standard HTML tag
    const hasModifier = seg.length > 0 || extraAttrs.length > 0 || innerText.length > 0 || count > 1;
    if (!hasModifier && !STANDARD_HTML_TAGS.has(tag)) return null;

    let id = '';
    const classes = [];
    const tokens = seg.match(/[.#][a-zA-Z0-9_-]+/g) || [];
    if (tokens.join('') !== seg) return null; // invalid syntax left over
    for (const tok of tokens) {
      if (tok.startsWith('#')) id = tok.slice(1);
      else classes.push(tok.slice(1));
    }

    return { tag, id, classes, extraAttrs, innerText, count };
  };

  const renderNode = (node, childrenFn, indentStr, idxNum) => {
    const subDollar = (s) => String(s || '').replace(/\$/g, String(idxNum));
    const attrs = [];
    if (node.id) attrs.push(`id="${subDollar(node.id)}"`);
    if (node.classes.length) attrs.push(`class="${node.classes.map(subDollar).join(' ')}"`);
    if (node.tag === 'a' && !node.extraAttrs.some((a) => a.startsWith('href'))) {
      attrs.push(`href="${nextStop('#')}"`);
    }
    if (node.tag === 'img' && !node.extraAttrs.some((a) => a.startsWith('src'))) {
      attrs.push(`src="${nextStop('assets/images/templates/agency-studio.webp')}"`);
      attrs.push(`alt="${nextStop('Görsel açıklaması')}"`);
    }
    if (node.tag === 'input' && !node.extraAttrs.some((a) => a.startsWith('type'))) {
      attrs.push(`type="${nextStop('text')}"`);
    }
    if (node.tag === 'button' && !node.extraAttrs.some((a) => a.startsWith('type'))) {
      attrs.push('type="button"');
    }
    node.extraAttrs.forEach((a) => attrs.push(subDollar(a)));
    const attrStr = attrs.length ? ' ' + attrs.join(' ') : '';

    if (VOID_HTML_TAGS.has(node.tag)) {
      return `${indentStr}<${node.tag}${attrStr}>`;
    }

    const childOut = childrenFn ? childrenFn(indentStr + '  ') : '';
    const textContent = node.innerText ? subDollar(node.innerText) : '';
    if (childOut) {
      return `${indentStr}<${node.tag}${attrStr}>\n${textContent ? `${indentStr}  ${textContent}\n` : ''}${childOut}\n${indentStr}</${node.tag}>`;
    }
    const body = textContent || nextStop();
    return `${indentStr}<${node.tag}${attrStr}>${body}</${node.tag}>`;
  };

  // Split by '>' respecting brackets/braces
  const splitTop = (str, sep) => {
    const out = [];
    let cur = '';
    let br = 0;
    let sq = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '{') br++;
      else if (ch === '}') br = Math.max(0, br - 1);
      else if (ch === '[') sq++;
      else if (ch === ']') sq = Math.max(0, sq - 1);
      if (ch === sep && br === 0 && sq === 0) {
        out.push(cur);
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur) out.push(cur);
    return out;
  };

  const renderExpr = (expr, indentStr) => {
    const levels = splitTop(expr, '>');
    if (levels.length === 1) {
      const siblings = splitTop(levels[0], '+');
      const rendered = [];
      for (const sib of siblings) {
        const node = parseSegment(sib);
        if (!node) return null;
        for (let k = 1; k <= node.count; k++) {
          rendered.push(renderNode(node, null, indentStr, k));
        }
      }
      return rendered.join('\n');
    }

    // Multiple '>' levels: siblings at level 0 — last sibling receives child chain
    const siblings = splitTop(levels[0], '+');
    const childExpr = levels.slice(1).join('>');
    const rendered = [];
    for (let s = 0; s < siblings.length; s++) {
      const node = parseSegment(siblings[s]);
      if (!node) return null;
      const isLast = s === siblings.length - 1;
      for (let k = 1; k <= node.count; k++) {
        if (isLast) {
          let failed = false;
          const out = renderNode(
            node,
            (nextIndent) => {
              const c = renderExpr(childExpr, nextIndent);
              if (c === null) {
                failed = true;
                return '';
              }
              return c;
            },
            indentStr,
            k
          );
          if (failed) return null;
          rendered.push(out);
        } else {
          rendered.push(renderNode(node, null, indentStr, k));
        }
      }
    }
    return rendered.join('\n');
  };

  // Avoid expanding plain single tag words unless it has class/id/child/mult/alias OR user explicitly asks
  return renderExpr(trimmed, '');
}

let providersRegistered = false;

function registerProProviders(monaco) {
  if (providersRegistered) return;
  providersRegistered = true;

  const SNIPPET = monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet;

  // ---- 1. HTML Emmet + Curated Snippets + Tailwind class IntelliSense ----
  monaco.languages.registerCompletionItemProvider('html', {
    triggerCharacters: ['!', '.', '#', '>', '*', '+', ':', ' ', '"', "'"],
    provideCompletionItems(model, position) {
      const linePrefix = model.getLineContent(position.lineNumber).slice(0, position.column - 1);
      const suggestions = [];

      // Inside class="..." -> suggest Tailwind + TUVAL classes
      const clsMatch = linePrefix.match(/class=["']([^"']*)$/);
      if (clsMatch) {
        const lastTok = clsMatch[1].split(/\s+/).pop() || '';
        const range = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: position.column - lastTok.length,
          endColumn: position.column,
        };
        TAILWIND_CLASSES.forEach((cls) => {
          if (!lastTok || cls.includes(lastTok)) {
            suggestions.push({
              label: cls,
              kind: monaco.languages.CompletionItemKind.Value,
              detail: cls.startsWith('tv-') ? 'TUVAL Sınıfı' : 'Tailwind CSS',
              insertText: cls,
              range,
            });
          }
        });
        return { suggestions };
      }

      // Check Emmet abbreviation right before cursor (outside <tag ...>)
      const notInsideTag = !/<[^>]*$/.test(linePrefix);
      if (notInsideTag) {
        const tokenMatch = linePrefix.match(/([^\s<>]+)$/);
        if (tokenMatch) {
          const abbr = tokenMatch[1];
          const expanded = expandHtmlEmmet(abbr);
          if (expanded) {
            const range = {
              startLineNumber: position.lineNumber,
              endLineNumber: position.lineNumber,
              startColumn: position.column - abbr.length,
              endColumn: position.column,
            };
            suggestions.push({
              label: `${abbr}  (Emmet)`,
              filterText: abbr,
              kind: monaco.languages.CompletionItemKind.Snippet,
              detail: 'Emmet Kısaltması — Tab ile genişlet',
              documentation: { value: '```html\n' + expanded.replace(/\$\{\d+:?([^}]*)\}|\$\d+/g, '$1') + '\n```' },
              insertText: expanded,
              insertTextRules: SNIPPET,
              sortText: '0000',
              range,
            });
          }
        }
      }

      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      const htmlSnippets = [
        {
          label: 'tv-hero',
          detail: 'TUVAL Hero Bölümü',
          body: '<section class="tv-hero">\n  <div class="tv-wrap">\n    <span class="tv-eyebrow">${1:YENİ NESİL ÇÖZÜM}</span>\n    <h1 class="tv-h1">${2:Güçlü ana başlığınız buraya.}</h1>\n    <p class="tv-lead">${3:Kısa ve net değer önerisi metniniz.}</p>\n    <div class="tv-actions">\n      <a href="${4:#iletisim}" class="tv-btn">${5:Hemen Başla →}</a>\n    </div>\n  </div>\n</section>',
        },
        {
          label: 'tv-grid3',
          detail: 'TUVAL 3 Sütunlu Kart Izgarası',
          body: '<div class="tv-grid-3">\n  <article class="tv-card"><h3>${1:Başlık 1}</h3><p>${2:Açıklama}</p></article>\n  <article class="tv-card"><h3>${3:Başlık 2}</h3><p>${4:Açıklama}</p></article>\n  <article class="tv-card"><h3>${5:Başlık 3}</h3><p>${6:Açıklama}</p></article>\n</div>',
        },
        {
          label: 'navbar',
          detail: 'Duyarlı Üst Menü (Header + Nav)',
          body: '<header class="tv-nav">\n  <div class="tv-wrap tv-nav-in">\n    <a href="#" class="tv-logo">${1:MARKAM}</a>\n    <nav class="tv-links">\n      <a href="#hakkimizda">${2:Hakkımızda}</a>\n      <a href="#hizmetler">${3:Hizmetler}</a>\n      <a href="#iletisim" class="tv-btn">${4:İletişim}</a>\n    </nav>\n  </div>\n</header>',
        },
        {
          label: 'card',
          detail: 'Modern Kart Bileşeni',
          body: '<article class="tv-card">\n  <h3>${1:Kart Başlığı}</h3>\n  <p>${2:Kart açıklaması buraya gelir.}</p>\n  <a href="${3:#}" class="tv-btn">${4:Detaylar}</a>\n</article>',
        },
        {
          label: 'form',
          detail: 'İletişim Formu (HTML5)',
          body: '<form class="tv-form" onsubmit="event.preventDefault(); alert(\'Mesajınız alındı!\');">\n  <input type="text" placeholder="${1:Adınız Soyadınız}" required>\n  <input type="email" placeholder="${2:E-posta adresiniz}" required>\n  <textarea rows="4" placeholder="${3:Mesajınız...}" required></textarea>\n  <button type="submit" class="tv-btn">${4:Gönder →}</button>\n</form>',
        },
        {
          label: 'seo-meta',
          detail: 'Google SEO + OpenGraph Meta Etiketleri',
          body: '<meta name="description" content="${1:Sayfa açıklaması (150 karakter)}">\n<meta property="og:title" content="${2:Sayfa Başlığı}">\n<meta property="og:description" content="${3:Paylaşım açıklaması}">\n<meta property="og:type" content="website">',
        },
      ];

      htmlSnippets.forEach((s) => {
        suggestions.push({
          label: s.label,
          kind: monaco.languages.CompletionItemKind.Snippet,
          detail: `TUVAL Snippet · ${s.detail}`,
          insertText: s.body,
          insertTextRules: SNIPPET,
          range,
        });
      });

      return { suggestions };
    },
  });

  // ---- 2. CSS Emmet + Modern CSS3 Snippets + TUVAL Design Variables ----
  monaco.languages.registerCompletionItemProvider('css', {
    triggerCharacters: ['-', ':'],
    provideCompletionItems(model, position) {
      const linePrefix = model.getLineContent(position.lineNumber).slice(0, position.column - 1);
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };
      const suggestions = [];

      const tokMatch = linePrefix.match(/([a-z0-9-]+)$/);
      if (tokMatch) {
        const abbr = tokMatch[1];
        const expanded = expandCssEmmet(abbr);
        if (expanded) {
          const r = {
            startLineNumber: position.lineNumber,
            endLineNumber: position.lineNumber,
            startColumn: position.column - abbr.length,
            endColumn: position.column,
          };
          suggestions.push({
            label: `${abbr} → ${expanded.replace(/\$\{\d+:?([^}]*)\}/g, '$1').split('\n')[0]}`,
            filterText: abbr,
            kind: monaco.languages.CompletionItemKind.Snippet,
            detail: 'CSS Emmet — Tab ile genişlet',
            insertText: expanded,
            insertTextRules: SNIPPET,
            sortText: '0000',
            range: r,
          });
        }
      }

      const cssSnippets = [
        { label: 'flex-center', detail: 'Flexbox Tam Ortala', body: 'display: flex;\nalign-items: center;\njustify-content: center;\ngap: ${1:16px};' },
        { label: 'grid-auto', detail: 'Otomatik Duyarlı Grid', body: 'display: grid;\ngrid-template-columns: repeat(auto-fit, minmax(${1:260px}, 1fr));\ngap: ${2:20px};' },
        { label: 'glass', detail: 'Glassmorphism Cam Efekti', body: 'background: rgba(255, 255, 255, 0.08);\nbackdrop-filter: blur(${1:16px});\n-webkit-backdrop-filter: blur(${1:16px});\nborder: 1px solid rgba(255, 255, 255, 0.16);\nborder-radius: ${2:16px};' },
        { label: 'grad-text', detail: 'Gradyan Renkli Başlık', body: 'background: linear-gradient(135deg, ${1:#3b63ff}, ${2:#e85d2a});\n-webkit-background-clip: text;\nbackground-clip: text;\ncolor: transparent;' },
        { label: 'media-mobile', detail: 'Mobil Kırılım (@media <= 768px)', body: '@media (max-width: 768px) {\n  ${1:.tv-grid-3 { grid-template-columns: 1fr; }}\n}' },
        { label: 'keyframes-up', detail: 'Yukarı Süzülme Animasyonu', body: '@keyframes fadeUp {\n  from { opacity: 0; transform: translateY(18px); }\n  to { opacity: 1; transform: translateY(0); }\n}' },
        { label: 'var-tv-accent', detail: 'TUVAL Marka Vurgu Rengi', body: 'var(--tv-accent)' },
        { label: 'var-tv-bg', detail: 'TUVAL Sayfa Arka Planı', body: 'var(--tv-bg)' },
        { label: 'var-tv-surface', detail: 'TUVAL Kart Yüzey Rengi', body: 'var(--tv-surface)' },
        { label: 'var-tv-ink', detail: 'TUVAL Ana Metin Rengi', body: 'var(--tv-ink)' },
      ];
      cssSnippets.forEach((s) => {
        suggestions.push({
          label: s.label,
          kind: monaco.languages.CompletionItemKind.Snippet,
          detail: `TUVAL CSS · ${s.detail}`,
          insertText: s.body,
          insertTextRules: SNIPPET,
          range,
        });
      });
      return { suggestions };
    },
  });

  // ---- 3. JavaScript / DOM / React JSX Snippets + Tailwind className IntelliSense ----
  monaco.languages.registerCompletionItemProvider('javascript', {
    triggerCharacters: ['.', '"', "'", ' '],
    provideCompletionItems(model, position) {
      const linePrefix = model.getLineContent(position.lineNumber).slice(0, position.column - 1);
      const clsMatch = linePrefix.match(/className=["']([^"']*)$/);
      if (clsMatch) {
        const lastTok = clsMatch[1].split(/\s+/).pop() || '';
        const range = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: position.column - lastTok.length,
          endColumn: position.column,
        };
        return {
          suggestions: TAILWIND_CLASSES.filter((c) => !lastTok || c.includes(lastTok)).map((cls) => ({
            label: cls,
            kind: monaco.languages.CompletionItemKind.Value,
            detail: 'Tailwind / TUVAL',
            insertText: cls,
            range,
          })),
        };
      }

      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };
      const jsSnippets = [
        { label: 'clg', detail: 'console.log(...)', body: 'console.log(${1:deger});' },
        { label: 'qs', detail: 'document.querySelector', body: "const ${1:el} = document.querySelector('${2:.sinif}');" },
        { label: 'qsa', detail: 'document.querySelectorAll', body: "const ${1:liste} = [...document.querySelectorAll('${2:.kart}')];" },
        { label: 'ael', detail: 'addEventListener', body: "${1:el}.addEventListener('${2:click}', (e) => {\n  ${3}\n});" },
        { label: 'domready', detail: 'DOMContentLoaded Dinleyici', body: "document.addEventListener('DOMContentLoaded', () => {\n  ${1}\n});" },
        { label: 'fetchget', detail: 'Async Fetch GET JSON', body: "const res = await fetch('${1:/api/urunler}');\nconst data = await res.json();\nconsole.log(data);" },
        { label: 'fetchpost', detail: 'Async Fetch POST JSON', body: "const res = await fetch('${1:/api/kayit}', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ ${2:ad: 'Test'} }),\n});\nconst data = await res.json();" },
        { label: 'afn', detail: 'Arrow Fonksiyon', body: 'const ${1:islem} = (${2:param}) => {\n  ${3:return param;}\n};' },
        { label: 'trycatch', detail: 'Try / Catch Bloğu', body: 'try {\n  ${1}\n} catch (err) {\n  console.error(err);\n}' },
        { label: 'usestate', detail: 'React useState Hook', body: 'const [${1:deger}, set${1/(.*)/${1:/capitalize}/}] = React.useState(${2:null});' },
        { label: 'useeffect', detail: 'React useEffect Hook', body: 'React.useEffect(() => {\n  ${1}\n}, [${2}]);' },
        { label: 'rfc', detail: 'React Fonksiyon Bileşeni', body: 'function ${1:Bilesen}({ ${2:title} }) {\n  return (\n    <section className="${3:p-6 rounded-xl}">\n      <h2>{${2:title}}</h2>\n    </section>\n  );\n}' },
      ];
      return {
        suggestions: jsSnippets.map((s) => ({
          label: s.label,
          kind: monaco.languages.CompletionItemKind.Snippet,
          detail: `VS Code Snippet · ${s.detail}`,
          insertText: s.body,
          insertTextRules: SNIPPET,
          range,
        })),
      };
    },
  });
}

export function languageForFile(filename) {
  const ext = String(filename || '').split('.').pop().toLowerCase();
  if (ext === 'html' || ext === 'htm') return 'html';
  if (ext === 'css') return 'css';
  if (ext === 'js' || ext === 'mjs' || ext === 'jsx') return 'javascript';
  if (ext === 'ts' || ext === 'tsx') return 'typescript';
  if (ext === 'json') return 'json';
  if (ext === 'svg' || ext === 'xml') return 'xml';
  if (ext === 'md') return 'markdown';
  if (ext === 'vue') return 'html';
  return 'plaintext';
}

function loadMonacoAmd() {
  return new Promise((resolve, reject) => {
    if (window.monaco?.editor) {
      resolve(window.monaco);
      return;
    }
    const timer = setTimeout(() => reject(new Error('Monaco load timeout')), 8000);
    const s = document.createElement('script');
    s.src = `${MONACO_CDN}/loader.js`;
    s.async = true;
    s.onload = () => {
      if (!window.require) {
        clearTimeout(timer);
        reject(new Error('AMD loader missing'));
        return;
      }
      window.require.config({ paths: { vs: MONACO_CDN } });
      window.MonacoEnvironment = {
        getWorkerUrl() {
          const code = `self.MonacoEnvironment={baseUrl:'${MONACO_BASE}/'};importScripts('${MONACO_CDN}/base/worker/workerMain.js');`;
          return `data:text/javascript;charset=utf-8,${encodeURIComponent(code)}`;
        },
      };
      window.require(['vs/editor/editor.main'], () => {
        clearTimeout(timer);
        resolve(window.monaco);
      }, (err) => {
        clearTimeout(timer);
        reject(err);
      });
    };
    s.onerror = () => {
      clearTimeout(timer);
      reject(new Error('Failed to load Monaco CDN'));
    };
    document.head.appendChild(s);
  });
}

function defineThemes(monaco) {
  monaco.editor.defineTheme('haking-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '7a776e', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'e85d2a', fontStyle: 'bold' },
      { token: 'string', foreground: '4ade80' },
      { token: 'number', foreground: 'eab308' },
      { token: 'tag', foreground: '6989ff' },
      { token: 'attribute.name', foreground: 'e5a54b' },
      { token: 'attribute.value', foreground: '6ee7b7' },
    ],
    colors: {
      'editor.background': '#121211',
      'editor.foreground': '#f5f3ec',
      'editor.lineHighlightBackground': '#1c1c1a',
      'editorLineNumber.foreground': '#605e56',
      'editorLineNumber.activeForeground': '#446dff',
      'editorCursor.foreground': '#e85d2a',
      'editor.selectionBackground': '#3b63ff38',
      'editorGutter.background': '#171715',
    },
  });

  monaco.editor.defineTheme('haking-light', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '8a867c', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'c84114', fontStyle: 'bold' },
      { token: 'string', foreground: '157347' },
      { token: 'tag', foreground: '244fe6' },
      { token: 'attribute.name', foreground: '9a5708' },
    ],
    colors: {
      'editor.background': '#ffffff',
      'editor.foreground': '#171715',
      'editor.lineHighlightBackground': '#f5f3ec',
      'editorLineNumber.activeForeground': '#244fe6',
      'editorCursor.foreground': '#d6491a',
      'editorGutter.background': '#f9f8f4',
    },
  });
}

export async function createCodeEditor({ container, initialFiles, activeFile, theme, onChange, onCursor, onDiagnostics }) {
  const models = new Map();
  let currentFile = activeFile;
  let editor = null;
  let monaco = null;
  let fallbackTa = null;
  let suppressChange = false;
  let autoClosingTag = false;

  const opts = { fontSize: 13, minimap: false, wordWrap: 'on', tabSize: 2 };

  try {
    // Suppress benign Monaco CancellationError rejections emitted when rapidly switching models/starters
    window.addEventListener('unhandledrejection', (ev) => {
      const r = ev.reason;
      if (r && (r.name === 'Canceled' || r.message === 'Canceled' || String(r) === 'Canceled')) {
        ev.preventDefault();
      }
    });

    monaco = await loadMonacoAmd();
    defineThemes(monaco);
    registerProProviders(monaco);

    // Relax JS diagnostics slightly so browser globals (React, Chart, THREE, gsap) don't false-flag
    monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: true,
      noSyntaxValidation: false,
    });
    monaco.languages.typescript.javascriptDefaults.setCompilerOptions({
      target: monaco.languages.typescript.ScriptTarget.ES2020,
      allowNonTsExtensions: true,
      allowJs: true,
      jsx: monaco.languages.typescript.JsxEmit.React,
    });

    const getOrCreateModel = (name, value) => {
      if (models.has(name)) return models.get(name);
      const uri = monaco.Uri.parse(`file:///${name}`);
      const existing = monaco.editor.getModel(uri);
      const m = existing || monaco.editor.createModel(value ?? '', languageForFile(name), uri);
      if (existing && value !== undefined && existing.getValue() !== value) {
        existing.setValue(value);
      }
      models.set(name, m);
      return m;
    };

    Object.entries(initialFiles).forEach(([k, v]) => getOrCreateModel(k, v));

    editor = monaco.editor.create(container, {
      model: getOrCreateModel(activeFile, initialFiles[activeFile] || ''),
      theme: theme === 'light' ? 'haking-light' : 'haking-dark',
      automaticLayout: true,
      fontFamily: "'JetBrains Mono', ui-monospace, Consolas, monospace",
      fontSize: opts.fontSize,
      fontLigatures: true,
      lineHeight: 20,
      tabSize: opts.tabSize,
      minimap: { enabled: opts.minimap },
      wordWrap: opts.wordWrap,
      smoothScrolling: true,
      cursorBlinking: 'smooth',
      cursorSmoothCaretAnimation: 'on',
      bracketPairColorization: { enabled: true },
      guides: { bracketPairs: true, indentation: true },
      colorDecorators: true,
      linkedEditing: true,
      stickyScroll: { enabled: true },
      tabCompletion: 'on',
      snippetSuggestions: 'top',
      suggestOnTriggerCharacters: true,
      quickSuggestions: { other: true, comments: false, strings: true },
      autoClosingBrackets: 'always',
      autoClosingQuotes: 'always',
      autoIndent: 'full',
      formatOnPaste: true,
      padding: { top: 12, bottom: 16 },
      scrollBeyondLastLine: false,
      renderWhitespace: 'selection',
    });

    // ---- HTML Auto-Close Tag (typing '>' after '<section class="hero"' inserts '</section>'!) ----
    editor.onDidChangeModelContent((ev) => {
      if (suppressChange) return;
      if (!autoClosingTag && ev.changes.length === 1 && ev.changes[0].text === '>') {
        const model = editor.getModel();
        const lang = model?.getLanguageId?.();
        if (lang === 'html' || lang === 'javascript') {
          const ch = ev.changes[0];
          const line = model.getLineContent(ch.range.startLineNumber);
          const before = line.slice(0, ch.range.startColumn);
          const after = line.slice(ch.range.startColumn);
          // Match an unclosed opening tag <tag ...> (not </tag>, not <tag/>, not <!--, not <!doctype)
          const openMatch = before.match(/<([a-zA-Z][a-zA-Z0-9-]*)(?:\s+[^<>]*)?>$/);
          if (openMatch && !before.endsWith('/>') && !before.endsWith('-->')) {
            const tag = openMatch[1];
            if (!VOID_HTML_TAGS.has(tag.toLowerCase()) && !after.startsWith(`</${tag}>`)) {
              autoClosingTag = true;
              const col = ch.range.startColumn + 1;
              const pos = new monaco.Position(ch.range.startLineNumber, col);
              editor.executeEdits('tuval-auto-close-tag', [
                { range: new monaco.Range(pos.lineNumber, pos.column, pos.lineNumber, pos.column), text: `</${tag}>` },
              ]);
              editor.setPosition(pos);
              autoClosingTag = false;
            }
          }
        }
      }
      onChange?.(currentFile, editor.getValue());
    });

    // ---- Instant Tab-Expand Emmet Action (works even when Suggest popup is closed!) ----
    editor.addCommand(
      monaco.KeyCode.Tab,
      () => {
        const model = editor.getModel();
        const sel = editor.getSelection();
        if (!model || !sel || !sel.isEmpty()) {
          editor.trigger('keyboard', 'tab', null);
          return;
        }
        const lang = model.getLanguageId();
        const line = model.getLineContent(sel.positionLineNumber);
        const prefix = line.slice(0, sel.positionColumn - 1);
        let abbr = '';
        let expanded = null;

        if (lang === 'html' && !/<[^>]*$/.test(prefix)) {
          const m = prefix.match(/([^\s<>]+)$/);
          if (m) {
            abbr = m[1];
            expanded = expandHtmlEmmet(abbr);
          }
        } else if (lang === 'css') {
          const m = prefix.match(/([a-z0-9-]+)$/);
          if (m) {
            abbr = m[1];
            expanded = expandCssEmmet(abbr);
          }
        }

        if (expanded && abbr) {
          const range = new monaco.Range(
            sel.positionLineNumber,
            sel.positionColumn - abbr.length,
            sel.positionLineNumber,
            sel.positionColumn
          );
          const snippetCtrl = editor.getContribution('snippetController2');
          if (snippetCtrl?.insert) {
            editor.executeEdits('tuval-emmet-clear', [{ range, text: '' }]);
            snippetCtrl.insert(expanded);
          } else {
            const plain = expanded.replace(/\$\{\d+:?([^}]*)\}|\$\d+/g, '$1');
            editor.executeEdits('tuval-emmet-insert', [{ range, text: plain }]);
          }
          return;
        }
        editor.trigger('keyboard', 'tab', null);
      },
      '!suggestWidgetVisible && !inSnippetMode'
    );

    editor.onDidChangeCursorPosition((e) => {
      onCursor?.(e.position.lineNumber, e.position.column);
    });

    monaco.editor.onDidChangeMarkers(() => {
      const m = editor.getModel();
      if (!m) return;
      const markers = monaco.editor.getModelMarkers({ resource: m.uri });
      const errs = markers.filter((x) => x.severity === monaco.MarkerSeverity.Error).length;
      const warns = markers.filter((x) => x.severity === monaco.MarkerSeverity.Warning).length;
      onDiagnostics?.(errs, warns);
    });

    return {
      isMonaco: true,
      openFile(name, content) {
        currentFile = name;
        const m = getOrCreateModel(name, content);
        if (content !== undefined && m.getValue() !== content) {
          suppressChange = true;
          m.setValue(content);
          suppressChange = false;
        }
        editor.setModel(m);
        editor.setScrollPosition({ scrollTop: 0, scrollLeft: 0 });
        editor.layout();
        editor.focus();
        const pos = editor.getPosition();
        if (pos) onCursor?.(pos.lineNumber, pos.column);
      },
      goToLine(name, lineNumber, column = 1, matchLength = 0) {
        if (name && name !== currentFile && models.has(name)) {
          currentFile = name;
          editor.setModel(models.get(name));
        }
        const ln = Math.max(1, Number(lineNumber) || 1);
        const col = Math.max(1, Number(column) || 1);
        editor.revealLineInCenter(ln);
        if (matchLength > 0) {
          editor.setSelection(new monaco.Range(ln, col, ln, col + matchLength));
        } else {
          editor.setPosition({ lineNumber: ln, column: col });
        }
        editor.focus();
      },
      syncAllFiles(filesObj, targetFile) {
        Object.entries(filesObj).forEach(([k, v]) => {
          const m = getOrCreateModel(k, v);
          if (m.getValue() !== v) {
            suppressChange = true;
            m.setValue(v);
            suppressChange = false;
          }
        });
        this.openFile(targetFile, filesObj[targetFile]);
        for (const [k, m] of [...models.entries()]) {
          if (!(k in filesObj)) {
            models.delete(k);
            setTimeout(() => {
              try {
                if (!m.isDisposed()) m.dispose();
              } catch { }
            }, 120);
          }
        }
      },
      setValue(text) {
        suppressChange = true;
        editor.setValue(text);
        suppressChange = false;
      },
      getValue() {
        return editor.getValue();
      },
      setTheme(mode) {
        monaco.editor.setTheme(mode === 'light' ? 'haking-light' : 'haking-dark');
      },
      getOptions() {
        return { ...opts };
      },
      updateOptions(partial) {
        Object.assign(opts, partial);
        editor.updateOptions({
          fontSize: opts.fontSize,
          lineHeight: Math.round(opts.fontSize * 1.54),
          minimap: { enabled: opts.minimap },
          wordWrap: opts.wordWrap,
          tabSize: opts.tabSize,
        });
      },
      triggerFind() {
        editor.getAction('actions.find')?.run();
      },
      triggerReplace() {
        editor.getAction('editor.action.startFindReplaceAction')?.run();
      },
      triggerSuggest() {
        editor.trigger('tuval', 'editor.action.triggerSuggest', {});
      },
      layout() {
        editor.layout();
      },
    };
  } catch (err) {
    console.warn('Monaco fallback active:', err);
    fallbackTa = document.createElement('textarea');
    fallbackTa.className = 'fallback-textarea';
    fallbackTa.spellcheck = false;
    fallbackTa.value = initialFiles[activeFile] || '';
    container.innerHTML = '';
    container.appendChild(fallbackTa);
    fallbackTa.addEventListener('input', () => onChange?.(currentFile, fallbackTa.value));

    return {
      isMonaco: false,
      openFile(name, content) {
        currentFile = name;
        fallbackTa.value = content ?? '';
      },
      goToLine() { },
      syncAllFiles(filesObj, targetFile) {
        currentFile = targetFile;
        fallbackTa.value = filesObj[targetFile] ?? '';
      },
      setValue(text) {
        fallbackTa.value = text;
      },
      getValue() {
        return fallbackTa.value;
      },
      setTheme() { },
      getOptions() {
        return { ...opts };
      },
      updateOptions(partial) {
        Object.assign(opts, partial);
        if (partial.fontSize) fallbackTa.style.fontSize = `${partial.fontSize}px`;
      },
      triggerFind() { },
      triggerReplace() { },
      triggerSuggest() { },
      layout() { },
    };
  }
}
