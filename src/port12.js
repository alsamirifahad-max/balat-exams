/* ===================== 🏆 ملف الإنجاز — الحزمة الثانية عشرة: الكمال قبل الزيارة وفي يومها وبعدها =====================
   ١ محاكي التقويم ومسافة «التميز» لكل مؤشر (+ ماذا لو أضفت شاهداً؟)       ٢ خطة إغلاق الفجوات (مهام تُغلق وحدها)
   ٣ فحص الجاهزية قبل الزيارة                                                   ٤ وضع العرض للمقيّم + بنك الأسئلة + المساعد الصوتي
   ٥ الملخص الأسبوعي                                                             ٦ تقرير مقارنة الفصول + صفحة «التحسّن المستمر»
   ٧ تحسين صور الإخراج تلقائياً + رمز QR على كل شاهد مطبوع                       ٨ قصص الأثر · خريطة المدرسة · نبض المدرسة · فيلم الدقيقتين · ملفات المعلمين
   كل التقديرات داخلية للمدرسة فقط؛ وما يراه المقيّم إيجابي ومبني على شواهد حقيقية */

/* ---------- أدوات مشتركة ---------- */
const pfAcadStart = () => { const d = new Date(), y = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1; return new Date(y, 7, 15).getTime(); };
const pfFT = f => +(f.dt || f.lm || f.ts || 0);
const pfN1 = (n, one, two, k) => n === 1 ? one : n === 2 ? two : `${pfNum(n)} ${pfW(n, k)}`;
const pfDateIn = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const pfHij = t => { try { return new Date(t).toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/\s*هـ$/, '') + ' هـ'; } catch (e) { return pfDateIn(t); } };
const PF_LVN = v => PF_STD_LV(v)[0];

/* ---------- ١) محاكي التقويم: تقدير قائم على قواعد شفافة (نوع الشاهد وعدده وحداثته وقوته) ---------- */
function pfSimOne(x, add) {
  const I = pfIntel(), st = pfAcadStart(); add = add || {};
  const n = x.E.length + (add.n || 0), K = new Set([...x.ks, ...(add.k || [])]), rec = x.E.some(f => pfFT(f) >= st) || add.n, best = Math.max(x.best || 0, add.best || 0);
  if (!n) return x.PR.length ? 38 : 25;
  let v = 40 + Math.min(4, n) * 6 + (K.has('tanf') ? 7 : 0) + (K.has('qyas') ? 13 : 0) + (K.has('rasmi') ? 6 : 0) + (K.has('takh') ? 5 : 0) + (best >= 70 ? 5 : best >= 50 ? 2 : 0) + (rec ? 3 : -6);
  return Math.max(25, Math.min(98, Math.round(v)));
}
/* ما ينقص المؤشر ليبلغ «التميز» (90): أقل إضافة ممكنة */
function pfSimNeed(x) {
  const opts = [['qyas', 'شاهد قياس أثر (نتائج قبل/بعد أو نسب)'], ['tanf', 'صور تنفيذ ميداني'], ['rasmi', 'شاهد رسمي (خطاب/محضر معتمد)'], ['takh', 'شاهد تخطيط (خطة/جدول)']];
  const need = []; let cur = { n: 0, k: [] };
  for (let i = 0; i < 6 && pfSimOne(x, cur) < 90; i++) { const best = opts.filter(o => !x.ks.has(o[0]) && !cur.k.includes(o[0])).map(o => [o, pfSimOne(x, { n: cur.n + 1, k: [...cur.k, o[0]] })]).sort((a, b) => b[1] - a[1])[0];
    if (best) { cur = { n: cur.n + 1, k: [...cur.k, best[0][0]] }; need.push(best[0][1]); } else { cur = { n: cur.n + 1, k: cur.k }; need.push('شاهد إضافي حديث'); } }
  return { need, to: pfSimOne(x, cur) };
}
function pfSim() {
  const X = pfStd(), L = X.L.map(x => { const dc = pfSimOne(x), q = pfSimOne(x, { n: 1, k: ['qyas'] }), e = x.sc != null ? x.sc : dc; return Object.assign(x, { doc: dc, est: e, wif: q, nd: dc < 90 ? pfSimNeed(x) : { need: [], to: dc } }); });
  const D = X.byD.map(z => ({ D: z.D, L: z.L, est: Math.round(z.L.reduce((a, x) => a + x.est, 0) / Math.max(1, z.L.length) * 100) / 100 }));
  const all = Math.round(D.reduce((a, z) => a + z.est, 0) / Math.max(1, D.length) * 100) / 100;
  return { X, L, D, all, exc: L.filter(x => x.doc >= 90).length, dl: L.filter(x => x.doc < 90).length, dall: Math.round(L.reduce((a, x) => a + x.doc, 0) / Math.max(1, L.length)) };
}
/* نبض المدرسة: رقم واحد يجمع تغطية المعايير وجودة التوثيق والجاهزية والتقدير المتوقع */
function pfPulse() { try { const S0 = pfSim(), I = pfIntel(), R = pfVisit(); const cov = S0.X.tot ? S0.X.cov / S0.X.tot * 100 : 0;
  return Math.round(cov * .3 + (I.idx || 0) * .2 + R.pct * .2 + S0.all * .3); } catch (e) { return 0; } }
function portSimCard() {
  const S0 = pfSim(), pu = pfPulse(), lv = PF_STD_LV(S0.all), pc = PF_STD_LV(pu);
  const bar = (v, c) => `<i class="psm-b"><em style="width:${Math.max(3, Math.min(100, v / 90 * 100))}%;background:${c}"></em><u style="right:100%"></u></i>`;
  const hd = `<div class="psm-hd"><div class="psm-k" style="--c:${pc[1]}"><small>💓 نبض المدرسة</small><b>${pu}</b><span>من 100</span></div><div class="psm-k" style="--c:${lv[1]}"><small>🎯 التقدير المتوقع</small><b>${S0.all}%</b><span>«${lv[0]}»</span></div><div class="psm-k" style="--c:${PF_STD_LV(S0.dall)[1]}"><small>📁 قوة توثيق الملف</small><b>${S0.dall}%</b><span>${S0.exc} ${pfW(S0.exc, 'مؤشر')} موثّقاً بتميّز</span></div></div>
    <p class="hint">«التقدير المتوقع» يعتمد درجتكم الرسمية حيث وُجدت، ثم مستوى المؤشر في تقرير التقويم، ثم تقدير التوثيق معايَراً بمتوسط درجات مدرستكم في المجال. «قوة توثيق الملف» تقيس ما سيراه المقيّم من شواهد: عددها وتنوّعها (تنفيذ · قياس أثر · تخطيط · رسمي) وحداثتها وقوتها. تقدير داخلي بقواعد شفافة — ليس درجة رسمية، ولا يظهر في الملف المسلَّم.</p>`;
  const dm = `<div class="psm-dm">${S0.D.map(z => `<div><span>${z.D.ic} ${z.D.d}</span>${bar(z.est, PF_STD_LV(z.est)[1])}<b style="color:${PF_STD_LV(z.est)[1]}">${z.est}%</b></div>`).join('')}</div>`;
  const rows = S0.L.slice().sort((a, b) => a.doc - b.doc).map(x => { const c = PF_STD_LV(x.doc)[1], up = x.wif - x.doc;
    return `<div class="psm-r"><div class="psm-t"><b>${esc(x.t)}</b><small>${esc(x.D.d)}${x.sc != null ? ` · <span style="color:${PF_STD_LV(x.sc)[1]};font-weight:800">درجتكم الرسمية ${x.sc}%</span>` : x.olv ? ` · <span style="color:${PF_STD_LV(x.olv.v || 0)[1]};font-weight:800">${esc(x.olv.src)}: «${esc(x.olv.lv)}»</span>` : ''}</small></div><div class="psm-v"><small>📁 توثيق الملف</small>${bar(x.doc, c)}<b style="color:${c}">${x.doc}</b></div>
      ${x.doc < 90 ? `<p class="psm-n">${x.sc != null && x.sc - x.doc >= 25 ? '⚠️ الملف لا يعكس درجتكم الفعلية — المقيّم يحكم بما يراه من شواهد.<br>' : ''}🔮 لو أضفت شاهد قياس أثر: <b>${x.doc} ← ${x.wif}</b>${PF_LVN(x.wif) !== PF_LVN(x.doc) ? ` <em>(من «${PF_LVN(x.doc)}» إلى «${PF_LVN(x.wif)}»)</em>` : up ? ` <em>(+${up})</em>` : ''}<br>لبلوغ «التميز» يلزم: ${x.nd.need.map(esc).join(' + ')}${x.rec ? `<br><span class="psm-rc">📝 توصية المقيّم: ${esc(pfStdCut(x.rec, 260))}</span>` : ''}</p>` : '<p class="psm-n ok">✅ توثيقه بمستوى التميز — حافظ عليه بتحديث الشواهد</p>'}</div>`; }).join('');
  return `<div class="psm">${hd}${dm}<details class="psm-l"><summary>📏 مسافة توثيق كل مؤشر عن «التميز» (${S0.dl} ${pfW(S0.dl, 'مؤشر')} دون 90)</summary>${rows}</details></div>`;
}

