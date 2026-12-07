// 吵架和好：跟爸媽吵架（發脾氣→冷靜時間→修補→和好、說感覺→短修補、想辦法）、不扣零用錢、更多吵架場景（選不好會提醒、一天最多 2 次）、服務處反映事情、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.pq; delete G.cf; delete G.rep; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      const nextAll = async () => { for (let i = 0; i < 6; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(200); } };
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      // 👨👩 發脾氣 → 冷靜 → 修補 → 和好
      const m0 = bondPts('mom'), b0 = G.bells; parentFightStart('mom', 'mess'); await w(200); o.pqDay = G.pq.d === today(); await nextAll(); await w(200);
      o.choices = !!btn(/發脾氣/) && !!btn(/說出我的感覺/) && !!btn(/一起想辦法/); btn(/發脾氣/).click(); await w(200); await nextAll(); await w(300);
      o.calm = /冷靜時間/.test(document.getElementById('modalCard').textContent); calmGame.test.end(); btn(/冷靜了/).click(); await w(300);
      o.repair = /收拾房間/.test(document.getElementById('modalCard').textContent); repairGame.test.items.forEach(it => repairGame.test.tap(it.x, it.y)); await w(500); btn(/做好了/).click(); await w(300);
      o.makeup = /對不起/.test(document.getElementById('vevScene').textContent); await nextAll(); o.noMoneyLost = G.bells >= b0 && bondPts('mom') === m0 + 1;
      // 😢 說感覺：修補比較短
      parentFightStart('dad', 'veggie'); await w(200); await nextAll(); btn(/說出我的感覺/).click(); await w(200); await nextAll(); await w(300); o.shortRepair = repairGame.test.items.length === 3;
      repairGame.test.items.forEach(it => repairGame.test.tap(it.x, it.y)); await w(500); btn(/做好了/).click(); await w(300); await nextAll();
      // 🤝 想辦法
      const d0 = bondPts('dad'); parentFightStart('dad', 'teeth'); await w(200); await nextAll(); btn(/一起想辦法/).click(); await w(200); o.ideas = !!btn(/邊刷牙邊唱歌/); btn(/邊刷牙邊唱歌/).click(); await w(200); await nextAll(); o.idea = bondPts('dad') === d0 + 2;
      // ③ 吵架場景：選不好的會提醒、選好的會和好
      const c = CONFLICTS.find(x => x.id === 'push'); conflictRun(c); await w(200); await nextAll(); await w(200);
      const bad = btn(/我也去推/); bad.click(); o.badHint = bad.disabled && /受傷/.test(document.getElementById('modalCard').textContent);
      btn(/叫大人/).click(); await w(300); o.endScene = /握握手/.test(document.getElementById('vevScene').textContent); await nextAll(); o.cfCount = G.cf.n === 1;
      if (G.pet.stage === 'egg') G.pet.stage = 'baby'; o.homeList = conflictPick(null, true).some(x => x.id === 'petbone'); o.placeList = conflictPick('park').length >= 3;
      conflictRun(CONFLICTS.find(x => x.id === 'petbone')); await w(200); await nextAll(); btn(/再拿一根骨頭/).click(); await w(200); await nextAll(); o.pet = G.cf.n === 2;
      conflictOnArrive.chance = 1; conflictOnArrive('park'); await w(3800); o.maxTwo = !document.getElementById('vevScene'); conflictOnArrive.chance = null;
      // ① 服務處反映
      travelArrive('service', 0); await w(600); $('#modal').hidden = true; document.querySelectorAll('#vevScene').forEach(x => x.remove()); openServiceDesk(); await w(100);
      btn(/我要反映事情/).click(); await w(100); btn(/亂丟垃圾/).click(); await w(100); o.ask = /有沒有先好好跟他說/.test(document.getElementById('modalCard').textContent);
      btn(/還沒有/).click(); await w(100); const nb = NEIGHBORS[0], f0 = G.friends[nb.id] || 0, b1 = G.bells; btn(new RegExp(nb.name)).click(); await w(300); await nextAll();
      o.report = G.rep === today() && (G.friends[nb.id] || 0) === f0 + 1 && G.bells === b1 + 50;
      const badS = JSON.parse(JSON.stringify(G)); badS.pq = 3; badS.cf = { d: 'x', n: -1 }; const ns = normalizeSave(badS); o.save = !('pq' in ns) && !('cf' in ns);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
