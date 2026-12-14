const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    G.guide = 'done'; speak = () => true; G.bells = 900000; saveGame();
    lotBuy('m'); lotBuy('s'); const S = lotState('m'), Ss = lotState('s');
    S.d.fl = 3; o.need3 = lotNeeds('m').bw === LOT_BY_ID.m.need.brick * 3;
    o.smallMax = lotDesignClean(Object.assign({}, Ss.d, { fl: 3 }), LOT_BY_ID.s).fl === 2;
    openLotDesign('m'); await w(100); o.flChip = /3 樓/.test($('#modalCard').textContent); closeGameWindow();
    const B = bmState(); lotMissing('m').forEach(([k, c, n]) => { if (k === 'paint') B.paint[c] = (B.paint[c] || 0) + n; else B[k] += n; });
    const r0 = G.rooms.length; openLotBuild('m'); await w(400); o.island = !!document.getElementById('islandLayer') && !!lotAnim && lotAnim.nF === 3;
    o.rooms3 = G.rooms.length === r0 + 3 && G.rooms.slice(-2).every(r => r.lot === 'm' && /F$/.test(r.name));
    const t0 = lotAnim.t0; const cv = document.querySelector('#islandLayer canvas'); cv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 100, clientY: 100 })); o.tapFaster = lotAnim.t0 < t0;
    await w(2500); o.stillAnim = !!lotAnim; lotAnim.t0 -= 30000; await w(800); o.done = !lotAnim && lotBuilt('m');
    // 加蓋一層（小空地 1 → 2 樓）
    Ss.d.fl = 1; Ss.built = 1; G.rooms.push({ name: 's', w: 6, d: 6, wall: 'wp_cream', floor: 'fl_wood', items: [], wallItems: [], lot: 's' }); const r1 = G.rooms.length, b1 = G.bells;
    o.addFloor = lotAddFloor('s') && Ss.d.fl === 2 && G.rooms.length === r1 + 1 && G.bells === b1 - lotAddFloorCost('s') && lotAnim && lotAnim.f0 === 1;
    lotAnim.t0 -= 30000; await w(800); o.noMore = !lotAddFloor('s');
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.lots.m.d.fl === 3 && N.lots.s.d.fl === 2;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
