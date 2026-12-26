// ☁️ 家長在家設定雲端密碼（家長 12/26：流程太複雜）：還沒設定時只有「輸入框＋設定好了」，看不到網址欄（收在更多設定裡）；
// 太簡單的密碼會提醒；設好以後只看到 ●●●、最後存到幾點、現在存一次，其他按鈕收在「更多設定」（預設收起來）
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), vis = e => !!(e && e.offsetParent) && !e.closest('details:not([open])');
    try {
      G.guide = 'done'; $('#modal').hidden = true; window.parentOkUntil = Date.now() + 60000; cloudSetCfg(null);
      const claimed = []; window.cloudApi = async (path, body) => { if (path === '/claim') { claimed.push(body.code); return [200, { meta: { ver: 1, at: Date.now() } }]; } if (path === '/save') return [200, { meta: { ver: 2, at: Date.now() } }]; return [200, {}]; };
      openTab('backup'); await w(200); const box = document.getElementById('cloudBox'), T = cloudSection.test;
      o.oneStep = vis(T.F.acct) && vis(T.F.pw) && vis(T.go) && ![...box.querySelectorAll('input')].some(i => /網址/.test(i.placeholder) && vis(i));
      o.masked = getComputedStyle(T.F.pw).getPropertyValue('-webkit-text-security') === 'disc';
      T.F.acct.value = 'xiaoyu'; T.F.pw.value = 'abc'; T.F.pw.oninput(); o.weakWarn = /⚠️/.test(T.msg.textContent);
      T.go.click(); await w(200); o.weakBlocked = !cloudOn() && claimed.length === 0;
      T.F.pw.value = 'panda2847'; T.F.pw.oninput(); o.okMsg = /可以用/.test(T.msg.textContent); T.go.click(); await w(400);
      const key = await cloudKey('xiaoyu', 'panda2847'); o.claimed = claimed[0] === key && cloudOn() && cloudCfg().code === key && cloudCfg().acct === 'xiaoyu';   /* 12/26 改成帳號＋密碼：雲端只收到加密後的鑰匙 */
      const t2 = box.textContent; o.setView = /●●●●/.test(t2) && !/panda2847/.test(t2) && /xiaoyu/.test(t2) && /雲端最後存到/.test(t2) && [...box.querySelectorAll('button')].some(x => /現在存一次/.test(x.textContent) && vis(x));
      o.moreClosed = !!box.querySelector('details.cloud-more') && !box.querySelector('details.cloud-more').open && !vis([...box.querySelectorAll('button')].find(x => /不要同步/.test(x.textContent)));
      cloudSetCfg(null);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
