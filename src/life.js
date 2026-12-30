/* =====================================================================
   حيوية الموقع وراحته: «ماذا أطبع؟» · سجل التغييرات مع التراجع · فحص الجاهزية ·
   حركة خفيفة · بحث شامل وأوامر · ملخص اليوم · ثيم لكل مدرسة
   ===================================================================== */
const LF = { ver: 0, cache: {}, cnt: {}, tab: '', toast: { m: '', at: 0 } };
const lfH = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
const lfTime = t => { try { return new Date(t).toLocaleTimeString('ar-SA-u-nu-latn', { hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; } };
const lfDayT = t => { const d = new Date(t), n = new Date(); const same = d.toDateString() === n.toDateString(), y = new Date(n - 864e5).toDateString() === d.toDateString(); return (same ? 'اليوم' : y ? 'أمس' : DAYS_AR[d.getDay()]) + ' ' + lfTime(t); };
function lfModal(html, cls) { let m = document.getElementById('lfM'); if (!m) { m = document.createElement('div'); m.id = 'lfM'; m.className = 'lfm'; m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-lf="x"]')) lfModalX(); }); document.body.appendChild(m); } m.innerHTML = `<div class="lfbox ${cls || ''}" role="dialog"><button type="button" class="lfx" data-lf="x" aria-label="إغلاق">✕</button>${html}</div>`; m.hidden = false; document.body.classList.add('lfm-on'); }
function lfModalX() { const m = document.getElementById('lfM'); if (m) m.hidden = true; document.body.classList.remove('lfm-on'); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const m = document.getElementById('lfM'); if (m && !m.hidden) lfModalX(); } });

/* ---------- ١) «ماذا أطبع؟» وتتبّع الطباعة ---------- */
const LF_PK = () => LS_KEY + '-prH';
function lfPr() { try { return JSON.parse(localStorage.getItem(LF_PK()) || '{}'); } catch (e) { return {}; } }
function lfPrSave(o) { try { const H = o.h || {}, ks = Object.keys(H); if (ks.length > 4000) ks.sort((a, b) => H[a] - H[b]).slice(0, ks.length - 4000).forEach(k => delete H[k]); localStorage.setItem(LF_PK(), JSON.stringify(o)); } catch (e) { } }
function lfMark(G) { try { if (!Array.isArray(G) || !G.length) return; const o = lfPr(), now = Date.now(); o.h = o.h || {}; G.forEach(g => (g && g.pages || []).forEach(p => { o.h[lfH(String(p))] = now; })); lfPrSave(o); setTimeout(() => { lfScan(true); }, 400); } catch (e) { } }
['printPages', 'downloadPdf', 'wordDoc'].forEach(n => { const o = window[n]; if (typeof o !== 'function') return; window[n] = function (G) { lfMark(G); return o.apply(this, arguments); }; });
function lfDays() { const t = todayIso(), L = S.days.map((d, i) => ({ d, i })).filter(x => x.d.g >= t).slice(0, 2); return L; }
function lfFormPages(fid, di) { const keep = TODAY_DI; try { TODAY_DI = di; return todayGroups(fid).flatMap(g => g.pages || []); } catch (e) { return []; } finally { TODAY_DI = keep; } }
/* حالة كل ورقة: printed (كلها مطبوعة) · changed (طُبعت سابقاً ثم تغيّرت) · none */
function lfScan(force) {
  const key = LF.ver + '|' + todayIso(); if (!force && LF.cache.k === key) return LF.cache.v; const o = lfPr(), H = o.h || {}; o.k = o.k || {}; const v = {}; let ch = false;
  lfDays().forEach(({ i }) => DAY_ITEMS.forEach(it => { const pg = lfFormPages(it.k, i), id = it.k + '@' + S.days[i].g; if (!pg.length) { v[id] = { st: 'empty' }; return; }
    const hs = pg.map(p => H[lfH(String(p))]); if (hs.every(Boolean)) { const at = Math.max(...hs); v[id] = { st: 'ok', at }; if (o.k[id] !== at) { o.k[id] = at; ch = true; } } else v[id] = o.k[id] ? { st: 'chg', at: o.k[id] } : { st: 'none' }; }));
  if (ch) lfPrSave(o); LF.cache = { k: key, v }; return v;
}
function lfPrintCard() {
  if (!S.days.length || typeof DAY_ITEMS === 'undefined' || (typeof ROLE !== 'undefined' && ROLE === 'sup')) return '';
  const D = lfDays(); if (!D.length) return ''; const imp = (S.s.exImp || []).length;
  return `<section class="card lfpc" id="lfPC"><div class="lfh"><h2>🖨 ماذا أطبع؟</h2><small>أوراق ${D.length > 1 ? 'اليوم والغد' : 'أقرب يوم اختبار'} — تُحدَّث وحدها</small></div>
    ${imp ? `<button type="button" class="lfwarn" data-tab="files">⚠ تغيّرت أعداد في اللجان بعد طباعتها (${imp}) — افتح «ما يجب إعادة طباعته»</button>` : ''}
    <div class="lfdays">${D.map(({ d, i }) => { const diff = Math.round((isoToDate(d.g) - isoToDate(todayIso())) / 864e5);
      return `<div class="lfday" data-di="${i}"><div class="lfdh"><b>${dayName(d)} ${dateShort(d)}</b><em>${diff === 0 ? 'اليوم' : diff === 1 ? 'غداً' : 'بعد ' + diff + ' أيام'}</em></div><div class="lfrows">${DAY_ITEMS.map(it => `<button type="button" class="lfr" data-lf="one" data-f="${it.k}" data-di="${i}" data-id="${it.k}@${d.g}"><i class="lfst">…</i><span>${esc(it.t)}</span></button>`).join('')}</div>
        <div class="acts wrap"><button type="button" class="btn sm pri" data-act="bag" data-op="pv" data-kind="day" data-arg="${i}">🖨 كل أوراق اليوم</button><button type="button" class="btn sm" data-lf="todo" data-di="${i}">⚡ ما لم يُطبع أو تغيّر فقط</button><button type="button" class="btn sm ghost" data-act="bag" data-op="pdf" data-kind="day" data-arg="${i}">⬇ PDF</button></div></div>`; }).join('')}</div></section>`;
}
function lfPaint() { const box = document.getElementById('lfPC'); if (!box) return; const v = lfScan(); let bad = 0;
  box.querySelectorAll('.lfr').forEach(b => { const s = v[b.dataset.id] || { st: 'none' }, i = b.querySelector('.lfst'); b.className = 'lfr st-' + s.st; if (s.st === 'chg') bad++;
    i.textContent = s.st === 'ok' ? '✓ ' + lfTime(s.at) : s.st === 'chg' ? '⚠ تغيّرت' : s.st === 'empty' ? '—' : '○'; b.title = s.st === 'ok' ? 'طُبعت ' + lfDayT(s.at) + ' ولم يتغير شيء بعدها' : s.st === 'chg' ? 'طُبعت ' + lfDayT(s.at) + ' ثم تغيّرت بياناتها — أعد طباعتها' : s.st === 'empty' ? 'لا صفحات لهذا اليوم' : 'لم تُطبع بعد'; });
  box.classList.toggle('bad', bad > 0); }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-lf]'); if (!b) return; const a = b.dataset.lf;
  if (a === 'one') { const di = +b.dataset.di, keep = TODAY_DI; TODAY_DI = di; const g = todayGroups(b.dataset.f); TODAY_DI = keep; if (!g.length) return toast('لا صفحات لهذه الورقة في هذا اليوم', true); return openPreview(g, fname(g[0].t + ' - ' + dayName(S.days[di]))); }
  if (a === 'todo') { const di = +b.dataset.di, v = lfScan(true), keep = TODAY_DI; TODAY_DI = di; const G = DAY_ITEMS.filter(it => { const s = v[it.k + '@' + S.days[di].g]; return s && (s.st === 'none' || s.st === 'chg'); }).flatMap(it => todayGroups(it.k)); TODAY_DI = keep;
    if (!G.length) return toast('✓ كل أوراق هذا اليوم مطبوعة ولم يتغير شيء'); return openPreview(G, fname('ما يلزم طباعته - ' + dayName(S.days[di]))); }
});

