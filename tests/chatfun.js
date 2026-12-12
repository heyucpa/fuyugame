const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {};
    try {
      G.guide = 'done'; speak = () => true;
      const R = (id, t) => phoneTypeReply(phonePerson(id), t).text, ab = phoneFriends()[0].id;
      // 猜數字
      let r = R(ab, '我們來猜數字'); o.numStart = /1 到 10/.test(r); const n = phGame[ab].n;
      r = R(ab, String(n === 1 ? 2 : 1)); o.numHint = /大一點|小一點/.test(r); r = R(ab, String(n)); o.numWin = /猜對了/.test(r) && !phGame[ab];
      r = R(ab, '我們來猜數字'); r = R(ab, '我不知道'); o.numGiveUp = /答案是/.test(r);
      // 猜謎
      r = R('mom', '考考我'); const i = phGame.mom.i; o.riddle = r.includes(PH_RIDDLES[i][0]);
      r = R('mom', '嗯……是火車嗎'); o.riddleHint = /提示/.test(r); r = R('mom', PH_RIDDLES[i][1].source.split('|')[0]); o.riddleOk = /答對了/.test(r);
      r = R('dad', '猜謎'); R('dad', '是火車嗎'); R('dad', '是飛機嗎'); r = R('dad', '是小狗嗎'); o.riddleReveal = /答案是/.test(r) && !phGame.dad;
      o.joke = PH_JOKES.includes(R(ab, '講個笑話')); o.story = /從前|森林|小烏龜|小狐狸|星星|雲朵/.test(R(ab, '講故事給我聽'));
      o.menu = /猜謎/.test(R(ab, '我們來玩遊戲'));
      const d1 = R('nb_qiqi', '你在做什麼'); o.doing = /爬樹|松果/.test(d1);
      o.favSame = R(ab, '你最喜歡吃什麼') === R(ab, '你最喜歡吃什麼');
      o.favMom = /你做的/.test(R('mom', '你喜歡吃什麼'));
      o.t1 = R(ab, '我今天拔牙了'); o.t2 = R(ab, '我想吃披薩'); o.t3 = R(ab, '好無聊喔'); o.topics = /牙/.test(o.t1) && /好好吃|喜歡|餓|吃/.test(o.t2) && /猜謎|猜數字|笑話/.test(o.t3); if (o.topics) { delete o.t1; delete o.t2; delete o.t3; }
      o.oldStill = PH_BAD_REPLY.includes(R('mom', '你是笨蛋'));
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
