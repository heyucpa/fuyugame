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
      G.guide = 'done'; close(); G.islEv = {}; openIsland(); await w(900);
      const b0 = G.bells; islEvOffer('balloon'); await w(50); const tx = document.getElementById('modalCard').textContent;
      o.asks = /要不要去坐坐看/.test(tx) && !document.getElementById('vevScene') && G.bells === b0;
      [...document.querySelectorAll('#modalCard .lv-btn')].find(b => /不用了/.test(b.textContent)).click(); await w(100);
      o.decline = !document.getElementById('vevScene') && G.bells === b0 && G.islEv.n === 1;
      islEvOffer('meteor'); await w(50); [...document.querySelectorAll('#modalCard .lv-btn')].find(b => /去看流星/.test(b.textContent)).click(); await w(150);
      o.accept = !!document.getElementById('vevScene') && /天空亮亮/.test(document.body.textContent) && G.islEv.n === 2;
      document.querySelectorAll('#vevScene').forEach(x => x.remove()); close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
