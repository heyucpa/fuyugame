// 主人的任務改成動手做：熊教練（鋪軟墊、擺水、掛彩帶）、老師（抱作業本、照號碼排、發作業本）、館員（書放到對的書架，放錯會提醒）都要真的點，做完有獎勵；找東西的任務照舊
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
      const nextAll = async () => { for (let i = 0; i < 10; i++) { const nx = [...document.querySelectorAll('#vevScene button')].find(b => /下一頁|好！/.test(b.textContent)); if (!nx) break; nx.click(); await w(150); } };
      const btn = re => [...document.querySelectorAll('#modalCard button')].find(b => re.test(b.textContent));
      const play = async (hid, mid, place) => { G.hmis = { d: today(), done: {}, last: {}, pick: { d: today(), [hid]: mid } }; travelArrive(place, 0); await w(400); document.querySelectorAll('#vevScene').forEach(x => x.remove()); $('#modal').hidden = true; vev = null;
        const b0 = G.bells; hmisStart(hid); await w(200); await nextAll(); await w(300); const M = HOST_MIS[hid].find(m => m.id === mid); const seen = [];
        for (let k = 0; k < M.games.length; k++) { const G0 = M.games[k]; seen.push(document.querySelector('#modalCard h2').textContent);
          if (G0.type === 'repair') { const T = repairGame.test; const one = T.items[0]; T.tap(one.x, one.y); await w(50); if (k === 0) o[mid + '_notYet'] = !btn(/做好了/); T.items.forEach(it => T.tap(it.x, it.y)); await w(500); }
          else if (G0.type === 'order') { const T = hmisOrderGame.test; const two = T.items.find(i => i.n === 2); T.tap(two.x, two.y); await w(30); o[mid + '_orderWrong'] = T.next === 1; T.items.slice().sort((a, b) => a.n - b.n).forEach(i => T.tap(i.x, i.y)); await w(100); }
          else if (G0.type === 'sort') { const T = hmisSortGame.test; const wrongK = T.S.findIndex(s => s[0] !== T.B[0][1]); T.tap(T.shelfX(wrongK) + 20, 180); await w(30); o[mid + '_sortWrong'] = T.i === 0; for (let j = 0; j < T.B.length; j++) { const k2 = T.S.findIndex(s => s[0] === T.B[j][1]); T.tap(T.shelfX(k2) + 20, 180); await w(500); } await w(200); }
          btn(/做好了/).click(); await w(500); }
        await nextAll(); await w(200); return { done: !!hmisState().done[hid], money: G.bells - b0, n: seen.length };
      };
      let r = await play('tkd', 'match', 'dojo'); o.tkd = r.done && r.money >= 120 && r.n === 3;
      r = await play('teacher', 'homework', 'school'); o.teacher = r.done && r.money >= 120 && r.n === 3;
      r = await play('librarian', 'shelf', 'library'); o.librarian = r.done && r.money >= 120 && r.n === 1;
      o.findKept = HOST_MIS.tkd.find(m => m.id === 'belt').kind === 'find' && !HOST_MIS.tkd.find(m => m.id === 'belt').games;
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
