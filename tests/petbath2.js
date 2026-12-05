// 幫寵物洗澡多元化：選沐浴乳味道、先調水溫（冷熱會發抖、溫水才能沖）、吹乾、戴飾品、戳泡泡、整套洗完照顧效果一樣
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
      G.guide = 'done'; $('#modal').hidden = true; if (G.pet.stage === 'egg') G.pet.stage = 'kid'; G.pet.clean = 10;
      openPetBathGame(); await w(200); const B = openPetBathGame.test; B.setSit('none');
      o.scentRow = /沐浴乳：/.test(document.querySelector('.game-card').textContent); B.setScent(1); o.scent = B.scent === 1;
      B.cells.forEach(c => B.rub(c.x, c.y)); B.cells.forEach(c => B.rub(c.x, c.y)); o.toRinse = B.step === 2 && !B.tempOk && /先調水溫/.test(document.querySelector('.game-card').textContent);
      const f0 = B.cells.filter(c => c.foam).length; B.cells.forEach(c => B.rub(c.x, c.y)); o.needTemp = B.cells.filter(c => c.foam).length === f0;
      B.setTemp('hot'); o.hot = !B.tempOk && B.shiver > 0; B.setTemp('warm'); o.warm = B.tempOk;
      B.cells.forEach(c => B.rub(c.x, c.y)); o.toDry = B.step === 3 && B.cells.some(c => c.wet);
      B.cells.forEach(c => B.rub(c.x, c.y)); o.toDress = B.step === 4 && /戴一個/.test(document.querySelector('.game-card').textContent);
      B.bubbles.push({ x: 60, y: 60, r: 12, vy: 0, ph: 0, pop: 0 }); const cv = document.querySelector('.game-card canvas'), rc = cv.getBoundingClientRect();
      cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: rc.left + 60 * rc.width / 340, clientY: rc.top + 60 * rc.height / 240, bubbles: true, pointerId: 1 })); cv.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1 }));
      o.pop = B.popped >= 1;
      B.pickAcc('👑'); await w(1700); o.done = B.done && B.acc === '👑' && G.pet.clean > 50 && /檸檬/.test(document.querySelector('.game-card').textContent); close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
