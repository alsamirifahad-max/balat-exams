// 🤖 الفحص الذكي على الخادم لشواهد المسؤولين: يعمل لحظة اكتمال الرفع، ويُكمل كل بضع دقائق — والموقع مغلق
// سلامة الملف من توقيعه الداخلي، والتكرار بمحتواه، وجودة الصورة (إضاءة، تباين، وضوح، أبعاد)
import { createHash } from 'node:crypto';
import jpeg from 'jpeg-js';
import { PNG } from 'pngjs';

const hex = (b, n) => Buffer.from(b.subarray(0, n)).toString('hex');

/* سلامة الملف: نوعه الحقيقي من بنيته الداخلية لا من اسمه */
export function evIntegrity(buf, type, name) {
  const ext = String(name || '').split('.').pop().toLowerCase(), h = hex(buf, 8), tail = Buffer.from(buf.subarray(Math.max(0, buf.length - 1024))).toString('latin1');
  if (!buf.length) return 'الملف فارغ';
  if (/pdf/.test(type) || ext === 'pdf') { if (!h.startsWith('25504446')) return 'ملف PDF تالف'; if (!/%%EOF/.test(tail)) return 'ملف PDF ناقص — لم يكتمل رفعه أو حفظه'; return ''; }
  if (/^(docx|xlsx|pptx)$/.test(ext) || /openxmlformats/.test(type)) return h.startsWith('504b') ? '' : 'ملف أوفيس تالف';
  if (/^(doc|xls|ppt)$/.test(ext) || /msword|ms-excel|ms-powerpoint/.test(type)) return h.startsWith('d0cf11e0') ? '' : 'ملف أوفيس تالف';
  if (/jpe?g/.test(type) || /^jpe?g$/.test(ext)) { if (!h.startsWith('ffd8')) return 'الصورة تالفة'; return buf.subarray(Math.max(0, buf.length - 4096)).includes(Buffer.from([0xff, 0xd9])) ? '' : 'الصورة ناقصة — لم يكتمل رفعها'; }
  if (/png/.test(type) || ext === 'png') { if (!h.startsWith('89504e47')) return 'الصورة تالفة'; return tail.includes('IEND') ? '' : 'الصورة ناقصة — لم يكتمل رفعها'; }
  return '';
}

/* جودة الصورة: نفس مقاييس صفحة المسؤول وجهاز المدرسة */
export function evImgQA(buf, type) {
  let w, h, data;
  try {
    if (/png/.test(type) || hex(buf, 4) === '89504e47') { const p = PNG.sync.read(Buffer.from(buf)); w = p.width; h = p.height; data = p.data; }
    else if (hex(buf, 2) === 'ffd8') { const j = jpeg.decode(Buffer.from(buf), { useTArray: true, maxMemoryUsageInMB: 700, maxResolutionInMP: 120, tolerantDecoding: true }); w = j.width; h = j.height; data = j.data; }
    else return null;
  } catch (e) { return { bad: 'الصورة تالفة أو لا تُفتح' }; }
  if (!w || !h) return { bad: 'الصورة تالفة أو لا تُفتح' };
  /* تصغير بأخذ عينات منتظمة إلى نحو 400 بكسل للضلع الأطول */
  const sc = Math.min(1, 400 / Math.max(w, h)), cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc)), g = new Float32Array(cw * ch);
  let sum = 0, sq = 0;
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
    const sx = Math.min(w - 1, Math.floor(x / sc)), sy = Math.min(h - 1, Math.floor(y / sc)), i = (sy * w + sx) * 4, v = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    g[y * cw + x] = v; sum += v; sq += v * v;
  }
  const n = cw * ch, mean = sum / n, sd = Math.sqrt(Math.max(0, sq / n - mean * mean));
  let ls = 0, l2 = 0, m = 0;
  for (let y = 1; y < ch - 1; y++) for (let x = 1; x < cw - 1; x++) { const k = y * cw + x, lp = 4 * g[k] - g[k - 1] - g[k + 1] - g[k - cw] - g[k + cw]; ls += lp; l2 += lp * lp; m++; }
  const lv = m ? l2 / m - (ls / m) ** 2 : 999, W = [];
  if (sd < 6) return { bad: 'الصورة فارغة أو بلون واحد' };
  if (Math.min(w, h) < 480) W.push('الصورة صغيرة الأبعاد'); if (mean < 45) W.push('الصورة مظلمة'); if (sd < 14) W.push('الصورة باهتة'); else if (lv < 30) W.push('الصورة غير واضحة أو مهزوزة');
  return { warn: W, w, h };
}

