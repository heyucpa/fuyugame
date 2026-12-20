const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)), btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent)), txt = () => $('#modalCard').textContent;
    G.guide = "done"; speak = () => true; showcase = () => null; window.CHAIN_TEST = 1; window.MINI_TEST = 1; delete G.chain; G.bells = 0; saveGame();
    const arrive = async pl => { $('#modal').hidden = true; chainShow.test = null; miniShow.test = null; G.away = { place: pl, idx: 0 }; miniLast = 0; travelArrive.length; try { if (!chainOnArrive(pl)) miniOnArrive(pl); } catch (e) {} await w(200); };
    // 每個任務的每一站都是真的地方，而且有主人
    o.data = Object.keys(CHAIN_EV).filter(k => !CHAIN_EV[k].story).length === 6 && Object.values(CHAIN_EV).every(C => C.steps.length >= 3 && C.steps.every(s => PLACES[s[0]] && HOSTS[PLACES[s[0]].host]));
    // 開始：到第一站遇到，答應後地圖有 ❗、手機看得到下一步
    await arrive('restaurant'); o.offer = chainShow.test && chainShow.test.id === 'bento' && chainShow.test.kind === 'start' && /愛心便當/.test(txt()) && !!$('#modalCard canvas') && !miniShow.test;
    btn(/我來幫忙/).click(); await w(50); o.started = G.chain.id === 'bento' && G.chain.step === 1 && /下一步：去醫院/.test(txt()); btn(/^好！$/).click();
    o.mark = (islMapMarks().hospital || []).includes('❗') && !(islMapMarks().restaurant || []).includes('❗');
    openPhoneQuests(); await w(100); o.phone = /愛心便當（2\/3）/.test(document.body.textContent) && /下一步：去醫院/.test(document.body.textContent) && !!document.querySelector('.chain-go'); closePhone();
    // 跑錯地方不會前進；到對的地方才前進
    await arrive('library'); o.wrongPlace = G.chain.step === 1;
    await arrive('hospital'); o.step2 = chainShow.test && chainShow.test.step === 1 && /2\/3/.test(txt()); btn(/^✅ 好！$/).click(); await w(50); o.adv = G.chain.step === 2 && /去圖書館/.test(txt()); btn(/^好！$/).click();
    // 隔天還記得（不會忘記、不會扣分）
    G.chain.d = '2000-1-1'; o.keep = chainNext() && chainNext().place === 'library';
    const b0 = G.bells; await arrive('library'); btn(/完成了/).click(); await w(50);
    o.finish = !G.chain.id && G.chain.fin === 1 && G.bells === b0 + CHAIN_COIN && /完成/.test(txt()) && G.chain.done.bento === today(); btn(/^好！$/).click();
    o.noMark = !Object.values(islMapMarks()).some(a => a.includes('❗'));
    // 剛做完的 3 天內不會再出現；一天最多 2 個
    await arrive('restaurant'); o.gap = !chainShow.test;
    G.chain.n = CHAIN_DAY; await arrive('museum'); o.dayCap = !chainShow.test; G.chain.n = 0;
    // 「下次再說」也沒關係
    await arrive('museum'); btn(/下次再說/).click(); await w(50); o.skip = !G.chain.id && G.chain.done.coin === today(); btn(/^好！$/).click();
    // 正在忙時等一下再出現
    SC_QUEUE.length = 0; document.querySelectorAll("#showcase").forEach(x => x.remove()); $('#modal').hidden = false; chainShow.test = null; G.away = { place: 'uncle', idx: 0 }; chainOnArrive('uncle'); await w(200); o.waitBusy = !chainShow.test; $('#modal').hidden = true; await w(2700); o.afterBusy = chainShow.test && chainShow.test.id === "letter"; $('#modal').hidden = true;
    // 稱號
    G.chain.fin = 3; o.title = TITLE_BY_ID.runner.ok();
    // 存檔
    G.chain.id = 'dog'; G.chain.step = 2; const N = normalizeSave(JSON.parse(JSON.stringify(G))); o.save = N.chain.id === 'dog' && N.chain.step === 2 && N.chain.done.bento === today() && N.chain.fin === 3;
    const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { chain: { id: 5, step: 'x', n: -1, done: { a: 3, b: '2026-1-1' }, fin: 'z' } })); o.badSave = !bad.chain.id && bad.chain.n === 0 && bad.chain.fin === 0 && !('a' in bad.chain.done) && bad.chain.done.b === '2026-1-1';
    const bad2 = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { chain: [1] })); o.badSave2 = !('chain' in bad2);
    G.chain = { id: 'nope', step: 1, done: {} }; o.unknownId = chainNext() === null;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
