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
      G.guide = 'done'; close(); speak = () => true; localStorage.removeItem(REST_STATE_KEY); G.review = {}; G.calmStamp = 0; G.calmStampD = ''; G.calmBonusD = '';
      saveRestCfg(Object.assign(restCfg(), { on: true, mode: 'day', daily: 15, who: 'mom', pin: '' }));
      let T = Date.now(); for (let i = 0; i <= 15 * 60 + 2; i++) restTick(T + i * 1000, true); T += 16 * 60000;
      const ov = document.getElementById('restOverlay'), rvb = ov.querySelector('.rest-rv-btn');
      o.btn = resting && !rvb.hidden && /還可以考 2 回/.test(rvb.textContent);
      rvb.click(); await w(30); const gb = [...ov.querySelectorAll('.rest-rv button')]; o.grades = gb.some(b => /小一/.test(b.textContent)) && gb.some(b => /小四/.test(b.textContent));
      gb.find(b => /小四/.test(b.textContent)).click(); await w(30); const sb = [...ov.querySelectorAll('.rest-rv button')]; o.subjects = ['數學', '國語', '自然', '社會'].every(x => sb.some(b => b.textContent.includes(x)));
      sb.find(b => /數學/.test(b.textContent)).click(); await w(80);
      o.reviewOpen = ov.hidden && !document.getElementById('modal').hidden && /數學 4 上/.test(document.getElementById('modalCard').textContent);
      restTick(T, true); await w(20); o.staysHidden = ov.hidden && resting;
      for (let i = 0; i < 10; i++) { const q = playReview.test.pool[playReview.test.k]; playReview.test.choose(q.o[0]); await w(10); if (playReview.test.k === i) playReview.test.next(); await w(10); }
      await w(200); o.stamp = G.calmStamp === 1 && /多蓋一個收心章/.test(ov.querySelector('.rest-stamp').textContent);
      const done = [...document.querySelectorAll('#modalCard button')].find(b => /考完了/.test(b.textContent)); o.doneBtn = !!done && !/再玩一次/.test(document.getElementById('modalCard').textContent);
      done.click(); await w(30); restTick(T + 1000, true); o.backToBye = !ov.hidden && resting && /還可以考 1 回/.test(rvb.textContent);
      rvb.click(); await w(30); [...ov.querySelectorAll('.rest-rv button')].find(b => /小一/.test(b.textContent)).click(); await w(80);
      for (let i = 0; i < 3; i++) { const q = playReview.test.pool[playReview.test.k]; playReview.test.choose(q.o[0]); await w(10); if (playReview.test.k === i) playReview.test.next(); await w(10); }
      close(); restTick(T + 1500, true); await w(20);
      o.quitOk = !ov.hidden && /沒考完也沒關係/.test(ov.querySelector('.rest-stamp').textContent) && /還可以考 1 回/.test(rvb.textContent) && !rvb.hidden;
      rvb.click(); await w(30); [...ov.querySelectorAll('.rest-rv button')].find(b => /小一/.test(b.textContent)).click(); await w(80);
      o.zh1Direct = /國語 1 上/.test(document.getElementById('modalCard').textContent);
      for (let i = 0; i < 10 && playReview.test.k < playReview.test.pool.length; i++) { const q = playReview.test.pool[playReview.test.k]; playReview.test.choose(q.o[0]); await w(10); if (playReview.test.k === i) playReview.test.next(); await w(10); }
      await w(200); o.oneBonus = G.calmStamp === 1; close(); restTick(T + 2000, true);
      o.noMore = !ov.hidden && rvb.hidden;
      ov.querySelector('.rest-bye:not(.rest-rv-btn)').click(); o.byeStamp = G.calmStamp === 2;
      saveGame(); const raw = JSON.parse(localStorage.getItem(SAVE_KEY)); o.saveLock = raw.review.lock && raw.review.lock.n === 2 && normalizeSave(raw).review.lock.n === 2 && normalizeSave(Object.assign({}, raw, { calmBonusD: 3 })).calmBonusD == null;
      { const s = restState(); s.restUntil = 0; s.dayLock = 0; s.day = ''; saveRestState(s); restTick(Date.now(), true); }
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
