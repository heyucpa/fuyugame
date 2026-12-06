// 去國外朋友的國家玩：服務處選國家、搭機動畫、接東西／點點看／翻牌三種小遊戲、過關拿明信片、手機看明信片、集滿 11 張大獎、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.postcards;
      const next = async n => { for (let i = 0; i < n; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); } };
      o.allGames = FOREIGN.every(f => COUNTRY_GAMES[f.id] && ['catch', 'tap', 'memory'].includes(COUNTRY_GAMES[f.id].k));
      travelArrive('service', 0); await w(600); $('#modal').hidden = true; openServiceDesk(); await w(100);
      const ct = [...document.querySelectorAll('#modalCard button')].find(b => /去國外朋友家玩/.test(b.textContent)); o.deskBtn = !!ct; ct.click(); await w(100);
      [...document.querySelectorAll('#modalCard button')].find(b => /冰山企鵝島/.test(b.textContent)).click(); await w(300); o.trip = !!document.getElementById('vevScene'); await next(2); await w(300);
      let T = openCountryGame.test; o.gameOpen = !$('#modal').hidden && /企鵝島/.test(document.getElementById('modalCard').textContent);
      T.S.score = 5; T.finish(); o.notEnough = !postcardState().f_peng; await w(100);
      openCountryGame(FOREIGN_BY_ID.f_peng); await w(200); T = openCountryGame.test; T.S.score = 12; const b0 = G.bells; T.finish(); await w(200); o.card = postcardState().f_peng === 1 && G.bells > b0;
      openCountryGame(FOREIGN_BY_ID.f_parr); await w(200); T = openCountryGame.test; T.S.items.push({ x: 100, y: 100, life: 5, e: '💎', good: true }, { x: 200, y: 100, life: 5, e: '💣', good: false }); T.hit(100, 100); T.hit(200, 100); o.tap = T.S.score === 1 && T.S.bad === 1;
      openCountryGame(FOREIGN_BY_ID.f_dino); await w(200); T = openCountryGame.test; const cs = T.cards; const pairs = {}; cs.forEach((c, i) => { (pairs[c.e] = pairs[c.e] || []).push(i); });
      Object.values(pairs).forEach(([a, b]) => { T.flip(a); T.flip(b); }); await w(700); o.memory = cs.every(c => c.done) && postcardState().f_dino === 1;
      closeGameWindow(); $('#modal').hidden = true; openPhone(); await w(100); o.app = /明信片/.test(document.getElementById('phoneWrap').textContent); openPhonePostcards(); await w(100); o.album = /2 \/ 11/.test(document.getElementById('phoneWrap').textContent) && document.querySelectorAll('#phoneWrap canvas').length === 11; closePhone();
      FOREIGN.forEach(f => { if (f.id !== 'f_star') postcardState()[f.id] = 1; }); delete postcardState().f_star; openCountryGame(FOREIGN_BY_ID.f_star); await w(200); T = openCountryGame.test; T.S.score = 20; const b1 = G.bells; T.finish(); await w(1800); o.all = Object.keys(postcardState()).length === 11 && G.bells >= b1 + 1000;
      closeGameWindow(); $('#modal').hidden = true;
      const bad = JSON.parse(JSON.stringify(G)); bad.postcards = { f_peng: 1, x: 1, f_monk: 'y' }; const nb = normalizeSave(bad); o.save = nb.postcards.f_peng === 1 && !('x' in nb.postcards) && !('f_monk' in nb.postcards);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
