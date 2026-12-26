// 🍎 彈弓丟蘋果（家長 12/26：蘋果太少）：每關蘋果＝氣球數＋2（第 1 關 4 顆、第 2 關 5 顆、第 3 關 6 顆）
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try { G.guide = 'done'; $('#modal').hidden = true; openSlingGame(); await w(200); const S = openSlingGame.test;
      o.lv1 = S.level() === 0 && S.shots() === S.balloons().length + 2 && S.shots() === 4;
      o.text = /蘋果比氣球多兩顆/.test($('#modalCard').textContent) && /還有 4 顆蘋果/.test($('#modalCard').textContent);
      closeGameWindow();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
