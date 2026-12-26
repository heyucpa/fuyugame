// 🕒 存檔紀錄收合（家長 12/26）：最新 3 份放外面，其他收在「看更早的 N 份紀錄」（預設收起來，點開還能回到那份）
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try { G.guide = 'done'; $('#modal').hidden = true; window.parentOkUntil = Date.now() + 60000; saveGame(); const raw = localStorage.getItem(SAVE_KEY);
      for (let k = 0; k < 6; k++) { const g2 = JSON.parse(raw); g2.bells = 1000 + k; addSnap(k % 2 ? 'manual' : 'auto', JSON.stringify(g2)); }
      openTab('backup'); await w(200); const n = readSnaps().length, more = document.querySelector('details.snap-more');
      const outside = [...document.querySelectorAll('.snap-list .snap-row')].filter(r => !r.closest('details')).length, inside = more ? more.querySelectorAll('.snap-row').length : 0;
      o.three = outside === 3; o.restFolded = !!more && !more.open && inside === n - 3 && /看更早的/.test(more.textContent);
      o.stillUsable = inside > 0 && [...more.querySelectorAll('button')].some(x => /回到這份/.test(x.textContent));
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
