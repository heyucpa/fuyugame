// 過關動畫（不拍紀念照）：滅火、賽車、開飛機也有；抓小偷、打擊強盜、破案是 arrest、演習是 escape；高速公路沒有紀念照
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
      robWin(0); await w(500); o.robAnim = winAnim.test.kind === 'arrest' && winAnim.test.t > .2 && winAnim.test.c.isConnected; close();
      let w1 = openGameWindow('x', ''); winAnim(w1, 'escape', {}); await w(300); o.escape = winAnim.test.kind === 'escape' && winAnim.test.t > .1; close();
      w1 = openGameWindow('x', ''); winAnim(w1, 'arrest', { thief: { nb: NEIGHBORS[0] }, bg: 'office' }); await w(300); o.nb = winAnim.test.t > .1; close();
      ['fire', 'race', 'plane'].forEach(k => { const w2 = openGameWindow('x', ''); winAnim(w2, k, { place: 2 }); o['k_' + k] = winAnim.test.kind === k; closeGameWindow(); });
      openFireFight(1); await w(200); openFireFight.test.win(); await w(300); o.fireHook = winAnim.test.kind === 'fire' && winAnim.test.c.isConnected; close();
      { const w3 = openGameWindow('x', ''); airLevelWin(w3, 'fly', 1, 10, '降落成功', () => {}); await w(200); o.planeHook = winAnim.test.kind === 'plane'; close(); }
      o.noPhoto = !/紀念照/.test(String(openHighwayChase));
      document.querySelectorAll('#showcase').forEach(e => e.remove()); SC_QUEUE.length = 0;
      openHighwayChase(0); const C = openHighwayChase.test; C.th.swap = 99; C.obs.length = 0; C.th.lane = C.me.lane; C.th.y = C.me.y; C.gap = 31; await w(3800);
      o.hwNoShowcase = SC_QUEUE.length === 0 && !document.getElementById('showcase'); close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
