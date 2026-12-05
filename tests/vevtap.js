// 任務提示條的按鈕要真的點得到；按提示會有 👉 指著要按的按鈕（家長 12/05：「把作業本抱過來」按了沒反應——外框 pointer-events:none 把按鈕也擋掉了）。用真的滑鼠點，不是直接呼叫函式。
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 750, height: 1264 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  try { await p.getByText('跳過').click({ timeout: 1500 }); } catch (e) {}
  const o = {};
  await p.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); G.guide = 'done'; $('#modal').hidden = true; travelArrive('school', 0); await w(800); $('#modal').hidden = true;
    const h = hmisState(); h.pick = { d: today(), teacher: 'homework' }; if (h.done) delete h.done.teacher; hmisStart('teacher'); await w(200);
    for (let i = 0; i < 20 && vev && vev.step !== 'chain'; i++) { const sk = [...document.querySelectorAll('button')].find(b => /繼續|跳過|下一步|▶/.test(b.textContent) && b.offsetParent); if (sk) sk.click(); await w(400); } });
  o.chain = await p.evaluate(() => !!vev && vev.step === 'chain' && vev.ci === 0);
  o.hit = await p.evaluate(() => { const bt = document.querySelector('#vevBar .vev-act'), q = bt.getBoundingClientRect(); return document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2) === bt; });
  await p.locator('#vevBar .vev-hint').click({ timeout: 3000 }); await p.waitForTimeout(300);
  o.hintWorks = await p.evaluate(() => vev.hand === true && /把作業本/.test(host.say || '') && getComputedStyle(document.querySelector('#vevBar .vev-point'), '::before').content.includes('👉'));
  await p.locator('#vevBar .vev-act').first().click({ timeout: 3000 }); await p.waitForTimeout(300);
  o.step1 = await p.evaluate(() => vev && vev.ci === 1);
  await p.locator('#vevBar .vev-act').first().click({ timeout: 3000 }); await p.waitForTimeout(300);
  o.step2 = await p.evaluate(() => vev && vev.ci === 2);
  o.hintHit = await p.evaluate(() => { const bt = document.querySelector('#vevBar .vev-hint'), q = bt.getBoundingClientRect(); return document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2) === bt; });
  await p.locator('#vevBar .vev-act').first().click({ timeout: 3000 }); await p.waitForTimeout(300);
  o.done = await p.evaluate(() => !vev || vev.step === 'scene');
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
