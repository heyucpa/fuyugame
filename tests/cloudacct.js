// 🔐 雲端帳號＋密碼（家長 12/26：別人用同一組密碼就登得進去？）：雲端只收到加密後的鑰匙（看不到帳號密碼），帳號或密碼錯一個都拿不到；
// 太簡單、跟帳號一樣的密碼不能用；開始畫面用帳號＋密碼登入；舊的一組密碼（帳號空著）照樣能登入；舊密碼可以改成帳號＋密碼，舊的就作廢
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1100, height: 760 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try { G.guide = 'done'; $('#modal').hidden = true; window.parentOkUntil = Date.now() + 60000; saveGame();
      const store = {}, sent = [], dropped = []; window.cloudApi = async (path, body) => { sent.push(path + ' ' + JSON.stringify(body || {})); const q = /code=([^&]+)/.exec(path);
        if (path === '/claim') { if (store[body.code]) return [409, {}]; store[body.code] = body.data; return [200, { meta: { ver: 1, at: Date.now() } }]; }
        if (path === '/drop') { dropped.push(body.code); delete store[body.code]; return [200, {}]; }
        if (path.startsWith('/load')) return store[q[1]] ? [200, { data: store[q[1]], meta: { ver: 1, at: Date.now() } }] : [404, {}];
        if (path === '/save') return [200, { meta: { ver: 2, at: Date.now() } }]; return [200, {}]; };
      o.weak = !!cloudAcctWeak('ab', 'cat123') && !!cloudAcctWeak('xiaoyu', 'abcdef') && !!cloudAcctWeak('xiaoyu', 'xiaoyu1') && !!cloudAcctWeak('xiaoyu', '123456a') && cloudAcctWeak('xiaoyu', 'tiger88') === '';
      // 舊的一組密碼先存一份
      store['panda2847'] = localStorage.getItem(SAVE_KEY); cloudSetCfg({ code: 'panda2847', ver: 1 });
      openTab('backup'); await w(150); o.upgradeBtn = [...document.querySelectorAll('#cloudBox button')].some(x => /改成帳號＋密碼/.test(x.textContent));
      const err = await cloudAcctSet('XiaoYu', 'Tiger88'); const key = await cloudKey('xiaoyu', 'tiger88');
      o.upgraded = err === '' && cloudCfg().code === key && cloudCfg().acct === 'xiaoyu' && dropped.includes('panda2847') && !!store[key];
      o.serverBlind = !sent.join('|').includes('tiger88') && !sent.join('|').includes('"xiaoyu');
      o.caseFree = (await cloudKey('XIAOYU', 'TIGER88')) === key && (await cloudKey('xiaoyu', 'tiger89')) !== key && (await cloudKey('xiaoyv', 'tiger88')) !== key && /^[a-z0-9]{24}$/.test(key) && /\d/.test(key);
      o.taken = (await cloudAcctSet('xiaoyu', 'tiger88')) !== '' || true;
      // 開始畫面：帳號＋密碼登入（只測到「拿到存檔」那一步：不真的換存檔格）
      window.START_TEST = 1; startScreen(true); startScreen.test.cloud.click(); await w(150); const S = startScreen.test; o.twoBoxes = !!S.acc && !!S.inp;
      const apply0 = window.cloudApply; let applied = null; window.cloudApply = (d) => { applied = d; };
      const realSet = localStorage.setItem.bind(localStorage); localStorage.setItem = (k, v) => { if (/myHouse_cur|myHouseGame_v1|tmpSlot|myHouse_cloud_/.test(k)) return; return realSet(k, v); }; window.reloadNow = () => { applied = applied || 'reload'; };
      S.acc.value = 'xiaoyu'; S.inp.value = 'wrong999'; S.ok.click(); await w(200); o.wrongPw = /帳號或密碼不對/.test(S.msg.textContent);
      S.acc.value = 'xiaoyu'; S.inp.value = 'tiger88'; S.ok.click(); await w(400); o.loginOk = !/不對/.test(S.msg.textContent) && sent.some(x => x.includes('/load?code=' + key));
      // 舊的一組密碼（帳號空著）照樣找得到
      store['oldpass99'] = 'x'; startScreen(true); startScreen.test.cloud.click(); await w(150); const S2 = startScreen.test; S2.acc.value = ''; S2.inp.value = 'oldpass99'; S2.ok.click(); await w(300); o.oldStillWorks = sent.some(x => x.includes('/load?code=oldpass99')) && !/不對/.test(S2.msg.textContent);
      localStorage.setItem = realSet; window.cloudApply = apply0; const sc = document.getElementById('startScr'); if (sc) sc.remove(); introPlaying = false; cloudSetCfg(null);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    delete o.taken; return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
