const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {};
    G.guide = 'done'; speak = () => true; const GP = phoneGroup(), F = phoneFriends()[0];
    const r1 = phoneTypeReply(GP, '大家好，我是新同學，我的名字叫做小花花'); o.welcome = /歡迎|新同學|新朋友/.test(r1.text) && !/小花花/.test(r1.text);
    const r2 = phoneTypeReply(GP, '我不叫做小可愛'); o.rename = /名字/.test(r2.text);
    phoneTypeReply(F, '猜謎'); o.riddleOn = !!phGame[F.id];
    const r3 = phoneTypeReply(F, '我們來講故事'); o.story = !/不對喔|再猜/.test(r3.text) && !phGame[F.id];
    phoneTypeReply(F, '猜謎'); const r4 = phoneTypeReply(F, '講笑話'); o.joke = !/不對喔|再猜/.test(r4.text);
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
