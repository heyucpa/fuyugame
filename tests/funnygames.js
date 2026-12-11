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
      G.guide = 'done'; close(); speak = () => true; G.buddy = null;
      // 🌳 猛爬、褲子勾住
      openTreeClimb(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(100); let T = playTreeClimb.test; T.skip(); await w(50);
      const h0 = T.h; T.rush(); o.rush = T.h > h0 + 1; T.snag = 1; const h1 = T.h; T.hand('L'); T.hand('R'); o.snag = T.h === h1;
      o.rushBtn = [...document.querySelectorAll('#modalCard button')].some(b => /猛爬/.test(b.textContent)); close();
      // 🏃 衝刺、鞋子飛走
      openRunGame(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(100); const R = openRunGame.test; R.skipCountdown(); R.tick(.01);
      const m0 = R.me(); R.dash(); o.dash = R.me() > m0 + 3; R.forceShoe(); const m1 = R.me(); R.tap(); o.shoe = R.me() - m1 < RUN_STEP * .8 && R.shoeT() > 0; close();
      // 🥕 水花舞、辣椒吹上天
      openGardenGuard(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[2].click(); await w(100); const Q = playGardenGuard.test; Q.water = 999;
      Q.plant('pea', 0, 0); Q.spawn('lady', 0); Q.pests[0].x = 120; for (let i = 0; i < 40 && !Q.pests[0].home; i++) Q.step(.1); o.dance = Q.pests[0].home === 1 && Q.pests[0].dance > 0; const xd = Q.pests[0].x; Q.step(.1); o.danceStay = Q.pests[0].x === xd;
      Q.spawn('bug', 2); const pb = Q.pests[Q.pests.length - 1]; pb.x = 200; Q.plant('pepper', 2, 0); for (let i = 0; i < 15; i++) Q.step(.1); o.fly = pb.home === 2 && pb.fly > 0; close();
      // 🥞 倒下來變帽子
      openStackGame(); await w(100); const S = openStackGame.test; for (let i = 0; i < 6; i++) { S.layers.push({ x: 180, w: 120 }); } S.finish(false); await w(1600); o.hat = S.toppled && S.hat.length >= 3 && /帽子/.test(document.getElementById('modalCard').textContent); close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
