// 小提醒（首頁提示、之後再說、App）、送禮物給朋友（一天第一次加友情）、每週任務集點卡、寵物陪你做任務、陪伴者在日記留言、全島天氣日（畫面、任務、彩虹顏色）、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.diary; delete G.tipSkip; delete G.giftDay; delete G.qstamp; delete G.buddy; delete G.phone; G.wxForce = '';
      const next = async n => { for (let i = 0; i < n; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); } };
      // 🔔 小提醒
      openPhone(); await w(100); o.tipBanner = /小提醒：你還沒寫過日記/.test(document.getElementById('phoneWrap').textContent);
      [...document.querySelectorAll('#phoneWrap button')].find(b => /之後再說/.test(b.textContent)).click(); o.skip = G.tipSkip.diary === today() && tipNext().id !== 'diary';
      openPhoneTips(); await w(100); o.tipsApp = document.querySelectorAll('#phoneWrap .ph-row').length === FEATURE_TIPS.length; closePhone();
      // 🎁 送禮物
      G.food = { cookie: 2 }; delete phPend.nb_mimi; const f0 = G.friends.mimi || 0; openPhoneThread('nb_mimi'); await w(100);
      [...document.querySelectorAll('.ph-foot button')].find(b => /送禮物/.test(b.textContent)).click(); await w(50); [...document.querySelectorAll('.ph-foot .ph-opts button')].find(b => /餅乾/.test(b.textContent)).click(); await w(1500);
      o.gift = G.food.cookie === 1 && (G.friends.mimi || 0) === f0 + 2 && G.phone.th.nb_mimi.some(m => /餅乾/.test(m[1]) && !m[0]);
      [...document.querySelectorAll('.ph-foot button')].find(b => /送禮物/.test(b.textContent)).click(); await w(50); document.querySelector('.ph-foot .ph-opts button').click(); await w(1500); o.giftOnce = (G.friends.mimi || 0) === f0 + 2 && !G.food.cookie; closePhone();
      // 📅 集點卡
      for (let i = 0; i < 4; i++) qStampAdd(); const b0 = G.bells; qStampAdd(); o.stamps = qStampState().n === 5 && qStampState().got === 1 && G.bells === b0 + 800; qStampAdd(); o.stampCap = qStampState().n === 5;
      G.qstamp.wk = 'old'; o.weekReset = qStampState().n === 0;
      // 🐾 寵物陪 + 📔 日記留言
      if (G.pet.stage === 'egg') G.pet.stage = 'baby'; const hid = Object.keys(HELP_REQS).find(k => HELP_REQS[k].place === 'park'); helpState().list = [hid];
      const q = questList().find(x => x.key === 'help:' + hid); o.petCand = questBuddyCands(q)[0] === 'pet';
      buddyStart('pet', q.key); o.petBuddy = buddyNow().pet === true && buddyDrawEntries().length === 0; const m0 = G.pet.mood = 50; helpEnd(hid); await w(300); document.querySelectorAll('#vevScene').forEach(x => x.remove());
      o.petDone = G.pet.mood >= 65 && G.diary.some(e => e.byName === petName() && /一起完成了/.test(e.text)); await w(3200); o.petLeft = !G.buddy;
      buddyStart('nb_abu', 'mis:x'); buddyQuestDone('mis:x'); o.friendNote = G.diary.some(e => e.byName === '熊熊阿布' && e.re && /一起幫忙/.test(e.re)); G.buddy = null;
      openPhoneDiary(); await w(100); o.diaryShows = /熊熊阿布：「/.test(document.getElementById('phoneWrap').textContent); closePhone();
      // 🌀 天氣日
      G.wxForce = 'typhoon'; await w(300); o.overlay = !!document.getElementById('wxOverlay'); o.wxQuest = questList()[0].kind === 'wx';
      const S1 = phoneSendTopic('nb_abu'); o.wxTopicPossible = WX_TOPICS.typhoon.length >= 1;
      openWxGame(); await w(200); let T = openWxGame.test; T.S.items.push({ x: 100, y: 100, vx: 0, vy: 0, e: '🎈' }); T.tap(100, 100); o.wxTap = T.S.n === 1;
      const b1 = G.bells, st = qStampState().n; T.S.n = 9; T.S.items.push({ x: 150, y: 100, vx: 0, vy: 0, e: '🎈' }); T.tap(150, 100); await w(700); o.wxDone = wxQuestDone() && G.bells > b1 && qStampState().n === st + 1 && !questList().some(x => x.kind === 'wx');
      closeGameWindow(); $('#modal').hidden = true; G.wxForce = 'rainbow'; openWxGame(); await w(200); T = openWxGame.test; ['❤️', '❤️', '🧡'].forEach((e, i) => { T.S.items.push({ x: 50 + i * 60, y: 100, vx: 0, vy: 0, e }); T.tap(50 + i * 60, 100); }); o.rainbowDistinct = T.S.n === 2;
      closeGameWindow(); $('#modal').hidden = true; G.wxForce = ''; await w(200); o.overlayOff = !document.getElementById('wxOverlay');
      const bad = JSON.parse(JSON.stringify(G)); bad.qstamp = { wk: 'x', n: 9 }; bad.giftDay = { a: 5, b: '2026' }; bad.wxForce = 'storm'; const nb = normalizeSave(bad); o.save = !('qstamp' in nb) && nb.giftDay.b === '2026' && !('a' in nb.giftDay) && !('wxForce' in nb);
      delete G.wxForce;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
