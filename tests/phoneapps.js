// 手機 App 與吵架：朋友生氣（道歉／解釋／頂嘴／送餅乾和好）、相機濾鏡相框拍照進相簿、傳照片給朋友、計算機、手電筒、音樂、朋友姊妹話題變多、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; delete G.phone; const nb = NEIGHBORS[1], fid = 'nb_' + nb.id;
      o.topics = PH_FRIEND_TOPICS.length >= 30 && PH_SIB_TOPICS.length >= 30 && phonePerson(fid).topics.length >= PH_FRIEND_TOPICS.length + 6;
      o.start = phoneFightStart(fid) === true && !!phoneFight(fid) && phPend[fid].fight === true;
      openPhoneChats(); await w(100); o.listMark = /生氣中/.test(document.getElementById('phoneWrap').textContent); closePhone();
      const said = []; const say = (who, t) => said.push(t);
      o.worse = phoneFightReply(fid, 'worse', say) === 'worse' && phoneFight(fid).lv === 2;
      o.half = phoneFightReply(fid, 'half', say) === 'half' && phoneFight(fid).lv === 0;
      const f0 = G.friends[nb.id] || 0; o.made = phoneFightReply(fid, 'ok', say) === 'made' && !phoneFight(fid) && (G.friends[nb.id] || 0) === f0 + 1;
      phoneFightStart(fid); delete phPend[fid]; G.food = Object.assign(G.food || {}, { cookie: 1 }); openPhoneThread(fid); await w(150);
      const ck = [...document.querySelectorAll('.ph-foot button')].find(b => /餅乾/.test(b.textContent)); o.cookieBtn = !!ck; ck && ck.click(); await w(1200);
      o.cookie = !phoneFight(fid) && !(G.food.cookie > 0); closePhone();
      phoneFightStart(fid); delete phPend[fid]; openPhoneThread(fid); await w(150); openPhoneThread.test.sendText('我是故意的嗎'); await w(1800); o.stillMad = !!phoneFight(fid); openPhoneThread.test.sendText('對不起啦'); await w(1800);
      o.typeSorry = !phoneFight(fid); closePhone();
      localStorage.removeItem(photoKey()); openPhone(); await w(100); const t = document.getElementById('phoneWrap').textContent; o.grid = ['相機', '相簿', '地圖', '音樂', '新聞', '計算機', '生日', '手電筒'].every(k => t.includes(k));
      const n0 = loadPhotos().length; openPhoneCamera(); await w(300); openPhoneCamera.test.setFilter('bw'); openPhoneCamera.test.setFrame('heart'); openPhoneCamera.test.shoot(); await w(1200);
      o.shot = loadPhotos().length === Math.min(n0 + 1, PHOTO_MAX); const pid = loadPhotos().slice(-1)[0].id;
      openPhoneAlbum(); await w(100); o.album = document.querySelectorAll('#phoneWrap img').length >= 1;
      phoneSharePhoto(pid); await w(100); [...document.querySelectorAll('#phoneWrap .ph-row')].find(r => r.textContent.includes(nb.name)).click(); await w(1200);
      o.share = G.phone.th[fid].some(m => m[1] === '[[img:' + pid + ']]') && !!phoneImgCanvas('[[img:' + pid + ']]') && document.querySelectorAll('#phoneWrap img').length >= 1;
      openPhoneCalc(); ['1', '2', '+', '3', '='].forEach(k => openPhoneCalc.test.press(k)); o.calc = openPhoneCalc.test.out === '15'; ['8', '÷', '0', '='].forEach(k => openPhoneCalc.test.press(k)); o.div0 = /不能/.test(openPhoneCalc.test.out);
      openPhoneLight(); await w(100); o.light = !!document.getElementById('phLight'); [...document.querySelectorAll('button')].find(b => /關掉/.test(b.textContent)).click(); o.lightOff = !document.getElementById('phLight');
      openPhoneMusic(); await w(100); o.music = document.querySelectorAll('#phoneWrap .ph-row').length >= 2; closePhone();
      const bad = JSON.parse(JSON.stringify(G)); bad.phone.fight = { id: 5 }; o.saveClean = !normalizeSave(bad).phone.fight; bad.phone.fight = { id: fid, lv: 1, w: 2 }; const k2 = normalizeSave(bad).phone.fight; o.saveKeep = !!k2 && k2.id === fid;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