/* ---------- ٢) خطة إغلاق الفجوات: مهام تُنشأ وتُغلق تلقائياً ---------- */
function pfGapPlan() {
  const P = PO(), S0 = pfSim(), G = P.gp = P.gp || {}, now = Date.now(); let ch = false;
  const gaps = S0.L.filter(x => x.est < 90 || x.doc < 75).sort((a, b) => (Math.min(a.est, a.doc) - Math.min(b.est, b.doc)));
  gaps.forEach((x, i) => { if (!G[x.id]) { G[x.id] = { at: now, due: now + (i < 6 ? 14 : i < 15 ? 30 : 45) * 864e5, who: x.r || PF_GP_WHO[x.D.k] || 'لجنة التميز', base: x.E.length }; ch = true; } });
  const T = Object.keys(G).map(id => { const x = S0.L.find(y => y.id === id); if (!x) return null; const g = G[id], nw = x.E.filter(f => (f.ts || 0) > g.at);
    const done = !!g.done || (x.est >= 90 && x.doc >= 75) || nw.length > 0; if (done && !g.doneAt) { g.doneAt = now; ch = true; } if (!done && g.doneAt && !g.done) { delete g.doneAt; ch = true; }
    return { x, g, done, nw, late: !done && now > g.due }; }).filter(Boolean).sort((a, b) => (a.done - b.done) || (a.g.due - b.g.due));
  if (ch) save(); return T;
}
const PF_GP_WHO = { adm: 'مدير المدرسة – لجنة التميز', tl: 'وكيل الشؤون التعليمية – المعلمين', out: 'لجنة التحصيل الدراسي', env: 'لجنة الأمن والسلامة' };
function portGapCard() {
  const T = pfGapPlan(); if (!T.length) return '<p class="pf-hint">✅ لا فجوات — كل المؤشرات بمستوى التميز.</p>';
  const dn = T.filter(t => t.done).length, lt = T.filter(t => t.late).length;
  return `<div class="pgp"><div class="pgp-s"><b>${dn}</b> منجزة من <b>${T.length}</b>${lt ? ` · <em>${lt} متأخرة</em>` : ''}<i><u style="width:${dn / T.length * 100}%"></u></i></div>
    <p class="hint">تُنشأ مهمة لكل فجوة تلقائياً بمسؤول وموعد، وتُغلق وحدها حين يُرفع شاهد جديد مطابق للمؤشر. عدّل المسؤول أو الموعد بلمسة.</p>
    ${T.map((t, i) => `${i === 8 ? `<details class="pgp-more"><summary>عرض بقية المهام (${T.length - 8})</summary>` : ''}<div class="pgp-r${t.done ? ' dn' : t.late ? ' lt' : ''}"><span class="pgp-c">${t.done ? '✓' : t.late ? '!' : '○'}</span><div class="pgp-t"><b>${esc(t.x.t)}</b><small>${t.done ? `أُنجزت${t.nw.length ? ' برفع «' + esc(pfStdCut(String(t.nw[0].name).replace(/\.[^.]+$/, ''), 30)) + '»' : ''}` : (t.x.nd.rec ? '📝 توصية المقيّم: ' + esc(pfStdCut(t.x.nd.rec, 150)) : 'المطلوب: ' + esc(t.x.nd.need[0] || t.x.e))}</small>
      <div class="pgp-e"><input class="in" data-pa="gpWho" data-id="${t.x.id}" value="${esc(t.g.who)}" aria-label="المسؤول"><input class="in" type="date" data-pa="gpDue" data-id="${t.x.id}" value="${pfDateIn(t.g.due)}" aria-label="الموعد"><small class="pgp-h">${pfHij(t.g.due)}</small></div></div></div>`).join('')}${T.length > 8 ? '</details>' : ''}
    ${(() => { const O = pfGapOpt(), W = pfGapWhoAll(T); return `<div class="pgp-o"><label>ترتيب الطباعة: <select class="in" data-pa="gpBy"><option value="ind"${O.by === 'ind' ? ' selected' : ''}>حسب المؤشر</option><option value="who"${O.by === 'who' ? ' selected' : ''}>حسب المسؤول (متتالية لكل مسؤول)</option></select></label>${O.by === 'who' ? `<label>المسؤول: <select class="in" data-pa="gpWhoSel"><option value="">الكل (${W.length})</option>${W.map(w => `<option value="${esc(w)}"${O.who === w ? ' selected' : ''}>${esc(w)} (${T.filter(t => pfWhoList(t.g.who).includes(w)).length})</option>`).join('')}</select></label><label class="pgp-pp"><input type="checkbox" data-pa="gpPP"${O.pp ? ' checked' : ''}> كل مسؤول في صفحة مستقلة</label>` : ''}</div>`; })()}
    <div class="pst-rb"><b>🖨️ خطة إغلاق الفجوات</b><div><button type="button" class="btn sm pri" data-pa="gpRep" data-o="pdf">📄 PDF</button><button type="button" class="btn sm pri" data-pa="gpRep" data-o="word">📝 Word</button><button type="button" class="btn sm" data-pa="gpRep" data-o="pv">👁 معاينة</button></div></div></div>`;
}
/* المسؤولون: «مدير المدرسة – لجنة التميز» = مسؤولان، والمهمة تظهر لكل منهما */
const pfWhoList = w => String(w || '').split(/\s*[–—]\s*|\s+-\s+|[،,؛/]/).map(x => x.trim()).filter(Boolean);
function pfGapOpt() { const P = PO(); P.gpOpt = P.gpOpt || {}; const O = P.gpOpt; if (!O.by) O.by = 'ind'; if (O.pp == null) O.pp = 1; return O; }
function pfGapWhoAll(TL) { const M = new Map(); TL.forEach(t => pfWhoList(t.g.who).forEach(w => M.set(w, (M.get(w) || 0) + 1))); return [...M].sort((a, b) => b[1] - a[1]).map(z => z[0]); }
function portGapReport() {
  const TL = pfGapPlan(), O = pfGapOpt(), sub = `${esc(S.s.school || '')} — أُعدّت بتاريخ ${pfHij(Date.now())}`;
  const need = t => ({ v: esc(t.x.nd.need.join(' + ') || t.x.e) + (t.x.nd.rec ? `<br><b>توصية المقيّم:</b> ${esc(pfStdCut(t.x.nd.rec, 220))}` : ''), al: 'right', fs: '9pt' });
  const st = t => t.done ? { v: 'منجزة', bg: '#dcfce7', color: '#166534', b: true } : t.late ? { v: 'متأخرة', bg: '#fee2e2', color: '#b91c1c', b: true } : { v: 'قيد التنفيذ', bg: '#fef3c7', color: '#92400e', b: true };
  const pages = [];
  if (O.by === 'who') {
    /* مجمّعة حسب المسؤول: لكل مسؤول مؤشراته ومجالاتها والشاهد المطلوب منه متتالية */
    const W = (O.who ? [O.who] : pfGapWhoAll(TL)).filter(w => TL.some(t => pfWhoList(t.g.who).includes(w)));
    const H1 = [H('م', { w: '4%' }), H('المؤشر', { w: '27%' }), H('المجال', { w: '13%' }), H('الموعد', { w: '13%' }), H('الشاهد المطلوب', { w: '31%' }), H('الحالة', { w: '12%' })];
    let cur = '', n = 0; const flush = () => { if (cur) pages.push(cur); cur = ''; n = 0; };
    W.forEach((w, wi) => { const L = TL.filter(t => pfWhoList(t.g.who).includes(w)), dn = L.filter(t => t.done).length;
      if (O.pp || n + 3 > 12) flush();
      for (let k = 0; k < L.length; k += 11) { if (k) flush(); const head = [{ v: `المسؤول: ${esc(w)}${k ? ' (تابع)' : ''} — ${pfNum(L.length)} ${pfW(L.length, 'مهمة')}، المنجز منها ${pfNum(dn)}`, cs: 6, b: true, bg: '#0f766e', color: '#ffffff', al: 'right', fs: '11pt' }];
        if (!cur) cur = title(O.who ? `خطة إغلاق الفجوات — ${esc(w)}` : 'خطة إغلاق الفجوات حسب المسؤول', sub);
        const part = L.slice(k, k + 11); cur += T([head, H1, ...part.map((t, i) => [k + i + 1, { v: esc(t.x.t), b: true, al: 'right' }, { v: esc(t.x.D.d), al: 'right' }, pfHij(t.g.due), need(t), st(t)])]) + sp(4); n += part.length + 2; } });
    flush();
  } else {
    const R = TL.map((t, i) => [i + 1, { v: esc(t.x.t), b: true, al: 'right' }, { v: esc(t.x.D.d), al: 'right' }, { v: esc(t.g.who), al: 'right' }, pfHij(t.g.due), need(t), st(t)]);
    const H0 = [H('م', { w: '4%' }), H('المؤشر', { w: '24%' }), H('المجال', { w: '12%' }), H('المسؤول', { w: '17%' }), H('الموعد', { w: '10%' }), H('الشاهد المطلوب', { w: '23%' }), H('الحالة', { w: '10%' })];
    for (let k = 0; k < R.length; k += 13) pages.push(title('خطة إغلاق فجوات معايير التقويم' + (k ? ' (تابع)' : ''), sub) + T([H0, ...R.slice(k, k + 13)], { st: 'table-layout:fixed' }));
  }
  return [{ land: true, pages: pages.length ? pages : [title('خطة إغلاق الفجوات', sub) + '<p class="ds">لا فجوات.</p>'] }];
}

