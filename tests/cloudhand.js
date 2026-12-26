// 👇 雲端帳號密碼的小手教學（家長 12/26）：開始畫面先指帳號 → 打了帳號指密碼 → 打了密碼指「開始玩」；帳號空著直接打密碼也跳到按鈕；畫面關掉小手就不見；家裡的設定也有
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1100, height: 760 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), fire = i => i.dispatchEvent(new Event('input'));
    try { G.guide = 'done'; $('#modal').hidden = true; window.START_TEST = 1; startScreen(true); startScreen.test.cloud.click(); await w(400);
      const S = startScreen.test, H = S.hand; o.atAcct = H.dataset.at === 'acct' && !H.hidden;
      S.acc.value = 'xiaoyu'; fire(S.acc); await w(50); o.atPw = H.dataset.at === 'pw';
      S.inp.value = 'tiger88'; fire(S.inp); await w(50); o.atBtn = H.dataset.at === 'btn';
      const hr = H.getBoundingClientRect(), br = S.ok.getBoundingClientRect(); o.nearBtn = Math.abs(hr.bottom - br.top) < 60 && hr.left > br.left - 30 && hr.left < br.right;
      S.acc.value = ''; S.inp.value = ''; fire(S.acc); await w(50); S.inp.value = 'oldpass99'; fire(S.inp); await w(50); o.oldToBtn = H.dataset.at === 'btn';
      document.getElementById('startScr').remove(); introPlaying = false; await w(400); o.gone = !H.isConnected && !document.querySelector('.cloud-hand');
      window.parentOkUntil = Date.now() + 60000; cloudSetCfg(null); openTab('backup'); await w(400); o.homeHand = !!document.querySelector('.cloud-hand');
      openTab('inv'); await w(400); o.homeGone = !document.querySelector('.cloud-hand');
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
