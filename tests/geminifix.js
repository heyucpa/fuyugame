// Gemini 檢查（12/10）修的版面：窄螢幕金幣寫「萬」不擠行、再聽一次按鈕、單顆離開鈕滿寬、出門有 ✕、Esc 關視窗、蛋還沒孵時接水果的名字、看故事時金幣隱藏
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const o = {}; const errs = [];
  { const p = await (await b.newContext({ viewport: { width: 500, height: 800 } })).newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
    Object.assign(o, await p.evaluate(() => { G.guide = 'done'; document.getElementById('modal').hidden = true; G.bells = 945392; refreshTop();
      const ps = [...document.querySelectorAll('.stats .pill')].filter(x => x.offsetParent); return { wan: /94\.5萬/.test(document.getElementById('bells').textContent), oneRow: (() => { const c = ps.map(x => { const r = x.getBoundingClientRect(); return (r.top + r.bottom) / 2; }); return Math.max(...c) - Math.min(...c) <= 4; })()   /* 💰⭐ 12/13 刻意縮小、垂直置中：比中心線，不比上緣 */ }; })); }
  { const p = await (await b.newContext({ viewport: { width: 483, height: 504 } })).newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
    Object.assign(o, await p.evaluate(async () => { G.guide = 'done'; document.getElementById('modal').hidden = true; G.bells = 100428; refreshTop(); fitFloatBtns();
      const R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, ov = (a, b) => !(a[2] <= b[0] || b[2] <= a[0] || a[3] <= b[1] || b[3] <= a[1]);
      const els = [...document.querySelectorAll('.stats .pill')].filter(x => x.offsetParent).concat(['#btnZoom', '#btnPhone', '#btnPhoto'].map(s => document.querySelector(s)).filter(e => e && e.offsetParent)); const rs = els.map(R); let bad = 0;
      for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) if (ov(rs[i], rs[j])) bad++;
      applyCardMini(false); openTab('shop'); await new Promise(r => setTimeout(r, 50));
      return { shortNoOverlap: bad === 0, cardFolds: document.getElementById('petCard').classList.contains('mini') }; })); }
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  Object.assign(o, await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; };
    try {
      G.guide = 'done'; close(); speak = () => true; G.bells = 945392; refreshTop(); o.fullNum = /945,392/.test(document.getElementById('bells').textContent);
      openEnglishGame(); await w(100); document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(400);
      const say = document.querySelector('#modalCard .en-say'); const r = say.getBoundingClientRect(); o.sayPill = r.width > 150 && r.height < 100 && r.width > r.height * 2;
      const leave = [...document.querySelectorAll('#modalCard .game-btns button')]; o.leaveWide = leave.length === 1 && leave[0].getBoundingClientRect().width > document.querySelector('#modalCard .game-btns').getBoundingClientRect().width * .9; close();
      openTravelMenu(); await w(50); o.travelX = !!document.querySelector('#modalCard .modal-x');
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await w(50); o.escClose = document.getElementById('modal').hidden;
      const egg = G.pet.stage; G.pet.stage = 'egg'; o.eggName = earnGameList().some(g => g[1] === '寵物接水果'); G.pet.stage = egg;
      vevScene([{ text: '測試', draw: () => {} }], () => {}); await w(80); o.hideCoins = getComputedStyle(document.querySelector('.topbar .stats')).visibility === 'hidden'; document.querySelectorAll('#vevScene').forEach(x => x.remove()); await w(30);
      o.coinsBack = getComputedStyle(document.querySelector('.topbar .stats')).visibility === 'visible';
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o; }));
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
