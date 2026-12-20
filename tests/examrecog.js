const fs = require('fs'); const s = fs.readFileSync(require('path').resolve(__dirname, '../house.html'), 'utf8');
const i = s.indexOf('function examRecog('), j = s.indexOf('function examPad('); eval(s.slice(i, j).replace('function examRecog', 'global.examRecog = function'));
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; const J = a => (rnd() - .5) * a;
const circle = (cx, cy, r, gap = 0, rot = 0, sq = 1, jit = 2) => { const st = []; for (let k = 0; k <= 40; k++) { const t = rot + k / 40 * (Math.PI * 2 - gap); st.push([cx + r * Math.cos(t) + J(jit), cy + r * sq * Math.sin(t) + J(jit)]); } return [st]; };
const line = (a, b, n = 12, jit = 1.5) => { const st = []; for (let k = 0; k <= n; k++) st.push([a[0] + (b[0] - a[0]) * k / n + J(jit), a[1] + (b[1] - a[1]) * k / n + J(jit)]); return st; };
const poly = (P, jit = 1.5) => { let st = []; for (let i = 0; i < P.length - 1; i++) st = st.concat(line(P[i], P[i + 1], 10, jit).slice(i ? 1 : 0)); return [st]; };
const cases = { o: [], v: [], x: [], h: [], null: [] };
for (let k = 0; k < 30; k++) {
  cases.o.push(circle(42, 32, 18 + J(8), J(.6) + .2, J(3), .8 + rnd() * .4, 3));
  const sx = 18 + J(6), sy = 28 + J(6), cxv = 32 + J(6), cyv = 46 + J(5), ex = 64 + J(8), ey = 12 + J(8); cases.v.push(poly([[sx, sy], [cxv, cyv], [ex, ey]], 1.5));
  const a = 16 + J(6), b = 64 + J(6); cases.x.push([line([a, 12 + J(4), ], [b, 52 + J(4)]), line([b + J(4), 12 + J(4)], [a + J(4), 52 + J(4)])]);
  cases.h.push(poly([[42 + J(5), 10 + J(4)], [66 + J(5), 52 + J(4)], [18 + J(5), 52 + J(4)], [42 + J(6), 12 + J(6)]], 1.5));
  cases.null.push(k % 2 ? [line([10, 30], [70, 32])] : [line([10, 10], [20, 12], 3)]);
}
const res = {}; for (const [want, L] of Object.entries(cases)) { const got = L.map(st => String(examRecog(st))); res[want] = got.filter(g => g === want).length + '/' + L.length + ' ' + JSON.stringify(got.reduce((m, g) => (m[g] = (m[g] || 0) + 1, m), {})); }
console.log(res); const ok = Object.values(res).every(v => v.startsWith('30/30')); console.log(ok ? '✅ 全部通過' : '❌ 有問題'); process.exit(ok ? 0 : 1);
