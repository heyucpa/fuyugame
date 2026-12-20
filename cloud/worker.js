/* 我的小屋：☁️ 線上存檔（Cloudflare Worker + Workers KV）
   ・要綁一個 KV 命名空間，變數名稱叫 SAVES
   ・存檔碼：12 位數字（自動產生），或自己取的「暗號」（8～24 個英文字母＋數字，大小寫不分）
   ・伺服器只存「存檔碼的雜湊」，看不出原本的碼
   ・防猜鎖（GUESS：Cloudflare 的 rate limit）：同一個 IP 每分鐘 60 點；找得到的存檔每次 1 點、找不到（或暗號有人用了）每次 10 點 → 一分鐘最多亂猜 6 次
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
    const code = normCode(req.method === 'POST' ? body.code : url.searchParams.get('code'));
    if (!okCode(code)) return json({ err: 'code' }, 400);
    const ip = req.headers.get('CF-Connecting-IP') || 'x';
    const pass = async d => { if (!env.GUESS) return true; try { return (await env.GUESS.limit({ key: ip, delta: d })).success; } catch (e) { return true; } };
    const slow = () => json({ err: 'wait' }, 429);
    const id = await sha(code + ':myhouse'), key = 's:' + id, hp = 'h:' + id + ':';

    if (p === '/meta') { const r = await env.SAVES.getWithMetadata(key); if (!(await pass(r.value == null ? 10 : 1))) return slow(); return json({ meta: r.value == null ? null : r.metadata }); }
    if (p === '/load') { const r = await env.SAVES.getWithMetadata(key); if (!(await pass(r.value == null ? 10 : 1))) return slow(); return json({ meta: r.value == null ? null : r.metadata, data: r.value }); }
    if (p === '/hist') { const l = await env.SAVES.list({ prefix: hp }); if (!(await pass(l.keys.length ? 1 : 10))) return slow(); return json({ list: l.keys.map(k => k.metadata).filter(Boolean).sort((a, b) => b.ver - a.ver).slice(0, 20) }); }
    if (p === '/hload') { const v = parseInt(url.searchParams.get('ver'), 10); if (!(v > 0)) return json({ err: 'ver' }, 400); const r = await env.SAVES.getWithMetadata(hp + String(v).padStart(8, '0')); if (!(await pass(r.value == null ? 10 : 1))) return slow(); return json({ meta: r.value == null ? null : r.metadata, data: r.value }); }
    if (p === '/claim' && req.method === 'POST') {   // ✏️ 自己取暗號：已經有人用了就不行（不會蓋掉別人的）
      const data = body.data; if (typeof data !== 'string' || data[0] !== '{' || data.length > MAX) return json({ err: 'data' }, 400);
      const cur = await env.SAVES.getWithMetadata(key); if (cur.value != null) { if (!(await pass(10))) return slow(); return json({ err: 'taken' }, 409); }
      if (!(await pass(1))) return slow();
      const meta = { ver: 1, at: Date.now(), dev: String(body.dev || '').slice(0, 20), size: data.length };
      await env.SAVES.put(key, data, { metadata: meta }); await env.SAVES.put(hp + '00000001', data, { metadata: meta, expirationTtl: HIST_TTL });
      return json({ meta });
    }
    if (p === '/save' && req.method === 'POST') {
      const data = body.data; if (typeof data !== 'string' || data[0] !== '{' || data.length > MAX) return json({ err: 'data' }, 400);
      const cur = await env.SAVES.getWithMetadata(key), cm = cur.value == null ? null : cur.metadata;
      const clash = cm && !body.force && body.base !== cm.ver; if (!(await pass(clash ? 10 : 1))) return slow();
      if (clash) return json({ err: 'conflict', meta: cm }, 409);   // 另一台已經有比較新的進度：不要蓋掉
      const meta = { ver: (cm ? cm.ver : 0) + 1, at: Date.now(), dev: String(body.dev || '').slice(0, 20), size: data.length };
      await env.SAVES.put(key, data, { metadata: meta });
      await env.SAVES.put(hp + String(meta.ver).padStart(8, '0'), data, { metadata: meta, expirationTtl: HIST_TTL });
      return json({ meta });
    }
    if (p === '/drop' && req.method === 'POST') {   // 換存檔碼：舊的碼拿不到東西了
      if (!(await pass(1))) return slow(); await env.SAVES.delete(key); const l = await env.SAVES.list({ prefix: hp }); for (const k of l.keys) await env.SAVES.delete(k.name);
      return json({ ok: 1 });
    }
    return json({ err: 'path' }, 404);
  }
};
function normCode(c) { return String(c || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
function okCode(c) { return /^\d{12}$/.test(c) || (/^[a-z0-9]{8,24}$/.test(c) && /[a-z]/.test(c) && /\d/.test(c)); }
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
