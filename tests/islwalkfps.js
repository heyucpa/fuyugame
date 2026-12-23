// 🚶 順暢模式（預設開著）在大地圖走路（家長 12/23：走來走去卡卡）：走動時一秒畫 30 次（間隔中位數 ≤ 40 毫秒），站著不動才降到一秒 15 次省電
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.addInitScript(() => { try { localStorage.setItem('myHouseGame_lite', '1'); } catch (e) {} });
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  try { await p.getByText('跳過').first().click({ timeout: 2000 }); } catch (e) {} await p.waitForTimeout(1200);
  await p.evaluate(async () => { G.guide = 'done'; $('#modal').hidden = true; openIsland(); await new Promise(r => setTimeout(r, 2500)); $('#modal').hidden = true;
    window.__g = []; let last = 0; const od = islDraw; islDraw = function (n) { const t = performance.now(); if (last) window.__g.push([t - last, isl._still]); last = t; return od.call(this, n); }; });
  await p.keyboard.down('ArrowRight'); await p.waitForTimeout(2000); await p.keyboard.up('ArrowRight'); await p.waitForTimeout(2500);
  const o = await p.evaluate(() => { const med = a => { a = a.slice().sort((x, y) => x - y); return a[Math.floor(a.length / 2)] || 0; };
    const mv = window.__g.filter(g => !g[1]).map(g => g[0]), st = window.__g.filter(g => g[1]).map(g => g[0]);
    return { lite: LITE === true, walkFast: mv.length > 20 && med(mv) <= 40, idleSaves: st.length > 5 && med(st) >= 55, info: [mv.length, Math.round(med(mv)), st.length, Math.round(med(st))].join() }; });
  const ok = o.lite && o.walkFast && o.idleSaves && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
