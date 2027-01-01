// مزامنة أقسام النظام (الإسناد / الاختبارات) بين الأجهزة — محمية بالرمز ومحدودة المحاولات
import { getStore } from '@netlify/blobs';
import { createHash, createDecipheriv } from 'node:crypto';
import { gunzipSync, gzipSync } from 'node:zlib';
import { SEED } from '../lib/ipf_seed.mjs';
import { evJudge, evDropFn } from '../lib/evcheck.mjs';

const BASE_SECS = ['ta', 'ex', 'ta-agent', 'ta-shared', 'daily', 'act', 'actimg'];
/* قسم تعليم الكبار: نفس الأقسام ببادئة a- (بيانات مستقلة تماماً) */
const PRE = ['a-', 'am-', 'ab-'];
/* استمارة خطة التحسين: بياناتها (ipf) ومكتبتها (ipflib) */
const EXTRA_SECS = ['ipf', 'ipflib'];
const SECS = [...BASE_SECS, ...PRE.flatMap(p => BASE_SECS.map(s => p + s)), ...EXTRA_SECS];
const HIST_MAX = 20;
const histKey = (sec, at) => 'hist/' + sec + '/' + String(at).replace(/[^0-9TZ]/g, '');
const MAX_FAILS = 8, WINDOW = 15 * 60 * 1000;
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const sha = s => createHash('sha256').update(s).digest('hex');

/* نقل بيانات استمارة خطة التحسين السابقة مرة واحدة: تُفك بالمفتاح السري وتُدمج مع ما في الحساب */
async function readSec(store, sec) {
  const meta = await store.get('meta/' + sec, { type: 'json' }); const buf = await store.get('data/' + sec, { type: 'arrayBuffer' });
  if (!meta || !buf) return { docs: {} };
  const b = Buffer.from(buf); const txt = meta.enc === 'gzip' ? gunzipSync(b).toString('utf8') : b.toString('utf8');
  try { return { docs: (JSON.parse(txt) || {}).docs || {} }; } catch (e) { return { docs: {} }; }
}
export async function ensureSeed(store, env) {
  if (!env.IPF_SEED_KEY || !SEED || await store.get('seeded/ipf')) return false;
  let seed;
  try {
    const all = Buffer.from(SEED, 'base64'), iv = all.subarray(0, 12), tag = all.subarray(all.length - 16), ct = all.subarray(12, all.length - 16);
    const dc = createDecipheriv('aes-256-gcm', Buffer.from(env.IPF_SEED_KEY, 'hex'), iv); dc.setAuthTag(tag);
    seed = JSON.parse(gunzipSync(Buffer.concat([dc.update(ct), dc.final()])).toString('utf8'));
  } catch (e) { return false; }
  const at = new Date().toISOString();
  for (const sec of ['ipf', 'ipflib']) {
    const cur = (await readSec(store, sec)).docs, inc = seed[sec] || {};
    for (const [p, v] of Object.entries(inc)) {
      if (!(p in cur)) cur[p] = v;
      else if (p.startsWith('weeks/')) { if ((v && v.ts || 0) > (cur[p] && cur[p].ts || 0)) cur[p] = v; }
      else if (p === 'app/settings') cur[p] = Object.assign({}, cur[p], v);
      else if (p.startsWith('school/') || p.startsWith('library/')) { if ((v && v.ts || 0) >= (cur[p] && cur[p].ts || 0)) cur[p] = v; }
    }
    const body = gzipSync(Buffer.from(JSON.stringify({ v: 1, docs: cur }), 'utf8'));
    await store.set('data/' + sec, body);
    await store.setJSON('meta/' + sec, { at, by: 'seed', enc: 'gzip', size: body.byteLength });
  }
  await store.set('seeded/ipf', at);
  return true;
}

