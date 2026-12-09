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
      G.guide = 'done'; close(); const now = () => performance.now();
      const c0 = (copState().xp || 0);
      goHome(); for (let k = 0; k < 40 && G.away; k++) await w(100); document.querySelectorAll('#tripLayer,#showcase').forEach(x => x.remove()); document.getElementById('modal').hidden = true;
      { const room = curRoom(); room.items = [{ uid: 8801, id: 'dining_table', x: 2, y: 2, rot: 0, top: 'flower_vase' }]; }
      const st = thiefState(); st.day = ''; delete st.cnt;
      fufu.cmdAt = -1e9; thiefAct.on = false;
      if (!thiefStart(true)) { o.start = 'no start'; } else {
        fufu.x = thiefAct.x; fufu.y = thiefAct.y; thiefUpdate(now(), .05);
        o.noAutoCatch = thiefAct.on === true && (copState().xp || 0) === c0;
        fufu.cmdAt = now(); fufu.x = thiefAct.x; fufu.y = thiefAct.y; thiefUpdate(now(), .05);
        o.tapCatch = thiefAct.on === false && (copState().xp || 0) === c0 + 2;
      }
      document.querySelectorAll('#showcase').forEach(x => x.remove()); document.getElementById('modal').hidden = true;
      const nextAll = async () => { for (let i = 0; i < 8; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(200); } };
      G.life = { ch: 2, prince: 'lion', kind: 'wed', log: [] }; lifePlay(); await w(200); await nextAll(); await w(1200);
      o.askShown = /這一章演完了/.test(document.getElementById('modal').textContent) && !document.getElementById('modal').hidden && lifeState().ch === 3;
      o.goNext = false; if (lifeContinueAsk.test) { lifeContinueAsk.test.go.click(); await w(200); o.goNext = document.querySelectorAll('#modalCard input').length === 2; }
      close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
