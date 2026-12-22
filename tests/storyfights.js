// 妹妹一直都在＋跟妹妹吵架、正義天使（第一次搖手指、第二次禮貌天使學校、第三次只搖手指）、壞蛋連續劇（一天一章、三章變好人）、和平小使者、同學吵架（被取笑時她是被欺負的人）、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.sq; delete G.angel; delete G.angelBadge; delete G.vil; delete G.peace; delete G.phone; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      const nextAll = async () => { for (let i = 0; i < 8; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(200); } };
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      // 👭 妹妹一直都在
      const S = phoneSiblings(); o.sisAlways = S.length >= 1 && (S[0].sib === 'virtual' ? /妹妹|姊姊/.test(S[0].name) : true); o.sisInPhone = phonePeople().some(p => p.sib);
      o.sibFights = SIB_FIGHTS.length >= 7;
      sibFightStart('cake'); await w(200); await nextAll(); btn(/發脾氣/).click(); await w(200); await nextAll(); await w(200); calmGame.test.end(); btn(/冷靜了/).click(); await w(300);
      repairGame.test.items.forEach(it => repairGame.test.tap(it.x, it.y)); await w(500); btn(/做好了/).click(); await w(300); o.sibMake = /對不起/.test(document.getElementById('vevScene').textContent); await nextAll();
      sibFightStart('seat'); await w(200); await nextAll(); btn(/一起想辦法/).click(); await w(200); btn(/輪流|唱歌/).click(); await w(200); o.sibIdea = /好|唱/.test(document.getElementById('vevScene').textContent); await nextAll(); o.sq = G.sq.d === today();
      // 😇 正義天使
      openPhoneThread('nb_abu'); await w(100); const n0 = (phoneState().th.nb_abu || []).length; openPhoneThread.test.sendText('吃大便'); await w(1200);
      o.angel1 = G.angel.n === 1 && /正義天使/.test((document.getElementById('vevScene') || {}).textContent || '') && (phoneState().th.nb_abu || []).length === n0 + 1; await nextAll();
      openPhoneThread('nb_abu'); openPhoneThread.test.sendText('臭屁'); await w(1200); o.angel2 = /禮貌天使學校/.test(document.getElementById('vevScene').textContent); await nextAll(); await w(300);
      const A = angelSchool.test; A.pairs.forEach(p => { A.L[A.pairs.indexOf(p)].click(); A.R[A.right.indexOf(p[1])].click(); }); await w(100); o.badge = G.angelBadge === 1; btn(/送我回家/).click();
      angelTrigger(); await w(1000); o.angel3 = /搖搖手指|嘆了一口氣/.test(document.getElementById('vevScene').textContent) && G.angel.n === 3; await nextAll();
      // 🦹 壞蛋
      o.vilQuests = vilQuests().length === 4 && questList().some(q => q.kind === 'vil');
      vilPlay('crow'); await w(200); await nextAll(); await w(200); const T = tapQuest.test; T.S.n = T.S.n; for (let i = 0; i < 8; i++) { T.S.items.length = 0; T.S.items.push({ x: 50 + i * 30, y: 100, vx: 0, life: 9, e: '✨', good: true }); T.tap(50 + i * 30, 100); } await w(400); btn(/繼續/).click(); await w(200);
      o.ch1 = G.vil.crow.ch === 1 && !vilQuests().some(q => q.id === 'crow'); G.vil.crow.d = 'x'; G.vil.crow.ch = 2; o.ch3listed = vilQuests().some(q => q.id === 'crow' && /第 3 章/.test(q.title));
      const b0 = G.bells; vilPlay('crow'); await w(200); await nextAll(); await w(200); const T2 = tapQuest.test; for (let i = 0; i < 6; i++) { T2.S.items.length = 0; T2.S.items.push({ x: 50 + i * 30, y: 100, vx: 0, life: 9, e: '🐚', good: true }); T2.tap(50 + i * 30, 100); } await w(400); btn(/繼續/).click(); await w(200);
      o.vilDone = G.vil.crow.ch === 3 && G.bells >= b0 + 400;
      // 🕊️ 和平
      o.peaceQ = peaceQuests().length === 2; peacePlay('snow_fire'); await w(200); await nextAll(); await w(200); const bad = btn(/誰比較強/); bad.click(); o.peaceHint = bad.disabled; btn(/輪流用/).click(); await w(200); await nextAll(); o.peace = G.peace.snow_fire === 'done' && G.peaceMedal === 1;
      // 🏫 同學
      o.classCount = CLASS_CONFLICTS.length === 7 && conflictPick('school').length >= 7;
      conflictRun(CLASS_CONFLICTS.find(x => x.id === 'tease')); await w(200); const tx = document.getElementById('vevScene').textContent; await nextAll(); const tx2 = (document.getElementById('modalCard') || {}).textContent || ''; o.victim = /取笑/.test(tx) && !/\{名字\}/.test(tx);
      btn(/罵回去/).click(); o.victimHint = btn(/罵回去/).disabled; btn(/請你停下來/).click(); await w(200); await nextAll();
      const badS = JSON.parse(JSON.stringify(G)); badS.vil = { crow: { ch: 9 } }; badS.angel = 5; badS.peace = { x: 'y' }; const ns = normalizeSave(badS); o.save = !('crow' in ns.vil) && !('angel' in ns) && !('x' in ns.peace);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
