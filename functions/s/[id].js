// TUVAL v12.0 — Cloudflare Pages Function: GET /s/:id
// Ultra-fast Edge Redirector & Photo-Rich Live Mobile Preview Resolver (<15ms on edge cache hit!)

const ID_RE = /^([kd])-([A-Za-z0-9]{4,16})$/;
const ALLOWED_REDIRECT_RE = /^https:\/\/web\.haking\.tr\/|^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i;

function notFoundHtml(origin) {
  return new Response(
    `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bağlantı Bulunamadı | TUVAL</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#141413;color:#f5f3ec;font-family:system-ui,sans-serif;padding:24px;text-align:center}.card{max-width:420px;padding:28px;border-radius:16px;background:#1e1e1b;border:1px solid rgba(255,255,255,.12)}a{display:inline-block;margin-top:16px;padding:10px 20px;border-radius:10px;background:#2f5bff;color:#fff;text-decoration:none;font-weight:700}</style></head><body><div class="card"><h2>Önizleme Bağlantısı Bulunamadı</h2><p style="color:#a29f95">Bu kısa bağlantı süresi dolmuş veya hatalı olabilir.</p><a href="${origin}/">TUVAL Stüdyoyu Aç →</a></div></body></html>`,
    { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  );
}

export async function onRequestGet({ request, params, env }) {
  const origin = new URL(request.url).origin;
  const rawId = String(params?.id || '').trim();
  const m = rawId.match(ID_RE);
  if (!m) return notFoundHtml(origin);

  const [, prefix, slug] = m;
  let storedText = '';

  try {
    if (prefix === 'k' && env?.TUVAL_SHARES) {
      storedText = (await env.TUVAL_SHARES.get(rawId)) || '';
    } else if (prefix === 'd') {
      const res = await fetch(`https://dpaste.com/${slug}.txt`, {
        headers: { 'User-Agent': 'TUVAL-Studio/12.0 (+https://web.haking.tr)' },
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
    // Support raw URL strings safely too
    if (ALLOWED_REDIRECT_RE.test(storedText)) {
      record = { t: 'u', u: storedText };
    }
  }

  if (!record) return notFoundHtml(origin);

  // Mode 1: Instant 302 Redirect directly to TUVAL Preview / Studio / Encrypted Hash URL!
  if (record.t === 'u' && typeof record.u === 'string' && ALLOWED_REDIRECT_RE.test(record.u)) {
    return new Response(null, {
      status: 302,
      headers: {
        Location: record.u,
        'Cache-Control': 'public, max-age=3600',
      },
    });
  }

  // Mode 2: Full Photo-Rich Standalone Mobile Preview (with user's uploaded WebP photos intact!)
  if (record.t === 'h' && typeof record.h === 'string') {
    const studioBack =
      typeof record.u === 'string' && ALLOWED_REDIRECT_RE.test(record.u)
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
