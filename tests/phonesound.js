// 電話聲：打出去有嘟——嘟——的等待聲、接起來嗶一聲、掛掉嘟嘟嘟；沒接會響好幾聲；有人打來是鈴鈴鈴的鈴聲；打電話時背景音樂先停、掛掉放回來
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
      const heard = []; const real = Sound.play; Sound.play = (k, ...a) => { heard.push(k); return real.call(Sound, k, ...a); };
      phoneNoAnswer.force = false; phoneCallOut('racer'); await w(200); o.ringback = heard.includes('ringback'); await w(3400);
      o.pickup = heard.includes('pickup') && phoneCallScreen.test.state === 'talk';
      [...document.querySelectorAll('#phoneWrap .ph-no')].slice(-1)[0].click(); await w(100); o.hangup = heard.includes('hangup'); closePhone();
      heard.length = 0; phoneNoAnswer.force = true; phoneCallOut('racer'); await w(3300); o.twoRings = heard.filter(k => k === 'ringback').length >= 2; closePhone(); phoneNoAnswer.force = null;
      heard.length = 0; phoneRing('mom'); await w(600); o.ringtone = heard.includes('phoneRing') && !heard.includes('note'); phoneCallScreen.test.accept(); o.answer = heard.includes('pickup'); closePhone();
      Sound.duck(false); phoneNoAnswer.force = false; phoneCallOut('racer'); await w(100); o.musicOff = Sound.isDucked() === true; await w(3500);
      [...document.querySelectorAll('#phoneWrap .ph-no')].slice(-1)[0].click(); await w(900); o.musicBack = Sound.isDucked() === false; closePhone();
      phoneRing('mom'); await w(100); o.ringOff = Sound.isDucked(); closePhone(); o.closeBack = !Sound.isDucked();
      Sound.duck(true); phoneRing('mom'); await w(100); closePhone(); o.keepGameDuck = Sound.isDucked() === true; Sound.duck(false); phoneNoAnswer.force = null;
      Sound.play = real;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
