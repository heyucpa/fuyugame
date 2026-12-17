const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    G.guide = 'done'; o.first = evGate(); evMark(); o.blocked = !evGate(); evLastAt = performance.now() - 370000; o.normalOk = evGate();
    G.evLv = 'few'; o.fewBlocked = !evGate(); G.evLv = 'many'; evLastAt = performance.now() - 190000; o.manyOk = evGate();
    // 電話：剛有事件的時候不會打來
    evMark(); phoneNextAt = 1; let rang = false; const pr = phoneRing; phoneRing = () => { rang = true; }; const rnd = Math.random; Math.random = () => 0.01; try { phoneTick(); } catch (e) {} Math.random = rnd; phoneRing = pr; o.noRing = !rang;
    document.querySelector('[data-tab="save"]').click(); await w(200); o.setting = /事件多寡/.test($('#tabBody').textContent); [...document.querySelectorAll('#tabBody button')].find(b => /少（/.test(b.textContent)).click(); o.saved = G.evLv === 'few';
    evLastAt = -1e9; openHanziGame(); await w(1300); o.busyGame = !evGate(); closeGameWindow(); $('#modal').hidden = true; await w(200); o.waitAfter = !evGate() && performance.now() - evLastAt < EV_LV[evLv()][0];
    const N = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { evLv: 'hack' })); o.badSave = N.evLv == null;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
