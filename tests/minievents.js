const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
    G.guide = 'done'; speak = () => true; window.MINI_TEST = 1; delete G.miniEv; G.bells = 0; saveGame(); const places = Object.keys(MINI_EV); let shown = 0, paid = 0, portraits = 0, okPlaces = 0;
    for (const pl of places) { $('#modal').hidden = true; miniLast = 0; miniOnArrive(pl); G.away = { place: pl, idx: 0 }; await w(150);
      if (!$('#modal').hidden && /的小事件/.test($('#modalCard').textContent)) { shown++; if ($('#modalCard canvas')) portraits++; const b = [...document.querySelectorAll('#modalCard .big.alt')][0]; b.click(); await w(50); if (/💰/.test($('#modalCard').textContent)) paid++; if (btn(/^好！$/)) { btn(/^好！$/).click(); okPlaces++; } } }
    o.allPlaces = shown === places.length && okPlaces === places.length && places.length === 29; o.portraits = portraits === places.length; o.paid = paid >= 9 && miniState().c === 200;
    o.dayCap = miniState().c <= 200 && G.bells <= 200;
    // 同一個地方：一天最多 2 次、不重複
    const ids = []; G.miniEv.n = {}; G.miniEv.seen = {}; for (let k = 0; k < 4; k++) { $('#modal').hidden = true; miniLast = 0; miniOnArrive('park'); G.away = { place: 'park', idx: 0 }; await w(150); if (!$('#modal').hidden && miniShow.test) { ids.push(miniShow.test.id); $('#modal').hidden = true; miniShow.test = null; } }
    o.cap2 = ids.length === 2 && ids[0] !== ids[1];
    // 90 秒內不連續出現
    G.miniEv.n = {}; $('#modal').hidden = true; miniLast = Date.now(); miniShow.test = null; miniOnArrive('school'); G.away = { place: 'school', idx: 0 }; await w(150); o.cooldown = $('#modal').hidden;
    // 正在忙（例如開著別的視窗）不出現；走掉了也不出現
    miniLast = 0; $('#modal').hidden = false; miniOnArrive('bank'); G.away = { place: 'bank', idx: 0 }; await w(150); o.busy = !miniShow.test || miniShow.test.place !== 'bank'; $('#modal').hidden = true;
    miniLast = 0; miniShow.test = null; miniOnArrive('pool'); G.away = { place: 'park', idx: 0 }; await w(150); o.left = !miniShow.test;
    // 沒看過的先出
    G.miniEv.seen = { p1: '2000-01-01', p2: '2000-01-02' }; G.miniEv.n = {}; o.unseenFirst = miniPick('park')[0] === 'p3';
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.miniEv.seen.p1 === '2000-01-01' && Number.isInteger(N.miniEv.c);
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { miniEv: { d: 5, n: { park: 'x', school: 1 }, seen: { p1: 7 }, c: -3 } })); o.badSave = bad.miniEv.n.school === 1 && !('park' in bad.miniEv.n) && !('p1' in bad.miniEv.seen) && bad.miniEv.c === 0 && bad.miniEv.d == null;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
