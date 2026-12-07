// 小島新鮮事：每個角色至少 4 個會分岔的故事、選項走到下一層、結局（零用錢只給一次、變更要好、約去地方）、點泡泡刪訊息（按兩次）、清空聊天（按兩次）、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.phone; delete G.phStory;
      const ids = ['mom', 'dad', 'grandma', 'uncle', 'police', 'fireman', 'racer', 'teacher', 'service', 'abu', 'mimi', 'lulu', 'qiqi', 'meme', 'wangwang', 'sib', 'bv'];
      let bad = []; let total = 0; const check = (opts, d) => opts.forEach(o => { if (!Array.isArray(o) || typeof o[0] !== 'string' || typeof o[1] !== 'string') bad.push(JSON.stringify(o).slice(0, 40)); else if (Array.isArray(o[2])) { if (d > 3) bad.push('deep'); check(o[2], d + 1); } else if (o[2] && typeof o[2] === 'object') { if (o[2].go && !PH_GO[o[2].go]) bad.push('go:' + o[2].go); } });
      ids.forEach(id => { const L = PH_STORIES[id]; if (!L || L.length < 4) bad.push('few:' + id); else L.forEach(T => { total++; if (T.r.length !== 3) bad.push('three:' + T.m.slice(0, 8)); check(T.r, 1); }); });
      o.valid = !bad.length && total >= 68; if (bad.length) o.bad = bad.slice(0, 3).join('|');
      const branchy = ids.every(id => PH_STORIES[id].some(T => T.r.some(x => Array.isArray(x[2])))); o.branchy = branchy;
      const S = phoneSendTopic('nb_abu', 'story'); o.picked = !!S && PH_STORIES.abu.some(T => T.m === S.m) && !!S.sid;
      phPend.nb_abu = Object.assign({}, PH_STORIES.abu[0], { sid: 'nb_abu:0', path: '' }); openPhoneThread('nb_abu'); await w(150);
      const btn = re => [...document.querySelectorAll('.ph-foot .ph-opts button')].find(b => re.test(b.textContent));
      btn(/快打開/).click(); await w(1600); o.level2 = !!btn(/我們去挖/) && !!btn(/惡作劇/);
      btn(/我們去挖/).click(); await w(1500); o.goBtn = [...document.querySelectorAll('.ph-foot button')].some(b => /去公園/.test(b.textContent));
      closePhone(); const b0 = G.bells; phPend.nb_abu = Object.assign({}, PH_STORIES.abu[0], { sid: 'nb_abu:0', path: '' }); openPhoneThread('nb_abu'); await w(150);
      btn(/別人的信/).click(); await w(1600); o.reward = G.bells === b0 + 20 && G.phStory['nb_abu:0:1'] === 1; const f0 = G.friends.abu || 0;
      closePhone(); phPend.nb_abu = Object.assign({}, PH_STORIES.abu[0], { sid: 'nb_abu:0', path: '' }); openPhoneThread('nb_abu'); await w(150); btn(/別人的信/).click(); await w(1600); o.once = G.bells === b0 + 20 && (G.friends.abu || 0) === f0 + 1;
      const n0 = G.phone.th.nb_abu.length, mine = [...document.querySelectorAll('#phoneWrap .ph-msg.me .ph-bub')][0]; mine.click(); await w(50); const del = document.querySelector('#phoneWrap .ph-del'); o.delShown = !!del;
      del.click(); o.notYet = G.phone.th.nb_abu.length === n0; del.click(); o.deleted = G.phone.th.nb_abu.length === n0 - 1;
      const clr = [...document.querySelectorAll('#phoneWrap .phone-top button')].find(b => b.textContent === '🧹'); clr.click(); o.clrNotYet = G.phone.th.nb_abu.length === n0 - 1; clr.click(); await w(100); o.cleared = G.phone.th.nb_abu.length === 0; closePhone();
      const bad2 = JSON.parse(JSON.stringify(G)); bad2.phStory = { 'nb_abu:0:1': 1, x: 2 }; const nb = normalizeSave(bad2); o.save = nb.phStory['nb_abu:0:1'] === 1 && !('x' in nb.phStory);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
