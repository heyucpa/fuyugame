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
      G.guide = 'done'; close(); speak = () => true; G.safety = {}; const b0 = G.bells;
      const nextAll = async () => { for (let i = 0; i < 20; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！|翻頁|→/.test(b.textContent)); if (!nx) { const vs = document.getElementById('vevScene'); if (vs) { vs.click(); await w(120); continue; } break; } nx.click(); await w(120); } };
      openSafeMenu(); await w(50); const m = document.getElementById('modalCard').textContent; o.menu = ['地震來了', '廚房起火了', '賣場走失', '等不到爸媽'].every(x => m.includes(x)); close();
      o.allResolve = SAFE_STORIES.every(S => Object.values(S.nodes).every(n => n.choices.every(([, to]) => S.nodes[to] || S.endings[to])));
      safePlay('quake'); await w(200); await nextAll(); await w(200);
      const pick = re => { const b = [...document.querySelectorAll('#modalCard .lv-btn')].find(x => re.test(x.textContent)); if (b) b.click(); return !!b; };
      o.choice1 = pick(/桌子底下/); await w(200); await nextAll(); await w(200);
      o.choice2 = pick(/等老師指示/); await w(200); await nextAll(); await w(200);
      o.choice3 = pick(/走樓梯/); await w(200); await nextAll(); await w(200);
      o.choice4 = pick(/不行/); await w(200); await nextAll(); await w(300);
      o.best = G.safety.b.quake === 4 && G.safety.e.quake.includes('best') && G.bells - b0 === 150 && /完美結局/.test(document.getElementById('modalCard').textContent);
      close(); safePlay('quake'); await w(150); await nextAll(); pick(/桌子底下/); await w(150); await nextAll(); pick(/等老師指示/); await w(150); await nextAll(); pick(/走樓梯/); await w(150); await nextAll(); pick(/不行/); await w(150); await nextAll(); await w(200);
      o.noRepeatPay = G.bells - b0 === 150; close();
      safePlay('fire'); await w(150); await nextAll(); o.fireStarts = !!document.querySelector('#modalCard .lv-btn'); close();
      saveGame(); const raw = JSON.parse(localStorage.getItem(SAVE_KEY)); o.saved = raw.safety && raw.safety.b.quake === 4;
      const nz = normalizeSave(Object.assign({}, raw, { safety: { e: { quake: ['best', 5], x: ['a'] }, b: { quake: 9, fire: 2 } } })).safety; o.bad = nz.e.quake.length === 1 && !nz.e.x && nz.b.quake == null && nz.b.fire === 2;
      o.inMenu = allQuickGames().some(g => g.name === '安全小劇場');
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
