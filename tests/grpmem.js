const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message));
  await p.goto('file://' + path.resolve(__dirname, '../house.html'), { timeout: 90000 }); await p.waitForTimeout(1500);
  const o = await p.evaluate(async () => {
    const o = {}, w = ms => new Promise(r => setTimeout(r, ms));
    try {
      G.guide = 'done'; speak = () => true; $('#modal').hidden = true; delete G.grpMem;
      const R = t => phoneTypeReply(phonePerson('grp'), t);
      o.default = grpIds().join() === 'abu,mimi,lulu';
      const a = R('小羊和兔子咧松鼠咧，怎麼只有阿布來'); o.addMeme = grpIds().includes('meme') && grpIds().includes('qiqi') && /拉進群組/.test(a.text);
      R('琪琪咩咩旺旺在哪裡？'); o.addWang = grpIds().length === 6;
      o.notWant = !R('今天爬樹比賽好好玩，可是為什麼只有松鼠琪琪來？').go;
      o.want = !!R('大家要不要舉辦爬樹比賽？').go;
      openPhoneThread('grp'); await w(100); const mb = [...document.querySelectorAll('#phoneWrap button')].find(b => b.textContent === '👥'); o.membBtn = !!mb; mb.click(); await w(100);
      const leave = [...document.querySelectorAll('#phoneWrap button')].filter(b => /在群組裡/.test(b.textContent)); o.list = leave.length === 6; leave[5].click(); await w(100); o.removed = grpIds().length === 5; closePhone();
      o.stories = GRP_TOPICS.length >= 20 && GRP_STORIES.every(T => T.r.every(r => typeof r[0] === 'string' && typeof r[1] === 'string'));
      G.grpMem = ['abu', 'x']; o.norm = !normalizeSave(JSON.parse(JSON.stringify(G))).grpMem; delete G.grpMem;
      // 派對：成員多也不會出錯
      G.grpMem = ['abu', 'mimi', 'lulu', 'qiqi', 'meme', 'wangwang']; { const c = document.createElement('canvas').getContext('2d'); grpPartyScene(); await w(300); o.party = !!document.getElementById('vevScene'); document.querySelectorAll('#vevScene').forEach(x => x.remove()); }
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
