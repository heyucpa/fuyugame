// 賽車道具按鈕：真的點畫面上的道具按鈕會用出道具（香蕉丟在後面、火箭加速）——以前這行程式被註解吃掉，按了沒反應
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = {};
  for (let i = 0; i < 6; i++) { await p.waitForTimeout(300); await p.evaluate(() => { document.querySelectorAll('button').forEach(b => { if (/跳過/.test(b.textContent) && b.offsetParent) b.click(); }); document.getElementById('modal').hidden = true; document.querySelectorAll('#showcase,.toast').forEach(x => x.remove()); }); }
  try {
    await p.evaluate(() => { G.guide = 'done'; openKart(); }); await p.waitForTimeout(500);
    for (let i = 0; i < 10 && !(await p.evaluate(() => !!(typeof playKart !== 'undefined' && playKart.test))); i++) { await p.evaluate(() => { const bt = [...document.querySelectorAll('#modalCard button')].find(x => /開始|出發|比賽|一般|簡單|跑/.test(x.textContent) && x.offsetParent); bt && bt.click(); }); await p.waitForTimeout(400); }
    await p.evaluate(() => playKart.test.go && playKart.test.go()); await p.waitForTimeout(800);
    for (let i = 0; i < 20 && (await p.evaluate(() => playKart.test.st().state)) !== 'race'; i++) await p.waitForTimeout(300);
    o.racing = await p.evaluate(() => playKart.test.st().state === 'race');
    const itemBtn = async () => p.evaluate(() => { const bs = [...document.querySelectorAll('#modalCard button')]; const bt = bs.find(x => /🎁|🍌|🚀|⭐/.test(x.textContent) && x.offsetParent); if (!bt) return null; const r = bt.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    await p.evaluate(() => playKart.test.giveItem('rocket')); await p.waitForTimeout(150);
    let pt = await itemBtn(); await p.mouse.click(pt.x, pt.y); await p.waitForTimeout(150);
    o.rocketUsed = await p.evaluate(() => playKart.test.st().item === null && playKart.test.st().boost > 0);
    await p.evaluate(() => playKart.test.giveItem('banana')); await p.waitForTimeout(150);
    pt = await itemBtn(); await p.mouse.click(pt.x, pt.y); await p.waitForTimeout(150);
    o.bananaUsed = await p.evaluate(() => playKart.test.st().item === null);
  } catch (e) { o.err = String(e.stack).slice(0, 300); }
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
