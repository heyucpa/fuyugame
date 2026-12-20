const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent)), txt = () => $("#modalCard").textContent, miss = [], clk = re => { const b = btn(re); if (b) b.click(); else miss.push(String(re) + "@" + txt().slice(0, 60)); };
    G.guide = 'done'; speak = () => true; showcase = () => null; G.tutorStu = {}; delete G.tutorShow; delete G.bear; delete G.tcBelt; delete G.chain; delete G.hostAff; G.tutorWk = tutorWeek(); window.TUTOR_HW = 0; window.TUTOR_PARENT = 0; window.TUTOR_PEEK = 0; window.BEAR_TEST = 1; saveGame();
    // 🥋 跆拳道課：先敬禮，再照著踢；練兩次升帶子
    o.inList = TUTOR_CLASS.some(c => c[0] === 'tkd');
    const play = async () => { const w0 = openGameWindow('t', ''); const box = document.createElement('div'); w0.stage.appendChild(box); tutorClass(w0, box, null, 'tkd'); let guard = 0, bowed = 0, kicks = 0; const TT = tutorClass.test;
      while (guard++ < 140 && TT.T.k < 3) { const tag = TT.cards.find(c => /💤|✏️/.test(c.tag.textContent)); if (tag) { tag.c.click(); await w(1000); continue; }
        const enc = [...box.querySelectorAll('button')].find(b => /鼓勵他/.test(b.textContent)); if (enc) { enc.click(); await w(900); continue; }
        const bw = [...box.querySelectorAll('button')].find(b => /敬禮：「教練好/.test(b.textContent)); if (bw) { bowed++; bw.click(); await w(300); continue; }
        if (TT.seq() && !TT.seq().demo && TT.seq().seq.length) { if (!kicks) kicks = box.querySelectorAll('button[title="前踢"]').length; TT.seq().seq.forEach(i => TT.seq().press(i)); await w(400); continue; }
        await w(300); }
      return { T: TT.T, bowed, kicks }; };
    const R = await play(); o.class = R.T.k === 3 && R.T.stars >= 6 && R.bowed === 1 && R.kicks === 1;
    o.belt = Object.values(G.tcBelt || {}).length === 3 && Object.values(G.tcBelt).every(v => v === 1);
    // 第一次上完：熊熊教練來踢館（好感度小降、嘟嘴生氣）
    o.waitClose = !G.bear || !G.bear.st; await w(1500); closeGameWindow(); await w(3000); o.kick = !$('#modal').hidden && /踢館/.test(txt()) && G.bear.st === 1 && !!$('#modalCard canvas');
    clk(/先敬禮/); await w(50); o.kickAff = hostAffPts('tkd') === 11 && hostHearts('tkd') <= 2 && hostFace('tkd').angry === true && /走著瞧/.test(txt()); clk(/^好！$/); await w(300);
    // 第二堂課不會再踢館
    const before = G.bear.st; bearKick(); o.kickOnce = G.bear.st === before && $('#modal').hidden;
    // 巧遇：跆拳道館不會遇到；其他地方會；一天只 1 次
    G.away = { place: 'dojo', idx: 0 }; o.notDojo = bearOnArrive('dojo') === false;
    o.sameDay = bearOnArrive('park') === false; G.bear.d = '2000-1-1'; G.away = { place: 'park', idx: 0 }; o.meetGo = bearOnArrive('park') === true; await w(250); o.meet = /巧遇熊熊教練/.test(txt()) && bearMeet.shown === 'park';
    o.oncePerDay = bearOnArrive('library') === false;
    // 比賽踢靶：輸贏都可以，比完敬禮握手
    clk(/比一場/); let g = 0; while (g++ < 80 && !bearDuel.result && (bearDuel.test || g < 20)) { if (bearDuel.test && bearDuel.test.cur >= 0) bearDuel.test.hit(); await w(150); }
    o.duel = bearDuel.result && bearDuel.result.me === 5 && bearDuel.result.r === 'win' && G.bear.duel === 1 && G.bear.win === 1;
    const a0 = hostAffPts('tkd'); clk(/敬禮、握手/); await w(50); o.bow = hostAffPts('tkd') === a0 + 1 && G.bear.st === 1; clk(/^好！$/); await w(300);
    // 第二次巧遇：做鬼臉會更生氣；比過 2 次 → 道館出事
    G.bear.d = '2000-1-1'; G.away = { place: 'bank', idx: 0 }; bearOnArrive('bank'); await w(250); bearDuel.result = null; clk(/比一場/); g = 0; while (g++ < 80 && !bearDuel.result && (bearDuel.test || g < 20)) { if (bearDuel.test && bearDuel.test.cur >= 0) bearDuel.test.miss(); await w(150); }
    o.lose = bearDuel.result && bearDuel.result.me === 0 && bearDuel.result.r === 'lose';
    const a1 = hostAffPts('tkd'); clk(/做鬼臉/); await w(50); o.face = hostAffPts('tkd') === a1 - 2 && /沒禮貌/.test(txt()) && G.bear.st === 2; clk(/^好！$/); await w(300);
    o.mapMark = (islMapMarks().dojo || []).includes('❗');
    openPhoneQuests(); await w(100); o.phone = /跆拳道館好像出事了/.test(document.body.textContent); closePhone(); await w(100);
    // 「今天先不要」不影響
    G.bear.st = 1; G.bear.d = '2000-1-1'; G.away = { place: 'pool', idx: 0 }; bearOnArrive('pool'); await w(250); const a2 = hostAffPts('tkd'); clk(/今天先不要/); await w(50); o.decline = hostAffPts('tkd') === a2 && G.bear.duel === 2; clk(/^好！$/); await w(300); G.bear.st = 2;
    // 道館出事 → 幫忙跑消防局、改車店 → 化敵為友
    G.away = { place: 'dojo', idx: 0 }; o.troubleGo = bearOnArrive('dojo') === true; await w(250); o.trouble = /道館出事了/.test(txt()) && bearTrouble.shown === 1;
    clk(/我來幫忙/); await w(50); o.chainOn = G.chain.id === 'dojo' && G.chain.step === 1 && (islMapMarks().firestation || []).includes('❗'); clk(/去消防局/); await w(300);
    window.CHAIN_TEST = 1; const goStep = async pl => { $('#modal').hidden = true; G.away = { place: pl, idx: 0 }; chainShow.test = null; if (!bearOnArrive(pl)) chainOnArrive(pl); await w(250); };
    await goStep('firestation'); clk(/^✅ 好！$/); await w(50); clk(/^好！$/); await w(100);
    await goStep('garage'); clk(/^✅ 好！$/); await w(50); clk(/^好！$/); await w(100);
    await goStep('dojo'); o.lastStep = chainShow.test && chainShow.test.id === 'dojo' && chainShow.test.step === 3; clk(/完成了/); await w(50); clk(/^好！$/); await w(700);
    o.friend = bearFriend.shown === 1 && G.bear.st === 3 && /化敵為友/.test(txt()) && hostHearts('tkd') >= 4 && hostFace('tkd').happy === true;
    clk(/握手：「好/); await w(50); o.title = TITLE_BY_ID.rival.ok() && /客座教練/.test(txt()); clk(/^好！$/); await w(200);
    o.noMore = bearOnArrive('park') === false && bearOnArrive('dojo') === false;
    // 道館任務不會自己隨便出現
    G.chain = { done: {}, n: 0 }; G.away = { place: 'dojo', idx: 0 }; chainShow.test = null; chainOnArrive('dojo'); await w(250); o.storyOnly = !chainShow.test || chainShow.test.id !== 'dojo'; $('#modal').hidden = true;
    // 存檔
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.bear.st === 3 && N.bear.duel === 2 && Object.keys(N.tcBelt).length === 3;
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { bear: { st: 9, duel: -1, d: 5 }, tcBelt: { a: 'x', b: 2 } })); o.badSave = bad.bear.st === 0 && bad.bear.duel === 0 && bad.bear.d === '' && !('a' in bad.tcBelt) && bad.tcBelt.b === 2;
    const bad2 = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { bear: 'x', tcBelt: [1] })); o.badSave2 = !('bear' in bad2) && !('tcBelt' in bad2);
    if (miss.length) o.miss = miss.join(" ; "); return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
