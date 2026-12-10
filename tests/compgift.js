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
      G.guide = 'done'; close(); delete G.giftComp; const c = restCfg(); c.pin = ''; saveRestCfg(c);
      const b0 = G.bells, inv0 = Object.values(G.inv).reduce((a, b) => a + b, 0);
      o.known = COMP_GIFT_FURN.every(id => FURN_BY_ID[id]);
      openTab('save'); await w(50); const gb = [...document.querySelectorAll('#tabBody button')].find(b => /送補償禮物/.test(b.textContent)); o.btn = !!gb; gb.click(); await w(800);
      o.gave = G.bells - b0 >= COMP_GIFT_BELLS && Object.values(G.inv).reduce((a, b) => a + b, 0) - inv0 >= COMP_GIFT_FURN.length && G.giftComp === 1;
      { const sp = giftSpecById('momhug'); o.notYet = sp.wanted() && !sp.due() && !G.inv.hug_statue; G.giftCompAt = Date.now() - 4 * 60000; o.momComes = sp.due() && sp.people()[0] === PARENTS[0];
        close(); openHugStatueBox(); await w(50); [...document.querySelectorAll('#modalCard button')].find(b => /打開禮物/.test(b.textContent)).click(); await w(100);
        o.statue = G.hugStatue === 1 && G.inv.hug_statue === 1 && G.noSell.hug_statue >= 1 && /最愛你/.test(document.getElementById('modalCard').textContent) && FURNITURE_ACT.hug_statue === 'momhug' && !FURNITURE.filter(d => !d.gift).some(d => d.id === 'hug_statue') && !sp.wanted(); close(); }
      document.querySelectorAll('#showcase').forEach(x => x.remove()); close(); const b1 = G.bells; o.once = giveCompGift() === false && G.bells === b1;
      openTab('save'); await w(50); o.btnDone = [...document.querySelectorAll('#tabBody button')].some(b => /已經送過/.test(b.textContent) && b.disabled); openTab('inv');
      saveGame(); const raw = JSON.parse(localStorage.getItem(SAVE_KEY)); o.save = raw.giftComp === 1 && normalizeSave(Object.assign({}, raw, { giftComp: 7 })).giftComp == null;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
