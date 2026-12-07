// 寶寶在哭什麼？：泡泡和按鈕、點錯不扣分繼續哭、點對寶寶笑、兩個寶寶輪流、6 次完成、不會連續同一個需求、離開按鈕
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
      G.life = { ch: 3, prince: 'pony', kind: 'wed', log: [] };
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      let doneN = 0; babyCryGame('小可可', '小糖糖', () => doneN++); await w(200); const T = babyCryGame.test;
      o.fourBtns = T.btns.children.length === 4 && BABY_NEEDS.every((N, k) => T.btns.children[k].textContent.startsWith(N[0]));
      o.leave = !!btn(/不想玩了/);
      o.ask = /哭了/.test(document.querySelector('.game-status').textContent);
      const wrong = (T.need() + 1) % 4; T.btns.children[wrong].click(); await w(100);
      o.wrongKeep = T.round() === 0 && /不是這個/.test(document.querySelector('.game-status').textContent);
      const whos = new Set(), needs = []; let same = 0;
      for (let i = 0; i < 6; i++) { whos.add(T.who()); needs.push(T.need()); if (i && needs[i] === needs[i - 1]) same++; T.btns.children[T.need()].click(); await w(80); if (i < 5) { o['r' + i] = T.round() === i + 1; await w(900); } }
      o.noSameTwice = same === 0;
      await w(900); o.fin = T.fin() && /很棒的家長/.test(document.querySelector('.game-status').textContent) && !!btn(/做好了/);
      btn(/做好了/).click(); await w(100); o.done = doneN === 1 && $('#modal').hidden;
      // 好幾次裡兩個寶寶都會哭
      let both = 0; for (let k = 0; k < 4; k++) { const s = new Set(); babyCryGame('A', 'B', () => {}); await w(50); for (let i = 0; i < 5; i++) { s.add(babyCryGame.test.who()); babyCryGame.test.pick(babyCryGame.test.need()); await w(950); } if (s.size === 2) both++; closeGameWindow(); }
      o.bothCry = both >= 3 || whos.size === 2;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
