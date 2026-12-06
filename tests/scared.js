// 受困的動物會害怕：drawCreature 的 scared（睜大眼、八字眉、張嘴、冷汗）跟平常不一樣；救援任務、衝進屋子滅火都用 scared，救出來才 happy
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
      const pic = look => { const c = document.createElement('canvas'); c.width = c.height = 80; const g = c.getContext('2d'); g.translate(40, 70); g.scale(2, 2); drawCreature(g, RESCUE_SP.tree, look); return c.toDataURL(); };
      o.differs = pic({ scared: true, t: 0 }) !== pic({}) && pic({ scared: true, t: 0 }) !== pic({ sad: true });
      o.happyWins = pic({ scared: true, happy: true }) === pic({ happy: true });
      o.src = /scared: !safe/.test(String(openFireRescue)) && /scared: !trapped.free/.test(String(openFireIndoor));
      openFireRescue(); await w(400); close(); openFireIndoor(2); await w(300); openFireIndoor.test.clearRoom(); await w(2000); o.indoorRoom2 = openFireIndoor.test.room === 1 && !!openFireIndoor.test.trapped; close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