/* ---------- ٢) سجل التغييرات مع التراجع ---------- */
const LH = { last: null, list: [], t: 0, lbl: '', loaded: false };
const LH_KEY = () => '__lh_' + LS_KEY, LH_SKIP = new Set(['port']);
const LH_NM = { students: 'الطلاب', com: 'اللجان', obs: 'الملاحظون', obsN: 'عدد الملاحظين', days: 'جدول الاختبارات', s: 'الإعدادات', ta: 'الإسناد', teachers: 'المعلمون', daily: 'الأعمال اليومية', uploads: 'الملفات المرفوعة', distributed: 'التوزيع' };
function lhSnap() { const o = {}; Object.keys(S).forEach(k => { if (!LH_SKIP.has(k)) { try { o[k] = JSON.stringify(S[k]); } catch (e) { } } }); return o; }
async function lhLoad() { if (LH.loaded) return; LH.loaded = true; try { const v = await pfGet(LH_KEY()); if (Array.isArray(v)) LH.list = v; } catch (e) { } }
function lhPersist() { clearTimeout(LH.pt); LH.pt = setTimeout(() => { try { pfPut(LH_KEY(), LH.list.slice(-40)).catch(() => { }); } catch (e) { } }, 1200); }
function lhDesc(K, before) {
  const p = []; if (K.com) { try { const a = JSON.parse(before.com || '[]').reduce((s, c) => s + Object.values(c.c || {}).reduce((x, y) => x + (+y || 0), 0), 0), b = S.com.reduce((s, c) => s + comSum(c), 0); if (a !== b) p.push(`مجموع اللجان ${a} ← ${b}`); } catch (e) { } }
  if (K.students) { try { const a = JSON.parse(before.students || '[]'); if (a.length !== S.students.length) p.push(`عدد الطلاب ${a.length} ← ${S.students.length}`); } catch (e) { } }
  return p.join(' · ');
}
function lhTick() {
  if (!LH.loaded) { lhLoad().then(lhTick); return; } const now = lhSnap(); if (!LH.last) { LH.last = now; return; }
  const K = {}; Object.keys(Object.assign({}, now, LH.last)).forEach(k => { if (now[k] !== LH.last[k]) K[k] = [LH.last[k] == null ? null : LH.last[k], now[k] == null ? null : now[k]]; }); const ks = Object.keys(K); if (!ks.length) return;
  const tr = Date.now() - LF.toast.at < 4000 ? LF.toast.m : ''; if (!LH.lbl && !tr && ks.every(k => k === 's' || k === 'daily')) { LH.last = now; return; }
  const label = LH.lbl || tr || ('تعديل ' + ks.map(k => LH_NM[k] || k).join('، ')), before = {}; ks.forEach(k => before[k] = K[k][0]);
  LH.list.push({ at: Date.now(), label: label.slice(0, 140), d: lhDesc(K, before), k: K }); if (LH.list.length > 40) LH.list.shift(); LH.last = now; LH.lbl = ''; lhPersist();
}
setTimeout(() => { lhLoad().then(() => { if (!LH.last) LH.last = lhSnap(); }); }, 1200);
if (typeof save === 'function') { const _sv = save; window.save = save = function () { const r = _sv.apply(this, arguments); clearTimeout(LH.t); LH.t = setTimeout(lhTick, 700); LF.ver++; return r; }; }
if (typeof toast === 'function') { const _t = toast; window.toast = toast = function (m, bad) { if (!bad && m && !/^⏳/.test(m)) LF.toast = { m: String(m).replace(/\s+/g, ' ').trim(), at: Date.now() }; return _t.apply(this, arguments); }; }
async function lhUndo(i) { const e = LH.list[i]; if (!e) return; const later = LH.list.length - 1 - i;
  if (!(await confirmBox(`التراجع عن: «${e.label}»؟${later ? ` سيُعاد ما تغيّر فيه (${Object.keys(e.k).map(k => LH_NM[k] || k).join('، ')}) إلى ما كان عليه قبله — ويشمل ذلك ${later} ${later === 1 ? 'تغييراً لاحقاً' : 'تغييرات لاحقة'} على نفس البيانات.` : ''}`))) return;
  Object.entries(e.k).forEach(([k, v]) => { if (v[0] == null) delete S[k]; else S[k] = JSON.parse(v[0]); }); LH.lbl = '↩ تراجع عن: ' + e.label; try { if (typeof EX_UNDO !== 'undefined') EX_UNDO = null; } catch (x) { } save(true); render(); lfHist(); toast('↩ تم التراجع'); }
