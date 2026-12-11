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
      G.guide = 'done'; close(); speak = () => true;
      openGardenGuard(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(150); const T = playGardenGuard.test;
      o.cards = document.querySelectorAll('#modalCard .gg-cards button').length === 3;
      const w0 = T.water; o.plant = T.plant('flower', 0, 0) && T.water === w0 - 25 && !T.plant('pea', 0, 0);
      T.water = 10; o.poor = !T.plant('pea', 1, 1); T.water = 500;
      for (let i = 0; i < 70; i++) T.step(.1); o.flowerDrop = T.drops.length > 0;
      const d = T.drops[0]; const w1 = T.water; T.tap(d.x, d.ty); T.step(.01); o.collect = T.water === w1 + 25 || T.water >= w1 + 25;
      T.plant('pea', 1, 0); const n = T.pests.length; T.spawn('bug', 1); for (let i = 0; i < 150 && T.pests.some(p => !p.home); i++) T.step(.1); o.goHome = T.sent >= 1;
      T.plant('cactus', 2, 3); T.spawn('snail', 2); for (let i = 0; i < 120; i++) T.step(.1); const sn = T.pests.find(p => p.k === 'snail' && !p.home); o.block = !!sn && sn.x > T.cx(3);
      // 紅蘿蔔被叼走
      const c0 = T.carrots; T.pests.push({ k: 'bug', r: 0, x: 30, hp: 3, sp: 9, wet: 0, home: 0, eat: 0, wob: 0 }); T.step(.1); o.carrot = T.carrots === c0 - 1;
      // 守住：全部生完、沒有蟲
      T.setSpawned(GG_LEVELS[0].n); T.pests.forEach(p => p.home = 1); T.step(.1); o.win = T.ended && T.result === 'win' && /守住菜園/.test(document.getElementById('modalCard').textContent);
      close();
      // 挑戰：辣椒整排吹走
      openGardenGuard(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[2].click(); await w(100); const T2 = playGardenGuard.test; T2.water = 999;
      T2.spawn('bug', 3); T2.spawn('lady', 3); T2.pests.forEach(p => p.x = 200); T2.plant('pepper', 3, 0); for (let i = 0; i < 15; i++) T2.step(.1); o.pepper = T2.pests.filter(p => p.r === 3).every(p => p.home);
      // 紅蘿蔔全沒了
      for (let k = 0; k < 5; k++) { T2.pests.push({ k: 'bug', r: k, x: 30, hp: 3, sp: 9, wet: 0, home: 0, eat: 0, wob: 0 }); T2.step(.1); } o.lose = T2.ended && T2.result === 'lose';
      close();
      o.menu = allQuickGames().some(g => g.name === '保護小菜園' && g.where === 'grandma' && qgCat(g) === 'brain') && !!PH_GO.garden;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
