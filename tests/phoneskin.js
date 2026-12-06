// 手機殼：商店有手機殼、買了自動換上、錢不夠買不到、手機裡可以換回、按鈕和手機外框跟著變、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.phoneSkins; delete G.phoneSkin;
      shopKind = 'phone'; openTab('shop'); await w(200); o.shop = [...document.querySelectorAll('.card')].filter(c => /草莓|兔兔耳朵|星空/.test(c.textContent)).length === 3;
      G.bells = 10; o.poor = buyPhoneSkin('star') === false && !(G.phoneSkins || []).includes('star');
      G.bells = 100000; const b0 = G.bells; o.buy = buyPhoneSkin('bunny') === true && G.phoneSkin === 'bunny' && G.bells === b0 - 8000 && phoneSkin().id === 'bunny';
      document.querySelectorAll('#showcase').forEach(e => e.remove()); SC_QUEUE.length = 0; $('#modal').hidden = true;
      o.btn = !!document.querySelector('#btnPhone canvas.ph-btn-c');
      openPhone(); await w(100); o.frame = /255, 244, 248|#fff4f8/i.test(document.querySelector('.phone-frame').style.background); closePhone();
      openPhoneSkins(); await w(100); const bs = [...document.querySelectorAll('#phoneWrap .phone-body button')]; o.app = bs.some(b => /基本黑/.test(b.textContent)) && bs.some(b => /兔兔/.test(b.textContent)) && !bs.some(b => /星空/.test(b.textContent));
      bs.find(b => /基本黑/.test(b.textContent)).click(); o.switchBack = G.phoneSkin === 'basic' && G.bells === b0 - 8000; closePhone();
      const bad = JSON.parse(JSON.stringify(G)); bad.phoneSkins = ['bunny', 'evil', 5, 'bunny']; bad.phoneSkin = 'star'; const nn = normalizeSave(bad); o.saveClean = JSON.stringify(nn.phoneSkins) === '["bunny"]' && !('phoneSkin' in nn);
      bad.phoneSkin = 'bunny'; o.saveKeep = normalizeSave(bad).phoneSkin === 'bunny';
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
