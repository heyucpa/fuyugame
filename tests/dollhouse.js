// 娃娃屋：上面有「整棟」按鈕、每間房間一層（買的房子不放）、家具和掛飾畫得出來、各種屋頂造型、點一層走進那間房間、出門的時候不能走進去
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
      G.guide = 'done'; $('#modal').hidden = true;
      const fl = FURNITURE.filter(f => f.layer !== 'wall' && !f.season).slice(0, 10), wl = FURNITURE.filter(f => f.layer === 'wall').slice(0, 3);
      const mk = (name, est) => ({ name, w: 6, d: 6, wall: 'wp_pink', floor: 'fl_check', items: fl.slice(0, 4).map((f, j) => ({ uid: 800 + j, id: f.id, x: j + 1, y: j, rot: 0 })), wallItems: wl.map((f, j) => ({ uid: 850 + j, id: f.id, side: j % 2 ? 'R' : 'L', pos: j + 1 })), ...(est ? { est: 'cabin' } : {}) });
      G.rooms = [mk('客廳'), mk('臥室'), mk('小木屋', true), mk('遊戲室')]; G.cur = 0; G.away = null; commit(); await w(100);
      o.tab = [...document.querySelectorAll('.rooms button')].some(b => /整棟/.test(b.textContent));
      [...document.querySelectorAll('.rooms button')].find(b => /整棟/.test(b.textContent)).click(); await w(300);
      const T = openDollhouse.test; o.open = !$('#modal').hidden && /娃娃屋/.test(document.querySelector('#modalCard h2').textContent);
      o.floors = T.hits.length === 3 && !T.hits.some(h => G.rooms[h.i].est);
      o.styles = ['cottage', 'mushroom', 'castle', 'tree', 'log'].every(st => { try { G.home = Object.assign({}, G.home || {}, { style: st }); const c = document.createElement('canvas'); c.width = 360; c.height = 500; drawDollhouse(c.getContext('2d'), 360, 500, 0, {}); return true; } catch (e) { return false; } });
      const cv = document.querySelector('#modalCard canvas'), r = cv.getBoundingClientRect(), h = T.hits.find(z => z.i === 3), y = r.top + (h.y0 + 30) * r.height / T.H;
      cv.dispatchEvent(new MouseEvent('click', { clientX: r.left + r.width / 2, clientY: y, bubbles: true })); await w(400);
      o.enter = G.cur === 3 && $('#modal').hidden;
      // 右下角的大按鈕、大家走來走去、爬樓梯
      o.fab = !!document.getElementById('btnDoll') && !document.getElementById('btnDoll').hidden && document.getElementById('btnDoll').getBoundingClientRect().width > 0;
      document.getElementById('btnDoll').click(); await w(300); const A = openDollhouse.test.act.A; o.actors = A[0].who === 'kid' && !A.some(a => a.who === 'sis') && A.every(a => ['kid', 'pet'].includes(a.who));
      const x0 = A[0].x; A[0].tx = A[0].x > .5 ? .2 : .8; await w(900); o.walk = Math.abs(A[0].x - x0) > .02;
      A[0].f = 0; A[0].goStairs = 1; A[0].x = .5; A[0].tx = .74; await w(4200); o.climb = A[0].f === 1 || (A[0].climb && A[0].climb.to === 1);
      $('#modal').hidden = true;
            // 出門的時候
      travelArrive('uncle', 0); await w(100); $('#modal').hidden = true; openDollhouse(); await w(200); const cur0 = G.cur; openDollhouse.test.pick(1); await w(100); o.awayNo = G.cur === cur0 && G.away && G.away.place === 'uncle'; $('#modal').hidden = true;
      o.noTabAway = ![...document.querySelectorAll('.rooms button')].some(b => /整棟/.test(b.textContent));
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