function lfHist() { lhLoad().then(() => { const L = LH.list.slice().reverse();
  lfModal(`<h2>🕘 سجل التغييرات</h2><p class="lfsub">كل تغيير مع وقته — والتراجع يعيد البيانات كما كانت قبله. يُحفظ آخر 40 تغييراً على هذا الجهاز.</p>
    ${L.length ? `<ol class="lhl">${L.map((e, j) => { const i = LH.list.length - 1 - j; return `<li><div><b>${esc(e.label)}</b><small>${lfDayT(e.at)}${e.d ? ' · ' + esc(e.d) : ''} · ${Object.keys(e.k).map(k => `<i class="chip">${LH_NM[k] || k}</i>`).join('')}</small></div><button type="button" class="btn sm" data-lh="${i}">↩ تراجع</button></li>`; }).join('')}</ol>` : '<p class="lfsub">لا تغييرات مسجلة بعد في هذه الجلسة.</p>'}${L.length ? '<div class="acts"><button type="button" class="btn sm" data-lf2="prHist">🖨 طباعة السجل</button></div>' : ''}`, 'lfwide'); }); }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-lh]'); if (b) lhUndo(+b.dataset.lh); });

/* ---------- ٣) فحص الجاهزية ---------- */
function lfReadyData() {
  const R = [], add = (ok, t, det, go, warn) => R.push({ ok, t, det: det || [], go, warn });
  add(S.students.length > 0, 'ملف الطلاب مرفوع', S.students.length ? [`${S.students.length} طالباً`] : ['ارفع ملف الطلاب من «الملفات»'], 'files');
  add(S.days.length > 0, 'جدول الاختبارات مُدخل', S.days.length ? [`${S.days.length} ${S.days.length > 2 && S.days.length < 11 ? 'أيام' : 'يوماً'}`] : ['أدخل أيام الاختبار'], 'schedule');
  add(S.com.length > 0, 'اللجان مُعدّة', S.com.length ? [`${S.com.length} لجنة`] : ['أنشئ اللجان'], 'committees');
  if (S.com.length && S.students.length && typeof comRecon === 'function') { const r = comRecon(); add(!r.bad, 'مجموع اللجان يساوي عدد الطلاب (بعد المستبعدين)', r.rows.filter(x => x.d).map(x => `${GSHORT[x.g]}: المتوقع ${x.exp} والموجود ${x.act} (${x.d > 0 ? '+' : ''}${x.d})`), 'files'); }
  if (S.com.length) { const np = S.com.filter(c => !String(c.rm || '').trim() && !String(c.fl || '').trim()); add(!np.length, 'لكل لجنة مقر', np.slice(0, 8).map(c => `لجنة ${c.no} بلا مقر`), 'committees'); }
  if (S.distributed) { const no = S.students.filter(x => !x.ex && !x.com).length; add(!no, 'كل طالب له لجنة ورقم جلوس', no ? [`${no} طالباً بلا لجنة`] : [], 'files'); }
  if (S.com.length && S.days.length) { const miss = [], dup = [], conf = [], res = []; const SE = sessions();
    SE.forEach(se => { const lab = `${dayName(se.day)} ف${se.per.n || se.pi + 1}`, seen = {};
      S.com.forEach(c => { const L = obsList(`${se.key}_${c.no}`).filter(Boolean); if (L.length < obsNeed(c.no)) miss.push(`${lab}: لجنة ${c.no} (${L.length}/${obsNeed(c.no)})`);
        L.forEach(n => { const k = normName(n); (seen[k] = seen[k] || []).push(c.no); const subj = sessionSubjects(se).find(x => teachersOfSubject(x.sub, x.g).concat(teacherOf(x.sub, x.g)).some(t => normName(t || '') === k)); if (subj) conf.push(`${lab}: ${name3(n) || n} يلاحظ لجنة ${c.no} ومادته «${subj.sub}» تُختبر في نفس الفترة`); }); });
      Object.entries(seen).forEach(([k, cs]) => { if (cs.length > 1) dup.push(`${lab}: ملاحظ مكرر في اللجان ${cs.join('، ')}`); });
      const rn = obsList(`${se.key}_R`).filter(Boolean).length; if (typeof resNeed === 'function' && rn < resNeed()) res.push(`${lab}: الاحتياط ${rn}/${resNeed()}`); });
    add(!miss.length, 'كل لجنة فيها العدد المطلوب من الملاحظين', miss, 'staff'); add(!dup.length, 'لا ملاحظ مكرر في نفس الفترة', dup, 'staff');
    add(!conf.length, 'لا معلم يلاحظ في فترة اختبار مادته', conf, 'staff'); add(!res.length, 'الاحتياط مكتمل لكل فترة', res, 'staff', true); }
  const imp = (S.s.exImp || []).length, v = lfScan(true), chg = Object.entries(v).filter(([, s]) => s.st === 'chg').map(([id]) => { const [k, g] = id.split('@'), it = DAY_ITEMS.find(x => x.k === k), d = S.days.find(x => x.g === g); return `${it ? it.t : k}${d ? ' — ' + dayName(d) : ''}`; });
  add(!imp && !chg.length, 'ما طبعته ما زال صالحاً', [...(imp ? [`${imp} تغيير في أعداد اللجان بعد الطباعة — راجع «ما يجب إعادة طباعته»`] : []), ...chg.map(x => 'تغيّرت بعد الطباعة: ' + x)], imp ? 'files' : 'home');
  return R;
}
function lfReady() { const R = lfReadyData(), bad = R.filter(r => !r.ok && !r.warn).length, wn = R.filter(r => !r.ok && r.warn).length;
  lfModal(`<h2>🩺 فحص الجاهزية</h2><div class="lfsum ${bad ? 'bad' : wn ? 'wn' : 'ok'}">${bad ? `⚠ ${bad} ${bad === 1 ? 'ملاحظة تحتاج معالجة' : 'ملاحظات تحتاج معالجة'}` : wn ? '✓ جاهز — مع تنبيه بسيط' : '✅ كل شيء جاهز'}</div>
    <ul class="lfrl">${R.map(r => `<li class="${r.ok ? 'ok' : r.warn ? 'wn' : 'bad'}"><div><b>${r.ok ? '✅' : r.warn ? '🟡' : '❌'} ${esc(r.t)}</b>${r.det.length ? `<small>${r.det.slice(0, 6).map(esc).join('<br>')}${r.det.length > 6 ? `<br>… و${r.det.length - 6} أخرى` : ''}</small>` : ''}</div>${!r.ok && r.go ? `<button type="button" class="btn sm" data-lfgo="${r.go}">اذهب ←</button>` : ''}</li>`).join('')}</ul>
    <div class="acts"><button type="button" class="btn sm" data-lf2="ready">↻ أعد الفحص</button><button type="button" class="btn sm" data-lf2="prReady">🖨 طباعة التقرير</button></div>`, 'lfwide'); }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-lfgo],[data-lf2]'); if (!b) return; if (b.dataset.lfgo) { lfModalX(); go(b.dataset.lfgo); return; } const a = b.dataset.lf2;
  if (a === 'ready') lfReady(); else if (a === 'hist') lfHist(); else if (a === 'sum') lfSumOpen();
  const lab = v => ({ v: String(v), bg: LCOL, b: true }), c = (v, al) => ({ v: v == null ? '' : String(v), al: al || 'center' });
  if (a === 'prReady') { const R = lfReadyData(); lfModalX(); return openPreview(kzTblG('تقرير فحص الجاهزية للاختبارات', (S.s.school || '') + ' — ' + lfDayT(Date.now()), ['م', 'البند', 'النتيجة', 'التفاصيل'], R.map((r, i) => [lab(i + 1), c(r.t, 'right'), c(r.ok ? '✓ جاهز' : r.warn ? 'تنبيه' : '✗ يحتاج معالجة'), c(r.det.slice(0, 12).map(esc).join('<br>'), 'right')]), { per: 14 }), fname('تقرير فحص الجاهزية')); }
  if (a === 'prHist') { const L = LH.list.slice().reverse(); lfModalX(); return openPreview(kzTblG('سجل التغييرات', S.s.school || '', ['م', 'الوقت', 'التغيير', 'التفاصيل'], L.map((e, i) => [lab(i + 1), c(lfDayT(e.at)), c(esc(e.label), 'right'), c(esc(e.d || Object.keys(e.k).map(k => LH_NM[k] || k).join('، ')), 'right')])), fname('سجل التغييرات')); }
  if (a === 'prRecon' && typeof comRecon === 'function') { const R = comRecon(); return openPreview(kzTblG('مطابقة مجموع اللجان', (S.s.school || '') + ' — ' + lfDayT(Date.now()), ['الصف', 'في ملف الطلاب', 'مستبعدون بالأسماء', 'يسير بالعدد', 'استبعاد بالعدد', 'المتوقع في اللجان', 'الموجود في اللجان', 'الفرق'], [...R.rows.map(r => [lab(GSHORT[r.g]), c(r.file), c(r.exN), c(r.ys), c(r.xs), c(r.exp), c(r.act), c(r.d || '✓')]), [lab('المجموع'), ...['file', 'exN', 'ys', 'xs', 'exp', 'act', 'd'].map(k => c(R.rows.reduce((x, r) => x + r[k], 0)))]]), fname('مطابقة مجموع اللجان')); }
});

