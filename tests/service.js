// 服務處＋居民吵架：小島上有服務處、居民吵架（生氣的臉、說話）、點他們問要不要檢舉、服務處選對原因才處理、和好給錢、存檔檢查
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; };
    try {
      G.guide = 'done'; $('#modal').hidden = true; delete G.quarrel;
      o.place = !!PLACES.service && !!HOSTS.service && ISL_BLD.some(b => b.id === 'service') && placeKind('service') === 'help';
      const c1 = document.createElement('canvas'); c1.width = c1.height = 80; const c2 = c1.cloneNode(); [[c1, { angry: true }], [c2, {}]].forEach(([c, lk]) => { const g = c.getContext('2d'); g.translate(40, 70); g.scale(2, 2); drawCreature(g, NEIGHBORS[0], lk); }); o.angryFace = c1.toDataURL() !== c2.toDataURL(); const c3 = c1.cloneNode(); { const g = c3.getContext('2d'); g.translate(40, 70); g.scale(2, 2); drawCreature(g, NEIGHBORS[0], { angry: true, happy: true }); } o.happyAfter = c3.toDataURL() !== c1.toDataURL(); o.noSmileSrc = /angry: true, fx: 0/.test(String(quarrelAsk)) && /angry: true \}\); vevNb\(g, B/.test(String(serviceResolve));
      openIsland(); await w(1200); o.start = islQuarrelStart() === true && islQuarrel.a.doing === 'quarrel' && islQuarrel.b.doing === 'quarrel';
      await w(3200); o.arguing = !!(islQuarrel.a.say || islQuarrel.b.say);
      quarrelAsk(); await w(100); o.ask = /在吵架/.test(document.getElementById('modalCard').textContent);
      const A = islQuarrel.a.n.id, t0 = islQuarrel.t; quarrelAsk.test.report(); await w(2500); o.reported = !!G.quarrel && G.quarrel.a === A && G.quarrel.t === t0;
      $('#modal').hidden = true; travelArrive('service', 0); await w(600); $('#modal').hidden = true; o.menu = hostMenuEntries().some(e => /檢舉/.test(e[0]));
      openServiceDesk(); await w(100); [...document.querySelectorAll('#modalCard button')].find(b => /檢舉/.test(b.textContent)).click(); await w(100);
      serviceReport.test.wrong(); o.wrongKeeps = !!G.quarrel && /好像不是/.test(document.querySelector('.game-card').textContent);
      const b0 = G.bells, f0 = G.friends[A] || 0; serviceReport.test.answer(); await w(300); for (let i = 0; i < 6; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(200); }
      await w(300); o.resolved = !G.quarrel && G.bells > b0 && (G.friends[A] || 0) === f0 + 1;
      const bad = JSON.parse(JSON.stringify(G)); bad.quarrel = { a: 'x', b: 5, t: 1, d: 'd' }; o.saveClean = !('quarrel' in normalizeSave(bad)); bad.quarrel = { a: 'x', b: 'y', t: 2, d: '2026-1-1', z: 1 }; o.saveKeep = JSON.stringify(normalizeSave(bad).quarrel) === JSON.stringify({ a: 'x', b: 'y', t: 2, d: '2026-1-1' });
      homeArrive(); await w(300);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
