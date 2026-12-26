// 📖 動物園的故事 3 集（家長 12/26）：園長選單有第 1 集；選錯會說為什麼、變灰、不會跳下一步；選對往下；看完第 1 集 st=1、拿零用錢、出現第 2 集；
// 第 2 集取名字記住、大象住進草原區；第 3 集看完得到「動物園小幫手」、大門口有牌子；再看一次不會重複拿錢；存檔驗證；可愛動物區有小羊、小鹿、兔子、狐狸
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1100, height: 760 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    const playAll = async (wrongFirst) => { for (let k = 0; k < 8 && !$('#modal').hidden; k++) { const T = zooStoryPlay.test, S = T.E.steps[T.si], bs = [...T.row.querySelectorAll('button')];
        const wi = S.btns.findIndex(x => typeof x[1] === 'string' && !/^(end|name\d)$/.test(x[1]));
        if (wrongFirst && wi >= 0) { const si0 = T.si; bs[wi].click(); await w(30); if (!(bs[wi].disabled && zooStoryPlay.test.si === si0 && /園長：/.test(T.fb.textContent))) o.wrongBad = true; }
        const ci = S.btns.findIndex(x => !(typeof x[1] === 'string' && !/^(end|name\d)$/.test(x[1]))); bs[ci === -1 ? 0 : ci].click(); await w(40); } };
    try { G.guide = 'done'; $('#modal').hidden = true; window.showcase = () => null; delete G.zoo;
      o.petting = ['sheep', 'deer', 'rabbit', 'fox'].every(k => ZOO_AREAS.some(A => A.animals.includes(k)) && ZOO_ANIMALS[k]);
      zooKeeperTalk(); await w(80); const b1 = [...$('#modalCard').querySelectorAll('button')].find(x => /第 1 集/.test(x.textContent)); o.menu1 = !!b1;
      const b0 = G.bells; b1.click(); await w(80); await playAll(true); o.ep1 = zooStoryState().st === 1 && G.bells === b0 + 150 && !o.wrongBad;
      zooKeeperTalk(); await w(80); o.menu2 = [...$('#modalCard').querySelectorAll('button')].some(x => /第 2 集/.test(x.textContent));
      zooStoryPlay(2); await w(50); for (let k = 0; k < 3; k++) { const T = zooStoryPlay.test, S = T.E.steps[T.si]; [...T.row.querySelectorAll('button')][S.btns.findIndex(x => !(typeof x[1] === 'string' && !/^(end|name\d)$/.test(x[1])))].click(); await w(30); }
      [...zooStoryPlay.test.row.querySelectorAll('button')][1].click(); await w(30); o.nameShown = /花生/.test($('#modalCard').textContent); await playAll(false);
      o.ep2 = zooStoryState().st === 2 && zooStoryState().en === 1; zooSt.a = null; zooInit(); o.elephant = zooSt.a.some(q => q.k === 'elephant' && q.area === 'savanna');
      zooStoryPlay(3); await w(50); await playAll(true); o.ep3 = zooStoryState().st === 3 && !o.wrongBad; await w(200); o.title = !!(G.title && G.title.got && G.title.got.zoohelp);
      const b3 = G.bells; zooStoryPlay(1, true); await w(50); await playAll(false); o.replayNoPay = G.bells === b3 && zooStoryState().st === 3;
      o.noNext = !zooStoryNext();
      const s1 = JSON.parse(JSON.stringify(G)); s1.zoo = { st: 9, en: 7 }; const n1 = normalizeSave(s1).zoo; o.saveCap = n1.st === 0 && n1.en === 0;
      const s2 = JSON.parse(JSON.stringify(G)); s2.zoo = 'x'; o.saveBad = normalizeSave(s2).zoo === undefined;
      const s3 = JSON.parse(JSON.stringify(G)); o.saveKeep = normalizeSave(s3).zoo.st === 3;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    delete o.wrongBad; return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