/* ---------- ٤) حركة خفيفة ---------- */
const LF_RM = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })();
function lfCount() { document.querySelectorAll('[data-cnt]').forEach(el => { const k = el.dataset.cnt || el.textContent, txt = el.textContent, m = txt.match(/-?\d+/); if (!m) return; const to = +m[0], from = LF.cnt[k]; LF.cnt[k] = to;
  if (LF_RM || from == null || from === to) return; const pre = txt.slice(0, m.index), post = txt.slice(m.index + m[0].length), t0 = performance.now(), dur = 650;
  const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = pre + Math.round(from + (to - from) * e) + post; if (p < 1) requestAnimationFrame(step); else { el.classList.add('lfbump'); setTimeout(() => el.classList.remove('lfbump'), 500); } }; requestAnimationFrame(step); }); }
if (typeof setSaved === 'function') { const _ss = setSaved; window.setSaved = setSaved = function (ok) { const r = _ss.apply(this, arguments); if (ok) { const el = document.getElementById('saveState'); if (el && !LF_RM) { el.classList.remove('lfflash'); void el.offsetWidth; el.classList.add('lfflash'); } } return r; }; }

/* ---------- ٥) بحث شامل وأوامر سريعة ---------- */
const LF_CMD = [
  { ic: '🩺', t: 'فحص الجاهزية قبل الاختبار', kw: 'فحص جاهزيه جاهز تحقق اخطاء', run: () => lfReady() },
  { ic: '🕘', t: 'سجل التغييرات والتراجع', kw: 'سجل تغييرات تراجع تاريخ', run: () => lfHist() },
  { ic: '🖨', t: 'ماذا أطبع اليوم؟', kw: 'ماذا اطبع طباعه اوراق اليوم', run: () => { go('home'); setTimeout(() => { const e = document.getElementById('lfPC'); if (e) e.scrollIntoView({ behavior: 'smooth' }); }, 120); } },
  { ic: '📝', t: 'ملخص اليوم (الغياب والحالات والأوراق المسلّمة)', kw: 'ملخص اليوم غياب حالات غش تسليم', run: () => lfSumOpen() },
  { ic: '📁', t: 'ملف اطلاع المشرف', kw: 'ملف اطلاع المشرف', run: () => { if (typeof SUP_OPEN !== 'undefined') { SUP_OPEN = true; go('forms'); } } },
  { ic: '🗄', t: 'خزانة الشواهد', kw: 'خزانه الشواهد ملفات المكلفين انجاز', run: () => { try { localStorage.setItem('pf-stage', 'ev'); } catch (e) { } go('port'); setTimeout(() => { try { portGoCard('kz'); } catch (e) { } }, 150); } },
  { ic: '◐', t: 'تبديل المظهر (فاتح / ليلي)', kw: 'ليلي داكن مظهر ثيم فاتح', run: () => { const b = document.getElementById('themeBtn'); if (b) b.click(); } }
];
if (typeof palItems === 'function') { const _pi = palItems; palItems = function (q) { const base = _pi.apply(this, arguments), nq = normName(q || ''), out = [];
  const m = toWestern(String(q || '')).match(/^\s*(?:لجن[ةه])?\s*(\d{1,3})\s*$/); if (m) { const c = S.com.find(x => String(x.no) === m[1]); if (c) out.push({ ic: '🚪', t: `لجنة ${c.no}`, s: `${comSum(c)} طالباً · ${esc(comPlace(c) || 'بلا مقر')} — المس للتفاصيل والطباعة`, run: () => lfComInfo(c.no) }); }
  LF_CMD.forEach(x => { if (!nq || normName(x.t + ' ' + x.kw).includes(nq)) out.push({ ic: x.ic, t: x.t, s: 'أمر سريع', run: x.run }); });
  if (nq.length >= 2) allTeachers().filter(n => normName(n).includes(nq)).slice(0, 3).forEach(n => { const k = normName(n), L = []; sessions().forEach(se => S.com.forEach(c => { if (obsList(`${se.key}_${c.no}`).some(x => normName(x || '') === k)) L.push(1); })); if (L.length) out.push({ ic: '👁', t: `ملاحظة ${name3(n) || n}`, s: `${L.length} ${L.length > 2 && L.length < 11 ? 'فترات' : 'فترة'} ملاحظة — المس لعرضها`, run: () => lfTchInfo(n) }); });
  return (nq ? out.concat(base) : base.concat(out.slice(0, 4))).slice(0, 16); }; }
