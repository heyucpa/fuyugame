// 小島大地圖：地圖按鈕、每個地方有名字、放大縮小、我在哪裡、點地方→走過去（腳印導航、走到門口進去）或直接到、別的島坐船、自己點別處取消導航、手機地圖 App 打開大地圖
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
      G.guide = 'done'; G.introBig = 1; $('#modal').hidden = true;
      openIsland(); await w(500); $('#modal').hidden = true;
      o.btn = [...document.querySelectorAll('.island-btn')].some(b => /地圖/.test(b.textContent) && b.classList.contains('isl-bigmap'));
      document.querySelector('.isl-bigmap').click(); await w(300);
      const T = islMapOpen.test; o.open = !$('#modal').hidden && !!document.querySelector('#modalCard canvas') && /小島地圖/.test(document.querySelector('#modalCard h2').textContent);
      o.names = T.named.every(b => { const [ic, nm] = islPlaceLabel(b); return ic && nm && !/^[a-z_0-9]+$/.test(nm); });
      const k0 = T.K; T.zoom(1); await w(50); const k1 = T.K; T.zoom(-2); await w(50); o.zoom = k1 > k0 && T.K < k0;
      o.me = !!T.me.style.left && parseFloat(T.me.style.left) > 0;
      // 走過去
      const lib = T.named.find(b => b.id === 'library'); T.pick(lib); await w(100); o.panel = /圖書館/.test(document.getElementById('modalCard').textContent) && [...document.querySelectorAll('#modalCard button')].some(b => /走過去/.test(b.textContent)); o.overlay = !T.panel.hidden && T.panel.getBoundingClientRect().bottom <= document.querySelector('#modalCard').getBoundingClientRect().bottom + 2 && Array.isArray(T.selPath) && T.selPath.length > 0;
      o.estateName = T.named.filter(b => /^estate_/.test(b.id)).every(b => !/我買的房子/.test(islPlaceLabel(b)[1]));
      T.pick(T.named.find(b => b.id === 'hospital')); await w(50); o.farPick = !T.panel.hidden; T.pick(lib); await w(50);
      [...document.querySelectorAll('#modalCard button')].find(b => /走過去/.test(b.textContent)).click(); await w(200);
      o.nav = $('#modal').hidden && isl.nav && isl.nav.id === 'library' && isl.path.length > 0 && isl.pending && isl.pending.id === 'library';
      let arrived = false; for (let i = 0; i < 80 && !arrived; i++) { await w(250); arrived = G.away && G.away.place === 'library'; } o.arrived = arrived;
      // 直接到
      openIsland(); await w(500); $('#modal').hidden = true; islMapOpen(); await w(100); islMapOpen.test.pick(islMapOpen.test.named.find(b => b.id === 'police')); await w(50);
      [...document.querySelectorAll('#modalCard button')].find(b => /直接到/.test(b.textContent)).click(); await w(600); o.direct = G.away && G.away.place === 'police';
      // 別的島：坐船
      openIsland(); await w(500); $('#modal').hidden = true; const hos = isl.m.blds.find(b => b.id === 'hospital'); const r = islNavGo(hos); o.boat = r === true;
      // 自己點別的地方：取消導航
      openIsland(); await w(400); $('#modal').hidden = true; islNavGo(isl.m.blds.find(b => b.id === 'school')); const had = !!isl.nav; const cv = isl.cv, rc = cv.getBoundingClientRect(); try { islTap({ clientX: rc.left + rc.width / 2, clientY: rc.top + rc.height / 2 + 40, preventDefault() {} }); } catch (e) {} o.cancel = had && !isl.nav;
      // 手機地圖 App
      $('#modal').hidden = true; openPhone(); await w(100); const app = [...document.querySelectorAll('#phoneWrap button, #phoneWrap .ph-app, #phoneWrap div')].find(b => b.textContent.trim() === '🗺️地圖' || b.textContent.trim() === '地圖'); if (app) app.click(); await w(800); o.phoneApp = !!app && !$('#modal').hidden && /小島地圖/.test(document.querySelector('#modalCard h2').textContent);
      $('#modal').hidden = true;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
