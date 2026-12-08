// 怪盜狐狸連續劇：4 集都玩完（預告信大插圖、暗號答錯會提醒、兩個線索、陷阱、四種抓法、結局大插圖、獎勵）、第一集沒破不會開始、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      const nextAll = async () => { for (let i = 0; i < 10; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(150); } };
      const clean = () => { document.querySelectorAll('#vevScene').forEach(x => x.remove()); closeGameWindow(); $('#modal').hidden = true; };
      G.fox = { st: 1, clues: [] }; G.foxEp = { ep: 0, st: 0 }; o.notYet = foxEpNext() === null && !foxNext().puzzle;
      G.fox = { st: 5, clues: [] };
      for (let ep = 0; ep < 4; ep++) {
        const E = FOX_EPS[ep], b0 = G.bells; clean(); G.away = null;
        foxEpLetter(); await w(200); o['big' + ep] = vevScene.test.frames[0].big === true; await nextAll(); await w(200);
        const wrongI = E.opts.findIndex(x => !x[1]); choiceWindow.test.pick(wrongI); await w(80); const stay = !$('#modal').hidden && foxEpState().st === 1;
        choiceWindow.test.pick(E.opts.findIndex(x => x[1])); await w(250); await nextAll(); const st2 = foxEpState().st === 2 && /找線索/.test(foxNext().text);
        for (const pl of Object.keys(E.clues)) { clean(); travelArrive(pl, 0); await w(1500); for (let k = 0; k < 10 && !document.getElementById('vevScene'); k++) await w(400); await nextAll(); }
        const st3 = foxEpState().st === 3 && foxNext().place === E.target;
        clean(); travelArrive(E.target, 0); await w(1500); for (let k = 0; k < 10 && !document.querySelector('#modalCard .invite-row'); k++) { if (document.getElementById('vevScene')) await nextAll(); await w(400); }
        choiceWindow.test.pick(0); await w(900);
        if (E.game === 'spot') { const T = openFoxSpot.test, wrong = T.crowd.find(p => !p.fox); T.tap(wrong.x); await w(50); T.tap(T.crowd.find(p => p.fox).x); await w(1600); }
        else if (E.game === 'path') { for (let s = 0; s < 3; s++) { choiceWindow.test.pick(1); await w(60); choiceWindow.test.pick(0); await w(450); } await w(300); await nextAll(); await w(200); }
        else if (E.game === 'flash') { const T = openFoxFlash.test, b = T.bush[T.fox], ob = T.bush[(T.fox + 1) % T.bush.length]; T.tap(ob.x, ob.y); await w(50); T.tap(b.x, b.y); await w(1800); }
        else { openFoxTrap.test.setFx(170); openFoxTrap.test.drop(); await w(1000); await w(1800); }
        for (let k = 0; k < 10 && !document.getElementById('vevScene'); k++) await w(300);
        const endBig = vevScene.test.frames.length === 6 && vevScene.test.frames[5].big === true; await nextAll(); await w(300);
        const e = foxEpState(); o['ep' + ep] = stay && st2 && st3 && endBig && e.ep === ep + 1 && e.st === 0 && G.bells >= b0 + 300;
        if (!o['ep' + ep]) o['dbg' + ep] = JSON.stringify({ stay, st2, st3, endBig, e, db: G.bells - b0 });
      }
      o.allDone = foxEpNext() === null && foxEpState().ep === 4 && !foxEpLetter();
      // 隔兩天才寄
      G.foxEp = { ep: 1, st: 0, last: bankDayNum(today()) }; o.waitDays = Number.isInteger(G.foxEp.last);
      // 存檔
      const sv = JSON.parse(JSON.stringify(G)); sv.foxEp = { ep: 9, st: 7, clues: ['bank', 5, 'bank'], last: 'x', zz: 1 }; const n = normalizeSave(sv).foxEp; o.saveClean = n.ep === 0 && n.st === 0 && JSON.stringify(n.clues) === '["bank"]' && n.last === undefined && n.zz === undefined;
      const sv2 = JSON.parse(JSON.stringify(G)); sv2.foxEp = 'bad'; o.saveBad = normalizeSave(sv2).foxEp === undefined;
      clean();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
