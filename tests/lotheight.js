// 🏢 自己蓋的房子蓋到三層（家長 12/23 照片：大房子把後面「城市公寓」整棟蓋住、中房子擋到後面的路牌）：
// 往上長最多 0.5 倍地基高（總共 1.5 倍）；後面有房子時，不能蓋到那棟的門口那一格
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1100, height: 760 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {};
    try {
      G.guide = 'done'; $('#modal').hidden = true; G.lots = {}; LOTS.forEach(L => { G.lots[L.id] = { d: Object.assign(lotDesignDefault(), { fl: 3 }), built: 1 }; }); openIsland(); await new Promise(r => setTimeout(r, 1200));
      const T = ISL.T, bad = [];
      LOTS.forEach(L => { const h = L.size[1] * T, ext = lotExtFor(L.id, h, 3), bl = isl.m.blds.find(x => x.lot === L.id);
        if (ext > h * .5 + .5) bad.push(`${L.id} 太高 ${ext}`);
        isl.m.blds.forEach(q => { if (q === bl || q.x >= bl.x + bl.w || q.x + q.w <= bl.x || q.y + q.h > bl.y) return; const topY = bl.y * T + 4 - ext, doorBottom = (q.y + q.h + 1) * T; if (topY < doorBottom) bad.push(`${L.id} 蓋到 ${q.id} 的門口`); }); });
      o.ok = bad.length === 0 || bad.join('；');
      o.oneFloorFlat = lotExtFor('l', LOT_BY_ID.l.size[1] * T, 1) === 0;
      closeIsland();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
