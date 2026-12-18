const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
    G.guide = 'done'; speak = () => true; G.tutorStu = {}; delete G.tutorShow; saveGame();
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
    o.noMutate = NEIGHBORS.filter(Boolean).every(n => !('_p' in n) && !('_ok' in n));
    openTutorStudents(null); o.students = /我的學生/.test($('#modalCard').textContent) && /成果發表會/.test($('#modalCard').textContent); $('#modal').hidden = true;
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = tutorTotal() === Object.values(N.tutorStu).reduce((a, b) => a + b, 0) && N.tutorShow === G.tutorShow;
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { tutorStu: { a: 5, b: -1, c: 'x' }, tutorShow: 'z' })); o.badSave = bad.tutorStu.a === 5 && !('b' in bad.tutorStu) && !('c' in bad.tutorStu) && bad.tutorShow == null;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