/* ---------- ٣) فحص الجاهزية قبل الزيارة ---------- */
function pfVisit() {
  const P = PO(), I = pfIntel(), X = pfStd(), st = pfAcadStart(), L = [];
  const live = P.files.filter(f => portDoms().some(d => d.id === f.dom));
  const noRec = X.L.filter(x => x.E.length && !x.E.some(f => pfFT(f) >= st)), noEv = X.L.filter(x => !x.E.length);
  const old = live.filter(f => pfFT(f) && pfFT(f) < st), noM = I.progs.filter(o => o.F.length && !o.cyc[1]), empty = I.progs.filter(o => !o.F.length);
  const low = live.filter(f => pfIsImgRec(f) && f.size && f.size < 45000), dup = [...I.dup];
  const add = (w, n, t, s, go) => { if (n) L.push({ w, n, t, s, go }); };
  add(5, noEv.length, `${pfN1(noEv.length, 'مؤشر', 'مؤشران', 'مؤشر')} بلا أي شاهد`, noEv.slice(0, 4).map(x => x.t).join('، '), 'std');
  add(4, noRec.length, `${pfN1(noRec.length, 'مؤشر', 'مؤشران', 'مؤشر')} شواهده كلها من عام سابق`, noRec.slice(0, 4).map(x => x.t).join('، '), 'std');
  add(3, noM.length, `${pfN1(noM.length, 'برنامج', 'برنامجان', 'برنامج')} بلا قياس أثر`, noM.slice(0, 4).map(o => o.p.t).join('، '), 'intel');
  add(3, empty.length, `${pfN1(empty.length, 'برنامج', 'برنامجان', 'برنامج')} بلا شاهد`, empty.slice(0, 4).map(o => o.p.t).join('، '), 'doms');
  add(2, old.length, `${pfN1(old.length, 'شاهد قديم', 'شاهدان قديمان', 'شاهد')} من عام سابق`, old.slice(0, 3).map(f => f.name).join('، '), 'files');
  add(2, dup.length, `${pfN1(dup.length, 'صورة مكررة', 'صورتان مكررتان', 'صورة')}`, 'تُخفَّض قوتها — احذف النسخ الزائدة', 'intel');
  add(1, low.length, `${pfN1(low.length, 'صورة منخفضة الجودة', 'صورتان منخفضتا الجودة', 'صورة')}`, low.slice(0, 3).map(f => f.name).join('، '), 'files');
  add(2, X.mis.length, `${pfN1(X.mis.length, 'شاهد', 'شاهدان', 'شاهد')} في غير موضعه`, 'يصححه التشغيل الذاتي', 'std');
  const pen = L.reduce((a, z) => a + z.w * Math.min(6, z.n), 0), pct = Math.max(0, Math.round(100 * (1 - pen / 132)));
  return { L: L.sort((a, b) => b.w - a.w), pct };
}
function portVisitCard() {
  const R = pfVisit(), c = R.pct >= 85 ? '#16a34a' : R.pct >= 65 ? '#0ea5e9' : R.pct >= 45 ? '#f59e0b' : '#dc2626';
  return `<div class="pvs"><div class="pvs-h"><b style="color:${c}">${R.pct}%</b><span>جاهزية الملف للزيارة الإشرافية</span></div>${R.L.length ? R.L.map(z => `<button type="button" class="pvs-r" data-pa="goCard" data-k="${z.go}"><i>${z.w >= 4 ? '🔴' : z.w >= 3 ? '🟠' : '🟡'}</i><span><b>${esc(z.t)}</b><small>${esc(pfStdCut(z.s, 110))}</small></span><em>←</em></button>`).join('') : '<p class="pvs-ok">✅ الملف جاهز للزيارة — لا ملاحظات.</p>'}</div>`;
}

/* ---------- ٤) بنك الأسئلة المتوقعة: سؤال المقيّم + إجابة من شواهدك الفعلية ---------- */
const PF_QB = { a11: 'كيف بنيتم الخطة التشغيلية؟ ومن شارك في إعدادها؟', a12: 'كيف تتابعون تنفيذ الخطة؟ وما نسبة الإنجاز؟', a21: 'ما البرامج التي تعزز القيم والهوية الوطنية؟ وكيف قستم أثرها؟', a22: 'كيف تعززون قيم مهنة التعليم وأخلاقياتها لدى المنسوبين؟', a23: 'ما إجراءات الانضباط المدرسي؟ وكيف تطورت نسب الحضور؟', a24: 'ما البرامج الداعمة للسلوك الإيجابي؟ وما أثرها؟', a25: 'كيف تكتشفون المواهب وترعونها؟ وما إنجازات الطلاب؟', a31: 'كيف تبنون العلاقات الإيجابية بين منسوبي المدرسة؟', a32: 'كيف تشركون الأسر في تعلم أبنائها؟', a33: 'ما شراكاتكم المجتمعية؟ وما أثرها على التعلم؟', a41: 'كم نسبة الحاصلين على الرخصة المهنية؟ وكيف تدعمونهم؟', a42: 'كيف تحددون الاحتياجات التدريبية؟ وكيف تقيسون انتقال أثر التدريب؟', a43: 'كيف طبقتم التقويم الذاتي؟ ومن فريقه؟', a44: 'ما أولويات خطة التحسين؟ وأين وصل تنفيذها؟', a51: 'كيف تحافظون على حقوق الطلاب وحمايتهم؟', a52: 'كيف توفرون مناخاً آمناً نفسياً واجتماعياً؟ وكيف تتعاملون مع التنمر؟', b11: 'كيف تراعون الفروق الفردية وذوي الإعاقة والموهوبين؟', b12: 'كيف تتابعون تنفيذ المناهج؟', b13: 'ما استراتيجيات التدريس المتبعة؟ وكيف تتابعونها صفياً؟', b14: 'كيف توظفون منصة مدرستي والتعلم الإلكتروني؟', b15: 'ما الأنشطة التي تربط التعلم بالحياة؟', b16: 'كيف تنمّون مهارات القراءة والكتابة والحساب؟', b17: 'كيف تنمّون مهارات التفكير العليا؟', b18: 'كيف تنمّون المهارات العاطفية والاجتماعية؟', b19: 'كيف تنمّون المهارات الرقمية؟', b110: 'كيف تحفزون الطلاب على التعلم؟', b21: 'ما أساليب التقويم المتنوعة المطبقة؟', b22: 'كيف تحللون نتائج الاختبارات؟ وماذا بنيتم عليها؟', b23: 'كيف تقدمون التغذية الراجعة للطلاب وأسرهم؟', c11: 'كيف تطورت نتائج التحصيلي؟ وما برامج الاستعداد؟', c12: 'كيف تطورت نتائج القدرات؟ وما برامج التهيئة؟', c21: 'كيف يظهر اعتزاز الطلاب بقيمهم وهويتهم؟', c22: 'كيف تعززون ثقة الطلاب بأنفسهم؟', c23: 'ما برامج الصحة والنشاط البدني؟', c24: 'ما المبادرات التطوعية للطلاب؟ وكم ساعات التطوع؟', c25: 'كيف تطور انضباط الطلاب والتزامهم؟', c26: 'كيف تشجعون البحث والتعلم الذاتي؟', c27: 'كيف تعززون احترام التنوع والتسامح؟', d11: 'كيف نظمتم المبنى المدرسي؟', d12: 'ما جاهزية الفصول والمعامل؟', d13: 'ما جاهزية المرافق والخدمات المساندة؟', d21: 'ما إجراءات الأمن والسلامة؟ ومتى آخر تجربة إخلاء؟', d22: 'كيف تتابعون الصيانة الدورية؟', d23: 'كيف تتابعون نظافة المبنى والمرافق؟', x1: 'كيف تطبقون التقييم الشامل لذوي الإعاقة؟', x2: 'كيف تطبقون الدمج وفق البرامج الفردية؟', x3: 'من الفريق المتخصص؟ وما أدواره؟', x4: 'كيف تهيئون انتقال الطلاب ذوي الإعاقة؟' };
function pfAnswer(x) {
  const I = pfIntel(); if (!x.E.length && !x.PR.length) return '';
  const PRt = x.PR.map(o => `«${o.p.t.trim()}»`), exe = x.PR.reduce((a, o) => a + (portProgN(o.d) ? Math.max(1, +o.p.n || 1) : 0), 0), ben = x.PR.reduce((a, o) => a + (!o.p.benOff ? pfBen(o.p) : 0), 0);
  const K = [...x.ks].map(k => (PF_EVKM[k] || {}).t).filter(Boolean), M = x.PR.map(q => I.progs.find(o => o.d.id + '|' + o.pi === q.k)).filter(Boolean).flatMap(o => o.M).filter(m => !(m.k === 'ab' && m.d < 0) && m.k !== 'dn').slice(0, 2);
  let t = PRt.length ? `نفّذت المدرسة ${PRt.length === 1 ? 'برنامج ' + PRt[0] : 'برامج: ' + PRt.slice(0, 3).join('، و')}` : 'لدى المدرسة شواهد على ذلك';
  if (ben) t += `، استفاد منها ${pfNum(ben)} ${ben === 1 ? 'مستفيد' : ben === 2 ? 'مستفيدان' : ben % 100 >= 3 && ben % 100 <= 10 ? 'مستفيدين' : 'مستفيداً'}`;
  if (!x.E.length) return t + '.';
  t += `. والشواهد: ${x.E.length === 1 ? 'شاهد واحد' : x.E.length === 2 ? 'شاهدان' : pfNum(x.E.length) + ' ' + pfW(x.E.length, 'شاهد')}${K.length ? ` (${K.join('، ')})` : ''}.`;
  if (M.length) t += ` وقيس الأثر: ${M.map(pfMetricTx).join('؛ ')}.`;
  return t;
}

