// 警察局遊戲的寵物幫忙：高速公路寵物出動（小偷變慢、2 次）、打擊強盜寵物擋大招、小偵探寵物聞一聞（找線索、排除一個人）；沒有寵物就不出現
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
      G.guide = 'done'; $('#modal').hidden = true; if (G.pet.stage === 'egg') G.pet.stage = 'kid';
      openHighwayChase(0); let C = openHighwayChase.test; C.th.swap = 99; C.obs.length = 0; C.gap = 200; const g0 = C.gap; C.pet(); await w(1000);
      o.hwPet = C.petT > 0 && C.petUses === 1 && g0 - C.gap > 30; C.pet(); o.hwOnce = C.petUses === 1; close();
      storyState().rob1 = 1; openStoryBattle('rob2', 1, () => {}); await w(300); let T = openStoryBattle.test;
      o.robPet = !!T.robPet && T.petGuard === 1; T.foe.charging = true; T.act(0); for (let i = 0; i < 25 && T.busy; i++) await w(150);
      o.guard = T.petGuard === 0 && T.me.hp === 100; close();
      openDetective(); await w(200); const sn = [...document.querySelectorAll('.game-card button')].find(x => /聞一聞/.test(x.textContent));
      o.detBtn = !!sn; if (sn) { sn.click(); await w(100); o.sniff = /聞來聞去/.test(document.querySelector('.game-card').textContent) && /不是他/.test(document.querySelector('.game-card').textContent) && sn.disabled; } close();
      const egg = G.pet.stage; G.pet.stage = 'egg'; openDetective(); await w(100); o.noPetNoBtn = ![...document.querySelectorAll('.game-card button')].some(x => /聞一聞/.test(x.textContent)); close(); G.pet.stage = egg;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
