// 手機對話事件：看狀況說話（衣服、寵物、錢、去過的地方）、傳照片、幫忙買東西（交給他給錢）、生日派對、下戰帖、話題變多、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.phone; const fid = 'nb_' + NEIGHBORS[1].id;
      o.more = PHONE_PEOPLE.reduce((a, P) => a + P.topics.length, 0) >= 65 && PH_FRIEND_TOPICS.length >= 18;
      const D = phoneDynTopic(phonePerson(fid)); o.dyn = !!D && !!D.m && D.r.length === 3;
      phonePicSend(fid); o.pic = G.phone.th[fid].some(m => /^\[\[pic:/.test(m[1])) && !!phonePicCanvas(G.phone.th[fid].slice(-1)[0][1]);
      openPhoneChats(); await w(100); o.preview = /📷 照片/.test(document.getElementById('phoneWrap').textContent); closePhone();
      phoneErrandSend('mom'); const E = G.phone.err; o.errand = !!E && E.id === 'mom' && !!FOOD_BY_ID[E.f];
      G.food = {}; o.needFood = phoneErrandGive('mom') === false && !!G.phone.err;
      G.food[E.f] = 1; const b0 = G.bells; openPhoneThread('mom'); await w(100); const give = [...document.querySelectorAll('.ph-foot button.go')].find(b => /交給媽媽/.test(b.textContent)); give.click(); await w(1100);
      o.gave = !G.phone.err && G.bells > b0 && !(G.food[E.f] > 0) && G.phone.th.mom.some(m => /好能幹/.test(m[1])); closePhone();
      let got = false; for (let i = 0; i < 30 && !got; i++) { phoneEventSend(phonePerson(fid)); got = phPend[fid] && phPend[fid].go === 'party'; } o.partyEv = got;
      const f0 = G.friends[NEIGHBORS[1].id] || 0; phoneParty(phonePerson(fid)); await w(200); for (let i = 0; i < 5; i++) { const nx = [...document.querySelectorAll('button')].find(b => /下一頁|好！/.test(b.textContent) && b.offsetParent); if (nx) nx.click(); await w(200); }
      o.party = (G.friends[NEIGHBORS[1].id] || 0) === f0 + 2;
      got = false; for (let i = 0; i < 40 && !got; i++) { phoneEventSend(phonePerson(fid)); got = phPend[fid] && ['basket', 'fish', 'racer'].includes(phPend[fid].go); } o.challenge = got;
      const bad = JSON.parse(JSON.stringify(G)); bad.phone.err = { id: 5 }; o.saveClean = !('err' in normalizeSave(bad).phone); bad.phone.err = { id: 'mom', f: 'apple', d: '2026-1-1' }; o.saveKeep = normalizeSave(bad).phone.err.f === 'apple';
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
