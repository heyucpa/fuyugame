const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent) && !b.disabled);
    G.guide = 'done'; speak = () => true; window.KIND_TEST = 1; G.bells = 100; bankState().sav = 0; saveGame();
    const def = FURNITURE.find(d => d.price >= 1500 && d.price <= 4000), k = 'f:' + def.id;
    // ⭐ 願望
    document.querySelector('[data-tab="shop"]').click(); await w(200); o.star = !!document.querySelector('#tabBody .wish-star');
    wishToggle(k); o.added = wishList().includes(k); document.querySelector('[data-tab="shop"]').click(); await w(200); o.section = /我的願望/.test($('#tabBody').textContent) && new RegExp(`還差 ${fmt(def.price - 100)} 元`).test($('#tabBody').textContent);
    G.bells = 50; bankState().sav = def.price; wishCheck(); o.canBuy = (G.wishOk || []).includes(k);
    const inv0 = G.inv[def.id] || 0; o.bought = wishBuy(k) && (G.inv[def.id] || 0) === inv0 + 1 && !wishList().includes(k) && G.bells + bankState().sav === 50;
    // 🎭 蝴蝶結
    G.bells = 0; o.petBtn = !!document.getElementById('btnTheater');
    openTheater('bow'); await w(200); let T = openTheater.test; T.go('a1'); T.go('a2'); T.go('a3'); o.noPenalty = G.bells === 0 && /再選一次/.test(document.querySelector('#modalCard').textContent);
    T.go('s'); T.go('c1'); o.wishBow = wishList().includes('c:pink_ribbon');
    T.go('s'); T.go('b1'); await w(200); o.bowBadge = !!G.badges.bow && G.bells === 50; closeGameWindow(); await w(1200); $('#modal').hidden = true;
    openTheater('bow'); openTheater.test.go('b1'); o.onceOnly = G.bells === 50; closeGameWindow();
    // 🧩 拼圖
    openTheater('puzzle'); T = openTheater.test; T.go('a1'); T.go('s'); T.go('b1'); T.go('s'); T.go('c1'); o.helpBadge = !!G.badges.help; closeGameWindow();
    // 🧾 誠實
    const b0 = G.bells; openTheater('honest'); T = openTheater.test; o.extra10 = G.bells === b0 + 10; T.go('k1'); T.go('k2'); T.go('r'); o.honest = G.bells === b0 + 50 && !!G.badges.honest; closeGameWindow();
    const b1 = G.bells; openTheater('honest'); openTheater.test.go('r'); o.honestAgain = G.bells === b1; closeGameWindow();
    // 🔤 看注音找字
    openHanziGame(); await w(200); btn(/看注音找字/).click(); await w(300); o.zy = !!document.querySelector('.zy-big') && /[ㄅ-ㄩ]/.test(document.querySelector('.zy-big').textContent);
    btn(/💡 提示/).click(); o.hint = [...document.querySelectorAll('.zy-card')].filter(x => x.disabled).length === 2;
    const n0 = playPick.test.n(); btn(/跳過/).click(); await w(100); o.skip = playPick.test.n() === n0 + 1;
    playPick.test.answer(); await w(100); o.learned = Object.keys(G.hanzi || {}).length >= 1; closeGameWindow();
    // 🎁 寶物盒
    document.querySelector('[data-tab="inv"]').click(); await w(200); o.treasure = /寶物盒（3 \//.test($('#tabBody').textContent) && /誠實徽章/.test($('#tabBody').textContent);
    document.querySelector('[data-tab="earn"]').click(); await w(200); o.earnBtn = /國字小練習/.test($('#tabBody').textContent);
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.badges.honest && N.badges.bow && N.badges.help && N.wish.includes('c:pink_ribbon');
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { wish: ['x', 'f:ok_id', 5], badges: { honest: 9, hack: 'y' }, theater: 'z' })); o.badSave = bad.wish.length === 1 && !bad.badges.honest && !bad.badges.hack && bad.theater == null;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
