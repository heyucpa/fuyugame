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
      G.guide = 'done'; close(); speak = () => true; G.buddy = null;
      const P = phonePeople().find(q => q.nb && q.id !== 'nb_qiqi' && phCanBuddy(q, 'climb')); o.cand = !!P;
      phPend[P.id] = { m: '', r: [], go: 'climb', sid: 'x' }; openPhoneThread(P.id); await w(100);
      const btn = [...document.querySelectorAll('#phoneWrap .ph-foot button')].find(b => /約.*一起去/.test(b.textContent)); o.btn = !!btn;
      btn.click(); await w(200); o.buddy = G.buddy && G.buddy.id === P.id && G.buddy.q === 'play:climb';
      for (let i = 0; i < 60 && !(G.away && G.away.place === 'park'); i++) await w(200);
      o.travel = !!(G.away && G.away.place === 'park');
      for (let i = 0; i < 80 && !document.querySelector('#modalCard .lv-btn'); i++) await w(200);
      o.opp = document.getElementById('modalCard').textContent.includes(P.name);
      document.querySelectorAll('#modalCard .lv-btn')[0].click(); await w(100); const T = playTreeClimb.test; T.skip(); await w(300);
      T.hand('L'); T.hand('R'); T.sh = 0; T.h = CLIMB_GOAL - .2; T.hand('L'); await w(300);
      o.win = T.ended && new RegExp('比' + P.name + '先').test(document.getElementById('modalCard').textContent);
      o.bond = G.buddy.played === 1;
      close();
      // 任務中的陪伴不能被換掉
      G.buddy = { id: 'mom', q: 'help:x', until: Date.now() + 60000 }; o.keepQuest = !phCanBuddy(P, 'park'); G.buddy = null;
      o.noParty = !phCanBuddy(P, 'party');
      o.qiqiGo = (PH_STORIES.qiqi || []).some(T => JSON.stringify(T.r).includes('"go":"climb"')) && !!PH_GO.climb;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  await p.screenshot({ path: process.env.SHOT || '/tmp/buddyplay.png' });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
