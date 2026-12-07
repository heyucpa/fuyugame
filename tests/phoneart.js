// iPhone：手機裡用手指拖可以往下滑（自己寫的捲動）、拖過不會誤點、自己畫手機殼（畫、存、外框變成畫、存檔檢查）
const { chromium, devices } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ ...devices['iPhone 13'] }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => { const s = [...document.querySelectorAll('button')].find(b => /跳過/.test(b.textContent)); if (s) s.click(); }); await p.waitForTimeout(800);
  await p.evaluate(() => { G.guide = 'done'; $('#modal').hidden = true; delete G.phoneArt; G.phoneSkin = 'basic'; openPhone(); }); await p.waitForTimeout(400);
  const o = {}; const cdp = await ctx.newCDPSession(p);
  // 手指拖（觸控事件），不是捲動手勢：自己寫的捲動也要動
  const box = await p.locator('.ph-apps').boundingBox(), x = Math.round(box.x + box.width / 2), y0 = Math.round(box.y + box.height - 30), y1 = Math.round(box.y + 30);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: y0 }] });
  for (let i = 1; i <= 10; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: Math.round(y0 + (y1 - y0) * i / 10) }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(300);
  o.dragScroll = await p.evaluate(() => document.querySelector('.ph-apps').scrollTop > 100);
  o.notOpenedByDrag = await p.evaluate(() => /我的小手機/.test(document.querySelector('.phone-top .sp').textContent));
  await p.locator('.ph-apps button').last().tap(); await p.waitForTimeout(400);
  o.tapAfter = await p.evaluate(() => /換手機殼/.test(document.querySelector('.phone-top .sp').textContent));
  await p.evaluate(() => [...document.querySelectorAll('#phoneWrap button')].find(b => /自己畫手機殼/.test(b.textContent)).click()); await p.waitForTimeout(300);
  o.artOpen = await p.evaluate(() => !!openPhoneArt.test && /自己畫手機殼/.test(document.querySelector('.phone-top .sp').textContent));
  const cb = await p.locator('#phoneWrap canvas').first().boundingBox();
  await p.mouse.move(cb.x + 20, cb.y + 20); await p.mouse.down(); await p.mouse.move(cb.x + cb.width - 20, cb.y + cb.height - 20, { steps: 8 }); await p.mouse.up();
  o.drew = await p.evaluate(() => { const g = openPhoneArt.test.g, d = g.getImageData(0, 0, openPhoneArt.test.cv.width, openPhoneArt.test.cv.height).data; let red = 0; for (let i = 0; i < d.length; i += 16) if (d[i] > 200 && d[i + 1] < 120 && d[i + 2] < 120) red++; return red > 20; });
  await p.evaluate(() => openPhoneArt.test.save()); await p.waitForTimeout(500);
  o.saved = await p.evaluate(() => G.phoneSkin === 'custom' && /^data:image\/jpeg/.test(G.phoneArt) && phoneSkin().art === true);
  o.frame = await p.evaluate(() => { openPhone(); return /url\(/.test(document.querySelector('.phone-frame').style.background); });
  o.save = await p.evaluate(() => { const bad = JSON.parse(JSON.stringify(G)); const ok1 = normalizeSave(bad).phoneSkin === 'custom'; bad.phoneArt = 'javascript:alert(1)'; const nb = normalizeSave(bad); return ok1 && !('phoneArt' in nb) && nb.phoneSkin !== 'custom'; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
