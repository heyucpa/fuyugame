const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)); G.guide = 'done'; speak = () => true; $('#modal').hidden = true;
    let answer = null; readPin = (msg, cb) => cb(answer);   // 模擬家長輸入密碼
    // 🔒 家長在家裡設密碼 → 存檔裡也記一份
    saveRestCfg(Object.assign(restCfg(), { pin: '2468' })); o.saved = G.parentPin === '2468';
    // 🏫 學校電腦（這台沒有設定）：密碼一樣有效
    localStorage.removeItem(REST_CFG_KEY); o.school = restCfg().pin === '2468';
    let opened = false; parentOkUntil = 0; answer = '0000'; settingsGate(() => { opened = true; }); o.gateWrong = !opened;
    answer = '2468'; settingsGate(() => { opened = true; }); o.gateRight = opened;
    // ☁️ 雲端密碼平常藏起來
    cloudSetCfg({ code: '123456789012', ver: 1 }); cloudSection.shown = false; const body = document.createElement('div'); document.body.appendChild(body); cloudSection(body);
    const box = () => document.getElementById('cloudBox').textContent;
    o.masked = /●●●●/.test(box()) && !/1234-5678-9012/.test(box()) && !!document.getElementById('cloudCodeReveal');
    answer = '1111'; document.getElementById('cloudCodeReveal').click(); await w(50); o.wrongStill = !/1234-5678-9012/.test(box());
    answer = '2468'; document.getElementById('cloudCodeReveal').click(); await w(50); o.reveal = /1234-5678-9012/.test(box());
    // 存檔檢查
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.parentPin === '2468';
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { parentPin: 'abc' })); o.badSave = !('parentPin' in bad);
    // 取消家長密碼：存檔裡的也拿掉
    saveRestCfg(Object.assign(restCfg(), { pin: '' })); o.cleared = !('parentPin' in G) && restCfg().pin === '';
    cloudSetCfg(null); localStorage.removeItem(REST_CFG_KEY);
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
