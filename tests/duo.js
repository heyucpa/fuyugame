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
      o.cat = QG_CATS.some(c => c[0] === 'duo') && allQuickGames().filter(g => qgCat(g) === 'duo').length === 5;   // 12/20 多了合作冒險
      // 🌳 雙人爬樹
      openDuoClimb(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[1].click(); await w(100); const C = playDuoClimb.test; C.skip();
      o.pads = document.querySelectorAll('#modalCard .duo-pad').length === 2;
      C.hand(0, 'L'); C.hand(0, 'R'); C.hand(1, 'L'); C.hand(1, 'R'); o.both = C.P[0].h > .7 && C.P[1].h > C.P[0].h;   // 讓妹妹：一步比較大
      C.P[1].h = CLIMB_GOAL - .1; C.hand(1, 'L'); await w(100); o.climbWin = C.ended && C.winner === 1 && /妹妹先爬到樹頂/.test(document.getElementById('modalCard').textContent); close();
      // 🃏 翻牌
      openDuoMemory(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(100); const M = playDuoMemory.test;
      o.first = M.turn === 1; const ic = M.cards[0].ic, k2 = M.cards.findIndex((c, k) => k > 0 && c.ic === ic); M.flip(0); M.flip(k2); o.match = M.score[1] === 1 && M.turn === 1;
      const a = M.cards.findIndex(c => c.got < 0), b = M.cards.findIndex((c, k) => c.got < 0 && c.ic !== M.cards[a].ic); M.flip(a); M.flip(b); await w(1100); o.swap = M.turn === 0;
      const left = () => M.cards.map((c, k) => k).filter(k => M.cards[k].got < 0); while (left().length) { const L = left(), x = L[0], y = L.find(k => k !== x && M.cards[k].ic === M.cards[x].ic); M.flip(x); M.flip(y); }
      await w(100); o.memEnd = M.ended && /贏了|平手/.test(document.getElementById('modalCard').textContent); close();
      // 🥞 輪流疊鬆餅
      openStackGame('pancake', { easy: true }); await w(100); const S = openStackGame.test; o.stTurn = S.DU && S.DU.turn === 0;
      for (let i = 0; i < 5; i++) S.layers.push({ x: 180, w: 120 }); S.DU.turn = 1; S.finish(false); await w(1500); o.stEnd = /妹妹放的時候倒了/.test(document.getElementById('modalCard').textContent) && /疊了 [1-9]/.test(document.getElementById('modalCard').textContent) && /姊姊贏了/.test(document.getElementById('modalCard').textContent); close();
      // 🥕 一起守菜園
      openDuoGarden(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[1].click(); await w(100); const Q = playGardenGuard.test;
      o.ggWat = Q.wat[1] === Q.wat[0] + 50;
      const w0 = Q.wat[0], w1 = Q.wat[1]; Q.plant('flower', 0, 0); Q.plant('flower', 3, 0); o.ggOwn = Q.wat[0] === w0 - 25 && Q.wat[1] === w1 - 25;
      o.ggCards = document.querySelectorAll('#modalCard .gg-cards button').length === 6;
      Q.setSpawned(GG_DUO_LEVELS[1].n); Q.pests.forEach(p => p.home = 1); Q.step(.1); o.ggWin = Q.ended && /姊妹一起守住菜園/.test(document.getElementById('modalCard').textContent); close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
