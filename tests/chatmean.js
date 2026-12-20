const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}; G.guide = 'done'; speak = () => true; localStorage.removeItem(phWorryKey());
    const F = phoneFriends()[0], F2 = phoneFriends()[1], M = phonePeople().find(q => q.id === 'mom'), clr = P => { for (const k in phLast) delete phLast[k]; delete phBad[P.id]; delete phPend[P.id]; try { phoneState().fight = null; } catch (e) {} }, R = (P, t) => { for (const k in phLast) delete phLast[k]; return phoneTypeReply(P, t); };
    // ① 說自己被欺負：關心、要告訴大人、記到家長小報告
    const vs = ['同學打我', '有人欺負我', '他笑我胖', '我被同學罵', '大家都不跟我玩', '班上有人霸凌我'];
    o.victim = vs.every(t => { clr(F); const a = R(F, t).text; return /大人|老師|爸爸媽媽|不是你的錯/.test(a) && !/對不起|好棒|認真/.test(a); });
    clr(M); o.victimAdult = /謝謝你告訴我|心疼|勇敢/.test(R(M, '同學打我').text);
    o.logged = phWorryAll().filter(x => x.k === 'victim').length === vs.length + 1;
    // ② 說要欺負別人
    clr(F); const a2 = R(F, '我要打妹妹').text; o.others = /難過|不對|大人|不要動手/.test(a2) && phWorryAll().some(x => x.k === 'others' && /妹妹/.test(x.t));
    // ③ 對朋友說「我要打你」：第一次說出感受、第二次難過、第三次生氣要道歉
    clr(F2); const t1 = R(F2, '我要霸凌你'), t2 = R(F2, '我要踢你'), t3 = R(F2, '我要咬你');
    o.threat1 = /痛|怕|不對|不可以/.test(t1.text) && t1.mood === 'sad'; o.threat2 = t2.mood === 'sad' && t2.text !== t1.text; o.threat3 = t3.fight === true && /對不起/.test(t3.text);
    clr(F2); o.scary = /可怕|怕怕/.test(R(F2, '我要拿刀').text);
    clr(M); R(M, '我要打你'); R(M, '我要打你'); o.adultNoFight = !R(M, '我要打你').fight;
    // ④ 開玩笑的：原諒、提醒
    clr(F); R(F, '我要打你'); const j = R(F, '哈哈 騙你的啦').text; o.joke = /開玩笑|原諒/.test(j) && phBad[F.id].n === 0;
    // 不是欺負人的話不要誤會
    const okT = ['不好意思打擾你休息', '我推薦你看這本書', '我被媽媽罵了', '我等一下打電話給你', '我要打電動', '我要打籃球', '我丟球給你', '你好好笑', '我們來玩鬼抓人 我來抓你囉', '我要打給你'];
    o.noFalse = okT.every(t => { clr(F); const r = R(F, t); return r.mood !== 'angry' && !/不對|痛痛|告訴大人|老師/.test(r.text); }) && !phWorryAll().some(x => /打擾|推薦|媽媽罵/.test(x.t));
    clr(F); o.dontHit = /不會欺負你/.test(R(F, '你不要打我').text);
    // 家長小報告
    openParentReport(); await new Promise(r => setTimeout(r, 200)); const rp = $('#modalCard').textContent; o.report = /心情提醒/.test(rp) && /提到被欺負/.test(rp) && /同學打我/.test(rp) && /說要欺負別人/.test(rp) && /對朋友說打人的話/.test(rp); $('#modal').hidden = true;
    // 只存在這台機器：不進存檔
    o.notInSave = !JSON.stringify(G).includes('同學打我');
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
