// 生日與來家裡住：爸爸 12/7 媽媽 2/24 小可愛 1/16 妹妹 7/28、生日 App、生日當天手機消息（一天一次）、服務處辦派對、朋友和爸媽來家裡住一晚（早安動畫給獎勵）、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.phone; delete G.bday; const nb = NEIGHBORS[1], fid = 'nb_' + nb.id;
      o.fixed = BDAY_FIXED.uncle.join('/') === '2/13' && BDAY_FIXED.grandma.join('/') === '12/24' && BDAY_FIXED.dad.join('/') === '12/7' && BDAY_FIXED.mom.join('/') === '2/24' && BDAY_FIXED.kid.join('/') === '1/16' && BDAY_FIXED.sis.join('/') === '7/28';
      o.slot = bdayOfSlot('妹妹').join('/') === '7/28' && bdayOfSlot('姊姊').join('/') === '1/16';
      openPhoneBday(); await w(100); const t = document.getElementById('phoneWrap').textContent; o.app = /爸爸/.test(t) && /12 月 7 日/.test(t) && /2 月 24 日/.test(t) && document.querySelectorAll('#phoneWrap .ph-row').length >= 10; closePhone();
      const d = new Date(); BDAY_FIXED.dad = [d.getMonth() + 1, d.getDate()]; o.today = bdayToday().some(x => x.id === 'dad');
      bdayCheck(); o.msg = G.bday.sent === 1 && G.phone.th.mom.some(m => /爸爸的生日/.test(m[1])); const n1 = G.phone.th.mom.length; bdayCheck(); o.once = G.phone.th.mom.length === n1;
      travelArrive('service', 0); await w(600); $('#modal').hidden = true; openServiceDesk(); await w(200);
      const pb = [...document.querySelectorAll('#modalCard button')].find(b => /爸爸辦/.test(b.textContent)); o.deskBtn = !!pb; const b0 = G.bells; pb.click(); await w(300);
      for (let i = 0; i < 6; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); }
      o.party = G.bday.party.some(k => /^dad@\d{4}$/.test(k)) && G.bells === b0 + 300; bdayPartyScene(bdayToday().find(x => x.id === 'dad')); await w(200); o.noTwice = !document.querySelector('.vev-skip') || G.bells === b0 + 300;
      const d3 = new Date(Date.now() - 3 * 864e5), d9 = new Date(Date.now() - 9 * 864e5); BDAY_FIXED.uncle = [d3.getMonth() + 1, d3.getDate()]; BDAY_FIXED.grandma = [d9.getMonth() + 1, d9.getDate()];
      o.week = bdayWeek().some(x => x.id === 'uncle' && x.ago === 3) && !bdayWeek().some(x => x.id === 'grandma');
      closeGameWindow(); $('#modal').hidden = true; openServiceDesk(); await w(200); const lb = [...document.querySelectorAll('#modalCard button')].find(b => /叔叔辦/.test(b.textContent)); o.lateBtn = !!lb && /補辦/.test(lb.textContent) && ![...document.querySelectorAll('#modalCard button')].some(b => /阿婆辦/.test(b.textContent));
      G.bday.sent = 0; bdayCheck(); o.lateNote = G.bday.sent === 1;
      BDAY_FIXED.uncle = [2, 13]; BDAY_FIXED.grandma = [12, 24]; BDAY_FIXED.dad = [12, 7]; closeGameWindow(); $('#modal').hidden = true; homeArrive(); await w(600); $('#modal').hidden = true;
      try { if (vis.who) { vis.who = null; vis.state = null; } } catch (e) {}
      const said = []; phoneStayInvite(fid, (w2, x) => said.push(x)); o.invite = phoneStay === nb.id && phoneInvite === nb.id && said.some(x => /睡衣/.test(x));
      visitorArrive(performance.now()); o.arrive = vis.who === nb && vis.stay === 1 && vis.leaveAt - performance.now() > 5 * 60000; await w(2200);
      for (let i = 0; i < 6; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); }
      const f0 = G.friends[nb.id] || 0, m0 = G.bells; visitorLeave(performance.now()); await w(1200);
      for (let i = 0; i < 3; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(250); }
      o.morning = (G.friends[nb.id] || 0) >= f0 + 2 && G.bells >= m0 + 200 && !vis.stay;   // 零用錢、別的訪客可能同時加一點
      vis.who = null; vis.state = null; closeGameWindow(); document.querySelectorAll('.guestbook,#modal').forEach(x => { if (x.id === 'modal') x.hidden = true; });
      phoneStayInvite('mom', () => {}); visitorArrive(performance.now()); o.mom = vis.who === HOSTS.mom && vis.stay === 1;
      const far = phonePerson('grandma'), s2 = []; if (far) { phoneStay = null; vis.who = null; phoneStayInvite('grandma', (w2, x) => s2.push(x)); o.far = !phoneStay && s2.length === 1; } else o.far = true;
      const bad = JSON.parse(JSON.stringify(G)); bad.bday = 'x'; const nb2 = normalizeSave(bad); o.saveClean = !nb2.bday || typeof nb2.bday === 'object'; bad.bday = { d: today(), sent: 1, party: ['dad', 5] }; const k = normalizeSave(bad).bday; o.saveKeep = !!k && k.sent === 1 && k.party.length === 1;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
