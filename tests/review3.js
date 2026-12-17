const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    G.guide = 'done'; speak = () => true; window.KIND_TEST = 1; saveGame();
    // ⭐ 願望：不在清單裡的東西不會誤刪最後一個願望
    G.wish = ['c:pink_ribbon', 'f:' + FURNITURE[0].id]; const L0 = G.wish.slice(); try { wishBuy('c:not_here'); } catch (e) {} o.wishSafe = JSON.stringify(G.wish) === JSON.stringify(L0);
    // 🎀 已經有粉紅蝴蝶結：文字不會說加入願望
    const own = ownsClothes; ownsClothes = id => id === 'pink_ribbon' ? true : own(id); openTheater('bow'); openTheater.test.go('c1'); o.bowOwned = /已經有粉紅蝴蝶結/.test($('#modalCard').textContent + document.body.textContent); closeGameWindow(); $('#modal').hidden = true; ownsClothes = own;
    // 🧾 多找的錢：收下來不會多錢
    const b0 = G.bells; openTheater('honest'); openTheater.test.go('k1'); openTheater.test.go('k2'); o.keepNoMoney = G.bells === b0; closeGameWindow(); $('#modal').hidden = true;
    // 🧾 商店視窗還開著：等關掉才演
    delete G.honest; const rnd = Math.random, ot = openTheater; let shown = 0; openTheater = k => { shown++; }; Math.random = () => 0.01; evLastAt = -1e9;
    $('#modal').hidden = true; honestyMaybe(); Math.random = rnd; $('#modal').hidden = false; await w(1200); o.waitModal = shown === 0 && !(G.honest && G.honest.d === today());
    $('#modal').hidden = true; await w(3500); o.thenShow = shown === 1 && G.honest.d === today(); openTheater = ot;
    // 📞 自己按不接不會再打；沒聽到才會再打
    const fid = phoneFriends()[0].id; phoneRetry = null; phoneRing(fid); await w(100); phoneCallScreen.test.decline(); o.noRetry = !phoneRetry; closePhone();
    phoneRing(fid); await w(100); phoneCallScreen.test.timeout(); o.retry = !!phoneRetry; phoneRetry = null; closePhone();
    // 💬 正在選故事選項：先收起快速回覆和貼圖
    phPend[fid] = { m: '', r: [['好呀', '太好了', null], ['不要', '好吧', null]], sid: 'x' }; openPhoneThread(fid); await w(200); const pw = document.getElementById('phoneWrap');
    o.branchHide = !!pw.querySelector('.ph-opts') && !pw.querySelector('.ph-qr') && !pw.querySelector('.ph-stk');
    pw.querySelector('.ph-opts button').click(); await w(2500); o.branchBack = !!pw.querySelector('.ph-qr') && !!pw.querySelector('.ph-stk'); closePhone();
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
