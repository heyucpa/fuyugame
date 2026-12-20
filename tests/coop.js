const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1000, height: 600 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../coop.html'), { timeout: 60000 }); await p.waitForTimeout(500);
  const o = await p.evaluate(async () => { const o = {}, C = COOP, T = 32; C.paused = true;
    const run = (sec, keys) => { Object.keys(C.keys).forEach(k => { C.keys[k] = false; }); Object.assign(C.keys, keys || {}); for (let i = 0; i < sec * 60; i++) C.step(1 / 60); Object.keys(C.keys).forEach(k => { C.keys[k] = false; }); };
    const put = (pl, col, row) => { pl.x = col * T + 4; pl.y = row * T + 2; pl.vx = 0; pl.vy = 0; };
    const onTop = (pl, row) => Math.abs(pl.y + pl.h - row * T) <= 1;
    C.setMode('duo');
    // 1：走路、拿鑰匙、開門、兩個人都到門口就過關
    C.load(0); run(.3); const L0 = C.L; o.walk = (() => { const x0 = L0.P[1].x; run(.5, { ArrowRight: true }); return L0.P[1].x > x0 + 50; })();
    put(L0.P[0], 15, 8); put(L0.P[1], 12, 9); run(.3); run(.4, { KeyD: true }); o.key = L0.key.holder === L0.P[0];
    put(L0.P[0], 23, 9); run(.2); o.open = L0.open; put(L0.P[1], 23, 9); L0.P[1].x = L0.P[0].x; L0.P[1].y = L0.P[0].y - 40; run(1); o.win = C.won;
    // 2：疊羅漢：一個人跳不上去，站在夥伴頭上才跳得上去
    C.load(1); let L = C.L; put(L.P[0], 10, 9); put(L.P[1], 6, 9); run(.3); run(.25, { KeyW: true, KeyD: true }); run(.8, { KeyD: true }); o.aloneNo = !onTop(L.P[0], 8);
    put(L.P[1], 11, 9); put(L.P[0], 11, 8); L.P[0].y = L.P[1].y - L.P[0].h; run(.3); o.standHead = L.P[0].ride === L.P[1];
    run(.2, { ArrowLeft: true }); o.ride = Math.abs(L.P[0].x - L.P[1].x) < 8;
    run(.2, { ArrowRight: true }); run(.3); run(.9, { KeyW: true, KeyD: true }); o.stack = onTop(L.P[0], 8);
    // 3：按住按鈕，柵欄打開
    C.load(2); L = C.L; put(L.P[0], 6, 9); put(L.P[1], 12, 9); run(.3); o.btn = L.btns[0].on; run(1.2, { ArrowRight: true }); o.gate = L.P[1].x > 15 * T;
    put(L.P[0], 3, 9); run(.3); run(1.2, { ArrowLeft: true }); o.gateClosed = L.P[1].x >= 15 * T - 4;
    // 4：橋：按著才有橋，沒按會掉下去（回到起點）
    C.load(3); L = C.L; put(L.P[0], 7, 9); run(.5, { KeyD: true }); run(1.5, { KeyD: true }); o.fall = L.P[0].x < 9 * T;
    put(L.P[1], 5, 9); put(L.P[0], 7, 9); run(.3); run(1.6, { KeyD: true }); o.bridge = L.P[0].x > 14 * T && L.P[0].y < 10 * T;
    // 5：彈簧床
    C.load(4); L = C.L; put(L.P[0], 8, 9); run(.2); run(1.2, { KeyD: true }); o.spring = onTop(L.P[0], 4);
    // 6：推箱子到高台旁，踩箱子跳上去
    C.load(5); L = C.L; put(L.P[0], 5, 9); run(3, { KeyD: true }); const bx = L.boxes[0]; o.push = bx.x + bx.w >= 14 * T - 2;
    run(.1); run(.2, { KeyA: true }); run(.2, { KeyD: true, KeyW: true }); run(.6, { KeyW: true, KeyD: true }); run(.5, { KeyD: true }); o.boxJump = onTop(L.P[0], 8);
    // 7：大石頭：一個人推不動，兩個人一起推得動；一個人玩的時候推得動
    C.load(6); L = C.L; const W0 = L.boxes[0].x; put(L.P[0], 6, 9); put(L.P[1], 2, 9); run(1, { KeyD: true }); o.heavyNo = L.boxes[0].x === W0;
    put(L.P[1], 5, 9); L.P[1].x = L.P[0].x - L.P[1].w; run(1, { KeyD: true, ArrowRight: true }); o.heavyYes = L.boxes[0].x > W0 + 20;
    C.setMode('solo'); C.load(6); L = C.L; const W1 = L.boxes[0].x; put(L.P[0], 6, 9); run(1, { KeyD: true }); o.heavySolo = L.boxes[0].x > W1 + 20; C.setMode('duo');
    // 8：箱子＋疊羅漢才拿得到高高的鑰匙
    C.load(7); L = C.L; const bb = L.boxes[0]; bb.x = 12 * T + 1; put(L.P[1], 12, 8); L.P[1].y = bb.y - L.P[1].h; put(L.P[0], 12, 7); L.P[0].y = L.P[1].y - L.P[0].h; run(.4);
    run(.2, { KeyW: true }); run(.7, { KeyD: true }); o.boxStack = onTop(L.P[0], 7);
    put(L.P[0], 12, 9); put(L.P[1], 3, 9); bb.x = 6 * T + 1; run(.3); put(L.P[1], 12, 9); put(L.P[0], 12, 8); L.P[0].y = L.P[1].y - L.P[0].h; run(.3); run(.2, { KeyW: true }); run(.7, { KeyD: true }); o.stackNo = !onTop(L.P[0], 7);
    // 掉下去回到旗子
    C.load(8); L = C.L; put(L.P[0], 16, 9); run(.2); o.flag = L.flags[0].got; L.P[0].y = 400; run(.1); o.cp = L.P[0].x > 15 * T && L.P[0].x < 17 * T;
    // 一個人玩：換人
    C.setMode('solo'); C.load(0); L = C.L; const a0 = C.active; C.swap(); o.swap = C.active !== a0; const x1 = L.P[1].x; run(.5, { ArrowRight: true }); o.soloMove = L.P[1].x > x1 + 40; C.setMode('duo');
    return o; });
  await b.close();
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  process.exit(ok ? 0 : 1);
})();
