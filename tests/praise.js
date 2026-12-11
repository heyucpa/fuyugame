const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; const v = document.getElementById('vevScene'); if (v) v.remove(); };
    try {
      G.guide = 'done'; close(); speak = () => true; delete G.praise; delete G.toothBox;
      const b0 = G.bells; openPraisePick(); await w(50);
      const btn = [...document.querySelectorAll('#modalCard button')].find(b => /拔牙很勇敢/.test(b.textContent)); o.menu = !!btn && document.querySelectorAll('#modalCard button').length >= 7; btn.click(); await w(200);
      o.scene = !!document.getElementById('vevScene') && /牙/.test(document.getElementById('vevScene').textContent);
      o.reward = G.bells >= b0 + PRAISE_BELLS && G.toothBox === 1 && G.praise.n === 1 && G.praise.tooth === 1 && !!FURN_BY_ID.tooth_box;
      close(); o.once = givePraise('tooth') === false && givePraise('hw') === true && G.praise.n === 2; close();
      G.praise.d = '2000-01-01'; o.nextDay = praiseState().got.length === 0 && G.praise.n === 2;
      G.praise = { d: 'x', got: [1], n: 1, tooth: 0 }; o.norm = !normalizeSave(JSON.parse(JSON.stringify(G))).praise;
      G.praise = { d: today(), got: ['tooth'], n: 3, tooth: 1 }; o.normOk = normalizeSave(JSON.parse(JSON.stringify(G))).praise.n === 3;
      close(); document.getElementById('btnPraise').click(); await w(150); o.topBtn = !!document.getElementById('pinPad') || /送鼓勵/.test(document.getElementById('modalCard').textContent); close(); document.querySelectorAll('.pin-wrap, #pinWrap').forEach(e => e.remove());
      // 爬樹姿勢：drawGirl 吃 climb 不出錯
      const c = document.createElement('canvas').getContext('2d'); drawGirl(c, { t: 0, back: true, climb: -1, outfit: currentOutfit(), hair: G.hair }); o.pose = girlBakeKey({ climb: 0 }) === '';
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
