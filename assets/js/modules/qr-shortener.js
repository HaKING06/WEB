// TUVAL v15.1 — 100% Native haking.tr Short-Link & Tiny-QR Orchestrator
// Calls same-origin Cloudflare Worker SQLite Durable Object (/api/s) to mint ultra-short ~30-char URLs
// (https://web.haking.tr/s/xxxxxx) for ANY project size — ZERO TinyURL or third-party redirects!

const shortCache = new Map();

function hashKey(str = '') {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `${str.length}:${(h >>> 0).toString(36)}`;
}

export async function shortenShareForQr({ url = '', fullHtml = '', pages = null, clean = false, mode = 'preview' } = {}) {
  const cleanUrl = String(url || '').trim();
  if (!cleanUrl) return { ok: false, shortUrl: '', shortened: false };

  const hasPagesMap = pages && typeof pages === 'object' && Object.keys(pages).length > 1;
  // Already super short (e.g. unmodified template ?view=preview&tpl=...) and no custom photo override or multipage
  if (!fullHtml && !hasPagesMap && cleanUrl.length <= 135) {
    return { ok: true, shortUrl: cleanUrl, shortened: false, provider: 'direct-tiny' };
  }

  const pagesJson = hasPagesMap ? JSON.stringify(pages) : '';
  const sendPages = hasPagesMap && pagesJson.length <= 430_000 ? pages : null;
  const key = hashKey(`${mode}|${clean ? '1' : '0'}|${cleanUrl}|${fullHtml}|${pagesJson}`);
  if (shortCache.has(key)) {
    return { ...shortCache.get(key), cached: true };
  }

  try {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 8500) : null;
    const res = await fetch('/api/s', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: cleanUrl,
        fullHtml: !sendPages && fullHtml && fullHtml.length <= 430_000 ? fullHtml : '',
        pages: sendPages,
        clean: Boolean(clean),
        mode,
      }),
      signal: ctrl?.signal,
    });
    if (timer) clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      if (data && data.ok && data.shortUrl) {
        const result = {
          ok: true,
          shortUrl: data.shortUrl,
          shortened: true,
          withPhotos: Boolean((fullHtml || sendPages) && mode === 'preview'),
          multiPageCount: sendPages ? Object.keys(sendPages).length : 1,
          provider: data.provider || 'haking-edge-sql',
        };
        shortCache.set(key, result);
        return result;
      }
    }
  } catch {}

  // Graceful fallback (e.g. local static dev server without Cloudflare Workers)
  return { ok: false, shortUrl: cleanUrl, shortened: false, provider: 'local-fallback' };
}
