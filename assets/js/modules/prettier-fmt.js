// Real Prettier 3 AST Code Formatter (vendored locally in assets/vendor/prettier-*.js)

export async function formatWithPrettier(filename, code) {
  const prettier = window.prettier;
  const plugins = window.prettierPlugins;
  if (!prettier || !plugins) {
    return String(code || '').replace(/\r\n/g, '\n').trim() + '\n';
  }

  const ext = String(filename || '').split('.').pop().toLowerCase();
  let parser = null;
  const activePlugins = [];

  if (ext === 'html' || ext === 'htm' || ext === 'svg') {
    parser = 'html';
    if (plugins.html) activePlugins.push(plugins.html);
    if (plugins.postcss) activePlugins.push(plugins.postcss);
    if (plugins.babel) activePlugins.push(plugins.babel);
    if (plugins.estree) activePlugins.push(plugins.estree);
  } else if (ext === 'css') {
    parser = 'css';
    if (plugins.postcss) activePlugins.push(plugins.postcss);
  } else if (ext === 'js' || ext === 'mjs' || ext === 'jsx') {
    parser = 'babel';
    if (plugins.babel) activePlugins.push(plugins.babel);
    if (plugins.estree) activePlugins.push(plugins.estree);
  } else if (ext === 'json') {
    return JSON.stringify(JSON.parse(code), null, 2) + '\n';
  } else {
    return code;
  }

  return await prettier.format(code, {
    parser,
    plugins: activePlugins,
    semi: true,
    singleQuote: true,
    tabWidth: 2,
    printWidth: 100,
  });
}
