/* =====================================================================
   حزمة دعم الملف أمام المقيّم:
   ١) التحليل الرباعي (سوات) — اختياري في الملف، بنسختين: داخلية كاملة، وتطويرية للملف
   ٢) فهرس المقيّم السريع (مؤشر ← صفحة ← باركود الشاهد)
   ٣) فحص الاتساق قبل الطباعة   ٤) النسخة المختصرة للمقيّم
   ٥) الخط الزمني للعام            ٦) مقترح المقابلات (مع بنك الأسئلة)
   كل ما يُعرض مبني على بيانات المنصة الفعلية — بلا أرقام مخترعة.
   ===================================================================== */
const pf17N = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? `${n} ${few}` : `${n} ${many}`;

/* ---------------- ١) التحليل الرباعي ---------------- */
const SW_Q = [['s', 'نقاط القوة', 'نقاط القوة', '💪', '#16a34a'], ['w', 'نقاط الضعف', 'مجالات التحسين ذات الأولوية', '🎯', '#0ea5e9'], ['o', 'الفرص', 'الفرص', '🌱', '#7c3aed'], ['t', 'التهديدات', 'التحديات وآليات التعامل معها', '🛡️', '#ea580c']];
const SW_OPP = ['مستهدفات رؤية المملكة 2030 وبرنامج تنمية القدرات البشرية', 'الشراكة مع الأسرة والمجتمع المحلي (مجالس الآباء والجهات الداعمة)', 'المنصات التعليمية الرقمية (مدرستي، عين، منصة الاختبارات)', 'المسابقات والبرامج الوطنية (موهبة، الأولمبياد، نافس)', 'برامج التطوير المهني ومجتمعات التعلم المهنية', 'التطوع والشراكات مع الجامعات والقطاع الخاص'];
const SW_THR = ['ارتفاع كثافة الطلاب في بعض الفصول', 'تفاوت المستوى التحصيلي بين الطلاب', 'محدودية بعض المرافق والتجهيزات', 'تأثير الغياب والتأخر على التحصيل', 'كثافة المهام الإدارية على المعلمين', 'سرعة التحولات التقنية ومتطلبات التحول الرقمي'];
function swCfg() { const P = PO(); P.swot = P.swot || { ov: {}, add: { s: [], w: [], o: [], t: [] } }; ['s', 'w', 'o', 't'].forEach(k => { P.swot.add[k] = P.swot.add[k] || []; }); return P.swot; }
/* البنود الآلية — من بيانات المنصة فقط */
function swAuto() {
  const out = { s: [], w: [], o: [], t: [] }; let S0 = null, X = null; try { S0 = pfSim(); X = S0.X; } catch (e) { }
  if (S0) {
    /* القوة: المجالات الأعلى توثيقاً والمؤشرات المكتملة */
    S0.D.slice().sort((a, b) => b.est - a.est).forEach(z => { const ex = z.L.filter(x => x.doc >= 90).length; if (z.L.length && ex / z.L.length >= .6) out.s.push({ k: 'sd_' + z.D.k, t: `تميّز مجال «${z.D.d}» بتوثيق ${ex} من ${z.L.length} مؤشراته بمستوى التميز` }); });
    S0.L.filter(x => x.doc >= 90 && x.E.length >= 3).sort((a, b) => b.E.length - a.E.length).slice(0, 3).forEach(x => out.s.push({ k: 'si_' + x.id, t: `توثيق متميز لمؤشر «${x.t}» بـ${x.E.length} ${x.E.length <= 10 ? 'شواهد' : 'شاهداً'}` }));
  }
  try { const R = pfIniRank().filter(r => r.show).slice(0, 2); R.forEach(r => out.s.push({ k: 'sn_' + r.o.x.id, t: `مبادرة نوعية مقاسة الأثر: «${r.o.p.t}»${r.st.K.has && r.st.K.good && r.st.K.pct != null ? ` (${r.st.K.dir < 0 ? 'انخفاض' : 'تحسّن'} ${r.st.K.pct}%)` : ''}` })); } catch (e) { }
  try { ['t', 'q'].forEach(k => { const o = portOutStats(k); if (o && o.v.length > 1 && o.last > o.prev) out.s.push({ k: 'so_' + k, t: `تحسّن متوسط ${k === 't' ? 'الاختبار التحصيلي' : 'اختبار القدرات'} من ${o.prev} إلى ${o.last}` }); }); } catch (e) { }
  /* التحسين: من الخطة التحسينية — لكل بند معالجته وتقدمه */
  try { pfGapPlan().filter(t => !t.done).slice(0, 6).forEach(t => { const x = t.x; let fix = '', pr = Math.max(0, Math.min(100, Math.round(x.doc || 0)));
    try { const ini = pfIniAll().find(o => o.x.ind === x.id); if (ini) { const st = pfIniStage(ini); fix = `مبادرة «${ini.p.t}» (${st.s[1]})`; pr = Math.max(pr, Math.round(st.i / 4 * 100)); } } catch (e) { }
    if (!fix) { const p0 = (x.PR || [])[0]; fix = p0 ? `برنامج «${p0.p.t}» — متابعة: ${t.g.who || 'لجنة التميز'}` : `خطة معالجة — المسؤول: ${t.g.who || 'لجنة التميز'}، الموعد: ${pfHij(t.g.due)}`; }
    out.w.push({ k: 'wg_' + x.id, t: `تعزيز مؤشر «${x.t}»`, fix, pr, auto: 1 }); }); } catch (e) { }
  /* الفرص: الشراكات الفعلية من المبادرات + فرص عامة تختارها */
  try { const parts = [...new Set(pfIniAll().flatMap(o => String(o.x.part || '').split(/[،,;؛\n]| و /).map(z => z.trim()).filter(z => z.length > 2)))].slice(0, 3); if (parts.length) out.o.push({ k: 'op_part', t: `شراكات قائمة قابلة للتوسع: ${parts.join('، ')}` }); } catch (e) { }
  SW_OPP.forEach((t, i) => out.o.push({ k: 'og_' + i, t, sug: 1 }));
  SW_THR.forEach((t, i) => out.t.push({ k: 'tg_' + i, t, sug: 1, fix: '' }));
  return out;
}
/* البنود النهائية: الآلي (مع تعديلاتك وإخفائك) + ما أضفته — المقترحات العامة مطفأة حتى تفعّلها */
function swItems() {
  const C = swCfg(), A = swAuto(), R = {};
  ['s', 'w', 'o', 't'].forEach(q => { R[q] = A[q].map(it => { const o = C.ov[it.k] || {}; return Object.assign({}, it, { on: o.on != null ? !!o.on : !it.sug, t: o.t || it.t, fix: o.fix != null ? o.fix : it.fix || '', pr: o.pr != null && o.pr !== '' ? +o.pr : it.pr }); })
    .concat(C.add[q].map((it, i) => Object.assign({ k: 'u' + q + i, u: 1, on: it.on !== false, pr: it.pr }, it))); });
  return R;
}
/* جاهزية إدراجه في الملف: كل مجال تحسين وتحدٍّ مفعّل له معالجة، ومتوسط التقدم 60% فأكثر */
function swReady() {
  const R = swItems(), W = R.w.filter(x => x.on), Tt = R.t.filter(x => x.on), noFix = [...W, ...Tt].filter(x => !(x.fix || '').trim()), avg = W.length ? Math.round(W.reduce((a, x) => a + (+x.pr || 0), 0) / W.length) : 100;
  const S = R.s.filter(x => x.on).length; const ok = !noFix.length && avg >= 60 && S >= 3;
  const why = []; if (S < 3) why.push('نقاط القوة أقل من 3'); if (noFix.length) why.push(pf17N(noFix.length, 'بند واحد بلا معالجة', 'بندان بلا معالجة', 'بنود بلا معالجة', 'بنداً بلا معالجة')); if (avg < 60) why.push(`متوسط تقدم مجالات التحسين ${avg}% (أقل من 60%)`);
  return { ok, avg, noFix: noFix.length, why };
}
function portSwotCard() {
  const R = swItems(), Rd = swReady(), on = portSecOn('swot');
  const q = ([k, nIn, nOut, ic, c]) => `<div class="sw-q" style="--c:${c}"><h4>${ic} ${nIn} <small>(في الملف: ${nOut})</small></h4>${R[k].map((it, i) => `<div class="sw-i${it.on ? '' : ' off'}">
      <label class="sw-ck"><input type="checkbox" data-sw="on" data-q="${k}" data-k="${it.k}" ${it.on ? 'checked' : ''}></label>
      <div class="sw-b"><input class="in" data-sw="t" data-q="${k}" data-k="${it.k}" value="${esc(it.t)}">${k === 'w' || k === 't' ? `<input class="in sw-fix" data-sw="fix" data-q="${k}" data-k="${it.k}" value="${esc(it.fix || '')}" placeholder="${k === 'w' ? 'المعالجة: البرنامج أو المبادرة أو الإجراء' : 'آلية التعامل مع التحدي'}">` : ''}${k === 'w' ? `<div class="sw-pr"><i><u style="width:${+it.pr || 0}%"></u></i><input class="in" type="number" min="0" max="100" data-sw="pr" data-q="${k}" data-k="${it.k}" value="${it.pr != null ? +it.pr : ''}" title="نسبة التقدم">%</div>` : ''}</div>
      ${it.u ? `<button type="button" class="x" data-sw="del" data-q="${k}" data-i="${it.k.slice(2)}" title="حذف">×</button>` : it.sug ? '<span class="sw-sg" title="مقترح عام — فعّله إن انطبق على مدرستك">مقترح</span>' : '<span class="sw-sg a" title="مستخرج آلياً من بيانات المنصة">آلي</span>'}</div>`).join('')}
    <button type="button" class="btn sm ghost" data-sw="add" data-q="${k}">＋ إضافة</button></div>`;
  return `<div class="sw-top"><div class="sw-st ${Rd.ok ? 'ok' : 'wt'}">${Rd.ok ? '✅ جاهز للإدراج في الملف: كل مجالات التحسين مربوطة بمعالجة، ومتوسط تقدمها ' + Rd.avg + '%' : '⏳ يُنصح بالانتظار قبل إدراجه: ' + Rd.why.join('، ')}</div>
    <label class="sw-tg"><input type="checkbox" data-sw="sec" ${on ? 'checked' : ''}> إدراج التحليل في ملف الإنجاز <small>(مطفأ افتراضياً)</small></label>
    <div class="acts wrap"><button type="button" class="btn sm pri" data-sw="pv">👁 معاينة صفحة الملف</button><button type="button" class="btn sm" data-sw="int" data-o="pdf">🔒 النسخة الداخلية الكاملة PDF</button><button type="button" class="btn sm" data-sw="int" data-o="word">📝 Word</button></div></div>
    <p class="hint">النسخة الداخلية لفريق التميز بالصراحة الكاملة. نسخة الملف بصياغة تطويرية: «الضعف» ← مجالات تحسين مربوطة بمعالجتها وتقدمها، و«التهديدات» ← تحديات بآليات التعامل — ولا يظهر فيها بند بلا معالجة.</p>
    <div class="sw-g">${SW_Q.map(q).join('')}</div>`;
}
/* صفحة الملف (التطويرية) */
function portSwotSlides() {
  const R = swItems(), S = R.s.filter(x => x.on).slice(0, 5), W = R.w.filter(x => x.on && (x.fix || '').trim()).slice(0, 5), O = R.o.filter(x => x.on).slice(0, 5), Tt = R.t.filter(x => x.on && (x.fix || '').trim()).slice(0, 5);
  if (S.length + W.length + O.length + Tt.length < 4) return [];
  const box = (q, L, body) => L.length ? `<div class="psw-q" style="--c:${q[4]}"><h3>${q[3]} ${q[2]}</h3>${L.map(body).join('')}</div>` : '';
  const nq = [S, W, O, Tt].filter(L => L.length).length;
  return [`<h2 class="ps-h">التحليل الرباعي للبيئة المدرسية</h2><p class="ps-sub">تشخيص منهجي بُنيت عليه الخطة التحسينية — كل مجال تحسين مربوط بمعالجته ومستوى تقدمه</p><div class="psw n${nq}">
    ${box(SW_Q[0], S, x => `<p>✓ ${esc(x.t)}</p>`)}${box(SW_Q[1], W, x => `<div class="psw-w"><b>${esc(x.t)}</b><small>⬅ ${esc(x.fix)}</small>${x.pr != null && x.pr !== '' ? `<i><u style="width:${+x.pr}%"></u><em>${+x.pr}%</em></i>` : ''}</div>`)}
    ${box(SW_Q[2], O, x => `<p>✦ ${esc(x.t)}</p>`)}${box(SW_Q[3], Tt, x => `<div class="psw-w"><b>${esc(x.t)}</b><small>⬅ ${esc(x.fix)}</small></div>`)}</div>`];
}
/* النسخة الداخلية الكاملة */
function portSwotInternal() {
  const R = swItems(), rows = []; SW_Q.forEach(([k, nIn, , ic]) => { const L = R[k].filter(x => x.on); rows.push([{ v: `<b>${ic} ${nIn}</b> (${L.length})`, cs: 4, bg: '#eef2ff', al: 'right' }]);
    (L.length ? L : [{ t: '—' }]).forEach((x, i) => rows.push([i + 1, { v: esc(x.t), al: 'right' }, { v: esc(x.fix || ''), al: 'right' }, k === 'w' && x.pr != null && x.pr !== '' ? +x.pr + '%' : ''])); });
  const Rd = swReady();
  return [{ land: false, pages: [title('التحليل الرباعي (SWOT) — نسخة داخلية لفريق التميز', esc(S.s.school || '') + ' — سرّي للاستخدام الداخلي') + T([[H('م', { w: '5%' }), H('البند'), H('المعالجة / آلية التعامل', { w: '36%' }), H('التقدم', { w: '9%' })], ...rows]) + sp(8) + `<p class="txt"><b>حالة الإدراج في الملف:</b> ${Rd.ok ? 'جاهز' : 'يُنصح بالانتظار — ' + esc(Rd.why.join('، '))}</p>` + sp(10) + sigs([['منسق التميز', ''], ['مدير المدرسة', S.s.principal || '']])] }];
}
document.addEventListener('change', e => { const el = e.target; if (!el.dataset || !el.dataset.sw || TAB !== 'port') return; const a = el.dataset.sw, C = swCfg(), k = el.dataset.k, q = el.dataset.q, y = scrollY;
  if (a === 'sec') { PO().sec.swot = el.checked ? 1 : 0; save(); render(); scrollTo(0, y); toast(el.checked ? '✅ سيظهر التحليل في الملف' : 'أُخفي التحليل من الملف'); return; }
  const isU = /^u/.test(k || ''), ui = isU ? +k.slice(2) : -1, set = (f, v) => { if (isU) { if (C.add[q][ui]) C.add[q][ui][f] = v; } else { C.ov[k] = C.ov[k] || {}; C.ov[k][f] = v; } };
  if (a === 'on') set('on', el.checked ? 1 : 0); else if (a === 't') set('t', el.value.trim()); else if (a === 'fix') set('fix', el.value.trim()); else if (a === 'pr') set('pr', el.value === '' ? '' : Math.max(0, Math.min(100, +el.value || 0)));
  save(); if (a === 'on' || a === 'pr' || a === 'fix') { render(); scrollTo(0, y); } });
