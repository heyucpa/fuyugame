// 河狸第二章：派對後河狸寶寶進通訊錄（傳訊息）、每天送一件河狸家具、邀請來家裡、商店有河狸家具、森林種樹（種、澆水一天一次、6 棵長大給獎勵）、存檔檢查
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; };
    try {
      G.guide = 'done'; $('#modal').hidden = true; delete G.beaver; delete G.phone; delete G.bvGiftDay;
      o.noContact = !phonePeople().some(p => p.id === 'bv'); beaverState().party = 1; o.contact = phonePeople().some(p => p.id === 'bv' && p.nb === BEAVER_KIDS[0]);
      phoneSendTopic('bv', 'topic'); o.topic = G.phone.th.bv.length >= 1;
      beaverGiftTick.now = true; const inv0 = BEAVER_FURN.reduce((a, id) => a + (G.inv[id] || 0), 0); beaverGiftTick(); const inv1 = BEAVER_FURN.reduce((a, id) => a + (G.inv[id] || 0), 0);
      o.gift = inv1 === inv0 + 1 && G.bvGiftDay === today() && G.phone.th.bv.some(m => /🎁/.test(m[1])); beaverGiftTick(); o.giftOnce = BEAVER_FURN.reduce((a, id) => a + (G.inv[id] || 0), 0) === inv1; beaverGiftTick.now = false;
      o.shop = BEAVER_FURN.every(id => FURN_BY_ID[id] && FURNITURE.includes(FURN_BY_ID[id]) && FURN_BY_ID[id].price > 0);
      try { if (vis.who) { vis.who = null; vis.state = null; } } catch (e) {} phoneInvite = 'bv1'; visitorArrive(performance.now()); o.visit = vis.who === BEAVER_KIDS[0]; vis.who = null; vis.state = null; await w(300); document.querySelectorAll('#vevScene').forEach(x => x.remove()); $('#modal').hidden = true;
      const T = treeState(); o.six = T.length === 6 && T.every(x => x.g === 0);
      openTreePlant(); await w(200); const P = openTreePlant.test; P.tap(0); o.plant = T[0].g === 1; P.tap(0); o.water = T[0].g === 2 && T[0].w === today(); P.tap(0); o.onceDay = T[0].g === 2;
      const b0 = G.bells; T.forEach(x => { x.g = 3; x.w = ''; }); for (let i = 0; i < 6; i++) P.tap(i); o.forest = beaverState().forest === 1 && G.bells === b0 + 500;
      closeGameWindow(); $('#modal').hidden = true;
      const bad = JSON.parse(JSON.stringify(G)); bad.beaver.trees = [{ g: 9 }, 1, 2, 3, 4, { g: 2, w: 'x' }]; const nb = normalizeSave(bad).beaver; o.save = nb.trees[0].g === 0 && nb.trees[5].g === 2 && nb.forest === 1;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
