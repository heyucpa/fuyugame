// ☁️ 用「雲端紀錄」登入時的「備份」分頁（家長 12/23：浮著的掰掰蓋到字、跟備份按鈕分很遠）：
// 只放雲端那一區＋一顆大的掰掰，存到電腦資料夾那些收起來；在這一頁浮著的掰掰先藏起來，離開就回來；平常在家玩分頁跟以前一樣
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), txt = () => document.querySelector('#panelBody, .panel-body, aside.panel') ? (document.querySelector('aside.panel') || document.body).textContent : document.body.textContent;
    try {
      G.guide = 'done'; $('#modal').hidden = true; window.parentOkUntil = Date.now() + 60000;
      openTab('backup'); await w(200); o.homeNormal = /存到電腦／iPad 的資料夾/.test(txt()) && !document.getElementById('tabByeBtn');
      localStorage.setItem('myHouse_cloudUrl', 'https://example.invalid'); cloudSetCfg({ code: 'abcd1234', ver: 3, at: Date.now() - 60000 }); localStorage.setItem('myHouse_tmpSlot', curSlotId());
      cloudPubUI(); openTab('backup'); await w(600);
      o.cloudOnly = !!document.getElementById('tabByeBtn') && !/存到電腦／iPad 的資料夾（最安全）/.test(txt()) && /雲端最後存到/.test(txt());
      const fb = document.getElementById('cloudByeBtn'); o.floatHidden = !!fb && fb.style.display === 'none';
      openTab('inv'); await w(600); o.floatBack = document.getElementById('cloudByeBtn').style.display === '';
      localStorage.removeItem('myHouse_tmpSlot'); cloudSetCfg({}); localStorage.removeItem('myHouse_cloudUrl'); cloudPubUI();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