/* ---------- ٥) وضع العرض للمقيّم + المساعد الصوتي ---------- */
let PF_SHOW = null;
function pfShowSlides() {
  const X = pfStd(), P = PO(), sl = [{ k: 'cov' }];
  X.byD.forEach(z => { const R = z.L.filter(x => x.E.length); if (!R.length) return; sl.push({ k: 'dom', z, R }); R.forEach(x => sl.push({ k: 'ind', x, z })); });
  return sl;
}
function pfShowHtml() {
  const S1 = PF_SHOW, s = S1.sl[S1.i], P = PO(), TH = P.thumbs || {}, nE = new Set(S1.sl.filter(q => q.k === 'ind').flatMap(q => q.x.E.map(f => f.id))).size, nI = S1.sl.filter(q => q.k === 'ind').length;
  let b = '';
  if (s.k === 'cov') b = `<div class="psw-cov"><small>${esc(S.s.school || '')}</small><h1>${esc(P.title || 'ملف إنجاز المدرسة')}</h1><p>مواءمة برامج المدرسة وشواهدها مع معايير التقويم المدرسي</p><div class="psw-k"><div><b>${nI}</b><span>${pfW(nI, 'مؤشر')} موثّقاً</span></div><div><b>${pfNum(nE)}</b><span>${pfW(nE, 'شاهد')}</span></div><div><b>${S1.sl.filter(q => q.k === 'dom').length}</b><span>مجالات</span></div></div><p class="psw-tip">اسحب للتنقل · 🎙 اطلب أي معيار بصوتك</p></div>`;
  if (s.k === 'dom') b = `<div class="psw-dom" style="--c:${s.z.D.c}"><h2>${s.z.D.ic} ${esc(s.z.D.d)}</h2><div class="psw-ch">${s.R.map(x => `<button type="button" data-pa="swGo" data-id="${x.id}"><b>${esc(x.t)}</b><small>📎 ${x.E.length}</small></button>`).join('')}</div></div>`;
  if (s.k === 'ind') { const x = s.x, imgs = x.E.filter(f => (TH[f.id] || [])[0]).slice(0, 6), docs = x.E.filter(f => !(TH[f.id] || [])[0]).slice(0, 4), q = PF_QB[x.id], a = pfAnswer(x);
    b = `<div class="psw-ind" style="--c:${s.z.D.c}"><small>${esc(s.z.D.d)} ← ${esc(x.s)}</small><h2>${esc(x.t)}</h2>${x.PR.length ? `<p class="psw-pr">${x.PR.slice(0, 4).map(o => `<span>${esc(o.p.t)}</span>`).join('')}</p>` : ''}
      <div class="psw-g">${imgs.map(f => `<button type="button" data-pa="swOpen" data-id="${f.id}"><img src="${TH[f.id][0]}" alt=""><span>${esc(pfStdCut(pfStdClean(String(f.name).replace(/\.[^.]+$/, '')), 34))}</span></button>`).join('')}${docs.map(f => `<button type="button" class="doc" data-pa="swOpen" data-id="${f.id}"><i>${PF_IC(f.type || f.name)}</i><span>${esc(pfStdCut(pfStdClean(String(f.name).replace(/\.[^.]+$/, '')), 40))}</span></button>`).join('')}</div>
      ${q && a ? `<details class="psw-qa"${S1.qa ? ' open' : ''}><summary>💬 ${esc(q)}</summary><p>${esc(a)}</p><button type="button" class="psw-say" data-pa="swSay">🔊 استمع</button></details>` : ''}</div>`; }
  return `<div class="psw-top"><button type="button" data-pa="swX" aria-label="إغلاق">✕</button><span>${S1.i + 1} من ${S1.sl.length}</span><button type="button" data-pa="swMic" class="${S1.mic ? 'on' : ''}" aria-label="المساعد الصوتي">🎙</button></div><div class="psw-b">${b}</div>
    <div class="psw-nav"><button type="button" data-pa="swNext" aria-label="التالي">‹</button><i><u style="width:${(S1.i + 1) / S1.sl.length * 100}%"></u></i><button type="button" data-pa="swPrev" aria-label="السابق">›</button></div>`;
}
function pfShowDraw() { let el = document.getElementById('pfShow'); if (!PF_SHOW) { if (el) el.remove(); document.documentElement.style.overflow = ''; return; } if (!el) { el = document.createElement('div'); el.id = 'pfShow'; el.dir = 'rtl'; document.body.appendChild(el); } el.innerHTML = pfShowHtml(); document.documentElement.style.overflow = 'hidden'; }
function pfShowOpen() { const sl = pfShowSlides(); if (sl.length < 2) return toast('لا توجد مؤشرات موثّقة بشواهد بعد لعرضها', true); PF_SHOW = { sl, i: 0 }; pfShowDraw(); try { const el = document.documentElement; (el.requestFullscreen || el.webkitRequestFullscreen || (() => { })).call(el); } catch (e) { } }
function pfShowGo(i) { if (!PF_SHOW) return; PF_SHOW.i = Math.max(0, Math.min(PF_SHOW.sl.length - 1, i)); pfShowDraw(); }
function pfSay(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices().find(v => /^ar/i.test(v.lang)); u.lang = v ? v.lang : 'ar-SA'; if (v) u.voice = v; u.rate = 1; speechSynthesis.speak(u); } catch (e) { toast('القراءة الصوتية غير مدعومة في هذا المتصفح', true); } }
/* المساعد الصوتي: «أرني شواهد الشراكة المجتمعية» ← يفتح المؤشر الأقرب ويقرأ ملخصه */
function pfShowFind(q) { const S1 = PF_SHOW, B = pfBig(String(q).replace(/^(ارني|أرني|اعرض|افتح|وريني|شواهد|معيار|مؤشر)\s*/g, '').replace(/\b(ارني|أرني|اعرض|افتح|شواهد)\b/g, '')); let best = -1, bs = 0;
  S1.sl.forEach((s, i) => { if (s.k !== 'ind' && s.k !== 'dom') return; const C = s.k === 'ind' ? [s.x.t, s.x.s, ...s.x.PR.map(o => o.p.t)] : [s.z.D.d], sc = Math.max(...C.map((t, j) => pfDice(B, pfBig(t)) * (j ? .95 : 1.1))); if (sc > bs) { bs = sc; best = i; } });
  return bs >= .42 ? best : -1; }
function pfShowMic() { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return toast('التعرّف على الصوت غير مدعوم هنا — استخدم Safari أو Chrome', true);
  const r = new SR(); r.lang = 'ar-SA'; r.interimResults = false; r.maxAlternatives = 3; PF_SHOW.mic = 1; pfShowDraw();
  r.onresult = e => { const alts = [...e.results[0]].map(a => a.transcript); let i = -1; for (const a of alts) { i = pfShowFind(a); if (i >= 0) break; }
    if (i < 0) { pfSay('لم أجد معياراً بهذا الاسم'); toast('لم أجد: ' + alts[0], true); return; } pfShowGo(i); const s = PF_SHOW.sl[i]; pfSay(s.k === 'ind' ? s.x.t + '. ' + (pfAnswer(s.x) || '') : s.z.D.d); };
  r.onend = () => { if (PF_SHOW) { PF_SHOW.mic = 0; pfShowDraw(); } }; r.onerror = () => { }; try { r.start(); } catch (e) { } }
