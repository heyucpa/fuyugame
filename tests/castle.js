// 海底王子城堡：地點（兩間、潛水艇）、王子長得像爸爸（同髮型眼鏡＋皇冠披風）、跳舞（按對動作、星星、珍珠皇冠）、每天的活動一天領一次、找珍珠、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.castle;
      const next = async n => { for (let i = 0; i < n; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); } };
      o.place = !!PLACES.castle && PLACES.castle.rooms.length === 2 && HOSTS.prince.parentOf === 1 && placeIsle('castle') === '海底・坐潛水艇';
      const pw = princeWho(); o.dadFace = pw.hair === PARENTS[1].hair && pw.glasses === PARENTS[1].glasses && pw.outfit.head === 'crown' && !!PARENT_CLOTHES.prince_cape;
      travelArrive('castle', 0); await w(800); $('#modal').hidden = true; o.arrived = G.away && G.away.place === 'castle' && roomIcon(PLACES.castle.rooms[1], 1) === '💃';
      const ids = PLACES.castle.rooms[0].items.map(i => i.id); o.furn = ['castle_throne', 'castle_pillar', 'coral_red', 'seaweed', 'clam_shell'].every(id => ids.includes(id) && !!FURN_BY_ID[id]);
      openPrinceDance(); await w(300); const T = openPrinceDance.test; o.danceNotes = T.notes.length === 16;
      const n0 = T.notes[0]; T.S.t = n0.at - 1; T.judge(n0.k); o.early = T.S.hit === 0; T.S.t = n0.at; T.judge(n0.k); o.hit = T.S.hit === 1 && n0.res === 'hit';
      const n1 = T.notes[1]; T.S.t = n1.at; T.judge((n1.k + 1) % 3); o.wrong = n1.res === 'miss' && T.S.hit === 1;
      const b0 = G.bells; T.hitAll(); T.finish(); await w(300); o.stars = castleState().best === 3 && G.bells > b0 && G.wardrobe.includes('pearl_crown') && castleState().gift === 1;
      closeGameWindow(); $('#modal').hidden = true; const b1 = G.bells; castleEvent(); await w(200); o.evScene = !!document.getElementById('vevScene'); await next(3); o.event = castleState().d === today() && G.bells === b1 + 300;
      castleEvent(); await w(200); await next(3); o.once = G.bells === b1 + 300;
      openPearlHunt(); const pp = openPearlHunt.test.pearl; const shells = [...document.querySelectorAll('#modalCard .invite-row button')]; const b2 = G.bells; shells[pp].click(); await w(200); o.pearl = G.bells > b2 && /找到珍珠/.test(document.getElementById('modalCard').textContent);
      closeGameWindow(); $('#modal').hidden = true; host.n = HOSTS.prince;
      const bad = JSON.parse(JSON.stringify(G)); bad.castle = { d: 5, dance: -1, best: 9, gift: 'x' }; const c = normalizeSave(bad).castle; o.saveClean = c.d === '' && c.dance === 0 && c.best === 0 && c.gift === 0;
      o.saveKeep = normalizeSave(JSON.parse(JSON.stringify(G))).castle.best === 3;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
