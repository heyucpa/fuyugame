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
      G.guide = 'done'; close(); speak = () => true; G.introSeen = true; window.OPEN_TEST = true; introPlaying = false; document.querySelectorAll('#intro').forEach(x => x.remove()); delete G.openD; SEASON_TODAY = null;
      const rm = () => document.querySelectorAll('#vevScene').forEach(x => x.remove());
      maybeOpening(); await w(200); o.morning = !!document.getElementById('vevScene') && /安！/.test(document.getElementById('vevScene').textContent); rm();
      maybeOpening(); await w(200); o.morningOnce = !document.getElementById('vevScene'); rm();
      delete G.openD; SEASON_TODAY = [12, 25]; maybeOpening(); await w(200); o.xmas = /聖誕快樂/.test((document.getElementById('vevScene') || {}).textContent || '') && G.openD.m === today(); rm();
      delete G.openD; SEASON_TODAY = [1, 1]; o.ny = (openHolidayToday() || {}).id === 'newyear';
      { const L = FEST_NEWYEAR[new Date().getFullYear()]; SEASON_TODAY = [L[0], L[1]]; o.lunar = (openHolidayToday() || {}).id === 'lunar'; }
      { famBdaySet('mom', [2, 24]); const F = famBday(); SEASON_TODAY = F.mom; const H = openHolidayToday(); o.bday = H && H.id === 'bday' && H.who.includes('媽媽'); }
      SEASON_TODAY = [3, 3]; o.plain = openHolidayToday() === null;
      { const s = restState(); s.restUntil = Date.now() + 60000; saveRestState(s); delete G.openD; o.lockedNo = !openNewOK(); s.restUntil = 0; saveRestState(s); }
      openTab('save'); await w(50); o.noTourBtn = !/主島變大了/.test(document.getElementById('tabBody').textContent); openTab('inv');
      saveGame(); const raw = JSON.parse(localStorage.getItem(SAVE_KEY)); o.save = normalizeSave(Object.assign({}, raw, { openD: { h: 5, m: 'x' } })).openD.m === 'x' && normalizeSave(Object.assign({}, raw, { openD: 'x' })).openD == null;
      SEASON_TODAY = null; window.OPEN_TEST = false;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