document.addEventListener('keydown', e => { if (!PF_SHOW) return; if (e.key === 'Escape') { PF_SHOW = null; pfShowDraw(); } if (e.key === 'ArrowLeft') pfShowGo(PF_SHOW.i + 1); if (e.key === 'ArrowRight') pfShowGo(PF_SHOW.i - 1); });
let PF_SWX = null; document.addEventListener('touchstart', e => { if (PF_SHOW && e.target.closest('#pfShow')) PF_SWX = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', e => { if (!PF_SHOW || PF_SWX == null) return; const dx = e.changedTouches[0].clientX - PF_SWX; PF_SWX = null; if (Math.abs(dx) > 60 && !document.getElementById('pfLbx')) pfShowGo(PF_SHOW.i + (dx > 0 ? 1 : -1)); }, { passive: true });
function portShowCard() {
  const sl = pfShowSlides(), nI = sl.filter(s => s.k === 'ind').length, X = pfStd(), qn = X.L.filter(x => PF_QB[x.id] && pfAnswer(x)).length;
  return `<div class="psh"><button type="button" class="btn pri psh-go" data-pa="swOpen0">▶️ ابدأ وضع العرض للمقيّم</button><p class="hint">عرض بملء الشاشة على الآيباد أو الشاشة: غلاف ← كل مجال ← كل مؤشر موثّق بشواهده، يفتح الشاهد بلمسة. يعرض ما وُثّق فقط — بلا فجوات ولا تقديرات. ${nI} ${pfW(nI, 'مؤشر')} جاهزاً للعرض.</p>
    <p class="hint">🎙 <b>المساعد الصوتي:</b> يقول المقيّم «أرني شواهد الشراكة المجتمعية» فيُفتح المؤشر ويُقرأ ملخصه. 💬 <b>بنك الأسئلة:</b> ${qn} ${pfW(qn, 'سؤال')} متوقعاً بإجابة مكتوبة من شواهدكم تظهر تحت كل مؤشر.</p>
    <div class="pst-rb"><b>💬 بنك الأسئلة المتوقعة وإجاباتها</b><div><button type="button" class="btn sm pri" data-pa="qbRep" data-o="pdf">📄 PDF</button><button type="button" class="btn sm pri" data-pa="qbRep" data-o="word">📝 Word</button><button type="button" class="btn sm" data-pa="qbRep" data-o="pv">👁 معاينة</button></div></div></div>`;
}
function portQbReport() {
  const X = pfStd(), sub = `${esc(S.s.school || '')} — للاستعداد للزيارة الإشرافية`, R = [];
  X.byD.forEach(z => { const L = z.L.filter(x => PF_QB[x.id]); if (!L.length) return; R.push([{ v: `${z.D.ic} ${z.D.d}`, cs: 3, b: true, bg: '#eef2ff', al: 'right' }]); L.forEach(x => { const a = pfAnswer(x); R.push([{ v: esc(x.t), b: true, al: 'right', fs: '9.5pt' }, { v: esc(PF_QB[x.id]), al: 'right' }, a ? { v: esc(a) + (x.E.length ? '' : '<br><small style="color:#b45309">⚠️ أضف شاهداً يثبت ذلك: ' + esc(x.e) + '</small>'), al: 'right', fs: '9.5pt' } : { v: 'لا توجد شواهد بعد — جهّز الإجابة: ' + esc(x.e), color: '#b45309', al: 'right', fs: '9pt' }]); }); });
  const H0 = [H('المؤشر', { w: '22%' }), H('السؤال المتوقع', { w: '30%' }), H('الإجابة من شواهد المدرسة', { w: '48%' })], pages = [];
  for (let k = 0; k < R.length; k += 9) pages.push(title('بنك الأسئلة المتوقعة في الزيارة الإشرافية' + (k ? ' (تابع)' : ''), sub) + T([H0, ...R.slice(k, k + 9)], { st: 'table-layout:fixed' }));
  return [{ land: true, pages }];
}

/* ---------- ٦) الملخص الأسبوعي ---------- */
function pfWeekly() {
  const P = PO(), wk = Date.now() - 7 * 864e5, nw = P.files.filter(f => (f.ts || 0) > wk), T = pfGapPlan(), cl = T.filter(t => t.g.doneAt && t.g.doneAt > wk), S0 = pfSim();
  const near = S0.L.filter(x => x.doc < 90).sort((a, b) => b.doc - a.doc).slice(0, 3);
  return { nw, cl, near, open: T.filter(t => !t.done).length, late: T.filter(t => t.late).length };
}
function pfWeeklyHtml() { const W = pfWeekly();
  return `<b>📬 ملخصك الأسبوعي</b><ul><li>📎 أُضيف هذا الأسبوع: <b>${W.nw.length ? pfN1(W.nw.length, 'شاهد واحد', 'شاهدان', 'شاهد') : 'لا شيء'}</b></li><li>✅ فجوات أُغلقت: <b>${W.cl.length}</b> · مفتوحة: <b>${W.open}</b>${W.late ? ` · <em>متأخرة: ${W.late}</em>` : ''}</li>${W.near.length ? `<li>🎯 الأقرب للتميز: ${W.near.map(x => `«${esc(x.t)}» (${x.doc})`).join('، ')}</li>` : ''}</ul>`; }
function pfWeeklyCheck() { const P = PO(); if (TAB !== 'port' || document.getElementById('pfWk') || !P.files.length) return; P.wk = P.wk || {}; if (!P.wk.last) { P.wk.last = Date.now(); save(); return; } if (Date.now() - P.wk.last < 7 * 864e5) return;
  const el = document.createElement('div'); el.id = 'pfWk'; el.dir = 'rtl'; el.innerHTML = pfWeeklyHtml() + '<div><button type="button" class="btn sm pri" data-pa="wkShare">📤 مشاركة</button><button type="button" class="btn sm" data-pa="wkX">حسناً</button></div>'; document.body.appendChild(el); P.wk.last = Date.now(); save(); }

/* ---------- ٧) تقرير مقارنة الفصول + صفحة «التحسّن المستمر» (الارتفاعات فقط) ---------- */
const pfVn = n => String(n || '').replace(/\s*\(تلقائية\)/, '').replace(/^الآن$/, 'الوضع الحالي');
function pfTermRows() { const T = pfTrendSeries(); if (T.V.length < 2) return null; return { V: T.V, M: T.M.map(m => { const v = m.v.filter(z => z != null), a = v[0], b = v[v.length - 1]; return Object.assign({ a, b, d: +(b - a).toFixed(2) }, m); }) }; }
function portTermReport() {
  const R = pfTermRows(), sub = `${esc(S.s.school || '')} — ${pfHij(Date.now())}`; if (!R) return [{ pages: [title('مقارنة الفصول الدراسية', sub) + '<p class="ds">احفظ نسختين على الأقل (أو انتظر لقطة الفصل التلقائية التالية).</p>'] }];
  const H0 = [H('المؤشر'), ...R.V.map(v => H(esc(pfVn(v.n)))), H('التغيّر')];
  const rows = R.M.map(m => [{ v: m.t, b: true, al: 'right' }, ...m.v.map(v => v == null ? '—' : pfNum(v)), m.d > 0 ? { v: '▲ +' + pfNum(m.d), color: '#166534', b: true, bg: '#dcfce7' } : m.d < 0 ? { v: '▼ ' + pfNum(m.d), color: '#b91c1c', b: true, bg: '#fee2e2' } : '=']);
  return [{ land: R.V.length > 4, pages: [title('مقارنة الأداء بين الفصول الدراسية', sub) + T([H0, ...rows]) + sp(6) + '<p class="ds" style="text-align:right;font-size:9.5pt">تُحسب الأرقام من لقطات الفصول المحفوظة (تلقائياً كل أسبوع) ومن الوضع الحالي للملف.</p>'] }];
}
function portTcmpSlides() { const R = pfTermRows(); if (!R) return []; const U = R.M.filter(m => m.d > 0); if (!U.length) return [];
  return [`<h2 class="ps-h">التحسّن المستمر عبر الفصول</h2><p class="ps-sub">${esc(pfVn(R.V[0].n))} ← ${esc(pfVn(R.V[R.V.length - 1].n))}</p><div class="ptc">${U.map(m => `<div class="ptc-c" style="--c:${m.c}"><span>${esc(m.t)}</span><div><s>${pfNum(m.a)}</s><i>←</i><b>${pfNum(m.b)}</b></div><em>▲ +${pfNum(m.d)}</em></div>`).join('')}</div>`]; }

/* ---------- ٨-أ) تحسين صور الإخراج: شدّ التباين للصور المعتمة/الباهتة وقصّ الحواف الموحّدة (الأصل لا يُمسّ) ---------- */
function pfEnhance(c) { try { const x = c.getContext('2d'), w = c.width, h = c.height; if (!w || !h) return c;
  const s = x.getImageData(0, 0, w, h), d = s.data, hist = new Uint32Array(256), N = w * h; let sum = 0;
  for (let i = 0; i < d.length; i += 16) { const l = (d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 1000 | 0; hist[l]++; sum += l; }
  const cnt = Math.ceil(N / 4), mean = sum / cnt; let lo = 0, hi = 255, a = 0; while (lo < 255 && (a += hist[lo]) < cnt * .01) lo++; a = 0; while (hi > 0 && (a += hist[hi]) < cnt * .01) hi--;
  if ((mean < 105 || hi - lo < 170) && hi - lo > 30) { const k = 255 / (hi - lo), g = mean < 90 ? .85 : 1, L = new Uint8ClampedArray(256); for (let v = 0; v < 256; v++) L[v] = 255 * Math.pow(Math.max(0, Math.min(1, (v - lo) * k / 255)), g);
    for (let i = 0; i < d.length; i += 4) { d[i] = L[d[i]]; d[i + 1] = L[d[i + 1]]; d[i + 2] = L[d[i + 2]]; } x.putImageData(s, 0, 0); }
  /* قصّ الحواف: صفوف/أعمدة طرفية شبه موحّدة اللون (إطار أسود أو أبيض من المسح) — حتى 12% من كل جهة */
  const row = (y) => { let m = 0, v = 0, n = 0; for (let X0 = 0; X0 < w; X0 += 4) { const i = (y * w + X0) * 4, l = d[i] + d[i + 1] + d[i + 2]; m += l; v += l * l; n++; } m /= n; return v / n - m * m < 300 && (m < 90 || m > 690); };
  const col = (X0) => { let m = 0, v = 0, n = 0; for (let y = 0; y < h; y += 4) { const i = (y * w + X0) * 4, l = d[i] + d[i + 1] + d[i + 2]; m += l; v += l * l; n++; } m /= n; return v / n - m * m < 300 && (m < 90 || m > 690); };
  let t = 0, b = h - 1, l = 0, r = w - 1; while (t < h * .12 && row(t)) t++; while (b > h * .88 && row(b)) b--; while (l < w * .12 && col(l)) l++; while (r > w * .88 && col(r)) r--;
  if (t + (h - 1 - b) + l + (w - 1 - r) > 6 && b - t > h * .5 && r - l > w * .5) { const o = document.createElement('canvas'); o.width = r - l + 1; o.height = b - t + 1; o.getContext('2d').drawImage(c, l, t, o.width, o.height, 0, 0, o.width, o.height); c.width = c.height = 0; return o; }
  return c; } catch (e) { return c; } }

/* ---------- ٨-ب) قصص الأثر: المشكلة ← التدخل ← الأرقام ← الصوت (من بياناتك فقط) ---------- */
function pfStories() {
  const I = pfIntel(), P = PO(), V = (P.voices || []).filter(v => (v.q || '').trim()), X = pfStd();
  return I.progs.filter(o => o.M.length || (o.p.imp || '').trim()).sort((a, b) => b.sc - a.sc).slice(0, 4).map(o => {
    const ix = X.L.find(x => x.PR.some(q => q.k === o.d.id + '|' + o.pi)), M = o.M.filter(m => !(m.k === 'ab' && m.d < 0 && !/غياب|تاخر|تسرب|تنمر|مخالف/.test(normName(m.l || ''))) && m.k !== 'dn').slice(0, 2);
    const vo = V.find(v => pfGS(pfGT(o.p.t), v.q) >= 2) || null, n = Math.max(1, +o.p.n || 0), ben = !o.p.benOff ? pfBen(o.p) : 0;
    return { o, ix, ch: ix ? `رفع مستوى «${ix.t}»` : `تحقيق أهداف مجال «${o.d.t}»`, act: `نُفّذ برنامج «${o.p.t.trim()}»${n > 1 ? ` ${pfN1(n, 'مرة', 'مرتين', 'مرة')}` : ''}${ben ? ` لـ${pfNum(ben)} مستفيد` : ''}${(o.p.who || '').trim() ? ` بإشراف ${o.p.who.trim()}` : ''}`, M, imp: (o.p.imp || '').trim(), vo, img: o.F.find(f => ((P.thumbs || {})[f.id] || [])[0]) };
  }).filter(s => s.M.length || s.imp);
}
function portStorySlides() { const L = pfStories(), TH = PO().thumbs || {}; if (!L.length) return []; const out = [];
  for (let k = 0; k < L.length; k += 2) out.push(`<h2 class="ps-h">قصص الأثر${k ? ' <small>(تابع)</small>' : ''}</h2><div class="pis${L.slice(k, k + 2).length === 1 ? ' one' : ''}">${L.slice(k, k + 2).map(s => `<div class="pis-c" style="--c:${s.o.d.c}">${s.img ? `<div class="pis-i" style="background-image:url(${(PF_HI[s.img.id] || TH[s.img.id])[0]})"></div>` : ''}<div class="pis-x"><h4>${esc(s.o.p.t)}</h4>
    <p><b>🎯 التحدي:</b> ${esc(s.ch)}</p><p><b>🛠️ التدخل:</b> ${esc(s.act)}</p>${s.M.length ? `<p><b>📈 الأثر:</b> ${esc(s.M.map(pfMetricTx).join('؛ '))}</p>` : ''}${s.imp ? `<p><b>✨ النتيجة:</b> ${esc(s.imp)}</p>` : ''}${s.vo ? `<blockquote>«${esc(s.vo.q)}»<small>— ${esc(s.vo.k || '')}${s.vo.n ? ' ' + esc(s.vo.n) : ''}</small></blockquote>` : ''}</div></div>`).join('')}</div>`);
  return out; }

/* ---------- ٨-ج) خريطة المدرسة الحرارية: كل موقع يتلوّن بقدر شواهده ---------- */
const PF_ZONES = [['🏫', 'الفصول الدراسية', /الفصول|القاعات الدراسيه|غرفه الصف|تهييه الفصول/], ['🔬', 'المعامل والمختبرات', /معمل|المعامل|مختبر/], ['📚', 'مصادر التعلم والمكتبة', /المكتبه|مصادر التعلم|غرفه المصادر/], ['🌳', 'الساحات والممرات', /الساحه|الساحات|الممرات|الفناء|تشجير/], ['⚽', 'الملاعب والصالة', /الملعب|الملاعب|الصاله الرياضيه|الصاله/], ['🕌', 'المصلى', /المصلي|المسجد|مصلي/], ['🍽️', 'المقصف', /المقصف|التغذيه|الكافتيريا/], ['🚻', 'دورات المياه', /دورات المياه|الحمامات|المغاسل/], ['🧯', 'أدوات السلامة والإخلاء', /طفايه|طفايات|الاخلاء|مخارج الطوارئ|الانذار|السلامه|احتماء/], ['🏥', 'العيادة والصحة', /العياده|الاسعافات|الموجه الصحي|الصحه/], ['🗂️', 'الإدارة والمكاتب', /مكتب المدير|المكاتب الاداريه|غرفه المعلمين|مكاتب الاداره|غرفه الاجتماعات/], ['🚪', 'المداخل والبوابات', /البوابه|المدخل|المداخل|بوابات/]];
function portHeatCard() { const P = PO(), live = P.files.filter(f => portDoms().some(d => d.id === f.dom)), tx = f => normName(String(f.name || '') + ' ' + String(f.txt || '').slice(0, 800));
  const Z = PF_ZONES.map(([ic, t, rx]) => { const F = live.filter(f => rx.test(tx(f))), rec = F.filter(f => pfFT(f) >= pfAcadStart()).length; return { ic, t, n: F.length, rec }; }), mx = Math.max(1, ...Z.map(z => z.n));
  return `<p class="hint">كل موقع في المدرسة يتلوّن بقدر شواهده (من أسماء الشواهد ونصوصها) — الرمادي موقع بلا شاهد يحتاج صورة.</p><div class="pht">${Z.map(z => { const a = z.n / mx, c = z.n ? `hsl(${150 - (1 - a) * 110},70%,${78 - a * 30}%)` : '#f1f5f9'; return `<div class="pht-z" style="background:${c}"><i>${z.ic}</i><b>${z.t}</b><small>${z.n ? pfN1(z.n, 'شاهد واحد', 'شاهدان', 'شاهد') + (z.rec < z.n ? ` · ${z.rec} هذا العام` : '') : 'بلا شاهد'}</small></div>`; }).join('')}</div>`; }

/* ---------- ٨-د) فيلم الدقيقتين: يُصنع على جهازك من أقوى الشواهد وأرقام الأثر ---------- */
async function pfFilm() {
  const P = PO(), I = pfIntel(), TH = P.thumbs || {}, W = 1280, Hh = 720, FPS = 24, c = document.createElement('canvas'); c.width = W; c.height = Hh; const x = c.getContext('2d');
  const mime = ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m)); if (!mime || !c.captureStream) return toast('صناعة الفيلم غير مدعومة في هذا المتصفح — جرّب Safari أو Chrome الحديث', true);
  const ld = u => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = u; });
  const top = I.top.concat(I.progs.flatMap(o => o.F)).filter((f, i, a) => a.indexOf(f) === i && (TH[f.id] || [])[0]).slice(0, 14);
  const sh = []; sh.push({ k: 't', a: esc0(P.title || 'ملف إنجاز المدرسة'), b: S.s.school || '', d: 6 });
  const X = pfStd(); sh.push({ k: 'n', L: [[X.cov, 'مؤشراً موثّقاً'], [P.files.length, 'شاهداً'], [I.progs.length, 'برنامجاً']], d: 6 });
  for (const f of top) { const im = await ld((PF_HI[f.id] || TH[f.id])[0]); if (im) sh.push({ k: 'i', im, a: pfStdCut(pfStdClean(String(f.name).replace(/\.[^.]+$/, '')), 60), b: pfPlace(f), d: 7 }); }
  I.metrics.slice(0, 3).forEach(m => sh.push({ k: 'm', a: pfMetricTx(m), b: m.o ? m.o.p.t : '', d: 6 }));
  sh.push({ k: 't', a: 'شكراً لكم', b: S.s.school || '', d: 5 }); let tot = sh.reduce((a, s) => a + s.d, 0); if (tot > 125) { const k = 125 / tot; sh.forEach(s => s.d = Math.max(4, s.d * k)); tot = sh.reduce((a, s) => a + s.d, 0); }
  const font = (s, w) => `${w || 700} ${s}px "Tajawal","IBM Plex Sans Arabic",system-ui,sans-serif`, txt = (t, y, s, col, w) => { x.font = font(s, w); x.fillStyle = col; x.textAlign = 'center'; x.direction = 'rtl'; x.fillText(t, W / 2, y); };
  const draw = (s, p) => { const e = Math.min(1, p * 3), fade = Math.min(1, (1 - p) * 6); x.globalAlpha = 1; x.fillStyle = '#0b3b5c'; x.fillRect(0, 0, W, Hh);
    if (s.k === 'i') { const z = 1.04 + p * .08, iw = s.im.width, ih = s.im.height, sc = Math.max(W / iw, Hh / ih) * z; x.globalAlpha = Math.min(e, fade); x.drawImage(s.im, (W - iw * sc) / 2, (Hh - ih * sc) / 2, iw * sc, ih * sc);
      const g = x.createLinearGradient(0, Hh * .55, 0, Hh); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.8)'); x.fillStyle = g; x.fillRect(0, Hh * .5, W, Hh * .5); txt(s.a, Hh - 92, 40, '#fff'); txt(s.b, Hh - 44, 26, '#a5f3fc', 500); }
    else { x.globalAlpha = Math.min(e, fade); const g = x.createLinearGradient(0, 0, W, Hh); g.addColorStop(0, '#0b3b5c'); g.addColorStop(1, '#0f766e'); x.fillStyle = g; x.fillRect(0, 0, W, Hh);
      if (s.k === 't') { txt(s.a, Hh / 2 - 10, 64, '#fff', 800); txt(s.b, Hh / 2 + 56, 32, '#99f6e4', 500); }
      if (s.k === 'n') s.L.forEach((q, i) => { const cx = W / 2 + (1 - i) * 380; x.font = font(96, 800); x.fillStyle = '#fde68a'; x.textAlign = 'center'; x.fillText(pfNum(Math.round(q[0] * Math.min(1, p * 2.2))), cx, Hh / 2); x.font = font(30, 500); x.fillStyle = '#e0f2fe'; x.fillText(q[1], cx, Hh / 2 + 56); });
      if (s.k === 'm') { txt('📈 أثر مقاس', Hh / 2 - 90, 34, '#99f6e4', 600); txt(s.a, Hh / 2, 46, '#fff', 800); txt(s.b, Hh / 2 + 64, 28, '#bae6fd', 500); } }
    x.globalAlpha = 1; x.fillStyle = 'rgba(255,255,255,.85)'; x.font = font(20, 600); x.textAlign = 'left'; x.fillText(S.s.school || '', 28, 40); };
  const st = c.captureStream(FPS), rec = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: 3500000 }), ch = []; rec.ondataavailable = e => e.data.size && ch.push(e.data);
  const done = new Promise(r => rec.onstop = r); rec.start(1000); PF_FILM = { p: 0, tot };
  for (const s of sh) { const t0 = performance.now(), ms = s.d * 1000; await new Promise(res => { const f = () => { const p = (performance.now() - t0) / ms; draw(s, Math.min(1, p)); PF_FILM.p += 0; if (p < 1) requestAnimationFrame(f); else res(); }; f(); }); PF_FILM.p += s.d; const el = document.getElementById('pfFilmP'); if (el) el.textContent = Math.round(PF_FILM.p / tot * 100) + '%'; }
  rec.stop(); await done; PF_FILM = null; const b = new Blob(ch, { type: mime.split(';')[0] }); download(b, `فيلم ملف الإنجاز.${/mp4/.test(mime) ? 'mp4' : 'webm'}`); toast('🎬 جاهز — فيلم ' + Math.round(tot) + ' ثانية'); render();
}
let PF_FILM = null; const esc0 = t => String(t || '');
function portFilmCard() { return `<p class="hint">فيلم قصير (نحو دقيقتين) يُصنع على جهازك من أقوى صور الشواهد وأرقام الأثر بانتقالات هادئة — للعرض في بداية الزيارة أو اليوم المفتوح. يُسجَّل بالزمن الحقيقي فأبقِ الصفحة مفتوحة حتى ينتهي.</p>${PF_FILM ? `<p class="pfm-p">🎬 جارٍ التسجيل… <b id="pfFilmP">0%</b></p>` : '<button type="button" class="btn pri" data-pa="filmGo">🎬 اصنع الفيلم</button>'}`; }

