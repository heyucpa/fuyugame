// 演習小房間更熱鬧：小可愛自己換事情做、點泰迪熊抱抱、點床睡覺、點欄杆跟寵物揮手、點牆壁畫塗鴉（最多 10 個）、原本的打電話和寵物救援照舊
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
      G.guide = 'done'; $('#modal').hidden = true; startJail(); await w(400); const T = openJail.test;
      T.tapAt(112, 118); await w(50); o.hug = T.K.mode === 'hug';
      T.tapAt(50, 110); await w(50); o.bed = T.K.mode === 'bed';
      T.tapAt(160, 100); await w(50); o.bars = T.K.mode === 'bars' && T.t - T.cheerT < 1;
      for (let i = 0; i < 12; i++) { T.tapAt(30 + i * 6, 40); await w(10); } o.doodle = T.doodles.length === 10;
      const modes = new Set(); for (let i = 0; i < 40; i++) { T.K.until = 0; await w(30); modes.add(T.K.mode); } o.auto = modes.size >= 3;
      o.stillWorks = T.stage() === 0 && typeof T.call === 'function';
      T.call(); await w(300); o.call = !!G.jail && !!G.jail.parentsAt;
      closeGameWindow(); delete G.jail;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
