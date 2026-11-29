// Zero-dependency lightweight syntax highlighter + line numbers + Tab indent for HTML, CSS, JS

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

function highlightHTML(src) {
  let out = esc(src);
  out = out.replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="tok-comm">$1</span>');
  out = out.replace(
    /(&lt;\/?)([a-zA-Z0-9-]+)([\s\S]*?)(\/?&gt;)/g,
    (_, open, tag, attrs, close) => {
      const coloredAttrs = attrs.replace(
        /([a-zA-Z0-9:-]+)(=)(&quot;|"|')([\s\S]*?)(\3)/g,
        '<span class="tok-attr">$1</span>$2<span class="tok-str">$3$4$5</span>'
      );
      return `<span class="tok-tag">${open}${tag}</span>${coloredAttrs}<span class="tok-tag">${close}</span>`;
    }
  );
  return out;
}

function highlightCSS(src) {
  let out = esc(src);
  out = out.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="tok-comm">$1</span>');
  out = out.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g, '<span class="tok-str">$1</span>');
  out = out.replace(/(^|\s|;|{)([a-zA-Z-]+)(\s*:)/g, '$1<span class="tok-prop">$2</span>$3');
  out = out.replace(/(\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|%|ms|s|deg|fr)?\b|#[0-9a-fA-F]{3,8}\b)/g, '<span class="tok-num">$1</span>');
  out = out.replace(/(@[a-zA-Z-]+)/g, '<span class="tok-kw">$1</span>');
  return out;
}

function highlightJS(src) {
  let out = esc(src);
  const tokens = [];
  const stash = (cls, match) => {
    const id = `\u0000TOK${tokens.length}\u0000`;
    tokens.push(`<span class="${cls}">${match}</span>`);
    return id;
  };

  out = out.replace(/(\/\*[\s\S]*?\*\/|\/\/[^\n]*)/g, (m) => stash('tok-comm', m));
  out = out.replace(/(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g, (m) => stash('tok-str', m));
  out = out.replace(
    /\b(const|let|var|function|return|if|else|for|while|switch|case|break|continue|new|class|extends|async|await|try|catch|finally|throw|true|false|null|undefined|import|export|from|of|in|typeof)\b/g,
    '<span class="tok-kw">$1</span>'
  );
  out = out.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
  out = out.replace(/\u0000TOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
  return out;
}

export function highlightCode(lang, code) {
  const safe = code.endsWith('\n') ? `${code} ` : code;
  if (lang === 'html') return highlightHTML(safe);
  if (lang === 'css') return highlightCSS(safe);
  return highlightJS(safe);
}

export function renderLineNumbers(code) {
  const count = Math.max(1, code.split('\n').length);
  let out = '';
  for (let i = 1; i <= count; i++) out += `${i}\n`;
  return out;
}

export function formatCode(lang, code) {
  // Lightweight safe normalizer: trim trailing spaces, normalize tabs to 2 spaces & collapse excessive blank lines
  const lines = String(code || '')
    .replace(/\r\n/g, '\n')
    .replace(/\t/g, '  ')
    .split('\n')
    .map((l) => l.replace(/[ \t]+$/g, ''));

  const cleaned = [];
  let blankRun = 0;
  for (const line of lines) {
    if (line === '') {
      blankRun += 1;
      if (blankRun <= 1) cleaned.push(line);
    } else {
      blankRun = 0;
      cleaned.push(line);
    }
  }
  void lang;
  return cleaned.join('\n').trim() + '\n';
}

export function attachEditorBehaviors(textarea, onChange) {
  textarea.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const val = textarea.value;
      if (e.shiftKey) {
        // Outdent current line by up to 2 spaces
        const lineStart = val.lastIndexOf('\n', start - 1) + 1;
        if (val.slice(lineStart, lineStart + 2) === '  ') {
          textarea.value = val.slice(0, lineStart) + val.slice(lineStart + 2);
          textarea.selectionStart = Math.max(lineStart, start - 2);
          textarea.selectionEnd = Math.max(lineStart, end - 2);
          onChange();
        }
      } else {
        textarea.value = val.slice(0, start) + '  ' + val.slice(end);
        textarea.selectionStart = textarea.selectionEnd = start + 2;
        onChange();
      }
    }
  });
}
