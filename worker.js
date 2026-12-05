// TUVAL v14.0 — Cloudflare Module Worker with Static Assets
// Handles:
// - POST /api/s       -> Ultra-short ~34-char Mini-QR link generator (up to 240 KB incl. videos & photos)
// - GET  /s/:id       -> Instant Edge 302 Redirector / Standalone Photo-Rich Live Mobile Preview
// - Everything else   -> Served directly from Cloudflare Workers Static Assets (env.ASSETS)

const MAX_BYTES = 240_000;
const ID_RE = /^([kd])-([A-Za-z0-9]{4,16})$/;
const ALLOWED_ORIGIN_RE = /^https:\/\/web\.haking\.tr\/|^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i;

function jsonResp(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function randomCode(len = 8) {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  const buf = new Uint8Array(len);
  crypto.getRandomValues(buf);
  let out = '';
  for (let i = 0; i < len; i++) out += chars[buf[i] % chars.length];
  return out;
}

function notFoundHtml(origin) {
  return new Response(
    `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bağlantı Bulunamadı | TUVAL</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#141413;color:#f5f3ec;font-family:system-ui,sans-serif;padding:24px;text-align:center}.card{max-width:420px;padding:28px;border-radius:16px;background:#1e1e1b;border:1px solid rgba(255,255,255,.12)}a{display:inline-block;margin-top:16px;padding:10px 20px;border-radius:10px;background:#2f5bff;color:#fff;text-decoration:none;font-weight:700}</style></head><body><div class="card"><h2>Önizleme Bağlantısı Bulunamadı</h2><p style="color:#a29f95">Bu kısa bağlantı süresi dolmuş veya hatalı olabilir.</p><a href="${origin}/">TUVAL Stüdyoyu Aç →</a></div></body></html>`,
    { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  );
}

async function handleShortenPost(request, env) {
  try {
    const rawText = await request.text();
    if (!rawText || rawText.length > MAX_BYTES) {
      return jsonResp({ ok: false, error: 'Payload too large (max 240 KB).' }, 413);
    }

    let body;
    try {
      body = JSON.parse(rawText);
    } catch {
      return jsonResp({ ok: false, error: 'Invalid JSON payload.' }, 400);
    }

    const targetUrl = String(body.url || '').trim();
    const fullHtml = typeof body.fullHtml === 'string' ? body.fullHtml : '';
    const mode = String(body.mode || 'preview');

    if (!targetUrl || !ALLOWED_ORIGIN_RE.test(targetUrl)) {
      return jsonResp({ ok: false, error: 'Only web.haking.tr links can be shortened.' }, 400);
    }

    const record =
      mode === 'preview' && fullHtml && fullHtml.length <= 215_000 && fullHtml.includes('<html')
        ? { t: 'h', h: fullHtml, u: targetUrl }
        : { t: 'u', u: targetUrl };

    const serialized = JSON.stringify(record);
    const reqOrigin = new URL(request.url).origin;

    // Tier 1: Native Cloudflare KV (optional TUVAL_SHARES binding)
    if (env && env.TUVAL_SHARES && typeof env.TUVAL_SHARES.put === 'function') {
      const code = `k-${randomCode(7)}`;
      await env.TUVAL_SHARES.put(code, serialized, { expirationTtl: 60 * 60 * 24 * 30 });
      return jsonResp({
        ok: true,
        id: code,
        shortUrl: `${reqOrigin}/s/${code}`,
        provider: 'cloudflare-kv',
        bytes: serialized.length,
      });
    }

    // Tier 2: Zero-Config Global Edge Bridge (dpaste.com 30-day store -> same-domain /s/d-XXXX)
    try {
      const form = new URLSearchParams();
      form.set('content', serialized);
      form.set('syntax', 'text');
      form.set('expiry_days', '30');
      form.set('title', 'tuval-share');

      const dpRes = await fetch('https://dpaste.com/api/v2/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'TUVAL-Studio/14.0 (+https://web.haking.tr)',
        },
        body: form.toString(),
      });

      if (dpRes.ok) {
        const dpUrl = (await dpRes.text()).trim();
        const m = dpUrl.match(/dpaste\.com\/([A-Za-z0-9]{4,16})\/?$/i);
        if (m) {
          const code = `d-${m[1]}`;
          return jsonResp({
            ok: true,
            id: code,
            shortUrl: `${reqOrigin}/s/${code}`,
            provider: 'edge-bridge',
            bytes: serialized.length,
          });
        }
      }
    } catch {}

    // Tier 3: Instant Redirect Failover (TinyURL / clck.ru) for URL-only links <= 5000 chars
    if (record.t === 'u' && targetUrl.length <= 5000) {
      const shorteners = [
        `https://tinyurl.com/api-create.php?url=${encodeURIComponent(targetUrl)}`,
        `https://clck.ru/--?url=${encodeURIComponent(targetUrl)}`,
      ];
      for (const endpoint of shorteners) {
        try {
          const r = await fetch(endpoint, {
            headers: { 'User-Agent': 'TUVAL-Studio/14.0 (+https://web.haking.tr)' },
          });
          if (r.ok) {
            const sUrl = (await r.text()).trim();
            if (/^https?:\/\/\S{8,80}$/i.test(sUrl)) {
              return jsonResp({ ok: true, shortUrl: sUrl, provider: 'short-redirect', bytes: targetUrl.length });
            }
          }
        } catch {}
      }
    }

    return jsonResp({ ok: false, error: 'Short-link providers temporarily unavailable.' }, 503);
  } catch (err) {
    return jsonResp({ ok: false, error: err?.message || 'Unexpected error.' }, 500);
  }
}

async function handleShortResolveGet(request, rawId, env) {
  const origin = new URL(request.url).origin;
  const cleanId = String(rawId || '').trim();
  const m = cleanId.match(ID_RE);
  if (!m) return notFoundHtml(origin);

  const [, prefix, slug] = m;
  let storedText = '';

  try {
    if (prefix === 'k' && env?.TUVAL_SHARES) {
      storedText = (await env.TUVAL_SHARES.get(cleanId)) || '';
    } else if (prefix === 'd') {
      const res = await fetch(`https://dpaste.com/${slug}.txt`, {
        headers: { 'User-Agent': 'TUVAL-Studio/14.0 (+https://web.haking.tr)' },
        cf: { cacheTtl: 86400, cacheEverything: true },
      });
      if (res.ok) storedText = (await res.text()).trim();
    }
  } catch {
    return notFoundHtml(origin);
  }

  if (!storedText) return notFoundHtml(origin);

  let record = null;
  try {
    record = JSON.parse(storedText);
  } catch {
    if (ALLOWED_ORIGIN_RE.test(storedText)) {
      record = { t: 'u', u: storedText };
    }
  }
  if (!record) return notFoundHtml(origin);

  if (record.t === 'u' && typeof record.u === 'string' && ALLOWED_ORIGIN_RE.test(record.u)) {
    return new Response(null, {
      status: 302,
      headers: {
        Location: record.u,
        'Cache-Control': 'public, max-age=3600',
      },
    });
  }

  if (record.t === 'h' && typeof record.h === 'string') {
    const studioBack =
      typeof record.u === 'string' && ALLOWED_ORIGIN_RE.test(record.u)
        ? record.u.replace('?view=preview', '?mode=visual')
        : `${origin}/`;
    const badgeHtml = `<div id="tuval-s-badge" style="position:fixed;right:12px;bottom:12px;z-index:2147483647;display:inline-flex;align-items:center;gap:8px;padding:6px 10px 6px 12px;border-radius:99px;background:rgba(20,20,19,.9);color:#f5f3ec;border:1px solid rgba(255,255,255,.18);font:600 12px/1 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35);backdrop-filter:blur(8px)"><span>TUVAL Önizleme</span><a href="${studioBack.replace(/"/g, '&quot;')}" style="color:#fff;background:#2f5bff;padding:5px 9px;border-radius:99px;text-decoration:none;font-size:11px">Stüdyoda Aç</a><button onclick="this.parentElement.remove()" aria-label="Kapat" style="border:0;background:transparent;color:#a29f95;cursor:pointer;font-size:14px;padding:0 3px">✕</button></div>`;
    const finalHtml = /<\/body>/i.test(record.h)
      ? record.h.replace(/<\/body>/i, `${badgeHtml}</body>`)
      : `${record.h}${badgeHtml}`;

    return new Response(finalHtml, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  return notFoundHtml(origin);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/s' && request.method === 'POST') {
      return handleShortenPost(request, env);
    }

    if (url.pathname.startsWith('/s/') && (request.method === 'GET' || request.method === 'HEAD')) {
      const id = decodeURIComponent(url.pathname.slice(3).replace(/\/+$/, ''));
      return handleShortResolveGet(request, id, env);
    }

    if (env && env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },
};
