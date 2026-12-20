const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
    G.guide = 'done'; speak = () => true; window.TUTOR_HW = 0; window.TUTOR_PARENT = 0; window.TUTOR_PEEK = 0; G.bells = 100000; G.lots = { m: { d: lotDesignDefault(), built: 1, cost: 65000 } }; G.rooms.push({ name: '新房子', w: 8, d: 8, wall: 'wp_cream', floor: 'fl_wood', items: [], wallItems: [], lot: 'm' }); saveGame();
    lotEnter('m'); await w(1500); o.chooser = /要做什麼呢/.test($('#modalCard').textContent);
    btn(/甜點麵包店/).click(); await w(400); o.ceremony = !!document.getElementById('vevScene');
    for (let i = 0; i < 4 && document.getElementById('vevScene'); i++) { document.querySelector('#vevScene .big').click(); await w(400); }
    const S = lotState('m'); o.opened = S.open === 1 && S.use === 'bakery' && shopState().stock.bakery === 1 && G.rooms.find(r => r.lot === 'm').items.some(it => it.id === 'shop_bakery');
    o.menu = !!btn(/開店！|自己顧店/);
    // 🧁 麵包店
    openBakeShift('m'); await w(300); let guard = 0;   // 簡單版（妹妹看圖模式用的）
    while (guard++ < 60) { const txt = $('#modalCard').textContent; const done = btn(/^好！$/); if (done) break;
      const nx = btn(/下一位|打烊/); if (nx) { nx.click(); await w(100); continue; }
      const m = /要找多少錢？（(\d+) − (\d+)）/.exec(txt); if (m) { btn(new RegExp(`^${+m[1] - +m[2]} 元$`)).click(); await w(100); continue; }
      const say = [...document.querySelectorAll('#modalCard div')].map(d => d.textContent).find(t => /：我要/.test(t)) || ''; const re = /(\d) 個([^、！（]+)/g; let q; const items = [];
      while ((q = re.exec(say))) items.push([+q[1], q[2]]); if (!items.length) { await w(100); continue; }
      for (const [c, nm] of items) for (let i = 0; i < c; i++) { [...document.querySelectorAll('#modalCard button')].find(b => b.textContent.includes(nm)).click(); await w(30); }
      await w(100); }
    o.bakeEnd = !!btn(/^好！$/) && S.earn > 0 && shopState().n === 1 && !shopState().stock.bakery; btn(/^好！$/).click(); await w(200);
    // 📚 換成教室
    S.use = 'tutor'; shopPutFurn('m'); shopRestock('m'); await w(200); o.restock = shopState().stock.tutor === 1 && S.spend === 100;
    const e0 = S.earn; openTutorShift('m'); await w(200); btn(/功課輔導/).click(); await w(300); guard = 0;
    while (guard++ < 80) { if (btn(/^好！$/)) break; const TT = tutorClass.test, tag = TT.cards.find(c => /💤|✏️/.test(c.tag.textContent)); if (tag) { tag.c.click(); await w(1000); continue; }
      const enc = btn(/鼓勵他/); if (enc) { enc.click(); await w(900); continue; } const hint = btn(/給提示/); if (hint) { hint.click(); await w(2400); continue; }
      const op = [...document.querySelectorAll('#modalCard .rv-o:not([disabled])')].find(x => TT.hw() && x.textContent === TT.hw().ans); if (op) { op.click(); await w(200); continue; } await w(200); }
    o.tutorEnd = !!btn(/^好！$/) && S.earn - e0 >= 300; btn(/^好！$/).click(); await w(200);
    // ✂️ 美容院
    S.use = 'salon'; shopPutFurn('m'); shopRestock('m'); const e1 = S.earn; openSalonShift('m'); await w(300); guard = 0;
    const cv = document.querySelector('#modalCard canvas.game-canvas'); const ev = (type, x, y) => { const r = cv.getBoundingClientRect(); cv.dispatchEvent(new PointerEvent(type, { clientX: r.left + x * r.width / 360, clientY: r.top + y * r.height / 210, bubbles: true, pointerId: 1 })); };
    let drags = 0, chipsUsed = 0;
    while (guard++ < 120) { if (btn(/^好！$/)) break; const nx = btn(/下一位|打烊/); if (nx) { nx.click(); await w(200); continue; } const T = openSalonShift.test(), C = T.C;
      if (C.step === 'calm') { ev('pointerdown', 180, 100); ev('pointerup', 180, 100); await w(60); continue; }
      if (['soap', 'rinse', 'dry'].includes(C.step)) { const tb = btn(/給牠一塊零食/); if (tb) { tb.click(); await w(60); }   // 先用手指真的滑過去
        ev('pointerdown', 180 + C.zones[0].x, 128 + C.zones[0].y); C.zones.forEach(z => ev('pointermove', 180 + z.x, 128 + z.y)); ev('pointerup', 180, 128); drags++; await w(80); continue; }
      if (C.step === 'style') { if (C.req) { [...document.querySelectorAll('#modalCard .salon-chip')].find(b => b.textContent.endsWith(SALON_HAIR[C.req.h][1])).click(); [...document.querySelectorAll('#modalCard .salon-chip')].find(b => b.textContent === C.req.b[1]).click(); chipsUsed++; }
        else { [...document.querySelectorAll('#modalCard .salon-chip')].find(b => b.textContent.endsWith('獅子頭')).click(); }
        btn(/完成/).click(); await w(900); continue; } await w(150); }
    o.salonDrag = drags >= 9; o.salonBook = salonBook().length >= 3 && salonBook().every(x => PET_SPECIES_BY_ID[x.s]);
    o.salonEnd = !!btn(/^好！$/) && S.earn - e1 >= 3 * 120; btn(/^好！$/).click(); await w(200);
    o.limit = shopLeft() === 0; openMyShop('m'); o.limitBtn = !!btn(/今天開夠了/);
    openShopLedger('m'); o.ledger = /開店回憶/.test($('#modalCard').textContent) && !/回本進度/.test($('#modalCard').textContent);
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.lots.m.use === 'salon' && N.lots.m.open === 1 && N.lots.m.earn === S.earn && N.lots.m.spend === 300 && N.shop.n === 3 && N.shop.log.length >= 4;
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { shop: { n: 'x', stock: { bakery: -1, zz: 3 }, log: [1, ['a', 'b', 2.5]] } })); o.badSave = bad.shop.n === 0 && !bad.shop.stock.zz && !bad.shop.stock.bakery && bad.shop.log.length === 0;
    shopState().stock.salon = 2; openShopChoose('m'); btn(/把店收起來/).click(); await w(200); o.closed = S.use === 'home' && !G.rooms.find(r => r.lot === 'm').items.some(it => /^shop_/.test(it.id)) && shopState().stock.salon === 2;
    openRealty(); const rb = btn(/🏪 開店/); o.realtyBtn = !!rb; rb.click(); await w(200); btn(/甜點麵包店/).click(); await w(300); o.reopen = S.use === 'bakery' && !document.getElementById('vevScene') && G.rooms.find(r => r.lot === 'm').items.some(it => it.id === 'shop_bakery');
    openRealty(); o.switchBtn = !!btn(/換開別的店（現在：🧁/); $('#modal').hidden = true;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
