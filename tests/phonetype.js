// 手機打字變聰明（重複她的話、每個人自己的回法、不好的話溫柔提醒、顏色動物天氣學校家人）＋鬧鐘（設定、計時器、響、準時章、再睡 5 分鐘、最多 6 個、存檔檢查）；「不要跟你玩」不會被當成邀請、罵人第二次說好難過、第三次朋友真的生氣、不會連續回一樣的話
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.alarms; delete G.alarmStamp;
      const R = (id, t) => phoneTypeReply(phonePerson(id), t).text;
      o.echo = /^去海邊呀！/.test(R('mom', '我今天去海邊')) && /^吃蛋糕呀！/.test(R('dad', '我剛剛吃蛋糕')) && /你喜歡粉紅色呀/.test(R('nb_mimi', '我喜歡粉紅色'));
      o.voiceMom = PH_VOICE.mom.includes(R('mom', '嗯')); o.voiceGrandma = PH_VOICE.grandma.includes(R('grandma', '嗯')); o.voiceRacer = PH_VOICE.racer.includes(R('racer', '嗯'));
      o.bad = PH_BAD_REPLY.includes(R('mom', '你是笨蛋')) && phoneTypeReply(phonePerson('dad'), '討厭你').mood === 'sad'; o.selfBad = PH_SELFBAD_REPLY.includes(R('dad', '我好笨'));
      o.weather = R('nb_abu', '今天下雨') === PH_WEATHER['下雨']; o.school = /學校|功課|認真/.test(R('teacher', '今天在學校上課'));
      o.family = /我就是媽媽/.test(R('mom', '媽媽')) || /媽媽/.test(R('mom', '媽媽')); o.animal = /老虎/.test(R('nb_abu', '老虎')); o.fear = /怕/.test(R('grandma', '老虎好可怕'));
      o.core = /我等一下去你家玩/.test(R('nb_abu', '我想跟你一起玩'));
      const lu = phonePerson('nb_lulu'); delete phBad['nb_lulu'];
      const h1 = phoneTypeReply(lu, '我不要跟你玩了'); o.notInvite = !/去你家玩/.test(h1.text) && h1.mood === 'sad';
      const h2 = phoneTypeReply(lu, '你是笨蛋'); o.again = h2.mood === 'sad' && /又|傷心|不想聽/.test(h2.text);
      const h3 = phoneTypeReply(lu, '你真的是笨蛋'); o.angryNow = h3.fight === true && !!phoneFight('nb_lulu'); G.phone.fight = null; delete phPend['nb_lulu'];
      const rs = new Set(); for (let i = 0; i < 6; i++) rs.add(phoneTypeReply(phonePerson('racer'), '嗯').text); o.noRepeat = rs.size >= 2;
      let same = 0, prev = ''; for (let i = 0; i < 8; i++) { const r = phoneTypeReply(phonePerson('grandma'), '嗯').text; if (r === prev) same++; prev = r; } o.noTwiceInRow = same === 0;
      o.notPlay = !/去你家玩/.test(phoneTypeReply(phonePerson('nb_abu'), '我今天不能玩').text);
      openPhone(); await w(100); o.grid = /鬧鐘/.test(document.getElementById('phoneWrap').textContent);
      openPhoneAlarm(); await w(100); [...document.querySelectorAll('#phoneWrap button')].find(b => /設定鬧鐘/.test(b.textContent)).click(); await w(100);
      o.added = G.alarms.length === 1 && G.alarms[0].once === 0; [...document.querySelectorAll('#phoneWrap button')].find(b => /^5 分鐘後$/.test(b.textContent)).click(); await w(100);
      o.timer = G.alarms.length === 2 && G.alarms[1].once === 1; closePhone();
      const now = new Date(); G.alarms[1].h = now.getHours(); G.alarms[1].m = now.getMinutes(); alarmTick(); await w(200);
      o.ring = !!document.getElementById('alarmRing'); const b0 = G.bells; alarmRing.test.stop(); await w(100);
      o.stopped = !document.getElementById('alarmRing') && G.alarmStamp === 1 && G.bells === b0 + 20 && G.alarms.length === 1;
      G.alarms[0].h = now.getHours(); G.alarms[0].m = now.getMinutes(); alarmTick(); await w(100); alarmRing.test.snooze(); await w(100);
      o.snooze = G.alarms.length === 2 && G.alarms[1].once === 1 && G.alarms[0].d === today(); alarmTick(); await w(100); o.noTwice = !document.getElementById('alarmRing');
      for (let i = 0; i < 6; i++) alarmAdd(1, 1, 'eat'); o.max = G.alarms.length === ALARM_MAX;
      G.alarmStamp = 6; G.alarmStampD = ''; alarmRing(G.alarms[0]); const b1 = G.bells; alarmRing.test.stop(); o.seven = G.alarmStamp === 7 && G.bells === b1 + 320;
      const bad = JSON.parse(JSON.stringify(G)); bad.alarms = [{ h: 25, m: 0, task: 'wake' }, { h: 7, m: 30, task: 'eat', on: 1 }, 'x']; bad.alarmStamp = -3; const nb = normalizeSave(bad);
      o.save = nb.alarms.length === 1 && nb.alarms[0].h === 7 && !('alarmStamp' in nb);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
