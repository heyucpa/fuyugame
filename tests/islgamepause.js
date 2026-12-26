// 🎮 開著小遊戲視窗（例如闖關）時，後面的大地圖整個暫停：不畫、不放節日煙火（家長 12/26：玩世界遊戲卡卡、煙火一直放）；關掉就接著跑；一般對話卡片不算
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try { G.guide = 'done'; $('#modal').hidden = true; window.showcase = () => null; window.fwDay = () => true; window.islPhase = () => 'night';
      openIsland(); await w(1500); $('#modal').hidden = true; let draws = 0, whoosh = 0; const od = islDraw; window.islDraw = function () { draws++; return od.apply(this, arguments); };
      const sp = Sound.play; Sound.play = (k, a) => { if (k === 'whoosh') whoosh++; return sp.call(Sound, k, a); };
      await w(2500); o.mapRuns = draws > 10;
      openQuestMap(); await w(200); draws = 0; whoosh = 0; await w(2500); o.pausedInGame = draws === 0 && whoosh === 0;
      closeGameWindow(); $('#modal').hidden = true; draws = 0; await w(1500); o.resumes = draws > 5;
      zooKeeperTalk(); await w(100); draws = 0; await w(1500); o.talkCardKeepsMap = draws > 5; $('#modal').hidden = true;
      Sound.play = sp; closeIsland();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
