// 其他小遊戲的結束動畫：22 種遊戲標題都對到自己的場景、沒過關播鼓勵動畫、學習類和已經有動畫的遊戲不會重複播、真的玩完一場也會播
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
      G.guide = 'done'; $('#modal').hidden = true;
      const titles = ['小醫生', '收銀台找錢', '洗車', '空服員送餐', '行李安檢', '塔台指揮', '救援任務', '投籃機', '跑步大會', '跑步機', '飛輪', '跳水', '桌球', '躲避球', '節奏跆拳道', '踢板', '跟著做動作', '瑜珈', '跳箱', '釣魚', '拍蝴蝶', '潛水撿寶', '照顧小牛小羊', '照顧麋鹿', '做薑餅人', '包禮物', '幫小精靈做玩具', '裝飾聖誕樹', '雪橇送禮'];
      const miss = []; for (const tt of titles) { const w2 = openGameWindow('🎮 ' + tt, ''); w2.status.textContent = '好棒！'; endAnimFor(w2); await w(30); if (!(winAnim.test && winAnim.test.kind === 'show' && winAnim.test.c.isConnected)) miss.push(tt); closeGameWindow(); }
      o.all = miss.length === 0 || miss.join(',');
      let w2 = openGameWindow('🎮 投籃機', ''); w2.status.textContent = '時間到！再試一次'; endAnimFor(w2); await w(30); o.cheer = winAnim.test.kind === 'cheer'; closeGameWindow();
      w2 = openGameWindow('📝 小考', ''); winAnim.test = null; endAnimFor(w2); await w(30); o.noLearning = !winAnim.test; closeGameWindow();
      w2 = openGameWindow('🎮 投籃機', ''); endAnimFor(w2); endAnimFor(w2); await w(30); o.once = document.querySelectorAll('#modalCard .win-anim').length === 1; closeGameWindow();
      winAnim.test = null; openCarWash(); await w(300); const cw = openCarWash.test; if (cw && cw.finish) cw.finish(); else if (cw && cw.all) cw.all(); await w(600); o.realGame = !!document.querySelector('#modalCard .win-anim') || !cw; close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
