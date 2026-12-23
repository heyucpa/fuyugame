// 演習變 8 關：新的五關都能玩、停電／監視器轉頭會照到人／溜冰會一直滑／鑰匙開門／變裝帽警察認不出／限時到了重來不關、過關存到 8
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; delete G.jail; }, w2text = () => (document.querySelector('#modalCard') || {}).textContent || '', closeJail = () => { delete G.jail; };
    try {
      G.guide = 'done'; const cs = copState(); cs.dlv = 3;
      o.eight = DRILL_PLAN.length >= 8;   /* 12/23 變 14 關（drill14.js 測新的） */
      openThiefDrill(); await w(150); o.unlock4 = [...document.querySelectorAll('#modalCard button')].some(b => /第 4 關/.test(b.textContent) && !b.classList.contains('alt')) && [...document.querySelectorAll('#modalCard button')].some(b => /第 5 關/.test(b.textContent) && b.classList.contains('alt')); close();
      let T;
      openThiefDrill(5); await w(300); T = openThiefDrill.test; const cam = T.cops.find(c => c.cam); const a1 = cam.ang; await w(700); o.camTurns = cam && Math.abs(cam.ang - a1) > .01;
      T.me.x = cam.x + Math.cos(cam.ang) * 40; T.me.y = cam.y + Math.sin(cam.ang) * 40; await w(250); o.camCatches = /監視器/.test(w2text()); await w(1100); closeJail(); close();
      openThiefDrill(6); await w(300); T = openThiefDrill.test; T.me.x = 30; T.me.y = 125; const k0 = new KeyboardEvent('keydown', { code: 'ArrowRight', key: 'ArrowRight' }); document.dispatchEvent(k0); await w(500); document.dispatchEvent(new KeyboardEvent('keyup', { code: 'ArrowRight', key: 'ArrowRight' })); const x1 = T.me.x; await w(250); o.iceSlides = T.me.x > x1 + 3; close();
      openThiefDrill(7); await w(300); T = openThiefDrill.test; const K = T.keys[0]; T.me.x = K.x; T.me.y = K.y; await w(200); o.keyOpens = K.got && !T.walls.includes(K.door);
      const hat = T.hats[0]; T.me.x = hat.x; T.me.y = hat.y; await w(200); o.hatDisguise = T.disg > 3; T.caught(); await w(300); o.hatSafe = !/照到/.test(w2text()); close();
      openThiefDrill(8); await w(300); T = openThiefDrill.test; T.setTime(.1); T.me.x = 18; T.me.y = 120; await w(400); o.timeUp = /時間到/.test(w2text()) && jailLeft() <= 0; close();
      openThiefDrill(4); await w(300); T = openThiefDrill.test; T.win(); await w(400); o.win4 = copState().dlv === 4; close();
      const bad = JSON.parse(JSON.stringify(G)); bad.cop = Object.assign({}, bad.cop, { dlv: 8 }); o.saveKeeps8 = normalizeSave(bad).cop.dlv === 8;
      const bad2 = JSON.parse(JSON.stringify(G)); bad2.cop = Object.assign({}, bad2.cop, { dlv: 30 }); o.saveCaps = normalizeSave(bad2).cop.dlv === 14;   /* 12/23：上限變 14 */
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
