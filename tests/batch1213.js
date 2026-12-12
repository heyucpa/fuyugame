const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try {
      G.guide = 'done'; speak = () => true; $('#modal').hidden = true; delete G.phMem;
      const f = phoneFriends()[0], R = (P, t) => phoneTypeReply(P, t).text;
      // 🔒 個資
      o.privPhone = /🔒/.test(R(f, '我的電話是0912345678')); o.privAddr = /🔒/.test(R(f, '我家住在中山路100號')); o.privPw = /🔒/.test(R(f, '我的密碼是1234'));
      o.privSchool = /🔒/.test(R(f, '我讀快樂國小')); o.noFalse = !/🔒/.test(R(f, '我今天去海邊')) && !/🔒/.test(R(f, '3+5等於多少'));
      // 💭 記得
      R(f, '我最近在學畫畫'); o.memSaved = (G.phMem[f.id] || []).some(x => x[0] === 'learn' && x[1] === '畫畫');
      G.phMem[f.id][0][2] = Date.now() - 20 * 60000; const msg = phMemFollow(f); o.memFollow = /學得怎麼樣|畫畫/.test(msg || '') && !G.phMem[f.id];
      R(f, '我明天要去游泳'); o.plan = (G.phMem[f.id] || []).some(x => x[0] === 'plan' && /游泳/.test(x[1]));
      o.memNorm = !!normalizeSave(JSON.parse(JSON.stringify(G))).phMem; { const b = JSON.parse(JSON.stringify(G)); b.phMem = { a: [[1, 2, 3]] }; o.memBad = !normalizeSave(b).phMem; }
      // 🌅 早晚季節
      o.timeLine = typeof phTimeLine(f) === 'string' && phTimeLine(f).length > 4;
      // ⏸️ 時間快到不自動接；劇情中也等一下
      saveRestCfg(Object.assign(restCfg(), { on: true, mode: 'day', daily: 30 })); const s = restState(); s.day = today(); s.dayPlayed = 30 * 60 - 120; s.extra = 0; saveRestState(s);
      o.leftLow = restDayLeftSec() < 300;
      G.life = { ch: 5, prince: 'lion', kind: 'wed', baby: { name: '豆豆' }, job: 'bakery', log: [], d: '', dn: 0 }; lifeAutoNext(); await w(100); o.noAuto = !document.getElementById('lifePause');
      { const s2 = restState(); s2.dayPlayed = 0; saveRestState(s2); }
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
