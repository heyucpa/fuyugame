// 王子生日（6/8 世界海洋日、不跟爸爸同一天、送禮物、大舞會一年一次）、潛水艇（撿珍珠、水母扣命、到城堡）、小可愛難過的臉（朋友生氣/比賽輸了/照片刪掉，抱寵物或吃點心就好）、寵物嘟嘴與照顧完轉圈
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.castle; delete G.phone;
      const next = async n => { for (let i = 0; i < n; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); } };
      o.princeDay = BDAY_FIXED.prince.join('/') === '6/8' && BDAY_FIXED.dad.join('/') === '12/7';
      const d = new Date(); BDAY_FIXED.prince = [d.getMonth() + 1, d.getDate()]; o.on = princeBdayOn() && !princeBdayDone();
      travelArrive('castle', 0); await w(700); $('#modal').hidden = true; host.n = HOSTS.prince;
      princeBdayBall(); await w(100); const gb = [...document.querySelectorAll('#modalCard button')].find(b => /生日蛋糕/.test(b.textContent)); o.gifts = !!gb; const b0 = G.bells; gb.click(); await w(300); await next(3);
      o.ball = princeBdayDone() && G.bells === b0 + 500; princeBdayScene('💐', '一束花'); await w(200); await next(3); o.once = G.bells === b0 + 500;
      BDAY_FIXED.prince = [6, 8];
      openSubmarine(true); await w(300); const T = openSubmarine.test; T.S.items.push({ x: 70, y: T.S.y, k: 'p' }); await w(150); o.pearl = T.S.pearls >= 1;
      T.S.items.push({ x: 70, y: T.S.y, k: 'j' }); await w(150); o.jelly = T.S.hp === 2 && T.S.hurt > 0; T.S.t = 40; await w(200);
      o.subDone = T.S.done && castleState().sub >= 1 && [...document.querySelectorAll('#modalCard button')].some(b => /進城堡/.test(b.textContent));
      closeGameWindow(); $('#modal').hidden = true;
      // 😢 小可愛的心情
      kidBlue = null; fufu.faceUntil = 0; kidBlueStart('比賽輸了'); o.sad = kidFace() === 'worried';
      o.cureEat = kidBlueCure('eat') === true && kidFace() !== 'worried';
      kidBlueStart('照片不見了'); pet.press = { t0: performance.now(), x0: 0, y0: 0, dragX: 0, moved: false }; petPressEnd(performance.now()); o.curePet = !kidBlue;
      phoneFightStart('nb_' + NEIGHBORS[2].id); o.fightSad = !!kidBlue; kidBlue = null;
      // 🐶 寵物的心情：嘟嘴、照顧完轉圈
      let seen = null; const real = drawCreature; drawCreature = (g, sp, look) => { seen = look; return real(g, sp, look); };
      G.pet.mood = 10; G.pet.hunger = 50; G.pet.clean = 80; const c = document.createElement('canvas').getContext('2d'); try { drawPetActorBody(c, pet, G.pet); } catch (e) {} o.pout = !!seen && seen.pout === true && seen.sad === true; drawCreature = real;
      const fid = Object.keys(FOOD_BY_ID)[0]; G.food[fid] = 1; feedPet(fid); await w(50); o.spin = pet.spinUntil > performance.now();
      const bad = JSON.parse(JSON.stringify(G)); bad.castle.pb = 'xx'; bad.castle.sub = -1; const nc = normalizeSave(bad).castle; o.save = !('pb' in nc) && !('sub' in nc) && normalizeSave(JSON.parse(JSON.stringify(G))).castle.pb === String(new Date().getFullYear());
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
