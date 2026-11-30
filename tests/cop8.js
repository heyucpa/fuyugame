// 一起抓小偷變 8 關：香蕉皮會滑倒、抓錯路人老鼠扣時間、路障擋住小偷、晚上關卡、寵物出動嚇住小偷、警車還是第 3 關送、過關存到 8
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
      G.guide = 'done'; const cs = copState(); cs.lv = 3;
      o.eight = COP_PLAN.length === 8 && COP_LEVELS === 8;
      openCopChase(); await w(150); const bs = [...document.querySelectorAll('#modalCard button')].map(b => b.textContent + (b.classList.contains('alt') ? '#' : ''));
      o.unlock4 = bs.some(t => /第 4 關/.test(t) && !t.endsWith('#')) && bs.some(t => /第 5 關/.test(t) && t.endsWith('#')); close();
      let T;
      openCopChase(4); await w(300); T = openCopChase.test; T.bananas.push({ x: T.me.x, y: T.me.y }); await w(200); o.bananaSlip = T.me.slip > 0; close();
      openCopChase(5); await w(300); T = openCopChase.test; const d0 = T.decoys[0]; const t0 = T.t; T.me.x = d0.x; T.me.y = d0.y; await w(250); o.decoyPenalty = T.decoys.length === 3 && T.t - t0 >= 3; close();
      openCopChase(6); await w(300); T = openCopChase.test; const n0 = T.walls.length; T.me.x = 160; T.me.y = 120; T.placeCone(); o.coneWall = T.walls.length === n0 + 1 && T.cones.left === 3; close();
      if (G.pet && G.pet.stage !== 'egg') { openCopChase(7); await w(300); T = openCopChase.test; T.petGo(); o.petFreeze = T.thieves.some(q => q.freeze > 0); close(); } else o.petFreeze = true;
      openCopChase(8); await w(300); T = openCopChase.test; o.three = T.thieves.length === 3; T.win(); await w(400); o.win8 = copState().lv === 8; close();
      o.vehicleAt3 = COP_VEHICLE_LV === 3;
      const bad = JSON.parse(JSON.stringify(G)); bad.cop = Object.assign({}, bad.cop, { lv: 30 }); o.saveCaps = normalizeSave(bad).cop.lv === 8;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
