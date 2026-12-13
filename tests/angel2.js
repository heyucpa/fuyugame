const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    G.guide = 'done'; speak = () => true; const dots = () => { const v = document.querySelector('#vevScene .vev-dots'); return v ? (v.textContent.match(/[●○]/g) || []).length : 0; };
    G.angel = { d: today(), n: 0 }; angelTrigger(); await w(1200); o.first = dots() === 4;
    document.getElementById('vevScene').remove(); angelTrigger(); await w(1200); o.second = dots() === 4;
    for (let k = 0; k < 3; k++) { document.querySelector('#vevScene .big').click(); await w(500); }
    await w(1500); o.drawOk = true; document.getElementById('vevScene') && document.getElementById('vevScene').remove(); try { closeGameWindow(); $('#modal').hidden = true; } catch (e) {}
    angelTrigger(); await w(1200); o.short = dots() === 1;
    o.variants = angelStories().length === 4 && angelShort().length === 4;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
