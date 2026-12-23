// 🧒 開始畫面「誰要玩呢？」（家長 12/23：兩張卡臉一樣、只寫存檔 1／2，妹妹看不懂）：
// 卡片畫出那個存檔自己的小可愛（衣服不同 → 圖不同）＋寵物；畫完 G 換回原本的；還沒取名字的存檔有「✏️ 取名字」，點「妹妹」就改好；按鈕沒有包在按鈕裡
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1000, height: 700 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try {
      G.guide = 'done'; saveGame(); const cur = curSlotId(), G0 = G;
      const nid = addSlot(''); const sv = JSON.parse(JSON.stringify(G)); const tops = CLOTHES.filter(c => c.slot === 'top' && c.id !== (G.outfit || {}).top);
      sv.outfit = Object.assign({}, sv.outfit, { top: tops[3].id }); sv.wardrobe = (sv.wardrobe || []).concat(tops[3].id); localStorage.setItem(slotSave(nid), JSON.stringify(sv)); localStorage.setItem(CUR_KEY, cur);
      window.START_TEST = 1; startScreen(true); startScreen.test.play.click(); await w(200);
      const pics = [...document.querySelectorAll('#startScr .st-pic')]; o.twoPics = pics.length === 2;
      o.differ = pics.length === 2 && pics[0].toDataURL() !== pics[1].toDataURL();
      o.gBack = G === G0;
      o.noNested = !document.querySelector('#startScr button button');
      o.renameBtns = document.querySelectorAll('#startScr .st-rename').length === 2;
      const rb = [...document.querySelectorAll('#startScr .st-rename')].find(x => x.dataset.slot === nid); rb.click(); await w(100);
      const chip = [...document.querySelectorAll('#startScr .st-namebox button')].find(x => x.textContent === '妹妹'); chip.click(); await w(150);
      o.renamed = slots().find(s => s.id === nid).name === '妹妹' && [...document.querySelectorAll('#startScr .st-name')].some(x => x.textContent === '妹妹');
      o.namedNoBtn = !document.querySelector(`#startScr .st-rename[data-slot="${nid}"]`);
      o.stillOn = curSlotId() === cur;
      document.getElementById('startScr').remove(); introPlaying = false;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
