// 照顧寵物：照顧選單、湯匙餵（張嘴才餵得進、不喜歡的會轉頭）、刷牙、梳毛剪指甲、檢查身體（找心跳、藏藥）、哄睡覺；洗澡小狀況（肚子餓、葉子、想跑掉）和玩具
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
      G.guide = 'done'; $('#modal').hidden = true; if (G.pet.stage === 'egg') G.pet.stage = 'kid'; const cx = () => document.querySelector('.game-card').textContent;
      document.getElementById('btnCare').click(); await w(150); o.menu = ['用湯匙餵', '刷牙', '梳毛', '檢查身體', '哄睡覺', '洗澡'].every(x => cx().includes(x));
      const L = petLikes(G.pet); o.likes = !!L.love && !!L.hate && L.love !== L.hate;
      const other = FOODS.find(f => !f.potion && f.id !== L.love && f.id !== L.hate).id;
      G.food = { [other]: 2, [L.hate]: 1 }; close(); openPetSpoon(other); await w(100); let S = openPetSpoon.test;
      S.setT(1.5); S.feed(); await w(100); o.closedNo = S.bites === 0;
      for (let i = 0; i < 3; i++) { S.setT(0.2); S.feed(); await w(1500); } o.spoonDone = S.done && G.food[other] === 1;
      close(); openPetSpoon(other); S = openPetSpoon.test; const m0 = G.pet.mood; for (let i = 0; i < 3; i++) { S.setT(0.2); if (i === 2) G.food = {}; S.feed(); await w(1500); } o.spoonGone = S.done && G.pet.mood <= m0 && /已經沒有了/.test(document.body.textContent); G.food = { [other]: 2, [L.hate]: 1 };
      G.pet.lastTick = Date.now() + 3600000; G.kid.lastTick = Date.now() + 3600000; petTick(); o.clockBack = G.pet.lastTick <= Date.now() && G.kid.lastTick <= Date.now();
      close(); openPetSpoon(L.hate); S = openPetSpoon.test; S.setT(0.2); S.feed(); await w(100); o.hateTurn = S.refused === 1 && S.bites === 0; close();
      openPetTeeth(); await w(100); const Tt = openPetTeeth.test; for (let k = 0; k < 12; k++) Tt.teeth.forEach(q => Tt.brush(q.x, q.r ? q.y - 8 : q.y + 6)); Tt.rinse(); await w(1700); o.teeth = Tt.done; close();
      openPetGroom(); await w(100); const Gm = openPetGroom.test; Gm.tufts.forEach(q => Gm.comb(q.x, q.y)); o.combed = Gm.phase === 'nails'; Gm.nails.forEach(q => Gm.cut(q.x, q.y - 4)); o.groom = Gm.done; close();
      openPetVet(); await w(100); const V = openPetVet.test; V.toTemp(); V.toMed(); const btn = [...V.opts.children]; btn[0].click(); o.spit = !V.done; btn[1].click(); await w(1400); o.vet = V.done && /好多了/.test(cx()); close();
      openPetSleep(); await w(100); const Sl = openPetSleep.test; Sl.cover(); Sl.lightOff(); Sl.sing(); const cv = document.querySelector('.game-card canvas'), rc = cv.getBoundingClientRect();
      cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: rc.left + 100 * rc.width / 340, clientY: rc.top + 100 * rc.height / 240, bubbles: true, pointerId: 1 })); await w(1900); o.sleep = Sl.done && /晚安/.test(cx()); close();
      openPetBathGame(); await w(100); let B = openPetBathGame.test; B.setSit('hungry'); B.cells.forEach(c => B.rub(c.x, c.y)); await w(1400); o.hungry = B.hungry === true;
      const s1 = B.step; B.cells.forEach(c => B.rub(c.x, c.y)); o.hungryBlocks = B.step === s1; B.tapToy(40, 206 - 26); o.fed = !B.hungry; close();
      openPetBathGame(); await w(100); B = openPetBathGame.test; B.setSit('escape'); B.cells.forEach(c => B.rub(c.x, c.y)); B.cells.forEach(c => B.rub(c.x, c.y)); B.setTemp('warm'); o.escape = B.wiggle === 3;
      for (let i = 0; i < 3; i++) B.tapToy(170, 160); o.calm = B.wiggle === 0; close();
      openPetBathGame(); await w(100); B = openPetBathGame.test; B.setSit('leaf'); o.leaf = B.leaf; close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
