const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => { const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    G.guide = 'done'; speak = () => true; delete G.hostAff; delete G.hostTalk; saveGame(); const realPhase = islPhase; islPhase = () => 'day';
    openIsland(); await w(600); $('#modal').hidden = true;
    const H = isl.npcs.filter(q => q.host); o.hosts = H.length === 3 && H.every(q => HOSTS[q.host] && PLACES[q.place] && q.home);
    o.neighbors = isl.npcs.filter(q => !q.host).length === 3;
    await w(2500); o.nearHome = H.every(q => Math.hypot(q.x - q.home[0], q.y - q.home[1]) < 10);
    // 表情：預設 3 顆愛心＝普通；低＝不開心（熊熊教練不服氣）；高＝微笑
    o.default = hostHearts('teacher') === 3 && JSON.stringify(hostFace('teacher')) === '{}';
    G.hostAff = { teacher: 2, tkd: 2, hospital: 35, police: 55 }; o.faces = hostFace('teacher').sad && hostFace('tkd').angry && !hostFace('tkd').sad && hostFace('hospital').happy && hostHearts('police') === 5 && hostHearts('teacher') === 1;
    // 點主人：打招呼、一天第一次好感 +1、低好感有提示
    const q = H[0]; G.hostAff[q.host] = 4; hostIslTalk(q); await w(100); o.talkLow = /🤍/.test($('#modalCard').textContent) && hostAffPts(q.host) === 5 && (q.host === 'tkd' ? /哼/.test($('#modalCard').textContent) : /喔……你好/.test($('#modalCard').textContent));
    hostIslTalk(q); o.onceADay = hostAffPts(q.host) === 5; $('#modal').hidden = true;
    G.hostAff[q.host] = 50; hostIslTalk(q); o.talkHigh = /最好的朋友/.test($('#modalCard').textContent) && /❤️❤️❤️❤️❤️/.test($('#modalCard').textContent); $('#modal').hidden = true;
    // 小事件幫忙主人：好感 +2
    G.hostAff.grandma = 15; window.MINI_TEST = 1; miniShow('grandma', MINI_EV.grandma[1]); [...document.querySelectorAll('#modalCard .big.alt')][0].click(); o.miniAff = hostAffPts('grandma') === 17; $('#modal').hidden = true;
    // 晚上回家：走到門口就不見；早上再出來
    islPhase = () => 'night'; for (let i = 0; i < 60 && !H.every(x => x.gone); i++) await w(250); o.night = H.every(x => x.gone);
    o.noTalkNight = !isl.npcs.find(q2 => !q2.gone && q2.host && Math.hypot(q2.x - H[0].x, q2.y - H[0].y) < .1);
    islPhase = () => 'day'; await w(400); o.morning = H.every(x => !x.gone); islPhase = realPhase;
    const N = normalizeSave(JSON.parse(JSON.stringify(G))); const bad = normalizeSave(Object.assign(JSON.parse(JSON.stringify(G)), { hostAff: { teacher: 99, police: 'x', bank: 10 }, hostTalk: 'z' })); o.save = N.hostAff.police === 55 && !('teacher' in bad.hostAff) && !('police' in bad.hostAff) && bad.hostAff.bank === 10 && bad.hostTalk == null;
    return o; });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