document.addEventListener('click', e => { const b = e.target.closest('button[data-sw]'); if (!b || TAB !== 'port') return; const a = b.dataset.sw, C = swCfg(), q = b.dataset.q, y = scrollY;
  if (a === 'add') { C.add[q].push({ t: '', fix: '', on: true }); save(); render(); scrollTo(0, y); setTimeout(() => { const L = document.querySelectorAll(`[data-sw="t"][data-q="${q}"]`); if (L.length) L[L.length - 1].focus(); }, 60); return; }
  if (a === 'del') { C.add[q].splice(+b.dataset.i, 1); save(); render(); scrollTo(0, y); return; }
  if (a === 'pv') { const L = portSwotSlides(); if (!L.length) return toast('أضف 4 بنود على الأقل (بمعالجة لمجالات التحسين والتحديات)', true); return openPreview([{ land: true, pages: L.map(h => PFX('التحليل الرباعي', h, 'ps-swot')) }], fname('التحليل الرباعي')); }
  if (a === 'int') { const G = portSwotInternal(); return pfOut(G, fname('التحليل الرباعي - داخلي'), b.dataset.o); } });

/* ---------------- ٢) فهرس المقيّم السريع ---------------- */
function portEidxSlides() {
  let X; try { X = pfStd(); } catch (e) { return []; } const P = PO(), I = pfIntel(), rows = [];
  X.byD.forEach(z => { const L = z.L.filter(x => x.E.length || (x.PR || []).length); if (!L.length) return; rows.push({ h: z.D });
    L.forEach(x => { const cnt = {}; x.E.forEach(f => { cnt[f.dom] = (cnt[f.dom] || 0) + 1; }); (x.PR || []).forEach(o => { cnt[o.d.id] = (cnt[o.d.id] || 0) + .5; });
      const did = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0], d = P.doms.find(q => q.id === did);
      const best = x.E.filter(f => f.up).sort((a, b) => ((I.S[b.id] || {}).s || 0) - ((I.S[a.id] || {}).s || 0))[0];
      rows.push({ x, d, best }); }); });
  if (!rows.some(r => r.x)) return [];
  const per = 15, pages = []; let cur = [];
  const qr = f => f && PO().qrEv !== 0 ? portQR(PF_ORIGIN() + '/api/sync?pf=' + f.id, 46, '#0f172a') : '';
  rows.forEach(r => { if (cur.filter(z => z.x).length >= per && r.x) { pages.push(cur); cur = cur.length && !cur[cur.length - 1].x ? [cur.pop()] : []; } cur.push(r); }); if (cur.length) pages.push(cur);
  return pages.map((pg, i) => `<h2 class="ps-h">فهرس المقيّم السريع${i ? ' <small>(تابع)</small>' : ''}</h2>${i ? '' : '<p class="ps-sub">كل مؤشر ← الصفحة التي تعرض برامجه وشواهده ← باركود يفتح أقوى شاهد له مباشرة</p>'}
    <div class="pex">${pg.map(r => r.h ? `<div class="pex-h" style="--c:${r.h.c}">${r.h.ic} ${esc(r.h.d)}</div>` : `<div class="pex-r" style="--c:${(r.d || {}).c || '#64748b'}"><b>${esc(r.x.t)}</b><span>${esc((r.x.PR || []).slice(0, 2).map(o => pfStdCut(o.p.t, 30)).join(' · ') || (r.d ? r.d.t : ''))}</span><em>📎 ${r.x.E.length}</em><strong>${r.d ? `ص §PG:${esc(r.d.t)}§` : '—'}</strong><i>${qr(r.best)}</i></div>`).join('')}</div>`);
}

