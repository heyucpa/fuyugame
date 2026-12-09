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
      G.guide = 'done'; close(); const said = []; speak = (t) => { said.push(String(t)); return true; };
      G.picMode = false; picRefresh(); const btn = document.getElementById('btnPic'); o.btn = !!btn;
      document.getElementById('btnGames').click(); await w(100); o.offSilent = said.length === 0; close();
      btn.click(); await w(50); o.on = G.picMode === true && document.body.classList.contains('pic-mode') && btn.classList.contains('pic-on') && said.some(x => /看圖模式/.test(x));
      said.length = 0; await w(1900); document.getElementById('btnGames').click(); await w(100); o.readBtn = said.some(x => /遊戲/.test(x));
      said.length = 0; await w(1600); const tile = [...document.querySelectorAll('.qg-tile')][0]; const nm = tile.querySelector('b').textContent; close();
      openKiteGame(); await w(700); o.readHow = said.some(x => /風箏/.test(x)); close();
      said.length = 0; await w(1900); let fin = false; vevScene([{ text: '小可愛：「今天天氣好好！」', draw: () => {} }], () => { fin = true; }); await w(500); o.readStory = said.some(x => /天氣好好/.test(x));
      document.querySelectorAll('#vevScene').forEach(x => x.remove());
      said.length = 0; await w(1900); toast('🎉 拿到新衣服了！'); o.readToast = said.some(x => /新衣服/.test(x));
      saveGame(); const raw = JSON.parse(localStorage.getItem(SAVE_KEY)); o.saved = raw.picMode === true; o.bad = normalizeSave(Object.assign({}, raw, { picMode: 'x' })).picMode == null;
      btn.click(); o.off = !G.picMode && !document.body.classList.contains('pic-mode');
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
