const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent) && !b.disabled);
    G.guide = 'done'; speak = () => true; picSay = () => {}; picOn = () => false; G.bells = 50000; G.lots = { m: { d: lotDesignDefault(), built: 1, cost: 65000, use: 'bakery', open: 1, fund: 3000, pop: 30 } }; G.rooms.push({ name: '新房子', w: 8, d: 8, wall: 'wp_cream', floor: 'fl_wood', items: [], wallItems: [], lot: 'm' }); saveGame();
    const S = lotState('m'), kinds = {}, outs = {};
    for (let run = 0; run < 3; run++) {
      openBakeLive('m'); await w(200); const T = openBakeLive.test; window.BL_SPEED = 4; T.startEvent('reporter'); const vk = T.REP.k; kinds[vk] = 1;
      let guard = 0, greeted = false, interviewed = false, pop0 = S.pop;
      while (guard++ < 400) { await w(60); const vs = document.getElementById('vevScene');
        if (vs) { const txt = vs.textContent; if (/頭版|節目播出|直播好多人|報導出來|報導寫|等太久/.test(txt)) outs[vk] = outs[vk] || txt.slice(0, 20); vs.querySelector('.big').click(); continue; }
        const pt = T.panel.textContent; if (/為什麼這麼好吃/.test(pt)) { T.panel.querySelector('button').click(); interviewed = true; continue; }
        const m = /一共 (\d+) 元，給你 (\d+) 元/.exec(pt); if (m) { [...T.panel.querySelectorAll('button')].find(b => b.textContent === `${+m[2] - +m[1]} 元`).click(); continue; }
        const c = T.REP && T.REP.c; if (c && !c.greeted && c.st !== 'out') { const cv = document.querySelector('#modalCard canvas.game-canvas'), r = cv.getBoundingClientRect(), [sx, sy] = blIso(c.gx, c.gy); cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + sx * r.width / 360, clientY: r.top + (sy - 18) * r.height / 232, bubbles: true })); greeted = !!c.greeted; }
        if (interviewed && !document.getElementById('vevScene') && c && c.repDone) break; }
      o['run' + run] = interviewed && greeted && !!T.MEM['rep_' + vk] && S.pop >= pop0 + 9;
      window.BL_SPEED = 1; closeGameWindow(); shopState().n = 0; }
    o.variety = Object.keys(outs).length >= 1; o.dbg = JSON.stringify(kinds) + JSON.stringify(outs);
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = Object.keys(N.lots.m.mem).some(k => /^rep_/.test(k));
    return o; });
  console.log('dbg', o.dbg); delete o.dbg;
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