/* ---------------- ٣) فحص الاتساق ---------------- */
function pfConsist() {
  const P = PO(), L = [], add = (lv, t, fix) => L.push({ lv, t, fix }), C = portCounts(), tot = portSum(C.c);
  try { const ex = S.students.filter(x => !x.ex).length, all = S.students.length; if (tot && all && tot !== ex && tot !== all) add(2, `أعداد الطلاب في الملف (${tot}) تختلف عن بيانات الاختبارات (${ex} بعد الاستبعاد، ${all} إجمالاً)`, { a: 'cnt', l: 'اعتماد أعداد الاختبارات' }); } catch (e) { }
  try { const nt = (S.teachers || []).length; if (C.t && nt && Math.abs(C.t - nt) > Math.max(2, nt * .1)) add(1, `عدد المعلمين في الملف (${C.t}) يختلف كثيراً عن قائمة المعلمين (${nt})`, null); } catch (e) { }
  try { const st = pfAcadStart(), now = Date.now() + 864e5, out = P.files.filter(f => portDoms().some(d => d.id === f.dom) && f.dt && (f.dt < st - 864e5 * 30 || f.dt > now)); if (out.length) add(1, `${pf17N(out.length, 'شاهد واحد تاريخه', 'شاهدان تاريخهما', 'شواهد تواريخها', 'شاهداً تواريخها')} خارج العام الدراسي الحالي: ${out.slice(0, 3).map(f => esc(String(f.name).replace(/\.[^.]+$/, ''))).join('، ')}`, { a: 'go', k: 'files', l: 'عرض الشواهد' }); } catch (e) { }
  try { const G = new Map(), put = n => { n = String(n || '').trim(); if (!n || !isPersonName(n)) return; const k = nmKey(n) || normName(n); if (!G.has(k)) G.set(k, new Set()); G.get(k).add(n); };
    (P.team || []).forEach(x => put(x.n)); (P.admin || []).forEach(x => put(x.n)); P.doms.forEach(d => d.pr.forEach(p => put(p && p.who))); put(S.s.principal);
    const M = [...G.entries()].filter(([, s]) => new Set([...s].map(x => normName(x))).size > 1 && new Set([...s].filter(x => normName(x).split(' ').length >= 3).map(x => normName(name3(x)))).size <= 1); if (M.length) add(1, `${pf17N(M.length, 'اسم مكتوب', 'اسمان مكتوبان', 'أسماء مكتوبة', 'اسماً مكتوباً')} بأكثر من صيغة: ${M.slice(0, 3).map(([, s]) => [...s].join(' / ')).join('؛ ')}`, { a: 'names', l: 'توحيد إلى الاسم الثلاثي' }); } catch (e) { }
  try { const seen = new Map(), dups = []; portDoms().forEach(d => d.pr.forEach(p => { const t = normName(p && p.t || ''); if (!t) return; if (seen.has(t) && seen.get(t) !== d.id) dups.push(p.t); else seen.set(t, d.id); })); if (dups.length) add(1, `برامج مكررة في أكثر من مجال: ${[...new Set(dups)].slice(0, 3).join('، ')}`, { a: 'go', k: 'doms', l: 'مراجعة البرامج' }); } catch (e) { }
  try { if (tot) { const big = []; portDoms().forEach(d => d.pr.forEach(p => { const b = typeof pfBen === 'function' ? pfBen(p) : +p.ben || 0; if (b > tot * 1.05 && /طالب|الطلاب/.test(String(p.tgt || 'الطلاب'))) big.push(p.t); })); if (big.length) add(2, `عدد المستفيدين يتجاوز عدد طلاب المدرسة في: ${big.slice(0, 3).join('، ')}`, { a: 'go', k: 'doms', l: 'تصحيح الأعداد' }); } } catch (e) { }
  try { const yr = String(S.s.yearTxt || '').match(/1[34]\d\d/), py = String(P.year || '').match(/1[34]\d\d/); if (yr && py && yr[0] !== py[0]) add(2, `العام في الملف (${py[0]}هـ) يختلف عن العام في إعدادات المنصة (${yr[0]}هـ)`, { a: 'year', l: 'اعتماد عام المنصة' }); } catch (e) { }
  try { const pr = (P.admin || []).find(x => /مدير المدرس/.test(x.w || '')); if (pr && S.s.principal && normName(triName(pr.n)) !== normName(triName(S.s.principal))) add(2, `اسم مدير المدرسة في الملف «${pr.n}» يختلف عن الإعدادات «${S.s.principal}»`, { a: 'prin', l: 'اعتماد اسم الإعدادات' }); } catch (e) { }
  return L.sort((a, b) => b.lv - a.lv);
}
function portConsCard() {
  const L = pfConsist();
  return L.length ? `<div class="pcs">${L.map((z, i) => `<div class="pcs-r l${z.lv}"><i>${z.lv >= 2 ? '!' : '•'}</i><span>${z.t}</span>${z.fix ? `<button type="button" class="btn sm" data-cs="${z.fix.a}" data-k="${z.fix.k || ''}">${z.fix.l}</button>` : ''}</div>`).join('')}</div>` : '<p class="pf-hint">✅ الملف متسق: الأعداد والأسماء والتواريخ والعام متطابقة في كل الصفحات.</p>';
}
document.addEventListener('click', e => { const b = e.target.closest('button[data-cs]'); if (!b || TAB !== 'port') return; const a = b.dataset.cs, P = PO(), y = scrollY;
  if (a === 'go') return portGoCard(b.dataset.k);
  if (a === 'cnt') { const c = {}; G.forEach(g => { c[g] = S.students.filter(x => x.g === g && !x.ex).length; }); P.counts = c; toast('✅ اعتُمدت أعداد الطلاب من بيانات الاختبارات'); }
  if (a === 'year') { const yr = String(S.s.yearTxt || '').match(/1[34]\d\d/); if (yr) P.year = String(P.year || '').replace(/1[34]\d\d/, yr[0]) || yr[0] + 'هـ'; toast('✅ وُحّد العام'); }
  if (a === 'prin') { const pr = P.admin.find(x => /مدير المدرس/.test(x.w || '')); if (pr) pr.n = S.s.principal; toast('✅ وُحّد اسم المدير'); }
  if (a === 'names') { const G = new Map(); const all = [...(P.team || []).map(x => x.n), ...(P.admin || []).map(x => x.n), ...P.doms.flatMap(d => d.pr.map(p => p && p.who))].filter(n => n && isPersonName(n));
    all.forEach(n => { const k = nmKey(n); if (!k) return; const b = G.get(k); if (!b || normName(n).split(' ').length > normName(b).split(' ').length) G.set(k, n); });
    const fix = n => { if (!n || !isPersonName(n)) return n; const L = G.get(nmKey(n)); const longs = new Set(all.filter(x => nmKey(x) === nmKey(n) && normName(x).split(' ').length >= 3).map(x => normName(name3(x)))); return triName(L && longs.size <= 1 ? L : n); }; (P.team || []).forEach(x => { x.n = fix(x.n); }); (P.admin || []).forEach(x => { x.n = fix(x.n); }); P.doms.forEach(d => d.pr.forEach(p => { if (p && p.who) p.who = fix(p.who); })); toast('✅ وُحّدت الأسماء بالصيغة الثلاثية'); }
  save(); render(); scrollTo(0, y); });

