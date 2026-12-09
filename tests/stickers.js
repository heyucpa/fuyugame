// 聊天貼圖：20 個（平常 6 個＋更多）、沒有 Emoji 12 以後的字、對方照貼圖回話（爸媽和朋友不一樣）、送出有飛起來的動畫、點貼圖會跳、連續 3 個愛心有驚喜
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
      G.guide = 'done'; $('#modal').hidden = true; phRest.mom = 0; phRest.nb_abu = 0;
      o.count = PH_STK.length === 20 && PH_STK.every(e => PH_STK_SAY[e]);
      o.noNew = !/[\u{1FA70}-\u{1FAFF}\u{1F7E0}-\u{1F7EB}\u{1F90D}-\u{1F90F}\u{1F971}\u{1F97B}\u{1F9A5}-\u{1F9AA}\u{1F9AE}\u{1F9AF}\u{1F9BA}-\u{1F9BF}\u{1F9C3}-\u{1F9CA}\u{1F9CD}-\u{1F9CF}]/u.test(PH_STK.join(''));
      openPhone(); await w(100); openPhoneThread('mom'); await w(200);
      const sb = () => [...document.querySelectorAll('#phoneWrap .ph-stk button')];
      o.six = sb().length === 7 && sb().some(b => /更多/.test(b.textContent));
      sb().find(b => /更多/.test(b.textContent)).click(); await w(50); o.all = sb().length === 21;
      const txt = () => document.getElementById('phoneWrap').textContent;
      sb().find(b => b.textContent === '😢').click(); await w(80); o.fly = !!document.querySelector('#phoneWrap .ph-stk-fly');
      await w(2600); o.momComfort = PH_STK_SAY['😢'][0].some(x => txt().includes(x));
      for (let i = 0; i < 3; i++) { sb().find(b => b.textContent === '❤️').click(); await w(2600); }
      o.hearts = /愛心滿滿/.test(txt());
      const st = [...document.querySelectorAll('#phoneWrap .ph-bub.stk')].pop(); st.click(); await w(50); o.hop = st.classList.contains('ph-stk-hop');
      openPhoneThread('nb_abu'); await w(200); [...document.querySelectorAll('#phoneWrap .ph-stk button')].find(b => b.textContent === '😆').click(); await w(2600); o.friendReply = PH_STK_SAY['😆'][1].some(x => txt().includes(x));
      closePhone();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