export async function handle(req, ip, store, env) {
  const url = new URL(req.url);
  if (url.searchParams.has('ping')) return json({ ok: true, ready: !!(env.SYNC_SALT && env.SYNC_HASH) });
  if (!env.SYNC_SALT || !env.SYNC_HASH) return json({ error: 'not-configured' }, 503);

  /* ملف الإنجاز — روابط عامة للقراءة فقط بمعرّف عشوائي طويل لا يُخمَّن (تُستخدم في الباركودات) */
  const pubId = v => String(v || '').replace(/[^\w-]/g, '').slice(0, 48);
  if (req.method === 'GET' && url.searchParams.has('pf')) {
    const id = pubId(url.searchParams.get('pf')); if (id.length < 16) return json({ error: 'id' }, 400);
    const m = await store.get('pfm/' + id, { type: 'json' }); if (!m || !m.n) return new Response('الملف غير متاح', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    const parts = []; for (let i = 0; i < m.n; i++) { const b = await store.get('pfc/' + id + '/' + i, { type: 'arrayBuffer' }); if (!b) return new Response('الملف لم يكتمل رفعه', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } }); parts.push(new Uint8Array(b)); }
    const data = parts.length === 1 ? parts[0] : (() => { const L = parts.reduce((a, b) => a + b.byteLength, 0), o = new Uint8Array(L); let k = 0; parts.forEach(b => { o.set(b, k); k += b.byteLength; }); return o; })();
    const nm = String(m.name || 'file');
    return new Response(data, { headers: { 'content-type': m.type || 'application/octet-stream', 'content-disposition': (url.searchParams.has('dl') ? 'attachment' : 'inline') + "; filename*=UTF-8''" + encodeURIComponent(nm), 'cache-control': 'public, max-age=3600', 'x-robots-tag': 'noindex' } });
  }
  if (req.method === 'GET' && url.searchParams.has('pv')) {
    const id = pubId(url.searchParams.get('pv')); if (id.length < 16) return json({ error: 'id' }, 400);
    const d = await store.get('pfi/' + id, { type: 'json' });
    const e = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const ic = t => /pdf/.test(t) ? '📕' : /word|document/.test(t) ? '📘' : /sheet|excel/.test(t) ? '📗' : /image/.test(t) ? '🖼️' : /presentation|powerpoint/.test(t) ? '📙' : '📄';
    if (d && d.kind === 'plan') return new Response(planPage(d, e), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
    if (d && d.kind === 'port') return new Response(portPage(d, e, ic), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
    const html = !d ? '<p class="emp">لا توجد شواهد منشورة بعد.</p>' : `<header style="--c:${e(d.c || '#0f766e')}"><small>${e(d.school || '')}</small><h1>${e(d.t || 'شواهد التنفيذ')}</h1><p>${e(d.sub || '')}</p></header><main>${(d.items || []).map(x => `<a class="it" href="?pf=${e(x.id)}" target="_blank" rel="noopener"><span class="ic">${ic(x.type || '')}</span><span class="tx"><b>${e(x.name)}</b>${x.p ? `<small>${e(x.p)}</small>` : ''}</span><span class="go">فتح ←</span></a>`).join('') || '<p class="emp">لا توجد شواهد منشورة بعد.</p>'}</main><footer>${e(d.foot || '')}</footer>`;
    return new Response(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${e(d && d.t || 'شواهد التنفيذ')}</title><style>body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#f1f5f9;color:#0f172a}header{background:linear-gradient(135deg,var(--c),#0b3b5c);color:#fff;padding:28px 18px 34px;border-radius:0 0 26px 26px}header small{opacity:.85}header h1{margin:6px 0 4px;font-size:1.5rem}header p{margin:0;opacity:.9}main{max-width:720px;margin:-18px auto 0;padding:0 14px 30px;display:grid;gap:10px}.it{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:14px;text-decoration:none;color:inherit;box-shadow:0 6px 18px -10px rgba(15,23,42,.35)}.ic{font-size:28px}.tx{flex:1;display:flex;flex-direction:column}.tx small{color:#64748b;margin-top:2px}.go{color:#0f766e;font-weight:700;white-space:nowrap}.emp{background:#fff;border-radius:16px;padding:24px;text-align:center;color:#64748b}footer{text-align:center;color:#94a3b8;font-size:.8rem;padding-bottom:24px}</style></head><body>${html}</body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', 'x-robots-tag': 'noindex' } });
  }


  /* 🧾 مصفوفة الشواهد: صفحة مهام سرية لكل مسؤول (لا ترى إلا شواهده) ورفع مباشر إلى صندوق انتظار يستلمه النظام */
  const evTok = v => { const t = String(v || '').replace(/[^\w-]/g, ''); return /^[\w-]{24,48}$/.test(t) ? t : ''; };
  const evDrop = evDropFn(store);
  /* حذف أو استبدال شاهد رفعه المسؤول: إن كان بانتظار الاعتماد يُحذف فوراً، وإن كان معتمداً يُرسل طلب حذف ينفّذه النظام عند فتحه */
  const evDel = async (t, q) => { const L = (await store.get('evh/' + t, { type: 'json' })) || [], e = L.find(z => z.q === q), m = await store.get('evm/' + t + '/' + q, { type: 'json' });
    if (m) { await evDrop(t, q); await store.setJSON('evh/' + t, L.filter(z => z.q !== q)); return 'gone'; }
    if (!e) return 'none'; if (!e.a) { await store.setJSON('evh/' + t, L.filter(z => z.q !== q)); return 'gone'; }
    e.del = 1; await store.setJSON('evh/' + t, L); if (e.sh) await store.delete('evsh/' + e.sh); const D = (await store.get('evd/' + t, { type: 'json' })) || []; if (!D.some(z => z.q === q)) { D.push({ q, at: Date.now() }); await store.setJSON('evd/' + t, D.slice(-300)); } return 'req'; };
  const evH = (b, st = 200) => new Response(b, { status: st, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
  if (req.method === 'GET' && url.searchParams.has('evp')) {
    const t = evTok(url.searchParams.get('evp')), d = t ? await store.get('evt/' + t, { type: 'json' }) : null;
    if (!d) return evH(evGone(), 404); const ak = await store.get('eva/' + t, { type: 'json' }), hs = (await store.get('evh/' + t, { type: 'json' })) || [], rt = (await store.get('evr/' + t, { type: 'json' })) || []; return evH(evPage(d, t, ak, hs, rt));
  }
  if (req.method === 'POST' && url.searchParams.has('eva')) {
    const t = evTok(url.searchParams.get('eva')), d = t ? await store.get('evt/' + t, { type: 'json' }) : null; if (!d) return json({ error: 'gone' }, 404);
    const old = await store.get('eva/' + t, { type: 'json' }); if (!old) await store.setJSON('eva/' + t, { at: Date.now() }); return json({ ok: true, at: (old && old.at) || Date.now() });
  }
  if (req.method === 'POST' && url.searchParams.has('evdel')) {
    const t = evTok(url.searchParams.get('evdel')), d = t ? await store.get('evt/' + t, { type: 'json' }) : null; if (!d) return json({ error: 'gone' }, 404);
    const rk = 'evrl/' + String(ip || 'x').replace(/[^0-9a-zA-Z.:]/g, '_'), rl = (await store.get(rk, { type: 'json' })) || { n: 0, t: Date.now() }; if (Date.now() - rl.t > 36e5) { rl.n = 0; rl.t = Date.now(); } if (rl.n >= 400) return json({ error: 'rate' }, 429); rl.n++; await store.setJSON(rk, rl);
    const out = []; for (const q of String(url.searchParams.get('q') || '').split(',').map(z => z.replace(/[^a-z0-9]/g, '').slice(0, 24)).filter(z => z.length >= 8).slice(0, 20)) out.push(await evDel(t, q));
    return json({ ok: true, r: out });
  }
  if (req.method === 'POST' && url.searchParams.has('evu')) {
    const t = evTok(url.searchParams.get('evu')), d = t ? await store.get('evt/' + t, { type: 'json' }) : null; if (!d) return json({ error: 'gone' }, 404);
    const k = String(url.searchParams.get('k') || '').replace(/[^\w]/g, '').slice(0, 24); if (!(d.items || []).some(x => x.k === k)) return json({ error: 'item' }, 404);
    const q = String(url.searchParams.get('q') || '').replace(/[^a-z0-9]/g, '').slice(0, 24); if (q.length < 8) return json({ error: 'q' }, 400);
    const sb = Math.max(-1, Math.min(40, parseInt(url.searchParams.get('s'), 10))); const sub = Number.isFinite(sb) ? sb : -1;
    const of = Math.max(1, Math.min(9, +url.searchParams.get('of') || 1)), part = Math.max(0, Math.min(of - 1, +url.searchParams.get('part') || 0));
    const type = (req.headers.get('content-type') || '').toLowerCase().slice(0, 120);
    if (!/^(image\/|video\/(mp4|quicktime)|application\/(pdf|msword|vnd\.openxmlformats-officedocument\.|vnd\.ms-))/.test(type)) return json({ error: 'type' }, 415);
    const now = Date.now(), rk = 'evrl/' + String(ip || 'x').replace(/[^0-9a-zA-Z.:]/g, '_'), rl = (await store.get(rk, { type: 'json' })) || { n: 0, t: now };
    if (now - rl.t > 36e5) { rl.n = 0; rl.t = now; } if (rl.n >= 400) return json({ error: 'rate' }, 429); rl.n++; await store.setJSON(rk, rl);
    if (part === 0) { const { blobs } = await store.list({ prefix: 'evm/' + t + '/' }); if (blobs.length >= 300) return json({ error: 'full' }, 429); }
    const b = await req.arrayBuffer(); if (!b.byteLength) return json({ error: 'empty' }, 400); if (b.byteLength > 3.3 * 1024 * 1024) return json({ error: 'size' }, 413);
    await store.set('evc/' + t + '/' + q + '/' + part, b);
    const name = decodeURIComponent(req.headers.get('x-name') || 'شاهد').replace(/[\\/:*?"<>|]/g, ' ').slice(0, 160), orig = decodeURIComponent(req.headers.get('x-orig') || '').replace(/[<>]/g, ' ').slice(0, 120), rep = String(req.headers.get('x-rep') || '').replace(/[^a-z0-9]/g, '').slice(0, 24);
    const fh = String(req.headers.get('x-h') || '').replace(/[^a-f0-9]/g, '').slice(0, 64);
    const addH = async m => { const L = (await store.get('evh/' + t, { type: 'json' })) || []; L.push({ h: m.h || '', at: m.at, k: m.k, s: m.s, q, o: m.o || '' }); await store.setJSON('evh/' + t, L.slice(-800)); };
    if (part === 0) { const m = { k, s: sub, name, type, n: of, at: now, done: of === 1 ? 1 : 0, h: fh.length >= 16 ? fh : '', o: orig, rep: rep.length >= 8 ? rep : '' }; await store.setJSON('evm/' + t + '/' + q, m); if (m.done) { await addH(m); if (m.rep) await evDel(t, m.rep); } if (m.done) { let v = null; await store.setJSON('evpend/' + t + '/' + q, 1); try { v = await evJudge(store, t, q, evDrop); } catch (e) { } if (v) await store.delete('evpend/' + t + '/' + q); return json({ ok: true, v }); } }
    else if (part === of - 1) { const m = await store.get('evm/' + t + '/' + q, { type: 'json' }); const { blobs } = await store.list({ prefix: 'evc/' + t + '/' + q + '/' }); if (m && blobs.length >= of) { m.done = 1; await store.setJSON('evm/' + t + '/' + q, m); await addH(m); if (m.rep) await evDel(t, m.rep); let v = null; await store.setJSON('evpend/' + t + '/' + q, 1); try { v = await evJudge(store, t, q, evDrop); } catch (e) { } if (v) await store.delete('evpend/' + t + '/' + q); return json({ ok: true, v }); } }
    return json({ ok: true });
  }

  // تحديد المحاولات الخاطئة لكل عنوان IP وعلى مستوى الموقع
  const rk = 'rl/' + String(ip || 'x').replace(/[^0-9a-zA-Z.:]/g, '_');
  const now = Date.now();
  const rl = (await store.get(rk, { type: 'json' })) || { n: 0, t: now };
  if (now - rl.t > WINDOW) { rl.n = 0; rl.t = now; }
  const g = (await store.get('rl/_all', { type: 'json' })) || { n: 0, t: now };
  if (now - g.t > WINDOW) { g.n = 0; g.t = now; }
  /* القفل العام لا يحجب جهازاً سبق أن دخل بالرمز الصحيح — حتى لا يستطيع مهاجم إيقاف المدرسة بمحاولات خاطئة */
  const known = !!(await store.get('okip/' + rk.slice(3)));
  if (rl.n >= MAX_FAILS || (g.n >= 60 && !known)) return json({ error: 'locked', retry: Math.ceil((WINDOW - (now - rl.t)) / 60000) }, 429);

  /* 📋 استبانة أثر المبادرة — رابط عام بمعرّف عشوائي: صفحة الاستبانة وإرسال الإجابة فقط (بلا أسماء ولا بيانات شخصية) */
  if (req.method === 'GET' && url.searchParams.has('svp')) {
    const t = evTok(url.searchParams.get('svp')), d = t ? await store.get('svt/' + t, { type: 'json' }) : null;
    if (!d) return evH(evGone(), 404); return evH(svPage(d, t));
  }
  if (req.method === 'POST' && url.searchParams.has('svs')) {
    const t = evTok(url.searchParams.get('svs')), d = t ? await store.get('svt/' + t, { type: 'json' }) : null; if (!d) return json({ error: 'gone' }, 404);
    if (d.off) return json({ error: 'closed' }, 403);
    const rk = 'svrl/' + t + '/' + String(ip || 'x').replace(/[^0-9a-zA-Z.:]/g, '_'), rl = (await store.get(rk, { type: 'json' })) || { n: 0, t: Date.now() }; if (Date.now() - rl.t > 36e5) { rl.n = 0; rl.t = Date.now(); } if (rl.n >= 300) return json({ error: 'rate' }, 429); rl.n++; await store.setJSON(rk, rl);
    let b; try { b = JSON.parse((await req.text()).slice(0, 4000)); } catch (e) { return json({ error: 'body' }, 400); }
    const nq = (d.qs || []).length, a = Array.isArray(b && b.a) ? b.a.slice(0, nq).map(v => Math.max(0, Math.min(5, parseInt(v, 10) || 0))) : [];
    if (!nq || a.length !== nq || a.some(v => v < 1)) return json({ error: 'answers' }, 400);
    const c = String((b && b.c) || '').replace(/[<>]/g, '').replace(/(\+?9665|05)\d{8}|\b[12]\d{9}\b|[\w.+-]+@[\w-]+\.[\w.]+/g, '•••').slice(0, 300).trim();
    const g = String((b && b.g) || '').replace(/[^؀-ۿ\w ]/g, '').slice(0, 30), dv = String((b && b.dv) || '').replace(/[^\w]/g, '').slice(0, 24);
    const R = (await store.get('svr/' + t, { type: 'json' })) || []; if (dv && !d.multi && R.some(z => z.dv === dv)) return json({ ok: true, dup: 1 });
    R.push({ a, c, g, dv, at: Date.now() }); await store.setJSON('svr/' + t, R.slice(-3000)); return json({ ok: true });
  }
  const code = (req.headers.get('x-code') || '').trim();
  if (!code || sha(env.SYNC_SALT + '|' + code) !== env.SYNC_HASH) {
    rl.n++; g.n++; await store.setJSON(rk, rl); await store.setJSON('rl/_all', g);
    return json({ error: 'auth', left: Math.max(0, MAX_FAILS - rl.n) }, 401);
  }
  if (rl.n) await store.delete(rk);
  if (!known) await store.set('okip/' + rk.slice(3), String(now));

  const by = (req.headers.get('x-by') || '').replace(/[^A-Za-z0-9%._-]/g, '').slice(0, 220);
  const enc = req.headers.get('x-enc') === 'json' ? 'json' : 'gzip';
  if (req.method === 'POST' && url.searchParams.has('check')) return json({ ok: true });
  /* 📋 استبانات المبادرات: إنشاء/تحديث/إغلاق/حذف، وجلب النتائج مجمّعة */
  if (url.searchParams.has('svt')) {
    const t = evTok(url.searchParams.get('svt')); if (!t) return json({ error: 'id' }, 400);
    if (req.method === 'PUT') { const raw = await req.text(); if (raw.length > 60000) return json({ error: 'size' }, 413); let d; try { d = JSON.parse(raw); } catch (e) { return json({ error: 'body' }, 400); } if (!d || !Array.isArray(d.qs) || !d.qs.length || d.qs.length > 12) return json({ error: 'body' }, 400); await store.setJSON('svt/' + t, d); return json({ ok: true }); }
    if (req.method === 'DELETE') { await store.delete('svt/' + t); await store.delete('svr/' + t); return json({ ok: true }); }
  }
  if (req.method === 'GET' && url.searchParams.has('svq')) {
    const out = {}; for (const t of String(url.searchParams.get('svq') || '').split(',').map(evTok).filter(Boolean).slice(0, 80)) { const R = (await store.get('svr/' + t, { type: 'json' })) || []; if (!R.length) { out[t] = { n: 0 }; continue; }
      const nq = Math.max(...R.map(z => z.a.length)), avg = [], dist = []; for (let i = 0; i < nq; i++) { const v = R.map(z => z.a[i]).filter(x => x >= 1); avg.push(v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length * 100) / 100 : null); dist.push([1, 2, 3, 4, 5].map(k => v.filter(x => x === k).length)); }
      const G = {}; R.forEach(z => { if (z.g) G[z.g] = (G[z.g] || 0) + 1; });
      out[t] = { n: R.length, avg, dist, g: G, c: R.filter(z => z.c).slice(-40).map(z => ({ c: z.c, at: z.at })), first: R[0].at, last: R[R.length - 1].at }; }
    return json(out);
  }
  /* 🧾 إدارة روابط المسؤولين وصندوق الشواهد الواردة (بالرمز فقط) */
  if (url.searchParams.has('evt')) {
    const t = evTok(url.searchParams.get('evt')); if (!t) return json({ error: 'id' }, 400);
    if (req.method === 'PUT') { const raw = await req.text(); if (raw.length > 400000) return json({ error: 'size' }, 413); let d; try { d = JSON.parse(raw); } catch (e) { return json({ error: 'body' }, 400); } if (!d || !Array.isArray(d.items) || d.items.length > 400) return json({ error: 'body' }, 400); await store.setJSON('evt/' + t, d); return json({ ok: true }); }
    if (req.method === 'DELETE') { await store.delete('evt/' + t); await store.delete('eva/' + t); await store.delete('evh/' + t); await store.delete('evr/' + t); await store.delete('evd/' + t); await store.delete('evlog/' + t); const { blobs } = await store.list({ prefix: 'evm/' + t + '/' }); for (const x of blobs) await evDrop(t, x.key.split('/').pop()); return json({ ok: true }); }
  }
  if (req.method === 'GET' && url.searchParams.has('evq')) {
    const out = [], now = Date.now(), acks = {}, dels = [], logs = [];
    for (const t of String(url.searchParams.get('evq') || '').split(',').map(evTok).filter(Boolean).slice(0, 60)) {
      const a = await store.get('eva/' + t, { type: 'json' }); if (a && a.at) acks[t] = a.at; ((await store.get('evd/' + t, { type: 'json' })) || []).forEach(z => dels.push({ tok: t, q: z.q, at: z.at })); ((await store.get('evlog/' + t, { type: 'json' })) || []).slice(0, 60).forEach(z => logs.push(Object.assign({ tok: t }, z)));
      const { blobs } = await store.list({ prefix: 'evm/' + t + '/' });
      for (const x of blobs) { const q = x.key.split('/').pop(), m = await store.get(x.key, { type: 'json' }); if (!m) continue; if (m.done) out.push({ tok: t, q, k: m.k, s: m.s == null ? -1 : m.s, sv: m.sv || '', why: m.why || '', sh: m.sh || '', cl: m.cl || null, name: m.name, type: m.type, n: m.n, at: m.at }); else if (now - (m.at || 0) > 864e5) await evDrop(t, q); }
    }
    return json({ items: out, acks, dels, logs });
  }
  if (req.method === 'GET' && url.searchParams.has('evg')) {
    const t = evTok(url.searchParams.get('evg')), q = String(url.searchParams.get('q') || '').replace(/[^a-z0-9]/g, ''), m = t && q ? await store.get('evm/' + t + '/' + q, { type: 'json' }) : null; if (!m) return json({ error: 'none' }, 404);
    const parts = []; for (let i = 0; i < m.n; i++) { const b = await store.get('evc/' + t + '/' + q + '/' + i, { type: 'arrayBuffer' }); if (!b) return json({ error: 'incomplete' }, 410); parts.push(new Uint8Array(b)); }
    const L = parts.reduce((a, b) => a + b.byteLength, 0), o = new Uint8Array(L); let p = 0; parts.forEach(b => { o.set(b, p); p += b.byteLength; });
    return new Response(o, { headers: { 'content-type': m.type || 'application/octet-stream', 'cache-control': 'no-store' } });
  }
  if (req.method === 'POST' && url.searchParams.has('evr')) { const t = evTok(url.searchParams.get('evr')), q = String(url.searchParams.get('q') || '').replace(/[^a-z0-9]/g, ''), m = t && q ? await store.get('evm/' + t + '/' + q, { type: 'json' }) : null; if (!m) return json({ error: 'none' }, 404);
    const note = String(url.searchParams.get('note') || '').slice(0, 300), R = (await store.get('evr/' + t, { type: 'json' })) || []; R.push({ k: m.k, s: m.s == null ? -1 : m.s, name: m.name, note, at: Date.now() }); await store.setJSON('evr/' + t, R.slice(-300));
    const L = (await store.get('evh/' + t, { type: 'json' })) || []; await store.setJSON('evh/' + t, L.filter(z => z.q !== q)); await evDrop(t, q); return json({ ok: true }); }
  /* قفل المعالجة: يستلم كل شاهد جهاز واحد فقط مهما تعددت الأجهزة المفتوحة */
  if (req.method === 'POST' && url.searchParams.has('evclaim')) { const t = evTok(url.searchParams.get('evclaim')), q = String(url.searchParams.get('q') || '').replace(/[^a-z0-9]/g, ''), dev = String(url.searchParams.get('dev') || '').replace(/[^\w-]/g, '').slice(0, 40), mk = 'evm/' + t + '/' + q, m = t && q ? await store.get(mk, { type: 'json' }) : null; if (!m) return json({ error: 'none' }, 404); if (m.cl && m.cl.dev !== dev && Date.now() - m.cl.at < 6e5) return json({ error: 'busy' }, 409); m.cl = { dev, at: Date.now() }; await store.setJSON(mk, m); return json({ ok: true }); }
  if (req.method === 'POST' && url.searchParams.has('evhold')) { const t = evTok(url.searchParams.get('evhold')), q = String(url.searchParams.get('q') || '').replace(/[^a-z0-9]/g, ''), mk = 'evm/' + t + '/' + q, m = t && q ? await store.get(mk, { type: 'json' }) : null; if (!m) return json({ error: 'none' }, 404); m.sv = 'hold'; m.why = String(url.searchParams.get('why') || '').slice(0, 300); delete m.cl; await store.setJSON(mk, m); const L = (await store.get('evh/' + t, { type: 'json' })) || []; L.forEach(z => { if (z.q === q) { z.hold = 1; delete z.pre; } }); await store.setJSON('evh/' + t, L); return json({ ok: true }); }
  if (req.method === 'POST' && url.searchParams.has('evdok')) { const t = evTok(url.searchParams.get('evdok')), q = String(url.searchParams.get('q') || '').replace(/[^a-z0-9]/g, ''); if (t && q) { const D = (await store.get('evd/' + t, { type: 'json' })) || []; await store.setJSON('evd/' + t, D.filter(z => z.q !== q)); const L = (await store.get('evh/' + t, { type: 'json' })) || []; await store.setJSON('evh/' + t, L.filter(z => z.q !== q)); } return json({ ok: true }); }
  if (req.method === 'DELETE' && url.searchParams.has('evx')) { const t = evTok(url.searchParams.get('evx')), q = String(url.searchParams.get('q') || '').replace(/[^a-z0-9]/g, ''); let gone = false; if (t && q && url.searchParams.get('ok') === '1') { const L = (await store.get('evh/' + t, { type: 'json' })) || [], mm = await store.get('evm/' + t + '/' + q, { type: 'json' }); let ch = false; L.forEach(z => { if (z.q === q) { z.a = 1; delete z.hold; ch = true; if (mm && mm.sh) z.sh = mm.sh; if (z.sh) store.setJSON('evsh/' + z.sh, { t, q }); } }); if (ch) await store.setJSON('evh/' + t, L); else gone = true; } if (t && q) await evDrop(t, q); if (gone) return json({ ok: true, gone: true }); return json({ ok: true }); }

  if (req.method === 'GET' && url.searchParams.has('meta') && url.searchParams.get('secs')) {
    try { await ensureSeed(store, env); } catch (e) { }
    const out = {}; for (const s of url.searchParams.get('secs').split(',')) if (EXTRA_SECS.includes(s)) out[s] = (await store.get('meta/' + s, { type: 'json' })) || null;
    return json(out);
  }
  if (req.method === 'GET' && url.searchParams.has('meta')) {
    const pv = url.searchParams.get('p'), pre = ['a', 'am', 'ab'].includes(pv) ? pv + '-' : '';
    const out = {}; for (const s of BASE_SECS) out[s] = (await store.get('meta/' + (s === 'daily' && pre ? 'a-' : pre) + s, { type: 'json' })) || null;
    return json(out);
  }
  /* صحة المنصة: سجل أخطاء مجهول الهوية وعدّادات استخدام يومية (بلا أسماء ولا بيانات طلاب) */
  if (url.searchParams.has('tel')) {
    const dayKey = d => 'tel/' + d.toISOString().slice(0, 10);
    if (req.method === 'POST') {
      const raw = await req.text(); if (raw.length > 40000) return json({ error: 'size' }, 413);
      let inc; try { inc = JSON.parse(raw) || {}; } catch (e) { return json({ error: 'json' }, 400); }
      const k = dayKey(new Date()), cur = (await store.get(k, { type: 'json' })) || { err: [], use: {}, ev: {} };
      const clip = (x, n) => String(x == null ? '' : x).slice(0, n);
      for (const e of (Array.isArray(inc.err) ? inc.err : []).slice(0, 30)) {
        const m = clip(e.m, 240), st = clip(e.s, 400), pg = clip(e.p, 40), id = sha(m + '|' + pg).slice(0, 16);
        const o = cur.err.find(z => z.id === id);
        if (o) { o.n += Math.min(+e.n || 1, 999); o.last = new Date().toISOString(); o.v = clip(e.v, 20) || o.v; }
        else if (cur.err.length < 150) cur.err.push({ id, m, s: st, p: pg, v: clip(e.v, 20), ua: clip(e.ua, 60), n: Math.min(+e.n || 1, 999), first: new Date().toISOString(), last: new Date().toISOString() });
      }
      for (const [grp, obj] of [['use', inc.use], ['ev', inc.ev]]) if (obj && typeof obj === 'object') for (const [kk, v] of Object.entries(obj).slice(0, 80)) { const key2 = clip(kk, 40).replace(/[^\w\u0600-\u06FF:.\-]/g, ''); if (key2) cur[grp][key2] = (cur[grp][key2] || 0) + Math.min(Math.max(+v || 0, 0), 5000); }
      cur.dev = cur.dev || {}; const dv = clip(inc.d, 16).replace(/[^a-z0-9]/gi, ''); if (dv) cur.dev[dv] = 1;
      await store.setJSON(k, cur); return json({ ok: true });
    }
    if (req.method === 'GET') {
      const days = Math.min(Math.max(+url.searchParams.get('days') || 14, 1), 60), out = [];
      for (let i = 0; i < days; i++) { const d = new Date(Date.now() - i * 864e5), v = await store.get(dayKey(d), { type: 'json' }); if (v) out.push(Object.assign({ day: d.toISOString().slice(0, 10) }, v)); }
      return json(out);
    }
  }
  /* ملف الإنجاز: رفع الملفات (PDF/Word/Excel/صور) وفهارس الشواهد العامة — الكتابة بالرمز فقط */
  if (url.searchParams.has('pfput') || url.searchParams.has('pfdel') || url.searchParams.has('pfidx')) {
    const id = pubId(url.searchParams.get('pfput') || url.searchParams.get('pfdel') || url.searchParams.get('pfidx')); if (id.length < 16) return json({ error: 'id' }, 400);
    if (url.searchParams.has('pfdel')) { const m = await store.get('pfm/' + id, { type: 'json' }); for (let i = 0; i < ((m && m.n) || 0); i++) await store.delete('pfc/' + id + '/' + i); await store.delete('pfm/' + id); return json({ ok: true }); }
    if (url.searchParams.has('pfidx')) { const d = await req.json().catch(() => null); if (!d) return json({ error: 'body' }, 400); const raw = JSON.stringify(d); if (raw.length > 900000) return json({ error: 'size' }, 413); await store.setJSON('pfi/' + id, d); return json({ ok: true }); }
    const b = new Uint8Array(await req.arrayBuffer()); if (!b.byteLength || b.byteLength > 4.5 * 1024 * 1024) return json({ error: 'size' }, 413);
    const name = decodeURIComponent(req.headers.get('x-name') || 'file').slice(0, 160), type = (req.headers.get('content-type') || 'application/octet-stream').slice(0, 120);
    const part = Math.max(0, Math.min(40, +url.searchParams.get('part') || 0)), of = Math.max(1, Math.min(40, +url.searchParams.get('of') || 1));
    await store.set('pfc/' + id + '/' + part, b); if (part === 0) await store.setJSON('pfm/' + id, { name, type, n: of, at: Date.now() }); return json({ ok: true });
  }
  /* شواهد خطة التحسين بالصور: صورة JPEG مضغوطة لكل شاهد (محمية بالرمز) */
  if (url.searchParams.has('img')) {
    const id = String(url.searchParams.get('img') || '').replace(/[^\w-]/g, '').slice(0, 40); if (!id) return json({ error: 'id' }, 400);
    const k = 'img/' + id;
    if (req.method === 'PUT' || req.method === 'POST') {
      const b = new Uint8Array(await req.arrayBuffer()); if (!b.byteLength || b.byteLength > 1.5 * 1024 * 1024) return json({ error: 'size' }, 413);
      if (!(b[0] === 0xFF && b[1] === 0xD8)) return json({ error: 'type' }, 415);
      await store.set(k, b, { metadata: { at: Date.now() } }); return json({ ok: true });
    }
    if (req.method === 'GET') { const b = await store.get(k, { type: 'arrayBuffer' }); if (!b) return json({ error: 'none' }, 404); return new Response(b, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=31536000, immutable' } }); }
    if (req.method === 'DELETE') { await store.delete(k); return json({ ok: true }); }
    return json({ error: 'method' }, 405);
  }
  const sec = url.searchParams.get('sec');
  if (!SECS.includes(sec)) return json({ error: 'sec' }, 400);
  if (EXTRA_SECS.includes(sec)) { try { await ensureSeed(store, env); } catch (e) { } }
  // سجل النسخ: قائمة الإصدارات السابقة أو إصدار محدد
  if (req.method === 'GET' && url.searchParams.has('hist')) {
    const { blobs } = await store.list({ prefix: 'hist/' + sec + '/' });
    const out = [];
    for (const b of blobs) { const m = await store.get('hm/' + b.key.slice(5), { type: 'json' }); if (m) out.push(m); }
    out.sort((a, b) => (a.at < b.at ? 1 : -1));
    return json(out);
  }
  if (req.method === 'GET' && url.searchParams.get('ver')) {
    const k = histKey(sec, url.searchParams.get('ver'));
    const data = await store.get(k, { type: 'arrayBuffer' }); const m = await store.get('hm/' + k.slice(5), { type: 'json' });
    if (!data || !m) return json({ none: true });
    return new Response(data, { headers: { 'content-type': 'application/octet-stream', 'x-at': m.at, 'x-by': m.by || '', 'x-enc': m.enc || 'gzip', 'cache-control': 'no-store' } });
  }
  if (req.method === 'GET') {
    const meta = await store.get('meta/' + sec, { type: 'json' });
    const data = await store.get('data/' + sec, { type: 'arrayBuffer' });
    if (!data || !meta) return json({ none: true });
    return new Response(data, { headers: { 'content-type': 'application/octet-stream', 'x-at': meta.at, 'x-by': meta.by || '', 'x-enc': meta.enc || 'gzip', 'cache-control': 'no-store' } });
  }
  if (req.method === 'PUT') {
    const base = req.headers.get('x-base') || '';
    const cur = await store.get('meta/' + sec, { type: 'json' });
    if (cur && base !== cur.at && req.headers.get('x-force') !== '1') return json({ error: 'conflict', meta: cur }, 409);
    const body = await req.arrayBuffer();
    if (!body.byteLength || body.byteLength > 5.5 * 1024 * 1024) return json({ error: 'size' }, 413);
    const at = new Date().toISOString();
    // نسخة احتياطية من الإصدار السابق قبل الكتابة
    if (cur) {
      const prev = await store.get('data/' + sec, { type: 'arrayBuffer' });
      if (prev) { const k = histKey(sec, cur.at); await store.set(k, prev); await store.setJSON('hm/' + k.slice(5), cur); }
      // الإبقاء على آخر HIST_MAX إصدار فقط
      const { blobs } = await store.list({ prefix: 'hist/' + sec + '/' });
      const keys = blobs.map(b => b.key).sort();
      for (const k of keys.slice(0, Math.max(0, keys.length - HIST_MAX))) { await store.delete(k); await store.delete('hm/' + k.slice(5)); }
    }
    await store.set('data/' + sec, body);
    const meta = { at, by, enc, size: body.byteLength };
    await store.setJSON('meta/' + sec, meta);
    return json(meta);
  }
  return json({ error: 'method' }, 405);
}

/* 📱 النسخة التفاعلية لملف الإنجاز كاملاً (عامة للقراءة عبر الباركود) */

/* ضبط «رقم + معدود» وفق قواعد العربية في صفحة ملف الإنجاز المنشورة */
const PF_GRAM = [['شاهد', 'شاهدان', 'شواهد', 'شاهداً'], ['برنامج', 'برنامجان', 'برامج', 'برنامجاً'], ['تنفيذ', 'تنفيذان', 'تنفيذات', 'تنفيذاً'], ['مؤشر', 'مؤشران', 'مؤشرات', 'مؤشراً'], ['مستفيد', 'مستفيدان', 'مستفيدين', 'مستفيداً'], ['طالب', 'طالبان', 'طلاب', 'طالباً'], ['معلم', 'معلمان', 'معلمين', 'معلماً'], ['إداري', 'إداريان', 'إداريين', 'إدارياً'], ['فصل', 'فصلان', 'فصول', 'فصلاً'], ['مجال', 'مجالان', 'مجالات', 'مجالاً'], ['ملف', 'ملفان', 'ملفات', 'ملفاً'], ['صورة', 'صورتان', 'صور', 'صورة']];
const PF_GW = (() => { const M = {}; PF_GRAM.forEach(F => F.forEach(w => { if (!M[w]) M[w] = F; })); return M; })();
const pfGForm = (n, F) => { n = Math.abs(n); const r = n % 100; return n === 0 ? F[2] : n === 1 ? F[0] : n === 2 ? F[1] : r >= 3 && r <= 10 ? F[2] : r >= 11 ? F[3] : F[0]; };
const PF_GRX = new RegExp('(^|[^\\d.,٫\\-/])(\\d{1,3}(?:,\\d{3})*|\\d+)(\\s+)(' + Object.keys(PF_GW).sort((a, b) => b.length - a.length).join('|') + ')(?=$|[\\s.,،؛:)»<!؟?—–-])', 'g');
const pfGramS = h => String(h).replace(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]*>)|([^<]+)/g, (m, keep, txt) => keep ? keep : txt.replace(PF_GRX, (q, a, n, sp, w) => { const v = +n.replace(/,/g, ''); return isFinite(v) ? a + n + sp + pfGForm(v, PF_GW[w]) : q; }));

export function portPage(d, e, ic) {
  const col = v => /^#[0-9a-f]{3,8}$/i.test(String(v || '')) ? v : '#0f766e', c = col(d.c), c2 = col(d.c2 || '#0b3b5c'), acc = col(d.acc || '#fbbf24');
  const SB = (d.intel && d.intel.best) || {}, sbc = v => v >= 85 ? '#16a34a' : v >= 70 ? '#0ea5e9' : v >= 50 ? '#f59e0b' : '#94a3b8', sbg = f => SB[f.id] >= 70 ? `<em class="sb" style="background:${sbc(SB[f.id])}" title="قوة الشاهد">${SB[f.id] >= 85 ? '⭐ ' : ''}${+SB[f.id]}</em>` : '';
  const files = L => (L || []).slice().sort((a, b) => (SB[b.id] || 0) - (SB[a.id] || 0)).map(f => /image/.test(f.type || '') ? `<a class="ph" href="?pf=${e(f.id)}" target="_blank" rel="noopener">${sbg(f)}<img src="?pf=${e(f.id)}" loading="lazy" alt="${e(f.name)}"><span>${e(f.name)}</span></a>` : `<a class="fl" href="?pf=${e(f.id)}" target="_blank" rel="noopener"><i>${ic(f.type || '')}</i><span>${e(f.name)}</span><b>فتح ←</b></a>`).join('');
  const nW = (n, F) => { n = +n || 0; const r = n % 100; return n === 1 ? F[0] : n === 2 ? F[1] : r >= 3 && r <= 10 ? F[2] : F[3]; }, PRW = ['برنامج', 'برنامجان', 'برامج', 'برنامجاً'];
  const doms = (d.doms || []).map((m, i) => { const np = (m.pr || []).length, nc = (m.pr || []).filter(p => (p.f || []).length).length, pc = np ? Math.round(nc / np * 100) : 0;
    return `<section class="dm rv" id="d${i}" style="--d:${col(m.c)}"><div class="dh"><span>${e(m.ic)}</span><div><h2>${e(m.t)}</h2>${m.tag ? `<small>${e(m.tag)}</small>` : ''}</div><div class="ring" style="--p:${pc}" title="برامج موثقة بشواهد"><b>${np}</b><small>${nW(np, PRW)}</small></div></div>${np ? `<div class="cov"><i style="width:${pc}%"></i><span>${nc} من ${np} موثّقة بالشواهد</span></div>` : ''}
    ${(m.ax || []).length ? `<ul class="ax">${m.ax.map(a => `<li>${e(a)}</li>`).join('')}</ul>` : ''}
    ${(m.pr || []).map((p, j) => `<details${j < 2 && (p.f || []).length ? ' open' : ''}><summary><i>${j + 1}</i><b>${e(p.t)}</b>${(p.f || []).length ? `<em>📎 ${p.f.length}</em>` : ''}</summary>${p.date || p.tgt || p.ben || p.imp ? `<div class="mt">${p.date ? `<span>📅 ${e(p.date)}</span>` : ''}${p.tgt ? `<span>🎯 ${e(p.tgt)}</span>` : ''}${p.ben ? `<span>👥 ${e(p.ben)} مستفيداً</span>` : ''}${p.imp ? `<p>✨ ${e(p.imp)}</p>` : ''}</div>` : ''}<div class="fs">${files(p.f) || '<p class="emp">لم تُنشر شواهد لهذا البرنامج بعد.</p>'}</div></details>`).join('')}
    ${(m.g || []).length ? `<details><summary><i>+</i><b>شواهد عامة</b><em>📎 ${m.g.length}</em></summary><div class="fs">${files(m.g)}</div></details>` : ''}</section>`; }).join('');
  const img = v => /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(String(v || '')) ? v : '';
  const pic = (o, cls) => { const u = img(o && o.im), id = o && o.id; if (!u && !id) return ''; const src = u || `?pf=${e(id)}`; return id ? `<a class="${cls}" href="?pf=${e(id)}" target="_blank" rel="noopener"><img src="${src}"${u ? '' : ' loading="lazy"'} alt=""></a>` : `<span class="${cls}"><img src="${src}"${u ? '' : ' loading="lazy"'} alt=""></span>`; };
  const SEC = {
    team: () => (d.team || []).length || d.teamNote ? `<section class="cd" id="s-team"><h3>👥 فريق إعداد الملف</h3><div class="ad tm">${(d.team || []).map((a, i) => `<div${i ? '' : ' class="ld"'}>${a.w ? `<small>${e(a.w)}</small>` : ''}<b>${e(a.n)}</b></div>`).join('')}</div>${d.teamNote ? `<p class="nt">${e(d.teamNote)}</p>` : ''}</section>` : '',
    intro: () => d.intro ? `<section class="cd in" id="s-intro"><span class="qm">❝</span><p>${e(d.intro)}</p></section>` : '',
    story: () => (d.story || []).length ? `<section class="cd" id="s-story"><h3>🧭 رحلتنا هذا العام</h3><div class="st">${d.story.map((x, i) => `<div style="--s:${col(x.c || (i === 1 ? c : acc))}"><i>${i + 1}</i><h4>${e(x.t)}</h4><small>${e(x.s)}</small>${x.x ? `<p>${e(x.x)}</p>` : ''}<ul>${(x.L || []).map(r => `<li><b>${e(r[0])}</b><span>${e(r[1])}</span></li>`).join('')}</ul></div>`).join('')}</div></section>` : '',
    vm: () => d.vision || d.mission ? `<section class="vm" id="s-vm">${d.vision ? `<div><small>الرؤية</small><p>${e(d.vision)}</p></div>` : ''}${d.mission ? `<div><small>الرسالة</small><p>${e(d.mission)}</p></div>` : ''}${(d.values || []).length ? `<div class="vl">${d.values.map(v => `<span>${e(v)}</span>`).join('')}</div>` : ''}</section>` : '',
    goals: () => (d.goals || []).length ? `<section class="cd" id="s-goals"><h3>🎯 الأهداف</h3><ol class="gl">${d.goals.map(g => `<li><b>${e(g.t)}</b>${g.d ? `<span>${e(g.d)}</span>` : ''}</li>`).join('')}</ol></section>` : '',
    admin: () => (d.admin || []).length ? `<section class="cd" id="s-admin"><h3>🏛️ الفريق الإداري</h3><div class="ad">${d.admin.map(a => `<div><small>${e(a.w)}</small><b>${e(a.n)}</b></div>`).join('')}</div></section>` : '',
    out: () => (d.out || []).length ? `<section class="cd" id="s-out"><h3>📈 نواتج التعلم الوطنية</h3><div class="ot">${d.out.map(o => `<div><small>${e(o.n)} علمي ${e(o.y)}هـ</small><b>${e(o.v)}</b>${o.reg ? `<span>متوسط الإدارة ${e(o.reg)}</span>` : ''}</div>`).join('')}</div></section>` : '',
    ba: () => (d.ba || []).length ? `<section class="cd" id="s-ba"><h3>🔄 قبل وبعد</h3>${d.ba.map(x => x.k === 'num' ? `<div class="ba" style="--d:${col(x.c || c)}"><h4>${e(x.t)}</h4><div class="bg bn"><figure><b>${e(x.bv)}</b><figcaption>قبل · ${e(x.bl)}</figcaption></figure><span class="ar">←</span><figure class="af"><b>${e(x.av)}</b><figcaption>بعد · ${e(x.al)}</figcaption></figure></div>${x.n ? `<p>✨ ${e(x.n)}</p>` : ''}</div>` : `<div class="ba" style="--d:${col(x.c || c)}"><h4>${e(x.t)}</h4><div class="bg"><figure>${pic(x.b, 'bi')}<figcaption>قبل</figcaption></figure><span class="ar">←</span><figure class="af">${pic(x.a, 'bi')}<figcaption>بعد</figcaption></figure></div>${(img(x.b && x.b.im) || (x.b && x.b.id)) && (img(x.a && x.a.im) || (x.a && x.a.id)) ? `<div class="cmp" hidden><img src="${img(x.a.im) || '?pf=' + e(x.a.id)}" alt="بعد" loading="lazy"><div class="cb"><img src="${img(x.b.im) || '?pf=' + e(x.b.id)}" alt="قبل" loading="lazy"></div><i class="ch"></i><span class="cl1">قبل</span><span class="cl2">بعد</span><input type="range" min="0" max="100" value="50" aria-label="اسحب للمقارنة"></div><button type="button" class="cmpb">↔️ مقارنة تفاعلية بالسحب</button>` : ''}${x.n ? `<p>✨ ${e(x.n)}</p>` : ''}</div>`).join('')}</section>` : '',
    voices: () => (d.voices || []).length ? `<section class="cd" id="s-voices"><h3>💬 صوت المستفيدين</h3><div class="vo">${d.voices.map(v => `<blockquote style="--v:${col(v.c)}"><p>${e(v.q)}</p><footer>${e(v.i)} <b>${e(v.n || v.k)}</b>${v.n && v.k ? ` · ${e(v.k)}` : ''}</footer></blockquote>`).join('')}</div></section>` : '',
    gmap: () => (d.gmap || []).length ? `<section class="cd" id="s-gmap"><h3>🗺️ خريطة الأثر: من الأهداف إلى البرامج</h3><div class="gm">${d.gmap.map((g, i) => `<div class="gg" style="--g:${col(g.c)}"><div class="gt"><i>${i + 1}</i><b>${e(g.t)}</b></div><ul>${(g.L || []).map(p => `<li style="--d:${col(p.c)}"><b>${e(p.t)}</b><small>${e(p.d)}${p.n ? ` · 📎 ${e(p.n)}` : ''}</small></li>`).join('')}</ul></div>`).join('')}</div></section>` : '',
    exec: () => d.exec ? `<section class="cd ex" id="s-exec"><h3>📋 ملخص تنفيذي للمشرف</h3><div class="ek">${(d.exec.K || []).map(k => `<div style="--k:${col(k[2])}"><b>${e(k[0])}</b><small>${e(k[1])}</small></div>`).join('')}</div>${(d.exec.str || []).length ? `<ul class="es">${d.exec.str.map(x => `<li>${e(x)}</li>`).join('')}</ul>` : ''}${(d.exec.best || []).length ? `<h4>⭐ أقوى الشواهد</h4><div class="eb">${d.exec.best.map(f => `<figure>${pic(f, 'bi')}<figcaption>${e(f.t)}</figcaption></figure>`).join('')}</div>` : ''}</section>` : '',
    intel: () => { const X = d.intel; if (!X || !X.n || !(X.top || []).length) return ''; const r = 46, L = 2 * Math.PI * r, cl = col(X.lc), pc = v => Math.max(0, Math.min(100, +v || 0)), mx = Math.max(1, ...(X.doms || []).map(x => +x.n || 0));
      return `<section class="cd il" id="s-intel"><h3>🧠 الأثر وقوة الشواهد</h3><div class="ih${X.idx == null ? ' nr' : ''}">${X.idx == null ? '' : `<div class="ir"><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="11"/><circle cx="55" cy="55" r="${r}" fill="none" stroke="${cl}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${(L * pc(X.idx) / 100).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 55 55)"/></svg><b>${pc(X.idx)}</b><small style="color:${cl}">${e(X.lv)}</small></div>`}
        <div class="ik">${(X.kpi || []).map(k => `<div style="--k:${col(k[2])}"><b data-n="${+k[0] || 0}">${+k[0] || 0}</b><small>${e(k[1])}</small></div>`).join('')}</div></div>
        <h4>🧩 الشواهد في كل مجال</h4><div class="idm">${(X.doms || []).slice().sort((a, b) => b.n - a.n).map(x => `<div class="ib"><span>${e(x.ic)} ${e(x.t)}</span><i><em style="width:${Math.max(4, (+x.n || 0) / mx * 100)}%;background:${col(x.c)}"></em></i><b>${+x.n || 0}</b></div>`).join('')}</div>
        <h4>⭐ أقوى الشواهد</h4><div class="itp">${X.top.map((f, i) => `<figure>${pic(f, 'bi')}<em class="rk">⭐ ${i + 1}</em><figcaption><b>${e(f.t)}</b><small>${(f.w || []).map(e).join(' · ')}</small></figcaption></figure>`).join('')}</div>
        ${(X.met || []).length ? `<h4>📈 أثر مقاس من الشواهد</h4><ul class="im">${X.met.map(m => `<li><b>${e(m.p)}</b><span>${e(m.x)}</span></li>`).join('')}</ul>` : ''}</section>`; },
    std: () => (d.std || []).length ? `<section class="cd" id="s-std"><h3>🏅 المعايير وشواهدها</h3><p class="nt">مواءمة برامج المدرسة وشواهدها مع مؤشرات معايير التقويم المدرسي.</p><div class="sd">${d.std.map(z => `<details class="sdd" style="--d:${col(z.c)}" open><summary>${e(z.ic)} <b>${e(z.t)}</b><em>${(z.R || []).length}</em></summary>${(z.R || []).map(x => `<div class="sr"><i>${x.q ? '★' : '✓'}</i><div><b>${e(x.t)}</b><small>${e(x.s)}${(x.p || []).length ? ' · ' + x.p.map(e).join(' · ') : ''}</small></div><em>📎 ${+x.n || 0}</em></div>`).join('')}</details>`).join('')}</div></section>` : '',
    rep: () => (d.rep || []).length ? `<section class="cd" id="s-rep"><h3>📝 التقرير الوصفي للمجالات</h3>${d.rep.map(x => `<div class="rp" style="--d:${col(x.c)}"><h4>${e(x.ic)} ${e(x.t)}</h4><p>${e(x.x)}</p></div>`).join('')}</section>` : '',
    domains: () => doms
  };
  const NM = { team: 'الفريق', intro: 'المقدمة', story: 'قصة العام', vm: 'الرؤية', goals: 'الأهداف', admin: 'الإدارة', out: 'النواتج', ba: 'قبل وبعد', voices: 'الأصوات', gmap: 'خريطة الأثر', intel: 'قوة الشواهد', std: 'المعايير', rep: 'التقرير الوصفي', exec: 'ملخص المشرف' };
  const DEF = ['team', 'intro', 'story', 'vm', 'goals', 'admin', 'out', 'ba', 'voices', 'gmap', 'intel', 'std', 'rep', 'domains', 'exec'], ord = (Array.isArray(d.ord) ? d.ord.filter(k => SEC[k]) : []); DEF.forEach(k => { if (!ord.includes(k)) ord.push(k); });
  /* ملخص المشرف أولاً على الجوال: نظرة سريعة قبل التفاصيل */
  const ordW = d.exec ? ['exec', ...ord.filter(k => k !== 'exec')] : ord, parts = ordW.map(k => [k, SEC[k]()]).filter(x => x[1]);
  let upd = ''; try { upd = d.ts ? new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(+d.ts)) : ''; } catch (x) { }
  const body = `<div id="pg"></div><header><small>${e(d.school)}</small><h1>${e(d.t)}</h1><p>${e(d.sub)}</p><div class="k">${(d.kpi || []).map(k => `<span><b data-n="${+k[0] || 0}">${e(Number(k[0]).toLocaleString('en'))}</b>${e(k[1])}</span>`).join('')}${d.benTxt ? `<span class="kt"><b>👥</b>${e(d.benTxt)}</span>` : ''}</div>
    <div class="tools"><button type="button" data-t="share">🔗 مشاركة</button><button type="button" data-t="qr">▦ رمز QR</button><button type="button" data-t="print">🖨️ طباعة</button></div></header>
    <nav>${parts.filter(x => NM[x[0]]).map(x => `<a href="#s-${x[0]}" class="sx">${NM[x[0]]}</a>`).join('')}${(d.doms || []).map((m, i) => `<a href="#d${i}" style="--d:${col(m.c)}">${e(m.ic)} ${e(m.t)}</a>`).join('')}</nav>${(d.doms || []).length ? `<div class="sr"><input type="search" id="q" placeholder="🔎 ابحث في البرامج والشواهد…" autocomplete="off"><button type="button" data-t="all">توسيع الكل</button></div><p class="srn" id="qn" hidden></p>` : ''}<main>
    ${parts.map(x => x[1]).join('')}</main><footer>${e(d.school)} · ${e(d.t)}${upd ? `<br><small>آخر تحديث: ${e(upd)}</small>` : ''}</footer>
    <button type="button" id="top" aria-label="إلى الأعلى" hidden>↑</button>
    <div id="lb" hidden role="dialog" aria-label="عرض الشاهد"><button type="button" class="lx" aria-label="إغلاق">✕</button><button type="button" class="lp" aria-label="السابق">‹</button><button type="button" class="ln" aria-label="التالي">›</button><figure><img alt=""><figcaption><span class="lc"></span><b class="lt"></b><a class="lo" target="_blank" rel="noopener">فتح الأصل ↗</a></figcaption></figure></div>
    <div id="qrb" hidden><div><button type="button" class="lx">✕</button><h4>امسح الرمز لفتح ملف الإنجاز</h4><div id="qrc"></div><small>${e(d.t)}</small></div></div><div id="tst" hidden></div>`;
  return pfGramS(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="${c2}"><title>${e(d.t)}</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#f1f5f9;color:#0f172a;line-height:1.6}
header{background:radial-gradient(120% 120% at 100% 0%,${c} 0%,${c2} 80%);color:#fff;padding:30px 18px 40px;border-radius:0 0 30px 30px;text-align:center}header small{opacity:.85;font-weight:700}header h1{margin:6px 0;font-size:1.7rem}header p{margin:0;opacity:.9}
.k{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:16px}.k span{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:6px 12px;font-size:.8rem}.k b{display:block;font-size:1.3rem;color:${acc}}
nav{position:sticky;top:0;z-index:5;display:flex;gap:6px;overflow-x:auto;padding:10px 12px;background:rgba(241,245,249,.94);backdrop-filter:blur(6px)}nav a{flex:none;text-decoration:none;color:#fff;background:var(--d);border-radius:99px;padding:6px 12px;font-size:.82rem;font-weight:700}
main{max-width:860px;margin:0 auto;padding:8px 12px 30px;display:grid;gap:14px}
.vm{display:grid;gap:10px}.vm>div{background:#fff;border-radius:18px;padding:14px 16px;box-shadow:0 8px 20px -14px rgba(15,23,42,.4);border-right:5px solid ${c}}.vm small{color:${c};font-weight:800}.vm p{margin:4px 0 0}.vl{display:flex;flex-wrap:wrap;gap:6px;border:0!important;background:none!important;box-shadow:none!important;padding:0!important}.vl span{background:${c};color:#fff;border-radius:99px;padding:5px 14px;font-weight:700;font-size:.85rem}
.cd{background:#fff;border-radius:18px;padding:14px 16px;box-shadow:0 8px 20px -14px rgba(15,23,42,.4)}.cd h3{margin:0 0 8px;color:${c2}}
.gl{margin:0;padding-inline-start:20px;display:grid;gap:6px}.gl b{display:block}.gl span{color:#475569;font-size:.88rem}
.ot{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.ot div{border:2px solid ${c};border-radius:14px;padding:10px;text-align:center}.ot b{display:block;font-size:1.8rem;color:${c}}.ot small,.ot span{font-size:.78rem;color:#475569}
.ad{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.ad div{border:1.5px solid #e2e8f0;border-radius:14px;padding:8px 10px;text-align:center}.ad small{display:block;color:${c};font-weight:700;font-size:.75rem}.ad b{font-size:.9rem}
.dm{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 10px 24px -16px rgba(15,23,42,.45);scroll-margin-top:60px}.dh{display:flex;align-items:center;gap:10px;padding:14px 16px;background:linear-gradient(135deg,var(--d),#0f172a);color:#fff}.dh>span{font-size:1.6rem}.dh div{flex:1}.dh h2{margin:0;font-size:1.15rem}.dh small{opacity:.85}.dh>b{font-size:1.5rem;text-align:center;line-height:1}.dh>b small{display:block;font-size:.65rem;opacity:.85}
.ax{margin:10px 14px;padding:0;list-style:none;display:grid;gap:6px}.ax li{background:#f8fafc;border-right:4px solid var(--d);border-radius:10px;padding:6px 10px;font-size:.86rem}
details{border-top:1px solid #f1f5f9}summary{display:flex;align-items:center;gap:8px;padding:11px 14px;cursor:pointer;list-style:none}summary::-webkit-details-marker{display:none}summary i{font-style:normal;width:26px;height:26px;border-radius:50%;background:var(--d);color:#fff;display:grid;place-items:center;font-size:.78rem;font-weight:800;flex:none}summary b{flex:1;font-size:.92rem}summary em{font-style:normal;font-size:.75rem;color:#64748b}
.mt{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 8px}.mt span{background:#f1f5f9;border-radius:99px;padding:3px 10px;font-size:.78rem}.mt p{width:100%;margin:2px 0 0;font-size:.85rem;color:#334155}
.fs{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;padding:0 14px 14px}.ph{display:block;text-decoration:none;color:#0f172a;border-radius:12px;overflow:hidden;background:#f1f5f9}.ph img{width:100%;aspect-ratio:3/4;object-fit:cover;display:block}.ph span{display:block;font-size:.72rem;padding:4px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fl{grid-column:1/-1;display:flex;align-items:center;gap:8px;text-decoration:none;color:#0f172a;background:#f8fafc;border-radius:12px;padding:8px 10px}.fl i{font-style:normal;font-size:1.3rem}.fl span{flex:1;font-size:.85rem}.fl b{color:var(--d);font-size:.78rem}
.emp{color:#94a3b8;font-size:.82rem;margin:0}footer{text-align:center;color:#94a3b8;font-size:.78rem;padding:16px}
nav a.sx{background:#fff;color:${c2};border:1.5px solid ${c2}33}.cd h4{margin:10px 0 6px;color:${c2}}
.tm .ld{background:${c2};border-color:${c2}}.tm .ld small{color:${acc}}.tm .ld b{color:#fff}.nt{margin:10px 0 0;color:#475569;font-size:.88rem;text-align:center}
.in{position:relative;padding-top:22px}.in .qm{position:absolute;top:-4px;right:14px;font-size:2.6rem;color:${c};opacity:.35}.in p{margin:0;font-size:1rem;line-height:1.9}
.st{display:grid;gap:10px}.st>div{position:relative;border:2px solid var(--s);border-radius:16px;padding:12px 14px 10px;padding-inline-start:54px}.st i{position:absolute;inset-inline-start:12px;top:12px;width:32px;height:32px;border-radius:50%;background:var(--s);color:#fff;display:grid;place-items:center;font-style:normal;font-weight:800}.st h4{margin:0;color:var(--s);font-size:1.1rem}.st small{color:#94a3b8;font-weight:700;font-size:.75rem}.st p{margin:4px 0;font-size:.88rem;color:#334155}.st ul{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:5px}.st li{background:#f8fafc;border-radius:10px;padding:5px 10px}.st li b{display:block;font-size:.95rem}.st li span{font-size:.76rem;color:#64748b}
.ba{border-top:1px solid #f1f5f9;padding-top:6px}.ba:first-of-type{border:0}.bg{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px}.bg figure{margin:0;text-align:center}.bi{display:block;border-radius:12px;overflow:hidden;background:#f1f5f9;border:2px solid #94a3b8}.af .bi{border-color:var(--d)}.bi img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}.bg figcaption{font-size:.78rem;font-weight:800;color:#64748b;margin-top:3px}.af figcaption{color:var(--d)}.ar{width:30px;height:30px;border-radius:50%;background:var(--d);color:#fff;display:grid;place-items:center;font-weight:800}.ba p{margin:6px 0 4px;font-weight:700;font-size:.88rem}.bn figure{background:#f8fafc;border:2px solid #94a3b8;border-radius:14px;padding:10px 4px}.bn .af{border-color:var(--d)}.bn b{display:block;font-size:1.9rem;color:#475569}.bn .af b{color:var(--d)}
.vo{display:grid;gap:10px}.vo blockquote{margin:0;border-inline-start:4px solid var(--v);background:#f8fafc;border-radius:14px;padding:10px 14px}.vo p{margin:0;font-style:italic;line-height:1.8}.vo p:before{content:"❝ ";color:var(--v);font-weight:800}.vo footer{padding:6px 0 0;text-align:start;color:#64748b;font-size:.78rem}.vo footer b{color:var(--v)}
.gm{display:grid;gap:10px}.gt{display:flex;align-items:center;gap:8px;background:var(--g);color:#fff;border-radius:12px;padding:8px 10px}.gt i{font-style:normal;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.25);display:grid;place-items:center;font-size:.78rem;font-weight:800}.gg ul{list-style:none;margin:0;padding:4px 18px 0 0;border-inline-start:0;display:grid;gap:5px;position:relative}.gg ul:before{content:"";position:absolute;right:8px;top:0;bottom:10px;border-right:2px dashed var(--g);opacity:.6}.gg li{background:#fff;border:1px solid #e2e8f0;border-inline-start:4px solid var(--d);border-radius:10px;padding:5px 10px}.gg li b{display:block;font-size:.86rem}.gg li small{font-size:.72rem;color:#64748b}
.ex{border:2px solid ${c}}.ek{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px}.ek div{border-top:4px solid var(--k);background:#f8fafc;border-radius:12px;padding:6px 4px;text-align:center}.ek b{display:block;font-size:1.25rem;color:var(--k)}.ek small{font-size:.7rem;color:#475569;font-weight:700}.es{margin:10px 0 0;padding:0;list-style:none;display:grid;gap:4px}.es li{border-inline-start:3px solid #16a34a;padding-inline-start:8px;font-size:.88rem}.es li:before{content:"✅ "}.eb{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.eb figure{margin:0}.eb .bi{border:0}.eb .bi img{aspect-ratio:3/4}.eb figcaption{font-size:.68rem;font-weight:700;text-align:center;margin-top:2px}
@media(min-width:700px){.st{grid-template-columns:repeat(3,1fr)}.vo{grid-template-columns:repeat(2,1fr)}.gm{grid-template-columns:repeat(2,1fr)}}
.il h4{margin:14px 0 8px}.ih{display:grid;grid-template-columns:120px 1fr;gap:14px;align-items:center}.ih.nr{grid-template-columns:1fr}.ik{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.ik div{border-top:4px solid var(--k);background:#f8fafc;border-radius:12px;padding:8px 6px;text-align:center}.ik b{display:block;font-size:1.5rem;color:var(--k)}.ik small{font-size:.74rem;font-weight:700;color:#475569}.ir{position:relative;width:120px;height:120px}.ir svg{width:100%;height:100%}.ir b{position:absolute;inset:0;display:grid;place-items:center;font-size:2rem;color:#0f172a;margin-top:-10px}.ir small{position:absolute;left:0;right:0;bottom:26px;text-align:center;font-weight:800;font-size:.78rem}.ic p{margin:0 0 8px;font-size:.84rem;color:#475569}
.ib{display:grid;grid-template-columns:minmax(0,1.3fr) 1fr 36px;gap:8px;align-items:center;font-size:.8rem;margin:4px 0}.ib span{font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ib i{height:8px;border-radius:9px;background:#f1f5f9;overflow:hidden;display:block}.ib em{display:block;height:100%;border-radius:9px}.ib b{text-align:left;color:#0f172a}
.sd{display:grid;gap:10px}.sdd{border:1px solid #e2e8f0;border-radius:14px;background:#fff;overflow:hidden}.sdd summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;padding:10px 12px;background:color-mix(in srgb,var(--d) 10%,#fff);border-inline-start:5px solid var(--d)}.sdd summary::-webkit-details-marker{display:none}.sdd summary b{flex:1}.sdd summary em{font-style:normal;font-weight:800;color:#fff;background:var(--d);border-radius:99px;padding:1px 10px;font-size:.8rem}.sr{display:grid;grid-template-columns:22px 1fr auto;gap:8px;align-items:center;padding:8px 12px;border-top:1px solid #f1f5f9}.sr i{font-style:normal;color:var(--d);font-weight:900}.sr b{display:block;font-size:.88rem}.sr small{color:#64748b;font-size:.74rem}.sr em{font-style:normal;font-size:.75rem;font-weight:700;color:var(--d);white-space:nowrap}.rp{border-inline-start:5px solid var(--d);background:#f8fafc;border-radius:12px;padding:10px 14px;margin:10px 0}.rp h4{margin:0 0 6px;color:var(--d)}.rp p{margin:0;line-height:1.95;text-align:justify}
.itp{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.itp figure{margin:0;position:relative;background:#f8fafc;border-radius:14px;padding:6px}.itp .bi{border:0}.itp .bi img{aspect-ratio:4/3}.itp em{position:absolute;top:12px;right:12px;color:#fff;font-style:normal;font-weight:800;font-size:.8rem;border-radius:99px;padding:1px 9px;box-shadow:0 2px 6px rgba(0,0,0,.3)}.itp em.rk{background:#fcd34d;color:#7c2d12}.itp figcaption{padding:6px 2px 2px}.itp figcaption b{display:block;font-size:.82rem}.itp figcaption small{font-size:.7rem;color:#64748b}
.im{list-style:none;margin:0;padding:0;display:grid;gap:6px}.im li{border-inline-start:4px solid #16a34a;background:#f0fdf4;border-radius:10px;padding:6px 10px}.im b{display:block;font-size:.85rem}.im span{font-size:.82rem;color:#166534;font-weight:700;direction:rtl}
.ph{position:relative}.sb{position:absolute;top:6px;right:6px;z-index:1;color:#fff;font-style:normal;font-weight:800;font-size:.7rem;border-radius:99px;padding:1px 8px;box-shadow:0 2px 6px rgba(0,0,0,.3)}
@media(max-width:420px){.ih{grid-template-columns:96px 1fr}.ir{width:96px;height:96px}.ir b{font-size:1.6rem}.ir small{bottom:18px}}
#pg{position:fixed;top:0;right:0;height:3px;width:0;background:${acc};z-index:20;transition:width .1s}
.k .kt{max-width:100%}.k .kt b{font-size:1.1rem}
.tools{display:flex;justify-content:center;gap:8px;margin-top:14px;flex-wrap:wrap}.tools button,.sr button,.cmpb{font:inherit;font-size:.8rem;font-weight:700;border-radius:99px;padding:6px 14px;cursor:pointer}.tools button{background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.35)}
nav a.on{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--d,${c2});transform:translateY(-1px)}nav a.sx.on{background:${c2};color:#fff}
.sr{max-width:860px;margin:6px auto 0;padding:0 12px;display:flex;gap:6px}.sr input{flex:1;font:inherit;font-size:.9rem;border:1.5px solid #cbd5e1;border-radius:99px;padding:8px 14px;background:#fff;min-width:0}.sr input:focus{outline:0;border-color:${c}}.sr button{background:#fff;color:${c2};border:1.5px solid #cbd5e1}.srn{max-width:860px;margin:6px auto 0;padding:0 16px;font-size:.8rem;color:#475569}
details.hid,.dm.hid{display:none}mark{background:${acc}55;border-radius:4px;padding:0 2px}
.dh .ring{position:relative;width:54px;height:54px;border-radius:50%;background:conic-gradient(${acc} calc(var(--p)*1%),rgba(255,255,255,.18) 0);display:grid;place-items:center;flex:none}.ring:before{content:"";position:absolute;inset:5px;border-radius:50%;background:#0f172a}.ring b,.ring small{position:relative;line-height:1}.ring b{font-size:1.15rem;margin-top:8px}.ring small{font-size:.55rem;opacity:.85;margin-top:-10px}
.cov{display:flex;align-items:center;gap:8px;padding:8px 16px 0;font-size:.74rem;color:#475569}.cov i{height:6px;border-radius:9px;background:var(--d);display:block;min-width:4px}.cov span{white-space:nowrap}
.cmpb{display:block;margin:8px auto 0;background:#fff;color:var(--d);border:1.5px solid var(--d)}
.cmp{position:relative;margin:8px 0 0;border-radius:14px;overflow:hidden;aspect-ratio:4/3;background:#0f172a;user-select:none;touch-action:pan-y}.cmp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.cmp .cb{position:absolute;inset:0;overflow:hidden;clip-path:inset(0 0 0 var(--x,50%))}.cmp .ch{position:absolute;top:0;bottom:0;left:var(--x,50%);width:3px;margin-left:-1.5px;background:#fff;box-shadow:0 0 8px rgba(0,0,0,.5);pointer-events:none}.cmp .ch:after{content:"⇆";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:36px;height:36px;border-radius:50%;background:#fff;color:#0f172a;display:grid;place-items:center;font-weight:800;box-shadow:0 2px 8px rgba(0,0,0,.35)}.cmp input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0;direction:ltr}.cmp span{position:absolute;top:8px;background:rgba(15,23,42,.7);color:#fff;font-size:.72rem;font-weight:800;border-radius:99px;padding:2px 10px}.cl1{right:8px}.cl2{left:8px;background:var(--d)!important}
#top{position:fixed;bottom:16px;right:14px;width:42px;height:42px;opacity:.92;border-radius:50%;border:0;background:${c2};color:#fff;font-size:1.2rem;font-weight:800;box-shadow:0 8px 20px -8px rgba(15,23,42,.6);z-index:15;cursor:pointer}
#lb{position:fixed;inset:0;z-index:50;background:rgba(2,6,23,.94);display:flex;align-items:center;justify-content:center}#lb[hidden],#qrb[hidden]{display:none}#lb figure{margin:0;max-width:96vw;max-height:92vh;display:flex;flex-direction:column;align-items:center;gap:8px}#lb img{max-width:96vw;max-height:80vh;object-fit:contain;border-radius:10px;touch-action:pinch-zoom}#lb figcaption{color:#e2e8f0;font-size:.85rem;display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;padding:0 10px}#lb .lc{background:rgba(255,255,255,.15);border-radius:99px;padding:2px 10px;font-size:.75rem}#lb .lo{color:${acc};text-decoration:none;font-weight:700}
#lb button,#qrb .lx{position:absolute;border:0;background:rgba(255,255,255,.14);color:#fff;width:46px;height:46px;border-radius:50%;font-size:1.5rem;cursor:pointer}.lx{top:14px;left:14px}.lp{right:10px;top:50%}.ln{left:10px;top:50%}#lb button:disabled{opacity:.2}
#qrb{position:fixed;inset:0;z-index:50;background:rgba(2,6,23,.75);display:flex;align-items:center;justify-content:center}#qrb>div{position:relative;background:#fff;border-radius:22px;padding:22px 22px 16px;text-align:center;width:min(320px,90vw)}#qrb .lx{background:#f1f5f9;color:#0f172a;width:36px;height:36px;font-size:1rem;top:10px;left:10px}#qrb h4{margin:0 0 10px;color:${c2}}#qrc svg{width:100%;height:auto;display:block}#qrb small{color:#64748b}
#tst{position:fixed;bottom:76px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;border-radius:99px;padding:8px 16px;font-size:.85rem;z-index:60}
.rv{opacity:0;transform:translateY(14px);transition:opacity .5s ease,transform .5s ease}.rv.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}#pg{transition:none}}
@media print{#pg,nav,.tools,.sr,.srn,#top,#lb,#qrb,.cmpb,.cmp{display:none!important}body{background:#fff}header{border-radius:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.dm,.cd{box-shadow:none;break-inside:avoid-page}.rv{opacity:1;transform:none}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body>${body}<script>
(function(){var D=document,$=function(s,r){return (r||D).querySelector(s)},$$=function(s,r){return [].slice.call((r||D).querySelectorAll(s))},RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function toast(t){var x=$('#tst');x.textContent=t;x.hidden=false;clearTimeout(x._t);x._t=setTimeout(function(){x.hidden=true},2200)}
/* شريط التقدم + زر الأعلى + تمييز القسم الحالي في الشريط */
var navA=$$('nav a'),secs=navA.map(function(a){return D.getElementById(a.getAttribute('href').slice(1))});
function onS(){var h=D.documentElement,sc=h.scrollTop||D.body.scrollTop,mx=h.scrollHeight-h.clientHeight;$('#pg').style.width=(mx>0?sc/mx*100:0)+'%';$('#top').hidden=sc<600;
var cur=-1;secs.forEach(function(s,i){if(s&&s.offsetHeight&&s.getBoundingClientRect().top<120)cur=i});navA.forEach(function(a,i){var on=i===cur;if(on&&!a.classList.contains('on')){try{a.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}}a.classList.toggle('on',on)})}
addEventListener('scroll',onS,{passive:true});onS();$('#top').onclick=function(){scrollTo({top:0,behavior:RM?'auto':'smooth'})};
/* ظهور تدريجي + عدّاد الأرقام */
if('IntersectionObserver' in window&&!RM){var io=new IntersectionObserver(function(E){E.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});$$('.cd,.vm,.dm').forEach(function(el){el.classList.add('rv');io.observe(el)})}else $$('.rv').forEach(function(el){el.classList.add('in')});
if(!RM)$$('.k b[data-n]').forEach(function(b){var n=+b.dataset.n;if(!(n>0))return;var t0=null;function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1100),v=Math.round(n*(1-Math.pow(1-p,3)));b.textContent=v.toLocaleString('en');if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)});
/* البحث في البرامج والشواهد */
var q=$('#q');if(q){var norm=function(s){return (s||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase()};
$$('.dm details').forEach(function(dt){dt._o=dt.open;dt._t=norm(dt.textContent+' '+$$('img',dt).map(function(i){return i.alt}).join(' '))});
var tm;q.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){var v=norm(q.value.trim()),n=0;$$('.dm').forEach(function(dm){var any=0,hd=norm($('.dh',dm).textContent);$$('details',dm).forEach(function(dt){var ok=!v||dt._t.indexOf(v)>=0||hd.indexOf(v)>=0;dt.classList.toggle('hid',!ok);if(v){dt.open=ok;if(ok){any=1;n++}}else dt.open=dt._o});dm.classList.toggle('hid',!!v&&!any)});var qn=$('#qn');qn.hidden=!v;qn.textContent=v?(n?'عدد النتائج: '+n:'لا توجد نتائج — جرّب كلمة أخرى'):''},160)})}
/* توسيع/طي الكل */
D.addEventListener('click',function(ev){var b=ev.target.closest('[data-t]');if(!b)return;var t=b.dataset.t;
if(t==='all'){var op=b.textContent.indexOf('توسيع')>=0;$$('.dm details').forEach(function(d){if(!d.classList.contains('hid'))d.open=op});b.textContent=op?'طي الكل':'توسيع الكل'}
if(t==='share'){var u=location.href.split('#')[0];if(navigator.share)navigator.share({title:D.title,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){toast('✓ نُسخ الرابط')});}
if(t==='print'){$$('details').forEach(function(d){d.open=true});setTimeout(function(){print()},150)}
if(t==='qr'){var bx=$('#qrb');bx.hidden=false;if(!$('#qrc').firstChild){var s=D.createElement('script');s.src='/qrcode.js';s.onload=function(){try{var g=qrcode(0,'M');g.addData(location.href.split('#')[0]);g.make();$('#qrc').innerHTML=g.createSvgTag({cellSize:6,margin:2,scalable:true})}catch(e){$('#qrc').textContent='تعذر إنشاء الرمز'}};D.head.appendChild(s)}}});
$('#qrb').addEventListener('click',function(e){if(e.target===this||e.target.closest('.lx'))this.hidden=true});
/* مقارنة قبل/بعد بالسحب */
$$('.cmpb').forEach(function(b){b.onclick=function(){var c=b.previousElementSibling;c.hidden=!c.hidden;b.textContent=c.hidden?'↔️ مقارنة تفاعلية بالسحب':'✕ إخفاء المقارنة التفاعلية'}});
$$('.cmp input').forEach(function(r){var c=r.parentNode;function u(){c.style.setProperty('--x',r.value+'%')}r.addEventListener('input',u);u()});
/* عارض الشواهد داخل الصفحة: لا مغادرة للصفحة، والرجوع يغلق العارض */
var lb=$('#lb'),LI=[],li=0,img=$('img',lb);
function show(){var a=LI[li];img.src=a.href;img.alt=a.t;$('.lt',lb).textContent=a.t;$('.lc',lb).textContent=(li+1)+' من '+LI.length;$('.lo',lb).href=a.href;$('.lp',lb).disabled=li<=0;$('.ln',lb).disabled=li>=LI.length-1}
function open(list,i){LI=list;li=i;show();lb.hidden=false;D.body.style.overflow='hidden';try{history.pushState({lb:1},'')}catch(e){}}
function close(fromPop){if(lb.hidden)return;lb.hidden=true;img.removeAttribute('src');D.body.style.overflow='';if(!fromPop){try{if(history.state&&history.state.lb)history.back()}catch(e){}}}
addEventListener('popstate',function(){close(true)});
D.addEventListener('click',function(ev){var a=ev.target.closest('a.ph, .eb a.bi, .bg a.bi');if(!a||ev.metaKey||ev.ctrlKey)return;ev.preventDefault();var box=a.closest('.fs,.eb,.bg')||D,L=$$('a.ph, a.bi',box).filter(function(x){return x.querySelector('img')}).map(function(x){var im=x.querySelector('img');return {href:x.getAttribute('href'),t:(x.querySelector('span')||{}).textContent||im.alt||''}});open(L,Math.max(0,$$('a.ph, a.bi',box).filter(function(x){return x.querySelector('img')}).indexOf(a)))});
$('.lx',lb).onclick=function(){close()};$('.lp',lb).onclick=function(){if(li>0){li--;show()}};$('.ln',lb).onclick=function(){if(li<LI.length-1){li++;show()}};
lb.addEventListener('click',function(e){if(e.target===lb)close()});
D.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')$('.ln',lb).click();if(e.key==='ArrowRight')$('.lp',lb).click()});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50){if(dx<0)$('.ln',lb).click();else $('.lp',lb).click()}},{passive:true});
addEventListener('beforeprint',function(){$$('details').forEach(function(d){d.open=true});$$('.rv').forEach(function(x){x.classList.add('in')})});
})();
</script></body></html>`);
}

/* صفحة المسؤول: شواهده فقط، مع رفع مباشر لكل بند (تُضغط الصور تلقائياً وتُرسل على أجزاء) */
const evE = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const EV_CSS = `.nb{position:relative;display:block;margin-top:5px;height:22px;border-radius:99px;background:#fef3c7;overflow:hidden}.nb i{position:absolute;inset-block:0;inset-inline-start:0;background:#fbbf24}.nb em{position:relative;display:block;font-style:normal;font-size:.76rem;font-weight:700;line-height:22px;padding:0 10px;color:#78350f}.nb.ok{background:#dcfce7}.nb.ok i{background:#4ade80}.nb.ok em{color:#14532d}.lv{display:inline-block;font-size:.78rem;font-weight:700;background:#fef3c7;color:#92400e;border-radius:99px;padding:1px 10px;margin-inline-start:6px;vertical-align:middle}.left{margin:8px 0 2px;font-size:.86rem;background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:7px 10px;color:#9a3412}.me{background:#fff;border-radius:16px;padding:14px 16px;margin:12px 0;box-shadow:0 2px 10px rgba(15,23,42,.07);border-top:4px solid #0f766e}.me h2{margin:0 0 8px;font-size:1.1rem}.mek{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.mek div{background:#f0fdfa;border-radius:12px;text-align:center;padding:8px 4px}.mek b{display:block;font-size:1.55rem;color:#0f766e;line-height:1.2}.mek small{color:#475569;font-size:.8rem}.mes{margin:10px 0 4px;font-weight:700;font-size:.92rem}.mel{margin:0;padding-inline-start:22px}.mel li{margin:7px 0}.mel a{color:#0f172a;font-weight:700;text-decoration:none;border-bottom:1px dashed #94a3b8}.mel small{display:block;color:#64748b;font-size:.82rem}.m-fix small,.m-late small{color:#b91c1c}.m-part small{color:#b45309}.meok{color:#15803d;font-weight:800;margin:10px 0 0}.mez{display:block;color:#94a3b8;font-size:.75rem;margin-top:6px}.chp{display:block;font-style:normal;font-size:.8rem;color:#b45309;background:#fffbeb;border-radius:8px;padding:2px 8px;margin-top:4px}.chp.fx{color:#b91c1c;background:#fef2f2}section.it{scroll-margin-top:12px}*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#f1f5f9;color:#0f172a;line-height:1.7}header{background:linear-gradient(135deg,#0f766e,#115e59);color:#fff;padding:22px 18px 18px;text-align:center}header small{opacity:.85}header h1{margin:4px 0 2px;font-size:1.35rem}header p{margin:0;font-weight:700}.pr{height:9px;background:rgba(255,255,255,.25);border-radius:99px;margin:12px auto 4px;max-width:420px;overflow:hidden}.pr i{display:block;height:100%;background:#a7f3d0;border-radius:99px}.st{font-size:.85rem;opacity:.95}main{max-width:720px;margin:0 auto;padding:14px 12px 30px}.intro{background:#fff;border-radius:14px;padding:10px 14px;font-size:.88rem;color:#334155;border:1px solid #e2e8f0}.it{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:12px 14px;margin:12px 0;box-shadow:0 1px 3px rgba(15,23,42,.05)}.it.ok{border-color:#86efac;background:#f0fdf4}.it.sent{border-color:#5eead4}.h{display:flex;gap:10px;align-items:flex-start}.s{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-weight:900;background:#fef3c7;color:#92400e;font-size:.8rem}.ok .s{background:#dcfce7;color:#166534}.h b{display:block;font-size:.98rem}.h small{color:#64748b;font-size:.78rem}ul{margin:8px 0 4px;padding-inline-start:22px;font-size:.84rem;color:#334155}.doc{font-size:.76rem;color:#0f766e;margin:2px 0}.up{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:8px;padding:11px;border-radius:12px;background:#0f766e;color:#fff;font-weight:800;cursor:pointer}.up input{display:none}.nt{width:100%;margin-top:8px;padding:9px 12px;border:1px solid #cbd5e1;border-radius:10px;font:inherit;font-size:.86rem}.msg{font-size:.84rem;margin-top:4px;color:#92400e}.msg:empty{display:none}.intro b{color:#0f766e}.intro ol{margin:6px 0;padding-inline-start:20px}.intro li{margin:3px 0}.intro small{color:#64748b}.sh{font-size:.82rem;font-weight:800;color:#0f766e;margin:10px 0 6px}.subs{border:1px solid #e2e8f0;border-radius:12px;overflow:hidden}.sb{display:flex;align-items:center;gap:8px;padding:9px 10px;border-top:1px solid #e2e8f0;background:#fff}.sb:first-child{border-top:0}.sb.done{background:#f0fdf4}.sm{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:.75rem;font-weight:900;background:#e2e8f0;color:#334155}.done .sm{background:#16a34a;color:#fff}.sx{flex:1;font-size:.86rem;line-height:1.6}.sup{flex:none;cursor:pointer;background:#0f766e;color:#fff;border-radius:10px;padding:7px 11px;font-size:.8rem;font-weight:800;white-space:nowrap}.done .sup{background:#fff;color:#0f766e;border:1px solid #0f766e}.sup input{display:none}.prg{font-size:.8rem;color:#166534;font-weight:700;margin-top:6px}.prg:empty{display:none}.more{margin-top:8px}.more>summary{cursor:pointer;font-size:.82rem;color:#475569;font-weight:700}.msg.ok{color:#166534;font-weight:700}.sb.wait{background:#fffbeb}.wait .sm{background:#f59e0b;color:#fff}.sb.ret{background:#fef2f2}.ret .sm{background:#dc2626;color:#fff}.ss{display:block;font-style:normal;font-size:.72rem;color:#64748b}.done .ss{color:#166534;font-weight:700}.wait .ss{color:#b45309;font-weight:700}.rt{background:#fef2f2;color:#991b1b;border-top:1px dashed #fca5a5;padding:6px 12px;font-size:.8rem;font-weight:700}.rt small{display:block;font-weight:500;color:#b91c1c}.fl{border-top:1px dashed #cbd5e1;background:#f8fafc}.fi{display:flex;align-items:center;gap:6px;padding:6px 10px;border-top:1px solid #eef2f7;flex-wrap:wrap}.fi:first-child{border-top:0}.fn{flex:1;min-width:150px;font-size:.78rem;color:#334155;word-break:break-word}.fn small{display:block;color:#64748b;font-size:.7rem}.fd{opacity:.6}.fa{display:flex;gap:5px}.fb{cursor:pointer;border:1px solid #cbd5e1;background:#fff;border-radius:8px;padding:4px 8px;font:inherit;font-size:.72rem;font-weight:700;color:#0f766e}.fb input{display:none}.fb.dl{color:#b91c1c}.undo{display:block;margin-top:6px;border:1px solid #0f766e;background:#fff;color:#0f766e;border-radius:9px;padding:5px 10px;font:inherit;font-size:.8rem;font-weight:800;cursor:pointer}.toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:10px 16px;border-radius:12px;font-size:.88rem;z-index:9;box-shadow:0 6px 20px rgba(0,0,0,.25)}.rtb{background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;border-radius:14px;padding:10px 14px;margin-bottom:12px;font-size:.88rem;font-weight:700}footer{text-align:center;font-size:.75rem;color:#64748b;padding:0 16px 26px}.emp{text-align:center;color:#64748b;padding:40px 10px}.asg{background:#fff;border:2px solid #0f766e;border-radius:16px;padding:12px 16px;margin-bottom:12px}.asg h2{margin:0 0 6px;font-size:1.05rem;color:#0f766e}.asg p{margin:0;white-space:pre-line;font-size:.92rem;line-height:1.9}#ack{width:100%;margin-top:10px;padding:11px;border:0;border-radius:12px;background:#16a34a;color:#fff;font:inherit;font-weight:800;cursor:pointer}.ackd{margin-top:10px;background:#dcfce7;color:#166534;border-radius:10px;padding:8px 12px;font-weight:700;font-size:.88rem}`;
/* صفحة استبانة أثر المبادرة: ٥ نجوم لكل عبارة، سريعة على الجوال، بلا أسماء */
function svPage(d, t) {
  const qs = (d.qs || []).map(String), G = (d.groups || []).map(String).slice(0, 8);
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${evE(d.t || 'استبانة')}</title>
<style>*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:linear-gradient(160deg,#eef2ff,#f0fdf4);color:#0f172a}
.w{max-width:640px;margin:0 auto;padding:18px 14px 40px}.hd{background:linear-gradient(135deg,#1e3a8a,#4338ca);color:#fff;border-radius:18px;padding:18px;box-shadow:0 10px 30px -12px #1e3a8a88}
.hd small{opacity:.85}.hd h1{font-size:1.25rem;margin:6px 0 4px}.hd p{margin:0;font-size:.92rem;opacity:.92;line-height:1.7}
.q{background:#fff;border-radius:14px;padding:14px;margin-top:12px;box-shadow:0 4px 14px -8px #0003}.q b{display:block;line-height:1.7;margin-bottom:8px}
.st{display:flex;flex-direction:row-reverse;justify-content:flex-end;gap:6px}.st input{display:none}.st label{font-size:2rem;color:#cbd5e1;cursor:pointer;line-height:1;transition:transform .1s}
.st label:hover,.st label:hover~label,.st input:checked~label{color:#f59e0b}.st label:active{transform:scale(1.2)}
.lg{display:flex;justify-content:space-between;font-size:.72rem;color:#64748b;margin-top:4px}
select,textarea{width:100%;font:inherit;border:1px solid #cbd5e1;border-radius:10px;padding:10px;background:#fff}
button{width:100%;margin-top:16px;font:inherit;font-weight:700;font-size:1.05rem;border:0;border-radius:12px;padding:14px;background:linear-gradient(135deg,#16a34a,#0d9488);color:#fff;cursor:pointer}
button:disabled{opacity:.6}.ok{background:#fff;border-radius:18px;padding:30px 18px;text-align:center;margin-top:14px;font-size:1.1rem;line-height:1.9}.ok i{font-size:3rem;font-style:normal;display:block}
.er{color:#b91c1c;font-size:.9rem;margin-top:8px;min-height:1.2em}.ft{text-align:center;color:#64748b;font-size:.75rem;margin-top:18px}</style></head><body><div class="w">
<div class="hd"><small>${evE(d.school || '')}</small><h1>${evE(d.t || 'استبانة')}</h1><p>${evE(d.intro || 'رأيك يهمنا لقياس أثر هذه المبادرة وتطويرها. الاستبانة مجهولة الهوية وتستغرق أقل من دقيقة.')}</p></div>
${d.off ? '<div class="ok"><i>🔒</i>أُغلقت هذه الاستبانة. شكراً لاهتمامك.</div>' : `<form id="f">
${G.length ? `<div class="q"><b>أنا</b><select name="g" required><option value="">اختر…</option>${G.map(g => `<option>${evE(g)}</option>`).join('')}</select></div>` : ''}
${qs.map((q, i) => `<div class="q"><b>${i + 1}. ${evE(q)}</b><div class="st">${[5, 4, 3, 2, 1].map(v => `<input type="radio" id="q${i}v${v}" name="q${i}" value="${v}" required><label for="q${i}v${v}" title="${v}">★</label>`).join('')}</div><div class="lg"><span>${evE((d.lg && d.lg[0]) || 'لا أوافق')}</span><span>${evE((d.lg && d.lg[1]) || 'أوافق بشدة')}</span></div></div>`).join('')}
<div class="q"><b>ملاحظة أو اقتراح (اختياري)</b><textarea name="c" rows="3" maxlength="300" placeholder="دون ذكر أسماء أو أرقام"></textarea></div>
<div class="er" id="er"></div><button id="b" type="submit">إرسال</button></form><div id="done" hidden class="ok"><i>💚</i>شكراً لك! وصلت إجابتك.</div>`}
<div class="ft">إجابتك مجهولة الهوية</div></div>
<script>(function(){var f=document.getElementById('f');if(!f)return;var K='sv_${t}',MU=${d.multi ? 1 : 0};try{if(!MU&&localStorage.getItem(K)){f.hidden=true;document.getElementById('done').hidden=false;document.getElementById('done').innerHTML='<i>✅</i>سبق أن شاركت في هذه الاستبانة. شكراً لك!';return;}}catch(e){}
var dv='';try{dv=localStorage.getItem('sv_dev')||(Math.random().toString(36).slice(2)+Date.now().toString(36));localStorage.setItem('sv_dev',dv);}catch(e){}
f.addEventListener('submit',function(e){e.preventDefault();var b=document.getElementById('b'),er=document.getElementById('er'),a=[];for(var i=0;i<${qs.length};i++){var x=f.querySelector('input[name=q'+i+']:checked');if(!x){er.textContent='فضلاً قيّم العبارة رقم '+(i+1);return;}a.push(+x.value);}
var g=f.querySelector('select[name=g]');b.disabled=true;b.textContent='جارٍ الإرسال…';fetch('/api/sync?svs=${t}',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({a:a,c:f.c.value,g:g?g.value:'',dv:dv})}).then(function(r){if(!r.ok)throw r.status;try{if(!MU)localStorage.setItem(K,'1');}catch(e){}f.hidden=true;var dn=document.getElementById('done');dn.hidden=false;if(MU){dn.innerHTML='<i>✅</i>حُفظت البطاقة. شكراً لك!<button type="button" id="nx">➕ تعبئة بطاقة جديدة</button>';document.getElementById('nx').onclick=function(){f.reset();b.disabled=false;b.textContent='إرسال';er.textContent='';dn.hidden=true;f.hidden=false;scrollTo(0,0);};}scrollTo(0,0);}).catch(function(s){b.disabled=false;b.textContent='إرسال';er.textContent=s===403?'أُغلقت الاستبانة.':'تعذّر الإرسال — تحقق من الاتصال وأعد المحاولة.';});});})();</script></body></html>`;
}
function evGone() { return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>الرابط غير متاح</title><style>${EV_CSS}</style></head><body><header><h1>الرابط غير متاح</h1><p>انتهت صلاحية هذا الرابط أو أُلغي — تواصل مع إدارة المدرسة لطلب رابط جديد.</p></header></body></html>`; }
function evPage(d, t, ak, hs, rt) {
  const I = Array.isArray(d.items) ? d.items : [], H = (hs || []).filter(z => z && z.k != null), RT = (rt || []).filter(z => z && z.k != null);
  const hij = x => { try { return new Date(x).toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/\s*هـ$/, '') + ' هـ'; } catch (e) { return new Date(x).toISOString().slice(0, 10); } };
  /* حالة كل عنصر: معتمد / بانتظار الاعتماد / أُعيد بملاحظة / لم يُرسل */
  const stOf = (k, sI) => { const UA = H.filter(z => z.k === k && (z.s == null ? -1 : z.s) === sI), U = UA.filter(z => !z.del), last = U.reduce((a, z) => Math.max(a, z.at || 0), 0), R = RT.filter(z => z.k === k && z.s === sI && z.at > last).sort((a, b) => b.at - a.at)[0];
    return { ok: U.some(z => z.a || z.pre), wait: U.filter(z => !z.a && !z.pre).length, hold: U.some(z => z.hold && !z.a), n: U.length, ret: R || null, UA }; };
  let tot = 0, sent = 0, appr = 0; I.forEach(x => { const E = (x.ex || []).length ? x.ex.map((z, i) => i) : [-1]; E.forEach(i => { const S = stOf(x.k, i); tot++; if (S.n || x.ok) sent++; if (S.ok || x.ok) appr++; }); });
  const pct = tot ? Math.round(sent / tot * 100) : 0;
  const fileIn = (x, sI, nm) => `<input type="file" multiple accept="image/*,video/mp4,video/quicktime,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx" data-k="${evE(x.k)}" data-s="${sI}" data-t="${evE(nm)}">`;
  const ACC = 'image/*,video/mp4,video/quicktime,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx';
  /* ملفات المسؤول لكل عنصر: حالة كل ملف، مع استبداله أو حذفه بلمسة */
  const files = (x, sI, nm, S) => S.UA.length ? `<div class="fl">${S.UA.sort((a, b) => a.at - b.at).map(z => `<div class="fi${z.del ? ' fd' : ''}"><span class="fn">📎 ${evE(z.o || 'ملف مرفوع')}<small>${z.del ? '🗑 طلبتَ حذفه — يُحذف من ملف المدرسة قريباً' : z.a ? '✓ معتمد في ملف المدرسة' : z.pre ? '✓ مقبول — يُضاف إلى ملف المدرسة' : z.hold ? '⏳ قيد مراجعة المدرسة' : '⏳ يُفحص الآن'} · ${evE(hij(z.at))}</small></span>${z.del ? '' : `<span class="fa"><label class="fb">🔁 استبدال<input type="file" accept="${ACC}" data-k="${evE(x.k)}" data-s="${sI}" data-t="${evE(nm)}" data-rep="${evE(z.q)}"></label><button type="button" class="fb dl" data-del="${evE(z.q)}" data-nm="${evE(z.o || 'هذا الملف')}">🗑 حذف</button></span>`}</div>`).join('')}</div>` : '';
  const badge = S => S.ret ? `<div class="rt">↩️ أعادته المدرسة${S.ret.note ? ': ' + evE(S.ret.note) : ''}${S.ret.note ? '' : '<small>يُرجى رفع بديل مناسب</small>'}</div>` : '';
  const row = (x, z, i) => { const S = stOf(x.k, i), c = S.ok ? 'done' : S.n ? 'wait' : S.ret ? 'ret' : '';
    return `<div class="sb ${c}" data-sb="${evE(x.k)}_${i}"><span class="sm">${S.ok ? '✓' : S.n ? '⏳' : S.ret ? '↩' : (i + 1)}</span><span class="sx">${evE(z)}<em class="ss">${S.ok ? 'مقبول' : S.hold ? 'قيد مراجعة المدرسة' : S.n ? 'يُفحص الآن' : ''}</em></span><label class="sup">${fileIn(x, i, x.t + ' - ' + z)}<span>${S.n || S.ok ? '➕ إضافة' : S.ret ? '⬆️ رفع بديل' : '⬆️ رفع'}</span></label></div>${badge(S)}${files(x, i, x.t + ' - ' + z, S)}<div class="msg" data-m="${evE(x.k)}_${i}"></div>`; };
  const it = x => { const E = x.ex || [], SS = E.map((z, i) => stOf(x.k, i)), nS = SS.filter(S => S.n || S.ok).length, nA = SS.filter(S => S.ok).length, full = x.ok || (E.length && nA === E.length), X = stOf(x.k, -1);
    return `<section class="it${full ? ' ok' : ''}" id="s-${evE(x.k)}"><div class="h"><span class="s">${full ? '✓' : '○'}</span><div><b>${evE(x.t)}</b><small>${evE(x.ind)}${x.due ? ' · الموعد: ' + evE(x.due) : ''}${x.ok ? ' · متوفر لدى المدرسة' : ''}</small>${+x.min > 1 && x.n != null ? `<span class="nb${+x.n >= +x.min ? ' ok' : ''}"><i style="width:${Math.min(100, Math.round(+x.n / +x.min * 100))}%"></i><em>📎 ${+x.n} من ${+x.min} شواهد${+x.n >= +x.min ? ' ✓' : ' — ارفع ' + (+x.min - +x.n) + ' ' + (+x.min - +x.n === 1 ? 'شاهداً إضافياً' : (+x.min - +x.n === 2 ? 'شاهدين إضافيين' : 'شواهد إضافية'))}</em></span>` : ''}${x.st === 'part' ? `<em class="chp">◐ يحتاج شاهداً إضافياً${x.need ? ' — ' + evE(x.need) : ''}</em>` : x.st === 'fix' ? `<em class="chp fx">↩ مطلوب تعديل${x.fix ? ': ' + evE(x.fix) : ''}</em>` : ''}</div></div>${x.doc ? `<p class="doc">📁 السجل المرجعي: ${evE(x.doc)}</p>` : ''}
    ${E.length ? `<div class="sh">📋 عناصر هذا الشاهد — ارفع لكل عنصر ما يثبته (صورة أو أكثر، أو ملف):</div><div class="subs">${E.map((z, i) => row(x, z, i)).join('')}</div><div class="prg" data-p="${evE(x.k)}" data-n="${E.length}">${nS ? (nS === E.length ? '✅ أُرسلت شواهد جميع العناصر — شكراً لكم' : `العناصر المرسلة: ${nS} من ${E.length}`) + (nA ? ` · المقبول: ${nA}` : '') : ''}</div>` : ''}
    <details class="more"${E.length && !X.ret ? '' : ' open'}><summary>${E.length ? '➕ شاهد إضافي لا يندرج تحت العناصر السابقة' : '⬆️ رفع شواهد هذا البند'}${X.n ? ` (${X.ok ? '✓ معتمد' : '⏳ بانتظار الاعتماد'})` : ''}</summary>${badge(X)}${files(x, -1, x.t, X)}<input class="nt" data-n="${evE(x.k)}" placeholder="وصف مختصر للشاهد (اختياري) — مثال: فرضية الإخلاء الثانية"><label class="up">${fileIn(x, -1, x.t)}⬆️ رفع شاهد لهذا البند</label><div class="msg" data-m="${evE(x.k)}_-1"></div></details></section>`; };
  const SM = d.sum && typeof d.sum === 'object' ? d.sum : null, NEED = I.filter(x => ['miss', 'late', 'fix', 'part'].includes(x.st));
  const LEFT = I.reduce((a, x) => a + (x.n != null && +x.min > 0 ? Math.max(0, +x.min - +x.n) : 0), 0), dn = Math.max(0, Math.min(100, +(SM && SM.done) || 0)), LV = dn >= 100 ? ['🥇', 'مكلف متميز — أكملتَ كل شواهدك'] : dn >= 70 ? ['🥈', 'قريب من الاكتمال'] : dn >= 40 ? ['🥉', 'في منتصف الطريق'] : ['🌱', 'بداية الطريق'];
  const mine = SM ? `<section class="me"><h2>📊 لوحتك <span class="lv">${LV[0]} ${LV[1]}</span></h2>${LEFT ? `<p class="left">📎 بقي عليكم ${LEFT === 1 ? '<b>ملف واحد</b>' : LEFT === 2 ? '<b>ملفان</b>' : `<b>${LEFT}</b> ${LEFT <= 10 ? 'ملفات' : 'ملفاً'}`} لتكتمل شواهدكم — الشاهد الواحد يُعد ضعيفاً عند التقويم، والقوي يجمع التخطيط والتنفيذ والأثر.</p>` : ''}<div class="mek"><div><b>${Math.max(0, Math.min(100, +SM.have || 0))}%</b><small>المتوفر</small></div><div><b>${Math.max(0, Math.min(100, +SM.done || 0))}%</b><small>المكتمل</small></div><div><b>${NEED.length}</b><small>بانتظارك</small></div></div>${NEED.length ? `<p class="mes">ما بقي عليكم — المس أي بند للانتقال إليه:</p><ol class="mel">${NEED.map(x => `<li class="m-${evE(x.st)}"><a href="#s-${evE(x.k)}">${evE(x.t)}</a><small>${x.st === 'fix' ? '↩ مطلوب تعديل' + (x.fix ? ': ' + evE(x.fix) : '') : x.st === 'part' ? '◐ يحتاج شاهداً إضافياً' + (x.need ? ' — ' + evE(x.need) : '') : x.st === 'late' ? '🔴 متأخر — لم يُرسل بعد' : '⏳ لم يُرسل بعد'}${x.due && x.st !== 'part' && x.st !== 'fix' ? ' · الموعد: ' + evE(x.due) : ''}</small></li>`).join('')}</ol><small class="mez">حسب آخر تحديث من المدرسة — ما ترفعه الآن يظهر بعد مراجعته.</small>` : '<p class="meok">✅ أكملتم جميع شواهدكم — شكراً لكم</p>'}</section>` : '';
  const asg = d.asg ? `<section class="asg"><h2>📨 التكليف</h2><p>${evE(d.asg)}</p>${ak && ak.at ? `<div class="ackd">✅ تم الاطلاع على التكليف — ${evE(hij(ak.at))}</div>` : `<button type="button" id="ack">✅ اطلعت على التكليف</button><div class="ackd" id="ackd" hidden></div>`}</section>` : '';
  const HS = {}; H.forEach(z => { if (z.h) HS[z.h] = hij(z.at); });
  const nRet = I.reduce((a, x) => a + [...(x.ex || []).map((z, i) => i), -1].filter(i => stOf(x.k, i).ret).length, 0);
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>الشواهد المطلوبة — ${evE(d.who)}</title><style>${EV_CSS}</style></head><body><header><small>${evE(d.school || '')}</small><h1>الشواهد المطلوبة منكم</h1><p>${evE(d.who || '')}</p><div class="pr"><i id="pbar" style="width:${pct}%"></i></div><div class="st" id="pst" data-t="${tot}" data-s="${sent}" data-a="${appr}">العناصر المرسلة ${sent} من ${tot}${appr ? ` · المقبول ${appr}` : ''}</div></header><main>${mine}${asg}${nRet ? `<div class="rtb">↩️ أعادت المدرسة ${nRet === 1 ? 'عنصراً واحداً' : nRet === 2 ? 'عنصرين' : nRet + (nRet <= 10 ? ' عناصر' : ' عنصراً')} مع ملاحظات — تجدها بالأحمر تحت كل عنصر، يُرجى رفع بديل مناسب.</div>` : ''}<div class="intro"><b>طريقة الرفع</b><ol><li>لكل شاهد <b>عناصر محددة</b>، وكل عنصر شاهد مستقل يُرفع من زره.</li><li>ارفع لكل عنصر ما يثبته: <b>صورة أو عدة صور أو ملف</b>، ويمكنك اختيار عدة صور دفعة واحدة.</li><li>ارفع <b>جميع العناصر</b> ولا تكتفِ بواحد منها؛ فاكتمال العناصر هو ما يجعل الشاهد قوياً عند التقويم.</li><li>يُفحص كل ملف فور رفعه: فيظهر ✓ <b>مقبول</b>، أو ⏳ <b>قيد مراجعة المدرسة</b>، أو ↩️ <b>أُعيد</b> مع سبب الإعادة بالأحمر لترفع بديلاً.</li><li>صوّر بإضاءة جيدة وثبات؛ ينبّهك النظام إن بدت الصورة مظلمة أو غير واضحة.</li><li>رفعت ملفاً بالخطأ؟ تجد ملفاتك تحت كل عنصر، ومعها <b>🔁 استبدال</b> و<b>🗑 حذف</b>، وبعد كل رفع زر <b>↩️ تراجع</b>.</li></ol><small>تُضغط الصور الكبيرة تلقائياً، ويمكنك الإضافة في أي وقت.</small></div>${I.length ? I.map(it).join('') : '<p class="emp">لا توجد شواهد مطلوبة منكم حالياً — شكراً لكم.</p>'}</main><footer>هذا الرابط خاص بكم — يُرجى عدم مشاركته.</footer><script>(${evClient.toString()})(${JSON.stringify({ T: t, HS })});</script></body></html>`;
}
/* سكربت صفحة المسؤول (يعمل في متصفحه) */
function evClient(C) {
  var T = C.T, HS = C.HS, CH = 3 * 1024 * 1024;
  function $(q) { return document.querySelector(q); }
  function id() { return (Date.now().toString(36) + Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/g, '').slice(0, 20); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function fp(f) { try { var b = await f.arrayBuffer(), d = await crypto.subtle.digest('SHA-256', b); return Array.from(new Uint8Array(d)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('').slice(0, 40); } catch (e) { return ''; } }
  function loadImg(f) { return new Promise(function (res) { var u = URL.createObjectURL(f), im = new Image(); im.onload = function () { res({ im: im, u: u }); }; im.onerror = function () { URL.revokeObjectURL(u); res(null); }; im.src = u; }); }
  /* فحص جودة الصورة: الأبعاد، الإضاءة، التباين، الوضوح (تباين لابلاس) */
  async function qa(f) {
    if (!/^image\//i.test(f.type)) return '';
    var L = await loadImg(f); if (!L) return '';
    var w = L.im.naturalWidth, h = L.im.naturalHeight, sc = Math.min(1, 400 / Math.max(w, h)), cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc)), c = document.createElement('canvas'); c.width = cw; c.height = ch;
    var x = c.getContext('2d'); x.drawImage(L.im, 0, 0, cw, ch); URL.revokeObjectURL(L.u);
    var D = x.getImageData(0, 0, cw, ch).data, n = cw * ch, g = new Float32Array(n), sum = 0, sq = 0;
    for (var i = 0; i < n; i++) { var v = 0.299 * D[i * 4] + 0.587 * D[i * 4 + 1] + 0.114 * D[i * 4 + 2]; g[i] = v; sum += v; sq += v * v; }
    var mean = sum / n, sd = Math.sqrt(Math.max(0, sq / n - mean * mean)), ls = 0, l2 = 0, m = 0;
    for (var yy = 1; yy < ch - 1; yy++) for (var xx = 1; xx < cw - 1; xx++) { var k = yy * cw + xx, lp = 4 * g[k] - g[k - 1] - g[k + 1] - g[k - cw] - g[k + cw]; ls += lp; l2 += lp * lp; m++; }
    var lv = m ? l2 / m - (ls / m) * (ls / m) : 999, P = [];
    if (Math.min(w, h) < 480) P.push('صغيرة الأبعاد (' + w + '×' + h + ')');
    if (mean < 45) P.push('مظلمة');
    if (sd < 14) P.push('باهتة أو شبه فارغة');
    else if (lv < 30) P.push('غير واضحة أو مهزوزة');
    return P.join('، ');
  }
  function shrink(f) { return new Promise(function (res) { if (!/^image\/(jpeg|png|webp|heic|heif)/i.test(f.type) || f.size < 1500000) return res(f); loadImg(f).then(function (L) { if (!L) return res(f); var m = 2400, w = L.im.naturalWidth, h = L.im.naturalHeight, s = Math.min(1, m / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s); c.getContext('2d').drawImage(L.im, 0, 0, c.width, c.height); c.toBlob(function (b) { URL.revokeObjectURL(L.u); res(b && b.size < f.size ? new File([b], 'x.jpg', { type: 'image/jpeg' }) : f); }, 'image/jpeg', .85); }); }); }
  async function send(f, k, nm, h, S, orig, rep) { var q = id(), V = null, n = Math.max(1, Math.ceil(f.size / CH)); if (n > 9) throw new Error('413'); for (var i = 0; i < n; i++) { var ok = false; for (var a = 0; a < 3 && !ok; a++) { var r = null; try { r = await fetch('?evu=' + T + '&k=' + encodeURIComponent(k) + '&s=' + S + '&q=' + q + '&part=' + i + '&of=' + n, { method: 'POST', headers: { 'content-type': f.type || 'application/octet-stream', 'x-name': encodeURIComponent(nm), 'x-h': h || '', 'x-orig': encodeURIComponent(orig || ''), 'x-rep': (i === 0 && rep) || '' }, body: f.slice(i * CH, (i + 1) * CH) }); } catch (e) { } if (r && r.ok) { ok = true; if (i === n - 1) { try { V = (await r.json()).v || null; } catch (e) { } } } else if (r && r.status >= 400 && r.status < 500) throw new Error(String(r.status)); else await wait(1500); } if (!ok) throw new Error('net'); } return { q: q, v: V }; }
  /* إعادة تحميل الصفحة مع حفظ موضعك ورسالة تأكيد */
  function keep(msg) { try { sessionStorage.setItem('evy', String(scrollY)); sessionStorage.setItem('evm', msg || ''); } catch (e) { } location.reload(); }
  try { var y0 = sessionStorage.getItem('evy'), m0 = sessionStorage.getItem('evm'); if (y0) { sessionStorage.removeItem('evy'); sessionStorage.removeItem('evm'); setTimeout(function () { scrollTo(0, +y0); }, 30); if (m0) { var tb = document.createElement('div'); tb.className = 'toast'; tb.textContent = m0; document.body.appendChild(tb); setTimeout(function () { tb.remove(); }, 3500); } } } catch (e) { }
  async function del(qs) { var r = await fetch('?evdel=' + T + '&q=' + qs, { method: 'POST' }); if (!r.ok) throw new Error(String(r.status)); return (await r.json()).r || []; }
  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-del],[data-undo]'); if (!b) return;
    if (b.hasAttribute('data-del')) { if (!confirm('حذف «' + b.getAttribute('data-nm') + '»؟\n\nإن كان معتمداً يُحذف من ملف المدرسة أيضاً.')) return; b.disabled = true; b.textContent = '⏳'; try { var R = await del(b.getAttribute('data-del')); keep(R[0] === 'req' ? '🗑 طُلب حذف الملف — يُحذف من ملف المدرسة قريباً' : '🗑 حُذف الملف'); } catch (e) { b.disabled = false; b.textContent = '🗑 حذف'; alert('تعذّر الحذف — تحقق من الاتصال'); } return; }
    b.disabled = true; b.textContent = '⏳ جارٍ التراجع…'; try { await del(b.getAttribute('data-undo')); keep('↩️ تم التراجع عن الرفع'); } catch (e) { b.disabled = false; b.textContent = '↩️ تراجع عن هذا الرفع'; }
  });
  var B = $('#ack'); if (B) B.onclick = async function () { B.disabled = true; B.textContent = '⏳ …'; try { var r = await fetch('?eva=' + T, { method: 'POST' }); if (!r.ok) throw 0; B.remove(); var D = $('#ackd'); D.hidden = false; D.textContent = '✅ شكراً لكم — سُجّل اطلاعكم على التكليف'; } catch (e) { B.disabled = false; B.textContent = '✅ اطلعت على التكليف — تعذّر التسجيل، أعد المحاولة'; } };
  function bump(firstSend) { var P = $('#pst'); if (!P || !firstSend) return; var t = +P.dataset.t, s = Math.min(t, +P.dataset.s + 1), a = +P.dataset.a; P.dataset.s = s; P.textContent = 'العناصر المرسلة ' + s + ' من ' + t + (a ? ' · المقبول ' + a : ''); var b = $('#pbar'); if (b) b.style.width = (t ? Math.round(s / t * 100) : 0) + '%'; }
  document.addEventListener('change', async function (ev) {
    var el = ev.target; if (!el.matches || !el.matches('input[type=file][data-k]')) return;
    var rep = el.getAttribute('data-rep') || '', QS = [], VS = [], k = el.getAttribute('data-k'), sI = el.getAttribute('data-s') || '-1', t = el.getAttribute('data-t'), M = $('[data-m="' + k + '_' + sI + '"]') || $('[data-m="' + k + '_-1"]'), N = sI === '-1' ? $('[data-n="' + k + '"]') : null, nt = N ? N.value.trim() : '', fs = [].slice.call(el.files), done = 0, err = '', dup = 0, skip = 0;
    if (!fs.length) return; el.disabled = true; M.className = 'msg';
    for (var i = 0; i < fs.length; i++) {
      var h = await fp(fs[i]);
      if (h && HS[h]) { if (!confirm('⚠️ الملف «' + fs[i].name + '» أُرسل من قبل' + (HS[h] === 1 ? '' : ' بتاريخ ' + HS[h]) + '.\nمن الأفضل عدم إرسال نفس الملف مرة أخرى.\n\nهل تريد إرساله رغم ذلك؟')) { dup++; continue; } }
      M.textContent = '🔎 فحص جودة الصورة ' + (i + 1) + ' من ' + fs.length + '…';
      var w = await qa(fs[i]); if (w && !confirm('⚠️ الصورة «' + fs[i].name + '» تبدو: ' + w + '.\nيُفضّل إعادة التصوير بإضاءة جيدة وثبات ومن مسافة مناسبة؛ فالشاهد غير الواضح قد يُعاد.\n\nهل تريد إرسالها رغم ذلك؟')) { skip++; continue; }
      M.textContent = '⏳ جارٍ رفع ' + (i + 1) + ' من ' + fs.length + '…';
      try { var f = await shrink(fs[i]), ext = f.type === 'image/jpeg' && f.name === 'x.jpg' ? 'jpg' : ((fs[i].name.split('.').pop() || 'bin').toLowerCase()), nm = (t + (nt ? ' - ' + nt : '') + (fs.length > 1 ? ' ' + (i + 1) : '')).replace(/[\\/:*?"<>|]/g, ' ').slice(0, 120) + '.' + ext; var SR = await send(f, k, nm, h, sI, fs[i].name, rep); QS.push(SR.q); VS.push(SR.v); rep = ''; done++; if (h) HS[h] = 1; } catch (e) { err = e.message; }
    }
    el.disabled = false; el.value = '';
    var extra = (err ? ' (تعذّر بعضها)' : '') + (dup ? ' · تُرك ' + dup + ' مكرر' : '') + (skip ? ' · تُرك ' + skip + ' لإعادة التصوير' : '');
    if (done) {
      var RT = VS.filter(function (v) { return v && v.sv === 'ret'; });
      if (RT.length) return keep('↩️ ' + (RT.length === 1 ? 'أُعيد ملف' : 'أُعيدت ' + RT.length + ' ملفات') + ': ' + RT[0].why + ' — ارفع بديلاً مناسباً');
      if (el.getAttribute('data-rep')) return keep('✅ استُبدل الملف بنجاح');
      var HD = VS.some(function (v) { return v && v.sv === 'hold'; }), OKV = VS.length && VS.every(function (v) { return v && v.sv === 'ok'; });
      M.textContent = '✅ وصل ' + (done === 1 ? 'شاهد واحد' : done === 2 ? 'شاهدان' : done + ' شواهد') + ' إلى المدرسة — ' + (OKV ? 'وقُبل بعد الفحص' : HD ? 'وهو قيد مراجعة المدرسة' + (VS[0] && VS[0].why ? ' (' + VS[0].why + ')' : '') : 'ويُفحص الآن') + extra; M.className = 'msg ok';
      var U = document.createElement('button'); U.type = 'button'; U.className = 'undo'; U.setAttribute('data-undo', QS.join(',')); U.textContent = '↩️ تراجع عن هذا الرفع'; M.appendChild(U); el.closest('.it').classList.add('sent'); if (N) N.value = '';
      var R = $('[data-sb="' + k + '_' + sI + '"]'), first = false;
      if (R && !R.classList.contains('done') && !R.classList.contains('wait')) { first = true; R.classList.remove('ret'); R.classList.add(OKV ? 'done' : 'wait'); R.querySelector('.sm').textContent = OKV ? '✓' : '⏳'; R.querySelector('.ss').textContent = OKV ? 'مقبول' : HD ? 'قيد مراجعة المدرسة' : 'يُفحص الآن'; R.querySelector('.sup span').textContent = '➕ إضافة'; var rt = R.nextElementSibling; if (rt && rt.classList.contains('rt')) rt.remove(); }
      if (R) { var A = R.parentNode.querySelectorAll('.sb'), D = R.parentNode.querySelectorAll('.sb.done,.sb.wait').length, P = $('[data-p="' + k + '"]'); if (P) P.textContent = D === A.length ? '✅ أُرسلت شواهد جميع العناصر — شكراً لكم' : 'العناصر المرسلة: ' + D + ' من ' + A.length; }
      bump(first);
    } else if ((dup || skip) && !err) M.textContent = 'ℹ️ لم يُرسل شيء' + extra;
    else M.textContent = err === '413' ? '⛔ الملف أكبر من المسموح (25 ميجابايت)' : err === '415' ? '⛔ نوع الملف غير مقبول — ارفع صورة أو PDF أو ملف أوفيس' : err === '429' ? '⛔ وصلت حد الرفع المؤقت — أعد المحاولة لاحقاً' : err === '404' ? '⛔ أُلغي هذا الرابط — تواصل مع إدارة المدرسة' : '⚠️ تعذّر الرفع — تحقق من الاتصال وأعد المحاولة';
  });
}

export default async (req, context) => {
  const store = getStore({ name: 'balat-exams-sync', consistency: 'strong' });
  return handle(req, context.ip, store, { SYNC_SALT: Netlify.env.get('SYNC_SALT'), SYNC_HASH: Netlify.env.get('SYNC_HASH'), IPF_SEED_KEY: Netlify.env.get('IPF_SEED_KEY') });
};
export const config = { path: '/api/sync' };

/* 🔗 رابط المشرف لخطة التحسين: صفحة للقراءة فقط، بصياغة إيجابية — تُبنى من فهرس تنشره الاستمارة بالرمز */
export function planPage(d, e) {
  const css = `*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#f1f5f9;color:#0f172a}
header{background:linear-gradient(135deg,#0f3d4c,#0f766e);color:#fff;padding:26px 18px 30px;text-align:center}header small{opacity:.9;font-weight:700}header h1{margin:6px 0 4px;font-size:23px}header p{margin:0;opacity:.92}
main{max-width:980px;margin:-18px auto 30px;padding:0 12px}.card{background:#fff;border-radius:18px;padding:16px;box-shadow:0 8px 24px -16px #0f3d4c;margin-bottom:14px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px}.tile{background:#f0fdfa;border-radius:14px;padding:12px;text-align:center}.tile b{display:block;font-size:26px;color:#0f766e}.tile span{font-size:13px;font-weight:700;color:#334155}
h2{font-size:17px;margin:0 0 10px;color:#0f3d4c}.dom{font-weight:800;color:#0f766e;margin:14px 0 6px;font-size:14.5px}
.pr{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid #eef2f7}.pr:first-of-type{border-top:0}.pr p{flex:1;margin:0;font-weight:700;font-size:14.5px}.pr p small{display:block;color:#64748b;font-weight:600;font-size:12.5px;margin-top:2px}
.st{font-size:12.5px;font-weight:800;padding:4px 10px;border-radius:999px;white-space:nowrap}.ok{background:#dcfce7;color:#166534}.run{background:#e0f2fe;color:#075985}.soon,.sch{background:#f1f5f9;color:#475569}
.imp{font-size:12.5px;font-weight:800;color:#0f766e;background:#f0fdfa;border-radius:8px;padding:2px 8px;margin-inline-start:6px}
.rc{padding:10px 0;border-top:1px solid #eef2f7}.rc:first-of-type{border-top:0}.rc b{font-size:14.5px}.rc p{margin:4px 0 0;color:#334155;font-size:13.5px}.rc em{white-space:nowrap;font-style:normal;font-size:12px;font-weight:800;margin-inline-start:6px}
.ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}.ph a{display:block;border-radius:12px;overflow:hidden;background:#e2e8f0;aspect-ratio:4/3}.ph img{width:100%;height:100%;object-fit:cover}
footer{text-align:center;color:#64748b;font-size:12px;padding:0 12px 26px}`;
  if (!d || d.off) return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>متابعة خطة التحسين</title><style>${css}</style></head><body><header><h1>متابعة خطة التحسين</h1><p>هذا الرابط غير متاح حالياً</p></header></body></html>`;
  const nW = (n, F) => { n = +n || 0; const r = n % 100; return n === 1 ? F[0] : n === 2 ? F[1] : r >= 3 && r <= 10 ? `${n} ${F[2]}` : `${n} ${F[3]}`; };
  const at = (() => { try { return new Date(+d.at).toLocaleString('ar-SA-u-ca-islamic-umalqura-nu-latn', { timeZone: 'Asia/Riyadh', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' }); } catch (x) { return ''; } })();
  const STL = { ok: '✅ منجز', run: '⏳ قيد التنفيذ', soon: '🕓 لم يحن موعده', sch: '🗓️ مجدول' };
  const pr = Array.isArray(d.pr) ? d.pr.slice(0, 80) : [], doms = [...new Set(pr.map(p => p.d || ''))];
  const prH = doms.map(dm => `<div class="dom">${e(dm || 'برامج الخطة')}</div>` + pr.filter(p => (p.d || '') === dm).map(p => `<div class="pr"><p>${e(p.n)}<small>${p.wk ? 'نُفّذ في ' + nW(p.wk, ['أسبوع واحد', 'أسبوعين', 'أسابيع', 'أسبوعاً']) : ''}${p.ev ? ' · ' + nW(p.ev, ['شاهد واحد', 'شاهدان', 'شواهد', 'شاهداً']) : ''}${p.imp ? `<span class="imp">الأثر: ${e(p.imp)}</span>` : ''}</small></p><span class="st ${/^(ok|run|soon|sch)$/.test(p.st) ? p.st : 'sch'}">${STL[p.st] || STL.sch}</span></div>`).join('')).join('');
  const rec = Array.isArray(d.rec) ? d.rec.slice(0, 60) : [];
  const recH = rec.map(r => `<div class="rc"><b>${e(r.t)}</b><em style="color:${r.d ? '#166534' : '#075985'}">${r.d ? '✓ تمت المعالجة' : '⏳ قيد المعالجة'}</em>${r.dt ? `<small style="color:#64748b;margin-inline-start:6px">${e(r.dt)}</small>` : ''}${r.res ? `<p>${e(r.res)}</p>` : ''}</div>`).join('');
  const ph = Array.isArray(d.ph) ? d.ph.slice(0, 16) : [], s = d.sum || {};
  const pk = d.pack && d.pack.at ? (() => { try { return new Date(+d.pack.at).toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-latn', { timeZone: 'Asia/Riyadh', day: 'numeric', month: 'long', year: 'numeric' }); } catch (x) { return ''; } })() : '';
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>متابعة خطة التحسين — ${e(d.school || '')}</title><style>${css}</style></head><body>
<header><small>${e(d.school || '')}</small><h1>متابعة تنفيذ خطة التحسين المدرسية</h1><p>${e(d.term || '')}${d.week ? ' — الأسبوع ' + e(d.week) : ''}</p></header><main>
<div class="card"><div class="tiles"><div class="tile"><b>${+s.p || 0}</b><span>برامج الخطة</span></div>${+s.ex ? `<div class="tile"><b>${+s.ex}</b><span>برامج منفذة</span></div>` : ''}${+s.ev ? `<div class="tile"><b>${+s.ev}</b><span>برامج موثقة بالشواهد</span></div>` : ''}${s.rn ? `<div class="tile"><b>${+s.rc || 0}/${+s.rn || 0}</b><span>توصيات عولجت</span></div>` : ''}</div></div>
${pr.length ? `<div class="card"><h2>📋 برامج الخطة وسير تنفيذها</h2>${prH}</div>` : ''}
${ph.length ? `<div class="card"><h2>📷 من شواهد التنفيذ</h2><div class="ph">${ph.map(p => `<a href="?pf=${e(p.id)}" target="_blank" rel="noopener"><img src="?pf=${e(p.id)}" loading="lazy" alt="${e(p.t || '')}"></a>`).join('')}</div></div>` : ''}
${rec.length ? `<div class="card"><h2>🔁 توصيات المشرف وما تم حيالها</h2>${recH}</div>` : ''}
</main><footer>${d.principal ? 'مدير المدرسة: ' + e(d.principal) + ' · ' : ''}آخر تحديث: ${e(at)}${pk ? ' · آخر حزمة اعتماد: ' + e(pk) : ''}</footer></body></html>`;
}
