// 小島居民分成兩隊吵架：任務裡有三件、選不公平的會提醒、選公平的辦法或辦友誼賽、全島和好大會（居民友情 +1、💰500）、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.iwar; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      const nextAll = async () => { for (let i = 0; i < 8; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(200); } };
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      o.quests = iwarQuests().length === 3 && questList().some(q => q.kind === 'iwar');
      iwarPlay('pool'); await w(200); await nextAll(); await w(200); const bad = btn(/鎖起來/); bad.click(); o.hint = bad.disabled; const team = iwarTeams(ISLAND_WARS[1]).flat(), f0 = team.map(n => G.friends[n.id] || 0), b0 = G.bells;
      btn(/輪流/).click(); await w(200); await nextAll(); o.done = G.iwar.pool === 'done' && G.bells >= b0 + 500 && team.every((n, i) => (G.friends[n.id] || 0) >= f0[i] + 1) && !iwarQuests().some(q => q.id === 'pool');
      iwarPlay('noise'); await w(200); await nextAll(); await w(200); btn(/辦一場/).click(); await w(300); const T = tapQuest.test; for (let i = 0; i < 10; i++) { T.S.items.length = 0; T.S.items.push({ x: 40 + i * 25, y: 100, vx: 0, life: 9, e: '💗', good: true }); T.tap(40 + i * 25, 100); } await w(400); btn(/繼續/).click(); await w(200); await nextAll();
      o.contest = G.iwar.noise === 'done';
      const badS = JSON.parse(JSON.stringify(G)); badS.iwar = { pool: 'done', x: 1 }; o.save = normalizeSave(badS).iwar.pool === 'done' && !('x' in normalizeSave(badS).iwar);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
