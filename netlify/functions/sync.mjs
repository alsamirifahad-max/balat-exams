// مزامنة أقسام النظام (الإسناد / الاختبارات) بين الأجهزة — محمية بالرمز ومحدودة المحاولات
import { getStore } from '@netlify/blobs';
import { createHash, createDecipheriv } from 'node:crypto';
import { gunzipSync, gzipSync } from 'node:zlib';
import { SEED } from '../lib/ipf_seed.mjs';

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
    const html = !d ? '<p class="emp">لا توجد شواهد منشورة بعد.</p>' : `<header style="--c:${e(d.c || '#0f766e')}"><small>${e(d.school || '')}</small><h1>${e(d.t || 'شواهد التنفيذ')}</h1><p>${e(d.sub || '')}</p></header><main>${(d.items || []).map(x => `<a class="it" href="?pf=${e(x.id)}" target="_blank" rel="noopener"><span class="ic">${ic(x.type || '')}</span><span class="tx"><b>${e(x.name)}</b>${x.p ? `<small>${e(x.p)}</small>` : ''}</span><span class="go">فتح ←</span></a>`).join('') || '<p class="emp">لا توجد شواهد منشورة بعد.</p>'}</main><footer>${e(d.foot || '')}</footer>`;
    return new Response(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${e(d && d.t || 'شواهد التنفيذ')}</title><style>body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#f1f5f9;color:#0f172a}header{background:linear-gradient(135deg,var(--c),#0b3b5c);color:#fff;padding:28px 18px 34px;border-radius:0 0 26px 26px}header small{opacity:.85}header h1{margin:6px 0 4px;font-size:1.5rem}header p{margin:0;opacity:.9}main{max-width:720px;margin:-18px auto 0;padding:0 14px 30px;display:grid;gap:10px}.it{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:14px;text-decoration:none;color:inherit;box-shadow:0 6px 18px -10px rgba(15,23,42,.35)}.ic{font-size:28px}.tx{flex:1;display:flex;flex-direction:column}.tx small{color:#64748b;margin-top:2px}.go{color:#0f766e;font-weight:700;white-space:nowrap}.emp{background:#fff;border-radius:16px;padding:24px;text-align:center;color:#64748b}footer{text-align:center;color:#94a3b8;font-size:.8rem;padding-bottom:24px}</style></head><body>${html}</body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', 'x-robots-tag': 'noindex' } });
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
    if (url.searchParams.has('pfidx')) { const d = await req.json().catch(() => null); if (!d) return json({ error: 'body' }, 400); const raw = JSON.stringify(d); if (raw.length > 200000) return json({ error: 'size' }, 413); await store.setJSON('pfi/' + id, d); return json({ ok: true }); }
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

export default async (req, context) => {
  const store = getStore({ name: 'balat-exams-sync', consistency: 'strong' });
  return handle(req, context.ip, store, { SYNC_SALT: Netlify.env.get('SYNC_SALT'), SYNC_HASH: Netlify.env.get('SYNC_HASH'), IPF_SEED_KEY: Netlify.env.get('IPF_SEED_KEY') });
};
export const config = { path: '/api/sync' };
