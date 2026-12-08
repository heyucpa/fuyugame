// 故事書：有大插圖的劇情播完收進故事書（每頁小圖＋字）、沒有大插圖的不收、同一天同一本不重複、手機 App、翻頁和唸出來、拿掉、本週回顧（不會被收進故事書）、角色說話聲不一樣、存檔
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
      G.guide = 'done'; $('#modal').hidden = true; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      for (let k = 0; k < 30 && !(photoDB && photoDBReady); k++) await w(100); o.db = !!(photoDB && photoDBReady);
      bookSave([]);
      const d = (g, W, H, t) => { g.fillStyle = '#9fd8ff'; g.fillRect(0, 0, W, H); copDrawKid(g, 180, 200, 1, t, false, 1, 'joy'); };
      vevScene([{ text: '第一頁', draw: d }, { text: '流星雨來了！', draw: d, big: true }, { text: '好開心', draw: d }]); await w(1300); vevScene.test.go(); await w(1300); vevScene.test.go(); await w(300); vevScene.test.go(); await w(200);
      let L = bookList(); o.saved = L.length === 1 && L[0].pages.length === 3 && L[0].pages.every(p => /^data:image\/jpeg/.test(p.img)) && L[0].cover === 1 && /流星雨/.test(L[0].title);
      vevScene([{ text: '普通的一頁', draw: d }, { text: '第二頁', draw: d }]); await w(200); vevScene.test.close(); o.noBig = bookList().length === 1;
      vevScene([{ text: '第一頁', draw: d }, { text: '流星雨來了！', draw: d, big: true }]); await w(200); vevScene.test.close(); o.dedupe = bookList().length === 1;
      vevScene([{ text: '怪盜狐狸的大冒險', draw: d, big: true }]); await w(200); vevScene.test.close(); o.second = bookList().length === 2;
      openPhone(); await w(100); const app = [...document.querySelectorAll('#phoneWrap *')].find(b => /^📚\s*故事書$/.test(b.textContent.trim())); o.app = !!app; if (app) app.click(); await w(150);
      o.list = openPhoneBook.test && openPhoneBook.test.n === 2 && document.querySelectorAll('#phoneWrap img').length >= 2;
      closePhone(); bookRead(bookList().find(b => /流星雨/.test(b.title))); await w(100); o.read = /流星雨/.test(document.getElementById('modalCard').textContent) && !!document.querySelector('#modalCard img');
      [...document.querySelectorAll('#modalCard button')].find(b => /下一頁/.test(b.textContent)).click(); await w(50); o.flip = bookRead.test.i === 1;
      o.readBtn = [...document.querySelectorAll('#modalCard button')].some(b => /唸給我聽/.test(b.textContent));
      const oc = window.confirm; window.confirm = () => true; [...document.querySelectorAll('#modalCard button')].find(b => /拿掉/.test(b.textContent)).click(); window.confirm = oc; await w(50); o.del = bookList().length === 1;
      // 本週回顧
      const n0 = bookList().length; o.recap = weekRecap(true) === true && vevScene.test.frames.length >= 3 && vevScene.test.frames.every(f => f.noBook); vevScene.test.close(); await w(100); o.recapNotBooked = bookList().length === n0 && Number.isInteger(G.recapWk);
      // 說話聲
      const a = vevVoiceOf('怪盜狐狸'), b = vevVoiceOf('米米'), c = vevVoiceOf(charName()); o.voices = a.f !== b.f && b.f !== c.f && a.f < b.f;
      vevScene([{ text: '阿布：「你好！」', draw: d }]); await w(100); o.voiceNoErr = !!vevScene.test.bubble; vevScene.test.close();
      const sv = JSON.parse(JSON.stringify(G)); sv.recapWk = 'x'; o.saveRecap = normalizeSave(sv).recapWk === undefined;
      // 重新打開還在
      await w(300); o.persist = await new Promise(res => { try { const r = indexedDB.open('myHouse_photos', 1); r.onsuccess = () => { const q = r.result.transaction('slots', 'readonly').objectStore('slots').get(bookKey()); q.onsuccess = () => res(Array.isArray(q.result) && q.result.length === bookList().length); q.onerror = () => res(false); }; r.onerror = () => res(false); } catch (e) { res(false); } });
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
