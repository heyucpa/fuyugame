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
      G.guide = 'done'; close(); speak = () => true; G.review = {};
      openReview(); await w(50); const t1 = document.getElementById('modalCard').textContent;
      o.menu = /小一/.test(t1) && /小四/.test(t1) && !/錯題本/.test(t1);
      close(); openReviewGrade(1); await w(50); const t4 = document.getElementById('modalCard').textContent; o.grade4 = ['數學 4 上', '國語 4 上', '自然 4 上', '社會 4 上'].every(x => t4.includes(x));
      close(); openReviewGrade(0); await w(50); o.grade1 = /第 1 課/.test(document.getElementById('modalCard').textContent);
      close(); playReview(RV_MATH4, RV_MATH4.units[0]); await w(50);
      o.chart = !!document.querySelector('.rv-chart svg polyline') && playReview.test.pool.length === 10;
      close(); playReview(RV_ZH1, RV_ZH1.units[0]); await w(50);
      const q0 = playReview.test.pool[0], wrongO = q0.o.find(x => x !== q0.o[0]);
      playReview.test.choose(wrongO); await w(50);
      o.why = /答案是/.test(document.querySelector('.rv-why').textContent) && !!document.querySelector('.rv-o.wrong') && !!document.querySelector('.rv-o.right');
      o.recorded = G.review.wrong[q0.id] === 2; o.sayBtn = !document.querySelector('.rv-say').hidden;
      close(); openReview(); await w(50); o.wrongBook = /錯題本（1 題）/.test(document.getElementById('modalCard').textContent); close();
      for (let r = 0; r < 2; r++) { playReview(null, null); await w(50); o.bookQ = playReview.test.pool.length === 1 && playReview.test.pool[0].id === q0.id; playReview.test.choose(q0.o[0]); await w(1000); close(); }
      o.cleared = G.review.wrong[q0.id] == null;
      // 全部混在一起、最好成績
      playReview(RV_SCI4, 'all'); await w(50); o.mix = new Set(playReview.test.pool.map(q => q.unit)).size >= 2; close();
      playReview(RV_ZH4, RV_ZH4.units[0]); await w(50); for (let i = 0; i < 10; i++) { const q = playReview.test.pool[playReview.test.k]; playReview.test.choose(q.o[0]); await w(20); if (playReview.test.k === i) playReview.test.next(); await w(20); }
      await w(300); o.best = G.review.best['zh4.idiom'] === 10 && /答對 10/.test(document.getElementById('modalCard').textContent); close();
      saveGame(); const raw = JSON.parse(localStorage.getItem(SAVE_KEY)); o.saved = raw.review && raw.review.best['zh4.idiom'] === 10;
      const nb = normalizeSave(Object.assign({}, raw, { review: { wrong: { a: 9, b: 1 }, best: { x: 'y', z: 5 } } })).review; o.bad = nb.wrong.a == null && nb.wrong.b === 1 && nb.best.x == null && nb.best.z === 5;
      o.bad2 = normalizeSave(Object.assign({}, raw, { review: 'x' })).review == null;
      o.statRec = G.review.stat && G.review.stat['zh1.l1'] && G.review.stat['zh1.l1'][1] >= 3 && Array.isArray(G.review.miss) && G.review.miss.length >= 1;
      openParentReport(); await w(50); const pr = document.getElementById('modalCard').textContent; o.report = /錯題整理/.test(pr) && /最近答錯/.test(pr) && /國語 1 上・第 1 課 拍拍手|國語 1 上/.test(pr); close();
      { const r2 = JSON.parse(localStorage.getItem(SAVE_KEY)); const n2 = normalizeSave(Object.assign({}, r2, { review: { wrong: {}, best: {}, stat: { a: [5, 3], b: [1, 2] }, miss: [{ k: 'x', q: 'y', a: 'z', w: 'w', d: 'd' }, 5] } })).review; o.statBad = !n2.stat.a && n2.stat.b[1] === 2 && n2.miss.length === 1; }
      openReviewSubject(RV_MATH4); await w(50); { const tx = document.getElementById('modalCard').textContent; o.rangeBtn = /期末考範圍/.test(tx) && !/期中考範圍/.test(tx); } close();
      playReview(RV_MATH4, { exam: 'final' }); await w(50); o.rangePlay = playReview.test.pool.length === 10 && new Set(playReview.test.pool.map(q => q.unit)).size >= 3 && /期末考範圍/.test(document.getElementById('modalCard').textContent); close();
      localStorage.setItem(RV_EXAM_KEY, 'mid'); o.examMid = rvExamNow() === 'mid' && rvExamUnits(RV_MATH4, 'mid').length === 0; localStorage.removeItem(RV_EXAM_KEY); o.examDef = rvExamNow() === 'final';
      o.inMenu = allQuickGames().some(g => g.name === '期末複習' && g.where === 'school' && qgCat(g) === 'study');
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
