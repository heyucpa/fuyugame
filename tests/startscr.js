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
  // ☁️ 先在另一台做一份線上存檔（1234 元）
  const A = await mk(), pa = await open(A);
  const code = await pa.evaluate(async () => { startScreen.test && startScreen.test.done(); G.guide = 'done'; G.bells = 1234; G.charName = '姊姊'; saveGame(); const body = document.createElement('div'); document.body.appendChild(body); cloudSection(body);
    [...body.querySelectorAll('button')].find(x => /產生存檔碼/.test(x.textContent)).click(); await new Promise(r => setTimeout(r, 1500)); cloudLastPush = 1e15; return cloudCfg().code; });
  o.code = /^\d{12}$/.test(code || ''); await pa.close();
  // 🏠 家裡的平板：妹妹已經在玩（777 元）
  const H = await mk(); let ph = await open(H);
  o.shown = await ph.evaluate(() => !!document.getElementById('startScr') && introPlaying && evBusy() && startScreen.test.cards().length === 2 && !document.getElementById('cloudStartBtn'));
  await ph.evaluate(() => { startScreen.test.done(); G.guide = 'done'; G.bells = 777; saveGame(); renameSlot('p1', '妹妹'); sessionStorage.removeItem('myHouse_started'); });
  await ph.reload(); await ph.waitForTimeout(2500);
  o.autoSkip = await ph.evaluate(() => !document.getElementById('startScr') && startScrMode() === 'auto');   // 妹妹：只有一格、已經在玩 → 直接進遊戲
  await ph.evaluate(() => { localStorage.setItem('myHouse_startScr', '1'); sessionStorage.removeItem('myHouse_started'); }); await ph.reload(); await ph.waitForTimeout(2500);
  o.cards = await ph.evaluate(() => { const c = startScreen.test.cards(); return c.length === 2 && /妹妹/.test(c[0].textContent) && /777/.test(c[0].textContent) && /只存在這台/.test(c[0].textContent) && /新的小朋友/.test(c[1].textContent); });
  // 點自己的名字：直接玩；同一個分頁重新整理不會再跳出來
  await ph.evaluate(() => startScreen.test.cards()[0].click()); await ph.waitForTimeout(500);
  o.pick = await ph.evaluate(() => !document.getElementById('startScr') && sessionStorage.getItem('myHouse_started') === '1' && G.bells === 777);
  await ph.reload(); await ph.waitForTimeout(2500); o.onceTab = await ph.evaluate(() => !document.getElementById('startScr'));
  // 打錯存檔碼
  await ph.evaluate(() => { startScreen(true); startScreen.test.login(); startScreen.test.inp.value = '999999999999'; startScreen.test.ok.click(); }); await ph.waitForTimeout(1500);
  o.wrong = await ph.evaluate(() => /找不到/.test(startScreen.test.msg.textContent) && G.bells === 777);
  // 用姊姊的存檔碼登入：妹妹那一格已經在玩 → 開一格新的，不會蓋掉妹妹
  await ph.evaluate(c => { startScreen.test.back.click(); startScreen.test.login(); startScreen.test.inp.value = c; startScreen.test.ck.checked = false; startScreen.test.ok.click(); }, code);
  await until(ph, () => { try { return G.bells === 1234; } catch (e) { return false; } });
  o.newSlot = await ph.evaluate(c => G.bells === 1234 && curSlotId() !== 'p1' && cloudCfg().code === c && slots().length === 2 && /姊姊/.test(curSlotName()) && slotInfo('p1').bells === 777 && !document.getElementById('startScr'), code);
  // 再登入一次同一個碼（從妹妹那格）：直接換到已經有的那一格，不會再多開
  await ph.evaluate(() => { localStorage.setItem('myHouseGame_cur', 'p1'); localStorage.removeItem('myHouse_startScr'); sessionStorage.removeItem('myHouse_started'); }); await ph.reload(); await ph.waitForTimeout(2500);
  o.autoTwo = await ph.evaluate(() => !!document.getElementById('startScr'));   // 這台有兩個存檔：會問
  o.cloudBadge = await ph.evaluate(() => /有線上存檔/.test(startScreen.test.cards()[1].textContent));
  await ph.evaluate(c => { startScreen.test.login(); startScreen.test.inp.value = c; startScreen.test.ck.checked = false; startScreen.test.ok.click(); }, code);
  await until(ph, () => { try { return G.bells === 1234; } catch (e) { return false; } });
  o.reuse = await ph.evaluate(() => G.bells === 1234 && slots().length === 2);
  // 家長關掉開始畫面
  await ph.evaluate(() => { localStorage.setItem('myHouse_startScr', '0'); sessionStorage.removeItem('myHouse_started'); }); await ph.reload(); await ph.waitForTimeout(2500);
  o.off = await ph.evaluate(() => !document.getElementById('startScr'));
  await ph.close();
  // 🏫 新的電腦：還沒開始玩 → 直接放進這一格
  const N = await mk(), pn = await open(N);
  await pn.evaluate(c => { startScreen.test.login(); startScreen.test.inp.value = c; startScreen.test.ck.checked = true; startScreen.test.ok.click(); }, code);
  await until(pn, () => { try { return G.bells === 1234; } catch (e) { return false; } });
  o.fresh = await pn.evaluate(() => G.bells === 1234 && slots().length === 1 && cloudPub() && !document.getElementById('startScr'));
  o.pubDefault = await pn.evaluate(() => { startScreen(true); startScreen.test.login(); const v = startScreen.test.ck.checked; startScreen.test.done(); return v === true; });
  // 🏫 在學校直接關掉網頁（沒按掰掰）→ 下次打開要再輸入密碼，看不到上次的進度
  o.smallSave = await pn.evaluate(() => { G.bells = 1500; saveGame(); window.dispatchEvent(new Event("pagehide")); return localStorage.getItem(SAVE_KEY).length < 60000; }); await new Promise(r => setTimeout(r, 2500)); o.pushedOnClose = [...store.values()].some(v => typeof v.v === 'string' && /"bells":1500/.test(v.v)); await pn.close(); const pn2 = await open(N);
  o.needCodeAgain = await pn2.evaluate(() => !!document.getElementById('startScr') && G.bells !== 1500 && G.bells !== 1234 && !localStorage.getItem('myHouse_cloud_p1'));
  // 🏫 學校電腦之前就自己玩過（沒連線上存檔）：打開直接進舊進度；從設定按「🚪 打開開始畫面」→ 登入 → 另開一格，舊的留著
  const S = await mk(), ps = await open(S);
  await ps.evaluate(() => { startScreen.test.done(); G.guide = 'done'; G.bells = 300; saveGame(); sessionStorage.removeItem('myHouse_started'); }); await ps.reload(); await ps.waitForTimeout(2500);
  o.schoolSkip = await ps.evaluate(() => !document.getElementById('startScr'));
  await ps.evaluate(c => { const body = document.createElement('div'); document.body.appendChild(body); tabSave(body); document.getElementById('startScrBtn').click(); startScreen.test.login(); startScreen.test.inp.value = c; startScreen.test.ck.checked = false; startScreen.test.ok.click(); }, code);
  await until(ps, () => { try { return G.bells === 1500; } catch (e) { return false; } });   // 上一段在學校關網頁時傳上去的 1500
  o.schoolLogin = await ps.evaluate(() => G.bells === 1500 && slots().length === 2 && slotInfo('p1').bells === 300);
  await b.close(); srv.close();
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題'); process.exit(ok ? 0 : 1);
})();
