const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const { devices } = require('playwright');
  const ctx = await b.newContext({ ...devices['iPad Mini'] }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => { G.guide = 'done'; const sk = [...document.querySelectorAll('button')].find(b => b.textContent.includes('跳過')); if (sk) sk.click(); }); await p.waitForTimeout(800);
  const cdp = await ctx.newCDPSession(p);
  const drag = async (sel, dx, dy) => { const r = await p.evaluate(s => { const q = document.querySelector(s).getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, q.left, q.top]; }, sel);
    const pt = (x, y) => [{ x, y, id: 1 }]; await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt(r[0], r[1]) });
    for (let i = 1; i <= 8; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pt(r[0] + dx * i / 8, r[1] + dy * i / 8) }); await p.waitForTimeout(20); }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(200);
    const r2 = await p.evaluate(s => { const q = document.querySelector(s).getBoundingClientRect(); return [q.left, q.top]; }, sel); return Math.hypot(r2[0] - r[2], r2[1] - r[3]); };
  const o = {};
  o.decorMoved = await drag('#btnDecorMode', -120, -60) > 60;
  o.decorSaved = await p.evaluate(() => !!JSON.parse(localStorage.getItem('myHouse_dragPos') || '{}').decor);
  o.decorNotToggled = await p.evaluate(() => !decorMode);
  const zoomShown = await p.evaluate(() => !!document.getElementById('btnZoom').offsetParent);
  if (zoomShown) { o.zoomMoved = await drag('#btnZoom', -100, 80) > 50; o.zoomSaved = await p.evaluate(() => !!JSON.parse(localStorage.getItem('myHouse_dragPos') || '{}').zoom); }
  o.touchCss = await p.evaluate(() => getComputedStyle(document.getElementById('btnDecorMode')).touchAction === 'none' && getComputedStyle(document.getElementById('btnZoom')).touchAction === 'none');
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
