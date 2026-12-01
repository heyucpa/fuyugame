// 打擊強盜（警察局）：4 關、一關一關開、打贏給錢、第一次全破有強盜剋星；壞蛋兇臉（fierce）；存檔沿用 storyPlay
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
      G.guide = 'done'; delete G.storyPlay;
      o.fierce = [FT_WOLF, FT_WOLF_GRAN, FT_WITCH, FT_KING].every(sp => sp.fierce === true) && FT_ROBBER.fierce === 'mild' && FT_ROBBER_BOSS.fierce === 'mild';
      const c1 = document.createElement('canvas'); c1.width = c1.height = 80; const c2 = document.createElement('canvas'); c2.width = c2.height = 80;
      [[c1, false], [c2, true]].forEach(([c, h]) => { const g = c.getContext('2d'); g.translate(40, 60); g.scale(2, 2); drawCreature(g, FT_WOLF, { happy: h }); });
      o.fierceDiffers = c1.toDataURL() !== c2.toDataURL();
      travelArrive('police', 0); await w(600); o.menu = hostMenuEntries().some(e => /打擊強盜/.test(e[0]));
      openRobberRaid(); await w(100); let R = openRobberRaid.test;
      o.levels = R.levels === 4 && R.open(0) && !R.open(1) && [...document.querySelectorAll('#modalCard button')].filter(b => /關：/.test(b.textContent) && b.disabled).length === 3;
      const bank0 = G.bells;
      for (let i = 0; i < 4; i++) {
        R.play(i); await w(300); const T = openStoryBattle.test; T.me.en = 100; T.foe.hp = 10; T.act(3); for (let k = 0; k < 30 && !T.over; k++) await w(150);
        const go = [...document.querySelectorAll('#modalCard button')].find(b => /繼續/.test(b.textContent)); if (go) go.click(); await w(200);
        if (i === 0) o.paid = G.bells > bank0 && /抓到|投降|對不起/.test(document.getElementById('modalCard').textContent);
        openRobberRaid(); await w(100); R = openRobberRaid.test; if (i < 3) o['unlock' + (i + 2)] = R.open(i + 1);
      }
      o.allDone = /強盜剋星/.test(document.getElementById('modalCard').textContent) && storyState().rob4 === 1;
      const bad = JSON.parse(JSON.stringify(G)); bad.storyPlay = { rob1: 'x', rob2: 3 }; const nn = normalizeSave(bad); o.saveClean = !('rob1' in nn.storyPlay) && nn.storyPlay.rob2 === 3;
      close();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
