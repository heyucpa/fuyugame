// 🔇 事件進行中背景音樂安靜（家長 12/23）：劇情畫面打開、或事件提示列還在 → 安靜；結束 → 恢復；劇情不換配樂；小遊戲自己關的音樂不會被打開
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
