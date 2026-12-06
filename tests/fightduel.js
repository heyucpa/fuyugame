// 吵架後出門遇到朋友：比一場（猜拳、快快按、拔河、比反應），比完和好、手機收到和好訊息、沒吵架就不會遇到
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.phone; const nb = NEIGHBORS[1], fid = 'nb_' + nb.id;
      const next = async n => { for (let i = 0; i < n; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); } };
      phoneFightStart(fid); fightOnArrive.chance = 1; travelArrive('park', 0); await w(600); $('#modal').hidden = true; await w(2400);
      o.meet = !!document.getElementById('vevScene') && /比一場|遇到/.test(document.getElementById('vevScene').textContent); await next(2); await w(200);
      o.duelOpen = !$('#modal').hidden && /⚔️/.test(document.getElementById('modalCard').textContent) && !!fightDuel.test;
      fightDuel.test.finish(true); await w(100); const mk = [...document.querySelectorAll('#modalCard button')].find(b => /和好/.test(b.textContent)); o.mkBtn = !!mk;
      const f0 = G.friends[nb.id] || 0, b0 = G.bells; mk.click(); await w(300); await next(3);
      o.madeUp = !phoneFight(fid) && (G.friends[nb.id] || 0) === f0 + 2 && G.bells === b0 + 200 && G.phone.th[fid].some(m => /和好/.test(m[1]));
      fightOnArrive.chance = 1; travelArrive('park', 0); await w(3000); o.noFightNoMeet = !document.getElementById('vevScene');
      $('#modal').hidden = true;
      phoneFightStart(fid); fightDuel(fid, 'rps'); for (let i = 0; i < 30 && !fightDuel.test.state.done; i++) fightDuel.test.play('✊'); o.rps = fightDuel.test.state.done && (fightDuel.test.state.me === 2 || fightDuel.test.state.him === 2);
      fightDuel(fid, 'tap'); for (let i = 0; i < 30; i++) fightDuel.test.tap(); await w(5600); o.tap = fightDuel.test.state.done && fightDuel.test.state.me === 30 && /贏了/.test(document.getElementById('modalCard').textContent);
      fightDuel(fid, 'tug'); for (let i = 0; i < 20; i++) fightDuel.test.pull(); o.tug = fightDuel.test.state.done && fightDuel.test.state.me === 1;
      fightDuel(fid, 'tug'); await w(4500); o.tugLose = fightDuel.test.state.done && fightDuel.test.state.him === 1;
      fightDuel(fid, 'react'); const T = fightDuel.test; T.hit(); o.early = T.state.me === 0; for (let i = 0; i < 40 && !T.go(); i++) await w(100); T.hit(); o.react = T.state.me === 1;
      closeGameWindow(); $('#modal').hidden = true; fightOnArrive.chance = null;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
