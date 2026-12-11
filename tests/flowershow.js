const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; const v = document.getElementById('vevScene'); if (v) v.remove(); };
    try {
      G.guide = 'done'; close(); speak = () => true; delete G.flowerShow; delete G.fshowTrophy;
      // 沒有開花：提示去種花
      Object.keys(G.garden || {}).forEach(u => G.garden[u].s = 0);
      openFlowerShow(); await w(50); o.noBloom = /還沒有開花/.test(document.getElementById('modalCard').textContent); close();
      // 擺三個開花的花盆
      const room = G.rooms[0]; room.items = room.items || []; const uids = [];
      for (let i = 0; i < 3; i++) { const uid = 'fs' + i; room.items.push({ id: 'planter', uid, x: i, y: 0, rot: 0 }); uids.push(uid); }
      G.garden = G.garden || {}; uids.forEach((u, i) => G.garden[u] = { s: 4, w: 0, f: ['red', 'pink', 'blue'][i] });
      G.flowerDex = { red: true, pink: true, blue: true, yellow: true, white: true, purple: true };
      o.blooms = fshowBlooms().length === 3;
      o.score = fshowScore('red', 'pink', 3) > fshowScore('red', 'blue', 1) - 1.5 + 2;   // 配色＋多盆比較高
      const b0 = G.bells;
      openFlowerShow(); await w(50); const pick = [...document.querySelectorAll('#modalCard button')].find(b => /紅色鬱金香/.test(b.textContent)); o.pick = !!pick; pick.click(); await w(50);
      const rib = [...document.querySelectorAll('#modalCard button')].find(b => /粉紅緞帶/.test(b.textContent)); o.rib = !!rib; rib.click(); await w(200);
      o.scene = !!document.getElementById('vevScene');
      const S = G.flowerShow; o.done = S.done === 1 && S.rank >= 1 && S.rank <= 4 && G.bells > b0;
      o.trophy = S.rank !== 1 || (G.fshowTrophy === 1 && !!FURN_BY_ID.flower_trophy);
      close();
      openFlowerShow(); await w(50); o.once = /這週已經比過了/.test(document.getElementById('modalCard').textContent); close();
      // 下週可以再比
      G.flowerShow.wk = '2000-1-3'; o.nextWeek = fshowState().done === 0;
      // 存檔檢查
      G.flowerShow = { wk: 'x', done: 5, rank: 1, wins: 0 }; const n1 = normalizeSave(JSON.parse(JSON.stringify(G))); o.norm = !n1.flowerShow;
      G.flowerShow = { wk: weekKey(), done: 1, rank: 2, wins: 1 }; const n2 = normalizeSave(JSON.parse(JSON.stringify(G))); o.normOk = n2.flowerShow && n2.flowerShow.rank === 2;
      o.menu = allQuickGames().some(g => g.name === '花卉比賽' && g.where === 'park' && qgCat(g) === 'care') && !!PH_GO.flowershow;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
