// 扮家家酒全家福（第四章做完自動拍、App 再拍一張、還沒演完不能拍）＋重新扮家家酒（換王子、相簿和新娘裝留著）＋存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.life; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      const nextAll = async () => { for (let i = 0; i < 8; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(200); } };
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      // 第四章做完會自動拍全家福
      G.life = { ch: 4, prince: 'frog', dress: 'pink', baby: { name: '小豆豆' }, log: ['a'], d: '' }; if (!G.wardrobe.includes('wed_pink')) G.wardrobe.push('wed_pink'); saveGame();
      const n0 = loadPhotos().length;
      lifePlay(); await w(100); btn(/麵包店/).click(); await w(300); const Q = tapQuest.test; for (let i = 0; i < 10; i++) { Q.S.items.length = 0; Q.S.items.push({ x: 50 + i * 25, y: 100, vx: 0, life: 9, e: '🍞', good: true }); Q.tap(50 + i * 25, 100); } await w(400); btn(/繼續/).click(); await w(300); await nextAll();
      await w(1300); o.photoScene = !!document.querySelector('#vevScene') && /全家福/.test(document.querySelector('#vevScene').textContent);
      await nextAll(); await w(500);
      const ph = loadPhotos(); o.autoPhoto = lifeFamilyPhoto.last === 'ok' && ph.length === n0 + 1 && ph[0].place === '💒 全家福' && /^data:image\/jpeg/.test(ph[0].data) && ph[0].data.length > 5000;
      o.pop = !!document.getElementById('photoPop');
      // 手機 App：拍全家福、重新扮家家酒
      openPhone(); openPhoneLife(); await w(100); const pb = [...document.querySelectorAll('#phoneWrap button')];
      o.appBtns = pb.some(b => /拍一張全家福/.test(b.textContent)) && pb.some(b => /重新扮家家酒/.test(b.textContent));
      pb.find(b => /拍一張全家福/.test(b.textContent)).click(); await w(300); await nextAll(); await w(300);
      o.photo2 = loadPhotos().length === n0 + 2;
      // 還沒演完的時候不能拍
      // 重新開始
      const wr = G.wardrobe.slice(), logN = lifeState().log.length;
      openPhone(); openPhoneLife(); await w(100); [...document.querySelectorAll('#phoneWrap button')].find(b => /重新扮家家酒/.test(b.textContent)).click(); await w(200);
      o.ask = !!btn(/重新開始/); btn(/重新開始/).click(); await w(300);
      const L = lifeState(); o.replay = L.ch === 0 && L.n === 2 && !L.prince && !L.baby && !L.dress && !L.job && L.log.length === logN + 1 && /第 2 個/.test(L.log[L.log.length - 1]);
      o.keepDress = wr.every(x => G.wardrobe.includes(x)) && G.wardrobe.includes('wed_pink');
      o.choosePrince = !!btn(/獅子|小馬|青蛙/); close();
      const before = loadPhotos().length; lifeFamilyPhoto(false); await w(200); o.noPhotoEarly = !document.querySelector('#vevScene') && loadPhotos().length === before;
      // 存檔
      const sv = JSON.parse(JSON.stringify(G)); sv.life.n = 3; o.saveN = normalizeSave(sv).life.n === 3;
      const sv2 = JSON.parse(JSON.stringify(G)); sv2.life.n = 'x'; o.saveBad = normalizeSave(sv2).life.n === undefined && normalizeSave(sv2).life.ch === 0;
      const sv3 = JSON.parse(JSON.stringify(G)); sv3.life.n = -4; o.saveNeg = normalizeSave(sv3).life.n === undefined;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
