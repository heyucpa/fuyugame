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
      G.guide = 'done'; close(); localStorage.removeItem('myHouse_inviteOn');
      const inv = { v: 1 }; localStorage.setItem(INVITE_KEY, JSON.stringify([]));
      o.flagOff = INVITE_ON === false && loadInvites().length === 0;
      openTravelMenu(); await w(50); const tx = document.getElementById('modalCard'); const row = tx.querySelector('.invite-row');
      o.menuHidden = row && row.hidden && ![...tx.querySelectorAll('button')].some(b => /的家/.test(b.textContent) && /邀請卡/.test(b.textContent));
      o.guestbookStays = /訪客簿/.test(tx.textContent); close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