function lfComInfo(no) { const c = S.com.find(x => String(x.no) === String(no)); if (!c) return; const SE = sessions();
  lfModal(`<h2>🚪 لجنة ${c.no}</h2><p class="lfsub">📍 ${esc(comPlace(c) || 'بلا مقر')} · <b>${comSum(c)}</b> طالباً — ${G.filter(g => +c.c[g]).map(g => `${GSHORT[g]} ${c.c[g]}`).join('، ') || '—'}</p>
    ${SE.length ? `<div class="tw"><table class="et dense"><tr><th>اليوم والفترة</th><th>الملاحظون</th></tr>${SE.map(se => `<tr><td>${dayName(se.day)} ف${esc(String(se.per.n || se.pi + 1))}</td><td>${obsList(`${se.key}_${c.no}`).filter(Boolean).map(n => esc(name3(n) || n)).join('، ') || '<span class="warnt">لا يوجد</span>'}</td></tr>`).join('')}</table></div>` : ''}
    <div class="acts wrap"><button type="button" class="btn sm pri" data-lfp="sticker" data-c="${c.no}">🗺 الكروكي</button><button type="button" class="btn sm" data-lfp="comSchedule" data-c="${c.no}">🚪 جدول باب اللجنة</button>${S.distributed ? `<button type="button" class="btn sm" data-lfp="callSheet" data-c="${c.no}">📋 كشف المناداة</button>` : ''}<button type="button" class="btn sm" data-lfp="qFile" data-c="${c.no}">📄 ملف الأسئلة</button></div>`, 'lfwide'); }
