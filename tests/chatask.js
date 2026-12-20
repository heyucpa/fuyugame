const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}; G.guide = 'done'; speak = () => true;
    const F = phoneFriends()[0], M = phonePeople().find(q => q.id === 'mom'), R = (P, t) => { for (const k in phLast) delete phLast[k]; delete phPend[P.id]; delete phGame[P.id]; return phoneTypeReply(P, t).text; }, bad = [];
    const C = [[F, '你最喜歡哪一部電影', /最喜歡.+！/, /喜歡你/], [F, '你會不會害怕打雷', /怕打雷/, /故事/], [F, '你喜歡跳舞嗎', /喜歡|還好/, /你會跳舞呀/], [F, '你喜歡上學嗎', /喜歡.{0,3}上學|上學最棒/], [F, '你昨天睡得好嗎', /睡/],
      [F, '你喜歡我嗎', /喜歡|愛/], [F, '你今天做了什麼', /^我今天.+！/], [F, '你喜歡什麼運動', /最喜歡/], [F, '你今天穿什麼衣服', /穿了/], [F, '你喜歡夏天還是冬天', /夏天|冬天/], [F, '你覺得哪個比較好吃 蘋果還是香蕉', /蘋果|香蕉/],
      [F, '你玩過溜滑梯嗎', /玩過|還沒有玩過/], [F, '你最討厭什麼', /最討厭/], [F, '你養過什麼動物', /^我養過/], [F, '你有寫功課嗎', /有/, /一點點寫功課/], [F, '你知道聖誕老公公住哪嗎', /北極/], [F, '你覺得老師兇不兇', /老師/],
      [F, '你覺得我畫得好看嗎', /棒|好看|厲害/], [F, '你家的狗叫什麼名字', /^牠叫/], [F, '你會煮飯嗎', /煮飯/, /笑話/], [F, '你要不要一起玩', /好呀/, /下次有空/], [F, '你晚上幾點睡覺', /九點/, /現在是/], [F, '你是男生還是女生', /^我是/, /比較喜歡/],
      [F, '你覺得蛋糕好不好吃', /蛋糕/], [F, '你想吃什麼', /^我想吃/], [F, '你最近在玩什麼', /最近在/], [F, '你喜不喜歡蟑螂', /不喜歡/], [F, '你知道企鵝住在哪裡嗎', /企鵝|知道/], [F, '你有錢嗎', /零用錢|小豬撲滿|存錢買/],
      [M, '媽媽你小時候喜歡玩什麼', /小時候最喜歡/, /猜謎/], [M, '媽媽我可以玩電腦嗎', /一下下/], [M, '媽媽今天晚餐吃什麼', /晚餐吃/], [M, '我可以晚一點睡嗎', /不行/],
      // 原本就答得好的不要被蓋掉
      [F, '恐龍為什麼會滅絕', /恐龍/], [F, '天空為什麼是藍色的', /藍/], [F, '你會游泳嗎', /狗爬式/], [F, '你長大想當什麼', /長大|想|當/], [F, '1+1等於多少', /2/], [F, '現在幾點', /現在是/], [F, '你叫什麼名字', /我是/]];
    C.forEach(([P, q, ok, no]) => { const a = R(P, q); if (!ok.test(a) || (no && no.test(a))) bad.push(q + ' → ' + a); });
    o.answers = bad.length === 0; if (bad.length) o.bad = bad.join(' ｜ ');
    // 同一個人問同一題，答案一樣；不同朋友可以不一樣
    const a1 = R(F, '你最喜歡什麼顏色'), a2 = R(F, '你最喜歡什麼顏色'); o.same = /最喜歡/.test(a1) && a1.split('！')[0] === a2.split('！')[0];
    const ys = new Set(phoneFriends().map(f => R(f, '你喜歡看什麼書').split('！')[0])); o.varied = ys.size >= 2;
    // 真的不知道：老實說，不亂接
    const u = R(F, '為什麼烏龜的殼那麼硬'); o.unsure = PH_UNSURE.includes(u) || /不知道|不確定|查查看|你覺得|猜/.test(u);
    o.flip = /你送我的禮物/.test(R(F, '你喜歡我送你的禮物嗎'));
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
