const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent) && !b.disabled);
    G.guide = 'done'; BL_RELAX = false; speak = () => true; picSay = () => {}; picOn = () => false; G.bells = 50000; G.lots = { m: { d: lotDesignDefault(), built: 1, cost: 65000, use: 'bakery', open: 1, diff: 'normal', fund: 3000, pop: 5, mem: { first: '2026-12-14' } } }; G.rooms.push({ name: '新房子', w: 8, d: 8, wall: 'wp_cream', floor: 'fl_wood', items: [], wallItems: [], lot: 'm' }); saveGame();
    const S = lotState('m');
    // 🧪 研發
    openBakeLab('m'); await w(100); const L = openBakeLab.test, f0 = S.fund; L.pick('bread', 'cheese'); L.labTry(); await w(300); o.recOk = (S.rec || []).includes('bread+cheese') && S.fund === f0 - 200 && !!document.getElementById('vevScene'); document.querySelector('#vevScene .big').click(); await w(300); o.recName = /起司麵包/.test(document.getElementById('vevScene').textContent);
    for (let i = 0; i < 3 && document.getElementById('vevScene'); i++) { document.querySelector('#vevScene .big').click(); await w(300); }
    o.memRec = !!S.mem.rec;
    L.pick('bread', 'choco'); L.labTry(); await w(300); o.recFail = !(S.rec || []).includes('bread+choco') && S.fund === f0 - 400 && /💥/.test(document.getElementById('vevScene').textContent); document.getElementById('vevScene').remove();
    L.pick('bread', 'cheese'); const f1 = S.fund; L.labTry(); o.recDup = S.fund === f1;
    closeGameWindow(); openBakePrice('m'); o.priceList = /起司麵包/.test($('#modalCard').textContent); closeGameWindow();
    // 🔥 烤箱
    openBakeLive('m', { noPet: true }); await w(200); const T = openBakeLive.test; o.recInGame = T.items.some(b => b[0] === 'r_bread_cheese');
    T.SH[0].n = 0; T.tapShelf(0); let g = 0; while (!/展示櫃 1/.test(T.panel.textContent) && g++ < 40) await w(100);
    const bt = [...T.panel.querySelectorAll('button')].find(b => /起司麵包/.test(b.textContent)); o.recBtn = !!bt; bt.click(); o.inOven = !!T.OV[0] && T.OV[0].item === 'r_bread_cheese' && T.SH[0].wait === 1;
    window.BL_SPEED = 6; g = 0; while (!(T.OV[0] && T.OV[0].ready) && g++ < 60) await w(100); o.ready = !!(T.OV[0] && T.OV[0].ready);
    T.tapOven(); g = 0; while (T.SH[0].n < 6 && g++ < 60) { await w(100); const vs = document.getElementById('vevScene'); if (vs) vs.querySelector('.big').click(); const m = /一共 (\d+) 元，給你 (\d+) 元/.exec(T.panel.textContent); if (m) [...T.panel.querySelectorAll('button')][0].click(); }
    o.delivered = T.SH[0].item === 'r_bread_cheese' && T.SH[0].n === 6 && !T.SH[0].wait;
    // 烤焦
    T.SH[1].n = 0; T.tapShelf(1); g = 0; while (!/展示櫃 2/.test(T.panel.textContent) && g++ < 40) await w(100); [...T.panel.querySelectorAll('button')].find(b => /補滿/.test(b.textContent)).click();
    g = 0; while (!T.D.burnt && g++ < 120) { await w(100); const vs = document.getElementById('vevScene'); if (vs) vs.querySelector('.big').click(); const m = /一共 (\d+) 元，給你 (\d+) 元/.exec(T.panel.textContent); if (m) [...T.panel.querySelectorAll('button')][0].click(); }
    o.burnt = T.D.burnt === 1 && !T.SH[1].wait;
    window.BL_SPEED = 1; closeGameWindow();
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.lots.m.rec.includes('bread+cheese') && !!N.lots.m.mem.rec;
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { lots: { m: Object.assign({}, G.lots.m, { rec: ['x+y', 'bread+cheese', 5], pr: { r_bread_cheese: 40, r_zz_qq: 10 } }) } })); o.badSave = bad.lots.m.rec.length === 1 && bad.lots.m.pr.r_bread_cheese === 40 && !bad.lots.m.pr.r_zz_qq;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
