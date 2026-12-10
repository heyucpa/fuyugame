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
      G.guide = 'done'; close(); let got = null; const real = downloadText; downloadText = (t, n) => { got = [t, n]; };
      openTab('backup'); await w(50); const first = document.querySelector('#tabBody button.big'); o.top = /存到電腦／iPad 的資料夾/.test(first.textContent) && /最安全/.test(document.getElementById('tabBody').textContent);
      first.click(); await w(50); o.saved = got && /我的小屋備份-/.test(got[1]) && got[0].length > 100 && lastBackupAt() > Date.now() - 5000;
      o.warnNote = /清掉 Cookie、網站資料的時候會一起不見/.test(document.getElementById('tabBody').textContent);
      downloadText = real; openTab('inv');
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
