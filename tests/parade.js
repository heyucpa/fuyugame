// 生日遊行和煙火：派對後問要不要遊行、遊行拋彩帶給居民、終點生日快樂、放煙火（點天空、15 朵大煙火）、服務處再遊行／再放煙火、獎勵一年一次、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.bday;
      const next = async n => { for (let i = 0; i < n; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); } };
      const d = new Date(); famBdaySet('mom', [d.getMonth() + 1, d.getDate()]); const x = bdayWeek().find(q => q.id === 'mom');
      travelArrive('service', 0); await w(600); $('#modal').hidden = true; openServiceDesk(); await w(100);
      o.noReplayYet = ![...document.querySelectorAll('#modalCard button')].some(b => /再幫媽媽遊行/.test(b.textContent));
      [...document.querySelectorAll('#modalCard button')].find(b => /幫媽媽辦/.test(b.textContent)).click(); await w(300); await next(3); await w(1200);
      o.ask = /要不要幫媽媽來個小島遊行/.test(document.getElementById('modalCard').textContent);
      [...document.querySelectorAll('#modalCard button')].find(b => /小島遊行/.test(b.textContent)).click(); await w(300);
      let T = openParade.test; o.parade = !!T && T.crowd.length >= 5; T.cheer(0); T.cheer(0); T.cheer(1); o.cheers = T.S.cheers === 2 && T.crowd[0].cheer === 1;
      const b0 = G.bells; T.finish(); await w(300); o.paradeEnd = T.S.done && bdayState().pr.includes(x.key) && G.bells > b0;
      const fwb = [...document.querySelectorAll('#modalCard button')].find(b => /放煙火/.test(b.textContent)); o.fwBtn = !!fwb; fwb.click(); await w(300);
      let F = openBdayFireworks.test; F.launch(100, 60); await w(700); o.burst = F.S.parts.length > 0 && F.S.rockets.length === 0;
      for (let i = 0; i < 14; i++) F.launch(50 + i * 15, 80); o.finale = F.S.finale === true; await w(4600); o.fwEnd = F.S.done && bdayState().fw.includes(x.key);
      closeGameWindow(); $('#modal').hidden = true; openServiceDesk(); await w(100);
      const rp = [...document.querySelectorAll('#modalCard button')].find(b => /再幫媽媽遊行一次/.test(b.textContent)), rf = [...document.querySelectorAll('#modalCard button')].find(b => /再幫媽媽放一次煙火/.test(b.textContent)); o.replayBtns = !!rp && !!rf;
      rp.click(); await w(200); T = openParade.test; const pr0 = bdayState().pr.length; T.finish(); await w(300); o.noDoubleReward = bdayState().pr.length === pr0;
      const ag = [...document.querySelectorAll('#modalCard button')].find(b => /再遊行一次/.test(b.textContent)); o.againBtn = !!ag;
      closeGameWindow(); $('#modal').hidden = true;
      const kx = { id: 'kid', name: charName(), md: [9, 1], kid: true, key: 'kid@2026' }; openParade(kx); await w(200); o.kidBig = openParade.test.crowd.length >= 5; closeGameWindow(); $('#modal').hidden = true;
      famBdaySet('mom', [6, 16]);
      const bad = JSON.parse(JSON.stringify(G)); bad.bday.pr = ['mom@2026', 5]; bad.bday.fw = 'x'; const nb = normalizeSave(bad).bday; o.save = nb.pr.length === 1 && Array.isArray(nb.fw) && nb.fw.length === 0;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
