// 相簿 100 張：照片放 IndexedDB、舊的 localStorage 照片自動搬過去、存到 100 張就滿、重開還在、刪一張、相簿顯示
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
      G.guide = 'done'; $('#modal').hidden = true; for (let i = 0; i < 40 && !photoDBReady; i++) await w(100);
      o.ready = photoDBReady === true && PHOTO_MAX === 100;
      const tiny = snapPhoto(); o.tinySize = tiny.length < 80000;
      localStorage.setItem(photoKey(), JSON.stringify([{ id: 'old1', at: 1, place: '舊', data: tiny }, { id: 'old2', at: 2, place: '舊', data: tiny }])); photoMigrate(); await w(400);
      o.migrate = loadPhotos().some(p => p.id === 'old1') && loadPhotos().length >= 2 && localStorage.getItem(photoKey()) === null;
      savePhotos([]); let r = 'ok', n = 0; while (r === 'ok' && n < 120) { r = keepPhoto(tiny); n++; }
      o.hundred = loadPhotos().length === 100 && r === 'full' && n === 101;
      o.saveOk = saveGame() !== false; await w(600);
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  await p.reload({ timeout: 90000 }); await p.waitForTimeout(1500);
  Object.assign(o, await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try {
      for (let i = 0; i < 40 && !photoDBReady; i++) await w(100);
      o.persist = loadPhotos().length === 100; const id = loadPhotos()[5].id; o.del = deletePhoto(id) && loadPhotos().length === 99;
      G.guide = 'done'; $('#modal').hidden = true; openAlbum(); await w(100); o.album = /99 \/ 100/.test(document.getElementById('modalCard').textContent) && document.querySelectorAll('#modalCard .photo-thumb').length === 99; $('#modal').hidden = true;
      openPhoneAlbum(); await w(100); o.phoneAlbum = document.querySelectorAll('#phoneWrap img').length === 99; closePhone();
      savePhotos([]); await w(300);
    } catch (e) { o.err2 = String(e.stack).slice(0, 300); }
    return o;
  }));
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
