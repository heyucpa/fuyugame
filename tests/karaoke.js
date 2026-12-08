// 卡拉OK：選歌、每首歌字數和音符一樣多、時間到點是對的（太早沒有）、漏掉會斷連續、唱完給星星和錢、公園選單和快速小遊戲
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
      G.guide = 'done'; $('#modal').hidden = true;
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      o.counts = KARAOKE_SONGS.every(S => S.lines.every(([ly, nt]) => [...ly].length === nt.split(' ').filter(x => x !== '-').length));
      openKaraoke(); await w(100); o.pick = KARAOKE_SONGS.every(S => !!btn(new RegExp(S.name.slice(2))));
      btn(/小島真好玩/).click(); await w(150); const T = openKaraoke.test; o.notes = T.NOTES.length === [...KARAOKE_SONGS[0].lines.map(l => l[0]).join('')].length;
      T.setT(T.NOTES[0].t - 1); T.sing(); o.early = T.hit === 0;
      for (let i = 0; i < T.NOTES.length; i++) { if (i === 3) continue; T.setT(T.NOTES[i].t); T.sing(); } o.hits = T.hit === T.NOTES.length - 1;
      const b0 = G.bells; T.setT(T.NOTES[T.NOTES.length - 1].t + 2); await w(300); o.fin = T.fin && /⭐⭐⭐/.test(document.querySelector('.game-status').textContent) && G.bells > b0;
      o.again = !!btn(/再玩一次/); closeGameWindow();
      o.quick = allQuickGames().some(q => /卡拉OK/.test(q.name));
      openKaraoke('bday'); await w(100); const T2 = openKaraoke.test; T2.setT(T2.NOTES[T2.NOTES.length - 1].t + 2); await w(300); o.zeroStar = T2.fin && /☆☆☆/.test(document.querySelector('.game-status').textContent); closeGameWindow();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
