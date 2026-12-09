// 拖曳按鈕：📱 手機、「◀ 收起選單」可以拖、位置記住（重新整理還在）、拖完不會打開、一般點照常打開、寬螢幕預設不重疊、設定頁歸位
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1180, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  try { await p.getByText('跳過').click({ timeout: 1500 }); } catch (e) {}
  await p.evaluate(() => { G.guide = 'done'; $('#modal').hidden = true; localStorage.removeItem('myHouse_dragPos'); dragPhone.reset(); dragZoom.reset(); });
  const o = {};
  const box = async id => p.evaluate(id => { const r = document.getElementById(id).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }, id);
  const ph = await box('btnPhone'), zm = await box('btnZoom');
  o.noOverlap = zm.w > 0 && !(ph.x < zm.x + zm.w && zm.x < ph.x + ph.w && ph.y < zm.y + zm.h && zm.y < ph.y + ph.h);
  // 拖手機
  await p.mouse.move(ph.x + ph.w / 2, ph.y + ph.h / 2); await p.mouse.down(); await p.mouse.move(ph.x - 150, ph.y - 120, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(600);
  const ph2 = await box('btnPhone'); o.moved = Math.abs(ph2.x - (ph.x - 150 - 0 + 0)) < 40 && ph2.y < ph.y - 80;
  o.notOpened = await p.evaluate(() => !document.getElementById('phoneWrap'));
  o.saved = await p.evaluate(() => { const a = JSON.parse(localStorage.getItem('myHouse_dragPos') || '{}'); return !!a.phone; });
  await p.mouse.click(ph2.x + ph2.w / 2, ph2.y + ph2.h / 2); await p.waitForTimeout(300); o.clickOpens = await p.evaluate(() => !!document.getElementById('phoneWrap')); await p.evaluate(() => { try { closePhone(); } catch (e) {} });
  // 拖收起選單
  const z1 = await box('btnZoom'); await p.mouse.move(z1.x + z1.w / 2, z1.y + z1.h / 2); await p.mouse.down(); await p.mouse.move(z1.x - 200, z1.y + 60, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(200);
  const z2 = await box('btnZoom'); o.zoomMoved = z2.x < z1.x - 150; o.zoomNotToggled = await p.evaluate(() => !document.body.classList.contains('bigroom'));
  // 重新整理還在
  await p.reload(); await p.waitForTimeout(2000); try { await p.getByText('跳過').click({ timeout: 1500 }); } catch (e) {}
  const ph3 = await box('btnPhone'); o.persist = Math.abs(ph3.x - ph2.x) < 3 && Math.abs(ph3.y - ph2.y) < 3;
  // 歸位
  await p.evaluate(() => { dragPhone.reset(); dragZoom.reset(); }); const ph4 = await box('btnPhone'); o.reset = Math.abs(ph4.x - ph.x) < 3 && Math.abs(ph4.y - ph.y) < 3;
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
