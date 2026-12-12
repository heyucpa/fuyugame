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
      G.guide = 'done'; speak = () => true; $('#modal').hidden = true;
      // 生活事件：一個接一個，一天 5 個
      G.life = { ch: 5, prince: 'lion', kind: 'wed', baby: { name: '小豆豆' }, job: 'bakery', log: [], d: '', dn: 0 };
      lifePlay.force = 'walk'; lifePlay(); await w(200); await nextAll(); await w(1300);
      o.pauseBtn = !!document.getElementById('lifePause'); await w(3300); o.autoNext = lifeState().dn === 2;
      // 按暫停就停
      document.querySelectorAll('#vevScene').forEach(x => x.remove()); closeGameWindow(); $('#modal').hidden = true; lifeAutoNext(); await w(200); document.getElementById('lifePause').click(); const dn = lifeState().dn; await w(3500); o.paused = lifeState().dn === dn && !document.getElementById('vevScene');
      // 一天最多 5 個
      lifeState().dn = 5; o.max = lifeNextLabel() === null; lifeState().d = '2000-01-01'; o.nextDay = !!lifeNextLabel();
      o.save = normalizeSave(JSON.parse(JSON.stringify(G))).life.dn === lifeState().dn;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
