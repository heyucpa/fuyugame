// 🦘 動物園島（家長 12/26）：從家門口走得到園長面前（大馬路→小路→木橋→島上的路）；四個動物區走不進去；
// 點動物區：動物跳一下、說小知識（輪流換）；點園長打開對話框、可以點動物聽小祕密；不碰到其他島；存檔沒有多欄位
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try {
      G.guide = 'done'; $('#modal').hidden = true; window.showcase = () => null; const keys0 = Object.keys(G).sort().join();
      openIsland(); await w(1500); $('#modal').hidden = true; const m = isl.m, Z = ISL_ZOO, home = m.blds.find(x => x.id === 'home');
      const route = islFindPath(m, home.door[0], home.door[1] + 1, (x, y) => x === Z.keeper[0] + 1 && y === Z.keeper[1]);
      o.walkable = !!route && route.length > 10;
      o.bridge = m.bridge[Z.by0 + 4][Z.bx] === true;
      o.areasBlocked = ZOO_AREAS.every(A => m.block[A.y + 1][A.x + 1] && !islPass(m, A.x + 1, A.y + 1));
      o.noOverlap = !m.isletAt.some((row, y) => row.some((v, x) => v && Math.hypot((x - Z.cx) / Z.rx, (y - Z.cy) / Z.ry) <= 1)) && m.blds.every(bd => Math.hypot((bd.x - Z.cx) / Z.rx, (bd.y - Z.cy) / Z.ry) > 1.1);
      const A = ZOO_AREAS[0], hit = islFunAt({ x: A.x + 1, y: A.y + 1, fx: A.x + 1.5, fy: A.y + 1.5 }); o.tapArea = hit && hit.kind === 'zoo' && hit.id === A.id;
      let toasts = []; const t0 = window.toast; window.toast = x => toasts.push(x);
      zooTapArea(A.id); const f1 = zooTapArea.last; zooTapArea(A.id); const f2 = zooTapArea.last;
      o.fact = toasts.length === 2 && /：/.test(toasts[0]) && ZOO_ANIMALS[f1.k].facts.includes(f1.fact);
      o.factRotates = !(f1.k === f2.k && f1.fact === f2.fact);
      o.animalHops = zooSt.a.some(q => q.area === A.id && q.hop > 0); window.toast = t0;
      const kh = islFunAt({ x: Z.keeper[0], y: Z.keeper[1], fx: Z.keeper[0] + .5, fy: Z.keeper[1] + .3 }); o.tapKeeper = kh && kh.kind === 'zookeeper';
      islFun(kh); await w(100); o.keeperCard = !$('#modal').hidden && /袋鼠園長/.test($('#modalCard').textContent) && $('#modalCard').querySelectorAll('button.big').length >= 5;
      const pb = [...$('#modalCard').querySelectorAll('button')].find(x => /熊貓/.test(x.textContent)); pb.click(); await w(50); o.keeperFact = /熊貓|竹子|黑眼圈/.test($('#modalCard').textContent);
      $('#modal').hidden = true; isl.x = Z.keeper[0] + 1.5; isl.y = Z.keeper[1] + .5; isl.path = []; isl.cam.x = Z.cx; isl.cam.y = Z.cy; await w(300); const st0 = zooSt.a.map(q => q.x + ',' + q.y).join(); await w(4000);   /* 鏡頭看得到動物園時動物才會動（看不到就不算，省電） */ o.animalsMove = zooSt.a.map(q => q.x + ',' + q.y).join() !== st0;
      o.stayInside = zooSt.a.every(q => { const B = ZOO_AREAS.find(a => a.id === q.area); return q.x > B.x && q.x < B.x + B.w && q.y > B.y && q.y < B.y + B.h; });
      closeIsland(); o.saveSame = !Object.keys(G).some(k => /zoo/i.test(k) && !keys0.split(',').includes(k));   /* 動物園不加存檔欄位（打開地圖原本就會多 quest 之類的，不算） */
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
