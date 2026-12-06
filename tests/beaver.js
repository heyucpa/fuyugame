// 河狸森林：地點、故事、森林救援（噴水熄火救 5 隻）、清理河川（撈垃圾、不撈小魚）、蓋水壩（疊 8 根、掉下扣命）、河狸派對、消防員來電、存檔；表情：吵架頭像生氣、被罵難過、哭哭傳 sad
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.beaver; delete G.phone;
      const next = async n => { for (let i = 0; i < n; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); } };
      o.place = !!PLACES.beaver && HOSTS.beaver_chief.beaver === true && placeIsle('beaver') === '河狸森林・坐小船' && BEAVER_KIDS.length === 5;
      travelArrive('beaver', 0); await w(800); $('#modal').hidden = true; o.arrived = G.away.place === 'beaver';
      beaverIntro(); await w(200); await next(4); o.intro = beaverState().intro === 1;
      openBeaverFire(); await w(200); let T = openBeaverFire.test; const f0 = T.fires[0]; T.spray(f0.x, f0.y - 10); o.fireHit = f0.hp === 2;
      T.fires.forEach(f => { while (f.hp > 0) T.spray(f.x, f.y - 10); }); o.saved = T.S.saved === 5 && T.bvs.every(v => v.safe); await w(1200); o.fireDone = beaverState().fire >= 1;
      openBeaverRiver(); await w(200); T = openBeaverRiver.test; T.S.items.push({ x: 100, y: 150, v: 0, e: '🥤', fish: false }, { x: 200, y: 150, v: 0, e: '🐟', fish: true }); T.tap(100, 150); T.tap(200, 150); o.river = T.S.got === 1 && T.S.oops === 1;
      T.S.got = 20; T.finish(); o.riverDone = beaverState().river === 3;
      openBeaverDam(); await w(200); T = openBeaverDam.test; T.S.x = T.S.stack[0] + 200; T.drop(); o.damMiss = T.S.lives === 2; await w(300); T.S.fall = null;
      for (let i = 0; i < 8; i++) { T.S.x = T.S.stack[T.S.stack.length - 1] + 5; T.drop(); } await w(900); o.dam = T.S.stack.length === 9 && beaverState().dam === 2;
      closeGameWindow(); $('#modal').hidden = true; const b0 = G.bells; beaverParty(); await w(200); await next(3); o.party = beaverState().party === 1 && G.bells === b0 + 600;
      o.fireman = PHONE_PEOPLE.find(p => p.id === 'fireman').topics.some(t => t.go === 'beaverfire') && !!PH_GO.beaverfire;
      const bad = JSON.parse(JSON.stringify(G)); bad.beaver = { fire: 9, river: 'x', dam: 2, party: 1 }; const nb = normalizeSave(bad).beaver; o.save = nb.fire === 0 && nb.river === 0 && nb.dam === 2 && nb.party === 1;
      // 😠😢 表情：吵架中的頭像是生氣的、被罵的頭像難過、場景裡傳 sad
      const fid = 'nb_' + NEIGHBORS[1].id; phoneFightStart(fid); o.angryAv = phMoodLook(phonePerson(fid)).angry === true;
      const P2 = phonePerson('nb_' + NEIGHBORS[2].id); openPhoneThread(P2.id); await w(100); openPhoneThread.test.sendText('你是笨蛋'); await w(2500); o.sadAv = phMoodLook(P2).sad === true; closePhone();
      let seen = null; const real = drawNeighbor; drawNeighbor = (g, n, look) => { seen = look; return real(g, n, look); };
      const c = document.createElement('canvas').getContext('2d'); vevNb(c, NEIGHBORS[0], 50, 50, 1, { cry: true }); o.cry = !!seen && seen.sad === true; vevNb(c, NEIGHBORS[0], 50, 50, 1, { scared: true }); o.scaredPass = seen.scared === true; drawNeighbor = real;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
