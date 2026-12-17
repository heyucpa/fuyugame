const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent) && !b.disabled);
    G.guide = 'done'; speak = () => true; G.bells = 50000; G.lots = { m: { d: lotDesignDefault(), built: 1, cost: 65000, use: 'bakery', open: 1, fund: 3000, pop: 45 } }; G.rooms.push({ name: '新房子', w: 8, d: 8, wall: 'wp_cream', floor: 'fl_wood', items: [], wallItems: [], lot: 'm' }); saveGame();
    const S = lotState('m'); picOn = () => true; picSay = () => {};
    openMyShop('m'); const first = [...document.querySelectorAll('#modalCard .invite-row button')][0]; o.mgrFirst = /請店長/.test(first.textContent); first.click(); await w(300);
    const T = openBakeLive.test; o.hasMgr = !!T.MG; const f0 = S.fund, ing0 = T.D.ing; window.BL_SPEED = 8; let scenes = 0, greeted = false, guard = 0, evFired = false;
    while (guard++ < 500) { await w(100); const vs = document.getElementById('vevScene'); if (vs) { scenes++; const b = vs.querySelector('.big'); if (b) b.click(); continue; } if (btn(/^好！$/)) break;
      if (!evFired && T.D.t > 20) { evFired = true; T.startEvent('vip'); }
      if (!greeted && T.C.length) { const c = T.C.find(c2 => c2.st !== 'out'); if (c) { const cv = document.querySelector('#modalCard canvas.game-canvas'), r = cv.getBoundingClientRect(), [sx, sy] = blIso(c.gx, c.gy); cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + sx * r.width / 360, clientY: r.top + (sy - 18) * r.height / 232, bubbles: true })); greeted = !!c.greeted; } } }
    window.BL_SPEED = 1; for (let i = 0; i < 10 && document.getElementById('vevScene'); i++) { document.querySelector('#vevScene .big').click(); await w(300); }
    o.dbg = `cust ${T.D.cust} happy ${T.D.happy} sales ${T.D.sales} ing ${T.D.ing} wage ${T.D.wage} scenes ${scenes} mem ${Object.keys(T.MEM)}`;
    o.ended = !!btn(/^好！$/) && /有 \d+ 位客人開心回家/.test($('#modalCard').textContent);
    o.mgrWorked = T.D.happy >= 10 && T.D.ing > ing0 && T.D.wage === 100 + Math.round(T.D.sales * .15) && S.fund === f0 + T.D.sales - (T.D.ing - ing0) - T.D.wage;
    o.greet = greeted; o.memFirst = !!T.MEM.first && !!T.MEM.ev_vip; o.scenes = scenes >= 2;
    btn(/^好！$/).click(); await w(300); openShopLedger('m'); o.ledgerMem = /開店回憶/.test($('#modalCard').textContent) && !!btn(/第一筆生意/);
    btn(/第一筆生意/).click(); await w(300); o.replay = !!document.getElementById('vevScene'); document.getElementById('vevScene').remove();
    // 🐭 小老鼠、🌧️ 下雨（自己顧店，不是看圖模式）
    picOn = () => false; $('#modal').hidden = true; openBakeLive('m'); await w(200); const T2 = openBakeLive.test; T2.startEvent('mouse'); await w(300); for (let i = 0; i < 5 && document.getElementById('vevScene'); i++) { document.querySelector('#vevScene .big').click(); await w(300); }
    o.mouse = !!T2.mouse; { const sh = T2.SH[T2.mouse.shelf], cv = document.querySelector('#modalCard canvas.game-canvas'), r = cv.getBoundingClientRect(), [mx, my] = blIso(sh.gx + .7, sh.gy + .5); cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + mx * r.width / 360, clientY: r.top + (my - 22) * r.height / 232, bubbles: true })); } o.mouseGone = !T2.mouse;
    closeGameWindow();
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = !!N.lots.m.mem.first && !!N.lots.m.mem.ev_mouse;
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { lots: { m: Object.assign({}, G.lots.m, { mem: { hack: 'x', first: 5 } }) } })); o.badSave = !bad.lots.m.mem.hack && !bad.lots.m.mem.first;
    return o; });
  console.log('dbg', o.dbg); delete o.dbg;
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
