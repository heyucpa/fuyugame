// 國外的朋友：服務處寄包裹（錢不夠寄不了、寄出動畫、過一陣子回寄特產）、邀請國外朋友來玩（跟著走、到新地方說話、時間到回國給獎勵）、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.fguest; delete G.parcel;
      const next = async n => { for (let i = 0; i < n; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); } };
      o.list = FOREIGN.length >= 10 && FOREIGN.some(f => /企鵝/.test(f.name));
      travelArrive('service', 0); await w(600); $('#modal').hidden = true; openServiceDesk(); await w(150);
      const bs = [...document.querySelectorAll('#modalCard button')]; o.deskBtns = bs.some(b => /寄包裹/.test(b.textContent)) && bs.some(b => /國外的朋友/.test(b.textContent));
      G.bells = 30; bs.find(b => /寄包裹/.test(b.textContent)).click(); await w(100); [...document.querySelectorAll('#modalCard button')].find(b => /企鵝/.test(b.textContent)).click(); await w(100);
      [...document.querySelectorAll('#modalCard button')].find(b => /小熊/.test(b.textContent)).click(); o.noMoney = !G.parcel && G.bells === 30;
      G.bells = 1000; [...document.querySelectorAll('#modalCard button')].find(b => /小熊/.test(b.textContent)).click(); await w(300);
      o.sent = !!G.parcel && G.parcel.id === 'f_peng' && G.bells === 750 && !!document.getElementById('vevScene'); await next(3);
      foreignTick(); o.notYet = !document.getElementById('vevScene');
      G.parcel.at = 0; foreignTick(); await w(200); o.backScene = !!document.getElementById('vevScene'); const b1 = G.bells; await next(2); o.back = !G.parcel && G.bells === b1 + 300;
      $('#modal').hidden = true; openServiceDesk(); await w(100); [...document.querySelectorAll('#modalCard button')].find(b => /國外的朋友/.test(b.textContent)).click(); await w(100);
      [...document.querySelectorAll('#modalCard button')].find(b => /猴子/.test(b.textContent)).click(); await w(300); await next(3);
      o.guest = !!G.fguest && G.fguest.id === 'f_monk' && G.fguest.until > Date.now() + 10 * 60000;
      homeArrive(); await w(1500); $('#modal').hidden = true; await w(500); o.follow = !!fgA && fgA.room === roomKey() && petDrawEntries().length >= 2;
      travelArrive('park', 0); await w(2200); $('#modal').hidden = true; o.visited = G.fguest.v.includes('park') && /公園/.test(fgSayText);
      travelArrive('amusement', 0); await w(600); $('#modal').hidden = true; o.two = G.fguest.v.length === 2;
      const bad = JSON.parse(JSON.stringify(G)); bad.fguest = { id: 'x' }; bad.parcel = 5; bad.fpals = { f_peng: 2, evil: 'x' }; const nb = normalizeSave(bad);
      o.saveClean = !nb.fguest && !nb.parcel && nb.fpals.f_peng === 2 && !('evil' in nb.fpals); o.saveKeep = normalizeSave(JSON.parse(JSON.stringify(G))).fguest.v.length === 2;
      G.fguest.until = 0; const b2 = G.bells; foreignTick(); await w(200); o.byeScene = !!document.getElementById('vevScene'); await next(2); o.bye = !G.fguest && G.bells === b2 + 400 && !fgA;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
