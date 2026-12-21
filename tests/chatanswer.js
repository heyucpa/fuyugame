const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms)); G.guide = 'done'; speak = () => true;
    const F = phoneFriends()[0], TP = m => PH_FRIEND_TOPICS.find(T => T.m.includes(m)), R = (T, x) => { for (const k in phLast) delete phLast[k]; delete phBad[F.id]; phPend[F.id] = T; return phoneTypeReply(F, x); }, bad = [];
    const C = [['要不要一起玩', '好啊', /快來/], ['要不要一起玩', '在寫功課', /忙完/], ['要不要一起玩', '不要', /下次|等|好/], ['你今天在做什麼', '在畫畫', /畫畫/], ['你今天在做什麼', '不要', /不想說|聊別的/],
      ['你最喜歡吃什麼', '咖哩飯', /咖哩飯/], ['你最喜歡吃什麼', '我喜歡吃水餃', /水餃/], ['你最喜歡吃什麼', '你呢', /^我最喜歡/], ['你最喜歡吃什麼', '不知道', /沒關係|慢慢想/], ['你最喜歡吃什麼', '我喜歡布丁', /布丁好好吃/],
      ['我昨天做了一個好奇怪的夢', '我也是', /一起做夢|好像/], ['我今天幫媽媽洗碗了', '好棒喔', /媽媽說謝謝|嘿嘿/], ['摩天輪', '好啊', /遊樂園門口/], ['摩天輪', '我怕高', /旋轉木馬/], ['可以借我摸摸嗎', '好啊', /好軟/]];
    C.forEach(([k, x, ok]) => { const r = R(TP(k), x); if (!ok.test(r.text) || !r.answered) bad.push(`${k}｜${x} → ${r.text}`); });
    o.answers = bad.length === 0; if (bad.length) o.bad = bad.join(' ｜ ');
    // 她改問別的：當新話題
    const r2 = R(TP('你今天在做什麼'), '你喜歡什麼顏色'); o.newTopic = !r2.answered && /顏色|喜歡/.test(r2.text) && !phPend[F.id];
    // 重要的事還是優先：被欺負
    const r3 = R(TP('你今天在做什麼'), '同學打我'); o.victimFirst = /大人|老師|爸爸媽媽/.test(r3.text);
    // 真的聊天畫面：打字回答後選項按鈕收起來；答應來我家 → 真的會來
    openPhoneThread(F.id); await w(100); const T = openPhoneThread.test; phPend[F.id] = TP('我好想去你家玩'); T.sendText && 0; document.querySelector('.ph-foot') && 0;
    phoneInvite = null; T.sendText('可以快來'); await w(2200); o.ui = ![...document.querySelectorAll('.ph-foot button')].some(b => /今天不行耶|帶點心來/.test(b.textContent)) && phoneInvite === F.nb.id && /馬上出發/.test(phoneState().th[F.id].map(m => m[1]).join('|'));
    closePhone();
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
