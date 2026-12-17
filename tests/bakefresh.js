const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent) && !b.disabled);
    G.guide = 'done'; BL_RELAX = false; speak = () => true; picSay = () => {}; picOn = () => false; G.bells = 90000; G.lots = { m: { d: lotDesignDefault(), built: 1, cost: 65000, use: 'bakery', open: 1, diff: 'normal', fund: 3000, pop: 20, mem: { first: 'x' } } }; G.rooms.push({ name: '新房子', w: 8, d: 8, wall: 'wp_cream', floor: 'fl_wood', items: [], wallItems: [], lot: 'm' }); saveGame();
    const S = lotState('m'), clr = async () => { for (let i = 0; i < 6 && document.getElementById('vevScene'); i++) { document.querySelector('#vevScene .big').click(); await w(250); } };
    // ⏳ 新鮮度
    openBakeLive('m', { noPet: true }); await w(200); let T = openBakeLive.test; T.SH[0].age = 99.5; window.BL_SPEED = 2; await w(800); window.BL_SPEED = 1;
    o.expired = T.SH[0].n === 0 && T.D.expired === 4 && T.D.waste > 0;
    T.SH[1].age = 70; await w(400); o.staleLabel = (T.SH[1].age || 0) > 60; closeGameWindow(); await clr();
    // 💸 倒閉 → 🏦 借錢
    shopState().n = 0; S.fund = 200; openBakeLive('m', { noPet: true }); await w(200); T = openBakeLive.test; T.endDay(); await w(300); o.warn1 = S.bad === 1 && /明天再賠錢的話/.test($('#modalCard').textContent); await clr();
    shopState().n = 0; S.fund = Math.max(S.fund, 200); openBakeLive('m', { noPet: true }); await w(200); T = openBakeLive.test; T.endDay(); await w(1200); o.closed = S.closed === 1 && !!document.getElementById('vevScene') && /關門/.test(document.getElementById('vevScene').textContent); await clr();
    openMyShop('m'); o.closedMenu = !!btn(/跟銀行借/) && !btn(/自己顧店/); const f0 = S.fund; btn(/跟銀行借/).click(); await w(300); o.loan = S.loan === 5500 && S.fund === f0 + 5000 && !S.closed && !!S.mem.reopen; await clr();
    shopState().n = 0; openBakeLive('m', { noPet: true }); await w(200); T = openBakeLive.test; T.D.sales = 1000; T.endDay(); await w(300); o.repay = S.loan === 5400 && /還銀行/.test($('#modalCard').textContent); await clr(); closeGameWindow();
    // 🛠️ 升級
    S.fund = 20000; openBakeUp('m'); await w(100); btn(/第三格烤箱/).click(); btn(/烤箱鬧鐘/).click(); btn(/冷藏展示櫃/).click(); btn(/大招牌/).click(); o.ups = S.up.oven3 && S.up.timer && S.up.fridge && S.up.sign && S.fund === 20000 - 9000;
    shopState().n = 0; openBakeLive('m', { noPet: true }); await w(200); T = openBakeLive.test; o.oven3 = T.OV.length === 3; closeGameWindow(); await clr();
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.lots.m.up.oven3 === 1 && N.lots.m.loan === S.loan && !!N.lots.m.mem.reopen;
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { lots: { m: Object.assign({}, G.lots.m, { up: { oven3: 1, hack: 1 }, loan: -5, closed: 7 }) } })); o.badSave = !bad.lots.m.up.hack && bad.lots.m.loan == null && bad.lots.m.closed == null;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
