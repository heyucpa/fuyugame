// 🔇 事件進行中背景音樂安靜（家長 12/23；12/26：肚子餓的聲音也關、小偷鼠／救護車任務也算事件）：劇情畫面打開、或事件提示列還在 → 安靜；結束 → 恢復；劇情不換配樂；小遊戲自己關的音樂不會被打開
// 🙈 雲端密碼輸入框打字顯示 ●●●（不是 type=password），按 👀 看 3 秒再遮回去
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1000, height: 760 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try {
      G.guide = 'done'; $('#modal').hidden = true; Sound.duck(false); const sp0 = Sound.special();
      o.quietOff0 = !Sound.isDucked();
      vevScene([{ text: '朋友：不好了！', draw: () => {} }, { text: '下一頁', draw: () => {} }], () => {}); await w(500);
      o.sceneQuiet = Sound.isDucked() && Sound.special() === sp0;
      vevScene.test.close(); await w(500); o.backOn = !Sound.isDucked();
      // 事件提示列（vev 還在、沒有劇情畫面）也要安靜
      G.away = null; G.vev = {}; NEIGHBORS.forEach(n => { G.friends[n.id] = 3; }); window.showcase = () => null;
      vis.who = null; vis.state = 'none'; visitorArrive(performance.now()); vis.alpha = 1; vis.a.path = []; vevStart('sick'); await w(200);
      for (let i = 0; i < 5 && document.getElementById('vevScene'); i++) { vevScene.test.close(); await w(150); }
      await w(400); o.barQuiet = !!vev && Sound.isDucked();
      vev = null; try { vevBar(); } catch (e) {} await w(500); o.eventEndOn = !Sound.isDucked();
      // 小遊戲自己關的音樂：事件結束不會被打開
      Sound.duck(true); vevScene([{ text: 'x', draw: () => {} }], () => {}); await w(400); vevScene.test.close(); await w(500); o.gameDuckKept = Sound.isDucked(); Sound.duck(false);
      // 🍙 事件進行中，小可愛肚子餓也不說、不發出難過的聲音（家長 12/26）
      G.kid.hunger = 10; const said = [], played = []; const fs0 = window.fufuSay, play0 = Sound.play; window.fufuSay = (x) => said.push(x); Sound.play = (k) => { played.push(k); };
      vevScene([{ text: 'x', draw: () => {} }], () => {}); await w(100); for (let k = 0; k < 40; k++) fufuWander(curRoom());
      o.noHungerInEvent = said.length === 0 && !played.includes('petSad'); vevScene.test.close(); await w(100);
      for (let k = 0; k < 40; k++) fufuWander(curRoom()); o.hungerBack = said.length > 0;
      window.fufuSay = fs0; Sound.play = play0; await w(400);
      // 🐭 小偷鼠跑進家裡：背景音樂也安靜
      G.away = null; const room = curRoom(); room.items = [{ uid: 8801, id: 'dining_table', x: 2, y: 2, rot: 0, top: 'flower_vase' }]; thiefState().day = ''; const started = thiefStart(true); await w(500); o.thiefQuiet = !!started && thiefAct.on && Sound.isDucked(); thiefAct.on = false; await w(500); o.thiefBack = !Sound.isDucked();   /* 真的叫小偷鼠進來（只把旗標打開，遊戲會發現沒有小偷馬上關掉） */
      // 開著一般視窗（商店之類，不是事件）：背景音樂不能被這條規則關掉（12/26 曾經跟 evBusy 撞名，佈置、參觀時也被關）
      Sound.duck(false); openTab('shop'); $('#modal').hidden = false; await w(600); o.notEventKeepsMusic = !Sound.isDucked() && typeof evNow === 'function'; $('#modal').hidden = true;
      // 🎣 小島上釣魚：背景音樂安靜，收竿就恢復
      openIsland(); await w(1200); $('#modal').hidden = true; Sound.duck(false); isl.act = { kind: 'fish', phase: 'cast', t0: performance.now(), wx: isl.x, wy: isl.y + 1, biteAt: performance.now() + 1e6 }; await w(600);
      o.fishQuiet = Sound.isDucked(); isl.act = null; await w(600); o.fishBack = !Sound.isDucked(); closeIsland(); await w(200);
      // 🙈 密碼框
      window.START_TEST = 1; startScreen(true); startScreen.test.cloud.click(); await w(200);
      const inp = startScreen.test.inp; o.notPwType = inp.type !== 'password';
      const sec = () => { const cs = getComputedStyle(inp); return (cs.webkitTextSecurity || cs.getPropertyValue('-webkit-text-security')) === 'disc'; };
      o.masked = sec(); document.querySelector('#startScr .st-eye').click(); await w(100); o.eyeShows = !sec(); await w(3200); o.remask = sec();
      document.getElementById('startScr').remove(); introPlaying = false;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
