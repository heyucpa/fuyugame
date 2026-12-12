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
      G.guide = 'done'; speak = () => true; $('#modal').hidden = true;
      const R = (id, t) => phoneTypeReply(phonePerson(id), t);
      const a = R('service', '長頸鹿服務員不好意思打擾你休息我想請問一下今天可不可以舉辦爬樹大賽？我好想舉辦喔'); o.a = a.text; o.notGiraffe = !/長頸鹿好可愛|看過真的長頸鹿/.test(a.text) && a.go === 'climb';
      const b = R('service', '我好想要'); o.followUp = b.go === 'climb';
      const c = R('service', '可以等一下舉辦嗎？'); o.later = c.go === 'climb';
      const d = R(phoneFriends()[0].id, '我們一起去釣魚好不好'); o.fish = d.go === 'fish';
      o.no = !R('mom', '我不想爬樹').go;
      o.generic = /可以|想做什麼|去哪裡/.test(R('teacher', '請問我可以問一個問題嗎').text);
      const yang = phoneFriends()[0].id;
      o.money = /零用錢|小豬撲滿|存錢買/.test(R(yang, '不好意思，你有錢嗎？').text);
      o.borrow = /蛋|痛痛|拔不下來/.test(R(yang, '可以跟你借五官嗎？').text);
      { const sid = (phonePeople().find(q => q.sib) || phoneFriends()[1]).id; phoneAdd(sid, 0, '我搬回爸爸媽媽家住了！房間佈置好了，坐直升機來天空島找我玩～'); o.okReply = /等你|準備點心|說好/.test(R(sid, '好').text); }
      o.mean = PH_BAD_REPLY.concat(PH_BAD_AGAIN.map(x => x.replace(/\{誰\}/g, ''))).some(x => R('police', '你真的很笨啊').text.replace(/狗狗警官|警官/g, '').includes(x.replace(/\{誰\}/g, '').slice(0, 6))) || R('police', '你真的很笨啊').mood === 'sad';
      o.potty = /臭|調皮|好笑/.test(R(yang, '吃大便').text);
      o.selfStill = PH_SELFBAD_REPLY.includes(R('dad', '我好笨').text);
      o.same = /好像|一樣/.test(R(yang, '我也是！').text);
      // 在畫面上：按鈕出現
      openPhoneThread('service'); await w(100); const T = openPhoneThread.test; T.sendText('今天可以舉辦爬樹大賽嗎？'); await w(2500);
      o.btn = [...document.querySelectorAll('#phoneWrap .ph-foot button')].some(b => /去公園比爬樹/.test(b.textContent)); closePhone();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  delete o.a; const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
