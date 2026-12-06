// 手機第二版：打字聊天（照字回答、邀朋友）、會接話、家人在通訊錄（其他存檔）、打給就在旁邊的人（銀行的媽媽）會說就在旁邊、在旁邊的人不會打來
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.phone;
      try { localStorage.setItem('myHouseGame_slots', JSON.stringify([{ id: curSlotId(), name: '姊姊' }, { id: 'pz9', name: '妹妹' }])); } catch (e) {}
      o.sibling = phonePeople().some(P => P.sib && P.name === '妹妹') && !phonePeople().some(P => P.sib && P.name === '姊姊');
      o.more = PHONE_PEOPLE.reduce((a, P) => a + P.topics.length, 0) >= 45 && PH_FRIEND_TOPICS.length >= 12;
      const fid = 'nb_' + NEIGHBORS[0].id; openPhoneThread(fid); const T = openPhoneThread.test; o.input = !!T.foot.querySelector('.ph-in');
      phoneInvite = null; T.sendText('我們一起玩好不好'); await w(1200); const th = G.phone.th[fid]; o.typed = th[0][0] === 1 && th[1][0] === 0 && /玩/.test(th[1][1]) && phoneInvite === NEIGHBORS[0].id;
      T.sendText('謝謝你'); await w(1200); o.thanks = /不客氣|不用謝/.test(G.phone.th[fid].filter(m => m[0] === 0).slice(-1)[0][1]) || G.phone.th[fid].some(m => /不客氣|不用謝/.test(m[1]));
      closePhone(); travelArrive('bank', 0); await w(500); $('#modal').hidden = true; o.hereMom = phoneHere('mom') === 'bank' && !phoneHere('dad');
      phoneCallOut('mom'); await w(1800); o.hereCall = /就在櫃台/.test(phoneCallScreen.test.line.textContent); closePhone();
      o.noCallHere = !phonePeople().filter(q => !phoneHere(q.id)).some(q => q.id === 'mom');
      homeArrive(); await w(300);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
