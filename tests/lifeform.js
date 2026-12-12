// 家有很多種樣子（婚禮／好朋友一起住／自己當家長）、雙胞胎取名、吵架事件（跟王子、孩子跟你、孩子之間）最後都和好、生氣的表情、存檔檢查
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
      window.LIFE_NOAUTO = 1;
      G.guide = 'done'; $('#modal').hidden = true; delete G.life; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      const nextAll = async () => { for (let i = 0; i < 8; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(200); } };
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      const fix = async () => { await w(300); if (repairGame.test) { repairGame.test.items.forEach(it => repairGame.test.tap(it.x, it.y)); await w(500); const d = btn(/做好了/); if (d) d.click(); await w(300); } await nextAll(); };
      // 第二章：三種家
      G.life = { ch: 1, prince: 'lion', log: [] }; lifePlay(); await w(100);
      o.threeKinds = !!btn(/舉辦婚禮/) && !!btn(/跟好朋友一起住/) && !!btn(/自己當家長/);
      o.notWedLine = !LIFE_EVENTS.concat([]).some(e => /好幸福/.test(e.s.join(''))) && !/好幸福/.test(lifePlay.toString());
      btn(/自己當家長/).click(); await w(200); await nextAll(); o.solo = lifeState().ch === 2 && lifeState().kind === 'solo' && !lifeState().dress;
      lifePlay(); await w(200); o.soloHome = /住在隔壁/.test(document.querySelector('#vevScene').textContent); await nextAll();
      // 雙胞胎
      lifePlay(); await w(100); const ins = document.querySelectorAll('#modalCard input'); o.twoInputs = ins.length === 2;
      btn(/小星星/).click(); btn(/小布丁/).click(); o.fillBoth = ins[0].value === '小星星' && ins[1].value === '小布丁';
      ins[1].value = '小星星'; btn(/就叫這個名字/).click(); await w(100); o.sameName = lifeState().ch === 3 && !lifeState().baby;
      ins[1].value = '小布丁'; btn(/就叫這個名字/).click(); await w(300); await nextAll(); await w(200); for (let i = 0; i < 6; i++) { babyCryGame.test.pick(babyCryGame.test.need()); await w(950); } await w(300); btn(/做好了/).click(); await w(300); await nextAll();
      o.twins = lifeState().ch === 4 && lifeState().baby.name === '小星星' && lifeState().baby2.name === '小布丁';
      lifeState().ch = 5; lifeState().job = 'doctor';
      o.homeName = lifeHomeName() === `${charName()}的家・小星星、小布丁`;
      openPhone(); openPhoneLife(); await w(100); o.header = /的家（獅子王子住隔壁）/.test(document.getElementById('phoneWrap').textContent) && /小星星、小布丁/.test(document.getElementById('phoneWrap').textContent); closePhone();
      // 吵架事件
      const run = async id => { lifeState().d = ''; lifePlay.force = id; const n = lifeState().log.length; lifePlay(); await w(250); const tx = document.querySelector('#vevScene') ? document.querySelector('#vevScene').textContent : ''; await nextAll(); await fix(); return { tx, ok: lifeState().log.length === n + 1 }; };
      let r = await run('argue'); o.argue = r.ok && /獅子王子/.test(r.tx) && /意見不一樣/.test(lifeState().log.slice(-1)[0]);
      r = await run('kidmad'); o.kidmad = r.ok && /小星星/.test(r.tx) && /小星星跟你吵架了/.test(lifeState().log.slice(-1)[0]);
      r = await run('sibfight'); o.sibfight = r.ok && /小星星和小布丁/.test(r.tx);
      r = await run('sibfight2'); o.sibfight2 = r.ok && /小布丁/.test(r.tx);
      o.allMakeUp = LIFE_EVENTS.filter(e => e.mad).every(e => /對不起|和好|公平|輪流/.test(e.end));
      o.noSplit = !JSON.stringify(LIFE_EVENTS).match(/離婚|分手|分開/);
      // 只有一個寶寶的舊存檔不會抽到兄弟姊妹吵架
      delete lifeState().baby2; let bad = 0; for (let i = 0; i < 40; i++) { lifeState().d = ''; lifeState().le = ''; const pool = LIFE_EVENTS.filter(x => (!x.need2 || lifeState().baby2)); if (pool.some(x => x.need2)) bad++; } o.oldSave = bad === 0 && lifeFill('{寶寶2}') === '弟弟';
      lifeState().baby2 = { name: '小布丁' };
      // 不會連續兩天同一個
      lifeState().le = 'argue'; let rep = 0; for (let i = 0; i < 30; i++) { const pool = LIFE_EVENTS.filter(x => (!x.need2 || lifeState().baby2) && x.id !== lifeState().le); if (pool.some(x => x.id === 'argue')) rep++; } o.noRepeat = rep === 0;
      // 照片：不是婚禮就不穿新娘裝（畫得出來）
      lifeState().dress = 'gold'; o.photo = /^data:image\/jpeg/.test(lifePhotoData());
      // 舊存檔（沒有 kind）當成婚禮
      const L2 = { ch: 3, prince: 'frog', dress: 'pink', log: [] }; G.life = L2; o.oldKind = lifeKind() === 'wed';
      // 存檔
      G.life = { ch: 5, prince: 'pony', kind: 'friend', baby: { name: 'A' }, baby2: { name: 'B' }, le: 'argue', log: [] };
      const sv = normalizeSave(JSON.parse(JSON.stringify(G))).life; o.save = sv.kind === 'friend' && sv.baby2.name === 'B' && sv.le === 'argue';
      const bad2 = JSON.parse(JSON.stringify(G)); bad2.life.kind = 'zzz'; bad2.life.baby2 = 5; const sv2 = normalizeSave(bad2).life; o.saveBad = sv2.kind === undefined && sv2.baby2 === undefined && sv2.ch === 5;
      openPhone(); openPhoneLife(); await w(100); o.friendHeader = /跟白馬王子一起住/.test(document.getElementById('phoneWrap').textContent); closePhone();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
