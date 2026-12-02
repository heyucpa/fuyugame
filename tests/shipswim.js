// 甲板泳池玩水：真的下水在池子裡來回游（不是站在池邊）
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
      G.guide = 'done'; $('#modal').hidden = true; travelArrive('ship', 0); await w(800); $('#modal').hidden = true;
      const it = curRoom().items.find(q => q.id === 'ship_pool'); o.label = /游泳/.test(ACTIVITIES.splash.label);
      fufuGoUse(it, false, 'splash'); for (let i = 0; i < 40 && !(fufu.act && fufu.act.key === 'splash'); i++) await w(150);
      o.swimming = !!(fufu.act && fufu.act.shipSwim) && swimNow.on;
      o.longer = fufu.act.until - fufu.act.start >= 9000;
      o.inFront = fufu.y >= it.y + 4;
      close(); homeArrive(); await w(300);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