/* حذف أجزاء شاهد وبياناته من صندوق الانتظار */
export const evDropFn = store => async (t, q) => { const { blobs } = await store.list({ prefix: 'evc/' + t + '/' + q + '/' }); for (const x of blobs) await store.delete(x.key); await store.delete('evm/' + t + '/' + q); };

/* الحكم على شاهد واحد اكتمل رفعه — يُحفظ الحكم في بياناته (sv) فلا يُفحص مرتين */
export async function evJudge(store, t, q, evDrop, now = Date.now()) {
  const mk = 'evm/' + t + '/' + q, m = await store.get(mk, { type: 'json' }); if (!m || !m.done || m.sv) return m ? { sv: m.sv, why: m.why || '' } : null;
  const d = await store.get('evt/' + t, { type: 'json' }); if (!d) return null;
  const cfg = d.cfg || { rev: 2, autoRet: 1 };
  if (cfg.rev === 0) { m.sv = 'ok'; m.why = ''; await store.setJSON(mk, m); return { sv: 'ok', why: '' }; }
  const parts = []; for (let i = 0; i < m.n; i++) { const b = await store.get('evc/' + t + '/' + q + '/' + i, { type: 'arrayBuffer' }); if (!b) return null; parts.push(new Uint8Array(b)); }
  const buf = Buffer.concat(parts.map(p => Buffer.from(p))), sh = createHash('sha256').update(buf).digest('hex').slice(0, 40);
  let bad = evIntegrity(buf, m.type || '', m.name || ''), why = [];
  if (!bad) { const dup = await store.get('evsh/' + sh, { type: 'json' }); if (dup && !(dup.t === t && dup.q === q)) bad = 'مكرر — سبق اعتماد الملف نفسه'; }
  if (!bad) { const L = (await store.get('evh/' + t, { type: 'json' })) || []; if (L.some(z => z.q !== q && z.sh === sh && !z.del)) bad = 'مكرر — أرسلت الملف نفسه من قبل'; }
  if (!bad && /^image\//.test(m.type || '')) { const Q = evImgQA(buf, m.type); if (Q && Q.bad) bad = Q.bad; else if (Q) why.push(...Q.warn); }
  const L = (await store.get('evh/' + t, { type: 'json' })) || [], e = L.find(z => z.q === q);
  if (bad && cfg.rev === 2 && cfg.autoRet) {
    const R = (await store.get('evr/' + t, { type: 'json' })) || []; R.push({ k: m.k, s: m.s == null ? -1 : m.s, name: m.name, note: bad + ' — يُرجى رفع بديل مناسب', at: now, auto: 1 }); await store.setJSON('evr/' + t, R.slice(-300));
    await store.setJSON('evh/' + t, L.filter(z => z.q !== q));
    const G = (await store.get('evlog/' + t, { type: 'json' })) || []; G.unshift({ at: now, k: m.k, s: m.s, name: m.name, act: 'ret', why: bad }); await store.setJSON('evlog/' + t, G.slice(0, 200));
    await evDrop(t, q); return { sv: 'ret', why: bad };
  }
  if (bad) why.unshift(bad);
  m.sv = why.length ? 'hold' : 'ok'; m.why = why.join('، '); m.sh = sh; await store.setJSON(mk, m);
  if (e) { e.sh = sh; if (m.sv === 'ok') e.pre = 1; else e.hold = 1; await store.setJSON('evh/' + t, L); }
  return { sv: m.sv, why: m.why };
}

/* جولة دورية احتياطية (كل ساعة): تقرأ فقط علامات «لم يُفحص بعد» — فإن لم توجد تنتهي فوراً بأقل استهلاك */
export async function evSweep(store, evDrop, budgetMs = 20000) {
  const t0 = Date.now(), { blobs } = await store.list({ prefix: 'evpend/' }); let n = 0;
  for (const x of blobs) {
    if (Date.now() - t0 > budgetMs) break;
    const [, t, q] = x.key.split('/'); if (!t || !q) { await store.delete(x.key); continue; }
    try { const r = await evJudge(store, t, q, evDrop); const m = await store.get('evm/' + t + '/' + q, { type: 'json' }); if (r || !m || m.sv) { await store.delete(x.key); n++; } } catch (e) { }
  }
  return n;
}
