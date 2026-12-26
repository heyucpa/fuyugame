// 🎂 家人生日跟著存檔（家長 12/26：同學也在玩）：新存檔空白；這台已經玩過的存檔（教學走完）自動搬進原本的日期（這台改過的也一起搬），每台只搬一次；
// 剛開的新存檔不搬；學校暫時存檔不動；設定改的是這個存檔的；存檔驗證
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1100, height: 760 } }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try {
      o.newEmpty = Object.keys(famBday()).length === 0 || G.guide === 'done';
      // 模擬「舊版的電腦」：還沒搬過、現在這格玩過、另一格玩過、一格剛開、這台改過媽媽的生日
      localStorage.removeItem('myHouse_famBdayMig'); delete G.famBday; G.guide = 'done'; saveGame(); lsSet(FAM_BDAY_KEY, JSON.stringify({ mom: [3, 3] }));
      const cur = curSlotId(), a = addSlot('存檔 A'), n = addSlot('');
      const played = JSON.parse(localStorage.getItem(slotSave(cur))); delete played.famBday; localStorage.setItem(slotSave(a), JSON.stringify(played));
      const fresh = JSON.parse(localStorage.getItem(slotSave(cur))); delete fresh.famBday; fresh.guide = 0; localStorage.setItem(slotSave(n), JSON.stringify(fresh)); localStorage.setItem(CUR_KEY, cur);
      o.migrated = famBdayMigrate() === true;
      const F = famBday(); o.curGot = F.kid && F.kid[0] === 1 && F.mom[0] === 3 && F.mom[1] === 3;
      o.otherGot = !!JSON.parse(localStorage.getItem(slotSave(a))).famBday;
      o.freshSkipped = !JSON.parse(localStorage.getItem(slotSave(n))).famBday;
      o.onlyOnce = famBdayMigrate() === false;
      famBdaySet('kid', [5, 5]); o.setPerSave = G.famBday.kid[0] === 5 && JSON.parse(localStorage.getItem(slotSave(a))).famBday.kid[0] === 1;
      famBdaySet('dad', null); o.clear = !famBday().dad;
      const s1 = JSON.parse(JSON.stringify(G)); s1.famBday = { kid: [13, 1], mom: [2, 30], x: [1, 1], dad: 'no' }; const n1 = normalizeSave(s1).famBday; o.saveVal = !n1.kid && n1.mom && !n1.x && !n1.dad;
      const s2 = JSON.parse(JSON.stringify(G)); s2.famBday = 5; o.saveBad = normalizeSave(s2).famBday === undefined;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true || (typeof v === 'object' && v)) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
