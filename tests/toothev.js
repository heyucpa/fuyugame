const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const shots = [];
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; const v = document.getElementById('vevScene'); if (v) v.remove(); };
    const pages = async () => { for (let i = 0; i < 12 && document.getElementById('vevScene'); i++) { await w(250); const st = document.querySelector('#vevScene .vev-stage'); if (st) st.click(); } await w(250); };
    const pick = async re => { const b = [...document.querySelectorAll('#modalCard button')].find(x => re.test(x.textContent)); if (!b) return false; b.click(); await w(200); return true; };
    try {
      G.guide = 'done'; close(); speak = () => true; delete G.toothEv; delete G.toothBox;
      o.hidden = getComputedStyle(document.getElementById('btnPraise')).display === 'none';
      toothOffer(); await w(100); o.offer = await pick(/看看會發生什麼/);
      await pages(); o.q1 = await pick(/好怕喔/);
      await pages(); o.q2 = await pick(/深呼吸/);
      await pages(); o.q3 = await pick(/枕頭下面/);
      await pages();
      o.done = G.toothEv.n === 1 && G.toothEv.d === today() && G.toothBox === 1 && (G.inv.tooth_box || 0) >= 1;
      close(); const n = G.inv.tooth_box; toothEvent(true); await pages(); await pick(/請牙醫/); await pages(); await pick(/數到十/); await pages(); await pick(/小盒子/); await pages();
      o.replay = G.toothEv.n === 1 && G.inv.tooth_box === n; close();
      G.toothEv = { n: 'x', d: 1 }; o.norm = !normalizeSave(JSON.parse(JSON.stringify(G))).toothEv;
      G.toothEv = { n: 2, d: today() }; o.normOk = normalizeSave(JSON.parse(JSON.stringify(G))).toothEv.n === 2;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
