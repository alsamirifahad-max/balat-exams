/* ===================== 🏆 ملف الإنجاز — الحزمة التاسعة: النقل الذكي وباني المجالات =====================
   ١ «🎯 لوحة النقل»: اقتراحات ذكية بنسبة الملاءمة · بحث فوري · آخر الوجهات · كل المجالات وبرامجها · إنشاء برنامج أو مجال أثناء النقل · تراجع
   ٢ «🧩 باني المجالات»: مجال جديد (اسم مقترح، رمز، لون) وضمّ برامج موجودة إليه بشواهدها، أو ضمّ برامج لمجال قائم
   ٣ نقل برنامج كامل بين المجالات (بشواهده وتفاصيله)، وحذف المجال لا يُضيّع شواهده */

const PF_DCOL = ['#1d4ed8', '#0f766e', '#7c3aed', '#0891b2', '#ea580c', '#16a34a', '#ca8a04', '#db2777', '#e11d48', '#0e7490', '#4338ca', '#65a30d'];
const PF_DSUG = [['الشراكة المجتمعية', '🤝'], ['الصحة المدرسية', '🩺'], ['التحول الرقمي', '💻'], ['القيم والمواطنة', '🇸🇦'], ['الموهبة والإبداع', '🌟'], ['الجودة والتميز', '🏆'], ['الأمن والسلامة', '🛡️'], ['القراءة والمكتبة', '📖'], ['البحث العلمي', '🧪'], ['الإعلام المدرسي', '📣']];
const pfPlName = (dom, prog) => { const d = PO().doms.find(x => x.id === dom); return d ? (prog >= 0 && d.pr[prog] ? d.pr[prog].t : d.t + ' — عام') : 'بلا مجال'; };
/* شواهد بلا مجال (أو مجالها محذوف/مخفي): لا تظهر في الملف — يجب ألا تبقى خفية */
function pfGenFiles() { const P = PO(); return P.files.filter(f => f.dom === 'gen' || !P.doms.some(d => d.id === f.dom)); }
const pfFitPct = s => Math.max(8, Math.min(98, Math.round(100 * (1 - Math.exp(-s / 11)))));

/* ---------- نقل برنامج كامل إلى مجال آخر (بشواهده وتفاصيله وروابط خريطة الأثر) ---------- */
function portMoveProg(fromId, pi, toId) {
  const P = PO(), A = P.doms.find(d => d.id === fromId), B = P.doms.find(d => d.id === toId); if (!A || !B || A === B || !A.pr[pi]) return -1;
  const pr = A.pr.splice(pi, 1)[0]; let j = B.pr.findIndex(p => !(p.t || '').trim() && !P.files.some(f => f.dom === B.id && f.prog === B.pr.indexOf(p)));
  if (j >= 0) B.pr[j] = pr; else { B.pr.push(pr); j = B.pr.length - 1; }
  P.files.forEach(f => { if (f.dom !== fromId) return; if (f.prog === pi) { f.dom = toId; f.prog = j; } else if (f.prog > pi) f.prog--; });
  if (P.gmap) Object.keys(P.gmap).forEach(g => { P.gmap[g] = (P.gmap[g] || []).map(k => { const [dd, pp] = k.split('|'); if (dd !== fromId) return k; return +pp === pi ? toId + '|' + j : +pp > pi ? dd + '|' + (+pp - 1) : k; }); });
  if (!A.pr.length) A.pr.push({ t: '', n: '', who: '' }); try { PORT_PD = {}; } catch (e) { }
  if (P.files.some(f => f.dom === toId) && !B.pub) B.pub = pid(); return j;
}
const pfSnapPlace = () => { const P = PO(); return JSON.stringify({ doms: P.doms, f: P.files.map(f => [f.id, f.dom, f.prog]), gmap: P.gmap || null }); };
function pfRestorePlace(s) { const P = PO(), o = JSON.parse(s); P.doms = o.doms; o.f.forEach(([id, d, p]) => { const f = P.files.find(x => x.id === id); if (f) { f.dom = d; f.prog = p; } }); P.gmap = o.gmap; save(); render(); }

