const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
(async () => {
  const w = (await import(path.resolve(__dirname, '../cloud/worker.js'))).default;
  const store = new Map();
  const KV = { async getWithMetadata(k) { const v = store.get(k); return v ? { value: v.v, metadata: v.m } : { value: null, metadata: null }; }, async put(k, v, o) { store.set(k, { v, m: o.metadata }); }, async delete(k) { store.delete(k); }, async list({ prefix }) { return { keys: [...store.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name, metadata: store.get(name).m })) }; } };
  const route = async r => { const q = r.request(), u = q.url().replace('https://cloud.test', 'https://x.workers.dev');
    const init = { method: q.method(), headers: { Origin: 'https://heyucpa.github.io', 'Content-Type': 'application/json' } }; if (q.method() === 'POST') init.body = q.postData();
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'Content-Type', 'access-control-allow-methods': 'GET,POST' } });
    const res = await w.fetch(new Request(u, init), { SAVES: KV }); r.fulfill({ status: res.status, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' }, body: await res.text() }); };
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const srv = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(fs.readFileSync(path.resolve(__dirname, '../house.html'))); }); await new Promise(r => srv.listen(0, '127.0.0.1', r));   // 用 http 開（file:// 重新載入時 localStorage 偶爾會掉）
  const errs = [], o = {}, file = 'http://127.0.0.1:' + srv.address().port + '/house.html';
  const mk = async () => { const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); await ctx.route('https://cloud.test/**', route); await ctx.addInitScript(() => { window.CLOUD_TEST = 1; try { localStorage.setItem('myHouse_cloudUrl', 'https://cloud.test'); } catch (e) {} }); return ctx; };
  const open = async ctx => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.stack || e.message)); p.on('dialog', d => d.accept()); await p.goto(file, { timeout: 90000 }); await p.waitForTimeout(2500); return p; };
  // 🏠 平板：產生存檔碼
  const A = await mk(), pa = await open(A);
  const code = await pa.evaluate(async () => { G.guide = 'done'; G.bells = 1234; saveGame(); const body = document.createElement('div'); document.body.appendChild(body); cloudSection(body);
    [...body.querySelectorAll('button')].find(x => /產生存檔碼/.test(x.textContent)).click(); await new Promise(r => setTimeout(r, 1500)); cloudLastPush = 1e15; return cloudCfg().code; });   // 這台先不要自己再上傳（測試才不會亂）
  o.code = /^\d{12}$/.test(code || ''); o.uploaded = [...store.values()].some(v => v.m && v.m.ver === 1 && v.m.dev);
  // 🏫 學校電腦：新的電腦，按「我有存檔碼」
  const B = await mk(); let pb = await open(B);
  o.startBtn = await pb.evaluate(() => !!document.getElementById('cloudStartBtn'));
  await pb.evaluate(c => { document.getElementById('cloudStartBtn').click(); const T = openCloudCode.test; T.inp.value = c; T.go.click(); }, code);
  const until = async (pg, fn, arg) => { try { await pg.waitForFunction(fn, arg, { timeout: 20000 }); } catch (e) {} await pg.waitForTimeout(800); };
  await until(pb, () => { try { return G.bells === 1234 && !!document.getElementById('cloudByeBtn'); } catch (e) { return false; } });
  o.pulled = await pb.evaluate(() => G.bells === 1234 && cloudPub() && cloudCfg().ver >= 1 && !!document.getElementById('cloudByeBtn'));
  // 學校玩一玩，按掰掰
  await pb.evaluate(async () => { G.bells = 5555; saveGame(); document.getElementById('cloudByeBtn').click(); await new Promise(r => setTimeout(r, 2000)); });
  o.bye = await pb.evaluate(() => !!document.getElementById('cloudByeScreen') && !Object.keys(localStorage).some(k => /^myHouseGame_v1|^myHouse_cloud/.test(k))); await pb.close();
  o.pushed = [...store.values()].some(v => v.m && v.m.ver === 2 && v.m.dev === '學校電腦');
  // 學校電腦：忘了按掰掰直接關掉 → 下一次打開會先清掉
  pb = await open(B); await pb.evaluate(c => { const T = (document.getElementById('cloudStartBtn').click(), openCloudCode.test); T.inp.value = c; T.go.click(); }, code); await until(pb, () => { try { return G.bells === 5555; } catch (e) { return false; } });
  o.pulled2 = await pb.evaluate(() => G.bells === 5555); await pb.close();
  const pc = await open(B); o.wiped = await pc.evaluate(() => G.bells !== 5555 && !cloudOn() && !localStorage.getItem('myHouse_cloudPub')); await pc.close();
  // 🏠 平板：打開時接上學校的進度
  await pa.evaluate(() => { const c = cloudCfg(); c.st = Date.now(); cloudSetCfg(c); cloudBoot(); });   // 平板上次同步以後只有自動存檔
  await pa.waitForTimeout(4000);
  o.tabletGot = await pa.evaluate(() => G.bells === 5555 && cloudCfg().ver >= 2);
  // 兩台都有新進度：問要用哪一個
  await pa.waitForTimeout(3000);   // 等平板重新載入後的同步做完
  const cur = [...store.entries()].find(([k]) => k.startsWith('s:'))[1];
  await w.fetch(new Request('https://x.workers.dev/save', { method: 'POST', headers: { Origin: 'https://heyucpa.github.io' }, body: JSON.stringify({ code, data: cur.v.replace('"bells":5555', '"bells":6666'), base: cur.m.ver, dev: '學校電腦' }) }), { SAVES: KV });
  await pa.evaluate(async () => { G.bells = 7777; saveGame(); await cloudPush(); });
  o.conflict = await pa.evaluate(() => !!document.getElementById('cloudConflict'));
  await pa.evaluate(async () => { cloudConflict.test.b.click(); await new Promise(r => setTimeout(r, 1500)); });
  o.keepThis = [...store.entries()].find(([k]) => k.startsWith('s:'))[1].v.includes('"bells":7777');
  o.hist = await pa.evaluate(async () => { await openCloudHist(); return [...document.querySelectorAll('#modalCard button')].filter(x => /第 \d+ 次/.test(x.textContent)).length >= 4; });
  o.noLeak = ![...store.keys()].some(k => k.includes(code));
  await b.close(); srv.close();
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  process.exit(ok ? 0 : 1);
})();
