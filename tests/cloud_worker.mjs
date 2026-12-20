import w from '../cloud/worker.js';
const store = new Map();
const KV = { async get(k) { const v = store.get(k); return v ? v.v : null; }, async getWithMetadata(k) { const v = store.get(k); return v ? { value: v.v, metadata: v.m } : { value: null, metadata: null }; }, async put(k, v, o) { store.set(k, { v, m: o && o.metadata }); }, async delete(k) { store.delete(k); }, async list({ prefix }) { return { keys: [...store.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name, metadata: store.get(name).m })) }; } };
const cnt = new Map(); const GUESS = { async limit({ key, delta }) { const n = cnt.get(key) || 0; if (n >= 60) return { success: false }; cnt.set(key, n + (delta || 1)); return { success: true }; } };
const env = { SAVES: KV, GUESS }, O = 'https://heyucpa.github.io', B = 'https://x.workers.dev';
const call = async (path, body, origin = O) => { const r = await w.fetch(new Request(B + path, body ? { method: 'POST', body: JSON.stringify(body), headers: { Origin: origin, 'Content-Type': 'application/json' } } : { headers: { Origin: origin } }), env); return [r.status, await r.json()]; };
const code = '123456789012', o = {};
o.empty = (await call('/meta?code=' + code))[1].meta === null;
let [s1, r1] = await call('/save', { code, data: '{"a":1}', base: 0, dev: '平板' }); o.save1 = s1 === 200 && r1.meta.ver === 1;
let [s2, r2] = await call('/save', { code, data: '{"a":2}', base: 0, dev: '學校' }); o.conflict = s2 === 409 && r2.meta.ver === 1;
let [s3, r3] = await call('/save', { code, data: '{"a":3}', base: 1, dev: '學校' }); o.save2 = s3 === 200 && r3.meta.ver === 2;
o.load = (await call('/load?code=' + code))[1].data === '{"a":3}';
o.hist = (await call('/hist?code=' + code))[1].list.length === 2;
o.hload = (await call('/hload?code=' + code + '&ver=1'))[1].data === '{"a":1}';
o.badOrigin = (await call('/meta?code=' + code, null, 'https://evil.com'))[0] === 403;
o.badCode = (await call('/meta?code=123'))[0] === 400;
o.badData = (await call('/save', { code, data: 'x', base: 2 }))[0] === 400;
o.force = (await call('/save', { code, data: '{"a":4}', base: 0, force: 1 }))[0] === 200;
o.noRaw = ![...store.keys()].some(k => k.includes(code));
// ✏️ 自己取暗號
o.claim = (await call('/claim', { code: 'Panda2847', data: '{"p":1}', dev: '平板' }))[0] === 200;
o.claimCase = (await call('/load?code=panda2847'))[1].data === '{"p":1}';
o.taken = (await call('/claim', { code: 'PANDA2847', data: '{"x":1}' }))[0] === 409 && (await call('/load?code=panda2847'))[1].data === '{"p":1}';
o.weakNo = (await call('/meta?code=abcdefgh'))[0] === 400 && (await call('/meta?code=12345678'))[0] === 400;
// 🔒 防猜鎖：一直猜錯會被擋，猜對的也擋（不能用來確認）
cnt.clear(); let st = 0, i = 0; for (; i < 20; i++) { st = (await call('/load?code=guess' + i + 'x1'))[0]; if (st === 429) break; }
o.lock = st === 429 && i <= 7; o.lockAll = (await call('/load?code=panda2847'))[0] === 429; cnt.clear();
o.okAfter = (await call('/load?code=panda2847'))[0] === 200;
// 🏠 參觀碼、留言
o.vregNo = (await call('/vreg', { code: '999999999999', vc: '123456' }))[0] === 404;
await call('/save', { code: 'panda2847', data: '{"rooms":[1],"phone":{"secret":1},"diary":["x"],"bells":5}', base: 1, dev: 'x' });
o.vreg = (await call('/vreg', { code: 'panda2847', vc: '123456' }))[0] === 200;
await call('/claim', { code: 'other9999x', data: '{"a":1}' }); o.vregTaken = (await call('/vreg', { code: 'other9999x', vc: '123456' }))[0] === 409;
const [vs, vj] = await call('/visit?vc=123456'); const vg = JSON.parse(vj.data || '{}'); o.visit = vs === 200 && vg.bells === 5 && vg.rooms && !vg.phone && !vg.diary;
o.visitNone = (await call('/visit?vc=654321'))[0] === 404;
o.msg = (await call('/msg', { vc: '123456', from: '妹妹', text: '房間好漂亮！' }))[0] === 200;
const [ms, mj] = await call('/msgs?code=panda2847'); o.msgs = ms === 200 && mj.list.length === 1 && mj.list[0].from === '妹妹' && mj.list[0].text === '房間好漂亮！';
o.msgsCleared = (await call('/msgs?code=panda2847'))[1].list.length === 0;
o.noCodeLeak = !JSON.stringify(vj).includes('panda2847');
await call('/drop', { code: 'other9999x' });
await call('/drop', { code: 'panda2847' });
await call('/drop', { code }); o.drop = (await call('/meta?code=' + code))[1].meta === null && store.size === 0;
console.log(JSON.stringify(o), Object.values(o).every(Boolean) ? 'OK' : 'FAIL');
