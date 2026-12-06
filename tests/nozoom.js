// 手機連點不會放大：整頁 touch-action: manipulation、擋兩指縮放和點兩下；用手機模擬連點三下，畫面不放大、點擊照常有反應
const { chromium, devices } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext(Object.assign({}, devices['iPhone 13']))).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  try { await p.getByText('跳過').tap({ timeout: 1500 }); } catch (e) {}
  const o = {};
  o.css = await p.evaluate(() => getComputedStyle(document.documentElement).touchAction === 'manipulation' && getComputedStyle(document.body).touchAction === 'manipulation');
  await p.evaluate(() => { G.guide = 'done'; $('#modal').hidden = true; window.__n = 0; const btn = document.getElementById('btnZoom') || document.querySelector('button'); btn.addEventListener('click', () => window.__n++); });
  const bx = await p.evaluate(() => { const r = (document.getElementById('btnZoom') || document.querySelector('button')).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  for (let i = 0; i < 3; i++) { await p.touchscreen.tap(bx[0], bx[1]); await p.waitForTimeout(90); }
  await p.waitForTimeout(400);
  o.clicks = await p.evaluate(() => window.__n >= 2);
  o.noZoom = await p.evaluate(() => !window.visualViewport || Math.abs(window.visualViewport.scale - 1) < .01);
  o.dblPrevented = await p.evaluate(() => { const e = new MouseEvent('dblclick', { bubbles: true, cancelable: true }); document.body.dispatchEvent(e); return e.defaultPrevented; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
