// VS Code Monaco Editor Integration (with custom Blueprint Dark/Light themes + multi-file models + graceful fallback)

const MONACO_BASE = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min';
const MONACO_CDN = `${MONACO_BASE}/vs`;

export function languageForFile(filename) {
  const ext = String(filename || '').split('.').pop().toLowerCase();
  if (ext === 'html' || ext === 'htm') return 'html';
  if (ext === 'css') return 'css';
  if (ext === 'js' || ext === 'mjs' || ext === 'jsx') return 'javascript';
  if (ext === 'ts' || ext === 'tsx') return 'typescript';
  if (ext === 'json') return 'json';
  if (ext === 'svg' || ext === 'xml') return 'xml';
  if (ext === 'md') return 'markdown';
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
      lineHeight: 21,
      tabSize: opts.tabSize,
      minimap: { enabled: opts.minimap },
      wordWrap: opts.wordWrap,
      smoothScrolling: true,
      cursorBlinking: 'smooth',
      bracketPairColorization: { enabled: true },
      padding: { top: 12, bottom: 16 },
      scrollBeyondLastLine: false,
      renderWhitespace: 'selection',
    });

    editor.onDidChangeModelContent(() => {
      if (suppressChange) return;
      onChange?.(currentFile, editor.getValue());
    });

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
      updateOptions(partial) {
        Object.assign(opts, partial);
        editor.updateOptions({
          fontSize: opts.fontSize,
          minimap: { enabled: opts.minimap },
          wordWrap: opts.wordWrap,
          tabSize: opts.tabSize,
        });
      },
      triggerFind() {
        editor.getAction('actions.find')?.run();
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
      updateOptions(partial) {
        if (partial.fontSize) fallbackTa.style.fontSize = `${partial.fontSize}px`;
      },
      triggerFind() { },
      layout() { },
    };
  }
}
