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
      G.guide = 'done'; speak = () => true; $('#modal').hidden = true; delete G.festLog;
      openPhone(); await w(100); const app = [...document.querySelectorAll('#phoneWrap button, #phoneWrap .ph-app, #phoneWrap div')].find(b => b.textContent.trim() === '📖成長' || b.textContent.trim() === '📖 成長'); o.app = !!app || /成長/.test(document.getElementById('phoneWrap').textContent);
      festMark('🎄 聖誕節'); festMark('🎄 聖誕節'); festMark('🥣 冬至搓湯圓'); o.festOnce = G.festLog.length === 2;
      G.toothEv = { n: 2, d: today() }; G.spy = { n: 3, d: today() };
      openPhoneGrow(); await w(400); const t = document.getElementById('phoneWrap').textContent;
      o.sections = /一起玩的日子/.test(t) && /去過的地方/.test(t) && /獎盃和紀念品/.test(t) && /節日回憶/.test(t) && /聖誕節/.test(t) && /掉了 2 顆/.test(t) && /破案 3 次/.test(t) && /照片/.test(t);
      closePhone();
      quickPlay({ id: 'f:test', icon: '🏮', name: '測試節日', where: null, go: () => {} }); o.quick = true;
      G.festLog = [['x', 1]]; o.norm = !normalizeSave(JSON.parse(JSON.stringify(G))).festLog; delete G.festLog;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
