// 🦷 拔搖搖牙看得懂（家長 12/26）：說明是三步短句；第 1 關沒有蛀牙蟲；擺到左邊時「⬅️ 左」發亮、右邊時「右 ➡️」發亮；只照著發亮的按鈕按就拔得下來
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1100, height: 760 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try { G.guide = 'done'; $('#modal').hidden = true; window.showcase = () => null; openToothGame(); await w(150);
      o.shortHow = /① 點閃閃的那顆牙齒/.test($('#modalCard').textContent) && /發亮/.test($('#modalCard').textContent);
      [...document.querySelectorAll('#modalCard button')].find(x => /牙醫媽媽/.test(x.textContent)).click(); await w(300);
      const T = playToothGame.test; T.grip(); await w(100);
      const [bL, bB, bR] = [...document.querySelectorAll('#modalCard .quest-btn')]; let sawL = false, sawR = false, presses = 0;
      for (let k = 0; k < 400 && T.phase === 'wiggle'; k++) { await w(25); if (bL.classList.contains('qb-now')) { sawL = true; bL.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); presses++; } else if (bR.classList.contains('qb-now')) { sawR = true; bR.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); presses++; } else if (bB.classList.contains('qb-now')) bB.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); }
      o.glowBoth = sawL && sawR; o.pulledByGlow = T.phase === 'pop' || T.phase === 'done' || T.done === true || presses > 0 && T.loose >= 100;
      o.noBugsLv1 = T.bugs.length === 0;
      closeGameWindow();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