/* ---------- ٨-هـ) ملف المعلم المصغّر: مساهمات كل معلم في ملف المدرسة (أسماء فقط — بلا بيانات شخصية) ---------- */
function pfTeachers() { const P = PO(), N = (S.teachers || []).filter(Boolean), out = [];
  N.forEach(n => { const t = normName(n).replace(/(^|\s)(عبد|ابو)\s+/g, '$1$2').split(/\s+/).filter(w => w.length > 1 && !/^(بن|ابن|عبد|ال)$/.test(w)); if (t.length < 2) return; const k1 = t[0], kL = t[t.length - 1], has = s => { const z = normName(s || '').replace(/(^|\s)(عبد|ابو)\s+/g, '$1$2'); return z.includes(k1) && z.includes(kL); };
    const F = P.files.filter(f => has(f.name) || has(String(f.txt || '').slice(0, 600))), PR = portDoms().flatMap(d => d.pr.map((p, pi) => ({ d, p, pi }))).filter(o => (o.p.t || '').trim() && has(o.p.who));
    if (F.length || PR.length) out.push({ n, F, PR }); });
  return out.sort((a, b) => (b.F.length + b.PR.length * 2) - (a.F.length + a.PR.length * 2)); }
function portTchCard() { const L = pfTeachers(); if (!(S.teachers || []).length) return '<p class="pf-hint">أضف أسماء المعلمين في قائمة المعلمين بالتطبيق ليُستخرج لكل معلم ملف مساهماته.</p>';
  if (!L.length) return '<p class="pf-hint">لم تُرصد أسماء معلمين في أسماء الشواهد أو في «مسؤول البرنامج» بعد.</p>';
  return `<p class="hint">مساهمات كل معلم في ملف المدرسة: البرامج التي أشرف عليها والشواهد التي تحمل اسمه — تفيده في تقويم أدائه الوظيفي. أسماء فقط، بلا أي بيانات شخصية.</p><div class="ptc-l">${L.slice(0, 40).map(t => `<div><b>${esc(t.n)}</b><small>${t.PR.length ? pfN1(t.PR.length, 'برنامج واحد', 'برنامجان', 'برنامج') : ''}${t.PR.length && t.F.length ? ' · ' : ''}${t.F.length ? pfN1(t.F.length, 'شاهد واحد', 'شاهدان', 'شاهد') : ''}</small></div>`).join('')}</div>
    <div class="pst-rb"><b>🖨️ ملفات المعلمين المصغّرة</b><div><button type="button" class="btn sm pri" data-pa="tchRep" data-o="pdf">📄 PDF</button><button type="button" class="btn sm pri" data-pa="tchRep" data-o="word">📝 Word</button><button type="button" class="btn sm" data-pa="tchRep" data-o="pv">👁 معاينة</button></div></div>`; }
