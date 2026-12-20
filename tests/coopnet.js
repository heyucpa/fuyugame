const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
(async () => {
  const srv = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(fs.readFileSync(path.resolve(__dirname, '../coop.html'))); }); await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1000, height: 600 } });
  await ctx.addInitScript(() => {   // 假的連線房間：同一個瀏覽器裡兩個分頁用 BroadcastChannel 互傳（跟 cloud/worker.js 的 Room 一樣的規則）
    class FakeWS { constructor(url) { const u = new URL(url); this.role = u.searchParams.get('role'); this.code = u.searchParams.get('code'); this.readyState = 0; window.__wsUrl = url; this.ch = new BroadcastChannel('room' + this.code);
        this.ch.onmessage = e => { const m = e.data; if (m.from === this.role) return;
          if (m.kind === 'join' && this.role === 'host') { this.ch.postMessage({ from: 'host', kind: 'ok' }); this.deliver('{"t":"peer","on":true}'); }
          else if (m.kind === 'ok' && this.role === 'guest' && this.readyState === 0) { this.readyState = 1; this.onopen && this.onopen(); this.deliver('{"t":"peer","on":true}'); }
          else if (m.kind === 'data' && this.readyState === 1) this.deliver(m.data);
          else if (m.kind === 'close' && this.readyState === 1) { this.deliver('{"t":"peer","on":false}'); if (m.from === 'host') this._close(4001); } };
        if (this.role === 'host') setTimeout(() => { this.readyState = 1; this.onopen && this.onopen(); }, 20);
        else { setTimeout(() => this.ch.postMessage({ from: 'guest', kind: 'join' }), 20); setTimeout(() => { if (this.readyState === 0) this._close(1006); }, 600); } }
      deliver(d) { setTimeout(() => this.onmessage && this.onmessage({ data: d }), 5); }
      send(d) { this.ch.postMessage({ from: this.role, kind: 'data', data: d }); }
      close() { if (this.readyState === 1) this.ch.postMessage({ from: this.role, kind: 'close' }); this._close(1000); }
      _close(code) { if (this.readyState === 3) return; this.readyState = 3; this.onclose && this.onclose({ code }); } }
    window.WebSocket = FakeWS;
  });
  const errs = [], url = 'http://127.0.0.1:' + srv.address().port + '/coop.html';
  const A = await ctx.newPage(), B = await ctx.newPage(); [A, B].forEach(p => p.on('pageerror', e => errs.push(e.stack || e.message)));
  await A.goto(url); await B.goto(url); await A.waitForTimeout(400);
  const o = {};
  // 房主開房間
  const code = await A.evaluate(() => { document.getElementById('mNet').click(); [...document.querySelectorAll('#netP button')].find(b => /開房間/.test(b.textContent)).click(); return COOP.NET.code; });
  await A.waitForTimeout(200); o.hostWait = await A.evaluate(() => /等夥伴加入/.test(document.getElementById('netP').textContent) && /^\d{4}$/.test(COOP.NET.code) && /\/room\?code=\d{4}&role=host/.test(window.__wsUrl));
  // 號碼打錯：找不到房間
  await B.evaluate(() => { document.getElementById('mNet').click(); [...document.querySelectorAll('#netP button')].find(b => /我要加入/.test(b.textContent)).click(); document.getElementById('netIn').value = '0000'; [...document.querySelectorAll('#netP button')].find(b => /^🚪 加入/.test(b.textContent)).click(); });
  await B.waitForTimeout(900); o.wrongCode = await B.evaluate(() => /找不到這個房間/.test(document.getElementById('netP').textContent));
  // 正確的號碼
  await B.evaluate(c => { [...document.querySelectorAll('#netP button')].find(b => /我要加入/.test(b.textContent)).click(); document.getElementById('netIn').value = c; [...document.querySelectorAll('#netP button')].find(b => /^🚪 加入/.test(b.textContent)).click(); }, code);
  await B.waitForTimeout(500); o.joined = await B.evaluate(() => /連上了/.test(document.getElementById('netP').textContent)) && await A.evaluate(() => COOP.NET.peer && /夥伴來了/.test(document.getElementById('netP').textContent));
  // 房主選第 1 關 → 夥伴也進到第 1 關
  await A.evaluate(() => [...document.querySelectorAll('#netP .lv button')][0].click()); await B.waitForTimeout(400);
  o.sameLevel = await B.evaluate(() => COOP.L && COOP.L.i === 0 && !document.getElementById('net').classList.contains('on'));
  // 夥伴按右 → 房主那邊的寵物往右走；房主按右 → 夥伴看到小可愛也走了
  const x1 = await A.evaluate(() => COOP.L.P[1].x); await B.evaluate(() => { COOP.keys.ArrowRight = true; }); await B.waitForTimeout(700); await B.evaluate(() => { COOP.keys.ArrowRight = false; });
  o.guestMoves = (await A.evaluate(() => COOP.L.P[1].x)) > x1 + 40;
  await A.evaluate(() => { COOP.keys.KeyD = true; }); await A.waitForTimeout(600); await A.evaluate(() => { COOP.keys.KeyD = false; }); await A.waitForTimeout(400);
  const ha = await A.evaluate(() => COOP.L.P.map(p => p.x)), gb = await B.evaluate(() => COOP.L.P.map(p => p.x));
  o.synced = Math.abs(ha[0] - gb[0]) < 6 && Math.abs(ha[1] - gb[1]) < 6;
  // 過關：兩台都記錄
  await A.evaluate(() => { const L = COOP.L; L.key.holder = L.P[0]; L.P.forEach(pl => { pl.x = L.door.x + 4; pl.y = L.door.y + 34; }); L.P[1].y -= 34; }); await A.waitForTimeout(700);
  o.winBoth = await A.evaluate(() => COOP.won && COOP.DONE.has(1)) && await B.evaluate(() => document.getElementById('win').classList.contains('on') && COOP.DONE.has(1) && document.getElementById('wNext').hidden);
  // 房主按下一關 → 夥伴跟著到第 2 關
  await A.evaluate(() => document.getElementById('wNext').click()); await B.waitForTimeout(400); o.nextLevel = await B.evaluate(() => COOP.L && COOP.L.i === 1 && !document.getElementById('win').classList.contains('on'));
  // 房主關掉房間 → 夥伴回到連線畫面
  await A.evaluate(() => COOP.netClose()); await B.waitForTimeout(400); o.hostLeft = await B.evaluate(() => !COOP.L && /房主離開/.test(document.getElementById('netP').textContent));
  await b.close(); srv.close();
  const ok = Object.values(o).every(v => v === true) && !errs.length;
  console.log(JSON.stringify(o), errs.slice(0, 3)); console.log(ok ? '✅ 全部通過' : '❌ 有問題');
  process.exit(ok ? 0 : 1);
})();
