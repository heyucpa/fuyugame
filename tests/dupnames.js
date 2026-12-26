// 🧩 同一個名字的函式／常數只能有一個（家長 12/26：石砌暖爐的火變一大團 → 河狸森林也有一個 drawFlame，把家具的火蓋掉了；evBusy 也撞名過）
// 家具的 drawFlame 一定是畫家具那個（6 個參數）
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
(async () => {
  const src = fs.readFileSync(path.resolve(__dirname, '../house.html'), 'utf8');
  const dup = re => { const c = {}; for (const m of src.matchAll(re)) c[m[1]] = (c[m[1]] || 0) + 1; return Object.keys(c).filter(k => c[k] > 1); };
  const o = { noDupFunc: dup(/^function ([A-Za-z_$][\w$]*)/gm), noDupConst: dup(/^(?:const|let|var) ([A-Za-z_$][\w$]*)/gm) };
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  o.furnFlame = await p.evaluate(() => drawFlame.length === 6 && typeof beaverFlame === 'function');
  const ok = !o.noDupFunc.length && !o.noDupConst.length && o.furnFlame && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
