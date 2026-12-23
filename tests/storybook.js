// 繪本模式（配樂自動換、每頁指定配樂、結束換回、7 首都能播、表情動畫不會出錯）：畫面放大（畫布解析度變高）、點畫面翻頁、翻書動畫、說話變對話泡泡（字幕藏起來但文字還在）、旁白照舊、跳過、做完呼叫 done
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
      G.guide = 'done'; $('#modal').hidden = true; document.querySelectorAll('#vevScene').forEach(x => x.remove());
      let done = 0; const d = (g, W, H) => { g.fillStyle = '#9fd8ff'; g.fillRect(0, 0, W, H); };
      vevScene([{ text: '今天天氣好好。', draw: d }, { text: '阿布：「我們去玩吧！」', draw: d }, { text: '大家一起出發！', draw: d, big: true }], () => done++); await w(300);
      const T = vevScene.test, cv = document.querySelector('#vevScene canvas');
      o.bigger = cv.width > 360 && cv.getBoundingClientRect().width > 300;
      o.narr = !T.bubble && /天氣/.test(T.cap.textContent) && !T.cap.classList.contains('said');
      T.card.click(); await w(100); o.tapNext = T.i === 1 && cv.classList.contains('turn');
      o.bubble = !!T.bubble && /阿布/.test(T.bubble.textContent) && /我們去玩吧/.test(T.bubble.textContent) && T.cap.classList.contains('said') && /我們去玩吧/.test(T.cap.textContent);
      [...document.querySelectorAll('#vevScene button')].find(b => /下一頁/.test(b.textContent)).click(); await w(100); o.big = T.i === 2 && T.card.classList.contains('bigpic') && !T.bubble;
      [...document.querySelectorAll('#vevScene button')].find(b => /好！/.test(b.textContent)).click(); await w(100); o.done = done === 1 && !document.getElementById('vevScene');
      const prev = Sound.special(); vevScene([{ text: '🚨 警報響了！', draw: d }, { text: '大家一起拍手', draw: d, music: 'hero' }], () => {}); await w(100); o.moodTense = EVENT_QUIET ? (!vevScene.test.song && Sound.special() === prev) : (vevScene.test.song === 'tense' && Sound.special() === 'tense'); vevScene.test.go(); await w(50); o.pageMusic = EVENT_QUIET ? Sound.special() === prev : Sound.special() === 'hero';   /* 家長 12/23：事件時背景音樂關掉（EVENT_QUIET）→ 不換配樂 */ vevScene.test.close(); await w(50); o.restore = Sound.special() === prev;
      o.songs = ['mystery', 'tense', 'romance', 'sad', 'party', 'sea', 'hero'].every(k => { try { Sound.setSpecial(k); return Sound.special() === k; } catch (e) { return false; } }); Sound.setSpecial(null);
      o.emote = (() => { try { const c = document.createElement('canvas'); c.width = 360; c.height = 220; const g = c.getContext('2d'); VEV_LIVE = true; ['happy', 'angry', 'sad', 'scared'].forEach(k => vevNb(g, NEIGHBORS.filter(Boolean)[0], 100, 180, 2, { [k]: true })); ['joy', 'angry', 'worried', 'wow'].forEach(f => copDrawKid(g, 200, 190, 1, 0, false, 1, f)); VEV_LIVE = false; return true; } catch (e) { VEV_LIVE = false; return false; } })();
      vevScene([{ text: 'a', draw: d }, { text: 'b', draw: d }], () => done++); await w(100); document.querySelector('.vev-skip').click(); await w(50); o.skip = done === 2 && !document.getElementById('vevScene');
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
