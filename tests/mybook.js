// 自己編故事：家長 12/08 先拿掉入口（故事書裡看不到按鈕和列表）；已經編好的故事還留在存檔裡；程式還在，打開開關就回來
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
      G.myBooks = [{ id: 'a1', title: '我的故事', pages: [{ bg: 'yard', chars: [{ w: 'me', f: 'happy' }], say: '有一天，' }] }];
      openPhone(); await w(100); openPhoneBook(); await w(100); const t = document.getElementById('phoneWrap').textContent;
      o.noEntry = MYBOOK_ON === false && !/自己編故事/.test(t) && !/我編的故事/.test(t); closePhone();
      o.kept = normalizeSave(JSON.parse(JSON.stringify(G))).myBooks.length === 1;
      o.codeKept = typeof openMyBookEditor === 'function' && typeof mbPlay === 'function';
      o.noNews = !NEWS.some(n => /自己編故事/.test(n.title));
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
