// TUVAL v12.0 — Client Short-Link & Tiny-QR Orchestrator
// Calls same-origin Cloudflare Pages Function (/api/s) to mint ultra-short ~34-char URLs
// (https://web.haking.tr/s/d-XXXXXXXXX) for ANY project size, including YouTube videos & uploaded photos!

const shortCache = new Map();

function hashKey(str = '') {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `${str.length}:${(h >>> 0).toString(36)}`;
}

export async function shortenShareForQr({ url = '', fullHtml = '', mode = 'preview' } = {}) {
  const cleanUrl = String(url || '').trim();
  if (!cleanUrl) return { ok: false, shortUrl: '', shortened: false };

  // Already super short (e.g. unmodified template ?view=preview&tpl=...) and no custom photo override
  if (!fullHtml && cleanUrl.length <= 135) {
    return { ok: true, shortUrl: cleanUrl, shortened: false, provider: 'direct-tiny' };
  }

  const key = hashKey(`${mode}|${cleanUrl}|${fullHtml}`);
  if (shortCache.has(key)) {
    return { ...shortCache.get(key), cached: true };
  }

  try {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 7500) : null;
    const res = await fetch('/api/s', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: cleanUrl,
        fullHtml: fullHtml && fullHtml.length <= 215_000 ? fullHtml : '',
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
          withPhotos: Boolean(fullHtml && mode === 'preview' && data.provider !== 'short-redirect'),
          provider: data.provider || 'edge',
        };
        shortCache.set(key, result);
        return result;
      }
    }
  } catch {}

  // Graceful fallback (e.g. local static dev server without Cloudflare Pages Functions)
  return { ok: false, shortUrl: cleanUrl, shortened: false, provider: 'local-fallback' };
}