/* ---------------- ٤) النسخة المختصرة للمقيّم ---------------- */
const PF_BRIEF_ON = ['eidx', 'intro', 'vm', 'counts', 'out', 'story', 'ini', 'swot', 'dinfo', 'intel', 'std', 'tline', 'exec', 'end', 'domains'];
let PF_BRIEF = false;
if (typeof portSecOn === 'function') { const _so = portSecOn; portSecOn = function (k) { if (k === 'swot' && PO().sec.swot == null) return false; const v = _so.apply(this, arguments); if (PF_BRIEF && v && !PF_BRIEF_ON.includes(k) && k !== 'toc' && k !== 'qr') return false; return v; }; }
function portBriefCard() {
  return `<p class="hint">نسخة مركّزة (نحو ثلث الملف الكامل) تُسلَّم أو تُعرض في بداية الزيارة: الفهرس السريع، والرؤية، والأعداد والنواتج، وقصة العام، والمبادرات، وصفحة لكل مجال، وأقوى الشواهد، والمعايير، والخط الزمني، وملخص المشرف. والنسخة الكاملة تبقى مرجعاً.</p>
    <div class="acts wrap"><button type="button" class="btn sm pri" data-br="pv">👁 معاينة المختصرة</button><button type="button" class="btn sm pri" data-br="pdf">📄 PDF المختصرة</button><button type="button" class="btn sm ghost" data-br="n">📏 كم صفحة؟</button></div>`;
}
document.addEventListener('click', async e => { const b = e.target.closest('button[data-br]'); if (!b || TAB !== 'port') return; const a = b.dataset.br;
  if (a === 'n') { PF_BRIEF = true; let n = 0, f = 0; try { n = portSlides().length; } finally { PF_BRIEF = false; } try { f = portSlides().length; } catch (er) { } return toast(`📘 المختصرة: ${n} صفحة — الكاملة: ${f} صفحة`); }
  PF_BRIEF = true; const pm = typeof PF_PDFM !== 'undefined' ? PF_PDFM : null; try { if (a === 'pdf') PF_PDFM = 'high'; await portOut(a === 'pdf' ? 'pdf' : 'pv'); } finally { PF_BRIEF = false; try { PF_PDFM = pm; } catch (er) { } } });

