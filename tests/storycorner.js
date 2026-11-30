// 電影院的故事扮演角落：服裝架和牆上海報都在、點了打開故事扮演、放映師會提醒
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
      G.guide = 'done'; travelArrive('cinema', 0); await w(800);
      const room = curRoom();
      o.rack = room.items.some(q => q.id === 'story_rack') && FURNITURE_ACT.story_rack === 'story_play';
      o.poster = room.wallItems.some(q => q.id === 'story_poster') && wallActOf('story_poster') === 'story_play';
      const it = room.items.find(q => q.id === 'story_rack');
      fufuStartAct('story_play', performance.now(), it, false); await w(1700);
      o.opens = !document.getElementById('modal').hidden && /故事扮演/.test(document.getElementById('modalCard').textContent);
      document.getElementById('modal').hidden = true; fufu.act = null;
      o.hostHint = HOST_PERSONA.cinema.some(t => /服裝架/.test(t));
      close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
