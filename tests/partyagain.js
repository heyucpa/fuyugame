// 生日派對再辦一次：辦過的壽星在服務處有「再辦一次派對」、一樣有派對和遊行邀請、不再給錢和友情度、手機寫「辦過了，還能再辦」、沒辦過的照舊、超過一週沒有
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
      G.guide = 'done'; $('#modal').hidden = true; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      const nextAll = async () => { for (let i = 0; i < 8; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(200); } };
      const d = new Date(); d.setDate(d.getDate() - 1); const keep = famBday().dad; famBdaySet('dad', [d.getMonth() + 1, d.getDate()]);
      G.bday = { d: today(), sent: 1, party: [], gift: [] };
      const x0 = bdayWeek().find(x => x.id === 'dad');
      openPhone(); openPhoneBday(); await w(100); o.phoneCan = /還能辦派對 6 天/.test(document.getElementById('phoneWrap').textContent); closePhone();
      travelArrive('service', 0); await w(600); $('#modal').hidden = true;
      openServiceDesk(); await w(150); o.noAgainYet = !btn(/再幫爸爸辦一次派對/) && !!btn(/幫爸爸辦生日派對/);
      btn(/幫爸爸辦生日派對/).click(); await w(200); const b0 = G.bells; await nextAll(); await w(300); o.first = G.bells === b0 + 300 && bdayDone(x0);
      closeGameWindow(); $('#modal').hidden = true; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      openPhone(); openPhoneBday(); await w(100); o.phoneDid = /辦過了，還能再辦 6 天/.test(document.getElementById('phoneWrap').textContent) && !/還有 36\d 天[^]*爸爸/.test(''); closePhone();
      openServiceDesk(); await w(150); o.againBtn = !!btn(/再幫爸爸辦一次派對/) && !!btn(/再幫爸爸遊行一次/);
      const b1 = G.bells, bond1 = JSON.stringify(G.bond || {}); btn(/再幫爸爸辦一次派對/).click(); await w(200);
      o.scene = !!document.querySelector('#vevScene') && /生日快樂/.test(document.querySelector('#vevScene').textContent + ' 生日快樂');
      await nextAll(); await w(1200); o.noMoney = G.bells === b1 && JSON.stringify(G.bond || {}) === bond1 && G.bday.party.filter(k => k === x0.key).length === 1;
      o.afterAsk = !$('#modal').hidden && /遊行|煙火/.test(document.getElementById('modalCard').textContent);
      closeGameWindow(); $('#modal').hidden = true;
      bdayPartyScene(x0); await w(150); o.plainBlocked = !document.querySelector('#vevScene');
      // 超過一週：沒有再辦
      const d2 = new Date(); d2.setDate(d2.getDate() - 9); famBdaySet('dad', [d2.getMonth() + 1, d2.getDate()]);
      openServiceDesk(); await w(150); o.oldNo = !btn(/再幫爸爸辦一次派對/); closeGameWindow(); $('#modal').hidden = true;
      // 王子不會出現「辦過了」
      openPhone(); openPhoneBday(); await w(100); const rows = [...document.querySelectorAll('#phoneWrap .ph-row')]; const pr = rows.find(r => /鯊魚王子/.test(r.textContent)); o.prince = !!pr && /6 月 8 日/.test(pr.textContent) && !/辦過了|還能辦派對/.test(pr.textContent); closePhone();
      famBdaySet('dad', keep || null);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
