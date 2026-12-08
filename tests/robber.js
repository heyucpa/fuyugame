// 銀行搶匪：監視器找搶匪（點錯多一個線索）、金庫密碼（選錯會提醒）、小島追搶匪、結局搶匪道歉還錢、一天第一次 150 之後 40、警察點數、到銀行偶爾發生（一天一次）、銀行選單、存檔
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
      const nextAll = async () => { for (let i = 0; i < 10; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(150); } };
      const clean = () => { document.querySelectorAll('#vevScene').forEach(x => x.remove()); closeGameWindow(); $('#modal').hidden = true; };
      delete G.rob; const xp0 = rankXp('cop');
      // 🚨 監視器
      let b0 = G.bells; robAlarmStart('alarm'); await w(200); o.bigAlarm = vevScene.test.frames[0].big === true; await nextAll(); await w(200);
      const A = openRobAlarm.test; o.people = A.people.length === 6 && A.people.filter(p => p.rob).length === 1 && A.people.filter(p => p.f.every(Boolean)).length === 1;
      const d = A.people.find(p => !p.rob); A.tap(d.x, d.y - 20); await w(50); o.wrongMore = A.shown === 2 && !$('#modal').hidden;
      const r = A.people.find(p => p.rob); A.tap(r.x, r.y - 20); await w(1500); o.endScene = !!document.getElementById('vevScene') && /不准動/.test(vevScene.test.frames[0].text); await nextAll(); await w(200);
      o.reward1 = G.bells === b0 + 150 && rankXp('cop') === xp0 + 1 && G.rob.paid === 1;
      // 🔒 金庫
      b0 = G.bells; clean(); robAlarmStart('vault'); await w(200); await nextAll(); await w(200);
      const V = openRobVault.test; for (let k = 0; k < 3; k++) { const ans = V.R[k][2]; choiceWindow.test.pick((ans + 1) % 3); await w(60); o['vStay' + k] = V.k === k && !$('#modal').hidden; choiceWindow.test.pick(ans); await w(450); }
      o.vaultCode = /483/.test(vevScene.test.frames[0].text); await nextAll(); await w(300); await nextAll(); await w(200); o.reward2 = G.bells === b0 + 40;
      // 🏃 小島追搶匪
      clean(); G.islEv = { d: today(), n: 0, done: [] }; b0 = G.bells; islTownEvent('robber'); await w(200); await nextAll(); await w(200);
      for (let k = 0; k < 3; k++) { choiceWindow.test.pick(1); await w(60); choiceWindow.test.pick(0); await w(450); }
      await nextAll(); await w(200); o.island = G.bells === b0 + 40 && G.islEv.done.includes('robber');
      // 到銀行偶爾發生：自動測試的時候不會自己跳
      clean(); G.rob = { d: today(), n: 0 }; travelArrive('bank', 0); await w(2800); o.noAutoInTest = !document.getElementById('vevScene') || !/警報/.test(vevScene.test.frames[0].text);
      // 銀行選單
      clean(); o.menu = /抓銀行搶匪（看監視器）/.test(document.documentElement.outerHTML) || /抓銀行搶匪/.test([...document.scripts].map(s => s.textContent).join(''));
      // 存檔
      const sv = JSON.parse(JSON.stringify(G)); sv.rob = { d: today(), n: 'x', paid: 1, auto: 7, zz: 1 }; const n = normalizeSave(sv).rob; o.saveClean = n.n === 0 && n.paid === 1 && n.auto === undefined && n.zz === undefined;
      const sv2 = JSON.parse(JSON.stringify(G)); sv2.rob = { d: 5 }; o.saveBad = normalizeSave(sv2).rob === undefined;
      clean();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
