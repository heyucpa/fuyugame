const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    G.guide = 'done'; speak = () => true; delete G.title; G.badges = { honest: today() }; saveGame(); titleQ = [];
    const n0 = titleCheck(); o.firstSilent = n0.includes('newbie') && n0.includes('honest') && !titleQ.length && G.title.on === 'honest';
    updatePetCard(); await w(100); o.card = /誠實的好孩子/.test($('#kidStageLbl').textContent) && !/⭐⭐⭐/.test($('#kidStageLbl').textContent);
    G.spy = { n: 1, d: today() }; window.TITLE_TEST = 1; const n1 = titleCheck(); o.queued = n1.length === 1 && n1[0] === 'spy' && titleQ[0] === 'spy' && G.title.on === 'spy';
    await w(4600); const sc = document.getElementById('vevScene'); o.scene = !!sc && /得到新稱號「小偵探」/.test(sc.textContent); window.TITLE_TEST = 0;
    for (let i = 0; i < 4 && document.getElementById('vevScene'); i++) { document.querySelector('#vevScene .big').click(); await w(400); }
    o.noMoney = true; const b0 = G.bells; titleCheck(); o.noMoney = G.bells === b0;
    $('#kidStageLbl').click(); await w(300); const t = $('#modalCard').textContent; o.book = /我的稱號/.test(t) && /收集了 3 \/ 33/.test(t) && /小島探險家|？？？/.test(t) && /探險集章/.test(t);
    const tile = [...document.querySelectorAll('.title-tile')].find(x => /誠實的好孩子/.test(x.textContent)); tile.querySelector('button').click(); await w(300); o.wear = G.title.on === 'honest' && /誠實的好孩子/.test($('#kidStageLbl').textContent);
    const tile2 = [...document.querySelectorAll('.title-tile')].find(x => /小偵探/.test(x.textContent)); tile2.click(); await w(400); o.replay = !!document.getElementById('vevScene') && /小偵探/.test(document.getElementById('vevScene').textContent);
    for (let i = 0; i < 4 && document.getElementById('vevScene'); i++) { document.querySelector('#vevScene .big').click(); await w(400); } await w(300); o.backToBook = !$('#modal').hidden && /我的稱號/.test($('#modalCard').textContent);
    o.growBtn = [...document.querySelectorAll('#modalCard button')].some(b => /長大相簿/.test(b.textContent)); $('#modal').hidden = true;
    o.petName = /的好家人/.test(titleName(TITLE_BY_ID.petfam)) && TITLES.length === 33;   /* 12/26 多了「動物園小幫手」 */
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.title.on === 'honest' && !!N.title.got.spy;
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { title: { got: { honest: today(), 'BAD KEY': 'x', spy: 5 }, on: 'spy' } })); o.badSave = !!bad.title.got.honest && !bad.title.got.spy && !bad.title.got['BAD KEY'] && bad.title.on == null;
    const bad2 = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { title: 'x' })); o.badSave2 = bad2.title == null;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
