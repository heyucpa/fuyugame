// 🍎 小小飼育員（動物園島第 2 步）：園長對話框有入口；第 1 關 3 隻、每次 3 個選項（一個對、一個零食）、不會同時有樹葉和草、頭上畫出想吃的；
// 選到零食會說「不能吃人類的零食」、選錯不會失敗；選對會換下一隻；全部餵完有獎金。第 2 關有打掃：便便、落葉點一點就掃掉，掃完結束
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1100, height: 760 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try { G.guide = 'done'; $('#modal').hidden = true; window.showcase = () => null;
      zooKeeperTalk(); await w(100); const eb = [...$('#modalCard').querySelectorAll('button')].find(x => /小小飼育員/.test(x.textContent)); o.entry = !!eb; eb.click(); await w(150);
      [...$('#modalCard').querySelectorAll('button')].find(x => /新手飼育員/.test(x.textContent)).click(); await w(200);
      let T = playZooKeeper.test; o.lv1n = T.seq.length === 3; const b0 = G.bells; let okOpts = true, sawJunk = false, junkMsg = false;
      for (let round = 0; round < 3; round++) { const k = T.seq[T.qi], right = ZOOK_FOOD[k][0], bs = [...T.row.querySelectorAll('button')], es = bs.map(x => x.querySelector('.zook-e').textContent);
        if (bs.length !== 3 || es.filter(e => e === right).length !== 1 || !es.some(e => ZOOK_JUNK.some(j => j[0] === e)) || (es.includes('🌿') && es.includes('🌾'))) okOpts = false;
        const jb = bs.find(x => ZOOK_JUNK.some(j => j[0] === x.querySelector('.zook-e').textContent)); if (jb && round === 0) { jb.click(); await w(50); sawJunk = true; junkMsg = T.qi === 0 && jb.disabled; }
        bs.find(x => x.querySelector('.zook-e').textContent === right).click(); await w(3100); }
      o.opts = okOpts; o.junk = sawJunk && junkMsg; o.lv1done = T.done === true && G.bells > b0;
      closeGameWindow(); openZooKeeperGame(); await w(150); [...$('#modalCard').querySelectorAll('button')].find(x => /⭐⭐ 飼育員/.test(x.textContent)).click(); await w(200);
      T = playZooKeeper.test; for (let round = 0; round < T.seq.length; round++) { const right = ZOOK_FOOD[T.seq[T.qi]][0]; [...T.row.querySelectorAll('button')].find(x => x.querySelector('.zook-e').textContent === right).click(); await w(3100); }
      o.sweepPhase = T.phase === 'sweep' && T.trash.length === 6;
      const r = T.cv.getBoundingClientRect(); for (const q of T.trash.slice()) { T.cv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: r.left + q.x * r.width / 360, clientY: r.top + q.y * r.height / 250 })); await w(30); }
      await w(1800); o.sweptDone = T.trash.length === 0 && T.done === true;
      closeGameWindow();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
