const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
    G.guide = 'done'; speak = () => true; G.tutorStu = {}; delete G.tutorShow; G.tutorWk = tutorWeek(); window.TUTOR_HW = 0; window.TUTOR_PARENT = 0; window.TUTOR_PEEK = 0; saveGame();
    const play = async kind => { const w0 = openGameWindow('t', ''); const box = document.createElement('div'); w0.stage.appendChild(box); tutorClass(w0, box, null, kind); let guard = 0; const TT = tutorClass.test;
      while (guard++ < 120 && TT.T.k < 3) { const tag = TT.cards.find(c => /💤|✏️/.test(c.tag.textContent)); if (tag) { tag.c.click(); await w(1000); continue; }
        const enc = [...box.querySelectorAll('button')].find(b => /鼓勵他/.test(b.textContent)); if (enc) { enc.click(); await w(900); continue; }
        if (kind === 'paint' && TT.paint()) { const P0 = TT.paint(); if (P0.mine.some((c, i) => c !== P0.goal[i])) { P0.fix(); await w(1100); continue; } }
        if ((kind === 'music' || kind === 'dance') && TT.seq() && !TT.seq().demo) { const Q = TT.seq(); if (guard === 3) { Q.press((Q.seq[0] + 1) % 4); await w(200); continue; } Q.seq.forEach(i => Q.press(i)); await w(400); continue; }
        if (kind === 'hw') { const h = [...box.querySelectorAll('button')].find(b => /給提示/.test(b.textContent)); if (h) { h.click(); await w(2400); continue; } const op = [...box.querySelectorAll('.rv-o:not([disabled])')].find(x => TT.hw() && x.textContent === TT.hw().ans); if (op) { op.click(); await w(200); continue; } }
        await w(300); }
      return TT.T; };
    const s0 = tutorTotal(); const Tp = await play('paint'); o.paint = Tp.k === 3 && Tp.stars === 6; await w(1200);
    const Tm = await play('music'); o.music = Tm.k === 3 && Tm.stars === 6; await w(1200);
    const Td = await play('dance'); o.dance = Td.k === 3 && Td.stars === 6; await w(1200);
    const Th = await play('hw'); o.hw = Th.k === 3 && Th.stars === 6; await w(1500);
    o.events = [Tp, Tm, Td, Th].some(T => T.events.length > 0);
    o.stars = tutorTotal() - s0 === 24 && Object.values(G.tutorStu).every(v => Number.isInteger(v));
    o.show = (G.tutorShow || 0) >= 1; document.querySelectorAll('#vevScene').forEach(x => x.remove()); closeGameWindow(); $('#modal').hidden = true;
    // 妹妹看圖模式：旋律短一點、有 👆 提示
    G.picMode = 1; { const w0 = openGameWindow('t', ''); const box = document.createElement('div'); w0.stage.appendChild(box); tutorClass(w0, box, null, 'music'); const TT = tutorClass.test; let g2 = 0; while (g2++ < 20 && !TT.seq()) { const tag = TT.cards.find(c => /💤|✏️/.test(c.tag.textContent)); if (tag) { o.tapHint = !tag.tap.hidden; tag.c.click(); await w(1000); continue; } const enc = [...box.querySelectorAll('button')].find(b => /鼓勵他/.test(b.textContent)); if (enc) { enc.click(); await w(900); continue; } await w(200); }
      o.picShort = !!TT.seq() && TT.seq().seq.length === 2; if (o.tapHint === undefined) o.tapHint = TT.cards.every(c => c.tap); closeGameWindow(); $('#modal').hidden = true; } G.picMode = 0;
    // 📝 改考卷：先故意改錯一題 → 學生抗議；全部改對、訂正、算分、印章 → 發回
    { const w0 = openGameWindow('t', ''); const box = document.createElement('div'); w0.stage.appendChild(box); tutorClass(w0, box, null, 'exam'); const TT = tutorClass.test; let g3 = 0, protest = false, graded = 0;
      while (g3++ < 80 && TT.T.k < 3) { const tag = TT.cards.find(c => /💤|✏️/.test(c.tag.textContent)); if (tag) { tag.c.click(); await w(1000); continue; } const enc = [...box.querySelectorAll('button')].find(b => /鼓勵他/.test(b.textContent)); if (enc) { enc.click(); await w(900); continue; }
        const X = TT.exam(); if (!X || X.n !== TT.T.studs[TT.T.k] || !X.paper.isConnected) { await w(200); continue; }
        const chips = it => [...it.row.querySelectorAll('.salon-chip')]; const pickMark = (it, v) => chips(it).find(b => b.textContent.startsWith(v === 'o' ? '⭕' : v === 'h' ? '🔺' : '❌')).click();
        if (!graded) { const draw = async (it, pts2) => { const cv = it.pad.el, r = cv.getBoundingClientRect(); for (const st of pts2) { const ev = (t, p) => cv.dispatchEvent(new PointerEvent(t, { clientX: r.left + p[0] * r.width / 84, clientY: r.top + p[1] * r.height / 64, bubbles: true, pointerId: 1 })); ev('pointerdown', st[0]); st.slice(1).forEach(p => ev('pointermove', p)); ev('pointerup', st[st.length - 1]); await w(60); } await w(900); };
          const circ = [[...Array(31)].map((_, k) => [42 + 20 * Math.cos(k / 30 * 6.1), 32 + 18 * Math.sin(k / 30 * 6.1)])], crossS = [[[16, 12], [40, 32], [64, 52]], [[64, 12], [40, 32], [16, 52]]], chk = [[[18, 30], [26, 38], [32, 46], [44, 32], [56, 20], [66, 10]]];
          const szB = [...X.paper.querySelectorAll('.exam-size button')], big = szB.find(b => b.textContent === '大'); big.click(); await w(100); o.padBig = Math.round(X.items[0].pad.el.getBoundingClientRect().width) === 160 && localStorage.getItem('myHouse_padSize') === 'l'; szB.find(b => b.textContent === '中').click(); await w(100);
          const itA = X.items[1], itB = X.items[3]; await draw(itA, circ); o.drawO = itA.m === 'o'; await draw(itB, crossS); o.drawX = itB.m === 'x'; await draw(itA, chk); o.drawV = itA.m === 'o';
          await draw(itB, [[[10, 30], [30, 31], [70, 32]]]); o.drawFail = itB.m === 'x' && /看不出來/.test(box.textContent);
          const it0 = X.items[0]; pickMark(it0, it0.truth === 'o' ? 'x' : 'o'); X.items.slice(1).forEach(it => pickMark(it, it.truth)); [...box.querySelectorAll('button')].find(b => /改好了/.test(b.textContent)).click(); await w(100);
          protest = X.rechecks === 1 && it0.row.classList.contains('exam-flag') && /老師～第 1 題/.test(box.textContent); }
        X.items.forEach(it => { if (it.m !== it.truth) pickMark(it, it.truth); }); X.items.forEach(it => { if (it.m !== 'o' && !it.fixed) { const c = chips(it).find(b => b.textContent === it.ans); if (c) c.click(); } });
        [...box.querySelectorAll('button')].find(b => /改好了/.test(b.textContent)).click(); await w(150);
        const total = X.items.reduce((t, it) => t + (it.bonus ? (it.m === 'o' ? 10 : 0) : it.m === 'o' ? 20 : it.m === 'h' ? 10 : 0), 0);
        const sb = [...box.querySelectorAll('.salon-chip')].find(b => b.textContent === `${total} 分`) || [...box.querySelectorAll('button')].find(b => /寫上/.test(b.textContent)); if (sb) sb.click(); await w(100);
        [...box.querySelectorAll('.salon-chip')].find(b => /很棒/.test(b.textContent)).click(); [...box.querySelectorAll('.salon-chip')].find(b => /繼續保持/.test(b.textContent)).click(); [...box.querySelectorAll('button')].find(b => /發回考卷/.test(b.textContent)).click(); graded++; await w(1100); }
      o.examDone = TT.T.k === 3 && graded === 3 && protest && TT.T.stars >= 4 && Object.keys(G.tutorLast || {}).length >= 3; o.examCalc = TT.exam().items.some(it => it.calc && it.steps.length === 2) && TT.exam().items.some(it => it.bonus); closeGameWindow(); $('#modal').hidden = true; }
    // 🎟️ 表現點數：加分、扣分都要理由；一直扣分精神會變差
    { const w0 = openGameWindow('t', ''); const box = document.createElement('div'); w0.stage.appendChild(box); tutorClass(w0, box, null, 'hw'); const TT = tutorClass.test; const cd = TT.cards.find(c => !/💤|✏️/.test(c.tag.textContent)); const id = cd.n.id; G.tutorPts[id] = 0; G.tutorMood[id] = 0;
      cd.c.click(); await w(100); [...box.querySelectorAll('.salon-chip')].find(b => /專心聽課/.test(b.textContent)).click(); o.plus = G.tutorPts[id] === 1 && G.tutorMood[id] === 1 && /🎟️ 1/.test(cd.st.textContent);
      for (const r of ['上課聊天', '偷看別人考卷', '偷偷睡覺']) { cd.c.click(); await w(50); [...box.querySelectorAll('.salon-chip')].find(b => b.textContent.includes(r)).click(); } o.minus = G.tutorPts[id] === -3 && G.tutorMood[id] === -2 && /沒什麼精神/.test(box.textContent); closeGameWindow(); $('#modal').hidden = true; }
    // 🎁 每週結算、📒 忘記帶作業、👩 家長來問
    { const nb = NEIGHBORS.filter(Boolean)[0]; G.tutorWk = '2000-01-03'; G.tutorPts = { [nb.id]: 6 }; G.tutorPrize = {}; window.TUTOR_HW = 1; window.TUTOR_PARENT = 1;
      const w0 = openGameWindow('t', ''); const box = document.createElement('div'); w0.stage.appendChild(box); tutorClass(w0, box, null, 'paint'); await w(200);
      o.weekly = /點數結算/.test(box.textContent) && G.tutorPrize[nb.id] === 1 && G.tutorPts[nb.id] === 0 && G.tutorWk === tutorWeek();
      [...box.querySelectorAll('button')].find(b => /開始上課/.test(b.textContent)).click(); await w(200); const hw = [...box.querySelectorAll('button')].find(b => /扣 1 點/.test(b.textContent)); o.homework = !!hw; if (hw) hw.click(); await w(1100);
      const TT = tutorClass.test; let g4 = 0; while (g4++ < 60 && TT.T.k < 3) { const tag = TT.cards.find(c => /💤|✏️/.test(c.tag.textContent)); if (tag) { tag.c.click(); await w(1000); continue; } const enc = [...box.querySelectorAll('button')].find(b => /鼓勵他/.test(b.textContent)); if (enc) { enc.click(); await w(900); continue; } const P0 = TT.paint(); if (P0 && P0.mine.some((c, i) => c !== P0.goal[i])) { P0.fix(); await w(1100); continue; } await w(200); }
      await w(1100); o.parent = /家長來了/.test(box.textContent); const pb = [...box.querySelectorAll('button')].find(b => /進步很多/.test(b.textContent)); if (pb) pb.click(); await w(1600); o.afterParent = /下課/.test(w0.status.textContent); window.TUTOR_HW = 0; window.TUTOR_PARENT = 0; closeGameWindow(); $('#modal').hidden = true; }
    const N2 = normalizeSave(JSON.parse(JSON.stringify(G))); const bad2 = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { tutorPts: { a: 5, b: 'x' }, tutorMood: { a: 9 }, tutorWk: 5 })); o.save2 = N2.tutorWk === G.tutorWk && bad2.tutorPts.a === 5 && !('b' in bad2.tutorPts) && !('a' in bad2.tutorMood) && bad2.tutorWk == null;
    o.noMutate = NEIGHBORS.filter(Boolean).every(n => !('_p' in n) && !('_ok' in n));
    openTutorStudents(null); o.students = /我的學生/.test($('#modalCard').textContent) && /成果發表會/.test($('#modalCard').textContent); $('#modal').hidden = true;
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = tutorTotal() === Object.values(N.tutorStu).reduce((a, b) => a + b, 0) && N.tutorShow === G.tutorShow;
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { tutorStu: { a: 5, b: -1, c: 'x' }, tutorShow: 'z' })); o.badSave = bad.tutorStu.a === 5 && !('b' in bad.tutorStu) && !('c' in bad.tutorStu) && bad.tutorShow == null;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
