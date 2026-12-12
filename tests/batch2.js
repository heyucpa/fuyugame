const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    const nextAll = async () => { for (let i = 0; i < 10; i++) { const st = document.querySelector('#vevScene .vev-stage'); if (!st) break; st.click(); await w(200); } };
    try {
      G.guide = 'done'; speak = () => true; $('#modal').hidden = true; window.LIFE_NOAUTO = 1;
      // 📚 幫朋友解題
      playReview(RV_ZH1, 'all'); await w(150); const T = playReview.test, txt = () => document.getElementById('modalCard').textContent;
      o.palAsk = /教我|幫幫我|一起想|你會嗎/.test(txt());
      const q = T.pool[T.k], wrong = q.o.find(x => x !== q.o[0]); T.choose(wrong); await w(100); o.gentle = /差一點點/.test(txt()) && !/❌/.test(document.querySelector('.rv-why').textContent) && /一起看|學到|沒關係/.test(txt());
      T.next(); await w(100); const q2 = T.pool[T.k]; T.choose(q2.o[0]); await w(100); o.palThanks = /謝謝|小老師|學會|記住/.test(txt());
      closeGameWindow(); $('#modal').hidden = true;
      // 🛒 買菜
      G.life = { ch: 5, prince: 'lion', kind: 'wed', baby: { name: '豆豆' }, job: 'bakery', log: [], d: '', dn: 0 };
      o.events = ['grocery', 'breakfast', 'chores'].every(id => LIFE_EVENTS.some(e => e.id === id));
      lifePlay.force = 'grocery'; lifePlay(); await w(200); await nextAll(); await w(200);
      const Gq = groceryGame.test; o.shop = !!Gq; const notNeed = Gq.shelf.find(x => !Gq.need.includes(x)); Gq.pick(notNeed[0]); o.wrongItem = /不在購物清單/.test(document.getElementById('modalCard').textContent);
      Gq.need.forEach(x => Gq.pick(x[0])); await w(800); o.payScreen = /找回多少錢/.test(document.getElementById('modalCard').textContent);
      const total = Gq.need.reduce((a, x) => a + x[2], 0), btns = [...document.querySelectorAll('#modalCard .invite-row button')]; const bad = btns.find(b => b.textContent !== `${100 - total} 元`); if (bad) { bad.click(); await w(50); } o.hint = !bad || /差一點點|提示/.test(document.getElementById('modalCard').textContent);
      btns.find(b => b.textContent === `${100 - total} 元`).click(); await w(1500); o.paid = Gq.paid; await nextAll(); await w(300); o.logged = lifeState().log.some(x => /超市/.test(x));
      lifePlay.force = 'breakfast'; lifeState().d = ''; lifePlay(); await w(200); await nextAll(); await w(200); o.chore = !!(repairGame.test && document.getElementById('modalCard').textContent.match(/早餐/));
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
