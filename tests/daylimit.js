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
      G.guide = 'done'; close(); localStorage.removeItem(REST_STATE_KEY);
      o.defaultDay = restCfg().mode === 'day' && restCfg().daily === 30;
      saveRestCfg(Object.assign(restCfg(), { on: true, mode: 'day', daily: 15, who: 'dad', pin: '' }));
      const toasts = []; const rt = toast; toast = m => { toasts.push(m); };
      const t0 = Date.now(); for (let i = 0; i <= 9 * 60; i++) restTick(t0 + i * 1000, true);
      o.noBadgeEarly = !document.getElementById('dayLeft') && !toasts.some(m => /5 分鐘/.test(m));
      for (let i = 9 * 60 + 1; i <= 10 * 60 + 2; i++) restTick(t0 + i * 1000, true);
      o.warn5 = toasts.some(m => /爸爸：再 5 分鐘/.test(m)) && /還可以玩 4:5/.test((document.getElementById('dayLeft') || {}).textContent || '');
      for (let i = 10 * 60 + 3; i <= 14 * 60 + 2; i++) restTick(t0 + i * 1000, true);
      o.warn1 = toasts.some(m => /最後 1 分鐘/.test(m)) && document.getElementById('dayLeft').classList.contains('last');
      G.bells = (G.bells || 0) + 777;
      for (let i = 14 * 60 + 3; i <= 15 * 60 + 2; i++) restTick(t0 + i * 1000, true); toast = rt;
      o.badgeGone = !document.getElementById('dayLeft');
      { const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); o.savedAtLock = !!raw && Math.abs((raw.bells || 0) - (G.bells || 0)) < 1; }
      const ov = document.getElementById('restOverlay');
      o.locked = resting && ov && !ov.hidden && ov.dataset.mode === 'day';
      o.dadSays = /爸爸/.test(ov.querySelector('.rest-title').textContent) && /改天再玩/.test(ov.querySelector('.rest-tips').textContent) && /掰掰/.test(ov.querySelector('.rest-time').textContent);
      o.pic = !!ov.querySelector('.rest-pic canvas');
      o.untilMidnight = restState().restUntil === restMidnight(t0 + 900000);
      restTick(t0 + 1000 * 2000, true); o.stillLocked = resting;
      G.calmStamp = 6; G.calmStampD = ''; const w0 = G.wardrobe.length, inv0 = Object.values(G.inv).reduce((a, b) => a + b, 0);
      ov.querySelector('.rest-bye').click(); o.saved = /改天見/.test(ov.querySelector('.rest-title').textContent);
      o.stamp7 = G.calmStamp === 7 && /蓋滿 7 個/.test(ov.querySelector('.rest-stamp').textContent) && (G.wardrobe.length > w0 || Object.values(G.inv).reduce((a, b) => a + b, 0) > inv0);
      o.oncePerDay = (G.calmStampD = today(), calmStampGive() === '' && G.calmStamp === 7);
      ov.querySelector('.rest-parent').click(); await w(50);
      const xb = [...ov.querySelectorAll('.rest-extra button')]; o.choices = !ov.querySelector('.rest-extra').hidden && xb.some(b => /10 分鐘/.test(b.textContent)) && xb.some(b => /30 分鐘/.test(b.textContent));
      xb.find(b => /不用了/.test(b.textContent)).click(); o.declineStays = resting && ov.querySelector('.rest-extra').hidden && !ov.querySelector('.rest-parent').hidden;
      { const c = restCfg(); c.pin = '2468'; saveRestCfg(c); } ov.querySelector('.rest-parent').click(); await w(50); { const inp = [...document.querySelectorAll('input')].pop(); inp.value = '1111'; inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); } await w(80);
      o.wrongPin = ov.querySelector('.rest-extra').hidden && resting; document.querySelectorAll('.pin-overlay,.pin-ov').forEach(x => x.remove()); { const c = restCfg(); c.pin = ''; saveRestCfg(c); }
      ov.querySelector('.rest-parent').click(); await w(50); [...ov.querySelectorAll('.rest-extra button')].find(b => /30 分鐘/.test(b.textContent)).click();
      o.extra = !resting && restState().extra === 30 && ov.hidden;
      G.calmStampD = ''; o.noStampAfterExtra = /下次再蓋/.test(calmStampGive()) && G.calmStamp === 7;
      { const raw = JSON.parse(JSON.stringify(G)); const n0 = normalizeSave(Object.assign(raw, { calmStamp: -1, calmStampD: 5 })); o.saveBad = n0.calmStamp == null && n0.calmStampD == null; }
      { const s = restState(); s.day = 'old'; saveRestState(s); restTick(Date.now(), true); o.newDay = restState().dayPlayed < 5 && restState().extra === 0 && !resting; }
      saveRestCfg(Object.assign(restCfg(), { mode: 'break' })); localStorage.removeItem(REST_STATE_KEY); const t1 = Date.now(); for (let i = 0; i <= 20 * 60 + 2; i++) restTick(t1 + i * 1000, true);
      o.breakMode = resting && ov.dataset.mode === 'break' && /還要休息/.test(ov.querySelector('.rest-time').textContent) && !ov.querySelector('.rest-pic') && !ov.querySelector('.rest-zz').hidden;
      { const s = restState(); s.restUntil = 0; saveRestState(s); restTick(Date.now(), true); }
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