/* ========== ١) لوحة النقل الذكية ========== */
let PF_MV = null;
function pfMoveOpen(ids, back) {
  const P = PO(); ids = (ids || []).filter(id => P.files.some(f => f.id === id)); if (!ids.length) return;
  /* الاقتراحات: نجمع درجات المحرّك لكل الملفات المحددة (إجماع)، ونستبعد مكانها الحالي */
  const agg = {}; ids.forEach(id => { const f = P.files.find(x => x.id === id), c = pfClassify2(f.name, f.txt || '', null); (c.top || []).forEach(o => { const k = o.dom + '|' + o.prog; agg[k] = (agg[k] || 0) + o.s / ids.length; }); });
  const cur = ids.length === 1 ? (f => f.dom + '|' + f.prog)(P.files.find(f => f.id === ids[0])) : '';
  const sug = Object.entries(agg).filter(([k, s]) => k !== cur && s > 1.5 && P.doms.some(d => d.id === k.split('|')[0])).sort((a, b) => b[1] - a[1]).map(([k, s]) => ({ k, s })).filter((o, i, A) => !/\|-1$/.test(o.k) || !A.some(x => !/\|-1$/.test(x.k) && x.k.split('|')[0] === o.k.split('|')[0])).slice(0, 3);
  PF_MV = { ids, q: '', sug, back: back || null, open: {}, newIn: '' };
  let ov = document.getElementById('pfMv'); if (!ov) { ov = document.createElement('div'); ov.id = 'pfMv'; document.body.appendChild(ov); } ov.hidden = false; pfMoveDraw();
  setTimeout(() => { const i = document.getElementById('pfMvQ'); if (i && matchMedia('(min-width:700px)').matches) i.focus(); }, 60);
}
function pfMoveDraw() {
  const ov = document.getElementById('pfMv'); if (!ov || ov.hidden || !PF_MV) return; const P = PO(), M = PF_MV, TH = P.thumbs || {}, F = M.ids.map(id => P.files.find(f => f.id === id)).filter(Boolean);
  const cnt = (d, pi) => P.files.filter(f => f.dom === d && f.prog === pi).length, here = k => F.length === 1 && F[0].dom + '|' + F[0].prog === k;
  const toks = normName(M.q).toLowerCase().split(' ').filter(Boolean), hit = t => toks.every(w => normName(t).toLowerCase().includes(w));
  const dest = (d, pi, lbl) => { const k = d.id + '|' + pi; return `<button type="button" class="pmv-d${here(k) ? ' cur' : ''}" data-mv="go" data-k="${k}" style="--dc:${d.c}">${esc(lbl)}<small>${here(k) ? 'هنا الآن' : cnt(d.id, pi) || ''}</small></button>`; };
  const rec = (P.mvRecent || []).filter(k => { const [dd, pp] = k.split('|'), d = P.doms.find(x => x.id === dd); return d && (+pp < 0 || d.pr[+pp]) && !here(k); }).slice(0, 4);
  const tree = P.doms.map(d => { const prs = d.pr.map((p, pi) => ({ p, pi })).filter(o => (o.p.t || '').trim()), dHit = toks.length && hit(d.t), L = toks.length ? prs.filter(o => dHit || hit(o.p.t)) : prs; if (toks.length && !L.length && !dHit) return '';
    const open = toks.length || M.open[d.id] || F.some(f => f.dom === d.id);
    return `<div class="pmv-dm${open ? ' open' : ''}${d.on === false ? ' off' : ''}" style="--dc:${d.c}"><button type="button" class="pmv-dh" data-mv="tog" data-d="${d.id}"><span>${d.ic}</span><b>${esc(d.t)}</b><small>${prs.length} برامج · ${P.files.filter(f => f.dom === d.id).length} شاهداً${d.on === false ? ' · مخفي' : ''}</small><i>${open ? '▴' : '▾'}</i></button>
      ${open ? `<div class="pmv-ps">${L.map(o => dest(d, o.pi, o.p.t)).join('')}${dest(d, -1, '📂 شواهد عامة للمجال')}
        ${M.newIn === d.id ? `<div class="pmv-new"><input class="in sm" id="pfMvNP" placeholder="اسم البرنامج الجديد…" value="${esc(M.q)}"><button type="button" class="btn sm pri" data-mv="newP" data-d="${d.id}">＋ أنشئ وانقل</button></div>` : `<button type="button" class="pmv-add" data-mv="newIn" data-d="${d.id}">＋ برنامج جديد هنا</button>`}</div>` : ''}</div>`; }).join('');
  const th = F.slice(0, 4).map(f => { const t = (TH[f.id] || [])[0]; return `<span class="pmv-th"${t ? ` style="background-image:url(${t})"` : ''}>${t ? '' : PF_IC(f.type || f.name)}</span>`; }).join('');
  ov.innerHTML = `<div class="pmv-box"><div class="pmv-hd"><div class="pmv-ths">${th}</div><div class="pmv-tt"><b>🎯 ${F.length === 1 ? 'نقل الشاهد' : 'نقل ' + F.length + ' شواهد'}</b><small>${F.length === 1 ? esc(String(F[0].name).replace(/\.[^.]+$/, '').slice(0, 60)) + ' · الآن في: ' + esc(pfPlName(F[0].dom, F[0].prog)) : 'اختر الوجهة لها جميعاً'}</small></div><button type="button" class="pfr-x" data-mv="x" title="إغلاق">✕</button></div>
    <div class="pmv-b">
      ${M.sug.length && !toks.length ? `<div class="pmv-sec"><b>🪄 اقتراحات ذكية <small>من قراءة محتوى ${F.length === 1 ? 'الشاهد' : 'الشواهد'}</small></b><div class="pmv-sg">${M.sug.map((o, i) => { const [dd, pp] = o.k.split('|'), d = P.doms.find(x => x.id === dd), fit = pfFitPct(o.s); return `<button type="button" class="pmv-s${i ? '' : ' best'}" data-mv="go" data-k="${o.k}" style="--dc:${d.c}"><span>${d.ic}</span><div><b>${esc(+pp >= 0 && d.pr[+pp] ? d.pr[+pp].t : 'شواهد عامة')}</b><small>${esc(d.t)}</small><i style="--w:${fit}%"></i></div><em>${fit}%</em></button>`; }).join('')}</div></div>` : ''}
      <div class="pmv-q"><input class="in" id="pfMvQ" placeholder="🔎 ابحث عن برنامج أو مجال… (مثال: شراكة، زيارات، قدرات)" value="${esc(M.q)}" autocomplete="off"></div>
      ${rec.length && !toks.length ? `<div class="pmv-sec"><b>🕘 آخر الوجهات</b><div class="pmv-rc">${rec.map(k => { const [dd, pp] = k.split('|'), d = P.doms.find(x => x.id === dd); return dest(d, +pp, (+pp >= 0 ? d.pr[+pp].t : d.t + ' — عام')); }).join('')}</div></div>` : ''}
      <div class="pmv-sec"><b>${toks.length ? '🔎 النتائج' : '🗂️ كل المجالات'}</b><div class="pmv-tr">${tree || `<div class="pmv-emp">لا يوجد برنامج بهذا الاسم — <button type="button" class="btn sm pri" data-mv="newDom">＋ أنشئ مجالاً «${esc(M.q)}»</button></div>`}</div></div>
    </div>
    <div class="pmv-ft"><button type="button" class="btn sm" data-mv="newDom">🧩 مجال جديد…</button><button type="button" class="btn sm ghost" data-mv="go" data-k="gen|-1">📁 بلا مجال</button><span class="mut">التراجع متاح بعد النقل</span></div></div>`;
}
function pfMoveTo(k) {
  const P = PO(), M = PF_MV; if (!M) return; const [dm, pr0] = k.split('|'), pr = +pr0, before = M.ids.map(id => { const f = P.files.find(x => x.id === id); return f && [id, f.dom, f.prog]; }).filter(Boolean);
  M.ids.forEach(id => { const f = P.files.find(x => x.id === id); if (f) { f.dom = dm; f.prog = dm === 'gen' ? -1 : pr; f.auto = 0; f.conf = 3; pfLearn(f); } });
  const d = P.doms.find(x => x.id === dm); if (d && !d.pub) d.pub = pid();
  if (dm !== 'gen') { P.mvRecent = [k, ...(P.mvRecent || []).filter(x => x !== k)].slice(0, 6); }
  save(); document.getElementById('pfMv').hidden = true; const back = M.back; PF_MV = null; render(); pfPublish(); if (back) back();
  pfToastU(`🎯 نُقل ${before.length === 1 ? 'الشاهد' : before.length + ' شواهد'} إلى «${pfPlName(dm, pr)}» — وتعلّمتُ ذلك`, () => { before.forEach(([id, d0, p0]) => { const f = P.files.find(x => x.id === id); if (f) { f.dom = d0; f.prog = p0; } }); save(); render(); if (back) back(); });
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#pfMv [data-mv]'); if (!b) { const ov = e.target.id === 'pfMv' && e.target; if (ov) { ov.hidden = true; PF_MV = null; } return; }
  const M = PF_MV, P = PO(), r = b.dataset.mv; if (!M) return;
  if (r === 'x') { document.getElementById('pfMv').hidden = true; PF_MV = null; return; }
  if (r === 'go') return pfMoveTo(b.dataset.k);
  if (r === 'tog') { M.open[b.dataset.d] = !M.open[b.dataset.d]; }
  if (r === 'newIn') { M.newIn = b.dataset.d; M.open[b.dataset.d] = 1; pfMoveDraw(); setTimeout(() => { const i = document.getElementById('pfMvNP'); if (i) i.focus(); }, 30); return; }
  if (r === 'newP') { const t = (document.getElementById('pfMvNP') || {}).value || ''; if (!t.trim()) return toast('اكتب اسم البرنامج', true); const d = P.doms.find(x => x.id === b.dataset.d); let j = d.pr.findIndex(p => !(p.t || '').trim()); if (j >= 0) d.pr[j].t = t.trim(); else { d.pr.push({ t: t.trim(), n: '', who: '' }); j = d.pr.length - 1; } save(); return pfMoveTo(d.id + '|' + j); }
  if (r === 'newDom') { const ids = M.ids, q = M.q; document.getElementById('pfMv').hidden = true; return pfDomBuild({ name: q, then: id => pfMoveOpen(ids, M.back) }); }
  pfMoveDraw(); });