function lfTchInfo(n) { const k = normName(n), R = []; sessions().forEach(se => { S.com.forEach(c => { if (obsList(`${se.key}_${c.no}`).some(x => normName(x || '') === k)) R.push([se, 'لجنة ' + c.no + ' — ' + (comPlace(c) || '')]); }); if (obsList(`${se.key}_R`).some(x => normName(x || '') === k)) R.push([se, 'احتياط']); });
  lfModal(`<h2>👁 ملاحظة ${esc(name3(n) || n)}</h2>${R.length ? `<div class="tw"><table class="et dense"><tr><th>اليوم</th><th>الفترة</th><th>المكان</th></tr>${R.map(([se, w]) => `<tr><td>${dayName(se.day)} ${dateShort(se.day)}</td><td>${esc(String(se.per.n || se.pi + 1))}</td><td>${esc(w)}</td></tr>`).join('')}</table></div>` : '<p class="lfsub">لا ملاحظة مسندة له.</p>'}<div class="acts"><button type="button" class="btn sm" data-lfgo="staff">فتح توزيع الملاحظين ←</button></div>`); }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-lfp]'); if (!b) return; const id = b.dataset.lfp, f = FORMS.find(x => x.id === id); if (!f) return toast('النموذج غير متاح', true); const c = +b.dataset.c, G = groupsOf(id, { from: c, to: c }); if (!G.length) return toast('لا صفحات لهذا النموذج', true); lfModalX(); openPreview(G, fname(f.t + ' - لجنة ' + c)); });

