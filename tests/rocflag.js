// 學校升國旗：預設升中華民國國旗、選校旗第一面是國旗、可以換貓頭鷹校旗或自己畫的再換回國旗、存檔檢查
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
      G.guide = 'done'; G.schoolFlagIdx = null; delete G.flagOwl;
      const px = (d) => { const c = document.createElement('canvas'); c.width = 120; c.height = 80; const g = c.getContext('2d'); drawSchoolFlag(g, 0, 0, 120, 80, 0, d); const a = g.getImageData(15, 10, 1, 1).data, b = g.getImageData(100, 60, 1, 1).data, sun = g.getImageData(30, 20, 1, 1).data; return { tl: [...a], br: [...b], sun: [...sun] }; };
      const r = px(undefined);
      o.defaultRoc = r.tl[2] > 120 && r.tl[0] < 40 && r.br[0] > 230 && r.br[1] < 30 && r.sun[0] > 230 && r.sun[1] > 230;
      openFlagPicker(); await w(150);
      const tiles = [...document.querySelectorAll('.flag-pick span')].map(s => s.textContent);
      o.pickerFirst = tiles[0] === '國旗' && tiles[1] === '貓頭鷹校旗';
      document.querySelectorAll('.flag-pick')[1].click(); await w(150);
      o.owlPicked = G.flagOwl === 1 && px(undefined).br[0] > 230 && px(undefined).br[1] > 130;
      document.querySelectorAll('.flag-pick')[0].click(); await w(150);
      o.backToRoc = !G.flagOwl && G.schoolFlagIdx == null;
      document.getElementById('modal').hidden = true;
      const bad = JSON.parse(JSON.stringify(G)); bad.flagOwl = 'x'; o.saveClean = normalizeSave(bad).flagOwl === undefined;
      const good = JSON.parse(JSON.stringify(G)); good.flagOwl = 1; o.saveKeep = normalizeSave(good).flagOwl === 1;
      o.poleParts = FURN_BY_ID.flagpole.parts.some(p => p.c === '#fe0000') && FURN_BY_ID.flagpole.parts.some(p => p.c === '#000095');
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
