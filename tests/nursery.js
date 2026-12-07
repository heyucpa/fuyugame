// 新生兒室小護士：量體重、洗香香（泡泡）、包包巾（照順序、點錯提醒）、手環配對（點錯不扣分）、送回媽媽、醫生點數 +2、醫院選單、快速小遊戲、不畫接生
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
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      const xp0 = rankXp('doc'), n0 = townState().nurseN || 0;
      openNursery(); await w(200); const T = openNursery.test, S = T.S;
      o.start = S.step === 0 && /量體重/.test(document.querySelector('.game-status').textContent) && !!btn(/不想玩了/);
      T.tap(10, 10); await w(100); o.missTap = S.moveT < 0;
      T.tap(S.bx, S.by - 16); await w(2900); o.weigh = S.step === 1 && Math.abs(S.kg - +T.kg) < .05;
      S.bubbles.forEach(b => T.tap(b.x, b.y)); await w(600); o.bath = S.step === 2;
      T.tap(S.bx + T.FLAPS[1][0], S.by - 16 + T.FLAPS[1][1]); await w(50); o.wrongOrder = S.flaps === 0 && /先包左邊/.test(document.querySelector('.game-status').textContent);
      for (let i = 0; i < 3; i++) { const f = T.FLAPS[i]; T.tap(S.bx + f[0], S.by - 16 + f[1]); await w(50); } await w(900); o.wrap = S.step === 3 && T.row.children.length === 3;
      const wrongK = [0, 1, 2, 3].find(k => k !== T.tag && [...T.row.children].some(b => b.textContent.includes(NURSERY_TAGS[k][1])));
      T.pickTag(wrongK); await w(50); o.wrongTag = S.step === 3 && [...T.row.children].some(b => b.disabled);
      T.pickTag(T.tag); await w(900); o.tag = S.step === 4 && S.tagOn;
      await w(1900); o.win = S.done && rankXp('doc') === xp0 + 2 && townState().nurseN === n0 + 1 && /謝謝你，小護士/.test(document.querySelector('.game-status').textContent) && !!btn(/再玩一次/);
      o.noBirth = !/接生|生產|陣痛|用力/.test(openNursery.toString());
      closeGameWindow();
      o.quick = allQuickGames().some(q => /新生兒室/.test(q.name));
      // 每次的動物不一定一樣
      const seen = new Set(); for (let i = 0; i < 12; i++) { openNursery(); seen.add(openNursery.test.M.id); closeGameWindow(); } o.variety = seen.size >= 2;
      // 存檔
      const sv = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = (sv.town || {}).nurseN === townState().nurseN; const bad = JSON.parse(JSON.stringify(G)); bad.town.nurseN = 'x'; o.saveBad = normalizeSave(bad).town.nurseN === undefined;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
