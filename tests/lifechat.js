// 聊天聽不懂：第 2 次起換話題、第 4 次溫柔結束、休息時不能打字、打電話在忙；扮家家酒人生劇場：選王子、婚禮、新家、寶寶取名照顧、工作賺錢、每天一個生活事件、沒有離婚、家庭相簿、存檔檢查；新娘裝四套可以選（看穿起來的樣子、婚禮穿著、收進衣櫃）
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
      window.LIFE_NOAUTO = 1;
      G.guide = 'done'; $('#modal').hidden = true; delete G.life; delete G.phone; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      const nextAll = async () => { for (let i = 0; i < 8; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(200); } };
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      // 💤 聽不懂四次：換話題 → 結束 → 休息
      openPhoneThread('mom'); await w(100); const T = openPhoneThread.test; const th = () => phoneState().th.mom.map(m => m[1]).join('|');
      T.sendText('嗯'); await w(1100); o.miss1 = phMiss.mom === 1; T.sendText('呃'); await w(1900); T.sendText('哦'); await w(1900); o.topic = /聽不太懂|換個話題|聊別的/.test(th()) && !!phPend.mom;
      delete phPend.mom; T.sendText('喔'); await w(1900); delete phPend.mom; T.sendText('啊'); await w(1900); delete phPend.mom; T.sendText('欸'); await w(1900); o.ended = PH_REST_LINES.some(x => th().includes(x)) && phResting('mom');
      o.restFoot = /在休息/.test(document.querySelector('.ph-foot').textContent) && !document.querySelector('.ph-foot input') && !/送禮物|邀請來家裡住/.test(document.querySelector('.ph-foot').textContent) && !document.querySelector('.ph-stk'); const n0 = phoneState().th.mom.length; T.sendText('喂'); o.blocked = phoneState().th.mom.length === n0;
      phoneNoAnswer.force = null; { const ph0 = phoneHere; phoneHere = () => null; o.busyCall = phoneNoAnswer('mom') === true; phoneHere = ph0; }   // 週末媽媽在家：不要讓日期影響測試 closePhone();
      const R = phoneTypeReply(phonePerson('dad'), '我今天去海邊'); o.resetOnMatch = !R.fallback; phRest.mom = 0;
      // 💒 扮家家酒
      openPhone(); await w(100); o.app = /扮家家酒/.test(document.getElementById('phoneWrap').textContent); closePhone();
      lifePlay(); await w(100); btn(/青蛙王子/).click(); await w(200); await nextAll(); o.ch1 = lifeState().ch === 1 && lifeState().prince === 'frog';
      lifePlay(); await w(100); btn(/舉辦婚禮/).click(); await w(150); o.fourDresses = document.querySelectorAll('#modalCard canvas').length === 5; btn(/粉紅公主婚紗/).click(); await w(200); await nextAll(); o.wed = lifeState().ch === 2 && lifeState().dress === 'pink' && G.wardrobe.includes('wed_pink');
      lifePlay(); await w(200); await nextAll(); o.home = lifeState().ch === 3;
      lifePlay(); await w(100); document.querySelectorAll('#modalCard input')[0].value = '小豆豆'; document.querySelectorAll('#modalCard input')[1].value = '小米粒'; btn(/就叫這個名字/).click(); await w(300); await nextAll(); await w(200); for (let i = 0; i < 6; i++) { babyCryGame.test.pick(babyCryGame.test.need()); await w(950); } await w(300); btn(/做好了/).click(); await w(300); await nextAll();
      o.baby = lifeState().ch === 4 && lifeState().baby.name === '小豆豆';
      lifePlay(); await w(100); btn(/麵包店/).click(); await w(300); const Q = tapQuest.test; for (let i = 0; i < 10; i++) { Q.S.items.length = 0; Q.S.items.push({ x: 50 + i * 25, y: 100, vx: 0, life: 9, e: '🍞', good: true }); Q.tap(50 + i * 25, 100); } await w(400); btn(/繼續/).click(); await w(300); await nextAll();
      o.job = lifeState().ch === 5 && lifeState().job === 'bakery';
      const b0 = G.bells, logN = lifeState().log.length; lifePlay(); await w(300); await nextAll(); await w(300);
      if (document.querySelector('#modalCard') && !$('#modal').hidden && repairGame.test) { repairGame.test.items.forEach(it => repairGame.test.tap(it.x, it.y)); await w(500); const d = btn(/做好了/); if (d) d.click(); await w(300); await nextAll(); }
      o.event = lifeState().d === today() && lifeState().log.length === logN + 1 && G.bells >= b0 + 60; o.oncePerDay = lifeState().dn === 1 && !!lifeNextLabel();
      o.noDivorce = !JSON.stringify(LIFE_EVENTS).includes('離婚') && !JSON.stringify(LIFE_EVENTS).includes('分手');
      openPhoneLife(); await w(100); o.album = /家庭相簿/.test(document.getElementById('phoneWrap').textContent) && /小豆豆/.test(document.getElementById('phoneWrap').textContent); closePhone();
      const badS = JSON.parse(JSON.stringify(G)); badS.life = { ch: 99 }; o.save = !('life' in normalizeSave(badS)) && normalizeSave(JSON.parse(JSON.stringify(G))).life.baby.name === '小豆豆';
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
