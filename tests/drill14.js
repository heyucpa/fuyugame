// 🎭 演習第 9～14 關＋🦹 我當強盜 6 關（家長 12/23：關卡多一些、玩法更多元）：
// 每關的東西都走得到（傳送門算連通）；警犬跟腳印、骨頭讓牠停；嘎吱地板會引警衛、踮腳尖不會；變色躲在同色地毯看不到；推得動箱子；輸送帶會載人；傳送門不會來回彈；
// 強盜：警察會追、被碰到關小房間；甜甜圈讓警察停；一次只背兩袋、放到車上才算；過關存 rlv；存檔 dlv 上限 14、rlv 上限 6；警察局選單有「我當強盜」
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), txt = () => (document.querySelector('#modalCard') || {}).textContent || '';
    const close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; delete G.jail; };
    try {
      G.guide = 'done'; window.showcase = () => null; const cs = copState();
      o.counts = DRILL_PLAN.length === 14 && ROBBER_PLAN.length === 6;
      // 每關：起點、寶石、出口、骨頭、顏料桶、甜甜圈都不在牆裡，而且走得到（不算推得動的箱子；傳送門兩邊算連在一起）
      const bad = [];
      [...DRILL_PLAN.map((P, i) => ['小偷' + (i + 1), P]), ...ROBBER_PLAN.map((P, i) => ['強盜' + (i + 1), P])].forEach(([tag, P]) => {
        if (P.keys || P.vault) return;   // 鑰匙門、金庫的關卡舊測試有測
        const walls = P.walls.map(([x, y, ww, hh]) => ({ x, y, w: ww, h: hh })), GC = 5, GW = 64, GH = 48, ok = (x, y) => !copHit(walls, x, y, 7) && x >= 7 && y >= 7 && x <= 313 && y <= 233;
        const cell = (x, y) => Math.min(GW - 1, Math.floor(x / GC)) + Math.min(GH - 1, Math.floor(y / GC)) * GW, seen = new Set([cell(...P.start)]), q = [P.start];
        const links = (P.portals || []).flatMap(([a, c]) => [[a, c], [c, a]]);
        while (q.length) { const [x, y] = q.shift(); links.forEach(([a, c]) => { if (Math.hypot(a[0] - x, a[1] - y) < 9 && !seen.has(cell(...c))) { seen.add(cell(...c)); q.push(c); } });
          [[GC, 0], [-GC, 0], [0, GC], [0, -GC]].forEach(([a, c]) => { const nx = x + a, ny = y + c, k = cell(nx, ny); if (ok(nx, ny) && !seen.has(k)) { seen.add(k); q.push([nx, ny]); } }); }
        const need = [...P.gems, P.exit, ...(P.bones || []), ...(P.buckets || []).map(b => [b[0], b[1]]), ...(P.donuts || [])];
        need.forEach(([x, y]) => { let near = false; for (let dx = -10; dx <= 10 && !near; dx += GC) for (let dy = -10; dy <= 10 && !near; dy += GC) if (seen.has(cell(x + dx, y + dy))) near = true; if (!near) bad.push(`${tag} 走不到 ${x},${y}`); });
      });
      o.reach = bad.length === 0 || bad.join('；');
      let T;
      // 🐕 警犬
      cs.dlv = 13; openThiefDrill(9); await w(200); T = openThiefDrill.test;
      o.dogWaits = T.dog.wait > 0; T.me.x = 300; T.me.y = 222; await w(400); T.me.x = 300; T.me.y = 120; await w(300);
      o.trail = T.trail.length >= 2; T.dog.wait = 0; T.dog.x = T.me.x - 30; T.dog.y = T.me.y; T.trail.length = 0; T.trail.push({ x: T.me.x, y: T.me.y }); await w(900); o.dogCatches = /被警犬聞到/.test(txt()); await w(1200); close();   /* 抓到以後 0.9 秒才進小房間：等它進去再關 */
      openThiefDrill(9); await w(200); T = openThiefDrill.test; const bn = T.bonesOn[0]; T.me.x = bn.x; T.me.y = bn.y; await w(200); o.bonePick = T.boneN === 1;
      T.throwBone(); o.boneDrop = T.dropped.length === 1 && T.boneN === 0; T.dog.wait = 0; T.dog.x = T.dropped[0].x + 20; T.dog.y = T.dropped[0].y; T.me.x = 20; T.me.y = 222; await w(1000); o.dogEats = T.dog.eat > 0 && T.dropped.length === 0; close();
      // 🏚️ 嘎吱地板
      openThiefDrill(10); await w(200); T = openThiefDrill.test; const sq = T.squeak[4];
      T.me.x = sq.x + 5; T.me.y = sq.y + sq.h / 2; document.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowRight' })); await w(250); document.dispatchEvent(new KeyboardEvent('keyup', { code: 'ArrowRight' }));
      o.squeakAlerts = T.cops.some(c => c.inv); close();
      openThiefDrill(10); await w(200); T = openThiefDrill.test; T.toe(); o.toeOn = T.tiptoe === true; const sq2 = T.squeak[4];
      T.me.x = sq2.x + 5; T.me.y = sq2.y + sq2.h / 2; document.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowRight' })); await w(250); document.dispatchEvent(new KeyboardEvent('keyup', { code: 'ArrowRight' }));
      o.toeQuiet = !T.cops.some(c => c.inv); close();
      // 🎨 變色龍
      openThiefDrill(11); await w(200); T = openThiefDrill.test; const bk = T.buckets[0]; T.me.x = bk.x; T.me.y = bk.y; await w(150); o.paint = T.myCol === bk.c;
      const z = T.zones.find(zz => zz.c === bk.c); T.me.x = z.x + z.w / 2; T.me.y = z.y + z.h / 2; await w(80); o.camo = T.camo();
      const c0 = T.cops[0]; c0.x = T.me.x + 30; c0.y = T.me.y; c0.ang = Math.PI; c0.pts = [[c0.x, c0.y]]; await w(400); o.camoSafe = !/照到/.test(txt()); close();
      // 📦 推箱子
      openThiefDrill(12); await w(200); T = openThiefDrill.test; const cr = T.crates[0], y0 = cr.y; T.me.x = cr.x + cr.w / 2; T.me.y = cr.y + cr.h + 9;
      document.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowUp' })); await w(500); document.dispatchEvent(new KeyboardEvent('keyup', { code: 'ArrowUp' })); o.push = cr.y < y0 - 5; close();
      // 🧳 輸送帶
      openThiefDrill(13); await w(200); T = openThiefDrill.test; const bt = T.belts[0]; T.me.x = 120; T.me.y = bt.y + bt.h / 2; const x0 = T.me.x; await w(400); o.belt = T.me.x > x0 + 10; close();
      // 🌀 傳送門：變過去以後站著不動，不會被彈回來
      openThiefDrill(14); await w(200); T = openThiefDrill.test; const pt = T.portals[0]; T.me.x = pt.a.x; T.me.y = pt.a.y; await w(200); o.portal = Math.hypot(T.me.x - pt.b.x, T.me.y - pt.b.y) < 3;
      await w(1500); o.portalStay = Math.hypot(T.me.x - pt.b.x, T.me.y - pt.b.y) < 3; close();
      // 🦹 強盜：選單、追人、被抓
      openRobberDrill(); await w(150); o.robMenu = /我當強盜/.test(txt()) && [...document.querySelectorAll('#modalCard button')].some(bb => /第 1 關/.test(bb.textContent) && !bb.classList.contains('alt')); close();
      openRobberDrill(1); await w(200); T = openRobberDrill.test; o.rbFlag = T.RB === true; const cop = T.cops[0], d0 = Math.hypot(cop.x - T.me.x, cop.y - T.me.y); await w(2600);
      o.chases = Math.hypot(cop.x - T.me.x, cop.y - T.me.y) < d0 - 20; cop.x = T.me.x + 8; cop.y = T.me.y; await w(300); o.robCaught = /追到/.test(txt()); await w(1200); o.robJail = jailLeft() > 0; close();
      // 🍩 甜甜圈
      openRobberDrill(3); await w(200); T = openRobberDrill.test; await w(1700); const dn = T.donuts[0]; T.me.x = dn.x; T.me.y = dn.y; await w(150); o.donut = T.stunT > 3;
      const cp = T.cops[0], cx0 = cp.x, cy0 = cp.y; await w(500); o.donutStops = cp.x === cx0 && cp.y === cy0; cp.x = T.me.x + 6; cp.y = T.me.y; await w(300); o.donutSafe = !/追到/.test(txt()); close();
      // 💰 背錢袋：一次兩袋、放到車上
      openRobberDrill(2); await w(200); T = openRobberDrill.test; T.cops.forEach(c => { c.x = 10; c.y = 10; }); const gs = T.gems;
      for (let k = 0; k < 3; k++) { T.me.x = gs[k].x; T.me.y = gs[k].y; await w(120); } o.carryCap = T.carried === 2 && !gs[2].got;
      T.me.x = T.exit ? T.exit.x : 300; T.me.y = T.exit ? T.exit.y : 120; await w(150); o.bank = T.banked === 2 && T.carried === 0 && !/成功/.test(txt()); close();
      // 過關
      cs.rlv = 0; openRobberDrill(1); await w(200); T = openRobberDrill.test; T.win(); await w(400); o.robWin = cs.rlv === 1 && /成功/.test(txt()); close();
      cs.dlv = 13; openThiefDrill(14); await w(200); T = openThiefDrill.test; T.win(); await w(400); o.win14 = cs.dlv === 14; close();
      // 存檔
      const s1 = JSON.parse(JSON.stringify(G)); s1.cop = Object.assign({}, s1.cop, { dlv: 14, rlv: 6 }); const n1 = normalizeSave(s1).cop; o.saveKeep = n1.dlv === 14 && n1.rlv === 6;
      const s2 = JSON.parse(JSON.stringify(G)); s2.cop = Object.assign({}, s2.cop, { dlv: 99, rlv: 99 }); const n2 = normalizeSave(s2).cop; o.saveCap = n2.dlv === 14 && n2.rlv === 6;
      const s3 = JSON.parse(JSON.stringify(G)); s3.cop = Object.assign({}, s3.cop, { rlv: 'x' }); o.saveBad = normalizeSave(s3).cop.rlv === undefined;
      // 警察局選單
      travelArrive('police', 0); await w(500); document.getElementById('modal').hidden = true; host.n = HOSTS.police; o.policeMenu = hostMenuEntries().some(e => /我當強盜/.test(e[0]));
    } catch (e) { o.err = String(e.stack).slice(0, 400); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
