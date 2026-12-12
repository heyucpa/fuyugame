const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try {
      G.guide = 'done'; speak = () => true; $('#modal').hidden = true; delete G.phone;
      // 留言後還在爸爸的聊天裡 → 直接在聊天裡回
      openPhoneThread('dad'); await w(100); phoneVmLeave('dad', '我想跟你說一件事！'); o.fast = G.phone.vm.at - Date.now() <= 41000;
      G.phone.vm.at = Date.now() - 1; phoneVmTick(); await w(200);
      const th = () => phoneState().th.dad.map(m => m[1]).join('|'); o.inThread = /聽到你的留言了/.test(th()) && /什麼事|在聽|祕密/.test(th()) && !G.phone.vm;
      o.shown = /聽到你的留言了/.test(document.querySelector('#phoneWrap').textContent); closePhone();
      // 在玩別的：先等，太久就改傳訊息
      phoneVmLeave('mom', '媽媽我愛你'); G.phone.vm.at = Date.now() - 1; $('#modal').hidden = false; phoneVmTick(); o.wait = !!G.phone.vm;
      G.phone.vm.at = Date.now() - 200000; phoneVmTick(); o.textLater = !G.phone.vm && /聽到你的留言了/.test(phoneState().th.mom.map(m => m[1]).join('|')); $('#modal').hidden = true;
      // 手機關著 → 回電（照舊）
      phoneVmLeave('dad', '晚安'); G.phone.vm.at = Date.now() - 1; let rang = false; const pr = phoneRing; phoneRing = () => { rang = true; }; phoneVmTick(); phoneRing = pr; o.ring = rang;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
