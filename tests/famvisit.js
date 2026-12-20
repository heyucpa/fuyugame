const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
(async () => {
  const w = (await import(path.resolve(__dirname, '../cloud/worker.js'))).default, store = new Map();
  const KV = { async get(k) { const v = store.get(k); return v ? v.v : null; }, async getWithMetadata(k) { const v = store.get(k); return v ? { value: v.v, metadata: v.m } : { value: null, metadata: null }; }, async put(k, v, o) { store.set(k, { v, m: o && o.metadata }); }, async delete(k) { store.delete(k); }, async list({ prefix }) { return { keys: [...store.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name, metadata: store.get(name).m })) }; } };
  const route = async r => { const q = r.request(); if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'Content-Type', 'access-control-allow-methods': 'GET,POST' } });
    const init = { method: q.method(), headers: { Origin: 'https://heyucpa.github.io', 'Content-Type': 'application/json' } }; if (q.method() === 'POST') init.body = q.postData();
    const res = await w.fetch(new Request(q.url().replace('https://cloud.test', 'https://x.dev'), init), { SAVES: KV }); r.fulfill({ status: res.status, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' }, body: await res.text() }); };
  const srv = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(fs.readFileSync(path.resolve(__dirname, '../house.html'))); }); await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const url = 'http://127.0.0.1:' + srv.address().port + '/house.html';
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const errs = [], o = {};
  const mk = async () => { const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); await ctx.route('https://cloud.test/**', route); await ctx.addInitScript(() => { window.FAM_TEST = 1; try { localStorage.setItem('myHouse_cloudUrl', 'https://cloud.test'); } catch (e) {} }); return ctx; };
  const open = async ctx => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.stack || e.message)); p.on('dialog', d => d.accept()); await p.goto(url); await p.waitForTimeout(2500); return p; };
  const until = async (p, fn) => { try { await p.waitForFunction(fn, null, { timeout: 15000 }); } catch (e) {} await p.waitForTimeout(500); };
  // ① 同一台：兩個存檔格
  const A = await mk(); let p = await open(A);
  await p.evaluate(() => { G.guide = 'done'; G.bells = 1111; saveGame(); const other = JSON.parse(JSON.stringify(G)); other.bells = 2222; other.charName = '小米'; localStorage.setItem(slotSave('p2'), JSON.stringify(other));
    const L = slots(); if (!L.some(s => s.id === 'p2')) L.push({ id: 'p2', name: '妹妹' }); L.forEach(s => { if (s.id === curSlotId()) s.name = '姊姊'; }); saveSlots(L); reloadNow(); });
  await p.waitForTimeout(2500);
  await p.evaluate(() => { openFamily(); [...document.querySelectorAll('#modalCard button')].find(x => /去「妹妹」家/.test(x.textContent)).click(); });
  await until(p, () => { try { return typeof VISIT !== 'undefined' && VISIT && G.bells === 2222; } catch (e) { return false; } });
  await p.waitForTimeout(1200); o.visitSlot = await p.evaluate(() => !!VISIT && VISIT.name === '妹妹' && G.bells === 2222 && !!document.getElementById('famBar'));
  o.noSave = await p.evaluate(() => { const before = localStorage.getItem(slotSave('p2')); G.bells = 9; const r = saveGame(); return r === false && localStorage.getItem(slotSave('p2')) === before && JSON.parse(localStorage.getItem(SAVE_KEY)).bells === 1111; });
  o.noEvents = await p.evaluate(() => evBusy() === true);
  await p.evaluate(() => { openFamMsg(); return openFamMsg.test.send('你的房間好漂亮！'); }); await p.waitForTimeout(300);
  o.msgLocal = await p.evaluate(() => { const L = JSON.parse(localStorage.getItem('myHouse_msgs_p2') || '[]'); return L.length === 1 && L[0].from === '姊姊' && /好漂亮/.test(L[0].text); });
  o.privBlock = await p.evaluate(async () => { await openFamMsg.test.send('我家電話 0912-345-678'); return JSON.parse(localStorage.getItem('myHouse_msgs_p2') || '[]').length === 1; });
  await p.evaluate(() => famHome()); await until(p, () => { try { return !VISIT && G.bells === 1111; } catch (e) { return false; } });
  o.home = await p.evaluate(() => !VISIT && G.bells === 1111 && !document.getElementById('famBar'));
  // 換到妹妹那格收留言
  await p.evaluate(() => { localStorage.setItem(CUR_KEY, 'p2'); reloadNow(); }); await p.waitForTimeout(2500);
  await until(p, () => { try { return (G.famMsgs || []).length >= 1; } catch (e) { return false; } });
  o.recvLocal = await p.evaluate(() => (G.famMsgs || []).some(m => m.from === '姊姊' && /好漂亮/.test(m.text)) && !localStorage.getItem('myHouse_msgs_p2') && famUnread() >= 1);
  await p.close();
  // ② 不同台：用參觀碼
  const T = await mk(), pt = await open(T);   // 姊姊的平板
  const vc = await pt.evaluate(async () => { G.guide = 'done'; G.bells = 5555; G.charName = '小可愛'; saveGame(); const code = cloudNewCode(); cloudSetCfg({ code, ver: 0, dirty: 1 }); await cloudPush(); return await famEnsureVc(); });
  o.vc = /^\d{6}$/.test(vc || '') && await pt.evaluate(v => G.myVc === v, vc);
  const L2 = await mk(), pl = await open(L2);   // 妹妹的筆電
  await pl.evaluate(() => { G.guide = 'done'; G.bells = 77; saveGame(); openFamily(); [...document.querySelectorAll('#modalCard button')].find(x => /加家人/.test(x.textContent)).click(); });
  await pl.evaluate(() => { const T = openFamAdd.test; T.inp.value = '000-000'; T.pick('姊姊'); T.go.click(); }); await pl.waitForTimeout(800);
  o.badVc = await pl.evaluate(() => /找不到/.test(openFamAdd.test.msg.textContent));
  await pl.evaluate(v => { const T = openFamAdd.test; T.inp.value = v; T.go.click(); }, vc); await pl.waitForTimeout(800);
  o.added = await pl.evaluate(v => famList().some(f => f.vc === v && f.n === '姊姊'), vc);
  await pl.evaluate(() => [...document.querySelectorAll('#modalCard button')].find(x => /去姊姊家/.test(x.textContent)).click());
  await until(pl, () => { try { return typeof VISIT !== 'undefined' && VISIT && G.bells === 5555; } catch (e) { return false; } });
  await pl.waitForTimeout(1200); o.visitCloud = await pl.evaluate(() => !!VISIT && G.bells === 5555 && !Object.keys((G.phone && G.phone.th) || {}).length && VISIT.kind === 'cloud' && !!document.getElementById('famBar'));
  await pl.evaluate(() => { openFamMsg(); return openFamMsg.test.send('下次一起玩喔！'); }); await pl.waitForTimeout(600);
  await pl.evaluate(() => famHome()); await until(pl, () => { try { return !VISIT && G.bells === 77; } catch (e) { return false; } }); o.homeCloud = await pl.evaluate(() => !VISIT && G.bells === 77);
  const n = await pt.evaluate(() => famRecv()); o.recvCloud = n === 1 && await pt.evaluate(() => G.famMsgs.some(m => /一起玩/.test(m.text)));
  o.save = await pt.evaluate(() => { const N = normalizeSave(JSON.parse(JSON.stringify(G))); const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { family: [{ vc: '12', n: 'x' }, 5, { vc: '123456', n: '姊姊' }], famMsgs: ['x', { text: 'hi', at: 1 }], myVc: 'zz' })); return N.myVc === G.myVc && N.famMsgs.length === G.famMsgs.length && bad.family.length === 1 && bad.famMsgs.length === 1 && bad.myVc == null; });
  await b.close(); srv.close();
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  process.exit(ok ? 0 : 1);
})();
