const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    G.guide = 'done'; speak = () => true; G.lots = { m: { d: lotDesignDefault(), built: 1, cost: 65000, use: 'bakery', open: 1 } }; G.rooms.push({ name: '新房子', w: 8, d: 8, wall: 'wp_cream', floor: 'fl_wood', items: [], wallItems: [], lot: 'm' }); saveGame();
    const S = lotState('m'); S.mem = {}; Object.keys(BL_MEM).filter(k => k !== 'reopen').forEach(k => S.mem[k] = '2026-12-17');
    openShopLedger('m'); await w(300); const t = $('#modalCard').textContent; o.allDone = /全部都收集到了/.test(t) && !/等你發現/.test(t) && !/倒閉/.test(t);
    delete S.mem.rec; openShopLedger('m'); await w(300); o.oneLeft = /還有 1 個等你發現/.test($('#modalCard').textContent);
    S.mem.rec = '2026-12-17'; S.mem.reopen = '2026-12-17'; openShopLedger('m'); await w(300); o.oldReopen = /全部都收集到了/.test($('#modalCard').textContent) && /倒閉後重新開店/.test($('#modalCard').textContent);
    const src = openBakeLive.toString(); o.noChangeLine = /!BL_RELAX && c\.price > 0/.test(src); o.petOven = /MG\.pet \? `（\$\{petName\(\)\}會幫忙）`/.test(src); o.received = /今天收到/.test(src); o.petNote = !/if \(!BL_RELAX\) panel\.appendChild\(el\('div', 'note', `🐾/.test(src);
    $('#modal').hidden = true; return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