/* ---------- ٦) ملخص اليوم ---------- */
function lfSum(sk) { const d = D(); d.sum = d.sum || {}; const o = d.sum[sk] = d.sum[sk] || {}; o.abs = o.abs || {}; o.cases = Array.isArray(o.cases) ? o.cases : []; o.dl = o.dl || {}; return o; }
const LF_CASES = ['غش', 'محاولة غش', 'مخالفة سلوكية', 'حالة صحية', 'تأخر عن الاختبار', 'أخرى'];
function lfSumCard(di) { const d = S.days[di]; if (!d || !S.com.length) return '';
  return `<section class="card lfsc"><div class="lfh"><h2>📝 ملخص اليوم</h2><small>سجّل أثناء اليوم: الغياب، والحالات، وتسليم أوراق الإجابة — ثم اطبع صفحة واحدة أو أرسلها للمشرف</small></div>
    ${d.p.map((p, pi) => { const sk = `${di}_${pi}`, o = lfSum(sk), dl = Object.keys(o.dl).length, att = (typeof attOf === 'function' ? attOf(sk) : {}); let tot = 0, here = 0; S.com.forEach(c => obsList(`${sk}_${c.no}`).forEach((nm, i) => { if (!nm) return; tot++; const a = att[`${c.no}_${i}`]; if (a && a.n === nm) here++; }));
      return `<div class="lfsp"><div class="lfsph"><b>الفترة ${esc(String(p.n || pi + 1))}</b><span>${G.filter(g => (p.s[g] || '').trim()).map(g => `<i class="tsub" style="--gc:${GCOL[g]}"><small>${GSHORT[g]}</small>${esc(p.s[g])}</i>`).join('')}</span></div>
        <div class="lfsg"><div><small>🚫 الغائبون</small><div class="lfabs">${G.filter(g => (p.s[g] || '').trim()).map(g => `<label>${GSHORT[g]} <input class="in sm" type="number" min="0" data-lfs="abs" data-sk="${sk}" data-g="${g}" value="${o.abs[g] || ''}" placeholder="0"></label>`).join('')}</div><textarea class="in" rows="1" data-lfs="absN" data-sk="${sk}" placeholder="أسماء الغائبين (اختياري)">${esc(o.absN || '')}</textarea></div>
          <div><small>⚠ الحالات (${o.cases.length})</small>${o.cases.map((x, i) => `<div class="lfcase"><b>${esc(x.t)}</b> — لجنة ${esc(x.c || '—')}${x.d ? ': ' + esc(x.d) : ''} <button type="button" class="mpx" data-lfs="cdel" data-sk="${sk}" data-i="${i}">✕</button></div>`).join('')}
            <div class="lfcadd"><select class="in sm" id="lfCt_${sk}">${LF_CASES.map(t => `<option>${t}</option>`).join('')}</select><input class="in sm" id="lfCc_${sk}" placeholder="اللجنة" style="width:5em"><input class="in sm" id="lfCd_${sk}" placeholder="وصف مختصر"><button type="button" class="btn sm" data-lfs="cadd" data-sk="${sk}">＋</button></div></div>
          <div><small>📦 تسليم أوراق الإجابة للكنترول (${dl}/${comsFor(p).length})</small><div class="lfdl">${comsFor(p, comsOrdered()).map(c => `<button type="button" class="lfdc${o.dl[c.no] ? ' on' : ''}" data-lfs="dl" data-sk="${sk}" data-c="${c.no}" title="${o.dl[c.no] ? 'سُلّمت ' + esc(o.dl[c.no]) : 'لم تُسلّم'}">${c.no}</button>`).join('')}<button type="button" class="btn sm ghost" data-lfs="dlAll" data-sk="${sk}">✓ الكل</button></div></div></div>
        <p class="lfsub">👁 حضور الملاحظين (من لوحة اليوم): <b>${here}/${tot}</b></p></div>`; }).join('')}
    <div class="acts wrap"><button type="button" class="btn pri" data-lfs="print" data-di="${di}">🖨 طباعة ملخص اليوم</button><button type="button" class="btn" data-lfs="pdf" data-di="${di}">⬇ PDF</button><button type="button" class="btn" data-lfs="share" data-di="${di}">📤 إرسال نصاً</button></div></section>`; }
function lfSumPage(di) { const d = S.days[di]; const blocks = d.p.map((p, pi) => { const sk = `${di}_${pi}`, o = lfSum(sk), att = typeof attOf === 'function' ? attOf(sk) : {}; let tot = 0, here = 0; const absent = []; S.com.forEach(c => obsList(`${sk}_${c.no}`).forEach((nm, i) => { if (!nm) return; tot++; const a = att[`${c.no}_${i}`]; if (a && a.n === nm) here++; }));
    const gs = G.filter(g => (p.s[g] || '').trim()), absT = gs.reduce((a, g) => a + (+o.abs[g] || 0), 0), dlN = Object.keys(o.dl).length, nd = S.com.filter(c => !o.dl[c.no]).map(c => c.no);
    return `<p style="font-weight:800;font-size:12pt;margin:3mm 0 1.5mm;color:#0f3b47">الفترة ${esc(String(p.n || pi + 1))} — ${gs.map(g => GSHORT[g] + ': ' + esc(p.s[g])).join(' · ')}</p>` + T([[H('الصف'), ...gs.map(g => H(GSHORT[g])), H('المجموع')], [L('الغائبون'), ...gs.map(g => ({ v: String(+o.abs[g] || 0) })), { v: '<b>' + absT + '</b>' }]], { cls: 'dense' })
      + (o.absN ? `<p style="font-size:10pt;margin:1mm 0"><b>أسماء الغائبين:</b> ${esc(o.absN)}</p>` : '')
      + T([[H('البيان', { w: '30%' }), H('النتيجة')], [L('تسليم أوراق الإجابة'), { v: `${dlN} من ${S.com.length} لجنة${nd.length && nd.length < S.com.length ? ' — لم تُسلّم: ' + nd.join('، ') : ''}`, al: 'right' }], [L('حضور الملاحظين'), { v: `${here} من ${tot}`, al: 'right' }], [L('الحالات'), { v: o.cases.length ? o.cases.map(x => `${esc(x.t)} (لجنة ${esc(x.c || '—')})${x.d ? ': ' + esc(x.d) : ''}`).join('<br>') : 'لا توجد', al: 'right' }]], { cls: 'dense' }); }).join('');
  return [{ land: false, t: 'ملخص يوم الاختبار', pages: [title('ملخص يوم الاختبار', `${dayName(d)} ${dateTxt(d, ' — ')}`) + blocks + `<div style="display:flex;justify-content:space-between;margin-top:8mm;font-size:11pt"><span>وكيل الشؤون التعليمية: ................</span><span>مدير المدرسة: ${esc(S.s.principal || '')}</span></div>`] }]; }
