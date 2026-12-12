// 手機 A：語音留言（沒接→留言→回電）、日記（寫、爸媽回覆、手機通知）、好朋友群組（群組話題、誰說的、開派對）、鬧鐘接餵寵物、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.phone; delete G.diary; delete G.alarms;
      const next = async n => { for (let i = 0; i < n; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); } };
      const who = 'racer'; phoneNoAnswer.force = true; phoneCallOut(who); await w(8000); o.vmAsk = /要留言嗎/.test(document.getElementById('phoneWrap').textContent);
      [...document.querySelectorAll('#phoneWrap .ph-ch button')].find(b => /好想你/.test(b.textContent)).click(); await w(300);
      o.vmLeft = !!G.phone.vm && G.phone.vm.id === who && G.phone.th[who].some(m => /📼 留言/.test(m[1])); phoneNoAnswer.force = null; closePhone();
      G.phone.vm.at = 0; phoneVmTick(); await w(300); o.callback = !!document.getElementById('phoneWrap') && !G.phone.vm; phoneCallScreen.test.accept(); await w(3200); o.heard = /聽到你的留言/.test(document.getElementById('phoneWrap').textContent) || /好想你/.test(document.getElementById('phoneWrap').textContent); closePhone();
      openPhone(); await w(100); o.grid = /日記/.test(document.getElementById('phoneWrap').textContent); openPhoneDiary(); await w(100);
      document.querySelector('#phoneWrap textarea').value = '我今天去海邊玩'; [...document.querySelectorAll('#phoneWrap button')].find(b => /寫好了/.test(b.textContent)).click(); await w(200);
      o.diary = G.diary.length === 1 && G.diary[0].text === '我今天去海邊玩' && !G.diary[0].re; G.diary[0].reAt = 0; diaryTick(); o.reply = /去海邊/.test(G.diary[0].re) && G.phone.th[G.diary[0].by].some(m => /日記/.test(m[1]));
      openPhoneDiary(); await w(100); o.shown = /💌/.test(document.getElementById('phoneWrap').textContent); closePhone();
      o.group = phonePeople()[0].group === true && grpMembers().length === 3; phoneSendTopic('grp', 'event'); o.grpTopic = GRP_TOPICS.some(t => phoneFill(t.m, phonePerson('grp')) === G.phone.th.grp.slice(-1)[0][1]);
      const R = phoneTypeReply(phonePerson('grp'), '我今天去公園'); o.grpReply = /^(阿布|米米|露露)：/.test(R.text);
      openPhoneThread('grp'); await w(100); const pb = [...document.querySelectorAll('.ph-foot button')].find(b => /開派對/.test(b.textContent)); o.partyBtn = !!pb; const b0 = G.bells; pb.click(); await w(3000); for (let r = 0; r < 4; r++) { await next(2); const ab = [...document.querySelectorAll('#modalCard button')].find(b => /🎂|🎵|🎈|🙈|📸|🎁|🛋️/.test(b.textContent)); if (ab) { ab.click(); await w(400); } } await next(2); await w(300); o.party = G.grpParty === today() && G.bells >= b0 + 300;
      G.pet.stage = G.pet.stage === 'egg' ? 'baby' : G.pet.stage; alarmAdd(1, 1, 'pet', true); alarmRing(G.alarms[0]); alarmRing.test.stop(); o.petWin = G.alarmPetUntil > Date.now();
      const fid = Object.keys(FOOD_BY_ID)[0]; G.food[fid] = 2; const b1 = G.bells; feedPet(fid); o.petBonus = G.bells === b1 + 50 && !G.alarmPetUntil;
      const bad = JSON.parse(JSON.stringify(G)); bad.phone.vm = { id: 5 }; bad.diary = [{ text: 'x', d: '1' }, 7]; const nb = normalizeSave(bad); o.save = !('vm' in nb.phone) && nb.diary.length === 1;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
