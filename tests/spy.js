const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; const v = document.getElementById('vevScene'); if (v) v.remove(); };
    const pages = async () => { for (let i = 0; i < 14 && document.getElementById('vevScene'); i++) { await w(220); const st = document.querySelector('#vevScene .vev-stage'); if (st) st.click(); } await w(250); };
    const pick = async re => { const b = [...document.querySelectorAll('#modalCard button')].find(x => re.test(x.textContent)); if (!b) return false; b.click(); await w(200); return true; };
    const tapAt = (x, y) => { const cv = [...document.querySelectorAll('#modalCard canvas')].pop(), r = cv.getBoundingClientRect(); cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + x * r.width / 360, clientY: r.top + y * r.height / 300, bubbles: true })); };
    try {
      G.guide = 'done'; close(); speak = () => true; delete G.spy;
      const b0 = G.bells; spyEvent(false); await pages();
      o.inv = /找線索/.test(document.getElementById('modalCard').textContent);
      await pick(/我知道了/); o.notEnough = await pick(/先偷偷告訴老師/); await pages(); o.back = /找線索/.test(document.getElementById('modalCard').textContent);
      const st = () => document.getElementById('modalCard').textContent;
      for (const x of [70, 180, 290]) for (const [dx, dy] of [[24, 184], [-17, 200], [0, 162], [-26, 272]]) tapAt(x + dx, dy);
      await w(100); o.clues = /真的線索 [34] \/ 3/.test(st());
      await pick(/我知道了/); o.best = await pick(/先偷偷告訴老師/); await pages();
      o.solved = G.spy.n === 1 && G.bells >= b0 + 200 && /破案/.test(st()); close();
      spyEvent(true); await pages(); await pick(/我知道了/); await pick(/說是/); await pages(); o.wrongBack = /找線索/.test(st()); close();
      openSpyFind(); await w(50); document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(100); const F = playSpyFind.test;
      const wrong = (F.bad + 1) % 6; F.tap(wrong); await w(100); o.miss = F.ok === 0;
      for (let r = 0; r < 5; r++) { await w(800); F.tap(F.bad); await w(1300); }
      o.find = F.done && F.ok === 5; close();
      o.menu = allQuickGames().some(g => g.name === '誰是變裝怪盜' && qgCat(g) === 'brain');
      G.spy = { n: -1, d: 1 }; o.norm = !normalizeSave(JSON.parse(JSON.stringify(G))).spy;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
