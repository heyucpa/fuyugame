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
      openTreeClimb(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(100); const T = playTreeClimb.test; T.skip(); await w(50);
      T.hand('L'); T.hand('R'); o.climb = T.h > .7; const h1 = T.h; T.hand('R'); o.slip = T.h < h1;
      const sd = T.side; T.swap(); o.swap = T.side !== sd;
      T.cone(T.side); await w(200); o.hit = T.hits === 1;
      T.cone(1 - T.side); await w(200); o.dodge = T.dodged === 1;
      T.sh = 0; T.h = CLIMB_GOAL - .2; T.hand(T.h > 0 ? 'L' : 'R'); T.hand('R'); await w(300); o.win = T.ended && T.place === 1 && /第一名/.test(document.getElementById('modalCard').textContent);
      close(); openTreeClimb(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[2].click(); await w(100); playTreeClimb.test.skip(); playTreeClimb.test.sh = CLIMB_GOAL - .01; await w(300); o.lose = playTreeClimb.test.ended && playTreeClimb.test.place === 2; close();
      o.menu = allQuickGames().some(g => g.name === '爬樹比賽' && g.where === 'park' && qgCat(g) === 'move');
      o.qiqi = (PH_STORIES.qiqi || []).some(T => /爬樹比賽/.test(T.m) && !/明天/.test(T.m));
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
