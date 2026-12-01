// 沒玩過的關卡有 NEW：打擊強盜、一起抓小偷、演習、故事扮演；打贏的、鎖住的不會有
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
      G.guide = 'done'; G.storyPlay = { rob1: 1, hero: 2 }; copState().lv = 2; copState().dlv = 0;
      const nw = () => [...document.querySelectorAll('#modalCard .is-new')].map(b => b.textContent);
      openRobberRaid(); await w(100); let n = nw(); o.rob = n.length === 1 && /第 2 關/.test(n[0]);
      close(); openCopChase(); await w(100); n = nw(); o.cop = n.length === 1 && /第 3 關/.test(n[0]);
      close(); openThiefDrill(); await w(100); n = nw(); o.drill = n.length === 1 && /第 1 關/.test(n[0]);
      close(); openStoryPlayMenu(); await w(100); n = nw(); o.story = n.length === 4 && !n.some(t => /勇者/.test(t));
      const b0 = document.querySelector('#modalCard .is-new'); o.badge = getComputedStyle(b0, '::after').content.includes('NEW');
      close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
