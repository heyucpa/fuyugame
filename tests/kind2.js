const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    G.guide = 'done'; speak = () => true; G.badges = {}; delete G.title; titleCheck(); saveGame();
    const K = ['sorry', 'share', 'wait', 'comfort', 'thanks', 'promise'];
    o.menu = (() => { openTheaterMenu(); const t = $('#modalCard').textContent; $('#modal').hidden = true; return ['打破的花瓶', '最後一塊餅乾', '排隊買冰淇淋', '跌倒的朋友', '奶奶送的禮物', '收玩具的約定'].every(x => t.includes(x)); })();
    o.badPaths = true; o.good = true; o.noMoney = true;
    for (const k of K) { const b0 = G.bells; openTheater(k); const T = openTheater.test; await w(150);
      ['a1', 'b1'].forEach(id => { T.go(id); if (G.badges[k]) o.badPaths = false; }); T.go('s'); T.go('c1'); await w(200);
      if (!G.badges[k]) o.good = false; if (G.bells !== b0) o.noMoney = false; closeGameWindow(); $('#modal').hidden = true; document.querySelectorAll('#showcase').forEach(x => x.remove()); }
    const n = titleCheck(); o.titles = K.every(k => n.includes(k) && G.title.got[k]); titleQ = [];
    o.treasure = K.every(k => treasureList().some(x => x.got && x.nm === KIND_BADGES[k][1]));
    o.pickNew = ['sorry', 'share', 'wait', 'comfort', 'thanks', 'promise', 'bow', 'puzzle'].includes(theaterPick());
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = K.every(k => N.badges[k] && N.title.got[k]);
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
