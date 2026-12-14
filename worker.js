// TUVAL v15.1 — 100% Native haking.tr URL Shortener & Static Assets Worker
// Zero third-party shorteners (NO TinyURL, NO dpaste, NO external domains!).
// Powered natively by Cloudflare Workers Free-Tier SQLite Durable Objects + Global Edge Cache:
// - POST /api/s           -> Mints ultra-short ~30-char https://web.haking.tr/s/xxxxxx links (up to 240 KB incl. photos & videos)
// - GET  /s/:code         -> <10ms Global Edge Cache + SQLite DO instant 302 redirect OR full photo/video standalone preview
// - GET  /api/s/stats/:id -> Scan/hit counter & expiry metadata for own haking.tr short links
// - GET  /api/s/health    -> Health & storage engine check
// - Everything else       -> Served directly from Cloudflare Workers Static Assets (env.ASSETS)

import { DurableObject } from 'cloudflare:workers';

const MAX_BYTES = 480_000;
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
const SHORT_ID_RE = /^[A-Za-z0-9]{5,12}$/;
const LEGACY_KV_ID_RE = /^k-[A-Za-z0-9]{4,16}$/;
const SAFE_PAGE_RE = /^[a-z0-9][a-z0-9._-]{0,60}\.html$/i;
const ALLOWED_ORIGIN_RE =
  /^https:\/\/(web\.)?haking\.tr\/|^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev\/|^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i;
const CODE_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';

