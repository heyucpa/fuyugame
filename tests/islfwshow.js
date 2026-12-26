// 🎆 大地圖節日煙火不用一直放（家長 12/26）：一場 15 秒，之後休息 3 分鐘才再放；大地圖上的煙火不發出咻的聲音
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try { G.guide = 'done'; $('#modal').hidden = true; window.showcase = () => null; window.fwDay = () => true; window.islPhase = () => 'night';
      let whoosh = 0; const sp = Sound.play; Sound.play = (k, a) => { if (k === 'whoosh') whoosh++; return sp.call(Sound, k, a); };
      let launches = 0; const ol = fwLaunch; window.fwLaunch = function () { launches++; return ol.apply(this, arguments); };
      openIsland(); await w(1500); $('#modal').hidden = true; await w(2500); o.showFirst = launches > 0 && whoosh === 0;
      islFw.showUntil = performance.now() - 1; islFw.nextShow = performance.now() + ISL_FW_REST_MS; launches = 0; await w(3000); o.restAfterShow = launches === 0;
      o.timing = ISL_FW_SHOW_MS === 15000 && ISL_FW_REST_MS === 180000;
      Sound.play = sp; closeIsland();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
