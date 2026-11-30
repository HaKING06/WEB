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

/**
 * Extracts ONLY user-modified / custom CSS rules (like #i7a2k{color:red}) that are NOT already
 * provided by buildBaseSiteCss(remixId). Keeps QR share links super tiny (~800-1500 chars)!
 */
export function extractExtraVisualCss(rawCss = '', remixId = 'swiss-paper') {
  const src = String(rawCss || '').trim();
  if (!src) return '';

  // Known base selectors from buildBaseSiteCss
  const baseCss = buildBaseSiteCss(remixId);
  const baseSelectors = new Set();
  const selRe = /([^{}]+)\{/g;
  let m;
  while ((m = selRe.exec(baseCss)) !== null) {
    const cleanSel = m[1].replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim();
    if (cleanSel) baseSelectors.add(cleanSel);
  }
  baseSelectors.add('*');
  baseSelectors.add('body');

  // Parse top-level rule blocks (keeping @media blocks only if non-base)
  const extraBlocks = [];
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
    const braceStart = src.indexOf('{', i);
    if (braceStart === -1) break;
    const selector = src.slice(i, braceStart).replace(/\s+/g, ' ').trim();
    let depth = 1;
    let j = braceStart + 1;
    while (j < len && depth > 0) {
      if (src[j] === '{') depth++;
      else if (src[j] === '}') depth--;
      j++;
    }
    const block = src.slice(i, j).trim();
    i = j;

    if (!selector) continue;
    if (selector.startsWith('@media')) {
      // Skip default responsive grid rule already inside buildBaseSiteCss
      if (block.includes('.tv-grid-3') && block.includes('grid-template-columns:1fr')) continue;
      if (block.includes('.tv-grid-3') && block.includes('grid-template-columns: 1fr')) continue;
    }
    if (baseSelectors.has(selector)) continue;
    extraBlocks.push(block);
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
    const extraCss = extractExtraVisualCss(rawCss, remixId);
    const fullCssRaw = `${buildBaseSiteCss(remixId, customPalette).trim()}${extraCss ? `\n\n/* Görsel Düzenleyici Özel Stilleri */\n${extraCss}` : ''}\n`;
    const cleanHtmlRaw = cleanVisualHtml(rawHtml, fullCssRaw);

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
