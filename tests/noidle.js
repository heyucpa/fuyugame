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
      G.guide = 'done'; close(); window.PAY_NEED_INPUT = true;
      const tap = () => document.getElementById('modalCard').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      // 放風箏：完全不動手，時間到 → 0 元
      let b0 = G.bells; openKiteGame(); await w(100); openKiteGame.test.fast(); await w(400); o.kiteIdle0 = G.bells === b0; close();
      // 有動手 → 有獎金
      b0 = G.bells; openKiteGame(); await w(100); tap(); openKiteGame.test.fast(); await w(400); o.kitePlayed = G.bells > b0; close();
      { const n0 = gameInputMark(); o.helperIdle = gameIdlePay(n0, 50) === 0; }
      // 院子追小偷鼠：40 秒到了只會跌倒，要自己碰到才算
      let fin = false; vevChase(NEIGHBORS[0], () => { fin = true; }); await w(100);
      vevChase.test.t = 41; await w(300); o.chaseTripWaits = !vevChase.test.done && /跌倒/.test(document.getElementById('modalCard').textContent);
      vevChase.test.me.x = vevChase.test.th.x; vevChase.test.me.y = vevChase.test.th.y; await w(300); o.chaseTouch = vevChase.test.done;
      await w(1500); o.chaseDone = fin;
      window.PAY_NEED_INPUT = false;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
