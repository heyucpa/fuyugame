const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; const v = document.getElementById('vevScene'); if (v) v.remove(); };
    const pages = async () => { for (let i = 0; i < 14 && document.getElementById('vevScene'); i++) { await w(220); const st = document.querySelector('#vevScene .vev-stage'); if (st) st.click(); } await w(250); };
    const pick = async re => { const b = [...document.querySelectorAll('#modalCard button')].find(x => re.test(x.textContent)); if (!b) return false; b.click(); await w(200); return true; };
    const st = () => document.getElementById('modalCard').textContent;
    try {
      G.guide = 'done'; close(); speak = () => true; delete G.spyX;
      for (const id of ['dept', 'hospital', 'party']) {
        const b0 = G.bells; spyCase(id, false); await pages(); const T = spyCaseInspect.test;
        const fj = T.people.findIndex(p => p.fake), hj = T.people.findIndex(p => !p.fake);
        T.tapPerson(fj); await w(50); const fmsg = T.msg; T.tapPerson(hj); await w(50);
        o[id + 'Clue'] = /圓|香蕉|沒有邀請卡/.test(fmsg);
        await pick(/我知道是誰了/); await pick(new RegExp(T.people[hj].nm)); await pages(); o[id + 'Wrong'] = /我知道是誰了/.test(st());
        await pick(/我知道是誰了/); await pick(new RegExp(T.people[fj].nm)); o[id + 'Best'] = await pick(/悄悄告訴/); await pages();
        o[id + 'Done'] = /破案了/.test(st()) && G.bells >= b0 + 150; close();
      }
      // 🏛️ 假名畫
      openFakePainting(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(100); const P = playFakePainting.test;
      P.picks.slice(0, 4).forEach(q => P.tapDiff(q.id, 1)); o.paint4 = P.found.size === 4 && !P.ended; P.tapDiff(P.picks[4].id, 0); o.paintDone = P.ended;
      await w(1700); o.paintReveal = P.revealed && !!document.getElementById('vevScene'); await pages(); close();
      // 🗿 木頭人
      openStatueGame(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(100); const S = playStatueGame.test;
      S.turnNow(); await w(50); S.tapOther(); await w(50); o.statueMiss = S.caught === 0;
      for (let k = 0; k < 3; k++) { S.phase = 'look'; S.turnNow(); await w(50); S.tapThief(); await w(50); }
      o.statueCaught = S.caught === 3; await w(2200); o.statueReveal = S.revealed; await pages(); close();
      const names = allQuickGames().filter(g => qgCat(g) === 'brain').map(g => g.name); o.menu = ['假店員', '假名畫', '公園木頭人', '假醫生', '派對假客人'].every(n => names.includes(n));
      G.spyX = { p: { a: 1 } }; o.norm = !normalizeSave(JSON.parse(JSON.stringify(G))).spyX;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
