// 🏅 名字下面的稱號（家長 12/23：點了沒反應）：用滑鼠真的點下去要打開「我的稱號」（不能被狀態卡的拖曳抓走），按「戴上」就換；拖標題列還是能拖卡片
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  try { await p.getByText('跳過').first().click({ timeout: 2000 }); } catch (e) {} await p.waitForTimeout(1200);
  const o = {};
  await p.evaluate(() => { G.guide = 'done'; $('#modal').hidden = true; document.querySelectorAll('#showcase').forEach(x => x.remove()); const S = titleState(); TITLES.slice(0, 3).forEach(T => { S.got[T.id] = '2026-12-20'; }); S.on = TITLES[0].id; updatePetCard(); });
  await p.waitForTimeout(300); await p.click('#kidStageLbl'); await p.waitForTimeout(400);
  o.opens = await p.evaluate(() => !$('#modal').hidden && /我的稱號/.test($('#modalCard h2').textContent));
  const wb = await p.$('#modalCard .title-tile button'); if (wb) { await wb.click(); await p.waitForTimeout(300); }
  o.wears = await p.evaluate(() => titleState().on !== TITLES[0].id && $('#kidStageLbl').textContent.includes(titleName(titleOn())));
  await p.evaluate(() => { $('#modal').hidden = true; });
  const hb = await (await p.$('#petCard .pc-head #kidNameLbl')).boundingBox(), r0 = await (await p.$('#petCard')).boundingBox();
  await p.mouse.move(hb.x + 5, hb.y + hb.height / 2); await p.mouse.down(); await p.mouse.move(hb.x - 60, hb.y + 40, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(200);
  const r1 = await (await p.$('#petCard')).boundingBox(); o.stillDrags = Math.abs(r1.x - r0.x) > 20 || Math.abs(r1.y - r0.y) > 20;
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
