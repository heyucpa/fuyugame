const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try {
      G.guide = 'done'; speak = () => true; $('#modal').hidden = true; delete G.gameSeen; delete G.found; window.DEMO_TEST = 1;
      // 🎬 第一次玩先教
      openTreeClimb(); await w(500); o.demo = !!document.getElementById('gameDemo') && showGameDemo.test.steps.length >= 2;
      showGameDemo.test.next(); await w(100); o.step2 = /👆/.test(document.getElementById('gameDemo').textContent); showGameDemo.test.close(); await w(50);
      closeGameWindow(); $('#modal').hidden = true; openTreeClimb(); await w(500); o.onlyOnce = !document.getElementById('gameDemo');
      const q = [...document.querySelectorAll('#modalCard h2 button')].find(b => b.textContent === '❓'); o.helpBtn = !!q; q.click(); await w(100); o.again = !!document.getElementById('gameDemo'); showGameDemo.test.close(); closeGameWindow(); $('#modal').hidden = true; window.DEMO_TEST = 0;
      // 🔎 小驚喜
      G.away = null; let got = false; for (let i = 0; i < 20 && !got; i++) { surpAt = -1e9; got = roomSurprise({ clientX: 200, clientY: 120 }); } o.surprise = got && Object.keys(G.found).length >= 1;
      surpAt = performance.now(); o.cooldown = roomSurprise({ clientX: 200, clientY: 120 }) === false;
      // 🐾 寵物在不同地方
      const pr = petPlaceReact; o.placeLines = Object.keys(PET_PLACE_REACT).length >= 15;
      G.pet.stage = G.pet.stage === 'egg' ? 'baby' : G.pet.stage; G.away = { place: 'park', idx: 0 }; petPlaceReact('park'); await w(3800); o.petReact = petPlaceReact.last === 'park'; G.away = null;
      // 存檔檢查
      const s1 = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = !!s1.gameSeen && !!s1.found;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
