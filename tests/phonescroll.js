// 手機首頁在 iPhone 上可以往下滑：App 變多（還有小提醒），最下面的「換手機殼」滑得到、點得到（家長 12/07：底下的選單不能用）
const { chromium, devices } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ ...devices['iPhone 13'] }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => { const s = [...document.querySelectorAll('button')].find(b => /跳過/.test(b.textContent)); if (s) s.click(); }); await p.waitForTimeout(800);
  await p.evaluate(() => { G.guide = 'done'; $('#modal').hidden = true; delete G.diary; openPhone(); }); await p.waitForTimeout(400);
  const o = {};
  o.banner = await p.evaluate(() => /小提醒/.test(document.getElementById('phoneWrap').textContent));
  const box = await p.locator('.ph-apps').boundingBox(); const cdp = await ctx.newCDPSession(p);
  o.needsScroll = await p.evaluate(() => { const a = document.querySelector('.ph-apps'); return a.scrollHeight > a.clientHeight; });
  for (let k = 0; k < 3; k++) { await cdp.send('Input.synthesizeScrollGesture', { x: Math.round(box.x + box.width / 2), y: Math.round(box.y + box.height - 40), yDistance: -Math.round(box.height - 80), speed: 800 }); await p.waitForTimeout(500); if (await p.evaluate(() => { const a = document.querySelector('.ph-apps'); return a.scrollTop + a.clientHeight >= a.scrollHeight - 2; })) break; }   /* App 變多了：滑到底最多三次 */
  o.scrolled = await p.evaluate(() => document.querySelector('.ph-apps').scrollTop > 0);
  o.lastVisible = await p.evaluate(() => { const a = document.querySelector('.ph-apps'), r = [...a.querySelectorAll('button')].slice(-1)[0].getBoundingClientRect(), ar = a.getBoundingClientRect(); return r.bottom <= ar.bottom + 2; });
  await p.locator('.ph-apps button').last().tap(); await p.waitForTimeout(400);
  o.tapped = await p.evaluate(() => /換手機殼/.test(document.querySelector('.phone-top .sp').textContent));
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
