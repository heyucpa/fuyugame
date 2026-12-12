// 電話裡真的聊天：按「想跟你聊天」對方會說話題、三個回答可以選、可以再聊一下或掰掰、最多 4 輪就說要去忙；一般電話回完也可以再聊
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.phone;
      const btn = re => [...document.querySelectorAll('#phoneWrap .ph-ch button')].find(b => re.test(b.textContent));
      const waitBtn = async re => { for (let i = 0; i < 70 && !btn(re); i++) await w(200); return btn(re); };
      phoneNoAnswer.force = false; phoneCallOut('service'); const chat = await waitBtn(/想跟你聊天/); o.offer = !!chat; chat.click(); await w(1600);
      const topicLine = document.querySelector('#phoneWrap .ph-line').textContent; { const P0 = phonePerson('service'), pools = [].concat(PHONE_PEOPLE.find(p => p.id === 'service').topics || [], (typeof phStoriesFor === 'function' ? phStoriesFor(P0) : []) || [], (typeof PHONE_DEEP_TOPICS !== 'undefined' && PHONE_DEEP_TOPICS.service) || []); o.topic = topicLine.length > 4 && (pools.some(T => T && phoneFill(T.m, P0) === topicLine) || /服務處|島上|居民|小島/.test(topicLine)); }   // 話題也可能來自分岔故事
      await w(1400); const opts = [...document.querySelectorAll('#phoneWrap .ph-ch button')]; o.choices = opts.length >= 3; opts[0].click(); await w(300);
      const more = await waitBtn(/再聊一下/); o.more = !!more && !!btn(/掰掰/) && phoneCallScreen.test.state === 'talk';
      for (let r = 0; r < 4; r++) { const m = await waitBtn(/再聊一下/); if (!m) break; m.click(); await w(3000); const c = document.querySelector('#phoneWrap .ph-ch button'); if (c && !/再聊|掰掰/.test(c.textContent)) c.click(); await w(300); }
      for (let i = 0; i < 20 && phoneCallScreen.test.state === 'talk'; i++) await w(300); o.endsAfter4 = phoneCallScreen.test.state === 'end'; closePhone();
      phoneCallOut('mom'); const m1 = await waitBtn(/./); if (m1) m1.click(); const mm = await waitBtn(/再聊一下/); o.momMore = !!mm; const bb = btn(/掰掰/); bb.click(); await w(2000); o.bye = phoneCallScreen.test.state === 'end'; closePhone();
      phoneCallOut('police'); const pg = await waitBtn(/我先玩別的/); pg.click(); const pm = await waitBtn(/再聊一下/); o.policeMore = !!pm; closePhone(); phoneNoAnswer.force = null;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
