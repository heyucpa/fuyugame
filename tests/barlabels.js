// 🏷️ 狀態卡左邊的小標籤（長大、肚子、乾淨、心情）：長大以後「長大」那一行的說明會變成一長句，標籤還是只寫「長大」（家長 12/23 照片：整句被擠成直排）；圖示不跟稱號的 🌱 💗 重複
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(() => {
    const o = {};
    try {
      ['kidGrowRow', 'growRow'].forEach(id => { document.getElementById(id).title = '⭐⭐⭐ 長大以後：再長 59% 就有 🎁 長大禮物'; });
      document.querySelectorAll('#petCard .pc-lb').forEach(x => x.remove()); pcBarLabels();
      const lbs = [...document.querySelectorAll('#petCard .pc-bar')].map(r => (r.querySelector('.pc-lb') || {}).textContent);
      o.growLabel = ['kidGrowRow', 'growRow'].every(id => document.querySelector('#' + id + ' .pc-lb').textContent === '長大');
      o.short = lbs.every(t => t && t.length <= 2) || lbs.join('|');
      const icons = [...document.querySelectorAll('#petCard .pc-bar > span')].map(s => s.textContent), titleIcons = new Set(TITLES.map(T => T.e));
      o.noClash = icons.every(e => !titleIcons.has(e)) || icons.filter(e => titleIcons.has(e)).join(',');
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
