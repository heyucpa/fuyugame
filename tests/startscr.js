const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
(async () => {
  const w = (await import(path.resolve(__dirname, '../cloud/worker.js'))).default;
  const store = new Map(), cnt = new Map(); const GUESS = { async limit({ key, delta }) { const n = cnt.get(key) || 0; if (n >= 60) return { success: false }; cnt.set(key, n + (delta || 1)); return { success: true }; } };
  const KV = { async get(k) { const v = store.get(k); return v ? v.v : null; }, async getWithMetadata(k) { const v = store.get(k); return v ? { value: v.v, metadata: v.m } : { value: null, metadata: null }; }, async put(k, v, o) { store.set(k, { v, m: o && o.metadata }); }, async delete(k) { store.delete(k); }, async list({ prefix }) { return { keys: [...store.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name, metadata: store.get(name).m })) }; } };
  const route = async r => { const q = r.request(), u = q.url().replace('https://cloud.test', 'https://x.workers.dev');
    const init = { method: q.method(), headers: { Origin: 'https://heyucpa.github.io', 'Content-Type': 'application/json' } }; if (q.method() === 'POST') init.body = q.postData();
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'Content-Type', 'access-control-allow-methods': 'GET,POST' } });
    const res = await w.fetch(new Request(u, init), { SAVES: KV, GUESS }); r.fulfill({ status: res.status, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' }, body: await res.text() }); };
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const srv = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(fs.readFileSync(path.resolve(__dirname, '../house.html'))); }); await new Promise(r => srv.listen(0, '127.0.0.1', r));   // 用 http 開（file:// 重新載入時 localStorage 偶爾會掉）
  const errs = [], o = {}, file = 'http://127.0.0.1:' + srv.address().port + '/house.html';
  const mk = async () => { const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); await ctx.route('https://cloud.test/**', route); await ctx.addInitScript(() => { window.CLOUD_TEST = 1; window.START_TEST = 1; try { localStorage.setItem('myHouse_cloudUrl', 'https://cloud.test'); } catch (e) {} }); return ctx; };
  const open = async ctx => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.stack || e.message)); p.on('dialog', d => d.accept()); await p.goto(file, { timeout: 90000 }); await p.waitForTimeout(2500); return p; };
  const until = async (pg, fn, arg) => { try { await pg.waitForFunction(fn, arg, { timeout: 20000 }); } catch (e) {} await pg.waitForTimeout(800); };
  const login = async (pg, c) => pg.evaluate(c => { if (!document.getElementById('startScr')) startScreen(true); startScreen.test.login(); startScreen.test.inp.value = c; startScreen.test.ok.click(); }, c);
  const bells = (pg, n) => until(pg, n => { try { return G.bells === n; } catch (e) { return false; } }, n);
  // ☁️ 家裡電腦：姊姊的存檔設定雲端密碼（1234 元）
  const A = await mk(), pa = await open(A);
  const code = await pa.evaluate(async () => { startScreen.test.done(); G.guide = 'done'; G.bells = 1234; G.charName = '姊姊'; saveGame(); const body = document.createElement('div'); document.body.appendChild(body); cloudSection(body);
    [...body.querySelectorAll('button')].find(x => /產生存檔碼/.test(x.textContent)).click(); await new Promise(r => setTimeout(r, 1500)); cloudLastPush = 1e15; return cloudCfg().code; });
  o.code = /^\d{12}$/.test(code || ''); await pa.close();
  // 🏠 妹妹的電腦：開始畫面只有兩個選項；「直接玩」就直接玩
  const H = await mk(); let ph = await open(H);
  o.shown = await ph.evaluate(() => { const T = startScreen.test; return !!document.getElementById('startScr') && introPlaying && evBusy() && T.cards().length === 2 && /直接玩/.test(T.play.textContent) && /雲端紀錄/.test(T.cloud.textContent); });
  await ph.evaluate(() => startScreen.test.play.click()); await ph.waitForTimeout(400);
  o.playOne = await ph.evaluate(() => !document.getElementById('startScr'));
  await ph.evaluate(() => { G.guide = 'done'; G.bells = 777; saveGame(); renameSlot('p1', '妹妹'); });
  await ph.reload(); await ph.waitForTimeout(2500); o.onceTab = await ph.evaluate(() => !document.getElementById('startScr'));
  // 打錯密碼
  await login(ph, '999999999999'); await ph.waitForTimeout(1500); o.wrong = await ph.evaluate(() => /密碼不對/.test(startScreen.test.msg.textContent) && G.bells === 777);
  // 在妹妹的電腦按「雲端紀錄」：放進暫時的一格；妹妹的存檔不動
  await ph.evaluate(() => startScreen.test.back.click()); await login(ph, code); await bells(ph, 1234);
  o.tmpLogin = await ph.evaluate(() => G.bells === 1234 && cloudTmp() && curSlotId() !== 'p1' && slots().length === 2 && slotInfo('p1').bells === 777 && !document.getElementById('startScr'));
  o.noNewbieHints = await ph.evaluate(() => $('.stage').classList.contains('hint-off'));
  // 關掉網頁再打開（新的分頁）：暫時那一格不見了，妹妹的還在，要再輸入密碼
  await ph.evaluate(() => { G.bells = 1500; saveGame(); window.dispatchEvent(new Event('pagehide')); }); await new Promise(r => setTimeout(r, 2500));
  o.pushedOnClose = [...store.values()].some(v => typeof v.v === 'string' && /"bells":1500/.test(v.v)); await ph.close(); ph = await open(H);
  o.cleaned = await ph.evaluate(() => !!document.getElementById('startScr') && slots().length === 1 && curSlotId() === 'p1' && G.bells === 777 && !localStorage.getItem('myHouse_tmpSlot'));
  // 這台有兩個存檔：「直接玩」→ 問誰要玩
  await ph.evaluate(() => { startScreen.test.done(); const id = addSlot('哥哥'); sessionStorage.removeItem('myHouse_started'); }); await ph.reload(); await ph.waitForTimeout(2500);
  await ph.evaluate(() => startScreen.test.play.click()); await ph.waitForTimeout(300);
  o.pick = await ph.evaluate(() => { const c = startScreen.test.cards(); return c.length === 3 && /妹妹/.test(c[0].textContent) && /777/.test(c[0].textContent) && /新的小朋友/.test(c[2].textContent); });
  await ph.evaluate(() => startScreen.test.cards()[0].click()); await ph.waitForTimeout(300); o.pickPlay = await ph.evaluate(() => !document.getElementById('startScr') && G.bells === 777);
  // 👋 雲端紀錄按掰掰：只清掉暫時那一格
  await login(ph, code); await bells(ph, 1500); await until(ph, () => !!document.getElementById('cloudByeBtn'));
  await ph.evaluate(async () => { document.getElementById('cloudByeBtn').click(); await new Promise(r => setTimeout(r, 2500)); });
  o.bye = await ph.evaluate(() => !!document.getElementById('cloudByeScreen') && JSON.parse(localStorage.getItem('myHouseGame_slots')).length === 2 && !localStorage.getItem('myHouse_tmpSlot') && !!localStorage.getItem('myHouseGame_v1:p1'));
  await ph.close();
  // 🏠 姊姊自己的電腦（存檔已經連雲端）按「雲端紀錄」：直接用她原本那一格，不是暫時的
  const K = await mk(); const pk = await open(K);
  await pk.evaluate(c => { startScreen.test.done(); G.guide = 'done'; G.bells = 5; saveGame(); cloudSetCfg({ code: c, ver: 0 }); cloudLastPush = 1e15; sessionStorage.removeItem('myHouse_started'); }, code); await pk.reload(); await pk.waitForTimeout(2500);
  await login(pk, code); await pk.waitForTimeout(3000); o.ownSlot = await pk.evaluate(() => !cloudTmp() && slots().length === 1 && !document.getElementById('startScr')); await pk.close();
  // 家長關掉開始畫面
  const Z = await mk(); const pz = await open(Z);
  await pz.evaluate(() => { startScreen.test.done(); localStorage.setItem('myHouse_startScr', '0'); sessionStorage.removeItem('myHouse_started'); }); await pz.reload(); await pz.waitForTimeout(2500);
  o.off = await pz.evaluate(() => !document.getElementById('startScr'));
  o.settings = await pz.evaluate(() => { const body = document.createElement('div'); document.body.appendChild(body); tabSave(body); return !!document.getElementById('cloudPwBtn') && !!document.getElementById('startScrBtn') && document.getElementById('startScrCk').checked === false; });
  await b.close(); srv.close();
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題'); process.exit(ok ? 0 : 1);
})();