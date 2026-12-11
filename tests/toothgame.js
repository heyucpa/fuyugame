const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; const v = document.getElementById('vevScene'); if (v) v.remove(); };
    const pages = async () => { for (let i = 0; i < 12 && document.getElementById('vevScene'); i++) { await w(250); const st = document.querySelector('#vevScene .vev-stage'); if (st) st.click(); } await w(250); };
    const pick = async re => { const b = [...document.querySelectorAll('#modalCard button')].find(x => re.test(x.textContent)); if (!b) return false; b.click(); await w(200); return true; };
    try {
      G.guide = 'done'; close(); speak = () => true;
      openToothGame(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(100); const T = playToothGame.test;
      T.setSwing(-.9); T.wiggle(-1); o.needGrip = T.loose === 0 && T.phase === 'grip';
      T.grip(); o.grip = T.phase === 'wiggle';
      T.setSwing(0); const c0 = T.calm; T.wiggle(1); o.rough = T.loose === 0 && T.calm < c0;
      T.breath(); o.breath = T.calm > c0 - 15;
      let side = -1; for (let i = 0; i < 12 && T.phase === 'wiggle'; i++) { T.setSwing(side * .9); T.wiggle(side); side = -side; }
      o.pop = T.phase === 'pop';
      await w(2800); o.done = T.ended && T.done && /拔好 1 顆/.test(document.getElementById('modalCard').textContent);
      close();
      openToothGame(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[1].click(); await w(100); const T2 = playToothGame.test;
      for (let k = 0; k < 2; k++) { T2.grip(); let sd = -1; for (let i = 0; i < 14 && T2.phase === 'wiggle'; i++) { T2.setSwing(sd * .9); T2.wiggle(sd); sd = -sd; } await w(2700); }
      o.two = T2.ended; close();
      openToothGame(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(100); const T3 = playToothGame.test;
      o.momDoc = typeof momDentistWho === 'function' && momDentistWho().outfit.top === 'doc_coat';
      T3.grip(); const l0 = T3.loose, c3 = T3.calm; T3.bigShake(); o.shake = T3.loose > l0 + 20 && T3.calm < c3;
      T3.spawnBug(0); o.bug = T3.bugs.length >= 1; const b0 = T3.brushed; T3.tapBug(T3.bugs[0]); o.brush = T3.brushed === b0 + 1;
      T3.spawnBug(7); T3.age(9); await w(100); o.cavity = T3.cav[7] === 1;
      o.shakeBtn = [...document.querySelectorAll('#modalCard button')].some(b => /用力搖/.test(b.textContent)); close();
      o.menu = allQuickGames().some(g => g.name === '拔搖搖牙' && qgCat(g) === 'care');
      // 故事：請媽媽幫忙拔
      toothEvent(true); await pages(); o.homeOpt = await pick(/請媽媽幫忙拔/); await pages(); o.homeQ = await pick(/抱著小熊/); await pages();
      o.homeDone = /小牙齒要怎麼辦/.test(document.getElementById('modalCard').textContent); await pick(/枕頭下面/); await pages(); await w(800);
      o.offerGame = /當小牙醫/.test(document.getElementById('modalCard').textContent); close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
