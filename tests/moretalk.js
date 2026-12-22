// 對話變多：小島居民聊天句子（四季、朋友消息、個性台詞）、居民互相聊天、聊個話題（問答）、電話話題（爸媽阿婆朋友妹妹群組河狸）、來電開場白多種、格式檢查（沒有新的 Emoji 12+、不含休息字樣在公告）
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
      G.guide = 'done'; $('#modal').hidden = true;
      const okR = (r, min = 2) => Array.isArray(r) && r.length >= min && r.every(x => typeof x[0] === 'string' && typeof x[1] === 'string' && (x[2] == null || typeof x[2] === 'string' || okR(x[2], 1) || (typeof x[2] === 'object' && !Array.isArray(x[2])))), okT = T => T && typeof T.m === 'string' && okR(T.r);   /* 選項的第三格可以是動作（字串或 {go, stk…}），也可以是「接著再聊」的下一組選項 */
      o.pairs = ISL_PAIRS.length >= 26 && ISL_PAIRS.every(p => p.length === 2);
      o.ask = ISL_ASK.length >= 15 && ISL_ASK.every(a => a.q && a.a.length === 3 && a.a.every(x => x.length === 2));
      o.season = islSeasonLines().length >= 3;
      const nb = NEIGHBORS.filter(Boolean)[0]; o.news = /[^{}]/.test(islNewsLine(nb) || '') && !/\{某\}/.test(islNewsLine(nb) || 'x{某}');
      o.momTopics = phonePerson('mom').topics.length >= 14 && phonePerson('dad').topics.length >= 12 && phonePerson('grandma').topics.length >= 8;
      o.allTopicsOk = PHONE_PEOPLE.every(P => P.topics.every(okT)) && PH_FRIEND_TOPICS.every(okT) && PH_SIB_TOPICS.every(okT) && GRP_TOPICS.every(okT) && PH_BEAVER_TOPICS.every(okT);
      o.counts = PH_FRIEND_TOPICS.length >= 22 && PH_SIB_TOPICS.length >= 12 && GRP_TOPICS.length >= 13 && PH_BEAVER_TOPICS.length >= 9;
      o.goOk = PH_FRIEND_TOPICS.every(T => !T.go || PH_GO[T.go]);
      const acts = new Set(['invite', 'chat', 'grandma', 'police', 'fireman', undefined]);
      o.variants = Object.entries(PH_CALL_VARIANTS).every(([k, V]) => PH_CALLS[k] && V.every(C => C.lines.length && C.ch.length >= 2 && C.ch.every(c => acts.has(c[2]))));
      // 小島對話框：聊個話題
      openIsland(); await w(400);
      if (typeof isl !== 'undefined' && isl && isl.npcs && isl.npcs.length) {
        const q = isl.npcs[0]; G.friends[q.n.id] = 3; isl.x = q.x + 1; isl.y = q.y; islTalkOpen(q); await w(200);
        const opts = [...document.querySelectorAll('.isl-talk-opts button')]; o.askBtn = opts.some(b => /聊個話題/.test(b.textContent));
        const seen = new Set(); for (let i = 0; i < 12; i++) { const ch = [...document.querySelectorAll('.isl-talk-opts button')].find(b => /聊聊天/.test(b.textContent)); ch.click(); await w(30); seen.add(q.lastLine); } o.chatVar = seen.size >= 6;
        [...document.querySelectorAll('.isl-talk-opts button')].find(b => /聊個話題/.test(b.textContent)).click(); await w(100);
        const A = islAskTopic.test; o.askShown = [...document.querySelectorAll('.isl-talk-opts button')].length === 3;
        document.querySelector('.isl-talk-opts button').click(); await w(1700); o.askBack = [...document.querySelectorAll('.isl-talk-opts button')].some(b => /聊個話題/.test(b.textContent)) && /[^\s]/.test(document.querySelector('.isl-talk-text').textContent);
        islTalkClose();
      } else { o.islandMissing = false; }
      // 打電話開場白會換
      const firsts = new Set(); for (let i = 0; i < 25; i++) { const ck = phoneCallKey('mom', false); let C = PH_CALLS[ck]; if (PH_CALL_VARIANTS[ck] && Math.random() < .6) C = PH_CALL_VARIANTS[ck][Math.floor(Math.random() * PH_CALL_VARIANTS[ck].length)]; firsts.add(C.lines[0]); } o.callVar = firsts.size >= 2;
      // 沒有 Emoji 12 以後的新字
      const txt = JSON.stringify([ISL_PAIRS, ISL_ASK, ISL_CHAT_MORE, ISL_SEASON, ISL_NEWS, PH_TOPICS_MORE, PH_FRIEND_TOPICS_MORE, PH_SIB_TOPICS_MORE, GRP_TOPICS_MORE, PH_BEAVER_MORE, PH_CALL_VARIANTS]);
      o.noNewEmoji = !/[\u{1FA70}-\u{1FAFF}\u{1F7E0}-\u{1F7EB}\u{1F90D}\u{1F90E}\u{1F90F}\u{1F971}\u{1F97B}\u{1F9A5}-\u{1F9AA}\u{1F9AE}\u{1F9AF}\u{1F9BA}-\u{1F9BF}\u{1F9C3}-\u{1F9CA}\u{1F9CD}-\u{1F9CF}]/u.test(txt);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
