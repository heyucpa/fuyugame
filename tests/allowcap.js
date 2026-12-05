// 零用錢：身上的錢＋銀行存款到 50 萬就暫停（跳過、不累積），要花到低於 10 萬才再發；暫停狀態存在存檔裡
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; };
    try {
      G.guide = 'done'; G.openGift = true; G.allow = Object.assign(G.allow || {}, { on: true, daily: true, amt: 100000 });
      const back = d => { const t = new Date(allowDate(allowKey(G.allow)) - d * 864e5); return `${t.getFullYear()}-${t.getMonth() + 1}-${t.getDate()}`; };
      G.bells = 300000; bankState().sav = 199999; G.allow.paid = back(3);
      o.under = allowanceWanted() === true && G.allow.paid === back(3);
      bankState().sav = 200000;
      o.paused = allowanceWanted() === false && G.allow.paid === allowKey(G.allow);
      o.heldSaved = G.allow.held === 1 && normalizeSave(JSON.parse(JSON.stringify(G))).allow.held === 1;
      G.bells = 300000; bankState().sav = 0; G.allow.paid = back(1);
      o.stillHeld = allowanceWanted() === false && G.allow.held === 1;
      G.bells = 100000; G.allow.paid = back(1);
      o.at100kHeld = allowanceWanted() === false;
      G.bells = 99999; o.noBackpay = allowanceWanted() === false;
      G.allow.paid = back(1); o.resumes = allowanceWanted() === true && !G.allow.held;
      const bad = JSON.parse(JSON.stringify(G)); bad.allow.held = 'x'; o.saveClean = !('held' in normalizeSave(bad).allow);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
