/* ===================== أدوات عامة ===================== */
const CODE_HASH = '336938924d45a1c0ef5cd782a3662efa90c60c5f02ef6a27f2fcbb66cec5b1ee';
/* ملفان مستقلان بنفس الأقسام والعناصر: الثانوية (الصباحي) وتعليم الكبار (المسائي) — لكل منهما بياناته ومزامنته */
const BASE_KEY = 'balat-exams-v1';
const PROFILE = (() => { try { const q = new URLSearchParams(location.search).get('p'); if (q === 'adult' || q === 'main') localStorage.setItem(BASE_KEY + '-profile', q); return localStorage.getItem(BASE_KEY + '-profile') === 'adult' ? 'adult' : 'main'; } catch (e) { return 'main'; } })();
const IS_ADULT = PROFILE === 'adult';
/* مجمع التعليم المستمر: ملف واحد لكل المراحل — الصفوف 1–3 ثانوي، 4–6 متوسط، 7–9 ابتدائي (ترتيب العرض: ابتدائي ثم متوسط ثم ثانوي) */
const EDU_STAGES = { b: { n: 'الابتدائية', a: 'ابتدائي', k: 'ب', base: 6, c: '#0d9488' }, m: { n: 'المتوسطة', a: 'متوسط', k: 'م', base: 3, c: '#2563eb' }, s: { n: 'الثانوية', a: 'ثانوي', k: 'ث', base: 0, c: '#b45309' } };
const STG_ORDER = IS_ADULT ? ['b', 'm', 's'] : ['s'];
const LS_KEY = IS_ADULT ? BASE_KEY + '-adult' : BASE_KEY;
function DEF_NOW() { return IS_ADULT ? adultDef() : DEFAULT_STATE; }
/* شريط المدرسة الحالية: ثابت في أعلى الشاشة بلون مميز، وتنبيه سريع عند الدخول — لا لبس بين بلاط الشهداء وأبي محجن */
function schoolBanner() {
  let b = document.getElementById('schBar'); if (!b) { b = document.createElement('div'); b.id = 'schBar'; b.setAttribute('role', 'status'); document.body.prepend(b); }
  const nm = IS_ADULT ? 'مجمع أبي محجن للتعليم المستمر' : 'ثانوية بلاط الشهداء';
  b.className = 'schbar ' + (IS_ADULT ? 'a' : 'm'); b.innerHTML = `<span>${IS_ADULT ? '🌙' : '🏫'} تعمل الآن على: <b>${nm}</b></span>`;
  try { const k = 'balat-sch-seen-' + PROFILE; if (sessionStorage.getItem(k) !== '1') { sessionStorage.setItem(k, '1'); const f = document.createElement('div'); f.className = 'schflash ' + (IS_ADULT ? 'a' : 'm'); f.innerHTML = `<small>أنت الآن في</small><b>${IS_ADULT ? '🌙' : '🏫'} ${nm}</b>`; document.body.appendChild(f); setTimeout(() => f.classList.add('out'), 1600); setTimeout(() => f.remove(), 2200); } } catch (e) { }
}
function schName() { return IS_ADULT ? 'أبي محجن' : 'بلاط الشهداء'; }
function switchProfile(p) { try { localStorage.setItem(BASE_KEY + '-profile', p); } catch (e) { } location.href = location.pathname + '?p=' + p; }
const G = STG_ORDER.flatMap(s => [1, 2, 3].map(n => EDU_STAGES[s].base + n));
function gi(g) { const i = G.indexOf(+g); return i < 0 ? 99 : i; }
function G9o(v) { const o = {}; G.forEach(g => o[g] = v); return o; }
function gStage(g) { return +g > 6 ? 'b' : +g > 3 ? 'm' : 's'; }
function gNo(g) { return ((+g - 1) % 3) + 1; }
function stageG(s) { return [1, 2, 3].map(n => EDU_STAGES[s].base + n); }
const GORD_ = { 1: 'الأول', 2: 'الثاني', 3: 'الثالث' }, GS_ = { 1: 'أول', 2: 'ثاني', 3: 'ثالث' };
const GNAME = {}, GSHORT = {}, GLONG = {}, GCOL = {};
G.forEach(g => { const s = EDU_STAGES[gStage(g)]; GNAME[g] = 'الصف ' + GORD_[gNo(g)] + ' ' + s.a; GSHORT[g] = IS_ADULT ? GS_[gNo(g)] + ' ' + s.a : GS_[gNo(g)]; GLONG[g] = GS_[gNo(g)] + ' ' + s.a; GCOL[g] = ['#e2efda', '#fff2cc', '#fce4d6'][gNo(g) - 1]; });
const HCOL = '#d9e2f3', LCOL = '#eef1f5', EMPTY = '#b4c6e7';
const DAYS_AR = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
/* تصحيح الحروف: «ى» في وسط الكلمة تُكتب «ي» (تظهر بلا نقاط)، والياء والكاف الفارسيتان تُوحَّدان */
const fixAr = v => String(v).replace(/\u0649(?=[\u0620-\u064A\u066E-\u06D3])/g, 'ي').replace(/\u06CC/g, 'ي').replace(/\u06A9/g, 'ك').replace(/\u06C1/g, 'ه').replace(/([0-9٠-٩])[ \u00A0]*ه(?:ـ+)?(?![\u0621-\u064A])/g, '$1\u00A0هـ');
const esc = v => fixAr(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const toWestern = s => String(s == null ? '' : s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));

let S; // الحالة
function load() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch (e) { saved = null; }
  const DEF = IS_ADULT ? adultDef() : DEFAULT_STATE;
  S = saved && saved.v ? deepMerge(clone(DEF), saved) : clone(DEF);
  if (IS_ADULT) adultMigrate();
  normState(); DH = null; stampDaily();
}
function normState() {
  if (S.s.gsub && /حاسب و هندسة/.test(S.s.gsub[3] || '')) S.s.gsub[3] = '';
  if (IS_ADULT && S.s.school === 'مدرسة بلاط الشهداء الثانوية للتعليم المستمر') S.s.school = 'مجمع أبي محجن للتعليم المستمر';
  if (IS_ADULT && !S.s.eduDep && !S.s.offSet) { S.s.eduDep = 'سلطان بن عبدالمنعم السلمي'; S.s.offSet = 1; }
  Object.keys(S.s).forEach(k => { if (typeof S.s[k] === 'string' && /دارس/.test(S.s[k])) S.s[k] = S.s[k].replace(/الدارسين|الدارسون/g, 'الطلاب').replace(/الدارسة/g, 'الطالبة').replace(/الدارس/g, 'الطالب').replace(/دارسين/g, 'طلاب').replace(/دارس/g, 'طالب'); }); /* «الطلاب» بدل «الدارسين» */
  S.days.forEach(fixDay);
  if (!S.m2) { if (S.s.footColor === 'green') S.s.footColor = 'doc'; S.m2 = true; }
  S.guide = S.guide || []; S.uploads = S.uploads || {}; S.obsN = S.obsN || {};
  if (!S.s.semV1) { S.s.sem = 'الأول'; S.s.semV1 = true; } /* الفصل الدراسي الأول */
  if (S.s.gs && !S.s.gs.sepV1) { S.s.gs.include = false; S.s.gs.sepV1 = true; } /* البيان مستقل عن خطاب التكليف */
  if (!S.taMeta && typeof SET_DEF !== 'undefined') S.taMeta = { n: SET_DEF[ACTIVE].n, d: SET_DEF[ACTIVE].d };
  (S.ta || []).forEach(x => x.sub = spaceNum(x.sub));
  Object.keys(S.obs || {}).forEach(k => { if (!Array.isArray(S.obs[k])) S.obs[k] = S.obs[k] ? [S.obs[k]] : []; });
  if (!IS_ADULT && !S.s.obsPermV1) { S.s.obsPermV1 = 1; S.s.obsPerm = (S.s.obsPerm || []).concat(['تركي بن زهير العمري', 'رائد بن عبدالله المبارك', 'باسل بن رجب الزهراني', 'عبدالله بن أحمد الزهراني', 'رامي بن جمعان الزهراني']); }
  obsPermMerge();
}
/* ملاحظون دائمون: يبقون في قائمة المعلمين (فيدخلون التوزيع والاحتياط) حتى لو استُبدل ملف المعلمين */
function obsPermMerge() {
  const L = (S.s && S.s.obsPerm || []).filter(Boolean); if (!L.length || !Array.isArray(S.teachers)) return 0;
  let n = 0; L.forEach(x => { if (!S.teachers.some(y => normName(y) === normName(x))) { S.teachers.push(x); n++; } });
  if (n) S.teachers = arSort(S.teachers); return n;
}
function deepMerge(base, over) {
  for (const k in over) {
    if (over[k] && typeof over[k] === 'object' && !Array.isArray(over[k]) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) deepMerge(base[k], over[k]);
    else base[k] = over[k];
  }
  return base;
}
let saveT;
/* ===== دمج ذكي لقسم «الانتظار والمناوبة» بين الأجهزة =====
   كل يوم (انتظار/مناوبة) وكل إعداد يحمل وقت آخر تعديل؛ عند تعديل جهازين في الوقت نفسه
   يُؤخذ الأحدث لكل يوم على حدة بدل استبدال القسم كاملاً — فلا يمحو عمل الوكيل عمل المدير والعكس. */
let DH = null;
function dailyKeys(d) { const o = {}; if (!d) return o; Object.keys(d).forEach(k => { if (k === '_ts') return; if ((k === 'wait' || k === 'duty' || k === 'cfg') && d[k] && typeof d[k] === 'object' && !Array.isArray(d[k])) Object.keys(d[k]).forEach(i => o[k[0] + ':' + i] = d[k][i]); else o['k:' + k] = d[k]; }); return o; }
function stampDaily() { const d = S && S.daily; if (!d) { DH = DH || {}; return; } const ks = dailyKeys(d), now = Date.now(); if (!d._ts) d._ts = {};
  if (!DH) { DH = {}; Object.keys(ks).forEach(k => DH[k] = hashStr(JSON.stringify(ks[k]))); return; }
  const all = new Set([...Object.keys(ks), ...Object.keys(DH)]); all.forEach(k => { const h = ks[k] === undefined ? '-' : hashStr(JSON.stringify(ks[k])); if (DH[k] !== h) { d._ts[k] = now; DH[k] = h; } }); }
function mergeDaily(loc, rem) {
  const L = loc || {}, R = rem || {}, lt = L._ts || {}, rt = R._ts || {}, out = clone(R); out._ts = Object.assign({}, rt);
  const lk = dailyKeys(L), rk = dailyKeys(R); let n = 0;
  new Set([...Object.keys(lk), ...Object.keys(lt)]).forEach(k => { if ((lt[k] || 0) <= (rt[k] || 0)) return; n++; out._ts[k] = lt[k]; const v = lk[k], [t, ...rest] = k.split(':'), key = rest.join(':');
    if (t === 'k') { if (v === undefined) delete out[key]; else out[key] = clone(v); }
    else { const box = t === 'w' ? 'wait' : t === 'c' ? 'cfg' : 'duty'; out[box] = out[box] || {}; if (v === undefined) delete out[box][key]; else out[box][key] = clone(v); } });
  return { data: out, n };
}
/* توحيد مراحل المجمع في ملف واحد: يكمل مفاتيح الصفوف 4–9، ويضم بيانات ملفات المراحل المنفصلة السابقة (إن وُجدت) مرة واحدة */
function adultMigrate() {
  const fill = (o, v) => { o = o || {}; G.forEach(g => { if (o[g] === undefined) o[g] = typeof v === 'function' ? v(g) : v; }); return o; };
  ['gsub', 'codes'].forEach(k => S.s[k] = fill(S.s[k], '')); [['1', '1314'], ['2', '1416'], ['3', '1516']].forEach(([g, c]) => { if (!S.s.codes[g]) S.s.codes[g] = c; }); S.s.secOff = fill(S.s.secOff, 0); S.s.manualTot = fill(S.s.manualTot, 0); S.s.seatStart = fill(S.s.seatStart, g => g * 1000 + 1);
  S.days.forEach(d => d.p.forEach(p => p.s = fill(p.s, ''))); S.com.forEach(c => c.c = fill(c.c, 0));
  [['m', 3], ['b', 6]].forEach(([st, off]) => { const k = BASE_KEY + '-adult-' + st; let o = null; try { o = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { } if (!o) return;
    const mv = g => +g + off;
    (o.ta || []).forEach(x => { const y = Object.assign({}, x, { g: mv(x.g) }); if (!S.ta.some(z => +z.g === y.g && z.sub === y.sub && z.t === y.t)) S.ta.push(y); });
    (o.st || []).forEach(x => { const y = Object.assign({}, x, { g: mv(x.g) }); if (!S.st.some(z => +z.g === y.g && z.sub === y.sub)) S.st.push(y); });
    (o.students || []).forEach(x => S.students.push(Object.assign({}, x, { g: mv(x.g) })));
    (o.days || []).forEach((d, di) => { const D0 = S.days[di]; if (!D0) return; (d.p || []).forEach((p, pi) => { const P = D0.p[pi]; if (!P) return; [1, 2, 3].forEach(g => { const v = (p.s || {})[g]; if (v && !P.s[mv(g)]) P.s[mv(g)] = v; }); }); });
    try { localStorage.removeItem(k); } catch (e) { } });
  try { localStorage.removeItem(BASE_KEY + '-adult-shared'); localStorage.removeItem(BASE_KEY + '-adult-stage'); } catch (e) { }
  /* تطبيق توزيع اللجان المعتمد مرة واحدة (يُحفظ مكان كل لجنة إن كان مُعدّلاً) — بعدها تبقى اللجان قابلة للتعديل يدوياً */
  const apprSame = S.com.length === ADULT_COM.length && ADULT_COM.every(([g, n], i) => +S.com[i].c[g] === n && comSum(S.com[i]) === n);
  if ((+S.s.comAppr || 0) < ADULT_COM_V && apprSame) { S.com = adultComAppr(S.com); S.s.comAppr = ADULT_COM_V; }
  if ((+S.s.comAppr || 0) < ADULT_COM_V) { S.com = adultComAppr(S.com); S.s.manualTot = Object.assign(S.s.manualTot || {}, adultTotAppr()); S.s.comAppr = ADULT_COM_V; S.distributed = false; (S.students || []).forEach(x => { x.com = null; x.seat = null; });
    setTimeout(() => { try { let m = ''; if (S.students.length) { const r = distributeStudents(); m = r.ok ? ' ووُزّع الطلاب بأسمائهم' : ' — أعداد كشف الطلاب تختلف عن المعتمد، راجعها في تبويب اللجان'; } save(true); toast('✓ طُبّق توزيع اللجان المعتمد: ' + ADULT_COM.length + ' لجان، لكل صف لجنته' + m); } catch (e) { } }, 700); }
}
function save(now) {
  window.__thumbs = {};
  clearTimeout(saveT);
  const f = () => {
    const ser = () => JSON.stringify(typeof pfSerial === 'function' ? pfSerial(S) : S);
    try { stampDaily(); localStorage.setItem(LS_KEY, ser()); setSaved(true); planBridge(); }
    catch (e) {
      /* ذاكرة المتصفح ممتلئة: نحرر النسخ الاحتياطية للتعارضات (أكبر المستهلكين) ثم نعيد الحفظ — ولا نفشل بصمت أبداً */
      try { Object.keys(localStorage).filter(k => k.startsWith(LS_KEY + '-conflict-') || k === LS_KEY + '-termArc').forEach(k => localStorage.removeItem(k)); localStorage.setItem(LS_KEY, ser()); setSaved(true); }
      catch (e2) { setSaved(false); if (!window.SAVE_WARN) { window.SAVE_WARN = 1; toast('⚠️ تعذّر حفظ آخر تعديل: ذاكرة المتصفح ممتلئة — تعديلاتك محفوظة في السحابة إن كانت المزامنة مفعّلة، وأبلغني لأعالجها', true); setTimeout(() => { window.SAVE_WARN = 0; }, 60000); } }
    }
    if (typeof pfThumbsPersist === 'function') pfThumbsPersist();
    syncSoon();
  };
  if (now) f(); else saveT = setTimeout(f, 350);
}
/* جسر بيانات المنصة لاستمارة خطة التحسين (/plan/): أيام الاختبارات وبرامج النشاط الأسبوعية وأعداد اللجان والمعلمين */
function planBridge() {
  if (IS_ADULT) return;
  try {
    const ex = (S.days || []).filter(d => d && d.g).map(d => ({ g: d.g, s: [...new Set((d.p || []).flatMap(p => Object.values(p.s || {})).map(x => String(x || '').trim()).filter(Boolean))].slice(0, 6) }));
    const act = {}; if (typeof actWeeks === 'function') [1, 2].forEach(s => { act[s] = (actWeeks(s) || []).map(w => ({ a: w.a, p: (w.p || []).slice(0, 6) })); });
    const po = S.port && S.port.out, oy = o => { if (!o || !o.y) return null; const ys = Object.keys(o.y).filter(y => o.y[y] !== '' && o.y[y] != null && !isNaN(+o.y[y])).map(Number).sort((a, b) => a - b); return ys.length > 1 ? { ys, v: ys.map(y => +o.y[y]) } : null; };
    const out = po ? { t: oy(po.t), q: oy(po.q) } : null;
    let roles = null; try { if (typeof ER_ROLES !== 'undefined' && typeof erRoleName === 'function') { roles = {}; ER_ROLES.forEach(r => { roles[r[0]] = erRoleName(r[0]) || ''; }); } } catch (e) { }
    localStorage.setItem('balat-plan-bridge', JSON.stringify({ at: Date.now(), ex, act, out, roles, com: (S.com || []).length, tch: (S.ta ? new Set(S.ta.map(x => x.t)).size : 0) }));
  } catch (e) { }
}
function setSaved(ok) { LOCAL_OK = ok; syncBadge(); }
let LOCAL_OK = true;
function toast(msg, bad) {
  const t = $('#toast'); t.textContent = msg; t.className = 'toast show' + (bad ? ' bad' : '');
  clearTimeout(t._t); t._t = setTimeout(() => t.className = 'toast', 3200);
}

/* ===================== التاريخ الهجري / الميلادي ===================== */
const HFMT = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', { timeZone: 'UTC', day: 'numeric', month: 'numeric', year: 'numeric' });
/* ===== صحة المنصة: رصد ذاتي للأخطاء والاستخدام — مجهول الهوية، بلا أسماء ولا بيانات طلاب ===== */
const TEL = (() => {
  const K = 'balat-tel'; let q; try { q = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { q = {}; } q.err = q.err || []; q.use = q.use || {}; q.ev = q.ev || {};
  let dev; try { dev = localStorage.getItem(K + '-d') || Math.random().toString(36).slice(2, 10); localStorage.setItem(K + '-d', dev); } catch (e) { dev = 'x'; }
  const keep = () => { try { localStorage.setItem(K, JSON.stringify(q)); } catch (e) { } };
  const err = (m, st) => { m = String(m || '').replace(/[ء-ي]{2,}(\s[ء-ي]{2,}){2,}/g, '…').slice(0, 240); if (!m || /ResizeObserver|Script error|Load failed|NetworkError|Failed to fetch|AbortError/i.test(m)) return;
    let pg = 'home'; try { pg = (typeof TAB !== 'undefined' && TAB) || location.hash.slice(1) || 'home'; } catch (e) { }
    const o = q.err.find(z => z.m === m && z.p === pg); if (o) o.n++; else if (q.err.length < 30) q.err.push({ m, s: String(st || '').slice(0, 400), p: pg, n: 1, v: (typeof BUILD_ID !== 'undefined' ? BUILD_ID : ''), ua: (navigator.userAgent.match(/iPhone|iPad|Android|Windows|Macintosh/) || ['?'])[0] }); keep(); };
  addEventListener('error', e => err(e.message, e.error && e.error.stack));
  addEventListener('unhandledrejection', e => { const r = e.reason || {}; err('Promise: ' + (r.message || r), r.stack); });
  const use = k => { q.use[k] = (q.use[k] || 0) + 1; keep(); };
  const ev = k => { q.ev[k] = (q.ev[k] || 0) + 1; keep(); };
  let busy = false;
  const flush = async () => { if (busy || !navigator.onLine) return; let code = ''; try { code = SYNC_CODE; } catch (e) { } if (!code) return;
    if (!q.err.length && !Object.keys(q.use).length && !Object.keys(q.ev).length) return;
    busy = true; const send = q; q = { err: [], use: {}, ev: {} }; keep();
    try { const r = await fetch('/api/sync?tel', { method: 'POST', keepalive: true, headers: { 'x-code': code, 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ d: dev }, send)) }); if (!r.ok) throw 0; }
    catch (e) { send.err.forEach(x => q.err.length < 30 && q.err.push(x)); for (const g of ['use', 'ev']) for (const [k, v] of Object.entries(send[g])) q[g][k] = (q[g][k] || 0) + v; keep(); }
    busy = false; };
  setInterval(flush, 120000); addEventListener('visibilitychange', () => { if (document.hidden) flush(); }); setTimeout(flush, 25000);
  return { err, use, ev, flush, local: () => q };
})();
function isoToDate(iso) { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d, 12)); }
function dateToIso(dt) { return dt.toISOString().slice(0, 10); }
function toHijri(iso) {
  const p = {}; HFMT.formatToParts(isoToDate(iso)).forEach(x => { if (x.type !== 'literal') p[x.type] = parseInt(x.value, 10); });
  return [p.year, p.month, p.day];
}
function hijriToIso(y, m, d) {
  y = +y; m = +m; d = +d; if (!y || !m || !d) return null;
  const jd = d + Math.ceil(29.5 * (m - 1)) + (y - 1) * 354 + Math.floor((3 + 11 * y) / 30) + 1948439.5 - 1;
  const base = new Date(Math.round((jd - 2440587.5) * 86400000) + 12 * 3600000);
  for (let off = 0; off <= 4; off++) for (const sg of [1, -1]) {
    const dt = new Date(base.getTime() + sg * off * 86400000);
    const iso = dateToIso(dt); const h = toHijri(iso);
    if (h[0] === y && h[1] === m && h[2] === d) return iso;
  }
  return null;
}
function fixDay(day) {
  if (!day.g && day.h) day.g = hijriToIso(day.h[0], day.h[1], day.h[2]) || dateToIso(new Date());
  if (!day.g) day.g = dateToIso(new Date());
  day.h = toHijri(day.g);
  if (!day.p) day.p = [];
}
function dayName(day) { return DAYS_AR[isoToDate(day.g).getUTCDay()]; }
function hTxt(day) { const h = toHijri(day.g); return `${h[2]} / ${h[1]} / ${h[0]} هـ`; }
function gTxt(day) { const d = isoToDate(day.g); return `${d.getUTCDate()} / ${d.getUTCMonth() + 1} / ${d.getUTCFullYear()} م`; }
function dateTxt(day, sep = '<br>') {
  if (day.txt && day.txt.trim()) return esc(day.txt);
  const m = S.s.dateMode;
  if (m === 'g') return gTxt(day);
  if (m === 'both') return hTxt(day) + sep + gTxt(day);
  return hTxt(day);
}
function dateShort(day) {
  if (day.txt && day.txt.trim()) return esc(day.txt);
  if (S.s.dateMode === 'g') { const d = isoToDate(day.g); return `${d.getUTCDate()} / ${d.getUTCMonth() + 1} / ${d.getUTCFullYear()}`; }
  const h = toHijri(day.g); return `${h[2]} / ${h[1]} / ${h[0]}`;
}

/* ===================== حسابات مشتركة ===================== */
function sessions() {
  const out = [];
  S.days.forEach((d, di) => d.p.forEach((p, pi) => out.push({ di, pi, day: d, per: p, key: di + '_' + pi })));
  return out;
}
function stuTotals() {
  const t = {}; G.forEach(g => t[g] = 0);
  S.students.forEach(x => { if (t[x.g] != null) t[x.g]++; });
  return t;
}
/* أساس اللجان: الطلاب بأسمائهم (عدا المستبعدين من اللجان) إن رُفع ملف نور، وإلا الأعداد المعتمدة */
function comBase() { let t; if (S.students.length) { t = {}; G.forEach(g => t[g] = 0); S.students.forEach(x => { if (!x.ex && t[x.g] != null) t[x.g]++; }); } else t = Object.assign({}, gradeTotals()); const cut = ysCutG(); G.forEach(g => { if (cut[g]) { const named = S.students.filter(z => z.g === g && z.ex && z.ysH === 'pend').length; t[g] = Math.max(0, (+t[g] || 0) - Math.max(0, cut[g] - named)); } }); const xc = xCutG(); G.forEach(g => { if (xc[g]) t[g] = Math.max(0, (+t[g] || 0) - xc[g]); }); return t; }
/* استبعاد مباشر بالعدد لأي سبب — يُخصم من لجان الصالة */
function xCutG() { const r = {}; ((S.s && S.s.xCut) || []).forEach(e => Object.values(e.cut || {}).forEach(o => Object.entries(o).forEach(([g, n]) => r[g] = (r[g] || 0) + (+n || 0)))); return r; }
/* خصم طلاب برنامج يسير بالعدد من لجان الصالة الرياضية (بلا أسماء) */
function ysCutG() { const r = {}; Object.values((S.s && S.s.ysCut) || {}).forEach(o => Object.entries(o).forEach(([g, n]) => r[g] = (r[g] || 0) + (+n || 0))); return r; }
function exCount(g) { return S.students.filter(x => x.ex && (g == null || x.g === g)).length; }
const EX_WHY = ['عوق بصري', 'أمريكي سنوي', 'منقول من المدرسة', 'منتسب', 'لجنة خاصة', 'أخرى'];
function gradeTotals() {
  if (S.stat && S.stat.rows && S.stat.rows.length && cntMode() === 'stat') { const r = {}; G.forEach(g => r[g] = statSum(g).tot); return r; }
  if (S.students.length) return stuTotals();
  const r = {}; G.forEach(g => r[g] = +(S.s.manualTot || {})[g] || 0); return r;
}
/* الصفوف الفعّالة في اللجان (للمجمع متعدد المراحل): فيها طلاب أو مقاعد أو اختبارات — تُخفى أعمدة الصفوف الفارغة */
function GA() { if (!IS_ADULT) return G; const tot = gradeTotals(), ct = comTotals(); const sch = g => S.days.some(d => d.p.some(p => ((p.s || {})[g] || '').trim())); const a = G.filter(g => (+tot[g] || 0) > 0 || (+ct[g] || 0) > 0 || sch(g)); return a.length ? a : G.filter(g => g <= 3); }
function comTotals() {
  const t = { all: 0 }; G.forEach(g => t[g] = 0);
  S.com.forEach(c => G.forEach(g => { t[g] += +c.c[g] || 0; t.all += +c.c[g] || 0; }));
  return t;
}
function comSum(c) { return G.reduce((a, g) => a + (+c.c[g] || 0), 0); }
/* الاسم الثلاثي: الاسم + اسم الأب + العائلة (مع «بن» إن وُجدت) — يحفظ الأسماء المركبة: عبد…، أبو…، آل… */
const TITLE_RX = /^((?:د|أ|ا|م)\s*[./]\s*|(?:د|أ|ا|م|ت)\s+|(?:الدكتور|الأستاذ|الاستاذ|المهندس|الشيخ|دكتور|أستاذ|استاذ|الدكتورة|الأستاذة|سعادة|فضيلة)\s+)/;
function name3(full) {
  { const t0 = String(full || '').replace(/\s+/g, ' ').trim(), m = t0.match(TITLE_RX); if (m && t0.length > m[0].length) { const r = name3(t0.slice(m[0].length)); return r ? m[0].replace(/\s*([./])\s*$/, '$1 ').replace(/\s+$/, ' ') + r : t0; } }
  const t = String(full || '').replace(/\s+/g, ' ').trim(); if (!t) return '';
  const w = t.split(' '), P = []; let ben = false;
  for (let i = 0; i < w.length; i++) { let x = w[i];
    if (/^(بن|ابن|إبن|بنت)$/.test(x)) { ben = true; continue; }
    if (/^(عبد|ابو|أبو|آل|ال)$/.test(x) && i + 1 < w.length && !/^(بن|ابن)$/.test(w[i + 1])) { x = x + (/^(آل|ابو|أبو)$/.test(x) ? ' ' : '') + w[++i]; }
    else if (/^(الله|الرحمن|الرحيم|العزيز|الدين)$/.test(x) && P.length && /^(عبد|ابو|أبو)$/.test(P[P.length - 1])) { P[P.length - 1] += x; continue; }
    P.push(x); }
  if (P.length <= 3) return t;
  return P[0] + (ben ? ' بن ' : ' ') + P[1] + ' ' + P[P.length - 1];
}
function comPlace(c) { const b = Array.isArray(S.s.places) && S.s.places.length && typeof bldOf === 'function' ? bldOf(c) : ''; return [b, c.fl, c.rm && c.rm !== c.fl ? (/^\d+$/.test(c.rm) ? 'ش ' + c.rm : c.rm) : ''].filter((x, i, a) => x && a.indexOf(x) === i).join(' – '); }
/* واضعو أسئلة مادة (المكلف + المشاركون) حسب التكليف، وإن لم يُكلَّف أحد فمعلمو المادة من الإسناد */
/* مطابقة مرنة لمادة الجدول مع قائمة المكلفين: مطابق تماماً ← بعد التطبيع ← بدون الأرقام ← بالكلمات */
function stRows(sub, g) {
  const s = String(sub || '').trim(); if (!s) return []; const L = (S.st || []).filter(x => x && x.sub && (!g || +x.g === +g));
  const n1 = v => normName(String(v)).replace(/\s+/g, ''), n2 = v => n1(v).replace(/[\d\-–_/\\().]+/g, '');
  let r = L.filter(x => x.sub.trim() === s); if (r.length) return r;
  r = L.filter(x => n1(x.sub) === n1(s)); if (r.length) return r;
  r = L.filter(x => n2(x.sub) && n2(x.sub) === n2(s)); if (r.length) return r;
  return typeof subjMatch === 'function' ? L.filter(x => subjMatch(x.sub, s)) : [];
}
function settersOf(sub, g) { return [...new Set(stRows(sub, g).flatMap(x => [x.t, ...(x.co || [])]).filter(Boolean))]; }
function subjPeople(sub, g) { const st = settersOf(sub, g); return st.length ? st : teachersOfSubject(sub, g); }
/* المعلم المرتبط بالمادة: المكلف بوضع الأسئلة أولاً، وإن لم يوجد فمعلم المادة من الإسناد */
function teacherOf(sub, g) {
  const r = stRows(sub, g).find(x => x.t); if (r) return r.t;
  if (g && typeof teachersOfSubject === 'function') { const ts = teachersOfSubject(sub, g); if (ts.length) return ts[0]; }
  return '';
}
/* مزامنة قائمة المكلفين بوضع الأسئلة مع جدول الاختبارات: أي مادة جديدة تُضاف بمعلمها من الإسناد، والفارغ يُكمل — دون المساس بتعديلاتك */
let ST_SIG = '';
function stSync() {
  if (!S.days || !S.st) return; const sig = JSON.stringify(S.days.map(d => d.p.map(p => p.s))) + '#' + (S.ta || []).length + '#' + S.st.length; if (sig === ST_SIG) return; ST_SIG = sig;
  S.days.forEach(d => d.p.forEach(p => G.forEach(g => { const sb = ((p.s || {})[g] || '').trim(); if (!sb) return; const rows = stRows(sb, g);
    if (!rows.length) { const ts = typeof teachersOfSubject === 'function' ? teachersOfSubject(sb, g) : []; S.st.push({ sub: sb, g, t: ts[0] || '', mark: '' }); }
    else rows.forEach(x => { if (!x.t && !x.tx) { const ts = teachersOfSubject(x.sub, g); if (ts[0]) x.t = ts[0]; } }); })));
  ST_SIG = JSON.stringify(S.days.map(d => d.p.map(p => p.s))) + '#' + (S.ta || []).length + '#' + S.st.length;
}
function sessionSubjects(se) { return G.filter(g => (se.per.s[g] || '').trim()).map(g => ({ g, sub: se.per.s[g].trim() })); }
function yearLine() { return `العام الدراسي ${esc(S.s.yearTxt)} – الفصل الدراسي ${esc(S.s.sem)} – الدور ${esc(S.s.round)}`; }
/* تسريع: نتيجة التطبيع تُحفظ لكل نص (دالة نقية) — تُستدعى آلاف المرات في كل عرض */
const NN_C = new Map();
function normName(s) {
  const k = s == null ? '' : typeof s === 'string' ? s : String(s); let v = NN_C.get(k); if (v !== undefined) return v;
  v = normName0(k); if (NN_C.size > 30000) NN_C.clear(); NN_C.set(k, v); return v;
}
function normName0(s) {
  return toWestern(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/عبد\s+/g, 'عبد').replace(/\s+(بن|ابن)\s+/g, ' ').replace(/^(ال)\s+/, '').replace(/\s+/g, ' ').trim();
}
function fmtPhone(p) {
  p = toWestern(p).replace(/\D/g, ''); if (!p) return '';
  let local = p;
  if (p.startsWith('966')) local = '0' + p.slice(3);
  else if (p.length === 9 && p.startsWith('5')) local = '0' + p;
  if (S.s.phoneFmt === '966') return local.startsWith('0') ? '966' + local.slice(1) : p;
  return local;
}
function secLabel(x) { return x.sec; }

/* ===================== الكليشة والتذييل (رسم بالكانفاس) ===================== */
let HDR = '', FTR = '', ARROW = { right: '', left: '' };
const FTR_H = 104;
const LOGO = new Image(); LOGO.src = 'data:image/png;base64,__LOGO__';
const FOOT_COLORS = {
  doc: ['#5d9bce', '#5bbb8f'],
  green: ['#0f6b45', '#22a06b'],
  ministry: ['#2b7fc3', '#3fb36e'],
  crimson: ['#7a0f2a', '#b3193f'],
  greencrimson: ['#13804f', '#9e1538']
};
function rr(ctx, x, y, w, h, r) {
  const t = r.tl || 0, tr = r.tr || 0, br = r.br || 0, bl = r.bl || 0;
  ctx.beginPath(); ctx.moveTo(x + t, y); ctx.lineTo(x + w - tr, y); ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
  ctx.lineTo(x + w, y + h - br); ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h); ctx.lineTo(x + bl, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - bl); ctx.lineTo(x, y + t); ctx.quadraticCurveTo(x, y, x + t, y); ctx.closePath();
}
function fitText(ctx, txt, maxW, size, weight) {
  let s = size; ctx.font = `${weight} ${s}px Cairo, Arial, sans-serif`;
  while (ctx.measureText(txt).width > maxW && s > 12) { s -= 1; ctx.font = `${weight} ${s}px Cairo, Arial, sans-serif`; }
}
async function drawBrand() {
  try { await Promise.all([document.fonts.load('700 30px Cairo'), document.fonts.load('800 30px Cairo')]); } catch (e) { }
  if (!LOGO.complete) await new Promise(r => { LOGO.onload = r; LOGO.onerror = r; });
  const W = 1700, H = 215, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.direction = 'rtl';
  const navy = '#0b3a46';
  const gr = x.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#2b7fc3'); gr.addColorStop(1, '#3fb36e');
  // الشريط العلوي
  x.fillStyle = gr; rr(x, 0, 0, W, 30, { tl: 0, tr: 0 }); x.fill();
  // الجسم
  x.fillStyle = navy; rr(x, 0, 12, W, 150, { bl: 46, br: 46 }); x.fill();
  x.strokeStyle = gr; x.lineWidth = 3; rr(x, 1.5, 12, W - 3, 150, { bl: 46, br: 46 }); x.stroke();
  // اللسان الأوسط
  const tx = 470, tw = 760;
  x.fillStyle = navy; rr(x, tx, 132, tw, 76, { bl: 20, br: 20 }); x.fill();
  x.strokeStyle = gr; x.lineWidth = 3; rr(x, tx, 132, tw, 76, { bl: 20, br: 20 }); x.stroke();
  x.fillStyle = navy; x.fillRect(tx + 2, 128, tw - 4, 10);
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  fitText(x, S.s.school, tw - 40, 38, 800); x.fillText(S.s.school, tx + tw / 2, 174);
  // الشعار
  const lh = 92, lw = LOGO.naturalWidth ? lh * LOGO.naturalWidth / LOGO.naturalHeight : 180;
  const lx = W / 2 - lw / 2, ly = 26;
  try { x.drawImage(LOGO, lx, ly, lw, lh); } catch (e) { }
  x.fillStyle = '#22a06b'; x.fillRect(lx + lw + 14, ly + 6, 4, lh - 12);
  // النص الأيمن
  x.fillStyle = '#fff';
  const right = [S.s.l1, S.s.l2, S.s.l3, S.s.l4].filter(v => v && v.trim());
  const rsz = right.length > 3 ? 25 : 29, rlh = right.length > 3 ? 29 : 36;
  x.textAlign = 'center';
  const rcx = 1390;
  right.forEach((t, i) => { fitText(x, t, 470, rsz, 700); x.fillText(t, rcx, 46 + i * rlh + (right.length > 3 ? -4 : 0)); });
  // النص الأيسر
  const left = ['العام الدراسي ' + S.s.yearTxt, 'الفصل الدراسي ' + S.s.sem, 'الدور ' + S.s.round];
  left.forEach((t, i) => { fitText(x, t, 380, 28, 700); x.fillText(t, 260, 50 + i * 36); });
  HDR = c.toDataURL('image/png');
  // التذييل (بتصميم الملف المرفق: خط رفيع منحني + شريط متدرج بزاوية دائرية)
  const FW = 1700, FH = FTR_H, F = document.createElement('canvas'); F.width = FW; F.height = FH; const f = F.getContext('2d'); f.direction = 'rtl';
  const cols = FOOT_COLORS[S.s.footColor] || FOOT_COLORS.doc;
  const fg = f.createLinearGradient(0, 0, FW, 0); fg.addColorStop(0, cols[0]); fg.addColorStop(1, cols[1]);
  f.strokeStyle = fg; f.lineWidth = 3; f.beginPath(); f.moveTo(2, 10); f.lineTo(FW - 120, 10); f.quadraticCurveTo(FW - 70, 10, FW - 62, 38); f.stroke();
  f.fillStyle = fg; f.beginPath(); f.moveTo(0, 40); f.lineTo(FW - 60, 40); f.quadraticCurveTo(FW, 40, FW, 80); f.lineTo(FW, FH - 2); f.lineTo(0, FH - 2); f.closePath(); f.fill();
  f.fillStyle = '#fff'; f.textAlign = 'center'; f.textBaseline = 'middle';
  f.shadowColor = 'rgba(0,0,0,.18)'; f.shadowBlur = 3; f.shadowOffsetY = 1;
  const ft = (S.s.footTxt && S.s.footTxt.trim()) || ('العام الدراسي ' + S.s.yearTxt);
  fitText(f, ft, 1400, 32, 700); f.fillText(ft, FW / 2, 70);
  FTR = F.toDataURL('image/png');
  ARROW = { right: drawArrow(false), left: drawArrow(true) };
  $$('.brand-hdr').forEach(i => i.src = HDR); $$('.brand-ftr').forEach(i => i.src = FTR);
}
/* سهم باب الفصل: ينزل من الباب ثم ينعطف داخل القاعة نحو المسارات */
function drawArrow(mirror) {
  const W = 120, Hh = 170, c = document.createElement('canvas'); c.width = W; c.height = Hh; const x = c.getContext('2d');
  if (mirror) { x.translate(W, 0); x.scale(-1, 1); }
  const g = x.createLinearGradient(0, 0, W, Hh); g.addColorStop(0, '#5b8fd8'); g.addColorStop(1, '#2f5fae');
  x.lineCap = 'round'; x.lineJoin = 'round';
  const path = () => { x.beginPath(); x.moveTo(84, 10); x.lineTo(84, 92); x.quadraticCurveTo(84, 128, 50, 128); };
  x.strokeStyle = '#1f4687'; x.lineWidth = 26; path(); x.stroke();
  x.strokeStyle = g; x.lineWidth = 20; path(); x.stroke();
  x.beginPath(); x.moveTo(52, 98); x.lineTo(8, 128); x.lineTo(52, 158); x.closePath();
  x.fillStyle = g; x.fill(); x.strokeStyle = '#1f4687'; x.lineWidth = 3; x.stroke();
  return c.toDataURL('image/png');
}
let brandT; function brandSoon() { clearTimeout(brandT); brandT = setTimeout(drawBrand, 300); }

/* ===================== بناء الجداول للنماذج ===================== */
function cell(c, tag) {
  if (c == null) c = '';
  if (typeof c !== 'object') return `<${tag}>${c}</${tag}>`;
  const a = [];
  if (c.cs > 1) a.push(`colspan="${c.cs}"`); if (c.rs > 1) a.push(`rowspan="${c.rs}"`);
  const st = []; if (c.bg) st.push('background:' + c.bg); if (c.w) st.push('width:' + c.w); if (c.b) st.push('font-weight:bold');
  if (c.fs) st.push('font-size:' + c.fs); if (c.al) st.push('text-align:' + c.al); if (c.color) st.push('color:' + c.color); if (c.h) st.push('height:' + c.h);
  if (c.st) st.push(c.st);
  if (st.length) a.push(`style="${st.join(';')}"`);
  return `<${c.th ? 'th' : tag} ${a.join(' ')}>${c.v == null ? '' : c.v}</${c.th ? 'th' : tag}>`;
}
/* جداول «تسمية | قيمة»: عرض ثابت ومتناسق لكل عمود (التسمية أضيق، والخانة أوسع للكتابة) — فلا تنكمش الخانات الفارغة */
function kvWidths(rows) {
  const R = rows.filter(r => Array.isArray(r) && r.length), isL = c => !!(c && typeof c === 'object' && c.bg === LCOL);
  const full = R.filter(r => r.every(c => !(c && c.cs > 1))); if (!full.length) return rows; const n = full[0].length;
  if (n < 4 || n % 2 || !full.every(r => r.length === n && r.every((c, i) => (i % 2 === 0) === isL(c)))) return rows;
  if (!R.every(r => isL(r[0]))) return rows;
  const pairs = n / 2, lw = n === 4 ? 18 : n === 6 ? 16 : 11, vw = ((100 - lw * pairs) / pairs).toFixed(1);
  return rows.map(r => full.includes(r) ? r.map((c, i) => i % 2 === 0 ? Object.assign({}, c, { w: c.w || lw + '%', st: (c.st ? c.st + ';' : '') + 'white-space:nowrap' }, n === 4 && !c.h ? { h: '34px' } : {}) : (c && typeof c === 'object' ? Object.assign({}, c, { w: c.w || vw + '%' }) : { v: c == null ? '' : c, w: vw + '%' })) : r);
}
function T(rows, o = {}) {
  rows = kvWidths(rows);
  const cls = 't' + (o.cls ? ' ' + o.cls : '');
  return `<table class="${cls}" dir="rtl" border="1" cellspacing="0" cellpadding="3" width="100%"${o.st ? ` style="${o.st}"` : ''}>` +
    rows.map(r => r == null ? '' : `<tr${r.cls ? ` class="${r.cls}"` : ''}>${r.map(c => cell(c, 'td')).join('')}</tr>`).join('') + '</table>';
}
const H = (v, x = {}) => Object.assign({ v, bg: HCOL, b: true }, x);
const L = (v, x = {}) => Object.assign({ v, bg: LCOL, b: true }, x);
const Gc = (g, v, x = {}) => Object.assign({ v, bg: GCOL[g] }, x);
/* مرونة العنوان والتواقيع لكل نموذج: يُسجَّل الأصل عند البناء ويُستبدل بما يختاره المستخدم */
let CUR_FORM = null; const TTL_SEEN = {}, SIG_SEEN = {};
function ttlOv(t) { if (!CUR_FORM) return t; (TTL_SEEN[CUR_FORM] = TTL_SEEN[CUR_FORM] || new Set()).add(t); const o = ((S.s.ttl || {})[CUR_FORM] || {})[t]; return o ? esc(o) : t; }
function title(t, sub) { t = ttlOv(t); return `<p class="dt">${t}</p>` + (sub ? `<p class="ds">${sub}</p>` : ''); }
function sp(h = 6) { return `<p class="sp" style="height:${h}px;margin:0;font-size:2px">&nbsp;</p>`; }
function sigs(list) {
  if (CUR_FORM) { if (!SIG_SEEN[CUR_FORM]) SIG_SEEN[CUR_FORM] = list.map(x => [x[0], x[1] || '']); const ov = (S.s.sg || {})[CUR_FORM]; if (ov && ov.length) list = ov.filter(x => x[0] || x[1]); }
  return `<table class="sg" dir="rtl" border="0" cellspacing="0" cellpadding="4" width="100%"><tr>` +
    list.map(x => `<td style="text-align:center;vertical-align:top"><b>${esc(x[0])}</b><br>${x[1] ? esc(x[1]) : '&nbsp;'}<br><span class="sline">التوقيع: ....................</span></td>`).join('') + `</tr></table>`;
}
function dots(n = 40) { return '.'.repeat(n); }

/* ===================== جدول الاختبارات ===================== */
/* الصفوف التي لها اختبارات في الجدول (لإخفاء أعمدة الصفوف الفارغة في المجمع متعدد المراحل) */
function schedGs(gs) { gs = gs || G; if (!IS_ADULT) return gs; const used = gs.filter(g => S.days.some(d => d.p.some(p => (p.s[g] || '').trim()))); return used.length ? used : gs; }
/* أجزاء طباعة جدول الاختبارات: صفحة لكل مرحلة (أو صفحة واحدة لكل المختار) */
function schedParts(o) {
  const sel = gSel(o); if (!IS_ADULT) return [{ t: 'للمرحلة الثانوية', gs: sel }];
  const st = STG_ORDER.filter(s => stageG(s).some(g => sel.includes(g)));
  if ((o && o.one) || st.length === 1) { const gs = schedGs(sel); return [{ t: st.length === 1 ? 'للمرحلة ' + EDU_STAGES[st[0]].n : 'لجميع المراحل', gs }]; }
  return st.map(s => ({ t: 'للمرحلة ' + EDU_STAGES[s].n, gs: stageG(s).filter(g => sel.includes(g)) })).filter(P => P.gs.some(g => S.days.some(d => d.p.some(p => (p.s[g] || '').trim()))) || st.length === 1);
}
function scheduleTable(o = {}) {
  const GG = o.gs || schedGs();
  const head1 = [H('أيام الأسبوع', { w: '15%', rs: 2 }), H('الفترة', { w: '12%', rs: 2 })];
  GG.forEach(g => head1.push({ v: `${GNAME[g]}${S.s.gsub[g] ? `<br><span style="font-size:8pt;color:#1f3864">${esc(S.s.gsub[g])}</span>` : ''}`, bg: GCOL[g], b: true }));
  const head2 = GG.map(g => H('المادة', { fs: '9pt' }));
  const rows = [head1, head2];
  /* only: أيام وفترات صفوف الجدول فقط (جدول باب لجنة الصف الواحد في المجمع) */
  const has = p => GG.some(g => ((p.s || {})[g] || '').trim()), anyD = !o.only || S.days.some(d => d.p.some(has));
  if (!anyD) { rows.push([{ v: `<b style="color:#c00000">لم يُدخل جدول اختبارات ${GG.map(g => esc(GNAME[g])).join(' و')} في الإعدادات بعد</b>`, cs: 2 + GG.length, h: '60px' }]); return T(rows, { cls: 'sched' }); }
  const nP = o.only ? S.days.reduce((a, d) => a + d.p.filter(has).length, 0) : 0, tall = o.only && nP <= 6, fsz = tall ? '16pt' : o.big ? '13pt' : '11pt';
  S.days.forEach(d => {
    const PP = o.only ? d.p.filter(has) : d.p;
    PP.forEach((p, pi) => {
      const r = [];
      if (pi === 0) r.push({ v: `<b>${dayName(d)}</b><br><span style="color:#c00000;font-weight:bold">${dateTxt(d)}</span>`, rs: PP.length, bg: LCOL });
      r.push({ v: `<b>${esc(p.n)}</b><br><span style="font-size:9pt">${esc(p.t)}</span>`, bg: '#f7f9fc' });
      GG.forEach(g => { const s = (p.s[g] || '').trim(); r.push(s ? Gc(g, `<b style="font-size:${fsz}">${esc(s)}</b>`, tall ? { h: '62px' } : {}) : { v: '', bg: EMPTY }); });
      rows.push(r);
    });
  });
  return T(rows, { cls: 'sched' });
}
/* المجمع: لجنة لكل صف — أعمدة/صفوف الصف الفعلي فقط، مع مدى أرقام الجلوس */
function comG(c) { return G.filter(g => (+(c.c || {})[g] || 0) > 0); }
function comSingle() { return IS_ADULT && S.com.length > 0 && S.com.some(c => comSum(c) > 0) && S.com.every(c => comG(c).length <= 1); }
/* المجمع: اللجان التي فيها اختبار في هذه الفترة فقط (لجنة الصف الذي لا يختبر لا تحتاج ملاحظاً ولا تظهر في كشوف الفترة) */
function comHasExam(c, per) { return !IS_ADULT || !per || G.some(g => ((per.s || {})[g] || '').trim() && (+c.c[g] || 0) > 0); }
function comsFor(per, L) { L = L || S.com; if (!IS_ADULT || !per) return L; const f = L.filter(c => comHasExam(c, per)); return f.length ? f : L; }
function comSchOpt(c) { const gs = IS_ADULT ? comG(c) : []; return gs.length ? { gs, big: gs.length <= 4, only: true } : {}; }
function seatRange(c, g) { const n = +c.c[g] || 0; if (!n) return ''; const st = S.students.filter(x => x.com === c.no && x.g === g && x.seat).map(x => +x.seat); if (st.length) return Math.min(...st) + ' – ' + Math.max(...st);
  let a = +S.s.seatStart[g] || g * 1000 + 1; for (const k of S.com) { if (k === c) break; a += +k.c[g] || 0; } return a + ' – ' + (a + n - 1); }
function countsMini(c) {
  if (IS_ADULT && comG(c).length) { const rows = [[H('الصف'), H('العدد')]]; comG(c).forEach(g => rows.push([Gc(g, `<b>${GNAME[g]}</b>`), Gc(g, `<b>${+c.c[g]}</b>`)])); if (comG(c).length > 1) rows.push([L('مجموع الطلاب'), L(comSum(c))]); return T(rows, { cls: 'mini' }); }
  const rows = [[H('الصف'), H('العدد')]];
  GA().forEach(g => rows.push([Gc(g, `<b>${GSHORT[g]}</b>`), Gc(g, `<b>${+c.c[g] || 0}</b>`)]));
  rows.push([L('مجموع الطلاب'), L(comSum(c))]);
  return T(rows, { cls: 'mini' });
}

/* ===================== توزيع الطلاب على اللجان ===================== */
function sortStudents(list) {
  const by = S.s.stuSort;
  return list.slice().sort((a, b) => {
    if (by === 'section' && a.sec !== b.sec) return a.sec - b.sec;
    return a.n.localeCompare(b.n, 'ar');
  });
}
function distributeStudents() {
  const tot = comBase(), ct = comTotals(); S.students.forEach(x => { if (x.ex) { x.com = null; x.seat = null; } });
  { const gap = cntMode() === 'stat' ? cntGap() : null; if (gap) return { ok: false, msg: `لا يمكن التوزيع بدقة: كشف الطلاب فيه ${gap.n} طالباً والإحصائية الرسمية ${gap.st} (${gap.by.map(x => `${GSHORT[x.g]}: ${x.st} رسمياً / ${x.n} في الكشف`).join('، ')}). عالج الفرق من «الطلاب» ← «مطابقة أعداد الطلاب» ثم أعد التوزيع.` }; }
  const bad = G.filter(g => tot[g] !== ct[g]);
  if (bad.length) return { ok: false, msg: 'أعداد اللجان لا تساوي أعداد الطلاب في: ' + bad.map(g => GSHORT[g] + ` (اللجان ${ct[g]} / الطلاب ${tot[g]})`).join('، ') + '. اضغط «توزيع الأعداد تلقائياً» أولاً أو عدّل الأعداد.' };
  G.forEach(g => {
    const list = sortStudents(S.students.filter(x => x.g === g && !x.ex));
    let i = 0, seat = +S.s.seatStart[g] || g * 1000 + 1;
    S.com.forEach(c => { for (let k = 0; k < (+c.c[g] || 0); k++) { const st = list[i++]; st.com = c.no; st.seat = seat++; } });
  });
  S.students.forEach(x => { delete x.com0; delete x.seat0; }); S.s.exImp = []; S.s.trOut = []; S.s.trCut = {};
  S.distributed = true; save(true);
  return { ok: true };
}
/* ===== سعة اللجان: حد أعلى للجنة العادية، والفائض إلى لجان الفائض (مثل الصالة الرياضية) ===== */
const comMax = () => { const m = +S.s.comMax; return m > 0 ? m : 0; };
const comLockTot = () => S.s.comLockTot !== false;
function comIsOv(c) { if (c.ov != null) return !!c.ov; let b = ''; try { b = typeof bldOf === 'function' ? bldOf(c) : ''; } catch (e) { } return /صال[هة]|ملعب|مسرح|قاعة الاحتفال/.test([b, c.fl, c.rm, c.bld].join(' ')); }
function comLim(c) { if (comIsOv(c)) return Infinity; const cap = +c.cap || 0, mx = comMax(); return Math.min(cap > 0 ? cap : Infinity, mx > 0 ? mx : Infinity); }
/* تقريب مضبوط: مقاعد كل لجنة تُقسَّم على الصفوف بنسبة المتبقي من كل صف، فيبقى مجموع كل صف ومجموع كل لجنة دقيقين تماماً */
function comMix(seats, tot) {
  const rem = {}; G.forEach(g => rem[g] = +tot[g] || 0); let left = seats.reduce((a, b) => a + b, 0);
  return seats.map(n => { const o = {}; if (!n || !left) { G.forEach(g => o[g] = 0); return o; }
    const ex = G.map(g => [g, n * rem[g] / left]), fl = ex.map(([g, e]) => [g, Math.min(rem[g], Math.floor(e)), e - Math.floor(e)]); let k = n - fl.reduce((a, x) => a + x[1], 0);
    fl.slice().sort((a, b) => b[2] - a[2]).forEach(x => { while (k > 0 && x[1] < rem[x[0]]) { x[1]++; k--; break; } });
    while (k > 0) { const x = fl.filter(z => z[1] < rem[z[0]]).sort((a, b) => (rem[b[0]] - b[1]) - (rem[a[0]] - a[1]))[0]; if (!x) break; x[1]++; k--; }
    fl.forEach(([g, v]) => { o[g] = v; rem[g] -= v; }); left -= n; return o; }); }
function autoCountsCap() {
  const tot = comBase(), N = G.reduce((a, g) => a + (+tot[g] || 0), 0), R = S.com.filter(c => !comIsOv(c)), O = S.com.filter(comIsOv);
  const lim = R.map(comLim); let seatsR, seatsO;
  const fair = (n, ws) => { const W = ws.reduce((a, b) => a + b, 0) || 1, ex = ws.map(w => n * w / W), fl = ex.map(Math.floor); let k = n - fl.reduce((a, b) => a + b, 0); ex.map((e, i) => [e - Math.floor(e), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (k > 0) { fl[i]++; k--; } }); return fl; };
  const LR = lim.reduce((a, b) => a + (isFinite(b) ? b : 0), 0);
  if (!O.length || N <= LR) { /* تتسع اللجان العادية للجميع: توزيع متوازن دون تجاوز الحد */
    seatsR = fair(N, lim.map(l => isFinite(l) ? l : 1)); let over = 0; seatsR = seatsR.map((v, i) => { if (O.length && v > lim[i]) { over += v - lim[i]; return lim[i]; } return v; }); seatsO = O.length ? fair(over, O.map(c => +c.cap || 1)) : [];
  } else { seatsR = lim.map(l => isFinite(l) ? l : 0); seatsO = fair(N - seatsR.reduce((a, b) => a + b, 0), O.map(c => +c.cap || 1)); }
  const order = [...R, ...O], mix = comMix([...seatsR, ...seatsO], tot); order.forEach((c, i) => { c.c = c.c || {}; G.forEach(g => c.c[g] = mix[i][g]); });
  S.distributed = false; S.students.forEach(x => { x.com = null; x.seat = null; });
}
/* تثبيت المجموع: أي نقص في لجنة يذهب إلى لجنة أخرى، وأي زيادة تُؤخذ من غيرها — الفائض أولاً، ثم الأوسع مكاناً — فيبقى مجموع كل صف مساوياً لعدد طلابه */
function comFix(keep) {
  const tot = comBase(), moved = [];
  G.forEach(g => { let d = (+tot[g] || 0) - S.com.reduce((a, c) => a + (+c.c[g] || 0), 0);
    const pool = S.com.filter((c, i) => i !== keep);
    while (d > 0 && pool.length) { /* نقص: أضف إلى لجنة فيها مكان */
      const ov = pool.filter(comIsOv), room = pool.filter(c => !comIsOv(c) && comSum(c) < comLim(c));
      const t = (ov.length ? ov : room.length ? room : pool).slice().sort((a, b) => comSum(a) - comSum(b) || (+a.no) - (+b.no))[0];
      t.c[g] = (+t.c[g] || 0) + 1; d--; moved.push(['+', g, t.no]); }
    while (d < 0) { /* زيادة: خذ من لجنة فيها طلاب من الصف نفسه */
      const has = pool.filter(c => (+c.c[g] || 0) > 0); if (!has.length) break; const ov = has.filter(comIsOv);
      const t = (ov.length ? ov : has).slice().sort((a, b) => comSum(b) - comSum(a) || (+b.no) - (+a.no))[0];
      t.c[g] = (+t.c[g] || 0) - 1; d++; moved.push(['-', g, t.no]); }
    if (d < 0 && keep != null && S.com[keep]) { S.com[keep].c[g] = Math.max(0, (+S.com[keep].c[g] || 0) + d); moved.push(['!', g, S.com[keep].no]); } });
  return moved;
}
function comFixMsg(mv) { if (!mv.length) return ''; const by = {}; mv.filter(x => x[0] !== '!').forEach(([s, g, no]) => { const k = s + g + '|' + no; by[k] = (by[k] || 0) + 1; });
  const parts = Object.entries(by).map(([k, n]) => { const [sg, no] = k.split('|'), s = sg[0], g = +sg.slice(1); const cn = n === 1 ? 'طالب واحد' : n === 2 ? 'طالبان' : n <= 10 ? n + ' طلاب' : n + ' طالباً'; return `${s === '+' ? 'نُقل' : 'أُخذ'} ${cn} (${GSHORT[g]}) ${s === '+' ? 'إلى' : 'من'} اللجنة ${no}`; });
  return parts.slice(0, 4).join('، ') + (parts.length > 4 ? '…' : '') + (mv.some(x => x[0] === '!') ? ' — وتعذّرت زيادة بعضهم لعدم وجود طلاب في لجان أخرى' : ''); }
function autoCounts() {
  if (comMax()) return autoCountsCap();
  const tot = comBase();
  /* لجنة بلا سعة ولا طلاب (مثل لجنة أُضيفت حديثاً) تأخذ متوسط سعة اللجان المماثلة لها (فائض/عادية) فلا تبقى فارغة */
  const avgOf = ov => { const L = S.com.filter(c => comIsOv(c) === ov).map(c => +c.cap || comSum(c)).filter(v => v > 0); return L.length ? L.reduce((a, b) => a + b, 0) / L.length : 0; };
  const caps = S.com.map(c => Math.max(0, +c.cap || comSum(c) || avgOf(comIsOv(c)) || 1));
  const C = caps.reduce((a, b) => a + b, 0) || 1;
  G.forEach(g => {
    const exact = caps.map(cp => tot[g] * cp / C);
    const fl = exact.map(Math.floor); let rem = tot[g] - fl.reduce((a, b) => a + b, 0);
    const order = exact.map((e, i) => [e - Math.floor(e), i]).sort((a, b) => b[0] - a[0]);
    for (let k = 0; k < rem; k++) fl[order[k % order.length][1]]++;
    S.com.forEach((c, i) => c.c[g] = fl[i]);
  });
  S.distributed = false;
  S.students.forEach(x => { x.com = null; x.seat = null; });
}

/* ===================== قراءة ملفات الإكسل ===================== */
function findCol(header, keys) { return header.findIndex(h => keys.some(k => String(h || '').replace(/\s+/g, ' ').trim().includes(k))); }
/* رموز الصفوف في نور: 1314 أول ثانوي، 1416 ثاني ثانوي، 1516 ثالث ثانوي (تُعتمد دائماً) + ما يحدده المستخدم */
const NOOR_CODES = { '1314': 1, '1416': 2, '1516': 3 };
function gradeFromCode(v) {
  const s = toWestern(v).replace(/\s+/g, ' ').trim(), sd = s.replace(/\D/g, '');
  for (const g of G) { const c = toWestern(String((S.s.codes || {})[g] || '')).trim(); if (c && (s === c || sd === c)) return g; }
  if (NOOR_CODES[sd] && G.includes(NOOR_CODES[sd])) return NOOR_CODES[sd];
  if ((S.s.codeMap || {})[sd || s]) return +S.s.codeMap[sd || s];
  const n = /الأول|الاول|أول|اول/.test(s) ? 1 : /الثاني|ثاني/.test(s) ? 2 : /الثالث|ثالث/.test(s) ? 3 : 0; if (!n) return null;
  if (IS_ADULT) { const st = /ابتدا|ابتدائ/.test(s) ? 'b' : /متوسط/.test(s) ? 'm' : 's'; return EDU_STAGES[st].base + n; }
  return n;
}
function parseSheetRows(rows) {
  // يبحث عن صف العناوين
  let hi = -1;
  for (let i = 0; i < Math.min(rows.length, 30); i++) {
    const r = rows[i].map(x => String(x || ''));
    if (r.some(x => x.includes('اسم')) && (r.some(x => x.includes('الصف')) || r.some(x => x.includes('الفصل')) || r.some(x => x.includes('الجوال')))) { hi = i; break; }
  }
  if (hi >= 0) {
    const h = rows[hi];
    const ci = {
      n: findCol(h, ['اسم الطالب', 'الاسم']), id: findCol(h, ['رقم الطالب', 'السجل', 'الهوية', 'رقم الهوية']),
      g: findCol(h, ['رقم الصف', 'الصف']), sec: findCol(h, ['الفصل', 'الشعبة']), ph: findCol(h, ['الجوال', 'الهاتف', 'رقم الجوال'])
    };
    const data = rows.slice(hi + 1).filter(r => ci.n >= 0 && String(r[ci.n] || '').trim());
    if (ci.g >= 0 && ci.sec >= 0) {
      return { type: 'roster', list: data.map(r => ({ n: String(r[ci.n]).trim().replace(/\s+/g, ' '), id: ci.id >= 0 ? toWestern(r[ci.id]).trim() : '', gRaw: r[ci.g], secRaw: r[ci.sec], ph: ci.ph >= 0 ? toWestern(r[ci.ph]).replace(/\D/g, '') : '' })) };
    }
    return { type: 'phones', list: data.map(r => ({ n: String(r[ci.n]).trim(), ph: ci.ph >= 0 ? toWestern(r[ci.ph]).replace(/\D/g, '') : '' })) };
  }
  // بلا عناوين: نكتشف عمود الجوال وعمود الاسم
  const sample = rows.filter(r => r.some(x => String(x || '').trim())).slice(0, 60);
  const ncol = Math.max(0, ...sample.map(r => r.length));
  let phC = -1, nmC = -1, best = 0, bestN = 0;
  for (let c = 0; c < ncol; c++) {
    let p = 0, a = 0;
    sample.forEach(r => { const v = toWestern(r[c]).trim(); if (/^(9665|05|5)\d{8}$/.test(v.replace(/\D/g, '')) && v.replace(/\D/g, '').length >= 9) p++; if (/[\u0600-\u06FF]{2,}\s+[\u0600-\u06FF]{2,}/.test(v)) a++; });
    if (p > best) { best = p; phC = c; } if (a > bestN) { bestN = a; nmC = c; }
  }
  if (nmC < 0) return { type: 'unknown', list: [] };
  const list = rows.map(r => ({ n: String(r[nmC] || '').trim(), ph: phC >= 0 ? toWestern(r[phC]).replace(/\D/g, '') : '' }))
    .filter(x => /[\u0600-\u06FF]{2,}\s+[\u0600-\u06FF]{2,}/.test(x.n) && !/اسم المدرسة|مرحلة/.test(x.n));
  return { type: 'phones', list };
}
async function readExcelFile(file) {
  const buf = await file.arrayBuffer(), u8 = new Uint8Array(buf);
  /* ملفات نور والإرشاد بأي صيغة: Excel/CSV مباشرة، وPDF وWord تُحوَّل إلى صفوف ثم تُقرأ بنفس الطريقة */
  if (u8[0] === 0x25 && u8[1] === 0x50) { const rows = await pdfLineRows(u8.slice()); const r = parseSheetRows(rows); return r.list.length ? r : { type: 'unknown', list: [] }; }
  if ((/\.docx$/i.test(file.name) || (u8[0] === 0x50 && u8[1] === 0x4b && /\.doc/i.test(file.name)))) { const r = parseSheetRows(docxRows(u8)); return r.list.length ? r : { type: 'unknown', list: [] }; }
  if (/\.doc$/i.test(file.name) && u8[0] === 0xD0) { const r = parseSheetRows(docBinaryRows(u8)); return r.list.length ? r : { type: 'unknown', list: [] }; }
  const wb = XLSX.read(buf, { type: 'array' });
  let best = null;
  wb.SheetNames.forEach(n => {
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' });
    const r = parseSheetRows(rows);
    if (r.list.length && (!best || (r.type === 'roster' && best.type !== 'roster') || (r.type === best.type && r.list.length > best.list.length))) best = r;
  });
  return best || { type: 'unknown', list: [] };
}
/* رموز صفوف غير معروفة في الملف: نافذة صغيرة يختار فيها المستخدم الصف لكل رمز (تُحفظ للمرات القادمة) */
function codeMapBox(items) {
  return new Promise(res => { const w = document.createElement('div'); w.className = 'modal cmap'; w.innerHTML = `<div class="box" role="dialog" aria-modal="true"><h3>رموز صفوف غير معروفة</h3><p class="hint">وجدت في الملف رموز صفوف لم أتعرف عليها. حدد الصف لكل رمز مرة واحدة، وسيُحفظ للمرات القادمة.</p>
    ${items.map(x => `<label class="cmrow"><span><b dir="ltr">${esc(x.code)}</b><small>${x.n} طالباً — مثل: ${esc(x.ex)}</small></span><select class="in" data-code="${esc(x.code)}"><option value="">— تجاهل —</option>${G.map(g => `<option value="${g}">${GNAME[g]}</option>`).join('')}</select></label>`).join('')}
    <div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px"><button type="button" class="btn" data-x="0">إلغاء</button><button type="button" class="btn pri" data-x="1">اعتماد</button></div></div>`;
    document.body.appendChild(w); w.hidden = false;
    w.addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (!b) return; const m = {}; if (b.dataset.x === '1') w.querySelectorAll('select[data-code]').forEach(s => { if (s.value) m[s.dataset.code] = +s.value; }); w.remove(); res(b.dataset.x === '1' ? m : null); }); });
}
function rosterUnknown(list) { const u = {}; list.forEach(r => { if (gradeFromCode(r.gRaw)) return; const c = toWestern(r.gRaw).replace(/\s+/g, ' ').trim(); if (!c) return; const k = c.replace(/\D/g, '') || c; (u[k] = u[k] || { code: k, n: 0, ex: r.n }).n++; }); return Object.values(u).sort((a, b) => b.n - a.n); }
function applyRoster(list, mode) {
  const out = []; const skipped = [];
  list.forEach(r => {
    const g = gradeFromCode(r.gRaw);
    let sec = parseInt(toWestern(r.secRaw).replace(/\D/g, ''), 10);
    if (!g || isNaN(sec)) { skipped.push(r.n); return; }
    const off = +S.s.secOff[g] || 0; if (sec < off || (off && sec <= 9)) sec += off;
    out.push({ n: r.n, id: r.id, g, sec, ph: r.ph, com: null, seat: null });
  });
  const keepDist = mode === 'replace' && typeof exFreezeOn === 'function' && exFreezeOn() && S.com.length && S.students.some(x => x.seat != null), prevR = keepDist ? rosterPrev() : null;
  if (S.students.some(x => x.seat != null)) try { localStorage.setItem(LS_KEY + '-preRoster', JSON.stringify({ at: stamp(), st: rosterPrev(), com: S.com.map(c => ({ no: c.no, c: Object.assign({}, c.c) })) })); } catch (e) { }
  S.s.recAt = 0;
  if (mode === 'replace') { /* الملف الجديد يُعتمد كاملاً، مع الإبقاء على قراراتك السابقة لكل طالب (العوق البصري، الاستبعاد لغير النقل) */
    const k = x => x.id ? 'i' + String(x.id).replace(/\D/g, '') : 'n' + normName(x.n), prev = new Map(S.students.map(x => [k(x), x]));
    out.forEach(x => { const o = prev.get(k(x)) || prev.get('n' + normName(x.n)); if (!o) return; if (o.vi) x.vi = true; else if (o.ys) x.ys = true; ['vm', 'pt', 'ptWhy'].forEach(f => { if (o[f] != null) x[f] = o[f]; }); if (o.ex && !/منقول/.test(o.exWhy || '')) { x.ex = true; x.exWhy = o.exWhy; } });
    S.students = out; if (typeof viApply === 'function') viApply(); }
  else {
    const ids = new Set(S.students.map(x => x.id || normName(x.n)));
    out.forEach(x => { if (!ids.has(x.id || normName(x.n))) S.students.push(x); });
  }
  if (keepDist) { const rec = rosterReconcile(prevR, null); return { added: out.length, skipped, rec }; }
  S.distributed = false; S.students.forEach(x => { x.com = null; x.seat = null; });
  return { added: out.length, skipped };
}
/* مطابقة ملف الإرشاد (الاسم والجوال) مع طلاب نور */
/* الفرق بين ملف نور وملف الإرشاد + أدوات معالجته (ربط، جوال يدوي، إضافة، حذف، تجاهل) — تُحفظ وتبقى بعد إعادة الرفع */
const gKey = r => normName(r.n).replace(/\s+/g, ''), sKey = s => s.id ? String(s.id) : 'n:' + normName(s.n).replace(/\s+/g, '');
function stuDiff() {
  const k = n => normName(n).replace(/\s+/g, ''), G1 = new Map(), N1 = new Map(), L = S.gLink || {}, IG = new Set(S.gIgn || []), linkedS = new Set(Object.values(L));
  S.guide.forEach(r => G1.set(k(r.n), (G1.get(k(r.n)) || 0) + 1)); S.students.forEach(s => N1.set(k(s.n), (N1.get(k(s.n)) || 0) + 1));
  const onlyN = S.students.filter(s => !G1.has(k(s.n)) && !linkedS.has(sKey(s)) && !s.sdOk), onlyG = S.guide.filter(r => !N1.has(k(r.n)) && !L[gKey(r)] && !IG.has(gKey(r)));
  const dupN = [...N1].filter(([, c]) => c > 1).map(([x]) => x), dupG = [...G1].filter(([, c]) => c > 1).map(([x]) => x);
  return { onlyN, onlyG, dupN, dupG };
}
function sdScore(a, b) { const A = normName(a).split(' ').filter(w => w.length > 1), B = normName(b).split(' ').filter(w => w.length > 1); if (!A.length || !B.length) return 0; let s = A.filter(w => B.includes(w)).length; if (A[0] === B[0]) s += 1; if (A[A.length - 1] === B[B.length - 1]) s += 1; return s; }
function sdSuggest(s, pool) { let best = null, bs = 0; pool.forEach(r => { const v = sdScore(s.n, r.n); if (v > bs) { bs = v; best = r; } }); return bs >= 4 ? best : null; }
function sdHtml() {
  const d = stuDiff(), gOpt = (sel) => d.onlyG.map(r => `<option value="${esc(gKey(r))}"${sel && gKey(sel) === gKey(r) ? ' selected' : ''}>${esc(r.n)}${r.ph ? ' — ' + esc(r.ph) : ''}</option>`).join('');
  const sOpt = () => d.onlyN.map(s => `<option value="${esc(sKey(s))}">${esc(s.n)} — ${GSHORT[s.g] || ''}/${s.sec || ''}</option>`).join('');
  const sug = d.onlyN.map(s => [s, sdSuggest(s, d.onlyG)]).filter(x => x[1]);
  const secOpts = g => [...new Set(S.students.filter(x => x.g === g).map(x => +x.sec))].sort((a, b) => a - b);
  const noorDup = d.dupN.flatMap(k => S.students.map((s, i) => [s, i]).filter(([s]) => normName(s.n).replace(/\s+/g, '') === k));
  const guideDup = d.dupG.flatMap(k => S.guide.map((r, i) => [r, i]).filter(([r]) => gKey(r) === k));
  const nOk = S.students.filter(s => s.ph || s.ph2).length, clean = !d.onlyN.length && !d.onlyG.length && !d.dupN.length && !d.dupG.length;
  return `<div class="box" role="dialog" aria-modal="true"><div class="sdh"><h3>معالجة الفرق بين ملف نور وملف الإرشاد</h3><button type="button" class="x" data-x title="إغلاق">×</button></div>
  <div class="sdsum"><span>نور <b>${S.students.length}</b></span><span>الإرشاد <b>${S.guide.length}</b></span><span>${S.stat ? `الإحصائية <b>${S.stat.tot}</b>` : ''}</span><span>📱 لهم جوال <b>${nOk}</b>/${S.students.length}</span></div>
  ${clean ? '<p class="upnote ok">✓ لا توجد فروق متبقية — الملفان متطابقان</p>' : '<p class="hint">كل إجراء يُحفظ فوراً ويبقى حتى بعد إعادة رفع الملفات. الطلاب في نور فقط غالباً منقولون حديثاً، ومن في الإرشاد فقط غالباً منقولون من المدرسة.</p>'}
  ${sug.length ? `<div class="sdsug">💡 وجدت ${sug.length} تطابقاً محتملاً بأسماء متقاربة <button type="button" class="btn sm pri" data-sd="sugAll">ربطها كلها</button></div>` : ''}
  ${d.onlyN.length ? `<h4>في ملف نور فقط (${d.onlyN.length}) <small>بلا رقم جوال من الإرشاد</small></h4><div class="sdl2">${d.onlyN.map(s => { const sg = sdSuggest(s, d.onlyG); return `<div class="sdr"><div class="sdn"><b>${esc(s.n)}</b><small>${GSHORT[s.g] || ''} / ${s.sec || ''}${s.ph ? ` · جوال نور ${esc(s.ph)}` : ''}</small></div>
    <div class="sda">${d.onlyG.length ? `<select class="in" data-sdl="${esc(sKey(s))}"><option value="">🔗 ربط باسم من الإرشاد…</option>${gOpt(sg)}</select>${sg ? `<button type="button" class="btn sm" data-sd="link" data-s="${esc(sKey(s))}" data-g="${esc(gKey(sg))}">ربط المقترح</button>` : ''}` : ''}
    <input class="in sdph" dir="ltr" placeholder="جوال يدوي 05…" data-sdph="${esc(sKey(s))}" value="${esc(s.ph || '')}"><button type="button" class="btn sm ghost" data-sd="okS" data-s="${esc(sKey(s))}" title="إبقاؤه كما هو">✓ تجاهل</button><button type="button" class="btn sm ghost" data-sd="exS" data-s="${esc(sKey(s))}" title="يبقى في الكشوف ولا يدخل اللجان">🚫 خارج اللجان</button><button type="button" class="btn sm ghost dng" data-sd="delS" data-s="${esc(sKey(s))}" title="حذفه من كشف الطلاب">🗑</button></div></div>`; }).join('')}</div>` : ''}
  ${d.onlyG.length ? `<h4>في ملف الإرشاد فقط (${d.onlyG.length}) <small>ليسوا في كشف نور</small></h4><div class="sdl2">${d.onlyG.map(r => `<div class="sdr"><div class="sdn"><b>${esc(r.n)}</b><small dir="ltr">${esc(r.ph || '')}</small></div>
    <div class="sda">${d.onlyN.length ? `<select class="in" data-sdg="${esc(gKey(r))}"><option value="">🔗 ربط بطالب من نور…</option>${sOpt()}</select>` : ''}
    <select class="in sdgs" data-sdag="${esc(gKey(r))}">${G.filter(g => S.students.some(x => x.g === g)).map(g => `<option value="${g}">${GSHORT[g]}</option>`).join('')}</select><input class="in sdsec" type="number" min="1" placeholder="الفصل" data-sdas="${esc(gKey(r))}" value="${(secOpts(G.find(g => S.students.some(x => x.g === g))) || [])[0] || ''}">
    <button type="button" class="btn sm" data-sd="addG" data-g="${esc(gKey(r))}">➕ إضافة للكشف</button><button type="button" class="btn sm ghost" data-sd="ignG" data-g="${esc(gKey(r))}">✓ تجاهل</button></div></div>`).join('')}</div>` : ''}
  ${noorDup.length ? `<h4>مكرر في ملف نور (${d.dupN.length})</h4><div class="sdl2">${noorDup.map(([s, i]) => `<div class="sdr"><div class="sdn"><b>${esc(s.n)}</b><small>${GSHORT[s.g] || ''} / ${s.sec || ''}${s.id ? ' · ' + esc(s.id) : ''}</small></div><div class="sda"><button type="button" class="btn sm ghost dng" data-sd="delIdx" data-i="${i}">🗑 حذف هذا السطر</button></div></div>`).join('')}</div>` : ''}
  ${guideDup.length ? `<h4>مكرر في ملف الإرشاد (${d.dupG.length})</h4><div class="sdl2">${guideDup.map(([r, i]) => `<div class="sdr"><div class="sdn"><b>${esc(r.n)}</b><small dir="ltr">${esc(r.ph || '')}</small></div><div class="sda"><button type="button" class="btn sm ghost dng" data-sd="delG" data-i="${i}">🗑 حذف هذا السطر</button></div></div>`).join('')}</div>` : ''}
  <div class="row sdft">${(S.gLink && Object.keys(S.gLink).length) || (S.gIgn || []).length || S.students.some(s => s.sdOk) ? `<button type="button" class="btn sm ghost" data-sd="reset">↺ إلغاء كل المعالجات</button>` : ''}<span class="sp1"></span><button type="button" class="btn pri" data-x>تم</button></div></div>`;
}
function stuDiffBox() {
  document.querySelectorAll('.sdiff').forEach(x => x.remove());
  const w = document.createElement('div'); w.className = 'modal sdiff'; document.body.appendChild(w); w.hidden = false;
  const draw = () => { const st = w.querySelector('.box') ? w.querySelector('.box').scrollTop : 0; w.innerHTML = sdHtml(); w.querySelector('.box').scrollTop = st; };
  const findS = k => S.students.find(s => sKey(s) === k), findG = k => S.guide.find(r => gKey(r) === k);
  const link = (sk, gk) => { const s = findS(sk), r = findG(gk); if (!s || !r) return; S.gLink = S.gLink || {}; S.gLink[gk] = sk; s.ph2 = r.ph; r.g = s.g; r.sec = s.sec; };
  const done = m => { save(true); setTimeout(() => { draw(); try { render(); } catch (e) { } }, 0); if (m) toast(m); };
  draw();
  w.addEventListener('click', async e => {
    if (e.target === w || e.target.closest('[data-x]')) { w.remove(); return render(); }
    const b = e.target.closest('[data-sd]'); if (!b) return; const a = b.dataset.sd;
    if (a === 'link') { link(b.dataset.s, b.dataset.g); return done('رُبط الطالب برقم الجوال'); }
    if (a === 'sugAll') { const d = stuDiff(); let n = 0; d.onlyN.forEach(s => { const g = sdSuggest(s, stuDiff().onlyG); if (g) { link(sKey(s), gKey(g)); n++; } }); return done(`رُبط ${n} طالباً`); }
    if (a === 'exS') { const s = findS(b.dataset.s); if (s) { s.ex = true; s.exWhy = 'منقول / ليس في الإحصائية'; s.sdOk = true; s.com = null; s.seat = null; S.distributed = false; } return done('استُبعد من اللجان'); }
    if (a === 'okS') { const s = findS(b.dataset.s); if (s) s.sdOk = true; return done('أُبقي كما هو'); }
    if (a === 'delS') { const s = findS(b.dataset.s); if (!s || !(await choiceBox(`حذف «${s.n}» من كشف الطلاب؟`, 'حذف', 'إلغاء'))) return; S.students = S.students.filter(x => x !== s); S.distributed = false; return done('حُذف من الكشف'); }
    if (a === 'delIdx') { const i = +b.dataset.i, s = S.students[i]; if (!s || !(await choiceBox(`حذف هذا السطر المكرر: «${s.n}»؟`, 'حذف', 'إلغاء'))) return; S.students.splice(i, 1); S.distributed = false; return done('حُذف السطر المكرر'); }
    if (a === 'delG') { S.guide.splice(+b.dataset.i, 1); mergeGuide(); return done('حُذف السطر المكرر من الإرشاد'); }
    if (a === 'ignG') { S.gIgn = [...new Set([...(S.gIgn || []), b.dataset.g])]; return done('تُجوهل'); }
    if (a === 'addG') { const r = findG(b.dataset.g); if (!r) return; const g = +w.querySelector(`[data-sdag="${CSS.escape(b.dataset.g)}"]`).value, sec = +w.querySelector(`[data-sdas="${CSS.escape(b.dataset.g)}"]`).value;
      if (!g || !sec) return toast('اختر الصف واكتب رقم الفصل', true); const s = { n: r.n, id: r.id || '', g, sec, ph: r.ph || '', ph2: r.ph || '', com: null, seat: null, added: 1 }; S.students.push(s); S.distributed = false; S.gLink = S.gLink || {}; S.gLink[gKey(r)] = sKey(s); r.g = g; r.sec = sec; return done(`أُضيف «${r.n}» إلى ${GSHORT[g]} / ${sec}`); }
    if (a === 'reset') { if (!(await choiceBox('إلغاء كل الروابط والتجاهل اليدوي؟ (الطلاب المضافون والمحذوفون يبقون كما هم)', 'إلغاء المعالجات', 'رجوع'))) return; S.gLink = {}; S.gIgn = []; S.students.forEach(s => delete s.sdOk); mergeGuide(); return done('أُلغيت المعالجات'); }
  });
  w.addEventListener('change', e => { const el = e.target;
    if (el.dataset.sdl != null && el.value) { link(el.dataset.sdl, el.value); return done('رُبط الطالب برقم الجوال'); }
    if (el.dataset.sdg != null && el.value) { link(el.value, el.dataset.sdg); return done('رُبط'); }
    if (el.dataset.sdph != null) { const s = findS(el.dataset.sdph), v = toWestern(el.value).replace(/\D/g, ''); if (!s) return; if (v && !/^(9665|05|5)\d{8}$/.test(v)) return toast('رقم الجوال غير صحيح', true); s.ph = v.replace(/^05/, '9665').replace(/^5(?=\d{8}$)/, '9665'); if (v) s.sdOk = true; return done('حُفظ رقم الجوال'); }
    if (el.dataset.sdag != null) { const k = el.dataset.sdag, sec = w.querySelector(`[data-sdas="${CSS.escape(k)}"]`); if (sec) sec.value = [...new Set(S.students.filter(x => x.g === +el.value).map(x => +x.sec))].sort((a, b) => a - b)[0] || ''; }
  });
}
function mergeGuide() {
  const idx = new Map(), byId = new Map(); S.students.forEach(s => { s.ph2 = ''; const k = normName(s.n).replace(/\s+/g, ''); if (!idx.has(k)) idx.set(k, []); idx.get(k).push(s); if (s.id) byId.set(String(s.id), s); });
  let matched = 0; const used = new Set();
  S.guide.forEach(r => {
    let s = r.id && byId.get(String(r.id)); if (!s) { const m = (idx.get(normName(r.n).replace(/\s+/g, '')) || []).filter(x => !used.has(x)); s = m[0]; }
    if (s) { used.add(s); matched++; s.ph2 = r.ph; if (!s.ph) s.ph = r.ph; r.g = s.g; r.sec = s.sec; } else { r.g = 0; r.sec = 0; }
  });
  Object.entries(S.gLink || {}).forEach(([gk, sk]) => { const r = S.guide.find(x => gKey(x) === gk), s = S.students.find(x => sKey(x) === sk); if (r && s && !used.has(s)) { s.ph2 = r.ph; r.g = s.g; r.sec = s.sec; matched++; } });
  return { matched, unmatched: S.guide.length - matched };
}

/* ===================== الخطة الدراسية – نظام المسارات (دليل الخطط 1447هـ – المسار العام) ===================== */
const CURR = {
  1: { 1: ['القرآن الكريم وتفسيره', 'الرياضيات 1-1', 'اللغة الإنجليزية 1-1', 'الكيمياء 1', 'الأحياء 1', 'التقنية الرقمية 1-1', 'الكفايات اللغوية 1-1', 'التفكير الناقد', 'التربية الصحية والبدنية'],
       2: ['المعرفة المالية', 'الرياضيات 1-2', 'اللغة الإنجليزية 1-2', 'الحديث', 'علم البيئة', 'التقنية الرقمية 1-2', 'الكفايات اللغوية 1-2', 'الفيزياء 1', 'التربية الصحية والبدنية', 'التربية المهنية', 'الدراسات الاجتماعية'] },
  2: { 1: ['الرياضيات 2-1', 'اللغة الإنجليزية 2-1', 'الكيمياء 2-1', 'الأحياء 2-1', 'التاريخ', 'الكفايات اللغوية 2-1', 'الفيزياء 2-1'],
       2: ['الرياضيات 2-2', 'اللغة الإنجليزية 2-2', 'التوحيد', 'الأحياء 2-2', 'التقنية الرقمية 2-2', 'الكيمياء 2-2', 'الفنون', 'اللياقة والثقافة الصحية'] },
  3: { 1: ['الرياضيات 3-1', 'اللغة الإنجليزية 3-1', 'الكيمياء 3', 'علوم الأرض والفضاء', 'التقنية الرقمية 3', 'المجال الاختياري', 'الفيزياء 3', 'التربية الصحية والبدنية', 'البحث ومصادر المعلومات'],
       2: ['الرياضيات 3-2', 'اللغة الإنجليزية 3-2', 'الفقه', 'علوم الأرض والفضاء', 'الدراسات الأدبية', 'المجال الاختياري', 'الفيزياء 3', 'الدراسات النفسية والاجتماعية', 'المواطنة الرقمية', 'الجغرافيا', 'المهارات الحياتية'] }
};
const CURR_TRACKS = ['الذكاء الاصطناعي', 'هندسة البرمجيات', 'علم البيانات', 'إنترنت الأشياء', 'الأمن السيبراني', 'التصميم الهندسي', 'مبادئ العلوم الصحية', 'أنظمة جسم الإنسان', 'الرعاية الصحية', 'مبادئ الإدارة', 'مبادئ الاقتصاد', 'المهارات الإدارية', 'التنمية المستدامة', 'مبادئ القانون', 'السلامة والصحة المهنية', 'التفسير', 'التجويد', 'أصول الفقه', 'الفرائض', 'مصطلح الحديث', 'الأدب العربي', 'البلاغة والنقد'];
function semNo() { const s = (typeof TAB !== 'undefined' && TAB === 'assign' && typeof setMeta === 'function' && typeof ACTIVE !== 'undefined') ? setMeta(ACTIVE).sem : S.s.sem; return /الثاني|2/.test(s) ? 2 : 1; }
function currList(g) { if (+g > 3 || IS_ADULT && !CURR[g]) return [...new Set(S.ta.filter(x => +x.g === +g).map(x => x.sub))]; const a = CURR[g][semNo()], b = CURR[g][semNo() === 1 ? 2 : 1]; return [...a, ...b.filter(x => !a.includes(x)), ...(g > 1 ? CURR_TRACKS : [])]; }

/* ===================== بيان توزيع الدرجات ===================== */
function gsBuiltin() {
  const r1 = ['الكفايات اللغوية', 'الحديث', 'التفكير الناقد', 'الدراسات الاجتماعية', 'التربية المهنية'];
  const t1 = T([
    [H('المواد الدراسية', { rs: 2 }), H('المهام الأدائية', { cs: 2 }), H('المشاركة والتفاعل', { cs: 2 }), H('الاختبارات القصيرة', { rs: 2 }), H('اختبار نهاية الفترة', { rs: 2 }), H('الدرجة النهائية', { rs: 2 })],
    [H('واجبات', { fs: '9pt' }), H('بحوث أو مشروعات أو تقارير', { fs: '9pt' }), H('نشاطات وتطبيقات صفية', { fs: '9pt' }), H('المشاركة', { fs: '9pt' })],
    ...r1.map(n => [L(n), '10', '10', '10', '10', '20', '<b>40</b>', '<b>100</b>'])
  ], { cls: 'dense' }) + `<p class="note" style="text-align:center">الدرجة النهائية = مجموع درجات الفترات ÷ عدد الفترات</p>`;
  const t2 = T([
    [H('المواد الدراسية', { rs: 2 }), H('اختبار نهاية الفصل', { cs: 3 }), H('الدرجة النهائية', { rs: 2 })],
    [H('عملي'), H('شفهي'), H('تحريري')],
    [L('اللغة الإنجليزية'), '–', '20', '<b>80</b>', '<b>100</b>'], [L('الرياضيات'), '–', '–', '<b>100</b>', '<b>100</b>'],
    [L('العلوم الطبيعية (أحياء، فيزياء، كيمياء، علم البيئة)'), '10', '–', '<b>90</b>', '<b>100</b>'], [L('التقنية الرقمية'), '60', '–', '<b>40</b>', '<b>100</b>']
  ], { cls: 'dense' });
  return t1 + sp(6) + t2;
}
function gsContent(compact) {
  const g = S.s.gs || {};
  if (g.src === 'file' && g.file) {
    if (g.file.kind === 'img') return g.file.imgs.map(im => { const w = compact ? 640 : 700, h = Math.round(w * im.h / im.w); const mh = compact ? 380 : 900; const sc = h > mh ? mh / h : 1; return `<p style="text-align:center;margin:2px 0"><img src="${im.src}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}" alt="" style="max-width:100%;height:auto"></p>`; }).join('');
    return g.file.html;
  }
  return gsBuiltin();
}

async function imgToJpeg(src, maxW = 1500) {
  const im = new Image(); im.src = src; await new Promise((r, j) => { im.onload = r; im.onerror = () => j(new Error('تعذرت قراءة الصورة')); });
  // قص الهوامش البيضاء
  const t0 = document.createElement('canvas'); t0.width = im.naturalWidth; t0.height = im.naturalHeight; const tx = t0.getContext('2d'); tx.fillStyle = '#fff'; tx.fillRect(0, 0, t0.width, t0.height); tx.drawImage(im, 0, 0);
  const d = tx.getImageData(0, 0, t0.width, t0.height).data; let x0 = t0.width, y0 = t0.height, x1 = -1, y1 = -1;
  for (let y = 0; y < t0.height; y += 2) for (let x = 0; x < t0.width; x += 2) { const o = (y * t0.width + x) * 4; if (d[o] < 235 || d[o + 1] < 235 || d[o + 2] < 235) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  if (x1 < 0) { x0 = 0; y0 = 0; x1 = t0.width - 1; y1 = t0.height - 1; }
  const pad = 12; x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(t0.width - 1, x1 + pad); y1 = Math.min(t0.height - 1, y1 + pad);
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const sc = Math.min(1, maxW / cw), c = document.createElement('canvas'); c.width = Math.round(cw * sc); c.height = Math.round(ch * sc);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(t0, x0, y0, cw, ch, 0, 0, c.width, c.height);
  return { src: c.toDataURL('image/jpeg', 0.88), w: c.width, h: c.height };
}
async function readStatementFile(file) {
  const buf = new Uint8Array(await file.arrayBuffer());
  if (/\.(png|jpe?g)$/i.test(file.name)) { const url = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(file); }); return { name: file.name, kind: 'img', imgs: [await imgToJpeg(url)] }; }
  if (buf[0] === 0x25 && buf[1] === 0x50) {
    await ensurePdfJs(); const pdf = await pdfjsLib.getDocument({ data: buf, isEvalSupported: false }).promise; const imgs = [];
    for (let i = 1; i <= Math.min(3, pdf.numPages); i++) { const pg = await pdf.getPage(i); const vp0 = pg.getViewport({ scale: 1 }); const vp = pg.getViewport({ scale: 1500 / vp0.width }); const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); await pg.render({ canvasContext: x, viewport: vp }).promise; imgs.push(await imgToJpeg(c.toDataURL('image/png'))); }
    return { name: file.name, kind: 'img', imgs };
  }
  let rows;
  if (buf[0] === 0xD0 && buf[1] === 0xCF) rows = docBinaryRows(buf);
  else {
    const z = XLSX.CFB.read(buf, { type: 'array' }); const f = XLSX.CFB.find(z, 'word/document.xml') || XLSX.CFB.find(z, '/word/document.xml'); if (!f) throw new Error('الملف ليس مستند Word');
    const doc = new DOMParser().parseFromString(new TextDecoder('utf-8').decode(f.content), 'application/xml'); const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
    const txt = el => Array.from(el.getElementsByTagNameNS(W, 't')).map(t => t.textContent).join('');
    let html = '';
    Array.from(doc.getElementsByTagNameNS(W, 'body')[0].children).forEach(el => {
      if (el.localName === 'p') { const t = txt(el).trim(); if (t) html += `<p class="ds"><b>${esc(t)}</b></p>`; }
      else if (el.localName === 'tbl') {
        const trs = Array.from(el.children).filter(x => x.localName === 'tr'); const grid = trs.map(tr => Array.from(tr.children).filter(x => x.localName === 'tc').map(tc => { const gs = tc.getElementsByTagNameNS(W, 'gridSpan')[0], vm = tc.getElementsByTagNameNS(W, 'vMerge')[0]; const sh = tc.getElementsByTagNameNS(W, 'shd')[0]; return { t: Array.from(tc.getElementsByTagNameNS(W, 'p')).map(txt).filter(Boolean).join('<br>'), cs: gs ? +gs.getAttributeNS(W, 'val') || 1 : 1, vm: vm ? (vm.getAttributeNS(W, 'val') || 'continue') : null, bg: sh ? sh.getAttributeNS(W, 'fill') : null }; }));
        // حساب الدمج العمودي
        const pos = grid.map(r => { let c = 0; return r.map(x => { const p = c; c += x.cs; return p; }); });
        grid.forEach((r, ri) => r.forEach((x, ci) => { if (x.vm === 'restart') { let n = 1; for (let k = ri + 1; k < grid.length; k++) { const j = pos[k].indexOf(pos[ri][ci]); if (j >= 0 && grid[k][j].vm === 'continue') n++; else break; } x.rs = n; } }));
        html += T(grid.map(r => r.filter(x => x.vm !== 'continue').map(x => ({ v: esc(x.t).replace(/&lt;br&gt;/g, '<br>'), cs: x.cs, rs: x.rs, bg: x.bg && /^[0-9A-Fa-f]{6}$/.test(x.bg) ? '#' + x.bg : undefined }))), { cls: 'dense' }) + sp(6);
      }
    });
    if (!html) throw new Error('لم يُعثر على محتوى في الملف');
    return { name: file.name, kind: 'html', html };
  }
  return { name: file.name, kind: 'html', html: T(rows.filter(r => r.length > 1).map(r => r.map(c => ({ v: esc(c) })))) };
}

/* ===================== استيراد اللجان ===================== */
function docxRows(buf) {
  const z = XLSX.CFB.read(buf, { type: 'array' }); const f = XLSX.CFB.find(z, 'word/document.xml') || XLSX.CFB.find(z, '/word/document.xml'); if (!f) throw new Error('الملف ليس مستند Word');
  const doc = new DOMParser().parseFromString(new TextDecoder('utf-8').decode(f.content), 'application/xml'); const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  const txt = el => Array.from(el.getElementsByTagNameNS(W, 't')).map(t => t.textContent).join('');
  const rows = [];
  Array.from(doc.getElementsByTagNameNS(W, 'body')[0].children).forEach(el => {
    if (el.localName === 'p') { const t = txt(el).trim(); if (t) rows.push([t]); }
    else if (el.localName === 'tbl') Array.from(el.children).filter(x => x.localName === 'tr').forEach(tr => { const cells = []; Array.from(tr.children).filter(x => x.localName === 'tc').forEach(tc => { const sp = tc.getElementsByTagNameNS(W, 'gridSpan')[0]; const n = sp ? +sp.getAttributeNS(W, 'val') || 1 : 1; cells.push(Array.from(tc.getElementsByTagNameNS(W, 'p')).map(txt).join(' ').trim()); for (let k = 1; k < n; k++) cells.push(''); }); rows.push(cells); });
  });
  return rows;
}
function comColOf(c) {
  c = String(c || '').replace(/\s+/g, ' ').trim(); if (!c || c.length > 30) return null;
  if (/رقم اللجنة|^اللجنة$|^رقم$/.test(c)) return 'no';
  if (/^الدور|مقر اللجنة|^الطابق|^المبنى/.test(c)) return 'fl';
  if (/المقر|الشعبة|القاعة|الفصل/.test(c)) return 'rm';
  if (/أول|اول|الأول/.test(c)) return 'g1'; if (/ثاني|الثاني/.test(c)) return 'g2'; if (/ثالث|الثالث/.test(c)) return 'g3';
  if (/المجموع|العدد الكلي/.test(c)) return 'tot';
  return null;
}
function parseComRows(rows) {
  let map = null; const out = []; let lastFl = '', lastRm = '';
  rows.forEach(r => {
    const cells = r.map(x => String(x == null ? '' : x).trim());
    const cols = cells.map(comColOf);
    if (cols.includes('no') && (cols.includes('g1') || cols.includes('rm') || cols.includes('fl'))) { map = {}; cols.forEach((k, i) => { if (k && map[k] == null) map[k] = i; }); lastFl = ''; lastRm = ''; return; }
    if (!map) return;
    const no = parseInt(toWestern(cells[map.no] || '').replace(/\D/g, ''), 10);
    if (!no || no > 300) return;
    let fl = map.fl != null ? cells[map.fl] : ''; if (fl) lastFl = fl; else fl = lastFl;
    let rm = map.rm != null ? toWestern(cells[map.rm]) : ''; if (rm) lastRm = rm; else if (lastRm && !/^\d+$/.test(lastRm)) rm = lastRm;
    const num = k => map[k] != null ? (parseInt(toWestern(cells[map[k]]).replace(/\D/g, ''), 10) || 0) : null;
    out.push({ no, fl, rm, c: { 1: num('g1'), 2: num('g2'), 3: num('g3') } });
  });
  return out;
}
function blockAssign(data, labels, rowH) {
  const n = data.length, k = labels.length; let res = new Array(n).fill('');
  if (!k) return res;
  if (k > n) return data.map(d => labels.reduce((b, l) => Math.abs(l.y - d.y) < Math.abs(b.y - d.y) ? l : b, labels[0]).s);
  const INF = 1e18; const dp = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(INF)); const from = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(0)); dp[0][0] = 0;
  for (let j = 1; j <= k; j++) for (let i = j; i <= n; i++) for (let a = j - 1; a < i; a++) { if (dp[j - 1][a] === INF) continue; const c = dp[j - 1][a] + ((data[a].y + data[i - 1].y) / 2 - labels[j - 1].y) ** 2; if (c < dp[j][i]) { dp[j][i] = c; from[j][i] = a; } }
  let i = n; for (let j = k; j >= 1; j--) { const a = from[j][i]; for (let r = a; r < i; r++) res[r] = labels[j - 1].s; i = a; }
  return res;
}
/* خطوط الجدول الأفقية من رسومات PDF (حدود الخلايا) */
async function pdfHLines(page) {
  const O = pdfjsLib.OPS; const ol = await page.getOperatorList(); const out = [];
  let m = [1, 0, 0, 1, 0, 0]; const st = [];
  const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
  const ap = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  for (let k = 0; k < ol.fnArray.length; k++) {
    const fn = ol.fnArray[k], a = ol.argsArray[k];
    if (fn === O.save) st.push(m.slice()); else if (fn === O.restore) m = st.pop() || [1, 0, 0, 1, 0, 0]; else if (fn === O.transform) m = mul(m, a);
    else if (fn === O.constructPath) {
      const ops = a[0], args = a[1]; let j = 0, cur = null;
      for (const op of ops) {
        if (op === O.rectangle) { const [x, y, w, h] = args.slice(j, j + 4); j += 4; const p1 = ap(x, y), p2 = ap(x + w, y + h); const x0 = Math.min(p1[0], p2[0]), x1 = Math.max(p1[0], p2[0]), y0 = Math.min(p1[1], p2[1]), y1 = Math.max(p1[1], p2[1]); if (y1 - y0 < 3 && x1 - x0 > 4) out.push({ y: (y0 + y1) / 2, x0, x1 }); else if (x1 - x0 > 4 && y1 - y0 >= 3) { out.push({ y: y0, x0, x1 }); out.push({ y: y1, x0, x1 }); } }
        else if (op === O.moveTo) { cur = ap(args[j], args[j + 1]); j += 2; }
        else if (op === O.lineTo) { const q = ap(args[j], args[j + 1]); j += 2; if (cur && Math.abs(q[1] - cur[1]) < 1 && Math.abs(q[0] - cur[0]) > 4) out.push({ y: (q[1] + cur[1]) / 2, x0: Math.min(q[0], cur[0]), x1: Math.max(q[0], cur[0]) }); cur = q; }
        else if (op === O.curveTo) j += 6; else if (op === O.curveTo2 || op === O.curveTo3) j += 4;
      }
    }
  }
  return out;
}
/* إسناد عناوين الخلايا المدمجة عبر حدود الجدول؛ يرجع null إذا لم تكفِ الحدود */
function assignByLines(hl, x, data, labels) {
  if (!hl || !hl.length || !labels.length) return null;
  const ys = hl.filter(l => l.x0 - 1 <= x && l.x1 + 1 >= x).map(l => l.y).sort((a, b) => b - a);
  const u = []; ys.forEach(y => { if (!u.length || u[u.length - 1] - y > 1.5) u.push(y); });
  if (u.length < 2) return null;
  const band = y => u.filter(v => v > y).length;
  const lab = new Map(); labels.slice().sort((a, b) => b.y - a.y).forEach(l => { const k = band(l.y); lab.set(k, lab.has(k) ? lab.get(k) + ' ' + l.s : l.s); });
  const res = data.map(d => lab.get(band(d.y)) || '');
  const covered = res.filter(Boolean).length;
  const usedBands = new Set(data.map(d => band(d.y)));
  if ([...lab.keys()].some(k => !usedBands.has(k))) return null;
  if (covered < data.length * 0.6) return null;
  return res;
}
function lineSegments(items, gap) { gap = gap || 2.5;
  const arr = items.slice().sort((a, b) => b.x0 + b.w - (a.x0 + a.w)); const segs = [];
  arr.forEach(it => { const last = segs[segs.length - 1]; const gp = last ? last.x0 - (it.x0 + it.w) : 0; if (last && gp < gap) { last.s += (gp > 1.2 && !/\s$/.test(last.s) && !/^\s/.test(it.s) ? ' ' : '') + it.s; last.x0 = Math.min(last.x0, it.x0); } else segs.push({ s: it.s, x0: it.x0, x1: it.x0 + it.w }); });
  segs.forEach(g => { g.s = g.s.replace(/\s+/g, ' ').trim(); g.x = (g.x0 + g.x1) / 2; });
  return segs.filter(g => g.s);
}
async function pdfComRows(buf) {
  await ensurePdfJs();
  const pdf = await pdfjsLib.getDocument({ data: buf, isEvalSupported: false, disableFontFace: true }).promise; const out = [];
  const norm = t => toWestern(greekAr(t).normalize('NFKC')).replace(/[\u0000-\u001f]/g, '').replace(/\s+/g, ' ');
  for (let pn = 1; pn <= pdf.numPages; pn++) {
    const page = await pdf.getPage(pn); const tc = await page.getTextContent({ disableNormalization: true });
    const items = tc.items.map(it => ({ s: norm(it.str), x0: it.transform[4], w: it.width || 0, y: it.transform[5] })).filter(i => i.s.trim() || i.s === ' ');
    items.sort((a, b) => b.y - a.y);
    const lines = []; items.forEach(it => { const l = lines.find(l => Math.abs(l.y - it.y) < 6); if (l) { l.items.push(it); l.y = l.items.reduce((a, b) => a + b.y, 0) / l.items.length; } else lines.push({ y: it.y, items: [it] }); });
    lines.sort((a, b) => b.y - a.y); lines.forEach(l => l.segs = lineSegments(l.items));
    const hIdx = lines.findIndex(l => l.segs.some(i => /اللجنة/.test(i.s)) && l.segs.some(i => ['g1', 'rm', 'fl'].includes(comColOf(i.s))));
    if (hIdx < 0) continue; const H = lines[hIdx];
    const anc = {}; lines.filter(l => Math.abs(l.y - H.y) < 16).sort((a, b) => Math.abs(a.y - H.y) - Math.abs(b.y - H.y)).flatMap(l => l.segs).forEach(i => { const k = comColOf(i.s); if (k && anc[k] == null) anc[k] = i.x; });
    if (anc.no == null) continue;
    const keys = Object.keys(anc); const colOf = x => keys.reduce((b, k) => Math.abs(anc[k] - x) < Math.abs(anc[b] - x) ? k : b, keys[0]);
    const body = lines.filter(l => l.y < H.y - 6 && !l.segs.every(g => /عدد الطلاب|^اللجنة$/.test(g.s))).map(l => { const c = {}; l.segs.forEach(i => { const k = colOf(i.x); c[k] = c[k] ? c[k] + ' ' + i.s : i.s; }); return { y: l.y, c }; });
    const data = body.filter(r => /^\d{1,3}$/.test((r.c.no || '').trim()));
    if (!data.length) continue;
    const gaps = data.slice(1).map((r, i) => data[i].y - r.y).sort((a, b) => a - b); const rowH = gaps.length ? gaps[Math.floor(gaps.length / 2)] : 18;
    const top = data[0].y + rowH * 0.8, bot = data[data.length - 1].y - rowH * 0.8;
    const lab = body.filter(r => r.c.fl && r.y <= top && r.y >= bot && !/\d{3,}/.test(r.c.fl)).map(r => ({ y: r.y, s: r.c.fl }));
    const hl = await pdfHLines(page);
    const fls = (anc.fl != null && assignByLines(hl, anc.fl, data, lab)) || blockAssign(data, lab, rowH);
    out.push(['رقم اللجنة', 'الدور', 'المقر', 'أول', 'ثاني', 'ثالث']);
    data.forEach((d, i) => out.push([d.c.no, fls[i] || '', d.c.rm || '', d.c.g1 || '', d.c.g2 || '', d.c.g3 || '']));
  }
  return out;
}
async function readComFile(file) {
  const buf = new Uint8Array(await file.arrayBuffer());
  let rows;
  if (buf[0] === 0x25 && buf[1] === 0x50) rows = await pdfComRows(buf);
  else if (buf[0] === 0xD0 && buf[1] === 0xCF && /\.doc$/i.test(file.name)) rows = docBinaryRows(buf);
  else if (/\.docx$/i.test(file.name)) rows = docxRows(buf);
  else { const wb = XLSX.read(buf, { type: 'array' }); rows = []; wb.SheetNames.forEach(n => { rows = rows.concat(XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' })); }); }
  const list = parseComRows(rows);
  if (!list.length) throw new Error('لم يُعثر على جدول فيه عمود «رقم اللجنة». تأكد أن الملف يحتوي جدول اللجان.');
  return list;
}
function applyComList(list) {
  const hasCounts = list.some(x => G.some(g => x.c[g] != null && x.c[g] > 0));
  if (hasCounts) {
    S.com = list.sort((a, b) => a.no - b.no).map(x => { const c = {}; G.forEach(g => c[g] = x.c[g] || 0); const old = S.com.find(y => +y.no === x.no); return { no: x.no, fl: x.fl || (old ? old.fl : ''), rm: x.rm || (old ? old.rm : ''), cap: G.reduce((a, g) => a + c[g], 0), c }; });
    S.distributed = false; S.students.forEach(x => { x.com = null; x.seat = null; });
    return `استُورد ${S.com.length} لجنة بأعدادها (أول ${comTotals()[1]}، ثاني ${comTotals()[2]}، ثالث ${comTotals()[3]}).`;
  }
  let upd = 0, add = 0;
  list.forEach(x => { const old = S.com.find(y => +y.no === x.no); if (old) { if (x.fl) old.fl = x.fl; if (x.rm) old.rm = x.rm; upd++; } else { S.com.push({ no: x.no, fl: x.fl, rm: x.rm, cap: 30, c: G9o(0) }); add++; } });
  S.com.sort((a, b) => a.no - b.no);
  return `استُوردت مقرات اللجان: حُدّثت ${upd} لجنة${add ? ` وأضيفت ${add}` : ''} (الأعداد الحالية لم تتغير).`;
}

/* ===================== إسناد المعلمين ===================== */
const KEY_H = ['عدد الحصص', 'الحصص', 'النصاب'];
const KEY_T = ['اسم المعلم', 'المعلم', 'المعلمة', 'اسم الموظف'], KEY_SUB = ['المادة', 'المقرر', 'المواد', 'اسم المادة'], KEY_G = ['رقم الصف', 'الصف', 'المرحلة'], KEY_SEC = ['الشعب', 'الشعبة', 'الفصل', 'الفصول'];
function gradeMarker(t) {
  t = String(t || '');
  if (/الصف\s*الأول|الصف\s*الاول|أول\s*ثانوي|اول\s*ثانوي/.test(t)) return 1;
  if (/الصف\s*الثاني|ثاني\s*ثانوي/.test(t)) return 2;
  if (/الصف\s*الثالث|ثالث\s*ثانوي/.test(t)) return 3;
  return 0;
}
function cellHas(c, keys) { const v = String(c || '').replace(/\s+/g, ' ').trim(); return v.length < 30 && keys.some(k => v.includes(k)); }
function parseAssignRows(rows) {
  const out = []; let map = null, curG = 0, lastSub = '', lastG = 0;
  rows.forEach(r => {
    const cells = r.map(x => String(x == null ? '' : x).trim());
    const filled = cells.filter(Boolean);
    if (!filled.length) return;
    const tI = cells.findIndex(c => cellHas(c, KEY_T)), sI = cells.findIndex(c => cellHas(c, KEY_SUB));
    if (tI >= 0 && sI >= 0 && tI !== sI) {
      map = { t: tI, sub: sI, g: cells.findIndex((c, i) => i !== sI && cellHas(c, KEY_G)), sec: cells.findIndex((c, i) => i !== sI && i !== tI && cellHas(c, KEY_SEC)), p: cells.findIndex(c => c === 'البرنامج'), h: cells.findIndex((c, i) => i !== tI && i !== sI && cellHas(c, KEY_H)) };
      if (map.g >= 0 && map.g === map.sec) map.g = -1;
      lastSub = ''; return;
    }
    if (filled.length === 1 || !map) { const gm = gradeMarker(filled.join(' ')); curG = gm || (filled.join(' ') === 'بدون صف' ? 0 : curG); if (gm) lastSub = ''; return; }
    const t = (cells[map.t] || '').replace(/\s+/g, ' ');
    let sub = (cells[map.sub] || '').replace(/\s+/g, ' '); if (sub) lastSub = sub; else sub = lastSub;
    if (!t || !sub || cellHas(t, KEY_T)) return;
    let g = map.g >= 0 ? gradeFromCode(cells[map.g]) : 0; if (!g && !curG && map.g >= 0 && !cells[map.g]) g = lastG;
    const nums = (toWestern(map.sec >= 0 ? cells[map.sec] : '').match(/\d+/g) || []).map(Number);
    if (!g) g = curG;
    if (!g && nums.length) g = nums.every(n => n >= 21) ? 3 : nums.every(n => n >= 11) ? 2 : 0;
    if (!g) { const dg = (toWestern(sub).match(/\d/) || [])[0]; if (dg && +dg >= 1 && +dg <= 3) g = +dg; }
    if (!g) return;
    lastG = g;
    const off = +S.s.secOff[g] || 0;
    const secs = [...new Set(nums.map(n => (off && n < 10) ? n + off : n))].sort((a, b) => a - b);
    const prog = (map.p >= 0 ? cells[map.p] : '') || progOf(sub) || '';
    if (/^ن(شاط)?$/.test(sub.trim()) || ['عوق بصري', 'فكري', 'نشاط'].includes(prog)) return; // تجاوز برامج العوق البصري والفكري وحصص النشاط
    const hh = map.h >= 0 ? (toWestern(cells[map.h]).match(/\d+/) || [''])[0] : '';
    out.push({ g, sub: spaceNum(toWestern(sub)), sec: secs.join('-'), t, prog, h: hh });
  });
  // دمج تكرار نفس المعلم والمادة
  const m = new Map();
  out.forEach(x => { const k = x.g + '|' + normName(x.sub) + '|' + normName(x.t) + '|' + (x.prog || ''); if (m.has(k)) { const y = m.get(k); const all = [...new Set((y.sec + '-' + x.sec).split('-').filter(Boolean).map(Number))].sort((a, b) => a - b); y.sec = all.join('-'); } else m.set(k, x); });
  return [...m.values()].sort((a, b) => gi(a.g) - gi(b.g));
}
/* ---- قراءة Word القديم (.doc) ---- */
function docBinaryRows(buf) {
  let cfb; try { cfb = XLSX.CFB.read(buf, { type: 'array' }); } catch (e) { throw new Error('تعذرت قراءة ملف Word'); }
  const get = n => { const f = XLSX.CFB.find(cfb, n) || XLSX.CFB.find(cfb, '/' + n); return f ? new Uint8Array(f.content) : null; };
  const wd = get('WordDocument'); if (!wd) throw new Error('ملف Word غير صالح');
  const dv = new DataView(wd.buffer, wd.byteOffset, wd.byteLength);
  const tbl = get((dv.getUint16(0x0A, true) & 0x0200) ? '1Table' : '0Table'); if (!tbl) throw new Error('ملف Word غير مدعوم');
  const fcClx = dv.getUint32(0x01A2, true), lcbClx = dv.getUint32(0x01A6, true);
  const tv = new DataView(tbl.buffer, tbl.byteOffset, tbl.byteLength);
  let pos = fcClx, end = fcClx + lcbClx, text = '';
  while (pos < end) {
    const t = tbl[pos];
    if (t === 1) { pos += 3 + tv.getUint16(pos + 1, true); continue; }
    if (t !== 2) break;
    const lcb = tv.getUint32(pos + 1, true), st = pos + 5, n = (lcb - 4) / 12;
    for (let i = 0; i < n; i++) {
      const cp0 = tv.getUint32(st + i * 4, true), cp1 = tv.getUint32(st + (i + 1) * 4, true);
      let fc = tv.getUint32(st + (n + 1) * 4 + i * 8 + 2, true);
      const comp = (fc & 0x40000000) !== 0; fc &= 0x3FFFFFFF;
      const len = cp1 - cp0;
      if (comp) { const o = fc / 2; for (let k = 0; k < len; k++) text += String.fromCharCode(wd[o + k]); }
      else { for (let k = 0; k < len; k++) text += String.fromCharCode(dv.getUint16(fc + k * 2, true)); }
    }
    break;
  }
  if (!text) throw new Error('لم يُعثر على نص في ملف Word');
  // تقسيم النص إلى فقرات وخلايا جداول (0x07 نهاية خلية/صف)
  const rows = []; let row = [], b = '', k = 0, prev7 = false;
  for (const ch of text) {
    if (ch === '\x07') {
      if (b.trim() === '' && prev7 && row.length && (!k || row.length >= k)) { if (!k) k = row.length; rows.push(row.slice(0, k)); row = []; b = ''; prev7 = false; continue; }
      row.push(b.trim()); b = ''; prev7 = true; continue;
    }
    prev7 = false;
    if (ch === '\r') { if (!row.length) { if (b.trim()) rows.push([b.trim()]); b = ''; k = 0; } else b += ' '; continue; }
    if (ch.charCodeAt(0) < 32 && ch !== '\t') continue;
    b += ch;
  }
  return rows;
}
/* ---- قراءة PDF (طبقة النص) ---- */
async function ensureLib(id, file, ok) {
  if (ok()) return;
  const el = document.getElementById(id);
  if (el) { const code = new TextDecoder('utf-8').decode(Uint8Array.from(atob(el.textContent.trim()), c => c.charCodeAt(0))); const sc = document.createElement('script'); sc.textContent = code; document.head.appendChild(sc); }
  else await new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = file; sc.onload = res; sc.onerror = () => rej(new Error('تعذر تحميل مكتبة PDF')); document.head.appendChild(sc); });
  if (!ok()) throw new Error('تعذر تشغيل مكتبة PDF');
}
let PDF_BUSY = false;
/* html2canvas لا يفهم ألوان CSS الحديثة (color-mix / color() / oklch / lab) التي يحسبها Safari — نحوّلها إلى rgba قبل الرسم */
const H2C_RX = /(?:color-mix|color|oklch|oklab|lab|lch|hwb)\((?:[^()]|\([^()]*\))*\)/g, H2C_C = {};
function h2cRgb(v) { if (H2C_C[v]) return H2C_C[v]; let out = 'rgba(0,0,0,0)'; try { const c = h2cRgb.c || (h2cRgb.c = document.createElement('canvas')); c.width = c.height = 1; const x = c.getContext('2d', { willReadFrequently: true }); x.clearRect(0, 0, 1, 1); x.fillStyle = '#000'; x.fillStyle = v; x.fillRect(0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; out = `rgba(${d[0]},${d[1]},${d[2]},${(d[3] / 255).toFixed(3)})`; } catch (e) { } return (H2C_C[v] = out); }
function h2cFix(doc, root) { try { const win = doc.defaultView || window, P = ['color', 'background-color', 'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color', 'outline-color', 'text-decoration-color', 'column-rule-color', 'caret-color', 'fill', 'stroke', 'box-shadow', 'text-shadow', 'background-image'];
  const els = [root, ...root.querySelectorAll('*')]; for (const el of els) { const cs = win.getComputedStyle(el); for (const p of P) { const v = cs.getPropertyValue(p); if (v && /(?:color-mix|color|oklch|oklab|lab|lch|hwb)\(/.test(v)) { const nv = v.replace(H2C_RX, m => h2cRgb(m)); el.style.setProperty(p, /(?:color-mix|color|oklch|oklab|lab|lch|hwb)\(/.test(nv) ? (p.includes('shadow') || p === 'background-image' ? 'none' : 'inherit') : nv, 'important'); } } } } catch (e) { console.warn('h2cFix', e); } }
async function downloadPdf(groups, name, opt) {
  if (PDF_BUSY) return; PDF_BUSY = true; let OUT = null;
  const pages = groups.flatMap(g => g.pages.map(pg => ({ pg, land: !!g.land })));
  if (!pages.length) { PDF_BUSY = false; return toast('لا توجد صفحات', true); }
  const box = document.createElement('div'); box.className = 'pdfstage'; document.body.appendChild(box);
  const bar = $('#pdfProg'); bar.hidden = false;
  try {
    await ensureLib('h2c-src', 'html2canvas.min.js', () => !!window.html2canvas);
    await ensureLib('jspdf-src', 'jspdf.umd.min.js', () => !!(window.jspdf && window.jspdf.jsPDF));
    try { await document.fonts.ready; } catch (e) { }
    let doc = null;
    for (let i = 0; i < pages.length; i++) {
      $('#pdfProgT').textContent = `جارٍ تجهيز ملف PDF… صفحة ${i + 1} من ${pages.length}`; $('#pdfProgB').style.width = Math.round((i / pages.length) * 100) + '%';
      box.innerHTML = pageWrap(pages[i].pg, pages[i].land);
      const el = box.firstElementChild; el.style.zoom = '';
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let tn; while ((tn = tw.nextNode())) { const v = tn.nodeValue; const nv = fixAr(toWestern(v)).replace(/[\u064B-\u0652\u0670\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '').replace(/([\u0600-\u06FF])(\d)/g, '$1 $2').replace(/(\d)([\u0600-\u06EF])/g, '$1 $2'); if (nv !== v) tn.nodeValue = nv; }
      /* سفاري: الكلمة التالية لسطر جديد داخل النص تتشوه عند الالتقاط — كل سطر عنصر مستقل */
      { const nl = []; const w2 = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let t2; while ((t2 = w2.nextNode())) if (t2.nodeValue.includes('\n') && t2.nodeValue.trim() && t2.parentElement && /pre/.test(getComputedStyle(t2.parentElement).whiteSpace)) nl.push(t2);
        nl.forEach(t => { const f = document.createDocumentFragment(); t.nodeValue.split('\n').forEach(l => { if (!l.trim()) return; const d = document.createElement('div'); d.textContent = l.trim(); f.appendChild(d); }); t.replaceWith(f); }); }
      const imgs = $$('img', el); await Promise.all(imgs.map(im => im.complete ? 1 : new Promise(r => { im.onload = r; im.onerror = r; })));
      layoutPages([el]); if (window.portAutoFit) portAutoFit(el);
      const cv = await html2canvas(el, { scale: (opt && opt.scale) || 2, backgroundColor: '#ffffff', logging: false, useCORS: true, onclone: h2cFix });
      const land = pages[i].land, W = land ? 297 : 210, Hh = land ? 210 : 297;
      if (!doc) doc = new window.jspdf.jsPDF({ orientation: land ? 'l' : 'p', unit: 'mm', format: 'a4', compress: true });
      else doc.addPage('a4', land ? 'l' : 'p');
      let w = W, h = cv.height * W / cv.width; if (h > Hh) { h = Hh; w = cv.width * Hh / cv.height; }
      doc.addImage(cv.toDataURL('image/jpeg', (opt && opt.q) || 0.9), 'JPEG', (W - w) / 2, 0, w, h, undefined, 'FAST');
      try { const R0 = el.getBoundingClientRect(); $$('[data-lnk]', el).forEach(n => { const r = n.getBoundingClientRect(); if (!r.width || !R0.width) return; const k = w / R0.width; doc.link((W - w) / 2 + (r.left - R0.left) * k, (r.top - R0.top) * k, r.width * k, r.height * k, { url: n.dataset.lnk }); }); } catch (e) { }
      cv.width = cv.height = 0; await new Promise(r => setTimeout(r, 0));
    }
    $('#pdfProgB').style.width = '100%';
    if (opt && opt.blob) OUT = doc.output('blob'); else download(doc.output('blob'), name + '.pdf');
  } catch (e) { console.error(e); toast('تعذر إنشاء PDF: ' + (e.message || e), true); }
  finally { box.remove(); bar.hidden = true; PDF_BUSY = false; }
  return OUT;
}
async function ensurePdfJs() {
  if (window.pdfjsLib) return;
  const inject = code => { const sc = document.createElement('script'); sc.textContent = code; document.head.appendChild(sc); };
  const w = document.getElementById('pdfworker-src'), m = document.getElementById('pdfjs-src');
  const dec = el => new TextDecoder('utf-8').decode(Uint8Array.from(atob(el.textContent.trim()), c => c.charCodeAt(0)));
  if (w && m) { inject(dec(w)); inject(dec(m)); }
  else {
    const load = src => new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = src; sc.onload = res; sc.onerror = () => rej(new Error('تعذر تحميل قارئ PDF')); document.head.appendChild(sc); });
    await load('pdf.worker.min.js'); await load('pdf.min.js');
  }
  if (!window.pdfjsLib) throw new Error('تعذر تشغيل قارئ PDF');
  /* خرائط الأحرف والخطوط القياسية. خطوط الملف تُحمَّل كما هي (أدق للعربية)، وما يرفضه المتصفح منها يرسمه pdf.js من مخططاته تلقائياً؛ والعرض البديل متاح يدوياً في العارض */
  if (!pdfjsLib.__kzOpt) { const g0 = pdfjsLib.getDocument.bind(pdfjsLib), base = new URL('pdfjs/', location.href).href; pdfjsLib.getDocument = function (src) { const o = (src && typeof src === 'object' && !(src instanceof Uint8Array) && !(src instanceof ArrayBuffer)) ? src : { data: src }; return g0(Object.assign({ cMapUrl: base + 'cmaps/', cMapPacked: true, standardFontDataUrl: base + 'standard_fonts/', useSystemFonts: true, fontExtraProperties: true }, o)); }; pdfjsLib.__kzOpt = 1; }
}
function spaceNum(t) { return String(t || '').replace(/([\u0600-\u06FF])(\d)/g, '$1 $2').replace(/\s+/g, ' ').trim(); }
function progOf(t) { t = String(t || ''); return /بصري/.test(t) ? 'عوق بصري' : /فكري/.test(t) ? 'فكري' : /النشاط|نشاط/.test(t) ? 'نشاط' : null; }
async function pdfAssignRows(buf) {
  await ensurePdfJs();
  const pdf = await pdfjsLib.getDocument({ data: buf, isEvalSupported: false, disableFontFace: true }).promise;
  const out = [];
  const norm = t => toWestern(greekAr(t).normalize('NFKC')).replace(/\s+/g, ' ').trim();
  const joinIt = arr => arr.reduce((acc, it, i) => { if (!i) return it.s; const prev = arr[i - 1]; const gap = prev.x0 - (it.x0 + it.w); return acc + (gap < 1.2 ? '' : ' ') + it.s; }, '');
  for (let pn = 1; pn <= pdf.numPages; pn++) {
    const page = await pdf.getPage(pn); const tc = await page.getTextContent({ disableNormalization: true }); let HL = null; try { HL = await pdfHLines(page); } catch (e) { HL = null; }
    const items = tc.items.map(it => ({ s: norm(it.str), x0: it.transform[4], x: it.transform[4] + (it.width || 0) / 2, y: it.transform[5], w: it.width || 0 })).filter(it => it.s);
    if (!items.length) continue;
    items.sort((a, b) => b.y - a.y);
    const lines = []; items.forEach(it => { const l = lines.find(l => Math.abs(l.y - it.y) < 6); if (l) { l.items.push(it); l.y = l.items.reduce((a, b) => a + b.y, 0) / l.items.length; } else lines.push({ y: it.y, items: [it] }); });
    lines.sort((a, b) => b.y - a.y);
    lines.forEach(l => { l.items.sort((a, b) => b.x - a.x); l.text = joinIt(l.items); });
    const isHead = l => l.items.some(i => /^(اسم )?المعلم(ة)?$/.test(i.s)) && l.items.some(i => /^(المقرر|الماده|المادة|الشعبة|الشعب|الفصل)$/.test(i.s));
    const hIdx = lines.findIndex(isHead);
    if (hIdx < 0) continue;
    const H = lines[hIdx];
    const pre = lines.slice(0, hIdx).map(l => l.text).join(' ');
    let curG = lines.slice(0, hIdx).map(l => gradeMarker(l.text)).filter(Boolean).pop() || 0;
    let curP = progOf(lines.slice(0, hIdx).filter(l => /توزيع|توقيع|حصص|جدول/.test(l.text)).map(l => l.text).join(' ')) || '';
    const anc = {};
    lines.filter(l => Math.abs(l.y - H.y) < 14).flatMap(l => l.items).forEach(i => {
      if (/^(اسم )?المعلم(ة)?$/.test(i.s)) anc.t = i.x; else if (/المقرر|الماده|المادة/.test(i.s)) anc.sub = i.x; else if (/الشعب|الفصل|الفصول/.test(i.s)) anc.sec = i.x;
      else if (/الحصص|عدد/.test(i.s)) anc.n = i.x; else if (/ملاحظ|التوقيع/.test(i.s)) anc.note = i.x; else if (/^الصف$/.test(i.s)) anc.g = i.x;
    });
    if (anc.t == null || anc.sec == null) continue;
    const keys = Object.keys(anc);
    const colOf = x => keys.reduce((b, k) => Math.abs(anc[k] - x) < Math.abs(anc[b] - x) ? k : b, keys[0]);
    // تقسيم الجسم إلى مقاطع عند عناوين الصفوف داخل الجدول
    const segs = [{ g: curG, p: curP, rows: [] }];
    lines.filter(l => l.y < H.y - 6 && !(Math.abs(l.y - H.y) < 14 && l.items.every(i => /عدد|الحصص|ملاحظ/.test(i.s)))).forEach(l => {
      const gm = gradeMarker(l.text);
      if (gm && /ثانوي/.test(l.text) && l.text.length > 12) { segs.push({ g: gm, p: progOf(l.text) ?? segs[segs.length - 1].p, rows: [] }); return; }
      const g = {}; l.items.forEach(i => { const k = colOf(i.x); (g[k] = g[k] || []).push(i); }); const c = {}; Object.keys(g).forEach(k => c[k] = joinIt(g[k]));
      const sy = g.sub ? g.sub.reduce((a, b) => a + b.y, 0) / g.sub.length : l.y;
      segs[segs.length - 1].rows.push({ y: l.y, sy, c });
    });
    segs.forEach(seg => {
      const body = seg.rows;
      const data = body.filter(r => r.c.t && r.c.sec && /^[\d\s\-–_/,،]+$/.test(r.c.sec) && !/وكيل|مدير/.test(r.c.t));
      if (!data.length) return;
      const gaps = data.slice(1).map((r, i) => data[i].y - r.y); const sg = gaps.slice().sort((a, b) => a - b); const rowH = sg.length ? sg[Math.floor(sg.length / 2)] : 20;
      body.filter(r => r.c.t && !r.c.sec && !r.c.sub).forEach(r => { const near = data.reduce((b, d) => Math.abs(d.y - r.y) < Math.abs(b.y - r.y) ? d : b, data[0]); if (Math.abs(near.y - r.y) < rowH * 0.7) near.c.t = r.y > near.y ? r.c.t + ' ' + near.c.t : near.c.t + ' ' + r.c.t; });
      const top = data[0].y + rowH * 0.8, bot = data[data.length - 1].y - rowH * 0.8;
      let labels = body.filter(r => r.c.sub && r.y <= top && r.y >= bot && !/وكيل|مدير/.test(r.c.sub)).map(r => ({ y: r.sy, s: r.c.sub }));
      const byLines = anc.sub != null ? assignByLines(HL, anc.sub, data, labels) : null;
      const onRow = y => data.some(d => Math.abs(d.y - y) < 3); const merged = []; labels.forEach(l => { const pv = merged[merged.length - 1]; if (pv && pv.yl - l.y < rowH * 0.88) { pv.s += ' ' + l.s; pv.y = (pv.y0 + l.y) / 2; pv.yl = l.y; } else merged.push({ ...l, y0: l.y, yl: l.y }); });
      labels = merged;
      const n = data.length, k = labels.length;
      let subOf = new Array(n).fill('');
      if (byLines) subOf = byLines; else {
      // فواصل الكتل: فجوات أكبر من المعتاد بين الأسطر
      const big = gaps.map((g, i) => g > rowH * 1.18 ? i + 1 : -1).filter(i => i > 0);
      if (k && big.length + 1 === k) {
        const bounds = [0, ...big, n];
        for (let j = 0; j < k; j++) for (let r = bounds[j]; r < bounds[j + 1]; r++) subOf[r] = labels[j].s;
      } else if (k && k <= n) {
        const INF = 1e18; const dp = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(INF)); const from = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(0)); dp[0][0] = 0;
        const bigSet = new Set(big);
        for (let j = 1; j <= k; j++) for (let i = j; i <= n; i++) for (let a = j - 1; a < i; a++) {
          if (dp[j - 1][a] === INF) continue;
          const mid = (data[a].y + data[i - 1].y) / 2; let c = dp[j - 1][a] + (mid - labels[j - 1].y) ** 2;
          for (let r = a + 1; r < i; r++) if (bigSet.has(r)) c += rowH * rowH; // لا تعبر فاصلاً واضحاً
          if (c < dp[j][i]) { dp[j][i] = c; from[j][i] = a; }
        }
        let i = n; for (let j = k; j >= 1; j--) { const a = from[j][i]; for (let r = a; r < i; r++) subOf[r] = labels[j - 1].s; i = a; }
      } else if (k) subOf = data.map(d => labels.reduce((b, l) => Math.abs(l.y - d.y) < Math.abs(b.y - d.y) ? l : b, labels[0]).s);
      }
      out.push([seg.g ? GNAME[seg.g] : 'بدون صف']);
      out.push(['المادة', 'اسم المعلم', 'الشعب', 'البرنامج', 'عدد الحصص']);
      data.forEach((d, i) => out.push([subOf[i] || d.c.sub || '', d.c.t, d.c.sec, seg.p || '', d.c.n || '']));
    });
  }
  if (!out.some(r => r.length > 1)) throw new Error('لم يُعثر على جدول إسناد في ملف PDF. إن كان الملف صورة ممسوحة ضوئياً فاحفظه من Word أو Excel ثم ارفعه.');
  return out;
}
/* ===================== رفع قائمة المعلمين (Excel / Word / PDF / نص) ===================== */
/* بعض تقارير نور PDF: الحروف العربية مرمّزة في نطاق اليونانية (أشكال العرض مُزاحة) ومعكوسة — نفكّها قبل أي معالجة */
function greekAr(t) { t = String(t); if (!/[\u0370-\u03FF]/.test(t) || /[a-z]{3}/i.test(t.replace(/[\u0370-\u03FF]/g, ''))) return t;
  const m = [...t].map(c => { const k = c.charCodeAt(0); return k >= 0x0370 && k <= 0x03FF ? String.fromCharCode(k + 0xFB00) : c === 'ௌ' ? 'ﷲ' : c; });
  if (/\d/.test(t)) return m.join('');
  return m.reverse().join('').normalize('NFKC'); }
/* فصل الكلمات الملتصقة في تقارير نور المفكوكة (المسارالعام ← المسار العام) بقاموس كلمات التقرير فقط — آمن ولا يمس غيرها */
const AR_DICT = ['المسار','مسار','العام','عوق','بصري','الحاسب','والهندسة','الهندسة','و','السنة','المشتركة','امريكي','سنوي','الاول','الأول','الثاني','الثالث','الثانوي','المتوسط','الابتدائي','المجموع','الكلي','أعداد','اعداد','المحولين','من','الى','إلى','المدرسة','الطلاب','المطوي','قيدهم','منتظم','منتسب','كلي','مدير','غير','سعودي','الصف','الفصل','المرحلة','نظام','الفصلي','السنوي','تعليم','الكبار','مستمر','التعليم','المستمر','عام','حاسب','وهندسة','الإدارة','العامة','تحفيظ','القرآن','الكريم','شرعي','الشرعي','إدارة','الأعمال','الصحة','والحياة','بنين'];
function arSplit(w) { if (w.length < 6 || AR_DICT.includes(w)) return w; const n = w.length, best = Array(n + 1).fill(null); best[0] = [];
  for (let i = 0; i < n; i++) if (best[i]) for (const d of AR_DICT) if (w.startsWith(d, i) && (!best[i + d.length] || best[i + d.length].length > best[i].length + 1)) best[i + d.length] = best[i].concat(d);
  return best[n] ? best[n].join(' ').replace(/(^| )و (\S)/g, '$1و$2') : w; }
async function pdfLineRows(buf) {
  await ensurePdfJs();
  const pdf = await pdfjsLib.getDocument({ data: buf, isEvalSupported: false, disableFontFace: true }).promise; const out = [];
  const norm = t => toWestern(greekAr(t).normalize('NFKC')).replace(/[\u0000-\u001f]/g, '').replace(/\s+/g, ' ');
  for (let pn = 1; pn <= pdf.numPages; pn++) {
    const page = await pdf.getPage(pn); const tc = await page.getTextContent({ disableNormalization: true });
    const items = tc.items.map(it => ({ s: norm(it.str), x0: it.transform[4], w: it.width || 0, y: it.transform[5] })).filter(i => i.s.trim() || i.s === ' ');
    const lines = []; items.sort((a, b) => b.y - a.y).forEach(it => { const l = lines.find(l => Math.abs(l.y - it.y) < 5); if (l) l.items.push(it); else lines.push({ y: it.y, items: [it] }); });
    const brk = tc.items.some(it => /[\u0370-\u03FF]{3}/.test(it.str));
    lines.sort((a, b) => b.y - a.y).forEach(l => out.push(lineSegments(l.items).map(g => brk ? g.s.split(' ').map(arSplit).join(' ') : g.s)));
  }
  return out;
}
/* PDF: يحدد عمود الاسم من صف العناوين ثم يجمع نص كل خلية (حتى لو التف الاسم على سطرين) بحدود الجدول */
async function pdfTeacherNames(buf) {
  await ensurePdfJs();
  const pdf = await pdfjsLib.getDocument({ data: buf, isEvalSupported: false, disableFontFace: true }).promise; const out = [];
  const norm = t => toWestern(greekAr(t).normalize('NFKC')).replace(/[\u0000-\u001f]/g, '').replace(/\s+/g, ' ');
  for (let pn = 1; pn <= pdf.numPages; pn++) {
    const page = await pdf.getPage(pn); const tc = await page.getTextContent({ disableNormalization: true });
    const items = tc.items.map(it => ({ s: norm(it.str), x0: it.transform[4], w: it.width || 0, y: it.transform[5] })).filter(i => i.s.trim());
    const lines = []; items.slice().sort((a, b) => b.y - a.y).forEach(it => { const l = lines.find(l => Math.abs(l.y - it.y) < 4); if (l) l.items.push(it); else lines.push({ y: it.y, items: [it] }); });
    lines.sort((a, b) => b.y - a.y).forEach(l => l.segs = lineSegments(l.items, 6));
    const hls = lines.filter(l => l.segs.some(g => isNameHdr(g.s))), hl = hls.sort((a, b) => b.segs.length - a.segs.length)[0];
    if (!hl) continue;
    const segs = hl.segs.slice().sort((a, b) => a.x - b.x); const hi = segs.findIndex(g => isNameHdr(g.s)); const H = segs[hi];
    const lo = hi > 0 ? (segs[hi - 1].x1 + H.x0) / 2 : -1e9, up = hi < segs.length - 1 ? (H.x1 + segs[hi + 1].x0) / 2 : 1e9;
    /* حدود العمود من بيانات الأعمدة الرقمية المجاورة (هوية/جوال) إن وُجدت — حتى لا تُقص الأسماء الطويلة */
    let lo2 = lo, up2 = up; { const bodyIt = lines.filter(l => l.y < hl.y - 2).flatMap(l => l.items), numI = bodyIt.filter(it => /\d{5,}/.test(it.s.replace(/[\s_\-]/g, '')));
      const L = numI.filter(it => it.x0 + it.w / 2 < H.x).map(it => it.x0 + it.w), R = numI.filter(it => it.x0 + it.w / 2 > H.x).map(it => it.x0);
      if (L.length >= 3) lo2 = Math.max(...L.filter(v => v < H.x)) + 0.5; if (R.length >= 3) up2 = Math.min(...R.filter(v => v > H.x - 1)) - 0.5; }
    const inCol = it => { const cx = it.x0 + it.w / 2; if (/[؀-ۿ]/.test(it.s) && it.x0 >= lo2 - 0.5 && it.x0 + it.w <= up2 + 0.5 && (lo2 !== lo || up2 !== up)) return true; return cx > lo && cx < up; };
    let rules = []; try { rules = (await pdfHLines(page)).filter(r => r.y < hl.y && r.x0 < H.x + 2 && r.x1 > H.x - 2).map(r => r.y); } catch (e) { rules = []; }
    rules = [...new Set(rules.map(y => Math.round(y)))].sort((a, b) => b - a);
    const body = lines.filter(l => l.y < hl.y - 2).map(l => ({ y: l.y, num: l.items.some(it => !inCol(it) && /^\d{1,3}$/.test(it.s.trim())), id: l.items.some(it => !inCol(it) && /\d{7,}/.test(it.s.replace(/[\s_\-]/g, ''))), oth: lineSegments(l.items.filter(it => !inCol(it)), 6).sort((a, b) => b.x - a.x).map(g => g.s), s: lineSegments(l.items.filter(inCol), 6).map(g => g.s).join(' ').trim() }));
    const anc = body.filter(l => l.id);
    if (anc.length >= 3) {
      /* كشوف نور/الموارد البشرية: لكل صف رقم هوية أو جوال — يُنسب كل سطر من الاسم الملتف لأقرب صف */
      const grp = anc.map(() => []);
      body.forEach(l => { if (!l.s) return; let bi = 0, bd = 1e9; anc.forEach((a, i) => { const dd = Math.abs(a.y - l.y); if (dd < bd) { bd = dd; bi = i; } }); grp[bi].push(l); });
      grp.forEach((g, gi) => { const t = g.sort((x, y) => y.y - x.y).map(l => l.s).join(' ').trim(); if (!t) return; out.push(t);
        const o = anc[gi].oth || [], id = (o.join(' ').match(/(?:^|\D)([12]\d{9})(?!\d)/) || [])[1] || '', sp = o.filter(s => !/\d/.test(s) && !/^(معلم|معلمه|معلمة|اداري|إداري|وكيل|مدير|محضر|مرشد)$/.test(s.trim()))[0] || '';
        (out.info = out.info || [])[out.length - 1] = { id, sp }; });
    } else if (rules.length >= 2) {
      for (let i = 0; i < rules.length - 1; i++) { const cell = body.filter(l => l.s && l.y < rules[i] && l.y > rules[i + 1]).map(l => l.s).join(' '); if (cell) out.push(cell); }
    } else if (body.filter(l => l.num).length >= 3) {
      /* بلا حدود: سطر فيه رقم تسلسلي يبدأ صفاً جديداً، وما بعده بلا رقم تكملة للاسم الملتف */
      let cur = null; body.forEach(l => { if (l.num) { if (cur) out.push(cur); cur = l.s; } else if (cur != null && l.s) cur = (cur + ' ' + l.s).trim(); }); if (cur) out.push(cur);
    } else {
      const bl = body.filter(l => l.s); const gaps = bl.slice(1).map((l, i) => bl[i].y - l.y).sort((a, b) => a - b); const med = gaps.length ? gaps[Math.floor(gaps.length * 0.75)] : 20;
      let cur = null, py = null; bl.forEach(l => { if (cur != null && py - l.y < med * 0.7) cur += ' ' + l.s; else { if (cur) out.push(cur); cur = l.s; } py = l.y; }); if (cur) out.push(cur);
    }
  }
  return out;
}
/* ===== بيان المعلمين (الاسم/التخصص/المرحلة) من أي صيغة — يُبنى منه الإسناد ويُفرز حسب المرحلة ===== */
function stageOf(s) { s = normName(s || ''); return /ابتداي/.test(s) ? 'b' : /متوسط/.test(s) ? 'm' : /ثانوي/.test(s) ? 's' : ''; }
const SPEC_NO = /^(لا ?يدرس|=+|-+|—|غير محدد)$/;
async function staffRead(file) {
  const buf = new Uint8Array(await file.arrayBuffer()), isPdf = buf[0] === 0x25 && buf[1] === 0x50, isZip = buf[0] === 0x50 && buf[1] === 0x4b;
  const JOB = /^(معلم|معلمه|معلمة|اداري|إداري|وكيل|مدير|محضر|مرشد|موجه)/;
  if (isPdf) {
    const raw = await pdfTeacherNames(buf.slice()), inf = raw.info || [];
    const fromAnc = raw.map((n, i) => ({ n: cleanTeacherName(n), spec: cleanTeacherName((inf[i] || {}).sp || ''), id: (inf[i] || {}).id || '', st: '' })).filter(x => looksLikeName(x.n));
    if (inf.length) return fromAnc;
    const names = fromAnc.map(x => x.n);
    let specs = []; try { const rows = await pdfLineRows(buf.slice()); specs = rows.filter(r => r.some(c => /^[12]\d{9}$|_\d{10}$/.test(String(c).trim()))).map(r => { const i = r.findIndex(c => /^\+?9665\d{8}$/.test(String(c).trim())), id = (String(r.find(c => /^[12]\d{9}$|_\d{10}$/.test(String(c).trim())) || '').match(/\d{10}/) || [''])[0]; return { id, sp: (i >= 0 ? r.slice(i + 1) : r).map(c => cleanTeacherName(c)).filter(c => c && !JOB.test(c) && !/\d/.test(c))[0] || '' }; }); } catch (e) { }
    const ok = specs.length === names.length; return names.map((n, i) => ({ n, spec: ok ? specs[i].sp : '', id: ok ? specs[i].id : '', st: '' }));
  }
  let rows;
  if (buf[0] === 0xD0 && buf[1] === 0xCF && /\.doc$/i.test(file.name)) rows = docBinaryRows(buf);
  else if (/\.docx$/i.test(file.name) || (isZip && !/\.(xlsx|xlsm|xls|csv)$/i.test(file.name))) rows = docxRows(buf);
  else { const wb = XLSX.read(buf, { type: 'array' }); rows = []; wb.SheetNames.forEach(n => { rows = rows.concat(XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' })); }); }
  const N = c => normName(fixLamAlef(String(c || '').trim()));
  const hi = rows.findIndex(r => r.some(c => isNameHdr(c) || /^(الاسم|اسم)$/.test(N(c)))); if (hi < 0) return [];
  const H = rows[hi].map(N), nc = H.findIndex((c, i) => isNameHdr(rows[hi][i]) || /^(الاسم|اسم)$/.test(c));
  const sc = (() => { let i = H.findIndex(c => /مجال التدريس|الماده|المقرر/.test(c)); if (i < 0) i = H.findIndex(c => /تخصص/.test(c)); return i; })(), gc = H.findIndex(c => /المرحله|المدرسه/.test(c)), ic = H.findIndex(c => /السجل|الهويه|اسم المستخدم/.test(c));
  return rows.slice(hi + 1).map(r => ({ n: cleanTeacherName(r[nc]), spec: sc >= 0 ? cleanTeacherName(r[sc]) : '', st: gc >= 0 ? stageOf(r[gc]) : '', id: ic >= 0 ? (toWestern(String(r[ic] || '')).match(/\d{10}/) || [''])[0] : '' })).filter(x => looksLikeName(x.n));
}
async function staffAssign(file) {
  const raw = await staffRead(file); if (!raw.length) return null;
  /* بصمة رقم الهوية (لا يُحفظ الرقم نفسه) — تدمج اختلاف كتابة الاسم بين الملفات (الاسم الثلاثي والرباعي…) */
  S.tIdH = S.tIdH || {}; const seen = new Map(); raw.forEach(x => { const k = x.id ? 'i' + hashStr(x.id) : 'n' + normName(x.n); const o = seen.get(k); if (!o) seen.set(k, x); else { if (normName(x.n).split(' ').length > normName(o.n).split(' ').length) o.n = x.n; if (!o.spec) o.spec = x.spec; if (!o.st) o.st = x.st; } });
  const all = [...seen.values()];
  const renameT = (from, to) => { if (from === to) return; S.teachers = S.teachers.map(y => y === from ? to : y); const T = S.daily && S.daily.tt; if (T) T.teachers.forEach(r => { if (r.n === from) r.n = to; }); S.ta.forEach(r => { if (r.t === from) r.t = to; }); if (S.tSpec && S.tSpec[normName(from)]) { S.tSpec[normName(to)] = S.tSpec[normName(from)]; } };
  all.forEach(x => { if (!x.id) return; const h = hashStr(x.id); const old = Object.keys(S.tIdH).find(k => S.tIdH[k] === h); const cur = old && S.teachers.find(y => normName(y) === old);
    if (cur && cur !== x.n) { const keep = normName(x.n).split(' ').length >= normName(cur).split(' ').length ? x.n : cur; if (keep !== cur) renameT(cur, keep); x.n = keep; if (old !== normName(keep)) delete S.tIdH[old]; }
    S.tIdH[normName(x.n)] = h; });
  const hasSt = all.some(x => x.st), mine = all;
  /* 1) قائمة المعلمين: يُضاف الجديد ويُستكمل الاسم الأقصر بالأطول */
  const before = S.teachers.length; all.forEach(x => { const i = S.teachers.findIndex(y => normName(y) === normName(x.n) || personKey(y) === personKey(x.n)); if (i < 0) S.teachers.push(x.n); else if (normName(x.n).split(' ').length > normName(S.teachers[i]).split(' ').length) S.teachers[i] = x.n; });
  S.teachers = arSort(S.teachers);
  /* 2) التخصصات (تساعد في ربط أسماء الجدول المختصرة) ومعلمو هذه المرحلة */
  S.tSpec = S.tSpec || {}; all.forEach(x => { if (x.spec && !SPEC_NO.test(x.spec.trim())) S.tSpec[normName(x.n)] = x.spec; });
  S.tStage = S.tStage || {}; all.forEach(x => { if (x.st) S.tStage[normName(x.n)] = x.st; });
  const added = S.teachers.length - before, stTxt = hasSt && IS_ADULT ? ' (' + STG_ORDER.map(s => `${EDU_STAGES[s].a} ${all.filter(x => x.st === s).length}`).join('، ') + ')' : '';
  /* 3) الإسناد: من الجدول المدرسي إن وُجد (أدق)، وإلا من التخصص لكل صف */
  if (typeof ttHasSubj === 'function' && ttHasSubj()) {
    const T = D().tt; if (ttExpand(T.teachers)) TTR.delete(T); const n = taAuto(true);
    return { info: `${all.length} معلماً · ${S.ta.length} إسناداً`, msg: `قُرئ بيان المعلمين: ${all.length} معلماً${stTxt}${added ? `، أُضيف ${added} لقائمة المعلمين` : ''}. وبُني الإسناد من الجدول المدرسي: ${n} سطراً بالمادة والمعلم وعدد الحصص والمرحلة.` };
  }
  const L = []; mine.filter(x => x.spec && !SPEC_NO.test(x.spec.trim())).forEach(x => (x.st && IS_ADULT ? stageG(x.st) : G).forEach(g => L.push({ g, sub: x.spec, sec: '1', t: x.n, prog: '', h: '' })));
  if (!L.length) return { info: `${all.length} معلماً`, msg: `قُرئ الملف: ${all.length} معلماً${stTxt}، وحُدّثت قائمة المعلمين. لا يحوي الملف تخصصات، فارفع الجدول المدرسي ليُبنى الإسناد منه تلقائياً.` };
  S.ta = L; S.taAutoSig = taSig(); { const keepT = S.teachers.slice(); try { buildStFromTa(); } catch (e) { } S.teachers = keepT; }
  return { info: `${mine.length} معلماً · ${L.length} إسناداً`, msg: `قُرئ بيان المعلمين: ${all.length} معلماً${stTxt}. بُني إسناد مبدئي من التخصص (${L.length} سطراً: كل معلم في صفوف مرحلته) — ارفع الجدول المدرسي ليصبح الإسناد دقيقاً بالمادة والصف وعدد الحصص، أو عدّله من «تعديل الإسناد».` };
}
async function readTeacherFile(file) {
  const buf = new Uint8Array(await file.arrayBuffer());
  const isZip = buf[0] === 0x50 && buf[1] === 0x4b;
  let rows;
  if (buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46) {
    const cells = await pdfTeacherNames(buf.slice());
    const got = parseTeacherRows(cells.map(c => [c])); if (got.length >= 3) return got;
    rows = await pdfLineRows(buf.slice());
  }
  else if (buf[0] === 0xD0 && buf[1] === 0xCF && /\.doc$/i.test(file.name)) rows = docBinaryRows(buf);
  else if (/\.docx$/i.test(file.name) || (isZip && !/\.(xlsx|xlsm|xls|csv)$/i.test(file.name))) rows = docxRows(buf);
  else if (/\.txt$/i.test(file.name)) rows = new TextDecoder('utf-8').decode(buf).split(/\r?\n/).map(l => l.split(/\t|,|؛|;/));
  else { const wb = XLSX.read(buf, { type: 'array' }); rows = []; wb.SheetNames.forEach(n => { rows = rows.concat(XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' })); rows.push([]); }); }
  return parseTeacherRows(rows);
}
function fixLamAlef(s) { return String(s).replace(/(^|\s)ا([اأإآ])ل/g, '$1ال$2'); }
function isNameHdr(s) { const v = normName(fixLamAlef(String(s || '').trim())); return /^(اسم المعلم.*|اسم الموظف|الاسم( الرباعي| الثلاثي| الكامل)?|المعلم|اسم منسوب.*|اسم الموظف.*)$/.test(v); }
const TCH_STOP = /(المملكة|السعودية|وزارة|التعليم|الإدارة|الادارة|العامة|محافظة|مدرسة|المدرسة|الثانوية|المتوسطة|الابتدائية|كشف|أسماء|اسماء|قائمة|المعلمين|منسوبي|العام الدراسي|الفصل الدراسي|الاسم|التخصص|المادة|التوقيع|الجوال|السجل المدني|الهوية|الملاحظات|رقم|المجموع|العدد|الإجمالي|مدير|وكيل|قائد|الشؤون|التعليمية|المرحلة|الصف|الشعبة|النصاب|الحصص|اليوم|التاريخ|هـ$|^م$|^ت$)/;
function cleanTeacherName(s) {
  s = toWestern(String(s || '')).normalize('NFKC').replace(/ی/g, 'ي').replace(/ک/g, 'ك').replace(/ھ/g, 'ه').replace(/ۀ/g, 'ة').replace(/\s+[-–_]+\s+/g, ' ').replace(/[‎‏‪-‮]/g, '').replace(/\s+/g, ' ').trim();
  s = fixLamAlef(s).replace(/^[\d\s.\-–_)(/\\]+/, '').replace(/^(الأستاذ|الاستاذ|الأستاذة|المعلم|أ\s*[/.]|أ\s+|م\s*[/.])\s*/, '').replace(/[\d\s.\-–_]+$/, '').trim();
  return s;
}
function looksLikeName(s) {
  if (!s || s.length < 5 || s.length > 45) return false;
  if (/[0-9@:]/.test(s) || /[A-Za-z]/.test(s)) return false;
  if (!/^[؀-ۿ\s]+$/.test(s)) return false;
  const w = s.split(' ').filter(Boolean); if (w.length < 2 || w.length > 8) return false;
  if (TCH_STOP.test(s)) return false;
  if (w.some(x => x.length === 1 && !/^[وى]$/.test(x))) return false;
  return true;
}
function parseTeacherRows(rows) {
  rows = rows.map(r => (Array.isArray(r) ? r : [r]).map(c => String(c == null ? '' : c).trim()));
  const names = [];
  // 1) عمود الاسم من صف العناوين إن وُجد
  const hi = rows.findIndex(r => r.some(isNameHdr));
  if (hi >= 0) {
    const col = rows[hi].findIndex(isNameHdr);
    rows.slice(hi + 1).forEach(r => { const n = cleanTeacherName(r[col]); if (looksLikeName(n)) names.push(n); });
  }
  // 2) بدون عناوين واضحة: أفضل خانة تبدو اسماً في كل سطر
  if (names.length < 3) {
    names.length = 0;
    rows.forEach(r => { const c = r.map(cleanTeacherName).filter(looksLikeName).sort((a, b) => b.split(' ').length - a.split(' ').length || b.length - a.length); if (c.length) names.push(c[0]); });
  }
  const seen = new Set(); return names.filter(n => { const k = normName(n); if (seen.has(k)) return false; seen.add(k); return true; });
}
/* مفتاح الشخص: الاسم الأول + اسم العائلة، ليُعرف «علي القرني» و«علي سعيد القرني» أنهما شخص واحد */
function personKey(n) { const w = normName(n).split(' ').filter(Boolean); return w.length ? w[0] + '|' + w[w.length - 1] : ''; }
function sameTeacher(list) { const a = new Set(list.map(normName)), b = new Set(list.map(personKey)); return n => a.has(normName(n)) || b.has(personKey(n)); }
function teacherReview(found, fileName) {
  return new Promise(res => {
    const inCur = sameTeacher(S.teachers), inFile = sameTeacher(found);
    const cur = { has: n => inCur(n) };
    const removed = S.teachers.filter(n => !inFile(n));
    const newCount = found.filter(n => !inCur(n)).length;
    let m = $('#tchModal'); if (!m) { m = document.createElement('div'); m.id = 'tchModal'; m.className = 'modal'; document.body.appendChild(m); }
    m.innerHTML = `<div class="box tchbox" role="dialog" aria-label="مراجعة قائمة المعلمين">
      <h3>مراجعة أسماء المعلمين</h3>
      <p class="hint">${esc(fileName)} — وُجد <b>${found.length}</b> اسماً: <span class="tg new">${newCount} جديد</span> <span class="tg old">${found.length - newCount} موجود</span>${removed.length ? ` <span class="tg del">${removed.length} غير موجود في الملف</span>` : ''}</p>
      <div class="seg tmode" role="group"><button type="button" class="on" data-m="replace">استبدال القائمة بالكامل</button><button type="button" data-m="merge">إضافة للقائمة الحالية</button></div>
      <p class="hint tmh">ستُعتمد أسماء الملف فقط${removed.length ? `، ويُحذف ${removed.length} اسماً غير موجود فيه` : ''}. أزل علامة أي سطر لا تريده.</p>
      <div class="tlist">${found.map((n, i) => `<label class="trow"><input type="checkbox" checked data-i="${i}"><span>${esc(n)}</span>${cur.has(n) ? '' : '<em class="tg new">جديد</em>'}</label>`).join('')}
      ${removed.length ? `<div class="trem"><b>سيُحذف من القائمة (غير موجود في الملف):</b> ${removed.map(esc).join('، ')}</div>` : ''}</div>
      <div class="acts"><button class="btn pri" id="tchOk" type="button">اعتماد القائمة</button><button class="btn ghost" id="tchNo" type="button">إلغاء</button><button class="btn ghost sm" id="tchAll" type="button">تحديد/إلغاء الكل</button></div></div>`;
    m.hidden = false; let mode = 'replace';
    const setMode = v => { mode = v; $$('.tmode button', m).forEach(b => b.classList.toggle('on', b.dataset.m === v)); const tr = $('.trem', m); if (tr) tr.hidden = v !== 'replace';
      $('.tmh', m).textContent = v === 'replace' ? `ستُعتمد أسماء الملف فقط${removed.length ? `، ويُحذف ${removed.length} اسماً غير موجود فيه` : ''}. أزل علامة أي سطر لا تريده.` : 'تُضاف الأسماء الجديدة فقط وتبقى القائمة الحالية كما هي.'; };
    $$('.tmode button', m).forEach(b => b.onclick = () => setMode(b.dataset.m));
    $('#tchAll', m).onclick = () => { const bx = $$('.tlist input', m); const all = bx.every(x => x.checked); bx.forEach(x => x.checked = !all); };
    const close = v => { m.hidden = true; m.innerHTML = ''; res(v); };
    $('#tchNo', m).onclick = () => close(null);
    $('#tchOk', m).onclick = () => close({ mode, names: $$('.tlist input', m).filter(x => x.checked).map(x => found[+x.dataset.i]) });
  });
}
function tchTemplate() {
  const ws = XLSX.utils.aoa_to_sheet([['م', 'اسم المعلم', 'التخصص', 'الجوال'], ...S.teachers.map((n, i) => [i + 1, n, '', ''])]);
  ws['!cols'] = [{ wch: 5 }, { wch: 32 }, { wch: 18 }, { wch: 14 }]; ws['!views'] = [{ RTL: true }];
  const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] }; XLSX.utils.book_append_sheet(wb, ws, 'المعلمون');
  XLSX.writeFile(wb, 'قائمة المعلمين.xlsx');
}
async function readAssignFile(file) {
  const buf = new Uint8Array(await file.arrayBuffer());
  const isZip = buf[0] === 0x50 && buf[1] === 0x4b;
  if (/\.docx$/i.test(file.name) || (isZip && !/\.xlsx?$/i.test(file.name) && !/\.csv$/i.test(file.name))) {
    let xml;
    try { const z = XLSX.CFB.read(buf, { type: 'array' }); const f = XLSX.CFB.find(z, 'word/document.xml') || XLSX.CFB.find(z, '/word/document.xml'); xml = new TextDecoder('utf-8').decode(f.content); }
    catch (e) { throw new Error('تعذرت قراءة ملف Word'); }
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
    const body = doc.getElementsByTagNameNS(W, 'body')[0]; const rows = [];
    const txt = el => Array.from(el.getElementsByTagNameNS(W, 't')).map(t => t.textContent).join('');
    Array.from(body.children).forEach(el => {
      if (el.localName === 'p') { const t = txt(el).trim(); if (t) rows.push([t]); }
      else if (el.localName === 'tbl') {
        Array.from(el.children).filter(x => x.localName === 'tr').forEach(tr => {
          const cells = []; Array.from(tr.children).filter(x => x.localName === 'tc').forEach(tc => {
            const span = tc.getElementsByTagNameNS(W, 'gridSpan')[0]; const n = span ? +span.getAttributeNS(W, 'val') || 1 : 1;
            cells.push(Array.from(tc.getElementsByTagNameNS(W, 'p')).map(txt).join(' ').trim()); for (let i = 1; i < n; i++) cells.push('');
          });
          rows.push(cells);
        });
      }
    });
    return parseAssignRows(rows);
  }
  if (buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46) return parseAssignRows(await pdfAssignRows(buf));
  if (buf[0] === 0xD0 && buf[1] === 0xCF && buf[2] === 0x11 && buf[3] === 0xE0 && /\.doc$/i.test(file.name)) return parseAssignRows(docBinaryRows(buf));
  const wb = XLSX.read(buf, { type: 'array' }); let rows = [];
  wb.SheetNames.forEach(n => { rows = rows.concat(XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' })); rows.push([]); });
  return parseAssignRows(rows);
}
function subjTokens(s) {
  const STOP = new Set(['لغه', 'ماده', 'مقرر', 'و', 'مسار']);
  return normName(s).replace(/[\d\-–_/\\()]+/g, ' ').split(' ').map(w => { if (w.length > 3 && w.startsWith('ال')) w = w.slice(2); if (w === 'علوم') w = 'علم'; if (w.endsWith('يه')) w = w.slice(0, -1); else if (w.endsWith('ه') && w.length > 3) w = w.slice(0, -1); return w; }).filter(w => w.length >= 2 && !STOP.has(w));
}
function subjMatch(a, b) {
  const A = subjTokens(a), B = subjTokens(b); if (!A.length || !B.length) return false;
  const [sm, lg] = A.length <= B.length ? [A, B] : [B, A]; return sm.every(t => lg.includes(t));
}
function teachersOfSubject(sub, g) {
  const l = S.ta.filter(x => +x.g === +g && !['فكري', 'نشاط'].includes(x.prog) && subjMatch(x.sub, sub));
  const m = new Map(); l.forEach(x => m.set(x.t, (m.get(x.t) || 0) + (x.sec ? x.sec.split('-').length : 1)));
  return [...m.entries()].sort((a, b) => b[1] - a[1]).map(x => x[0]);
}
function buildStFromTa() {
  const sched = []; S.days.forEach(d => d.p.forEach(p => G.forEach(g => { const sb = (p.s[g] || '').trim(); if (sb && !sched.some(x => x.g === g && x.sub === sb)) sched.push({ g, sub: sb }); })));
  const miss = []; const next = [], used = new Set();
  sched.forEach(x => {
    const old = S.st.find(y => +y.g === x.g && y.sub.trim() === x.sub) || stRows(x.sub, x.g).find(y => !used.has(y)); if (old) used.add(old);
    const ts = teachersOfSubject(x.sub, x.g);
    const t = old && old.t && (ts.includes(old.t) || !ts.length) ? old.t : (ts[0] || (old ? old.t : ''));
    if (!ts.length) miss.push(x.sub);
    next.push(Object.assign({}, old || {}, { sub: x.sub, g: x.g, t, mark: old ? old.mark : '' }));
  });
  S.st.filter(y => !used.has(y) && !next.some(x => +x.g === +y.g && x.sub === y.sub.trim())).forEach(y => next.push(y));
  S.st = next;
  // ضم المعلمين الجدد لقائمة الملاحظة
  const have = new Set(S.teachers.map(normName)); S.ta.forEach(x => { if (x.t && !have.has(normName(x.t))) { S.teachers.push(x.t); have.add(normName(x.t)); } });
  return { total: sched.length, miss };
}

/* ===================== الواجهة: التبويبات ===================== */
/* ===================== مسار العمل: مراحل مرقّمة لكل منها لونها ===================== */
const FLOW = [
  { k: 'files', n: 1, t: 'الملفات الأساسية', d: 'إحصائية الطلاب العامة · ملف الإرشاد الطلابي · قائمة المعلمين — الأساس الذي يُبنى عليه كل شيء', c: '#2563eb', ic: '<path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M12 11v5M9.5 13.5 12 11l2.5 2.5"/>' },
  { k: 'assign', n: 2, t: 'الإسناد', d: 'توزيع المواد والشعب على المعلمين — تنعكس فيه قائمة المعلمين', c: '#7c3aed', ic: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>' },
  { k: 'plan', n: 3, t: 'خطة الاختبارات', d: 'اللجان العاملة وأعضاؤها ومهامهم وتوزيع الأدوار بين المكلفين — إحلال وإضافة وطباعة القرارات', c: '#0e7490', ic: '<path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z"/><rect x="5" y="6" width="14" height="15" rx="2"/><path d="m9 13 2 2 4-4"/>' },
  { k: 'committees', n: 4, t: 'اللجان وتوزيع الطلاب', d: 'اللجان ومقارها ثم توزيع الطلاب وأرقام الجلوس — مع تسجيل المستجد والمنسحب دون إعادة التوزيع', c: '#c2410c', ic: '<path d="M4 20v-6h16v6M7 14V9h10v5M9 9V5h6v4"/>' },
  { k: 'schedule', n: 3, t: 'جدول الاختبارات', d: 'الأيام والفترات ومواد كل صف', c: '#0f766e', ic: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>' },
  { k: 'staff', n: 5, t: 'المنهج والأسئلة والملاحظة', d: 'إقرار إنهاء المنهج · المكلفون بوضع الأسئلة · بيان الدرجات · توزيع الملاحظين · القوائم الخاصة', c: '#be185d', ic: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="m16 11 2 2 4-4"/>' },
  { k: 'forms', n: 6, t: 'المطبوعات', d: 'كل النماذج والكشوف والمحاضر — طباعة مباشرة أو PDF أو Word', c: '#4338ca', ic: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>' }
];
const UTILS = [
  { k: 'daily', pin: true, t: 'الانتظار والمناوبة', d: 'استمارة حصص الانتظار وتقرير الإشراف والمناوبة اليومي — بالمتاحين في كل حصة والتنبيه على التعارض', c: '#0e7490', ic: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' },
  { k: 'today', t: 'يوم الاختبار', d: 'كل أوراق يوم الاختبار بضغطة واحدة: الحقيبة وكشوف المناداة والمحاضر', c: '#dc2626', ic: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/>' },
  { k: 'home', t: 'لوحة المتابعة', d: 'الحالة العامة والتنبيهات وحقائب الطباعة الجاهزة', c: '#0369a1', ic: '<path d="M3 12h4l3 7 4-14 3 7h4"/>' },
  { k: 'settings', t: 'الإعدادات', d: 'الكليشة والتواقيع والصفوف والتاريخ والتعليمات', c: '#9333ea', ic: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>' },
  { k: 'backup', t: 'الحفظ والنسخ', d: 'المزامنة بين الأجهزة والنسخ الاحتياطية', c: '#047857', ic: '<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 8a4 4 0 0 1 0 8"/><path d="M12 12v8M9 17l3 3 3-3"/>' }
];
const PAGES = [...FLOW, ...UTILS];
const ALL_TABS = PAGES.map(p => [p.k, p.t]);
let WS = 'ex';
let TABS = ALL_TABS;
let TAB = 'files';
const ALIAS = { students: 'files' };
function stageDone(k) {
  return { files: S.students.length > 0 && S.teachers.length > 0, assign: S.ta.length > 0, schedule: S.days.length > 0 && S.days.some(d => d.p.some(p => G.some(g => (p.s[g] || '').trim()))), committees: !!S.distributed, plan: !!(S.s.plan && S.s.plan.ok), staff: Object.values(S.obs || {}).some(l => (l || []).some(Boolean)), forms: null }[k];
}
const svgI = (p, s = 18) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
function updSetChip() { const c = $('#setChip'); if (!c) return; const m = setMeta(ACTIVE); c.textContent = 'الفصل ' + m.sem + (ROLE === 'agent' || ACTIVE !== 'ta' ? '' : ''); c.title = `الإسناد الذي تعمل عليه: ${m.n} — الفصل الدراسي ${m.sem} ${m.y}`; c.style.setProperty('--scc', SET_DEF[ACTIVE].c); }
function roleFlow() { return FLOW.filter(s => typeof roleAllows !== 'function' || roleAllows(s.k)).map((s, i) => Object.assign({}, s, { n: i + 1 }, (typeof ROLE !== 'undefined' && ROLE === 'agent' && s.k === 'files') ? { t: 'المعلمون', d: 'قائمة معلمي المدرسة — ترفعها من Excel أو Word أو PDF وتنعكس في الإسناد' } : {})); }
/* ===== استمارة خطة التحسين: نافذة خاصة داخل النظام =====
   تُحمَّل الاستمارة كاملة بكل أدواتها في إطار يبقى حياً عند الإغلاق والفتح (لا يضيع ما كتبته)، وتُحمَّل عند أول فتح فقط */
const IMP_URL = 'https://proposalf1.netlify.app/';
const IMP_IC = '<path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z"/><path d="M8 6H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2"/><path d="m8.5 14 2.5 2.5 4.5-5"/>';
let IMP_T = null;
function impCard() { return `<section class="card impc"><button type="button" class="impgo" data-act="impOpen"><span class="impi">${svgI(IMP_IC, 26)}</span><span class="impt"><b>استمارة خطة التحسين في مجالات الممارسات الإشرافية</b><small>بناء استمارة الأسبوع من التقويم المدرسي ومكتبتك · Word و PDF · الأرشفة — كلها هنا في نافذتها</small></span><span class="impa">فتح ←</span></button></section>`; }
function impBox() {
  let m = document.getElementById('impModal'); if (m) return m;
  m = document.createElement('div'); m.id = 'impModal'; m.className = 'impm'; m.hidden = true; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'استمارة خطة التحسين في مجالات الممارسات الإشرافية');
  m.innerHTML = `<div class="impbar"><button type="button" class="hometop" data-act="homeRoles" title="القائمة الرئيسية" aria-label="القائمة الرئيسية"><svg class="lgo" viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="lgGb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6d5"/><stop offset=".45" stop-color="#f6cf5a"/><stop offset=".75" stop-color="#d99a1b"/><stop offset="1" stop-color="#f3c34c"/></linearGradient><linearGradient id="lgNb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3f8c"/><stop offset="1" stop-color="#0a1c40"/></linearGradient><radialGradient id="lgSb" cx=".3" cy=".15" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect x="1.5" y="1.5" width="45" height="45" rx="13" fill="url(#lgNb)" stroke="url(#lgGb)" stroke-width="2"/><rect x="4.5" y="4.5" width="39" height="39" rx="10.5" fill="none" stroke="url(#lgGb)" stroke-opacity=".35" stroke-width=".8"/><path d="M24 8.2l1.05 2.13 2.35.34-1.7 1.66.4 2.34L24 13.56l-2.1 1.11.4-2.34-1.7-1.66 2.35-.34z" fill="url(#lgGb)"/><path d="M9.5 21.2 24 15.3l14.5 5.9z" fill="url(#lgGb)"/><rect x="10" y="22.3" width="28" height="2.2" rx=".6" fill="url(#lgGb)"/><g fill="url(#lgGb)"><rect x="11.6" y="25.6" width="2.7" height="9.6" rx=".7"/><rect x="17.2" y="25.6" width="2.7" height="9.6" rx=".7"/><rect x="22.65" y="25.6" width="2.7" height="9.6" rx=".7"/><rect x="28.1" y="25.6" width="2.7" height="9.6" rx=".7"/><rect x="33.7" y="25.6" width="2.7" height="9.6" rx=".7"/></g><rect x="9" y="36.2" width="30" height="2" rx=".6" fill="url(#lgGb)"/><rect x="7.2" y="39.1" width="33.6" height="2.1" rx=".6" fill="url(#lgGb)"/><rect x="1.5" y="1.5" width="45" height="45" rx="13" fill="url(#lgSb)"/></svg></button><span class="impbi">${svgI(IMP_IC, 20)}</span><b class="impttl">استمارة خطة التحسين في مجالات الممارسات الإشرافية</b><span class="impst" id="impSt">جارٍ التحميل…</span><span class="sp1"></span>
    <button type="button" class="impb" data-act="impReload" title="إعادة تحميل الاستمارة">↻<span> تحديث</span></button>
    <a class="impb" href="${IMP_URL}" target="_blank" rel="noopener" title="فتح في تبويب مستقل">↗<span> تبويب مستقل</span></a>
    <button type="button" class="impb impx" data-act="impClose" aria-label="إغلاق">✕</button></div>
    <div class="impbody"><div class="impload" id="impLoad"><i></i><span>جارٍ فتح الاستمارة…</span></div>
    <div class="impfail" id="impFail" hidden><b>تعذّر فتح الاستمارة داخل النافذة</b><p>تحقق من الاتصال بالإنترنت ثم اضغط «تحديث»، أو افتحها في تبويب مستقل.</p><div class="acts"><button type="button" class="btn pri" data-act="impReload">↻ إعادة المحاولة</button><a class="btn" href="${IMP_URL}" target="_blank" rel="noopener">↗ فتح في تبويب</a></div></div></div>`;
  document.body.appendChild(m); return m;
}
function impLoad(force) {
  const m = impBox(), body = m.querySelector('.impbody'); let f = m.querySelector('iframe');
  if (f && !force) return; if (f) f.remove();
  const ld = m.querySelector('#impLoad'), fl = m.querySelector('#impFail'), st = m.querySelector('#impSt'); ld.hidden = false; fl.hidden = true; st.textContent = 'جارٍ التحميل…'; st.className = 'impst';
  f = document.createElement('iframe'); f.title = 'استمارة خطة التحسين في مجالات الممارسات الإشرافية'; f.src = IMP_URL + (force ? '?r=' + Date.now() : '');
  f.setAttribute('allow', 'clipboard-read; clipboard-write; fullscreen'); f.setAttribute('referrerpolicy', 'no-referrer'); f.setAttribute('allowfullscreen', '');
  clearTimeout(IMP_T); IMP_T = setTimeout(() => { if (!f._ok) { fl.hidden = false; ld.hidden = true; st.textContent = 'لم تكتمل'; st.className = 'impst bad'; } }, 25000);
  f.addEventListener('load', () => { f._ok = 1; clearTimeout(IMP_T); ld.hidden = true; fl.hidden = true; st.textContent = 'جاهزة · تُحفظ تلقائياً'; st.className = 'impst ok'; });
  body.appendChild(f);
}
/* استمارة خطة التحسين: قسم أصيل داخل المنصة بكليشتها الخاصة (/plan/) */
function impOpen() { location.href = '/plan/'; }
function impClose(fromPop) { const m = document.getElementById('impModal'); if (!m || m.hidden) return; m.hidden = true; document.documentElement.classList.remove('impon'); if (!ROLE && typeof roleModal === 'function') setTimeout(() => roleModal(true), 60); if (!fromPop && location.hash === '#plan') try { history.back(); } catch (e) { } }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-act="impOpen"],[data-act="impClose"],[data-act="impReload"]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); const a = b.dataset.act; if (a === 'impOpen') impOpen(); else if (a === 'impClose') impClose(); else impLoad(true); }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.documentElement.classList.contains('impon')) { e.stopImmediatePropagation(); impClose(); } }, true);

window.addEventListener('load', () => { if (location.hash === '#plan') { impOpen(); return; }
  const gq = new URLSearchParams(location.search).get('go'); if (gq) { try { history.replaceState(null, '', location.pathname); } catch (e) { } setTimeout(() => { try { go(gq); } catch (e) { } }, 300); }
  if (new URLSearchParams(location.search).get('home') === '1') { try { history.replaceState(null, '', location.pathname); } catch (e) { } setTimeout(() => { if (typeof roleModal === 'function') roleModal(!ROLE, true); }, 250); } });
var LAST_EX_TAB = '';
function renderNav() { updSetChip(); if (typeof updWeekChip === 'function') updWeekChip(); if (typeof updRoleChip === 'function') updRoleChip();
  const RF = roleFlow();
  /* أقسام مستقلة (ملف الإنجاز، النشاط، الانتظار، لوحة المدير، الإعدادات): لا تظهر مراحل الاختبارات — بل شريط القسم نفسه */
  { const dt = $('#dashTop'); if (dt) { dt.hidden = typeof roleAllows === 'function' && !roleAllows('dash'); dt.classList.toggle('on', TAB === 'dash'); } }
  const SEC = ['port', 'activity', 'daily', 'dash', 'settings', 'backup'], su = SEC.includes(TAB) ? UTILS.find(u => u.k === TAB) : null;
  if (su) { const back = RF.find(s => s.k === LAST_EX_TAB) || RF[0];
    $('#nav').innerHTML = `<div class="steps secm"><span class="secb" style="--uc:${su.c}">${svgI(su.ic, 18)}<b>${su.t}</b></span>${back && typeof roleAllows === 'function' && roleAllows(back.k) ? `<button type="button" class="secx" data-tab="${back.k}" title="العودة إلى مراحل الاختبارات">↩ <span>الاختبارات</span></button>` : ''}</div>
  <div class="utils">${UTILS.filter(u => u.k !== TAB && (typeof roleAllows !== 'function' || roleAllows(u.k))).map(u => `<button class="util${u.pin ? ' pin' : ''}" style="--uc:${u.c}" data-tab="${u.k}" type="button" title="${u.t}">${svgI(u.ic, 17)}<span>${u.t}</span></button>`).join('')}</div>`;
    requestAnimationFrame(() => { const n = $('#nav'); if (n) n.scrollLeft = 0; }); return; }
  if (RF.some(s => s.k === TAB)) LAST_EX_TAB = TAB;
  $('#nav').innerHTML = `<div class="steps">${RF.map(s => { const d = stageDone(s.k); return `<button class="step${s.k === TAB ? ' on' : ''}${d === true ? ' done' : ''}" style="--sc:${s.c}" data-tab="${s.k}" type="button" aria-current="${s.k === TAB ? 'page' : 'false'}"><i>${d === true ? '✓' : s.n}</i><span>${s.t}</span></button>`; }).join('<span class="sline" aria-hidden="true"></span>')}</div>
  <div class="utils">${UTILS.filter(u => typeof roleAllows !== 'function' || roleAllows(u.k)).map(u => `<button class="util${u.k === TAB ? ' on' : ''}${u.pin ? ' pin' : ''}" style="--uc:${u.c}" data-tab="${u.k}" type="button" title="${u.t}">${svgI(u.ic, 17)}<span>${u.t}</span></button>`).join('')}</div>`;
  requestAnimationFrame(() => { const on = $('#nav .step.on, #nav .util.on'); if (on && on.scrollIntoView) try { on.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) { } });
}
function stageHero(p) {
  const RF = roleFlow(), st = RF.find(s => s.k === p.k); if (st) p = Object.assign({}, p, { t: st.t, d: st.d });
  return `<header class="shero" style="--sc:${p.c}"><div class="sico">${svgI(p.ic, 26)}</div><div class="stx">${st ? `<small>المرحلة ${st.n} من ${RF.length}</small>` : '<small>أدوات</small>'}<h2>${p.t}</h2><p>${p.d}</p></div></header>`;
}
function stageNext(p) {
  const RF = roleFlow(), i = RF.findIndex(s => s.k === p.k); if (i < 0) return '';
  const prev = RF[i - 1], next = RF[i + 1];
  return `<nav class="snext" aria-label="التنقل بين المراحل">${prev ? `<button type="button" class="btn ghost" data-tab="${prev.k}">→ ${prev.t}</button>` : '<span></span>'}${next ? `<button type="button" class="btn nx" style="--sc:${next.c}" data-tab="${next.k}">التالي: ${next.t} ←</button>` : ''}</nav>`;
}
function go(tab) { tab = ALIAS[tab] || tab; if (!TABS.some(x => x[0] === tab)) tab = TABS[0] ? TABS[0][0] : 'files'; TAB = tab; try { TEL.use((IS_ADULT ? 'a:' : '') + tab); } catch (e) { } try { localStorage.setItem(LS_KEY + '-tab', tab); } catch (e) { } renderNav(); render(); window.scrollTo({ top: 0 }); if (location.hash !== '#' + tab) history.replaceState(null, '', '#' + tab); }
function flowBar() {
  const st = [
    ['settings', 'الإعدادات', !!S.s.yearTxt], ['schedule', 'الجدول', S.days.length > 0], ['students', 'ملف نور', S.students.length > 0],
    ['students', 'ملف الإرشاد', S.guide.length > 0], ['assign', 'الإسناد', S.ta.length > 0], ['staff', 'الملاحظون', Object.keys(S.obs || {}).length > 0], ['committees', 'توزيع اللجان', !!S.distributed], ['forms', 'الطباعة', null]
  ];
  return `<nav class="flow" aria-label="خطوات الإعداد">${st.map((x, i) => `<button type="button" class="fstep ${x[2] === true ? 'ok' : x[2] === false ? 'todo' : ''}${TAB === x[0] ? ' cur' : ''}" data-tab="${x[0]}"><i>${x[2] === true ? '✓' : i + 1}</i>${x[1]}</button>`).join('<span class="fsep"></span>')}</nav>`;
}
/* ===== خطوات داخل المرحلة: قسم واحد ظاهر في كل مرة ===== */
const SUBP = ['committees', 'staff', 'settings'];
let SUB = {}; try { SUB = JSON.parse(localStorage.getItem(LS_KEY + '-sub') || '{}'); } catch (e) { }
function subName(h) { return h.textContent.replace(/[؟?]/g, '').replace(/\s*\(.*?\)\s*/g, ' ').split(/[:：]/)[0].trim(); }
function subSteps(m, hs) {
  const body = $('.sbody', m), secs = [...body.children].filter(e => e.matches('section.card') && !e.classList.contains('keep'));
  const heads = hs.map(h => h.parentElement); let cur = Math.min(SUB[TAB] || 0, heads.length - 1);
  // كل قسم بلا عنوان يتبع أقرب قسم معنون قبله، والأقسام قبل الأول تتبع الأول
  let g = 0; const grp = secs.map(s => { const x = heads.indexOf(s); if (x >= 0) g = x; return g; });
  secs.forEach((s, i) => { s.hidden = grp[i] !== cur; });
  const nav = document.createElement('nav'); nav.className = 'substeps'; nav.setAttribute('aria-label', 'خطوات هذه المرحلة');
  nav.innerHTML = heads.map((s, i) => `<button type="button" class="${i === cur ? 'on' : ''}" data-sub="${i}"><i>${i + 1}</i><span>${esc(subName(s.querySelector(':scope > h2')))}</span></button>`).join('');
  const kp = [...body.children].filter(e => e.classList.contains('keep')).pop(), tk = $('.sbody > .tasks', m); if (kp) kp.after(nav); else if (tk) tk.after(nav); else body.prepend(nav);
  requestAnimationFrame(() => { const on = $('.on', nav); if (on && nav.isConnected) { const a = on.getBoundingClientRect(), b = nav.getBoundingClientRect(); nav.scrollLeft += (a.left + a.width / 2) - (b.left + b.width / 2); } });
  const last = secs.filter((s, i) => grp[i] === cur).pop();
  if (last && cur < heads.length - 1) { const n = document.createElement('div'); n.className = 'subnext'; n.innerHTML = `<button type="button" class="btn" data-sub="${cur + 1}">التالي: ${cur + 2}. ${esc(subName(heads[cur + 1].querySelector(':scope > h2')))} ←</button>`; last.after(n); }
  const sn = $('.snext', m); if (sn) sn.hidden = cur < heads.length - 1;
}
function subGo(i) { SUB[TAB] = +i; try { localStorage.setItem(LS_KEY + '-sub', JSON.stringify(SUB)); } catch (e) { } render(); const n = $('.substeps'); if (n) scrollTo({ top: Math.max(0, n.getBoundingClientRect().top + scrollY - 70), behavior: 'smooth' }); }
function subReveal(card) { if (!card || !card.hidden || !SUBP.includes(TAB)) return card; const heads = $$('.sbody > section.card > h2').filter(h => !/^(حذف|إعادة الضبط)/.test(h.textContent.trim())).map(h => h.parentElement);
  let k = heads.indexOf(card); if (k < 0) { const all = $$('.sbody > section.card'); for (let i = all.indexOf(card); i >= 0; i--) { k = heads.indexOf(all[i]); if (k >= 0) break; } }
  if (k < 0) return card; SUB[TAB] = k; render(); return null; }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-sub]'); if (b) subGo(b.dataset.sub); });
/* مطابقة أعداد اللجان مع أعداد الطلاب تلقائياً: كلما تغيّر عدد طلاب أي صف (رفع كشف، استبعاد كفيف، نقل…) تُعاد أعداد اللجان حسب سعة كل لجنة، ويُعاد توزيع الطلاب وأرقام الجلوس إن كانوا موزّعين — ولا تُمس تعديلاتك اليدوية ما دام عدد الطلاب لم يتغير */
/* تصحيح مقر لجنة 24 في ثانوية بلاط الشهداء: الدور الأول – قاعة 27 (اللجان 25–30 وحدها في الصالة الرياضية) — مرة واحدة */
function comFix24() {
  if (IS_ADULT || S.s.fix24 || !S.com || S.com.length !== 30) return;
  const c = S.com.find(k => +k.no === 24), gym = x => /صال[هة]/.test(String(x.fl || '') + String(x.rm || ''));
  if (!c || !gym(c) || !S.com.filter(k => +k.no >= 25).every(gym) || S.com.some(k => String(k.rm) === '27' && k !== c)) { S.s.fix24 = 1; return; }
  c.fl = 'الدور الأول'; c.rm = '27'; c.ov = false; S.s.fix24 = 2;
  const imp = S.s.exImp = S.s.exImp || []; imp.push({ c: 24, g: G[0], d: 0, n: 'تغيّر المقر إلى الدور الأول – ش 27', nm: 1, why: 'مقر' });
  save(true); setTimeout(() => { try { toast('✓ صُحّح مقر لجنة 24: الدور الأول – ش 27، ولجان الصالة الرياضية 25–30'); } catch (e) { } }, 600);
}
function comAutoSync() {
  comFix24();
  if (!S.com || !S.com.length || exReadOnly()) return;
  const tot = comBase(), sig = G.map(g => +tot[g] || 0).join(','); if (!G.some(g => +tot[g] > 0)) return;
  if (S.comSig === sig) { if (!S.comMig2 && S.com.length > 1 && S.com.some(c => !comSum(c)) && S.com.some(c => comSum(c) > 0)) { S.comMig2 = 1; const m = exAfterChange(); save(true); setTimeout(() => { try { toast('🔄 وزّعتُ الطلاب على كل اللجان (' + S.com.length + ' لجنة) بعد أن كانت إحداها فارغة' + m); } catch (e) { } }, 400); } else if (!S.comMig2) S.comMig2 = 1; return; }
  const ct = comTotals(), same = G.every(g => (+tot[g] || 0) === (+ct[g] || 0));
  S.comSig = sig; if (same) { save(true); return; }
  const m = exAfterChange(); save(true);
  setTimeout(() => { try { toast(`🔄 طابقتُ أعداد اللجان تلقائياً مع عدد الطلاب (${G.reduce((a, g) => a + (+tot[g] || 0), 0)} طالباً: ${G.map(g => GSHORT[g] + ' ' + (+tot[g] || 0)).join('، ')})${m}`); } catch (e) { } }, 400);
}
/* ذاكرة مؤقتة لدورة العرض الواحدة فقط (البيانات ثابتة أثناءها) */
var RENDERING = false, RC = {};
function render() { RC = {}; RENDERING = true; try { return render0.apply(this, arguments); } finally { RENDERING = false; RC = {}; } }
function render0() { try { stSync(); } catch (e) { } try { comAutoSync(); } catch (e) { } try { const ts = document.getElementById('topSub'), v = (S.s.school || '') + ''; if (ts && ts.textContent !== v) ts.textContent = v; } catch (e) { }
  const m = $('#main'); const p = PAGES.find(x => x.k === TAB) || PAGES[0];
  m.style.setProperty('--sc', p.c); m.dataset.page = p.k;
  const roNote = exReadOnly() && !['assign', 'backup', 'settings', 'today', 'forms', 'activity', 'road'].includes(p.k) && !(p.k === 'files' && ROLE === 'agent') ? `<div class="pend ro"><div class="pdt"><b>هذا الجهاز يعمل على «${esc(setMeta('ta-agent').n)}»</b><span>بيانات الاختبارات هنا للاطلاع فقط ولا تُحفظ على السحابة، حتى لا يتداخل عملك مع عمل الاختبارات.</span></div><div class="pda"><button class="btn sm" data-tab="assign" type="button">العودة للإسناد</button></div></div>` : '';
  const focusA = typeof ROLE !== 'undefined' && ROLE === 'agent' && (p.k === 'assign' || p.k === 'daily');
  { const L = document.getElementById('flist'); FL_ST = L ? L.scrollTop : null; }
  m.innerHTML = '<div id="pendBox"></div>' + (focusA ? '' : roNote + (typeof termBanner === 'function' ? termBanner(p.k) : '') + (p.k === 'dash' || p.k === 'home' || p.k === 'port' ? '' : p.k === 'activity' ? `<h1 class="acttl">⭐ النشاط الطلابي <small>الفصل الدراسي ${esc(S.s.sem)} — ${esc(S.s.yearTxt)}</small></h1>` : stageHero(p))) + (typeof morningCard === 'function' && ['home', 'daily', 'today'].includes(p.k) && !(p.k === 'daily' && DAILY_DATE && DAILY_DATE !== todayIso()) ? (() => { try { return morningCard(); } catch (e) { return ''; } })() : '') + `<div class="sbody">${focusA ? '' : tasksHtml(p.k)}${({ dash: vDash, activity: vActivity, road: vRoad, port: vPort, plan: vPlan, daily: vDaily, today: vToday, home: vHome, settings: vSettings, schedule: vSchedule, committees: vCommittees, files: vFiles, staff: vStaff, assign: vAssign, forms: vForms, backup: vBackup })[TAB]()}</div>` + stageNext(p);
  const cards = $$('.sbody > section.card > h2', m).filter(h => !/^(حذف|إعادة الضبط)/.test(h.textContent.trim()));
  if (SUBP.includes(TAB) && cards.length >= 2) subSteps(m, cards);
  else if (cards.length >= 3 && TAB !== 'home') { const j = document.createElement('nav'); j.className = 'jump'; j.setAttribute('aria-label', 'أقسام الصفحة');
    j.innerHTML = cards.map((h, i) => { h.parentElement.id = h.parentElement.id || 'sec_' + i; return `<button type="button" data-jump="${h.parentElement.id}">${esc(h.textContent.replace(/[:：]\s*$/, '').trim())}</button>`; }).join('');
    const tk = $('.sbody > .tasks', m); if (tk) tk.after(j); else $('.sbody', m).prepend(j); }
  $$('.brand-hdr').forEach(i => i.src = HDR); $$('.brand-ftr').forEach(i => i.src = FTR);
  pendShow(); injectHelp(m); { const hp = $('#hlpPop'); if (hp) hp.remove(); }
  { const sc = $('#setChip'); if (sc) sc.hidden = ROLE === 'sup'; }
  if (TAB === 'forms') { renderPreview(); flFilter(); const L = document.getElementById('flist'); if (L) { if (FL_ST != null && FL_TAB === 'forms') L.scrollTop = FL_ST; else flReveal(false); } }
  FL_TAB = TAB;
  if (TAB === 'files') renderStuTable();
  if (TAB === 'assign' && typeof taFilter === 'function' && (TAF.q || TAF.need)) taFilter();
  $$('.pthumb').forEach(b => { const pg = b.firstElementChild; if (!pg) return; const k = b.clientWidth / (pg.classList.contains('land') ? 1123 : 794); pg.style.transform = `scale(${k})`; });
  if (TAB === 'home') setTimeout(renderThumbs, 30);
  $$('details.qopt[open] .tsp').forEach(tspFill);
  try { accApply(); } catch (e) { }
  document.querySelectorAll('.absg .agrp .achip').forEach(e => { if (e.scrollWidth > e.clientWidth + 1) e.classList.add('lng'); });
  { const cd = document.querySelector('.wstrip .sd.cur'); if (cd) { const st = cd.parentElement; st.scrollLeft = cd.offsetLeft - st.clientWidth / 2 + cd.offsetWidth / 2; } }
}
function inp(path, val, o = {}) {
  const t = o.type || 'text';
  return `<input class="in${o.cls ? ' ' + o.cls : ''}" type="${t}" data-k="${path}"${o.num ? ' data-num="1"' : ''} value="${esc(val)}"${o.ph ? ` placeholder="${esc(o.ph)}"` : ''}${o.list ? ` list="${o.list}"` : ''}${o.style ? ` style="${o.style}"` : ''} id="f_${path.replace(/\./g, '_')}">`;
}
function getPath(path) { return path.split('.').reduce((o, k) => o == null ? o : o[k], S); }
function setPath(path, val) {
  { const m = /^dist\.(\d+)\.blocks\.(\d+)\.(t|sub)$/.exec(path); if (m && S.dist && S.dist[m[1]]) { const b = S.dist[m[1]].blocks[+m[2]]; if (b) { if (m[3] === 't') delete b.ta; else if (!distSubs(+m[1]).some(x => normName(x) === normName(val))) b.x = 1; } } }
  if (path === 'daily.ui.addAbs') { if (val && val !== '__other') W(dIso()).blocks.push({ abs: val, rows: {} }); return; }
  { const m = /^daily\.duty\.(\d{4}-\d\d-\d\d)\./.exec(path); if (m && !D().duty[m[1]]) D().duty[m[1]] = U(m[1]); }
  { const m = /^daily\.wait\.(\d{4}-\d\d-\d\d)\./.exec(path); if (m) W(m[1]); }
  const ks = path.split('.'); let o = S;
  for (let i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null || typeof o[ks[i]] !== 'object') o[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {}; o = o[ks[i]]; }
  o[ks[ks.length - 1]] = val;
}
const AR = new Intl.Collator('ar', { sensitivity: 'base', ignorePunctuation: true });
function arSort(list) { return list.slice().sort((a, b) => AR.compare(normName(a), normName(b)) || AR.compare(a, b)); }
function allTeachers() { if (RENDERING && RC.allT) return RC.allT.slice(); const r = allTeachers0(); if (RENDERING) RC.allT = r; return r.slice(); }
function allTeachers0() {
  const m = new Map(); [...S.ta.map(x => x.t), ...S.st.map(x => x.t), ...S.teachers].forEach(n => { n = String(n || '').trim(); if (n && !m.has(normName(n))) m.set(normName(n), n); });
  return arSort([...m.values()]);
}
/* قائمة منسدلة مرنة: خيارات جاهزة + «كتابة اسم آخر» تتحول لخانة كتابة */
const PS_POOL = [], PS_POOLK = new Map();
/* ملء القائمة الكاملة عند الحاجة (فتح المنتقي أو التركيز بلوحة المفاتيح) مع الإبقاء على القيمة */
function psFill(sel) { if (!sel || !sel.dataset || sel.dataset.lz == null) return sel; const g = PS_POOL[+sel.dataset.lz]; delete sel.dataset.lz; if (g == null) return sel;
  const v = sel.value, first = sel.options[0], other = sel.querySelector('option[value="__other"]'), keepX = [...sel.options].filter(o => o !== first && o !== other && o.value && !g.includes(`<option value="${esc(o.value)}">`));
  sel.innerHTML = (first ? first.outerHTML : '') + keepX.map(o => o.outerHTML).join('') + g + (other ? other.outerHTML : ''); sel.value = v; return sel; }
['focusin', 'pointerdown', 'touchstart', 'keydown'].forEach(ev => document.addEventListener(ev, e => { const t = e.target; if (t && t.tagName === 'SELECT' && t.dataset && t.dataset.lz != null) psFill(t); }, { capture: true, passive: true }));
/* تنظيف القوائم التي لم تعد معروضة (يُبقي ما تستخدمه الصفحة الحالية) */
function psGc() { const live = new Set([...document.querySelectorAll('select[data-lz]')].map(x => +x.dataset.lz)); PS_POOLK.forEach((id, k) => { if (!live.has(id)) { PS_POOLK.delete(k); PS_POOL[id] = null; } }); }
function pickSel(path, val, groups, o = {}) {
  val = String(val == null ? '' : val).trim();
  if (!Array.isArray(groups[0] && groups[0].items)) groups = [{ items: groups }];
  const seen = new Set(), nv = normName(val), pk = o.kind === 's' ? null : personKey(val); let found = false, selX = '', nOpt = 0;
  /* الأشخاص: يُعرض الاسم الثلاثي، ويُدمج المختصر والكامل لنفس الشخص في خيار واحد (يبقى الأكمل) */
  const isP = o.kind !== 's', lab = x => isP ? triName(x) : x, tv = isP && val ? normName(triName(val)) : '';
  const same = x => val && (normName(x) === nv || (pk && personKey(x) === pk) || (isP && normName(triName(x)) === tv));
  const sk = x => { let k = normName(isP ? triName(x) : x); if (o.kind === 's') k = k.replace(/^ال/, ''); return k; };
  const best = new Map(); if (isP) groups.forEach(g => g.items.forEach(x => { if (!x) return; const k = normName(triName(x)), b = best.get(k); if (!b || normName(x).split(' ').length > normName(b).split(' ').length) best.set(k, x); }));
  const grp = groups.map(g => { const it = g.items.filter(x => { if (!x) return false; if (isP) { const b = best.get(normName(triName(x))); if (b && b !== x && g.items.includes(b)) return false; } const k = isP ? normName(triName(x)) : normName(x); if (seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => AR.compare(sk(a), sk(b)) || AR.compare(a, b));
    let opts = ''; it.forEach(x => { const sel = !found && same(x); if (sel) { found = true; selX = x; } opts += `<option value="${esc(x)}">${esc(lab(x))}</option>`; }); nOpt += it.length;
    return it.length ? (g.label ? `<optgroup label="${esc(g.label)}">${opts}</optgroup>` : opts) : ''; }).join('');
  const extra = val && !found ? `<option value="${esc(val)}" selected>${esc(lab(val))}</option>` : '';
  /* تسريع: القوائم الطويلة لا تُبنى في الصفحة — يبقى الخيار المختار فقط، وتُملأ القائمة كاملة لحظة فتحها (نسخة واحدة مشتركة) */
  let lz = '', body = extra + grp;
  if (nOpt > 12) { let id = PS_POOLK.get(grp); if (id == null) { if (PS_POOLK.size >= 120) psGc(); id = PS_POOL.length; PS_POOL.push(grp); PS_POOLK.set(grp, id); } lz = ` data-lz="${id}"`; body = extra || (found ? `<option value="${esc(selX)}" selected>${esc(lab(selX))}</option>` : ''); }
  else if (found) body = extra + grp.replace(`<option value="${esc(selX)}">`, `<option value="${esc(selX)}" selected>`);
  return `<span class="pwrap"><select class="in psel${val ? '' : ' empty'}" data-k="${path}" data-pick="${o.kind || 't'}" id="ps_${path.replace(/[^\w]/g, '_')}"${o.title ? ` title="${esc(o.title)}"` : ''}${lz}><option value="">${o.ph || '— اختر —'}</option>${body}<option value="__other">✎ ${o.other || 'كتابة اسم آخر…'}</option></select><button type="button" class="pov" data-act="pickOpen" tabindex="-1" aria-hidden="true"></button></span>`;
}
/* قائمة المعلمين للاختيار: قائمة المدرسة أولاً، ثم من في الإسناد غير الموجود فيها (بلا تكرار الاسم المختصر والكامل) */
function tchAll() { if (RENDERING && RC.tchAll) return RC.tchAll.slice(); const r = tchAll0(); if (RENDERING) RC.tchAll = r; return r.slice(); }
function tchAll0() { const out = [...S.teachers]; const has = sameTeacher(out); allTeachers().forEach(n => { if (!has(n)) { out.push(n); } }); const seen = new Set(); return arSort(out.filter(n => { const k = personKey(n); if (seen.has(k)) return false; seen.add(k); return true; })); }
function tchOpts(first, firstLabel) { const all = tchAll(); return first && first.length ? [{ label: firstLabel, items: first }, { label: 'جميع المعلمين', items: all }] : [{ items: all }]; }
function subOpts(g) { const sched = []; S.days.forEach(d => d.p.forEach(p => { const s = (p.s[g] || '').trim(); if (s) sched.push(s); })); const ta = S.ta.filter(x => +x.g === +g).map(x => x.sub); return [{ label: 'الخطة الدراسية', items: currList(g) }, { label: 'من الإسناد والجدول', items: [...ta, ...sched] }]; }
/* نافذة اختيار مع بحث (تفتح بدل القائمة الأصلية) */
function openPicker(sel) {
  psFill(sel);
  const groups = []; let cur = { label: '', items: [] }; groups.push(cur);
  Array.from(sel.children).forEach(n => {
    if (n.tagName === 'OPTGROUP') { cur = { label: n.label, items: Array.from(n.children).map(o => o.value) }; groups.push(cur); cur = { label: '', items: [] }; groups.push(cur); }
    else if (n.value && n.value !== '__other') cur.items.push(n.value);
  });
  const isSub = sel.dataset.pick === 's', ph = (sel.options[0] && sel.options[0].textContent || '').replace(/[—\-]/g, '').trim() || 'اختر';
  let m = $('#pickModal'); if (!m) { m = document.createElement('div'); m.id = 'pickModal'; m.className = 'pickm'; document.body.appendChild(m); }
  m.innerHTML = `<div class="pickbox" role="dialog" aria-label="${esc(ph)}"><div class="pickh"><b>${esc(ph)}</b><button type="button" class="x" data-pk="close" aria-label="إغلاق">×</button></div>
    <input class="in pickq" type="search" placeholder="${isSub ? 'ابحث عن مادة…' : 'ابحث بالاسم… مثل: فهد أو المالكي'}" autocomplete="off">
    <div class="pickl"></div>
    <div class="pickf"><button type="button" class="btn sm ghost" data-pk="clear">${isSub ? 'بدون مادة' : 'بدون اسم'}</button><button type="button" class="btn sm" data-pk="other">✎ ${isSub ? 'كتابة مادة أخرى' : 'كتابة اسم آخر'}</button></div></div>`;
  const q = $('.pickq', m), list = $('.pickl', m), curV = sel.value;
  /* ترتيب هجائي (تُهمل «ال» في المواد)، والبحث يبدأ بالحرف الأول */
  const key = v => { let k = normName(v); if (isSub) k = k.replace(/^ال/, ''); return k; };
  const cmp = (a, b) => AR.compare(key(a), key(b));
  groups.forEach(g => g.items.sort(cmp));
  const item = v => `<button type="button" class="picki${v === curV ? ' on' : ''}" data-v="${esc(v)}">${esc(v)}</button>`;
  const draw = () => {
    const qs = normName(q.value).trim(), qk = isSub ? qs.replace(/^ال/, '') : qs, seen = new Set(); let html = '';
    if (!qs) {
      groups.forEach(g => { const it = g.items.filter(v => { const k = normName(v); if (seen.has(k)) return false; seen.add(k); return true; }); if (!it.length) return;
        html += g.label ? `<div class="pickg">${esc(g.label)}</div>` : ''; let L = '';
        it.forEach(v => { const l = key(v).charAt(0); if (it.length > 8 && l !== L) { L = l; html += `<div class="pickl1">${esc(l)}</div>`; } html += item(v); }); });
    } else {
      const all = []; groups.forEach(g => g.items.forEach(v => { const k = normName(v); if (!seen.has(k)) { seen.add(k); all.push(v); } }));
      const words = qk.split(' ').filter(Boolean);
      const rank = v => { const k = key(v), ws = k.split(' ');
        if (k.startsWith(qk)) return 0;                                   /* يبدأ الاسم بما كُتب */
        if (words.length === 1 && ws.some(w => w.startsWith(qk) || w.replace(/^ال/, '').startsWith(qk))) return 1; /* يبدأ أحد أجزاء الاسم به (مثل اسم العائلة) */
        if (words.every(w => ws.some(x => x.startsWith(w) || x.replace(/^ال/, '').startsWith(w)))) return 2;
        return qk.length > 1 && words.every(w => k.includes(w)) ? 3 : 9; };
      const r = all.map(v => [v, rank(v)]).filter(x => x[1] < 9).sort((a, b) => a[1] - b[1] || cmp(a[0], b[0]));
      const lbl = ['يبدأ بـ «' + q.value.trim() + '»', isSub ? 'كلمة في اسم المادة تبدأ به' : 'اسم العائلة أو جزء من الاسم يبدأ به', 'مطابقة جزئية', 'يحتوي على ما كُتب'];
      let last = -1; r.forEach(([v, k]) => { if (k !== last && (k > 0 || r.some(x => x[1] > 0))) { html += `<div class="pickg">${esc(lbl[k])}</div>`; } last = k; html += item(v); });
    }
    list.innerHTML = html || `<p class="hint pickn">لا توجد نتيجة${q.value.trim() ? ` — اضغط «${isSub ? 'كتابة مادة أخرى' : 'كتابة اسم آخر'}» لإضافة «${esc(q.value.trim())}»` : ''}</p>`;
  };
  const sc = getComputedStyle($('#main')).getPropertyValue('--sc').trim(); if (sc) m.style.setProperty('--accent', sc);
  draw(); m.hidden = false; document.body.classList.add('nosc');
  setTimeout(() => { const on = $('.picki.on', list); if (on) on.scrollIntoView({ block: 'center' }); if (!/Mobi|iPhone|Android/i.test(navigator.userAgent)) q.focus(); }, 30);
  const close = () => { m.hidden = true; m.innerHTML = ''; document.body.classList.remove('nosc'); };
  const choose = v => { if (v && !Array.from(sel.options).some(o => o.value === v)) { const o = document.createElement('option'); o.value = v; o.textContent = v; sel.insertBefore(o, sel.lastElementChild); } sel.value = v; close(); sel.dispatchEvent(new Event('change', { bubbles: true })); };
  q.oninput = draw;
  q.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const f = $('.picki', list); if (f) choose(f.dataset.v); else if (q.value.trim()) choose(q.value.trim()); } if (e.key === 'Escape') close(); };
  m.onclick = e => { if (e.target === m) return close(); const b = e.target.closest('[data-v],[data-pk]'); if (!b) return;
    if (b.dataset.v != null) return choose(b.dataset.v);
    if (b.dataset.pk === 'close') return close(); if (b.dataset.pk === 'clear') return choose('');
    if (b.dataset.pk === 'other') { if (q.value.trim()) return choose(q.value.trim()); close(); pickOther(sel); } };
}
function pickOther(el) {
  const i = document.createElement('input'); i.className = 'in'; i.dataset.k = el.dataset.k; i.id = el.id; i.placeholder = el.dataset.pick === 's' ? 'اكتب اسم المادة' : 'اكتب الاسم';
  const prev = getPath(el.dataset.k); i.value = prev && prev !== '__other' ? prev : ''; (el.closest('.pwrap') || el).replaceWith(i); i.focus();
}
function teacherDatalist() {
  return `<datalist id="tlist">${allTeachers().map(n => `<option value="${esc(n)}"></option>`).join('')}</datalist>`;
}

/* ----- الإعدادات ----- */
/* ===== 🩺 صحة المنصة: تقرير ذاتي عن الأخطاء والاستخدام من كل الأجهزة ===== */
let HLTH = null;
const EV_T = { paste_open: 'فتح نافذة لصق العناصر', paste_apply: 'اعتماد عناصر ملصوقة', fill_auto: 'تعبئة تلقائية', pv_open: 'فتح معاينة الاستمارة', export_open: 'فتح التنزيل والطباعة', export_done: 'تنزيل/طباعة الاستمارة', quality_fix: 'رفع الجودة تلقائياً', sug_pick: 'اختيار اقتراح جاهز' };
function arN(n, one, two, few, many) { n = +n || 0; return n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? n + ' ' + few : n + ' ' + many; }
function healthCard() {
  if (!SYNC_CODE) return `<section class="card hlth"><h2>🩺 صحة المنصة</h2><p class="hint">فعّل المزامنة بين الأجهزة ليظهر هنا تقرير الأخطاء والاستخدام من كل الأجهزة.</p></section>`;
  const d = HLTH; let body = '';
  if (d === 'load') body = '<p class="hint">⏳ جارٍ تحميل التقرير…</p>';
  else if (d === 'err') body = '<p class="hint">تعذر تحميل التقرير — تحقق من الاتصال.</p>';
  else if (d) {
    const err = {}, use = {}, ev = {}, dev = new Set(); d.forEach(day => { (day.err || []).forEach(e => { const o = err[e.id] || (err[e.id] = Object.assign({}, e, { n: 0 })); o.n += e.n; if (e.last > (o.last || '')) o.last = e.last; }); for (const [k, v] of Object.entries(day.use || {})) use[k] = (use[k] || 0) + v; for (const [k, v] of Object.entries(day.ev || {})) ev[k] = (ev[k] || 0) + v; Object.keys(day.dev || {}).forEach(x => dev.add(x)); });
    const E = Object.values(err).sort((a, b) => b.n - a.n), tot = Object.values(use).reduce((a, b) => a + b, 0) || 1;
    const tName = k => { const a = k.startsWith('a:'), kk = a ? k.slice(2) : k, p = PAGES.find(x => x.k === kk); return (p ? p.t : kk) + (a ? ' (الكبار)' : ''); };
    const U = Object.entries(use).sort((a, b) => b[1] - a[1]), mx = U.length ? U[0][1] : 1;
    const unused = PAGES.filter(p => !use[p.k] && !['home'].includes(p.k)).map(p => p.t);
    const ins = [];
    if (!E.length) ins.push(['ok', 'لا توجد أخطاء مسجلة على أي جهاز خلال هذه الفترة.']); else ins.push(['bad', `${arN(E.length, 'خطأ واحد', 'خطآن', 'أخطاء', 'خطأً')} ظهر ${arN(E.reduce((a, b) => a + b.n, 0), 'مرة واحدة', 'مرتين', 'مرات', 'مرة')} — أرسل لقطة هذه البطاقة لأعالجها.`]);
    if (ev.paste_open > 2 && (ev.paste_apply || 0) / ev.paste_open < .5) ins.push(['warn', `من فتحوا نافذة لصق العناصر ${ev.paste_open} مرة اعتمدوا ${ev.paste_apply || 0} فقط — قد يحتاج المستخدمون توضيحاً.`]);
    if (ev.export_open > 2 && (ev.export_done || 0) / ev.export_open < .5) ins.push(['warn', `فُتحت نافذة التنزيل ${ev.export_open} مرة ونُزّلت الاستمارة ${ev.export_done || 0} فقط.`]);
    if (unused.length) ins.push(['info', `أقسام لم تُفتح خلال آخر 14 يوماً: ${unused.slice(0, 6).join('، ')}${unused.length > 6 ? '…' : ''}.`]);
    body = `<div class="hk"><div><b>${dev.size}</b><small>جهاز نشط</small></div><div><b>${tot === 1 && !U.length ? 0 : tot}</b><small>فتح للأقسام</small></div><div class="${E.length ? 'bad' : 'ok'}"><b>${E.length}</b><small>خطأ مختلف</small></div></div>
      <div class="hins">${ins.map(([l, t]) => `<p class="${l}">${l === 'ok' ? '✓' : l === 'bad' ? '⚠' : l === 'warn' ? '⚡' : 'ℹ'} ${esc(t)}</p>`).join('')}</div>
      ${E.length ? `<details class="hdet" open><summary>الأخطاء (${E.length})</summary>${E.slice(0, 12).map(e => `<div class="herr"><b>${esc(e.m)}</b><small>${esc(tName(e.p))} · ${arN(e.n, 'مرة واحدة', 'مرتان', 'مرات', 'مرة')} · آخرها ${esc((e.last || '').slice(0, 16).replace('T', ' '))} · ${esc(e.ua || '')}${e.v ? ' · إصدار ' + esc(e.v) : ''}</small></div>`).join('')}</details>` : ''}
      ${U.length ? `<details class="hdet"><summary>أكثر الأقسام استخداماً</summary>${U.slice(0, 14).map(([k, v]) => `<div class="hbar"><span>${esc(tName(k))}</span><i style="width:${Math.max(4, v / mx * 100)}%"></i><b>${v}</b></div>`).join('')}</details>` : ''}
      ${Object.keys(ev).length ? `<details class="hdet"><summary>استمارة خطة التحسين</summary>${Object.entries(ev).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="hbar"><span>${esc(EV_T[k] || k)}</span><i style="width:${Math.max(4, v / Math.max(...Object.values(ev)) * 100)}%"></i><b>${v}</b></div>`).join('')}</details>` : ''}`;
  } else body = '<p class="hint">تقرير ذاتي: يرصد الأخطاء التي تظهر على أي جهاز، والأقسام الأكثر استخداماً، وأين يتوقف المستخدمون — دون أسماء أو بيانات طلاب.</p>';
  return `<section class="card hlth"><h2>🩺 صحة المنصة <small>آخر 14 يوماً · كل الأجهزة</small></h2>${body}<div class="stl"><button type="button" class="btn sm pri" data-act="hlthLoad">${d && d !== 'load' && d !== 'err' ? '↻ تحديث' : '📊 عرض التقرير'}</button></div></section>`;
}
function vSettings() {
  const s = S.s;
  const fc = [['doc', 'تصميم الملف المرفق (أزرق ← أخضر)'], ['green', 'أخضر'], ['ministry', 'أزرق ← أخضر (هوية الوزارة)'], ['crimson', 'قرمزي'], ['greencrimson', 'أخضر ← قرمزي']];
  return `${healthCard()}
  <section class="card">
    <h2>الكليشة الموحدة</h2>
    <p class="hint">تظهر هذه الكليشة أعلى كل نموذج، والشريط السفلي يحمل العام الدراسي. أي تعديل هنا ينعكس على جميع النماذج.</p>
    <div class="brandprev"><img class="brand-hdr" alt="الكليشة"><img class="brand-ftr" alt="الشريط السفلي"></div>
    <div class="grid">
      <label>اسم المدرسة ${inp('s.school', s.school, { cls: 'br' })}</label>
      <label>السطر الأول ${inp('s.l1', s.l1, { cls: 'br' })}</label>
      <label>السطر الثاني ${inp('s.l2', s.l2, { cls: 'br' })}</label>
      <label>السطر الثالث (إدارة التعليم) ${inp('s.l3', s.l3, { cls: 'br' })}</label>
      <label>سطر إضافي (اختياري) ${inp('s.l4', s.l4, { cls: 'br', ph: 'مثال: قسم التعليم المستمر' })}</label>
      <label>العام الدراسي ${inp('s.yearTxt', s.yearTxt, { cls: 'br', ph: '1448 هـ' })}</label>
      <label>الفصل الدراسي ${inp('s.sem', s.sem, { cls: 'br' })}</label>
      <label>الدور ${inp('s.round', s.round, { cls: 'br' })}</label>
      <label class="wide">نص الشريط السفلي (اتركه فارغاً ليُكتب «العام الدراسي ${esc(s.yearTxt)}») ${inp('s.footTxt', s.footTxt, { cls: 'br' })}</label>
    </div>
    <div class="row-label">لون الشريط السفلي</div>
    <div class="chips">${fc.map(([k, t]) => `<button type="button" class="chip${s.footColor === k ? ' on' : ''}" data-act="footColor" data-v="${k}"><i style="background:linear-gradient(90deg,${FOOT_COLORS[k][0]},${FOOT_COLORS[k][1]})"></i>${t}</button>`).join('')}</div>
  </section>
  <section class="card">
    <h2>التاريخ في النماذج</h2>
    <div class="chips">${[['h', 'هجري (أم القرى)'], ['g', 'ميلادي'], ['both', 'هجري وميلادي معاً']].map(([k, t]) => `<button type="button" class="chip${s.dateMode === k ? ' on' : ''}" data-act="dateMode" data-v="${k}">${t}</button>`).join('')}</div>
    <p class="hint">يمكن إدخال كل يوم بالهجري أو بالميلادي من صفحة «جدول الاختبارات» ويتحول الآخر تلقائياً.</p>
  </section>
  <section class="card">
    <h2>التواقيع والمسؤولون</h2>
    <div class="grid">
      <label>مدير المدرسة ${inp('s.principal', s.principal)}</label>
      <label>وكيل الشؤون التعليمية ${inp('s.eduDep', s.eduDep)}</label>
      <label>وكيل شؤون الطلاب ${inp('s.stuDep', s.stuDep)}</label>
    </div>
    <label class="ck benck"><input type="checkbox" data-k="s.benOn"${s.benOn !== false ? ' checked' : ''}> كتابة «بن» في أسماء المعلمين والمكلفين عند الطباعة <small class="mut">مثال: ${esc(benName('عبدالسلام ستر السلمي'))}</small></label>
    <div class="row-label">أعضاء لجنة فتح مظاريف الأسئلة</div>
    <div class="tw"><table class="et"><tr><th>الاسم</th><th>العمل</th><th>الصفة</th><th></th></tr>
    ${s.openMembers.map((m, i) => `<tr><td>${inp(`s.openMembers.${i}.n`, m.n)}</td><td>${inp(`s.openMembers.${i}.w`, m.w)}</td><td>${inp(`s.openMembers.${i}.r`, m.r)}</td><td><button class="x" data-act="delOpen" data-i="${i}" type="button" title="حذف">×</button></td></tr>`).join('')}
    </table></div>
    <div class="acts"><button class="btn sm" data-act="addOpen" type="button">إضافة عضو</button>
    <label class="ck"><input type="checkbox" data-k="s.openWithTeachers" data-bool="1" ${s.openWithTeachers ? 'checked' : ''}> إضافة معلمي مواد الفترة تلقائياً إلى المحضر</label></div>
    ${qbar('openEnv', 'محضر فتح المظروف:')}
    ${qbar('agree', 'محضر اتفاقية التصحيح:')}
  </section>
  <section class="card">
    <h2>الصفوف والشعب</h2>
    <div class="tw"><table class="et"><tr><th>الصف</th><th>رقم الصف في ملف نور</th><th>إضافة للشعبة</th><th>بداية أرقام الجلوس</th><th>العدد اليدوي (عند عدم رفع ملف)</th><th>وصف تحت اسم الصف في الجدول</th></tr>
    ${G.map(g => `<tr><td><b>${GNAME[g]}</b></td><td>${inp(`s.codes.${g}`, s.codes[g])}</td><td>${inp(`s.secOff.${g}`, s.secOff[g], { num: 1, type: 'number' })}</td><td>${inp(`s.seatStart.${g}`, s.seatStart[g], { num: 1, type: 'number' })}</td><td>${inp(`s.manualTot.${g}`, s.manualTot[g], { num: 1, type: 'number' })}</td><td>${inp(`s.gsub.${g}`, s.gsub[g])}</td></tr>`).join('')}
    </table></div>
    <p class="hint">الصف 1314 = الأول ثانوي (شعب 1–8)، و1416 = الثاني ثانوي (شعب 11–18)، و1516 = الثالث ثانوي (شعب 21–28). يُضاف رقم «إضافة للشعبة» إلى رقم الفصل في ملف نور تلقائياً.</p>
  </section>
  <section class="card">
    <h2>تعليمات مهمة للاختبار</h2>
    ${instrEditor()}
    <div class="grid">
      <label>درجة الاختبار الافتراضية ${inp('s.mark', s.mark, { num: 1, type: 'number' })}</label>
    </div>
  </section>`;
}

/* ----- الجدول ----- */
/* شريط إخراج مباشر: معاينة وطباعة وكل الصيغ من نفس شاشة الإعداد */
function outBar(id, title) {
  const oo = id === 'schedule' && IS_ADULT && SCHV !== 'all' ? { g: stageG(SCHV) } : null, od = oo ? ` data-o='${JSON.stringify(oo)}'` : '';
  const n = (() => { try { return buildForm(FORMS.find(f => f.id === id), oo || {}).length; } catch (e) { return 0; } })();
  if (od) title += ' — المرحلة ' + EDU_STAGES[SCHV].n;
  return `<section class="card outbar"><div class="obh"><b>🖨 ${title}</b><small>${n} ${n === 1 ? 'صفحة' : 'صفحات'} · يتحدث تلقائياً مع كل تعديل</small></div>
  <div class="obb"><button type="button" class="btn pri" data-act="qopen" data-form="${id}"${od}>👁 معاينة</button><button type="button" class="btn" data-act="qprint" data-form="${id}"${od}>🖨 طباعة</button><button type="button" class="btn" data-act="qpdf" data-form="${id}"${od}>PDF</button><button type="button" class="btn" data-act="qword" data-form="${id}"${od}>Word</button><button type="button" class="btn" data-act="qxls" data-form="${id}"${od}>Excel</button></div></section>`;
}
/* جدول الاختبارات في المجمع: لكل فترة مصفوفة (المرحلة × الصف) — نظيفة ومرنة، مع عرض مرحلة واحدة أو الكل */
var SCHV = 'all';
function schStages() { return SCHV === 'all' ? STG_ORDER : [SCHV]; }
function schAdultDay(d, di) {
  return `<div class="pmat">${d.p.map((p, pi) => `<div class="pmrow"><div class="pmh"><label>الفترة ${inp(`days.${di}.p.${pi}.n`, p.n, { style: 'width:6rem' })}</label><label>الوقت ${inp(`days.${di}.p.${pi}.t`, p.t, { style: 'width:7.5rem' })}</label><span class="sp1"></span><button class="x" data-act="delPer" data-i="${di}" data-j="${pi}" type="button" title="حذف الفترة">×</button></div>
    <div class="tw"><table class="et pmt"><tr><th></th>${[1, 2, 3].map(n => `<th>${GORD_[n]}</th>`).join('')}</tr>${schStages().map(s => `<tr><th class="pms" style="--sc:${EDU_STAGES[s].c}">${EDU_STAGES[s].a}</th>${stageG(s).map(g => `<td class="pg" data-l="${GLONG[g]}" style="--gc:${GCOL[g]}">${pickSel(`days.${di}.p.${pi}.s.${g}`, p.s[g] || '', subOpts(g), { kind: 's', ph: '—', other: 'كتابة مادة أخرى…' })}</td>`).join('')}</tr>`).join('')}</table></div></div>`).join('')}</div>`;
}
/* اقتراح جدول اختبارات مرحلة من موادها في الإسناد (يملأ الخانات الفارغة فقط، مادة لكل فترة) */
const NO_EXAM = /بدني|فني|نشاط|مهارات حياتي|حياتي|فعاليات|تربيه بدنيه/;
function schedSuggest(st) {
  const slots = []; S.days.forEach((d, di) => d.p.forEach((p, pi) => slots.push([di, pi]))); let n = 0;
  stageG(st).forEach(g => { const subs = [...new Set(S.ta.filter(x => +x.g === g && x.sub && !NO_EXAM.test(normName(x.sub))).map(x => x.sub.trim()))];
    const used = new Set(S.days.flatMap(d => d.p.map(p => (p.s[g] || '').trim())).filter(Boolean).map(normName)); const todo = subs.filter(s => !used.has(normName(s)));
    let k = 0; slots.forEach(([di, pi]) => { const p = S.days[di].p[pi]; if (k < todo.length && !(p.s[g] || '').trim() && !S.days[di].p.some((q, qi) => qi !== pi && (q.s[g] || '').trim())) { p.s[g] = todo[k++]; n++; } }); });
  return n;
}
function schViewBar() {
  if (!IS_ADULT) return ''; const cnt = s => S.days.reduce((a, d) => a + d.p.reduce((b, p) => b + stageG(s).filter(g => (p.s[g] || '').trim()).length, 0), 0);
  const sug = SCHV !== 'all' && S.ta.some(x => stageG(SCHV).includes(+x.g)) ? `<button type="button" class="btn sm" data-act="schSug" data-st="${SCHV}">✨ اقتراح مواد ${EDU_STAGES[SCHV].a} من الإسناد</button>` : '';
  return `<div class="schvw"><div class="schv seg" role="tablist" aria-label="عرض المراحل">${['all', ...STG_ORDER].map(s => `<button type="button" class="${SCHV === s ? 'on' : ''}" data-schv="${s}">${s === 'all' ? 'جميع المراحل' : EDU_STAGES[s].a + ` <small>${cnt(s)}</small>`}</button>`).join('')}</div>${sug}</div>`;
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-schv]'); if (!b) return; SCHV = b.dataset.schv; render(); });
function vSchedule() {
  return `${outBar('schedule', 'جدول الاختبارات العام')}${schViewBar()}
  <section class="card">
    <h2>أيام الاختبار والفترات</h2>
    ${typeof examCalBox === 'function' ? examCalBox() : ''}
    <p class="hint">أدخل التاريخ بالميلادي من التقويم أو اكتب اليوم/الشهر/السنة بالهجري؛ يتحول الآخر تلقائياً ويُكتب اسم اليوم من التاريخ. خانة «نص يدوي» تتجاوز التحويل إن أردت كتابة التاريخ كما تشاء.</p>
    <div class="acts wrap">
      <label class="inl">تاريخ أول يوم: <input class="in" type="date" id="genStart" value="${S.days[0] ? S.days[0].g : ''}"></label>
      <label class="ck"><input type="checkbox" id="genSkip" checked> تخطي الجمعة والسبت</label>
      <button class="btn sm" data-act="genDates" type="button">ترقيم التواريخ تلقائياً</button>
      <button class="btn sm pri" data-act="addDay" type="button">إضافة يوم</button>
    </div>
  </section>
  ${S.days.map((d, di) => {
    const h = toHijri(d.g);
    return `<section class="card day">
      <div class="dayhead">
        <span class="dname">${dayName(d)}</span>
        <label class="inl">ميلادي <input class="in" type="date" data-act-change="dayG" data-i="${di}" value="${d.g}" id="dg${di}"></label>
        <label class="inl">هجري
          <input class="in n2" type="number" min="1" max="30" data-act-change="dayH" data-i="${di}" data-part="2" value="${h[2]}" id="dh2${di}"> /
          <input class="in n2" type="number" min="1" max="12" data-act-change="dayH" data-i="${di}" data-part="1" value="${h[1]}" id="dh1${di}"> /
          <input class="in n4" type="number" min="1400" max="1600" data-act-change="dayH" data-i="${di}" data-part="0" value="${h[0]}" id="dh0${di}">
        </label>
        <label class="inl">نص يدوي ${inp(`days.${di}.txt`, d.txt, { ph: 'اختياري', style: 'width:9rem' })}</label>
        <span class="prevdate">يظهر في النماذج: <b>${dateTxt(d, ' — ')}</b></span>
        <span class="sp1"></span>
        <button class="btn sm ghost" data-act="moveDay" data-i="${di}" data-d="-1" type="button" title="تحريك لأعلى">↑</button>
        <button class="btn sm ghost" data-act="moveDay" data-i="${di}" data-d="1" type="button" title="تحريك لأسفل">↓</button>
        <button class="btn sm danger" data-act="delDay" data-i="${di}" type="button">حذف اليوم</button>
      </div>
      ${IS_ADULT ? schAdultDay(d, di) : `<div class="tw"><table class="et pertab"><tr><th>الفترة</th><th>الوقت</th>${G.map(g => `<th style="background:${GCOL[g]}">${GNAME[g]}</th>`).join('')}<th></th></tr>
      ${d.p.map((p, pi) => `<tr><td>${inp(`days.${di}.p.${pi}.n`, p.n, { style: 'width:6rem' })}</td><td>${inp(`days.${di}.p.${pi}.t`, p.t, { style: 'width:7rem' })}</td>
        ${G.map(g => `<td class="pg" data-l="${GSHORT[g]}" style="--gc:${GCOL[g]}">${pickSel(`days.${di}.p.${pi}.s.${g}`, p.s[g] || '', subOpts(g), { kind: 's', ph: '— بدون اختبار —', other: 'كتابة مادة أخرى…' })}</td>`).join('')}
        <td class="pdel"><button class="x" data-act="delPer" data-i="${di}" data-j="${pi}" type="button" title="حذف الفترة">×</button></td></tr>`).join('')}
      </table></div>`}
      <button class="btn sm" data-act="addPer" data-i="${di}" type="button">إضافة فترة</button>
    </section>`;
  }).join('')}
  ${G.map(g => `<datalist id="subl${g}">${[...new Set(S.st.filter(x => +x.g === g).map(x => x.sub))].map(v => `<option value="${esc(v)}"></option>`).join('')}</datalist>`).join('')}`;
}

/* ----- اللجان ----- */
/* لوحة مطابقة اللجان: المعتمد (الإحصائية) ↔ الطلاب بأسمائهم ↔ مقاعد اللجان — مع حلول بلمسة */
function comAlign() {
  const gs = IS_ADULT ? GA() : G, ap = gradeTotals(), base = comBase(), ct = comTotals(), hasStat = S.stat && S.stat.rows && S.stat.rows.length && cntMode() === 'stat';
  const d = (a, b) => a === b ? '<i>✓</i>' : `<b class="${a > b ? 'pl' : 'mi'}">${a > b ? '+' : ''}${a - b}</b>`;
  const okSeat = gs.every(g => ct[g] === base[g]), okAp = !hasStat || !S.students.length || gs.every(g => base[g] === ap[g]);
  return `<div class="calign ${okSeat && okAp ? 'ok' : 'bad'}"><div class="cah"><b>${okSeat && okAp ? '✓ الأعداد متطابقة' : 'مطابقة الأعداد'}</b><small>${hasStat ? 'المعتمد: الإحصائية العامة' : 'المعتمد: ملف نور'}</small></div>
  <table class="et sm rct"><tr><th>الصف</th>${hasStat && S.students.length ? '<th>المعتمد</th>' : ''}<th>${S.students.length ? 'بالأسماء' : 'العدد'}</th>${hasStat && S.students.length ? '<th>±</th>' : ''}<th>المقاعد</th><th>±</th><th>خارج</th></tr>
  ${gs.map(g => `<tr><th style="background:${GCOL[g]}">${GSHORT[g]}</th>${hasStat && S.students.length ? `<td><b>${ap[g]}</b></td>` : ''}<td>${base[g]}</td>${hasStat && S.students.length ? `<td>${d(base[g], ap[g])}</td>` : ''}<td>${ct[g]}</td><td>${d(ct[g], base[g])}</td><td>${exCount(g) || '—'}</td></tr>`).join('')}</table>
  <div class="stl">${!okSeat ? `<button type="button" class="btn sm pri" data-act="autoCounts">⚖ مطابقة مقاعد اللجان تلقائياً</button>` : ''}${!okAp ? `<button type="button" class="btn sm" data-act="exOpen">🚫 اختيار الطلاب الزائدين لاستبعادهم</button><button type="button" class="btn sm ghost" data-act="stuDiff">🔍 الفروق بالأسماء</button>` : ''}</div>
  ${!okAp ? `<p class="hint">«في التوزيع» = طلاب ملف الإرشاد بأسمائهم عدا المستبعدين. الفرق عن المعتمد غالباً طلاب في ملف نور ليسوا في الإحصائية (منقولون حديثاً) — استبعدهم من اللجان أو حدّث ملف نور.</p>` : ''}</div>`;
}
/* الطلاب خارج اللجان (عوق بصري، أمريكي سنوي، منقول…): استبعاد وإرجاع بحرية */
var EXQ = '', VIQ = { vi: '', ys: '' };
/* ===== طلاب العوق البصري: تحديد مرن + خيار استبعادهم من اللجان العامة، وتنعكس أسماؤهم على كشوفهم ===== */
const VI_WHY = 'عوق بصري', YS_WHY = 'برنامج يسير';
/* برامج اللجان الخاصة: العوق البصري، وبرنامج يسير — لكل برنامج طلابه ولجنته وكشوفه، والطالب في برنامج واحد فقط */
const PRG = {
  vi: { f: 'vi', why: VI_WHY, t: 'طلاب العوق البصري', one: 'العوق البصري', ic: '👁', ex: 'viEx', c: 'vic', no: 'خاصة', rw: true, re: /بصري/, sp: 'كشف حضور - طلاب العوق البصري', fC: 'viCom', fG: 'viGrades', fA: 'viAtt' },
  ys: { f: 'ys', why: YS_WHY, t: 'طلاب برنامج يسير', one: 'برنامج يسير', ic: '🌱', ex: 'ysEx', c: 'ysc', no: 'يسير', rw: false, re: /يسير/, sp: 'كشف حضور - طلاب برنامج يسير', fC: 'ysCom', fG: 'ysGrades', fA: 'ysAtt' } };
const PRK = ['vi', 'ys'], PWHY = new Set([VI_WHY, YS_WHY]);
function pkOf(x) { return x && x.vi ? 'vi' : x && x.ys ? 'ys' : null; }
function pkForm(id) { return /^ys/.test(id || FORM || '') ? 'ys' : 'vi'; }
function viList(p) { const f = PRG[p || 'vi'].f; return S.students.filter(x => x[f]).sort((a, b) => gi(a.g) - gi(b.g) || a.sec - b.sec || a.n.localeCompare(b.n, 'ar')); }
function viStatG(p) { const r = {}; ((S.stat || {}).tracks || []).filter(x => PRG[p || 'vi'].re.test(x.name)).forEach(x => { const g = +x.g || 0; r[g] = (r[g] || 0) + (x.v || []).reduce((p, q) => p + (+q || 0), 0); }); return r; }
function viGap(p) { const sn = viStatN(p); if (!sn || !S.students.length) return null; const vg = viStatG(p), by = Object.keys(vg).filter(g => +g && G.includes(+g)).map(g => ({ g: +g, st: vg[g], n: viList(p).filter(x => x.g === +g).length })).filter(z => z.st !== z.n), n = viList(p).length; return n === sn && !by.length ? null : { st: sn, n, by }; }
function viStatN(p) { return ((S.stat || {}).tracks || []).filter(x => PRG[p || 'vi'].re.test(x.name)).reduce((a, x) => a + (x.v || []).reduce((p, q) => p + (+q || 0), 0), 0); }
function viApply() {
  const sig0 = S.students.map(x => (x.ex ? 1 : 0) + (x.exWhy || '')).join('|');
  S.students.forEach(x => {
    if (x.vi && x.ys) delete x.ys;
    const pk = pkOf(x); if (x.ex && !PWHY.has(x.exWhy)) return;
    if (x.ex && (!pk || x.exWhy !== PRG[pk].why)) { delete x.ex; delete x.exWhy; }
    if (pk && exScope(x) === 'full') { x.ex = true; x.exWhy = PRG[pk].why; x.com = null; x.seat = null; }
    else if (x.ex) { delete x.ex; delete x.exWhy; }
  });
  PRK.forEach(p => { const P = PRG[p]; let sl = S.special.find(l => P.re.test(l.title || ''));
    const vl = viList(p); if (!sl && vl.length) { sl = { title: P.sp, kind: 'sign', rows: [] }; S.special.push(sl); }
    if (sl) { const man = sl.rows.filter(r => r.n && r.n.trim() && !S.students.some(s => normName(s.n) === normName(r.n))); sl.rows = vl.map(s => ({ n: s.n, g: s.g })).concat(man); } });
  if (S.students.map(x => (x.ex ? 1 : 0) + (x.exWhy || '')).join('|') !== sig0) S.distributed = false;
}
/* ===== نطاق الاستبعاد لكل طالب: في اللجان / خارجها كامل الاختبار (الأساس) / خارجها في أيام أو مواد محددة ===== */
function slotK(d, pi) { return d.g + '#' + pi; }
function seK(se) { return slotK(se.day, se.pi); }
function stuSlots(x) { const out = []; S.days.forEach(d => d.p.forEach((p, pi) => { const sb = (((p.s || {})[x.g]) || '').trim(); if (sb) out.push({ k: slotK(d, pi), d, p, pi, sb }); })); return out; }
function exScope(x) {
  const pk = pkOf(x), P = pk && PRG[pk];
  if (x.ex && !(P && x.exWhy === P.why)) return 'full';
  if (P) { const m = x.vm || (S.s[P.ex] ? 'full' : 'in'); return m === 'part' ? ((x.pt || []).length ? 'part' : 'in') : m; }
  return (x.pt || []).length && x.ptWhy ? 'part' : 'in';
}
function exOut(x) { return exScope(x) !== 'in'; }
function exWhyOf(x) { const pk = pkOf(x), P = pk && PRG[pk]; return x.ex && !(P && x.exWhy === P.why) ? x.exWhy || '' : P ? P.why : x.ptWhy || ''; }
function ptHas(x, k) { return exScope(x) === 'part' && x.pt.includes(k); }
function ptSubs(x) { const s = new Set(x.pt || []); return stuSlots(x).filter(z => s.has(z.k)); }
function ptTxt(x, sep) { return ptSubs(x).map(z => `${dayName(z.d)} ${dateShort(z.d)}: ${esc(z.sb)}`).join(sep || '، '); }
function scopeTxt(x) { const sc = exScope(x); return sc === 'full' ? 'كامل الاختبار' : sc === 'part' ? `${ptSubs(x).length} من ${stuSlots(x).length} مواد` : ''; }
function ptAny() { return S.students.some(x => x.pt && x.pt.length && exScope(x) === 'part'); }
/* عدد طلاب اللجنة الفعلي في فترة معينة: يُطرح من يختبر تلك المادة في لجنة خاصة */
function comN(c, g, se) { const n = +c.c[g] || 0; if (!se || !S.distributed || !ptAny()) return n; const k = seK(se); return Math.max(0, n - S.students.filter(x => x.g === g && x.com === c.no && ptHas(x, k)).length); }
/* ===== لجنة طلاب العوق البصري ===== */
function vic(p) { const P = PRG[p || 'vi'], v = S.s[P.c] = S.s[P.c] || {}; if (v.no == null) v.no = P.no; v.obs = v.obs || {}; v.rw = v.rw || {}; return v; }
function vicIn(x, k, p) { p = p || 'vi'; if (pkOf(x) !== p) return false; const sc = exScope(x); return sc === 'full' ? x.ex && x.exWhy === PRG[p].why : sc === 'part' && x.pt.includes(k); }
function vicAll(p) { p = p || 'vi'; return viList(p).filter(x => exOut(x) && exWhyOf(x) === PRG[p].why); }
function vicSes(p) { p = p || 'vi'; return sessions().map(se => { const k = seK(se); const st = viList(p).filter(x => vicIn(x, k, p) && ((se.per.s[x.g] || '').trim())); return { se, k, st }; }).filter(z => z.st.length); }
function vicSeats() { const m = new Map(); if (!S.distributed) return m;
  G.forEach(g => { let mx = 0; S.students.forEach(x => { if (x.g === g && +x.seat > mx) mx = +x.seat; }); if (!mx) mx = (+(S.s.seatStart || {})[g] || g * 1000 + 1) - 1;
    S.students.filter(x => x.g === g && pkOf(x) && x.ex && x.exWhy === PRG[pkOf(x)].why).sort((a, b) => PRK.indexOf(pkOf(a)) - PRK.indexOf(pkOf(b)) || a.sec - b.sec || a.n.localeCompare(b.n, 'ar')).forEach(x => m.set(x, ++mx)); }); return m; }
function stuSeat(x, M) { return x.seat != null ? x.seat : (M || vicSeats()).get(x) || ''; }
function stuComTxt(x) { const pk = pkOf(x); return x.com != null ? x.com : pk && x.ex && x.exWhy === PRG[pk].why ? vic(pk).no || PRG[pk].no : ''; }
function secLbl(x) { const off = +((S.s.secOff || {})[x.g]) || 0; return off && x.sec > off ? x.sec - off : x.sec; }
function obsBusy(name, se) { const k = normName(name || ''); if (!k) return ''; if (S.com.some(c => obsList(`${se.key}_${c.no}`).some(n => normName(n || '') === k))) return 'ملاحظ في لجنة عامة بنفس الفترة'; if (sessionSubjects(se).some(x => teachersOfSubject(x.sub, x.g).concat(teacherOf(x.sub, x.g)).some(n => normName(n || '') === k))) return 'معلم مادة تُختبر في نفس الفترة'; return ''; }
function vicBox(p) {
  p = p || 'vi'; const P = PRG[p], all = vicAll(p); if (!all.length) return '';
  const V = vic(p), M = vicSeats(), ss = vicSes(p), T2 = typeof tchAll === 'function' ? tchAll() : S.teachers;
  const rwIn = (x, f) => `<input class="in" list="vicT" data-vp="${p}" data-vic="rw" data-vk="${esc(sKey(x))}" data-f="${f}" value="${esc(((V.rw[sKey(x)] || {})[f]) || '')}" placeholder="${f === 'r' ? 'القارئ' : 'الكاتب'}">`;
  return `<div class="vicbox${p === 'ys' ? ' ysb' : ''}"><div class="vih"><b>🏫 لجنة ${P.t}</b><span>${all.length} طالباً · ${ss.length} فترة</span></div>
    <div class="vicf"><label><span>رقم/اسم اللجنة</span><input class="in" data-vp="${p}" data-vic="no" value="${esc(V.no)}"></label><label><span>المقر</span><input class="in" data-vp="${p}" data-vic="place" value="${esc(V.place || '')}" placeholder="${p === 'ys' ? 'مثل: غرفة مصادر التعلم' : 'مثل: غرفة الإرشاد'}"></label><label><span>الوقت الإضافي (دقيقة)</span><input class="in" type="number" min="0" data-vp="${p}" data-vic="ext" value="${esc(V.ext || '')}" placeholder="—"></label></div>
    ${(ov => ov.length ? `<div class="vicgym"><span>🏟 ${V.gym ? `مرتبطة بلجان ${esc(comPlace(ov[0]) || 'الصالة')} (${ov.map(c => c.no).join('، ')}) — مقرها معها` : `ربطها بلجان ${esc(comPlace(ov[0]) || 'الصالة الرياضية')} (${ov.map(c => c.no).join('، ')})؟`}</span><button type="button" class="btn sm${V.gym ? ' ghost' : ''}" data-act="vicGym" data-p="${p}">${V.gym ? 'إلغاء الربط' : '🔗 ربط'}</button></div>` : '')(S.com.filter(comIsOv))}
    <div class="vicl"><b>${P.rw ? 'الطلاب والقارئ والكاتب' : 'الطلاب'}</b>${all.map(x => `<div class="vicr"><span class="vicn"><b>${esc(x.n)}</b><small>${GSHORT[x.g]}/${secLbl(x)}${stuSeat(x, M) ? ` · جلوس ${stuSeat(x, M)}` : ''} · ${scopeTxt(x)}</small></span>${P.rw ? rwIn(x, 'r') + rwIn(x, 'w') : ''}</div>`).join('')}</div>
    ${ss.length ? `<div class="vicl"><b>الملاحظ في كل فترة</b>${ss.map(z => { const nm = V.obs[z.k] || '', bz = obsBusy(nm, z.se); return `<div class="vicr"><span class="vicn"><b>${dayName(z.se.day)} ${dateShort(z.se.day)}</b><small>${esc(z.se.per.n || '')} · ${z.st.map(x => `${esc(x.n.split(' ')[0])}: ${esc(z.se.per.s[x.g].trim())}`).join('، ')}</small></span><input class="in${bz ? ' warn' : ''}" list="vicT" data-vp="${p}" data-vic="obs" data-vk="${esc(z.k)}" value="${esc(nm)}" placeholder="اسم الملاحظ"${bz ? ` title="${bz}"` : ''}>${bz ? `<small class="vicw">⚠ ${bz}</small>` : ''}</div>`; }).join('')}</div>` : '<p class="hint">لا توجد فترات في جدول الاختبارات بعد.</p>'}
    <datalist id="vicT">${T2.map(n => `<option value="${esc(n)}"></option>`).join('')}</datalist>
    <div class="stl"><button type="button" class="btn sm pri" data-act="qopen" data-form="${P.fC}">🖨 بيان لجنة ${P.one}</button></div></div>`;
}
document.addEventListener('change', e => { const el = e.target; if (!el || !el.dataset || !el.dataset.vic) return; const V = vic(el.dataset.vp || 'vi'), f = el.dataset.vic, v = el.value.trim();
  if (f === 'rw') { const r = V.rw[el.dataset.vk] = V.rw[el.dataset.vk] || {}; r[el.dataset.f] = v; } else if (f === 'obs') { if (v) V.obs[el.dataset.vk] = v; else delete V.obs[el.dataset.vk]; } else V[f] = v;
  save(); if (f === 'obs') render(); });
function vicPages(p) {
  p = p || 'vi'; const P = PRG[p], all = vicAll(p); if (!all.length) return [`<p class="txt">لا يوجد ${P.t} خارج اللجان العامة. حدّدهم من «الملفات الأساسية».</p>`];
  const V = vic(p), M = vicSeats(), ss = vicSes(p);
  const info = T([[L('رقم اللجنة', { w: '17%' }), { v: `<b style="font-size:15pt">${esc(V.no || '')}</b>` }, L('المقر', { w: '12%' }), { v: esc(V.place || '') }, L('الوقت الإضافي', { w: '15%' }), { v: V.ext ? `${esc(V.ext)} دقيقة` : '' }, L('عدد الطلاب', { w: '13%' }), { v: `<b>${all.length}</b>` }]]);
  const r1 = [[H('م', { w: '4%' }), H('رقم الجلوس', { w: '9%' }), H('اسم الطالب'), H('الصف', { w: '8%' }), H('الفصل', { w: '6%' }), H('الاختبار في اللجنة', { w: P.rw ? '19%' : '26%' }), ...(P.rw ? [H('القارئ', { w: '15%' }), H('الكاتب', { w: '15%' })] : [H('ملاحظات', { w: '18%' })])]];
  all.forEach((x, i) => { const rw = V.rw[sKey(x)] || {}; r1.push([i + 1, `<b>${stuSeat(x, M)}</b>`, { v: `<b>${esc(x.n)}</b>`, al: 'right' }, Gc(x.g, GSHORT[x.g]), secLbl(x), { v: exScope(x) === 'full' ? 'جميع المواد' : ptTxt(x, '<br>'), fs: '8.5pt' }, ...(P.rw ? [esc(rw.r || ''), esc(rw.w || '')] : [''])]); });
  const r2 = [[H('اليوم والتاريخ', { w: '17%' }), H('الفترة', { w: '11%' }), H('الطالب والمادة'), H('الملاحظ', { w: '19%' }), H('توقيع الملاحظ', { w: '13%' }), H('عدد الأوراق', { w: '9%' })]];
  ss.forEach(z => r2.push([L(`${dayName(z.se.day)}<br><span style="color:#c00000">${dateTxt(z.se.day)}</span>`), { v: `${esc(z.se.per.n || '')}<br><small>${esc(z.se.per.t || '')}</small>` }, { v: z.st.map(x => `${esc(x.n)} <small>(${GSHORT[x.g]})</small>: <b>${esc(z.se.per.s[x.g].trim())}</b>`).join('<br>'), al: 'right', fs: '9pt' }, esc(V.obs[z.k] || ''), '', `<b>${z.st.length}</b>`]));
  if (r2.length === 1) r2.push([{ v: 'لا توجد فترات في جدول الاختبارات', cs: 6 }]);
  return [title('بيان لجنة ' + P.t, yearLine()) + info + sp(8) + T(r1) + sp(10) + `<p class="ds" style="text-align:right"><b>جدول اللجنة والملاحظين</b></p>` + T(r2) + sp(14) + sigs([['رئيس لجنة الاختبارات', ''], ['وكيل شؤون الطلاب', S.s.stuDep || ''], ['مدير المدرسة', S.s.principal || '']])];
}
/* ===== التراجع عن آخر تغيير في الاستبعاد ===== */
let EX_UNDO = null;
function exMark() { EX_UNDO = { n: S.students.length, st: JSON.stringify(S.students.map(x => [x.vi, x.vm, x.ex, x.exWhy, x.pt, x.ptWhy, x.com, x.seat, x.ys, x.ysH])), com: JSON.stringify(S.com.map(c => c.c)), viEx: S.s.viEx, ysEx: S.s.ysEx, imp: JSON.stringify(S.s.exImp || []), c0: JSON.stringify(S.students.map(x => [x.com0, x.seat0])), dist: S.distributed, sp: JSON.stringify(S.special) }; }
function exUndo() { const u = EX_UNDO; if (!u || u.n !== S.students.length) return toast('لا يوجد ما يُتراجع عنه', true);
  const F = ['vi', 'vm', 'ex', 'exWhy', 'pt', 'ptWhy', 'com', 'seat', 'ys', 'ysH']; JSON.parse(u.st).forEach((a, i) => { const x = S.students[i]; F.forEach((f, j) => { if (a[j] == null || a[j] === false && f !== 'com') delete x[f]; else x[f] = a[j]; }); if (x.com === undefined) x.com = null; if (x.seat === undefined) x.seat = null; });
  JSON.parse(u.com).forEach((c, i) => { if (S.com[i]) S.com[i].c = c; }); S.s.viEx = u.viEx; S.s.ysEx = u.ysEx; S.distributed = u.dist; S.s.exImp = JSON.parse(u.imp || '[]'); JSON.parse(u.c0 || '[]').forEach((a, i) => { const x = S.students[i]; if (!x) return; if (a[0] == null) { delete x.com0; delete x.seat0; } else { x.com0 = a[0]; x.seat0 = a[1]; } }); S.special = JSON.parse(u.sp); EX_UNDO = null; save(true); render(); toast('↶ تم التراجع وأُعيد كل شيء كما كان'); }
function toastU(msg) { const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span><button type="button" class="tundo" data-act="exUndo">↶ تراجع</button>`; t.className = 'toast show tu'; clearTimeout(t._t); t._t = setTimeout(() => t.className = 'toast', 9000); }
/* ===== بطاقة الطالب: تُفتح بلمس اسمه من أي قائمة ===== */
function stuSheet(k) {
  const x = S.students.find(s => sKey(s) === k); if (!x) return; const sl = stuSlots(x);
  const st = { pk: pkOf(x), sc: exScope(x), why: exWhyOf(x) && !PWHY.has(exWhyOf(x)) ? exWhyOf(x) : 'أخرى', sel: new Set(x.pt && x.pt.length ? x.pt : []) };
  const w = document.createElement('div'); w.className = 'modal stusheet'; document.body.appendChild(w);
  const draw = () => { const out = st.sc !== 'in';
    w.innerHTML = `<div class="box"><h3>${esc(x.n)}</h3><p class="mut">${GNAME[x.g] || ''} · فصل ${secLbl(x)}${x.com != null ? ` · لجنة ${x.com} · جلوس ${x.seat}` : ''}</p>
    <div class="row-label">البرنامج الخاص:</div>
    <div class="seg ssseg sspk"><button type="button" data-ss="pk" data-v="" class="${!st.pk ? 'on' : ''}">لا يوجد</button>${PRK.map(p => `<button type="button" data-ss="pk" data-v="${p}" class="${st.pk === p ? 'on' : ''}">${PRG[p].ic} ${PRG[p].one}</button>`).join('')}</div>
    <div class="row-label">اختباره:</div>
    <div class="seg ssseg"><button type="button" data-ss="in" class="${st.sc === 'in' ? 'on' : ''}">في اللجان العامة</button><button type="button" data-ss="full" class="${st.sc === 'full' ? 'on' : ''}">خارجها: كامل الاختبار</button><button type="button" data-ss="part" class="${st.sc === 'part' ? 'on' : ''}">خارجها: مواد محددة</button></div>
    ${out && !st.pk ? `<label class="sswhy">السبب <select class="in" data-ss="why">${EX_WHY.filter(w2 => !PWHY.has(w2)).map(w2 => `<option${w2 === st.why ? ' selected' : ''}>${w2}</option>`).join('')}</select></label>` : ''}
    ${st.sc === 'part' ? (sl.length ? `<p class="hint">المس المواد التي يختبرها <b>خارج</b> لجنته${st.pk ? ` (في لجنة ${PRG[st.pk].one})` : ''} — وفي بقية المواد يبقى في لجنته برقم جلوسه.</p><div class="sssl">${sl.map(z => `<button type="button" class="vst${st.sel.has(z.k) ? ' on' : ''}" data-ss="sl" data-k="${esc(z.k)}"><i>${st.sel.has(z.k) ? '✓' : '+'}</i>${dayName(z.d)} ${dateShort(z.d)} — <b>${esc(z.sb)}</b></button>`).join('')}</div><div class="acts"><button type="button" class="btn sm ghost" data-ss="slAll">تحديد الكل</button><button type="button" class="btn sm ghost" data-ss="slNone">مسح</button><small class="mut">${st.sel.size} من ${sl.length}</small></div>` : '<p class="hint">أدخل جدول الاختبارات أولاً لتظهر مواد الطالب.</p>') : ''}
    <div class="acts"><button type="button" class="btn pri" data-ss="ok">حفظ</button><button type="button" class="btn ghost" data-ss="x">إلغاء</button></div></div>`; };
  draw();
  w.addEventListener('change', e => { const a = e.target.dataset.ss; if (a === 'why') st.why = e.target.value; });
  w.addEventListener('click', e => { if (e.target === w) return w.remove(); const b = e.target.closest('[data-ss]'); if (!b || b.tagName === 'INPUT' || b.tagName === 'SELECT') return; const a = b.dataset.ss;
    if (a === 'x') return w.remove();
    if (a === 'pk') { st.pk = b.dataset.v || null; if (st.pk && st.sc === 'in' && S.s[PRG[st.pk].ex]) st.sc = 'full'; return draw(); }
    if (['in', 'full', 'part'].includes(a)) { st.sc = a; if (a === 'part' && !st.sel.size && sl[0]) sl.forEach(z => st.sel.add(z.k)); return draw(); }
    if (a === 'sl') { st.sel.has(b.dataset.k) ? st.sel.delete(b.dataset.k) : st.sel.add(b.dataset.k); return draw(); }
    if (a === 'slAll') { sl.forEach(z => st.sel.add(z.k)); return draw(); } if (a === 'slNone') { st.sel.clear(); return draw(); }
    if (a === 'ok') { if (st.sc === 'part' && !st.sel.size) return toast('اختر مادة واحدة على الأقل، أو اختر «كامل الاختبار»', true);
      if (st.sc === 'part' && st.sel.size === sl.length) st.sc = 'full';
      exMark(); const was = exScope(x);
      delete x.vi; delete x.ys; if (st.pk) x[PRG[st.pk].f] = true;
      if (x.ex && !PWHY.has(x.exWhy)) { delete x.ex; delete x.exWhy; }
      delete x.vm; delete x.pt; delete x.ptWhy;
      if (st.sc === 'part') x.pt = sl.filter(z => st.sel.has(z.k)).map(z => z.k);
      if (st.pk) { if (st.sc !== (S.s[PRG[st.pk].ex] ? 'full' : 'in')) x.vm = st.sc; }
      else if (st.sc === 'full') { x.ex = true; x.exWhy = st.why; x.com = null; x.seat = null; }
      else if (st.sc === 'part') x.ptWhy = st.why;
      viApply(); const m = exAfterChange(); save(true); w.remove(); render();
      const sc = exScope(x); return toastU(`«${x.n.split(' ').slice(0, 2).join(' ')}»: ${sc === 'in' ? 'في اللجان العامة' : sc === 'full' ? 'خارج اللجان كامل الاختبار' : `خارج لجنته في ${x.pt.length} مواد فقط`}${was === sc ? '' : ''}${m}`); }
  });
}
var VIG = {}, VISEC = {};
/* ===== تثبيت التوزيع المطبوع: الاستبعاد بعد الطباعة يُخرج الطالب من لجنته فقط دون إعادة توزيع أحد،
   ويُسجَّل ما تغيّر في كل لجنة مع المطبوعات التي يلزم إعادة طباعتها لتلك اللجان فقط ===== */
function exFreezeOn() { return S.s.exFreeze !== false; }
function exFreezeApply() {
  const u = EX_UNDO, prev = u && u.n === S.students.length ? JSON.parse(u.st) : null, imp = S.s.exImp = S.s.exImp || [];
  /* طالب يسير يُسمّى بعد الطباعة: يبقى عدد لجنته كما هو ويُحذف اسمه فقط، والعدد من لجان الصالة (أو من الخصم بالعدد المسبق) */
  const skip = new Set(), ysPend = g => { const cut = ysCutG()[g] || 0, used = S.students.filter(z => z.g === g && z.ysH === 'pend').length; return cut - used; };
  const chg = new Set();
  S.students.forEach((x, i) => { const pc = prev ? prev[i][6] : null, ps = prev ? prev[i][7] : null;
    if (x.ex) { if (pc != null && x.com0 == null) { chg.add(i); x.com0 = pc; x.seat0 = ps;
        if (pkOf(x) === 'ys' && x.exWhy === YS_WHY) { if (ysPend(x.g) > 0) { x.ysH = 'pend'; } else { const gy = gymFor(x.g, true); if (gy) { gy.c[x.g] = (+gy.c[x.g] || 0) - 1; x.ysH = gy.no; imp.push({ c: gy.no, g: x.g, d: -1, cnt: 1, yn: 1, why: YS_WHY }); } }
          if (x.ysH != null) { skip.add(i); imp.push({ c: pc, g: x.g, d: 0, n: x.n, nm: 1, v: 1, why: YS_WHY }); } else imp.push({ c: pc, g: x.g, d: -1, n: x.n, why: exWhyOf(x) }); }
        else imp.push({ c: pc, g: x.g, d: -1, n: x.n, why: exWhyOf(x) }); } x.com = null; x.seat = null; }
    else if (x.com == null) { const c = x.com0 != null ? x.com0 : pc; if (c != null && S.com.some(k => k.no === c)) { chg.add(i); x.com = c; x.seat = x.seat0 != null ? x.seat0 : ps;
        if (x.ysH != null) { skip.add(i); if (x.ysH !== 'pend') { const gy = S.com.find(k => k.no === x.ysH); if (gy) { gy.c[x.g] = (+gy.c[x.g] || 0) + 1; imp.push({ c: gy.no, g: x.g, d: 1, cnt: 1, yn: 1, why: YS_WHY }); } } imp.push({ c, g: x.g, d: 0, n: x.n, nm: 1, v: -1, why: YS_WHY }); delete x.ysH; }
        else imp.push({ c, g: x.g, d: 1, n: x.n }); } delete x.com0; delete x.seat0; } });
  /* أعداد كل لجنة = الطلاب المسكَّنون فيها فعلاً */
  /* تعديل الأعداد بالفرق فقط: لجنة من خرج −1 ولجنة من عاد +1 — فلا يمس أي خصم بالعدد أو مقعد منقول */
  if (prev) S.students.forEach((x, i) => { const pc = prev[i][6], nc = x.ex ? null : x.com; if (pc === nc || skip.has(i) || !chg.has(i)) return; const a = pc != null && S.com.find(k => k.no === pc), b = nc != null && S.com.find(k => k.no === nc); if (a) a.c[x.g] = Math.max(0, (+a.c[x.g] || 0) - 1); if (b) b.c[x.g] = (+b.c[x.g] || 0) + 1; });
  /* موازنة بالأعداد (حين لا توجد أرقام جلوس أو بقي فرق): أي زيادة أو نقص في عدد طلاب صف يُؤخذ من لجان الصالة أو يُضاف إليها — من آخرها */
  { const base = comBase(), ov = S.com.filter(comIsOv).sort((a, b) => (+b.no) - (+a.no));
    G.forEach(g => { let df = (+base[g] || 0) - S.com.reduce((a, c) => a + (+c.c[g] || 0), 0); if (!df || !ov.length) return;
      if (df < 0) { for (const c of ov) { if (!df) break; const t = Math.min(-df, +c.c[g] || 0); if (!t) continue; c.c[g] -= t; df += t; imp.push({ c: c.no, g, d: -t, cnt: t, why: 'استبعاد' }); } }
      else { const c = ov.find(c => (+c.c[g] || 0) > 0) || ov[0]; c.c[g] = (+c.c[g] || 0) + df; imp.push({ c: c.no, g, d: df, cnt: df, why: 'إرجاع' }); } }); }
  const seated = S.students.some(x => x.seat != null), lost = seated ? S.students.filter(x => !x.ex && x.com == null) : []; S.distributed = seated ? !lost.length : S.distributed;
  /* حركة الطالب ذهاباً وإياباً تُلغي بعضها */
  const m = new Map(), kk = r => r.c + '|' + r.g + '|' + (r.nm ? '#nm|' : '') + normName(r.n || ''); imp.forEach(r => { if (!r.cnt) m.set(kk(r), (m.get(kk(r)) || 0) + (r.nm ? (r.v || 0) : r.d)); });
  /* الخصم بالعدد من الصالة ذهاباً وإياباً يُلغي بعضه أيضاً */
  const mc = new Map(); imp.forEach(r => { if (r.yn) { const k = r.c + '|' + r.g; mc.set(k, (mc.get(k) || 0) + r.d); } });
  S.s.exImp = imp.filter(r => r.yn ? mc.get(r.c + '|' + r.g) !== 0 : r.cnt ? true : r.nm ? r.v == null || m.get(kk(r)) > 0 : m.get(kk(r)) !== 0);
  if (lost.length) return ` — ⚠ ${lost.length} طالباً بلا لجنة سابقة، أعد التوزيع لهم`;
  const cs = [...new Set(S.s.exImp.map(r => r.c))]; return cs.length ? ` — ثُبّت التوزيع، وتغيّرت ${cs.length === 1 ? 'لجنة واحدة' : cs.length === 2 ? 'لجنتان' : cs.length + ' لجان'}: انظر «ما يجب إعادة طباعته»` : ' — ثُبّت التوزيع';
}
/* ===== تحديث ملف الطلاب بعد الطباعة: يبقى كل طالب في لجنته ورقم جلوسه، والمنقول يُخصم من لجان الصالة حسب صفه، والجديد يُضاف إليها ===== */
function rosterPrev() { return S.students.map(x => ({ id: x.id, n: x.n, g: x.g, com: x.com, seat: x.seat, ex: !!x.ex })); }
function gymFor(g, need) { const ov = S.com.filter(comIsOv).sort((a, b) => (+b.no) - (+a.no)); return need ? ov.find(c => (+c.c[g] || 0) > 0) : (ov.find(c => (+c.c[g] || 0) > 0) || ov[0]); }
function rosterReconcile(prev, prevCom) {
  const key = x => x.id ? 'i' + String(x.id).replace(/\D/g, '') : 'n' + normName(x.n), pm = new Map(), pn = new Map(); prev.forEach(o => { pm.set(key(o), o); pn.set('n' + normName(o.n), o); });
  if (prevCom) S.com.forEach(c => { const o = prevCom.find(z => String(z.no) === String(c.no)); if (o && o.c) c.c = Object.assign({}, o.c); });
  const seen = new Set(), arr = [], imp = S.s.exImp = S.s.exImp || [], cut = S.s.trCut = S.s.trCut || {}, out = S.s.trOut = S.s.trOut || [], R = { keep: 0, out: [], inn: [], noGym: 0 };
  S.students.forEach(x => { x.com = null; x.seat = null; if (x.ex) return; const o = pm.get(key(x)) || pn.get('n' + normName(x.n)); if (o) seen.add(o);
    if (o && !o.ex && o.com != null && o.g === x.g && S.com.some(c => c.no === o.com)) { x.com = o.com; x.seat = o.seat; R.keep++; } else arr.push(x); });
  prev.filter(o => !seen.has(o) && !o.ex && o.com != null).forEach(o => { const gy = gymFor(o.g, true);
    if (gy) { gy.c[o.g] = (+gy.c[o.g] || 0) - 1; (cut[gy.no] = cut[gy.no] || {})[o.g] = ((cut[gy.no] || {})[o.g] || 0) + 1; imp.push({ c: gy.no, g: o.g, d: -1, cnt: 1, why: 'منقول' }); out.push({ n: o.n, g: o.g, com: o.com, seat: o.seat, at: stamp() }); imp.push({ c: o.com, g: o.g, d: 0, n: o.n, why: 'منقول', nm: 1 }); }
    else { const c = S.com.find(k => k.no === o.com); if (c) c.c[o.g] = Math.max(0, (+c.c[o.g] || 0) - 1); imp.push({ c: o.com, g: o.g, d: -1, n: o.n, why: 'منقول' }); R.noGym++; }
    R.out.push(o); });
  arr.forEach(x => { const gy = gymFor(x.g) || S.com.slice().reverse().find(c => (+c.c[x.g] || 0) > 0) || S.com[S.com.length - 1]; if (!gy) return;
    gy.c[x.g] = (+gy.c[x.g] || 0) + 1; const mx = Math.max(0, ...S.students.filter(z => z.g === x.g && z.seat != null).map(z => +z.seat || 0), ...out.filter(z => z.g === x.g).map(z => +z.seat || 0)); x.com = gy.no; x.seat = mx ? mx + 1 : (+S.s.seatStart[x.g] || x.g * 1000 + 1); imp.push({ c: gy.no, g: x.g, d: 1, n: x.n, why: 'جديد' }); R.inn.push(x); });
  S.distributed = !S.students.some(x => !x.ex && x.com == null); return R;
}
function rosterMsg(R) { if (!R) return ''; const a = []; if (R.out.length) a.push(`نُقل ${R.out.length === 1 ? 'طالب واحد' : R.out.length + ' طلاب'}: ${R.out.map(o => `${o.n.split(' ').slice(0, 3).join(' ')} (${GSHORT[o.g]})`).join('، ')}${R.noGym ? '' : ' — خُصم من لجان الصالة حسب صفه'}`); if (R.inn.length) a.push(`طالب جديد ${R.inn.length}: أُضيف إلى لجان الصالة`); return a.length ? ` — ثُبّت التوزيع المطبوع. ${a.join(' · ')}. انظر «ما يجب إعادة طباعته»` : ' — ثُبّت التوزيع المطبوع ولم يتغير أحد'; }
/* استرجاع التوزيع المطبوع بعد رفع ملف أعاد ضبطه: من النسخة المحلية السابقة أو من سجل السحابة */
async function rosterRecover() {
  let snap = null; try { snap = JSON.parse(localStorage.getItem(LS_KEY + '-preRoster') || 'null'); } catch (e) { }
  const totsOf = L => { const t = {}; G.forEach(g => t[g] = 0); (L || []).forEach(x => { if (!x.ex && t[x.g] != null) t[x.g]++; }); return t; }, curT = totsOf(S.students), same = t => G.every(g => (+t[g] || 0) === (+curT[g] || 0));
  let cntV = null;
  if (!(snap && snap.st && snap.st.some(x => x.seat != null)) && SYNC_CODE) {
    toast('جارٍ البحث في النسخ المحفوظة على السحابة…');
    try { const list = await (await api('GET', '?sec=ex&hist')).json();
      for (const h of list) { const r = await api('GET', '?sec=ex&ver=' + encodeURIComponent(h.at)); if ((r.headers.get('content-type') || '').includes('json')) continue; const d = JSON.parse(await ungz(new Uint8Array(await r.arrayBuffer()), r.headers.get('x-enc') || 'gzip'));
        if (!d || !Array.isArray(d.students) || !Array.isArray(d.com) || !d.com.length) continue;
        if (d.students.some(x => x.seat != null)) { snap = { at: fmtAt(h.at), st: d.students.map(x => ({ id: x.id, n: x.n, g: x.g, com: x.com, seat: x.seat, ex: !!x.ex })), com: d.com.map(c => ({ no: c.no, c: c.c })) }; break; }
        /* لا أرقام جلوس: التوزيع بالأعداد — أحدث نسخة قبل تغيّر عدد الطلاب هي المطبوعة */
        if (!cntV && !same(totsOf(d.students))) { cntV = { at: fmtAt(h.at), d }; break; } }
    } catch (e) { return toast('تعذّر الوصول إلى سجل السحابة — تحقق من الاتصال', true); } }
  if (snap && snap.st && snap.st.some(x => x.seat != null)) return rosterRecoverSeats(snap);
  if (cntV) return rosterRecoverCounts(cntV);
  return toast(SYNC_CODE ? 'لم أجد نسخة محفوظة قبل رفع الملف — كل النسخ المحفوظة بعده. أرسل للدعم أعداد اللجان المطبوعة' : 'المزامنة غير مفعّلة على هذا الجهاز، فلا توجد نسخ سابقة', true);
}
async function rosterRecoverCounts(V) {
  const d = V.d, key = x => x.id ? 'i' + String(x.id).replace(/\D/g, '') : 'n' + normName(x.n), cur = new Set(S.students.map(key)), curN = new Set(S.students.map(x => 'n' + normName(x.n))), pk = new Set(d.students.map(key)), pkN = new Set(d.students.map(x => 'n' + normName(x.n)));
  const gone = d.students.filter(o => !o.ex && !cur.has(key(o)) && !curN.has('n' + normName(o.n))), news = S.students.filter(x => !x.ex && !pk.has(key(x)) && !pkN.has('n' + normName(x.n)));
  const ov = S.com.filter(comIsOv).sort((a, b) => (+b.no) - (+a.no)), vc = no => ((d.com.find(z => String(z.no) === String(no)) || {}).c) || {};
  const plan = []; G.forEach(g => { const dg = news.filter(x => x.g === g).length - gone.filter(o => o.g === g).length; let k = Math.abs(dg); if (!k) return; const tmp = {}; for (const c of ov) { if (!k) break; const have = (+vc(c.no)[g] || 0) + (tmp[c.no] || 0); const t = dg < 0 ? Math.min(k, have) : k; if (!t) continue; plan.push({ c: c.no, g, d: dg < 0 ? -t : t }); k -= t; } });
  const diffC = S.com.filter(c => G.some(g => (+c.c[g] || 0) !== (+vc(c.no)[g] || 0))).map(c => c.no);
  const det = gone.map(o => `• نُقل: ${o.n} — ${GNAME[o.g] || GSHORT[o.g]}`).concat(news.map(x => `• جديد: ${x.n} — ${GNAME[x.g] || GSHORT[x.g]}`)).concat(plan.map(p => `• لجنة الصالة ${p.c}: ${GSHORT[p.g]} ${p.d > 0 ? '+' : '−'}${Math.abs(p.d)}`));
  if (!(await confirmBox(`وُجدت أعداد اللجان كما طُبعت (نسخة ${V.at}، قبل رفع الملف الجديد).\n${det.length ? det.join('\n') : 'لا منقول ولا جديد.'}\n${diffC.length ? `ستعود ${arN(diffC.length, 'لجنة واحدة', 'لجنتان', 'لجان', 'لجنة')} إلى أعدادها المطبوعة (غيّرها رفع الملف): ${diffC.slice(0, 12).join('، ')}${diffC.length > 12 ? '…' : ''}\n` : ''}تطبيق ذلك؟`))) return;
  exMark(); S.com.forEach(c => { const o = vc(c.no); G.forEach(g => c.c[g] = +o[g] || 0); });
  const imp = S.s.exImp = S.s.exImp || [], cut = S.s.trCut = S.s.trCut || {};
  plan.forEach(p => { const c = S.com.find(k => k.no === p.c); if (!c) return; c.c[p.g] = Math.max(0, (+c.c[p.g] || 0) + p.d); if (p.d < 0) (cut[p.c] = cut[p.c] || {})[p.g] = ((cut[p.c] || {})[p.g] || 0) - p.d; imp.push({ c: p.c, g: p.g, d: p.d, cnt: Math.abs(p.d), why: p.d < 0 ? 'منقول' : 'جديد' }); });
  S.comSig = G.map(g => +comBase()[g] || 0).join(','); S.s.recAt = Date.now(); save(true); render();
  toastU(`استُرجعت أعداد اللجان كما طُبعت ✓${gone.length ? ` — المنقول: ${gone.map(o => `${o.n.split(' ').slice(0, 3).join(' ')} (${GSHORT[o.g]})`).join('، ')}` : ''}${plan.length ? ` · خُصم من لجنة الصالة ${[...new Set(plan.map(p => p.c))].join('، ')}` : ''}`);
}
async function rosterRecoverSeats(snap) {
  const nSeat = snap.st.filter(x => x.seat != null).length, key = x => x.id ? 'i' + String(x.id).replace(/\D/g, '') : 'n' + normName(x.n), cur = new Set(), curN = new Set(); S.students.forEach(x => { cur.add(key(x)); curN.add('n' + normName(x.n)); });
  const gone = snap.st.filter(o => !o.ex && o.com != null && !cur.has(key(o)) && !curN.has('n' + normName(o.n))), pk = new Set(snap.st.map(key)), pkN = new Set(snap.st.map(o => 'n' + normName(o.n))), news = S.students.filter(x => !x.ex && !pk.has(key(x)) && !pkN.has('n' + normName(x.n)));
  const gymOf = g => { const L = S.com.filter(comIsOv).sort((a, b) => (+b.no) - (+a.no)); const sc = no => ((snap.com || []).find(z => String(z.no) === String(no)) || {}).c || {}; const c = L.find(c => (+sc(c.no)[g] || 0) > 0); return c ? c.no : null; };
  const det = gone.map(o => `• ${o.n} — ${GNAME[o.g] || GSHORT[o.g]} — لجنته ${o.com} (رقم جلوسه ${o.seat}) — يُحذف اسمه منها، ويُخصم العدد من لجنة الصالة ${gymOf(o.g) || '—'}`).concat(news.map(x => `• جديد: ${x.n} — ${GNAME[x.g] || GSHORT[x.g]} — يُضاف إلى لجنة الصالة ${gymOf(x.g) || ''}`));
  if (!(await confirmBox(`وُجد توزيع محفوظ (${snap.at || ''}) فيه ${nSeat} طالباً بأرقام جلوسهم.\n${det.length ? 'التغيير:\n' + det.join('\n') : 'لا منقول ولا جديد.'}\nاسترجاعه كما طُبع وتطبيق ذلك؟`))) return;
  exMark(); const R2 = rosterReconcile(snap.st, snap.com); save(true); render(); toastU('استُرجع التوزيع المطبوع ✓' + rosterMsg(R2));
}
/* ===== موازنة لجان الصالة: نفس مجموع كل صف في الصالة، موزَّعاً على لجانها بأقرب ما يمكن من التساوي ===== */
/* ===== مطابقة مجموع اللجان: من أين جاء كل رقم، وتصحيح أي فرق من لجان الصالة ===== */
function comRecon() {
  const yc = ysCutG(), xc = xCutG(), rows = G.map(g => { const file = S.students.filter(x => x.g === g).length, exN = S.students.filter(x => x.g === g && x.ex).length, named = S.students.filter(z => z.g === g && z.ex && z.ysH === 'pend').length,
    ys = Math.max(0, (yc[g] || 0) - named), xs = xc[g] || 0, exp = file - exN - ys - xs, act = S.com.reduce((a, c) => a + (+c.c[g] || 0), 0); return { g, file, exN, ys, xs, exp, act, d: act - exp }; });
  return { rows, bad: rows.some(r => r.d) };
}
/* الأعداد الحالية لكل فئة (بالأسماء + بالعدد) — لعرضها وتحديدها نهائياً */
function reconCats() {
  const cat = w => w === VI_WHY ? 'vi' : w === YS_WHY ? 'ys' : 'ot', r = { vi: {}, ys: {}, ot: {}, nm: { vi: {}, ys: {}, ot: {} } };
  G.forEach(g => { ['vi', 'ys', 'ot'].forEach(k => { r[k][g] = 0; r.nm[k][g] = 0; }); });
  S.students.forEach(x => { if (!x.ex || r.vi[x.g] == null) return; const k = cat(exWhyOf(x)); r[k][x.g]++; r.nm[k][x.g]++; });
  const yc = ysCutG(); G.forEach(g => { const pend = S.students.filter(z => z.g === g && z.ex && z.ysH === 'pend').length; r.ys[g] += Math.max(0, (yc[g] || 0) - pend); });
  (S.s.xCut || []).forEach(e => { const k = /بصري/.test(e.why) ? 'vi' : /يسير/.test(e.why) ? 'ys' : 'ot'; G.forEach(g => { r[k][g] += +((e.g || {})[g]) || 0; }); });
  return r;
}
function comReconBox() {
  if (!S.com || !S.com.length || !S.students.length) return ''; const R = comRecon(), L = S.s.xCut || [], yct = Object.values(ysCutG()).reduce((a, b) => a + b, 0);
  const T = k => R.rows.reduce((a, r) => a + r[k], 0);
  return `${(() => { const dup = yct && L.some(e => /يسير/.test(e.why)); return `<details class="vibox recon${R.bad || dup ? ' bad' : ''}"${R.bad || dup ? ' open' : ''}>`; })()}<summary class="vih"><b>🧮 مطابقة مجموع اللجان</b><span>${(C => { const t = k => G.reduce((a, g) => a + C[k][g], 0); return `في اللجان ${T('act')} · عوق بصري ${t('vi')} · يسير ${t('ys')} · أخرى ${t('ot')}`; })(reconCats())}${R.bad ? ` · ⚠ فرق ${T('d') > 0 ? '+' : ''}${T('d')}` : ''} — اضغط للتحديد</span></summary>
    <div class="tw"><table class="et dense"><tr><th>الصف</th><th>في ملف الطلاب</th><th>خارج اللجان بالأسماء</th><th>يسير بالعدد</th><th>استبعاد بالعدد</th><th>المتوقع في اللجان</th><th>الموجود في اللجان</th><th>الفرق</th></tr>
    ${R.rows.map(r => `<tr${r.d ? ' class="hl"' : ''}><td><b>${GSHORT[r.g]}</b></td><td>${r.file}</td><td>${r.exN ? '−' + r.exN : 0}</td><td>${r.ys ? '−' + r.ys : 0}</td><td>${r.xs ? '−' + r.xs : 0}</td><td><b>${r.exp}</b></td><td><b>${r.act}</b></td><td>${r.d ? `<b class="warnt">${r.d > 0 ? '+' : ''}${r.d}</b>` : '✓'}</td></tr>`).join('')}
    <tr class="acx-tot"><td>المجموع</td><td>${T('file')}</td><td>${T('exN') ? '−' + T('exN') : 0}</td><td>${T('ys') ? '−' + T('ys') : 0}</td><td>${T('xs') ? '−' + T('xs') : 0}</td><td><b>${T('exp')}</b></td><td><b>${T('act')}</b></td><td>${T('d') || '✓'}</td></tr></table></div>
    ${yct || L.length ? `<p class="ysh"><b>الخصومات بالعدد المسجلة:</b></p><div class="yscl">${yct ? `<span class="chip on">🌱 يسير بالعدد: ${G.filter(g => ysCutG()[g]).map(g => `${GSHORT[g]} ${ysCutG()[g]}`).join('، ')} <button type="button" class="mpx" data-act="ysCutUndo" title="إلغاء">✕</button></span>` : ''}${L.map((e, i) => `<span class="chip on">➖ ${esc(e.why)}: ${G.filter(g => e.g[g]).map(g => `${GSHORT[g]} ${e.g[g]}`).join('، ')} <button type="button" class="mpx" data-act="xCutDel" data-i="${i}" title="إلغاء">✕</button></span>`).join('')}</div>${yct && L.some(e => /يسير/.test(e.why)) ? '<p class="warnt">⚠ طلاب يسير مسجّلون مرتين: في «يسير بالعدد» وفي «استبعاد بالعدد» — احذف أحدهما (✕) لتُرجَع أعدادهم.</p>' : ''}` : ''}
    ${(() => { const C = reconCats(), fl = R.rows.reduce((o, r) => (o[r.g] = r.file, o), {}); return `<div class="rcset"><div class="acts"><button type="button" class="btn sm ghost" data-lf2="prRecon">🖨 طباعة جدول المطابقة</button></div><p class="ysh"><b>✍ حدّد الأعداد الصحيحة النهائية</b> — اكتب العدد الحقيقي لكل فئة في كل صف (المكتوب الآن هو ما يسجّله النظام). عند «اعتماد» يُعاد بناء السجل كاملاً بهذه الأعداد فقط ويُضبط مجموع كل صف = ملف الطلاب − المستبعدين، والفرق يُعالج في لجان الصالة (25–30) وحدها.</p>
      <div class="tw"><table class="et dense"><tr><th>الصف</th><th>👁 عوق بصري</th><th>🌱 يسير</th><th>أخرى (منقول…)</th><th>المجموع في اللجان</th></tr>
      ${G.filter(g => fl[g]).map(g => `<tr><td><b>${GSHORT[g]}</b></td>${['vi', 'ys', 'ot'].map(k => `<td><input class="in rcin" type="number" min="${C.nm[k][g]}" data-rk="${k}" data-g="${g}" value="${C[k][g]}"${C.nm[k][g] ? ` title="منهم ${C.nm[k][g]} بالأسماء"` : ''}></td>`).join('')}<td><b class="rcout" data-g="${g}" data-f="${fl[g]}">${fl[g] - C.vi[g] - C.ys[g] - C.ot[g]}</b></td></tr>`).join('')}
      <tr class="acx-tot"><td>المجموع</td>${['vi', 'ys', 'ot'].map(k => `<td class="rct" data-rk="${k}"><b>${G.reduce((a, g) => a + (fl[g] ? C[k][g] : 0), 0)}</b></td>`).join('')}<td class="rct" data-rk="all"><b>${G.reduce((a, g) => a + (fl[g] ? fl[g] - C.vi[g] - C.ys[g] - C.ot[g] : 0), 0)}</b></td></tr></table></div>
      <div class="acts"><button type="button" class="btn sm pri" data-act="reconSet">✓ اعتماد هذه الأعداد</button></div></div>`; })()}
    ${R.bad ? `<p class="ysh">«الموجود في اللجان» يختلف عن المتوقع. التصحيح يُضيف الفرق أو يخصمه من لجان الصالة فقط (25–30) ولا يمس بقية اللجان.</p><div class="acts"><button type="button" class="btn sm pri" data-act="reconFix">⚖ تصحيح الفرق من لجان الصالة</button></div>` : ''}</details>`;
}
function gymBalancePlan() {
  const ov = S.com.filter(comIsOv).sort((a, b) => (+a.no) - (+b.no)); if (ov.length < 2) return null;
  const tot = {}, out = ov.map(c => ({ c, n: {}, s: 0 })); G.forEach(g => tot[g] = ov.reduce((a, c) => a + (+c.c[g] || 0), 0));
  /* الصف الأكبر أولاً، والباقي يذهب للجان الأقل مجموعاً حتى تتقارب المجاميع */
  G.slice().sort((a, b) => tot[b] - tot[a]).forEach(g => { const base = Math.floor(tot[g] / ov.length); let r = tot[g] - base * ov.length; out.forEach(o => { o.n[g] = base; o.s += base; });
    out.slice().sort((a, b) => a.s - b.s || (+b.c.no) - (+a.c.no)).forEach(o => { if (r > 0) { o.n[g]++; o.s++; r--; } }); });
  const ch = out.filter(o => G.some(g => (o.n[g] || 0) !== (+o.c.c[g] || 0)));
  return { out, ch, tot, sp0: Math.max(...ov.map(comSum)) - Math.min(...ov.map(comSum)), sp1: Math.max(...out.map(o => o.s)) - Math.min(...out.map(o => o.s)) };
}
function gymBalBox() {
  if (!S.com || !S.com.length || S.students.some(x => x.seat != null)) return ''; const P = gymBalancePlan(); if (!P || !P.ch.length) return '';
  return `<div class="vibox gymbal"><div class="vih"><b>⚖ موازنة أعداد لجان الصالة الرياضية</b><span>الفرق الآن ${P.sp0} ← بعد الموازنة ${P.sp1}</span></div>
    <p class="ysh">يبقى مجموع كل صف في الصالة كما هو (${G.map(g => `${GSHORT[g]} ${P.tot[g]}`).join('، ')})، ويُوزَّع على لجانها بالتساوي قدر الإمكان. لا تتغير اللجان 1–24.</p>
    <div class="tw"><table class="et dense"><tr><th>اللجنة</th>${G.map(g => `<th>${GSHORT[g]}</th>`).join('')}<th>المجموع</th></tr>${P.out.map(o => `<tr${P.ch.includes(o) ? ' class="hl"' : ''}><td><b>${o.c.no}</b></td>${G.map(g => `<td>${(+o.c.c[g] || 0) !== o.n[g] ? `<s>${+o.c.c[g] || 0}</s> <b>${o.n[g]}</b>` : o.n[g]}</td>`).join('')}<td>${comSum(o.c) !== o.s ? `<s>${comSum(o.c)}</s> <b>${o.s}</b>` : o.s}</td></tr>`).join('')}</table></div>
    <div class="acts"><button type="button" class="btn sm pri" data-act="gymBal">⚖ موازنة (${arN(P.ch.length, 'لجنة واحدة', 'لجنتان', 'لجان', 'لجنة')})</button></div></div>`; }
const X_WHY = ['منقول', 'غياب متكرر / منقطع', 'برنامج يسير', 'ظرف صحي', 'أخرى'];
function xCntBox() {
  if (!S.com || !S.com.length) return ''; const ov = S.com.filter(comIsOv); if (!ov.length) return ''; const L = S.s.xCut || [], gs = G.filter(g => S.com.some(c => +c.c[g] > 0));
  return `<details class="vibox xcnt"${L.length ? ' open' : ''}><summary class="vih"><b>➖ استبعاد بالعدد مباشرة</b><span>${L.length ? `${L.reduce((a, e) => a + e.n, 0)} مستبعداً بالعدد` : 'أي عدد من أي صف — من لجان الصالة'}</span></summary>
    <p class="ysh">اكتب العدد أمام الصف واختر السبب؛ يُخصم من لجان الصالة الرياضية (${ov.map(c => c.no).join('، ')}) بدءاً من آخرها، ولا تتغير بقية اللجان، وتظهر لك المطبوعات التي يلزم إعادتها.</p>
    <div class="yscf">${gs.map(g => `<label><span>${GSHORT[g]}</span><input class="in" type="number" min="0" id="xN_${g}" placeholder="0"><small>في الصالة ${ov.reduce((a, c) => a + (+c.c[g] || 0), 0)}</small></label>`).join('')}
      <label style="width:auto;min-width:160px"><span>السبب</span><select class="in" id="xWhy">${X_WHY.map(w => `<option>${w}</option>`).join('')}</select></label></div>
    <div class="acts"><button type="button" class="btn sm pri" data-act="xCut">➖ استبعاد بالعدد</button></div>
    ${L.length ? `<div class="yscl">${L.map((e, i) => `<span class="chip on">${esc(e.why)}: ${G.filter(g => e.g[g]).map(g => `${GSHORT[g]} ${e.g[g]}`).join('، ')} <small>(لجنة ${Object.keys(e.cut).join('، ')})</small> <button type="button" class="mpx" data-act="xCutDel" data-i="${i}" title="إلغاء هذا الاستبعاد وإرجاع العدد">✕</button></span>`).join('')}</div>` : ''}</details>`; }
function ysCntBox() {
  if (!S.com || !S.com.length) return ''; const ov = S.com.filter(comIsOv), cut = S.s.ysCut || {}, cg = ysCutG(), tot = Object.values(cg).reduce((a, b) => a + b, 0), gs = G.filter(g => S.com.some(c => +c.c[g] > 0) || cg[g]);
  return `<div class="vibox ysb yscnt"><div class="vih"><b>🌱 برنامج يسير — بالعدد من لجان الصالة</b><span>${tot ? `مخصوم ${tot} من لجان الصالة` : 'دون أسماء'}</span></div>
    ${!ov.length ? '<p class="vigap">لا توجد لجان صالة رياضية (فائض) — حدّد لجان الصالة من صفحة اللجان أولاً.</p>' : tot ? `<div class="yscl">${Object.entries(cut).sort((a, b) => (+a[0]) - (+b[0])).map(([no, o]) => `<span class="chip on">لجنة ${esc(no)}: ${Object.entries(o).filter(([, n]) => n).map(([g, n]) => `${GSHORT[g]} −${n}`).join('، ')}</span>`).join('')}</div>
      <p class="ysh">لجنة يسير: <b>${tot}</b> طلاب (${G.filter(g => cg[g]).map(g => `${GSHORT[g]} ${cg[g]}`).join('، ')}).${(n => n ? ` سُمّي منهم ${n} — يُحذف اسم كل مسمّى من لجنته فقط دون تغيير عددها.` : ' حين تعرف أسماءهم أضفهم في خانة «بالأسماء» أدناه: يُحذف اسم كل طالب من لجنته فقط دون تغيير عددها، لأن العدد خُصم من الصالة مسبقاً.')(S.students.filter(z => z.ysH === 'pend').length)} نقصت أعداد لجان الصالة في الأعداد والكروكي والظروف وجداول الأبواب — وكشوف المناداة بالأسماء كما هي.</p>
      <div class="acts"><button type="button" class="btn sm ghost" data-act="ysCutUndo">↺ إلغاء الخصم وإرجاع الأعداد</button></div>`
    : `<p class="ysh">اكتب عدد طلاب يسير في كل صف، ويُخصم من لجان الصالة الرياضية (${ov.map(c => c.no).join('، ')}) بدءاً من آخرها — ولا يتغير شيء في بقية اللجان.</p>
      <div class="yscf">${gs.map(g => `<label><span>${GSHORT[g]}</span><input class="in" type="number" min="0" max="${ov.reduce((a, c) => a + (+c.c[g] || 0), 0)}" id="ysN_${g}" placeholder="0"><small>في الصالة ${ov.reduce((a, c) => a + (+c.c[g] || 0), 0)}</small></label>`).join('')}</div>
      <div class="acts"><button type="button" class="btn sm pri" data-act="ysCut">خصمهم من لجان الصالة</button></div>`}</div>`; }
function ysCutApply(N) {
  const ov = S.com.filter(comIsOv).sort((a, b) => (+b.no) - (+a.no)), cut = {}, imp = S.s.exImp = S.s.exImp || [], miss = [];
  G.forEach(g => { let n = +N[g] || 0; if (!n) return; for (const c of ov) { if (!n) break; const k = Math.min(n, +c.c[g] || 0); if (!k) continue; c.c[g] = (+c.c[g] || 0) - k; n -= k; (cut[c.no] = cut[c.no] || {})[g] = k; imp.push({ c: c.no, g, d: -k, cnt: k, why: YS_WHY }); } if (n) miss.push(`${GSHORT[g]} ${n}`); });
  const old = S.s.ysCut || {}; Object.entries(cut).forEach(([no, o]) => { old[no] = old[no] || {}; Object.entries(o).forEach(([g, n]) => old[no][g] = (old[no][g] || 0) + n); }); S.s.ysCut = old; return miss; }
function exImpBox() {
  const imp = S.s.exImp || []; if (!imp.length) return '';
  const by = new Map(); imp.forEach(r => { const e = by.get(r.c) || { c: r.c, out: [], in: [], g: {} }; (r.d < 0 || (r.nm && (r.v || 1) > 0) ? e.out : e.in).push(r); e.g[r.g] = (e.g[r.g] || 0) + r.d; by.set(r.c, e); });
  const L = [...by.values()].sort((a, b) => (+a.c) - (+b.c)), btn = (f, c, t) => `<button type="button" class="btn sm" data-act="qopen" data-form="${f}" data-o='${esc(JSON.stringify({ from: c, to: c }))}'>${t}</button>`;
  const per = [['callSheet', '📄 كشف المناداة', L.some(e => [...e.out, ...e.in].some(r => !r.cnt))], ['sticker', '🗺 الكروكي', 1], ['comSchedule', '🚪 جدول باب اللجنة', 1], ['qFile', '📁 ملف توزيع الأسئلة', 1], ['qEnv', '✉ ظرف الأسئلة', 1]].filter(x => x[2]),
    all = [['comCounts', '📊 أعداد الطلاب في اللجان'], ...(imp.some(r => r.why === 'مقر') ? [['comPlaces', '📍 مقرات اللجان']] : []), ['aEnv', '✉ ظروف أوراق الإجابات'], ['obsTable', '📥 بيان استلام أوراق الإجابات'], ['daily', '✍ كشف الملاحظين واستلام الأوراق'], ['deliver', '🗂 لوحات تسليم اللجان'], ['exList', '🚫 كشف المستبعدين']];
  return `<div class="eximp"><div class="vih"><b>📋 ما يجب إعادة طباعته بعد الاستبعاد</b><span>${L.length === 1 ? 'لجنة واحدة' : L.length + ' لجان'} · التوزيع مثبّت ولم يتغير رقم جلوس أحد</span></div>
    <details class="eibat" open><summary><b>🖨 طباعة الكل دفعة واحدة</b><small>اختر ما تريد، ثم معاينة واحدة تطبعها أو تحفظها PDF/Word</small></summary>
      <div class="eibg"><b>لكل لجنة من: ${L.map(e => `<label class="eick"><input type="checkbox" data-bc="${esc(e.c)}" checked> ${esc(e.c)}</label>`).join('')}</b></div>
      <div class="eibg">${per.map(x => `<label class="eick"><input type="checkbox" data-bf="${x[0]}" data-per="1" checked> ${x[1]}</label>`).join('')}</div>
      <div class="eibg"><b>للمدرسة كلها:</b>${all.map(x => `<label class="eick"><input type="checkbox" data-bf="${x[0]}"${['comCounts', 'comPlaces', 'aEnv'].includes(x[0]) ? ' checked' : ''}> ${x[1]}</label>`).join('')}</div>
      <div class="acts"><label class="eick"><input type="radio" name="bord" value="f" checked> ترتيب: نوع النموذج ثم اللجنة</label><label class="eick"><input type="radio" name="bord" value="c"> اللجنة ثم نماذجها</label></div>
      <div class="acts"><button type="button" class="btn pri" data-act="batPrint" data-m="pv">👁 معاينة الكل</button><button type="button" class="btn" data-act="batPrint" data-m="print">🖨 طباعة مباشرة</button><button type="button" class="btn" data-act="batPrint" data-m="pdf">⬇ PDF واحد</button></div></details>
    ${L.map(e => { const c = S.com.find(k => k.no === e.c); return `<div class="eiro"><div class="eih"><b>لجنة ${esc(e.c)}</b><small>${c ? esc(comPlace(c)) : ''}</small><span>${Object.entries(e.g).filter(([, d]) => d).map(([g, d]) => `${GSHORT[g]}: ${c ? (+c.c[g] || 0) - d : '?'} ← <b>${c ? +c.c[g] || 0 : '?'}</b>`).join(' · ') || 'بلا تغيير في العدد'}</span></div>
      <small class="eis">${e.out.length ? (e.out.every(r => r.why === 'مقر') ? '' : 'خرج: ') + e.out.map(r => r.cnt ? `${r.cnt} من ${GSHORT[r.g]} (${r.why === 'منقول' ? 'منقول' : r.why === 'استبعاد' ? 'مستبعد' : r.why === 'موازنة' ? 'موازنة' : r.why === 'تصحيح' ? 'تصحيح' : 'يسير بالعدد'})` : (r.why === 'مقر' ? esc(r.n) : esc(r.n.split(' ').slice(0, 3).join(' ')) + (r.nm ? (r.why === YS_WHY ? ' (يسير — يُحذف اسمه فقط، والعدد من الصالة)' : ' (نُقل — يُحذف اسمه فقط)') : ''))).join('، ') : ''}${e.in.length ? (e.out.length ? ' · ' : '') + 'زاد: ' + e.in.map(r => r.cnt ? `${r.cnt} من ${GSHORT[r.g]} (${r.why === 'جديد' ? 'جديد' : r.why === 'موازنة' ? 'موازنة' : r.why === 'تصحيح' ? 'تصحيح' : 'عائد'})` : esc((r.n || '').split(' ').slice(0, 3).join(' '))).join('، ') : ''}</small>
      <div class="acts wrap">${[...e.out, ...e.in].some(r => !r.cnt) ? btn('callSheet', e.c, '📄 كشف المناداة') : ''}${btn('sticker', e.c, '🗺 الكروكي')}${btn('comSchedule', e.c, '🚪 جدول باب اللجنة')}${btn('qFile', e.c, '📁 ملف توزيع الأسئلة')}${btn('qEnv', e.c, '✉ ظرف الأسئلة')}</div></div>`; }).join('')}
    <div class="eiall"><b>ومرة واحدة للمدرسة كلها:</b><div class="acts wrap"><button type="button" class="btn sm" data-act="qopen" data-form="comCounts">📊 أعداد الطلاب في اللجان</button>${imp.some(r => r.why === 'مقر') ? '<button type="button" class="btn sm" data-act="qopen" data-form="comPlaces">📍 مقرات اللجان</button>' : ''}<button type="button" class="btn sm" data-act="qopen" data-form="aEnv">✉ ظروف أوراق الإجابات (الأعداد)</button><button type="button" class="btn sm" data-act="qopen" data-form="obsTable">📥 بيان استلام أوراق الإجابات (لكل فترة)</button><button type="button" class="btn sm" data-act="qopen" data-form="daily">✍ كشف الملاحظين واستلام الأوراق (لكل فترة)</button><button type="button" class="btn sm" data-act="qopen" data-form="deliver">🗂 لوحات تسليم اللجان</button><button type="button" class="btn sm" data-act="qopen" data-form="exList">🚫 كشف المستبعدين</button></div></div>
    <div class="acts"><button type="button" class="btn sm pri" data-act="exImpDone">✓ طبعتُها — أخفِ القائمة</button></div></div>`;
}
function exAfterChange() { if (exFreezeOn() && S.com && S.com.length && (S.distributed || S.s.recAt || Object.keys(S.s.ysCut || {}).length || (S.s.xCut || []).length || S.students.some(x => x.seat != null || x.com0 != null))) return exFreezeApply();
  const wasDist = S.distributed || S.students.some(x => x.seat);
  if (S.com && S.com.length) { autoCounts(); if (wasDist) { const r = distributeStudents(); return r.ok ? ' — وأُعيد توزيع الطلاب وأرقام الجلوس تلقائياً' : ' — طابقتُ مقاعد اللجان؛ ' + r.msg; } return ' — وطوبقت مقاعد اللجان تلقائياً'; } return ''; }
function viClassPicker(p) {
  p = p || 'vi'; const P = PRG[p], gs = G.filter(g => S.students.some(x => x.g === g)); if (!gs.length) return '';
  const g = gs.includes(VIG[p]) ? VIG[p] : 0, secs = g ? [...new Set(S.students.filter(x => x.g === g).map(x => +x.sec))].sort((a, b) => a - b) : [], sec = secs.includes(VISEC[p]) ? VISEC[p] : 0;
  const list = g && sec ? S.students.filter(x => x.g === g && +x.sec === sec).sort((a, b) => a.n.localeCompare(b.n, 'ar')) : [];
  return `<div class="vipick"><span class="vpl">أو اختر بالصف والفصل:</span>
    <div class="vps">${gs.map(x => `<button type="button" class="chip${x === g ? ' on' : ''}" data-act="viG" data-p="${p}" data-v="${x}">${GSHORT[x]}</button>`).join('')}</div>
    ${g ? `<div class="vps">${secs.map(x => `<button type="button" class="chip${x === sec ? ' on' : ''}" data-act="viSec" data-p="${p}" data-v="${x}">فصل ${(+(S.s.secOff || {})[g] || 0) && x > (+(S.s.secOff || {})[g]) ? x - (+(S.s.secOff || {})[g]) : x}</button>`).join('')}</div>` : ''}
    ${list.length ? `<div class="vplist">${list.map(x => { const o = pkOf(x), on = o === p; return `<button type="button" class="vst${on ? ' on' : ''}${o && !on ? ' oth' : ''}" data-act="${on ? 'viDel' : 'viAdd'}" data-p="${p}" data-k="${esc(sKey(x))}"${o && !on ? ` title="من ${PRG[o].t} — اللمس ينقله إلى ${P.one}"` : ''}><i>${on ? '✓' : o ? PRG[o].ic : '+'}</i>${esc(x.n)}</button>`; }).join('')}</div><p class="hint">المس الاسم لإضافته أو إزالته — ✓ = من ${P.t}.</p>` : ''}</div>`; }
function viBox(p) {
  p = p || 'vi'; const P = PRG[p], vl = viList(p), on = !!S.s[P.ex], sn = viStatN(p), Q = VIQ[p] || '', q = normName(Q), res = q.length >= 2 ? S.students.filter(x => !x[P.f] && normName(x.n).includes(q)).slice(0, 10) : [];
  return `<div class="vibox${p === 'ys' ? ' ysb' : ''}"><div class="vih"><b>${P.ic} ${P.t}${p === 'ys' ? ' — بالأسماء (عند معرفتهم)' : ''}</b><span>${vl.length ? `${vl.length} طالباً` : 'لم يُحدَّد أحد'}${sn ? ` · في الإحصائية الرسمية: ${sn}` : ''}</span></div>
    ${(gp => gp ? `<p class="vigap${gp.n < gp.st ? '' : ' more'}">${gp.n < gp.st ? '⚠ ' : 'ℹ '}الإحصائية الرسمية فيها <b>${gp.st}</b> من ${P.t}، وحدّدتَ <b>${gp.n}</b>${gp.by.length ? ` (${gp.by.map(z => `${GSHORT[z.g]}: ${z.st} رسمياً / ${z.n} محدداً`).join('، ')})` : ''}${gp.n < gp.st ? ' — حدّد الباقين بالصف والفصل أدناه.' : '.'}</p>` : sn && vl.length === sn ? `<p class="vigap ok">✓ حدّدتَ جميع ${P.t} الواردين في الإحصائية الرسمية (${sn}).</p>` : '')(viGap(p))}
    <div class="vitog"><span>استبعادهم من اللجان العامة وأرقام الجلوس:</span><div class="seg"><button type="button" class="${on ? 'on' : ''}" data-act="viEx" data-p="${p}" data-v="1">نعم، استبعدهم</button><button type="button" class="${on ? '' : 'on'}" data-act="viEx" data-p="${p}" data-v="0">لا، يبقون في اللجان</button></div></div>
    <div class="exadd"><input class="in" id="viQ_${p}" data-viq="${p}" placeholder="🔎 ابحث باسم الطالب لإضافته إلى ${P.t}…" value="${esc(Q)}" autocomplete="off"></div>
    ${viClassPicker(p)}
    ${res.length ? `<div class="exres">${res.map(x => `<button type="button" class="chip" data-act="viAdd" data-p="${p}" data-k="${esc(sKey(x))}">＋ ${esc(x.n)} <small>${GSHORT[x.g]}/${x.sec}${pkOf(x) ? ' · ' + PRG[pkOf(x)].ic + ' ' + PRG[pkOf(x)].one : ''}</small></button>`).join('')}</div>` : Q.length >= 2 ? '<p class="hint">لا نتائج</p>' : ''}
    ${vl.length ? `<div class="exl">${vl.map(x => `<span class="chip on vic${exScope(x) === 'part' ? ' pt' : ''}"><button type="button" class="vicx" data-act="stuAct" data-k="${esc(sKey(x))}" title="تحديد الأيام والمواد والقارئ والكاتب">${esc(x.n)} <small>${GSHORT[x.g]}/${secLbl(x)} · ${exScope(x) === 'in' ? 'في اللجان العامة' : exScope(x) === 'full' ? 'خارج اللجان: كامل الاختبار' : `خارج لجنته في ${scopeTxt(x)}`}</small> <i>⚙</i></button><button type="button" class="x" data-act="viDel" data-p="${p}" data-k="${esc(sKey(x))}" title="ليس من ${P.t}">✕</button></span>`).join('')}</div>
    <div class="vieff"><b>${on ? 'ينعكس تلقائياً على:' : 'الآن يبقون في اللجان العامة، وأسماؤهم في:'}</b><ul>${on ? (exFreezeOn() && S.com.length && (S.distributed || S.s.recAt || S.students.some(x => x.seat != null || x.com0 != null)) ? '<li>يُخرَجون من لجانهم فقط — يبقى توزيع بقية الطلاب وأرقام جلوسهم كما طُبعت</li><li>تظهر في «ما يجب إعادة طباعته» اللجان التي تغيّرت ومطبوعاتها فقط</li>' : '<li>أعداد اللجان ومقاعدها: تُحسب بدونهم وتُطابق تلقائياً</li><li>توزيع الطلاب وأرقام الجلوس وكشوف المناداة: بدونهم ويُعاد التوزيع تلقائياً</li>') : ''}<li>«${P.sp}» يوماً بيوم مع مواد كل يوم</li>${on || vl.some(exOut) ? `<li>«بيان لجنة ${P.one}»: أرقام جلوسهم${P.rw ? '، القارئ والكاتب' : ''}، والملاحظ في كل فترة</li><li>«كشف المستبعدين» مع السبب والمواد</li>` : ''}${vl.some(x => exScope(x) === 'part') ? '<li>المستبعد في مواد محددة: يبقى في لجنته برقم جلوسه، ويُكتب «لجنة خاصة» في كشف المناداة لتلك الأيام، ويُطرح من أعداد اللجنة وظرف الأسئلة في تلك الفترات فقط</li>' : ''}</ul><p class="hint">💡 الأساس: الاستبعاد لكامل الاختبار. للمرونة المس ⚙ عند اسم الطالب واختر «خارجها: مواد محددة» ثم حدد المواد.</p></div>
    <div class="stl"><button type="button" class="btn sm" data-act="qopen" data-form="special" data-o='${esc(JSON.stringify({ li: Math.max(0, S.special.findIndex(l => P.re.test(l.title || ''))) }))}'>${P.ic} كشف حضورهم اليومي</button>${on ? qbtn('exList') : ''}</div>` : ''}</div>`;
}
function exPanel(forceOpen) {
  if (!S.students.length) return ''; const ex = S.students.filter(x => x.ex || exScope(x) === 'part'), tr = ((S.stat || {}).tracks || []).filter(x => /عوق|يسير|امريكي|أمريكي/.test(x.name));
  const q = normName(EXQ || ''), res = q.length >= 2 ? S.students.filter(x => !x.ex && normName(x.n).includes(q)).slice(0, 12) : [];
  const why = `<select class="in exwhy" id="exWhy">${EX_WHY.map(w => `<option>${w}</option>`).join('')}</select>`;
  return `<details class="expn" id="expn"${forceOpen || ex.length || EXQ || VIQ.vi || VIQ.ys || S.students.some(x => x.vi || x.ys) ? ' open' : ''}><summary><b>🚫 طلاب خارج اللجان والتوزيع</b><span>${ex.length ? `${ex.length} طالباً` : 'لا أحد'} — مثل العوق البصري وبرنامج يسير والأمريكي السنوي</span></summary>
  ${tr.length ? `<p class="hint">في الإحصائية العامة: ${tr.map(x => `${esc(x.name)} (${GSHORT[x.g] || ''}): ${x.v.reduce((a, b) => a + b, 0)}`).join(' · ')}</p>` : ''}
  ${S.com && S.com.length && (S.distributed || S.s.recAt || S.students.some(x => x.seat != null || x.com0 != null)) ? `<div class="vitog exfz"><span>بعد الطباعة، عند استبعاد طالب أو إرجاعه:</span><div class="seg"><button type="button" class="${exFreezeOn() ? 'on' : ''}" data-act="exFz" data-v="1">ثبّت التوزيع (أخرجه من لجنته فقط)</button><button type="button" class="${exFreezeOn() ? '' : 'on'}" data-act="exFz" data-v="0">أعد التوزيع كاملاً</button></div><small class="mut">${exFreezeOn() ? 'لا يتغير رقم جلوس أحد ولا لجنته — وتظهر لك اللجان والمطبوعات التي تغيّرت فقط.' : 'تُعاد أعداد اللجان وأرقام الجلوس للجميع — يلزم إعادة طباعة كل شيء.'}</small></div>` : ''}${S.com && S.com.length && !S.s.recAt && !S.students.some(x => x.seat != null) && S.students.length && (SYNC_CODE || localStorage.getItem(LS_KEY + '-preRoster')) ? `<div class="eximp"><div class="vih"><b>♻ هل طبعت التوزيع قبل رفع ملف الطلاب الجديد؟</b></div><p class="ysh">أعاد رفع الملف ضبط اللجان. استرجع التوزيع كما طُبع: يبقى كل طالب في لجنته ورقم جلوسه، ويُخصم المنقول من لجان الصالة حسب صفه، ويُضاف الجديد إليها.</p><div class="acts"><button type="button" class="btn sm pri" data-act="rosterRec">♻ استرجاع التوزيع المطبوع</button></div></div>` : ''}${comReconBox()}${exImpBox()}${gymBalBox()}${xCntBox()}
  ${viBox('vi')}${ysCntBox()}${viBox('ys')}
  <div class="exadd"><input class="in" id="exQ" placeholder="ابحث باسم الطالب لاستبعاده لسبب آخر…" value="${esc(EXQ)}" autocomplete="off"><span>السبب:</span>${why}</div>
  ${res.length ? `<div class="exres">${res.map(x => `<button type="button" class="chip" data-act="exAdd" data-k="${esc(sKey(x))}">＋ ${esc(x.n)} <small>${GSHORT[x.g]}/${x.sec}</small></button>`).join('')}</div>` : EXQ.length >= 2 ? '<p class="hint">لا نتائج</p>' : ''}
  ${ex.length ? `<div class="exl">${ex.map(x => `<span class="chip on exc${exScope(x) === 'part' ? ' pt' : ''}"><button type="button" class="vicx" data-act="stuAct" data-k="${esc(sKey(x))}" title="تعديل: كامل الاختبار أو مواد محددة">${esc(x.n)} <small>${GSHORT[x.g]}/${secLbl(x)} · ${esc(exWhyOf(x))} · ${scopeTxt(x)}</small> <i>⚙</i></button><button type="button" class="x" data-act="exDel" data-k="${esc(sKey(x))}" title="إرجاعه للجان">↺</button></span>`).join('')}</div>
  <div class="stl"><button type="button" class="btn sm ghost" data-act="exAll">↺ إرجاع الجميع</button>${qbtn('exList')}</div>` : ''}
  ${vicBox('vi')}${vicBox('ys')}
  <p class="hint">المستبعد لكامل الاختبار لا يدخل اللجان العامة ولا أرقام جلوسها ولا كشوف مناداتها، والمستبعد في مواد محددة يبقى في لجنته ويُستثنى في تلك الفترات فقط. تُطابق أعداد اللجان ويُعاد التوزيع تلقائياً بعد أي تغيير، ويمكنك التراجع فوراً. 💡 يمكنك أيضاً لمس اسم أي طالب في «كشوف الطلاب» لفتح بطاقته.</p></details>`;
}
function qbtn(id) { return `<button type="button" class="btn sm" data-act="qopen" data-form="${id}">👁 كشف المستبعدين</button>`; }
function exListPages() { const ex = S.students.filter(exOut).sort((a, b) => gi(a.g) - gi(b.g) || a.sec - b.sec); if (!ex.length) return []; const M = vicSeats();
  const rows = [[H('م', { w: '5%' }), H('اسم الطالب'), H('الصف', { w: '12%' }), H('الفصل', { w: '7%' }), H('السبب', { w: '15%' }), H('خارج اللجان في', { w: '30%' })]]; ex.forEach((x, i) => rows.push([i + 1, { v: `<b>${esc(x.n)}</b>`, al: 'right' }, Gc(x.g, GSHORT[x.g]), secLbl(x), esc(exWhyOf(x)), { v: exScope(x) === 'full' ? 'كامل الاختبار' : `${ptTxt(x, '<br>')}<br><small>وفي بقية المواد: لجنة ${x.com != null ? x.com : '—'} · جلوس ${x.seat != null ? x.seat : '—'}</small>`, fs: '8.5pt' }]));
  return [title('كشف الطلاب المختبَرين خارج اللجان العامة', yearLine()) + T(rows) + sp(14) + sigs([['وكيل شؤون الطلاب', S.s.stuDep || ''], ['مدير المدرسة', S.s.principal || '']])]; }
function rcTot() { const v = {}; document.querySelectorAll('.rcin').forEach(i => { const g = i.dataset.g; v[g] = v[g] || {}; v[g][i.dataset.rk] = +i.value || 0; }); let all = 0; document.querySelectorAll('.rcout').forEach(o => { const g = o.dataset.g, x = v[g] || {}, n = +o.dataset.f - (x.vi || 0) - (x.ys || 0) - (x.ot || 0); o.textContent = n; all += n; }); document.querySelectorAll('.rct').forEach(t => { const k = t.dataset.rk; t.innerHTML = '<b>' + (k === 'all' ? all : Object.values(v).reduce((a, x) => a + (x[k] || 0), 0)) + '</b>'; }); }
document.addEventListener('input', e => { if (e.target && e.target.classList && e.target.classList.contains('rcin')) return rcTot(); });
document.addEventListener('change', e => { if (e.target && e.target.dataset && e.target.dataset.sf) { const b = e.target.closest('.supb'), n = b.querySelectorAll('[data-sf]:checked').length; b.querySelectorAll('.supn b').forEach(x => x.textContent = n); S.s.supSel = [...b.querySelectorAll('[data-sf]:checked')].map(x => x.dataset.sf); save(); } });
document.addEventListener('toggle', e => { if (e.target && e.target.classList && e.target.classList.contains('recon')) rcTot(); }, true);
document.addEventListener('input', e => { if (e.target && e.target.id === 'flQ') { FL.q = e.target.value; flFilter(); const L = document.getElementById('flist'); if (L && FL.q) L.scrollTop = 0; return; } });
document.addEventListener('keydown', e => {
  const t = e.target; if (!t || !t.closest || !t.closest('#flist')) return;
  if (t.id === 'flQ') { if (e.key === 'Enter') { const f = document.querySelector('#flist .fgi:not([hidden]) .fbtn:not([hidden])'); if (f) { e.preventDefault(); formGo(f.dataset.v); } } else if (e.key === 'ArrowDown') { const f = document.querySelector('#flist .fgi:not(.fo):not([hidden]) .fbtn:not([hidden])'); if (f) { e.preventDefault(); f.focus(); } } else if (e.key === 'Escape') { t.value = ''; FL.q = ''; flFilter(); } return; }
  if (t.classList.contains('fgrp') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.click(); return; }
  if (t.classList.contains('fbtn') && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault();
    const all = [...document.querySelectorAll('#flist .fgi:not(.fo):not([hidden]) .fbtn:not([hidden])')], i = all.indexOf(t), n = all[i + (e.key === 'ArrowDown' ? 1 : -1)];
    if (n) n.focus(); else if (e.key === 'ArrowUp') document.getElementById('flQ').focus(); }
});
document.addEventListener('input', e => { if (e.target && e.target.dataset && e.target.dataset.viq) { const pk = e.target.dataset.viq, id = e.target.id; VIQ[pk] = e.target.value; const p = e.target.selectionStart; clearTimeout(window.__viT); window.__viT = setTimeout(() => { render(); const i = document.getElementById(id); if (i) { i.focus(); try { i.setSelectionRange(p, p); } catch (er) { } } }, 220); return; } if (e.target && e.target.id === 'exQ') { EXQ = e.target.value; const p = e.target.selectionStart; clearTimeout(window.__exT); window.__exT = setTimeout(() => { const w = document.getElementById('exWhy'), wv = w && w.value; render(); const i = document.getElementById('exQ'); if (i) { i.focus(); try { i.setSelectionRange(p, p); } catch (er) { } } const w2 = document.getElementById('exWhy'); if (w2 && wv) w2.value = wv; }, 220); } });
function vCommittees() {
  const ct = comTotals(), gt = comBase(), src = S.students.length ? 'من ملف الطلاب المرفوع' : 'من الأعداد اليدوية في الإعدادات';
  const warn = G.filter(g => ct[g] !== gt[g]);
  return `
  <section class="card">
    <h2>اللجان ومقارها وتوزيع الطلاب</h2>
    ${typeof bldCtl === 'function' ? bldCtl() : ''}
    ${qbar('comCounts', 'أعداد الطلاب في اللجان:')}
    ${qbar('comPlaces', 'مقرات اللجان:')}
    ${qbar('sticker', 'كروكي اللجان:')}
    ${stkPanel()}
    <details class="impd"><summary>استيراد اللجان من ملف Word أو PDF أو Excel</summary>
      <p class="hint">يقبل جدول «أعداد الطلاب في اللجان» (رقم اللجنة، المقر، أول، ثاني، ثالث) فيستبدل اللجان وأعدادها، أو جدول «مقرات اللجان» فيحدّث الأدوار والمقرات فقط دون تغيير الأعداد.</p>
      <div class="drops one">${dropZone('com', 'ملف اللجان', 'Word (‎.docx/.doc) أو PDF أو Excel', '.docx,.doc,.pdf,.xlsx,.xls,.csv')}</div><div id="upMsg"></div>
    </details>
    ${comAlign()}${exPanel()}<div class="stats">${G.map(g => `<div class="stat" style="--gc:${GCOL[g]}"><span>${GNAME[g]}</span><b>${gt[g]}</b><small>في اللجان: ${ct[g]}${exCount(g) ? ` · خارجها ${exCount(g)}` : ''}</small></div>`).join('')}
      <div class="stat"><span>المجموع</span><b>${G.reduce((a, g) => a + (+gt[g] || 0), 0)}</b><small>في اللجان: ${ct.all}</small></div></div>
    <p class="hint">أعداد الصفوف ${src}. ${warn.length ? `<span class="warnt">يوجد فرق في: ${warn.map(g => GSHORT[g]).join('، ')} – اضغط «توزيع الأعداد تلقائياً».</span>` : '<span class="okt">أعداد اللجان مطابقة لأعداد الطلاب.</span>'}</p>
    <div class="comopt">
      <label class="chk"><input type="checkbox" data-k="s.comLockTot"${comLockTot() ? ' checked' : ''}> 🔒 <b>تثبيت المجموع (${G.reduce((a, g) => a + (+gt[g] || 0), 0)} طالباً)</b> — إذا أنقصت عدد صف في لجنة انتقل الطلاب تلقائياً إلى لجنة أخرى، وإذا زدته أُخذوا من غيرها، فلا يُستبعد أحد</label>
      <label class="inl">📏 الحد الأعلى للجنة العادية: <input class="in" type="number" min="1" data-k="s.comMax" data-num="1" value="${comMax() || ''}" placeholder="بلا حد" style="width:5.5rem"> طالباً${comMax() ? ` — والزائد يذهب إلى لجان الفائض: <b>${S.com.filter(comIsOv).map(c => c.no).join('، ') || 'لا يوجد — حدّدها من عمود «فائض»'}</b>` : ''}</label>
      <small class="cmh">💡 لجان الفائض تُعرف تلقائياً من مقرها (الصالة الرياضية…)، ويمكنك تحديدها بنفسك من عمود «فائض». تُطبَّق الإعدادات فوراً ويُعاد التوزيع وأرقام الجلوس تلقائياً.</small>
    </div>
    <div class="acts wrap">
      ${IS_ADULT ? `<button class="btn sm pri" data-act="apprCom" type="button" title="لجنة مستقلة لكل صف بالأعداد المعتمدة من المجمع">📌 التوزيع المعتمد: لجنة لكل صف (${ADULT_COM.reduce((a, x) => a + x[1], 0)} طالباً)</button>` : ''}
      <button class="btn sm${IS_ADULT ? '' : ' pri'}" data-act="autoCounts" type="button">توزيع الأعداد تلقائياً${comMax() ? ` (حد ${comMax()} والزائد للفائض)` : ' حسب سعة كل لجنة'}</button>
      <button class="btn sm" data-act="distribute" type="button"${S.students.length ? '' : ' disabled'}>توزيع الطلاب بالأسماء وإعطاء أرقام الجلوس</button>
      <label class="inl">ترتيب الطلاب داخل الصف:
        <select class="in" data-k="s.stuSort" id="f_stuSort"><option value="section"${S.s.stuSort === 'section' ? ' selected' : ''}>حسب الشعبة ثم الاسم</option><option value="name"${S.s.stuSort === 'name' ? ' selected' : ''}>حسب الاسم أبجدياً</option></select></label>
      <button class="btn sm" data-act="addCom" type="button">إضافة لجنة</button>
    </div>
    ${S.distributed ? '<p class="okt">تم توزيع الطلاب على اللجان وإعطاؤهم أرقام الجلوس. كشوف المناداة وكروكي اللجان أصبحت تحمل الأسماء والأرقام.</p>' : ''}
    <div class="tw"><table class="et com"><tr><th>رقم اللجنة</th><th>المقر</th><th>الدور / المبنى</th><th>القاعة (الشعبة)</th><th>السعة</th><th title="لجنة فائض: تستقبل الطلاب الزائدين عن الحد الأعلى">فائض</th>${GA().map(g => `<th style="background:${GCOL[g]}">${GSHORT[g]}</th>`).join('')}<th>المجموع</th><th></th></tr>
    ${S.com.map((c, i) => `<tr><td>${inp(`com.${i}.no`, c.no, { num: 1, type: 'number', style: 'width:4.5rem' })}</td><td><select class="in cbld${c.bld ? ' on' : ''}" data-cbld="${i}"><option value="">تلقائي: ${esc(c.bld ? (() => { const b = c.bld; delete c.bld; const r = bldOf(c); c.bld = b; return r; })() : bldOf(c))}</option>${placesList().filter(p => (p.n || '').trim()).map(p => `<option${c.bld === p.n ? ' selected' : ''}>${esc(p.n)}</option>`).join('')}</select></td><td>${inp(`com.${i}.fl`, c.fl)}</td><td>${inp(`com.${i}.rm`, c.rm)}</td><td>${inp(`com.${i}.cap`, c.cap, { num: 1, type: 'number', style: 'width:4.5rem' })}</td><td><input type="checkbox" data-cov="${i}"${comIsOv(c) ? ' checked' : ''} aria-label="لجنة فائض"></td>
      ${GA().map(g => `<td>${inp(`com.${i}.c.${g}`, c.c[g], { num: 1, type: 'number', style: 'width:4.5rem' })}</td>`).join('')}<td class="sum${comMax() && !comIsOv(c) && comSum(c) > comLim(c) ? ' over' : ''}" data-sum="${i}">${comSum(c)}</td>
      <td><button class="x" data-act="delCom" data-i="${i}" type="button" title="حذف اللجنة">×</button></td></tr>`).join('')}
    <tr class="tot"><td colspan="6">المجموع</td>${GA().map(g => `<td>${ct[g]}</td>`).join('')}<td>${ct.all}</td><td></td></tr></table></div>
  </section>
  ${typeof movesCard === 'function' ? movesCard() : ''}
  ${typeof distCard === 'function' ? distCard() : ''}`;
}

/* ----- الطلاب ----- */
const STU_COLS = [['i', 'م'], ['n', 'اسم الطالب'], ['id', 'رقم الطالب'], ['g', 'الصف'], ['sec', 'الشعبة'], ['ph', 'رقم الجوال'], ['ph2', 'جوال ملف الإرشاد'], ['seat', 'رقم الجلوس'], ['com', 'رقم اللجنة'], ['sig', 'التوقيع'], ['note', 'ملاحظات']];
let SF = { src: 'noor', g: 'all', sec: 'all', q: '', cols: ['i', 'n', 'g', 'sec', 'ph'], sort: 'section', split: 'section', rpp: 'max', title: '' };
try { Object.assign(SF, JSON.parse(localStorage.getItem(LS_KEY + '-sf') || '{}')); if (!SF.rppV) { SF.rpp = 'max'; SF.rppV = 1; } } catch (e) { }
function saveSF() { try { localStorage.setItem(LS_KEY + '-sf', JSON.stringify(SF)); } catch (e) { } }
function srcList() {
  if (SF.src === 'guide') return S.guide.map(x => ({ n: x.n, ph: x.ph, ph2: '', g: x.g || 0, sec: x.sec || 0, id: '', seat: null, com: null }));
  return S.students;
}
function gname(g) { return GNAME[g] || 'غير محدد الصف'; }
function filteredStudents() {
  let l = srcList().filter(x => (SF.g === 'all' || x.g === +SF.g) && (SF.sec === 'all' || x.sec === +SF.sec));
  if (SF.q.trim()) { const q = normName(SF.q); l = l.filter(x => normName(x.n).includes(q) || String(x.ph).includes(SF.q.trim()) || String(x.id).includes(SF.q.trim())); }
  const so = SF.sort;
  l.sort((a, b) => so === 'name' ? a.n.localeCompare(b.n, 'ar') : so === 'seat' ? (a.seat || 0) - (b.seat || 0) : (gi(a.g) - gi(b.g) || a.sec - b.sec || a.n.localeCompare(b.n, 'ar')));
  return l;
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-fco]'); if (!b) return; FC_OPEN[b.dataset.fco] = !FC_OPEN[b.dataset.fco]; render(); const c = document.getElementById('fc_' + b.dataset.fco); if (c) c.scrollIntoView({ block: 'nearest' }); });
let FC_OPEN = {};
/* حذف ملف مرفوع وكل ما قُرئ منه — يعود الموضع كأنه لم يُرفع */
const SLOT_DEL = {
  stat: ['إحصائية الطلاب (تبقى الأعداد المعتمدة إن اعتمدتها)', () => { S.stat = null; }],
  noor: ['كشف الطلاب (ملف نور) وتوزيعهم على اللجان', () => { S.students = []; S.distributed = false; }],
  guide: ['أرقام الجوالات (ملف الإرشاد)', () => { S.guide = []; }],
  tch: ['قائمة المعلمين', () => { S.teachers = []; }],
  ta: ['الإسناد', () => { S.ta = []; delete S.taAutoSig; }],
  tt: ['الجدول المدرسي العام وربط أسمائه', () => { if (S.daily) { if (S.daily.tt) try { TTR.delete(S.daily.tt); } catch (e) { } S.daily.tt = null; } }],
  ttn: ['جدول الفصل القادم', () => { if (S.daily) S.daily.ttNext = null; }],
  cal: ['ملف التقويم الدراسي (تبقى التواريخ المعتمدة)', () => { const c = CAL(); c.imgs = []; c.html = ''; c.src = ''; c.own = false; }],
  bell: ['ملف التوقيت المدرسي (تبقى الأوقات المعتمدة)', () => { if (S.daily) S.daily.bellF = null; }],
  gs: ['بيان توزيع الدرجات المرفوع (يعود البيان المعتمد)', () => { if (S.s.gs) { S.s.gs.file = null; S.s.gs.src = 'def'; } }],
  com: ['سجل ملف اللجان (تبقى اللجان كما هي)', () => { }]
};
var STSEC = {}; document.addEventListener('toggle', e => { const d = e.target; if (d && d.dataset && d.dataset.sts) STSEC[d.dataset.sts] = d.open; }, true);
/* ===== إحصائية الطلاب (تقرير نور: أعداد الطلاب حسب الصف والفصل، سعودي/غير سعودي) — أي صيغة ===== */
function statRowsFrom(rows) {
  const out = []; let prev = 99, gi = 0, declared = 0; const order = IS_ADULT ? G.slice().sort((a, b) => a - b) : G.slice();
  const stg = s => { const x = normName(s), r = [...x].reverse().join(''); const f = v => /ابتدا/.test(v) ? 'b' : /متوسط/.test(v) ? 'm' : /ثانوي/.test(v) ? 's' : ''; return f(x) || f(r); };
  const gno = s => { const x = normName(s), r = [...x].reverse().join(''); const f = v => /الاول|اول/.test(v) ? 1 : /الثاني|ثاني/.test(v) ? 2 : /الثالث|ثالث/.test(v) ? 3 : 0; return f(x) || f(r); };
  let curG = 0, trG = 0; const tracks = [];
  rows.forEach(r => {
    { const txt0 = r.join(' '), ns = txt0.split(/\s+/).map(x => toWestern(x).trim()).filter(x => /^\d{1,4}$/.test(x)).map(Number), lab = r.filter(c => /[\u0600-\u06FF]/.test(c)).join(' ').replace(/[0-9٠-٩]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (!ns.length && (lab.match(/منتظم|منتسب/g) || []).length === 6 && !tracks.sub) { tracks.sub = lab.match(/منتظم|منتسب/g).map(x => x === 'منتظم' ? 'reg' : 'mun'); return; }
      if (/(أعداد|اعداد).*(أعداد|اعداد)/.test(lab) && !ns.length) { tracks.hdr = lab.split(/(?=أعداد|اعداد)/).map(x => x.trim()).filter(Boolean); return; }
      if (ns.length === 12 && lab) { let g = trG; const n1 = gno(lab), s1 = stg(lab); let name = lab;
        if (n1) { g = IS_ADULT ? EDU_STAGES[s1 || 's'].base + n1 : n1; trG = g; name = lab.replace(/(ال)?(اول|أول|ثاني|ثالث)\S*\s*(ال)?(ثانوي|متوسط|ابتدائي)\S*/, '').trim(); }
        if (/المجموع/.test(name)) { tracks.tot = ns; return; } tracks.push({ g, name: name || 'المسار', v: ns }); return; }
      if (tracks.length && !ns.length && lab && lab.length < 14 && !/مدير|الختم|ReportID/.test(lab)) { tracks[tracks.length - 1].name += ' ' + lab; return; } }
    const txt = r.join(' '), nums = txt.split(/\s+/).map(x => toWestern(x).trim()).filter(x => /^\d{1,4}$/.test(x)).map(Number);
    const n0 = gno(txt), s0 = stg(txt); if (n0) { const g = IS_ADULT ? EDU_STAGES[s0 || 's'].base + n0 : n0; if (G.includes(g) && g !== curG) { curG = g; prev = 0; } }
    if (nums.length === 3) { const mx = Math.max(...nums); if (mx > 60 && mx * 2 === nums[0] + nums[1] + nums[2]) { declared = mx; return; } }
    if (nums.length < 4 || nums.length > 6) return;
    let hit = null;
    for (let i = 0; i < nums.length && !hit; i++) for (let j = 0; j < nums.length && !hit; j++) for (let k = j + 1; k < nums.length && !hit; k++) { if (i === j || i === k) continue; if (nums[i] === nums[j] + nums[k] && nums[i] > 0) { const rest = nums.filter((_, q) => q !== i && q !== j && q !== k); const sec = rest.find(v => v >= 1 && v <= 40); if (sec) hit = { tot: nums[i], sa: Math.max(nums[j], nums[k]), ns: Math.min(nums[j], nums[k]), sec }; } }
    if (!hit) return;
    if (!curG || hit.sec <= prev && !n0) { if (!curG || hit.sec <= prev) { curG = curG ? order[order.indexOf(curG) + 1] || curG : order[0]; } }
    prev = hit.sec; out.push(Object.assign({ g: curG }, hit));
  });
  return { rows: out, declared, tracks };
}
async function readStatFile(file) {
  const u8 = new Uint8Array(await file.arrayBuffer()); let rows;
  if (u8[0] === 0x25 && u8[1] === 0x50) rows = await pdfLineRows(u8.slice());
  else if (/\.docx$/i.test(file.name) || (u8[0] === 0x50 && u8[1] === 0x4b && !/\.(xlsx|xlsm)$/i.test(file.name))) rows = docxRows(u8);
  else if (/\.doc$/i.test(file.name) && u8[0] === 0xD0) rows = docBinaryRows(u8);
  else { const wb = XLSX.read(u8, { type: 'array' }); rows = []; wb.SheetNames.forEach(n => { rows = rows.concat(XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' })); }); }
  const r = statRowsFrom(rows.map(x => x.map(c => String(c == null ? '' : c))));
  const dm = rows.map(x => x.join(' ')).join(' ').match(/(\d{1,2})\/(\d{1,2})\/(14\d\d)/);
  return { rdate: dm ? `${+dm[1]}/${+dm[2]}/${dm[3]}` : '', rows: r.rows, declared: r.declared, tracks: r.tracks.map(x => ({ g: x.g, name: x.name.replace(/\s+/g, ' ').trim(), v: x.v })), ttot: r.tracks.tot || null, tsub: r.tracks.sub || ['reg', 'mun', 'reg', 'mun', 'reg', 'mun'], thdr: r.tracks.hdr && r.tracks.hdr.length === 3 ? r.tracks.hdr : ['أعداد المحولين من المدرسة', 'أعداد الطلاب المطوي قيدهم', 'أعداد المحولين إلى المدرسة'], tot: r.rows.reduce((a, x) => a + x.tot, 0), src: file.name };
}
/* ===== مطابقة صارمة: الإحصائية الرسمية ↔ كشف نور ↔ الإرشاد — بسبب واضح وحل بضغطة ===== */
const isGone = s => !!(s && s.ex && /منقول/.test(s.exWhy || ''));
/* الأحدث هو المعتمد: آخر ملف رُفع (الإحصائية أو كشف الطلاب) تُعتمد أعداده تلقائياً، ما لم يثبّت المستخدم مصدراً بنفسه */
function upTs(k) { const u = (S.uploads || {})[k]; if (!u) return 0; if (u.ts) return u.ts; const m = String(u.at || '').match(/(\d{1,2})\/(\d{1,2})\s+(\d{1,2}):(\d{2})/); if (!m) return 0;
  const now = new Date(); let y = now.getFullYear(); if (+m[2] > now.getMonth() + 1 + 1) y--; return new Date(y, +m[2] - 1, +m[1], +m[3], +m[4]).getTime(); }
function cntMode() { const hasSt = !!(S.stat && S.stat.rows && S.stat.rows.length); if (!hasSt) return 'noor'; if (!S.students.length) return 'stat';
  if (S.s.cntPin) return S.s.cntSrc || 'stat'; return upTs('noor') > upTs('stat') ? 'noor' : 'stat'; }
function statStale() { return cntMode() === 'noor' && S.stat && S.students.length && S.stat.tot !== S.students.filter(x => !isGone(x)).length && upTs('noor') > upTs('stat'); }
function cntGap() { if (cntMode() !== 'stat') return null; if (!S.stat || !S.stat.rows.length || !S.students.length) return null;
  const by = statGs().map(g => ({ g, st: statSum(g).tot, n: S.students.filter(x => x.g === g && !isGone(x)).length })).filter(x => x.st !== x.n);
  return by.length ? { by, st: S.stat.tot, n: S.students.filter(x => !isGone(x)).length } : null; }
function upAt(k) { const u = (S.uploads || {})[k]; return u && u.at ? String(u.at) : ''; }
function reconBanner() { const gap = cntGap();
  if (statStale()) return `<div class="rcinfo"><b>✓ اعتُمد كشف الطلاب الأحدث: ${S.students.filter(x => !isGone(x)).length} طالباً</b><p>ملف الإحصائية المرفوع أقدم منه (${S.stat.tot} طالباً، رُفع ${esc(upAt('stat'))}) فلم يُعتمد. ارفع إحصائية نور الأحدث متى توفرت لتتحقق المطابقة — ولا يلزمك شيء الآن.</p></div>`;
  if (!gap) return S.stat && S.students.length ? `<p class="rcok">✓ كشف الطلاب (الإرشاد) يطابق الإحصائية الرسمية تماماً (${S.stat.tot} طالباً)</p>` : '';
  const extra = gap.n - gap.st, d = stuDiff(), cand = extra > 0 ? d.onlyN.filter(s => !isGone(s) && gap.by.some(x => x.g === s.g && x.n > x.st)) : [];
  const fit = extra > 0 && cand.length === extra && S.guide.length === gap.st;
  return `<div class="rcbad"><b>⚠ تباين في أعداد الطلاب — يجب معالجته قبل توزيع اللجان</b>
    <p>الإحصائية الرسمية: <b>${gap.st}</b> · كشف الطلاب (الإرشاد): <b>${gap.n}</b>${S.guide.length ? ` · الإرشاد: <b>${S.guide.length}</b>` : ''} — الفرق في: ${gap.by.map(x => `${GSHORT[x.g]} (${x.st} رسمياً / ${x.n} في الكشف)`).join('، ')}</p>
    <p class="why">السبب غالباً أن أحد الملفات أقدم من الآخر (طالب نُقل أو أُضيف بعد تصديره)${upAt('noor') || upAt('stat') ? ` — ملف الطلاب رُفع ${esc(upAt('noor'))}، والإحصائية ${esc(upAt('stat'))}${S.stat && S.stat.rdate ? ` (تقرير نور بتاريخ ${esc(S.stat.rdate)}هـ)` : ''}${upAt('guide') ? `، والإرشاد ${esc(upAt('guide'))}` : ''}` : ''}.</p>
    ${fit ? `<p>الطالب${extra > 1 ? 'ون' : ''} الزائد${extra > 1 ? 'ون' : ''} في الكشف عن الإحصائية: <b>${cand.map(s => esc(s.n) + ` (${GSHORT[s.g]}/${s.sec})`).join('، ')}</b></p><div class="acts wrap"><button class="btn pri" data-act="reconEx" type="button">استبعاده${extra > 1 ? 'م' : ''} من اللجان (منقول)</button><button class="btn" data-act="stuDiff" type="button">🔍 مراجعة الفرق</button></div>`
      : `<div class="acts wrap"><button class="btn pri" data-act="stuDiff" type="button">🔍 معالجة الفرق</button><span class="hint">أو ارفع ملف الإرشاد الطلابي الأحدث من نفس تاريخ الإحصائية</span></div>`}</div>`; }
function statGs() { return G.filter(g => S.stat && S.stat.rows.some(x => x.g === g)); }
function statSum(g) { const l = S.stat.rows.filter(x => g == null || x.g === g); return { tot: l.reduce((a, x) => a + x.tot, 0), sa: l.reduce((a, x) => a + x.sa, 0), ns: l.reduce((a, x) => a + x.ns, 0), n: l.length }; }
function statOpt() { const O = S.s.statO = S.s.statO || { mode: 'sec', sa: true, ns: true, tot: true, cmp: false }; if (!O.tr) O.tr = { off: [], grp: [true, true, true], reg: true, mun: true, sa: true, ns: true }; return O; }
/* تقرير المسارات (العام، عوق بصري، الحاسب والهندسة، السنة المشتركة، أمريكي…) بانتظام/انتساب وسعودي/غير سعودي — اختيار حر */
/* عناوين مجموعات تقرير المسارات: قابلة للتعديل، والمجموعة الوسطى في تقرير نور هي الطلاب المنتظمون حالياً */
function trHdr(i) { const O = statOpt().tr, h = ((S.stat || {}).thdr || [])[i] || ''; if (O.lbl && O.lbl[i]) return O.lbl[i]; return /المطوي/.test(h) ? 'أعداد الطلاب المنتظمين' : h; }
function trackNames() { return [...new Set(((S.stat || {}).tracks || []).map(x => x.name))]; }
function statTrkPages(o) {
  const st = S.stat; if (!st || !(st.tracks || []).length) return []; const O = statOpt().tr, sel = gSel(o);
  const rows0 = st.tracks.filter(x => (!x.g || sel.includes(x.g)) && (!O.off.includes(x.name) || trackNames().every(n => O.off.includes(n)))).map((x, i) => [x, i]).sort((a, b) => gi(a[0].g) - gi(b[0].g) || a[1] - b[1]).map(z => z[0]); if (!rows0.length) return [];
  const cols = []; st.thdr.forEach((h0, gi) => { const h = trHdr(gi); if (!O.grp[gi]) return; [['reg', 'منتظم'], ['mun', 'منتسب كلي']].forEach(([k, l]) => { if (!O[k]) return; const sb = st.tsub || ['reg', 'mun', 'reg', 'mun', 'reg', 'mun'], off = sb[gi * 2] === k ? 0 : 2; [['sa', 'سعودي', 0], ['ns', 'غير سعودي', 1]].forEach(([k2, l2, o2]) => { if (O[k2]) cols.push({ gi, h, l, l2, i: gi * 4 + off + o2 }); }); }); });
  if (!cols.length) { O.grp = [true, true, true]; O.reg = O.mun = O.sa = O.ns = true; return statTrkPages(o); }
  const span = (arr, key) => { const r = []; arr.forEach(c => { const k = key(c); if (r.length && r[r.length - 1].k === k) r[r.length - 1].n++; else r.push({ k, n: 1, c }); }); return r; };
  const h1 = [H('الصف', { rs: 3, w: '13%' }), H('المسار', { rs: 3, w: '19%' }), ...span(cols, c => c.gi).map(s => H(esc(s.c.h), { cs: s.n, fs: '9pt' }))];
  const h2 = span(cols, c => c.gi + c.l).map(s => H(s.c.l, { cs: s.n, fs: '8.5pt' })), h3 = cols.map(c => H(c.l2, { fs: '8pt' }));
  const rows = [h1, h2, h3], gs = [...new Set(rows0.map(x => x.g))];
  gs.forEach(g => { const l = rows0.filter(x => x.g === g); l.forEach((x, i) => rows.push([...(i === 0 ? [g ? Gc(g, `<b>${GNAME[g]}</b>`, { rs: l.length }) : { v: '—', rs: l.length }] : []), { v: `<b>${esc(x.name)}</b>`, al: 'right' }, ...cols.map(c => x.v[c.i] ? `<b>${x.v[c.i]}</b>` : '<span style="color:#999">0</span>')])); });
  rows.push([L('المجموع', { cs: 2 }), ...cols.map(c => L(rows0.reduce((a, x) => a + (+x.v[c.i] || 0), 0)))]);
  return [title('إحصائية الطلاب حسب المسار ونوع الدراسة', yearLine()) + T(rows, { st: 'table-layout:fixed' }) + sp(14) + sigs([['وكيل شؤون الطلاب', S.s.stuDep || ''], ['مدير المدرسة', S.s.principal || '']])];
}
/* مطابقة الأعداد: الإحصائية العامة (المعتمدة) مقابل ملف نور وملف الإرشاد، لكل صف وفصل */
function statRecon() {
  if (!S.stat) return ''; const gs = statGs(), nN = g => S.students.filter(x => x.g === g && !isGone(x)).length, gm = g => S.guide.filter(x => x.g === g).length, nAct = S.students.filter(x => !isGone(x)).length;
  const ph = S.students.filter(x => !isGone(x) && (x.ph || x.ph2)).length, d = (a, b) => a - b ? `<b class="${a - b > 0 ? 'pl' : 'mi'}">${a - b > 0 ? '+' : ''}${a - b}</b>` : '<i>✓</i>';
  const off = g => +(S.s.secOff || {})[g] || 0;
  const secD = g => S.stat.rows.filter(x => x.g === g).map(x => { const n = S.students.filter(s => s.g === g && !isGone(s) && (+s.sec === x.sec || +s.sec === x.sec + off(g))).length; return n !== x.tot ? `<span>ف${x.sec}: ${x.tot}→${n}</span>` : ''; }).filter(Boolean).join('');
  return `<div class="recon">${reconBanner()}<div class="rch"><b>مطابقة أعداد الطلاب</b><small>المعتمد: ${cntMode() === 'stat' ? 'الإحصائية العامة' : 'ملف نور'}</small></div>
  <table class="et sm rct"><tr><th>الصف</th><th>الإحصائية</th>${S.students.length ? '<th>الكشف</th><th>الفرق</th>' : ''}${S.guide.length && S.guide.length !== S.students.length ? '<th>الجوالات</th>' : ''}</tr>
  ${gs.map(g => `<tr><th style="background:${GCOL[g]}">${GSHORT[g]}</th><td><b>${statSum(g).tot}</b></td>${S.students.length ? `<td>${nN(g)}</td><td>${d(nN(g), statSum(g).tot)}</td>` : ''}${S.guide.length && S.guide.length !== S.students.length ? `<td>${gm(g)}</td>` : ''}</tr>${S.students.length && secD(g) ? `<tr class="rsec"><td colspan="5">${secD(g)}</td></tr>` : ''}`).join('')}
  <tr class="tot"><th>المجموع</th><td><b>${S.stat.tot}</b></td>${S.students.length ? `<td>${nAct}</td><td>${d(nAct, S.stat.tot)}</td>` : ''}${S.guide.length && S.guide.length !== S.students.length ? `<td>${S.guide.length}</td>` : ''}</tr></table>
  ${S.students.length ? `<p class="rph">📱 أرقام الجوال: <b>${ph}</b> من ${nAct} طالباً${ph < nAct ? ` — ${nAct - ph} بلا رقم` : ' ✓'}${S.students.some(x => x.ex && !isGone(x)) ? ` · ${S.students.filter(x => x.ex && !isGone(x)).length} خارج اللجان العامة` : ''}${S.students.some(isGone) ? ` · ${S.students.filter(isGone).length} منقول` : ''}</p>` : ''}
  <div class="stl"><span>المعتمد:</span><button type="button" class="chip${cntMode() === 'stat' ? ' on' : ''}" data-act="cntSrc" data-v="stat">${cntMode() === 'stat' ? '✓ ' : ''}الإحصائية العامة</button><button type="button" class="chip${cntMode() === 'noor' ? ' on' : ''}" data-act="cntSrc" data-v="noor">${cntMode() === 'noor' ? '✓ ' : ''}كشف الطلاب</button>${S.students.length && (S.guide.length || S.students.length !== S.stat.tot) ? `<button type="button" class="btn sm" data-act="stuDiff">🔍 أسماء الفروق</button>` : ''}</div></div>`;
}
function statPages(o) {
  if (!S.stat || !S.stat.rows.length) return []; const O = statOpt(), sel = gSel(o), gs = statGs().filter(g => sel.includes(g)); if (!gs.length) return [];
  const cols = [['sa', 'سعودي'], ['ns', 'غير سعودي'], ['tot', 'المجموع']].filter(([k]) => O[k]); if (!cols.length) cols.push(['tot', 'المجموع']);
  const cmp = O.cmp && S.students.length, noorN = (g, s) => S.students.filter(x => x.g === g && (s == null || +x.sec === +s)).length;
  const head = [H('الصف'), ...(O.mode === 'sec' ? [H('الفصل', { w: '10%' })] : [H('عدد الفصول', { w: '12%' })]), ...cols.map(([, l]) => H(l)), ...(cmp ? [H('في ملف نور'), H('الفرق')] : [])];
  const rows = [head], cl = (v, b) => ({ v: b ? `<b>${v}</b>` : v });
  gs.forEach(g => { const l = S.stat.rows.filter(x => x.g === g), s = statSum(g);
    if (O.mode === 'sec') { l.forEach((x, i) => rows.push([...(i === 0 ? [Gc(g, `<b>${GNAME[g]}</b>`, { rs: l.length + 1 })] : []), Gc(g, x.sec), ...cols.map(([k]) => cl(x[k])), ...(cmp ? [cl(noorN(g, x.sec)), cl(noorN(g, x.sec) - x.tot || '—')] : [])]));
      rows.push([L('مجموع ' + GSHORT[g]), ...cols.map(([k]) => L(s[k])), ...(cmp ? [L(noorN(g)), L(noorN(g) - s.tot || '—')] : [])]); }
    else rows.push([Gc(g, `<b>${GNAME[g]}</b>`), Gc(g, s.n), ...cols.map(([k]) => cl(s[k], k === 'tot')), ...(cmp ? [cl(noorN(g)), cl(noorN(g) - s.tot || '—')] : [])]); });
  const all = { tot: 0, sa: 0, ns: 0, n: 0 }; gs.forEach(g => { const s = statSum(g); Object.keys(all).forEach(k => all[k] += s[k]); });
  rows.push([L('المجموع الكلي', { cs: 2 }), ...cols.map(([k]) => L(all[k])), ...(cmp ? [L(gs.reduce((a, g) => a + noorN(g), 0)), L('')] : [])]);
  const ttl = title('إحصائية أعداد الطلاب حسب الصف' + (O.mode === 'sec' ? ' والفصل' : ''), yearLine());
  const PER = 34; if (rows.length <= PER + 1) return [ttl + T(rows) + sp(14) + sigs([['وكيل شؤون الطلاب', S.s.stuDep || ''], ['مدير المدرسة', S.s.principal || '']])];
  const pages = []; let cur = [head]; rows.slice(1).forEach(r => { if (cur.length >= PER && !r.some(c => c && c.rs)) { pages.push(cur); cur = [head]; } cur.push(r); }); pages.push(cur);
  return pages.map((p, i) => (i === 0 ? ttl : '') + T(fixRs(p)) + (i === pages.length - 1 ? sp(14) + sigs([['وكيل شؤون الطلاب', S.s.stuDep || ''], ['مدير المدرسة', S.s.principal || '']]) : ''));
}
function fixRs(p) { return p; }
function statCard(n) {
  const s = S.stat, O = statOpt(), chip = (act, k, l, on, x = '') => `<button type="button" class="chip${on ? ' on' : ''}" data-act="${act}" data-k="${k}"${x}>${on ? '✓ ' : ''}${l}</button>`;
  const outs = id => `<div class="obb"><button type="button" class="btn pri" data-act="qopen" data-form="${id}">👁 معاينة</button><button type="button" class="btn" data-act="qprint" data-form="${id}">🖨 طباعة</button><button type="button" class="btn" data-act="qpdf" data-form="${id}">PDF</button><button type="button" class="btn" data-act="qword" data-form="${id}">Word</button><button type="button" class="btn" data-act="qxls" data-form="${id}">Excel</button></div>`;
  const T2 = O.tr, hasTr = s && (s.tracks || []).length;
  return fileCard('stat', { n, c: '#b45309', t: 'إحصائية الطلاب العامة (نور)', d: 'تقرير «إحصائيات عامة عن المدرسة»: الأعداد المعتمدة حسب الصف والفصل والمسار.', fmt: 'PDF أو Word أو Excel — كما يُصدَّر من نور', accept: '.pdf,.docx,.xls,.xlsx,.csv',
    facts: s ? `<b>${s.tot}</b><span>طالباً</span><em>${statGs().map(g => `${GSHORT[g]} ${statSum(g).tot}`).join(' · ')}</em>${statStale() ? `<em class="stale">⏳ أقدم من كشف الطلاب — غير معتمد حالياً (المعتمد ${S.students.filter(x => !isGone(x)).length})</em>` : cntMode() === 'stat' && S.students.length ? '<em class="cur">✓ المعتمد في الحصر واللجان</em>' : ''}` : '<span class="fnone">لم يُرفع بعد</span>',
    out: s ? `<div class="statbox">${statRecon()}
      <details class="stsec" data-sts="g"${STSEC.g ? ' open' : ''}><summary>📊 تقرير حسب الصف والفصل <small>(خيارات وطباعة)</small></summary>
      <div class="stl"><span>العرض:</span>${chip('statO', 'mode', 'تفصيل الفصول', O.mode === 'sec')}${chip('statO', 'mode', 'إجمالي الصفوف', O.mode !== 'sec')}</div>
      <div class="stl"><span>الأعمدة:</span>${chip('statO', 'sa', 'سعودي', O.sa)}${chip('statO', 'ns', 'غير سعودي', O.ns)}${chip('statO', 'tot', 'المجموع', O.tot)}${S.students.length ? chip('statO', 'cmp', 'مقارنة بنور', O.cmp) : ''}</div>
      <div class="stl"><span>الصفوف:</span>${gradeChips(QG.statRep, 'qG', 'statRep')}</div>${outs('statRep')}</details>
      ${hasTr ? `<details class="stsec" data-sts="t"${STSEC.t ? ' open' : ''}><summary>🧭 تقرير حسب المسار ونوع الدراسة <small>(خيارات وطباعة)</small></summary>
      <div class="stl"><span>المسارات:</span>${trackNames().map(nm => chip('trO', 'off', nm, !T2.off.includes(nm), ` data-n="${esc(nm)}"`)).join('')}</div>
      <div class="stl"><span>البيانات:</span>${s.thdr.map((h, i) => `<span class="fxit">${chip('trO', 'grp', trHdr(i).replace(/^(أعداد|اعداد)\s*/, ''), T2.grp[i], ` data-i="${i}"`)}<button type="button" class="fxren" data-act="trLbl" data-i="${i}" title="تعديل العنوان">✎</button></span>`).join('')}</div>
      <div class="stl"><span>الدراسة:</span>${chip('trO', 'reg', 'منتظم', T2.reg)}${chip('trO', 'mun', 'منتسب كلي', T2.mun)}<span class="sep"></span>${chip('trO', 'sa', 'سعودي', T2.sa)}${chip('trO', 'ns', 'غير سعودي', T2.ns)}</div>
      <div class="stl"><span>الصفوف:</span>${gradeChips(QG.statTrk, 'qG', 'statTrk')}</div>${outs('statTrk')}</details>` : ''}</div>` : '' });
}
function fileCard(slot, o) {
  const u = S.uploads[slot], done = !!(u || o.has), fold = done && !FC_OPEN[slot];
  return `<article id="fc_${slot}" class="fcard${done ? ' done' : ''}${fold ? ' fold' : ''}" style="--fc:${o.c}">
    <div class="fhead"><span class="fnum">${done ? '✓' : o.n}</span><div><h3>${o.t}</h3><p>${o.d}</p></div>${done ? `<span class="fcob">${({ tt: 'srcTT', tch: 'srcT', ta: 'srcTA' })[slot] ? `<button type="button" class="btn sm" data-act="qopen" data-form="${({ tt: 'srcTT', tch: 'srcT', ta: 'srcTA' })[slot]}">👁 معاينة وطباعة</button>` : ''}${o.noUp ? '' : `<label class="btn sm fre" for="file_${slot}" role="button" tabindex="0" title="${IS_ADULT && ['stat', 'noor', 'tt', 'ta'].includes(slot) ? 'ارفع ملف مدرسة (مرحلة) أخرى أو حدّث مرحلة — تبقى بقية المراحل' : 'اختر ملفاً جديداً بدل الحالي'}">${IS_ADULT && ['stat', 'noor', 'tt', 'ta'].includes(slot) ? '➕ رفع ملف مرحلة' : '⟳ استبدال'}</label>`}<button type="button" class="btn sm ghost fco" data-fco="${slot}" aria-expanded="${!fold}" title="${fold ? 'عرض التفاصيل' : 'إخفاء التفاصيل'}">${fold ? '⌄' : '⌃'}</button>${u && SLOT_DEL[slot] ? `<button type="button" class="btn sm ghost fdel" data-act="slotDel" data-slot="${slot}" title="حذف الملف وبياناته">🗑 حذف</button>` : ''}</span>` : ''}</div>
    <div class="ffacts">${o.facts}</div>
    ${IS_ADULT ? mPartsHtml(slot) : ''}${o.noUp ? '' : dropZone(slot, u ? (IS_ADULT && ['stat', 'noor', 'tt', 'ta'].includes(slot) ? 'رفع ملف مرحلة أخرى أو تحديث مرحلة' : 'تحديث الملف') : 'رفع الملف', IS_ADULT && ['stat', 'noor'].includes(slot) ? 'ملف لكل مدرسة (ابتدائي · متوسط · ثانوي) أو ملف واحد للجميع — كل ملف يحدّث مرحلته فقط. ' + o.fmt : o.fmt, o.accept)}
    ${o.out ? `<div class="fout"><span>تحميل:</span>${o.out}</div>` : ''}${o.after || ''}
  </article>`;
}
function ttCard(n) {
  const t = S.daily && S.daily.tt, tot = t ? t.teachers.reduce((a, x) => a + Object.keys(x.c).length, 0) : 0;
  return fileCard('tt', { n, c: '#0e7490', t: 'الجدول المدرسي العام', d: 'جدول حصص المعلمين (الأيام والحصص والشعب) — تُبنى عليه حصص الانتظار والمناوبة ومعرفة المتاحين.', has: !!t, fmt: 'PDF أو Excel أو Word — تصدير aSc أو الطباعة من البرنامج (Print to PDF)، والأسماء المختصرة تُستكمل من قائمة المعلمين', accept: '.pdf,.xlsx,.xls,.csv,.docx,.doc',
    facts: t ? `<b>${t.teachers.length}</b><span>معلماً</span><em>${tot} حصة أسبوعياً</em>` : '<span class="fnone">لم يُرفع بعد</span>',
    out: t ? `<button class="btn sm" data-act="ttOpen" type="button">عرض الجدول</button><button class="btn sm" data-tab="daily" type="button">الانتظار والمناوبة ←</button>` + ttLinkBox() : '', after: ttNextBox() });
}
/* ربط أسماء الجدول (المختصرة غالباً) بأسماء قائمة المعلمين — يدوي ومرن */
function ttLinkBox() {
  const t = S.daily && S.daily.tt; if (!t) return ''; const full = S.teachers.slice(); if (!full.length) return '<p class="hint ttlk0">💡 أسماء الجدول تُستكمل تلقائياً بالاسم الكامل بعد رفع «قائمة المعلمين».</p>';
  const inList = n => full.some(f => normName(f) === normName(n));
  const rows = t.teachers.map((x, i) => ({ x, i })).filter(({ x }) => x.short || !inList(x.n)).sort((a, b) => inList(a.x.n) - inList(b.x.n));
  if (!rows.length) return '';
  const used = new Set(t.teachers.map(x => normName(x.n))), miss = rows.filter(({ x }) => !inList(x.n)).length;
  return `<details class="ttlk"${miss ? ' open' : ''}><summary>🔗 ربط أسماء الجدول بقائمة المعلمين ${miss ? `<em>${miss} بحاجة لربط</em>` : '<i>✓ الكل مربوط</i>'}</summary>
  <div class="ttlkg">${rows.map(({ x, i }) => `<label class="${inList(x.n) ? 'ok' : 'need'}"><span>${esc(x.short || x.n)}</span><select class="in" data-ttlink="${i}">
    <option value="">${inList(x.n) ? '— فك الربط —' : '— اختر المعلم —'}</option>${full.map(f => `<option value="${esc(f)}"${normName(f) === normName(x.n) ? ' selected' : ''}${normName(f) !== normName(x.n) && used.has(normName(f)) ? ' disabled' : ''}>${esc(f)}</option>`).join('')}</select></label>`).join('')}</div></details>`;
}
function ttNextBox() {
  const d = S.daily || {}, n = d.ttNext, p = d.ttPrev;
  return `<div class="ttnext"><b>جدول الفصل القادم</b>${n ? `<p class="hint">${n.teachers.length} معلماً — ${esc(n.src || '')} · محفوظ للمراجعة، ولا يؤثر على الانتظار الحالي.</p><div class="acts wrap" style="margin:0"><button class="btn sm" data-act="ttnView" type="button">عرضه</button><button class="btn sm pri" data-act="ttnApply" type="button">اعتماده الآن</button><button class="btn sm ghost" data-act="ttnDel" type="button">حذفه</button></div>`
    : `<p class="hint">جهّز جدول الفصل القادم مسبقاً دون أن يمس الجدول الحالي، ثم اعتمده بضغطة عند بداية الفصل.</p>${dropZone('ttn', 'رفع جدول الفصل القادم', 'PDF أو Excel أو Word', '.pdf,.xlsx,.xls,.csv,.docx,.doc')}`}
    ${p ? `<p class="hint" style="margin-top:6px">الجدول السابق محفوظ (${esc(p.src || '')}). <button class="btn sm ghost" data-act="ttPrev" type="button">استرجاعه</button></p>` : ''}<div id="upMsg_ttn"></div></div>`;
}
function vFiles() {
  const t = stuTotals(), n = S.students.length, gm = S.guide.filter(x => x.g).length;
  const agentOnly = ROLE === 'agent';
  const cards = `<div class="fcards">
    ${statCard(1)}
    ${fileCard('noor', { n: 2, c: '#0891b2', t: 'ملف الإرشاد الطلابي', d: 'أسماء الطلاب بالصف والفصل وجوالات أولياء الأمور — منه كشوف الطلاب واللجان وأرقام الجلوس وكشف الجوالات.', has: n > 0, fmt: 'Excel كما يُصدَّر من نور (ملف الإرشاد الطلابي) — ويُقبل كشف الطلاب من نور أيضاً', accept: '.pdf,.docx,.xls,.xlsx,.csv',
      facts: n ? `<b>${n}</b><span>طالباً</span><em>${IS_ADULT ? STG_ORDER.map(s => `${EDU_STAGES[s].a} ${stageG(s).reduce((a, g) => a + (+t[g] || 0), 0)}`).filter(x => !/ 0$/.test(x)).join(" · ") : `أول ${t[1]} · ثاني ${t[2]} · ثالث ${t[3]}`}</em><em>📱 ${S.students.filter(s => s.ph || s.ph2).length} بجوال ولي الأمر${S.stat ? (cntMode() === 'noor' && S.stat.tot !== S.students.filter(x => !isGone(x)).length ? ' · ✓ المعتمد في الحصر واللجان' : '') : ''}</em>` : '<span class="fnone">لم يُرفع بعد</span>',
      out: n ? `<button class="btn sm" data-act="stuExcelAll" type="button">Excel</button><button class="btn sm" data-act="jumpStu" data-f="pdf" type="button">PDF</button><button class="btn sm" data-act="jumpStu" data-f="word" type="button">Word</button><button class="btn sm" data-act="jumpStu" data-f="print" type="button">طباعة</button><button class="btn sm" data-act="jumpStu" data-f="phones" type="button">📱 كشف الجوالات</button>` : '' })}
    ${fileCard('tch', { n: 3, c: '#7c3aed', t: 'قائمة المعلمين', d: 'معلمو المدرسة — تنعكس في الإسناد والملاحظة وكشوف التوقيع. حدّثها متى تغيّر المعلمون.', has: S.teachers.length > 0, fmt: 'PDF أو Word أو Excel — كشف نور أو الموارد البشرية أو أي قائمة، مع مراجعة قبل الاعتماد', accept: '.xlsx,.xls,.csv,.docx,.doc,.pdf,.txt',
      facts: S.teachers.length ? `<b>${S.teachers.length}</b><span>معلماً</span><em>${S.ta.length ? (() => { const inTa = sameTeacher(S.ta.map(x => x.t)); const k = S.teachers.filter(inTa).length; return `${k} منهم في الإسناد${S.teachers.length - k ? ` · ${S.teachers.length - k} بلا إسناد` : ''}`; })() : 'لم يُرفع الإسناد بعد'}</em>` : '<span class="fnone">القائمة فارغة</span>',
      out: `<button class="btn sm" data-act="tchTpl" type="button">Excel</button><button class="btn sm" data-act="qpdf" data-form="tList" type="button">PDF</button><button class="btn sm" data-act="qword" data-form="tList" type="button">Word</button><button class="btn sm" data-act="qopen" data-form="tList" type="button">معاينة وطباعة</button>` })}
    ${ttCard(4)}
    ${calCard(5)}
    ${bellCard(6)}
  </div><div id="upMsg"></div><div id="upMsg_stat"></div><div id="upMsg_tch"></div><div id="upMsg_tt"></div><div id="upMsg_cal"></div><div id="upMsg_bell"></div>`;
  const tlist = `<section class="card" id="tchCard">
    <h2>قائمة المعلمين — تعديل يدوي</h2>
    <p class="hint">اسم في كل سطر. تُضاف أسماء معلمي الإسناد تلقائياً، وكل قوائم اختيار المعلمين في الموقع مرتبة هجائياً.</p>
    ${qbar('tList', 'كشف بأسماء المعلمين:')}
    ${qbar('obsInstr', 'تعليمات الملاحظين مع التوقيع:')}
    <div class="acts"><button class="btn sm" data-act="sortTeachers" type="button">ترتيب القائمة هجائياً</button><button class="btn sm ghost" data-act="mergeTeachers" type="button">ضم جميع معلمي الإسناد للقائمة</button></div>
    <details${S.teachers.length ? '' : ' open'}><summary>عرض القائمة وتعديلها (${S.teachers.length})</summary><textarea class="in ta" data-k="teachers" data-lines="1" rows="12" id="f_teachers">${esc(S.teachers.join('\n'))}</textarea></details>
  </section>`;
  if (agentOnly) return `<div class="fcards">${ttCard(2)}${calCard(3, true)}${bellCard(4)}${fileCard('tch', { n: 1, c: PEOPLE.agent.c, t: 'قائمة المعلمين', d: 'معلمو المدرسة لحفظك — تنعكس في الإسناد. حدّثها متى تغيّر المعلمون.', has: S.teachers.length > 0, fmt: 'PDF أو Word أو Excel — كشف نور أو الموارد البشرية أو أي قائمة، مع مراجعة قبل الاعتماد', accept: '.xlsx,.xls,.csv,.docx,.doc,.pdf,.txt', facts: S.teachers.length ? `<b>${S.teachers.length}</b><span>معلماً</span>` : '<span class="fnone">القائمة فارغة</span>', out: `<button class="btn sm" data-act="tchTpl" type="button">Excel</button><button class="btn sm" data-act="qpdf" data-form="tList" type="button">PDF</button><button class="btn sm" data-act="qword" data-form="tList" type="button">Word</button>` })}</div><div id="upMsg_tch"></div><div id="upMsg_tt"></div>` + tlist;
  return cards + (S.students.length && !IS_ADULT ? `<section class="card exfile"><h2>👁 طلاب العوق البصري ومن هم خارج اللجان</h2><p class="hint">حدّد الطالب بالاسم أو بالصف والفصل؛ تُحسب أعداد اللجان وتوزيع الطلاب العاديين بدونه تلقائياً، ويظهر اسمه في كشوفه الخاصة.</p>${exPanel(true)}</section>` : '') + vStudents(true) + tlist;
}
function vStudents(noUpload) {
  const t = stuTotals(), n = S.students.length;
  const secs = {}; S.students.forEach(x => { secs[x.g] = secs[x.g] || {}; secs[x.g][x.sec] = (secs[x.g][x.sec] || 0) + 1; });
  const allSecs = {}; G.forEach(g => allSecs[g] = Object.keys(secs[g] || {}).map(Number).sort((a, b) => a - b)); const GS = IS_ADULT ? G.filter(g => (secs[g] && Object.keys(secs[g]).length)) : G;
  return `${noUpload ? '<!--' : ''}
  <section class="card">
    <h2>رفع ملفات الطلاب</h2>
    <p class="hint">لكل ملف خانته الخاصة. الرفع يحتاج الرمز الخاص، ويمكنك سحب الملف وإفلاته داخل الخانة. البيانات تبقى في متصفح هذا الجهاز ولا تُرسل لأي خادم.</p>
    <div class="drops">
      ${dropZone('noor', 'ملف الإرشاد الطلابي', 'أسماء الطلاب بالصف والفصل وجوالات أولياء الأمور — يُبنى عليه الحصر واللجان وأرقام الجلوس.', '.pdf,.docx,.xls,.xlsx,.csv')}
    </div>
    <div id="upMsg"></div>
  </section>${noUpload ? '-->' : ''}
  ${n || S.guide.length ? `<section class="card">
    <h2>حصر أعداد الطلاب</h2>
    <div class="stats">${GS.map(g => `<div class="stat" style="--gc:${GCOL[g]}"><span>${GNAME[g]}</span><b>${t[g]}</b><small>${allSecs[g].length} شعب</small></div>`).join('')}<div class="stat"><span>إجمالي الطلاب</span><b>${n}</b><small>${S.students.filter(x => x.ph).length} لديهم جوال</small></div></div>
    <div class="tw"><table class="et sm">${GS.map(g => `<tr><th style="background:${GCOL[g]}">${GSHORT[g]}</th>${allSecs[g].map(sc => `<td><small>ش ${sc}</small><br><b>${secs[g][sc]}</b></td>`).join('')}<td class="sum">${t[g]}</td></tr>`).join('')}</table></div>
    ${S.guide.length ? `<p class="hint">ملف الإرشاد: ${S.guide.length} اسماً، طوبق منها مع ملف نور ${S.guide.filter(x => x.g).length} (يظهر رقمه في عمود «جوال ملف الإرشاد»)، و${S.guide.filter(x => !x.g).length} اسماً غير موجود في ملف نور. <button class="btn sm ghost" data-act="exportUnmatched" type="button">تصدير غير المطابقين إلى Excel</button></p>` : ''}
  </section>
  <section class="card">
    <h2 id="stuPrintCard">كشوف الطلاب — طباعة وتصدير</h2>
    ${S.guide.length ? `<div class="seg" role="group" aria-label="مصدر الكشف"><button type="button" class="${SF.src !== 'guide' ? 'on' : ''}" data-act="stuSrc" data-v="noor">من ملف نور (${S.students.length})</button><button type="button" class="${SF.src === 'guide' ? 'on' : ''}" data-act="stuSrc" data-v="guide">من ملف الإرشاد (${S.guide.length})</button></div>${S.students.length ? `<button type="button" class="btn sm ghost" data-act="stuDiff">🔍 الفرق بين الملفين</button>` : ''}` : ''}
    <div class="acts wrap">
      <label class="inl">الصف <select class="in" data-sf="g" id="sf_g"><option value="all">جميع الصفوف</option>${G.map(g => `<option value="${g}"${SF.g == g ? ' selected' : ''}>${GNAME[g]}</option>`).join('')}</select></label>
      <label class="inl">الشعبة <select class="in" data-sf="sec" id="sf_sec"><option value="all">جميع الشعب</option>${G.filter(g => SF.g === 'all' || +SF.g === g).map(g => allSecs[g].map(sc => `<option value="${sc}"${SF.sec == sc ? ' selected' : ''}>${sc}</option>`).join('')).join('')}</select></label>
      <label class="inl">بحث <input class="in" data-sf="q" id="sf_q" value="${esc(SF.q)}" placeholder="اسم أو جوال"></label>
      <label class="inl">الترتيب <select class="in" data-sf="sort" id="sf_sort"><option value="section"${SF.sort === 'section' ? ' selected' : ''}>الصف ثم الشعبة ثم الاسم</option><option value="name"${SF.sort === 'name' ? ' selected' : ''}>الاسم</option><option value="seat"${SF.sort === 'seat' ? ' selected' : ''}>رقم الجلوس</option></select></label>
      <label class="inl">التقسيم <select class="in" data-sf="split" id="sf_split"><option value="section"${SF.split === 'section' ? ' selected' : ''}>كل شعبة في صفحة مستقلة</option><option value="grade"${SF.split === 'grade' ? ' selected' : ''}>كل صف في صفحات مستقلة</option><option value="none"${SF.split === 'none' ? ' selected' : ''}>قائمة متصلة</option></select></label>
      <label class="inl">صفوف في الصفحة <select class="in" data-sf="rpp" id="sf_rpp"><option value="max"${SF.rpp === 'max' ? ' selected' : ''}>أقصى عدد (مضغوط ومقروء)</option>${[25, 30, 35, 40].map(n => `<option value="${n}"${+SF.rpp === n ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="inl">عنوان الكشف <input class="in" data-sf="title" id="sf_title" value="${esc(SF.title)}" placeholder="كشف أسماء الطلاب"></label>
    </div>
    <div class="row-label">الأعمدة المطبوعة</div>
    <div class="chips">${STU_COLS.map(([k, t]) => `<button type="button" class="chip${SF.cols.includes(k) ? ' on' : ''}" data-act="stuCol" data-v="${k}">${t}</button>`).join('')}</div>
    <div class="acts">
      <button class="btn pri" data-act="stuPv" type="button">معاينة قبل الطباعة</button>
      <button class="btn" data-act="stuPrint" type="button">طباعة</button>
      <button class="btn" data-act="stuPdf" type="button">تحميل PDF</button>
      <button class="btn" data-act="stuWord" type="button">تحميل Word</button>
      <button class="btn" data-act="stuExcel" type="button">تصدير Excel</button>
      <span class="hint" id="stuCount"></span>
    </div>
    <div class="tw" id="stuTable"></div>
  </section>
  <section class="card"><h2>حذف بيانات الطلاب</h2><button class="btn danger sm" data-act="clearStudents" type="button">حذف جميع الطلاب من هذا الجهاز</button></section>` : `<section class="card empty"><h2>لا توجد بيانات طلاب بعد</h2><p>ارفع ملف الإرشاد الطلابي لتظهر هنا أعداد كل صف وشعبة، وتصبح كشوف الأسماء وكشوف المناداة وأرقام الجلوس متاحة. إلى حين ذلك تعتمد النماذج على الأعداد اليدوية في الإعدادات.</p></section>`}`;
}
/* قبول مرن لكل الصيغ في منتقي الملفات (الآيفون يُخفي ما لا يطابق) — والقراءة تتعرف على الصيغة من محتوى الملف */
const ACC_DOCS = '.pdf,.doc,.docx,.xls,.xlsx,.xlsm,.csv,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv,text/plain', ACC_XLS = '.xls,.xlsx,.xlsm,.csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv';
function dropZone(slot, ttl, desc, accept) {
  accept = /pdf|docx/.test(accept) && !/image|png|jpe?g/.test(accept) ? ACC_DOCS : /^\.xls/.test(accept) ? ACC_XLS : accept;
  const u = S.uploads[slot];
  const ic = slot === 'tt' || slot === 'ttn' ? '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M9 9v12M15 9v12"/>' : slot === 'tch' ? '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 6.5a3 3 0 0 1 0 5.6M18 14.5c1.8.7 3 2.6 3 5"/>' : slot === 'ta' ? '<path d="M8 7h8M8 11h8M8 15h5"/><rect x="4" y="3" width="16" height="18" rx="2"/>' : '<path d="M4 4h16v16H4z"/><path d="M4 9h16M9 4v16"/>';
  return `<div class="drop${u ? ' done' : ''}" data-slot="${slot}">
    <div class="dic"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ic}</svg></div>
    <div class="dtx"><b>${ttl}</b><small>${desc}</small>
    <span class="dst">${u ? `✓ ${esc(u.name)} — ${esc(u.info)} <i>${esc(u.at)}</i>` : 'لم يُرفع بعد — اسحب الملف هنا أو اضغط اختيار'}</span></div>
    <label class="btn ${u ? '' : 'pri'} sm" for="file_${slot}" role="button" tabindex="0">${u ? 'استبدال الملف' : 'اختيار الملف'}</label>
    <input type="file" class="slotfile vh" data-slot="${slot}" id="file_${slot}" accept="${accept}" tabindex="-1">
  </div>`;
}
function stamp() { const d = new Date(); return `${d.getDate()}/${d.getMonth() + 1} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
/* ===== المجمع (تعليم مستمر): ثلاث مدارس — كل ملف يحدّث مرحلته فقط ويُبقي بقية المراحل ===== */
const stgName = g => EDU_STAGES[gStage(g)].a;
function mPart(slot, file, gs, info, prev) { /* سجل الملفات المرفوعة لكل مرحلة */
  const u = prev || S.uploads[slot] || {}; let parts = (u.parts || []).filter(p => !(p.gs || []).some(g => gs.includes(g)) && p.name !== file.name);
  parts.push({ name: file.name, at: stamp(), gs: [...new Set(gs)].sort((a, b) => a - b), info }); return parts.sort((a, b) => Math.min(...a.gs.map(gi)) - Math.min(...b.gs.map(gi))); }
function mStages(gs) { return STG_ORDER.filter(st => stageG(st).some(g => gs.includes(g))).map(st => EDU_STAGES[st].a).join(' و'); }
function mStatMerge(st) {
  const ng = new Set(st.rows.map(r => +r.g)); if (!IS_ADULT || !S.stat || !S.stat.rows || !ng.size) return st;
  const keep = S.stat.rows.filter(r => !ng.has(+r.g)); if (!keep.length) return st;
  const rows = keep.concat(st.rows).sort((a, b) => gi(a.g) - gi(b.g) || (+a.sec || 0) - (+b.sec || 0));
  const tracks = (S.stat.tracks || []).filter(t => !ng.has(+t.g)).concat(st.tracks || []).sort((a, b) => gi(a.g) - gi(b.g));
  return Object.assign({}, S.stat, st, { rows, tracks, tot: rows.reduce((a, r) => a + (+r.tot || 0), 0), declared: null, merged: true }); }
function mParts(slot) {
  if (!IS_ADULT) return [];
  if (slot === 'tt') { const T = D().tt; if (!T) return []; const m = new Map(); T.teachers.forEach(t => { const k = t.pt || T.src; m.set(k, (m.get(k) || 0) + 1); }); return m.size > 1 ? [...m].map(([name, n]) => ({ name, info: `${n} معلماً` })) : []; }
  const P = ((S.uploads[slot] || {}).parts || []); if (slot === 'stat' && S.stat) return P.map(p => Object.assign({}, p, { live: S.stat.rows.filter(r => p.gs.includes(+r.g)).reduce((a, r) => a + (+r.tot || 0), 0) }));
  if (slot === 'noor') return P.map(p => Object.assign({}, p, { live: S.students.filter(x => p.gs.includes(+x.g)).length })); return P; }
function mPartsHtml(slot) {
  const P = mParts(slot), miss = slot === 'tt' ? [] : STG_ORDER.filter(st => !P.some(p => (p.gs || []).some(g => stageG(st).includes(g))));
  if (!P.length) return '';
  return `<div class="mparts"><span class="mpl">ملفات المجمع:</span>${P.map((p, i) => `<span class="mpart"><b>${p.gs ? esc(mStages(p.gs)) : '📅'}</b><small>${esc(p.name)} · ${p.live != null ? arN(p.live, 'طالب واحد', 'طالبان', 'طلاب', 'طالباً') : esc(p.info || '')}</small><button type="button" class="mpx" data-act="mPartDel" data-slot="${slot}" data-i="${i}" title="حذف بيانات هذا الملف فقط" aria-label="حذف ${esc(p.name)}">✕</button></span>`).join('')}${miss.length ? `<span class="mpmiss">لم تُرفع بعد: ${miss.map(st => EDU_STAGES[st].a).join('، ')} — ارفع ملفها وستُضاف دون أن يتأثر المرفوع</span>` : ''}</div>`; }
async function mPartDel(slot, i) {
  const p = mParts(slot)[i]; if (!p) return;
  if (!(await confirmBox(`حذف بيانات «${p.gs ? mStages(p.gs) : p.name}» (${p.name}) فقط؟ تبقى بقية المراحل كما هي.`))) return;
  if (slot === 'tt') { const T = D().tt; T.teachers = T.teachers.filter(t => (t.pt || T.src) !== p.name); T.src = [...new Set(T.teachers.map(t => t.pt).filter(Boolean))].join(' + '); S.uploads.tt.info = `${T.teachers.length} معلماً`; try { TTR.delete(T); } catch (e) { } }
  else { const u = S.uploads[slot]; u.parts = (u.parts || []).filter(x => x.name !== p.name || x.at !== p.at);
    if (slot === 'stat') { S.stat.rows = S.stat.rows.filter(r => !p.gs.includes(+r.g)); S.stat.tracks = (S.stat.tracks || []).filter(t => !p.gs.includes(+t.g)); S.stat.tot = S.stat.rows.reduce((a, r) => a + (+r.tot || 0), 0); S.stat.declared = null; if (!S.stat.rows.length) { S.stat = null; delete S.uploads.stat; } else u.info = `${S.stat.tot} طالباً`; }
    if (slot === 'noor') { S.students = S.students.filter(x => !p.gs.includes(+x.g)); S.distributed = false; S.students.forEach(x => { x.com = null; x.seat = null; }); if (!S.students.length) delete S.uploads.noor; else u.info = `${S.students.length} طالباً`; } }
  save(true); render(); toast('حُذفت بيانات الملف — بقية المراحل كما هي ✓'); }
async function processSlot(slot, file) {
  let msg = '', ok = true;
  try {
    if (slot === 'guide') slot = 'noor';
    if (slot === 'noor') {
      const r = await readExcelFile(file);
      if (r.type !== 'roster') throw new Error('لم أجد في الملف عمودي «الصف» و«الفصل». ارفع «ملف الإرشاد الطلابي» كما يُصدَّر من نور (أو كشف الطلاب من نور).');
      const unk = rosterUnknown(r.list); if (unk.length) { const m = await codeMapBox(unk.slice(0, 12)); if (m) { S.s.codeMap = Object.assign(S.s.codeMap || {}, m); } }
      const nG = new Set(r.list.map(z => gradeFromCode(z.gRaw)).filter(Boolean)), keepS = IS_ADULT ? S.students.filter(z => !nG.has(+z.g)) : [];
      const prevU = S.uploads.noor; const x = applyRoster(r.list, 'replace'); if (keepS.length) { S.students = keepS.concat(S.students).sort((a, b) => gi(a.g) - gi(b.g) || a.sec - b.sec); S.students.forEach(z => { z.com = null; z.seat = null; }); }
      if (!S.students.length) throw new Error('لم يُقرأ أي طالب: رموز الصفوف في الملف غير محددة. أعد الرفع وحدد الصف لكل رمز.');
      if (r.list.some(z => z.ph)) { const ng2 = r.list.map(z => ({ n: z.n, ph: z.ph || '', id: z.id || '' })), gk = z => z.id ? 'i' + z.id : 'n' + normName(z.n), ks = new Set(ng2.map(gk));
        S.guide = IS_ADULT && keepS.length ? S.guide.filter(z => !ks.has(gk(z))).concat(ng2) : ng2; S.gLink = {}; S.gIgn = []; S.uploads.guide = { name: file.name, at: stamp(), ts: Date.now(), info: `${S.guide.length} اسماً` }; } const t = stuTotals();
      if (S.guide.length) mergeGuide();
      S.uploads.noor = { name: file.name, at: stamp(), ts: Date.now(), info: `${S.students.length} طالباً` }; S.s.cntPin = false;
      if (IS_ADULT) { S.uploads.noor.parts = mPart('noor', file, [...nG], `${r.list.length} طالباً`, keepS.length ? prevU : null); if (keepS.length) S.uploads.noor.info = `${S.students.length} طالباً — ${S.uploads.noor.parts.length} ملفات`; }
      msg = `${IS_ADULT && keepS.length ? `حُدّثت المرحلة (${mStages([...nG])}) وبقيت بقية المراحل كما هي — ` : ''}تم رفع ملف الطلاب: ${S.students.length} طالباً${S.guide.length ? ` · 📱 ${S.students.filter(s => s.ph || s.ph2).length} بجوال` : ''} — ${G.filter(g => t[g]).map(g => `${GSHORT[g]} ${t[g]}`).join('، ')}${x.skipped.length ? ` (تم تجاهل ${x.skipped.length} سطراً بلا صف أو فصل واضح)` : ''}. الخطوة التالية: صفحة «اللجان والأعداد».${x.rec ? rosterMsg(x.rec) : ''}`;
    } else if (slot === 'guide') {
      const r = await readExcelFile(file);
      if (!r.list.length) throw new Error('لم يُعثر على أسماء وأرقام جوالات في الملف');
      S.guide = r.list.map(x => ({ n: x.n, ph: x.ph || '', id: x.id || '' }));
      /* ملف الإرشاد من نور فيه الصف والفصل أيضاً: إن لم يُرفع ملف نور بعد يُبنى منه كشف الطلاب تلقائياً */
      let asRoster = 0; if (r.type === 'roster' && !S.students.length) { const unk = rosterUnknown(r.list); if (unk.length) { const mm = await codeMapBox(unk.slice(0, 12)); if (mm) S.s.codeMap = Object.assign(S.s.codeMap || {}, mm); } applyRoster(r.list, 'replace'); asRoster = S.students.length; if (asRoster) S.uploads.noor = { name: file.name, at: stamp(), info: `${asRoster} طالباً` }; }
      const m = mergeGuide();
      S.uploads.guide = { name: file.name, at: stamp(), ts: Date.now(), info: `${S.guide.length} اسماً` };
      msg = `تم رفع ملف الإرشاد: ${S.guide.length} اسماً${asRoster ? ` — وفيه الصف والفصل، فبُني منه كشف الطلاب أيضاً: ${asRoster} طالباً` : S.students.length ? ` — طوبق ${m.matched} مع ملف نور` : ' — ارفع ملف نور لمطابقة الأسماء بالصف والشعبة'}.`;
    } else if (slot === 'com') {
      const list = await readComFile(file);
      msg = applyComList(list);
      S.uploads.com = { name: file.name, at: stamp(), info: `${list.length} لجنة` };
    } else if (slot === 'gs') {
      const f = await readStatementFile(file);
      S.s.gs = Object.assign({}, S.s.gs, { file: f, src: 'file', include: true });
      S.uploads.gs = { name: file.name, at: stamp(), info: f.kind === 'img' ? `${f.imgs.length} صفحة` : 'جدول' };
      msg = `تم رفع بيان توزيع الدرجات الجديد (${file.name}) وأصبح هو المستخدم في خطابات التكليف. يمكنك العودة للبيان المعتمد من خانة «المصدر».`;
    } else if (slot === 'tt' || slot === 'ttn') {
      const nxt = slot === 'ttn';
      const list = await readTimetable(file);
      const tot = list.reduce((a, x) => a + Object.keys(x.c).length, 0);
      if (list.length < 3 || tot < 10) throw new Error('لم أتمكن من قراءة الجدول. تأكد أن الملف هو «الجدول العام للمعلمين» (صف لكل معلم، وأعمدة الأيام والحصص).');
      const exp = ttExpand(list), shortLeft = list.filter(x => !x.short && x.n.split(' ').length < 3).length;
      const smp = list.slice(0, 3).map(x => `${x.n}: ${Object.keys(x.c).length} حصة`).join('، ');
      if (!(await choiceBox(`قُرئ ${nxt ? 'جدول الفصل القادم' : 'الجدول'}: ${list.length} معلماً و${tot} حصة أسبوعياً (مثل: ${smp}).${exp ? ` استُكمل ${exp} اسماً مختصراً بالاسم الكامل من قائمة المعلمين.` : ''}${shortLeft && !S.teachers.length ? ' الأسماء في الجدول مختصرة — ارفع قائمة المعلمين لتُستكمل تلقائياً.' : ''} ${nxt ? 'حفظه جدولاً للفصل القادم دون التأثير على الجدول الحالي؟' : 'اعتماده جدولاً مدرسياً؟'}`, nxt ? 'حفظ للفصل القادم' : 'اعتماد الجدول', 'إلغاء'))) { toast('أُلغي الرفع'); return; }
      if (nxt) { D().ttNext = { teachers: list, src: file.name, at: stamp() }; msg = `حُفظ جدول الفصل القادم (${list.length} معلماً). الجدول الحالي والانتظار لم يتأثرا — اعتمده بضغطة عند بداية الفصل.`; }
      else {
        if (D().tt) D().ttPrev = D().tt;
        let addTT = false; if (IS_ADULT && D().tt && D().tt.teachers.length) addTT = await choiceBox(`في المجمع جدول مرفوع سابقاً (${D().tt.teachers.length} معلماً). هل هذا جدول مدرسة أخرى في المجمع؟`, 'إضافة إلى الجدول الحالي', 'استبداله بالكامل');
        if (addTT) { const old = D().tt.teachers.filter(t => (t.pt || D().tt.src) !== file.name).map(t => Object.assign({}, t, { pt: t.pt || D().tt.src, c: Object.assign({}, t.c) }));
          list.forEach(t => { t.pt = file.name; const o = old.find(x => normName(x.n) === normName(t.n)); if (o) Object.keys(t.c).forEach(k => { if (!o.c[k]) o.c[k] = t.c[k]; }); else old.push(t); });
          D().tt = { teachers: old, src: [...new Set(old.map(t => t.pt).filter(Boolean))].join(' + '), at: stamp() }; }
        else { if (IS_ADULT) list.forEach(t => t.pt = file.name); D().tt = { teachers: list, src: file.name, at: stamp() }; }
        S.uploads.tt = { name: file.name, at: stamp(), info: `${D().tt.teachers.length} معلماً${addTT ? ` · ${new Set(D().tt.teachers.map(t => t.pt)).size} جداول` : ''}` };
        const na = taAuto();
        msg = `اعتُمد الجدول المدرسي العام: ${list.length} معلماً و${tot} حصة. تظهر الآن الحصص والمتاحون في «الانتظار والمناوبة».${na ? ` وعُبّئ الإسناد تلقائياً من الجدول: ${na} سطراً (مادة/معلم/عدد الحصص) — وتظهر الأسماء في إقرار إنهاء المنهج والتكليفات وبقية النماذج.` : ''}`;
      }
    } else if (slot === 'cal') {
      msg = await calUpload(file);
    } else if (slot === 'bell') {
      msg = await bellUpload(file);
    } else if (slot === 'stat') {
      let st = await readStatFile(file); if (!st.rows.length) throw new Error('لم أجد في الملف أعداد الطلاب حسب الصف والفصل. تأكد أنه تقرير «إحصائيات عامة عن المدرسة» من نور.');
      const sg = [...new Set(st.rows.map(r => +r.g))], one = st.tot, mg = mStatMerge(st), prevU = mg.merged ? S.uploads.stat : null; S.stat = mg; S.s.cntPin = false; S.uploads.stat = { name: file.name, at: stamp(), ts: Date.now(), info: `${mg.tot} طالباً${st.rdate ? ` · تقرير نور بتاريخ ${st.rdate}هـ` : ''}` }; FC_OPEN.stat = true;
      if (IS_ADULT) S.uploads.stat.parts = mPart('stat', file, sg, `${one} طالباً`, prevU || {}); const st0 = st; st = mg;
      const gs = statGs(); msg = `${IS_ADULT && st.merged ? `حُدّثت إحصائية ${mStages(sg)} (${one} طالباً) مع إبقاء بقية المراحل — ` : ''}تم رفع إحصائية الطلاب: ${st.tot} طالباً في ${st.rows.length} فصلاً — ${gs.map(g => `${GSHORT[g]} ${statSum(g).tot}`).join('، ')}${st.declared && st.declared !== st.tot ? ` (تنبيه: المجموع المكتوب في التقرير ${st.declared})` : ' ✓ يطابق المجموع الكلي في التقرير'}. اختر ما تريد طباعته من البطاقة.`;
    } else if (slot === 'tch') {
      const found = await readTeacherFile(file);
      if (!found.length) throw new Error('لم يُعثر على أسماء معلمين في الملف. اجعل الأسماء في عمود عنوانه «اسم المعلم» أو اسماً في كل سطر، أو نزّل القالب واملأه.');
      const r = await teacherReview(found, file.name);
      if (!r) { toast('أُلغي الرفع'); return; }
      const before = S.teachers.length;
      if (r.mode === 'replace') { S.teachers = arSort(r.names); obsPermMerge(); }
      else {
        r.names.forEach(n => {
          const i = S.teachers.findIndex(x => normName(x) === normName(n) || personKey(x) === personKey(n));
          if (i < 0) S.teachers.push(n); else if (normName(n).split(' ').length > normName(S.teachers[i]).split(' ').length) S.teachers[i] = n; /* يُستكمل الاسم الأقصر بالأطول */
        });
        S.teachers = arSort(S.teachers);
      }
      S.uploads.tch = { name: file.name, at: stamp(), info: `${S.teachers.length} معلماً` };
      try { const raw = await staffRead(file); S.tSpec = S.tSpec || {}; S.tIdH = S.tIdH || {}; raw.forEach(x => { if (x.spec && !SPEC_NO.test(x.spec.trim())) S.tSpec[normName(x.n)] = x.spec; if (x.id) S.tIdH[normName(x.n)] = hashStr(x.id); }); } catch (e) { }
      { const T = D().tt; if (T && T.teachers && ttExpand(T.teachers)) { TTR.delete(T); taAuto(); } const N = D().ttNext; if (N && N.teachers) ttExpand(N.teachers); }
      msg = r.mode === 'replace' ? `اعتُمدت قائمة المعلمين الجديدة: ${S.teachers.length} معلماً (كانت ${before}). القائمة مرتبة هجائياً وتظهر في توزيع الملاحظين وكشوف التوقيع.` : `أُضيف ${S.teachers.length - before} معلماً جديداً — المجموع ${S.teachers.length}.`;
    } else if (slot === 'ta') {
      let list = []; try { list = await readAssignFile(file); } catch (e) { list = []; }
      if (!list.length) { /* ليس كشف إسناد تقليدياً: نجرّب قراءته كبيان معلمين (الاسم/التخصص/المرحلة) ونبني منه الإسناد بذكاء */
        const r = await staffAssign(file); if (!r) throw new Error('لم أتعرف على محتوى الملف. يُقبل: كشف إسناد (المعلم/المادة/الشعبة) أو بيان معلمين (الاسم والتخصص) أو الجدول المدرسي.');
        S.uploads.ta = { name: file.name, at: stamp(), info: r.info }; msg = r.msg; list = null; }
      if (list) {
      if (IS_ADULT && S.ta.length) { const ng = new Set(list.map(x => +x.g)); const keep = S.ta.filter(x => !ng.has(+x.g)); if (keep.length) list = keep.concat(list); }
      S.ta = list; const b = buildStFromTa();
      const tc = new Set(list.map(x => x.t)).size;
      S.uploads.ta = { name: file.name, at: stamp(), info: `${list.length} إسناداً لـ ${tc} معلماً` };
      msg = `تم رفع الإسناد: ${list.length} سطراً لـ ${tc} معلماً. رُبطت ${b.total - b.miss.length} من ${b.total} مادة في الجدول بمعلميها${b.miss.length ? `؛ لم يُعثر على معلم لـ: ${b.miss.join('، ')} — اختره يدوياً من الجدول أدناه` : ''}.`;
      }
    }
  } catch (e) { ok = false; msg = `${file.name}: ${e.message || e}`; }
  if (ok && ['stat', 'noor', 'guide'].includes(slot)) { exForce(true); if (SYNC_CODE) msg += ' — اعتُمد وسيُنشر لكل الأجهزة.'; }
  save(true); render(); if (ok && exForce() && SYNC_CODE) setTimeout(() => { try { syncNow(); } catch (e) { } }, 300);
  const box = $('#upMsg_' + slot) || $('#upMsg'); if (box) box.innerHTML = `<p class="upnote ${ok ? 'ok' : 'bad'}">${ok ? `<b>[${schName()}]</b> ` : ''}${esc(msg)}</p>`;
  toast(ok ? 'تم الرفع بنجاح' : 'تعذر رفع الملف', !ok);
}
async function pickSlot(slot, files) {
  if (!files || !files.length) return;
  if (!(await unlock('رفع ' + SLOT_NAMES[slot]))) return;
  processSlot(slot, files[0]);
}
document.addEventListener('dragover', e => { const d = e.target.closest && (e.target.closest('.drop') || (e.target.closest('.fcard') && e.target.closest('.fcard').querySelector('.drop'))); if (d) { e.preventDefault(); d.classList.add('over'); } });
document.addEventListener('dragleave', e => { const d = e.target.closest && e.target.closest('.drop'); if (d && !d.contains(e.relatedTarget)) d.classList.remove('over'); });
document.addEventListener('drop', e => { const d = e.target.closest && (e.target.closest('.drop') || (e.target.closest('.fcard') && e.target.closest('.fcard').querySelector('.drop'))); if (d) { e.preventDefault(); d.classList.remove('over'); pickSlot(d.dataset.slot, e.dataTransfer.files); } });
function renderStuTable() {
  const box = $('#stuTable'); if (!box) return;
  const l = filteredStudents();
  $('#stuCount').textContent = `${l.length} طالباً`;
  const cols = STU_COLS.filter(c => SF.cols.includes(c[0]));
  box.innerHTML = `<table class="et sm"><tr>${cols.map(c => `<th>${c[1]}</th>`).join('')}</tr>${l.slice(0, 300).map((x, i) => `<tr>${cols.map(c => `<td>${stuVal(x, c[0], i)}</td>`).join('')}</tr>`).join('')}</table>${l.length > 300 ? `<p class="hint">يعرض أول 300 فقط هنا؛ الطباعة والتصدير تشمل الجميع (${l.length}).</p>` : ''}`;
}
function stuVal(x, k, i) {
  switch (k) {
    case 'i': return i + 1; case 'n': return `<button type="button" class="stun${exOut(x) || x.vi ? ' on' : ''}" data-act="stuAct" data-k="${esc(sKey(x))}">${esc(x.n)}${x.vi ? ' <small>👁</small>' : x.ys ? ' <small>🌱</small>' : ''}${exScope(x) === 'full' ? ' <small>· خارج اللجان</small>' : exScope(x) === 'part' ? ' <small>· خارج لجنته في مواد</small>' : ''}</button>`; case 'id': return esc(x.id); case 'g': return GSHORT[x.g] || '—'; case 'ph2': return `<span dir="ltr">${fmtPhone(x.ph2)}</span>`;
    case 'sec': return x.sec || '—'; case 'ph': return `<span dir="ltr">${fmtPhone(x.ph)}</span>`; case 'seat': return x.seat || ''; case 'com': return x.com || '';
    default: return '';
  }
}

/* ----- المعلمون والمواد ----- */
let OBS_SEL = '0_0';
function obsList(key) { const v = S.obs[key]; if (Array.isArray(v)) return v; return v ? [v] : []; }
/* مرونة كشف الملاحظين: تعديل المقر والقاعة وأعداد الطلاب لكل لجنة من نفس الصف */
let OBS_STU_OPEN = null;
function obsPlaceCell(c, i) {
  const P = typeof placesList === 'function' ? placesList().filter(p => (p.n || '').trim()) : [];
  const auto = c.bld ? (() => { const b = c.bld; delete c.bld; const r = bldOf(c); c.bld = b; return r; })() : (typeof bldOf === 'function' ? bldOf(c) : '');
  return `<div class="opl"><select class="in cbld${c.bld ? ' on' : ''}" data-cbld="${i}" title="مقر اللجنة"><option value="">${esc(auto || 'المقر')}</option>${P.filter(p => p.n !== auto || c.bld).map(p => `<option${c.bld === p.n ? ' selected' : ''}>${esc(p.n)}</option>`).join('')}</select>${inp(`com.${i}.fl`, c.fl, { ph: 'الدور', style: 'width:7rem' })}${inp(`com.${i}.rm`, c.rm, { ph: 'القاعة', style: 'width:5.5rem' })}</div>`;
}
function obsStuCell(c, i) {
  const gs = GA(), open = OBS_STU_OPEN === String(c.no);
  return `<details class="ostu" data-ostu="${esc(c.no)}"${open ? ' open' : ''}><summary title="اضغط لتعديل أعداد الطلاب"${+c.cap && comSum(c) > +c.cap ? ' class="over" title="أكثر من سعة اللجنة"' : ''}><b data-sum="${i}">${comSum(c)}</b> <span>✎</span></summary><div class="ostg">${gs.map(g => `<label style="--gc:${GCOL[g]}"><span>${GSHORT[g]}</span>${inp(`com.${i}.c.${g}`, c.c[g], { num: 1, type: 'number', style: 'width:4rem' })}</label>`).join('')}<small>السعة ${inp(`com.${i}.cap`, c.cap, { num: 1, type: 'number', style: 'width:4rem' })}</small></div></details>`;
}
document.addEventListener('toggle', e => { const d = e.target; if (d && d.matches && d.matches('details.ostu')) { if (d.open) OBS_STU_OPEN = d.dataset.ostu; else if (OBS_STU_OPEN === d.dataset.ostu) OBS_STU_OPEN = null; } }, true);
function obsNeed(no) { return Math.max(1, +(S.obsN[no] || S.s.obsDef || 1)); }
let SWAP = null;
function hSelect(i, v) {
  v = String(v || ''); const opts = Array.from({ length: 23 }, (_, k) => String(k + 2)); if (v && !opts.includes(v)) opts.unshift(v);
  return `<select class="in hsel" data-k="ta.${i}.h" id="f_ta_${i}_h" title="عدد الحصص"><option value="">—</option>${opts.map(o => `<option value="${o}"${o === v ? ' selected' : ''}>${o}</option>`).join('')}</select>`;
}
function secsOf(g) {
  const st = [...new Set(S.students.filter(x => x.g === +g).map(x => x.sec))].sort((a, b) => a - b);
  if (st.length) return st;
  const off = +S.s.secOff[g] || 0; return Array.from({ length: 8 }, (_, i) => off + i + 1);
}
function openSecPicker(btn) {
  closeSecPicker();
  const i = +btn.dataset.i, g = +btn.dataset.g, cur = new Set((S.ta[i].sec || '').split('-').filter(Boolean).map(Number));
  const pop = document.createElement('div'); pop.className = 'secpop'; pop.id = 'secPop';
  pop.innerHTML = `<div class="secgrid">${secsOf(g).map(n => `<label class="secb${cur.has(n) ? ' on' : ''}"><input type="checkbox" value="${n}" ${cur.has(n) ? 'checked' : ''}>${n}</label>`).join('')}</div>
    <div class="acts"><button type="button" class="btn sm" data-sp="all">الكل</button><button type="button" class="btn sm ghost" data-sp="none">مسح</button><span class="sp1"></span><button type="button" class="btn sm pri" data-sp="ok">تم</button></div>`;
  document.body.appendChild(pop);
  const r = btn.getBoundingClientRect(); pop.style.top = (window.scrollY + r.bottom + 4) + 'px';
  pop.style.left = Math.max(8, Math.min(window.scrollX + r.right - pop.offsetWidth, document.documentElement.clientWidth - pop.offsetWidth - 8)) + 'px';
  const apply = () => { const v = $$('input', pop).filter(c => c.checked).map(c => +c.value).sort((a, b) => a - b).join('-'); S.ta[i].sec = v; save(); btn.innerHTML = secChips(v); $$('.secb', pop).forEach(l => l.classList.toggle('on', l.firstElementChild.checked)); };
  pop.addEventListener('change', apply);
  pop.addEventListener('click', e => { const a = e.target.closest('[data-sp]'); if (!a) return; if (a.dataset.sp === 'ok') return closeSecPicker(true); $$('input', pop).forEach(c => c.checked = a.dataset.sp === 'all'); apply(); });
  pop._i = i;
}
function closeSecPicker(rerender) { const p = $('#secPop'); if (p) { p.remove(); if (rerender) render(); } }
document.addEventListener('mousedown', e => { const p = $('#secPop'); if (p && !p.contains(e.target) && !e.target.closest('.secpick')) closeSecPicker(true); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSecPicker(true); });
function vStaff() {
  const ses = sessions(); if (!ses.find(x => x.key === OBS_SEL) && ses[0]) OBS_SEL = ses[0].key;
  const se = ses.find(x => x.key === OBS_SEL);
  const tcount = new Set(S.ta.map(x => x.t)).size;
  const gsx = S.s.gs || {};
  // أحمال الملاحظة
  const load = {}; Object.keys(S.obs).forEach(k => obsList(k).forEach(n => { if (n) load[n] = (load[n] || 0) + 1; }));
  let obsHtml = '<p class="hint">أضف أيام الجدول أولاً.</p>';
  if (se) {
    const busy = new Set(sessionSubjects(se).flatMap(x => teachersOfSubject(x.sub, x.g).concat(teacherOf(x.sub, x.g))).filter(Boolean).map(normName)); if (typeof exSet === 'function') exSet(se.key).forEach(n => busy.add(n));
    const cnt = {}; S.com.map(c => c.no).concat(['R']).forEach(no => obsList(`${se.key}_${no}`).forEach(n => { if (n) cnt[normName(n)] = (cnt[normName(n)] || 0) + 1; }));
    obsHtml = `<div class="tw"><table class="et obs"><tr><th>اللجنة</th><th>المقر</th><th>الطلاب</th><th title="عدد الملاحظين المطلوب">العدد المطلوب</th><th>الملاحظون</th></tr>${comsFor(se.per).map(c => {
      const key = `${se.key}_${c.no}`, list = obsList(key);
      const ci = S.com.indexOf(c);
      return `<tr><td><b>${c.no}</b></td><td class="tnames">${obsPlaceCell(c, ci)}</td><td>${obsStuCell(c, ci)}</td>
      <td><input class="in" type="number" min="1" max="5" data-k="obsN.${c.no}" data-num="1" value="${obsNeed(c.no)}" style="width:4rem" id="on_${c.no}"></td>
      <td><div class="obsl">${obsSlots(se, c, key, list, busy, cnt, load)}</div></td></tr>${typeof OBS_T !== 'undefined' && OBS_T && OBS_T.key === key ? obsPickRow(key, busy, cnt, load) : ''}`; }).join('')}</table></div>
      ${typeof obsResBlock === 'function' ? obsResBlock(se, busy, cnt, load) : ''}
      ${typeof obsExBlock === 'function' ? obsExBlock(se) : ''}${typeof obsLogBlock === 'function' ? obsLogBlock(se) : ''}
      ${SWAP ? `<p class="upnote ok">اخترت «${esc(obsList(SWAP.key)[SWAP.i] || '')}» للتبديل — اضغط ⇅ عند الملاحظ الآخر لإتمام التبديل، أو <button class="btn sm ghost" data-act="obsSwapCancel" type="button">إلغاء</button></p>` : ''}
      <details><summary>أحمال الملاحظة لكل معلم (جميع الفترات)</summary><div class="loadl">${Object.entries(load).sort((a, b) => b[1] - a[1]).map(([n, v]) => `<span>${esc(n)} <b>${v}</b></span>`).join('') || '<span class="hint">لا يوجد توزيع بعد</span>'}</div></details>`;
  }
  const taByG = g => S.ta.map((x, i) => [x, i]).filter(([x]) => +x.g === g);
  return `${teacherDatalist()}${G.map(g => `<datalist id="curr${g}">${currList(g).map(v => `<option value="${esc(v)}"></option>`).join('')}</datalist>`).join('')}


  <section class="card">
    <h2>إقرار إنهاء المنهج</h2>
    <p class="hint">يوقّع كل معلم على إنهاء مقرره قبل الاختبارات. يُبنى من الإسناد تلقائياً — اختر الصف ثم اطبع.</p>
    ${qbar('complete', 'إقرار إنهاء المقرر الدراسي:')}
    ${taInline('complete')}
  </section>
  <section class="card">
    <h2>المكلفون بوضع الأسئلة</h2>
    ${qbar('stList', 'كشف المعلمين المكلفين:')}
    ${qbar('assign', 'خطابات التكليف:')}
    ${qbar('receipt', 'بيان استلام الأسئلة:')}
    ${stDefaultsBar()}
    ${stFilterNote()}<div class="stcards">${S.st.map((x, i) => stFilt(x.g) ? stRow(x, i) : '').join('') || '<p class="emptyp">لا توجد مواد بعد — اضغط «إضافة مواد الجدول الناقصة».</p>'}</div>
    <div class="acts"><button class="btn sm" data-act="addSt" type="button">إضافة مادة</button><button class="btn sm ghost" data-act="stFromSchedule" type="button">إضافة مواد الجدول الناقصة</button></div>
  </section>
  <section class="card">
    <h2>بيان توزيع الدرجات</h2>
    ${qbar('gradeStmt', 'بيان توزيع الدرجات:')}
    <p class="hint">يُرفق مع خطابات تكليف وضع الأسئلة حسب اختيارك. إذا صدر بيان جديد فارفعه بصيغة Word أو PDF أو صورة، وسيُستخدم بدلاً من البيان المعتمد.</p>
    <div class="acts wrap">
      <label class="ck"><input type="checkbox" data-k="s.gs.include" ${gsx.include ? 'checked' : ''}> إرفاق البيان مع تكليف وضع الأسئلة (افتراضياً يُطبع مستقلاً)</label>
      <label class="inl">موضعه <select class="in" data-k="s.gs.place" id="gs_place"><option value="page"${gsx.place !== 'inside' ? ' selected' : ''}>صفحة مستقلة بعد كل تكليف</option><option value="inside"${gsx.place === 'inside' ? ' selected' : ''}>داخل خطاب التكليف</option></select></label>
      <label class="inl">المصدر <select class="in" data-k="s.gs.src" id="gs_src"><option value="builtin"${gsx.src !== 'file' ? ' selected' : ''}>البيان المعتمد (المسارات)</option><option value="file"${gsx.src === 'file' ? ' selected' : ''}${gsx.file ? '' : ' disabled'}>الملف المرفوع${gsx.file ? ': ' + esc(gsx.file.name) : ''}</option></select></label>
    </div>
    <div class="drops one">${dropZone('gs', 'رفع بيان توزيع درجات جديد', 'Word (‎.docx/.doc) أو PDF أو صورة — يحل محل البيان المعتمد عند اختياره', '.docx,.doc,.pdf,.png,.jpg,.jpeg')}</div>
    <details><summary>معاينة البيان الحالي</summary><div class="gsprev page-lite">${gsContent(false)}</div></details>
  </section>
  <section class="card">
    <h2>توزيع الملاحظين على اللجان</h2>
    ${se ? qbar('obsNames', 'أسماء الملاحظين على اللجان (الفترة المختارة):', '', { ses: OBS_SEL }) : ''}
    ${qbar('obsNames', 'أسماء الملاحظين على اللجان (كل الفترات):')}
    <details class="setadv"><summary>بيان استلام أوراق الإجابات من الملاحظين</summary>${qbar('obsTable', 'كل الفترات:')}${se ? qbar('obsTable', 'الفترة المختارة:', '', { ses: OBS_SEL }) : ''}</details>
    ${typeof comCountCtl === 'function' ? comCountCtl() : ''}
    ${typeof bldCtl === 'function' ? bldCtl() : ''}
    <label class="inl">ترتيب اللجان في الكشوف <select class="in" data-k="s.obsOrd" id="f_obsOrd"><option value="place"${(S.s.obsOrd || 'place') === 'place' ? ' selected' : ''}>المبنى أولاً ثم الصالة الرياضية والمرافق</option><option value="num"${S.s.obsOrd === 'num' ? ' selected' : ''}>حسب رقم اللجنة</option></select></label>
    <div class="acts wrap">
      <label class="inl">الفترة <select class="in" id="obsSel">${ses.map(x => `<option value="${x.key}"${x.key === OBS_SEL ? ' selected' : ''}>${dayName(x.day)} ${dateShort(x.day)} – ${esc(x.per.n)}</option>`).join('')}</select></label>
      <label class="inl">عدد الملاحظين الافتراضي لكل لجنة <input class="in" type="number" min="1" max="5" data-k="s.obsDef" data-num="1" value="${S.s.obsDef || 1}" style="width:4rem" id="f_obsDef"></label>
      <button class="btn sm pri" data-act="autoObs" type="button">توزيع تلقائي عادل لجميع الفترات</button>
      <button class="btn sm ghost" data-act="clearObs" type="button">مسح التوزيع</button>
    </div>
    <details class="setadv"><summary>👥 الملاحظون الدائمون (${(S.s.obsPerm || []).length})</summary>
      <p class="hint">يبقون ضمن الملاحظين دائماً، حتى لو رفعت ملف معلمين جديداً. وفي الكشوف يُكتب الاسم الثلاثي فقط.</p>
      <div class="acts wrap">${(S.s.obsPerm || []).map((x, i) => `<span class="chip">${esc(x)} <button type="button" class="btn sm ghost" data-act="obsPermDel" data-i="${i}" title="إزالة">✕</button></span>`).join('')}</div>
      <div class="acts wrap"><input class="in" id="obsPermIn" placeholder="اسم المعلم الرباعي أو الثلاثي" style="min-width:14rem"><button class="btn sm pri" type="button" data-act="obsPermAdd">＋ إضافة</button></div>
    </details>
    <p class="hint">المس خانة «＋ الملاحظ» أو اسم أي ملاحظ فتظهر تحت اللجنة أسماء المتاحين في هذه الفترة (الأقل ملاحظةً بنجمة)، والمس الاسم فيُوضع وينتقل التحديد تلقائياً للخانة التالية. للتبديل اضغط ⇅ عند ملاحظ ثم ⇅ عند ملاحظ آخر. الإطار الأحمر يعني اسماً مكرراً في نفس الفترة، والبرتقالي معلم مادة تُختبر في نفس الفترة.</p>
    ${obsHtml}
  </section>

  <section class="card">
    <h2>القوائم الخاصة (الانتساب، ذوو الإعاقة البصرية، وغيرها)</h2>
    <p class="hint">يُطبع لكل قائمة كشف يومي بمواد الطالب من الجدول، بعمود «الدرجة» أو «التوقيع».</p>
    ${S.special.map((sl, li) => `<div class="sub">
      <div class="acts wrap"><label class="inl">العنوان ${inp(`special.${li}.title`, sl.title, { style: 'width:18rem' })}</label>
      <label class="inl">العمود الأخير <select class="in" data-k="special.${li}.kind" id="sp_k_${li}"><option value="grade"${sl.kind === 'grade' ? ' selected' : ''}>الدرجة</option><option value="sign"${sl.kind === 'sign' ? ' selected' : ''}>التوقيع</option></select></label>
      <button class="btn sm danger" data-act="delSpecial" data-i="${li}" type="button">حذف القائمة</button></div>
      ${qbar('specialRoll', 'بيان الأسماء واللجان:', '', { li })}${qbar('special', 'الكشف اليومي بالمواد:', '', { li })}
      <div class="spadd"><input class="in" type="search" placeholder="🔎 اكتب اسم الطالب لإضافته بلمسة…" oninput="spSearch(this, ${li})"><div class="spres"></div></div>
      <div class="tw"><table class="et"><tr><th>اسم الطالب</th><th>الصف</th><th>الشعبة</th><th>اللجنة</th><th>الجلوس</th><th></th></tr>
      ${sl.rows.map((r, ri) => `<tr><td>${inp(`special.${li}.rows.${ri}.n`, r.n, { list: 'stulist' })}</td><td><select class="in" data-k="special.${li}.rows.${ri}.g" data-num="1" id="sp_${li}_${ri}">${G.map(g => `<option value="${g}"${+r.g === g ? ' selected' : ''}>${GSHORT[g]}</option>`).join('')}</select></td>${(st => `<td>${st ? st.sec : ''}</td><td>${st && st.com != null ? st.com : '—'}</td><td>${st && st.seat != null ? st.seat : '—'}</td>`)(spStu(r))}<td><button class="x" data-act="delSpRow" data-i="${li}" data-j="${ri}" type="button" title="حذف">×</button></td></tr>`).join('')}
      </table></div><div class="acts wrap"><button class="btn sm" data-act="addSpRow" data-i="${li}" type="button">إضافة يدوية</button>${sl.rows.length > 1 ? `<button class="btn sm" data-act="sortSp" data-i="${li}" type="button">ترتيب حسب الصف والشعبة</button>` : ''}<small class="mut">${sl.rows.filter(r => r.n).length} طالب</small></div></div>`).join('')}
    <button class="btn sm pri" data-act="addSpecial" type="button">إضافة قائمة جديدة</button>
    <datalist id="stulist">${S.students.slice(0, 1500).map(x => `<option value="${esc(x.n)}"></option>`).join('')}</datalist>
  </section>`;
}
function setChooser() {
  let chosen = false; try { chosen = !!localStorage.getItem(LS_KEY + '-taset'); } catch (e) { }
  return `<section class="card sets" id="setsCard">
    <h2>أي إسناد تعمل عليه؟</h2>
    <p class="hint">ثلاثة حفظ مستقلة تماماً، لا يتداخل أحدها مع الآخر، وكلها محفوظة على السحابة. اختر الحفظ الذي تعمل عليه على هذا الجهاز؛ <b>الاختبارات والتكليفات والملاحظة تُبنى على الحفظ النشط</b>. يمكنك تعديل الاسم والوصف بالضغط عليهما.</p>
    <div class="setnow" style="--sc2:${SET_DEF[ACTIVE].c}"><span class="setic">${SET_DEF[ACTIVE].ic}</span><div><small>تعمل الآن على</small><b>${esc(setMeta(ACTIVE).n)} — الفصل الدراسي ${esc(setMeta(ACTIVE).sem)} ${esc(setMeta(ACTIVE).y)}</b><span>كشوف الإسناد ونصاب المعلمين تُطبع بهذا الفصل، وقائمة المواد تُقترح من خطته. بقية النظام (الاختبارات والانتظار والمناوبة) يبقى على الفصل ${esc(S.s.sem)}.</span></div></div>
    ${chosen ? '' : `<p class="setcall">هذه أول مرة على هذا الجهاز — اختر الحفظ الذي ستعمل عليه: فهد يعمل على «حفظ فهد»، والوكيل على «حفظ الوكيل». <button class="btn sm" data-act="setUse" data-v="${ACTIVE}" type="button">متابعة على «${esc(setMeta(ACTIVE).n)}»</button></p>`}
    <div class="setgrid">${TA_SETS.map(id => { const d = secData(id), m = setMeta(id), on = id === ACTIVE, sy = SYNC[id], tc = new Set((d.ta || []).map(x => normName(x.t))).size;
      return `<article class="setc${on ? ' on' : ''}" style="--sc2:${SET_DEF[id].c}">
        <div class="seth"><span class="setic">${SET_DEF[id].ic}</span><div><input class="setn" data-setmeta="${id}" data-f="n" value="${esc(m.n)}" aria-label="اسم الحفظ" maxlength="30"><input class="setd" data-setmeta="${id}" data-f="d" value="${esc(m.d)}" placeholder="وصف، مثل: إسناد الفصل الثاني 1447" aria-label="وصف الحفظ" maxlength="60"></div></div>
        <div class="semchips" role="group" aria-label="الفصل الدراسي لهذا الحفظ">${['الأول', 'الثاني'].map(s => `<button type="button" class="${m.sem === s ? 'on' : ''}" data-act="setSem" data-v="${id}" data-s="${s}">الفصل ${s}</button>`).join('')}<input class="in sy" data-setmeta="${id}" data-f="y" value="${esc(m.y)}" aria-label="العام الدراسي" maxlength="12"></div>
        <div class="setst"><b>${(d.ta || []).length}</b> سطراً · <b>${tc}</b> معلماً في الإسناد · ${(d.teachers || []).length} في القائمة</div>
        <small>${sy && sy.at ? 'آخر حفظ على السحابة: ' + esc(fmtAt(sy.at)) : SYNC_CODE ? 'بانتظار أول حفظ' : 'محفوظ على هذا الجهاز فقط — فعّل المزامنة'}</small>
        ${on ? '<span class="setbadge">✓ تعمل عليه الآن</span>' : (ROLE === 'agent' && id === 'ta') ? `<button class="btn" data-act="setView" data-v="${id}" type="button">عرض كشف الإسناد (اطلاع فقط)</button>` : `<button class="btn pri" data-act="setUse" data-v="${id}" type="button">العمل على هذا الحفظ</button><button class="btn sm ghost" data-act="setView" data-v="${id}" type="button">عرض الكشف</button>`}
        <details class="setmore"><summary>نسخ المحتوى…</summary>${TA_SETS.filter(o => o !== id && !(ROLE === 'agent' && o === 'ta')).map(o => `<button class="btn sm ghost" data-act="setCopy" data-from="${id}" data-to="${o}" type="button">نسخه إلى «${esc(setMeta(o).n)}»</button>`).join('')}</details>
      </article>`; }).join('')}</div>
  </section>`;
}
let TAF = { g: null, q: '', need: false };
function taFilter() { const q = normName(TAF.q); let n = 0, all = 0; $$('tr.tar').forEach(tr => { all++; const ok = (!q || (tr.dataset.tq || '').includes(q)) && (!TAF.need || tr.classList.contains('need')); tr.hidden = !ok; if (ok) n++; });
  $$('.tagrp').forEach(g => { const v = $$('tr.tar', g).some(t => !t.hidden); g.hidden = !v && (q || TAF.need); }); const c = $('#tafC'); if (c) c.textContent = q || TAF.need ? `يظهر ${n} من ${all} سطراً` : ''; }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-taf]'); if (!b) return; TAF.g = b.dataset.taf === 'all' ? 'all' : +b.dataset.taf; render(); });
function vAssign() {
  const tcount = new Set(S.ta.map(x => x.t)).size;
  const taByG = g => S.ta.map((x, i) => [x, i]).filter(([x]) => +x.g === g);
  return `${teacherDatalist()}${G.map(g => `<datalist id="curr${g}">${currList(g).map(v => `<option value="${esc(v)}"></option>`).join('')}</datalist>`).join('')}
  ${ROLE === 'agent' && typeof agentBar === 'function' ? agentBar() : (typeof semSwitch === 'function' ? semSwitch() : '')}
  <details class="setadv"${ROLE === 'agent' ? ' hidden' : ''}><summary>خيارات متقدمة للحفظ: الأسماء والفصل والنسخ والحفظ المشترك</summary>${setChooser()}</details>
  <section class="card">
    <h2>ملف الإسناد</h2>
    <p class="hint">الإسناد هو الأساس الذي تُبنى عليه: تكليفات وضع الأسئلة، بيان استلام الأسئلة، محضر فتح المظاريف، محضر اتفاقية التصحيح، إقرار إنهاء المقرر، وتوزيع التصحيح. يقبل الموقع ملف PDF أو Word (‎.docx و‎.doc) أو Excel، وتُتجاوز تلقائياً إسنادات العوق البصري والتربية الفكرية وحصص النشاط.</p>
    <div class="drops one">${dropZone('ta', 'ملف إسناد المعلمين', `أي صيغة (PDF · Word · Excel): كشف إسناد، أو بيان المعلمين بالتخصص والمرحلة — الإسناد الحالي: ${S.ta.length} سطراً لـ ${tcount} معلماً`, '.xlsx,.xls,.csv,.docx,.doc,.pdf')}</div>
    <div class="acts wrap">${S.ta.length ? '<button class="btn sm" data-act="qopen" data-form="srcTA" type="button">👁 معاينة وطباعة الإسناد</button>' : ''}<button class="btn sm ghost" data-act="exportTa" type="button">تنزيل الإسناد كملف Excel</button><button class="btn sm" data-act="buildSt" type="button">ربط مواد الجدول بمعلميها من الإسناد</button>${typeof ttHasSubj === 'function' && ttHasSubj() ? '<button class="btn sm pri" data-act="taFromTt" type="button">⟳ تعبئة الإسناد من الجدول المدرسي</button>' : ''}</div>
    ${typeof ttHasSubj === 'function' && ttHasSubj() ? `<p class="hint tafrom">${S.taAutoSig && S.taAutoSig === taSig() ? '✓ الإسناد الحالي معبّأ تلقائياً من الجدول المدرسي ويتحدث معه (عند رفع جدول جديد أو ربط الأسماء). أي تعديل يدوي يُحفظ ويوقف التحديث التلقائي.' : 'يمكن تعبئة الإسناد تلقائياً من الجدول المدرسي: المادة والمعلم وعدد الحصص لكل صف.'}</p>` : ''}
    <div id="upMsg"></div>
    ${typeof taPrintPanel === 'function' ? taPrintPanel() : ''}
  </section>
  <section class="card">
    <h2>تعديل الإسناد</h2>
    <p class="hint">عدّل أي خانة مباشرة، أو احذف سطراً، أو أضف معلماً أو مادة. قائمة المواد مأخوذة من الخطة الدراسية للمرحلة الثانوية – نظام المسارات (الفصل ${esc(S.s.sem)} أولاً)، ويمكنك كتابة أي مادة أخرى. اضغط خانة الشعب لاختيارها من قائمة شعب الصف نفسه.</p>
    ${(() => { if (TAF.g == null) TAF.g = innerWidth < 720 ? 1 : 'all'; const tot = S.ta.length, need = S.ta.filter(x => !x.t).length;
      return `<div class="taf"><div class="amode seg">${['all', ...G].map(g => `<button type="button" class="${String(TAF.g) === String(g) ? 'on' : ''}" data-taf="${g}"${g !== 'all' ? ` style="--gc:var(--g${g})"` : ''}>${g === 'all' ? 'كل الصفوف' : GSHORT[g] + ' (' + taByG(g).length + ')'}</button>`).join('')}</div>
      <div class="tafr"><input class="in" type="search" id="tafQ" placeholder="🔎 ابحث بالمعلم أو المادة أو الشعبة…" value="${esc(TAF.q)}" oninput="TAF.q=this.value;taFilter()"><label class="ck"><input type="checkbox" id="tafN"${TAF.need ? ' checked' : ''} onchange="TAF.need=this.checked;taFilter()"> بلا معلم فقط${need ? ` (${need})` : ''}</label></div><small class="mut" id="tafC"></small></div>`; })()}
    ${G.filter(g => (TAF.g === 'all' || +TAF.g === g) && (TAF.g !== 'all' || !IS_ADULT || !S.ta.length || taByG(g).length)).map(g => taGroup(g)).join('')}
  </section>
  <section class="card linkcard"><h2>قائمة المعلمين</h2><p class="hint">${S.teachers.length} معلماً في القائمة — تُدار من «الملفات الأساسية» (رفع من Excel أو Word أو PDF، أو تعديل يدوي).</p><button class="btn sm" data-tab="files" type="button">فتح قائمة المعلمين ←</button></section>`;
}
/* محرر مضمّن: المعلمون والمواد للصفوف المختارة — يظهر تحت النموذج مباشرة */
var TAI = {};
function taInline(id) {
  const sel = gSel({ g: QG[id] }), gs = G.filter(g => sel.includes(g) && (!IS_ADULT || !S.ta.length || S.ta.some(x => +x.g === g) || sel.length <= 3));
  const n = S.ta.filter(x => sel.includes(+x.g)).length, tn = new Set(S.ta.filter(x => sel.includes(+x.g)).map(x => x.t).filter(Boolean)).size, open = TAI[id] != null ? TAI[id] : (IS_ADULT || sel.length < G.length);
  return `<details class="tainl"${open ? ' open' : ''} data-tai="${id}"><summary><b>👥 المعلمون والمواد في هذا النموذج</b><span>${n} سطراً · ${tn} معلماً — أضف أو احذف أو عدّل هنا مباشرة، ويتحدث النموذج فوراً</span></summary>
  ${teacherDatalist()}<div class="taibody">${gs.map(g => taGroup(g, true)).join('') || '<p class="hint">لا يوجد إسناد بعد — ارفع ملف الإسناد أو الجدول المدرسي، أو أضف يدوياً.</p>'}</div></details>`;
}
document.addEventListener('toggle', e => { const d = e.target; if (d && d.dataset && d.dataset.tai) TAI[d.dataset.tai] = d.open; }, true);
/* مجموعة إسناد صف واحد (تُستخدم في صفحة الإسناد وداخل إقرار إنهاء المنهج وغيره) — تعديل وإضافة وحذف مباشرة */
function taGroup(g, compact) { const taByG = g => S.ta.map((x, i) => [x, i]).filter(([x]) => +x.g === g); const rows = taByG(g);
      const miss = (+g <= 3 && CURR[g] ? CURR[g][semNo()] : []).filter(n => !rows.some(([x]) => subjMatch(x.sub, n)));
      return `<div class="tagrp"><div class="tagh" style="--gc:${GCOL[g]}"><b>${GNAME[g]}</b><span>${rows.length} سطراً — ${new Set(rows.map(([x]) => x.t)).size} معلماً</span></div>
      <div class="tw"><table class="et stack tarows"><tr><th style="width:30%">المادة</th><th style="width:8%">الحصص</th><th style="width:22%">الشعب</th><th>المعلم</th><th></th></tr>
      ${rows.map(([x, i]) => `<tr class="tar${x.t ? '' : ' need'}" style="--sx:${subjColor(x.sub)}" data-tq="${esc(normName(x.sub + ' ' + x.t + ' ' + x.sec))}"><td>${pickSel(`ta.${i}.sub`, x.sub, subOpts(g), { kind: 's', ph: '— اختر المادة —', other: 'كتابة مادة أخرى…' })}</td><td>${hSelect(i, x.h)}</td><td><button type="button" class="secpick" data-act="secPick" data-i="${i}" data-g="${g}" id="sp_ta_${i}">${secChips(x.sec)}</button></td><td>${pickSel(`ta.${i}.t`, x.t, tchOpts(), { ph: '— اختر المعلم —', other: 'كتابة اسم معلم آخر…' })}</td><td><button class="x" data-act="delTa" data-i="${i}" type="button" title="حذف السطر">×</button></td></tr>`).join('') || `<tr><td colspan="5" class="hint">لا يوجد إسناد لهذا الصف بعد.</td></tr>`}
      </table></div>
      <div class="acts wrap"><button class="btn sm" data-act="addTa" data-g="${g}" type="button">+ إضافة معلم / مادة</button>
      ${miss.length ? `<span class="hint">مواد في الخطة بلا إسناد:</span>${miss.map(n => `<button type="button" class="chip" data-act="addTa" data-g="${g}" data-sub="${esc(n)}">+ ${esc(n)}</button>`).join('')}` : '<span class="okt">جميع مواد الخطة مُسندة</span>'}</div></div>`; }
function autoObservers() {
  const ses = sessions(); const load = {}; S.teachers.forEach(t => load[t] = 0);
  if (!S.teachers.length) return false;
  let rot = 0;
  ses.forEach(se => {
    const busy = new Set(sessionSubjects(se).flatMap(x => teachersOfSubject(x.sub, x.g).concat(teacherOf(x.sub, x.g))).filter(Boolean).map(normName)); if (typeof exSet === 'function') exSet(se.key).forEach(n => busy.add(n));
    const used = new Set(), act = comsFor(se.per);
    S.com.forEach(c => {
      const list = []; if (!act.includes(c)) { S.obs[`${se.key}_${c.no}`] = []; return; }
      for (let k = 0; k < obsNeed(c.no); k++) {
        const cand = S.teachers.filter(t => !used.has(t) && !busy.has(normName(t)));
        const pool = cand.length ? cand : S.teachers.filter(t => !used.has(t));
        if (!pool.length) break;
        pool.sort((a, b) => load[a] - load[b] || ((S.teachers.indexOf(a) - rot + 999) % S.teachers.length) - ((S.teachers.indexOf(b) - rot + 999) % S.teachers.length));
        const t = pool[0]; used.add(t); load[t]++; list.push(t);
      }
      S.obs[`${se.key}_${c.no}`] = list;
    });
    if (typeof resNeed === 'function') { const rp = S.teachers.filter(t => !used.has(t) && !busy.has(normName(t))).sort((a, b) => load[a] - load[b] || AR.compare(normName(a), normName(b))); S.obs[`${se.key}_R`] = rp.slice(0, resNeed()); }
    rot = (rot + 7) % S.teachers.length;
  });
  return true;
}

/* ----- النسخ الاحتياطي ----- */
function vBackup() {
  const conf = ALL_SECS.map(s => { try { const c = JSON.parse(localStorage.getItem(LS_KEY + '-conflict-' + s) || 'null'); return c ? [s, c] : null; } catch (e) { return null; } }).filter(Boolean);
  return `<section class="card">
    <h2>الحفظ والمزامنة بين الأجهزة</h2>
    <p class="hint">كل قسم يُحفظ مستقلاً: <b>قسم الإسناد</b> (الإسناد وقائمة المعلمين) و<b>قسم الاختبارات</b> (الجدول واللجان والطلاب والملاحظون والإعدادات). عند تفعيل المزامنة بالرمز تُحفظ البيانات تلقائياً على هذا الجهاز وعلى السحابة، وتظهر على أي جهاز تدخل منه بالرمز — فما يحفظه وكيل شؤون المعلمين في الإسناد يظهر عندك مباشرة.</p>
    <div class="syncgrid">${ALL_SECS.map(s => `<div class="synccard"><b>${s === 'ex' ? 'قسم الاختبارات' : esc(SYNC_SECS[s])}${s === ACTIVE ? ' <em class="tg new">نشط على هذا الجهاز</em>' : ''}</b><span>${SYNC[s] && SYNC[s].at ? 'آخر مزامنة: ' + esc(fmtAt(SYNC[s].at)) : SYNC_CODE ? 'بانتظار أول مزامنة' : 'محفوظ على هذا الجهاز فقط'}</span>${SYNC_CODE && syncDirty(s) ? '<em class="tg del">تعديلات لم تُرفع بعد</em>' : SYNC_CODE ? '<em class="tg new">متزامن</em>' : ''}<label class="inl mode">تعديلات الأجهزة الأخرى <select class="in" data-mode="${s}" id="mode_${s}"><option value="ask"${syncMode(s) === 'ask' ? ' selected' : ''}>اسألني قبل تطبيقها</option><option value="auto"${syncMode(s) === 'auto' ? ' selected' : ''}>طبّقها تلقائياً</option></select></label><div class="acts wrap" style="margin:0">${SYNC_CODE ? `<button class="btn sm" data-act="hist" data-v="${s}" type="button">سجل النسخ</button>` : ''}<button class="btn sm ghost" data-act="exportSec" data-v="${s}" type="button">تصدير هذا القسم فقط</button></div></div>`).join('')}</div>
    <div class="acts wrap"><label class="inl">اسم هذا الجهاز <input class="in" id="devName" value="${esc(devName())}" placeholder="مثل: جوال وكيل شؤون المعلمين" style="width:14rem" maxlength="24"></label></div>
    <div class="acts wrap">${SYNC_CODE ? `<button class="btn pri" data-act="syncNow" type="button">مزامنة الآن</button><button class="btn ghost" data-act="syncOff" type="button">إيقاف المزامنة على هذا الجهاز</button>` : `<button class="btn pri" data-act="syncOn" type="button">تفعيل المزامنة بالرمز</button>`}</div>
    ${conf.length ? `<div class="sub"><b>نسخ محفوظة من تعارض سابق</b><p class="hint">حين يُعدَّل القسم نفسه من جهازين في الوقت نفسه، تُعتمد النسخة الأحدث على السحابة وتُحفظ تعديلاتك هنا لتستعيدها إن احتجت.</p>${conf.map(([s, c]) => `<div class="acts wrap"><span>${SYNC_SECS[s]} — ${esc(fmtAt(c.at))}</span><button class="btn sm" data-act="restoreConf" data-v="${s}" type="button">استعادة هذه النسخة</button><button class="btn sm ghost" data-act="dropConf" data-v="${s}" type="button">حذفها</button></div>`).join('')}</div>` : ''}
  </section>
  ${IS_ADULT ? '' : planSyncCard()}
  <section class="card">
    <h2>النسخ الاحتياطي</h2>
    <p class="hint">كل البيانات محفوظة في متصفح هذا الجهاز. صدّر نسخة احتياطية لنقل العمل لجهاز آخر أو للاحتفاظ به، ثم استوردها هناك (يتطلب الرمز الخاص).</p>
    <div class="acts wrap"><button class="btn pri" data-act="exportJson" type="button">تصدير نسخة احتياطية</button>
    <label class="btn" for="jsonIn" role="button" tabindex="0">استيراد نسخة احتياطية…</label><input type="file" class="vh" id="jsonIn" accept=".json" tabindex="-1"></div>
  </section>
  <section class="card yarc">
    <h2>🗄️ أرشيف العام الموحد</h2>
    <p class="hint">ملف واحد يجمع كل أعمال السنة ${IS_ADULT ? 'لمجمع أبي محجن (تعليم الكبار): الاختبارات، الإسناد، اليومي، النشاط وصوره، أرشيف الفصول' : 'لثانوية بلاط الشهداء: الاختبارات، الإسناد، اليومي، النشاط وصوره، أرشيف الفصول، واستمارة خطة التحسين (الأسابيع، المكتبة، التقويم، الإعدادات)'} — من هذا الجهاز ومن السحابة معاً. ${IS_ADULT ? 'ولملف الثانوية أرشيفه المستقل.' : 'ولتعليم الكبار أرشيفه المستقل من ملفه.'} احفظه نهاية كل فصل وعام، وتستطيع استعادته كاملاً على أي جهاز. لا يتضمن رمز المزامنة.</p>
    <div class="acts wrap"><button class="btn pri" data-act="yearExport" type="button">⬇️ تنزيل أرشيف العام</button><label class="btn" for="yearIn" role="button" tabindex="0">استعادة أرشيف…</label><input type="file" class="vh" id="yearIn" accept=".json" tabindex="-1"></div>
    <p class="hint" id="yearInfo"></p>
  </section>
  <section class="card"><h2>إعادة الضبط</h2><p class="hint">يعيد الإعدادات والجدول واللجان إلى البيانات الأصلية من نماذج المدرسة، ويحذف الطلاب. يتطلب الرمز الخاص.</p>
  <button class="btn danger" data-act="resetAll" type="button">إعادة ضبط كل البيانات</button></section>`;
}

/* ===================== النماذج ===================== */
let FORM = 'schedule';
let FO = {}; // خيارات النموذج الحالي
function sesOpt(o) { return o.ses && o.ses !== 'all' ? sessions().filter(x => x.key === o.ses) : sessions(); }
function comOpt(o) { const a = +o.from || 1, b = +o.to || 9999; return S.com.filter(c => c.no >= a && c.no <= b); }
function sesInfo(se, only) {
  const subs = G.map(g => ({ g, sub: (se.per.s[g] || '').trim() }));
  const live = subs.filter(x => x.sub && (!only || only.some(y => y.g === x.g && y.sub === x.sub)));
  const n = Math.max(1, live.length);
  const rows = [[H('اليوم'), H('التاريخ'), H('المادة', { cs: 2 }), H('المرحلة'), H('الفترة')]];
  live.forEach((x, i) => {
    const r = [];
    if (i === 0) { r.push({ v: `<b>${dayName(se.day)}</b>`, rs: n }, { v: `<b style="color:#c00000">${dateTxt(se.day)}</b>`, rs: n }); }
    r.push(Gc(x.g, `<b>${esc(x.sub)}</b>`, { cs: 2 }), Gc(x.g, GSHORT[x.g]));
    if (i === 0) r.push({ v: `<b>${esc(se.per.n)}</b><br><small>${esc(se.per.t)}</small>`, rs: n });
    rows.push(r);
  });
  if (!live.length) rows.push([{ v: dayName(se.day) }, { v: dateTxt(se.day) }, { v: '', cs: 2 }, '', { v: esc(se.per.n) }]);
  return T(rows);
}
const OPT = {
  ses: o => `<label class="inl">الفترة <select class="in fo" data-o="ses" id="fo_ses"><option value="all">جميع الأيام والفترات</option>${sessions().map(x => `<option value="${x.key}"${o.ses === x.key ? ' selected' : ''}>${dayName(x.day)} ${dateShort(x.day)} – ${esc(x.per.n)}</option>`).join('')}</select></label>`,
  com: o => `<label class="inl">من لجنة <input class="in fo" type="number" data-o="from" id="fo_from" value="${o.from || 1}" style="width:4.5rem"></label><label class="inl">إلى <input class="in fo" type="number" data-o="to" id="fo_to" value="${o.to || S.com.length}" style="width:4.5rem"></label>`,
  grade: o => `<span class="inl">الصفوف ${gradeChips(o.g, 'foG', '')}</span>`,
  copies: o => `<label class="inl">عدد النسخ <input class="in fo" type="number" min="1" max="60" data-o="copies" id="fo_copies" value="${o.copies || 1}" style="width:4.5rem"></label>`
};
const FORMS = [
  // ===== الجداول
  { id: 'schedule', grp: 'الجداول', t: 'جدول الاختبارات العام', opts: ['grade'], build: o => schedParts(o).map(P => 
    title(`جدول الاختبارات العام ${P.t} – الفصل الدراسي ${esc(S.s.sem)} ${esc(S.s.yearTxt)} – الدور ${esc(S.s.round)}`) + scheduleTable({ big: P.gs.length <= 4, gs: P.gs }) + sp(8) +
    `<div class="insbox"><p class="ih">تعليمات مهمة للاختبار</p><ul class="ins">${instrLines().map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` + sp(10) +
    `<table class="sg" dir="rtl" border="0" width="100%"><tr><td style="text-align:center;width:33%"><div class="sbox"><b>وكيل الشؤون التعليمية</b><br><br>${esc(S.s.eduDep)}</div></td><td style="text-align:center;width:34%"><b>ختم المدرسة</b><div class="stamp"></div></td><td style="text-align:center;width:33%"><div class="sbox"><b>مدير المدرسة</b><br><br>${esc(S.s.principal)}</div></td></tr></table>`) },
  { id: 'comSchedule', grp: 'الجداول', t: 'جدول اللجنة (يُعلّق على باب كل لجنة)', land: 1, opts: ['com'], build: o => comOpt(o).map(c => comHead(c) + sp(8) + scheduleTable(comSchOpt(c))) },
  { id: 'qFile', grp: 'الجداول', t: 'ملف توزيع الأسئلة ونماذج الإجابة على اللجان', land: 1, opts: ['com'], build: o => comOpt(o).map(c => comHead(c, true) + sp(8) + scheduleTable(comSchOpt(c))) },
  // ===== اللجان
  { id: 'comCounts', grp: 'اللجان', t: 'أعداد الطلاب في اللجان', build: () => [title('أعداد الطلاب في اللجان', yearLine()) + comCountsTable()] },
  { id: 'comPlaces', grp: 'اللجان', t: 'مقرات لجان الاختبارات', build: () => [title('مقرات لجان الاختبارات', yearLine()) + comPlacesTable()] },
  { id: 'sticker', grp: 'اللجان', t: 'كروكي اللجان (ملصق باب اللجنة)', opts: ['com', 'cols', 'door'], build: o => comOpt(o).map(c => stickerPage(c, o)) },
  { id: 'callSheet', grp: 'اللجان', t: 'كشف المناداة وتسليم أوراق الإجابة', needs: 'dist', opts: ['com'], build: o => comOpt(o).flatMap(callSheetPages) },
  { id: 'deliver', grp: 'اللجان', t: 'لوحات تسليم اللجان', land: 1, opts: ['grpsize'], build: o => deliverPages(+o.size || 6) },
  // ===== أعمال يومية
  { id: 'daily', grp: 'الأعمال اليومية', t: 'كشف الملاحظين واستلام أوراق الإجابة', opts: ['ses'], build: o => sesOpt(o).map(se => title('كشف الملاحظين واستلام أوراق الإجابة') + sesInfo(se) + sp(6) + dailyTable(se)) },
  { id: 'obsNames', grp: 'الأعمال اليومية', t: 'أسماء الملاحظين على اللجان (كشف التوقيع اليومي)', opts: ['ses'], build: o => obsNamesPages(o) },
  { id: 'obsTable', grp: 'الأعمال اليومية', t: 'بيان استلام أوراق الإجابات من الملاحظين', opts: ['ses'], build: o => obsTablePages(o) },
  { id: 'gradeStmt', grp: 'المعلمون والأسئلة', t: 'بيان توزيع الدرجات', build: () => [title('بيان توزيع الدرجات', yearLine()) + gsContent(false)] },
  { id: 'openEnv', grp: 'الأعمال اليومية', t: 'محضر فتح مظروف أسئلة', opts: ['ses', 'esplit', 'emem'], build: o => sesOpt(o).flatMap(se => esGroups('openEnv', se).map(gp => openEnvPage(se, gp))) },
  { id: 'agree', grp: 'الأعمال اليومية', t: 'محضر اتفاقية التصحيح وسلامة الأسئلة', opts: ['ses', 'esplit', 'emem'], build: o => sesOpt(o).flatMap(se => esGroups('agree', se).map(gp => agreePage(se, gp))) },
  { id: 'qEnv', grp: 'الأعمال اليومية', t: 'ظرف أسئلة الطلاب', opts: ['ses', 'com'], build: o => qEnvPages(o) },
  { id: 'aEnv', grp: 'الأعمال اليومية', t: 'ظرف أوراق إجابات الطلاب (لكل مادة)', opts: ['ses'], build: o => aEnvPages(o) },
  { id: 'specialRoll', grp: 'الأعمال اليومية', t: 'بيان القوائم الخاصة (الأسماء واللجان)', opts: ['list'], build: o => specialRollPages(o) },
  { id: 'special', grp: 'الأعمال اليومية', t: 'القوائم الخاصة (انتساب / عوق بصري / يسير)', opts: ['list'], build: o => specialPages(o) },
  // ===== المعلمون
  { id: 'taSheet', grp: 'المعلمون والأسئلة', t: 'كشف إسناد المعلمين', opts: ['grade', 'taopts'], build: o => taSheetPages(o) },
  { id: 'taLoad', grp: 'المعلمون والأسئلة', t: 'نصاب المعلمين', opts: ['dens'], build: () => taLoadPages() },
  { id: 'stList', grp: 'المعلمون والأسئلة', t: 'معلمو المواد المختبرة (واضعو الأسئلة)', opts: ['grade', 'dens'], build: o => stListPages(o) },
  { id: 'exList', grp: 'الطلاب', t: 'كشف الطلاب خارج اللجان', build: () => exListPages() },
  { id: 'viCom', grp: 'الأعمال اليومية', t: 'بيان لجنة طلاب العوق البصري (الجلوس، القارئ والكاتب، الملاحظون)', build: () => vicPages() },
  { id: 'viGrades', grp: 'الأعمال اليومية', t: 'كشف درجات طلاب العوق البصري', opts: ['vgMode', 'vgCols'], build: o => vgPages(o) },
  { id: 'viAtt', grp: 'الأعمال اليومية', t: 'كشف حضور طلاب العوق البصري', opts: ['vgMode', 'vaCols'], build: o => vgPages(o, 'att') },
  { id: 'ysCom', grp: 'الأعمال اليومية', t: 'بيان لجنة طلاب برنامج يسير (الجلوس والملاحظون)', build: () => vicPages('ys') },
  { id: 'ysGrades', grp: 'الأعمال اليومية', t: 'كشف درجات طلاب برنامج يسير', opts: ['vgMode', 'vgCols'], build: o => vgPages(o, '', 'ys') },
  { id: 'ysAtt', grp: 'الأعمال اليومية', t: 'كشف حضور طلاب برنامج يسير', opts: ['vgMode', 'vaCols'], build: o => vgPages(o, 'att', 'ys') },
  { id: 'statRep', grp: 'الطلاب', t: 'إحصائية أعداد الطلاب', opts: ['grade'], build: o => statPages(o) },
  { id: 'statTrk', grp: 'الطلاب', t: 'إحصائية الطلاب حسب المسار', land: true, opts: ['grade'], build: o => statTrkPages(o) },
  { id: 'tList', grp: 'المعلمون والأسئلة', t: 'كشف بأسماء المعلمين مع التوقيع', opts: ['dens'], build: () => tListPages() },
  { id: 'receipt', grp: 'المعلمون والأسئلة', t: 'بيان استلام أسئلة الاختبارات من المعلمين', build: () => [title('بيان استلام أسئلة الاختبارات من المعلمين', yearLine()) + receiptTable()] },
  { id: 'assign', grp: 'المعلمون والأسئلة', t: 'تكليف وضع أسئلة الاختبارات', opts: ['grade', 'gs'], build: o => assignPages(o) },
  { id: 'qCov', grp: 'المعلمون والأسئلة', t: 'غلاف نموذج الأسئلة', opts: ['ses'], build: o => covPages('qCov', o) },
  { id: 'aCov', grp: 'المعلمون والأسئلة', t: 'غلاف نموذج الإجابة', opts: ['ses'], build: o => covPages('aCov', o) },
  { id: 'complete', grp: 'المعلمون والأسئلة', t: 'إقرار إنهاء المقرر الدراسي', opts: ['grade'], build: o => completePages(o) },
  { id: 'correct', grp: 'اللجان', t: 'توزيع الطلاب على لجان الاختبارات (حسب المادة والمعلم)', opts: ['grade'], build: o => correctPages(o) },
  { id: 'obsInstr', grp: 'المعلمون والأسئلة', t: 'تعليمات ملاحظي اللجان مع توقيع المعلمين', build: () => obsInstrPages() },
  // ===== نماذج فارغة
  { id: 'absence', grp: 'المحاضر والنماذج', t: 'محضر غياب طالب عن الاختبار', opts: ['copies'], build: o => rep(o, absencePage) },
  { id: 'violation', grp: 'المحاضر والنماذج', t: 'محضر مخالفة الأنظمة والتعليمات – طالب', opts: ['copies'], build: o => rep(o, violationPage) },
  { id: 'cheat', grp: 'المحاضر والنماذج', t: 'محضر حالة غش', opts: ['copies'], build: o => rep(o, cheatPage) },
  { id: 'dailyAbs', grp: 'المحاضر والنماذج', t: 'كشف الغياب اليومي أثناء الاختبارات', opts: ['day'], build: o => dailyAbsPages(o) },
  { id: 'late15', grp: 'المحاضر والنماذج', t: 'تعهد طالب تأخر بما لا يتجاوز 15 دقيقة', opts: ['copies'], build: o => rep(o, late15Page) },
  { id: 'lateMore', grp: 'المحاضر والنماذج', t: 'محضر تأخر طالب أكثر من 15 دقيقة', opts: ['copies'], build: o => rep(o, lateMorePage) },
  { id: 'lateList', grp: 'المحاضر والنماذج', t: 'بيان بأسماء الطلاب المتأخرين', build: () => [lateListPage()] },
  { id: 'absBySub', grp: 'المحاضر والنماذج', t: 'بيان حصر الطلاب الغائبين حسب المواد', build: () => [absBySubPage()] },
  { id: 'errQ', grp: 'المحاضر والنماذج', t: 'محضر اكتشاف خطأ في الأسئلة', opts: ['copies'], build: o => rep(o, () => errPage('الأسئلة')) },
  { id: 'errA', grp: 'المحاضر والنماذج', t: 'محضر اكتشاف خطأ في الإجابة النموذجية', opts: ['copies'], build: o => rep(o, () => errPage('الإجابة النموذجية')) },
  { id: 'qData', grp: 'المحاضر والنماذج', t: 'البيانات الأولية لورقة الأسئلة', opts: ['grade'], build: o => subjectPages(o, qDataPage) },
  { id: 'qOrig', grp: 'المحاضر والنماذج', t: 'ظرف أصل الأسئلة / أصل الإجابة النموذجية', opts: ['grade'], build: o => origPages(o) },
  { id: 'gradeEst', grp: 'المحاضر والنماذج', t: 'بيان تقدير الدرجات', opts: ['grade'], build: o => subjectPages(o, gradeEstPage) },
  { id: 'stuGuide', grp: 'المحاضر والنماذج', t: 'إرشادات هامة للطلاب', build: () => [stuGuidePage()] }
];
/* ===== كشف درجات طلاب العوق البصري: شامل، أو لكل طالب، أو لكل مادة — تُكتب الدرجات يدوياً ===== */
function vgItems(p) { /* كل (طالب × مادة) يختبرها في لجنة البرنامج الخاص، مرتبة بالتاريخ */
  const out = []; vicSes(p || pkForm()).forEach((z, si) => z.st.forEach(x => { const sub = (z.se.per.s[x.g] || '').trim(); if (sub) out.push({ x, sub, se: z.se, si }); })); return out; }
function vgCfg() { return Object.assign({ max: true, words: true, corr: true, rev: false, note: false }, S.s.vg || {}); }
OPT.vgMode = o => { const I = vgItems(pkForm()), m = o.vgm || 'all', stu = [...new Map(I.map(i => [sKey(i.x), i.x])).values()], subs = [...new Map(I.map(i => [i.si + '|' + i.sub + '|' + i.x.g, i])).values()];
  const sel = m === 'stu' ? `<label class="inl">الطالب <select class="in fo" data-o="vgs" id="fo_vgs"><option value="">جميع الطلاب (صفحة لكل طالب)</option>${stu.map(x => `<option value="${esc(sKey(x))}"${o.vgs === sKey(x) ? ' selected' : ''}>${esc(x.n)} — ${GSHORT[x.g] || ''}</option>`).join('')}</select></label>`
    : m === 'sub' ? `<label class="inl">المادة <select class="in fo" data-o="vgs" id="fo_vgs"><option value="">جميع المواد (صفحة لكل مادة)</option>${subs.map(i => { const k = i.si + '|' + i.sub + '|' + i.x.g; return `<option value="${esc(k)}"${o.vgs === k ? ' selected' : ''}>${esc(i.sub)} — ${GSHORT[i.x.g] || ''} — ${dayName(i.se.day)} ${dateShort(i.se.day)}</option>`; }).join('')}</select></label>` : '';
  return `<label class="inl">طريقة الكشف <select class="in fo" data-o="vgm" id="fo_vgm"><option value="all"${m === 'all' ? ' selected' : ''}>كشف شامل لكل الطلاب والمواد</option><option value="stu"${m === 'stu' ? ' selected' : ''}>كشف لكل طالب</option><option value="sub"${m === 'sub' ? ' selected' : ''}>كشف لكل مادة</option></select></label>${sel}`; };
OPT.vgCols = o => { const c = vgCfg(), ck = (k, t) => `<label class="ck"><input type="checkbox" data-k="s.vg.${k}" ${c[k] ? 'checked' : ''}> ${t}</label>`;
  return `<div class="acts wrap">${blankSel(PRG[pkForm()].fG)}${ck('max', 'الدرجة العظمى')}${ck('words', 'الدرجة كتابةً')}${ck('corr', 'المصحح')}${ck('rev', 'المراجع')}${ck('note', 'ملاحظات')}</div>`; };
function vaCfg() { return Object.assign({ time: true, rw: true, obs: true, note: false }, S.s.va || {}); }
OPT.esplit = o => { const id = FORM, c = esCfg(id), subs = [...new Set(sessions().flatMap(se => sessionSubjects(se).map(x => x.sub)))];
  const m = c.m || 'all', P = new Set((c.pick || []).map(normName));
  return `<label class="inl">خانات فارغة بالأسفل <select class="in" data-mblank="${id}">${[0, 1, 2, 3, 4, 5, 6, 8].map(n => `<option value="${n}"${memBlank(id) === n ? ' selected' : ''}>${n === 0 ? 'بدون' : n}</option>`).join('')}</select></label><label class="inl">المواد في المحضر <select class="in" data-es="${id}" data-esk="m"><option value="all"${m === 'all' ? ' selected' : ''}>كل مواد الفترة في محضر واحد</option><option value="each"${m === 'each' ? ' selected' : ''}>كل مادة في محضر مستقل</option><option value="pick"${m === 'pick' ? ' selected' : ''}>مواد أختارها في محضر مستقل، والباقي معاً</option></select></label>${m === 'pick' ? `<div class="espick"><small class="mut">اختر المواد التي يكون لكل منها محضر مستقل:</small><div class="chips">${subs.map(x => `<label class="chip${P.has(normName(x)) ? ' on' : ''}"><input type="checkbox" data-espick="${id}" value="${esc(x)}"${P.has(normName(x)) ? ' checked' : ''} hidden>${P.has(normName(x)) ? '✓ ' : ''}${esc(x)}</label>`).join('')}</div></div>` : ''}`; };
/* خانات فارغة أسفل جدول الأسماء (للإضافة بخط اليد) — العدد قابل للتغيير ويُحفظ لكل محضر */
const blankSel = id => `<label class="inl">خانات فارغة بالأسفل <select class="in" data-mblank="${id}">${[0, 1, 2, 3, 4, 5, 6, 8].map(n => `<option value="${n}"${memBlank(id) === n ? ' selected' : ''}>${n === 0 ? 'بدون' : n}</option>`).join('')}</select></label>`;
function memBlank(id) { const v = (S.s.memBlank || {})[id]; return v == null || v === '' ? 1 : Math.max(0, Math.min(8, +v || 0)); }
const MEM_R = ['رئيساً', 'نائباً للرئيس', 'عضواً', 'معلماً', 'مقرراً', 'ملاحظاً'];
OPT.emem = o => { const id = FORM, L0 = sessions(); if (!L0.length) return '';
  const key = o.ses && o.ses !== 'all' ? o.ses : (FO.mses && L0.some(x => x.key === FO.mses) ? FO.mses : L0[0].key), se = L0.find(x => x.key === key) || L0[0];
  const ov = memOv(id, se), list = ov || memAuto(id, se), isA = id === 'agree';
  const subs = [...new Set(sessionSubjects(se).map(x => x.sub))], dl = `<datalist id="memW_${id}">${[...subs, ...(isA ? [] : ['وكيل شؤون الطلاب', 'وكيل الشؤون التعليمية', 'وكيل الشؤون المدرسية', 'رائد النشاط', 'الموجه الطلابي'])].map(x => `<option value="${esc(x)}">`).join('')}</datalist><datalist id="memN_${id}">${triUnique(tchAll()).map(x => `<option value="${esc(x)}">`).join('')}</datalist>`;
  const rsel = (i, v) => `<select class="in" data-mem="${i}" data-mk="r">${(isA ? ['', ...MEM_R] : MEM_R).concat(v && !MEM_R.includes(v) ? [v] : []).map(x => `<option value="${esc(x)}"${x === (v || '') ? ' selected' : ''}>${x || '—'}</option>`).join('')}</select>`;
  return `<details class="memed"${ov ? ' open' : ''}><summary>👥 تحرير الأسماء والصفات <small class="mut">${ov ? '(معدّلة يدوياً لهذه الفترة)' : '(تلقائية من الإسناد)'}</small></summary>
    ${o.ses && o.ses !== 'all' ? '' : `<label class="inl">الفترة <select class="in" data-o2="mses">${L0.map(x => `<option value="${x.key}"${x.key === se.key ? ' selected' : ''}>${esc(sesLbl(x))}</option>`).join('')}</select></label>`}
    ${dl}<div class="tw"><table class="et memt" data-memid="${id}" data-memses="${se.key}"><tr><th>م</th><th>الاسم</th><th>${isA ? 'المادة' : 'العمل / المادة'}</th><th>الصفة</th><th></th></tr>
    ${list.map((m, i) => `<tr><td>${i + 1}</td><td><input class="in" list="memN_${id}" data-mem="${i}" data-mk="n" value="${esc(m.n || '')}"></td><td><input class="in" list="memW_${id}" data-mem="${i}" data-mk="w" value="${esc(m.w || '')}"></td><td>${rsel(i, m.r)}</td><td class="nw"><button type="button" class="x" data-ma="up" data-i="${i}" title="أعلى">↑</button><button type="button" class="x" data-ma="del" data-i="${i}" title="حذف">×</button></td></tr>`).join('')}</table></div>
    <div class="acts wrap"><button type="button" class="btn sm" data-ma="add" data-mid="${id}" data-mses="${se.key}">＋ إضافة اسم</button>${ov ? `<button type="button" class="btn sm ghost" data-ma="reset" data-mid="${id}" data-mses="${se.key}">↺ الرجوع للأسماء التلقائية</button>` : ''}<button type="button" class="btn sm ghost" data-ma="copy" data-mid="${id}" data-mses="${se.key}" title="تطبيق هذه القائمة على كل الفترات التي فيها المواد نفسها">⧉ تطبيق على الفترات المشابهة</button></div>
    <p class="hint">العضو الذي عمله ليس مادة (مثل الوكيل) يظهر في كل محضر، ومعلم المادة يظهر في محضر مادته فقط عند تقسيم المواد.</p></details>`; };
function memEdit(id, sk, fn) { const se = sessions().find(x => x.key === sk); if (!se) return; S.s.mem = S.s.mem || {}; const k = memKey(id, se); if (!S.s.mem[k]) S.s.mem[k] = memAuto(id, se).map(m => ({ n: m.n || '', w: m.w || '', r: m.r || '' })); fn(S.s.mem[k], se); save(); }
document.addEventListener('change', e => { const el = e.target; if (!el || !el.dataset) return;
  if (el.dataset.es) { const c = Object.assign({ m: 'all', pick: [] }, esCfg(el.dataset.es)); c[el.dataset.esk] = el.value; S.s.esplit[el.dataset.es] = c; save(); const y = scrollY; render(); scrollTo(0, y); return; }
  if (el.dataset.espick) { const id = el.dataset.espick, c = Object.assign({ m: 'pick', pick: [] }, esCfg(id)); const P = new Set(c.pick); el.checked ? P.add(el.value) : P.delete(el.value); c.pick = [...P]; S.s.esplit[id] = c; save(); const y = scrollY; render(); scrollTo(0, y); return; }
  if (el.dataset.mblank) { S.s.memBlank = S.s.memBlank || {}; S.s.memBlank[el.dataset.mblank] = +el.value; save(); renderPreview(); return; }
  if (el.dataset.o2 === 'mses') { FO.mses = el.value; const y = scrollY; render(); scrollTo(0, y); return; }
  if (el.dataset.mem != null) { const t = el.closest('table.memt'); if (!t) return; const i = +el.dataset.mem, k = el.dataset.mk; memEdit(t.dataset.memid, t.dataset.memses, L => { if (L[i]) L[i][k] = el.value.trim(); }); renderPreview(); return; } });
document.addEventListener('click', e => { const b = e.target.closest('[data-ma]'); if (!b) return; const a = b.dataset.ma, t = b.closest('table.memt'), id = b.dataset.mid || (t && t.dataset.memid), sk = b.dataset.mses || (t && t.dataset.memses), i = +b.dataset.i, y = scrollY;
  if (a === 'add') memEdit(id, sk, L => L.push({ n: '', w: '', r: id === 'agree' ? '' : 'عضواً' }));
  else if (a === 'del') memEdit(id, sk, L => L.splice(i, 1));
  else if (a === 'up') memEdit(id, sk, L => { if (i > 0) [L[i - 1], L[i]] = [L[i], L[i - 1]]; });
  else if (a === 'reset') { const se = sessions().find(x => x.key === sk); if (se && S.s.mem) delete S.s.mem[memKey(id, se)]; save(); }
  else if (a === 'copy') { const se = sessions().find(x => x.key === sk), ov = se && memOv(id, se); if (!ov) return toast('عدّل القائمة أولاً ثم طبّقها', true); const sig = x => sessionSubjects(x).map(z => z.g + z.sub).sort().join('|'); let n = 0; sessions().forEach(x => { if (x.key !== sk && sig(x) === sig(se)) { S.s.mem[memKey(id, x)] = JSON.parse(JSON.stringify(ov)); n++; } }); save(); toast(n ? `⧉ طُبّقت على ${n === 1 ? 'فترة واحدة' : n === 2 ? 'فترتين' : n + ' فترات'} بنفس المواد` : 'لا توجد فترات أخرى بنفس المواد'); }
  render(); scrollTo(0, y); if (a === 'add') setTimeout(() => { const L = $$('table.memt input[data-mk="n"]'); if (L.length) L[L.length - 1].focus(); }, 50); });
OPT.vaCols = o => { const c = vaCfg(), ck = (k, t) => `<label class="ck"><input type="checkbox" data-k="s.va.${k}" ${c[k] ? 'checked' : ''}> ${t}</label>`;
  return `<div class="acts wrap">${blankSel(PRG[pkForm()].fA)}${ck('time', 'وقت الحضور')}${PRG[pkForm()].rw ? ck('rw', 'القارئ والكاتب') : ''}${ck('obs', 'توقيع الملاحظ')}${ck('note', 'ملاحظات')}</div>`; };
/* أعمدة كشف الحضور — والقارئ والكاتب يُعبّآن تلقائياً إن سُجّلا في بيان لجنة العوق البصري */
function vaCols(c, p) { p = p || 'vi'; c = Object.assign({}, c, { rw: c.rw && PRG[p].rw }); const box = '<span style="white-space:nowrap;font-size:10.5pt">☐ حاضر&nbsp;&nbsp;&nbsp;☐ غائب</span>', rw = vic(p).rw || {};
  const h = [H('الحضور', { w: '13%' }), c.time && H('وقت<br>الحضور', { w: '7%' }), c.rw && H('القارئ', { w: '9%' }), c.rw && H('الكاتب', { w: '9%' }), c.obs && H('توقيع<br>الملاحظ', { w: '8%' }), c.note && H('ملاحظات', { w: '8%' })].filter(Boolean);
  return { h, blank: x => { const w = rw[sKey(x)] || {}; return [box, c.time && '', c.rw && { v: esc(w.r || ''), fs: '9pt' }, c.rw && { v: esc(w.w || ''), fs: '9pt' }, c.obs && '', c.note && ''].filter(v => v !== false); } }; }
function vgGradeCols(c) { const h = [c.max && H('الدرجة<br>العظمى', { w: '7%' }), H('الدرجة<br>رقماً', { w: '8%' }), c.words && H('الدرجة كتابةً', { w: '13%' }), c.corr && H('المصحح', { w: '9%' }), c.rev && H('المراجع', { w: '9%' }), c.note && H('ملاحظات', { w: '9%' })].filter(Boolean); return { h, blank: () => h.map(() => '') }; }

const vgWhen = se => `${dayName(se.day)}<br><span style="color:#c00000;white-space:nowrap">${dateShort(se.day)}</span>`;
function vgHead(sub, att, p) { const t = PRG[p || 'vi'].t; return title(att ? 'كشف حضور ' + t : 'كشف درجات ' + t, yearLine()) + (sub || '') + (sub ? sp(6) : ''); }
function vgSign(att) { return sp(14) + sigs(att ? [['ملاحظ اللجنة', ''], ['رئيس لجنة الإشراف والملاحظة', ''], ['وكيل شؤون الطلاب', S.s.stuDep || ''], ['مدير المدرسة', S.s.principal || '']] : [['المصحح', ''], ['المراجع', ''], ['رئيس لجنة التحكم والضبط', ''], ['مدير المدرسة', S.s.principal || '']]); }
function vgPages(o, kind, p) {
  p = p || 'vi'; const att = kind === 'att', I = vgItems(p), M = vicSeats(), m = o.vgm || 'all', GC = att ? vaCols(vaCfg(), p) : vgGradeCols(vgCfg());
  if (!I.length) return [`<p class="txt">لا توجد مواد لـ${PRG[p].t} في لجنتهم الخاصة. حدّد الطلاب من «الملفات الأساسية» واضبط جدول الاختبارات.</p>`];
  const studs = [...new Map(I.map(i => [sKey(i.x), i.x])).values()].sort((a, b) => gi(a.g) - gi(b.g) || a.sec - b.sec || a.n.localeCompare(b.n, 'ar'));
  if (m === 'stu') return studs.filter(x => !o.vgs || sKey(x) === o.vgs).map(x => { const L0 = I.filter(i => i.x === x);
    const info = T([[L('اسم الطالب'), { v: `<b style="font-size:13pt">${esc(x.n)}</b>`, cs: 3 }], [L('رقم الجلوس'), `<b>${stuSeat(x, M)}</b>`, L('الصف / الفصل'), `${GNAME[x.g] || GSHORT[x.g] || ''} / ${secLbl(x)}`]]);
    const rows = [[H('م', { w: '5%' }), H('المادة'), H('اليوم والتاريخ', { w: '16%' }), H('الفترة', { w: '9%' }), ...GC.h], ...L0.map((i, k) => [k + 1, { v: `<b>${esc(i.sub)}</b>`, al: 'right' }, vgWhen(i.se), esc(i.se.per.n || ''), ...GC.blank(x)]), ...Array.from({ length: memBlank(att ? PRG[p].fA : PRG[p].fG) }, (_, j) => [L0.length + j + 1, '&nbsp;', '', '', ...GC.h.map((h0, q) => q === 0 && att ? '<span style="white-space:nowrap;font-size:10.5pt">☐ حاضر&nbsp;&nbsp;&nbsp;☐ غائب</span>' : '')])];
    return vgHead(info, att, p) + T(rows, { cls: 'tall' }) + vgSign(att); });
  if (m === 'sub') { const G0 = new Map(); I.forEach(i => { const k = i.si + '|' + i.sub + '|' + i.x.g; if (!G0.has(k)) G0.set(k, { i, L: [] }); G0.get(k).L.push(i.x); });
    return [...G0.entries()].filter(([k]) => !o.vgs || k === o.vgs).map(([k, g]) => { const se = g.i.se;
      const info = T([[L('المادة'), { v: `<b style="font-size:13pt">${esc(g.i.sub)}</b>` }, L('الصف'), `<b>${GNAME[g.i.x.g] || GSHORT[g.i.x.g] || ''}</b>`], [L('اليوم والتاريخ'), `${dayName(se.day)} — <span style="color:#c00000">${dateShort(se.day)}</span>`, L('الفترة'), `${esc(se.per.n || '')}${se.per.t ? ` <small>(${esc(se.per.t)})</small>` : ''}`], ...(att ? [[L('ملاحظ اللجنة'), esc((vic().obs || {})[seK(se)] || ''), L('عدد الطلاب'), `<b>${g.L.length}</b>`]] : [])]);
      const rows = [[H('م', { w: '5%' }), H('رقم الجلوس', { w: '9%' }), H('اسم الطالب', { w: att ? '26%' : '' }), H('الفصل', { w: '6%' }), ...GC.h], ...g.L.sort((a, b) => a.sec - b.sec || a.n.localeCompare(b.n, 'ar')).map((x, n, A) => [n + 1, `<b>${stuSeat(x, M)}</b>`, { v: `<b>${esc(x.n)}</b>`, al: 'right', h: Math.max(36, Math.min(80, Math.floor(600 / A.length))) + 'px' }, secLbl(x), ...GC.blank(x)]), ...Array.from({ length: memBlank(att ? PRG[p].fA : PRG[p].fG) }, (_, j) => [g.L.length + j + 1, '', { v: '&nbsp;', h: '36px' }, '', ...GC.h.map((h0, q) => q === 0 && att ? '<span style="white-space:nowrap;font-size:10.5pt">☐ حاضر&nbsp;&nbsp;&nbsp;☐ غائب</span>' : '')])];
      return vgHead(info, att, p) + T(rows, { cls: 'tall' }) + vgSign(att); }); }
  /* الكشف الشامل: اسم الطالب مدموج على مواده — ولا يُقسم طالب بين صفحتين */
  const head = [H('م', { w: '4%' }), H('اسم الطالب', { w: att ? '17%' : '18%' }), H('الصف', { w: '5%' }), H('المادة', { w: att ? '13%' : '17%' }), H('اليوم والتاريخ', { w: '11%' }), H('الفترة', { w: '6%' }), ...GC.h];
  const pages = []; let rows = [head], used = 0, n = 0; const PER = 18;
  const flush = () => { if (rows.length > 1) pages.push(vgHead('', att, p) + T(rows, { cls: 'tall' }) + vgSign(att)); rows = [head]; used = 0; };
  studs.forEach(x => { const L0 = I.filter(i => i.x === x); if (used && used + L0.length > PER) flush(); n++;
    L0.forEach((i, k) => rows.push([...(k ? [] : [{ v: n, rs: L0.length }, { v: `<b>${esc(x.n)}</b>${stuSeat(x, M) ? `<br><small style="color:#555">رقم الجلوس ${stuSeat(x, M)}</small>` : ''}`, rs: L0.length, al: 'right' }, Gc(x.g, GSHORT[x.g], { rs: L0.length })]), { v: `<b>${esc(i.sub)}</b>`, al: 'right' }, vgWhen(i.se), esc(i.se.per.n || ''), ...GC.blank(x)])); used += L0.length; });
  flush(); return pages;
}
OPT.cols = o => IS_ADULT ? `<label class="inl">أعمدة الكروكي <select class="in fo" data-o="cols" id="fo_cols"><option value=""${!o.cols ? ' selected' : ''}>حسب إعداد كل لجنة</option>${[1, 2, 3, 4, 5, 6].map(n => `<option value="${n}"${+o.cols === n ? ' selected' : ''}>${STK_CN[n]} لكل اللجان</option>`).join('')}</select></label>`
  : `<label class="inl">عدد المسارات في الكروكي <input class="in fo" type="number" min="2" max="10" data-o="cols" id="fo_cols" value="${o.cols || 6}" style="width:4.5rem"></label>`;
const STK_CN = { 1: 'عمود واحد', 2: 'عمودان', 3: '3 أعمدة', 4: '4 أعمدة', 5: '5 أعمدة', 6: '6 أعمدة' };
/* المجمع: عدد أعمدة الكروكي لكل لجنة (اختيارك) ← وإلا الإعداد العام ← وإلا 3 */
function stkCols(c, o) { const K = S.s.stk || {}; if (IS_ADULT) return Math.max(1, Math.min(10, +(o || {}).cols || +((K.cn || {})[c.no]) || +K.cols || 3)); return Math.max(2, Math.min(10, +(o || {}).cols || +K.cols || 6)); }
OPT.door = o => `<label class="inl">موقع باب الفصل <select class="in fo" data-o="door" id="fo_door"><option value="right"${o.door !== 'left' ? ' selected' : ''}>يمين القاعة</option><option value="left"${o.door === 'left' ? ' selected' : ''}>يسار القاعة</option></select></label>`;
OPT.day = o => `<label class="inl">اليوم <select class="in fo" data-o="ses" id="fo_day"><option value="all">جميع الأيام</option>${S.days.map((d, i) => `<option value="${i}_0"${o.ses === i + '_0' ? ' selected' : ''}>${dayName(d)} ${dateShort(d)}</option>`).join('')}</select></label>`;
OPT.gs = o => { const g = S.s.gs || {}; return `<label class="ck"><input type="checkbox" data-k="s.gs.include" ${g.include ? 'checked' : ''}> إرفاق بيان توزيع الدرجات</label><label class="inl">موضعه <select class="in" data-k="s.gs.place" id="fo_gsp"><option value="page"${g.place !== 'inside' ? ' selected' : ''}>صفحة مستقلة</option><option value="inside"${g.place === 'inside' ? ' selected' : ''}>داخل الخطاب</option></select></label><label class="inl">المصدر <select class="in" data-k="s.gs.src" id="fo_gss"><option value="builtin"${g.src !== 'file' ? ' selected' : ''}>البيان المعتمد</option><option value="file"${g.src === 'file' ? ' selected' : ''}${g.file ? '' : ' disabled'}>الملف المرفوع</option></select></label>`; };
OPT.dens = o => { const t = S.s.taPrint || {}; return `<label class="inl">كثافة الصفحة <select class="in" data-k="s.taPrint.dens" id="fo_dens"><option value="cmp"${(t.dens || 'cmp') === 'cmp' ? ' selected' : ''}>مضغوطة (أكبر عدد في الصفحة)</option><option value="mid"${t.dens === 'mid' ? ' selected' : ''}>متوسطة</option><option value="std"${t.dens === 'std' ? ' selected' : ''}>مريحة (أسطر واسعة)</option></select></label>`; };
OPT.taopts = o => { const t = S.s.taPrint || {}; return OPT.dens(o) + `<label class="ck"><input type="checkbox" data-k="s.taPrint.split" ${t.split !== false ? 'checked' : ''}> كل صف في صفحة مستقلة</label>` + `<label class="inl">العنوان <input class="in" data-k="s.taPrint.title" value="${esc(t.title || 'إسناد المعلمين')}" id="fo_tat" style="width:13rem"></label><label class="ck"><input type="checkbox" data-k="s.taPrint.sign" ${t.sign !== false ? 'checked' : ''}> عمود التوقيع</label><label class="ck"><input type="checkbox" data-k="s.taPrint.h" ${t.h !== false ? 'checked' : ''}> عدد الحصص</label><label class="ck"><input type="checkbox" data-k="s.taPrint.note" ${t.note ? 'checked' : ''}> عمود ملاحظات</label>`; };
OPT.grpsize = o => `<label class="inl">عدد اللجان في كل لوحة <input class="in fo" type="number" min="1" max="20" data-o="size" id="fo_size" value="${o.size || 6}" style="width:4.5rem"></label>`;
OPT.list = o => `<label class="inl">القائمة <select class="in fo" data-o="li" id="fo_li">${S.special.map((x, i) => `<option value="${i}"${+o.li === i ? ' selected' : ''}>${esc(x.title)}</option>`).join('')}</select></label>`;

function rep(o, fn) { const n = Math.min(60, Math.max(1, +o.copies || 1)); return Array.from({ length: n }, () => fn()); }
function comHead(c, qfile) {
  const left = qfile ? `<td style="width:30%;vertical-align:middle;text-align:center;background:#dae3f3"><b>ملف توزيع الأسئلة ونماذج الإجابة على اللجان</b><br><br>ترتب الأوراق حسب رقم الجلوس.<br>محاضر الغياب إن وجدت توضع منفصلة ومرتبة في مقدمة الأوراق.</td>` : '';
  return `<table dir="rtl" border="0" cellspacing="0" cellpadding="0" width="100%"><tr>
    <td style="width:${qfile ? 34 : 50}%;vertical-align:top">${T([[H('اللجنة', { w: '35%' }), H('مقر اللجنة')], [{ v: `<b style="font-size:30pt">${c.no}</b>`, bg: '#fce4d6' }, { v: `<b style="font-size:13pt">${esc(comPlace(c))}</b>` }]])}</td>
    <td style="width:2%"></td>${left}${left ? '<td style="width:2%"></td>' : ''}
    <td style="vertical-align:top">${countsMini(c)}</td></tr></table>`;
}
/* عنوان عمود الصف في الجداول المطبوعة: سطران مختصران في المجمع (أول / متوسط) حتى تتسع الصفحة لصفوف المراحل كلها */
function gColLbl(g) { return IS_ADULT ? `${GS_[gNo(g)]}<br><span style="font-size:7.5pt;font-weight:600">${EDU_STAGES[gStage(g)].a}</span>` : GSHORT[g]; }
function comCountsTable() {
  if (comSingle()) { const own = S.com.every(c => { const g = comG(c)[0]; return !g || (c.fl === 'الصف الدراسي' && c.rm === GLONG[g]); }), rows = [[H('رقم اللجنة', { w: '14%' }), H('الصف'), H('عدد الطلاب', { w: '16%' }), H('مقر اللجنة', { w: '28%' })]];
    S.com.forEach((c, i) => { const g = comG(c)[0]; rows.push([{ v: `<b>${c.no}</b>` }, g ? Gc(g, `<b>${GNAME[g]}</b>`) : { v: '—' }, { v: `<b>${comSum(c)}</b>` }, ...(own ? (i ? [] : [L('<b>في الصف الدراسي<br>لكل صف</b>', { rs: S.com.length })]) : [{ v: esc(comPlace(c)) }])]); });
    rows.push([L('المجموع', { cs: 2 }), L(comTotals().all), L('')]); return T(rows, { cls: 'dense' }); }
  const rows = IS_ADULT ? [[H('الدور', { rs: 2 }), H('رقم اللجنة', { rs: 2 }), H('المقر', { rs: 2 }), H('عدد الطلاب حسب الصف', { cs: GA().length }), H('المجموع', { rs: 2 })], GA().map(g => Gc(g, `<b>${gColLbl(g)}</b>`, { fs: '8.5pt' }))]
    : [[H('الدور', { rs: 2 }), H('رقم اللجنة', { rs: 2 }), H('المقر', { rs: 2 }), ...GA().map(g => Gc(g, `<b>${GSHORT[g] + ' ث'}</b>`)), H('المجموع بحسب اللجنة', { rs: 2 })], GA().map(g => Gc(g, 'عدد الطلاب', { fs: '8pt' }))];
  const grp = groupRuns(S.com, c => c.fl);
  grp.forEach(run => run.items.forEach((c, i) => {
    const r = []; if (i === 0) r.push(L(esc(run.key), { rs: run.items.length }));
    r.push({ v: `<b>${c.no}</b>` }, { v: esc(c.rm) }, ...GA().map(g => Gc(g, +c.c[g] || 0)), { v: `<b>${comSum(c)}</b>` });
    rows.push(r);
  }));
  const t = comTotals(); rows.push([L('المجموع', { cs: 3 }), ...GA().map(g => L(t[g])), L(t.all)]);
  return T(rows, { cls: 'dense' });
}
function comPlacesTable() {
  const custom = Array.isArray(S.s.places) && S.s.places.length, key = c => custom ? bldOf(c) : c.fl;
  const rows = [[H('مقر اللجنة'), H('رقم اللجنة'), H(custom ? 'الدور / القاعة' : 'المقر ( الشعبة )')]];
  groupRuns(S.com, key).forEach(run => run.items.forEach((c, i) => { const r = []; if (i === 0) r.push(L(esc(run.key), { rs: run.items.length })); r.push({ v: `<b>${c.no}</b>` }, { v: esc(custom ? [c.fl, c.rm && c.rm !== c.fl ? c.rm : ''].filter(x => x && x !== run.key).join(' – ') : c.rm) }); rows.push(r); }));
  return T(rows, { cls: 'dense' });
}
function groupRuns(arr, f) { const out = []; arr.forEach(x => { const k = f(x); if (out.length && out[out.length - 1].key === k) out[out.length - 1].items.push(x); else out.push({ key: k, items: [x] }); }); return out; }
/* كروكي اللجان: الإعدادات العامة (عدد المسارات، ترتيب الصفوف، الباب) وتقسيم يدوي اختياري لكل لجنة */
function stkManual(c) { const v = ((S.s.stk || {}).man || {})[c.no]; if (!v) return null; const a = String(v).split(/[^\d]+/).filter(Boolean).map(Number); return a.length ? a : null; }
const STK_ORD_A = [['789456123', 'ابتدائي ← متوسط ← ثانوي'], ['123456789', 'ثانوي ← متوسط ← ابتدائي'], ['456789123', 'متوسط ← ابتدائي ← ثانوي'], ['456123789', 'متوسط ← ثانوي ← ابتدائي']];
const STK_ORD = [['123', 'أول ← ثاني ← ثالث'], ['132', 'أول ← ثالث ← ثاني'], ['213', 'ثاني ← أول ← ثالث'], ['231', 'ثاني ← ثالث ← أول'], ['312', 'ثالث ← أول ← ثاني'], ['321', 'ثالث ← ثاني ← أول']];
function stkPanel() {
  const K = S.s.stk || {}, man = K.man || {}, N = +K.cols || (IS_ADULT ? 3 : 6), cn = K.cn || {};
  const rows = S.com.map(c => { const v = man[c.no] || '', a = stkManual(c), sum = a ? a.reduce((x, y) => x + y, 0) : 0, tot = comSum(c), Nc = IS_ADULT ? stkCols(c) : N, bad = a && (sum !== tot || a.length !== Nc);
    return `<tr><td><b>${c.no}</b></td><td>${esc(c.rm || '')}</td><td>${tot}</td>${IS_ADULT ? `<td><select class="in" data-k="s.stk.cn.${c.no}" aria-label="أعمدة كروكي اللجنة ${c.no}"><option value=""${!cn[c.no] ? ' selected' : ''}>افتراضي (${N})</option>${[1, 2, 3, 4, 5, 6].map(n => `<option value="${n}"${+cn[c.no] === n ? ' selected' : ''}>${STK_CN[n]}</option>`).join('')}</select></td>` : ''}<td><input class="in" data-k="s.stk.man.${c.no}" value="${esc(v)}" placeholder="تلقائي" inputmode="numeric" style="min-width:8rem"></td><td>${a ? (bad ? `<span class="warnt">${sum} من ${tot}${a.length !== Nc ? ` · ${a.length} ${IS_ADULT ? 'أعمدة' : 'مسارات'}` : ''}</span>` : '<span class="okt">✓</span>') : ''}</td></tr>`; }).join('');
  return `<div class="stkp"><div class="stf">
    <label><span>${IS_ADULT ? 'أعمدة الكروكي (العام)' : 'عدد المسارات'}</span><input class="in" type="number" min="${IS_ADULT ? 1 : 2}" max="10" data-k="s.stk.cols" data-num="1" value="${N}"></label>
    <label class="w2"><span>ترتيب الصفوف من المسار الأول</span><select class="in" data-k="s.stk.gord">${(IS_ADULT ? STK_ORD_A : STK_ORD).map(([v, t]) => `<option value="${v}"${(IS_ADULT ? (String(K.gord || '').length === 9 ? K.gord : G.join('')) : (K.gord || '123')) === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
    <label><span>باب الفصل</span><select class="in" data-k="s.stk.door"><option value="right"${K.door !== 'left' ? ' selected' : ''}>يمين</option><option value="left"${K.door === 'left' ? ' selected' : ''}>يسار</option></select></label></div>
    <p class="hint">التوزيع التلقائي يجعل المسار الأول الأقل عدداً، والزيادة في المسارات الأخيرة.</p>
    <details class="fold"><summary>✎ ${IS_ADULT ? 'أعمدة الكروكي والتقسيم لكل لجنة' : 'تقسيم يدوي لكل لجنة (اختياري)'}</summary><p class="hint">اكتب عدد الطلاب في كل مسار بالترتيب مفصولة بفاصلة، مثل: 5،5،6،5،6،6 — اترك الخانة فارغة للتوزيع التلقائي.</p>
    <div class="tw"><table class="et"><tr><th>اللجنة</th><th>المقر</th><th>العدد</th>${IS_ADULT ? '<th>أعمدة الكروكي</th>' : ''}<th>${IS_ADULT ? 'توزيع يدوي على الأعمدة' : 'أعداد المسارات'}</th><th></th></tr>${rows}</table></div>
    ${Object.keys(man).some(k => man[k]) ? '<div class="acts"><button type="button" class="btn sm ghost" data-act="stkReset">إلغاء التقسيم اليدوي للكل</button></div>' : ''}</details></div>`;
}
function stickerPage(c, o) {
  const K = S.s.stk || {}, doorLeft = (o.door || K.door) === 'left';
  const gord = String(IS_ADULT && String(K.gord || '').length !== 9 ? G.join('') : (K.gord || G.join(''))).split('').map(Number).filter(g => G.includes(g)); G.forEach(g => { if (!gord.includes(g)) gord.push(g); });
  const order = gord.filter(g => (+c.c[g] || 0) > 0); const pat = order.length ? order : gord.slice(0, 3);
  /* كل صف موجود في اللجنة له مسار واحد على الأقل (مهم في المجمع متعدد المراحل) */
  const N = Math.max(IS_ADULT ? 1 : 2, Math.min(10, Math.max(stkCols(c, o), order.length)));
  const laneG = Array.from({ length: N }, (_, i) => pat[i % pat.length]);
  const lanesOf = {}; laneG.forEach((g, i) => (lanesOf[g] = lanesOf[g] || []).push(i));
  const counts = new Array(N).fill(0), seats = new Array(N).fill('');
  const stu = S.distributed ? S.students.filter(x => x.com === c.no) : [];
  Object.keys(lanesOf).forEach(g => {
    const idx = lanesOf[g], n = +c.c[g] || 0, k = idx.length;
    const list = stu.filter(x => x.g === +g).sort((a, b) => a.seat - b.seat);
    let st = 0;
    const man = stkManual(c);
    idx.forEach((li, j) => { const cnt = man ? (man[li] || 0) : Math.floor(n / k) + (j >= k - n % k ? 1 : 0); counts[li] = cnt; const part = list.slice(st, st + cnt); if (part.length) seats[li] = part.length > 1 ? `${part[0].seat} – ${part[part.length - 1].seat}` : `${part[0].seat}`; st += cnt; });
  });
  // أعلى الصفحة: جدول الأعداد ثم عنوان الكروكي
  const cg = GA().filter(g => (+c.c[g] || 0) > 0 || !IS_ADULT), cf = cg.length > 4 ? 11.5 : 14;
  const cnt = cg.length > 4 ? T([[...cg.map(g => Gc(g, `<b style="font-size:${cf}pt">${IS_ADULT ? GS_[gNo(g)] + '<br>' + EDU_STAGES[gStage(g)].a : GSHORT[g]}</b>`)), { v: `<b style="font-size:${cf}pt">المجموع</b>` }], [...cg.map(g => Gc(g, `<b style="font-size:${cf + 2}pt">${+c.c[g] || 0}</b>`)), { v: `<b style="font-size:${cf + 2}pt">${comSum(c)}</b>` }]], { st: 'table-layout:fixed' })
    : T([...cg.map(g => [Gc(g, `<b style="font-size:14pt">${GSHORT[g]}</b>`, { w: '45%' }), Gc(g, `<b style="font-size:14pt">${+c.c[g] || 0}</b>`)]), [{ v: '<b style="font-size:14pt">المجموع</b>' }, { v: `<b style="font-size:14pt">${comSum(c)}</b>` }]]);
  const center = (html, w) => `<table dir="rtl" border="0" cellspacing="0" cellpadding="0" width="100%"><tr><td style="width:${(100 - w) / 2}%"></td><td style="width:${w}%">${html}</td><td style="width:${(100 - w) / 2}%"></td></tr></table>`;
  const ttl = T([[{ v: '<b style="font-size:26pt;color:#c00000">كروكي اللجان</b>', h: '58px' }]]);
  // الجدول الرئيسي
  const TC = 2 * N - 1; // أعمدة المسارات مع الممرات
  const doorW = 9, gapW = 2.2, laneW = (100 - doorW - gapW * (N - 1)) / N;
  const base = Math.floor(TC / 5), extra = TC - base * 5;
  const spans = [base, base, base + extra, base, base];
  const blue = '#dae3f3', gray = '#f2f2f2';
  const head = [
    { v: '<b style="font-size:15pt">رقم<br>اللجنة</b>', bg: blue }, { v: `<b style="font-size:26pt">${c.no}</b>`, bg: '#fff' },
    { v: `<span style="font-size:11pt">العام الدراسي ${esc(S.s.yearTxt)}<br>الفصل الدراسي ${esc(S.s.sem)} – الدور ${esc(S.s.round)}</span>`, bg: gray },
    { v: '<b style="font-size:15pt">مقر<br>اللجنة</b>', bg: blue }, { v: `<b style="font-size:14pt">${esc(c.rm && c.rm !== c.fl ? (/^\d+$/.test(c.rm) ? 'ش ' + c.rm : c.rm) : '')}<br>${esc(c.fl)}</b>`, bg: blue }
  ].map((x, i) => Object.assign(x, { cs: spans[i], h: '74px' }));
  const door = { v: '<b style="font-size:12pt">باب<br>الفصل</b>', bg: '#d9d9d9', w: doorW + '%' };
  const arrow = { v: `<img src="${doorLeft ? ARROW.left : ARROW.right}" width="54" height="76" alt="">`, rs: 3, w: doorW + '%', st: 'vertical-align:top;border-bottom:0' };
  const lanes = Array.from({ length: N }, (_, i) => i); if (doorLeft) lanes.reverse();
  const gap = () => ({ v: '', st: 'background:#fff' });
  const r2 = [], r3 = [], r4 = []; const fz = N <= 6 ? 16 : N <= 8 ? 12.5 : 10.5, fs2 = N <= 6 ? 10 : 8, fc = N <= 6 ? 13 : 10;
  lanes.forEach((li, k) => {
    const g = laneG[li];
    if (k > 0) { r2.push(Object.assign(gap(), { rs: 3, w: gapW + '%' })); }
    r2.push(Gc(g, `<b style="font-size:${fz}pt">${IS_ADULT ? GS_[gNo(g)] + '<br>' + EDU_STAGES[gStage(g)].a : GSHORT[g]}</b>`, { w: laneW + '%', h: '60px' }));
    r3.push(Gc(g, `<b style="font-size:${fz}pt">${IS_ADULT ? 'عمود' : 'مسار'}<br>${li + 1}</b>${seats[li] ? `<br><span style="font-size:${fs2}pt">أرقام الجلوس<br>${String(seats[li]).replace(' – ', ' –<br>')}</span>` : ''}`, { h: '230px' }));
    r4.push({ v: `<b style="font-size:${fc}pt">العدد: ${counts[li]}</b>`, h: '34px' });
  });
  r3.cls = 'gr';
  let rows, pre = '';
  if (N < 3 || (IS_ADULT && N <= 4)) { /* أعمدة قليلة: رأس الكروكي في جدول مستقل حتى تتسع خاناته */
    const hw = [13, 11, 32, 13, 31]; pre = T([head.map((x, i) => Object.assign({}, x, { cs: 1, w: hw[i] + '%' }))]); const ar = Object.assign({}, arrow, { rs: 2 });
    rows = doorLeft ? [[...r2, door], [...r3, ar], r4] : [[door, ...r2], [ar, ...r3], r4]; r3.cls = 'gr'; }
  else rows = doorLeft ? [[...head, door], [...r2, arrow], r3, r4] : [[door, ...head], [arrow, ...r2], r3, r4];
  return center(cnt, cg.length > 4 ? 100 : 56) + sp(28) + center(ttl, 64) + sp(22) + pre + T(rows, { cls: 'kroki grow' }) + sp(10) +
    `<p class="ds">مقدمة القاعة (السبورة) في الأعلى — جميع أماكن الطلاب ثابتة طوال فترة الاختبارات حسب أرقام الجلوس</p>`;
}
function callSheetPages(c) {
  const stu = S.students.filter(x => x.com === c.no).sort((a, b) => gi(a.g) - gi(b.g) || a.seat - b.seat);
  const per = fitPer(stu.length, 34), pages = [];
  const dayCols = S.days.map(d => H(`${dayName(d)}<br><span style="font-size:8pt">${dateShort(d)}</span>`, { fs: '9pt' }));
  for (let i = 0; i < Math.max(1, stu.length); i += per) {
    const part = stu.slice(i, i + per);
    const rows = [[H('م', { w: '4%' }), H('رقم الجلوس', { w: '8%' }), H('اسم الطالب', { w: '33%' }), H('الصف', { w: IS_ADULT ? '9%' : '5%' }), H('الشعبة', { w: '6%' }), ...dayCols]];
    part.forEach((x, k) => rows.push([i + k + 1, `<b>${x.seat}</b>`, { v: esc(x.n), al: 'right' }, Gc(x.g, GSHORT[x.g]), x.sec, ...S.days.map(d => exScope(x) === 'part' && d.p.some((p, pi) => x.pt.includes(slotK(d, pi))) ? { v: d.p.every((p, pi) => !(p.s[x.g] || '').trim() || x.pt.includes(slotK(d, pi))) ? 'لجنة خاصة' : 'خاصة: ' + d.p.map((p, pi) => x.pt.includes(slotK(d, pi)) ? esc((p.s[x.g] || '').trim()) : '').filter(Boolean).join('، '), bg: '#e7e6e6', fs: '7.5pt' } : '')]));
    pages.push(title(`كشف المناداة وتسليم أوراق الإجابة – لجنة رقم ( ${c.no} ) – ${esc(comPlace(c))}`, `${(IS_ADULT ? GA().filter(g => +c.c[g] > 0) : G).map(g => `${GSHORT[g]}: ${+c.c[g] || 0}`).join(' — ')} — المجموع: ${comSum(c)}${stu.length > per ? ` — صفحة ${Math.floor(i / per) + 1} من ${Math.ceil(stu.length / per)}` : ''}`) + T(rows, { cls: 'call' }) + sp(6) + sigs([['اسم الملاحظ', ''], ['مشرف الدور', '']]));
  }
  return pages;
}
function deliverPages(size) {
  const out = []; const nos = S.com.map(c => c.no);
  for (let i = 0; i < nos.length; i += size) { const a = nos[i], b = nos[Math.min(nos.length, i + size) - 1]; out.push(`<p style="text-align:center;font-size:40pt;font-weight:bold;margin:40px 0 20px">تسليم لجـــــان</p><p style="text-align:center;font-size:120pt;font-weight:bold;margin:0;line-height:1.2" dir="ltr">${a} <span style="color:#c00000">–</span> ${b}</p>`); }
  return out;
}
function dailyTable(se) {
  if (comSingle()) { const sub = g => (se.per.s[g] || '').trim(); let tot = 0; const rows = [[H('رقم اللجنة', { w: '10%' }), H('المقر', { w: '16%' }), H('الصف', { w: '18%' }), H('المادة', { w: '18%' }), H('عدد الطلاب', { w: '10%' }), H('توقيع الملاحظ')]];
    comsFor(se.per).forEach(c => { const g = comG(c)[0], n = g && sub(g) ? comN(c, g, se) : 0; tot += n; rows.push([{ v: `<b>${c.no}</b>` }, { v: esc(comPlace(c)), fs: '9.5pt' }, g ? Gc(g, `<b>${GNAME[g]}</b>`) : { v: '—' }, { v: g && sub(g) ? `<b>${esc(sub(g))}</b>` : '–' }, { v: `<b>${n}</b>` }, '']); });
    rows.push([L('المجموع', { cs: 4 }), L(tot), L('')]); return T(rows, { cls: 'dense' }); }
  const GG = IS_ADULT ? (G.filter(g => (se.per.s[g] || '').trim()).length ? G.filter(g => (se.per.s[g] || '').trim()) : GA()) : G; const sub = g => (se.per.s[g] || '').trim();
  const rows = [[H('رقم اللجنة', { rs: 2, w: '11%' }), H('المقر', { rs: 2, w: '17%' }), H('عدد الطلاب', { cs: GG.length }), H('العدد الكلي', { rs: 2, w: '12%' }), H('توقيع الملاحظ', { rs: 2, w: '26%' })], GG.map(g => Gc(g, `<b>${gColLbl(g)}</b>`, IS_ADULT ? { fs: '8.5pt' } : {}))];
  const t = {}; G.forEach(g => t[g] = 0);
  comsFor(se.per).forEach(c => {
    const n = GG.map(g => sub(g) ? comN(c, g, se) : 0); GG.forEach((g, i) => t[g] += n[i]);
    rows.push([{ v: `<b>${c.no}</b>` }, { v: esc(comPlace(c)), fs: '9.5pt' }, ...GG.map((g, i) => Gc(g, sub(g) ? n[i] : '–')), { v: `<b>${n.reduce((a, b) => a + b, 0)}</b>` }, '']);
  });
  rows.push([L('المجموع', { cs: 2 }), ...GG.map(g => L(t[g])), L(GG.reduce((a, g) => a + t[g], 0)), L('')]);
  return T(rows, { cls: 'dense' });
}
function obsTablePages(o) {
  const out = [];
  sesOpt(o || {}).forEach(se => {
    const rows = [];
    comsFor(se.per, typeof comsOrdered === 'function' ? comsOrdered() : S.com).forEach(c => { const l = obsList(`${se.key}_${c.no}`).filter(Boolean); const n = Math.max(1, l.length); for (let i = 0; i < n; i++) rows.push({ c, name: l[i] || '', first: i === 0, n }); });
    const per = fitPer(rows.length, 32);
    for (let k = 0; k < rows.length; k += per) {
      const part = rows.slice(k, k + per);
      const tr = [[H('رقم اللجنة', { w: '10%' }), H('المقر', { w: '19%' }), H('عدد الطلاب', { w: '10%' }), H('اسم الملاحظ'), H('التوقيع', { w: '22%' })]];
      part.forEach((r, i) => { const row = []; if (r.first || i === 0) { const span = r.first ? r.n : r.n - rows.slice(0, k).filter(x => x.c === r.c).length; row.push({ v: `<b>${r.c.no}</b>`, rs: Math.min(span, part.length - i) }, { v: esc(comPlace(r.c)), fs: '9.5pt', rs: Math.min(span, part.length - i) }, { v: comSum(r.c), rs: Math.min(span, part.length - i) }); } row.push({ v: `<b>${esc(triName(r.name))}</b>`, al: 'right' }, ''); tr.push(row); });
      out.push(title('بيان استلام أوراق الإجابات من الملاحظين') + sesInfo(se) + sp(6) + T(tr, { cls: 'dense obsT' }) + sp(8) + sigs([['وكيل شؤون الطلاب', S.s.stuDep], ['مدير المدرسة', S.s.principal]]));
    }
  });
  return out;
}
/* ===== محضر الفتح والاتفاقية: تقسيم المواد على أكثر من محضر، وتحرير الأسماء والعمل والصفة لكل فترة ===== */
function esCfg(id) { S.s.esplit = S.s.esplit || {}; return S.s.esplit[id] || { m: 'all', pick: [] }; }
function esGroups(id, se) { const subs = sessionSubjects(se), c = esCfg(id); if (subs.length < 2 || c.m === 'all') return [subs];
  if (c.m === 'each') { const M = new Map(); subs.forEach(x => { if (!M.has(x.sub)) M.set(x.sub, []); M.get(x.sub).push(x); }); return [...M.values()]; }
  const P = new Set((c.pick || []).map(normName)), A = subs.filter(x => P.has(normName(x.sub))), B = subs.filter(x => !P.has(normName(x.sub)));
  if (!A.length || !B.length) return [subs]; const M = new Map(); A.forEach(x => { if (!M.has(x.sub)) M.set(x.sub, []); M.get(x.sub).push(x); }); return [...M.values(), B]; }
/* الأسماء المحسوبة تلقائياً لفترة كاملة (قبل أي تحرير يدوي) */
function memAuto(id, se, subs) { subs = subs || sessionSubjects(se);
  if (id === 'agree') { const ts = []; subs.forEach(x => { const l = [...new Set([...settersOf(x.sub, x.g), ...teachersOfSubject(x.sub, x.g)])]; l.forEach(t => { const tn = fxName('agree', t, se.key); if (!fxRm('agree', t, se.key) && !ts.some(r => normName(r.n) === normName(tn) && r.w === x.sub)) ts.push({ n: tn, w: x.sub, r: '' }); }); });
    fxAdds('agree', se.key).forEach(x => ts.push({ n: x.n, w: x.w || '', r: '' })); const seen = new Set(); return ts.map(m => ({ ...m, n: triName(m.n) })).filter(m => { const k = normName(m.n) + '|' + m.w; if (seen.has(k)) return false; seen.add(k); return true; }); }
  const mem = S.s.openMembers.filter(m => m.n && !fxRm('openEnv', m.n, se.key)).map(m => ({ ...m }));
  if (S.s.openWithTeachers !== false) subs.forEach(x => { subjPeople(x.sub, x.g).forEach(t => { if (!mem.some(m => normName(m.n) === normName(t))) mem.push({ n: t, w: x.sub, r: 'عضواً' }); }); });
  const mem2 = mem.filter(m => !fxRm('openEnv', m.n, se.key)); fxAdds('openEnv', se.key).forEach(x => { if (!mem2.some(m => normName(m.n) === normName(x.n))) mem2.push({ n: x.n, w: x.w || '', r: 'عضواً' }); });
  mem2.forEach(m => { m.n = triName(fxName('openEnv', m.n, se.key)); }); const seen = new Set(); return mem2.filter(m => { const k = normName(m.n); if (seen.has(k)) return false; seen.add(k); return true; }); }
const memKey = (id, se) => id + '@' + se.key;
function memOv(id, se) { S.s.mem = S.s.mem || {}; return S.s.mem[memKey(id, se)] || null; }
/* أعضاء محضر لمجموعة مواد: من التحرير اليدوي إن وُجد (العضو الثابت يظهر في كل محضر، ومعلم المادة في محضر مادته) */
function memFor(id, se, grp) { const ov = memOv(id, se); if (!ov) return memAuto(id, se, grp);
  const all = sessionSubjects(se).map(x => normName(x.sub)), mine = new Set(grp.map(x => normName(x.sub)));
  return ov.filter(m => m && (m.n || '').trim()).filter(m => { const w = normName(m.w || ''); return !all.includes(w) || mine.has(w); }); }
function openEnvPage(se, grp) {
  grp = grp || sessionSubjects(se); const mem = memFor('openEnv', se, grp);
  if (false) sessionSubjects(se).forEach(x => { subjPeople(x.sub, x.g).forEach(t => { if (!mem.some(m => normName(m.n) === normName(t))) mem.push({ n: t, w: x.sub, r: 'عضواً' }); }); });
  const rows = [[H('م', { w: '5%' }), H('الاسم', { w: '37%' }), H('العمل / المادة', { w: '26%' }), H('الصفة', { w: '11%' }), H('التوقيع', { w: '21%' })]];
  mem.forEach((m, i) => rows.push([i + 1, { v: `<b>${esc(m.n)}</b>`, al: 'right', h: '34px' }, esc(m.w), esc(m.r), '']));
  for (let i = 0; i < memBlank('openEnv'); i++) rows.push([mem.length + i + 1, { v: '&nbsp;', h: '34px' }, '', '', '']);
  return title('محضر فتح مظروف أسئلة', yearLine()) + sesInfo(se, grp) + sp(10) +
    `<p class="txt">تم فتح مظروف الأسئلة عند الساعة (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) ووجد:</p><p class="txt">☐ سليم &nbsp;&nbsp;&nbsp;&nbsp; ☐ غير سليم وتم تحرير محضر بذلك.</p>` +
    `<p class="lbl">أعضاء اللجنة:</p>` + T(rows) + `<p class="note">تفتح مظاريف الأسئلة قبل بدء الاختبار بـ ( 15 ) دقيقة.</p>` + sp(16) + sigs([['مدير المدرسة', S.s.principal]]);
}
function agreePage(se, grp) {
  grp = grp || sessionSubjects(se); const hasR = memFor('agree', se, grp).some(m => (m.r || '').trim());
  const rows = [[H('المعلم'), H('مادة التدريس', { w: '24%' }), ...(hasR ? [H('الصفة', { w: '13%' })] : []), H('التوقيع', { w: '24%' })]];
  const ts = memFor('agree', se, grp).map(m => [m.n, m.w || '', m.r || '']);
  /* تمييز معدّ الأسئلة (من «المكلفون بوضع الأسئلة») بعلامة ولون */
  const isSetter = r => { const w = normName(r[1] || ''); const subs = grp.filter(x => !w || normName(x.sub) === w || w.includes(normName(x.sub)) || normName(x.sub).includes(w)); return (subs.length ? subs : grp).some(x => settersOf(x.sub, x.g).some(t => typeof sameTeacher === 'function' ? sameTeacher([t])(r[0]) : personKey(t) === personKey(r[0]))); };
  const SB = '#fff4cc'; let anyS = false;
  ts.forEach(r => { const st = isSetter(r); if (st) anyS = true; const bg = st ? { bg: SB } : {};
    rows.push([{ v: `<b>${esc(r[0])}</b>${st ? ' <span style="display:inline-block;border:1px solid #d4a514;background:#ffe58a;color:#6b4e00;border-radius:4px;padding:0 5px;font-size:8.5pt;font-weight:700;white-space:nowrap">★ معدّ الأسئلة</span>' : ''}`, al: 'right', ...bg }, { v: esc(r[1]), ...bg }, ...(hasR ? [{ v: esc(r[2]), ...bg }] : []), { v: '', ...bg }]); });
  for (let i = 0; i < memBlank('agree'); i++) rows.push(['&nbsp;', '', ...(hasR ? [''] : []), '']);
  return title('محضر اتفاقية التصحيح وسلامة الأسئلة ونموذج الإجابة من الأخطاء', yearLine()) + sesInfo(se, grp) + sp(10) +
    `<p class="txt">تم مراجعة نموذج الأسئلة مع نموذج الإجابة وتبين لنا صحة وسلامة فقرات الأسئلة وفق جدول المواصفات وخلوها من الأخطاء وتوافقها مع المقرر الدراسي، وصحة نموذج الإجابة.</p><p class="txt">وعلى هذا تم تحرير هذا المحضر.</p>` + T(rows, { cls: 'tall' }) + (anyS ? `<p class="note"><span style="background:#fff4cc;border:1px solid #d4a514;padding:0 6px;border-radius:3px">★</span> المظلَّل: معدّ الأسئلة (المكلف بوضعها).</p>` : '') + sp(16) + sigs([['وكيل الشؤون التعليمية', S.s.eduDep], ['مدير المدرسة', S.s.principal]]);
}
function envBox(rows) { return T(rows.map(r => r.map((c, i) => i % 2 === 0 ? L(c, { w: '22%' }) : { v: `<b>${c}</b>` }))); }
/* ===== نماذج قابلة للتحرير بالكامل: ظرف أسئلة الطلاب، غلاف نموذج الأسئلة، غلاف نموذج الإجابة =====
   كل شيء اختياري: الخانة الفارغة = القيمة التلقائية من البيانات. القيم يمكن ضبطها لكل المواد أو لمادة بعينها. */
const CV_KEY = { qEnv: 'envQ', qCov: 'cvQ', aCov: 'cvA', qOrig: 'cvO' };
const cvDay = x => `${dayName(x.se.day)} <span class="ed">${dateTxt(x.se.day, ' — ')}</span>`;
const cvPer = x => esc(x.se.per.n) + (x.se.per.t ? ` <span class="et">${esc(x.se.per.t)}</span>` : '');
const CV_BASE = [['sub', 'المادة', x => esc(x.x.sub)], ['grade', 'الصف', x => GNAME[x.x.g]], ['round', 'الدور', () => esc(S.s.round)], ['sem', 'الفصل الدراسي', () => esc(S.s.sem)], ['year', 'العام الدراسي', () => esc(S.s.yearTxt)], ['day', 'اليوم والتاريخ', cvDay], ['per', 'الفترة', cvPer, 0, 1]];
const CV = {
  qEnv: { kind: 'env', ttl: 'ظرف أسئلة الطلاب', modes: [['grade', 'ظرف واحد لكل مادة — العدد الكلي للطلاب'], ['com', 'ظرف لكل لجنة']],
    hero: m => m === 'com' ? [['رقم اللجنة', x => x.c.no], ['عدد طلاب اللجنة', x => x.n]] : [['العدد الكلي للطلاب', x => x.n], ['عدد اللجان', x => x.ncom]],
    rows: [['day', 'اليوم والتاريخ', cvDay], ['per', 'الفترة', cvPer], ['place', 'مقر اللجنة', x => x.c ? esc(comPlace(x.c)) : '', 1], ['sec', 'الشعبة', () => 'جميع الشعب'], ['year', 'العام الدراسي', x => `${esc(S.s.yearTxt)} <span class="ed">الفصل ${esc(S.s.sem)} — الدور ${esc(S.s.round)}</span>`]],
    blks: [{ k: 'rc', n: 'خانة الاستلام', kind: 'cols', t: 'استلام الظرف وإعادته', c: ['المستلم', 'التوقيع', 'وقت الاستلام'] }],
    ft: 'يُسلَّم الظرف مغلقاً، ولا يُفتح إلا داخل اللجنة في موعد الاختبار.' },
  qCov: { kind: 'cover', ttl: () => `نموذج أسئلة الاختبار النهائي للفصل الدراسي ${S.s.sem || ''} ${S.s.yearTxt || ''}`.replace(/\s+/g, ' ').trim(),
    rows: CV_BASE.concat([['time', 'زمن الاختبار', () => ''], ['pages', 'عدد الصفحات', () => ''], ['full', 'الدرجة الكاملة', () => '', 0, 1]]),
    blks: [{ k: 'tch', n: 'بيانات المعلم', kind: 'cols', t: '', c: ['معلم المادة (معد الأسئلة)', 'التوقيع'], val: x => [esc(settersOf(x.x.sub, x.x.g).join('، ')), ''] },
      { k: 'rev', n: 'المراجعة والاعتماد', kind: 'cols', t: '', c: ['المراجع', 'التوقيع', 'مدير المدرسة'], val: () => ['', '', esc(S.s.principal || '')] },
      { k: 'stu', n: 'بيانات الطالب', kind: 'kv', t: 'بيانات الطالب', c: ['اسم الطالب', 'رقم الجلوس', 'الشعبة'], off: 1 },
      { k: 'gr', n: 'خانة الدرجة والتصحيح', kind: 'cols', t: '', c: ['الدرجة رقماً', 'الدرجة كتابةً', 'المصحح', 'المراجع'], off: 1 }],
    ft: 'استعن بالله، واقرأ الأسئلة بعناية قبل الإجابة.' },
  aCov: { kind: 'cover', ttl: () => `نموذج إجابة الاختبار النهائي للفصل الدراسي ${S.s.sem || ''} ${S.s.yearTxt || ''}`.replace(/\s+/g, ' ').trim(),
    rows: CV_BASE.concat([['time', 'زمن الاختبار', () => '', 0, 1], ['pages', 'عدد الصفحات', () => ''], ['full', 'الدرجة الكاملة', () => '', 0, 1]]),
    blks: [{ k: 'tch', n: 'معلم المادة', kind: 'cols', t: '', c: ['معلم المادة (معد الأسئلة)', 'التوقيع'], val: x => [esc(settersOf(x.x.sub, x.x.g).join('، ')), ''] },
      { k: 'rev', n: 'المراجعة والاعتماد', kind: 'cols', t: '', c: ['المراجع', 'التوقيع', 'مدير المدرسة'], val: () => ['', '', esc(S.s.principal || '')] }],
    ft: '' },
  qOrig: { kind: 'env', ttl: ['ظرف أصل الأسئلة', 'ظرف أصل الإجابة النموذجية'], modes: [['both', 'الظرفان: أصل الأسئلة وأصل الإجابة'], ['q', 'ظرف أصل الأسئلة فقط'], ['a', 'ظرف أصل الإجابة النموذجية فقط']], hero: () => [],
    rows: [['year', 'العام الدراسي', () => esc(S.s.yearTxt)], ['sem', 'الفصل الدراسي', () => esc(S.s.sem)], ['round', 'الدور', () => '☐ الأول &nbsp;&nbsp; ☐ الثاني'], ['qt', 'الأسئلة', () => '☐ الأساسية &nbsp;&nbsp; ☐ البديلة'],
      ['sub', 'المادة', x => esc(x.x.sub)], ['grade', 'الصف', x => GNAME[x.x.g]], ['sec', 'الشعبة', () => 'جميع الشعب'], ['tch', 'اسم المعلم', x => esc(x.x.t || ''), 0], ['cnt', 'عدد الأوراق', () => '', 0, 1]],
    blks: [{ k: 'sg', n: 'توقيع المعلم', kind: 'cols', t: '', c: ['توقيع المعلم', 'التاريخ'] }, { k: 'rc', n: 'خانة الاستلام', kind: 'cols', t: 'استلام الظرف', c: ['المستلم', 'التوقيع', 'التاريخ'] }],
    ft: 'يُحفظ الظرف مغلقاً ومختوماً لدى إدارة المدرسة.' }
};
const CV_SCOPE = {};
function cvSK(x) { return String(x.sub + '|' + x.g).replace(/\./g, '·'); }
function cvCfg(id) { const c = S.s[CV_KEY[id]] || {};
  if (id === 'qEnv' && ['h1', 'h2', 'noH2', 'noRc', 'rcT', 'rcC'].some(k => k in c)) { /* ترحيل الصيغة الأولى للظرف */
    const H = (c.h = c.h || {}).com = c.h.com || {}; if (c.h1) H[0] = c.h1; if (c.h2) H[1] = c.h2; if (c.noH2) ((c.noH = c.noH || {}).com = {})[1] = true;
    const R = (c.blk = c.blk || {}).rc = c.blk.rc || {}; if (c.noRc) R.off = true; if (c.rcT) R.t = c.rcT; if (c.rcC) R.c = Object.assign({}, c.rcC); ['h1', 'h2', 'noH2', 'noRc', 'rcT', 'rcC'].forEach(k => delete c[k]); }
  return c; }
function cvSet(id, path, v, raw) { const K = CV_KEY[id]; S.s[K] = S.s[K] || {}; const ks = path.split('.'); let o = S.s[K];
  ks.slice(0, -1).forEach(k => { if (!o[k] || typeof o[k] !== 'object') o[k] = k === 'add' ? [] : {}; o = o[k]; });
  const last = ks[ks.length - 1]; if (v == null || (v === '' && !raw)) delete o[last]; else o[last] = v; if (!Object.keys(S.s[K]).length) delete S.s[K]; }
const cvOff = (m, k, def) => m && k in m ? !!m[k] : !!def;
function cvBlk(B, c, ctx) {
  const t = c.t != null ? c.t : B.t, cols = B.c.map((d, i) => (c.c && c.c[i]) || d), vals = B.val ? B.val(ctx) : [];
  if (B.kind === 'kv') return `<table class="envrc cvst" dir="rtl">${t.trim() ? `<tr><th colspan="2">${esc(t)}</th></tr>` : ''}${cols.map(l => `<tr><td class="cvl">${esc(l)}</td><td></td></tr>`).join('')}</table>`;
  return `<table class="envrc" dir="rtl">${t.trim() ? `<tr><th colspan="${cols.length}">${esc(t)}</th></tr>` : ''}<tr class="cvh">${cols.map(l => `<td>${esc(l)}</td>`).join('')}</tr><tr class="cvv">${cols.map((_, i) => `<td>${vals[i] || ''}</td>`).join('')}</tr></table>`;
}
function cvPage(id, ctx) {
  const D = CV[id], q = cvCfg(id), lb = q.lbl || {}, pv = ((q.per || {})[cvSK(ctx.x)] || {}).val || {}, vl = q.val || {}, m = q.mode || D.modes && D.modes[0][0];
  const rows = D.rows.filter(r => !cvOff(q.off, r[0], r[4])).map(r => { const man = pv[r[0]] || vl[r[0]], v = man ? esc(man) : r[2](ctx); return r[3] && !v ? null : [esc(lb[r[0]] || r[1]), v || '']; }).filter(Boolean)
    .concat((q.add || []).filter(r => r && (r.k || r.v)).map(r => [esc(r.k || ''), esc(r.v || '')]));
  let head;
  if (D.kind === 'env') { const hl = (q.h || {})[m] || {}, nh = (q.noH || {})[m] || {}, H = D.hero(m).map((h, i) => nh[i] ? '' : `<div><div class="enk">${esc(hl[i] || h[0])}</div><div class="env-n">${h[1](ctx)}</div></div>`).join('');
    head = title(Array.isArray(D.ttl) ? D.ttl[ctx.v || 0] : D.ttl) + (q.noSub ? '' : `<div class="envsub">${esc(ctx.x.sub)} <span>— ${GNAME[ctx.x.g]}</span></div>`) + (H ? `<div class="envhero">${H}</div>` : ''); }
  else { const T0 = q.t || D.ttl(), z = T0.length <= 14 ? '' : T0.length <= 32 ? ' m' : ' l'; head = `<div class="cvban${z}"><span>${esc(T0)}</span></div>`; }
  const kv = rows.length ? `<table class="envkv${D.kind === 'cover' ? ' cvkv' : rows.length > 6 ? ' cvd' : ''}" dir="rtl">${rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table>` : '';
  const blks = D.blks.filter(B => !cvOff(((q.blk || {})[B.k]) || null, 'off', B.off)).map(B => cvBlk(B, (q.blk || {})[B.k] || {}, ctx)).join('');
  const ft = q.ft == null ? D.ft : q.ft;
  return `<div class="env env1${D.kind === 'cover' ? ' cv1' : ''}">` + head + kv + `<div class="cvbot">${blks}${ft.trim() ? `<p class="envft">${esc(ft)}</p>` : ''}</div></div>`;
}
function qEnvPages(o) {
  /* الافتراضي: ظرف واحد لكل مادة بالعدد الكلي لطلاب الصف؛ ويمكن التحويل إلى ظرف لكل لجنة */
  const out = [], q = cvCfg('qEnv');
  sesOpt(o).forEach(se => sessionSubjects(se).forEach(x => {
    if ((q.mode || 'grade') === 'com') comOpt(o).forEach(c => { const n = comN(c, x.g, se); if (n > 0) out.push(cvPage('qEnv', { se, x, c, n })); });
    else { const ns = S.com.map(c => comN(c, x.g, se)), n = ns.reduce((a, b) => a + b, 0); if (n > 0) out.push(cvPage('qEnv', { se, x, n, ncom: ns.filter(v => v > 0).length })); }
  }));
  return out;
}
function origPages(o) { const m = cvCfg('qOrig').mode || 'both', out = []; S.st.filter(x => gOk(o, x.g)).forEach(x => { if (m !== 'a') out.push(cvPage('qOrig', { x, v: 0 })); if (m !== 'q') out.push(cvPage('qOrig', { x, v: 1 })); }); return out; }
function covPages(id, o) { const out = []; sesOpt(o).forEach(se => sessionSubjects(se).forEach(x => out.push(cvPage(id, { se, x })))); return out; }
function cvSubs(id) { const m = new Map(); try { (id === 'qOrig' ? [{ L: S.st }] : sessions().map(se => ({ L: sessionSubjects(se) }))).forEach(({ L }) => L.forEach(x => { const k = cvSK(x); if (!m.has(k)) m.set(k, x.sub + ' — ' + (GSHORT[x.g] || GNAME[x.g] || '')); })); } catch (e) { } return [...m]; }
/* لوحة التحرير — في «خيارات النموذج» وفي المعاينة */
function cvPanel(id) {
  const D = CV[id], q = cvCfg(id), lb = q.lbl || {}, subs = cvSubs(id), sc = subs.some(([k]) => k === CV_SCOPE[id]) ? CV_SCOPE[id] : '', m = q.mode || D.modes && D.modes[0][0];
  const vl = sc ? (((q.per || {})[sc] || {}).val || {}) : (q.val || {}), gv = q.val || {}, vp = sc ? `per.${sc}.val.` : 'val.';
  const inp = (p, v, ph, ex = '') => `<input class="in" data-cv="${id}" data-p="${esc(p)}" value="${esc(v == null ? '' : v)}" placeholder="${esc(ph)}"${ex}>`;
  const ck = (p, on, l) => `<label class="envck"><input type="checkbox" data-cv="${id}" data-p="${esc(p)}" data-inv="1"${on ? ' checked' : ''}>${l ? ' ' + l : ''}</label>`;
  const TO = (S.s.ttl || {})[id] || {}, tv = typeof D.ttl !== 'function' && [].concat(D.ttl).some(t => TO[t]);
  let h = `<div class="envp" data-cvp="${id}"><div class="tsh">✎ تحرير النموذج <small class="mut">— الخانة الفارغة تعني القيمة التلقائية</small></div>
  ${typeof D.ttl === 'function' ? `<label class="cvf"><span>العنوان</span><input class="in" data-cv="${id}" data-p="t" data-def="${esc(D.ttl())}" value="${esc(q.t || D.ttl())}"></label>` : [].concat(D.ttl).map(t => `<label class="cvf"><span>العنوان${Array.isArray(D.ttl) ? ' — ' + esc(t) : ''}</span><input class="in" data-tt="${id}" data-orig="${esc(t)}" value="${esc(TO[t] || t)}"></label>`).join('')}`;
  if (D.modes) h += `<label class="cvf"><span>طريقة الإعداد</span><select class="in" data-cv="${id}" data-p="mode">${D.modes.map(([k, l]) => `<option value="${k}"${m === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>`;
  if (D.kind === 'env') { const H = D.hero(m), hl = (q.h || {})[m] || {}, nh = (q.noH || {})[m] || {};
    h += `<div class="envg">${ck('noSub', !q.noSub, 'سطر المادة والصف')}</div>` + (H.length ? `<div class="tsh">البطاقتان الكبيرتان</div>` : '') + `<div class="envr2">${H.map((x, i) => `<div class="cvhr">${ck(`noH.${m}.${i}`, !nh[i], '')}${inp(`h.${m}.${i}`, hl[i], x[0])}</div>`).join('')}</div>`; }
  h += `<div class="tsh">صفوف البيانات</div>${subs.length > 1 ? `<label class="cvf"><span>القيم اليدوية تُطبَّق على</span><select class="in" data-cvscope="${id}"><option value="">كل المواد</option>${subs.map(([k, l]) => `<option value="${esc(k)}"${sc === k ? ' selected' : ''}>${esc(l)} فقط</option>`).join('')}</select></label>` : ''}
  ${D.rows.map(([k, l, , , d]) => `<div class="envr">${ck('off.' + k, !cvOff(q.off, k, d), '')}${inp('lbl.' + k, lb[k], l)}${inp(vp + k, vl[k], sc && gv[k] ? gv[k] : 'تلقائي')}</div>`).join('')}
  ${(q.add || []).map((r, j) => r ? `<div class="envr"><button type="button" class="x" data-act="cvDel" data-cv="${id}" data-j="${j}" title="حذف الصف">×</button>${inp(`add.${j}.k`, r.k, 'عنوان الصف')}${inp(`add.${j}.v`, r.v, 'القيمة')}</div>` : '').join('')}
  <button type="button" class="btn sm ghost" data-act="cvAdd" data-cv="${id}">＋ صف جديد</button>`;
  D.blks.forEach(B => { const c = (q.blk || {})[B.k] || {}, on = !cvOff(c, 'off', B.off);
    h += `<div class="tsh">${ck(`blk.${B.k}.off`, on, B.n)}</div>` + (on ? `<div class="cvb">${inp(`blk.${B.k}.t`, c.t != null ? c.t : B.t, 'بلا عنوان', ` data-def="${esc(B.t)}"`)}<div class="envr3">${B.c.map((d, i) => inp(`blk.${B.k}.c.${i}`, (c.c || {})[i], d)).join('')}</div></div>` : ''); });
  h += `<div class="tsh">السطر الختامي <small class="mut">(امسحه لإخفائه)</small></div>${inp('ft', q.ft == null ? D.ft : q.ft, 'لا يوجد سطر ختامي', ` data-def="${esc(D.ft)}"`)}`;
  if (S.s[CV_KEY[id]] || tv) h += `<div class="acts"><button type="button" class="btn sm ghost" data-act="cvReset" data-cv="${id}">استعادة الأصل</button></div>`;
  return h + '</div>';
}
function cvPanels(id) { $$(`.envp[data-cvp="${id}"]`).forEach(p => { p.outerHTML = cvPanel(id); }); }
function cvChanged(id, st = true) { save(); toast('حُفظ — يسري على كل الصفحات'); if (st) cvPanels(id); setTimeout(pvRefresh, 0); }
function aEnvPages(o) {
  const out = [];
  sesOpt(o).forEach(se => sessionSubjects(se).forEach(x => {
    const ncom = S.com.filter(c => +c.c[x.g] > 0).length, n = S.com.reduce((a, c) => a + (+c.c[x.g] || 0), 0);
    out.push(title('ظرف أوراق إجابات الطلاب') + envBox([
      ['العام الدراسي', esc(S.s.yearTxt), 'الفصل الدراسي', esc(S.s.sem)], ['الدور', esc(S.s.round), 'المادة', esc(x.sub)],
      ['الصف', GNAME[x.g], 'الشعبة', 'جميع الشعب'], ['اليوم', dayName(se.day), 'التاريخ', dateTxt(se.day)],
      ['الفترة', esc(se.per.n), 'عدد اللجان', ncom], ['عدد ظروف المادة', '', 'ظرف المادة رقم', ''],
      ['عدد المتقدمين', n, 'عدد الحاضرين', ''], ['عدد الغائبين', '', 'المجموع', '']
    ]) + sp(14) + T([[H('المصحح الأول'), H('المصحح الثاني'), H('المراجع'), H('الراصد')], [{ v: '&nbsp;', h: '60px' }, '', '', '']]));
  }));
  return out;
}
function spStu(r) { const k = normName(r.n || ''); return k ? S.students.find(x => normName(x.n) === k) || null : null; }
function spSearch(el, li) { const q = normName(el.value), box = el.parentElement.querySelector('.spres'); if (q.length < 2) { box.innerHTML = ''; return; }
  const have = new Set(S.special[li].rows.map(r => normName(r.n || ''))), out = []; for (let i = 0; i < S.students.length && out.length < 12; i++) { const x = S.students[i]; if (normName(x.n).includes(q) && !have.has(normName(x.n))) out.push([i, x]); }
  box.innerHTML = out.length ? out.map(([i, x]) => `<button type="button" class="wchip" data-act="spPick" data-i="${li}" data-j="${i}">＋ ${esc(x.n)} <small>${GSHORT[x.g]} / ${x.sec}</small></button>`).join('') : '<small class="mut">لا نتائج — تأكد من الاسم أو أضفه يدوياً</small>'; }
function specialRollPages(o) {
  const sl = S.special[+o.li || 0]; if (!sl) return ['<p class="txt">أضف قائمة من صفحة «المعلمون والمواد».</p>'];
  const L2 = sl.rows.filter(r => r.n && r.n.trim()).map(r => ({ r, st: spStu(r) })).sort((x, y) => (x.r.g - y.r.g) || ((x.st ? x.st.sec : 0) - (y.st ? y.st.sec : 0)) || AR.compare(normName(x.r.n), normName(y.r.n)));
  const rows = [[H('م', { w: '6%' }), H('اسم الطالب'), H('الصف', { w: '10%' }), H('الشعبة', { w: '9%' }), H('اللجنة', { w: '9%' }), H('رقم الجلوس', { w: '11%' }), H('ملاحظات', { w: '20%' })]];
  const M = vicSeats(); L2.forEach((x, i) => rows.push([i + 1, { v: `<b>${esc(x.r.n)}</b>`, al: 'right' }, Gc(x.r.g, GSHORT[x.r.g]), x.st ? secLbl(x.st) : '', x.st ? stuComTxt(x.st) : '', x.st ? stuSeat(x.st, M) : '', { v: x.st && exScope(x.st) === 'part' ? 'لجنة خاصة في: ' + ptTxt(x.st, '، ') : '', fs: '8pt' }]));
  if (rows.length === 1) rows.push([{ v: 'لا يوجد طلاب في القائمة بعد', cs: 7 }]);
  const nm = sl.title.includes(' - ') ? sl.title.split(' - ').slice(1).join(' - ') : sl.title; return [title('بيان بأسماء ' + esc(nm), yearLine()) + T(rows)];
}
function specialPages(o) {
  const sl = S.special[+o.li || 0]; if (!sl) return ['<p class="txt">أضف قائمة من صفحة «المعلمون والمواد».</p>'];
  const rows = [[H('اليوم', { w: '18%' }), H('اسم الطالب'), H('الصف', { w: '9%' }), H('المادة', { w: '22%' }), H(sl.kind === 'grade' ? 'الدرجة' : 'التوقيع', { w: '14%' })]];
  S.days.forEach(d => {
    const items = [];
    sl.rows.filter(r => r.n && r.n.trim()).forEach(r => { const st = spStu(r), part = st && pkOf(st) && PRG[pkOf(st)].re.test(sl.title || '') && exScope(st) === 'part'; d.p.forEach((p, pi) => { const sb = (p.s[r.g] || '').trim(); if (sb && (!part || st.pt.includes(slotK(d, pi)))) items.push([r, sb]); }); });
    items.forEach(([r, sb], i) => { const row = []; if (i === 0) row.push(L(`${dayName(d)}<br><span style="color:#c00000">${dateTxt(d)}</span>`, { rs: items.length })); row.push({ v: `<b>${esc(r.n)}</b>`, al: 'right' }, Gc(r.g, GSHORT[r.g]), Gc(r.g, esc(sb)), ''); rows.push(row); });
  });
  if (rows.length === 1) rows.push([{ v: 'لا يوجد طلاب في القائمة بعد', cs: 5 }]);
  return [title(esc(sl.title), yearLine()) + T(rows)];
}
/* ===== تعليمات الاختبار: قائمة مرنة + أوقات الحضور والدخول تُكتب تلقائياً في النص ===== */
const INSTR_DEF1 = 'الحضور للمدرسة قبل موعد الاختبار بنصف ساعة، الساعة ( 6:30 ص ) والدخول إلى قاعات الاختبار قبل بدء الاختبار بربع ساعة، الساعة ( 6:45 ص ).';
const INSTR_TOK1 = 'الحضور للمدرسة قبل موعد الاختبار {مدة_الحضور}، الساعة ( {الحضور} ) والدخول إلى قاعات الاختبار قبل بدء الاختبار {مدة_الدخول}، الساعة ( {الدخول} ).';
/* القاعدة الثابتة: الحضور قبل بداية الاختبار بنصف ساعة، والدخول للقاعات قبلها بربع ساعة — والوقت يُحسب تلقائياً من جدول الاختبارات */
function instrT() { const t = S.s.instrT = S.s.instrT || {}; if (!(+t.da > 0)) t.da = 30; if (!(+t.de > 0)) t.de = 15; t.da = +t.da; t.de = +t.de;
  const st = examStartMin(), hm = m => String(Math.floor(((m % 1440) + 1440) % 1440 / 60)).padStart(2, '0') + ':' + String(((m % 60) + 60) % 60).padStart(2, '0');
  if (st != null) { t.a = hm(st - t.da); t.e = hm(st - t.de); } else { t.a = t.a || ''; t.e = t.e || ''; } return t; }
function instrMigrate() { if (!S.s.instr) return; if (S.s.instr.includes(INSTR_DEF1)) S.s.instr = S.s.instr.replace(INSTR_DEF1, INSTR_TOK1); S.s.instr = S.s.instr.split('\n').map(x => /^\s*الحضور للمدرسة قبل/.test(x) && !(/\{الحضور\}/.test(x) && /\{مدة_الحضور\}/.test(x)) ? INSTR_TOK1 : x).join('\n'); }
function insT12(v) { const m = String(v || '').match(/^(\d{1,2}):(\d{2})/); if (!m) return v || ''; let h = +m[1]; const ap = h < 12 ? 'ص' : 'م'; h = h % 12 || 12; return `${h}:${m[2]} ${ap}`; }
function examStartMin() {
  const pm = S.s.adult || /^(1[2-9]|2\d)/.test((S.s.instrT || {}).a || '') || /مساء|م\b/.test(String((S.days[0] || { p: [] }).p.map(p => p.t).join(' ')));
  const C = {}; (S.days || []).forEach(d => { const p = d && d.p && d.p[0], m = p && String(p.t || '').match(/(\d{1,2})(?::(\d{2}))?/); if (!m) return; let h = +m[1]; if (h < 6 || pm && h < 12) h += 12; const v = h * 60 + (+m[2] || 0); C[v] = (C[v] || 0) + 1; });
  const ks = Object.keys(C); if (!ks.length) return null; return +ks.sort((a, b) => C[b] - C[a] || a - b)[0]; }
function durTxt(min) { if (min == null || min <= 0) return ''; return ({ 5: 'بخمس دقائق', 10: 'بعشر دقائق', 15: 'بربع ساعة', 20: 'بعشرين دقيقة', 30: 'بنصف ساعة', 45: 'بثلاثة أرباع الساعة', 60: 'بساعة', 90: 'بساعة ونصف' })[min] || `بـ ${min} دقيقة`; }
function instrLines() {
  instrMigrate(); const t = instrT(), st = examStartMin(), mm = v => { const m = String(v).match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
  const da = st != null && mm(t.a) != null ? durTxt(st - mm(t.a)) : '', de = st != null && mm(t.e) != null ? durTxt(st - mm(t.e)) : '';
  return String(S.s.instr || '').split('\n').filter(x => x.trim()).map(x => x.replace(/\{الحضور\}/g, insT12(t.a)).replace(/\{الدخول\}/g, insT12(t.e)).replace(/ ?\{مدة_الحضور\}/g, da ? ' ' + da : '').replace(/ ?\{مدة_الدخول\}/g, de ? ' ' + de : ''));
}
function instrEditor() {
  instrMigrate(); const t = instrT(), L = String(S.s.instr || '').split('\n').filter(x => x.trim()), st = examStartMin();
  return `<div class="ined">
    <div class="intimes"><label><span>🕡 الحضور للمدرسة قبل الاختبار</span><select class="in" data-k="s.instrT.da">${[15, 20, 30, 45, 60].map(m => `<option value="${m}"${+t.da === m ? ' selected' : ''}>${durTxt(m).replace(/^بـ? ?/, '')}${t.a && +t.da === m ? ' — ' + insT12(t.a) : ''}</option>`).join('')}</select></label><label><span>🚪 الدخول للقاعات قبل الاختبار</span><select class="in" data-k="s.instrT.de">${[5, 10, 15, 20, 30].map(m => `<option value="${m}"${+t.de === m ? ' selected' : ''}>${(durTxt(m) || m + ' دقائق').replace(/^بـ? ?/, '')}${t.e && +t.de === m ? ' — ' + insT12(t.e) : ''}</option>`).join('')}</select></label>
    <small class="mut">${st != null ? `بداية الاختبار من الجدول: ${insT12(String(Math.floor(st / 60)).padStart(2, '0') + ':' + String(st % 60).padStart(2, '0'))} ← الحضور ${insT12(t.a)} والدخول ${insT12(t.e)} (تُحسب تلقائياً ولا تحتاج تعديلاً)` : 'أدخل وقت الفترة في جدول الاختبارات ليُحسب وقت الحضور والدخول تلقائياً'}. استخدم في أي تعليمة: {الحضور} {الدخول} {مدة_الحضور} {مدة_الدخول}</small></div>
    <ol class="inlist">${L.map((x, i) => `<li><textarea class="in" rows="3" data-ins="${i}">${esc(x)}</textarea><span class="inact"><button type="button" class="pmv" data-act="insMv" data-i="${i}" data-d="-1"${i ? '' : ' disabled'} title="تقديم">▲</button><button type="button" class="pmv" data-act="insMv" data-i="${i}" data-d="1"${i < L.length - 1 ? '' : ' disabled'} title="تأخير">▼</button><button type="button" class="x" data-act="insDel" data-i="${i}" title="حذف">×</button></span></li>`).join('')}</ol>
    <div class="acts wrap"><button type="button" class="btn sm pri" data-act="insAdd">＋ إضافة تعليمة</button><button type="button" class="btn sm ghost" data-act="insReset">استعادة التعليمات الافتراضية</button><button type="button" class="btn sm" data-act="qopen" data-form="schedule">👁 معاينة الجدول بالتعليمات</button></div>
    <div class="inprev"><b>كما ستُطبع:</b><ul>${instrLines().map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`;
}
function receiptTable() {
  const tot = gradeTotals();
  const rows = [[H('اسم المعلم', { w: '31%' }), H('المادة', { w: '17%' }), H('الصف', { w: '10%' }), H('عدد الأوراق', { w: '9%' }), H('الإجابة النموذجية بالداخل', { w: '15%' }), H('التوقيع', { w: '18%' })]];
  G.forEach(g => { const l = S.st.filter(x => +x.g === g && x.t && !fxRm('receipt', x.t)); l.forEach((x, i) => { const r = [{ v: `<b>${esc(x.t)}</b>`, al: 'right' }, Gc(g, `<b>${esc(x.sub)}</b>`)]; if (i === 0) r.push(Gc(g, `<b>${GNAME[g].replace('الصف ', '')}</b>`, { rs: l.length }), Gc(g, `<b>${stPapers(g)}</b>`, { rs: l.length })); r.push('☐', ''); rows.push(r); }); });
  fxAdds('receipt').forEach(x => rows.push([{ v: `<b>${esc(x.n)}</b>`, al: 'right' }, esc(x.w || ''), '', '', '☐', '']));
  return T(rows, { cls: 'tall' });
}
const ST_MODES = ['ورقياً', 'إلكترونياً', 'ورقياً وإلكترونياً'];
const ST_PARTS = 'الدور الأول + الدور الثاني + نموذج الإجابة';
function stDue(x) { const iso = x.due || S.s.deadlineIso || ''; return iso ? hDate(iso) : (S.s.deadline || ''); }
/* عدد الأوراق المطلوب لكل صف: يُحدَّد مرة واحدة في الإعدادات العامة (الافتراضي عدد طلاب الصف) */
function stPapers(g) { const v = (S.s.stN || {})[g]; return +v > 0 ? +v : (gradeTotals()[g] || ''); }
function stCount(x) { return stPapers(x.g); }
function stDefaultsBar() {
  const d = S.s.stDef || {};
  return `<div class="stdef"><div class="stdh">الإعدادات العامة <small>تنطبق على كل المواد ما لم تغيّرها في المادة نفسها</small></div>
  <div class="stf"><label class="w4"><span>آخر موعد لتسليم الأسئلة</span><input class="in" type="date" data-dl="1" value="${esc(S.s.deadlineIso || '')}"></label></div>
  ${S.s.deadline ? `<div class="stdue">⏳ ${esc(S.s.deadline)}</div>` : ''}
  <div class="stnum"><div class="stnh">عدد الأوراق المطلوب</div>${G.map(g => `<label style="--gc:${GCOL[g]}"><span>${GNAME[g].replace('الصف ', '')}</span><i>/</i>${inp('s.stN.' + g, (S.s.stN || {})[g] || '', { num: 1, type: 'number', ph: String(gradeTotals()[g] || '') })}</label>`).join('')}<small class="mut">تُكتب في خطابات التكليف وبيان الاستلام — الخانة الفارغة تعني عدد طلاب الصف</small></div>
  <div class="stf">
    <label><span>درجة الاختبار</span>${inp('s.mark', S.s.mark, { num: 1, type: 'number' })}</label>
    <label class="ck stshow"><input type="checkbox" data-k="s.stShowMark"${S.s.stShowMark !== false ? ' checked' : ''}> إظهار الدرجة في الكشف والخطابات</label>
    <label><span>الطريقة</span><select class="in" data-k="s.stDef.mode">${ST_MODES.map(m => `<option${(d.mode || 'ورقياً') === m ? ' selected' : ''}>${m}</option>`).join('')}</select></label>
    <label class="w2"><span>اسم السؤال الآخر</span>${inp('s.stDef.otn', d.otn || '', { ph: 'مثل: مقالي' })}</label>
    <label class="w4"><span>المطلوب تسليمه</span>${inp('s.stDef.parts', d.parts || '', { ph: ST_PARTS })}</label>
  </div></div>`;
}
/* اختيار الصف من أزرار «الأول/الثاني/الثالث» يعرض مكلفي ذلك الصف فقط في البطاقات */
var STG = [];
function stFilt(g) { return !STG.length || STG.includes(+g); }
function stFilterNote() { if (!STG.length) return ''; return `<div class="stfn">يُعرض الآن: <b>${STG.map(g => GNAME[g]).join('، ')}</b> (${S.st.filter(x => stFilt(x.g)).length}) <button type="button" class="lnk" data-act="stgAll">عرض كل الصفوف</button></div>`; }
function stRow(x, i) {
  const tos = teachersOfSubject(x.sub, x.g), co = x.co || [], d = S.s.stDef || {};
  const pool = tchAll().filter(n => n !== x.t && !co.includes(n)), first = tos.filter(n => pool.includes(n));
  const addSel = `<select class="in coadd" data-coadd="${i}"><option value="">＋ معلم</option>${first.length ? `<optgroup label="معلمو المادة">${first.map(n => `<option>${esc(n)}</option>`).join('')}</optgroup>` : ''}<optgroup label="جميع المعلمين">${pool.filter(n => !first.includes(n)).map(n => `<option>${esc(n)}</option>`).join('')}</optgroup><option value="__new">✎ اسم غير موجود…</option></select>`;
  const due = x.due || '';
  const f = (k, lbl, ph, cls = '') => `<label class="${cls}"><span>${lbl}</span>${inp(`st.${i}.${k}`, x[k] || '', { ph: String(ph || '—') })}</label>`;
  return `<div class="stc" style="--gc:${GCOL[x.g] || '#eee'}">
  <div class="stc-h"><div class="stc-sub">${pickSel(`st.${i}.sub`, x.sub, subOpts(x.g), { kind: 's', ph: '— المادة —', other: 'كتابة مادة أخرى…' })}</div><select class="in stc-g" data-k="st.${i}.g" data-num="1" id="st_g_${i}">${G.map(g => `<option value="${g}"${+x.g === g ? ' selected' : ''}>${GSHORT[g]}</option>`).join('')}</select><button class="x" data-act="delSt" data-i="${i}" type="button" title="حذف المادة">×</button></div>
  <div class="stc-t"><span class="stc-l">المكلف</span>${pickSel(`st.${i}.t`, x.t, tchOpts(tos, 'معلمو المادة في الإسناد'), { ph: '— اختر المعلم —' })}</div>
  <div class="stc-co">${co.map((n, j) => `<span class="pill">${esc(n)}<button type="button" data-act="stCoDel" data-i="${i}" data-j="${j}" title="إزالة">×</button></span>`).join('')}${addSel}</div>
  <div class="stf">
    <label><span>الدرجة${x.mark ? ' <em class="stown">خاصة</em>' : ''}</span>${inp(`st.${i}.mark`, x.mark || '', { num: 1, type: 'number', ph: String(S.s.mark) + ' (العامة)' })}</label>
    <label class="w2"><span>موعد التسليم</span><input class="in${due ? '' : ' ph'}" type="date" data-k="st.${i}.due" value="${esc(due)}"></label>
  </div>
  <div class="stf q">${f('mc', 'متعدد', d.mc)}${f('mt', 'مزاوجة', d.mt)}${f('tf', 'صح/خطأ', d.tf)}${f('ot', esc(x.otn || d.otn || 'أخرى'), d.ot)}</div>
  <div class="stc-f"><span class="stc-sum">${esc(stDue(x) || 'بدون موعد')} · ${esc(x.mode || d.mode || 'ورقياً')}</span><button class="lnk" type="button" data-act="stPrev" data-i="${i}">👁 معاينة</button><button class="lnk" type="button" data-act="stCopyAll" data-i="${i}">نسخ للكل</button></div>
  </div>`;
}
const ST_OPEN = {}, SD_OPEN = { v: 0 };
document.addEventListener('toggle', e => { const d = e.target; if (!d.dataset) return; if (d.dataset.sto != null) ST_OPEN[d.dataset.sto] = d.open; if (d.classList && d.classList.contains('stdef')) SD_OPEN.v = d.open; }, true);
const ST_KEYS = ['n', 'due', 'mode', 'parts', 'mc', 'mt', 'tf', 'ot', 'otn', 'mark'];
function assignPages(o) {
  const gs = S.s.gs || {}, d = S.s.stDef || {};
  const list = o && o.only != null ? [S.st[o.only]].filter(Boolean) : S.st.filter(x => gOk(o, x.g) && (x.sub || x.t));
  return list.flatMap(x => [x.t, ...(x.co || [])].filter(Boolean).concat(x.t ? [] : ['']).flatMap(tn => {
    const due = stDue(x), mode = x.mode || d.mode || 'ورقياً', parts = x.parts || d.parts || ST_PARTS, mark = x.mark || S.s.mark;
    const others = [x.t, ...(x.co || [])].filter(n => n && n !== tn);
    const v = (k, ph) => x[k] || d[k] ? `<b>${esc(x[k] || d[k])}</b> فقرة` : (ph || '........ فقرة');
    const otn = x.otn || d.otn;
    const letter =
    T([[{ v: `<b style="font-size:14pt">تكليف وضع أسئلة الاختبارات النهائية</b><br>للعام الدراسي ${esc(S.s.yearTxt)} ( الفصل الدراسي ${esc(S.s.sem)} )`, bg: HCOL, cs: 3 }], [L('الأخ المعلم', { w: '22%' }), { v: `<b style="font-size:13.5pt">${esc(tn) || '................................................'}</b>` }, L('وفقه الله', { w: '18%' })]]) + sp(6) +
    `<p class="txt">السلام عليكم ورحمة الله وبركاته</p><p class="txt">نظراً لقرب موعد الاختبارات النهائية للفصل الدراسي ${esc(S.s.sem)}، وبناءً على الصلاحيات الممنوحة لمدير المدرسة، وما تقتضيه مصلحة العمل، واستناداً إلى ما ورد في الدليل التنظيمي للاختبارات النهائية،</p>
    <p class="txt">فقد تم تكليفكم بوضع أسئلة الاختبار الموضحة أدناه بالجدول ( ${esc(mode)} )${others.length ? ` بالمشاركة مع الأستاذ/ ${others.map(esc).join(' والأستاذ/ ')}` : ''} مع مراعاة شروط إعداد أسئلة الاختبارات ووضع نماذج الإجابة، وتسليمها لإدارة المدرسة في موعد أقصاه ${due ? `<b style="white-space:nowrap">${esc(due)}</b>` : '<span style="white-space:nowrap">يوم ..................</span> <span style="white-space:nowrap">الموافق&nbsp;&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;هـ</span>'}، والمطلوب: ( ${esc(parts)} ).</p><p class="txt">وتقبلوا تحياتنا ...</p>` +
    (() => { const sm = S.s.stShowMark !== false; return T([[H('المقرر'), H('الصف'), H('العدد المطلوب'), ...(sm ? [H('درجة الاختبار')] : [])], [Gc(x.g, `<b>${esc(x.sub)}</b>`), GNAME[x.g] ? GNAME[x.g].replace('الصف ', '') : '', `<b>${esc(stCount(x))}</b>`, ...(sm ? [`<b>${esc(mark)}</b>`] : [])]]); })() + sp(6) +
    T([[H('يتم تقسيم درجات الأسئلة وفق التالي :', { cs: 2 })], [v('mc'), 'اختيار من متعدد'], [v('mt'), 'مزاوجة'], [v('tf'), 'صواب وخطأ'], [v('ot'), 'أخرى: ' + (otn ? `<b>${esc(otn)}</b>` : '....................')]]) + sp(12) +
    sigs([['المعلم', tn], ['وكيل الشؤون التعليمية', S.s.eduDep], ['مدير المدرسة', S.s.principal]]);
    if (!gs.include) return [letter];
    if (gs.place === 'inside') return [letter.replace(/<table class="sg"[\s\S]*$/, '') + `<p class="lbl" style="text-align:center">بيان توزيع الدرجات</p>` + gsContent(true) + sp(6) + sigs([['المعلم', tn], ['وكيل الشؤون التعليمية', S.s.eduDep], ['مدير المدرسة', S.s.principal]])];
    return [letter, title('بيان توزيع الدرجات', `مرفق بتكليف وضع أسئلة مادة ${esc(x.sub)} – ${GNAME[x.g]}`) + gsContent(false)];
  }));
}
function completePages(o) {
  return G.filter(g => gOk(o, g)).map(g => {
    const l = S.ta.filter(x => +x.g === g);
    const runs = groupRuns(l, x => x.sub);
    const rows = [[H('المقرر'), H('الشعبة'), H('المعلم'), H('التوقيع', { w: '20%' })]];
    runs.forEach(run => run.items.forEach((x, i) => { const r = []; if (i === 0) r.push(Gc(g, `<b>${esc(run.key)}</b>`, { rs: run.items.length })); r.push({ v: esc(x.sec), st: 'direction:ltr' }, { v: `<b>${esc(x.t)}</b>`, al: 'right' }, ''); rows.push(r); }));
    return title(`إقرار بإنهاء شرح كامل المقرر الدراسي للفصل الدراسي ${esc(S.s.sem)} من العام الدراسي ${esc(S.s.yearTxt)}`, GNAME[g]) +
      `<p class="txt">أُقر أنا المعلم الموقع أدناه بأنني أنهيت تدريس كامل المقررات الدراسية في الوقت المحدد، وعلى ذلك جرى التوقيع.</p>` + T(rows, { cls: 'dense' });
  });
}
function correctPages(o) { return distPages(o); }
const DENS = { cmp: { per: 38, cls: 'cmp' }, mid: { per: 30, cls: 'mid' }, std: { per: 24, cls: 'tall' } };
function densOf() { return DENS[(S.s.taPrint || {}).dens] || DENS.cmp; }
function taSheetPages(o) {
  const op = S.s.taPrint || {}; const D = densOf(); const showH = op.h !== false, showS = op.sign !== false, showN = !!op.note;
  const ncol = 3 + (showH ? 1 : 0) + (showS ? 1 : 0) + (showN ? 1 : 0);
  const head = [H('المقرر', { w: '24%' })]; if (showH) head.push(H('عدد الحصص', { w: '8%' })); head.push(H('الشعبة', { w: '19%' }), H('المعلم')); if (showS) head.push(H('التوقيع', { w: '15%' })); if (showN) head.push(H('ملاحظات', { w: '13%' }));
  // وحدات الطباعة: شريط الصف ثم مجموعات المواد (لا تُقسم المادة بين صفحتين)
  const grades = G.filter(g => gOk(o, g) && S.ta.some(x => +x.g === g));
  const pages = []; let cur = [], used = 0;
  const flush = () => { if (cur.length) pages.push(cur); cur = []; used = 0; };
  grades.forEach(g => {
    if (op.split !== false) flush();
    const runs = groupRuns(S.ta.filter(x => +x.g === g), x => normName(x.sub));
    const firstRun = runs[0] ? runs[0].items.length : 0;
    if (used && used + 1 + firstRun > D.per) flush();
    cur.push({ band: g, cont: false }); used++;
    runs.forEach(r => {
      if (used + r.items.length > D.per && used > 1) { flush(); cur.push({ band: g, cont: true }); used = 1; }
      cur.push({ run: r, g }); used += r.items.length;
    });
  });
  flush();
  if (!pages.length) return ['<p class="txt">لا يوجد إسناد بعد.</p>'];
  return pages.map((pg, pi) => {
    const rows = [head];
    pg.forEach(u => {
      if (u.band) { rows.push([{ v: `<b>${GNAME[u.band]}${u.cont ? ' (تابع)' : ''}</b>`, cs: ncol, bg: GCOL[u.band], st: 'text-align:right;padding-right:10px' }]); return; }
      u.run.items.forEach((x, i) => { const row = []; if (i === 0) row.push(Gc(u.g, `<b>${esc(u.run.items[0].sub)}</b>`, { rs: u.run.items.length })); if (showH) row.push(esc(x.h || '')); row.push({ v: esc(x.sec), st: 'direction:ltr' }, { v: `<b>${esc(x.t)}</b>`, al: 'right' }); if (showS) row.push(''); if (showN) row.push(''); rows.push(row); });
    });
    return title(`${esc(op.title || 'إسناد المعلمين')} للعام الدراسي ${esc(S.s.yearTxt)}`, `الفصل الدراسي ${esc(S.s.sem)}${pages.length > 1 ? ` — صفحة ${pi + 1} من ${pages.length}` : ''}`) + T(rows, { cls: D.cls }) + sp(8) + sigs([['وكيل الشؤون التعليمية', S.s.eduDep], ['مدير المدرسة', S.s.principal]]);
  });
}
function packWeighted(list, cap, wf) { const pages = []; let cur = [], u = 0; list.forEach(x => { const w = wf(x); if (cur.length && u + w > cap) { pages.push(cur); cur = []; u = 0; } cur.push(x); u += w; }); if (cur.length) pages.push(cur); return pages.length ? pages : [[]]; }
function stListPages(o = {}) {
  const D = densOf(), op = S.s.taPrint || {}, out = [];
  const list = S.st.filter(x => gOk(o, x.g) && (x.sub || x.t)).sort((a, b) => gi(a.g) - gi(b.g));
  const build = (a, b, last) => {
    const rows = [[H('م', { w: '5%' }), H('المادة', { w: '22%' }), H('الصف', { w: IS_ADULT ? '12%' : '9%' }), H('المعلم المكلف بوضع الأسئلة'), ...(S.s.stShowMark !== false ? [H('الدرجة', { w: '9%' })] : []), ...(op.sign !== false ? [H('التوقيع', { w: '17%' })] : [])]];
    list.slice(a, b).forEach((x, i) => rows.push([a + i + 1, Gc(x.g, `<b>${esc(x.sub)}</b>`), Gc(x.g, GSHORT[x.g]), { v: `<b>${esc([x.t, ...(x.co || [])].filter(Boolean).join('، '))}</b>`, al: 'right' }, ...(S.s.stShowMark !== false ? [esc(x.mark || S.s.mark)] : []), ...(op.sign !== false ? [''] : [])]));
    return title('معلمو المواد المختبرة (واضعو الأسئلة)', yearLine()) + T(rows, { cls: D.cls }) + (last ? sp(8) + sigs([['وكيل الشؤون التعليمية', S.s.eduDep], ['مدير المدرسة', S.s.principal]]) : '');
  };
  return chunkFit(list.length, build, false);
}
function tListPages() {
  const t = arSort(fxList('tList', S.teachers.filter(Boolean))), D = densOf(), pg = Math.max(1, Math.ceil(t.length / (D.per * 2))), half = Math.max(1, Math.ceil(t.length / (pg * 2))), out = [];
  for (let k = 0; k < Math.max(1, t.length); k += half * 2) {
    const rows = [[H('م', { w: '5%' }), H('اسم المعلم'), H('التوقيع', { w: '14%' }), H('م', { w: '5%' }), H('اسم المعلم'), H('التوقيع', { w: '14%' })]];
    const a = t.slice(k, k + half), b = t.slice(k + half, k + half * 2);
    for (let i = 0; i < Math.max(a.length, b.length); i++) rows.push([a[i] ? k + i + 1 : '', { v: esc(a[i] || ''), al: 'right' }, '', b[i] ? k + half + i + 1 : '', { v: esc(b[i] || ''), al: 'right' }, '']);
    out.push(title('كشف بأسماء المعلمين', yearLine()) + T(rows, { cls: D.cls }));
  }
  return out;
}
function taLoadPages() {
  const m = new Map();
  S.ta.forEach(x => { const k = normName(x.t); if (!m.has(k)) m.set(k, { t: x.t, subs: [], secs: 0, h: 0, hasH: false }); const r = m.get(k); r.subs.push(`${x.sub} (${GSHORT[x.g]})`); const n = x.sec ? x.sec.split('-').filter(Boolean).length : 0; r.secs += n; if (+x.h) { r.h += (+x.h) * Math.max(1, n); r.hasH = true; } });
  const list = [...m.values()].sort((a, b) => b.h - a.h || b.secs - a.secs || a.t.localeCompare(b.t, 'ar'));
  const D = densOf(), out = []; let k = 0;
  packWeighted(list, D.per - 2, r => Math.max(1, Math.ceil([...new Set(r.subs)].join('، ').length / 46))).forEach(part => {
    const rows = [[H('م', { w: '5%' }), H('المعلم', { w: '24%' }), H('المواد المسندة'), H('عدد الشعب', { w: '9%' }), H('مجموع الحصص', { w: '10%' }), H('التوقيع', { w: '13%' })]];
    part.forEach((r, i) => rows.push([k + i + 1, { v: `<b>${esc(r.t)}</b>`, al: 'right' }, { v: esc([...new Set(r.subs)].join('، ')), fs: '9pt', al: 'right' }, r.secs, r.hasH ? `<b>${r.h}</b>` : '—', '']));
    k += part.length;
    out.push(title('نصاب المعلمين من الإسناد', yearLine()) + T(rows, { cls: D.cls }) + `<p class="note">مجموع الحصص = عدد حصص المادة × عدد الشعب المسندة (يظهر عند تعبئة عمود «عدد الحصص» في الإسناد).</p>`);
  });
  return out;
}
const OBS_INSTR = ['التأكد من أن الأسئلة وورقة الإجابة الموزعة تخص الطالب.', 'التأكد من أن الطالب قام بكتابة اسمه على ورقة الأسئلة.', 'يحل الطالب جميع الأسئلة بورقة الأسئلة بقلم أزرق، وبعد مضي نصف ساعة يتم توزيع ورقة الإجابة ليظلل الإجابات بالقلم الرصاص المعتمد من إدارة المدرسة، والتأكد من أن الطالب قام بعملية التظليل لكافة الإجابات.', 'عند انتهاء الطالب من الإجابة تجمع أوراق الأسئلة والإجابات وأقلام الرصاص.', 'التأكد من أن الطالب في مكانه المخصص حسب الكروكي المعلق بالباب.', 'يجب وجود الملاحظ داخل اللجنة قبل دخول الطلاب (بربع ساعة) وعليه أن يأخذ وضعاً مناسباً أثناء الملاحظة.', 'لا ينبغي جلوس الملاحظ في اللجنة حتى خروج آخر طالب، وفي حالة وجود ما يبرر ذلك عليه إبلاغ المشرف فوراً لاستبداله بملاحظ آخر.', 'يجب العمل على إيجاد الهدوء داخل اللجنة والبعد عن الضجيج.', 'ينبغي للملاحظ أن يتصرف بحكمة وأن يأخذ الأمور بروية وأن يبتعد عن الانفعال.', 'عند ملاحظة أي أمر يؤثر على سير الاختبار يقوم الملاحظ بإبلاغ أقرب مسؤول ولا ينشغل عن ملاحظة اللجنة.', 'لا يجوز السماح داخل اللجنة بتبادل الأدوات المكتبية بين الطلاب، أو أوراق الأسئلة أو سواها.', 'ممنوع الانشغال بترتيب أوراق الإجابة وتنظيمها أو أي أمر آخر داخل اللجنة طالما أن فيها طلاباً.', 'لا يسمح الملاحظ بخروج أي طالب من اللجنة قبل مضي نصف الوقت وسماع الجرس، وينبغي أن يتم توقيع الطالب في كشف تسليم أوراق الإجابة على مقعده دون قيامه.', 'الزمن المقرر للإجابة ملك الطالب وعلى الملاحظ تركه حتى نهاية الوقت المقرر لكل مادة.', 'في حالة غياب طالب يتم تظليل ورقة الإجابة بقلم الرصاص في المكان المخصص لذلك وتوضع في ترتيبها مع أوراق الإجابة، ويكتب محضر غياب للطالب المتغيب ويوقع من قبل الملاحظ ومراقب اللجنة ويسلم للكنترول.', 'لا يحق لأحد قراءة أسئلة الاختبار ويجوز ذلك لواضع الأسئلة عند الحاجة وبعد موافقة المشرف على الاختبار.', 'اللجنة تحت مسؤولية الملاحظ وحده وعليه ألا يسمح لأحد بدخولها ما لم تكن له صفة رسمية.', 'عند ملاحظة غش طالب أو محاولته على الملاحظ ضبط وسيلة الغش واستدعاء المشرف على الاختبار لاتخاذ الإجراء المناسب وإعداد المحضر اللازم بهذا الشأن.', 'يجب ترتيب أوراق الإجابة حسب الكشف وكل مرحلة على حدة قبل تسليمها للجنة الكنترول.', 'إذا احتاج أحد الطلاب الذهاب إلى دورة المياه على الملاحظ استدعاء أحد المشرفين على اللجان بعد التأكد من جدية الطالب.', 'يمنع طرد أي طالب من اللجنة عند أي مشكلة وعلى الملاحظ استدعاء المشرف لاتخاذ اللازم.', 'التأكيد على الطلاب بعدم طي أو ثني أوراق الإجابات.'];
function obsInstrPages() {
  const p1 = title('مهام ومسؤوليات ملاحظي اللجان', yearLine()) + `<p class="txt">فيما يلي بعض مهام ومسؤوليات ملاحظي اللجان آمل الاطلاع عليها والتقيد بها :</p><ol class="ins small">${OBS_INSTR.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const t = fxList('obsInstr', S.teachers.filter(Boolean)), half = Math.ceil(t.length / 2), pages = [p1];
  const per = fitPer(half, 26);
  for (let s = 0; s < Math.max(1, half); s += per) {
    const rows = [[H('م', { w: '5%' }), H('اسم المعلم'), H('التوقيع', { w: '14%' }), H('م', { w: '5%' }), H('اسم المعلم'), H('التوقيع', { w: '14%' })]];
    for (let i = s; i < Math.min(half, s + per); i++) { const a = t[i], b = t[i + half]; rows.push([i + 1, { v: esc(a || ''), al: 'right' }, '', b ? i + half + 1 : '', { v: esc(b || ''), al: 'right' }, '']); }
    pages.push(title('أخي المعلم، آمل قراءة تعليمات الملاحظة والتقيد بها أثناء الملاحظة على اللجان') + T(rows, { cls: 'tall' }));
  }
  return pages;
}
function yearRow() { return T([[L('العام الدراسي'), { v: `<b>${esc(S.s.yearTxt)}</b>` }, L('الفصل الدراسي'), { v: `<b>${esc(S.s.sem)}</b>` }, L('الدور'), { v: `<b>${esc(S.s.round)}</b>` }]]); }
/* تاريخ النماذج: اليوم يُترك فارغاً للكتابة، والشهر يُثبَّت من جدول الاختبارات (إن كانت كلها في شهر واحد)، والسنة ثابتة */
function blankDate() {
  const Hs = (S.days || []).filter(d => d && d.g).map(d => toHijri(d.g)), gap = '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;';
  const ys = [...new Set(Hs.map(h => h[0]))], ms = [...new Set(Hs.map(h => h[0] + '-' + h[1]))];
  const y = ys.length === 1 ? ys[0] : ((String(S.s.yearTxt || '').match(/1[34]\d\d/) || [''])[0]), m = ms.length === 1 ? Hs[0][1] : '';
  return `<span style="white-space:nowrap" dir="rtl">${gap}&nbsp;/&nbsp;&nbsp;${m || gap}&nbsp;&nbsp;/&nbsp;&nbsp;${y || gap}&nbsp;هـ</span>`;
}
function auth(roles) { return `<p class="lbl">المصادقة:</p>` + T(roles.map(r => [{ v: 'الاسم:', al: 'right', w: '33%', h: '32px' }, { v: 'الصفة: ' + r, al: 'right', w: '43%', st: 'white-space:nowrap' }, { v: 'التوقيع:', al: 'right', w: '24%' }])); }
function absencePage() {
  return title('محضر غياب طالب عن الاختبار') + yearRow() + sp(8) +
    T([[L('اسم الطالب'), { v: '', cs: 3, h: '30px' }], [L('رقم الجلوس'), '', L('اللجنة'), ''], [L('اليوم'), '', L('التاريخ'), blankDate()], [L('المادة'), '', L('الفترة'), ''], [L('الصف'), '', L('الشعبة'), '']], { cls: 'tall' }) + sp(10) +
    auth(['رئيس لجنة الإشراف والملاحظة', 'عضو لجنة الإشراف والملاحظة', 'ملاحظ اللجنة']) + `<ul class="ins small"><li>يوضع محضر الغياب حسب رقم جلوس الطالب في تسلسل أوراق الإجابة.</li><li>يسجل في بيان الغائبين.</li></ul>`;
}
function violationPage() {
  return title('محضر مخالفة الأنظمة والتعليمات – طالب') + yearRow() + sp(6) +
    T([[L('اليوم'), '', L('التاريخ'), blankDate()], [L('المادة'), '', L('الفترة'), '']], { cls: 'tall' }) + `<p class="lbl">بيانات الطالب:</p>` +
    T([[H('اسم الطالب', { w: '38%' }), H('رقم الجلوس', { w: '16%' }), H('الصف / الشعبة', { w: '22%' }), H('التوقيع', { w: '24%' })], [{ v: '', h: '40px' }, '', '', '']]) + `<p class="lbl">تكرار المخالفة:</p>` +
    T([[H('☐ المرة الأولى'), H('☐ المرة الثانية'), H('☐ المرة الثالثة')]]) + `<p class="lbl">وصف المخالفة: &nbsp;&nbsp; ☐ فردي &nbsp;&nbsp; ☐ جماعي</p>` +
    [0, 1, 2, 3].map(() => '<p class="wline" style="border-bottom:1px dotted #666;height:30px;margin:0">&nbsp;</p>').join('') + auth(['', '', '']) +
    `<ul class="ins small"><li>يوضح مدير المدرسة الإجراء المتخذ نحو المخالفة.</li></ul>`;
}
function dailyAbsPages(o) {
  const days = o.ses && o.ses !== 'all' ? [S.days[+o.ses.split('_')[0]]] : S.days;
  return days.filter(Boolean).map(d => {
    const subs = []; d.p.forEach(p => G.forEach(g => { const sb = (p.s[g] || '').trim(); if (sb) subs.push({ sb, g, per: p }); }));
    return title('كشف الغياب اليومي للطلاب أثناء فترة الاختبارات') +
      T([[H('اليوم'), H('التاريخ'), H('العام الدراسي'), H('الفصل الدراسي'), H('الدور')], [`<b>${dayName(d)}</b>`, `<b style="color:#c00000">${dateTxt(d)}</b>`, esc(S.s.yearTxt), esc(S.s.sem), esc(S.s.round)]]) + sp(6) +
      T([[H('م', { w: '5%' }), H('رقم اللجنة', { w: '9%' }), H('رقم الجلوس', { w: '9%' }), H('اسم الطالب', { w: '30%' }), H('المادة'), H('المرحلة', { w: '8%' }), H('الشعبة', { w: '7%' }), H('سبب الغياب', { w: '16%' })], ...Array.from({ length: 20 }, (_, i) => [i + 1, '', '', '', '', '', '', ''])], { cls: 'tall grow' }) + sp(10) +
      sigs([['وكيل شؤون الطلاب', S.s.stuDep], ['مشرف اللجنة / الدور', 'الاسم: ..................................']]);
  });
}
function late15Page() {
  return title('تعهد طالب تأخر عن الاختبار بما لا يتجاوز خمس عشرة دقيقة') + yearRow() + sp(6) +
    T([[L('اسم الطالب'), { v: '', cs: 3, h: '30px' }], [L('الصف'), '', L('الشعبة'), ''], [L('اليوم'), '', L('التاريخ'), blankDate()], [L('المادة'), '', L('الفترة'), ''], [L('وقت بدء الاختبار'), '', L('وقت حضور الطالب'), ''], [L('مقدار التأخر'), { v: '', cs: 3 }]], { cls: 'tall' }) + sp(10) +
    `<p class="txt">أتعهد أنا الطالب / ${dots(60)} الالتزام بالحضور المبكر أيام الاختبارات وعدم تكرار التأخر، وأُشعرت أنه في حال التكرار يتم حسم درجة من درجات المواظبة عن كل تأخر، وعلى ذلك أوقع: ${dots(30)}</p>` + sp(10) +
    sigs([['رئيس لجنة الإشراف والملاحظة', ''], ['رئيس لجنة التحكم والضبط', '']]) + `<ul class="ins small"><li>يسجل في بيان المتأخرين، وفي حالة التكرار يطبق على الطالب لائحة السلوك والمواظبة.</li></ul>`;
}
function lateMorePage() {
  return title('محضر تأخر طالب عن الاختبار أكثر من خمس عشرة دقيقة وبما لا يتجاوز نصف الزمن') + yearRow() + sp(6) +
    T([[L('اسم الطالب'), { v: '', cs: 3, h: '28px' }], [L('الصف'), '', L('الشعبة'), ''], [L('اليوم'), '', L('التاريخ'), blankDate()], [L('المادة'), '', L('الفترة'), ''], [L('وقت بدء الاختبار'), '', L('وقت حضور الطالب'), ''], [L('مقدار التأخر'), '', L('توقيع الطالب'), ''], [L('اسم الملاحظ'), '', L('توقيع الملاحظ'), '']], { cls: 'tall' }) +
    `<p class="lbl">أسباب التأخر / تكرار التأخر حسب إفادة الطالب / ولي أمره / أوراق رسمية:</p><p class="txt">${dots(140)}</p><p class="txt">${dots(140)}</p>` +
    `<p class="txt">بعد دراسة أسباب التأخر المقدمة من الطالب المذكور أعلاه، وبناءً على ما توصلت له لجنة التحكم والضبط فقد تقرر ما يلي:</p>` +
    T([['☐ قبول عذر الطالب وتصحح أوراق إجابته', '☐ عدم قبول عذر الطالب ولا تعتمد إجابته'], ['☐ يحسم على الطالب درجة من درجات المواظبة', '☐ إجراء آخر: ..............................']]) + sp(8) +
    sigs([['رئيس لجنة التحكم والضبط', ''], ['توقيع الطالب بالعلم', ''], ['توقيع ولي الأمر بالعلم', ''], ['اعتماد مدير المدرسة', S.s.principal]]);
}
function cheatPage() {
  const yr = (String(S.s.yearTxt).match(/\d{4}/) || [''])[0];
  const LB = (v, x = {}) => L(v, Object.assign({ w: '17%' }, x));
  const full = (v, x = {}) => Object.assign({ v, cs: 4, al: 'right' }, x);
  return `<table dir="rtl" border="0" width="100%"><tr><td style="width:30%"></td><td style="width:40%">${T([[{ v: '<b style="font-size:18pt">محضر حالة غش</b>', h: '46px', st: 'border:2px solid #5a9e4b' }]])}</td><td style="width:30%"></td></tr></table>` + sp(10) +
    T([
      [full(`<b>إنه في يوم : ...................................... الموافق : ${blankDate()}</b>`, { h: '34px' })],
      [LB('اسم الطالب'), { v: '', w: '33%' }, LB('الصف / الشعبة'), ''],
      [LB('رقم الجلوس'), '', LB('المادة'), ''],
      [LB('الفصل الدراسي'), `<b>${esc(S.s.sem)}</b>`, LB('العام الدراسي'), `<b>${esc(S.s.yearTxt)}</b>`],
      [LB('رقم اللجنة'), '', LB('الفترة'), ''],
      [full(`<span style="font-size:11pt;line-height:1.9">أقر أنا الطالب المذكور أعلاه بالغش في المادة المذكورة أعلاه وهي المرة ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ) وأتعهد بعدم التكرار أو محاولة الغش في مادة أخرى، حيث إنه تم تنبيهي أن الغش للمرة الأولى يلغي درجات السؤال أو الأسئلة التي ثبت غشي فيها وأُعطى فيها صفراً، وأن الغش للمرة الثانية يلغي اختباري في المادة وأعتبر مكملاً، وفي حالة التكرار للمرة الثالثة أُحرم من دخول الاختبارات في بقية المواد.</span>`, { h: '96px' })],
      [LB('اسم الطالب بخط يده'), '', LB('التوقيع'), ''],
      [full(`<b>نحن الأعضاء بملاحظة ومراقبة اللجنة نحيل الطالب المذكور أعلاه إلى رئيس لجنة الاختبارات لاتخاذ اللازم بعدما ثبت لنا ارتكابه الغش في المادة المذكورة أعلاه:</b><br><u><b>ملاحظة:</b></u><br>${dots(120)}<br>${dots(120)}`, { h: '96px' })],
      [LB('ملاحظ اللجنة'), '', LB('التوقيع'), ''],
      [LB('ملاحظ اللجنة'), '', LB('التوقيع'), ''],
      [LB('مراقب اللجنة'), '', LB('التوقيع'), '']
    ], { cls: 'tall' }) + sp(10) +
    `<p class="lbl">** رأي رئيس لجنة الاختبارات بالمدرسة :</p><p class="txt">${dots(140)}</p><p class="txt">${dots(140)}</p>` + sp(8) +
    T([[{ v: '<b>ملحوظة</b>', bg: LCOL, w: '14%' }, { v: '1ـ يرجى إرفاق الدليل المادي على الغش إن وجد، أو نقله إن كان مكتوباً في مكان يتعذر إرفاقه، ويتم نقله خلف هذه الورقة والتصديق بالتوقيع على النص المكتوب والمنقول من قبل الطالب وملاحظي ومراقب اللجنة، والتنويه عن امتناع الطالب عن التوقيع في حالة رفضه.<br>2ـ تُسلَّم هذه الورقة والدليل المادي لمدير المدرسة لاتخاذ اللازم.', al: 'right', fs: '9.5pt' }]], { cls: 'nogrow' });
}
function lateListPage() {
  return title('بيان بأسماء الطلاب المتأخرين عن الاختبار بما لا يتجاوز خمس عشرة دقيقة') + yearRow() + sp(6) +
    T([[H('م', { w: '4%' }), H('اسم الطالب', { w: '24%' }), H('الصف'), H('الشعبة'), H('اليوم'), H('التاريخ'), H('الفترة'), H('المادة'), H('مقدار التأخر'), H('إيضاحات')], ...Array.from({ length: 18 }, (_, i) => [i + 1, '', '', '', '', '', '', '', '', ''])], { cls: 'tall' });
}
function absBySubPage() {
  const subs = []; S.days.forEach(d => d.p.forEach(p => G.forEach(g => { const s = (p.s[g] || '').trim(); if (s) subs.push(s); })));
  return title('بيان حصر الطلاب الغائبين عن الاختبارات حسب المواد الدراسية') + yearRow() + sp(6) +
    T([[H('م', { w: '5%' }), H('اسم الطالب', { w: '35%' }), H('الصف'), H('الشعبة'), H('رقم الجلوس'), H('المادة')], ...Array.from({ length: 16 }, (_, i) => [i + 1, '', '', '', '', ''])], { cls: 'tall' }) +
    `<p class="lbl">الخلاصة:</p>` + (() => { const u = [...new Set(subs)], per = IS_ADULT ? 9 : 13, ch = []; for (let i = 0; i < Math.max(u.length, 1); i += per) ch.push(u.slice(i, i + per)); return ch.slice(0, IS_ADULT ? 3 : 1).map(c => T([[L('المادة'), ...c.map(s => ({ v: esc(s), fs: '8pt' }))], [L('عدد الغائبين'), ...c.map(() => '')]], { st: 'table-layout:fixed' })).join(sp(4)); })();
}
function errPage(what) {
  return title(`محضر اكتشاف خطأ في ${what}`) + yearRow() + sp(8) +
    `<p class="txt">إنه في يوم ...................... الموافق ${blankDate()} تم اكتشاف خطأ في ${what} لمادة ................................... للصف ............................ الشعبة ................... وذلك في:</p>` +
    T([[H('رقم السؤال'), H('رقم الفقرة'), H('الدرجة'), H('نوع الخطأ', { w: '25%' }), H('الإجراء المتخذ', { w: '30%' })], ...Array.from({ length: 6 }, () => ['', '', '', '', ''])], { cls: 'tall' }) + sp(6) +
    `<p class="lbl">لجنة التصحيح والمراجعة:</p>` + T(['رئيس اللجنة', 'عضواً', 'عضواً'].map(r => [{ v: 'الاسم:', al: 'right', h: '28px' }, { v: 'الصفة: ' + r, al: 'right' }, { v: 'التوقيع:', al: 'right' }])) +
    `<ul class="ins small"><li>وفق ما ورد في الفصل السابع من دليل نظم وإجراءات الاختبارات.</li></ul>`;
}
function subjectPages(o, fn) { return S.st.filter(x => gOk(o, x.g)).map(fn); }
function qDataPage(x) {
  return title('البيانات الأولية لورقة الأسئلة') + yearRow() + sp(8) +
    T([[L('الصف', { w: '30%' }), `<b>${GNAME[x.g]}</b>`], [L('الشعبة'), 'جميع الشعب'], [L('المادة'), `<b>${esc(x.sub)}</b>`], [L('الزمن'), ''], [L('عدد الأسئلة'), ''], [L('عدد الأوراق'), ''], [L('اسم المعلم'), `<b>${esc(x.t)}</b>`], [L('التوقيع'), '']], { cls: 'xtall' });
}
function origEnvPage(x) {
  const box = k => title(k) + T([[L('العام الدراسي', { w: '30%' }), esc(S.s.yearTxt)], [L('الفصل الدراسي'), esc(S.s.sem)], [L('الدور'), '☐ الأول &nbsp;&nbsp; ☐ الثاني'], [L('الأسئلة'), '☐ الأساسية &nbsp;&nbsp; ☐ البديلة'], [L('المادة'), `<b>${esc(x.sub)}</b>`], [L('الصف'), GNAME[x.g]], [L('الشعبة'), 'جميع الشعب'], [L('اسم المعلم'), `<b>${esc(x.t)}</b>`], [L('توقيع المعلم'), '']], { cls: 'tall' });
  return `<div class="env">${box('ظرف أصل الأسئلة')}</div><p class="cut">✂ - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -</p><div class="env">${box('ظرف أصل الإجابة النموذجية')}</div>`;
}
function gradeEstPage(x) {
  return title('بيان تقدير الدرجات') + T([[H('المادة'), H('الصف'), H('الشعب الدراسية')], [`<b>${esc(x.sub)}</b>`, GNAME[x.g], 'جميع الشعب']]) + sp(8) +
    T([[H('رقم السؤال', { rs: 2 }), H('نوع السؤال ( صح أو خطأ ) ( اختيار من متعدد ) ( مقالي ) ...', { rs: 2 }), H('الدرجة المستحقة', { cs: 2 })], [H('رقماً'), H('كتابة')], ...Array.from({ length: 8 }, (_, i) => [i + 1, '', '', '']), [L('المجموع', { cs: 2 }), L(x.mark || S.s.mark), L('')]], { cls: 'tall' }) + sp(12) + sigs([['اسم المعلم', x.t]]);
}
function stuGuidePage() {
  const l = ['التأكد من جدول الاختبارات ومواعيدها وأزمنتها.', 'الدخول إلى لجنة الاختبار مع قرع الجرس الأول لكل فترة.', 'عدم اصطحاب أي ورقة أو دفتر أو كتاب أو مفكرة أو جهاز خازن للمعلومات داخل لجنة الاختبار.', 'عدم الكتابة بالرموز أو التلميح أو التصريح على أي شيء أو مكان كطريقة للغش.', 'يجب إحضار قلم أزرق سائل ومسطرة وممحاة وقلم رصاص وأدوات هندسية حيث لن يسمح بالاستعارة داخل اللجان.', 'عدم الالتفات أو التحدث إلى أي زميل أو مع الملاحظين داخل صالات الاختبار، وتكون ورقة الإجابة والأسئلة على الماصة وعدم رفعها في وضع يسمح لزميل آخر بالاطلاع عليها.', 'عدم كتابة أي عبارات أو مواضيع خارجة عن موضوع المادة على ورقة الإجابة.', 'التزام الهدوء التام واحترام النظام داخل صالات الاختبار وفي فناء المدرسة وممراتها.', 'تكتب الإجابة بالقلم الأزرق السائل، والتأكد من تعبئة بيانات الطالب كالاسم ورقم الجلوس والصف والفترة واليوم والتاريخ على ورقة الإجابة عند بدء الاختبار، وكتابة اسم الطالب كاملاً على ورقة الأسئلة قبل بدء الإجابة.', 'عدم استخدام المزيل لتعديل الإجابة.', 'عندما تتطلب الإجابة بعض الرسومات تكون الرسمة بالقلم الرصاص والبيانات بالقلم الأزرق السائل.', 'الحفاظ على الكتب المدرسية وإعادتها كاملة وسليمة قبل استلام النتيجة.'];
  return title('إرشادات هامة للطلاب', yearLine()) + `<ol class="ins">${l.map(x => `<li>${x}</li>`).join('')}</ol>` + sp(20) + sigs([['إدارة المدرسة', S.s.principal]]);
}

/* ----- عرض النماذج ----- */
/* حرية الأسماء: لكل نموذج فيه أسماء يمكن حذف أي اسم أو إضافة أسماء جديدة دون المساس بالبيانات الأصلية */
const FX_FORMS = { tList: 'المعلمون في الكشف', obsInstr: 'المعلمون الموقّعون على التعليمات', receipt: 'المعلمون في بيان الاستلام', openEnv: 'أعضاء لجنة فتح المظروف', agree: 'المعلمون في محضر الاتفاقية' };
const FX_SES = {}, FX_PER = { openEnv: 1, agree: 1 };
function fxK(id, ses) { return ses ? id + '@' + ses : id; }
function fxOf(id) { S.s.fx = S.s.fx || {}; return S.s.fx[id] || { rm: [], add: [] }; }
/* الاستبعاد والإضافة: على مستوى النموذج كله، أو لفترة بعينها (محضر الفتح والاتفاقية) */
function fxRm(id, n, ses) { const k = normName(n || ''); return (fxOf(id).rm || []).includes(k) || (!!ses && (fxOf(fxK(id, ses)).rm || []).includes(k)); }
/* استبدال اسم معلم بعينه باسم آخر (لهذه الفترة أو لكل الفترات) — يبقى مكانه ومادته كما هي */
function fxName(id, n, ses) { const k = normName(n || ''); const s = ses ? (fxOf(fxK(id, ses)).ren || {})[k] : null; return s || (fxOf(id).ren || {})[k] || n; }
function fxAdds(id, ses) { return (fxOf(id).add || []).concat(ses ? (fxOf(fxK(id, ses)).add || []) : []).filter(x => x && x.n); }
function sesLbl(se) { return `${dayName(se.day)} ${dateShort(se.day)}${se.day.p.length > 1 ? ' — الفترة ' + (se.pi + 1) : ''}`; }
function fxList(id, names) { return names.filter(n => n && !fxRm(id, n)).map(n => fxName(id, n)).concat(fxAdds(id).map(x => x.n)); }
function fxBase(id, ses) {
  const sl = ses ? sessions().filter(x => x.key === ses) : sessions();
  if (id === 'tList' || id === 'obsInstr') return S.teachers.filter(Boolean);
  if (id === 'receipt') return [...new Set(S.st.map(x => x.t).filter(Boolean))];
  if (id === 'openEnv') { const l = S.s.openMembers.map(m => m.n).filter(Boolean); if (S.s.openWithTeachers !== false) sl.forEach(se => sessionSubjects(se).forEach(x => l.push(...subjPeople(x.sub, x.g)))); return [...new Set(l)]; }
  if (id === 'agree') { const l = []; sl.forEach(se => sessionSubjects(se).forEach(x => l.push(...settersOf(x.sub, x.g), ...teachersOfSubject(x.sub, x.g)))); return [...new Set(l)]; }
  return [];
}
/* لوحة الأسماء لكل الفترات: قسم لكل فترة (أسماؤها ✓/✎ وإضافة) — واضحة ومباشرة */
function fxPanelAll(id) {
  const wLbl = id === 'agree' ? 'المادة' : 'العمل / المادة', pool0 = tchAll();
  const sesSel = `<select class="in fxses" data-fxses="${id}"><option value="" selected>كل الفترات</option>${sessions().map(se => `<option value="${se.key}">${esc(sesLbl(se))}</option>`).join('')}</select>`;
  const secs = sessions().map(se => { const ses = se.key, key = fxK(id, ses), base = fxBase(id, ses), own = fxOf(key), ownAdd = (own.add || []).filter(x => x && x.n), gl = fxOf(id);
    const isRm = n => fxRm(id, n, ses), glRm = n => (gl.rm || []).includes(normName(n)); const subs = sessionSubjects(se).map(x => x.sub).filter((v, i, a) => a.indexOf(v) === i).join('، ');
    const pool = pool0.filter(n => !base.includes(n) && !fxAdds(id, ses).some(x => x.n === n)); const shown = base.filter(n => !isRm(n)).length + fxAdds(id, ses).length;
    return `<div class="fxsec"><div class="fxsh"><b>${esc(sesLbl(se))}</b><small>${esc(subs)}</small><span class="fxn">${shown}</span></div><div class="chips fxc">${base.map(n => glRm(n) ? `<span class="chip off">${esc(n)}</span>` : `<span class="fxit${isRm(n) ? ' off' : ''}"><button type="button" class="chip${isRm(n) ? ' off' : ' on'}" data-act="fxTog" data-fx="${key}" data-n="${esc(n)}">${isRm(n) ? '↺ ' : '✓ '}${fxName(id, n, ses) !== n ? `<s>${esc(n)}</s> ← <b>${esc(fxName(id, n, ses))}</b>` : esc(n)}</button>${isRm(n) ? '' : `<button type="button" class="fxren" data-act="fxRen" data-fx="${key}" data-n="${esc(n)}" title="تغيير الاسم">✎</button>`}</span>`).join('')}${ownAdd.map((x, j) => `<span class="chip on add">➕ ${esc(x.n)}${x.w ? ` <small>(${esc(x.w)})</small>` : ''}<button type="button" class="x" data-act="fxDel" data-fx="${key}" data-j="${j}" title="حذف">×</button></span>`).join('')}</div>
      <div class="fxadd"><select class="in" data-fxadd="${key}"><option value="">➕ إضافة اسم لهذه الفترة…</option>${pool.map(n => `<option>${esc(n)}</option>`).join('')}<option value="__new">✎ كتابة اسم جديد…</option></select><input class="in" id="fxw_${key.replace('@', '_')}" placeholder="${wLbl} (اختياري)" style="max-width:11rem">${(own.rm || []).length || ownAdd.length || Object.keys(own.ren || {}).length ? `<button type="button" class="btn sm ghost" data-act="fxReset" data-fx="${key}">استعادة الأصل</button>` : ''}</div></div>`; }).join('');
  return `<div class="fxp fxall"><div class="fxh">👥 ${FX_FORMS[id]} ${sesSel}<small class="mut">كل فترة في قسمها: اضغط الاسم لحذفه أو إرجاعه، ✎ لتغييره، ➕ لإضافة اسم</small></div>${secs}</div>`;
}
function fxPanel(id) {
  if (!FX_FORMS[id]) return '';
  if (FX_PER[id] && !(sessions().some(x => x.key === FX_SES[id])) && sessions().length) return fxPanelAll(id);
  const ses = FX_PER[id] && sessions().some(x => x.key === FX_SES[id]) ? FX_SES[id] : '', key = fxK(id, ses);
  const base = fxBase(id, ses), own = fxOf(key), ownAdd = (own.add || []).filter(x => x && x.n), gl = ses ? fxOf(id) : null;
  const isRm = n => fxRm(id, n, ses), glRm = n => !!gl && (gl.rm || []).includes(normName(n));
  const shown = base.filter(n => !isRm(n)).length + fxAdds(id, ses).length;
  const pool = tchAll().filter(n => !base.includes(n) && !fxAdds(id, ses).some(x => x.n === n));
  const wLbl = id === 'agree' ? 'المادة' : id === 'openEnv' ? 'العمل' : id === 'receipt' ? 'المادة' : '';
  const sesSel = FX_PER[id] ? `<select class="in fxses" data-fxses="${id}"><option value="">كل الفترات</option>${sessions().map(se => `<option value="${se.key}"${se.key === ses ? ' selected' : ''}>${esc(sesLbl(se))}</option>`).join('')}</select>` : '';
  return `<div class="fxp"><div class="fxh">👥 ${FX_FORMS[id]} <b>${shown}</b> ${sesSel}<small class="mut">${ses ? 'لهذه الفترة فقط' : 'لكل الفترات'} — اضغط الاسم لحذفه أو إرجاعه، و✎ لتغييره، و➕ لإضافة اسم</small></div>
  <div class="chips fxc">${base.map(n => glRm(n) ? `<span class="chip off" title="مستبعد من كل الفترات">${esc(n)}</span>` : `<span class="fxit${isRm(n) ? ' off' : ''}"><button type="button" class="chip${isRm(n) ? ' off' : ' on'}" data-act="fxTog" data-fx="${key}" data-n="${esc(n)}" title="${isRm(n) ? 'إرجاع' : 'حذف من النموذج'}">${isRm(n) ? '↺ ' : '✓ '}${fxName(id, n, ses) !== n ? `<s>${esc(n)}</s> ← <b>${esc(fxName(id, n, ses))}</b>` : esc(n)}</button>${isRm(n) ? '' : `<button type="button" class="fxren" data-act="fxRen" data-fx="${key}" data-n="${esc(n)}" title="تغيير الاسم">✎</button>`}</span>`).join('') || '<span class="mut">لا توجد أسماء من البيانات</span>'}
  ${(ses ? (gl.add || []).filter(x => x && x.n).map(x => `<span class="chip on add">➕ ${esc(x.n)} <small>(كل الفترات)</small></span>`).join('') : '')}
  ${ownAdd.map((x, j) => `<span class="chip on add">➕ ${esc(x.n)}${x.w ? ` <small>(${esc(x.w)})</small>` : ''}<button type="button" class="x" data-act="fxDel" data-fx="${key}" data-j="${j}" title="حذف">×</button></span>`).join('')}</div>
  <div class="fxadd"><select class="in" data-fxadd="${key}"><option value="">➕ إضافة اسم…</option>${pool.map(n => `<option>${esc(n)}</option>`).join('')}<option value="__new">✎ كتابة اسم جديد…</option></select>${wLbl ? `<input class="in" id="fxw_${key.replace('@', '_')}" placeholder="${wLbl} (اختياري)" style="max-width:11rem">` : ''}
  ${(own.rm || []).length || ownAdd.length || Object.keys(own.ren || {}).length ? `<button type="button" class="btn sm ghost" data-act="fxReset" data-fx="${key}">استعادة الأسماء الأصلية</button>` : ''}${base.length ? `<button type="button" class="btn sm ghost" data-act="fxNone" data-fx="${key}">استبعاد الكل</button>` : ''}</div></div>`;
}
function qbar(id, label, extra = '', opts) {
  const od = opts ? ` data-o='${esc(JSON.stringify(opts))}'` : '';
  const fd = FORMS.find(x => x.id === id); if (fd && (fd.opts || []).includes('grade') && !(opts && opts.g)) extra = gradeChips(QG[id], 'qG', id) + extra;
  const dl = false ? `<div class="qdate"><span>⏳ آخر موعد لتسليم الأسئلة</span><input class="in" type="date" data-dl="1" value="${esc(S.s.deadlineIso || '')}">${S.s.deadline ? `<b class="fdv">${esc(S.s.deadline)}</b>` : '<small class="mut">يُطبع خطاً فارغاً إن لم يُحدَّد</small>'}</div>` : '';
  const optsHtml = fdCtl(id) + dl, sum = [fdText(id) ? '📅 ' + fdText(id) : ''].filter(Boolean).join(' · '), ok = id + (opts && opts.li != null ? opts.li : '');
  /* شريط واحد نظيف: الاسم + زر المعاينة + «⚙ خيارات» مطوية تضم التاريخ والعنوان والتواقيع والأسماء */
  const isF = FORMS.some(f => f.id === id), hasFx = !!FX_FORMS[id];
  const fxn = hasFx ? ((fxOf(id).rm || []).length + fxAdds(id).length) : 0, sgc = isF && ((S.s.sg || {})[id] || Object.keys((S.s.ttl || {})[id] || {}).length);
  const tags = [sum, fxn ? '👥 أسماء معدّلة' : '', sgc ? '✎ عنوان/تواقيع معدّلة' : '', CV[id] && S.s[CV_KEY[id]] ? '✎ التصميم معدّل' : ''].filter(Boolean).join(' · ');
  const body = (optsHtml ? `<div class="qsec">${optsHtml}</div>` : '') + (isF ? `<div class="qsec tsp" data-tsp="${id}"><div class="qsh">✎ العنوان والتواقيع</div><div class="tspb"></div></div>` : '') + (CV[id] ? `<div class="qsec">${cvPanel(id)}</div>` : '') + (hasFx && !FX_PER[id] ? `<div class="qsec">${fxPanel(id)}</div>` : '');
  return `<div class="qbar q1"><span class="qlbl">${label}</span>${extra}<span class="sp1"></span>${PV_EDIT[id] && PV_EDIT[id] !== TAB ? `<button class="btn sm ghost qed" data-tab="${PV_EDIT[id]}" type="button" title="البيانات التي يُبنى عليها هذا النموذج">✎ ${PV_EDIT[id] === 'assign' ? 'الأسماء والمواد' : 'تعديل البيانات'}</button>` : ''}<button class="btn pri qgo" data-act="qopen" data-form="${id}"${od} type="button">🖨 معاينة وطباعة</button>${body ? `<details class="qopt" data-qo="${ok}"${QOPEN[ok] ? ' open' : ''}><summary>⚙ خيارات النموذج${tags ? ` <b>${esc(tags)}</b>` : ''}</summary><div class="qopts">${body}</div></details>` : ''}</div>` + (FX_PER[id] ? `<div class="fxinl" data-fxinl="${id}">${fxPanel(id)}</div>` : '');
}
let PV = null; var QOPEN = {}, PVCOLS = false;
/* اختيار الخانات (الأعمدة) قبل الطباعة: تُخفى الأعمدة المختارة من كل جداول النموذج، ويُحفظ الاختيار لكل نموذج */
function colKey(name) { return String(name || '').replace(/ - [^-]*$/, '').trim(); }
function colsHidden(name) { return ((S.s.colsHide || {})[colKey(name)] || []); }
function isHeadCell(c) { return c.tagName === 'TH' || /background:\s*#d9e2f3/i.test(c.getAttribute('style') || ''); }
function tGrid(t) { const g = []; Array.from(t.rows).forEach((tr, r) => { g[r] = g[r] || []; let c = 0; Array.from(tr.cells).forEach(td => { while (g[r][c]) c++; const cs = td.colSpan || 1, rs = td.rowSpan || 1; for (let i = 0; i < rs; i++) for (let j = 0; j < cs; j++) { g[r + i] = g[r + i] || []; g[r + i][c + j] = td; } c += cs; }); }); return g; }
function headRows(t) { const out = []; for (const tr of Array.from(t.rows)) { if (tr.cells.length && Array.from(tr.cells).every(isHeadCell)) out.push(tr); else break; } return out; }
function colsOf(groups) { const out = [], tmp = document.createElement('div');
  groups.slice(0, 4).forEach(g => g.pages.slice(0, 2).forEach(pg => { tmp.innerHTML = pg; $$('table.t', tmp).forEach(t => headRows(t).forEach(tr => Array.from(tr.cells).forEach(c => { const x = c.textContent.replace(/\s+/g, ' ').trim(); if ((c.colSpan || 1) === 1 && x && x.length <= 40 && !out.includes(x)) out.push(x); }))); }));
  return out; }
function dropCols(html, hide) {
  if (!hide.length) return html; const tmp = document.createElement('div'); tmp.innerHTML = html;
  $$('table.t', tmp).forEach(t => { const hr = headRows(t); if (!hr.length) return; const g = tGrid(t), rows = Array.from(t.rows), cols = new Set();
    hr.forEach(tr => { const r = rows.indexOf(tr); (g[r] || []).forEach((c, ci) => { if (c && (c.colSpan || 1) === 1 && hide.includes(c.textContent.replace(/\s+/g, ' ').trim())) cols.add(ci); }); });
    const ncol = Math.max(...g.map(r => r.length)); if (!cols.size || cols.size >= ncol) return;
    [...cols].sort((x, y) => y - x).forEach(ci => { const seen = new Set(); g.forEach(r => { const c = r[ci]; if (!c || seen.has(c)) return; seen.add(c); if ((c.colSpan || 1) > 1) c.colSpan -= 1; else c.remove(); }); });
  });
  return tmp.innerHTML;
}
function applyCols(groups, name) { const h = colsHidden(name); return h.length ? groups.map(g => Object.assign({}, g, { pages: g.pages.map(p => dropCols(p, h)) })) : groups; }
const PV_EDIT = { complete: 'assign', taSheet: 'assign', taLoad: 'assign', srcTA: 'assign', correct: 'assign', planCom: 'plan', planAll: 'plan', planRoles: 'plan', planOrg: 'plan', schedule: 'schedule', assign: 'staff', stList: 'staff', receipt: 'staff', openEnv: 'settings', agree: 'settings', tList: 'files', obsInstr: 'files', comPlaces: 'committees', comCounts: 'committees' };
function tspFill(d) {
  const id = d.dataset.tsp, f = FORMS.find(x => x.id === id); if (!f) return;
  if (!TTL_SEEN[id] && !SIG_SEEN[id]) { try { buildForm(f, {}); } catch (e) { } }
  const ttl = [...(TTL_SEEN[id] || [])].filter(t => t && !/<(table|div)/.test(t)).slice(0, 6), ov = (S.s.ttl || {})[id] || {};
  const sg = ((S.s.sg || {})[id]) || SIG_SEEN[id] || [], cust = !!((S.s.sg || {})[id]);
  const strip = t => t.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
  d.querySelector('.tspb').innerHTML = `${ttl.length ? `<div class="tsh">عنوان النموذج</div>${ttl.map(t => `<input class="in" data-tt="${esc(id)}" data-orig="${esc(t)}" value="${esc(ov[t] || strip(t))}" placeholder="${esc(strip(t))}">`).join('')}` : ''}
    <div class="tsh">التواقيع أسفل النموذج ${cust ? '<span class="badge">معدّلة</span>' : ''}</div>
    ${sg.map((x, j) => `<div class="tsr"><input class="in" data-sg="${esc(id)}" data-j="${j}" data-p="0" value="${esc(x[0])}" placeholder="المنصب"><input class="in" data-sg="${esc(id)}" data-j="${j}" data-p="1" value="${esc(x[1] || '')}" placeholder="الاسم"><span class="inact"><button type="button" class="pmv" data-act="sgMv" data-fx="${esc(id)}" data-j="${j}" data-d="-1"${j ? '' : ' disabled'}>▲</button><button type="button" class="x" data-act="sgDel" data-fx="${esc(id)}" data-j="${j}" title="حذف">×</button></span></div>`).join('') || '<p class="mut">لا توجد تواقيع في هذا النموذج.</p>'}
    <div class="acts wrap"><button type="button" class="btn sm ghost" data-act="sgAdd" data-fx="${esc(id)}">＋ توقيع</button>${cust || Object.keys(ov).length ? `<button type="button" class="btn sm ghost" data-act="tsReset" data-fx="${esc(id)}">استعادة الأصل</button>` : ''}</div>`;
}
const TSP_OPEN = {};
document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.qo != null) { QOPEN[d.dataset.qo] = d.open; if (d.open) $$('.tsp', d).forEach(tspFill); } }, true);
function sgEdit(id) { S.s.sg = S.s.sg || {}; if (!S.s.sg[id]) S.s.sg[id] = (SIG_SEEN[id] || []).map(x => [x[0], x[1]]); return S.s.sg[id]; }
/* تعديل الأسماء من داخل المعاينة مباشرة: يتحدث النموذج المعروض فوراً */
let PVNAMES = null, PVOFF = false;
/* المسؤولون (المدير والوكلاء): تعديل سريع من المعاينة — يسري على كل النماذج فوراً */
function offPanel() {
  const f = (k, l) => `<label><span>${l}</span><input class="in" data-off="${k}" value="${esc(S.s[k] || '')}" placeholder="الاسم"></label>`;
  return `<div class="offp"><b>👤 المسؤولون في التواقيع</b><small>يُحفظ ويسري على كل النماذج</small>${f('principal', 'مدير المدرسة')}${f('eduDep', 'وكيل الشؤون التعليمية')}${f('stuDep', 'وكيل شؤون الطلاب')}</div>`;
}
let PVENV = false;
function pvEnvBar() { const b = $('#pvEnv'), box = $('#pvEnvBox'); if (!b || !box) return; b.hidden = !(PV && PV.src && CV[PV.src.fid]); b.classList.toggle('on', PVENV && !b.hidden); const show = PVENV && !b.hidden; box.hidden = !show; box.innerHTML = show ? cvPanel(PV.src.fid) : ''; }
function pvOffBar() { const b = $('#pvOff'), box = $('#pvOffBox'); if (!b || !box) return; b.hidden = !(PV && PV.src && PV.src.rebuild); const show = PVOFF && !b.hidden; box.hidden = !show; if (!show) box.innerHTML = ''; else if (!box.querySelector('.offp')) box.innerHTML = offPanel(); }
function pvNamesBar() {
  const btn = $('#pvNames'), box = $('#pvNamesBox'); if (!btn || !box) return;
  const ok = !!(PV && PV.src && FX_FORMS[PV.src.fid]); btn.hidden = !ok; const show = ok && (PVNAMES === null ? !!FX_PER[PV.src.fid] : PVNAMES); btn.classList.toggle('on', !!show);
  if (!show) { box.hidden = true; box.innerHTML = ''; return; }
  const id = PV.src.fid; if (FX_PER[id] && PV.src.ses && PV.fxInit !== PV.src.ses) { FX_SES[id] = PV.src.ses; PV.fxInit = PV.src.ses; }
  box.hidden = false; box.innerHTML = fxPanel(id);
}
function pvRefresh() { if (!PV || !PV.src || !PV.src.rebuild || $('#pvModal').hidden) return; const y = $('#pvBody').scrollTop, g = PV.src.rebuild(); if (!g || !g.length) return; openPreview(g, PV.name); $('#pvBody').scrollTop = y; }
/* ===== العرض المبسّط: كل قسم بطاقة تُفتح بلمسة — نظرة شاملة على عناوين الصفحة دون ازدحام ===== */
var ACC = {}; function simpleOn() { try { return localStorage.getItem(BASE_KEY + '-simple') !== '0'; } catch (e) { return true; } }
function accKey(c) { const h = c.querySelector(':scope > h2'); return TAB + '|' + (h ? h.textContent.replace(/[\d\s؟?]+/g, '').slice(0, 40) : ''); }
function accApply() {
  document.body.classList.toggle('simple', simpleOn()); if (!simpleOn()) return;
  const cards = $$('#main .sbody > section.card').filter(c => c.querySelector(':scope > h2') && !c.hidden && !c.closest('[hidden]') && c.style.display !== 'none');
  let first = true;
  cards.forEach(c => { const k = accKey(c); c.classList.add('acc'); if (ACC[k] === undefined) ACC[k] = first; first = false; c.classList.toggle('closed', !ACC[k]);
    const h = c.querySelector(':scope > h2'); if (!h.dataset.accb) { h.dataset.accb = 1; h.setAttribute('role', 'button'); h.tabIndex = 0; } });
  const n = cards.length, nc = cards.filter(c => c.classList.contains('closed')).length, bar = $('#accBar');
  if (bar) bar.remove();
  if (n > 1) { const sb = $('#main .sbody'), t = document.createElement('div'); t.id = 'accBar'; t.className = 'accbar';
    t.innerHTML = `<span>${n} أقسام</span><button type="button" class="lnk" data-act="accAll" data-v="1">فتح الكل</button><button type="button" class="lnk" data-act="accAll" data-v="0">طيّ الكل</button>`;
    const anchor = cards[0]; anchor.parentNode.insertBefore(t, anchor); }
}
document.addEventListener('click', e => { const h = e.target.closest('body.simple section.card.acc > h2'); if (!h || e.target.closest('button,a,input,select,label')) return; const c = h.parentElement, k = accKey(c); ACC[k] = c.classList.contains('closed'); c.classList.toggle('closed', !ACC[k]); if (ACC[k]) setTimeout(() => c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('section.card.acc > h2')) { e.preventDefault(); e.target.click(); } });
function pvEditBtn() { const b = $('#pvEdit'); if (b) b.hidden = !(PV && PV_EDIT[PV.fid]); }
function pvColsBar() {
  const box = $('#pvCols'); if (!box) return; if (!PV || !PVCOLS) { box.hidden = true; return; }
  const all = colsOf(PV.orig), h = colsHidden(PV.name);
  box.hidden = false;
  box.innerHTML = all.length ? `<span class="pvcl">الخانات المطبوعة — اضغط لإظهار أو إخفاء:</span>${all.map(c => `<button type="button" class="chip${h.includes(c) ? ' off' : ' on'}" data-act="pvCol" data-v="${esc(c)}">${h.includes(c) ? '✕ ' : '✓ '}${esc(c)}</button>`).join('')}${h.length ? '<button type="button" class="chip" data-act="pvColAll">إظهار الكل</button>' : ''}` : '<span class="pvcl">لا توجد جداول بخانات قابلة للإخفاء في هذا النموذج</span>';
}
function openPreview(groups, name, orig) {
  orig = orig || groups; groups = applyCols(orig, name);
  const pages = groups.flatMap(g => g.pages.map(pg => ({ pg, land: !!g.land })));
  if (!pages.length) return toast('لا توجد بيانات تطابق اختيارك — جرّب اختيار صف أو مسار آخر', true);
  const z = PV && PV.name === name ? PV.z : 0, src = orig.__src || null; PV = { groups, orig, name, pages, z, src, fid: src ? src.fid : undefined }; pvColsBar(); pvNamesBar(); pvOffBar(); pvEnvBar(); pvEditBtn();
  $('#pvTitle').textContent = name.replace(/ - [^-]*$/, '');
  $('#pvCount').textContent = `${pages.length} صفحة`;
  const LIM = window.PV_LIM || 40;
  $('#pvBody').innerHTML = pages.slice(0, LIM).map((x, i) => `<div class="pvp"><span class="pvn">${i + 1}</span>${pageWrap(x.pg, x.land)}</div>`).join('') + (pages.length > LIM ? `<div class="emptyp">تعرض المعاينة أول ${LIM} صفحة؛ الطباعة والتحميل تشمل جميع الصفحات (${pages.length}).</div>` : '');
  $('#pvModal').hidden = false; document.body.classList.add('noscroll');
  waitImgs($('#pvBody')).then(() => { const els = $$('#pvBody .page'); layoutPages(els); const sc = fitScales(els); els.forEach((p, i) => { if (p.classList.contains('raw')) sc[i] = 1; p.dataset.fit = sc[i]; p.classList.toggle('fitted', sc[i] < 1); }); pvFit(); });
  pvFit();
}
function pvFit() {
  if (!PV) return; const w = $('#pvBody').clientWidth - 24;
  $$('#pvBody .page').forEach(p => { const pw = p.classList.contains('land') ? 1123 : 794; const sc = Math.min(PV.z ? PV.z : 1, PV.z ? 9 : (w / pw)); const f = +(p.dataset.fit || 1);
    /* صفحات ملف الإنجاز ثابتة المقاس: تُصغَّر بالتحويل بدل zoom لأن Safari على الآيفون لا يطبّق zoom على محتواها */
    if (p.classList.contains('raw')) { const ph = 794, pp = p.parentNode; p.style.zoom = ''; p.style.transformOrigin = 'top right'; p.style.transform = sc === 1 ? '' : `scale(${sc})`; p.style.margin = '0'; p.style.position = 'absolute'; p.style.top = '0'; p.style.right = '0'; if (pp) { pp.style.width = Math.round(pw * sc) + 'px'; pp.style.height = Math.round(ph * sc) + 'px'; pp.style.marginInline = 'auto'; pp.style.marginBottom = '22px'; pp.style.flex = 'none'; } return; }
    p.style.zoom = sc * (f < 1 ? f : 1); });
}
function closePreview() { $('#pvModal').hidden = true; $('#pvBody').innerHTML = ''; document.body.classList.remove('noscroll'); PV = null; }
function qopts(b) { let o = {}; try { o = b.dataset.o ? JSON.parse(b.dataset.o) : {}; } catch (e) { o = {}; } const id = b.dataset.form; if (id && QG[id] && QG[id].length) o.g = QG[id]; return o; }
/* اختيار الصفوف للطباعة: جميع الصفوف أو أي مجموعة منها */
const QG = {};
function gSel(o) { const v = o && o.g; if (v == null || v === '' || v === 'all') return G.slice(); const r = (Array.isArray(v) ? v : String(v).split(',')).map(Number).filter(g => G.includes(g)); return r.length ? r : G.slice(); }
function gOk(o, g) { return gSel(o).includes(+g); }
const GORD = { 1: 'الأول', 2: 'الثاني', 3: 'الثالث' };
function gradeChips(cur, act, id) {
  if (IS_ADULT) { const sel = cur && cur.length && cur !== 'all' ? gSel({ g: cur }) : [], all = !sel.length || sel.length === G.length;
    const stOn = s => !all && stageG(s).every(g => sel.includes(g)), one = !all && STG_ORDER.find(s => sel.every(g => stageG(s).includes(g)));
    return `<span class="gchips" role="group" aria-label="المراحل والصفوف" data-form="${id}"><button type="button" class="gchip all${all ? ' on' : ''}" data-act="${act}" data-v="all" data-form="${id}" aria-pressed="${all}">جميع المراحل</button>${STG_ORDER.map(s => `<button type="button" class="gchip stg${stOn(s) || one === s ? ' on' : ''}" style="--gc:${EDU_STAGES[s].c}22" data-act="${act}" data-v="${s}" data-form="${id}" aria-pressed="${stOn(s)}">${EDU_STAGES[s].a}</button>`).join('')}${one ? `<span class="gsub">${stageG(one).map(g => `<button type="button" class="gchip${sel.includes(g) ? ' on' : ''}" style="--gc:${GCOL[g]}" data-act="${act}" data-v="${g}" data-form="${id}">${GORD_[gNo(g)]}</button>`).join('')}</span>` : ''}</span>`; }
  const sel = cur && cur.length && cur !== 'all' ? gSel({ g: cur }) : [], all = !sel.length || sel.length === G.length;
  return `<span class="gchips" role="group" aria-label="الصفوف المطبوعة" data-form="${id}"><button type="button" class="gchip all${all ? ' on' : ''}" data-act="${act}" data-v="all" data-form="${id}" aria-pressed="${all}">جميع الصفوف</button>${G.map(g => { const on = !all && sel.includes(g); return `<button type="button" class="gchip${on ? ' on' : ''}" style="--gc:${GCOL[g]}" data-act="${act}" data-v="${g}" data-form="${id}" aria-pressed="${on}">${GORD[g]}</button>`; }).join('')}</span>`;
}
function toggleG(cur, v) {
  if (v === 'all') return [];
  if (EDU_STAGES[v]) { let s = cur && cur.length && cur !== 'all' ? gSel({ g: cur }) : []; if (s.length === G.length) s = []; const sg = stageG(v); const has = sg.every(g => s.includes(g)); s = has ? s.filter(g => !sg.includes(g)) : [...new Set([...s, ...sg])]; s.sort((a, b) => a - b); return s.length === G.length ? [] : s; }
  let s = cur && cur.length && cur !== 'all' ? gSel({ g: cur }) : []; if (s.length === G.length) s = [];
  s = s.includes(+v) ? s.filter(x => x !== +v) : [...s, +v].sort((a, b) => a - b);
  return s.length === G.length ? [] : s;
}
function groupsOf(id, o) { const f = FORMS.find(x => x.id === id); const g = [{ land: f.land, pages: buildForm(f, o || {}), t: f.t }]; g.__src = { fid: id, rebuild: () => groupsOf(id, o), ses: o && o.ses && o.ses !== 'all' ? o.ses : '' }; return g; }
function formDef() { return FORMS.find(f => f.id === FORM) || FORMS[0]; }
/* قائمة النماذج: بحث فوري، مجموعات قابلة للطي، مفضلة، وتثبيت موضع التمرير عند التنقل */
var FL_ST = null, FL_TAB = '';
var FL = (() => { let o = {}; try { o = JSON.parse(localStorage.getItem('balat-exams-v1-fl') || '{}'); } catch (e) { } return { q: '', fold: o.fold || {}, fav: o.fav || [] }; })();
function flSave() { try { localStorage.setItem('balat-exams-v1-fl', JSON.stringify({ fold: FL.fold, fav: FL.fav })); } catch (e) { } }
function fBtn(x, inFav) { const on = x.id === FORM, fv = FL.fav.includes(x.id);
  return `<button type="button" class="fbtn${on ? ' on' : ''}" data-act="form" data-v="${x.id}"${on && !inFav ? ' aria-current="true"' : ''} data-s="${esc(normName(x.t + ' ' + (x.grp || '')))}"><span class="ft">${x.t}</span>${x.land ? '<small>أفقي</small>' : ''}<i class="fst${fv ? ' on' : ''}" data-act="flFav" data-v="${x.id}" title="${fv ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}">${fv ? '★' : '☆'}</i></button>`; }
function flFilter() {
  const L = document.getElementById('flist'); if (!L) return; const q = normName(FL.q || '').trim(), W = q ? q.split(' ') : [];
  let n = 0; L.querySelectorAll('.fgi').forEach(g => { let k = 0; g.querySelectorAll('.fbtn').forEach(b => { const ok = !W.length || W.every(w => b.dataset.s.includes(w)); b.hidden = !ok; if (ok) k++; });
    const h = L.querySelector(`.fgrp[data-g="${CSS.escape(g.dataset.g)}"]`); const hide = W.length && !k; g.classList.toggle('srch', !!W.length); if (h) h.hidden = !!hide; g.hidden = !!hide; if (g.dataset.g !== '★') n += k; });
  const c = document.getElementById('flCnt'); if (c) c.textContent = W.length ? n + ' / ' + FORMS.length : '';
  const no = document.getElementById('flNone'); if (no) no.hidden = !W.length || n > 0;
}
function flReveal(smooth) { const L = document.getElementById('flist'), a = L && L.querySelector('.fbtn[aria-current="true"]') || (L && L.querySelector('.fbtn.on')); if (!a) return;
  const lr = L.getBoundingClientRect(), r = a.getBoundingClientRect(); if (r.top < lr.top + 90 || r.bottom > lr.bottom - 8) L.scrollTo({ top: L.scrollTop + (r.top - lr.top) - L.clientHeight / 2 + r.height / 2, behavior: smooth ? 'smooth' : 'auto' }); }
function formGo(id) {
  const L = document.getElementById('flist'), st = L ? L.scrollTop : 0, wy = scrollY;
  FORM = id; FO = {}; try { localStorage.setItem(LS_KEY + '-form', FORM); } catch (x) { }
  render();
  const L2 = document.getElementById('flist'); if (L2) { L2.scrollTop = st; flReveal(true); }
  const m = document.querySelector('.fmain'); if (m) { const t = m.getBoundingClientRect().top; if (t < 0 || wy > 0) window.scrollTo({ top: Math.max(0, scrollY + t - 70), behavior: 'auto' }); }
}
/* ===== ملف اطلاع المشرف: صفحة واحدة من كل نموذج في ملف واحد ===== */
const SUP_DEF = ['comCounts', 'cheat', 'dailyAbs', 'obsTable', 'absence', 'schedule', 'sticker', 'agree', 'ysCom', 'viCom'];
let SUP_OPEN = false;
function supSel() { return S.s.supSel || SUP_DEF.filter(id => FORMS.some(f => f.id === id && !f.hide)); }
function supOk(f) { return !(f.needs === 'dist' && !S.distributed); }
function supBox() {
  if (!SUP_OPEN) return ''; const sel = new Set(supSel()), grps = []; FORMS.filter(f => !f.hide).forEach(f => { let g = grps.find(x => x.key === f.grp); if (!g) grps.push(g = { key: f.grp, items: [] }); g.items.push(f); });
  const so = S.s.supOpt || { cov: 1, num: 1 };
  return `<div class="card supb"><div class="suph"><b>📁 ملف اطلاع المشرف</b><small>صفحة واحدة فقط من كل نموذج تختاره — في ملف واحد مرتب</small><button type="button" class="mpx" data-act="supToggle" title="إغلاق">✕</button></div>
    <div class="acts wrap"><button type="button" class="btn sm ghost" data-act="supPick" data-v="def">★ الأساسية للمشرف</button><button type="button" class="btn sm ghost" data-act="supPick" data-v="all">☑ الكل</button><button type="button" class="btn sm ghost" data-act="supPick" data-v="none">☐ لا شيء</button><span class="supn"><b id="supN">${sel.size}</b> نموذج = <b>${sel.size}</b> صفحة${so.cov ? ' + الغلاف' : ''}</span></div>
    <div class="acts wrap"><button type="button" class="btn sm pri" data-act="supGo" data-m="pv">👁 معاينة</button><button type="button" class="btn sm" data-act="supGo" data-m="print">🖨 طباعة</button><button type="button" class="btn sm" data-act="supGo" data-m="pdf">⬇ PDF</button></div>
    <div class="supg">${grps.map(g => `<fieldset><legend>${esc(g.key)} <button type="button" class="lnk" data-act="supGrp" data-g="${esc(g.key)}">الكل</button></legend>${g.items.map(f => `<label class="eick${supOk(f) ? '' : ' off'}"${supOk(f) ? '' : ' title="يحتاج توزيع الطلاب بالأسماء"'}><input type="checkbox" data-sf="${f.id}"${sel.has(f.id) ? ' checked' : ''}${supOk(f) ? '' : ' disabled'}> ${esc(f.t)}</label>`).join('')}</fieldset>`).join('')}</div>
    <div class="acts wrap"><label class="eick"><input type="checkbox" id="supCov"${so.cov ? ' checked' : ''}> غلاف بفهرس النماذج</label><label class="eick"><input type="checkbox" id="supNum"${so.num ? ' checked' : ''}> ترقيم النماذج (نموذج 1، 2…)</label></div>
    <div class="acts wrap"><button type="button" class="btn pri" data-act="supGo" data-m="pv">👁 معاينة الملف</button><button type="button" class="btn" data-act="supGo" data-m="print">🖨 طباعة مباشرة</button><button type="button" class="btn" data-act="supGo" data-m="pdf">⬇ PDF واحد</button></div></div>`;
}
function supGroups(ids, so) {
  const c0 = (S.com && S.com[0]) ? S.com[0].no : 1, G2 = [], done = [];
  ids.forEach(id => { const f = FORMS.find(x => x.id === id); if (!f || !supOk(f)) return; const op = f.opts || [], o = {};
    if (op.includes('com')) { o.from = c0; o.to = c0; } if (op.includes('copies')) o.copies = 1;
    let g; try { g = groupsOf(id, o); } catch (e) { console.error(e); return; }
    const pg = (g[0] && g[0].pages || []).find(x => x && String(x).replace(/<[^>]+>/g, '').trim()); if (!pg) return;
    done.push(f); const n = done.length; G2.push({ land: f.land, t: f.t, pages: [(so.num ? `<p class="supno">نموذج ${n}</p>` : '') + pg], __fid: id }); });
  if (so.cov && done.length) G2.unshift({ t: 'الغلاف', pages: [title('ملف اطلاع المشرف', 'نماذج أعمال الاختبارات — ' + yearLine()) + T([[H('م'), H('النموذج'), H('المجال')], ...done.map((f, i) => [L(i + 1), { v: esc(f.t) }, L(esc(f.grp))])], { cls: 'dense' })] });
  return { G2, n: done.length };
}
function vForms() {
  /* تجميع كل نماذج المجموعة الواحدة تحت عنوان واحد (بترتيب أول ظهور) بدل تكرار العنوان */
  const grps = []; FORMS.filter(f => !f.hide).forEach(f => { let g = grps.find(x => x.key === f.grp); if (!g) grps.push(g = { key: f.grp, items: [] }); g.items.push(f); });
  const f = formDef();
  const needWarn = f.needs === 'dist' && !S.distributed;
  return `<div class="forms">
    <aside class="flist" id="flist">
      <button type="button" class="btn pri supside" data-act="supToggle">📁 ملف اطلاع المشرف</button><div class="fltop"><input id="flQ" class="in" type="search" placeholder="🔍 ابحث عن نموذج…" value="${esc(FL.q)}" autocomplete="off"><span class="flcnt" id="flCnt"></span>
        <div class="flbar"><button type="button" class="btn sm ghost" data-act="flFold" data-v="1" title="طيّ كل المجموعات">⊟ طيّ الكل</button><button type="button" class="btn sm ghost" data-act="flFold" data-v="0" title="فتح كل المجموعات">⊞ فتح الكل</button><button type="button" class="btn sm ghost" data-act="flGo" title="الذهاب إلى النموذج المفتوح">📍 المفتوح</button></div></div>
      ${(() => { const fav = FL.fav.map(id => FORMS.find(x => x.id === id)).filter(Boolean); return fav.length ? `<div class="fgrp fav" data-g="★">⭐ المفضلة <em>${fav.length}</em></div><div class="fgi" data-g="★">${fav.map(x => fBtn(x, 1)).join('')}</div>` : ''; })()}
      ${grps.map(g => { const fo = !!FL.fold[g.key] && !g.items.some(x => x.id === FORM); return `<div class="fgrp${fo ? ' fo' : ''}" data-g="${esc(g.key)}" data-act="flGrp" role="button" tabindex="0" aria-expanded="${!fo}">${g.key} <em>${g.items.length}</em></div><div class="fgi${fo ? ' fo' : ''}" data-g="${esc(g.key)}">${g.items.map(x => fBtn(x)).join('')}</div>`; }).join('')}
      <p class="hint flnone" id="flNone" hidden>لا يوجد نموذج بهذا الاسم.</p>
    </aside>
    <div class="fmain">
      <div class="ftool card">
        <div class="fhnav"><button type="button" class="btn sm ghost" data-act="formStep" data-v="-1" title="النموذج السابق">→ السابق</button><h2>${f.t}</h2><button type="button" class="btn sm ghost" data-act="formStep" data-v="1" title="النموذج التالي">التالي ←</button></div>
        <div class="acts wrap">${(f.opts || []).map(k => OPT[k](FO)).join('')}</div>
        ${needWarn ? `<p class="warnt">هذا النموذج يحتاج رفع ملف الطلاب ثم «توزيع الطلاب بالأسماء» من صفحة اللجان.</p>` : ''}
        <div class="acts wrap">
          <button class="btn pri" data-act="pvOpen" type="button">معاينة بملء الشاشة</button>
          <button class="btn" data-act="print" type="button">طباعة</button>
          <button class="btn" data-act="pdf" type="button">تحميل PDF</button>
          <button class="btn" data-act="word" type="button">تحميل Word</button>
          <button class="btn" data-act="excel" type="button">تصدير Excel</button>
          <button class="btn ghost" data-act="printAll" type="button">طباعة الملف الشامل (كل النماذج الأساسية)</button>
          <button class="btn ghost${SUP_OPEN ? ' on' : ''}" data-act="supToggle" type="button">📁 ملف اطلاع المشرف</button>
          <span class="hint" id="pgCount"></span>
        </div>
      </div>
      ${supBox()}
      <div id="preview" class="preview"></div>
    </div></div>`;
}
/* خط الصفحات يدمج «الله» في رمز واحد بشدة (ﷲ) فتظهر الأسماء مثل «عبدالله» بشكل غير مألوف — نفصلها بمحرف ربط غير مرئي يُبقي الحروف متصلة */
function deLig(t) { return String(t).replace(/لله/g, 'لل\u200dه'); }
function deLigHtml(h) { return String(h).replace(/>([^<]+)</g, (m, x) => '>' + deLig(x) + '<'); }
function deLigDom(root) { if (!root) return; const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => /^(TEXTAREA|OPTION|SCRIPT|STYLE)$/.test(n.parentNode.nodeName) || !/لله/.test(n.nodeValue) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }); const L = []; let n; while ((n = tw.nextNode())) L.push(n); L.forEach(x => { x.nodeValue = deLig(x.nodeValue); }); }
/* «بن» في أسماء المعلمين: عبدالسلام ستر السلمي ← عبدالسلام بن ستر السلمي (الطباعة فقط، والبيانات كما هي) */
/* ===== الاسم الثلاثي الموحّد للأشخاص في القوائم والمطبوعات =====
   «أحمد حلواني» و«احمد محمد شرف بكر الحلواني» شخص واحد ← «أحمد بن محمد الحلواني». الاسم المختصر يُكمَّل من القائمة
   فقط إذا طابق شخصاً واحداً بلا لبس؛ والنص الوصفي (مثل «ممثل أولياء الأمور») يبقى كما هو. البيانات المخزنة لا تتغير. */
function isPersonName(n) { n = String(n || '').trim(); if (!n) return false; return !(/[\d()\/\-:،,؛«»"]/.test(n) || /(^| )(عن|من|في|على|الى|إلى|مع|او|أو|و|كل|لكل|حسب|غير|عدد|أي|اي|معلم|معلمي|معلمو|معلمة|مدير|وكيل|وكيلة|مرشد|موجه|مشرف|رئيس|عضو|ممثل|مندوب|منسق|مسؤول|مسئول|سكرتير|كاتب|حارس|محضر|مختص|أخصائي|اخصائي|مادة|ماده|مواد|دراسية|دراسيه|المدرسة|المدرسه|الطلاب|طلاب|الصف|صف|لجنة|اللجنة|قسم|فريق|ولي|أولياء|اولياء|الأمر|الامر|الأمور|الامور|التخصص|تخصص|إداري|اداري|الإدارة|الادارة|المرحلة|المرحله)( |$)/.test(n)); }
const nmKey = n => { const w = normName(n).split(' ').filter(Boolean); return w.length < 2 ? '' : w[0] + '|' + w[w.length - 1].replace(/^ال/, ''); };
let NM_IDX = null;
function nmIdx() {
  const k = S.teachers.length + '|' + (S.ta || []).length + '|' + (S.st || []).length + '|' + JSON.stringify(S.s.obsPerm || []).length; if (NM_IDX && NM_IDX.k === k) return NM_IDX.m;
  let L = []; try { L = tchAll0(); } catch (e) { L = [...S.teachers]; } L = L.concat(S.teachers || []);
  const m = new Map(); L.forEach(n => { n = String(n || '').replace(/\s+/g, ' ').trim(); if (!n || normName(n).split(' ').length < 3 || !isPersonName(n)) return; const key = nmKey(n); if (!m.has(key)) m.set(key, []); if (!m.get(key).includes(n)) m.get(key).push(n); });
  NM_IDX = { k, m }; return m;
}
/* الاسم الكامل لصاحب الاسم المختصر (إن كان واحداً لا غير) */
function canonFull(n) { n = String(n || '').replace(/\s+/g, ' ').trim(); if (!n || normName(n).split(' ').length >= 3 || !isPersonName(n)) return n;
  const L = nmIdx().get(nmKey(n)) || [], T = [...new Set(L.map(x => normName(name3(x))))]; return T.length === 1 ? L.slice().sort((a, b) => b.length - a.length)[0] : n; }
function triName(n) { n = String(n || '').replace(/\s+/g, ' ').trim(); if (!n || !isPersonName(n)) return n; const f = name3(canonFull(n)); return S.s.benOn === false || /(^| )آل /.test(f) ? f : benName(f); }
/* قائمة أسماء بلا تكرار لنفس الشخص (المختصر يُدمج في الكامل) — بالصيغة الثلاثية */
function triUnique(list) { const seen = new Set(), out = []; (list || []).forEach(n => { const t = triName(n); const k = normName(t); if (!t || seen.has(k)) return; seen.add(k); out.push(t); }); return out; }
function benName(n) {
  n = String(n || '').replace(/\s+/g, ' ').trim(); if (!n || /(^| )(بن|ابن|بنت|ين)( |$)/.test(n)) return n;
  { const m = n.match(/^((?:د|أ|ا|م)\s*[./]\s*|(?:د|أ|ا|م|ت)\s+|(?:الدكتور|الأستاذ|الاستاذ|المهندس|الشيخ|دكتور|أستاذ|استاذ|الدكتورة|الأستاذة|المعلم|سعادة|فضيلة)\s+)/); if (m) return m[0] + benName(n.slice(m[0].length)); }
  /* نص وصفي وليس اسم شخص (مثل «معلم عن كل مادة دراسية» أو «ممثل أولياء الأمور»): يبقى كما كُتب حرفياً */
  if (/[\d()\/\-:،,؛«»"]/.test(n) || /(^| )(عن|من|في|على|الى|إلى|مع|او|أو|و|كل|لكل|حسب|غير|عدد|أي|اي|معلم|معلمي|معلمو|معلمة|مدير|وكيل|وكيلة|مرشد|موجه|مشرف|رئيس|عضو|ممثل|مندوب|منسق|مسؤول|مسئول|سكرتير|كاتب|حارس|محضر|مختص|أخصائي|اخصائي|مادة|ماده|مواد|دراسية|دراسيه|المدرسة|المدرسه|الطلاب|طلاب|الصف|صف|لجنة|اللجنة|قسم|فريق|ولي|أولياء|اولياء|الأمر|الامر|الأمور|الامور|التخصص|تخصص|إداري|اداري|الإدارة|الادارة|المرحلة|المرحله)( |$)/.test(n)) return n;
  let t = n.split(' '); const j = [];
  for (let i = 0; i < t.length; i++) { const w = t[i];
    if ((w === 'عبد' || w === 'أبو' || w === 'ابو') && t[i + 1]) { j.push(w + ' ' + t[++i]); continue; }
    if (w === 'آل' && t[i + 1]) { j.push(w + ' ' + t[++i]); continue; } j.push(w); }
  if (j.length < 3) return n;
  if (j.slice(1, -1).some(w => /^ال/.test(w) && !/^الله/.test(w))) return n; /* كلمة معرّفة في وسط النص ← غالباً وصف لا اسم */
  const last = j.length - 1; return j.slice(0, last).join(' بن ') + ' ' + j[last];
}
let BEN_CACHE = null;
function benMap() {
  const key = (S.s.benOn === false ? 'x' : 'b') + S.teachers.length + '|' + S.st.length + '|' + (S.ta || []).length + '|' + (S.s.plan ? JSON.stringify(S.s.plan).length : 0) + '|' + JSON.stringify(S.s.mem || {}).length + '|' + JSON.stringify(S.s.fx || {}).length;
  if (BEN_CACHE && BEN_CACHE.k === key) return BEN_CACHE.m;
  let names = []; try { names = tchAll(); } catch (e) { names = [...S.teachers]; }
  S.st.forEach(x => [x.t, ...(x.co || [])].forEach(n => n && names.push(n)));
  try { (planGet().coms || []).forEach(c => c.m.forEach(m => m.n && names.push(m.n))); } catch (e) { }
  (S.s.openMembers || []).forEach(m => m.n && names.push(m.n));
  Object.values(S.s.fx || {}).forEach(f => (f.add || []).forEach(x => x.n && names.push(x.n)));
  Object.values(S.s.mem || {}).forEach(L => (L || []).forEach(x => x && x.n && names.push(x.n)));
  [S.s.principal, S.s.eduDep, S.s.stuDep].forEach(n => n && names.push(n));
  const m = new Map(); [...new Set(names.map(n => String(n).replace(/\s+/g, ' ').trim()))].forEach(n => { const b = triName(n); if (b && b !== n) m.set(n, b); });
  const list = [...m.keys()].sort((x, y) => y.length - x.length);
  const rx = list.length ? new RegExp('(^|[^\\u0621-\\u064A\\u0671-\\u06D3])(' + list.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\u0621-\\u064A\\u064B-\\u0652\\u0671-\\u06D3])', 'g') : null;
  BEN_CACHE = { k: key, m: rx ? { rx, m } : null }; return BEN_CACHE.m;
}
function benHtml(h) { const b = benMap(); if (!b) return h; return String(h).replace(/>([^<]+)</g, (all, txt) => '>' + txt.replace(b.rx, (z, p, n) => p + b.m.get(n)) + '<'); }
function pageWrap(content, land) {
  if (String(content).startsWith('<!--raw-->')) return `<div class="page land raw">${content}</div>`;
  content = benHtml(content);
  return `<div class="page${land ? ' land' : ''}"><img class="brand-hdr phdr" src="${HDR}" alt=""><div class="pbody">${content}</div><img class="brand-ftr pftr" src="${FTR}" alt=""></div>`;
}
/* ===== تاريخ النموذج (للنماذج التي تُوزَّع قبل الاختبارات) ===== */
const FD_IDS = ['assign', 'complete', 'receipt', 'stList', 'tList', 'obsInstr', 'gradeStmt', 'taSheet', 'taLoad', 'correct', 'comCounts', 'comPlaces', 'special', 'specialRoll', 'absBySub', 'lateList', 'stuGuide', 'qData', 'qOrig', 'errQ', 'errA', 'gradeEst'];
function fdOf(id) { if (!S.s.fdate) S.s.fdate = {}; const x = S.s.fdate[id] || {}, g = S.s.fdate._all || { m: 'none' }; return x.m && x.m !== 'all' ? x : g; }
function hDate(iso) { const [y, m, d] = toHijri(iso); return `${DAYS_AR[isoToDate(iso).getUTCDay()]}\u00A0${d}\u00A0/\u00A0${m}\u00A0/\u00A0${y}\u00A0هـ`; }
function fdText(id) { const x = fdOf(id); if (x.m === 'today') return hDate(todayIso()); if (x.m === 'fix' && x.d) return hDate(x.d); if (x.m === 'blank') return `......... / ......... / ${toHijri(todayIso())[0]}\u00A0هـ`; return ''; }
function fdCtl(id) {
  if (!FD_IDS.includes(id)) return ''; if (!S.s.fdate) S.s.fdate = {}; const own = S.s.fdate[id] || { m: 'all' }, g = S.s.fdate._all || { m: 'none' }, txt = fdText(id);
  const lbl = { none: 'بدون تاريخ', blank: 'خانة فارغة للكتابة', today: 'تاريخ يوم الطباعة', fix: 'تاريخ محدد' };
  const m = own.m || 'all', cur = m === 'all' ? g : own;
  return `<div class="qdate"><span>📅 التاريخ على النموذج</span><select class="in" data-fd="${id}" data-f="m"><option value="all"${m === 'all' ? ' selected' : ''}>الموحّد لكل النماذج (${lbl[g.m] || 'بدون'})</option>${Object.entries(lbl).map(([k, t]) => `<option value="${k}"${m === k ? ' selected' : ''}>${t}</option>`).join('')}</select>
    ${cur.m === 'fix' ? `<input class="in" type="date" data-fd="${m === 'all' ? '_all' : id}" data-f="d" value="${esc(cur.d || '')}">` : ''}${txt ? `<b class="fdv">${esc(txt)}</b>` : ''}
    ${m !== 'all' ? `<button type="button" class="btn sm ghost" data-act="fdAll" data-form="${id}" title="اجعل هذا التاريخ هو الموحّد لكل النماذج">تعميم على الكل</button>` : ''}</div>`;
}
function fdInject(id, pages) { const t = FD_IDS.includes(id) ? fdText(id) : ''; return t ? pages.map(p => `<p class="fdl" style="text-align:left;font-size:11pt;font-weight:bold;margin:0 0 4px">التاريخ: ${esc(t)}</p>` + p) : pages; }
function buildForm(f, o) {
  if (f.needs === 'dist' && !S.distributed) return [];
  const prev = CUR_FORM; CUR_FORM = f.id;
  try { return fdInject(f.id, f.build(o || {}) || []); } catch (e) { console.error(e); return [`<p class="txt">تعذر بناء النموذج: ${esc(e.message)}</p>`]; } finally { CUR_FORM = prev; }
}
function renderPreview() {
  const f = formDef(); const pages = buildForm(f, FO);
  const pv = $('#preview');
  if (!pages.length) { pv.innerHTML = '<div class="emptyp">لا توجد صفحات لهذا الاختيار.</div>'; $('#pgCount').textContent = ''; return; }
  const LIM = 12;
  pv.innerHTML = pages.slice(0, LIM).map(p => pageWrap(p, f.land)).join('') + (pages.length > LIM ? `<div class="emptyp">تعرض المعاينة أول ${LIM} صفحات؛ الطباعة والتصدير تشمل جميع الصفحات (${pages.length}).</div>` : '');
  $('#pgCount').textContent = `${pages.length} صفحة`;
  waitImgs(pv).then(() => layoutPages($$('.page', pv)));
  fitPreview();
}
function fitPreview() {
  const pv = $('#preview'); if (!pv) return;
  const w = pv.clientWidth;
  $$('.page', pv).forEach(p => {
    const pw = p.classList.contains('land') ? 1123 : 794;
    const sc = Math.min(1, (w - 8) / pw);
    p.style.zoom = sc < 1 ? sc : '';
  });
}
const ALL_SET = ['schedule', 'comCounts', 'comPlaces', 'comSchedule', 'sticker', 'callSheet', 'daily', 'openEnv', 'agree', 'receipt', 'assign', 'complete', 'correct', 'obsInstr'];

/* ===================== الطباعة والتصدير ===================== */
/* ملاءمة الصفحة: يقيس كل صفحة بعرض الورق الفعلي ويصغّرها إن زادت عن ورقة واحدة */
const PAPER = { p: { w: 741, h: 1060 }, l: { w: 1070, h: 731 } };
/* تقسيم ذكي للصفحات: إن كانت الزيادة معقولة تُضغط في صفحة واحدة (تصغير تلقائي حتى ~62%)، وإلا تُقسم بالتساوي */
function fitPer(n, per) { n = Math.max(1, n | 0); if (n <= Math.floor(per * 1.6)) return n; const k = Math.ceil(n / per); return Math.ceil(n / k); }
function fitScales(pagesEls) {
  const st = document.createElement('div'); st.className = 'measure'; document.body.appendChild(st);
  const res = pagesEls.map(el => {
    const land = el.classList.contains('land'), P = land ? PAPER.l : PAPER.p;
    st.style.width = P.w + 'px';
    const c = el.cloneNode(true); c.style.zoom = ''; c.style.width = 'auto'; c.style.minHeight = '0'; c.style.padding = '0'; st.appendChild(c);
    let h = c.getBoundingClientRect().height, s = 1;
    if (h > P.h) {
      s = P.h / h;
      for (let k = 0; k < 6; k++) { c.style.zoom = s; const hz = c.getBoundingClientRect().height; if (hz <= P.h - 2) break; s *= (P.h - 4) / hz; }
      s = Math.max(0.45, s - 0.003);
    }
    c.remove(); return s;
  });
  st.remove(); st.style.width = ''; return res;
}
/* تنسيق الصفحة: يملأ الفراغ السفلي بتوسيع أسطر الجدول الرئيسي ثم بإنزال التواقيع */
function isHeadRow(tr) { const c = tr.cells[0]; return !!c && /217, 226, 243|d9e2f3/i.test(c.getAttribute('style') || ''); }
function planFill(el) {
  if (el.querySelector('.env') || el.dataset.nofill) return null;
  const land = el.classList.contains('land'), P = land ? PAPER.l : PAPER.p;
  const st = document.createElement('div'); st.className = 'measure'; document.body.appendChild(st);
  const c = el.cloneNode(true); c.style.zoom = ''; c.style.width = P.w + 'px'; c.style.minHeight = '0'; c.style.padding = '0'; st.appendChild(c);
  const h = c.scrollHeight; let extra = P.h - h - 6;
  const plan = { rows: [], sg: 0 };
  if (extra < 24) { st.remove(); return null; }
  const tables = $$('table.t', c); let ti = tables.findIndex(t => t.classList.contains('grow'));
  if (ti < 0) { let best = -1, bn = 0; tables.forEach((t, i) => { const n = t.rows.length; if (n > bn && n >= 5 && !t.classList.contains('nogrow')) { bn = n; best = i; } }); ti = best; }
  if (ti >= 0) {
    const grRows = Array.from(tables[ti].rows).filter(r => r.classList.contains('gr'));
    const rows = grRows.length ? grRows : Array.from(tables[ti].rows).filter(r => !isHeadRow(r));
    if (rows.length) {
      const hs = rows.map(r => r.getBoundingClientRect().height);
      const avg = hs.reduce((a, b) => a + b, 0) / hs.length;
      const per = Math.min((extra * 0.88) / rows.length, grRows.length ? 600 : Math.max(12, avg * (rows.length <= 8 ? 1.8 : 1.6)));
      const realRows = Array.from(tables[ti].rows);
      rows.forEach((r, k) => plan.rows.push({ ti, ri: realRows.indexOf(r), h: Math.round(hs[k] + per) }));
      extra -= per * rows.length;
    }
  }
  // ما تبقى يوزع بالتساوي بين أقسام الصفحة (المسافات والعناوين) ثم قبل التواقيع
  const lis = $$('.pbody ol.ins > li, .pbody ul.ins:not(.small) > li', c);
  if (extra > 20 && lis.length >= 4) { const each = Math.min((extra * 0.75) / lis.length, 16); plan.li = Math.round(each * 10) / 10; extra -= each * lis.length; }
  if (extra > 10) {
    const gaps = $$('.pbody > .sp, .pbody > p.lbl, .pbody > table.t, .pbody > ul.ins, .pbody > ol.ins, .pbody > .insbox', c).slice(1);
    const hasSg = !!c.querySelector('table.sg');
    const slots = gaps.length + (hasSg ? 2 : 0);
    if (slots) { const each = Math.min(extra / slots, 90); plan.gap = Math.round(each); extra -= each * gaps.length; if (hasSg) plan.sg = Math.min(Math.round(extra), 240); }
  }
  st.remove(); return plan;
}
function applyFill(el, plan) {
  if (!plan) return; const tables = $$('table.t', el);
  plan.rows.forEach(x => { const tr = tables[x.ti] && tables[x.ti].rows[x.ri]; if (tr) Array.from(tr.cells).forEach(td => { if ((td.rowSpan || 1) === 1) td.style.height = x.h + 'px'; }); });
  if (plan.li) $$('.pbody ol.ins > li, .pbody ul.ins:not(.small) > li', el).forEach(li => { li.style.paddingBottom = plan.li + 'px'; });
  if (plan.gap) $$('.pbody > .sp, .pbody > p.lbl, .pbody > table.t, .pbody > ul.ins, .pbody > ol.ins, .pbody > .insbox', el).slice(1).forEach(e => { e.style.marginTop = ((parseFloat(getComputedStyle(e).marginTop) || 0) + plan.gap) + 'px'; });
  if (plan.sg) { const sg = $$('table.sg', el).pop(); if (sg) sg.style.marginTop = ((parseFloat(sg.style.marginTop) || 0) + Math.round(plan.sg)) + 'px'; }
}
/* تقسيم المحتوى على الصفحات بالقياس الفعلي (لا بالتقدير): كل صفحة تمتلئ قدر الإمكان دون أن تتجاوز الورقة */
const IMGC = {};
function imgRatio(src) { const i = IMGC[src] || (IMGC[src] = Object.assign(new Image(), { src })); return i.naturalWidth ? i.naturalHeight / i.naturalWidth : 0.13; }
function bodyAvail(land) { const P = land ? PAPER.l : PAPER.p; return P.h - P.w * (imgRatio(HDR) + imgRatio(FTR)) - 26; }
let FITM = null;
function bodyH(html, land) {
  const P = land ? PAPER.l : PAPER.p;
  if (!FITM || !FITM.isConnected) { FITM = document.createElement('div'); FITM.className = 'measure'; document.body.appendChild(FITM); }
  FITM.innerHTML = `<div class="page${land ? ' land' : ''}" style="width:${P.w}px;min-height:0;padding:0;zoom:1"><div class="pbody">${html}</div></div>`;
  const h = FITM.firstElementChild.scrollHeight; FITM.innerHTML = ''; return h;
}
function bodyFits(html, land, k = 0.985) { return bodyH(html, land) <= bodyAvail(land) * k; }
/* يقسم n عنصراً على صفحات: build(a, b, last) يبني صفحة للعناصر من a إلى b */
function chunkFit(n, build, land) {
  const out = []; if (!n) return [build(0, 0, true)];
  let a = 0;
  while (a < n) {
    let lo = a + 1, hi = n, best = a + 1;
    if (bodyFits(build(a, n, true), land)) best = n;
    else { while (lo <= hi) { const m = (lo + hi) >> 1; if (bodyFits(build(a, m, m >= n), land)) { best = m; lo = m + 1; } else hi = m - 1; } }
    /* لا تترك صفحة أخيرة بعنصر أو عنصرين: وازن آخر صفحتين */
    if (best < n && n - best <= 2 && best - a > 4) best = Math.max(a + 1, best - (3 - (n - best)));
    out.push(build(a, best, best >= n)); a = best;
  }
  return out;
}
/* يجمع أقساماً كاملة في صفحات بالقياس: قسم لا يُقسم بين صفحتين ما دام يتسع لصفحة */
function packFit(parts, land, gap = '') {
  const out = []; let cur = '';
  parts.forEach(pg => { const nx = cur ? cur + gap + pg : pg; if (cur && !bodyFits(nx, land)) { out.push(cur); cur = pg; } else cur = nx; });
  if (cur) out.push(cur); return out;
}
/* حجم خط متناسب مع الورقة: الصفحة القليلة المحتوى يُكبَّر خطها تدريجياً حتى تملأ الورقة بشكل مريح (بحدود معقولة)، ثم تُوزَّع المسافة الباقية */
const TYPE_T = { fill: 0.9, maxK: 1.32, maxPt: 13.5 };
function autoType(el) {
  if (el.querySelector('.env') || el.dataset.nofill || el.dataset.typed) return;
  const land = el.classList.contains('land'), P = land ? PAPER.l : PAPER.p;
  const st = document.createElement('div'); st.className = 'measure'; document.body.appendChild(st);
  const c = el.cloneNode(true); c.style.zoom = ''; c.style.width = P.w + 'px'; c.style.minHeight = '0'; c.style.padding = '0'; st.appendChild(c);
  try {
    const h0 = c.scrollHeight; if (h0 >= P.h * 0.86) return;
    const body = c.querySelector('.pbody'); if (!body) return;
    const els = [body, ...body.querySelectorAll('*')], base = els.map(e => parseFloat(getComputedStyle(e).fontSize) || 14);
    const cnt = {}; const tw = document.createTreeWalker(body, NodeFilter.SHOW_TEXT); let n, tot = 0; while ((n = tw.nextNode())) { const t = n.nodeValue.trim().length; if (!t) continue; const f = Math.round(parseFloat(getComputedStyle(n.parentNode).fontSize) * 0.75 * 2) / 2; cnt[f] = (cnt[f] || 0) + t; tot += t; }
    let acc = 0, med = 11; Object.keys(cnt).map(Number).sort((x, y) => x - y).some(k => { acc += cnt[k]; if (acc >= tot / 2) { med = k; return true; } });
    const cap = Math.min(TYPE_T.maxK, TYPE_T.maxPt / med); if (cap <= 1.02) return;
    const set = k => els.forEach((e, i) => { e.style.fontSize = (base[i] * k).toFixed(2) + 'px'; });
    let lo = 1, hi = cap;
    set(hi); if (c.scrollHeight <= P.h * TYPE_T.fill) lo = hi; else for (let it = 0; it < 7; it++) { const m = (lo + hi) / 2; set(m); if (c.scrollHeight <= P.h * TYPE_T.fill) lo = m; else hi = m; }
    if (lo < 1.03) return;
    const real = [el.querySelector('.pbody'), ...el.querySelector('.pbody').querySelectorAll('*')];
    if (real.length !== els.length) return;
    real.forEach((e, i) => { e.style.fontSize = (base[i] * lo).toFixed(2) + 'px'; }); el.dataset.typed = lo.toFixed(2);
  } finally { st.remove(); }
}
/* ترقيم القوائم بأرقام مكتوبة داخل السطر (بدل علامات المتصفح) حتى تظهر صحيحة ومحاذية في PDF والطباعة على كل الأجهزة */
function numLists(root) {
  $$('ol:not([data-nd]), ul.ins:not([data-nd])', root).forEach(l => { l.dataset.nd = 1; l.classList.add('nd'); const ol = l.tagName === 'OL', st = +l.getAttribute('start') || 1; let k = 0;
    Array.from(l.children).forEach(li => { if (li.tagName !== 'LI') return; const sp = document.createElement('span'); sp.className = 'lnum'; sp.textContent = ol ? String(st + k++) : '•'; li.insertBefore(sp, li.firstChild); }); });
}
function layoutPages(els) { els.forEach(el => { try { numLists(el); } catch (e) { } try { autoType(el); } catch (e) { } try { applyFill(el, planFill(el)); } catch (e) { } }); }
function waitImgs(root) { return Promise.all($$('img', root).map(i => i.complete ? 1 : new Promise(r => { i.onload = r; i.onerror = r; }))); }
/* سفاري (آيفون وآيباد وماك) يضيف رأساً وتذييلاً وهوامش للطباعة فيتجاهل ضبط الصفحة، فيُطبع النموذج فيها من PDF مقاسه A4 بالضبط: صفحة لكل صفحة */
function printViaPdf() { const u = navigator.userAgent; return /iPad|iPhone|iPod/.test(u) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || (/Safari/.test(u) && !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Android/.test(u)); }
async function printPages(groups) {
  if (printViaPdf()) {
    const w = window.open('', '_blank'); if (w) { try { w.document.write('<meta name="viewport" content="width=device-width"><p dir="rtl" style="font:18px -apple-system,sans-serif;padding:40px;text-align:center;color:#0b3a46">جارٍ تجهيز الصفحات للطباعة…<br><small style="color:#777">ستظهر بعد لحظات، ثم اضغط زر المشاركة ⎋ ثم «طباعة»</small></p>'); } catch (e) { } }
    const blob = await downloadPdf(groups, 'طباعة', { blob: true });
    if (!blob) { if (w) w.close(); return; }
    const url = URL.createObjectURL(blob); if (w) w.location.href = url; else download(blob, fname('طباعة') + '.pdf');
    toast('افتح الملف ثم اختر «طباعة» من زر المشاركة — كل نموذج في صفحته كاملاً'); setTimeout(() => URL.revokeObjectURL(url), 120000); return;
  }
  const root = $('#printRoot');
  root.innerHTML = groups.map(g => g.pages.map(p => pageWrap(p, g.land)).join('')).join('');
  await waitImgs(root);
  const els = $$('.page', root); layoutPages(els); if (window.portAutoFit) els.forEach(portAutoFit); const sc = fitScales(els);
  els.forEach((p, i) => { p.style.zoom = sc[i] < 1 ? sc[i] : ''; p.dataset.fit = sc[i]; });
  setTimeout(() => { window.print(); }, 80);
}
window.addEventListener('afterprint', () => { $('#printRoot').innerHTML = ''; });
function currentGroups(all) {
  if (all) return ALL_SET.map(id => { const f = FORMS.find(x => x.id === id); return { land: f.land, pages: buildForm(f, {}), t: f.t }; }).filter(g => g.pages.length);
  const f = formDef(); return groupsOf(f.id, FO);
}
/* ----- تصدير Word (docx أصلي يفتح في Word و Google Docs و LibreOffice) ----- */
function b64ToBytes(d) { const bin = atob(d.split(',')[1]); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
function hexOf(c) {
  if (!c) return null; c = c.trim();
  if (c[0] === '#') { c = c.slice(1); if (c.length === 3) c = c.split('').map(x => x + x).join(''); return c.toUpperCase(); }
  const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/); if (m) return [m[1], m[2], m[3]].map(x => (+x).toString(16).padStart(2, '0')).join('').toUpperCase();
  return null;
}
function ptOf(v) { if (!v) return null; const m = String(v).match(/([\d.]+)\s*(pt|px)?/); if (!m) return null; return m[2] === 'px' ? +m[1] * 0.75 : +m[1]; }
/* تحميل المكتبات الثقيلة عند الحاجة فقط (أسرع فتحاً للموقع) — وتُجهَّز في الخلفية بعد أن يهدأ الجهاز */
const LIB_P = {};
function loadLib(src, ok) { if (ok && ok()) return Promise.resolve(); if (LIB_P[src]) return LIB_P[src]; LIB_P[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.async = true; s.onload = () => res(); s.onerror = () => { delete LIB_P[src]; rej(new Error('lib')); }; document.head.appendChild(s); }); return LIB_P[src]; }
window.addEventListener('load', () => { const idle = window.requestIdleCallback || (f => setTimeout(f, 1)); setTimeout(() => idle(() => loadLib('docx.umd.js', () => window.docx).catch(() => { })), 6000); });
async function wordDoc(groups, name) {
  let WK = 1, WH = 1; /* معامل تحجيم الصفحة في Word حتى تبقى كل صفحة في ورقة واحدة */
  if (!window.docx) { try { await loadLib('docx.umd.js', () => window.docx); } catch (e) { } }
  const D = window.docx;
  if (!D) return toast('تعذّر تحميل مكتبة Word — تحقق من الاتصال وأعد المحاولة', true);
  const NOB = { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const LINE = { style: D.BorderStyle.SINGLE, size: 6, color: '333333' };
  const HDRB = b64ToBytes(HDR), FTRB = b64ToBytes(FTR);
  const BLOCK = new Set(['TABLE', 'P', 'DIV', 'UL', 'OL']);
  const CLS = { ih: { size: 11, bold: true }, dt: { size: 15, bold: true, center: true }, ds: { size: 10.5, center: true }, txt: { size: 12.5, justify: true }, lbl: { size: 12, bold: true }, note: { size: 9.5 }, cut: { size: 10, center: true, color: '999999' } };
  function runs(node, st, out) {
    node.childNodes.forEach(n => {
      if (n.nodeType === 3) { const t = deLig(n.nodeValue.replace(/\s+/g, ' ')); if (t.trim() || (t === ' ' && out.length)) out.push(new D.TextRun({ text: t, bold: st.bold, boldComplexScript: st.bold, color: st.color || undefined, size: Math.round(st.size * 2 * WK), sizeComplexScript: Math.round(st.size * 2 * WK), rightToLeft: true, font: { ascii: 'Arial', hAnsi: 'Arial', cs: 'Arial' } })); return; }
      if (n.nodeType !== 1) return;
      if (n.tagName === 'BR') { out.push(new D.TextRun({ text: '', break: 1 })); return; }
      if (n.tagName === 'IMG') { const src = n.getAttribute('src') || ''; if (src.startsWith('data:image/')) out.push(new D.ImageRun({ data: b64ToBytes(src), transformation: { width: +n.getAttribute('width') || 50, height: +n.getAttribute('height') || 50 } })); return; }
      const s2 = Object.assign({}, st);
      if (/^(B|STRONG|TH)$/.test(n.tagName) || /bold|[6-9]00/.test(n.style.fontWeight)) s2.bold = true;
      const c = hexOf(n.style.color); if (c) s2.color = c;
      const f = ptOf(n.style.fontSize); if (f) s2.size = Math.min(f, 60);
      runs(n, s2, out);
    });
    return out;
  }
  function para(node, st, opt = {}) {
    const al = opt.center ? D.AlignmentType.CENTER : opt.justify ? D.AlignmentType.JUSTIFIED : undefined;
    return new D.Paragraph({ bidirectional: true, alignment: al, spacing: { after: opt.after == null ? 60 : opt.after, before: opt.before || 0 }, children: runs(node, st, []) });
  }
  function blocks(container, st, width) {
    const out = [];
    let inlineBuf = null;
    const flush = () => { if (inlineBuf && inlineBuf.childNodes.length && inlineBuf.textContent.trim()) out.push(para(inlineBuf, st, { center: true })); inlineBuf = null; };
    container.childNodes.forEach(n => {
      if (n.nodeType === 1 && BLOCK.has(n.tagName)) {
        flush();
        if (n.tagName === 'TABLE') { out.push(table(n, width)); out.push(new D.Paragraph({ bidirectional: true, spacing: { after: 40 }, children: [] })); }
        else if (n.tagName === 'P') {
          const k = (n.className || '').split(' ').find(x => CLS[x]); const o = CLS[k] || {};
          if (n.classList.contains('sp')) { out.push(new D.Paragraph({ spacing: { after: 0 }, children: [new D.TextRun({ text: '', size: 8 })] })); return; }
          const s2 = Object.assign({}, st, o.size ? { size: o.size } : {}, o.bold ? { bold: true } : {}, o.color ? { color: o.color } : {});
          const f = ptOf(n.style.fontSize); if (f) s2.size = Math.min(f, 60);
          if (n.style.textAlign === 'center') o.center = true;
          out.push(para(n, s2, o));
        } else if (n.tagName === 'UL' || n.tagName === 'OL') {
          const small = n.classList.contains('small');
          Array.from(n.children).forEach((li, i) => {
            const s2 = Object.assign({}, st, { size: small ? 10 : 10.5, bold: false });
            const ln = li.querySelector(':scope > .lnum'); if (ln) ln.remove();
            const r = runs(li, s2, []); r.unshift(new D.TextRun({ text: (n.tagName === 'OL' ? (i + 1) + '. ' : '• '), bold: s2.bold, size: Math.round(s2.size * 2 * WK), sizeComplexScript: Math.round(s2.size * 2 * WK), rightToLeft: true }));
            out.push(new D.Paragraph({ bidirectional: true, indent: { start: 280 }, spacing: { after: 30 }, children: r }));
          });
        } else {
          if (n.classList.contains('stamp')) { out.push(new D.Paragraph({ spacing: { after: 900 }, children: [] })); return; }
          blocks(n, st, width).forEach(x => out.push(x));
        }
      } else {
        if (!inlineBuf) inlineBuf = document.createElement('span');
        inlineBuf.appendChild(n.cloneNode(true));
      }
    });
    flush();
    return out;
  }
  function table(tb, width) {
    const bordered = tb.classList.contains('t');
    const cls = tb.className;
    const minH = /\bxtall\b/.test(cls) ? 44 : /\btall\b/.test(cls) ? 27 : /\bcall\b/.test(cls) ? 21 : /\bmid\b/.test(cls) ? 22 : /\bcmp\b/.test(cls) ? 17 : 0;
    const baseSize = /\bcmp\b/.test(cls) ? 9.5 : /\bdense\b|\bcall\b|\bmid\b/.test(cls) ? 10 : 10.5;
    const trs = Array.from(tb.rows);
    // شبكة الأعمدة
    let ncol = 0; let firstW = [];
    if (trs[0]) Array.from(trs[0].cells).forEach(td => { const cs = td.colSpan || 1; ncol += cs; const w = parseFloat(td.style.width) || 0; for (let i = 0; i < cs; i++) firstW.push(w / cs); });
    ncol = Math.max(1, ncol);
    // اختيار الصف الذي يحدد عرض أكبر عدد من الأعمدة
    let bestN = firstW.filter(Boolean).length;
    trs.slice(1).forEach(tr => {
      const cs = Array.from(tr.cells); if (cs.reduce((a, td) => a + (td.colSpan || 1), 0) !== ncol) return;
      const ws = []; cs.forEach(td => { const c = td.colSpan || 1, w = parseFloat(td.style.width) || 0; for (let i = 0; i < c; i++) ws.push(w / c); });
      const n = ws.filter(Boolean).length; if (n > bestN) { bestN = n; firstW = ws; }
    });
    const fixed = firstW.reduce((a, b) => a + b, 0), free = firstW.filter(w => !w).length;
    const colsPct = firstW.map(w => w || Math.max(3, (100 - fixed) / Math.max(1, free)));
    const tot = colsPct.reduce((a, b) => a + b, 0);
    const colTw = colsPct.map(p => Math.round(width * p / tot));
    const rows = trs.map(tr => {
      const h = Math.max(minH, ...Array.from(tr.cells).map(td => parseFloat(td.style.height) || 0));
      return new D.TableRow({
        height: h ? { value: Math.round(h * 15 * WH), rule: D.HeightRule.ATLEAST } : undefined,
        children: Array.from(tr.cells).map(td => {
          const st = { size: ptOf(td.style.fontSize) || baseSize, bold: td.tagName === 'TH' || /bold/.test(td.style.fontWeight), color: hexOf(td.style.color) };
          const hasBlock = Array.from(td.children).some(c => BLOCK.has(c.tagName));
          const cw = Math.round(width * ((td.colSpan || 1) / ncol));
          let kids = hasBlock ? blocks(td, st, cw - 200) : [new D.Paragraph({ bidirectional: true, alignment: td.style.textAlign === 'right' ? undefined : D.AlignmentType.CENTER, spacing: { after: 0 }, children: runs(td, st, []) })];
          if (!kids.length) kids = [new D.Paragraph({ children: [] })];
          const bg = hexOf(td.style.background || td.style.backgroundColor);
          return new D.TableCell({
            children: kids, columnSpan: td.colSpan > 1 ? td.colSpan : undefined, rowSpan: td.rowSpan > 1 ? td.rowSpan : undefined,
            verticalAlign: td.style.verticalAlign === 'top' ? D.VerticalAlign.TOP : D.VerticalAlign.CENTER,
            shading: bg ? { fill: bg, type: D.ShadingType.CLEAR, color: 'auto' } : undefined,
            margins: { top: 30, bottom: 30, left: 70, right: 70 },
            borders: bordered ? { top: LINE, bottom: LINE, left: LINE, right: LINE } : { top: NOB, bottom: NOB, left: NOB, right: NOB }
          });
        })
      });
    });
    return new D.Table({
      rows, visuallyRightToLeft: true, columnWidths: colTw, width: { size: width, type: D.WidthType.DXA }, layout: D.TableLayoutType.FIXED,
      borders: bordered ? { top: LINE, bottom: LINE, left: LINE, right: LINE, insideHorizontal: LINE, insideVertical: LINE } : { top: NOB, bottom: NOB, left: NOB, right: NOB, insideHorizontal: NOB, insideVertical: NOB }
    });
  }
  const sections = [];
  const tmp = document.createElement('div');
  const stg = document.createElement('div'); stg.className = 'measure'; document.body.appendChild(stg);
  toast('جارٍ تجهيز ملف Word…');
  for (const g of groups) for (const pg of g.pages) {
    const land = !!g.land;
    const pageW = land ? 16838 : 11906, M = 567, W = pageW - 2 * M;
    const imgW = Math.round(W / 15) - 4;
    { const P = land ? PAPER.l : PAPER.p; stg.style.width = P.w + 'px'; stg.innerHTML = pageWrap(pg, land); const el = stg.firstElementChild; el.style.width = P.w + 'px'; el.style.padding = '0'; el.style.minHeight = '0';
      await waitImgs(stg); try { layoutPages([el]); } catch (e) { } const sc = Math.min(1, +fitScales([el])[0] || 1);
      WK = sc * 0.96; WH = sc * 0.9; tmp.innerHTML = el.querySelector('.pbody').innerHTML; }
    sections.push({
      properties: { page: { size: { orientation: land ? D.PageOrientation.LANDSCAPE : D.PageOrientation.PORTRAIT, width: 11906, height: 16838 }, margin: { top: 450 + Math.round(imgW * 215 / 1700 * 15), bottom: 420 + Math.round(imgW * FTR_H / 1700 * 15), left: M, right: M, header: 280, footer: 280 } } },
      headers: { default: new D.Header({ children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.ImageRun({ data: HDRB, transformation: { width: imgW, height: Math.round(imgW * 215 / 1700) } })] })] }) },
      footers: { default: new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.ImageRun({ data: FTRB, transformation: { width: imgW, height: Math.round(imgW * FTR_H / 1700) } })] })] }) },
      children: blocks(tmp, { size: 11, bold: false }, W)
    });
  }
  stg.remove();
  const doc = new D.Document({
    creator: S.s.school, title: name, styles: { default: { document: { run: { font: 'Arial', size: 22, rightToLeft: true }, paragraph: { } } } },
    sections
  });
  D.Packer.toBlob(doc).then(blob => download(blob, name + '.docx')).catch(e => { console.error(e); toast('تعذر إنشاء ملف Word: ' + e.message, true); });
}
function download(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast('تم تجهيز الملف: ' + name);
}
function excelFromGroups(groups, name) {
  const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
  const tmp = document.createElement('div'); let n = 0;
  groups.forEach(g => g.pages.forEach(p => {
    tmp.innerHTML = benHtml(p);
    $$('table.t', tmp).forEach(tb => {
      if (n >= 200) return;
      const ws = XLSX.utils.table_to_sheet(tb, { raw: true }); ws['!cols'] = Array(12).fill({ wch: 16 });
      ws['!views'] = [{ RTL: true }];
      XLSX.utils.book_append_sheet(wb, ws, ('ورقة ' + (++n)).slice(0, 31));
    });
  }));
  if (!n) return toast('لا توجد جداول في هذا النموذج', true);
  const out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  download(new Blob([out], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), name + '.xlsx');
}
function fname(t) { return (t + ' - ' + S.s.yearTxt).replace(/[\\/:*?"<>|]/g, '-'); }

/* ----- كشوف الطلاب ----- */
function stuPages() {
  const l = filteredStudents(); const cols = STU_COLS.filter(c => SF.cols.includes(c[0]));
  const ttl = SF.title.trim() || 'كشف أسماء الطلاب';
  const groups = [];
  if (SF.split === 'section') { groupRuns(l.slice().sort((a, b) => gi(a.g) - gi(b.g) || a.sec - b.sec), x => x.g + '-' + x.sec).forEach(r => groups.push({ sub: r.items[0].sec ? `${gname(r.items[0].g)} – الشعبة ( ${r.items[0].sec} )` : gname(r.items[0].g), items: sortWithin(r.items) })); }
  else if (SF.split === 'grade') { groupRuns(l.slice().sort((a, b) => gi(a.g) - gi(b.g)), x => x.g).forEach(r => groups.push({ sub: gname(r.items[0].g), items: sortWithin(r.items) })); }
  else groups.push({ sub: SF.g !== 'all' ? GNAME[SF.g] : '', items: l });
  const pages = [], MAX = SF.rpp === 'max' || !+SF.rpp;
  const hd = () => [cols.map(c => H(c[1], c[0] === 'n' ? { w: '34%' } : c[0] === 'i' ? { w: '5%' } : {}))];
  groups.forEach(gr => {
    const n = gr.items.length, build = (a, b, last, tot) => { const rows = hd(); gr.items.slice(a, b).forEach((x, k) => rows.push(cols.map(c => c[0] === 'n' ? { v: esc(x.n), al: 'right' } : c[0] === 'g' ? Gc(x.g, GSHORT[x.g] || '—') : c[0] === 'i' ? a + k + 1 : stuVal(x, c[0], a + k))));
      return title(esc(ttl), `${gr.sub ? gr.sub + ' — ' : ''}عدد الطلاب: ${n}${tot ? ` — صفحة ${tot}` : ''}`) + T(rows, { cls: MAX ? 'stu cmpk' : 'stu' }); };
    let ranges = [];
    if (MAX) { /* أقصى عدد يتسع للورقة بخط مقروء (9.5) — بالقياس الفعلي */ let a = 0; while (a < Math.max(1, n)) { let lo = a + 1, hi = Math.max(a + 1, n), best = a + 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (bodyFits(build(a, m, false, '00 من 00'), false, 0.99)) { best = m; lo = m + 1; } else hi = m - 1; } ranges.push([a, best]); a = best; } }
    else { const rpp = Math.max(10, Math.min(45, +SF.rpp)); for (let a = 0; a < Math.max(1, n); a += rpp) ranges.push([a, Math.min(n, a + rpp)]); }
    ranges.forEach(([a, b], k) => pages.push(build(a, b, k === ranges.length - 1, ranges.length > 1 ? `${k + 1} من ${ranges.length}` : '')));
  });
  return pages;
}
function sortWithin(items) { return items.slice().sort((a, b) => SF.sort === 'seat' ? (a.seat || 0) - (b.seat || 0) : a.n.localeCompare(b.n, 'ar')); }
function stuExcel() {
  const l = filteredStudents(); const cols = STU_COLS.filter(c => SF.cols.includes(c[0]) && !['sig', 'note'].includes(c[0]));
  const data = l.map((x, i) => { const o = {}; cols.forEach(c => { o[c[1]] = c[0] === 'i' ? i + 1 : c[0] === 'g' ? gname(x.g) : c[0] === 'ph' ? fmtPhone(x.ph) : c[0] === 'ph2' ? fmtPhone(x.ph2) : c[0] === 'n' ? x.n : x[c[0]] || ''; }); return o; });
  const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
  const ws = XLSX.utils.json_to_sheet(data); ws['!cols'] = cols.map(c => ({ wch: c[0] === 'n' ? 36 : 14 })); ws['!views'] = [{ RTL: true }];
  XLSX.utils.book_append_sheet(wb, ws, 'الطلاب');
  download(new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })]), fname(SF.title.trim() || 'كشف الطلاب') + '.xlsx');
}

/* ===================== الرمز الخاص ===================== */
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join(''); }
/* ===================== المزامنة بين الأجهزة ===================== */
const API = '/api/sync';
/* ===== ثلاثة حفظ مستقلة للإسناد + قسم الاختبارات ===== */
const TA_SETS = ['ta', 'ta-agent', 'ta-shared'];
const SET_DEF = { ta: { n: 'حفظ فهد', d: 'الإسناد الذي تُبنى عليه الاختبارات', c: '#2563eb', ic: 'ف' }, 'ta-agent': { n: 'حفظ الوكيل', d: 'إسناد يُحضّره وكيل شؤون المعلمين', c: '#ea580c', ic: 'و' }, 'ta-shared': { n: 'المشاركة معاً', d: 'إسناد مشترك يعدّله الجميع', c: '#059669', ic: 'م' } };
const ALL_SECS = ['ex', ...TA_SETS, 'daily', 'act', 'actimg'];
const isSet = s => TA_SETS.includes(s);
let ACTIVE = (() => { try { const v = localStorage.getItem(LS_KEY + '-taset'); return TA_SETS.includes(v) ? v : 'ta'; } catch (e) { return 'ta'; } })();
function setStore(id) { try { return JSON.parse(localStorage.getItem(LS_KEY + '-set-' + id) || 'null'); } catch (e) { return null; } }
function setStoreSave(id, d) { try { localStorage.setItem(LS_KEY + '-set-' + id, JSON.stringify(d)); } catch (e) { } }
function emptySet(id) { return { ta: [], teachers: [], taPrint: clone(DEF_NOW().s.taPrint), up: { ta: null, tch: null }, meta: { n: SET_DEF[id].n, d: SET_DEF[id].d } }; }
const SET_SEM_DEF = { ta: null, 'ta-agent': 'الثاني', 'ta-shared': null };
function setMeta(id) { const d = id === ACTIVE ? { meta: S.taMeta } : setStore(id); const m = (d && d.meta) || {}; return { n: IS_ADULT && id === 'ta' && (!m.n || m.n === SET_DEF.ta.n) ? 'أبي محجن' : (m.n || SET_DEF[id].n), d: m.d != null ? m.d : SET_DEF[id].d, sem: m.sem || SET_SEM_DEF[id] || S.s.sem, y: m.y || S.s.yearTxt }; }
function updSetMeta(id, patch) { if (id === ACTIVE) { S.taMeta = Object.assign({}, setMeta(id), S.taMeta || {}, patch); save(); } else { const d = secData(id); d.meta = Object.assign({}, setMeta(id), d.meta || {}, patch); setStoreSave(id, d); syncSoon(); } }
const semShort = s => /الثاني|2/.test(s) ? 'ف2' : /الثالث|3/.test(s) ? 'ف3' : 'ف1';
/* نماذج الإسناد تُطبع بفصل وعام الحفظ الذي بُنيت منه، دون تغيير إعدادات بقية النظام */
const TA_FORMS = ['taSheet', 'taLoad'];
/* للطباعة والتحميل: يبقى الفصل الخاص بالحفظ حتى تُغلق المعاينة أو ينتهي التحميل */
async function withSetSemAsync(id, fn) {
  const m = setMeta(id), keep = { sem: S.s.sem, y: S.s.yearTxt };
  if (m.sem === keep.sem && m.y === keep.y) return fn();
  S.s.sem = m.sem; S.s.yearTxt = m.y; await drawBrand();
  const restore = async () => { S.s.sem = keep.sem; S.s.yearTxt = keep.y; await drawBrand(); };
  try { await fn(); } catch (e) { console.error(e); }
  if (PV) { const iv = setInterval(async () => { if (!PV) { clearInterval(iv); await restore(); } }, 400); } else await restore();
}
async function withSetSem(id, fn) {
  const m = setMeta(id), keep = { sem: S.s.sem, y: S.s.yearTxt };
  if (m.sem === keep.sem && m.y === keep.y) return fn();
  S.s.sem = m.sem; S.s.yearTxt = m.y; await drawBrand();
  let out; try { out = fn(); } finally { S.s.sem = keep.sem; S.s.yearTxt = keep.y; await drawBrand(); }
  return out;
}
const freezeHdr = groups => groups.map(g => Object.assign({}, g, { pages: g.pages.map(p => p.replace(/class="brand-hdr phdr"/g, 'class="phdr"').replace(/class="brand-ftr pftr"/g, 'class="pftr"')) }));

const SYNC_SECS = new Proxy({ ex: 'الاختبارات', daily: 'الانتظار والمناوبة والجدول المدرسي', act: 'النشاط الطلابي', actimg: 'شواهد النشاط (الصور)' }, { get: (o, k) => isSet(k) ? 'إسناد ' + setMeta(k).n : o[k] });
let SYNC = (() => { try { return JSON.parse(localStorage.getItem(LS_KEY + '-sync') || '{}'); } catch (e) { return {}; } })();
let SYNC_CODE = (() => { try { return localStorage.getItem(BASE_KEY + '-code') || ''; } catch (e) { return ''; } })();
let SYNC_ST = { state: 'idle', err: '' }, syncT = null, syncBusy = false, syncOnline = true;
function syncSave() { try { localStorage.setItem(LS_KEY + '-sync', JSON.stringify(SYNC)); } catch (e) { } }
function syncSetCode(c) { SYNC_CODE = c; try { localStorage.setItem(BASE_KEY + '-code', c); } catch (e) { } UNLOCKED = true; syncNow(); }
async function verifyCode(c) {
  try {
    const r = await fetch(API + '?check', { method: 'POST', headers: { 'x-code': c }, cache: 'no-store' });
    if (r.status === 200) return true; if (r.status === 429) return 'locked'; if (r.status === 401) return false;
    throw new Error('svc');
  } catch (e) { return (await sha(c)) === CODE_HASH; } /* بدون اتصال: تحقق محلي */
}
function secData(sec) {
  if (isSet(sec)) {
    if (sec !== ACTIVE) return setStore(sec) || (sec === 'ta' && !setStore('ta') ? emptySet(sec) : emptySet(sec));
    return { ta: S.ta, teachers: S.teachers, taPrint: S.s.taPrint, up: { ta: S.uploads.ta || null, tch: S.uploads.tch || null }, meta: S.taMeta || { n: SET_DEF[sec].n, d: SET_DEF[sec].d } };
  }
  if (sec === 'daily') return S.daily || {};
  if (sec === 'act') return S.act || {};
  if (sec === 'actimg') return S.actImg || {};
  const o = Object.assign({}, S); delete o.ta; delete o.teachers; delete o.taMeta; delete o.daily; delete o.act; delete o.actImg;
  /* المصغّرات تُبنى على كل جهاز من الملفات الأصلية — لا تُرسل للسحابة ولا تثقل المزامنة */
  if (o.port) { o.port = Object.assign({}, o.port); delete o.port.thumbs; delete o.port.pthumbs; }
  o.s = Object.assign({}, S.s); delete o.s.taPrint;
  o.uploads = Object.assign({}, S.uploads); delete o.uploads.ta; delete o.uploads.tch;
  return o;
}
function applySec(sec, d) {
  if (sec === 'daily') { S.daily = d || {}; DH = null; stampDaily(); return; }
  if (sec === 'actimg') { S.actImg = d && typeof d === 'object' ? d : {}; return; }
  if (sec === 'act') { S.act = d && Array.isArray(d.rows) ? d : null; if (typeof actBaseSet === 'function') actBaseSet(d); return; }
  if (isSet(sec)) {
    if (sec !== ACTIVE) { setStoreSave(sec, d); return; }
    S.ta = d.ta || []; S.teachers = d.teachers || []; if (d.taPrint) S.s.taPrint = d.taPrint;
    S.uploads.ta = d.up && d.up.ta || undefined; S.uploads.tch = d.up && d.up.tch || undefined;
    S.taMeta = d.meta || { n: SET_DEF[sec].n, d: SET_DEF[sec].d };
  } else {
    const keep = secData(ACTIVE), keepDaily = S.daily, keepAct = S.act, keepImg = S.actImg;
    S = deepMerge(clone(DEF_NOW()), d); S.daily = keepDaily; S.act = keepAct; S.actImg = keepImg; delete S.s.act;
    S.ta = keep.ta; S.teachers = keep.teachers; S.s.taPrint = keep.taPrint; S.uploads = S.uploads || {}; S.uploads.ta = keep.up.ta || undefined; S.uploads.tch = keep.up.tch || undefined; S.taMeta = keep.meta;
  }
  normState();
}
/* التبديل بين الحفظ على هذا الجهاز: الاختبارات والتكليفات تُبنى على الحفظ النشط */
async function setActive(id) {
  if (id === ACTIVE) { try { localStorage.setItem(LS_KEY + '-taset', id); } catch (e) { } return render(); }
  setStoreSave(ACTIVE, clone(secData(ACTIVE)));
  const d = setStore(id) || emptySet(id);
  ACTIVE = id; try { localStorage.setItem(LS_KEY + '-taset', id); } catch (e) { }
  applySec(id, d); save(true); window.__thumbs = {}; renderNav(); render();
  toast(`تعمل الآن على «${setMeta(id).n}» — ${S.ta.length} سطراً`);
  syncNow({ silent: true });
}
function buildStFromTaSafe() { try { if (S.ta.length && typeof buildStFromTa === 'function') buildStFromTa(); } catch (e) { } }
function previewSet(id) {
  const keep = { ta: S.ta, teachers: S.teachers }; const d = secData(id); let pages;
  try { S.ta = d.ta || []; S.teachers = d.teachers || []; pages = buildForm(FORMS.find(x => x.id === 'taSheet'), {}); }
  finally { S.ta = keep.ta; S.teachers = keep.teachers; }
  return withSetSemAsync(id, () => openPreview([{ land: false, pages, t: 'كشف الإسناد' }], fname('كشف الإسناد - ' + setMeta(id).n + ' - الفصل ' + setMeta(id).sem)));
}
function copySet(from, to) {
  const d = clone(secData(from)); d.meta = clone(secData(to).meta || { n: SET_DEF[to].n, d: SET_DEF[to].d });
  applySec(to, d); save(true); syncSoon();
}
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + ':' + s.length; }
async function gz(str) {
  if (typeof CompressionStream === 'undefined') return { body: new TextEncoder().encode(str), enc: 'json' };
  const cs = new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'));
  return { body: new Uint8Array(await new Response(cs).arrayBuffer()), enc: 'gzip' };
}
async function ungz(buf, enc) {
  if (enc !== 'gzip') return new TextDecoder().decode(buf);
  const ds = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
  return await new Response(ds).text();
}
/* هل بيانات القسم على هذا الجهاز ما زالت افتراضية (لم يُعمل عليها)؟ تُتجاهل تفضيلات العرض */
function coreOf(sec) { const d = secData(sec); if (sec === 'act' || sec === 'daily' || sec === 'actimg') return JSON.stringify(d); if (isSet(sec)) return JSON.stringify([d.ta, d.teachers]); const s = {}; Object.keys(DEF_NOW().s).forEach(k => s[k] = d.s[k]); return JSON.stringify([s, d.days, d.com, d.students, d.guide, d.obs, d.st, d.special]); }
function pristine(sec) { if (sec === 'actimg') return !S.actImg || !Object.keys(S.actImg).length; if (sec === 'act') return !S.act || !S.act.at; if (sec === 'daily') { const d = S.daily || {}; return !d.tt && !Object.keys(d.wait || {}).length && !Object.keys(d.duty || {}).length; } if (isSet(sec) && sec !== 'ta') { const d = secData(sec); return !(d.ta || []).length && !(d.teachers || []).length; } const cur = S; let h; try { S = clone(DEF_NOW()); normState(); h = coreOf(sec); } finally { S = cur; } return h === coreOf(sec); }
function syncDirty(sec) { const s = SYNC[sec] || {}; return hashStr(JSON.stringify(secData(sec))) !== s.h; }
function syncSoon() { if (!SYNC_CODE) return; clearTimeout(syncT); syncT = setTimeout(syncNow, 1800); syncBadge(); }
function devName() { try { const n = localStorage.getItem(BASE_KEY + '-dev'); if (n) return n; } catch (e) { } return /Mobi|iPhone|Android/i.test(navigator.userAgent) ? 'جوال' : 'كمبيوتر'; }
function whoAmI() { return encodeURIComponent((ROLE || 'admin') + '|' + devName().slice(0, 24)); }
function byLabel(b) { b = String(b || ''); if (!b) return ''; if (/^(ta|ex)-[md]$/.test(b)) return b.endsWith('m') ? 'جوال' : 'كمبيوتر'; try { const v = decodeURIComponent(b); if (v.includes('|')) { const [r, n] = v.split('|'); return (PEOPLE[r] ? PEOPLE[r].who + ' — ' : '') + n; } return v; } catch (e) { return b; } }
async function api(method, q, opt = {}) {
  if (IS_ADULT) q = q.replace(/sec=([^&]+)/, 'sec=a-$1').replace(/^\?meta$/, '?meta&p=a');
  const r = await fetch(API + q, { method, cache: 'no-store', headers: Object.assign({ 'x-code': SYNC_CODE, 'x-by': whoAmI() }, opt.headers || {}), body: opt.body });
  if (r.status === 401) { SYNC_CODE = ''; try { localStorage.removeItem(BASE_KEY + '-code'); } catch (e) { } throw Object.assign(new Error('auth'), { code: 401 }); }
  return r;
}
async function pullSec(sec) {
  const r = await api('GET', '?sec=' + sec); if (r.headers.get('content-type').includes('json')) return null;
  const at = r.headers.get('x-at'), enc = r.headers.get('x-enc') || 'gzip';
  const txt = await ungz(new Uint8Array(await r.arrayBuffer()), enc);
  return { at, data: JSON.parse(txt), by: byLabel(r.headers.get('x-by')), byRaw: r.headers.get('x-by') || '' };
}
/* ملفات الطلاب المرفوعة قرار مقصود: تُعتمد على هذا الجهاز وتُنشر لكل الأجهزة ولا تطغى عليها نسخة سحابية أقدم */
function exForce(v) { try { if (v === true) localStorage.setItem(LS_KEY + '-exforce', String(Date.now())); else if (v === false) localStorage.removeItem(LS_KEY + '-exforce'); return !!localStorage.getItem(LS_KEY + '-exforce'); } catch (e) { return false; } }
/* ===== دمج ثلاثي على مستوى كل حقل: لا يضيع تعديل أي جهاز — تعديلك يبقى، وتعديل الجهاز الآخر يُضاف ===== */
const SUBK = ['s', 'uploads'];
function keyH(d) { const o = {}; if (!d || typeof d !== 'object') return o; Object.keys(d).forEach(k => { const v = d[k]; if (SUBK.includes(k) && v && typeof v === 'object' && !Array.isArray(v)) Object.keys(v).forEach(sk => { o[k + '.' + sk] = hashStr(JSON.stringify(v[sk])); }); else o[k] = hashStr(JSON.stringify(v === undefined ? null : v)); }); return o; }
function fGet(d, fk) { const i = fk.indexOf('.'); if (i > 0 && SUBK.includes(fk.slice(0, i))) { const o = d[fk.slice(0, i)]; return o ? o[fk.slice(i + 1)] : undefined; } return d[fk]; }
function fSet(d, fk, v) { const i = fk.indexOf('.'); if (i > 0 && SUBK.includes(fk.slice(0, i))) { const a = fk.slice(0, i); d[a] = d[a] && typeof d[a] === 'object' ? d[a] : {}; if (v === undefined) delete d[a][fk.slice(i + 1)]; else d[a][fk.slice(i + 1)] = v; return; } if (v === undefined) delete d[fk]; else d[fk] = v; }
function merge3(L, R, kh) { const res = clone(R), fl = Object.assign({}, keyH(L)), fr = keyH(R); let mine = 0; const both = [];
  new Set(Object.keys(fl).concat(Object.keys(fr))).forEach(fk => { const lh = fl[fk], rh = fr[fk], bh = kh[fk]; if (lh === rh) return;
    if (lh === bh) return; /* لم أعدّله أنا: تبقى نسخة الجهاز الآخر */
    if (rh !== bh) both.push(fk); /* عدّله الجهازان: يُعتمد تعديل هذا الجهاز لأنه الأحدث عند صاحبه */
    fSet(res, fk, clone(fGet(L, fk))); mine++; });
  return { data: res, mine, both }; }
function normRemote(sec, data) { const bak = S; try { S = clone(S); applySec(sec, data); return clone(secData(sec)); } finally { S = bak; } }
async function pushSec(sec, force) {
  let d = secData(sec), str = JSON.stringify(d), note = '';
  let p = await gz(str);
  if (p.body.byteLength > 5.3e6 && sec === 'ex' && S.s.gs && S.s.gs.file) { d = clone(d); d.s.gs = Object.assign({}, d.s.gs, { file: null, src: 'builtin' }); p = await gz(JSON.stringify(d)); note = ' (بيان الدرجات المرفوع كبير فبقي على هذا الجهاز فقط)'; }
  const r = await api('PUT', '?sec=' + sec, { body: p.body, headers: { 'x-base': (SYNC[sec] || {}).at || '', 'x-enc': p.enc, 'content-type': 'application/octet-stream', ...(force ? { 'x-force': '1' } : {}) } });
  if (r.status === 409) return 'conflict';
  if (!r.ok) throw new Error('push ' + r.status);
  const m = await r.json(); SYNC[sec] = { at: m.at, h: hashStr(str), kh: keyH(d), t: Date.now() }; syncSave(); if (sec === 'act' && typeof actBaseSet === 'function') actBaseSet(d); if (note) toast('تمت المزامنة' + note);
  return 'ok';
}
function busyTyping() { const a = document.activeElement; return a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && !/checkbox|radio|file/.test(a.type))) && !a.closest('.modal,.pickm'); }
async function syncNow(opts = {}) {
  if (!SYNC_CODE || syncBusy) return; syncBusy = true; SYNC_ST = { state: 'busy' }; syncBadge();
  try {
    const meta = await (await api('GET', '?meta')).json(); let changed = false;
    for (const sec of ALL_SECS) {
      const rm = meta[sec], lm = SYNC[sec] || {}, dirty = syncDirty(sec);
      /* النشاط الطلابي: الجهاز الذي لم يفتحه بعد يستقبل فقط ولا يرسل نسخة فارغة */
      if (sec === 'actimg' && pristine('actimg')) { if (rm && rm.at !== lm.at) { const p = await pullSec('actimg'); if (p && p.data) { applySec('actimg', p.data); SYNC.actimg = { at: p.at, h: hashStr(JSON.stringify(p.data)), t: Date.now() }; syncSave(); changed = true; } } continue; }
      if (sec === 'act' && !(S.act && Array.isArray(S.act.rows))) { if (rm && rm.at !== lm.at) { const p = await pullSec('act'); if (p && p.data && Array.isArray(p.data.rows)) { applySec('act', p.data); SYNC.act = { at: p.at, h: hashStr(JSON.stringify(p.data)), t: Date.now() }; syncSave(); changed = true; } } continue; }
      /* جهاز يعمل على «حفظ الوكيل»: قسم الاختبارات للقراءة فقط، فلا يمس عمله بيانات الاختبارات */
      if (sec === 'ex' && exForce() && (!lm.kh || !rm || rm.at === lm.at)) { if ((await pushSec('ex', true)) === 'ok') { exForce(false); if (PENDING.ex) { delete PENDING.ex; pendShow(); } } continue; }
      if (sec === 'ex' && exReadOnly() && !dirty) { if (rm && rm.at !== lm.at) { const p = await pullSec('ex'); if (p) { applySec('ex', p.data); SYNC.ex = { at: p.at, h: hashStr(JSON.stringify(secData('ex'))), kh: keyH(secData('ex')), t: Date.now() }; syncSave(); changed = true; } } continue; }
      if (PENDING[sec] && rm && rm.at === lm.at) { delete PENDING[sec]; pendShow(); }
      if (rm && rm.at !== lm.at) {
        /* يوجد إصدار أحدث من جهاز آخر */
        if (!lm.at && dirty && !pristine(sec)) {
          const useCloud = await choiceBox(`يوجد على السحابة نسخة من «${SYNC_SECS[sec]}» حُفظت ${fmtAt(rm.at)}${rm.by ? ' من ' + byLabel(rm.by) : ''}، وعلى هذا الجهاز بيانات أخرى. أيهما تعتمد؟`, 'نسخة السحابة', 'بيانات هذا الجهاز');
          if (!useCloud) { await pushSec(sec, true); continue; }
        } else if (lm.at && syncMode(sec) === 'ask') {
          /* وضع «اسألني»: لا يُطبَّق التعديل حتى توافق */
          if (!PENDING[sec] || PENDING[sec].at !== rm.at) { const p = await pullSec(sec); if (p) { PENDING[sec] = { at: p.at, by: p.by, byRaw: p.byRaw, data: p.data, diff: secDiff(sec, secData(sec), p.data) }; pendShow(); } }
          continue;
        } else if (sec === 'actimg' && dirty && lm.at) {
          const p = await pullSec('actimg'); if (!p) continue; const m = Object.assign({}, p.data || {}); let n = 0;
          Object.entries(S.actImg || {}).forEach(([k, v]) => { const o = m[k]; if (!o || String(v.at || '') > String(o.at || '')) { m[k] = v; n++; } });
          applySec('actimg', m); SYNC.actimg = { at: p.at, h: hashStr(JSON.stringify(p.data)), t: Date.now() }; syncSave(); changed = true; if (n) await pushSec('actimg'); continue;
        } else if (sec === 'act' && dirty && lm.at && typeof actMerge === 'function') {
          const p = await pullSec('act'); if (!p) continue; const m = actMerge(actBase(), S.act, p.data);
          applySec('act', m.data); actBaseSet(p.data); SYNC.act = { at: p.at, h: hashStr(JSON.stringify(p.data)), t: Date.now() }; syncSave(); changed = true;
          if (m.n) { await pushSec('act'); toast('دُمجت تعديلاتك مع تعديلات الجهاز الآخر في «النشاط الطلابي» ✓'); }
          continue;
        } else if (sec === 'daily' && dirty && lm.at) {
          const p = await pullSec('daily'); if (!p) continue; const m = mergeDaily(S.daily, p.data);
          applySec('daily', m.data); SYNC.daily = { at: p.at, h: hashStr(JSON.stringify(p.data)), t: Date.now() }; syncSave(); changed = true;
          if (m.n) { await pushSec('daily'); toast('دُمجت تعديلاتك مع تعديلات الجهاز الآخر في «الانتظار والمناوبة» ✓'); }
          continue;
        } else if (dirty && lm.at && lm.kh && !(isSet(sec) && sec !== ACTIVE)) {
          const p = await pullSec(sec); if (!p) continue; const L = clone(secData(sec)), R = normRemote(sec, p.data), m = merge3(L, R, lm.kh);
          try { localStorage.setItem(LS_KEY + '-conflict-' + sec, JSON.stringify({ at: new Date().toISOString(), data: L })); } catch (e) { }
          applySec(sec, m.data); SYNC[sec] = { at: p.at, h: hashStr(JSON.stringify(R)), kh: keyH(R), t: Date.now() }; syncSave(); changed = true;
          if (m.mine && (await pushSec(sec)) === 'conflict') { opts.retry = (opts.retry || 0) + 1; if (opts.retry < 3) { syncBusy = false; return syncNow(opts); } }
          if (!opts.silent || m.both.length) toast(`دُمجت تعديلاتك مع تعديلات جهاز آخر في «${SYNC_SECS[sec]}» ✓${m.both.length ? ' — حيث عُدّل الشيء نفسه من الجهازين اعتُمد تعديلك' : ''}`);
          continue;
        } else if (dirty && lm.at) { localStorage.setItem(LS_KEY + '-conflict-' + sec, JSON.stringify({ at: new Date().toISOString(), data: secData(sec) })); toast(`حُدّث «${SYNC_SECS[sec]}» من جهاز آخر — حُفظت تعديلاتك غير المتزامنة كنسخة في «النسخ الاحتياطي»`); }
        else if (busyTyping()) continue;
        const p = await pullSec(sec); if (!p) continue;
        applySec(sec, p.data); SYNC[sec] = { at: p.at, h: hashStr(JSON.stringify(secData(sec))), kh: keyH(secData(sec)), t: Date.now() }; syncSave(); changed = true;
      } else if ((dirty || !rm) && !PENDING[sec]) {
        if ((await pushSec(sec)) === 'conflict') { opts.retry = (opts.retry || 0) + 1; if (opts.retry < 3) { syncBusy = false; return syncNow(opts); } }
      }
    }
    if (exForce() && !syncDirty('ex')) exForce(false);
    if (changed) { try { localStorage.setItem(LS_KEY, JSON.stringify(typeof pfSerial === 'function' ? pfSerial(S) : S)); } catch (e) { } window.__thumbs = {}; await drawBrand(); renderNav(); render(); }
    syncOnline = true; SYNC_ST = { state: 'ok' };
    if (typeof autoSeed === 'function') autoSeed(meta);
  } catch (e) {
    syncOnline = false; SYNC_ST = { state: e.code === 401 ? 'auth' : 'off' };
  } finally { syncBusy = false; syncBadge(); }
}
/* ===== التحكم في تعديلات الأجهزة الأخرى: اسألني / تلقائي ===== */
let PENDING = {};
function syncMode(sec) { const def = sec === 'ta-shared' ? 'ask' : 'auto'; try { const m = JSON.parse(localStorage.getItem(LS_KEY + '-mode2') || '{}'); return m[sec] || def; } catch (e) { return def; } }
function setSyncMode(sec, v) { let m = {}; try { m = JSON.parse(localStorage.getItem(LS_KEY + '-mode2') || '{}'); } catch (e) { } m[sec] = v; try { localStorage.setItem(LS_KEY + '-mode2', JSON.stringify(m)); } catch (e) { } }
/* ملخص الفرق بين نسختين من القسم */
function secDiff(sec, A, B) {
  const out = []; let short = [];
  if (isSet(sec)) {
    const key = x => `${x.g}|${normName(x.sub)}|${String(x.sec || '').replace(/\s/g, '')}`, lab = x => `${x.sub} (${GSHORT[x.g] || ''}${x.sec ? '، ش ' + x.sec : ''})`;
    const ma = new Map((A.ta || []).map(x => [key(x), x])), mb = new Map((B.ta || []).map(x => [key(x), x]));
    let add = 0, del = 0, chg = 0;
    mb.forEach((x, k) => { const y = ma.get(k); if (!y) { add++; out.push(['add', `إضافة: ${lab(x)} — ${x.t || 'بلا معلم'}`]); } else if (normName(y.t) !== normName(x.t)) { chg++; out.push(['chg', `تغيير المعلم: ${lab(x)} — ${y.t || 'بلا معلم'} ← ${x.t || 'بلا معلم'}`]); } else if (String(y.h || '') !== String(x.h || '')) { out.push(['chg', `تغيير الحصص: ${lab(x)} — ${y.h || '–'} ← ${x.h || '–'}`]); chg++; } });
    ma.forEach((x, k) => { if (!mb.has(k)) { del++; out.push(['del', `حذف: ${lab(x)} — ${x.t || ''}`]); } });
    const ta = new Set((A.teachers || []).map(normName)), tb = new Set((B.teachers || []).map(normName));
    const tAdd = (B.teachers || []).filter(n => !ta.has(normName(n))), tDel = (A.teachers || []).filter(n => !tb.has(normName(n)));
    tAdd.forEach(n => out.push(['add', `معلم جديد في القائمة: ${n}`])); tDel.forEach(n => out.push(['del', `حُذف من قائمة المعلمين: ${n}`]));
    const nn = (n, one, many) => n === 1 ? one : `${n} ${many}`; if (add) short.push('أضاف ' + nn(add, 'سطراً', 'أسطر')); if (chg) short.push('غيّر ' + nn(chg, 'سطراً', 'أسطر')); if (del) short.push('حذف ' + nn(del, 'سطراً', 'أسطر')); if (tAdd.length || tDel.length) short.push(`المعلمون: +${tAdd.length} −${tDel.length}`);
  } else if (sec === 'act') {
    const ra = (A.rows || []).length, rb = (B.rows || []).length; out.push(['chg', ra !== rb ? `أسطر إسناد النشاط: ${ra} ← ${rb}` : 'تعديل في إسناد برامج النشاط أو مواعيدها']);
  } else if (sec === 'daily') {
    out.push(['chg', 'تعديل في الانتظار والمناوبة']);
  } else if (sec === 'actimg') {
    out.push(['chg', 'إضافة أو حذف صور شواهد']);
  } else {
    const J = v => JSON.stringify(v == null ? null : v);
    const sa = (A.students || []).length, sb = (B.students || []).length; if (sa !== sb) out.push(['chg', `عدد الطلاب: ${sa} ← ${sb}`]); else if (J(A.students) !== J(B.students)) out.push(['chg', 'تعديل في بيانات الطلاب أو توزيعهم على اللجان']);
    if (J(A.days) !== J(B.days)) out.push(['chg', 'تغيير في جدول الاختبارات']);
    if (J(A.com) !== J(B.com)) out.push(['chg', 'تغيير في اللجان أو أعدادها']);
    const oa = A.obs || {}, ob = B.obs || {}; let oc = 0; new Set([...Object.keys(oa), ...Object.keys(ob)]).forEach(k => { if (J(oa[k]) !== J(ob[k])) oc++; }); if (oc) out.push(['chg', `تغيير في توزيع الملاحظين (${oc} موضع)`]);
    if (J(A.st) !== J(B.st)) out.push(['chg', 'تغيير في المواد المختبرة أو واضعي الأسئلة']);
    if (J(A.special) !== J(B.special)) out.push(['chg', 'تغيير في القوائم الخاصة']);
    if (J(A.guide) !== J(B.guide)) out.push(['chg', 'تغيير في ملف الإرشاد']);
    if (J(A.s) !== J(B.s)) out.push(['chg', 'تغيير في الإعدادات']);
    short = out.slice(0, 2).map(x => x[1]); if (out.length > 2) short.push(`و${out.length - 2} تغييرات أخرى`);
  }
  return { lines: out, short: short.join('، ') || 'لا فرق ظاهر في البيانات' };
}
function pendShow() {
  const box = $('#pendBox'); if (!box) return;
  box.innerHTML = Object.entries(PENDING).map(([sec, p]) => `<div class="pend" role="alert" style="--pc:${personColor(p.byRaw)}"><div class="pdt"><b>تحديث لـ«${SYNC_SECS[sec]}» من ${esc(p.by || 'جهاز آخر')}</b><span>${esc(fmtAt(p.at))} — ${esc(p.diff.short)}</span></div>
    <div class="pda"><button class="btn sm ghost" data-act="pendView" data-v="${sec}" type="button">عرض التغييرات</button><button class="btn sm pri" data-act="pendApply" data-v="${sec}" type="button">اعتماد تعديله</button><button class="btn sm" data-act="pendKeep" data-v="${sec}" type="button">الإبقاء على نسختي</button></div></div>`).join('');
  syncBadge();
}
function diffModal(title, d, actions) {
  let m = $('#diffModal'); if (!m) { m = document.createElement('div'); m.id = 'diffModal'; m.className = 'modal'; document.body.appendChild(m); }
  m.innerHTML = `<div class="box tchbox"><h3>${esc(title)}</h3><p class="hint">${esc(d.short)}</p><div class="tlist dlist">${d.lines.length ? d.lines.map(([k, s]) => `<div class="dl ${k}">${esc(s)}</div>`).join('') : '<p class="hint">لا توجد فروق</p>'}</div><div class="acts">${actions || ''}<button class="btn ghost" data-dm="close" type="button">إغلاق</button></div></div>`;
  m.hidden = false; m.onclick = e => { if (e.target === m || e.target.closest('[data-dm="close"]')) m.hidden = true; if (e.target.closest('[data-act]')) m.hidden = true; };
}
async function pendApply(sec) { const p = PENDING[sec]; if (!p) return; applySec(sec, p.data); SYNC[sec] = { at: p.at, h: hashStr(JSON.stringify(secData(sec))), kh: keyH(secData(sec)), t: Date.now() }; syncSave(); delete PENDING[sec]; try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) { } pendShow(); window.__thumbs = {}; await drawBrand(); renderNav(); render(); toast(`اعتُمد تعديل «${SYNC_SECS[sec]}»`); }
async function pendKeep(sec) {
  const p = PENDING[sec]; if (!p) return;
  if (!(await confirmBox(`الإبقاء على نسختك من «${SYNC_SECS[sec]}» واعتمادها على السحابة؟ ستصل نسختك للأجهزة الأخرى، وتبقى نسخة ${p.by || 'الجهاز الآخر'} محفوظة في «سجل النسخ» لتستعيدها متى شئت.`))) return;
  delete PENDING[sec]; try { await pushSec(sec, true); toast('اعتُمدت نسختك ✓'); } catch (e) { toast('تعذّر الاتصال — حاول مرة أخرى', true); } pendShow(); render();
}
/* ===== استمارة خطة التحسين في «الحفظ والنسخ»: حالة المزامنة وسجل النسخ والاستعادة ===== */
const PLAN_SECS = { ipf: 'الاستمارة (الإعدادات والأسابيع والتقويم الخاص)', ipflib: 'مكتبة الاستمارة (الملفات وصياغاتها)' };
function planSyncCard() {
  setTimeout(planSyncInfo, 30);
  return `<section class="card"><h2>📋 استمارة خطة التحسين في مجالات الممارسات الإشرافية</h2>
    <p class="hint">تتزامن تلقائياً بنفس رمز المزامنة، ولكل جزء سجل نسخ مستقل تستعيد منه أي إصدار سابق.</p>
    <div class="syncgrid">${Object.entries(PLAN_SECS).map(([s, n]) => `<div class="synccard"><b>${n}</b><span id="planAt_${s}">${SYNC_CODE ? 'جارٍ التحقق…' : 'فعّل المزامنة بالرمز لتظهر على كل أجهزتك'}</span>${SYNC_CODE ? `<button class="btn sm ghost" data-act="planHist" data-v="${s}" type="button">سجل النسخ</button>` : ''}</div>`).join('')}</div>
    <div class="acts wrap"><button class="btn pri" data-act="planOpen" type="button">فتح الاستمارة</button></div></section>`;
}
const YEAR_SKIP = /-(code|role|dev|tour|tab|whint|profile|conflict-.*)$/;
function yearKeys() { const out = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k || k === 'balat-plan-bridge' || k === 'ipf2.syncMeta') continue; if (yearOwn(k)) out[k] = localStorage.getItem(k); } return out; }
function yearOwn(k) { if (YEAR_SKIP.test(k)) return false; const ad = k.startsWith(BASE_KEY + '-adult'); return IS_ADULT ? ad : ((k.startsWith(BASE_KEY) && !ad) || k.startsWith('ipf2.')); }
async function cloudSec(sec) {
  const r = await fetch(API + '?sec=' + sec, { cache: 'no-store', headers: { 'x-code': SYNC_CODE, 'x-by': whoAmI() } });
  if ((r.headers.get('content-type') || '').includes('json')) return null;
  const buf = new Uint8Array(await r.arrayBuffer());
  const txt = (r.headers.get('x-enc') || 'gzip') === 'gzip' ? await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).text() : new TextDecoder().decode(buf);
  return { at: r.headers.get('x-at') || '', data: JSON.parse(txt) };
}
async function yearExport() {
  save(true); toast('جارٍ تجهيز أرشيف العام…');
  const arc = { kind: 'balat-year', v: 2, scope: IS_ADULT ? 'adult' : 'main', at: new Date().toISOString(), device: devName(), keys: yearKeys(), cloud: {} };
  if (SYNC_CODE && typeof DecompressionStream !== 'undefined') {
    const secs = ['ex', ...TA_SETS, 'daily', 'act', 'actimg'].map(s => IS_ADULT ? 'a-' + s : s).concat(IS_ADULT ? [] : ['ipf', 'ipflib']);
    for (const s of secs) { try { const c = await cloudSec(s); if (c) arc.cloud[s] = c; } catch (e) { } }
  }
  const nK = Object.keys(arc.keys).length, nC = Object.keys(arc.cloud).length;
  const blob = new Blob([JSON.stringify(arc)], { type: 'application/json' });
  download(blob, `أرشيف العام - ${IS_ADULT ? 'مجمع أبي محجن (تعليم الكبار)' : 'ثانوية بلاط الشهداء'} - ${dateToIso(new Date())}.json`);
  const el = $('#yearInfo'); if (el) el.textContent = `تم: ${nK} عنصراً محلياً${nC ? ` + ${nC} قسماً من السحابة` : SYNC_CODE ? '' : ' (فعّل المزامنة ليُضمَّن ما على السحابة أيضاً)'} — الحجم ${(blob.size / 1048576).toFixed(1)} م.ب`;
  toast('تم تنزيل أرشيف العام ✓');
}
async function yearImport(f) {
  let d; try { d = JSON.parse(await f.text()); } catch (e) { return toast('الملف غير صالح', true); }
  if (!d || d.kind !== 'balat-year' || !d.keys) return toast('هذا ليس ملف «أرشيف العام»', true);
  const sc = d.scope || 'main'; if ((sc === 'adult') !== IS_ADULT) return toast(sc === 'adult' ? 'هذا أرشيف تعليم الكبار — افتحه من ملف تعليم الكبار' : 'هذا أرشيف الثانوية — افتحه من ملف الثانوية', true);
  if (!(await unlock('استعادة أرشيف العام'))) return;
  if (!confirm(`استعادة أرشيف ${String(d.at || '').slice(0, 10)}؟ ستُستبدل بيانات هذا الجهاز بمحتوى الأرشيف (تُحفظ نسخة من الحالية تلقائياً أولاً).`)) return;
  try { download(new Blob([JSON.stringify({ kind: 'balat-year', v: 2, scope: IS_ADULT ? 'adult' : 'main', at: new Date().toISOString(), device: devName(), keys: yearKeys(), cloud: {} })], { type: 'application/json' }), `نسخة قبل الاستعادة - ${dateToIso(new Date())}.json`); } catch (e) { }
  Object.entries(d.keys).forEach(([k, v]) => { if (yearOwn(k)) try { localStorage.setItem(k, v); } catch (e) { } });
  const ip = !IS_ADULT && d.cloud && d.cloud.ipf && d.cloud.ipf.data && d.cloud.ipf.data.docs, il = d.cloud && d.cloud.ipflib && d.cloud.ipflib.data && d.cloud.ipflib.data.docs;
  if (ip && !d.keys['ipf2.weeks']) { const w = {}; Object.entries(ip).forEach(([p, v]) => { if (p.startsWith('weeks/') && v) w[p.slice(6)] = Object.assign({ ts: Date.now() }, v); }); localStorage.setItem('ipf2.weeks', JSON.stringify(w)); if (ip['app/settings']) localStorage.setItem('ipf2.settings', JSON.stringify(ip['app/settings'])); }
  if (!IS_ADULT && il && !d.keys['ipf2.lib']) localStorage.setItem('ipf2.lib', JSON.stringify(Object.values(il).filter(Boolean)));
  toast('تمت الاستعادة ✓ — جارٍ إعادة التحميل'); setTimeout(() => location.reload(), 900);
}
async function planSyncInfo() {
  if (!SYNC_CODE || !document.getElementById('planAt_ipf')) return;
  try { const m = await (await fetch(API + '?meta&secs=ipf,ipflib', { cache: 'no-store', headers: { 'x-code': SYNC_CODE, 'x-by': whoAmI() } })).json();
    Object.keys(PLAN_SECS).forEach(s => { const el = document.getElementById('planAt_' + s); if (el) el.innerHTML = m[s] && m[s].at ? 'آخر حفظ: ' + esc(fmtAt(m[s].at)) + ' <em class="tg new">متزامن</em>' : 'لا توجد بيانات على السحابة بعد'; });
  } catch (e) { Object.keys(PLAN_SECS).forEach(s => { const el = document.getElementById('planAt_' + s); if (el) el.textContent = 'تعذّر الاتصال الآن'; }); }
}
async function planHistory(sec) {
  const call = (q, opt = {}) => fetch(API + q, Object.assign({ cache: 'no-store' }, opt, { headers: Object.assign({ 'x-code': SYNC_CODE, 'x-by': whoAmI() }, opt.headers || {}) }));
  let list; try { list = await (await call('?sec=' + sec + '&hist')).json(); } catch (e) { return toast('تعذّر جلب السجل — تحقق من الاتصال', true); }
  let m = $('#diffModal'); if (!m) { m = document.createElement('div'); m.id = 'diffModal'; m.className = 'modal'; document.body.appendChild(m); }
  m.innerHTML = `<div class="box tchbox"><h3>سجل نسخ «${PLAN_SECS[sec]}»</h3><p class="hint">آخر ${list.length} إصداراً قبل الحالي. «استعادة» تجعله المعتمد على كل الأجهزة، ويبقى الحالي محفوظاً في السجل.</p>
    <div class="tlist">${list.length ? list.map(h => `<div class="hrow"><div><b>${esc(fmtAt(h.at))}</b><small>${esc(new Date(h.at).toLocaleDateString('ar-SA-u-nu-latn-ca-gregory'))} · ${esc(byLabel(h.by) || (h.by === 'seed' ? 'نقل من الاستمارة السابقة' : '—'))} · ${Math.round((h.size || 0) / 1024)} ك.ب</small></div><button class="btn sm" data-phr="${esc(h.at)}" type="button">استعادة</button></div>`).join('') : '<p class="hint">لا توجد نسخ سابقة بعد.</p>'}</div>
    <div class="acts"><button class="btn ghost" data-dm="close" type="button">إغلاق</button></div></div>`;
  m.hidden = false;
  m.onclick = async e => {
    if (e.target === m || e.target.closest('[data-dm="close"]')) { m.hidden = true; return; }
    const r = e.target.closest('[data-phr]'); if (!r) return;
    if (!(await confirmBox(`استعادة نسخة ${fmtAt(r.dataset.phr)}؟ تصبح المعتمدة على كل الأجهزة عند فتح الاستمارة.`))) return;
    try {
      const v = await call('?sec=' + sec + '&ver=' + encodeURIComponent(r.dataset.phr)); if ((v.headers.get('content-type') || '').includes('json')) throw 0;
      const body = await v.arrayBuffer(), p = await call('?sec=' + sec, { method: 'PUT', body, headers: { 'x-force': '1', 'x-enc': v.headers.get('x-enc') || 'gzip' } });
      if (!p.ok) throw 0; m.hidden = true; toast('تمت الاستعادة ✓ — افتح الاستمارة لترى النسخة المستعادة'); planSyncInfo();
    } catch (x) { toast('تعذّرت الاستعادة — حاول مرة أخرى', true); }
  };
}
async function showHistory(sec) {
  let list; try { list = await (await api('GET', '?sec=' + sec + '&hist')).json(); } catch (e) { return toast('تعذّر جلب السجل — تحقق من الاتصال', true); }
  let m = $('#diffModal'); if (!m) { m = document.createElement('div'); m.id = 'diffModal'; m.className = 'modal'; document.body.appendChild(m); }
  m.innerHTML = `<div class="box tchbox"><h3>سجل نسخ «${SYNC_SECS[sec]}»</h3><p class="hint">آخر ${list.length} إصداراً محفوظاً على السحابة قبل الإصدار الحالي. «معاينة» تعرض الفرق عن نسختك الحالية، و«استعادة» تعيده نسخةً معتمدة.</p>
    <div class="tlist">${list.length ? list.map(h => `<div class="hrow"><div><b>${esc(fmtAt(h.at))}</b><small>${esc(new Date(h.at).toLocaleDateString('ar-SA-u-nu-latn-ca-gregory'))} · ${esc(byLabel(h.by) || '—')}</small></div><button class="btn sm ghost" data-hv="${esc(h.at)}" type="button">معاينة</button><button class="btn sm" data-hr="${esc(h.at)}" type="button">استعادة</button></div>`).join('') : '<p class="hint">لا توجد إصدارات سابقة بعد.</p>'}</div>
    <div class="acts"><button class="btn ghost" data-dm="close" type="button">إغلاق</button></div></div>`;
  m.hidden = false;
  const getVer = async at => { const r = await api('GET', '?sec=' + sec + '&ver=' + encodeURIComponent(at)); if (r.headers.get('content-type').includes('json')) return null; return JSON.parse(await ungz(new Uint8Array(await r.arrayBuffer()), r.headers.get('x-enc') || 'gzip')); };
  m.onclick = async e => {
    if (e.target === m || e.target.closest('[data-dm="close"]')) { m.hidden = true; return; }
    const v = e.target.closest('[data-hv]'), r = e.target.closest('[data-hr]');
    if (v) { const d = await getVer(v.dataset.hv); if (d) diffModal(`الفرق بين نسختك الحالية ونسخة ${fmtAt(v.dataset.hv)}`, secDiff(sec, secData(sec), d), `<button class="btn pri" data-hr2="${esc(v.dataset.hv)}" type="button">استعادة هذه النسخة</button>`); const dm = $('#diffModal'); dm.onclick = async ev => { if (ev.target === dm || ev.target.closest('[data-dm="close"]')) { dm.hidden = true; return; } const r2 = ev.target.closest('[data-hr2]'); if (r2) { dm.hidden = true; await restoreVer(sec, r2.dataset.hr2, getVer); } }; return; }
    if (r) { m.hidden = true; await restoreVer(sec, r.dataset.hr, getVer); }
  };
}
async function restoreVer(sec, at, getVer) {
  if (!(await confirmBox(`استعادة نسخة «${SYNC_SECS[sec]}» المحفوظة ${fmtAt(at)}؟ تصبح هي المعتمدة على كل الأجهزة، ونسختك الحالية تُحفظ في السجل.`))) return;
  const d = await getVer(at); if (!d) return toast('تعذّر جلب النسخة', true);
  applySec(sec, d); delete PENDING[sec]; try { await pushSec(sec, true); } catch (e) { } save(true); window.__thumbs = {}; await drawBrand(); renderNav(); render(); toast('تمت الاستعادة ✓');
}
function fmtAt(iso) { try { const d = new Date(iso); return d.toLocaleString('ar-SA-u-nu-latn-ca-gregory', { weekday: 'long', hour: '2-digit', minute: '2-digit' }); } catch (e) { return iso; } }
function syncBadge() {
  const el = $('#saveState'); if (!el) return;
  let txt, cls;
  if (!LOCAL_OK) { txt = 'تعذّر الحفظ في المتصفح — صدّر نسخة احتياطية'; cls = 'bad'; }
  else if (!SYNC_CODE) { txt = SYNC_ST.state === 'auth' ? 'انتهت صلاحية الرمز — اضغط لإعادة التفعيل' : 'محفوظ على هذا الجهاز · اضغط لتفعيل المزامنة'; cls = 'ok local'; }
  else if (Object.keys(PENDING).length) { txt = 'تحديث من جهاز آخر بانتظار قرارك'; cls = 'warn'; }
  else if (SYNC_ST.state === 'busy' || syncT && ALL_SECS.some(syncDirty)) { txt = 'جارٍ الحفظ والمزامنة…'; cls = 'busy'; }
  else if (SYNC_ST.state === 'off') { txt = 'محفوظ على الجهاز · المزامنة متوقفة (لا اتصال)'; cls = 'warn'; }
  else { txt = 'محفوظ ومتزامن'; cls = 'ok'; }
  el.textContent = txt; el.className = 'savestate ' + cls; el.setAttribute('role', 'button'); el.tabIndex = 0;
  el.title = ALL_SECS.map(s => `${SYNC_SECS[s]}: ${SYNC[s] && SYNC[s].at ? 'آخر مزامنة ' + fmtAt(SYNC[s].at) : 'لم يُزامن بعد'}`).join('\n');
}
function syncStart() {
  syncBadge();
  if (SYNC_CODE) syncNow();
  setInterval(() => { if (document.visibilityState === 'visible') syncNow({ silent: true }); }, 15000);
  addEventListener('focus', () => syncNow({ silent: true })); addEventListener('pageshow', () => syncNow({ silent: true }));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') syncNow({ silent: true }); else if (SYNC_CODE && ALL_SECS.some(syncDirty)) syncNow({ silent: true }); });
  window.addEventListener('online', () => syncNow({ silent: true }));
  document.addEventListener('focusout', () => setTimeout(() => { if (!busyTyping() && SYNC_CODE) syncSoon(); }, 50));
}
function choiceBox(msg, yes, no) {
  return new Promise(res => { const m = $('#confModal'), Y = $('#confYes'), N = $('#confNo'), oy = Y.textContent, on = N.textContent;
    $('#confMsg').textContent = msg; Y.textContent = yes; N.textContent = no; Y.className = 'btn pri'; m.hidden = false;
    const fin = v => { m.hidden = true; Y.textContent = oy; N.textContent = on; Y.className = 'btn danger'; res(v); };
    Y.onclick = () => fin(true); N.onclick = () => fin(false); });
}
const SLOT_NAMES = { stat: 'إحصائية الطلاب', cal: 'التقويم الدراسي', bell: 'التوقيت المدرسي', ttn: 'جدول الفصل القادم', tt: 'الجدول المدرسي العام', tch: 'قائمة المعلمين', noor: 'ملف الإرشاد الطلابي', guide: 'ملف الإرشاد', ta: 'ملف إسناد المعلمين', gs: 'بيان توزيع الدرجات', com: 'ملف اللجان' };
/* يُطلب الرمز مرة واحدة في الجلسة؛ اختيار الملف يتم أولاً بلمسة مباشرة (متطلب سفاري في الآيفون) ثم التحقق */
let UNLOCKED = (() => { try { return sessionStorage.getItem('balat-unlock') === '1' || !!localStorage.getItem('balat-exams-v1-code'); } catch (e) { return false; } })();
async function unlock(reason) {
  if (UNLOCKED) return true;
  const ok = await askCode(reason);
  if (ok) { UNLOCKED = true; try { sessionStorage.setItem('balat-unlock', '1'); } catch (e) { } }
  return ok;
}
function askCode(reason) {
  return new Promise(res => {
    const m = $('#codeModal'); $('#codeReason').textContent = reason; $('#codeIn').value = ''; $('#codeErr').textContent = ''; m.hidden = false; setTimeout(() => $('#codeIn').focus(), 30);
    const done = v => { m.hidden = true; $('#codeOk').onclick = $('#codeCancel').onclick = null; $('#codeForm').onsubmit = null; res(v); };
    $('#codeForm').onsubmit = async e => {
      e.preventDefault(); const c = toWestern($('#codeIn').value.trim()); $('#codeErr').textContent = 'جارٍ التحقق…';
      const r = await verifyCode(c);
      if (r === true) { syncSetCode(c); done(true); }
      else { $('#codeErr').textContent = r === 'locked' ? 'تجاوزت عدد المحاولات — حاول بعد 15 دقيقة' : 'الرمز غير صحيح'; $('#codeIn').select(); }
    };
    $('#codeCancel').onclick = () => done(false);
  });
}
function confirmBox(msg) {
  return new Promise(res => { const m = $('#confModal'); $('#confMsg').textContent = msg; m.hidden = false; $('#confYes').onclick = () => { m.hidden = true; res(true); }; $('#confNo').onclick = () => { m.hidden = true; res(false); }; });
}

/* ===================== الأحداث ===================== */
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.setmeta) { updSetMeta(el.dataset.setmeta, { [el.dataset.f]: el.value }); updSetChip(); return; }
  if (el.dataset.pick && el.value === '__other') return;
  if (el.dataset.k) {
    let v = el.type === 'checkbox' ? el.checked : el.value;
    if (el.dataset.num) v = v === '' ? '' : Number(v);
    if (el.dataset.lines) v = String(v).split('\n').map(x => x.trim()).filter(Boolean);
    setPath(el.dataset.k, v); save();
    if (el.classList.contains('br') || /^s\.(yearTxt|footTxt)/.test(el.dataset.k)) brandSoon();
    const m = el.dataset.k.match(/^com\.(\d+)\.c\./); if (m) $$(`[data-sum="${m[1]}"]`).forEach(s => s.textContent = comSum(S.com[+m[1]]));
  }
  if (el.dataset.sf) { SF[el.dataset.sf] = el.value; saveSF(); if (el.dataset.sf === 'q') renderStuTable(); }
  if (el.classList.contains('fo') && el.type === 'number') { FO[el.dataset.o] = el.value; clearTimeout(window._pt); window._pt = setTimeout(renderPreview, 250); }
});
document.addEventListener('focusin', e => { const el = e.target; if (el && el.dataset && /^com\.\d+\.c\.\d+$/.test(el.dataset.k || '')) el.dataset.old = String(+getPath(el.dataset.k) || 0); });
document.addEventListener('change', async e => {
  const el = e.target;
  if (el.dataset.pick && el.value === '__other') return pickOther(el);
  /* لجنة فائض / الحد الأعلى / تثبيت المجموع: تُطبَّق فوراً */
  if (el.dataset.cov != null) { const c = S.com[+el.dataset.cov]; if (c) { c.ov = !!el.checked; const m = comMax() ? exAfterChange() : ''; save(true); render(); toast(`اللجنة ${c.no}: ${c.ov ? 'لجنة فائض' : 'لجنة عادية'}${m}`); } return; }
  if (el.dataset.k === 's.comMax') { const v = +el.value; S.s.comMax = v > 0 ? Math.round(v) : ''; const m = exAfterChange(); save(true); render(); toast(S.s.comMax ? `📏 الحد الأعلى ${S.s.comMax} طالباً للجنة العادية — والزائد إلى لجان الفائض${m}` : `أُلغي الحد الأعلى${m}`); return; }
  { const mm = /^com\.(\d+)\.c\.(\d+)$/.exec(el.dataset.k || ''); if (mm && comLockTot()) { const i = +mm[1], g = +mm[2], c = S.com[i]; if (c) { let v = Math.max(0, Math.round(+el.value || 0)); c.c[g] = v; const mv = comFix(i), wasDist = S.distributed || S.students.some(x => x.seat); let m2 = ''; if (mv.length && wasDist) { const r2 = distributeStudents(); m2 = r2.ok ? ' — وأُعيد توزيع الطلاب وأرقام الجلوس' : ''; } save(true); render(); if (mv.length) toast(`🔒 المجموع ثابت: ${comFixMsg(mv)}${m2}`); } return; } }
  if (el.dataset.k && (el.tagName === 'SELECT' || el.type === 'checkbox')) { setPath(el.dataset.k, el.type === 'checkbox' ? el.checked : el.dataset.num ? Number(el.value) : el.value); save(); render(); return; }
  if (el.dataset.k && /^(days|com|s\.(codes|secOff|manualTot))/.test(el.dataset.k) && TAB !== 'forms') { if (TAB === 'committees' || /txt$/.test(el.dataset.k)) render(); return; }
  if (el.dataset.sf) { SF[el.dataset.sf] = el.value; if (el.dataset.sf === 'g') SF.sec = 'all'; saveSF(); render(); return; }
  if (el.dataset.fd) { if (!S.s.fdate) S.s.fdate = {}; const k = el.dataset.fd, o = S.s.fdate[k] = S.s.fdate[k] || {}; o[el.dataset.f] = el.value;
    if (el.dataset.f === 'm' && el.value === 'fix' && !o.d) o.d = todayIso(); if (el.dataset.f === 'm' && el.value === 'all') delete S.s.fdate[k]; save(); render(); return; }
  if (el.dataset.cvscope) { CV_SCOPE[el.dataset.cvscope] = el.value; return cvPanels(el.dataset.cvscope); }
  if (el.dataset.cv) { const id = el.dataset.cv, pth = el.dataset.p; const v = el.type === 'checkbox' ? (el.dataset.inv ? !el.checked : el.checked) : el.value.replace(/\s+/g, ' ').trim();
    if (el.dataset.def != null) cvSet(id, pth, v === el.dataset.def ? null : v, true); else cvSet(id, pth, v);
    return cvChanged(id, el.type === 'checkbox' || el.tagName === 'SELECT'); }
  if (el.dataset.tt) { const id = el.dataset.tt, o = el.dataset.orig; S.s.ttl = S.s.ttl || {}; const m = S.s.ttl[id] = S.s.ttl[id] || {}; const v = el.value.trim(); if (!v || v === o.replace(/<[^>]+>/g, '')) delete m[o]; else m[o] = v; save(); setTimeout(pvRefresh, 0); if (CV[id]) cvPanels(id); return toast('حُفظ العنوان'); }
  if (el.dataset.sg) { const L = sgEdit(el.dataset.sg); const r = L[+el.dataset.j]; if (r) r[+el.dataset.p] = el.value.trim(); save(); return toast('حُفظت التواقيع'); }
  if (el.dataset.ins != null) { const L = String(S.s.instr || '').split('\n').filter(x => x.trim()); L[+el.dataset.ins] = el.value.replace(/\n/g, ' ').trim(); S.s.instr = L.filter(Boolean).join('\n'); save(); return render(); }
  if (el.dataset.ttlink != null) { const T = S.daily.tt, x = T.teachers[+el.dataset.ttlink]; if (!x) return; const v = el.value;
    if (v) { x.short = x.short || x.n; x.n = v; } else if (x.short) { x.n = x.short; delete x.short; }
    TTR.delete(T); taAuto(); save(); render(); return toast(v ? 'رُبط الاسم' : 'فُك الربط'); }
  if (el.dataset.off) { S.s[el.dataset.off] = el.value.replace(/\s+/g, ' ').trim(); S.s.offSet = 1; save(); toast('حُفظ — يظهر في كل النماذج'); return setTimeout(pvRefresh, 0); }
  if (el.dataset.fxses) { FX_SES[el.dataset.fxses] = el.value; render(); return pvNamesBar(); }
  if (el.dataset.fxadd) { const id = el.dataset.fxadd; let v = el.value; if (!v) return; if (v === '__new') { v = (prompt('الاسم:') || '').trim(); if (!v) { el.value = ''; return; } } const w = ($('#fxw_' + id.replace('@', '_')) || {}).value || ''; const [fid, fs] = id.split('@'); S.s.fx = S.s.fx || {}; const f = S.s.fx[id] = S.s.fx[id] || { rm: [], add: [] }; f.add = f.add || []; f.rm = (f.rm || []).filter(z => z !== normName(v)); if (!f.add.some(x => x.n === v) && !fxBase(fid, fs).includes(v)) f.add.push({ n: v, w: w.trim() }); QOPEN[fid] = true; save(); render(); pvRefresh(); return toast('أُضيف ' + v); }
  if (el.dataset.coadd != null) { const x = S.st[+el.dataset.coadd]; let v = el.value; if (!v) return; if (v === '__new') { v = (prompt('اسم المعلم المشارك:') || '').trim(); if (!v) { el.value = ''; return; } } (x.co = x.co || []).includes(v) || x.co.push(v); ST_OPEN[+el.dataset.coadd] = 1; save(); render(); return toast('أُضيف ' + v + ' — سيصدر له خطاب مستقل'); }
  if (el.dataset.dl) { S.s.deadlineIso = el.value; S.s.deadline = el.value ? hDate(el.value) : ''; save(); render(); return toast(el.value ? `آخر موعد للتسليم: ${S.s.deadline}` : 'أُزيل الموعد'); }
  if (el.classList.contains('fo')) { FO[el.dataset.o] = el.value; if (el.dataset.o === 'vgm') { FO.vgs = ''; const y = scrollY; render(); scrollTo(0, y); return; } renderPreview(); return; }
  if (el.id === 'devName') { try { localStorage.setItem(BASE_KEY + '-dev', el.value.trim()); } catch (e) { } toast('حُفظ اسم الجهاز — يظهر للأجهزة الأخرى عند وصول تعديلاتك'); return; }
  if (el.dataset.mode) { setSyncMode(el.dataset.mode, el.value); toast(el.value === 'ask' ? 'سيُعرض عليك أي تعديل من جهاز آخر قبل تطبيقه' : 'ستُطبَّق تعديلات الأجهزة الأخرى تلقائياً'); if (el.value === 'auto') syncNow({ silent: true }); return; }
  if (el.id === 'obsSel') { OBS_SEL = el.value; SWAP = null; render(); return; }
  const act = el.dataset.actChange;
  if (act === 'dayG' && el.value) { const d = S.days[+el.dataset.i]; d.g = el.value; d.h = toHijri(d.g); save(); render(); }
  if (act === 'dayH') {
    const i = +el.dataset.i, h = [+$('#dh0' + i).value, +$('#dh1' + i).value, +$('#dh2' + i).value];
    const iso = hijriToIso(h[0], h[1], h[2]);
    if (iso) { S.days[i].g = iso; S.days[i].h = h; save(); render(); } else toast('تاريخ هجري غير صالح', true);
  }
  if (el.classList.contains('slotfile') && el.files.length) { const f = el.files[0]; el.value = ''; if (await unlock('رفع ' + SLOT_NAMES[el.dataset.slot])) processSlot(el.dataset.slot, f); return; }
  if (el.id === 'yearIn' && el.files[0]) { const f = el.files[0]; el.value = ''; return yearImport(f); }
  if (el.id === 'jsonIn' && el.files[0]) {
    if (!(await unlock('استيراد نسخة احتياطية'))) { el.value = ''; return; }
    try { const d = JSON.parse(await el.files[0].text());
      if (d.kind === 'balat-section' && SYNC_SECS[d.sec]) { applySec(d.sec, d.data); save(true); await drawBrand(); toast(`تم استيراد «${SYNC_SECS[d.sec]}»`); render(); el.value = ''; return; }
      if (!d.v || !d.s) throw 0; S = deepMerge(clone(DEF_NOW()), d); S.days.forEach(fixDay); save(true); await drawBrand(); toast('تم استيراد النسخة الاحتياطية'); render(); }
    catch (x) { toast('الملف ليس نسخة احتياطية صالحة', true); }
    el.value = '';
  }
});
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act],[data-tab]'); if (!b) return;
  if (b.dataset.tab) return go(b.dataset.tab);
  const a = b.dataset.act, i = +b.dataset.i, j = +b.dataset.j;
  const re = () => { save(); render(); };
  switch (a) {
    case 'footColor': S.s.footColor = b.dataset.v; await drawBrand(); return re();
    case 'dateMode': S.s.dateMode = b.dataset.v; return re();
    case 'addOpen': S.s.openMembers.push({ n: '', w: 'معلم', r: 'عضواً' }); return re();
    case 'delOpen': S.s.openMembers.splice(i, 1); return re();
    case 'addDay': { const last = S.days[S.days.length - 1]; const d = { g: last ? nextWorkDay(last.g, true) : dateToIso(new Date()), txt: '', p: [{ n: 'الأولى', t: last && last.p[0] ? last.p[0].t : '', s: G9o('') }] }; fixDay(d); S.days.push(d); return re(); }
    case 'delDay': if (await confirmBox('حذف هذا اليوم وكل فتراته؟')) { S.days.splice(i, 1); re(); } return;
    case 'moveDay': { const k = i + +b.dataset.d; if (k < 0 || k >= S.days.length) return; const [d] = S.days.splice(i, 1); S.days.splice(k, 0, d); return re(); }
    case 'addPer': S.days[i].p.push({ n: S.days[i].p.length ? 'الثانية' : 'الأولى', t: '', s: G9o('') }); return re();
    case 'delPer': S.days[i].p.splice(j, 1); return re();
    case 'genDates': { const st = $('#genStart').value; if (!st) return toast('اختر تاريخ أول يوم', true); const skip = $('#genSkip').checked; let cur = st; if (skip) cur = nextWorkDay(dateToIso(new Date(isoToDate(st).getTime() - 86400000)), true); S.days.forEach((d, k) => { if (k > 0) cur = nextWorkDay(cur, skip); d.g = cur; d.h = toHijri(cur); }); toast('تم ترقيم التواريخ'); return re(); }
    case 'addCom': { const n = S.com.length ? Math.max(...S.com.map(c => +c.no || 0)) + 1 : 1; const l = S.com[S.com.length - 1]; S.com.push({ no: n, fl: l ? l.fl : '', rm: '', cap: l ? l.cap : 30, c: G9o(0) }); return re(); }
    case 'delCom': if (await confirmBox('حذف اللجنة رقم ' + S.com[i].no + '؟' + (comLockTot() && comSum(S.com[i]) ? `\nطلابها (${comSum(S.com[i])}) ينتقلون تلقائياً إلى اللجان الأخرى.` : ''))) { S.com.splice(i, 1); let mv = []; if (comLockTot()) mv = comFix(); const wasDist = S.distributed; S.distributed = false; if (wasDist && comLockTot()) distributeStudents(); re(); if (mv.length) toast('🔒 المجموع ثابت: ' + comFixMsg(mv)); } return;
    case 'apprCom': { S.com = adultComAppr(S.com); S.s.manualTot = Object.assign(S.s.manualTot || {}, adultTotAppr()); S.s.comAppr = ADULT_COM_V; S.distributed = false; S.students.forEach(x => { x.com = null; x.seat = null; }); let m = ''; if (S.students.length) { const r = distributeStudents(); m = r.ok ? ' ووُزّع الطلاب بأسمائهم' : ' — ' + r.msg; } save(true); toast('✓ أُعيد التوزيع المعتمد: لجنة لكل صف' + m, !!(m && m.startsWith(' —'))); return re(); }
    case 'autoCounts': autoCounts(); toast('تم توزيع الأعداد على اللجان حسب السعة'); return re();
    case 'distribute': { const r = distributeStudents(); if (!r.ok) toast(r.msg, true); else toast('تم توزيع الطلاب وإعطاء أرقام الجلوس'); return render(); }
    case 'pick': $('#file_' + b.dataset.slot).click(); return;
    case 'stuSrc': SF.src = b.dataset.v; SF.g = 'all'; SF.sec = 'all'; saveSF(); return render();
    case 'buildSt': { const r = buildStFromTa(); toast(r.miss.length ? 'لم يُعثر على معلم لـ: ' + r.miss.join('، ') : 'تم ربط جميع مواد الجدول بمعلميها', !!r.miss.length); return re(); }
    case 'exportTa': { const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] }; const ws = XLSX.utils.json_to_sheet((S.ta.length ? S.ta : [{ g: 1, sub: 'رياضيات 1', sec: '1-2-3', t: 'اسم المعلم' }]).map(x => ({ 'اسم المعلم': x.t, 'المادة': x.sub, 'الصف': GNAME[x.g], 'الشعب': x.sec }))); ws['!cols'] = [{ wch: 28 }, { wch: 22 }, { wch: 18 }, { wch: 26 }]; ws['!views'] = [{ RTL: true }]; XLSX.utils.book_append_sheet(wb, ws, 'الإسناد'); return download(new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })]), 'إسناد المعلمين.xlsx'); }
    case 'clearStudents': if (await askCode('حذف بيانات الطلاب')) { S.students = []; S.guide = []; S.uploads = {}; S.distributed = false; re(); toast('تم حذف الطلاب'); } return;
    case 'exportUnmatched': { const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] }; XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(S.guide.filter(x => !x.g).map(x => ({ 'الاسم': x.n, 'الجوال': fmtPhone(x.ph) }))), 'غير مطابق'); return download(new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })]), 'أسماء غير مطابقة.xlsx'); }
    case 'stuCol': { const k = b.dataset.v; SF.cols = SF.cols.includes(k) ? SF.cols.filter(x => x !== k) : STU_COLS.map(c => c[0]).filter(x => x === k || SF.cols.includes(x)); saveSF(); b.classList.toggle('on'); return renderStuTable(); }
    case 'stuPrint': return printPages([{ land: false, pages: stuPages() }]);
    case 'stuWord': return wordDoc([{ land: false, pages: stuPages() }], fname(SF.title.trim() || 'كشف الطلاب'));
    case 'stuExcel': return stuExcel();
    case 'addSt': { const g = STG.length ? STG[0] : 1; S.st.push({ sub: '', g, t: '' }); const n = S.st.length - 1; re();
      setTimeout(() => { const c = $$('.stc')[$$('.stc').length - 1]; if (c) { c.scrollIntoView({ block: 'center', behavior: 'smooth' }); c.classList.add('flash'); const f = c.querySelector('select, input'); if (f) f.focus({ preventScroll: true }); } }, 60);
      return toast(`أُضيفت مادة جديدة لـ ${GNAME[g]} — اختر المادة والمعلم`); }
    case 'delSt': S.st.splice(i, 1); Object.keys(ST_OPEN).forEach(k => delete ST_OPEN[k]); return re();
    case 'fxRen': { const id = b.dataset.fx, [fid, fs] = id.split('@'), old = b.dataset.n, cur = fxName(fid, old, fs);
      const v = (prompt(`الاسم الجديد بدلاً من «${old}»:\n(اتركه فارغاً لإعادة الاسم الأصلي)`, cur === old ? '' : cur) ?? null); if (v === null) return;
      S.s.fx = S.s.fx || {}; const f = S.s.fx[id] = S.s.fx[id] || { rm: [], add: [] }; f.ren = f.ren || {}; const nv = v.replace(/\s+/g, ' ').trim();
      if (nv && nv !== old) f.ren[normName(old)] = nv; else delete f.ren[normName(old)];
      QOPEN[fid] = true; save(); re(); pvRefresh(); return toast(nv && nv !== old ? 'غُيّر الاسم إلى ' + nv : 'أُعيد الاسم الأصلي'); }
    case 'fxTog': case 'fxDel': case 'fxReset': case 'fxNone': { const id = b.dataset.fx; S.s.fx = S.s.fx || {}; const f = S.s.fx[id] = S.s.fx[id] || { rm: [], add: [] }; f.rm = f.rm || []; f.add = f.add || [];
      if (a === 'fxTog') { const k = normName(b.dataset.n); f.rm = f.rm.includes(k) ? f.rm.filter(z => z !== k) : f.rm.concat(k); }
      if (a === 'fxDel') f.add.splice(j, 1);
      if (a === 'fxReset') { f.rm = []; f.add = []; f.ren = {}; toast('أُعيدت الأسماء الأصلية'); }
      if (a === 'fxNone') { const [fid, fs] = id.split('@'); f.rm = fxBase(fid, fs).map(normName); }
      QOPEN[id.split('@')[0]] = true; re(); return pvRefresh(); }
    case 'insAdd': case 'insDel': case 'insMv': case 'insReset': { instrMigrate(); let L = String(S.s.instr || '').split('\n').filter(x => x.trim());
      if (a === 'insAdd') L.push('تعليمة جديدة'); if (a === 'insDel') { if (!confirm('حذف هذه التعليمة؟')) return; L.splice(i, 1); }
      if (a === 'insMv') { const t = i + +b.dataset.d; if (t < 0 || t >= L.length) return; [L[i], L[t]] = [L[t], L[i]]; }
      if (a === 'insReset') { if (!confirm('استعادة التعليمات الافتراضية؟ ستُستبدل التعليمات الحالية.')) return; L = DEF_NOW().s.instr.split('\n'); L = L.map(x => x === INSTR_DEF1 ? INSTR_TOK1 : x); }
      S.s.instr = L.join('\n'); re(); if (a === 'insAdd') { const l = $$('[data-ins]'); if (l.length) { l[l.length - 1].focus(); l[l.length - 1].select(); } } return; }
    case 'sgAdd': case 'sgDel': case 'sgMv': case 'tsReset': { const id = b.dataset.fx; if (a === 'tsReset') { if (S.s.sg) delete S.s.sg[id]; if (S.s.ttl) delete S.s.ttl[id]; return re(); }
      const L = sgEdit(id); if (a === 'sgAdd') L.push(['', '']); if (a === 'sgDel') L.splice(j, 1); if (a === 'sgMv') { const t = j + +b.dataset.d; if (t >= 0) [L[j], L[t]] = [L[t], L[j]]; } return re(); }
    case 'stkReset': { if (!confirm('إلغاء التقسيم اليدوي لكل اللجان؟')) return; if (S.s.stk) S.s.stk.man = {}; return re(); }
    case 'stCoDel': { const x = S.st[i]; x.co.splice(j, 1); ST_OPEN[i] = 1; return re(); }
    case 'stCopyG': case 'stCopyAll': { const src = S.st[i]; let n = 0; S.st.forEach((x, k) => { if (k === i || (a === 'stCopyG' && +x.g !== +src.g)) return; ST_KEYS.filter(q => q !== 'n' || +x.g === +src.g).forEach(q => { if (src[q]) x[q] = src[q]; else delete x[q]; }); n++; }); toast(`نُسخت التفاصيل إلى ${n} مادة`); return re(); }
    case 'stReset': { ST_KEYS.forEach(q => delete S.st[i][q]); ST_OPEN[i] = 1; toast('تعتمد هذه المادة الإعدادات العامة الآن'); return re(); }
    case 'stResetAll': { if (!confirm('مسح القيم الخاصة لكل المواد واعتماد الإعدادات العامة؟ (المعلمون لا يتأثرون)')) return; S.st.forEach(x => ST_KEYS.forEach(q => delete x[q])); return re(); }
    case 'stPrev': { const x = S.st[i]; return openPreview([{ land: false, pages: assignPages({ only: i }) }], fname('تكليف وضع أسئلة ' + (x.sub || '') + ' - ' + (GSHORT[x.g] || ''))); }
    case 'stFromSchedule': { let n = 0; S.days.forEach(d => d.p.forEach(p => G.forEach(g => { const s = (p.s[g] || '').trim(); if (s && !S.st.some(x => x.sub.trim() === s && +x.g === g)) { S.st.push({ sub: s, g, t: '' }); n++; } }))); toast(n ? `أضيفت ${n} مادة` : 'كل مواد الجدول موجودة'); return re(); }
    case 'autoObs': if (!autoObservers()) toast('أضف أسماء المعلمين أولاً', true); else toast('تم توزيع الملاحظين على جميع الفترات'); return re();
    case 'clearObs': S.obs = {}; return re();
    case 'obsPermAdd': { const el = document.getElementById('obsPermIn'), v = String(el && el.value || '').replace(/\s+/g, ' ').trim(); if (!v) return toast('اكتب اسم المعلم', true);
      S.s.obsPerm = S.s.obsPerm || []; if (S.s.obsPerm.some(y => normName(y) === normName(v))) return toast('الاسم موجود في الملاحظين الدائمين', true);
      S.s.obsPerm.push(v); obsPermMerge(); save(); toast('أُضيف إلى الملاحظين الدائمين: ' + triName(v)); return re(); }
    case 'obsPermDel': { const i = +b.dataset.i, v = (S.s.obsPerm || [])[i]; if (v == null) return; S.s.obsPerm.splice(i, 1);
      if (confirm('أزلتُ «' + v + '» من الدائمين. هل تريد حذفه أيضاً من قائمة المعلمين؟')) S.teachers = S.teachers.filter(y => normName(y) !== normName(v));
      save(); return re(); }
    case 'addTa': { const g = +b.dataset.g || 1; let at = -1; S.ta.forEach((x, k) => { if (+x.g === g) at = k; }); S.ta.splice(at + 1, 0, { g, sub: b.dataset.sub || '', sec: '', t: '' }); re(); setTimeout(() => { const el = $(`#f_ta_${at + 1}_${b.dataset.sub ? 't' : 'sub'}`); if (el) el.focus(); }, 30); return; }
    case 'obsAdd': { const k = b.dataset.k; S.obs[k] = obsList(k).concat(['']); re(); setTimeout(() => { const el = $(`#ob_${k}_${S.obs[k].length - 1}`); if (el) el.focus(); }, 30); return; }
    case 'obsDel': { const k = b.dataset.k; const l = obsList(k); l.splice(i, 1); S.obs[k] = l; SWAP = null; return re(); }
    case 'obsSwap': { const k = b.dataset.k; if (!SWAP) { SWAP = { key: k, i }; return render(); } if (SWAP.key === k && SWAP.i === i) { SWAP = null; return render(); } const A = obsList(SWAP.key), B = obsList(k); const t = A[SWAP.i]; A[SWAP.i] = B[i]; B[i] = t; S.obs[SWAP.key] = A; S.obs[k] = B; SWAP = null; toast('تم التبديل'); return re(); }
    case 'obsSwapCancel': SWAP = null; return render();
    case 'secPick': return openSecPicker(b);
    case 'homeDay': HOME_DAY = +b.dataset.v; return render();
    case 'bag': return runBag(b.dataset.op, b.dataset.kind, b.dataset.arg == null ? undefined : (/^\d+$/.test(b.dataset.arg) ? +b.dataset.arg : b.dataset.arg));
    case 'palette': return openPalette();
    case 'libOpen': { const f = FORMS.find(x => x.id === b.dataset.v); return openPreview(groupsOf(f.id, {}), fname(f.t)); }
    case 'tchTpl': tchTemplate(); return;
    case 'setUse': return setActive(b.dataset.v);
    case 'setSem': updSetMeta(b.dataset.v, { sem: b.dataset.s, semSet: 1 }); renderNav(); render(); return toast(`«${setMeta(b.dataset.v).n}» على الفصل الدراسي ${b.dataset.s}`);
    case 'ttOpen': DAILY_TAB = 'tt'; return go('daily');
    case 'todayDay': TODAY_DI = +b.dataset.v; return render();
    case 'todayForm': { const g = todayGroups(b.dataset.f); if (!g.length) return toast('لا توجد صفحات لهذا النموذج — تحقق من البيانات', true); const nm = fname(g[0].t + ' - ' + dayName(S.days[TODAY_DI]) + ' ' + dateShort(S.days[TODAY_DI]).replace(/\//g, '-')); return b.dataset.op === 'pdf' ? downloadPdf(g, nm) : openPreview(g, nm); }
    case 'setView': return previewSet(b.dataset.v);
    case 'setCopy': { const f = b.dataset.from, to = b.dataset.to; if (await confirmBox(`نسخ محتوى «${setMeta(f).n}» إلى «${setMeta(to).n}»؟ سيحل محل ما فيه الآن، ويبقى المحتوى السابق في «سجل النسخ».`)) { copySet(f, to); render(); toast(`نُسخ إلى «${setMeta(to).n}»`); } return; }
    case 'pendApply': return pendApply(b.dataset.v);
    case 'pendKeep': return pendKeep(b.dataset.v);
    case 'pendView': { const p = PENDING[b.dataset.v]; if (p) diffModal(`تعديلات ${p.by || 'الجهاز الآخر'} على «${SYNC_SECS[b.dataset.v]}»`, p.diff, `<button class="btn pri" data-act="pendApply" data-v="${b.dataset.v}" type="button">اعتماد تعديله</button><button class="btn" data-act="pendKeep" data-v="${b.dataset.v}" type="button">الإبقاء على نسختي</button>`); return; }
    case 'hist': return showHistory(b.dataset.v);
    case 'planHist': return planHistory(b.dataset.v);
    case 'planOpen': location.href = '/plan/'; return;
    case 'qG': { const id = b.dataset.form; QG[id] = toggleG(QG[id], b.dataset.v); if (id === 'stList' || id === 'assign') { const v = QG[id]; STG = v && v.length && v !== 'all' ? gSel({ g: v }) : []; if (STG.length === G.length) STG = []; QG.stList = QG.assign = v; return re(); } if ($(`.tainl[data-tai="${id}"]`)) return re(); $$(`.gchips[data-form="${id}"]`).forEach(s => s.outerHTML = gradeChips(QG[id], 'qG', id)); return; }
    case 'stgAll': STG = []; QG.stList = QG.assign = []; return re();
    case 'foG': FO.g = toggleG(FO.g, b.dataset.v); $$('.gchips[data-form=""]').forEach(s => s.outerHTML = gradeChips(FO.g, 'foG', '')); return renderPreview();
    case 'pickOpen': { const s = b.parentElement.querySelector('select'); if (s) openPicker(s); return; }
    case 'sortTeachers': S.teachers = arSort(S.teachers); toast('رُتبت القائمة هجائياً'); return re();
    case 'mergeTeachers': { const have = new Set(S.teachers.map(normName)); let n = 0; allTeachers().forEach(t => { if (!have.has(normName(t))) { S.teachers.push(t); n++; } }); S.teachers = arSort(S.teachers); toast(n ? `أضيف ${n} معلماً` : 'القائمة مكتملة'); return re(); }
    case 'fdAll': { const id = b.dataset.form; S.s.fdate._all = Object.assign({}, S.s.fdate[id]); Object.keys(S.s.fdate).forEach(k => { if (k !== '_all') delete S.s.fdate[k]; }); save(); render(); toast('اعتُمد هذا التاريخ لكل النماذج ✓'); break; }
    case 'qprint': case 'qword': case 'qpdf': case 'qxls': case 'qopen': {
      const f = b.dataset.form, o = qopts(b), nm = fname(FORMS.find(x => x.id === f).t + (TA_FORMS.includes(f) ? ' - ' + setMeta(ACTIVE).n + ' - الفصل ' + setMeta(ACTIVE).sem : ''));
      const run = () => { const g0 = groupsOf(f, o), g = a === 'qopen' ? g0 : applyCols(g0, nm); return a === 'qprint' ? printPages(g) : a === 'qword' ? wordDoc(g, nm) : a === 'qpdf' ? downloadPdf(g, nm) : a === 'qxls' ? excelFromGroups(g, nm) : (openPreview(g0, nm), PV && (PV.fid = f, PV.fo = o), pvEditBtn()); };
      return TA_FORMS.includes(f) ? withSetSemAsync(ACTIVE, run) : run();
    }
    case 'schSug': { const n = schedSuggest(b.dataset.st); if (n) { const keepT = S.teachers.slice(); try { buildStFromTa(); } catch (e) { } S.teachers = keepT; } save(true); render(); return toast(n ? `اقتُرحت ${n} مادة في الخانات الفارغة — عدّل الترتيب كما تشاء` : 'لا خانات فارغة أو لا مواد جديدة في الإسناد لهذه المرحلة', !n); }
    case 'slotDel': { const sl = b.dataset.slot, d = SLOT_DEL[sl]; if (!d) return; const nm = (S.uploads[sl] || {}).name || '';
      if (!(await choiceBox(`حذف «${nm}»؟\nسيُحذف معه: ${d[0]}. لا يمكن التراجع، ويمكنك رفع ملف جديد في أي وقت.`, 'حذف', 'إلغاء'))) return;
      d[1](); delete S.uploads[sl]; FC_OPEN[sl] = true; save(true); render(); return toast('حُذف الملف وبياناته'); }
    case 'stuDiff': return stuDiffBox();
    case 'reconEx': { const gap = cntGap(); if (!gap) return; const d = stuDiff(), extra = gap.n - gap.st, cand = d.onlyN.filter(s => !isGone(s) && gap.by.some(x => x.g === s.g && x.n > x.st)); if (cand.length !== extra) return stuDiffBox();
      if (!(await confirmBox(`استبعاد ${cand.map(s => s.n).join('، ')} من اللجان؟ (غير موجود في ملف الإرشاد الأحدث — يُعامل كمنقول، ويمكن إرجاعه من «المستبعدون»)`))) return;
      cand.forEach(s => { s.ex = true; s.exWhy = 'منقول — ليس في الإحصائية الرسمية'; s.sdOk = true; s.com = null; s.seat = null; }); const m = exAfterChange(); save(true); render(); return toast(`✓ أصبح كشف الطلاب مطابقاً للإحصائية الرسمية (${S.stat.tot})${m}`); }
    case 'stuAct': return stuSheet(b.dataset.k);
    case 'hlthLoad': { HLTH = 'load'; render(); await TEL.flush(); try { const r = await fetch(API + '?tel&days=14', { cache: 'no-store', headers: { 'x-code': SYNC_CODE } }); if (!r.ok) throw 0; HLTH = await r.json(); } catch (e) { HLTH = 'err'; } return render(); }
    case 'exUndo': return exUndo();
    case 'viEx': { const pk = b.dataset.p || 'vi', P = PRG[pk]; exMark(); S.s[P.ex] = b.dataset.v === '1'; S.students.forEach(x => { if (x[P.f] && x.vm && x.vm !== 'part') delete x.vm; }); viApply(); const m = exAfterChange(); save(true); render(); return toastU((S.s[P.ex] ? `استُبعد ${viList(pk).filter(x => exScope(x) === 'full').length} من ${P.t} من اللجان العامة` : `أُرجع ${P.t} إلى لجانهم`) + m); }
    case 'vicGym': { const pk = b.dataset.p || 'vi', V = vic(pk), ov = S.com.filter(comIsOv); if (V.gym) { delete V.gym; if (V.place === V.gymPl) V.place = ''; delete V.gymPl; } else if (ov.length) { V.gym = ov.map(c => c.no); V.gymPl = (comPlace(ov[0]) || 'الصالة الرياضية') + ' — بجوار اللجان ' + V.gym.join('، '); V.place = V.gymPl; } save(); render(); return toast(V.gym ? `رُبطت لجنة ${PRG[pk].one} بلجان الصالة ✓` : 'أُلغي الربط'); }
    case 'ysCut': { const N = {}; G.forEach(g => { const el = document.getElementById('ysN_' + g); if (el && +el.value > 0) N[g] = Math.floor(+el.value); }); const n = Object.values(N).reduce((a, b) => a + b, 0); if (!n) return toast('اكتب عدد طلاب يسير في صف واحد على الأقل', true);
      if (!(await confirmBox(`خصم ${n} من طلاب يسير (${G.filter(g => N[g]).map(g => `${GSHORT[g]} ${N[g]}`).join('، ')}) من لجان الصالة الرياضية؟ لا تتغير بقية اللجان، وتظهر لك المطبوعات التي يلزم إعادتها.`))) return;
      if ((S.s.xCut || []).some(e => /يسير/.test(e.why))) return toast('طلاب يسير مسجّلون مسبقاً في «استبعاد بالعدد» — لن أخصمهم مرة ثانية. عدّل العدد من هناك أو من «حدّد الأعداد الصحيحة».', true);
      const miss = ysCutApply(N); S.comSig = G.map(g => +comBase()[g] || 0).join(','); save(true); render(); return toast(miss.length ? `⚠ لم يكفِ طلاب الصالة لـ: ${miss.join('، ')}` : `خُصم ${n} من لجان الصالة ✓ — انظر «ما يجب إعادة طباعته»`, !!miss.length); }
    case 'ysCutUndo': { if (!(await confirmBox('إلغاء خصم طلاب يسير وإرجاع أعداد لجان الصالة كما كانت؟'))) return; Object.entries(S.s.ysCut || {}).forEach(([no, o]) => { const c = S.com.find(k => String(k.no) === String(no)); if (c) Object.entries(o).forEach(([g, n]) => c.c[g] = (+c.c[g] || 0) + (+n || 0)); });
      S.s.exImp = (S.s.exImp || []).filter(r => !r.cnt); S.s.ysCut = {}; S.comSig = G.map(g => +comBase()[g] || 0).join(','); save(true); render(); return toast('أُرجعت أعداد لجان الصالة كما كانت ✓'); }
    case 'rosterRec': return rosterRecover();
    case 'xCut': { const N = {}; G.forEach(g => { const el = document.getElementById('xN_' + g); if (el && +el.value > 0) N[g] = Math.floor(+el.value); }); const n = Object.values(N).reduce((a, b) => a + b, 0); if (!n) return toast('اكتب العدد أمام صف واحد على الأقل', true);
      const why = (document.getElementById('xWhy') || {}).value || 'أخرى', tx = o => G.filter(g => o[g]).map(g => `${GSHORT[g]} ${o[g]}`).join('، ');
      if (/يسير/.test(why)) { /* يسير له سجلّ واحد فقط — لا يُخصم مرتين */
        const cur = ysCutG(), had = G.reduce((a, g) => a + (cur[g] || 0), 0);
        if (had) { const m = (await choiceBox(`طلاب يسير مخصومون مسبقاً (${tx(cur)}). هل الأعداد الجديدة (${tx(N)}) تصحيحٌ لهم أم طلاب جدد إضافيون؟`, 'تصحيح (استبدال)', 'طلاب جدد (إضافة)')) ? 'rep' : 'add';
          if (!(await confirmBox(m === 'rep' ? `يصبح يسير ${tx(N)} فقط (${n}) بدل ${had} — والفرق يُعاد/يُخصم في لجان الصالة.` : `يُضاف ${n} إلى يسير فيصبح المجموع ${had + n}.`))) return;
          if (m === 'rep') { Object.entries(S.s.ysCut || {}).forEach(([no, o]) => { const c = S.com.find(k => String(k.no) === String(no)); if (c) Object.entries(o).forEach(([g, k]) => c.c[g] = (+c.c[g] || 0) + (+k || 0)); }); S.s.exImp = (S.s.exImp || []).filter(r => !(r.cnt && r.why === YS_WHY)); S.s.ysCut = {}; } }
        else if (!(await confirmBox(`خصم ${n} من طلاب يسير (${tx(N)}) من لجان الصالة الرياضية؟ يُسجَّل في «برنامج يسير» مرة واحدة.`))) return;
        exMark(); const miss = ysCutApply(N); S.comSig = G.map(g => +comBase()[g] || 0).join(','); save(true); render();
        return toast(miss.length ? `⚠ لم يكفِ طلاب الصالة لـ: ${miss.join('، ')}` : `سُجّل يسير: ${tx(ysCutG())} — مرة واحدة دون تكرار ✓`, !!miss.length); }
      const same = (S.s.xCut || []).find(e => e.why === why && G.every(g => (+(e.g || {})[g] || 0) === (N[g] || 0)));
      if (same && !(await confirmBox(`⚠ يوجد استبعاد مسجّل بنفس السبب ونفس الأعداد (${why}: ${tx(N)}). هل هؤلاء طلاب آخرون غيرهم؟ اختر «لا» إن كان تكراراً.`))) return;
      if (!same && !(await confirmBox(`استبعاد ${n} (${G.filter(g => N[g]).map(g => `${GSHORT[g]} ${N[g]}`).join('، ')}) — السبب: ${why} — بالخصم من لجان الصالة الرياضية؟ لا تتغير بقية اللجان.`))) return;
      const ov = S.com.filter(comIsOv).sort((a, b) => (+b.no) - (+a.no)), cut = {}, imp = S.s.exImp = S.s.exImp || [], miss = [];
      G.forEach(g => { let k = +N[g] || 0; for (const c of ov) { if (!k) break; const t = Math.min(k, +c.c[g] || 0); if (!t) continue; c.c[g] -= t; k -= t; (cut[c.no] = cut[c.no] || {})[g] = t; imp.push({ c: c.no, g, d: -t, cnt: t, why: 'استبعاد' }); } if (k) { miss.push(`${GSHORT[g]} ${k}`); N[g] -= k; } });
      const got = Object.values(N).reduce((a, b) => a + b, 0); if (got) (S.s.xCut = S.s.xCut || []).push({ at: stamp(), why, n: got, g: N, cut });
      S.comSig = G.map(g => +comBase()[g] || 0).join(','); save(true); render(); return toast(miss.length ? `⚠ لم يكفِ طلاب الصالة لـ: ${miss.join('، ')}` : `استُبعد ${got} بالعدد من لجان الصالة ✓ — انظر «ما يجب إعادة طباعته»`, !!miss.length); }
    case 'xCutDel': { const L = S.s.xCut || [], e = L[+b.dataset.i]; if (!e) return; if (!(await confirmBox(`إلغاء استبعاد «${e.why}» (${e.n}) وإرجاع العدد إلى لجان الصالة؟`))) return;
      const imp = S.s.exImp = S.s.exImp || []; Object.entries(e.cut).forEach(([no, o]) => { const c = S.com.find(k => String(k.no) === String(no)); if (c) Object.entries(o).forEach(([g, n]) => { c.c[g] = (+c.c[g] || 0) + (+n || 0); imp.push({ c: c.no, g: +g, d: +n, cnt: +n, why: 'إرجاع' }); }); });
      L.splice(+b.dataset.i, 1); S.comSig = G.map(g => +comBase()[g] || 0).join(','); save(true); render(); return toast('أُرجع العدد إلى لجان الصالة ✓'); }
    case 'reconSet': {
      const N = { vi: {}, ys: {}, ot: {} }; document.querySelectorAll('.rcin').forEach(i => { N[i.dataset.rk][+i.dataset.g] = Math.max(0, Math.round(+i.value || 0)); });
      const C = reconCats(), bad = []; G.forEach(g => ['vi', 'ys', 'ot'].forEach(k => { if ((N[k][g] || 0) < C.nm[k][g]) bad.push(`${GSHORT[g]}: ${C.nm[k][g]} مستبعدون بالأسماء في «${k === 'vi' ? 'عوق بصري' : k === 'ys' ? 'يسير' : 'أخرى'}»`); }));
      if (bad.length) return toast('لا يمكن أن يقل العدد عن المسجّلين بالأسماء — ' + bad.join('، ') + '. أعد الطالب من قائمة الأسماء أولاً.', true);
      const fileN = g => S.students.filter(x => x.g === g).length, tgt = {}; G.forEach(g => tgt[g] = fileN(g) - (N.vi[g] || 0) - (N.ys[g] || 0) - (N.ot[g] || 0));
      const ov = S.com.filter(comIsOv).sort((a, b) => (+b.no) - (+a.no)); if (!ov.length) return toast('لا توجد لجان صالة', true);
      const act = g => S.com.reduce((a, c) => a + (+c.c[g] || 0), 0), dl = G.filter(g => act(g) !== tgt[g]).map(g => `${GSHORT[g]} ${act(g)} ← ${tgt[g]}`);
      const sum = k => G.reduce((a, g) => a + (N[k][g] || 0), 0);
      if (!(await confirmBox(`اعتماد: عوق بصري ${sum('vi')}، يسير ${sum('ys')}، أخرى ${sum('ot')}. ${dl.length ? 'تتغير لجان الصالة فقط: ' + dl.join('، ') : 'أعداد اللجان مطابقة أصلاً — يُصحَّح السجل فقط.'}`))) return;
      exMark(); const last = ov[0].no;
      S.students.forEach(x => { if (x.ysH === 'pend') delete x.ysH; });
      const ysR = {}; G.forEach(g => { const n = (N.ys[g] || 0) - C.nm.ys[g]; if (n > 0) ysR[g] = n; }); S.s.ysCut = Object.keys(ysR).length ? { [last]: ysR } : {};
      const xs = []; [['vi', VI_WHY], ['ot', 'أخرى (منقول وغيره)']].forEach(([k, why]) => { const g2 = {}; G.forEach(g => { const n = (N[k][g] || 0) - C.nm[k][g]; if (n > 0) g2[g] = n; }); const n = Object.values(g2).reduce((a, b) => a + b, 0); if (n) xs.push({ at: stamp(), why, n, g: g2, cut: { [last]: g2 } }); }); S.s.xCut = xs;
      const imp = S.s.exImp = S.s.exImp || []; G.forEach(g => { let df = tgt[g] - act(g); if (!df) return; if (df < 0) { for (const c of ov) { if (!df) break; const t = Math.min(-df, +c.c[g] || 0); if (!t) continue; c.c[g] -= t; df += t; imp.push({ c: c.no, g, d: -t, cnt: t, why: 'تصحيح' }); } } else { while (df > 0) { const c = ov.slice().sort((a, b) => comSum(a) - comSum(b))[0]; c.c[g] = (+c.c[g] || 0) + 1; df--; const e = imp.find(r => r.c === c.no && r.g === g && r.why === 'تصحيح' && r.d > 0); if (e) { e.d++; e.cnt++; } else imp.push({ c: c.no, g, d: 1, cnt: 1, why: 'تصحيح' }); } } });
      S.comSig = G.map(g => +comBase()[g] || 0).join(','); save(true); render(); const ok = !comRecon().bad;
      return toast(ok ? `اعتُمدت الأعداد ✓ — المجموع في اللجان ${G.reduce((a, g) => a + act(g), 0)}${dl.length ? '، وانظر «ما يجب إعادة طباعته»' : ''}` : 'تعذّر الضبط الكامل — لجان الصالة لا تكفي', !ok); }
    case 'reconFix': { const R = comRecon(); if (!R.bad) return toast('المجموع مطابق ✓'); const ov = S.com.filter(comIsOv).sort((a, b) => (+b.no) - (+a.no)); if (!ov.length) return toast('لا توجد لجان صالة', true);
      if (!(await confirmBox(`تصحيح الفرق في لجان الصالة: ${R.rows.filter(r => r.d).map(r => `${GSHORT[r.g]} ${r.d > 0 ? '−' + r.d : '+' + (-r.d)}`).join('، ')}؟`))) return;
      exMark(); const imp = S.s.exImp = S.s.exImp || []; R.rows.forEach(r => { let df = -r.d; if (!df) return; if (df < 0) { for (const c of ov) { if (!df) break; const t = Math.min(-df, +c.c[r.g] || 0); if (!t) continue; c.c[r.g] -= t; df += t; imp.push({ c: c.no, g: r.g, d: -t, cnt: t, why: 'تصحيح' }); } } else { const c = ov.slice().sort((a, b) => comSum(a) - comSum(b))[0]; c.c[r.g] = (+c.c[r.g] || 0) + df; imp.push({ c: c.no, g: r.g, d: df, cnt: df, why: 'تصحيح' }); } });
      S.comSig = G.map(g => +comBase()[g] || 0).join(','); save(true); render(); return toast('صُحّح المجموع من لجان الصالة ✓ — انظر «ما يجب إعادة طباعته»'); }
    case 'gymBal': { const P = gymBalancePlan(); if (!P || !P.ch.length) return toast('لجان الصالة متوازنة ✓'); if (!(await confirmBox(`موازنة أعداد ${arN(P.ch.length, 'لجنة واحدة', 'لجنتين', 'لجان', 'لجنة')} في الصالة الرياضية (${P.ch.map(o => o.c.no).join('، ')})؟ يبقى مجموع كل صف كما هو، ولا تتغير اللجان 1–24.`))) return;
      exMark(); const imp = S.s.exImp = S.s.exImp || []; P.ch.forEach(o => G.forEach(g => { const d = (o.n[g] || 0) - (+o.c.c[g] || 0); if (d) imp.push({ c: o.c.no, g, d, cnt: Math.abs(d), why: 'موازنة' }); o.c.c[g] = o.n[g] || 0; }));
      S.s.recAt = S.s.recAt || Date.now(); S.comSig = G.map(g => +comBase()[g] || 0).join(','); save(true); render(); return toast(`وُزِّنت لجان الصالة ✓ — ${P.ch.map(o => o.c.no).join('، ')}: انظر «ما يجب إعادة طباعته»`); }
    case 'supOpen': SUP_OPEN = true; if (TAB !== 'forms') go('forms'); else render(); setTimeout(() => { const e = document.querySelector('.supb'); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120); return;
    case 'supToggle': SUP_OPEN = !SUP_OPEN; render(); if (SUP_OPEN) setTimeout(() => { const e = document.querySelector('.supb'); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50); return;
    case 'supPick': { const v = b.dataset.v; S.s.supSel = v === 'def' ? SUP_DEF.filter(id => FORMS.some(f => f.id === id && !f.hide)) : v === 'all' ? FORMS.filter(f => !f.hide && supOk(f)).map(f => f.id) : []; save(); render(); return; }
    case 'supGrp': { const set = new Set(supSel()), its = FORMS.filter(f => !f.hide && f.grp === b.dataset.g && supOk(f)), all = its.every(f => set.has(f.id)); its.forEach(f => all ? set.delete(f.id) : set.add(f.id)); S.s.supSel = FORMS.filter(f => set.has(f.id)).map(f => f.id); save(); render(); return; }
    case 'supGo': { const box = b.closest('.supb'), ids = [...box.querySelectorAll('[data-sf]:checked')].map(x => x.dataset.sf), so = { cov: box.querySelector('#supCov').checked ? 1 : 0, num: box.querySelector('#supNum').checked ? 1 : 0 };
      S.s.supSel = ids; S.s.supOpt = so; save(); if (!ids.length) return toast('اختر نموذجاً واحداً على الأقل', true);
      const { G2, n } = supGroups(ids, so); if (!n) return toast('لا توجد صفحات — تأكد من رفع البيانات', true); const nm = fname('ملف اطلاع المشرف');
      if (b.dataset.m === 'print') return printPages(applyCols(G2, nm)); if (b.dataset.m === 'pdf') return downloadPdf(applyCols(G2, nm), nm);
      openPreview(G2, nm); return toast(`${n} نموذج — صفحة واحدة لكل نموذج${so.cov ? ' + الغلاف' : ''} ✓`); }
    case 'batPrint': { const box = b.closest('.eibat'); if (!box) return; const coms = [...box.querySelectorAll('[data-bc]:checked')].map(x => x.dataset.bc), fs = [...box.querySelectorAll('[data-bf]:checked')].map(x => ({ id: x.dataset.bf, per: !!x.dataset.per })), ord = (box.querySelector('[name=bord]:checked') || {}).value || 'f';
      if (!fs.length) return toast('اختر نموذجاً واحداً على الأقل', true); if (fs.some(f => f.per) && !coms.length) return toast('اختر لجنة واحدة على الأقل', true);
      const cv = c => isNaN(+c) ? c : +c, per = fs.filter(f => f.per), one = fs.filter(f => !f.per), G2 = [];
      try { const gp = (id, o) => { const f = FORMS.find(x => x.id === id); if (!f) return []; return groupsOf(id, o).filter(g => g.pages && g.pages.length); };
        if (ord === 'c') coms.forEach(c => per.forEach(f => G2.push(...gp(f.id, { from: cv(c), to: cv(c) })))); else per.forEach(f => coms.forEach(c => G2.push(...gp(f.id, { from: cv(c), to: cv(c) }))));
        one.forEach(f => G2.push(...gp(f.id, {}))); } catch (e) { console.error(e); return toast('تعذّر تجهيز أحد النماذج: ' + (e.message || e), true); }
      if (!G2.length) return toast('لا توجد صفحات للطباعة', true); const nm = fname('إعادة طباعة اللجان ' + coms.join('،'));
      const n = G2.reduce((a, g) => a + g.pages.length, 0); if (b.dataset.m === 'print') return printPages(applyCols(G2, nm)); if (b.dataset.m === 'pdf') return downloadPdf(applyCols(G2, nm), nm);
      openPreview(G2, nm); return toast(`${n} صفحة جاهزة — اطبع أو حمّل PDF/Word من أعلى المعاينة`); }
    case 'exFz': { S.s.exFreeze = b.dataset.v === '1'; save(); render(); return toast(S.s.exFreeze ? 'ثبّتُّ التوزيع المطبوع ✓' : 'سيُعاد التوزيع كاملاً عند أي استبعاد'); }
    case 'exImpDone': { S.s.exImp = []; save(); render(); return toast('✓ أُخفيت القائمة'); }
    case 'viG': { const pk = b.dataset.p || 'vi'; VIG[pk] = +b.dataset.v; VISEC[pk] = 0; return render(); }
    case 'viSec': { const pk = b.dataset.p || 'vi'; VISEC[pk] = +b.dataset.v; return render(); }
    case 'viAdd': { const s = S.students.find(x => sKey(x) === b.dataset.k); if (!s) return; const pk = b.dataset.p || 'vi', P = PRG[pk], was = pkOf(s); exMark(); delete s.vi; delete s.ys; if (was && was !== pk) { delete s.vm; delete s.pt; } s[P.f] = true; VIQ[pk] = ''; viApply(); const m = S.s[P.ex] || (was && S.s[PRG[was].ex]) ? exAfterChange() : ''; save(true); render(); return toastU(`أُضيف «${s.n}» إلى ${P.t}${was && was !== pk ? ` (نُقل من ${PRG[was].one})` : ''}${S.s[P.ex] ? ' واستُبعد من اللجان' : ''}${m}`); }
    case 'viDel': { const s = S.students.find(x => sKey(x) === b.dataset.k); if (!s) return; const pk = b.dataset.p || pkOf(s) || 'vi', P = PRG[pk]; exMark(); const wasOut = exOut(s); delete s[P.f]; delete s.vm; delete s.pt; viApply(); const m = wasOut ? exAfterChange() : ''; save(true); render(); return toastU(`أُزيل «${s.n}» من ${P.t}${wasOut ? ' وأُرجع إلى اللجان' : ''}${m}`); }
    case 'exAdd': { const s = S.students.find(x => sKey(x) === b.dataset.k); if (!s) return; exMark(); delete s.pt; delete s.ptWhy; const w = document.getElementById('exWhy'); s.ex = true; s.exWhy = w ? w.value : 'أخرى'; s.com = null; s.seat = null; const pw = PRK.find(k => PRG[k].why === s.exWhy); if (pw) { delete s.vi; delete s.ys; s[PRG[pw].f] = true; S.s[PRG[pw].ex] = true; viApply(); } const m = exAfterChange(); save(true); render(); return toastU(`استُبعد «${s.n}» من اللجان (كامل الاختبار — المس ⚙ لتحديد مواد معينة)${m}`); }
    case 'exDel': { const s = S.students.find(x => sKey(x) === b.dataset.k); if (!s) return; exMark(); const pk = pkOf(s); if (pk && exWhyOf(s) === PRG[pk].why) { delete s[PRG[pk].f]; delete s.vm; } delete s.ex; delete s.exWhy; delete s.pt; delete s.ptWhy; viApply(); const m = exAfterChange(); save(true); render(); return toastU(`أُرجع «${s.n}» للجان${m}`); }
    case 'exAll': { exMark(); S.students.forEach(x => { delete x.ex; delete x.exWhy; delete x.pt; delete x.ptWhy; delete x.vm; }); S.s.viEx = false; S.s.ysEx = false; viApply(); const m = exAfterChange(); save(true); render(); return toastU('أُرجع الجميع للجان' + m); }
    case 'exOpen': { EXQ = ''; render(); const d = document.getElementById('expn'); if (d) { d.open = true; d.scrollIntoView({ block: 'start' }); } return stuDiffBox(); }
    case 'statO': { const O = statOpt(), k = b.dataset.k; if (k === 'mode') O.mode = O.mode === 'sec' ? 'grade' : 'sec'; else { if (O[k] && ['sa', 'ns', 'tot'].includes(k) && ['sa', 'ns', 'tot'].filter(x => O[x]).length <= 1) return toast('يلزم عمود واحد على الأقل', true); O[k] = !O[k]; } FC_OPEN.stat = true; save(); return render(); }
    case 'trO': { const O = statOpt().tr, k = b.dataset.k, keep = m => { toast(m, true); };
      if (k === 'off') { const n = b.dataset.n; if (!O.off.includes(n) && trackNames().filter(x => !O.off.includes(x)).length <= 1) return keep('يلزم مسار واحد على الأقل'); O.off = O.off.includes(n) ? O.off.filter(x => x !== n) : [...O.off, n]; }
      else if (k === 'grp') { const i = +b.dataset.i; if (O.grp[i] && O.grp.filter(Boolean).length <= 1) return keep('يلزم اختيار نوع بيانات واحد على الأقل'); O.grp[i] = !O.grp[i]; }
      else { const pair = { reg: 'mun', mun: 'reg', sa: 'ns', ns: 'sa' }[k]; if (O[k] && !O[pair]) return keep('يلزم اختيار واحد على الأقل من هذين'); O[k] = !O[k]; } FC_OPEN.stat = true; save(); return render(); }
    case 'trLbl': { const O = statOpt().tr, i = +b.dataset.i; O.lbl = O.lbl || []; const v = prompt('عنوان هذه المجموعة في التقرير:\n(اتركه فارغاً للعنوان الافتراضي)', trHdr(i)); if (v === null) return; O.lbl[i] = v.trim(); FC_OPEN.stat = true; save(); render(); return toast('حُدّث العنوان'); }
    case 'cntSrc': { S.s.cntSrc = b.dataset.v; S.s.cntPin = true; FC_OPEN.stat = true; save(true); render(); return toast(b.dataset.v === 'stat' ? 'المعتمد في الحصر واللجان: الإحصائية العامة' : 'المعتمد في الحصر واللجان: ملف نور'); }
    case 'statApply': { if (!S.stat) return; S.s.manualTot = S.s.manualTot || {}; statGs().forEach(g => S.s.manualTot[g] = statSum(g).tot); save(true); render(); return toast('اعتُمدت الأعداد: ' + statGs().map(g => `${GSHORT[g]} ${statSum(g).tot}`).join('، ')); }
    case 'taFromTt': {
      if (S.ta.length && !(S.taAutoSig && S.taAutoSig === taSig()) && !(await choiceBox(`سيُستبدل الإسناد الحالي (${S.ta.length} سطراً) بإسناد مبني من الجدول المدرسي. متابعة؟`, 'استبدال', 'إلغاء'))) return;
      const n = taAuto(true); save(true); render(); return toast(n ? `عُبّئ الإسناد: ${n} سطراً` : 'لم أجد مواداً لهذه المرحلة في الجدول المدرسي', !n);
    }
    case 'qedit': FORM = b.dataset.form; FO = {}; return go('forms');
    case 'pvOpen': { const g = currentGroups(); return openPreview(g, fname(formDef().t)); }
    case 'stuExcelAll': { const k = clone(SF); Object.assign(SF, { src: 'noor', g: 'all', sec: 'all', q: '', cols: ['i', 'n', 'id', 'g', 'sec', 'ph', 'ph2', 'seat', 'com'].filter(c => c !== 'ph2' || S.guide.length), title: 'طلاب المدرسة' }); stuExcel(); SF = k; return; }
    case 'guideExcel': { const ws = XLSX.utils.aoa_to_sheet([['م', 'اسم الطالب', 'الجوال', 'الصف (من نور)', 'الشعبة (من نور)'], ...S.guide.map((x, i) => [i + 1, x.n, fmtPhone(x.ph), x.g ? gname(x.g) : '', x.sec || ''])]); ws['!cols'] = [{ wch: 5 }, { wch: 36 }, { wch: 14 }, { wch: 16 }, { wch: 10 }]; ws['!views'] = [{ RTL: true }]; const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] }; XLSX.utils.book_append_sheet(wb, ws, 'الإرشاد'); return download(new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })]), 'ملف الإرشاد الطلابي.xlsx'); }
    case 'jumpStu': {
      const f = b.dataset.f, k = clone(SF);
      if (f === 'phones') { Object.assign(SF, { src: S.guide.length && !S.students.length ? 'guide' : 'noor', g: 'all', sec: 'all', q: '', cols: ['i', 'n', 'g', 'sec', S.students.length && S.guide.length ? 'ph2' : 'ph'], title: 'كشف جوالات أولياء الأمور' }); saveSF(); render(); const c = $('#stuPrintCard'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); return toast('جُهّز كشف الجوالات — اختر الصف أو الشعبة ثم اطبع أو حمّل'); }
      Object.assign(SF, { src: 'noor', g: 'all', sec: 'all', q: '' }); const pages = stuPages(), nm = fname(SF.title.trim() || 'كشف الطلاب'); SF = k;
      if (f === 'pdf') return downloadPdf([{ land: false, pages }], nm);
      if (f === 'word') return wordDoc([{ land: false, pages }], nm);
      return openPreview([{ land: false, pages }], nm);
    }
    case 'stuPv': return openPreview([{ land: false, pages: stuPages() }], fname(SF.title.trim() || 'كشف الطلاب'));
    case 'mPartDel': if (await unlock('حذف بيانات مرحلة')) mPartDel(b.dataset.slot, +b.dataset.i); return;
    case 'pvPrint': if (PV) printPages(PV.groups); return;
    case 'pvPdf': if (PV) downloadPdf(PV.groups, PV.name); return;
    case 'pvWord': if (PV) wordDoc(PV.groups, PV.name); return;
    case 'pvExcel': if (PV) excelFromGroups(PV.groups, PV.name); return;
    case 'pvEdit': { if (!PV || !PV_EDIT[PV.fid]) return; const t = PV_EDIT[PV.fid], fo = PV.fo || {}; if (PV.fid === 'planCom' && fo.pc && typeof PLAN_OPEN !== 'undefined') PLAN_OPEN[fo.pc] = true; closePreview(); go(t); return; }
    case 'accAll': { const v = b.dataset.v === '1'; $$('#main section.card.acc').forEach(c => { ACC[accKey(c)] = v; c.classList.toggle('closed', !v); }); return; }
    case 'simple': { try { localStorage.setItem(BASE_KEY + '-simple', simpleOn() ? '0' : '1'); } catch (e) { } toast(simpleOn() ? 'العرض المبسّط: الأقسام تُفتح بلمسة' : 'العرض الكامل: كل الأقسام مفتوحة'); $$('#main section.card').forEach(c => c.classList.remove('acc', 'closed')); return re(); }
    case 'profile': { const to = IS_ADULT ? 'main' : 'adult'; save(); toast('جارٍ الانتقال إلى ' + (to === 'adult' ? 'تعليم الكبار' : 'الثانوية (الصباحي)') + '…'); setTimeout(() => switchProfile(to), 150); return; }
    case 'pvCols': PVCOLS = !PVCOLS; return pvColsBar();
    case 'pvNames': PVNAMES = !(PVNAMES === null ? !!(PV && PV.src && FX_PER[PV.src.fid]) : PVNAMES); return pvNamesBar();
    case 'pvOff': PVOFF = !PVOFF; return pvOffBar();
    case 'pvEnv': PVENV = !PVENV; return pvEnvBar();
    case 'cvAdd': { const id = b.dataset.cv, K = CV_KEY[id]; S.s[K] = S.s[K] || {}; (S.s[K].add = S.s[K].add || []).push({ k: '', v: '' }); return cvChanged(id); }
    case 'cvDel': { const id = b.dataset.cv, A = (S.s[CV_KEY[id]] || {}).add || []; A.splice(+b.dataset.j, 1); if (!A.length) cvSet(id, 'add', null); return cvChanged(id); }
    case 'cvReset': { const id = b.dataset.cv; delete S.s[CV_KEY[id]]; if (S.s.ttl) delete S.s.ttl[id]; CV_SCOPE[id] = ''; return cvChanged(id); }
    case 'pvCol': case 'pvColAll': { if (!PV) return; const k = colKey(PV.name); S.s.colsHide = S.s.colsHide || {}; let h = S.s.colsHide[k] || [];
      h = a === 'pvColAll' ? [] : h.includes(b.dataset.v) ? h.filter(x => x !== b.dataset.v) : h.concat(b.dataset.v);
      if (h.length) S.s.colsHide[k] = h; else delete S.s.colsHide[k]; save(); const y = $('#pvBody').scrollTop; openPreview(PV.orig, PV.name); $('#pvBody').scrollTop = y; return; }
    case 'pvZoom': if (PV) { PV.z = PV.z ? 0 : 1; b.textContent = PV.z ? '↔ ملء العرض' : '🔍 تكبير'; pvFit(); } return;
    case 'pvClose': return closePreview();
    case 'pdf': { const g = currentGroups(); if (!g[0].pages.length) return toast('لا توجد صفحات', true); return downloadPdf(g, fname(formDef().t)); }
    case 'stuPdf': return downloadPdf([{ land: false, pages: stuPages() }], fname(SF.title.trim() || 'كشف الطلاب'));
    case 'delTa': S.ta.splice(i, 1); return re();
    case 'addSpecial': S.special.push({ title: 'قائمة جديدة', kind: 'sign', rows: [] }); return re();
    case 'delSpecial': if (await confirmBox('حذف القائمة؟')) { S.special.splice(i, 1); re(); } return;
    case 'spPick': { const x = S.students[j], L3 = S.special[i]; if (x && !L3.rows.some(r => normName(r.n || '') === normName(x.n))) { L3.rows = L3.rows.filter(r => r.n && r.n.trim()); L3.rows.push({ n: x.n, g: x.g }); toast(`أُضيف ${x.n} ✓`); } return re(); }
    case 'sortSp': { S.special[i].rows.sort((p, q) => (p.g - q.g) || (((spStu(p) || {}).sec || 0) - ((spStu(q) || {}).sec || 0)) || AR.compare(normName(p.n || ''), normName(q.n || ''))); return re(); }
    case 'addSpRow': S.special[i].rows.push({ n: '', g: 1 }); return re();
    case 'delSpRow': S.special[i].rows.splice(j, 1); return re();
    case 'form': { if (e.target.closest('.fst')) return; return formGo(b.dataset.v); }
    case 'flFav': { e.preventDefault(); e.stopPropagation(); const id = b.dataset.v, i = FL.fav.indexOf(id); if (i >= 0) FL.fav.splice(i, 1); else FL.fav.push(id); flSave();
      const L = document.getElementById('flist'), st = L ? L.scrollTop : 0; render(); const L2 = document.getElementById('flist'); if (L2) L2.scrollTop = st; return; }
    case 'flGrp': { const g = b.dataset.g, gi = b.nextElementSibling; if (!gi || gi.classList.contains('srch')) return; const fo = !gi.classList.contains('fo'); gi.classList.toggle('fo', fo); b.classList.toggle('fo', fo); b.setAttribute('aria-expanded', !fo); FL.fold[g] = fo; if (!fo) delete FL.fold[g]; flSave(); return; }
    case 'flFold': { const v = b.dataset.v === '1'; $$('#flist .fgrp[data-act="flGrp"]').forEach(h => { const gi = h.nextElementSibling, keep = v && gi.querySelector('.fbtn.on'); const fo = v && !keep; gi.classList.toggle('fo', fo); h.classList.toggle('fo', fo); h.setAttribute('aria-expanded', !fo); if (fo) FL.fold[h.dataset.g] = true; else delete FL.fold[h.dataset.g]; }); flSave(); flReveal(true); return; }
    case 'flGo': { const L = document.getElementById('flist'); FL.q = ''; const q = document.getElementById('flQ'); if (q) q.value = ''; flFilter(); const a = L && L.querySelector('.fbtn[aria-current="true"]'); if (a) { const gi = a.closest('.fgi'); if (gi && gi.classList.contains('fo')) { gi.classList.remove('fo'); gi.previousElementSibling.classList.remove('fo'); delete FL.fold[gi.dataset.g]; flSave(); } } flReveal(true); return; }
    case 'formStep': { const L = []; FORMS.filter(x => !x.hide).forEach(f => { if (!L.some(y => y.grp === f.grp)) FORMS.filter(y => !y.hide && y.grp === f.grp).forEach(y => L.push(y)); }); const i = L.findIndex(x => x.id === FORM); const n = L[(i + (+b.dataset.v) + L.length) % L.length]; if (n) formGo(n.id); return; }
    case 'print': { const g = currentGroups(); if (!g[0].pages.length) return toast('لا توجد صفحات', true); return printPages(g); }
    case 'printAll': return printPages(currentGroups(true));
    case 'word': { const g = currentGroups(); if (!g[0].pages.length) return toast('لا توجد صفحات', true); return wordDoc(g, fname(formDef().t)); }
    case 'excel': return excelFromGroups(currentGroups(), fname(formDef().t));
    case 'exportSec': return download(new Blob([JSON.stringify({ kind: 'balat-section', sec: b.dataset.v, at: new Date().toISOString(), data: secData(b.dataset.v) })], { type: 'application/json' }), `${b.dataset.v === 'ta' ? 'قسم الإسناد' : 'قسم الاختبارات'} - ${dateToIso(new Date())}.json`);
    case 'syncNow': await syncNow(); toast(SYNC_ST.state === 'ok' ? 'كل شيء محفوظ ومتزامن ✓' : 'تعذّر الاتصال — ستتم المزامنة تلقائياً عند توفره', SYNC_ST.state !== 'ok'); return render();
    case 'syncOn': if (await askCode('تفعيل الحفظ والمزامنة بين الأجهزة')) { await syncNow(); toast('فُعّلت المزامنة'); render(); } return;
    case 'syncOff': if (await confirmBox('إيقاف المزامنة على هذا الجهاز؟ تبقى البيانات محفوظة عليه، ولن تصله تحديثات الأجهزة الأخرى.')) { SYNC_CODE = ''; try { localStorage.removeItem(BASE_KEY + '-code'); } catch (e) { } syncBadge(); render(); } return;
    case 'restoreConf': { const c = JSON.parse(localStorage.getItem(LS_KEY + '-conflict-' + b.dataset.v) || 'null'); if (c && await confirmBox('استعادة هذه النسخة؟ ستحل محل القسم الحالي وتُرفع للسحابة.')) { applySec(b.dataset.v, c.data); localStorage.removeItem(LS_KEY + '-conflict-' + b.dataset.v); save(true); render(); toast('تمت الاستعادة'); } return; }
    case 'dropConf': localStorage.removeItem(LS_KEY + '-conflict-' + b.dataset.v); return render();
    case 'yearExport': return yearExport();
    case 'exportJson': return download(new Blob([JSON.stringify(S)], { type: 'application/json' }), `نسخة احتياطية - الاختبارات - ${dateToIso(new Date())}.json`);
    case 'importJson': $('#jsonIn').click(); return;
    case 'resetAll': if (await askCode('إعادة ضبط كل البيانات')) { S = clone(DEF_NOW()); S.days.forEach(fixDay); save(true); await drawBrand(); toast('تمت إعادة الضبط'); render(); } return;
  }
});
function nextWorkDay(iso, skip) { let d = isoToDate(iso); do { d = new Date(d.getTime() + 86400000); } while (skip && (d.getUTCDay() === 5 || d.getUTCDay() === 6)); return dateToIso(d); }
/* ===================== التشغيل ===================== */
window.addEventListener('resize', () => { clearTimeout(window._rz); window._rz = setTimeout(() => { fitPreview(); pvFit(); }, 120); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && PV) closePreview(); });
window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (TABS.some(t => t[0] === h) && h !== TAB) go(h); });
(async function init() {
  document.body.classList.toggle('pf-adult', IS_ADULT);
  { const c = document.getElementById('pfChip'); if (c) { c.innerHTML = IS_ADULT ? '🌙 <b>مجمع أبي محجن</b> <small>· جميع المراحل</small>' : '🏫 <b>ثانوية بلاط الشهداء</b>'; c.removeAttribute('data-act'); c.disabled = true; c.title = 'المدرسة الحالية — للانتقال: اختر الدور من الشارة الملوّنة'; } }
  if (IS_ADULT) document.title = 'أبي محجن — ' + document.title;
  load();
  try { const f = localStorage.getItem(LS_KEY + '-form'); if (f) FORM = f; } catch (e) { }
  const h = ALIAS[location.hash.slice(1)] || location.hash.slice(1); if (TABS.some(t => t[0] === h)) TAB = h;
  renderNav(); setSaved(true);
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
  await drawBrand();
  { const h2 = ALIAS[location.hash.slice(1)] || location.hash.slice(1); if (ALL_TABS.some(t => t[0] === h2)) TAB = h2; }
  TABS = ALL_TABS.filter(x => roleAllows(x[0])); if (!location.hash.slice(1) || !TABS.some(x => x[0] === TAB)) TAB = PEOPLE[ROLE || 'admin'].home;
  renderNav(); render();
  if (!SYNC_CODE && typeof autoSeed === 'function') autoSeed(null);
  syncStart();
  if (!ROLE) roleModal(true);
  schoolBanner();
  if (IS_ADULT) { try { if (typeof taAuto === 'function' && taAuto()) { save(true); render(); } } catch (e) { } }
  
})();
document.addEventListener('click', e => { const j = e.target.closest && e.target.closest('[data-jump]'); if (!j) return; const el = document.getElementById(j.dataset.jump); if (el) { const y = el.getBoundingClientRect().top + scrollY - 70; scrollTo({ top: y, behavior: 'smooth' }); } });
document.addEventListener('click', async e => {
  if (!e.target.closest || !e.target.closest('#saveState')) return;
  if (!SYNC_CODE) { if (await askCode('تفعيل الحفظ والمزامنة بين الأجهزة')) toast('فُعّلت المزامنة — بياناتك محفوظة ومتاحة على أي جهاز تدخل منه بالرمز'); }
  else { await syncNow(); toast(SYNC_ST.state === 'ok' ? 'كل شيء محفوظ ومتزامن ✓' : 'لا يوجد اتصال — البيانات محفوظة على الجهاز وستُزامن تلقائياً', SYNC_ST.state !== 'ok'); }
});
document.addEventListener('keydown', e => { const l = e.target.closest && e.target.closest('label.btn[for]'); if (l && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const f = document.getElementById(l.htmlFor); if (f) f.click(); } });
