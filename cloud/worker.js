/* 我的小屋：☁️ 線上存檔（Cloudflare Worker + Workers KV）
   ・要綁一個 KV 命名空間，變數名稱叫 SAVES
   ・存檔碼：12 位數字（自動產生），或自己取的「暗號」（8～24 個英文字母＋數字，大小寫不分）
   ・伺服器只存「存檔碼的雜湊」，看不出原本的碼
   ・防猜鎖（GUESS：Cloudflare 的 rate limit）：同一個 IP 每分鐘 60 點；找得到的存檔每次 1 點、找不到（或暗號有人用了）每次 10 點 → 一分鐘最多亂猜 6 次
   ・每次上傳會多留一份紀錄，14 天後自動刪掉（家長可以還原）
   ・只接受下面 ALLOW 裡的網址來的請求
   ・🤝 合作大冒險連線一起玩：/room?code=4位數&role=host|guest 用 WebSocket 連到同一個「房間」（Durable Object：Room），
     房間只負責把一台的訊息轉給另一台（一間最多兩個人；房主離開房間就關了）
   ・🏠 去家人家參觀：每份存檔可以登記一個 6 位數「參觀碼」（/vreg），家人用參觀碼只能「看房子」（/visit，聊天、日記等私人的東西會拿掉）
     和「留言」（/msg）；拿不到存檔碼、也改不了存檔。主人用存檔碼收留言（/msgs，收了就刪） */
