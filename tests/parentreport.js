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
      G.guide = 'done'; close(); localStorage.removeItem(PLAY_LOG_KEY); playLogMem = null;
      for (let i = 0; i < 125; i++) playLogTick(Date.now(), true);
      o.counted = playLogDay().s === 125;
      openKiteGame(); await w(50); close(); openKiteGame(); await w(50); close();
      o.gameLogged = Object.keys(playLogDay().g).some(k => /風箏/.test(k) && playLogDay().g[k] === 2);
      { const d = new Date(); d.setDate(d.getDate() - 2); const k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; playLogAll()[k] = { s: 1800, g: {}, e0: 0, e: 0 }; }
      playLogAll()['bad'] = 5; playLogSave(); playLogMem = null; o.cleaned = !('bad' in playLogAll()) && playLogDay().s === 125;
      for (let i = 0; i < 20; i++) { const d = new Date(2020, 0, 1 + i); playLogDay(`${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`); } o.keep14 = Object.keys(playLogAll()).length <= 14;
      localStorage.removeItem(PLAY_LOG_KEY); playLogMem = null; for (let i = 0; i < 125; i++) playLogTick(Date.now(), true); { const d = new Date(); d.setDate(d.getDate() - 2); const k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; playLogAll()[k] = { s: 1800, g: {}, e0: 0, e: 0 }; }
      openKiteGame(); await w(50); close();
      openParentReport(); await w(50); const tx = document.getElementById('modalCard').textContent;
      o.report = /家長小報告/.test(tx) && /2 分鐘/.test(tx) && /風箏/.test(tx) && document.querySelectorAll('.pr-col').length === 7 && [...document.querySelectorAll('.pr-n')].some(n => n.textContent === '30');
      o.settingsBtn = /家長小報告/.test(openParentReport.toString()) && true;
      const before = playLogDay().s; resting = true; playLogTick(Date.now(), true); resting = false; o.noCountResting = playLogDay().s === before;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
