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
      G.guide = 'done'; close(); localStorage.removeItem(FS_LOG);
      const files = { 'other.txt': 'x' }; files[`我的小屋備份-${curSlotName()}-2020-1-1.txt`] = 'old'; for (let i = 2; i <= 20; i++) files[`我的小屋備份-${curSlotName()}-2020-1-${i}.txt`] = 'o';
      let perm = 'granted';
      const dir = { name: '我的小屋備份', queryPermission: async () => perm, requestPermission: async () => { perm = 'granted'; return perm; },
        getFileHandle: async (n) => ({ createWritable: async () => { let buf = ''; return { write: async t => { buf += t; }, close: async () => { files[n] = buf; } }; } }),
        entries: async function* () { for (const k of Object.keys(files)) yield [k, {}]; }, removeEntry: async n => { delete files[n]; } };
      o.ok = await fsWriteBackup(dir); const mine = Object.keys(files).filter(k => k.startsWith('我的小屋備份-' + curSlotName() + '-'));
      o.wrote = files[`我的小屋備份-${curSlotName()}-${today()}.txt`] && files[`我的小屋備份-${curSlotName()}-${today()}.txt`].length > 100;
      await w(100); o.kept14 = Object.keys(files).filter(k => k.startsWith('我的小屋備份-' + curSlotName() + '-')).length <= FS_KEEP && 'other.txt' in files;
      o.logged = fsLog().d === today() && lastBackupAt() > Date.now() - 5000;
      o.daily = (await fsAutoBackup(false, dir)) === false;
      localStorage.removeItem(FS_LOG); perm = 'prompt'; fsNeedClick.testDir = dir; o.needClick = (await fsAutoBackup(false, dir)) === false && !!document.getElementById('fsChip');
      document.getElementById('fsChip').click(); await w(200); o.clickResumes = perm === 'granted' && !document.getElementById('fsChip') && fsLog().d === today();
      fsNeedClick.testDir = null;
      openTab('backup'); await w(100); o.section = !FS_OK || /電腦自動備份/.test(document.getElementById('tabBody').textContent); openTab('inv');
    } catch (e) { o.err = String(e.stack).slice(0, 300); }
    return o;
  });
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  await b.close(); process.exit(ok ? 0 : 1);
})();