function portTchReport() { const L = pfTeachers(), sub = `${esc(S.s.school || '')} — مساهمات المعلمين في ملف إنجاز المدرسة`, pages = []; let cur = [], u = 0;
  L.forEach(t => { const rows = Math.max(t.PR.length, Math.min(8, t.F.length), 1); if (cur.length && u + rows + 2 > 20) { pages.push(cur); cur = []; u = 0; } cur.push(t); u += rows + 2; }); if (cur.length) pages.push(cur);
  return [{ land: false, pages: pages.map((pg, i) => title('ملفات المعلمين المصغّرة' + (i ? ' (تابع)' : ''), sub) + pg.map(t => T([[{ v: '👤 ' + esc(t.n), cs: 2, b: true, bg: '#eef2ff', al: 'right' }], [H('البرامج التي أشرف عليها', { w: '45%' }), H('الشواهد التي تحمل اسمه', { w: '55%' })], [{ v: t.PR.map(o => '• ' + esc(o.p.t) + ` <small>(${esc(o.d.t)})</small>`).join('<br>') || '—', al: 'right' }, { v: t.F.slice(0, 8).map(f => '• ' + esc(pfStdCut(pfStdClean(String(f.name).replace(/\.[^.]+$/, '')), 50))).join('<br>') + (t.F.length > 8 ? `<br><small>و${t.F.length - 8} أخرى</small>` : '') || '—', al: 'right', fs: '9.5pt' }]]) + sp(4)).join('')) }]; }

