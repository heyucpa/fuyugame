const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    const nextAll = async () => { for (let i = 0; i < 10; i++) { const st = document.querySelector('#vevScene .vev-stage'); if (!st) break; st.click(); await w(220); } };
    try {
      window.LIFE_NOAUTO = 1;
      G.guide = 'done'; speak = () => true; $('#modal').hidden = true;
      // 💃 跳舞＋🎬 錄影
      o.dancePose = SELFIE_POSES.some(p => p[0] === 'dance');
      openPhoneCamera(); await w(150); const C = openPhoneCamera.test; C.flip(); C.S.pose = 'dance'; await w(100);
      { const c = document.createElement('canvas').getContext('2d'); drawSelfie(c, 300, 200, 1.3, C.S); o.danceDraw = true; }
      C.rec(); await w(5900); const V = await new Promise(r => vidAll(r)); o.recorded = V.length >= 1 && V[0].frames.length >= 30 && /跳舞/.test(V[0].title);
      openPhoneAlbum(); await w(400); o.inAlbum = /🎬 影片/.test(document.getElementById('phoneWrap').textContent);
      openPhoneVideo(V[0].id); await w(500); const im = document.querySelector('#phoneWrap img'); const s1 = im && im.src; await w(400); o.plays = !!im && im.src !== s1;
      closePhone();
      // 💒 新王子＋新事件
      o.princes = ['leopard', 'penguin', 'kitty', 'puppy'].every(id => LIFE_PRINCES.some(p => p.id === id));
      delete G.life; lifePlay(); await w(150); const pb = [...document.querySelectorAll('#modalCard button')].find(b => /企鵝王子/.test(b.textContent)); o.pickBtn = !!pb; pb.click(); await w(200); await nextAll(); o.picked = lifeState().prince === 'penguin';
      o.saveOk = normalizeSave(JSON.parse(JSON.stringify(G))).life.prince === 'penguin';
      delete G.life; lifePlay(); await w(150); const pp = [...document.querySelectorAll('#modalCard button')].find(b => /爸爸王子/.test(b.textContent)); o.papaBtn = !!pp; pp.click(); await w(200); await nextAll();
      lifePlay(); await w(150); const kinds = [...document.querySelectorAll('#modalCard button')].map(b => b.textContent).join('|'); o.noWed = !/舉辦婚禮/.test(kinds) && /一起住/.test(kinds);
      [...document.querySelectorAll('#modalCard button')].find(b => /一起住/.test(b.textContent)).click(); await w(200); await nextAll(); o.papaHome = lifeState().ch === 2 && lifeState().kind === 'friend' && lifeState().prince === 'papa';
      o.babyNotHuman = !lifeBabyLook().human; { const c = document.createElement('canvas').getContext('2d'); vevNb(c, lifePrince(), 100, 100, 1.5, {}); o.papaDraw = true; }
      o.papaSave = normalizeSave(JSON.parse(JSON.stringify(G))).life.prince === 'papa';
      // 🎨 自己畫禮服
      delete G.life; delete G.lifeDressImg; lifePlay(); await w(150); [...document.querySelectorAll('#modalCard button')].find(b => /獅子王子/.test(b.textContent)).click(); await w(200); await nextAll();
      lifePlay(); await w(150); [...document.querySelectorAll('#modalCard button')].find(b => /舉辦婚禮/.test(b.textContent)).click(); await w(200);
      const cb = [...document.querySelectorAll('#modalCard button')].find(b => /自己畫禮服/.test(b.textContent)); o.customCard = !!cb; cb.click(); await w(200);
      const D = openDressDraw.test; D.draw(80, 180, 160, 260); D.stampAt(120, 230); o.onlyDress = (() => { const a = D.layer.getContext('2d').getImageData(120, 120, 1, 1).data; return a[3] === 0; })();   // 臉的位置沒有被畫到
      D.done(); await w(400); await nextAll(); await w(300); o.wedCustom = lifeState().dress === 'custom' && lifeState().ch === 2 && /^data:image\/png/.test(G.lifeDressImg || '');
      o.dressSave = normalizeSave(JSON.parse(JSON.stringify(G))).lifeDressImg === G.lifeDressImg; { const bad = JSON.parse(JSON.stringify(G)); bad.lifeDressImg = 'javascript:1'; o.dressBad = !normalizeSave(bad).lifeDressImg; }
      o.events = ['away', 'lostpet', 'stuck', 'reunion', 'snow', 'forgot', 'cup'].every(id => LIFE_EVENTS.some(e => e.id === id)) && !JSON.stringify(LIFE_EVENTS).includes('離婚');
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
