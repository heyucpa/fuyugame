// 新年：跨年倒數（大插圖、派對音樂、收進故事書）、倒數完寫願望卡（最多 3 個、自己寫一句、做成大插圖卡片）、明年先看去年的願望卡、節日放煙火小遊戲沒有被生日煙火蓋掉、存檔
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
      G.guide = 'done'; $('#modal').hidden = true; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      const nextAll = async () => { for (let i = 0; i < 10; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(200); } };
      SEASON_TODAY = [12, 31]; G.fw = {}; delete G.nyWish; const yr = fwToday().y + 1;
      // 節日放煙火
      openFireworks(); await w(150); o.fwGame = /放煙火（跨年）/.test(document.querySelector('#modalCard h2').textContent) && typeof openFireworks.test.fire === 'function'; closeGameWindow(); $('#modal').hidden = true;
      o.fwQuick = allQuickGames().some(q => q.name === '放煙火');
      // 跨年倒數
      fwFestScene(); await w(200); const F = vevScene.test.frames; o.scene = F.length === 2 && F[1].big === true && F[0].music === 'party' && /跨年倒數/.test(F[0].book) && !/去年/.test(F[0].text);
      await nextAll(); await w(1100); o.wishOpen = !$('#modal').hidden && new RegExp(yr + ' 年的新年願望').test(document.querySelector('#modalCard h2').textContent);
      const btns = () => [...document.querySelectorAll('#modalCard button')];
      for (let i = 0; i < 4; i++) { btns().filter(b => !/✅/.test(b.textContent) && NY_WISHES.some(x => b.textContent.includes(x)))[0].click(); await w(30); }
      o.max3 = openNyWish.test.pick.length === 3;
      const inp = document.querySelector('#modalCard input'); inp.value = '當一個好姊姊'; inp.dispatchEvent(new Event('input'));
      btns().find(b => /做成願望卡/.test(b.textContent)).click(); await w(200);
      o.saved = G.nyWish && G.nyWish[yr] && G.nyWish[yr].w.length === 3 && G.nyWish[yr].t === '當一個好姊姊';
      o.card = !!document.getElementById('vevScene') && vevScene.test.frames[0].big === true && new RegExp(yr + ' 年的新年願望').test(vevScene.test.frames[0].book); await nextAll();
      o.booked = bookList().some(b => new RegExp(yr + ' 年的新年願望').test(b.title));
      o.once = fwFestScene() === false;
      // 明年：先看去年的願望卡
      G.nyWish = { [fwToday().y]: { w: [0, 6] } }; G.fw = {}; fwFestScene(); await w(200); const F2 = vevScene.test.frames; o.lastYear = F2.length === 3 && /去年/.test(F2[0].text) && F2[0].big === true; vevScene.test.close(); await w(1000); $('#modal').hidden = true;
      // 生日煙火還在
      o.bdayFw = typeof openBdayFireworks === 'function' && openFireworks.length === 0;
      // 存檔
      const sv = JSON.parse(JSON.stringify(G)); sv.nyWish = { 2027: { w: [1, 99, 1, 'x', 2, 3], t: 'y'.repeat(50) }, abc: { w: [1] }, 2028: 'bad' }; const n = normalizeSave(sv).nyWish; o.saveClean = Object.keys(n).join() === '2027' && JSON.stringify(n[2027].w) === '[1,2,3]' && n[2027].t.length === 30;
      const sv2 = JSON.parse(JSON.stringify(G)); sv2.nyWish = 'x'; o.saveBad = normalizeSave(sv2).nyWish === undefined;
      SEASON_TODAY = null;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
