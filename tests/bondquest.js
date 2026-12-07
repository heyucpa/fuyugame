// 友情度（愛心 1～5、聊天一天 3 次、吵架停住、5 顆送禮＋暱稱、3 顆心事故事）、手機任務 App、選人陪你去（跟著走、完成獎勵、回家、警官好處）、存檔檢查；小主題併進任務（畫面按鈕收起來、任務裡看得到每一步）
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.bond; delete G.bondLog; delete G.bondBest; delete G.bondDay; delete G.buddy; delete G.phone; G.friends = {};
      const next = async n => { for (let i = 0; i < n; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); } };
      o.start = bondHearts('mom') === 1 && bondHearts('nb_mimi') === 1 && bondHeartStr('mom') === '❤️♡♡♡♡';
      bondAdd('mom', 5, '測試'); o.up = bondHearts('mom') === 2 && G.bondLog.mom.length === 1; bondAdd('nb_mimi', 15); o.nb = (G.friends.mimi || 0) === 15 && bondHearts('nb_mimi') === 3;
      o.chatCap = [1, 2, 3, 4].map(() => bondChat('dad')).filter(Boolean).length === 3;
      phoneFightStart('nb_lulu'); o.fightPause = bondAdd('nb_lulu', 3) === false; G.phone.fight = null; delete phPend.nb_lulu;
      const b0 = G.bells; bondAdd('police', 60); o.best = bondHearts('police') === 5 && G.bondBest.police === 1 && G.bells === b0 + 500; await w(1800);
      o.nick = /小警官/.test(G.phone.th.police.slice(-1)[0][1]) && phoneFill('{名字}好棒', phonePerson('police')) === '小警官好棒';
      phStorySeen.nb_mimi = new Set(PH_STORIES.mimi.map(T => T.m)); const sp = phoneStoryPick(phonePerson('nb_mimi')); o.secret = sp && sp.m === PH_SECRET.nb.m;
      openPhone(); await w(100); const t = document.getElementById('phoneWrap').textContent; o.apps = /任務/.test(t) && /友情/.test(t);
      openPhoneBond(); await w(100); o.bondApp = /兔兔米米/.test(document.getElementById('phoneWrap').textContent) && /❤️❤️❤️/.test(document.getElementById('phoneWrap').textContent);
      const hid = Object.keys(HELP_REQS).find(k => HELP_REQS[k].place === 'park'); helpState().list = [hid]; openPhoneQuests(); await w(100); o.questApp = /去幫忙/.test(document.getElementById('phoneWrap').textContent) && questList().some(q => q.key === 'help:' + hid);
      const q = questList().find(x => x.key === 'help:' + hid); closePhone(); questPickBuddy(q); await w(100);
      const cands = questBuddyCands(q); o.cands = cands.includes('nb_mimi') && cands.includes('mom') && cands.includes('police');
      const bb = [...document.querySelectorAll('#modalCard button')].find(b => /兔兔米米/.test(b.textContent)); bb.click(); await w(800);
      o.buddy = G.buddy && G.buddy.id === 'nb_mimi' && G.buddy.q === 'help:' + hid; await w(2500); $('#modal').hidden = true; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      o.follow = !!buddyA && buddyDrawEntries().length === 1;
      const f0 = G.friends.mimi, b1 = G.bells; helpEnd(hid); await w(300); o.done = G.friends.mimi === f0 + 3 && G.bells >= b1 + 200; await w(7200); o.left = !G.buddy;
      buddyStart('police', 'mis:x'); o.perkCop = buddyPerk('police') < 1 && buddyPerk('fireman') === 1; G.buddy = null;
      const bad = JSON.parse(JSON.stringify(G)); bad.bond = { mom: 5, x: -1 }; bad.bondLog = { mom: ['a', 3] }; bad.buddy = { id: 3 }; const nb = normalizeSave(bad);
      o.save = nb.bond.mom === 5 && !('x' in nb.bond) && nb.bondLog.mom.length === 1 && !('buddy' in nb);
      o.themeBtnHidden = getComputedStyle(document.getElementById('btnTheme')).display === 'none';
      startTheme(THEMES[0].id); openPhoneQuests(); await w(100); const tq = document.getElementById('phoneWrap').textContent; o.themeInQuest = tq.includes(THEMES[0].title) && /⬜|✅/.test(tq); closePhone();
      document.querySelectorAll('#vevScene').forEach(x => x.remove());
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
