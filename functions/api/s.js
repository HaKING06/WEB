// TUVAL v12.0 — Cloudflare Pages Function: POST /api/s
// Converts ANY long TUVAL preview/studio/encrypted URL (or photo-rich HTML up to 240 KB)
// into a tiny ~34-char same-domain link: https://web.haking.tr/s/d-XXXXXXXXX (or KV k-XXXXXXXX)

const MAX_BYTES = 240_000;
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

export async function onRequestPost({ request, env }) {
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

    // Store full rendered HTML when user uploaded custom photos & requested mobile preview
    const record =
      mode === 'preview' && fullHtml && fullHtml.length <= 215_000 && fullHtml.includes('<html')
        ? { t: 'h', h: fullHtml, u: targetUrl }
        : { t: 'u', u: targetUrl };

    const serialized = JSON.stringify(record);
    const reqOrigin = new URL(request.url).origin;

    // Tier 1: Native Cloudflare KV (if TUVAL_SHARES KV namespace is bound in Pages Settings)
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

    // Tier 2: Zero-Config Global Edge Bridge (dpaste.com 30-day text store -> same-domain /s/d-XXXX)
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
          'User-Agent': 'TUVAL-Studio/12.0 (+https://web.haking.tr)',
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
            headers: { 'User-Agent': 'TUVAL-Studio/12.0 (+https://web.haking.tr)' },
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