/* ---------------- ٥) الخط الزمني للعام ---------------- */
function pfTlineData() {
  const P = PO(), st = pfAcadStart(), now = Date.now() + 864e5, D = portDoms(), M = new Map();
  const fmt = ts => { try { return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', { month: 'long', year: 'numeric' }).format(new Date(ts)); } catch (e) { return ''; } };
  const mkey = ts => { try { const p = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month: 'numeric', year: 'numeric' }).formatToParts(new Date(ts)); const y = +p.find(x => x.type === 'year').value, m = +p.find(x => x.type === 'month').value; return y * 100 + m; } catch (e) { return 0; } };
  P.files.forEach(f => { const t = pfFT(f); if (!t || t < st || t > now || !D.some(d => d.id === f.dom)) return; const k = mkey(t); if (!k) return; if (!M.has(k)) M.set(k, { k, lab: fmt(t), F: [], P: new Map(), I: [] }); const z = M.get(k); z.F.push(f); const d = D.find(q => q.id === f.dom), p = d && f.prog >= 0 ? d.pr[f.prog] : null; if (p && (p.t || '').trim()) { const kk = d.id + '|' + f.prog; z.P.set(kk, { t: p.t, c: d.c, ini: !!p.ini, n: ((z.P.get(kk) || {}).n || 0) + 1 }); } });
  try { pfIniAll().forEach(o => { const t = o.x.at; if (!t || t < st || t > now) return; const k = mkey(t); if (M.has(k)) M.get(k).I.push(o.p.t); }); } catch (e) { }
  return [...M.values()].sort((a, b) => a.k - b.k).filter(z => z.F.length);
}
function portTlineSlides() {
  const L = pfTlineData(); if (L.length < 2) return [];
  const card = z => { const top = [...z.P.values()].sort((a, b) => (b.ini - a.ini) || b.n - a.n).slice(0, 3); return `<div class="ptl-m"><div class="ptl-dot"></div><h4>${esc(z.lab)}</h4><span class="ptl-n">${z.F.length} ${z.F.length <= 10 && z.F.length > 2 ? 'شواهد' : z.F.length === 1 ? 'شاهد' : z.F.length === 2 ? 'شاهدان' : 'شاهداً'}</span>${top.map(p => `<p style="--c:${p.c}">${p.ini ? '⭐ ' : ''}${esc(pfStdCut(p.t, 34))}</p>`).join('')}</div>`; };
  const out = []; for (let i = 0; i < L.length; i += 6) { const part = L.slice(i, i + 6); out.push(`<h2 class="ps-h">رحلة العام: إنجازاتنا شهراً بشهر${i ? ' <small>(تابع)</small>' : ''}</h2>${i ? '' : `<p class="ps-sub">عمل مستمر على امتداد العام — ${L.reduce((a, z) => a + z.F.length, 0)} شاهداً موزعة على ${L.length} ${L.length <= 10 ? 'أشهر' : 'شهراً'}</p>`}<div class="ptl n${part.length}"><div class="ptl-line"></div>${part.map(card).join('')}</div>`); }
  return out;
}