function jsonResp(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function randomCode(len = 6) {
  const buf = new Uint8Array(len);
  crypto.getRandomValues(buf);
  let out = '';
  for (let i = 0; i < len; i++) out += CODE_ALPHABET[buf[i] % CODE_ALPHABET.length];
  return out;
}

async function sha256Hex(str) {
  const bytes = new TextEncoder().encode(str);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function notFoundHtml(origin) {
  return new Response(
    `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bağlantı Bulunamadı | TUVAL — web.haking.tr</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0c0d10;color:#f3f5f9;font-family:'Plus Jakarta Sans',system-ui,sans-serif;padding:24px;text-align:center}.card{max-width:420px;padding:30px;border-radius:18px;background:#121419;border:1px solid rgba(255,255,255,.12);box-shadow:0 24px 64px rgba(0,0,0,.55)}h2{margin:0 0 10px;font-size:1.25rem}p{margin:0;color:#848d9f;line-height:1.55;font-size:.92rem}a{display:inline-block;margin-top:20px;padding:11px 22px;border-radius:10px;background:linear-gradient(180deg,#6488ff,#4c74ff);color:#fff;text-decoration:none;font-weight:700;font-size:.9rem}</style></head><body><div class="card"><h2>Önizleme Bağlantısı Bulunamadı</h2><p>Bu <strong>web.haking.tr</strong> kısa bağlantısının 30 günlük süresi dolmuş veya kod hatalı olabilir.</p><a href="${origin}/">TUVAL Stüdyoyu Aç →</a></div></body></html>`,
    { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  );
}

// ============================================================================
// Native Cloudflare SQLite Durable Object — 100% Own haking.tr Shortener DB
// Free Plan: 5 GB SQLite storage · 5M reads/day · 100K writes/day · 0ms sync
// ============================================================================
export class TuvalShortener extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.schemaReady = false;
  }

  ensureSchema() {
    if (this.schemaReady) return;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS shorts (
        code TEXT PRIMARY KEY,
        hash TEXT NOT NULL,
        payload TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        expires_at INTEGER NOT NULL,
        hits INTEGER NOT NULL DEFAULT 0
      );
      CREATE INDEX IF NOT EXISTS idx_shorts_hash ON shorts(hash);
      CREATE INDEX IF NOT EXISTS idx_shorts_exp ON shorts(expires_at);
    `);
    this.schemaReady = true;
  }

  async fetch(request) {
    this.ensureSchema();
    const url = new URL(request.url);
    const now = Date.now();

    // Store or deduplicate a short link
    if (url.pathname === '/put' && request.method === 'POST') {
      const { payload, hash } = await request.json();
      if (!payload || !hash) return jsonResp({ ok: false, error: 'Missing payload' }, 400);

      // Opportunistic expired row cleanup (keep DB lean forever)
      if ((now & 15) === 0) {
        this.sql.exec('DELETE FROM shorts WHERE expires_at < ?', now);
      }

      const newExpiry = now + TTL_MS;

      // Exact content-hash deduplication: reuse same ultra-short code if identical!
      const existing = this.sql
        .exec('SELECT code FROM shorts WHERE hash = ? AND expires_at > ? LIMIT 1', hash, now)
        .toArray();
      if (existing.length > 0) {
        const code = String(existing[0].code);
        this.sql.exec('UPDATE shorts SET expires_at = ? WHERE code = ?', newExpiry, code);
        return jsonResp({ ok: true, code, deduped: true, expiresAt: newExpiry });
      }

      // Generate collision-free 6-char code (~887 million combinations)
      let code = '';
      for (let attempt = 0; attempt < 8; attempt++) {
        const candidate = randomCode(attempt < 5 ? 6 : 7);
        const dup = this.sql.exec('SELECT 1 FROM shorts WHERE code = ? LIMIT 1', candidate).toArray();
        if (dup.length === 0) {
          code = candidate;
          break;
        }
      }
      if (!code) code = randomCode(8);

      this.sql.exec(
        'INSERT INTO shorts (code, hash, payload, created_at, expires_at, hits) VALUES (?, ?, ?, ?, ?, 0)',
        code,
        hash,
        payload,
        now,
        newExpiry
      );

      return jsonResp({ ok: true, code, deduped: false, expiresAt: newExpiry });
    }

    // Resolve a short link & increment hit counter
    if (url.pathname === '/get' && request.method === 'GET') {
      const code = String(url.searchParams.get('code') || '').trim();
      if (!code) return jsonResp({ ok: false }, 400);

      const rows = this.sql
        .exec('SELECT payload, expires_at, hits FROM shorts WHERE code = ? LIMIT 1', code)
        .toArray();
      if (rows.length === 0) return jsonResp({ ok: false }, 404);

      const row = rows[0];
      if (Number(row.expires_at) < now) {
        this.sql.exec('DELETE FROM shorts WHERE code = ?', code);
        return jsonResp({ ok: false, expired: true }, 404);
      }

      this.sql.exec('UPDATE shorts SET hits = hits + 1 WHERE code = ?', code);
      return jsonResp({
        ok: true,
        payload: String(row.payload),
        hits: Number(row.hits || 0) + 1,
        expiresAt: Number(row.expires_at),
      });
    }

    // Read-only link stats
    if (url.pathname === '/stats' && request.method === 'GET') {
      const code = String(url.searchParams.get('code') || '').trim();
      if (!code) return jsonResp({ ok: false }, 400);

      const rows = this.sql
        .exec('SELECT created_at, expires_at, hits, length(payload) AS bytes FROM shorts WHERE code = ? LIMIT 1', code)
        .toArray();
      if (rows.length === 0) return jsonResp({ ok: false }, 404);

      const row = rows[0];
      return jsonResp({
        ok: true,
        code,
        hits: Number(row.hits || 0),
        bytes: Number(row.bytes || 0),
        createdAt: Number(row.created_at),
        expiresAt: Number(row.expires_at),
      });
    }

    return jsonResp({ ok: false, error: 'Unknown DO route' }, 404);
  }
}

function getShortenerStub(env) {
  if (!env || !env.TUVAL_SHORTS) return null;
  const id = env.TUVAL_SHORTS.idFromName('haking-web-shorts-v1');
  return env.TUVAL_SHORTS.get(id);
}

async function handleShortenPost(request, env) {
  try {
    const rawText = await request.text();
    if (!rawText || rawText.length > MAX_BYTES) {
      return jsonResp({ ok: false, error: 'Payload too large (max 480 KB).' }, 413);
    }

    let body;
    try {
      body = JSON.parse(rawText);
    } catch {
      return jsonResp({ ok: false, error: 'Invalid JSON payload.' }, 400);
    }

    const targetUrl = String(body.url || '').trim();
    const fullHtml = typeof body.fullHtml === 'string' ? body.fullHtml : '';
    const cleanMode = Boolean(body.clean);
    const mode = String(body.mode || 'preview');

    if (!targetUrl || !ALLOWED_ORIGIN_RE.test(targetUrl)) {
      return jsonResp({ ok: false, error: 'Only web.haking.tr links can be shortened.' }, 400);
    }

    let cleanPages = null;
    if (mode === 'preview' && body.pages && typeof body.pages === 'object') {
      const entries = Object.entries(body.pages).filter(
        ([k, v]) => SAFE_PAGE_RE.test(k) && typeof v === 'string' && v.includes('<html')
      );
      if (entries.length > 0) {
        const mapped = Object.fromEntries(entries.slice(0, 12));
        if (JSON.stringify(mapped).length <= 440_000) cleanPages = mapped;
      }
    }

    const record = cleanPages
      ? { t: 'm', p: cleanPages, u: targetUrl, c: cleanMode }
      : mode === 'preview' && fullHtml && fullHtml.length <= 440_000 && fullHtml.includes('<html')
        ? { t: 'h', h: fullHtml, u: targetUrl, c: cleanMode }
        : { t: 'u', u: targetUrl };

    const serialized = JSON.stringify(record);
    const reqOrigin = new URL(request.url).origin;

    // Primary: 100% Own haking.tr SQLite Durable Object (Free Tier, 0ms global consistency, zero 3rd-party!)
    const stub = getShortenerStub(env);
    if (stub) {
      const hash = await sha256Hex(serialized);
      const doRes = await stub.fetch('https://do.internal/put', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ payload: serialized, hash }),
      });
      if (doRes.ok) {
        const data = await doRes.json();
        if (data?.ok && data.code) {
          return jsonResp({
            ok: true,
            id: data.code,
            shortUrl: `${reqOrigin}/s/${data.code}`,
            provider: 'haking-edge-sql',
            deduped: Boolean(data.deduped),
            bytes: serialized.length,
            expiresAt: data.expiresAt,
          });
        }
      }
    }

    // Secondary (Optional): Native Cloudflare KV binding if manually configured
    if (env && env.TUVAL_SHARES && typeof env.TUVAL_SHARES.put === 'function') {
      const code = `k-${randomCode(6)}`;
      await env.TUVAL_SHARES.put(code, serialized, { expirationTtl: 60 * 60 * 24 * 30 });
      return jsonResp({
        ok: true,
        id: code,
        shortUrl: `${reqOrigin}/s/${code}`,
        provider: 'haking-kv',
        bytes: serialized.length,
      });
    }

    return jsonResp({ ok: false, error: 'haking.tr shortener storage binding unavailable.' }, 503);
  } catch (err) {
    return jsonResp({ ok: false, error: err?.message || 'Unexpected error.' }, 500);
  }
}

function rewriteMultiPageLinks(html, code, pageKeys) {
  if (!pageKeys.length) return html;
  const keySet = new Set(pageKeys.map((k) => k.toLowerCase()));
  return String(html || '').replace(/(href|data-href)=(["'])([^"']+)\2/gi, (full, attr, q, rawVal) => {
    const val = String(rawVal || '').trim();
    if (!val || /^(https?:|mailto:|tel:|#|\/)/i.test(val)) return full;
    const cleaned = val.replace(/^\.\//, '');
    const [filePart, hashPart] = cleaned.split('#');
    if (keySet.has(filePart.toLowerCase())) {
      const target = filePart.toLowerCase() === 'index.html' ? `/s/${code}` : `/s/${code}/${filePart}`;
      return `${attr}=${q}${target}${hashPart ? `#${hashPart}` : ''}${q}`;
    }
    return full;
  });
}

async function handleShortResolveGet(request, rawPath, env, ctx) {
  const reqUrl = new URL(request.url);
  const origin = reqUrl.origin;
  const segments = String(rawPath || '').replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  const cleanId = String(segments[0] || '').trim();
  const reqPage = segments[1] ? decodeURIComponent(segments[1]).trim() : 'index.html';
  const isNativeId = SHORT_ID_RE.test(cleanId);
  const isLegacyKvId = LEGACY_KV_ID_RE.test(cleanId);
  if (!isNativeId && !isLegacyKvId) return notFoundHtml(origin);
  if (segments.length > 1 && !SAFE_PAGE_RE.test(reqPage)) return notFoundHtml(origin);

  const isCleanQuery = reqUrl.searchParams.get('clean') === '1';

  // Fast Path: Cloudflare Global Edge Cache (<10ms worldwide!)
  const edgeCache = typeof caches !== 'undefined' ? caches.default : null;
  const cachePath = segments.length > 1 ? `/s/${cleanId}/${reqPage}` : `/s/${cleanId}`;
  const cacheKey = new Request(`${origin}${cachePath}?v=20${isCleanQuery ? '&clean=1' : ''}`, { method: 'GET' });
  if (edgeCache && request.method === 'GET') {
    try {
      const cached = await edgeCache.match(cacheKey);
      if (cached) return cached;
    } catch {}
  }

  let storedText = '';
  try {
    if (isNativeId) {
      const stub = getShortenerStub(env);
      if (stub) {
        const doRes = await stub.fetch(`https://do.internal/get?code=${encodeURIComponent(cleanId)}`);
        if (doRes.ok) {
          const data = await doRes.json();
          if (data?.ok && data.payload) storedText = data.payload;
        }
      }
    } else if (isLegacyKvId && env?.TUVAL_SHARES) {
      storedText = (await env.TUVAL_SHARES.get(cleanId)) || '';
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

  let response = null;

  if (record.t === 'u' && typeof record.u === 'string' && ALLOWED_ORIGIN_RE.test(record.u)) {
    response = new Response(null, {
      status: 302,
      headers: {
        Location: record.u,
        'Cache-Control': 'public, max-age=3600',
        'X-Powered-By': 'TUVAL haking.tr Edge',
      },
    });
  } else if ((record.t === 'h' && typeof record.h === 'string') || (record.t === 'm' && record.p && typeof record.p === 'object')) {
    const isMulti = record.t === 'm';
    const pageKeys = isMulti ? Object.keys(record.p) : [];
    let pageHtml = isMulti
      ? record.p[reqPage] || record.p['index.html'] || record.p[pageKeys[0]] || ''
      : record.h;
    if (!pageHtml) return notFoundHtml(origin);
    if (isMulti) {
      pageHtml = rewriteMultiPageLinks(pageHtml, cleanId, pageKeys);
    }
    const hideBadge = Boolean(record.c || isCleanQuery);
    const badgeHtml = hideBadge
      ? ''
      : `<div id="tuval-s-badge" style="position:fixed;right:12px;bottom:12px;z-index:2147483647;display:inline-flex;align-items:center;gap:8px;padding:6px 10px 6px 12px;border-radius:99px;background:rgba(12,13,18,.92);color:#f3f5f9;border:1px solid rgba(255,255,255,.15);font:600 12px/1 'Plus Jakarta Sans',system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.42);backdrop-filter:blur(12px)"><a href="${origin}/" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:7px;color:#f3f5f9;text-decoration:none"><span style="width:7px;height:7px;border-radius:50%;background:#4c74ff;box-shadow:0 0 8px #4c74ff;display:inline-block"></span><span><strong>TUVAL</strong> ile yapıldı</span><span style="color:#fff;background:linear-gradient(180deg,#6488ff,#4c74ff);padding:4px 9px;border-radius:99px;font-size:11px;font-weight:700">Ücretsiz Site Kur →</span></a><button onclick="this.parentElement.remove()" aria-label="Kapat" style="border:0;background:transparent;color:#848d9f;cursor:pointer;font-size:14px;padding:0 3px">✕</button></div>`;
    const finalHtml = badgeHtml
      ? /<\/body>/i.test(pageHtml)
        ? pageHtml.replace(/<\/body>/i, `${badgeHtml}</body>`)
        : `${pageHtml}${badgeHtml}`
      : pageHtml;

    response = new Response(finalHtml, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
        'X-Robots-Tag': 'noindex, nofollow',
        'X-Powered-By': 'TUVAL haking.tr Edge',
      },
    });
  }

  if (!response) return notFoundHtml(origin);

  // Cache on Cloudflare Edge asynchronously so repeat scans resolve in <10ms
  if (edgeCache && request.method === 'GET') {
    const putPromise = edgeCache.put(cacheKey, response.clone()).catch(() => {});
    if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(putPromise);
  }

  return response;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/s' && request.method === 'POST') {
      return handleShortenPost(request, env);
    }

    if (url.pathname === '/api/s/health' && request.method === 'GET') {
      return jsonResp({
        ok: true,
        service: 'haking-shortener',
        engine: env?.TUVAL_SHORTS ? 'cloudflare-sqlite-do' : env?.TUVAL_SHARES ? 'cloudflare-kv' : 'none',
        domain: url.origin,
      });
    }

    if (url.pathname.startsWith('/api/s/stats/') && request.method === 'GET') {
      const code = decodeURIComponent(url.pathname.slice('/api/s/stats/'.length).replace(/\/+$/, ''));
      if (!SHORT_ID_RE.test(code)) return jsonResp({ ok: false, error: 'Invalid code' }, 400);
      const stub = getShortenerStub(env);
      if (!stub) return jsonResp({ ok: false, error: 'Storage unavailable' }, 503);
      return stub.fetch(`https://do.internal/stats?code=${encodeURIComponent(code)}`);
    }

    if (url.pathname.startsWith('/s/') && (request.method === 'GET' || request.method === 'HEAD')) {
      const id = decodeURIComponent(url.pathname.slice(3).replace(/\/+$/, ''));
      return handleShortResolveGet(request, id, env, ctx);
    }

    if (env && env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },
};