function lfSumText(di) { const d = S.days[di]; return [`📝 ملخص يوم الاختبار — ${dayName(d)} ${dateShort(d)}`, esc(S.s.school || ''), ...d.p.flatMap((p, pi) => { const sk = `${di}_${pi}`, o = lfSum(sk), gs = G.filter(g => (p.s[g] || '').trim()); return ['', `▪️ الفترة ${p.n || pi + 1}: ${gs.map(g => GSHORT[g] + ' ' + p.s[g]).join('، ')}`, `🚫 الغياب: ${gs.map(g => `${GSHORT[g]} ${+o.abs[g] || 0}`).join('، ')}`, `📦 أوراق الإجابة: ${Object.keys(o.dl).length}/${S.com.length} لجنة`, `⚠️ الحالات: ${o.cases.length ? o.cases.map(x => `${x.t} (لجنة ${x.c || '—'})`).join('، ') : 'لا توجد'}`]; })].join('\n').replace(/&[a-z#0-9]+;/g, ''); }
function lfSumOpen() { if (!S.days.length) return toast('أدخل جدول الاختبارات أولاً', true); go('today'); setTimeout(() => { const e = document.querySelector('.lfsc'); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150); }
document.addEventListener('click', async e => { const b = e.target.closest && e.target.closest('[data-lfs]'); if (!b || b.tagName === 'INPUT' || b.tagName === 'TEXTAREA') return; const a = b.dataset.lfs, sk = b.dataset.sk, y = scrollY, re = () => { save(); render(); scrollTo(0, y); };
  if (a === 'dl') { const o = lfSum(sk), c = b.dataset.c; if (o.dl[c]) delete o.dl[c]; else o.dl[c] = lfTime(Date.now()); return re(); }
  if (a === 'dlAll') { const o = lfSum(sk), all = S.com.every(c => o.dl[c.no]); S.com.forEach(c => { if (all) delete o.dl[c.no]; else if (!o.dl[c.no]) o.dl[c.no] = lfTime(Date.now()); }); return re(); }
  if (a === 'cadd') { const t = (document.getElementById('lfCt_' + sk) || {}).value, c = ((document.getElementById('lfCc_' + sk) || {}).value || '').trim(), d = ((document.getElementById('lfCd_' + sk) || {}).value || '').trim(); lfSum(sk).cases.push({ t, c: toWestern(c), d, at: Date.now() }); toast('سُجّلت الحالة'); return re(); }
  if (a === 'cdel') { lfSum(sk).cases.splice(+b.dataset.i, 1); return re(); }
  if (a === 'print' || a === 'pdf') { const di = +b.dataset.di, G2 = lfSumPage(di), nm = fname('ملخص يوم ' + dayName(S.days[di])); return a === 'pdf' ? downloadPdf(G2, nm) : openPreview(G2, nm); }
  if (a === 'share') { const t = lfSumText(+b.dataset.di); if (navigator.share) { try { await navigator.share({ text: t }); return; } catch (x) { } } window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank'); } });
document.addEventListener('change', e => { const el = e.target; if (!el.dataset || !el.dataset.lfs) return; const o = lfSum(el.dataset.sk); if (el.dataset.lfs === 'abs') { const v = Math.max(0, +toWestern(el.value) || 0); if (v) o.abs[el.dataset.g] = v; else delete o.abs[el.dataset.g]; } if (el.dataset.lfs === 'absN') o.absN = el.value.trim(); save(); });

/* ---------- الربط بالصفحات والرأس ---------- */
const lfTopBtns = () => `<div class="lftop">${typeof kzMini === 'function' ? kzMini() : ''}<button type="button" class="btn sm" data-lf2="ready">🩺 فحص الجاهزية</button><button type="button" class="btn sm" data-lf2="hist">🕘 سجل التغييرات</button></div>`;
if (typeof vHome === 'function') { const _vh = vHome; vHome = function () { return lfTopBtns() + lfPrintCard() + _vh.apply(this, arguments); }; }
if (typeof vDash === 'function') { const _vd = vDash; vDash = function () { return lfTopBtns() + lfPrintCard() + _vd.apply(this, arguments); }; }
if (typeof vToday === 'function') { const _vt = vToday; vToday = function () { const h = _vt.apply(this, arguments); if (TODAY_DI == null || !S.days[TODAY_DI]) return h; return lfPrintCard() + h + lfSumCard(TODAY_DI); }; }
if (typeof render === 'function') { const _rl = render; render = function () { const r = _rl.apply(this, arguments); try { const m = document.getElementById('main') || document.querySelector('main');
  if (m && LF.tab !== TAB && !LF_RM) { m.classList.remove('lf-in'); void m.offsetWidth; m.classList.add('lf-in'); setTimeout(() => m.classList.remove('lf-in'), 900); } LF.tab = TAB;
  lfCount(); if (document.getElementById('lfPC')) setTimeout(lfPaint, 30); } catch (e) { } return r; }; }
/* ثيم المدرسة: صنف على الجذر للتمييز بنظرة */
try { document.documentElement.dataset.prof = (typeof IS_ADULT !== 'undefined' && IS_ADULT) ? 'adult' : 'main'; } catch (e) { }
