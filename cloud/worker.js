/* 我的小屋：☁️ 線上存檔（Cloudflare Worker + Workers KV）
   ・要綁一個 KV 命名空間，變數名稱叫 SAVES
   ・存檔碼是 12 位數字；伺服器只存「存檔碼的雜湊」，看不出原本的碼
   ・每次上傳會多留一份紀錄，14 天後自動刪掉（家長可以還原）
   ・只接受下面 ALLOW 裡的網址來的請求 */
const ALLOW = ['https://heyucpa.github.io'];
const MAX = 4 * 1024 * 1024;          // 一份存檔最大 4MB
const HIST_TTL = 14 * 86400;          // 之前的紀錄留 14 天

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const okOrigin = ALLOW.includes(origin);
    const cors = { 'Access-Control-Allow-Origin': okOrigin ? origin : ALLOW[0], 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' };
    const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const url = new URL(req.url), p = url.pathname;
    if (p === '/') return json({ ok: 1, app: 'myhouse-cloud' });
    if (!okOrigin) return json({ err: 'origin' }, 403);
    if (!env.SAVES) return json({ err: 'kv' }, 500);
    let body = {};
    if (req.method === 'POST') {
      const txt = await req.text(); if (txt.length > MAX + 2000) return json({ err: 'big' }, 413);
      try { body = JSON.parse(txt); } catch (e) { return json({ err: 'json' }, 400); }
    }
    const code = String((req.method === 'POST' ? body.code : url.searchParams.get('code')) || '').replace(/\D/g, '');
    if (code.length !== 12) return json({ err: 'code' }, 400);
    const id = await sha(code + ':myhouse'), key = 's:' + id, hp = 'h:' + id + ':';

    if (p === '/meta') { const r = await env.SAVES.getWithMetadata(key); return json({ meta: r.value == null ? null : r.metadata }); }
    if (p === '/load') { const r = await env.SAVES.getWithMetadata(key); return json({ meta: r.value == null ? null : r.metadata, data: r.value }); }
    if (p === '/hist') { const l = await env.SAVES.list({ prefix: hp }); return json({ list: l.keys.map(k => k.metadata).filter(Boolean).sort((a, b) => b.ver - a.ver).slice(0, 20) }); }
    if (p === '/hload') { const v = parseInt(url.searchParams.get('ver'), 10); if (!(v > 0)) return json({ err: 'ver' }, 400); const r = await env.SAVES.getWithMetadata(hp + String(v).padStart(8, '0')); return json({ meta: r.value == null ? null : r.metadata, data: r.value }); }
    if (p === '/save' && req.method === 'POST') {
      const data = body.data; if (typeof data !== 'string' || data[0] !== '{' || data.length > MAX) return json({ err: 'data' }, 400);
      const cur = await env.SAVES.getWithMetadata(key), cm = cur.value == null ? null : cur.metadata;
      if (cm && !body.force && body.base !== cm.ver) return json({ err: 'conflict', meta: cm }, 409);   // 另一台已經有比較新的進度：不要蓋掉
      const meta = { ver: (cm ? cm.ver : 0) + 1, at: Date.now(), dev: String(body.dev || '').slice(0, 20), size: data.length };
      await env.SAVES.put(key, data, { metadata: meta });
      await env.SAVES.put(hp + String(meta.ver).padStart(8, '0'), data, { metadata: meta, expirationTtl: HIST_TTL });
      return json({ meta });
    }
    if (p === '/drop' && req.method === 'POST') {   // 換存檔碼：舊的碼拿不到東西了
      await env.SAVES.delete(key); const l = await env.SAVES.list({ prefix: hp }); for (const k of l.keys) await env.SAVES.delete(k.name);
      return json({ ok: 1 });
    }
    return json({ err: 'path' }, 404);
  }
};
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