document.addEventListener('input', e => { if (e.target.id !== 'pfMvQ' || !PF_MV) return; PF_MV.q = e.target.value; const pos = e.target.selectionStart; pfMoveDraw(); const i = document.getElementById('pfMvQ'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (x) { } } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && PF_MV) { document.getElementById('pfMv').hidden = true; PF_MV = null; } if (e.key === 'Enter' && e.target.id === 'pfMvNP') { const b = document.querySelector('#pfMv [data-mv="newP"]'); if (b) b.click(); }
  if (e.key === 'Enter' && e.target.id === 'pfMvQ' && PF_MV) { const b = document.querySelector('#pfMv .pmv-tr [data-mv="go"]:not(.cur)'); if (b) b.click(); } });

/* ========== ٢) باني المجالات ========== */
let PF_DB = null;
function pfDomBuild(o) {
  o = o || {}; const P = PO(), ed = o.dom ? P.doms.find(d => d.id === o.dom) : null, used = new Set(P.doms.map(d => d.c));
  PF_DB = { ed: ed ? ed.id : '', name: ed ? ed.t : (o.name || ''), ic: ed ? ed.ic : '🌟', c: ed ? ed.c : (PF_DCOL.find(c => !used.has(c)) || '#0e7490'), ax: ed ? ed.ax.join('\n') : '', sel: new Set(), q: '', newP: '', then: o.then || null, auto: !ed };
  if (PF_DB.name && !ed) pfDbAutoPick();
  let ov = document.getElementById('pfDb'); if (!ov) { ov = document.createElement('div'); ov.id = 'pfDb'; document.body.appendChild(ov); } ov.hidden = false; pfDbDraw();
  setTimeout(() => { const i = document.getElementById(ed ? 'pfDbQ' : 'pfDbN'); if (i && !ed) i.focus(); }, 60);
}
/* اقتراح البرامج المناسبة للاسم المكتوب: تشابه الكلمات + المعرفة التربوية */
function pfDbScore(name, p, d) { const T = pfToks(name); let s = pfScore(T, p.t) * 2 + pfScore(T, d.t) * .5; const L = pfLexScore('', name); Object.entries(L).forEach(([k, v]) => { const [dd, pp] = k.split('|'); if (dd === d.id && +pp === d.pr.indexOf(p)) s += v * .5; }); return s; }
function pfDbAutoPick() { const P = PO(), B = PF_DB; if (!B.auto || B.ed) return; B.sel.clear(); if (normName(B.name).length < 3) return; P.doms.forEach(d => d.pr.forEach((p, pi) => { if ((p.t || '').trim() && pfDbScore(B.name, p, d) >= 6) B.sel.add(d.id + '|' + pi); })); }
function pfDbDraw() {
  const ov = document.getElementById('pfDb'); if (!ov || ov.hidden || !PF_DB) return; const P = PO(), B = PF_DB, toks = normName(B.q).toLowerCase().split(' ').filter(Boolean), hit = t => toks.every(w => normName(t).toLowerCase().includes(w));
  const progs = P.doms.filter(d => d.id !== B.ed).map(d => ({ d, L: d.pr.map((p, pi) => ({ p, pi })).filter(o => (o.p.t || '').trim() && (!toks.length || hit(o.p.t) || hit(d.t))) })).filter(x => x.L.length);
  const nF = [...B.sel].reduce((a, k) => { const [dd, pp] = k.split('|'); return a + P.files.filter(f => f.dom === dd && f.prog === +pp).length; }, 0);
  ov.innerHTML = `<div class="pmv-box pdb" style="--dc:${B.c}"><div class="pmv-hd"><span class="pdb-ic">${B.ic}</span><div class="pmv-tt"><b>${B.ed ? '🔗 ضمّ برامج إلى «' + esc(B.name) + '»' : '🧩 مجال جديد'}</b><small>${B.ed ? 'اختر برامج من مجالات أخرى لتنتقل إليه بشواهدها' : 'سمِّه، اختر رمزه ولونه، ثم اربطه ببرامج موجودة إن شئت'}</small></div><button type="button" class="pfr-x" data-db="x">✕</button></div>
    <div class="pmv-b">${B.ed ? '' : `
      <div class="pmv-sec"><b>اسم المجال</b><input class="in" id="pfDbN" value="${esc(B.name)}" placeholder="مثال: الشراكة المجتمعية" autocomplete="off">
        <div class="pdb-sg">${PF_DSUG.filter(([t]) => !P.doms.some(d => normName(d.t) === normName(t))).slice(0, 8).map(([t, i]) => `<button type="button" class="pdb-chip${normName(B.name) === normName(t) ? ' on' : ''}" data-db="sug" data-t="${esc(t)}" data-i="${i}">${i} ${esc(t)}</button>`).join('')}</div></div>
      <div class="pmv-sec"><b>الرمز واللون</b><div class="pdb-ics">${PORT_ICONS.concat(['🤝', '🩺', '🇸🇦', '📖', '📣', '🏆', '🎨', '⚽', '🌍', '🧠']).filter((x, i, A) => A.indexOf(x) === i).map(i => `<button type="button" class="pdb-i${B.ic === i ? ' on' : ''}" data-db="ic" data-v="${i}">${i}</button>`).join('')}</div>
        <div class="pdb-cs">${PF_DCOL.map(c => `<button type="button" class="pdb-c${B.c === c ? ' on' : ''}" data-db="c" data-v="${c}" style="background:${c}"></button>`).join('')}<label class="pdb-c pdb-cu" title="لون آخر"><input type="color" id="pfDbC" value="${B.c}">🎨</label></div></div>
      <div class="pmv-sec"><b>محاور التنفيذ <small>(اختياري — محور في كل سطر)</small></b><textarea class="in" id="pfDbAx" rows="2" placeholder="مثال: بناء شراكات فاعلة مع مؤسسات المجتمع">${esc(B.ax)}</textarea></div>`}
      <div class="pmv-sec"><b>🔗 ربط برامج موجودة <small>${B.sel.size ? `· ${B.sel.size} محدد (${nF} شاهداً تنتقل معها)` : '· اختياري'}</small></b>${!B.ed && B.sel.size && B.auto ? '<p class="hint">🪄 اخترتُ لك البرامج المرتبطة بالاسم — عدّل كما تشاء</p>' : ''}
        <input class="in sm" id="pfDbQ" placeholder="🔎 ابحث في البرامج…" value="${esc(B.q)}" autocomplete="off">
        <div class="pdb-pl">${progs.map(({ d, L }) => `<div class="pdb-g" style="--gc:${d.c}"><small>${d.ic} ${esc(d.t)}</small>${L.map(({ p, pi }) => { const k = d.id + '|' + pi, n = P.files.filter(f => f.dom === d.id && f.prog === pi).length; return `<button type="button" class="pdb-p${B.sel.has(k) ? ' on' : ''}" data-db="p" data-k="${k}"><i>${B.sel.has(k) ? '✓' : ''}</i>${esc(p.t)}${n ? `<em>📎 ${n}</em>` : ''}</button>`; }).join('')}</div>`).join('') || '<p class="hint">لا نتائج</p>'}</div></div>
      <div class="pmv-sec"><b>＋ برامج جديدة <small>(اختياري — برنامج في كل سطر)</small></b><textarea class="in" id="pfDbNP" rows="2" placeholder="مثال: زيارة مجمع ندى ناصر الطبي">${esc(B.newP)}</textarea></div>
    </div>
    <div class="pmv-ft"><button type="button" class="btn pri" data-db="ok">${B.ed ? '🔗 ضمّ البرامج' : '✓ إنشاء المجال'}</button><button type="button" class="btn ghost" data-db="x">إلغاء</button><span class="mut">التراجع متاح بعدها</span></div></div>`;
}
function pfDbCommit() {
  const P = PO(), B = PF_DB; const nm = (B.name || '').trim(); if (!B.ed && !nm) { toast('اكتب اسم المجال', true); const i = document.getElementById('pfDbN'); if (i) i.focus(); return; }
  if (!B.ed && P.doms.some(d => normName(d.t) === normName(nm))) { const ex = P.doms.find(d => normName(d.t) === normName(nm)); if (!confirm(`يوجد مجال باسم «${ex.t}» — أضمّ البرامج المختارة إليه بدل إنشاء مجال مكرر؟`)) return; B.ed = ex.id; }
  const snap = pfSnapPlace(); let d = B.ed ? P.doms.find(x => x.id === B.ed) : null;
  if (!d) { d = { id: 'd' + Date.now().toString(36), t: nm, c: B.c, ic: B.ic, on: true, ax: B.ax.split('\n').map(s => s.trim()).filter(Boolean), pr: [], url: '', pub: '' }; P.doms.push(d); }
  /* نقل البرامج المختارة: من الأعلى فهرساً للأدنى داخل كل مجال كي لا تختل الفهارس */
  const sel = [...B.sel].map(k => k.split('|')).map(([dd, pp]) => [dd, +pp]).sort((a, b) => a[0] === b[0] ? b[1] - a[1] : 0); let moved = 0, files = 0;
  sel.forEach(([dd, pp]) => { files += P.files.filter(f => f.dom === dd && f.prog === pp).length; if (portMoveProg(dd, pp, d.id) >= 0) moved++; });
  B.newP.split('\n').map(s => s.trim()).filter(Boolean).forEach(t => { if (!d.pr.some(p => normName(p.t || '') === normName(t))) d.pr.push({ t, n: '', who: '' }); });
  if (!d.pr.length) d.pr.push({ t: '', n: '', who: '' });
  try { PORT_OPEN[d.id] = 1; } catch (e) { } save(); document.getElementById('pfDb').hidden = true; const then = B.then, isNew = !B.ed; PF_DB = null; render(); pfPublish();
  pfToastU(`${isNew ? '🧩 أُنشئ مجال «' + d.t + '»' : '🔗 ضُمّت البرامج إلى «' + d.t + '»'}${moved ? ` · ${moved} برامج${files ? ' بـ' + files + ' شاهداً' : ''}` : ''}`, () => pfRestorePlace(snap));
  if (then) then(d.id);
  setTimeout(() => { const el = document.querySelector(`.pf-dom[data-dom="${d.id}"]`); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 120);
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#pfDb [data-db]'); if (!b) { if (e.target.id === 'pfDb') { e.target.hidden = true; PF_DB = null; } return; } const B = PF_DB, r = b.dataset.db; if (!B) return;
  if (r === 'x') { document.getElementById('pfDb').hidden = true; PF_DB = null; return; }
  if (r === 'ok') return pfDbCommit();
  if (r === 'sug') { B.name = b.dataset.t; B.ic = b.dataset.i; B.auto = true; pfDbAutoPick(); }
  if (r === 'ic') B.ic = b.dataset.v;
  if (r === 'c') B.c = b.dataset.v;
  if (r === 'p') { const k = b.dataset.k; B.sel.has(k) ? B.sel.delete(k) : B.sel.add(k); B.auto = false; }
  pfDbDraw(); });
