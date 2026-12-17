// 小手機：沒接主人任務電話、自己走去也會當面再問、沒接會再打一次（只一次）、求救電話（沒接收進信箱）、主人任務電話（答應就過去）、按鈕和紅點、聊天（收訊息、選項回覆、貼圖、出發按鈕）、來電接／不接（不接留未接訊息）、自己打電話邀朋友、存檔檢查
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
      o.btn = !!document.getElementById('btnPhone');
      phoneSendTopic('police', 'topic'); o.badge = !document.getElementById('phoneDot').hidden && phoneUnread() === 1;
      document.getElementById('btnPhone').click(); await w(200); o.home = /我的小手機/.test(document.getElementById('phoneWrap').textContent);
      openPhoneThread('police'); await w(100); o.read = phoneUnread() === 0 && document.getElementById('phoneDot').hidden;
      const T = openPhoneThread.test; o.goBtn = !!T.foot.querySelector('button.go');
      T.foot.querySelector('.ph-opts button').click(); await w(1200); o.reply = G.phone.th.police.length === 3 && G.phone.th.police[1][0] === 1 && G.phone.th.police[2][0] === 0;
      document.querySelectorAll('.ph-stk button')[0].click(); await w(1100); o.sticker = G.phone.th.police.some(m => m[0] === 1 && PH_STK.includes(m[1]));   // 12/06 起會接話，則數不固定
      closePhone();
      const fid = 'nb_' + NEIGHBORS[0].id; phoneRing(fid); await w(300); o.ring = document.getElementById('btnPhone').classList.contains('ring') && /來電中/.test(document.getElementById('phoneWrap').textContent);
      phoneCallScreen.test.decline(); await w(100); o.missed = (G.phone.th[fid] || []).some(m => /沒接|在忙/.test(m[1])) && G.phone.c === 1; closePhone();
      phoneRing('mom'); await w(200); phoneCallScreen.test.accept(); await w(300); o.talking = phoneCallScreen.test.state === 'talk' && /媽媽/.test(phoneCallScreen.test.line.textContent);
      closePhone(); phoneInvite = null; phoneNoAnswer.force = false; phoneCallOut(fid); await w(1500); for (let i = 0; i < 12 && !phoneCallScreen.test.ch.children.length; i++) await w(1000);
      const inv = [...phoneCallScreen.test.ch.children].find(b => /來我家/.test(b.textContent)); if (inv) inv.click(); o.invite = phoneInvite === NEIGHBORS[0].id; phoneNoAnswer.force = null; closePhone();
      phoneRetry = null; phoneRing('dad'); await w(100); phoneCallScreen.test.decline(); o.declineNoRetry = !phoneRetry; closePhone();
      phoneRing('dad'); await w(100); phoneCallScreen.test.timeout(); o.retrySet = !!phoneRetry && phoneRetry.id === 'dad'; closePhone();
      phoneRetry.at = 0; phoneNextAt = 1; $('#modal').hidden = true; phoneTick(); await w(200); o.retryRing = phoneCallScreen.test.opt.retry === true && /又打來了/.test(document.getElementById('phoneWrap').textContent) && !phoneRetry;
      phoneCallScreen.test.decline(); o.noThird = !phoneRetry; closePhone();
      const h = helpState(); h.list = []; phoneHelpCall('ice'); await w(100); o.helpCall = /企鵝/.test(document.getElementById('phoneWrap').textContent); phoneCallScreen.test.decline(); await w(500); o.helpMissMailbox = helpState().list.includes('ice'); closePhone();
      h.list = []; phoneHelpCall('ice'); await w(100); phoneCallScreen.test.accept(); for (let i = 0; i < 25 && !phoneCallScreen.test.ch.children.length; i++) await w(600);
      [...phoneCallScreen.test.ch.children].find(b => /等一下/.test(b.textContent)).click(); await w(300); o.helpLater = helpState().list.includes('ice'); closePhone();
      const hm = hmisState(); if (hm.done) delete hm.done.librarian; o.misCand = phoneMisCandidates().includes('librarian'); phoneMisCall('librarian'); await w(100);
      o.misLines = /今天想請你幫一個忙/.test(phoneCallScreen.test.C.lines.join('')) && phoneCallScreen.test.opt.mis === 'librarian';
      phoneCallScreen.test.accept(); for (let i = 0; i < 25 && !phoneCallScreen.test.ch.children.length; i++) await w(600);
      [...phoneCallScreen.test.ch.children].find(b => /馬上過去/.test(b.textContent)).click(); await w(2800); o.misGo = phoneMisPending === 'librarian' || (G.away && G.away.place === phoneHostPlace('librarian')); closePhone();
      try { if (typeof vev !== 'undefined' && vev) vevCancel(); } catch (e) {} homeArrive(); await w(300); $('#modal').hidden = true; phoneMisPending = null; phoneRetry = null;
      const hm2 = hmisState(); if (hm2.done) delete hm2.done.librarian; phoneMisCall('librarian'); await w(100); phoneCallScreen.test.decline(); closePhone();
      o.missMis = phoneMisMissed === 'librarian' && !phoneRetry;
      travelArrive(phoneHostPlace('librarian'), 0); await w(1800); o.askInPerson = /剛剛打電話給你/.test(document.getElementById('modalCard').textContent) && !document.getElementById('modal').hidden && !phoneRetry && !phoneMisMissed;
      phoneMisAsk.test.ok(); await w(900); o.misStarted = (typeof vev !== 'undefined' && !!vev && vev.subj === 'host') || /找不到地方躲|先把現在的事情做完/.test(document.body.textContent);   // 任務是隨機的：房間東西太少時會跳提示，也算正常
      try { vevCancel(); } catch (e) {} homeArrive(); await w(300);
      const bad = JSON.parse(JSON.stringify(G)); bad.phone = { th: { police: [[0, 'hi', 1], ['x'], [1, 5, 2]], ['z'.repeat(40)]: [] }, un: { police: 'x', mom: 2 }, n: 999, evil: 1 };
      const nn = normalizeSave(bad).phone; o.saveClean = nn.th.police.length === 1 && !nn.th['z'.repeat(40)] && !('police' in nn.un) && nn.un.mom === 2 && !('n' in nn) && !('evil' in nn);
      o.saveKeep = normalizeSave(JSON.parse(JSON.stringify(G))).phone.th.police.length >= 5;   // 12/06 起會接話，訊息可能更多
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