/* ---------------- ٦) مقترح المقابلات (يُلحق ببنك الأسئلة) ---------------- */
function pfInterviewRows() {
  const P = PO(), R = []; portDoms().forEach(d => { const by = new Map(); d.pr.forEach((p, pi) => { const w = (p && p.who || '').trim(); if (!w || !isPersonName(w)) return; const n = P.files.filter(f => f.dom === d.id && f.prog === pi).length, k = normName(triName(w)); const o = by.get(k) || { n: triName(w), c: 0, L: [] }; o.c += n + (p.ini ? 3 : 0); o.L.push((p.ini ? '⭐ ' : '') + p.t); by.set(k, o); });
    const top = [...by.values()].sort((a, b) => b.c - a.c).slice(0, 3); if (!top.length) return;
    const st = d.pr.filter((p, pi) => p && (p.t || '').trim() && P.files.some(f => f.dom === d.id && f.prog === pi)).slice(0, 2).map(p => p.t);
    R.push([{ v: `${d.ic} ${esc(d.t)}`, al: 'right', b: true }, { v: top.map(o => `<b>${esc(o.n)}</b><br><small>${esc(o.L.slice(0, 2).join('، '))}</small>`).join('<br>'), al: 'right' }, { v: st.length ? 'طلاب مشاركون في: ' + esc(st.join('، ')) : '—', al: 'right' }]); });
  return R;
}
if (typeof portQbReport === 'function') { const _qb = portQbReport; portQbReport = function () { const G = _qb.apply(this, arguments); try { const R = pfInterviewRows(); if (R.length) G[0].pages.push(title('مقترح المقابلات أثناء الزيارة', esc(S.s.school || '') + ' — من يُقابَل في كل مجال وفق إسهامه الموثّق') + T([[H('المجال', { w: '18%' }), H('المعلمون المقترحون (الأكثر إسهاماً موثقاً)', { w: '52%' }), H('الطلاب', { w: '30%' })], ...R], { st: 'table-layout:fixed' }) + sp(8) + '<p class="txt" style="font-size:9.5pt">الترتيب حسب عدد الشواهد الموثقة لبرامج كل معلم، والمبادرات النوعية مقدَّمة. يُفضَّل إبلاغ المرشحين مسبقاً بالمؤشرات المرتبطة ببرامجهم.</p>'); } catch (e) { } return G; }; }