document.addEventListener('input', e => { const B = PF_DB; if (!B) return; const id = e.target.id, keep = () => { const pos = e.target.selectionStart; pfDbDraw(); const i = document.getElementById(id); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (x) { } } };
  if (id === 'pfDbN') { B.name = e.target.value; clearTimeout(window.PF_DBT); window.PF_DBT = setTimeout(() => { if (!PF_DB) return; pfDbAutoPick(); keep(); }, 350); }
  if (id === 'pfDbQ') { B.q = e.target.value; keep(); }
  if (id === 'pfDbAx') B.ax = e.target.value;
  if (id === 'pfDbNP') B.newP = e.target.value;
  if (id === 'pfDbC') { B.c = e.target.value; pfDbDraw(); } });

/* ========== ٣) نقاط الدخول ========== */
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pa="mvSheet"],[data-pa="domBuild"],[data-pa="domLink"],[data-pa="genFix"],[data-g="mvs"],[data-r="mvs"]'); if (!b) return; e.preventDefault(); e.stopPropagation();
  const a = b.dataset.pa || b.dataset.g || b.dataset.r;
  if (a === 'mvSheet') pfMoveOpen([b.dataset.id]);
  if (a === 'domBuild') pfDomBuild();
  if (a === 'genFix') { const g = pfGenFiles().map(f => f.id); if (g.length) pfRevOpen(g); }
  if (a === 'domLink') pfDomBuild({ dom: b.dataset.id });
  if (a === 'mvs' && b.dataset.g) { const ids = [...(PF_G ? PF_G.sel : [])]; if (ids.length) pfMoveOpen(ids, () => { if (PF_G) PF_G.sel.clear(); pfGalDraw(); }); }
  if (a === 'mvs' && b.dataset.r) pfMoveOpen([b.dataset.id], () => pfRevDraw()); }, true);
/* نقل برنامج كامل من جدول البرامج */
document.addEventListener('change', e => { const el = e.target; if (!el.dataset || el.dataset.pa !== 'prMv' || !el.value) return; const P = PO(), from = el.dataset.dom, pi = +el.dataset.pi, to = el.value, d0 = P.doms.find(d => d.id === from), t = d0 && d0.pr[pi] ? d0.pr[pi].t : '', snap = pfSnapPlace();
  const j = portMoveProg(from, pi, to); if (j < 0) return; const d = P.doms.find(x => x.id === to); try { PORT_OPEN[to] = 1; } catch (x) { } save(); render(); pfPublish(); pfToastU(`↪️ نُقل برنامج «${t}» بشواهده إلى «${d.t}»`, () => pfRestorePlace(snap)); });
