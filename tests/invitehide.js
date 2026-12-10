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
      G.guide = 'done'; close(); localStorage.removeItem('myHouse_inviteOn'); speak = () => true;
      const inv0 = cleanInvite(makeInvite()); inv0.id = 'sistest1'; inv0.f = '姊姊'; localStorage.setItem(INVITE_KEY, JSON.stringify([inv0]));
      o.flagOff = INVITE_ON === false && loadInvites().length === 1;
      openTravelMenu(); await w(50); const card = document.getElementById('modalCard'); const row = card.querySelector('.invite-row');
      o.menu = row && row.hidden && /搬家囉/.test(card.textContent) && /訪客簿/.test(card.textContent); close();
      visitFriend(loadInvites()[0]); await w(200); o.sign = /搬家囉/.test(document.getElementById('vevScene').textContent) && !(G.away && G.away.place === 'friend');
      const nx = [...document.querySelectorAll('#vevScene button')].find(b => /好！|下一頁/.test(b.textContent)); if (nx) nx.click(); else document.getElementById('vevScene').click(); await w(300);
      o.goBtn = [...document.querySelectorAll('#modalCard .lv-btn')].some(b => /去爸爸媽媽家找她/.test(b.textContent)); close();
      delete G.sibMoved; delete G.sibGreet; const S = sibNow(); o.sib = !!S;
      sibMovedMsg(); o.msg = G.sibMoved === 1 && (G.phone.th[S.id] || []).some(m => /搬回爸爸媽媽家/.test(m[1])); const n1 = G.phone.th[S.id].length; sibMovedMsg(); o.msgOnce = G.phone.th[S.id].length === n1;
      const L = []; parMenu(L, 'mom'); o.momMenu = L.some(([t]) => new RegExp('找' + S.name + '玩').test(t));
      sibPlay('snack'); await w(200); o.play = /餅乾/.test(document.getElementById('vevScene').textContent); document.querySelectorAll('#vevScene').forEach(x => x.remove());
      G.away = { place: 'sky', idx: 0 }; sibSkyGreet('sky'); o.greetFlag = G.sibGreet === 1; await w(1800); o.greet = !!document.getElementById('vevScene') && /新房間|你來啦/.test(document.getElementById('vevScene').textContent); document.querySelectorAll('#vevScene').forEach(x => x.remove()); G.away = null;
      G.sibGreet = 1; travelArrive('sky', 2); await w(2500); document.querySelectorAll('#vevScene,#tripLayer,#showcase').forEach(x => x.remove()); $('#modal').hidden = true; await w(600);
      o.room = new RegExp(S.name + '的房間').test(curRoom().name) && host.n && host.n.id === 'sib' && hostMenuEntries().some(e => /一起畫畫/.test(e[0])) && !/猴子/.test(hostChatLine());
      goHome(); await w(300); $('#modal').hidden = true;
      saveGame(); const raw = JSON.parse(localStorage.getItem(SAVE_KEY)); o.save = raw.sibMoved === 1 && normalizeSave(Object.assign({}, raw, { sibMoved: 'x' })).sibMoved == null;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
