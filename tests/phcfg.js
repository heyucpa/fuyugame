const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try {
      G.guide = 'done'; speak = () => true; $('#modal').hidden = true; delete G.phCfg;
      // 📷 自拍更遠
      openPhoneCamera(); await w(100); const C = openPhoneCamera.test; C.flip(); await w(100); o.zoomBtns = /最遠/.test(document.getElementById('phoneWrap').textContent) && /更遠/.test(document.getElementById('phoneWrap').textContent);
      C.S.zoom = 'xxfar'; { const c = document.createElement('canvas').getContext('2d'); drawSelfie(c, 300, 200, 1, C.S); o.drawFar = true; } closePhone();
      // 📞 來電設定
      openPhone(); await w(100); const few = [...document.querySelectorAll('#phoneWrap button')].find(b => b.textContent === '少'); o.cfgBtns = !!few; few.click(); await w(100); o.few = phCfg().calls === 'few';
      const q = [...document.querySelectorAll('#phoneWrap button')].find(b => /今天不想聊天/.test(b.textContent)); q.click(); await w(100); o.quiet = phQuiet() && /安靜日/.test(document.getElementById('phoneWrap').textContent); closePhone();
      // 安靜日：phoneTick 不會打來、不會傳訊息
      const ph = phoneState(), n0 = ph.n || 0, c0 = ph.c || 0; phoneNextAt = 1; for (let i = 0; i < 6; i++) { phoneNextAt = 1; phoneTick(); } o.noCalls = (ph.n || 0) === n0 && (ph.c || 0) === c0 && !document.querySelector('.ph-call');
      // 來電畫面的「今天先不要打來」
      delete phCfg().quiet; phoneRing(phoneFriends()[0].id); await w(300); const qd = [...document.querySelectorAll('button')].find(b => /今天先不要打來/.test(b.textContent)); o.ringBtn = !!qd; qd.click(); await w(300); o.ringQuiet = phQuiet() && !phoneRetry;
      closePhone(); $('#modal').hidden = true;
      G.phCfg = { calls: 'lots' }; o.norm = !normalizeSave(JSON.parse(JSON.stringify(G))).phCfg; G.phCfg = { calls: 'few' };
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
