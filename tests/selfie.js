// 自拍模式（傳給媽媽，媽媽會針對自拍馬上回覆）：相機切換自拍、動作／表情／貼紙／一起拍的選項、拍好放進相簿（地點寫自拍）、可以傳給朋友、切回一般相機照舊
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
      G.guide = 'done'; $('#modal').hidden = true;
      openPhone(); await w(150); openPhoneCamera(); await w(150); const T = openPhoneCamera.test;
      o.flipBtn = [...document.querySelectorAll('#phoneWrap button')].some(b => /切換成自拍/.test(b.textContent));
      T.flip(); await w(100); const txt = () => document.getElementById('phoneWrap').textContent;
      o.opts = T.selfie && /比YA/.test(txt()) && /害羞/.test(txt()) && /貓耳/.test(txt()) && /愛心眼鏡/.test(txt()) && /一起拍/.test(txt()) && /妹妹/.test(txt());
      [...document.querySelectorAll('#phoneWrap button')].find(b => /貓耳/.test(b.textContent)).click(); await w(50); o.pickStk = T.S.stk === 'cat';
      [...document.querySelectorAll('#phoneWrap button')].find(b => /妹妹/.test(b.textContent)).click(); await w(50); o.together = T.S.sis === true && [...document.querySelectorAll('#phoneWrap button')].some(b => /✅ 👭 妹妹/.test(b.textContent));
      [...document.querySelectorAll('#phoneWrap button')].find(b => /🧑 朋友/.test(b.textContent)).click(); await w(50);
      o.friendRow = /選朋友/.test(txt()); const fb = [...document.querySelectorAll('#phoneWrap button')].filter(b => NEIGHBORS.some(n => n && b.textContent.startsWith(n.short)));
      o.friendList = fb.length >= 3; fb[2].click(); await w(50); o.friendPick = T.S.budId === NEIGHBORS.filter(Boolean).find(n => fb[2].textContent.startsWith(n.short)).id;
      if ((G.pets || []).filter(p => p && p.stage !== 'egg').length > 1) { [...document.querySelectorAll('#phoneWrap button')].find(b => /🐾 寵物/.test(b.textContent)).click(); await w(50); o.petRow = /選寵物/.test(txt()); }
      o.parents = /媽媽/.test(txt()) && /爸爸/.test(txt()) && SELFIE_POSES.length >= 8 && SELFIE_FACES.length >= 10;
      { const c3 = document.createElement('canvas'); c3.width = 360; c3.height = 240; try { SELFIE_FACES.forEach(([f]) => SELFIE_POSES.forEach(([p]) => drawSelfie(c3.getContext('2d'), 360, 240, .3, { face: f, pose: p, stk: 'none', mom: true, dad: true }))); o.allCombos2 = true; } catch (e) { o.allCombos2 = String(e); } }
      const c2 = document.createElement('canvas'); c2.width = 360; c2.height = 240; try { drawSelfie(c2.getContext('2d'), 360, 240, 0, Object.assign({}, T.S, { pet: true, petI: 0 })); o.drawPick = true; } catch (e) { o.drawPick = false; }
      const n0 = loadPhotos().length; T.shoot(); await w(800); const ph = loadPhotos(); o.saved = ph.length === n0 + 1 && ph[0].place === '🤳 自拍' && ph[0].data.length > 8000 && /自拍 拍好了/.test(txt());
      o.share = [...document.querySelectorAll('#phoneWrap button')].some(b => /傳給朋友/.test(b.textContent));
      [...document.querySelectorAll('#phoneWrap button')].find(b => /傳給朋友/.test(b.textContent)).click(); await w(150);
      const momRow = [...document.querySelectorAll('#phoneWrap .ph-row')].find(r => /媽媽/.test(r.textContent)); momRow.click(); await w(1600);
      const SEL = ['寶貝好可愛！我要設成手機桌布！', '哇～這張自拍笑得好甜！', '好可愛的貓耳朵！下次跟我一起拍！', '看到你的笑臉，今天都不累了！'];
      o.replyShown = SEL.some(x => document.getElementById('phoneWrap').textContent.includes(x));   // 回覆馬上出現在開著的聊天裡
      openPhone(); await w(100); openPhoneCamera(); await w(150);
      o.allCombos = SELFIE_POSES.every(([p]) => SELFIE_FACES.every(([f]) => SELFIE_STK.every(([s]) => { try { const c = document.createElement('canvas'); c.width = 360; c.height = 240; drawSelfie(c.getContext('2d'), 360, 240, 0, { pose: p, face: f, stk: s, sis: true, pet: true, bud: true }); return true; } catch (e) { return false; } })));
      T.flip(); await w(100); o.back = !T.selfie && !/比YA/.test(txt()) && /濾鏡/.test(txt()); const n1 = loadPhotos().length; T.shoot(); await w(800); o.normal = loadPhotos().length === n1 + 1 && loadPhotos()[0].place !== '🤳 自拍';
      closePhone();
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
