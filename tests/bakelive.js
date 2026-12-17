const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent) && !b.disabled);
    G.guide = 'done'; speak = () => true; G.bells = 50000; G.lots = { m: { d: lotDesignDefault(), built: 1, cost: 65000, use: 'bakery', open: 1 } }; G.rooms.push({ name: '新房子', w: 8, d: 8, wall: 'wp_cream', floor: 'fl_wood', items: [], wallItems: [], lot: 'm' }); saveGame();
    const S = lotState('m'); openMyShop('m'); o.fundBtn = !!btn(/店資金/); btn(/自己顧店/).click(); await w(200); o.fundFirst = /拿一筆錢出來/.test($('#modalCard').textContent);
    btn(/放 3,000 元/).click(); await w(300); o.fundIn = S.fund < 3000 && S.fund > 2800 && G.bells === 47000; o.live = !!openBakeLive.test && /麵包店開門/.test($('#modalCard').textContent);   // fundIn：早上先烤好的材料費已經扣了
    window.BL_SPEED = 8; const T = openBakeLive.test; let lowT = 0, restocked = 0, changes = 0, guard = 0;
    while (guard++ < 400) { await w(100); { const vs = document.getElementById('vevScene'); if (vs) { vs.querySelector('.big').click(); continue; } } if (btn(/^好！$/)) break; const pan = T.panel.textContent;
      const m = /一共 (\d+) 元，給你 (\d+) 元/.exec(pan); if (m) { btn(new RegExp(`^${+m[2] - +m[1]} 元$`)).click(); changes++; continue; }
      if (/展示櫃/.test(pan)) { const b = [...T.panel.querySelectorAll('button')].find(b => !b.disabled && /補滿|換成/.test(b.textContent)); if (b) { b.click(); restocked++; } else btn(/先不要/).click(); T.tapReg(); continue; }
      lowT += .1; if (lowT > 2) { lowT = 0; const low = T.SH.slice().sort((a, b) => a.n - b.n)[0]; if (T.OV.some(o => o && o.ready)) T.tapOven(); else if (low.n <= 1 && !low.wait && T.OV.some(o => !o)) T.tapShelf(low.i); else if (!T.kid.act) T.tapReg(); } }
    window.BL_SPEED = 1; for (let i = 0; i < 10 && document.getElementById('vevScene'); i++) { document.querySelector('#vevScene .big').click(); await w(300); }
    o.ended = !!btn(/^好！$/) && /今天(賺了|收到)/.test($('#modalCard').textContent) && !/損益表/.test($('#modalCard').textContent); o.dbg = `dup ${T.dup} cust ${T.D.cust} happy ${T.D.happy} sales ${T.D.sales} ing ${T.D.ing} restock ${restocked} change ${changes} fund ${S.fund}`;
    o.customers = T.D.cust >= 8 && T.D.happy >= 3; o.money = S.fund === 3000 + T.D.sales - T.D.ing && S.earn === T.D.sales && S.day === 1 && shopState().n === 1; o.restocked = restocked >= 1 || T.D.ing > 200;   // 寵物小幫手也會幫忙補貨
    btn(/^好！$/).click(); await w(200);
    openBakeLive('m'); await w(300); closeGameWindow(); o.quitCounts = S.day === 2 && shopState().n === 2;
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.lots.m.fund === S.fund && N.lots.m.day === 2 && Math.abs(N.lots.m.pop - S.pop) < 1e-9;
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { lots: { m: Object.assign({}, G.lots.m, { fund: 'x', pop: 500, day: -2 }) } })); o.badSave = bad.lots.m.fund == null && bad.lots.m.pop == null && bad.lots.m.day == null;
    picOn = () => true; openMyShop('m'); o.easyMode = /請店長/.test([...document.querySelectorAll('#modalCard .invite-row button')][0].textContent) && !!btn(/簡單版/);
    return o; });
  console.log('dbg', o.dbg); delete o.dbg;
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
