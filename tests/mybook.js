// 自己編故事：故事書裡的按鈕、預設一頁、加頁（最多 6）、選背景、角色最多 3 個、表情、寫字和點句子、存起來（最多 10 本）、播放、傳給朋友、刪頁、刪書、存檔檢查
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
      G.guide = 'done'; $('#modal').hidden = true; G.myBooks = []; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      openPhone(); await w(100); openPhoneBook(); await w(100); const mk = [...document.querySelectorAll('#phoneWrap button')].find(b => /自己編故事/.test(b.textContent)); o.entry = !!mk; mk.click(); await w(200);
      const T = openMyBookEditor.test; o.start = T.B.pages.length === 1 && !!document.querySelector('#modalCard canvas');
      btn(/晚上/).click(); await w(50); o.bg = T.B.pages[0].bg === 'night';
      btn(/怪盜狐狸/).click(); btn(/搶匪/).click(); await w(50); btn(/鯊魚王子/).click(); await w(50); o.max3 = T.B.pages[0].chars.length === 3 && !T.B.pages[0].chars.some(c => c.w === 'prince');
      const faceBtns = [...document.querySelectorAll('#modalCard button')].filter(b => b.textContent === '😠'); faceBtns[1].click(); await w(50); o.face = T.B.pages[0].chars[1].f === 'angry';
      btn(/哎呀，吵架了/).click(); await w(50); o.say = /吵架了/.test(T.B.pages[0].say);
      const inp = [...document.querySelectorAll('#modalCard input')][1]; inp.value = '怪盜狐狸：「我來了！」'; inp.dispatchEvent(new Event('input')); o.typed = T.B.pages[0].say === '怪盜狐狸：「我來了！」';
      for (let k = 0; k < 7; k++) { const a = btn(/加一頁/); if (a) { a.click(); await w(30); } } o.max6 = T.B.pages.length === 6 && !btn(/加一頁/);
      btn(/刪掉這一頁/).click(); await w(50); o.delPage = T.B.pages.length === 5;
      btn(/存起來/).click(); await w(100); o.saved = G.myBooks.length === 1 && G.myBooks[0].pages.length === 5;
      btn(/播放/).click(); await w(300); o.play = !!document.getElementById('vevScene') && vevScene.test.frames.length === 5 && vevScene.test.frames.every(f => f.noBook) && !!vevScene.test.bubble; vevScene.test.close(); await w(50);
      // 故事書列表、傳給朋友
      openPhone(); await w(50); openPhoneBook(); await w(100); o.listed = /我編的故事/.test(document.getElementById('phoneWrap').textContent);
      const share = [...document.querySelectorAll('#phoneWrap button')].find(b => b.textContent === '📤'); share.click(); await w(100); const row = document.querySelector('#phoneWrap .ph-row'); row.click(); await w(1200);
      o.shared = Object.values(phoneState().th).some(th => th.some(m => /我自己做了一本故事書/.test(m[1])));
      closePhone();
      // 最多 10 本
      G.myBooks = Array.from({ length: 10 }, (_, i) => ({ id: 'b' + i, title: 't' + i, pages: [{ bg: 'yard', chars: [], say: '' }] })); openMyBookEditor(); await w(100); btn(/存起來/).click(); await w(50); o.max10 = G.myBooks.length === 10; $('#modal').hidden = true;
      // 存檔
      const sv = JSON.parse(JSON.stringify(G)); sv.myBooks = [{ id: 'x', title: 'a'.repeat(30), pages: [{ bg: 'zz', chars: [{ w: 'hack', f: 'n' }, { w: 'nb:abu', f: 'qq' }, { w: 'me' }, { w: 'pet' }, { w: 'fox' }], say: 's'.repeat(99) }] }, 'bad', { id: 'y', pages: [] }];
      const n = normalizeSave(sv).myBooks; o.saveClean = n.length === 1 && n[0].title.length === 12 && n[0].pages[0].bg === 'yard' && n[0].pages[0].chars.length === 3 && n[0].pages[0].chars[0].w === 'nb:abu' && n[0].pages[0].chars[0].f === 'n' && n[0].pages[0].say.length === 40;
      const sv2 = JSON.parse(JSON.stringify(G)); sv2.myBooks = 'x'; o.saveBad = normalizeSave(sv2).myBooks === undefined;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