/* ---------------- الربط بالمراحل والأقسام ---------------- */
{ const d = PF_STG.find(z => z.k === 'dom'); if (d && !d.cards.includes('swot')) d.cards.unshift('swot'); const o = PF_STG.find(z => z.k === 'out'); if (o) { if (!o.cards.includes('cons')) o.cards.splice(Math.max(0, o.cards.indexOf('ready') + 1), 0, 'cons'); if (!o.cards.includes('brief')) o.cards.splice(Math.max(0, o.cards.indexOf('secs') + 1), 0, 'brief'); } }
[['eidx', 'فهرس المقيّم السريع', 'toc'], ['swot', 'التحليل الرباعي (اختياري)', 'goals'], ['tline', 'الخط الزمني للعام', 'story']].forEach(([k, t, after]) => { if (!PF_SECS.some(z => z[0] === k)) { const i = PF_SECS.findIndex(z => z[0] === after); PF_SECS.splice(i < 0 ? 1 : i + 1, 0, [k, t]); } });
if (!PF_ORD.some(z => z[0] === 'eidx')) PF_ORD.unshift(['eidx', 'فهرس المقيّم السريع']);
if (!PF_ORD.some(z => z[0] === 'swot')) { const i = PF_ORD.findIndex(z => z[0] === 'goals'); PF_ORD.splice(i < 0 ? PF_ORD.length - 1 : i + 1, 0, ['swot', 'التحليل الرباعي']); }
if (!PF_ORD.some(z => z[0] === 'tline')) { const i = PF_ORD.findIndex(z => z[0] === 'story'); PF_ORD.splice(i < 0 ? PF_ORD.length - 1 : i + 1, 0, ['tline', 'الخط الزمني للعام']); }
if (typeof portCards12 === 'function') { const _c17 = portCards12; portCards12 = function (st, map, card) { _c17.apply(this, arguments);
  if (st === 'dom') map.swot = card('swot', '🧭 التحليل الرباعي (سوات)', portSwotCard(), 'يُبنى آلياً من بياناتك: القوة والتحسين والفرص والتحديات — نسخة داخلية كاملة، ونسخة تطويرية للملف تُدرج باختيارك');
  if (st === 'out') { const n = pfConsist().length; map.cons = card('cons', '🔍 فحص الاتساق قبل الطباعة' + (n ? ` <small class="pnv-n" style="background:#ea580c">${n}</small>` : ' ✅'), portConsCard(), 'الأعداد والأسماء والتواريخ والعام متطابقة في كل صفحات الملف');
    map.brief = card('brief', '📘 النسخة المختصرة للمقيّم', portBriefCard(), 'أقوى ما في الملف في صفحات قليلة — والكاملة مرجع'); } }; }
