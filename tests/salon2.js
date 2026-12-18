const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
    G.guide = 'done'; speak = () => true; if (!G.pet || G.pet.stage === 'egg') G.pet = Object.assign(G.pet || {}, { stage: 'baby' }); G.salonBook = []; saveGame();
    const b0 = G.bells; openSalonShift(null, { pet: true }); await w(200); let T = openSalonShift.test(); o.petMode = T.C.sp === PET_SPECIES_BY_ID[G.pet.species] && T.C.free && !T.C.trait;
    T.touch(180, 128); o.noToolYet = T.C.zones.some(z => !z.s);
    T.skip(); T.skip(); T.skip(); await w(1400); o.style = T.C.step === 'style' && !!btn(/染色/) || /染色/.test($('#modalCard').textContent);
    [...document.querySelectorAll('#modalCard .salon-chip')].find(b => b.textContent.endsWith('圓球頭')).click(); [...document.querySelectorAll('#modalCard .salon-chip')].find(b => /小皇冠/.test(b.textContent)).click(); [...document.querySelectorAll('#modalCard .salon-chip')].find(b => b.textContent === '粉紅').click();
    btn(/完成/).click(); await w(1000); o.photo = salonBook().length === 1 && salonBook()[0].h === 1 && salonBook()[0].a === 'crown' && salonBook()[0].c === '#ff8fb3' && $('#modalCard').querySelectorAll('canvas').length >= 3;
    btn(/^好！$/).click(); await w(200); o.noPay = G.bells === b0;
    // 特別的客人
    openSalonShift(null, {}); await w(200); T = openSalonShift.test(); const C = T.C; C.step = 'calm'; C.pats = 0; T.touch(180, 100); T.touch(180, 100); T.touch(180, 100); o.shy = C.step === 'soap';
    C.treat = false; T.touch(180 + C.zones[0].x, 128 + C.zones[0].y); o.wiggle = !C.zones[0].s; C.treat = true; T.touch(180 + C.zones[0].x, 128 + C.zones[0].y); o.after = !!C.zones[0].s;
    // 電腦上：滑鼠不用按住，移過去就算
    C.step = 'soap'; C.zones.forEach(z => { z.s = 0; }); const cv = document.querySelector('#modalCard canvas.game-canvas'), r = cv.getBoundingClientRect();
    C.zones.forEach(z => cv.dispatchEvent(new PointerEvent('pointermove', { clientX: r.left + (180 + z.x) * r.width / 360, clientY: r.top + (128 + z.y) * r.height / 210, bubbles: true, pointerType: 'mouse' }))); await w(100); o.mouseHover = C.step === 'rinse';
    o.hairIcon = SALON_HAIR.every(h => h[2]);
    closeGameWindow(); $('#modal').hidden = true;
    openSalonBook(); await w(200); o.book = /美容作品集/.test($('#modalCard').textContent) && $('#modalCard').querySelectorAll('canvas').length === 1; $('#modal').hidden = true;
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.salonBook.length === 1 && N.salonBook[0].a === 'crown';
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { salonBook: [{ s: 'x', h: 9 }, 'y', { s: G.salonBook[0].s, h: 2, c: '', a: '', b: '', d: '2026-12-18' }] })); o.badSave = bad.salonBook.length === 1 && bad.salonBook[0].h === 2;
    const bad2 = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { salonBook: 'z' })); o.badSave2 = bad2.salonBook == null;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