const VISIT_HIDE = ['phone', 'phMem', 'diary', 'bondLog', 'review', 'exams', 'phStory', 'grpMem', 'myBooks', 'advComics', 'famMsgs', 'family', 'guestbook', 'parentPin'];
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
    if (p === '/room') {   // 🤝 連線一起玩
      const code = String(url.searchParams.get('code') || ''), role = url.searchParams.get('role');
      if (!/^\d{4}$/.test(code) || !['host', 'guest'].includes(role) || req.headers.get('Upgrade') !== 'websocket' || !env.ROOM) return new Response('bad', { status: 400 });
      const ip = req.headers.get('CF-Connecting-IP') || 'x', lim = async d => { if (!env.GUESS) return true; try { return (await env.GUESS.limit({ key: 'room:' + ip, delta: d })).success; } catch (e) { return true; } };
      if (!(await lim(1))) return new Response('wait', { status: 429 });
      const res = await env.ROOM.get(env.ROOM.idFromName(code)).fetch(req);
      if (res.status === 404) await lim(9);   // 找不到房間：算猜錯（防一直亂試）
      return res;
    }
    if (!env.SAVES) return json({ err: 'kv' }, 500);
    let body = {};
    if (req.method === 'POST') {
      const txt = await req.text(); if (txt.length > MAX + 2000) return json({ err: 'big' }, 413);
      try { body = JSON.parse(txt); } catch (e) { return json({ err: 'json' }, 400); }
    }
    if (p === '/visit' || p === '/msg') {   // 🏠 用參觀碼：看房子／留言
      const vc = String((req.method === 'POST' ? body.vc : url.searchParams.get('vc')) || '').replace(/\D/g, ''); if (vc.length !== 6) return json({ err: 'vc' }, 400);
      const ip = req.headers.get('CF-Connecting-IP') || 'x', sid = await env.SAVES.get('v:' + vc);
      if (env.GUESS) { try { if (!(await env.GUESS.limit({ key: 'v:' + ip, delta: sid ? 1 : 10 })).success) return json({ err: 'wait' }, 429); } catch (e) {} }
      if (!sid) return json({ err: 'none' }, 404);
      if (p === '/visit') { const raw = await env.SAVES.get('s:' + sid); let g = null; try { g = JSON.parse(raw); } catch (e) {} if (!g || typeof g !== 'object') return json({ err: 'none' }, 404);
        VISIT_HIDE.forEach(k => { delete g[k]; }); return json({ data: JSON.stringify(g) }); }
      if (req.method !== 'POST') return json({ err: 'method' }, 405);
      const text = String(body.text || '').slice(0, 60).trim(), from = String(body.from || '').slice(0, 12); if (!text) return json({ err: 'text' }, 400);
      let list = []; try { list = JSON.parse(await env.SAVES.get('m:' + sid) || '[]'); } catch (e) {} if (!Array.isArray(list)) list = [];
      list.push({ from, text, at: Date.now() }); await env.SAVES.put('m:' + sid, JSON.stringify(list.slice(-30))); return json({ ok: 1 });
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
    if (p === '/vreg' && req.method === 'POST') {   // 🏠 登記參觀碼（要有這份存檔才能登記；別人用過的號碼不行）
      const vc = String(body.vc || '').replace(/\D/g, ''); if (vc.length !== 6) return json({ err: 'vc' }, 400);
      const own = await env.SAVES.get(key); if (!(await pass(own == null ? 10 : 1))) return slow(); if (own == null) return json({ err: 'none' }, 404);
      const cur = await env.SAVES.get('v:' + vc); if (cur && cur !== id) return json({ err: 'taken' }, 409);
      if (!cur) { const old = await env.SAVES.get('vr:' + id); if (old && old !== vc) await env.SAVES.delete('v:' + old); await env.SAVES.put('v:' + vc, id); await env.SAVES.put('vr:' + id, vc); } return json({ ok: 1 });
    }
    if (p === '/msgs') {   // 💌 主人收留言（收了就刪）
      const raw = await env.SAVES.get('m:' + id); if (!(await pass(1))) return slow(); let list = []; try { list = JSON.parse(raw || '[]'); } catch (e) {}
      if (raw) await env.SAVES.delete('m:' + id); return json({ list: Array.isArray(list) ? list : [] });
    }
    if (p === '/drop' && req.method === 'POST') {   // 換存檔碼：舊的碼拿不到東西了
      if (!(await pass(1))) return slow(); await env.SAVES.delete(key); await env.SAVES.delete('m:' + id); const vc0 = await env.SAVES.get('vr:' + id); if (vc0) { await env.SAVES.delete('v:' + vc0); await env.SAVES.delete('vr:' + id); } const l = await env.SAVES.list({ prefix: hp }); for (const k of l.keys) await env.SAVES.delete(k.name);
      return json({ ok: 1 });
    }
    return json({ err: 'path' }, 404);
  }
};
function normCode(c) { return String(c || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
function okCode(c) { return /^\d{12}$/.test(c) || (/^[a-z0-9]{8,24}$/.test(c) && /[a-z]/.test(c) && /\d/.test(c)); }
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }

export class Room {   // 🤝 一間連線房間：最多一個房主＋一個夥伴，訊息原封不動轉給對方
  constructor(state) { this.state = state; }
  socks(role) { return this.state.getWebSockets().filter(w => { try { return !role || (w.deserializeAttachment() || {}).role === role; } catch (e) { return false; } }); }
  async fetch(req) {
    const role = new URL(req.url).searchParams.get('role');
    if (role === 'host') this.socks('host').forEach(w => { try { w.close(4000, 'replaced'); } catch (e) {} });   // 房主重開：舊的關掉
    else { if (!this.socks('host').length) return new Response('none', { status: 404 }); if (this.socks('guest').length) return new Response('full', { status: 409 }); }
    const pair = new WebSocketPair(), [c, s] = Object.values(pair);
    this.state.acceptWebSocket(s); s.serializeAttachment({ role });
    if (role === 'guest') { const on = JSON.stringify({ t: 'peer', on: true }); this.socks('host').forEach(w => { try { w.send(on); } catch (e) {} }); try { s.send(on); } catch (e) {} }
    return new Response(null, { status: 101, webSocket: c });
  }
  webSocketMessage(ws, msg) { if (typeof msg !== 'string' || msg.length > 30000) return; this.state.getWebSockets().forEach(w => { if (w !== ws) try { w.send(msg); } catch (e) {} }); }
  webSocketClose(ws) { let role = ''; try { role = (ws.deserializeAttachment() || {}).role; } catch (e) {} const off = JSON.stringify({ t: 'peer', on: false });
    this.state.getWebSockets().forEach(w => { if (w !== ws) { try { w.send(off); } catch (e) {} if (role === 'host') try { w.close(4001, 'host left'); } catch (e) {} } }); }
  webSocketError(ws) { this.webSocketClose(ws); }
}