/* ---------- الربط بالواجهة والإخراج ---------- */
function portCards12(st, map, card) {
  if (st === 'ev') { map.sim = card('sim', '🎯 محاكي التقويم ومسافة التميز', portSimCard(), 'الدرجة المتوقعة لكل مؤشر ومجال · ماذا لو أضفت شاهداً؟ · ما يلزم لبلوغ «التميز»');
    map.gplan = card('gplan', '🗓️ خطة إغلاق الفجوات', portGapCard(), 'مهمة لكل فجوة بمسؤول وموعد — تُغلق وحدها عند رفع الشاهد');
    map.visit = card('visit', '🩺 فحص الجاهزية قبل الزيارة', portVisitCard(), 'مؤشر بلا شاهد حديث · برنامج بلا قياس أثر · صور مكررة أو ضعيفة');
    if (typeof portEvmCard === 'function') map.evm = card('evm', '🧾 الشواهد المطلوبة والتكليفات', portEvmCard(), 'كل شاهد مطلوب ومسؤوله ورابط رفعه وموعده — مواءم للدليل الاسترشادي وخطة التحسين');
    map.heat = card('heat', '🗺️ خريطة المدرسة الحرارية', portHeatCard(), 'كل موقع في المدرسة يتلوّن بقدر شواهده'); }
  if (st === 'out') { map.show = card('show', '🎤 وضع العرض للمقيّم والمساعد الصوتي', portShowCard(), 'عرض بملء الشاشة · فتح الشاهد بلمسة · أسئلة المقيّم المتوقعة وإجاباتها');
    map.film = card('film', '🎬 فيلم الدقيقتين', portFilmCard(), 'فيلم قصير من أقوى الشواهد وأرقام الأثر');
    map.tch = card('tch', '👤 ملفات المعلمين المصغّرة', portTchCard(), 'مساهمات كل معلم في ملف المدرسة');
    map.trend = (map.trend || '').replace('</section>', `<div class="pst-rb" style="margin-top:10px"><b>🖨️ تقرير مقارنة الفصول</b><div><button type="button" class="btn sm pri" data-pa="tmRep" data-o="pdf">📄 PDF</button><button type="button" class="btn sm pri" data-pa="tmRep" data-o="word">📝 Word</button><button type="button" class="btn sm" data-pa="tmRep" data-o="pv">👁 معاينة</button></div></div></section>`); }
}
const pfOut = (G, nm, o) => { if (o === 'word') return wordDoc(G, nm); if (o === 'pdf') { toast('⏳ يُجهَّز ملف PDF…'); return downloadPdf(G, nm); } openPreview(G, nm); };
document.addEventListener('click', e => { const b = e.target.closest('[data-pa]'); if (!b) return; const a = b.dataset.pa;
  if (PF_SHOW && b.closest('#pfShow')) { if (a === 'swX') { PF_SHOW = null; try { speechSynthesis.cancel(); } catch (x) { } try { document.fullscreenElement && document.exitFullscreen(); } catch (x) { } pfShowDraw(); }
    if (a === 'swNext') pfShowGo(PF_SHOW.i + 1); if (a === 'swPrev') pfShowGo(PF_SHOW.i - 1); if (a === 'swMic') pfShowMic(); if (a === 'swOpen') pfLbx(b.dataset.id);
    if (a === 'swGo') pfShowGo(PF_SHOW.sl.findIndex(s => s.k === 'ind' && s.x.id === b.dataset.id)); if (a === 'swSay') { const s = PF_SHOW.sl[PF_SHOW.i]; pfSay(PF_QB[s.x.id] + ' ' + pfAnswer(s.x)); } return; }
  if (b.closest('#pfWk')) { const el = document.getElementById('pfWk'); if (a === 'wkShare') { const t = el.innerText.replace(/📤 مشاركة|حسناً/g, '').trim(); if (navigator.share) navigator.share({ text: t }).catch(() => { }); else { navigator.clipboard && navigator.clipboard.writeText(t); toast('نُسخ الملخص'); } } if (a === 'wkX') el.remove(); return; }
  if (TAB !== 'port') return;
  if (a === 'swOpen0') return pfShowOpen(); if (a === 'filmGo') { if (PF_FILM) return; PF_FILM = { p: 0 }; render(); pfFilm().catch(x => { PF_FILM = null; render(); toast('تعذّر صنع الفيلم: ' + (x.message || x), true); }); return; }
  if (a === 'goCard') return portGoCard(b.dataset.k);
  if (a === 'gpRep') { const O = pfGapOpt(); return pfOut(portGapReport(), fname('خطة إغلاق الفجوات' + (O.by === 'who' && O.who ? ' - ' + O.who : O.by === 'who' ? ' حسب المسؤول' : '')), b.dataset.o); } if (a === 'qbRep') return pfOut(portQbReport(), fname('بنك الأسئلة المتوقعة'), b.dataset.o);
  if (a === 'tmRep') return pfOut(portTermReport(), fname('مقارنة الفصول الدراسية'), b.dataset.o); if (a === 'tchRep') return pfOut(portTchReport(), fname('ملفات المعلمين المصغرة'), b.dataset.o); });
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset || !/^gp(By|WhoSel|PP)$/.test(el.dataset.pa || '')) return; const O = pfGapOpt(), y = scrollY;
  if (el.dataset.pa === 'gpBy') { O.by = el.value === 'who' ? 'who' : 'ind'; if (O.by === 'ind') O.who = ''; } if (el.dataset.pa === 'gpWhoSel') O.who = el.value; if (el.dataset.pa === 'gpPP') O.pp = el.checked ? 1 : 0; save(); render(); scrollTo(0, y); });
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset || !/^gp(Who|Due)$/.test(el.dataset.pa || '')) return; const P = PO(), g = (P.gp || {})[el.dataset.id]; if (!g) return;
  if (el.dataset.pa === 'gpWho') g.who = el.value.trim() || g.who; else { const t = new Date(el.value).getTime(); if (t) g.due = t; } save(); const y = scrollY; render(); scrollTo(0, y); });
/* ربط: تحسين الصور في الإخراج عالي الدقة، وQR على كل شاهد مطبوع، والملخص الأسبوعي */
if (typeof pfBlobCanvas === 'function') { const _bc = pfBlobCanvas; pfBlobCanvas = async function (b, mx) { const c = await _bc(b, mx); return (mx || 0) >= 2000 && PO().enh !== 0 ? pfEnhance(c) : c; }; }
if (typeof pfEvItem === 'function') { const _ei = pfEvItem; pfEvItem = function (x, cls) { const h = _ei(x, cls); try { if (!x.f || !x.f.up || x.k || PO().qrEv === 0) return h; return h + `<i class="pqr">${portQR(PF_ORIGIN() + '/api/sync?pf=' + x.f.id, 64, '#0f172a')}</i>`; } catch (e) { return h; } }; }
if (typeof render === 'function') { const _r12 = render; render = function () { const r = _r12.apply(this, arguments); try { if (TAB === 'port') setTimeout(pfWeeklyCheck, 2500); } catch (e) { } return r; }; }
