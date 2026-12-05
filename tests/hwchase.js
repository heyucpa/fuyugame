// 高速公路追小偷十關（每關玩法不同）：抓到有動畫、選關（一關一關開、NEW）、⭐加速、🚨警笛讓慢車開走、🍌香蕉皮轉圈、第 3 關晚上下雨、過關存 hwLv、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete copState().hwLv;
      openHighwayChase(); await w(100); o.menu = openHighwayChase.test.unlocked === 1 && document.querySelectorAll('#modalCard .is-new').length === 1;
      openHighwayChase(0); let C = openHighwayChase.test; C.obs.length = 0;
      C.obs.push({ x: 70, lane: C.me.lane, k: 'star', hit: false }); await w(120); o.star = C.me.boost > 0;
      C.obs.length = 0; C.obs.push({ x: 300, lane: 0, k: 'car', c: 'red', hit: false }); C.siren(); await w(400); o.siren = C.sirenCd > 0 && (!C.obs.length || C.obs[0].x > 300);
      C.th.swap = 99; C.th.lane = C.me.lane; C.th.y = C.me.y; C.obs.length = 0; C.gap = 31; await w(1000); o.anim = C.catching === true && !/抓到浣熊小偷/.test(document.querySelector('.game-card').textContent); await w(2600);
      o.win1 = copState().hwLv === 1 && /抓到浣熊小偷/.test(document.querySelector('.game-card').textContent) && /第 2 關/.test(document.querySelector('.game-card').textContent);
      close(); openHighwayChase(1); C = openHighwayChase.test; C.obs.length = 0; C.th.swap = 99;
      const g0 = C.gap; C.obs.push({ x: 70, lane: C.me.lane, k: 'banana', hit: false }); await w(120); o.banana = C.me.spin > 0 && C.gap > g0;
      const l0 = C.me.lane; C.move(l0 === 2 ? -1 : 1); o.spinNoSteer = C.me.lane === l0;
      o.ten = HW_PLAN.length === 10 && new Set(HW_PLAN.map(P => P.name)).size === 10;
      close(); openHighwayChase(8); C = openHighwayChase.test; o.night = C.plan.night && C.plan.rain; close();
      openHighwayChase(4); C = openHighwayChase.test; C.th.swap = 99; C.obs.length = 0; C.th.lane = C.me.lane; C.th.y = C.me.y; C.gap = 31; await w(150); o.giftsNeeded = C.gap > 100 && !copState().hwLv5;
      for (let i = 0; i < 5; i++) { C.obs.push({ x: 70, lane: C.me.lane, k: 'gift', hit: false }); await w(60); } o.giftsGot = C.gifts === 5;
      C.th.lane = C.me.lane; C.th.y = C.me.y; C.obs.length = 0; C.gap = 31; await w(3600); o.giftsWin = /抓到浣熊小偷/.test(document.querySelector('.game-card').textContent);
      close(); openHighwayChase(5); C = openHighwayChase.test; C.obs.length = 0; const ln = C.me.lane; const g5 = C.gap; C.obs.push({ x: 74, lane: 0, k: 'gate', open: (ln + 1) % 3, hit: false }); await w(150); o.tollBlock = C.gap > g5;
      close(); openHighwayChase(6); C = openHighwayChase.test; C.th.swap = 99; C.obs.length = 0; C.th.lane = C.me.lane; C.th.y = C.me.y; C.gap = 31; await w(150); o.twoCars = C.caught === 1 && C.gap > 100 && !/抓到浣熊/.test(document.querySelector('.game-card').textContent);
      close(); openHighwayChase(7); C = openHighwayChase.test; C.obs.length = 0; C.me.lane = 1; C.setWind(0.01); await w(1900); o.wind = C.me.lane !== 1;
      close(); openHighwayChase(9); C = openHighwayChase.test; o.boss = C.plan.boss && C.plan.catches === 3; close();
      const bad = JSON.parse(JSON.stringify(G)); bad.cop.hwLv = 19; o.saveCap = normalizeSave(bad).cop.hwLv === 10; bad.cop.hwLv = 'x'; o.saveClean = !('hwLv' in normalizeSave(bad).cop);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
