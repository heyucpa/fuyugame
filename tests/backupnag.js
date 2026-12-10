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
      G.guide = 'done'; close(); window.BACKUP_NAG_TEST = true; G.openGift = G.openGift || 1; introPlaying = false; document.querySelectorAll('#intro,.intro').forEach(x => x.remove());
      localStorage.removeItem(BACKUP_NAG_KEY() + ':t'); lsSet(backupKey(), String(Date.now() - 2 * 864e5)); maybeBackupNag(); await w(50);
      o.notYet = document.getElementById('modal').hidden;
      lsSet(backupKey(), String(Date.now() - 8 * 864e5)); maybeBackupNag(); await w(50);
      o.asks = !document.getElementById('modal').hidden && /該備份囉/.test(document.getElementById('modalCard').textContent) && /一個禮拜只會問一次/.test(document.getElementById('modalCard').textContent);
      [...document.querySelectorAll('#modalCard button')].find(b => /之後再說/.test(b.textContent)).click(); await w(50);
      maybeBackupNag(); await w(50); o.weekly = document.getElementById('modal').hidden;
      o.noDot = !backupDue();
      openParentReport(); await w(50); o.report = /上次備份是 8 天前，該備份囉/.test(document.getElementById('modalCard').textContent); close();
      window.BACKUP_NAG_TEST = false;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
