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
      G.guide = 'done'; speak = () => true; const f = phoneFriends()[0].id, R = (id, t) => phoneTypeReply(phonePerson(id), t);
      o.role = /公主殿下/.test(R(f, '我是公主').text) && /恐龍/.test(R(f, '我是恐龍').text);
      o.robot = /遊戲裡的朋友/.test(R(f, '你是機器人嗎').text);
      o.scold = /抱抱/.test(R(f, '我被媽媽罵了').text); o.missDad = /爸爸也好想你/.test(R('dad', '我好想爸爸').text);
      o.why = /陽光/.test(R(f, '為什麼天空是藍色的').text) && /爸爸媽媽/.test(R(f, '寶寶從哪裡來').text);
      o.time = /點/.test(R(f, '現在幾點').text) && /星期[日一二三四五六]/.test(R(f, '今天星期幾').text) && /聖誕/.test(R(f, '聖誕節還有幾天').text);
      o.math = /＝8/.test(R(f, '3+5等於多少').text) && /答對了/.test(R(f, '7x8=56').text) && /算出來是 7/.test(R(f, '10-3=8').text) && /4 餘 1/.test(R(f, '9除以2').text);
      o.en = /love you too/i.test(R(f, 'I love you').text); o.emoji = /表情/.test(R(f, '😂😂').text); o.zhuyin = /注音/.test(R(f, 'ㄅㄆㄇ').text);
      const fun = R(f, '有什麼好玩的'); o.suggest = !!fun.go && !!PH_GO[fun.go];
      o.homework = /自己寫/.test(R(f, '可以幫我寫功課嗎').text);
      { const P = phoneFriends()[1]; phoneStay = P.nb.id; phoneInvite = P.nb.id; R(P.id, '取消，今天不要來了'); o.cancel = phoneStay !== P.nb.id && phoneInvite !== P.nb.id; }
      o.hero = /放了他|英雄|包圍/.test(R(f, '哈哈哈！小明被我抓走了！想保住他的一命就安靜點').text) && /來救|警官/.test(R(f, '救！').text);
      o.boss = (r => /大爺/.test(r) && !/本大爺～|請問本大爺|遵命！本大爺/.test(r))(R(f, '本大爺我生氣囉').text); o.bomb = R(f, '我要拿炸彈炸你家').mood === 'sad'; delete phBad[f]; G.phone && (G.phone.fight = null);
      o.oldOk = /海邊/.test(R(f, '我今天去海邊').text) && PH_BAD_REPLY.includes(R('mom', '你是笨蛋').text);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
