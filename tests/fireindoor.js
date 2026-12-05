// 衝進屋子裡滅火：選單有新的三關、一間一間往裡面走、夥伴會自己噴、火會蔓延、救出被困的朋友、過關存 G.fire.in、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; fireState().in = 0;
      openFireFight(); await w(100); o.menu = /衝進屋子 第 1 關/.test(document.getElementById('modalCard').textContent) && [...document.querySelectorAll('#modalCard .is-new')].some(b => /衝進屋子/.test(b.textContent));
      close(); openFireIndoor(1); await w(400); let T = openFireIndoor.test;
      const n0 = T.cells.filter(q => q.hp > 0).length; o.fires = n0 >= 4 && T.room === 0;
      const q = T.cells.find(c => c.hp > 0), pp = T.cellXY(q.cx, q.rz); T.setAim(pp.x, pp.y - 8); T.press(true); await w(1300); T.press(false); o.spray = q.hp === 0;
      const hp0 = T.cells.filter(c => c.hp > 0).map(c => c.hp); await w(1500); o.mates = T.cells.filter(c => c.hp > 0).length < hp0.length || T.cells.filter(c => c.hp > 0).some(c => c.mate);
      T.clearRoom(); await w(400); o.win1 = T.done && fireState().in === 1 && /火全部熄滅/.test(document.querySelector('.game-card').textContent);
      close(); openFireIndoor(2); await w(400); T = openFireIndoor.test; T.clearRoom(); await w(300); o.walk = T.walk > 0; await w(1500); o.room2 = T.room === 1 && !!T.trapped && !T.trapped.free;
      T.cells.forEach(c => { const tr = T.trapped; if (Math.abs(c.cx - tr.cx) + Math.abs(c.rz - tr.rz) === 1) c.hp = 0; }); await w(300); o.rescued = T.trapped.free > 0;
      close(); openFireIndoor(1); T = openFireIndoor.test; await w(200); T.lose(); await w(200); o.lose = T.done && /時間到/.test(document.querySelector('.game-card').textContent); close();
      const bad = JSON.parse(JSON.stringify(G)); bad.fire.in = 9; o.saveCap = !('in' in normalizeSave(bad).fire); bad.fire.in = 2; o.saveKeep = normalizeSave(bad).fire.in === 2;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
