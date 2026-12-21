const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}; G.guide = 'done'; speak = () => true;
    const F = phoneFriends()[0], M = phonePeople().find(q => q.id === 'mom'), R = (P, t) => { for (const k in phLast) delete phLast[k]; delete phPend[P.id]; delete phGame[P.id]; delete phBad[P.id]; return phoneTypeReply(P, t); }, bad = [];
    const C = [[F, '我肚子好痛', /大人|爸爸媽媽|呼呼|休息/, /有趣/], [F, '我跌倒了', /還好嗎|心疼|大人/], [F, '我感冒了', /休息|好起來/], [F, '我今天考試考不好', /沒關係|進步|練習/, /認真/], [F, '我把杯子打破了', /誠實|說出來/, /好呀/], [F, '我說謊了', /誠實|說出來/, /有趣/],
      [F, '我好生氣', /深呼吸|什麼事/], [F, '我今天生日', /生日快樂/, /祕密/], [F, '我的牙齒掉了', /長大|新牙齒/], [F, '我要出門了', /小心|注意安全/], [F, '我回來了', /歡迎回來|回來了/], [F, '我等一下要吃飯', /吃/, /公園|游泳/],
      [F, '我好想睡覺', /晚安|睡/, /公園/], [F, '我明天要去旅行', /旅行|拍照/, /按下面/], [F, '我最喜歡恐龍', /恐龍/, /喜歡你/], [F, '我討厭吃青菜', /一小口|長高/], [F, '我想要一隻貓', /貓/, /按下面/], [F, '我的玩具壞了', /修|找|想辦法/, /去你家/],
      [F, '我今天被老師稱讚', /厲害|棒/], [F, '我不會寫數學', /沒關係|慢慢/], [F, '我功課好多', /辛苦|加油/], [F, '我今天去看醫生', /勇敢|好起來|好棒|休息/, /好玩/], [F, '我會游泳了', /厲害/], [F, '我今天去公園玩', /好玩|玩了什麼|說說/, /按下面|去你家/],
      [F, '我是笨蛋', /相信你|不要這樣說|練習|喜歡你|不笨|加油/, /不太好|重新說/], [M, '我肚子餓了', /準備|開飯|洗手/], [M, '我不想上學', /發生什麼事|跟我說/], [M, '我考試考不好', /努力|進步|沒關係/], [M, '我把杯子打破了', /誠實|勇敢|收拾/],
      // 原本就答得好的不要被蓋掉
      [F, '我今天考一百分', /厲害|一百分/], [F, '我今天跟妹妹吵架', /對不起|深呼吸|姊妹/], [F, '我做惡夢了', /不怕|夢/], [F, '你是笨蛋', /傷心|不太好|好聽的話|難過/]];
    C.forEach(([P, q, ok, no]) => { const a = R(P, q).text; if (!ok.test(a) || (no && no.test(a))) bad.push(q + ' → ' + a); });
    o.answers = bad.length === 0; if (bad.length) o.bad = bad.join(' ｜ ');
    // 聊到去公園以後，說「我好想睡覺」「我好想你」不要再跳出出發按鈕；接著說「好想去！」才算
    const r1 = R(F, '我想去公園玩'), r2 = R(F, '我好想睡覺'), r3 = R(F, '我好想你'); o.wantCtx = !!r1.go && !r2.go && !r3.go;
    R(F, '我想去公園玩'); o.wantFollow = !!R(F, '好想去！').go;
    o.pastNoGo = !R(F, '我今天去游泳').go;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
