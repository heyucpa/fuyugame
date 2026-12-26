// 🏅 戴上稱號的小功能（家長 12/26）：主人會叫稱號（動物園小幫手 → 園長說小幫手來了）；稱號牌顏色跟著分類；大地圖走路會冒小圖案；沒戴就沒有；不給錢
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try { G.guide = 'done'; $('#modal').hidden = true; window.showcase = () => null; const S = titleState(); const b0 = G.bells;
      S.got.zoohelp = '2026-12-26'; S.on = 'zoohelp'; updatePetCard();
      o.zooGreet = titleGreet('zookeeper') === '小幫手來了！動物們都在等你喔！' && /動物園小幫手/.test(titleGreet('police'));
      S.on = 'newbie'; o.newbieQuiet = titleGreet('police') === ''; S.on = 'zoohelp'; updatePetCard();
      const L = $('#kidStageLbl'); o.badgeColor = L.style.background !== '' && /box-shadow|0px 0px 0px 2px/.test(L.getAttribute('style') || '') && L.classList.contains('pc-title-glow');
      const walk = async () => { for (let k = 0; k < 30 && isl; k++) { isl.x += k % 20 < 10 ? .08 : -.08; await w(100); } };   /* 直接讓小可愛走動（方向鍵可能剛好被東西擋住） */
      openIsland(); await w(1200); $('#modal').hidden = true; await walk();
      const Tn = titleOn(); o.trail = !!Tn && isl.fx.some(f => f.k === 'trail' && f.emoji === TITLE_TRAIL[Tn.c]);   /* 開地圖可能自動戴上新拿到的稱號：比對現在戴的 */
      S.on = null; updatePetCard(); isl.fx.length = 0; await walk();
      o.noTitleNoTrail = !isl.fx.some(f => f.k === 'trail') && titleGreet('zookeeper') === '' && L.style.background === '';
      closeIsland(); await w(300); S.on = 'zoohelp'; updatePetCard();
      const b1 = G.bells; hostIslTalk.forceTitle = true; const q = { host: 'police', n: HOSTS.police, place: 'police' }; G.hostAff = Object.assign({}, G.hostAff, { police: 40 }); hostIslTalk(q); await w(50); o.hostCalls = /動物園小幫手/.test($('#modalCard').textContent); hostIslTalk.forceTitle = false; $('#modal').hidden = true;
      o.noMoney = G.bells === b1;   /* 跟主人打招呼、戴稱號都不給錢（走路撿到地上的錢不算） */
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
