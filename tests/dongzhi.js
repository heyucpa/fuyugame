const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), close = () => { closeGameWindow(); document.getElementById('modal').hidden = true; const v = document.getElementById('vevScene'); if (v) v.remove(); };
    const pages = async () => { for (let i = 0; i < 10 && document.getElementById('vevScene'); i++) { await w(220); const st = document.querySelector('#vevScene .vev-stage'); if (st) st.click(); } await w(250); };
    try {
      G.guide = 'done'; speak = () => true; $('#modal').hidden = true; delete G.dz;
      // 💬 快速回覆
      const f = phoneFriends()[0].id; openPhoneThread(f); await w(150);
      const qb = [...document.querySelectorAll('#phoneWrap .ph-qr button')]; o.chips = qb.length >= 6 && qb.some(b => /猜謎/.test(b.textContent));
      const n0 = (phoneState().th[f] || []).length; qb.find(b => /好呀|好！/.test(b.textContent)).click(); await w(2200); o.sent = phoneState().th[f].length >= n0 + 2;
      phoneAdd(f, 0, '要不要一起去公園？'); openPhoneThread(f); await w(150); o.yesNo = /好！/.test(document.querySelector('#phoneWrap .ph-qr').textContent) && /不要/.test(document.querySelector('#phoneWrap .ph-qr').textContent);
      closePhone(); openPhoneThread('grp'); await w(150); o.grpChips = /大家好/.test((document.querySelector('#phoneWrap .ph-qr') || {}).textContent || ''); closePhone();
      // 🥣 冬至
      SEASON_TODAY = [12, 10]; o.notYet = !dongzhiOn() && !festGames().some(g => g.id === 'f:dongzhi');
      SEASON_TODAY = [12, 20]; o.on = dongzhiOn() && festGames().some(g => g.id === 'f:dongzhi') && !!seasonNow() === !!seasonNow();
      o.xmasStill = typeof xmasActive !== 'function' || xmasActive() === (seasonNow() && seasonNow().id === 'christmas');
      const b0 = G.bells; openDongzhi(); await pages(); o.game = /冬至搓紅白湯圓/.test(document.getElementById('modalCard').textContent);
      openTangyuan.test.skip(); await w(3500); const pk = [...document.querySelectorAll('#modalCard button')].find(b => /阿婆/.test(b.textContent)); o.share = !!pk; pk.click(); await w(200); await pages();
      o.done = dzState().y === new Date().getFullYear() && G.bells >= b0 + 300; close();
      delete G.dz.msg; await w(100); G.dz.msg = undefined; SEASON_TODAY = [12, 22];
      // 訊息：直接呼叫計時器的內容
      const S = dzState(); delete S.msg; const before = (phoneState().th.grandma || []).length; await w(31000); o.msg = (phoneState().th.grandma || []).length > before && S.msg === new Date().getFullYear();
      SEASON_TODAY = null;
      G.dz = { y: 'x' }; o.norm = !normalizeSave(JSON.parse(JSON.stringify(G))).dz;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
