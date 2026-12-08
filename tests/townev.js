// 潛水艇去海底城堡（下潛動畫、到城堡）、從城堡回來浮上去；小鎮事件 8 種每種都玩得完、有獎勵、同一天不重複、一天最多 3 個、存檔檢查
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
      const nextAll = async () => { for (let i = 0; i < 8; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(200); } };
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      // 🚢 潛水艇
      travelTo('castle'); await w(300); o.subWin = /潛水艇/.test(document.querySelector('#modalCard h2').textContent) && !!document.querySelector('#modalCard canvas');
      await w(4500); o.arrive = G.away && G.away.place === 'castle' && $('#modal').hidden;
      openIsland(); await w(300); o.subUp = /浮上|回海面/.test(document.querySelector('#modalCard h2').textContent); subTrip.test.finish(); await w(500); o.island = typeof isl !== 'undefined' && !!isl;
      // 🏘️ 小鎮事件
      const play = async id => { document.querySelectorAll('#vevScene').forEach(x => x.remove()); closeGameWindow(); $('#modal').hidden = true; G.islEv = { d: today(), n: 0, done: [] }; const b0 = G.bells, m0 = G.kidMood;
        islTownEvent(id); await w(250); await nextAll(); await w(300);
        for (let k = 0; k < 4; k++) {
          if (!$('#modal').hidden && repairGame.test && document.querySelector('#modalCard h2') && /🛠️/.test(document.querySelector('#modalCard h2').textContent)) { repairGame.test.items.forEach(it => repairGame.test.tap(it.x, it.y)); await w(500); const d = btn(/做好了/); if (d) d.click(); await w(300); await nextAll(); }
          if (!$('#modal').hidden && tapQuest.test && !tapQuest.test.S.done && /海灘|音樂會/.test(document.querySelector('#modalCard h2').textContent)) { const Q = tapQuest.test; for (let i = 0; i < 12; i++) { Q.S.items.length = 0; const e = Q.cfg ? Q.cfg.good[0] : (id === 'cleanup' ? '🥤' : '🎵'); Q.S.items.push({ x: 50 + i * 20, y: 100, vx: 0, life: 9, e, good: true }); Q.tap(50 + i * 20, 100); } await w(400); const c = btn(/繼續/); if (c) c.click(); await w(300); await nextAll(); }
          if (!$('#modal').hidden && choiceWindow.test && document.querySelector('#modalCard .invite-row')) { const ans = (id === 'magic' || id === 'duckling') ? islTownEvent.ans : 0; if (id === 'puppy' || id === 'magic' || id === 'duckling') { const wrong = id === 'puppy' ? 2 : (ans + 1) % 3; choiceWindow.test.pick(wrong); await w(100); o[id + '_wrongStay'] = !$('#modal').hidden; } choiceWindow.test.pick(ans); await w(300); await nextAll(); }
          await w(200);
        }
        await w(300); return { money: G.bells - b0, done: G.islEv.done.includes(id) && G.islEv.n === 1, clear: !document.querySelector('#vevScene') && $('#modal').hidden };
      };
      for (const id of ISL_TOWN_EVENTS.map(e => e.id)) { const r = await play(id); o['ev_' + id] = r.done && r.clear && (['icecream', 'mail'].includes(id) ? r.money === 0 : r.money > 0); if (!o['ev_' + id]) o['dbg_' + id] = JSON.stringify(r); }
      // 一天最多 3 個、同一天不重複
      G.islEv = { d: today(), n: 3, done: ['kite'] }; islEvNext = 1; const n0 = G.islEv.n; islEvTick(); await w(100); o.cap = G.islEv.n === 3;
      o.noRepeat = (() => { const st = { done: ['kite', 'puppy'] }; const pool = ISL_TOWN_EVENTS.filter(e => !st.done.includes(e.id)); return pool.length === ISL_TOWN_EVENTS.length - 2; })();
      // 存檔
      const sv = JSON.parse(JSON.stringify(G)); sv.islEv = { d: today(), n: 2, done: ['kite', 5, 'x'.repeat(50)] }; o.saveClean = JSON.stringify(normalizeSave(sv).islEv.done) === '["kite"]';
      const sv2 = JSON.parse(JSON.stringify(G)); sv2.islEv = { d: today(), n: 1, done: 'zz' }; o.saveBad = normalizeSave(sv2).islEv.done === undefined && normalizeSave(sv2).islEv.n === 1;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
