// 探險集章（第一次去蓋章給錢、不重複、操場/天空島、全部去過＝小島探險家）、地圖灰色和有事的標記、重新打開回到上次的地方（壞資料、朋友家、寵物屋回家）、存檔檢查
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
      G.guide = 'done'; G.introBig = 1; $('#modal').hidden = true; G.visited = {}; delete G.exploreDone;
      const N = exploreIds().length; o.ids = N >= 25 && !exploreIds().includes('home') && exploreIds().includes('playground') && exploreIds().includes('helipad');
      let b0 = G.bells; travelArrive('police', 0); await w(100); o.first = exploreVisited('police') && G.bells === b0 + 50;
      b0 = G.bells; travelArrive('police', 0); await w(50); o.noTwice = G.bells === b0;
      travelArrive('school', 1); await w(50); o.playground = exploreVisited('playground');
      travelArrive('sky', 0); await w(50); o.sky = exploreVisited('helipad');
      // 地圖：灰色、計數
      $('#modal').hidden = true; G.away = null; openIsland(); await w(400); $('#modal').hidden = true; islMapOpen(); await w(200);
      o.counter = /探險 3\/\d+/.test(document.getElementById('modalCard').textContent);
      islMapOpen.test.pick(islMapOpen.test.named.find(b => b.id === 'museum')); await w(50); o.unseenHint = /還沒去過/.test(islMapOpen.test.panel.textContent);
      islMapOpen.test.pick(islMapOpen.test.named.find(b => b.id === 'police')); await w(50); o.seenNoHint = !/還沒去過/.test(islMapOpen.test.panel.textContent);
      // 有事的地方
      G.quarrel = G.quarrel || { a: 0, b: 1, t: 0 }; const mk = islMapMarks(); o.quarrelMark = (mk.service || []).includes('📢'); G.quarrel = null;
      $('#modal').hidden = true; islMapOpen(); await w(200); o.markEls = document.querySelectorAll('#modalCard .isl-map-mark').length === Object.keys(islMapMarks()).length + (G.islReq && G.islReq.d === today() && !G.islReq.done ? 1 : 0);
      $('#modal').hidden = true;
      // 全部去過
      b0 = G.bells; exploreIds().forEach(id => { if (!exploreVisited(id)) exploreStamp(id); }); await w(3600); o.allDone = G.exploreDone === 1 && G.bells >= b0 + 1000;
      // 重新打開：回到上次的地方
      const sv = JSON.parse(JSON.stringify(G)); sv.away = { place: 'uncle', idx: 0 }; o.restore = JSON.stringify(normalizeSave(sv).away) === '{"place":"uncle","idx":0}';
      const sv2 = JSON.parse(JSON.stringify(G)); sv2.away = { place: 'zzz', idx: 0 }; o.badPlace = normalizeSave(sv2).away === null;
      const sv3 = JSON.parse(JSON.stringify(G)); sv3.away = { place: 'friend', idx: 0 }; o.friendHome = normalizeSave(sv3).away === null;
      const sv4 = JSON.parse(JSON.stringify(G)); sv4.away = { place: 'pethouse', idx: 0 }; o.petHome = normalizeSave(sv4).away === null;
      const sv5 = JSON.parse(JSON.stringify(G)); sv5.away = { place: 'uncle', idx: 99 }; o.badIdx = normalizeSave(sv5).away.idx === 0;
      const sv6 = JSON.parse(JSON.stringify(G)); sv6.away = 'x'; o.badType = normalizeSave(sv6).away === null;
      // 存檔
      const sv7 = JSON.parse(JSON.stringify(G)); sv7.visited = { police: 1, x: 5, ['y'.repeat(30)]: 1 }; sv7.exploreDone = 7; const n7 = normalizeSave(sv7); o.saveClean = JSON.stringify(n7.visited) === '{"police":1}' && n7.exploreDone === undefined;
      const sv8 = JSON.parse(JSON.stringify(G)); sv8.visited = 'bad'; o.saveBad = normalizeSave(sv8).visited === undefined;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
