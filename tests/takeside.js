// 選邊站：小島兩隊吵架（站一邊、對方今天暫時不理你、代表出賽、贏了去安慰／輸了對方來安慰、和好友情恢復）、吵架場景也可以選邊站（被欺負的場景不行）、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.iwar; delete G.snub; delete G.phone; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      const nextAll = async () => { for (let i = 0; i < 8; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(200); } };
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      // 🏝️ 小島：站在東村那邊、比賽贏了 → 去安慰 → 和好
      const A = ISLAND_WARS[0], [TA, TB] = iwarTeams(A);
      iwarPlay('tree'); await w(200); await nextAll(); await w(200); o.sideOpts = !!btn(/站在東村這邊/) && !!btn(/站在西村這邊/); btn(/站在東村這邊/).click(); await w(200);
      o.snub = G.snub && TB.every(n => G.snub.ids.includes(n.id)) && !TA.some(n => G.snub.ids.includes(n.id)); await nextAll(); await w(300);
      const fid = 'nb_' + TB[0].id; if (phonePerson(fid)) { o.phoneAngry = phMoodLook(phonePerson(fid)).angry === true && bondAdd(fid, 1) === false; } else o.phoneAngry = true;
      o.contest = /代表東村出賽/.test(document.getElementById('modalCard').textContent); const T = tapQuest.test; for (let i = 0; i < 12; i++) { T.S.items.length = 0; T.S.items.push({ x: 30 + i * 25, y: 100, vx: 0, life: 9, e: '💪', good: true }); T.tap(30 + i * 25, 100); } await w(400); btn(/繼續/).click(); await w(200);
      await nextAll(); await w(200); const face = btn(/做鬼臉/); face.click(); o.faceHint = face.disabled; const f0 = TB.map(n => G.friends[n.id] || 0); btn(/去握手/).click(); await w(200); await nextAll();
      o.won = !G.snub && G.iwar.tree === 'done' && TB.every((n, i) => (G.friends[n.id] || 0) >= f0[i] + 2);
      // 🏝️ 站一邊、比賽輸了 → 對方來安慰 → 和好
      iwarPlay('pool'); await w(200); await nextAll(); await w(200); btn(/站在山上隊這邊/).click(); await w(200); await nextAll(); await w(300); tapQuest.test.S.t = 99; await w(300); btn(/繼續/).click(); await w(200);
      o.loseText = /贏了……/.test(document.getElementById('vevScene').textContent); await nextAll(); o.lost = !G.snub && G.iwar.pool === 'done';
      // 😠 吵架場景也可以選邊站
      const c = CONFLICTS.find(x => x.id === 'swing'); conflictRun(c); await w(200); await nextAll(); await w(200); const sb = [...document.querySelectorAll('#modalCard button')].filter(b => /^🚩 站在/.test(b.textContent)); o.cSide = sb.length === 2; sb[0].click(); await w(200);
      o.cSnub = !!G.snub && G.snub.ids.length === 1; await nextAll(); await w(200); btn(/去握手/).click(); await w(200); await nextAll(); o.cDone = !G.snub;
      conflictRun(CLASS_CONFLICTS.find(x => x.id === 'tease')); await w(200); await nextAll(); await w(200); o.noSideVictim = ![...document.querySelectorAll('#modalCard button')].some(b => /^🚩/.test(b.textContent)); closeGameWindow(); $('#modal').hidden = true;
      const badS = JSON.parse(JSON.stringify(G)); badS.snub = { d: 'x', ids: 5 }; o.save = !('snub' in normalizeSave(badS));
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
