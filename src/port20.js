/* ===================== 🎯 مركز المتابعة والجودة (port20) =====================
   يكمّل خزانة الشواهد: حالة «مكتمل جزئياً» بحدٍّ أدنى مرن، وأنواع الشواهد (تخطيط/تنفيذ/أثر)،
   ومتابعة المكلفين بنسبٍ وإشعارات مطبوعة وسجل تذكير، وأدوات الجودة والجاهزية والتوثيق. */
const KH_DAY = 864e5;
const KH_ST = [['ok', '✅', 'مكتمل', '#16a34a'], ['part', '◐', 'مكتمل جزئياً', '#d97706'], ['inb', '📥', 'وصل — بانتظار مراجعتك', '#2563eb'], ['fix', '↩', 'يحتاج تعديل', '#ea580c'], ['miss', '⏳', 'لم يُرسل', '#94a3b8'], ['late', '🔴', 'متأخر', '#dc2626']];
const KH_STM = {}; KH_ST.forEach(z => { KH_STM[z[0]] = z; });
const KH_PRE = { lack: ['part', 'fix', 'miss', 'late'], miss: ['miss', 'late'], part: ['part'], got: ['ok', 'part', 'inb', 'fix'], all: KH_ST.map(z => z[0]) };
const KH_TY = { p: ['📐', 'تخطيط', '#7c3aed'], e: ['⚙️', 'تنفيذ', '#0891b2'], i: ['📈', 'أثر', '#16a34a'] };
const KH_TYX = { p: 'خطة البرنامج أو جدوله الزمني', e: 'تقرير تنفيذ أو صور أو كشف حضور', i: 'نتائج قبل/بعد أو استبانة أو مقارنة أرقام' };
const KH_ONE = /^(قرار|شهادة)|الخطة التشغيلية المعتمدة|الشهادات الصحية/;
KZ_ST.part = ['◐', 'مكتمل جزئياً', '#d97706'];

/* ---------- أدوات صغيرة ---------- */
const khSt = it => it.stx || it.st;
const khPc = (a, n) => n ? Math.round(a / n * 100) : 0;
const khN = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : (n % 100 >= 3 && n % 100 <= 10) ? few : many;
const khWho = n => khN(n, 'مسؤول', 'مسؤولان', 'مسؤولين', 'مسؤولاً');
const khAgo = t => { const d = Math.floor((Date.now() - t) / KH_DAY); return d <= 0 ? 'اليوم' : d === 1 ? 'أمس' : d === 2 ? 'قبل يومين' : d <= 10 ? `قبل ${d} أيام` : `قبل ${d} يوماً`; };
const khDays = n => n === 1 ? 'يوم' : n === 2 ? 'يومان' : (n >= 3 && n <= 10) ? `${n} أيام` : `${n} يوماً`;
const khIso = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const khTs = iso => { const t = new Date(iso + 'T12:00:00').getTime(); return isFinite(t) ? t : 0; };
const khOpt = (v, cur, t) => `<option value="${esc(String(v))}"${String(v) === String(cur) ? ' selected' : ''}>${esc(t)}</option>`;
const khDomK = it => (it.D && it.D.k) || (it.x && it.x.D && it.x.D.k) || 'gen';
function khCfg() { const K = kzCfg(); ['also', 'minD', 'minI', 'rlog', 'nameW', 'peer', 'gap'].forEach(k => { if (!K[k] || typeof K[k] !== 'object' || Array.isArray(K[k])) K[k] = {}; }); ['hist', 'sv', 'mock'].forEach(k => { if (!Array.isArray(K[k])) K[k] = []; }); if (!(K.minN >= 1) || K.minV !== 3) { K.minN = 3; K.minV = 3; } return K; }
function khDoms() { return (typeof PF_STD !== 'undefined' ? PF_STD : []).map(D => ({ k: D.k, d: D.d, c: D.c, ic: D.ic })); }

/* ---------- الحد الأدنى والأنواع والإثراء ---------- */
function khMin(it) { const K = khCfg(); if (K.minI[it.k] >= 1) return +K.minI[it.k]; if (KH_ONE.test(it.t)) return 1; const d = K.minD[khDomK(it)]; return d >= 1 ? +d : +K.minN; }
function khTypes(f, it) { if (f.kzT && KH_TY[f.kzT]) return [f.kzT]; const s = it && it.sc && it.sc[f.id], Kd = (s && s.K) || (() => { try { return pfEvKinds(f); } catch (e) { return ['tanf']; } })(), T = new Set();
  Kd.forEach(k => { if (k === 'takh') T.add('p'); else if (k === 'qyas') T.add('i'); else T.add('e'); }); if (!T.size) T.add('e'); return [...T]; }
function khNeedTxt(it) { const m = ['p', 'e', 'i'].filter(t => !it.pei.has(t)); const parts = []; if (it.F.length < it.min) parts.push(`${it.F.length} من ${it.min} ${pfW(it.min, 'شاهد')}`); if (m.length && it.F.length) parts.push('يُقترح إضافة: ' + m.map(t => KH_TY[t][1] + ' (' + KH_TYX[t] + ')').join('، ')); return parts.join(' — '); }
function khEnrich(L) { const K = khCfg(), P = PO(), byId = new Map(P.files.map(f => [f.id, f]));
  L.forEach(it => { it.alsoIds = new Set();
    (K.also[it.k] || []).forEach(id => { const f = byId.get(id); if (!f || it.F.includes(f)) return; it.F.push(f); it.alsoIds.add(id); if (!it.sc[id]) it.sc[id] = pfEvScore(f); if (!it.wn[id]) it.wn[id] = []; });
    if (it.alsoIds.size && ['miss', 'late', 'inb'].includes(it.st)) it.st = 'ok';
    it.min = khMin(it); const T = new Set(); it.F.forEach(f => khTypes(f, it).forEach(t => T.add(t))); it.pei = T;
    it.best = it.F.reduce((a, f) => Math.max(a, f.star ? 100 : (it.sc[f.id] ? it.sc[f.id].s : 0)), 0); it.strong = it.F.length > 0 && it.best >= 60;
    it.stx = it.st === 'ok' && it.F.length < it.min ? 'part' : it.st; }); }
if (typeof kzData === 'function') { const _khKD = kzData; kzData = function () { const r = _khKD.apply(this, arguments); try { khEnrich(r.L); } catch (e) { console.error(e); } return r; }; }

/* ---------- الإحصاءات والجاهزية والسجل ---------- */
function khStats(A) { const c = {}; KH_ST.forEach(z => { c[z[0]] = 0; }); A.forEach(it => { c[khSt(it)] = (c[khSt(it)] || 0) + 1; }); const n = A.length, got = c.ok + c.part + c.inb + c.fix;
  return { c, n, have: khPc(got, n), done: khPc(c.ok, n), lack: n ? 100 - khPc(got, n) : 0, q: khPc(A.filter(it => it.strong).length, n) }; }
function khReady(L) { const M = new Map(); L.forEach(it => { if (!M.has(it.x)) M.set(it.x, { x: it.x, D: it.D, A: [] }); M.get(it.x).A.push(it); });
  const R = [...M.values()].map(r => { const has = r.A.filter(it => it.F.length).length, strong = r.A.filter(it => it.strong).length; r.has = has; r.strong = strong; r.lvl = has === r.A.length && strong ? 'r' : has ? 'p' : 'n'; return r; });
  return { R, pct: khPc(R.filter(r => r.lvl === 'r').length, R.length) }; }
function khSnap(L) { const K = khCfg(), d = khIso(Date.now()), W = {}; pfEvmWhos(L).forEach(w => { const s = khStats(pfEvmOf(L, w)); W[w] = [s.have, s.done, s.q]; });
  const T = khStats(L), e = { d, at: Date.now(), W, T: [T.have, T.done, T.q, khReady(L).pct] }, last = K.hist[K.hist.length - 1];
  if (last && last.d === d) { if (JSON.stringify([last.W, last.T]) === JSON.stringify([W, e.T])) return; e.at = last.at; K.hist[K.hist.length - 1] = e; } else K.hist.push(e);
  if (K.hist.length > 120) K.hist = K.hist.slice(-120); save(); }
function khBase() { const H = khCfg().hist, now = Date.now(); let b = null; for (const e of H) if (now - e.at >= 7 * KH_DAY) b = e; if (!b && H.length && now - H[0].at >= KH_DAY) b = H[0]; return b; }
function khTr(cur, prev) { if (prev == null) return ''; const d = cur - prev; return d ? `<i class="khtr ${d > 0 ? 'up' : 'dn'}" title="منذ آخر أسبوع">${d > 0 ? '▲' : '▼'} ${Math.abs(d)}</i>` : '<i class="khtr eq" title="منذ آخر أسبوع">= ثابت</i>'; }
function khLog(ws, v) { const K = khCfg(); ws.forEach(w => { const A = K.rlog[w] = Array.isArray(K.rlog[w]) ? K.rlog[w] : []; A.push({ at: Date.now(), v }); if (A.length > 40) K.rlog[w] = A.slice(-40); }); save(); }
const khRL = w => (khCfg().rlog[w] || []);
const KH_ORD = ['', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];
function khPrevN(w) { const today = khIso(Date.now()); return new Set(khRL(w).filter(e => (e.v === 'pr' || e.v === 'wa') && khIso(e.at) !== today).map(e => khIso(e.at))).size; }
function khTitleFor(w) { const n = khPrevN(w); return n ? `التذكير ${KH_ORD[Math.min(n, 9)]} باستكمال الشواهد` : 'إشعار استكمال الشواهد'; }
function khDueTxt(w) { const C = pfEvmCfg(), t = C.dueW && C.dueW[w]; return t ? pfHij(t) : (kzCfg().remDue || ''); }
function khBar(R, h) { if (!R.n) return `<span class="khbar" style="height:${h || 10}px"></span>`; return `<span class="khbar" style="height:${h || 10}px">${KH_ST.map(z => R.c[z[0]] ? `<i style="width:${R.c[z[0]] / R.n * 100}%;background:${z[3]}" title="${z[2]}: ${R.c[z[0]]}"></i>` : '').join('')}</span>`; }
function khRing(p, c, t, sub, tr) { return `<div class="khring" style="--p:${p};--c:${c}"><div class="khrc"><b>${p}%</b></div><span><b>${t}</b>${tr || ''}<small>${sub}</small></span></div>`; }

/* ---------- 👥 متابعة المكلفين (نافذة) ---------- */
let KZR = null;
function kzRemAll(only, pre) { const { L } = kzData(), W = pfEvmWhos(L), K = khCfg();
  if (!W.length) return toast('لا يوجد مسؤولون مسندة إليهم شواهد');
  const lackW = W.filter(w => pfEvmOf(L, w).some(it => KH_PRE.lack.includes(khSt(it))));
  KZR = { sel: new Set(only ? [only] : (lackW.length ? lackW : W)), st: new Set(pre ? KH_PRE[pre] : ((K.remSt && K.remSt.length) ? K.remSt.filter(s => KH_STM[s]) : KH_PRE.lack)), dom: new Set(pre === 'part' && KZ.hubDom ? [KZ.hubDom] : []), ex: new Set(), sum: 1, two: K.remTwo ? 1 : 0, open: only || null };
  try { khSnap(L); } catch (e) { } portQRLib().catch(() => { });
  lfModal(`<h2>👥 متابعة المكلفين وإشعارات الاستكمال</h2><p class="lfsub">اختر المسؤولين والمجالات والحالات — تتحدث النسب فوراً — ثم اطبع لكل مسؤول ورقته أو ذكّره عبر واتساب.</p><div id="kzRB"></div>`, 'lfwide khm');
  kzRDraw(); }
function kzRData() { const { L } = kzData(), W = pfEvmWhos(L), base = khBase(), dm = KZR.dom;
  const P = W.map(w => { const A0 = pfEvmOf(L, w), A = dm.size ? A0.filter(it => dm.has(khDomK(it))) : A0, F = A.filter(it => KZR.st.has(khSt(it)) && !KZR.ex.has(w + '|' + it.k)), R = khStats(A), RL = khRL(w);
      return { w, A0, A, R, F, Fc: A.filter(it => KZR.st.has(khSt(it))), RL, b: base && base.W[w] ? base.W[w] : null, all: khStats(A0) }; })
    .sort((a, b) => a.R.done - b.R.done || a.R.have - b.R.have || b.A.length - a.A.length);
  const U = new Map(); P.filter(p => KZR.sel.has(p.w)).forEach(p => p.A.forEach(it => U.set(it.k, it))); return { L, P, R: khStats([...U.values()]) }; }
function kzRDraw() { const el = document.getElementById('kzRB'); if (!el || !KZR) return; const { P, R } = kzRData(), K = khCfg(), C = pfEvmCfg(), ns = KZR.sel.size, pr = P.filter(p => KZR.sel.has(p.w) && p.F.length).length, D = khDoms();
  const chip = z => `<button type="button" class="kzrc${KZR.st.has(z[0]) ? ' on' : ''}" data-kzr="st" data-s="${z[0]}" style="--c:${z[3]}"><span>${z[1]} ${z[2]}</span><b>${R.c[z[0]] || 0}</b></button>`;
  const dchip = d => `<button type="button" class="kzrc${KZR.dom.has(d.k) ? ' on' : ''}" data-kzr="dom" data-d="${d.k}" style="--c:${d.c}"><span>${d.ic} ${esc(d.d)}</span></button>`;
  const row = p => { const on = KZR.sel.has(p.w), op = KZR.open === p.w, last = p.RL[p.RL.length - 1], nm = K.nameW[p.w], full = p.all.n && p.all.done === 100;
    const det = op ? `<div class="khdet">
        <div class="khdg"><label>اسم المسؤول (اختياري — يظهر في الورقة والشهادة)<input class="in sm" data-kzr="nm" data-w="${esc(p.w)}" value="${esc(nm || '')}" placeholder="مثال: أ. محمد …"></label>
        <label>موعد تسليمه<input type="date" class="in sm" data-kzr="dueW" data-w="${esc(p.w)}" value="${C.dueW && C.dueW[p.w] ? khIso(C.dueW[p.w]) : ''}"></label></div>
        <div class="khln">${C.tok[p.w] ? '🔗 له رابط رفع خاص — يظهر في ورقته رمز QR يفتح صفحته مباشرة' : `🔗 لا يوجد له رابط رفع بعد <button type="button" class="btn sm" data-kzr="mk" data-w="${esc(p.w)}">إنشاء رابطه</button>`}</div>
        ${p.Fc.length ? `<b class="khdt">الشواهد التي ستظهر له (${p.F.length} من ${p.Fc.length}) — ألغِ ما لا تريده</b><ul class="khil">${p.Fc.map(it => { const z = KH_STM[khSt(it)], x = KZR.ex.has(p.w + '|' + it.k); return `<li><label><input type="checkbox" data-kzr="it" data-w="${esc(p.w)}" data-k="${it.k}"${x ? '' : ' checked'}><span>${esc(it.t)}<small style="color:${z[3]}">${z[1]} ${z[2]}${khSt(it) === 'part' ? ' — ' + esc(khNeedTxt(it)) : ''}</small></span></label></li>`; }).join('')}</ul>` : '<p class="kzh">لا شواهد بالحالات والمجالات المختارة.</p>'}
        <div class="khrl"><b>سجل التذكير:</b> ${p.RL.length ? p.RL.slice(-6).reverse().map(e => `<span>${e.v === 'pr' ? '🖨' : e.v === 'wa' ? '💬' : '📋'} ${khAgo(e.at)}</span>`).join('') : '<span>لم يُذكَّر بعد</span>'}</div>
        ${full ? `<button type="button" class="btn sm khgold" data-kzr="cert" data-w="${esc(p.w)}">🏅 شهادة شكر — أكمل جميع شواهده</button>` : ''}</div>` : '';
    return `<li class="${on ? 'on' : ''}${op ? ' op' : ''}"><div class="khrw"><label class="kzrn"><input type="checkbox" data-kzr="sel" data-w="${esc(p.w)}"${on ? ' checked' : ''}><span><b>${esc(p.w)}${nm ? ` <small class="khnm">${esc(nm)}</small>` : ''}${full ? ' 🏅' : ''}</b>
        <small>${p.A.length} ${pfW(p.A.length, 'شاهد')} · متوفر ${p.R.have}%${khTr(p.R.have, p.b && p.b[0])} · مكتمل ${p.R.done}%${p.R.c.part ? ` · ◐ ${p.R.c.part}` : ''}${p.R.c.fix ? ` · ↩ ${p.R.c.fix}` : ''}${p.R.c.miss + p.R.c.late ? ` · ناقص ${p.R.c.miss + p.R.c.late}` : ''}</small>${khBar(p.R, 8)}
        <small class="khlast">${last ? `آخر تذكير ${khAgo(last.at)} · ${p.RL.length} ${khN(p.RL.length, 'مرة', 'مرتان', 'مرات', 'مرة')}` : 'لم يُذكَّر بعد'}</small></span></label>
      <span class="kzra"><em title="الشواهد المطابقة">${p.F.length}</em><button type="button" class="btn sm" data-kzr="pr1" data-w="${esc(p.w)}" title="طباعة ورقته"${p.F.length ? '' : ' disabled'}>🖨</button><button type="button" class="btn sm pri" data-kzr="wa" data-w="${esc(p.w)}" title="واتساب"${p.F.length ? '' : ' disabled'}>💬</button><button type="button" class="btn sm" data-kzr="cp" data-w="${esc(p.w)}" title="نسخ الرسالة"${p.F.length ? '' : ' disabled'}>📋</button><button type="button" class="btn sm ghost" data-kzr="op" data-w="${esc(p.w)}" title="التفاصيل والتخصيص">${op ? '▴' : '▾'}</button></span></div>${det}</li>`; };
  el.innerHTML = `<div class="kzrsum">
      <div class="kzrk"><b>${R.have}%</b><small>التوفّر<br>وصل منها شيء</small></div><div class="kzrk ok"><b>${R.done}%</b><small>الاكتمال<br>بلغ حدّه الأدنى</small></div><div class="kzrk q"><b>${R.q}%</b><small>الجودة<br>له شاهد قوي</small></div><div class="kzrk bad"><b>${R.lack}%</b><small>النقص<br>لم يصل بعد</small></div>
      <div class="kzrw">${khBar(R, 14)}<span class="khlg">${KH_ST.filter(z => R.c[z[0]]).map(z => `<i><b style="background:${z[3]}"></b>${z[2]} ${R.c[z[0]]}</i>`).join('')}</span><small>${ns ? `${ns} ${khN(ns, 'مسؤول محدد', 'مسؤولان محددان', 'مسؤولين محددين', 'مسؤولاً محدداً')} · ${R.n} ${pfW(R.n, 'شاهد')}` : 'لم تحدد أحداً'}${KZR.dom.size ? ' · في ' + [...KZR.dom].map(k => (D.find(d => d.k === k) || {}).d || k).join('، ') : ''}</small></div></div>
    <div class="kzrsec"><b>المجالات <small class="khmut">(بلا اختيار = كل المجالات)</small></b><div class="kzrcs">${D.map(dchip).join('')}</div></div>
    <div class="kzrsec"><b>الشواهد المشمولة في الورقة والرسالة</b><div class="kzrcs">${KH_ST.map(chip).join('')}</div>
      <div class="kzrq"><button type="button" class="btn sm" data-kzr="pre" data-p="lack">كل ما ينقص</button><button type="button" class="btn sm" data-kzr="pre" data-p="miss">ما لم يُرسل</button><button type="button" class="btn sm" data-kzr="pre" data-p="part">ما يحتاج تعزيزاً</button><button type="button" class="btn sm" data-kzr="pre" data-p="got">ما وصل</button><button type="button" class="btn sm" data-kzr="pre" data-p="all">الكل</button></div></div>
    <div class="kzrsec"><div class="kzrhd"><b>المسؤولون</b><span><button type="button" class="btn sm ghost" data-kzr="sa">الكل</button><button type="button" class="btn sm ghost" data-kzr="sl">من لديهم نواقص</button><button type="button" class="btn sm ghost" data-kzr="sn">لا أحد</button></span></div><ul class="kzrl">${P.map(row).join('')}</ul></div>
    <div class="kzrsec kzro"><label>مهلة عامة (تُستخدم لمن ليس له موعد) <input class="in sm" data-kzr="due" value="${esc(K.remDue || '')}" placeholder="مثال: الخميس 15 رجب"></label>
      <label class="kzrck"><input type="checkbox" data-kzr="sum"${KZR.sum ? ' checked' : ''}> صفحة ملخص في البداية</label><label class="kzrck"><input type="checkbox" data-kzr="two"${KZR.two ? ' checked' : ''}> ورقتان في الصفحة للقصيرة (توفير الورق)</label>
      <label>المخرج <select class="in sm" data-kzr="out">${khOpt('pdf', kzOutOp() === 'pv' ? 'pv' : 'pdf', '📄 PDF')}${khOpt('pv', kzOutOp() === 'pv' ? 'pv' : 'pdf', '👁 معاينة وطباعة')}</select></label></div>
    <div class="kzrgo"><button type="button" class="btn pri" data-kzr="prAll"${pr ? '' : ' disabled'}>🖨 طباعة إشعارات ${pr} ${khWho(pr)}</button><small>${ns && pr < ns ? `${ns - pr} محدد بلا شواهد بالحالات المختارة — لن تُطبع له ورقة` : 'لكل مسؤول ورقته: نسبه، وجدول شواهده، ورمز QR لرابطه، وسطر توقيعه'}</small></div>`; }
function khText(p) { const C = pfEvmCfg(), K = khCfg(), due = khDueTxt(p.w), n = khPrevN(p.w), sch = S.s.school || 'المدرسة';
  const L = [`السلام عليكم ورحمة الله — ${K.nameW[p.w] ? K.nameW[p.w] + ' (' + p.w + ')' : p.w}`, `${n ? `تذكير (${n + 1}) — ` : ''}نرجو التكرم باستكمال شواهد ملف إنجاز ${sch}:`];
  const E = { send: '🔴', fix: '🟠', add: '🟡', wait: '🔵', ok: '✅' };
  KH_ACT.forEach(a => { const A = p.F.filter(it => a.st.includes(khSt(it))); if (!A.length) return; L.push('', `${E[a.k]} *${a.t}* (${A.length})${a.h ? ' — ' + a.h : ''}`);
    if (a.k === 'ok') { L.push(A.map(it => it.t).join(' · ')); return; }
    A.forEach(it => L.push(`▫️ ${it.t}${khSt(it) === 'late' ? ' (متأخر)' : ''}${a.k === 'send' ? ' ← ' + khGapAct(it) : a.k === 'fix' ? ' ← ' + khFixTxt(it) : a.k === 'add' ? ` ← لديك ${it.F.length} من ${it.min}، ${khAddTxt(it)}` : ''}`)); });
  L.push('', `📊 التوفر ${p.R.have}% · الاكتمال ${p.R.done}%`); if (due) L.push(`⏰ آخر موعد: ${due}`);
  if (C.tok && C.tok[p.w]) L.push('', '📎 رابط الرفع الخاص بكم (فيه نسبكم وما بقي عليكم):', pfEvmUrl(C.tok[p.w]));
  L.push('', `شاكرين تعاونكم — إدارة ${sch}`); return L.join('\n'); }
/* ---------- ورقة الإشعار: مقسّمة بالإجراء المطلوب وبألوان تُفهم من النظرة الأولى ---------- */
const KH_ACT = [
  { k: 'send', st: ['late', 'miss'], ic: '📤', t: 'مطلوب إرسالها', h: 'لم يصل منها شيء — ارفعها عبر رابطك أو امسح الرمز', c: '#dc2626', bg: '#fef2f2', bd: '#fecaca' },
  { k: 'fix', st: ['fix'], ic: '✏️', t: 'مطلوب تعديلها', h: 'وصلت لكنها تحتاج تصحيحاً — اقرأ الملاحظة وأعد الرفع', c: '#ea580c', bg: '#fff7ed', bd: '#fed7aa' },
  { k: 'add', st: ['part'], ic: '➕', t: 'مطلوب تعزيزها', h: 'وصل بعضها — أضف شواهد أخرى حتى يكتمل العدد المطلوب', c: '#ca8a04', bg: '#fefce8', bd: '#fde68a' },
  { k: 'wait', st: ['inb'], ic: '🔍', t: 'وصلت وتنتظر المراجعة', h: 'لا يلزمك شيء الآن', c: '#2563eb', bg: '#eff6ff', bd: '#bfdbfe' },
  { k: 'ok', st: ['ok'], ic: '✅', t: 'مكتملة — شكراً لك', h: '', c: '#16a34a', bg: '#f0fdf4', bd: '#bbf7d0' }];
const khFixTxt = it => it.fixF && it.fixF.length ? it.fixF.map(f => (f.fix && f.fix.n) || 'يحتاج تعديلاً').join('، ') : 'يحتاج تعديلاً';
function khAddTxt(it) { const m = ['p', 'e', 'i'].filter(t => !it.pei.has(t)), need = Math.max(0, it.min - it.F.length); return (need ? `أضف ${need === 1 ? 'شاهداً واحداً' : need === 2 ? 'شاهدين' : need + ' شواهد'}` : 'أضف') + (m.length ? ': ' + m.map(t => KH_TYX[t]).join(' أو ') : ''); }
function khSheetParts(p, compact) { const K = khCfg(), C = pfEvmCfg(), R = p.R, due = khDueTxt(p.w), nm = K.nameW[p.w], fs = compact ? 9 : 10.2, ex = 'print-color-adjust:exact;-webkit-print-color-adjust:exact;';
  const G = KH_ACT.map(a => ({ a, A: p.F.filter(it => a.st.includes(khSt(it))) }));
  const qr = C.tok && C.tok[p.w] && window.qrcode ? portQR(pfEvmUrl(C.tok[p.w]), compact ? 62 : 80) : '';
  const card = g => `<div style="flex:1;border-radius:3mm;padding:${compact ? '1.4mm' : '2.2mm'} 1mm;text-align:center;background:${g.A.length ? g.a.c : '#f1f5f9'};color:${g.A.length ? '#fff' : '#94a3b8'};${ex}"><div style="font-size:${compact ? 15 : 21}pt;font-weight:900;line-height:1.1">${g.A.length}</div><div style="font-size:${compact ? 7.8 : 9}pt;font-weight:700">${g.a.ic} ${g.a.t.replace(' — شكراً لك', '')}</div></div>`;
  const head = `<div style="display:flex;gap:3mm;align-items:flex-start;margin-bottom:${compact ? 1.5 : 2.5}mm"><div style="flex:1"><p style="margin:0 0 1mm;font-size:${fs + 1.3}pt"><b>إلى: ${esc(nm ? nm + ' — ' + p.w : p.w)}</b> — وفقه الله</p><p style="margin:0;font-size:${fs}pt;line-height:1.6">السلام عليكم ورحمة الله وبركاته، نرجو التكرم باستكمال ما يلي من شواهد ملف إنجاز المدرسة، شاكرين تعاونكم.</p>
      ${due ? `<p style="margin:1.5mm 0 0"><span style="display:inline-block;background:#dc2626;color:#fff;border-radius:99px;padding:0.6mm 4mm;font-weight:800;font-size:${fs}pt;${ex}">⏰ آخر موعد: ${esc(due)}</span></p>` : ''}</div>
      ${qr ? `<div style="text-align:center;font-size:7.5pt;color:#334155;line-height:1.3;border:1px solid #cbd5e1;border-radius:2mm;padding:1mm">${qr}<br><b>امسح لرفع شواهدك</b></div>` : ''}</div>
    <p style="margin:0 0 1mm;font-weight:900;font-size:${fs + 1}pt">ما المطلوب منك؟</p><div style="display:flex;gap:2mm;margin-bottom:${compact ? 1.5 : 2}mm">${G.filter(g => g.a.k !== 'wait').map(card).join('')}</div>
    <div style="display:flex;align-items:center;gap:2mm;font-size:${fs - 0.6}pt;color:#475569;margin-bottom:${compact ? 1 : 2}mm"><span>التوفر <b>${R.have}%</b></span><div style="flex:1;display:flex;height:2.6mm;border-radius:2mm;overflow:hidden;background:#e2e8f0;${ex}">${KH_ST.map(z => R.c[z[0]] ? `<div style="width:${R.c[z[0]] / R.n * 100}%;background:${z[3]};${ex}"></div>` : '').join('')}</div><span>الاكتمال <b>${R.done}%</b></span></div>`;
  const band = (a, n, cont) => `<div style="display:flex;align-items:center;gap:2mm;margin:${compact ? 1.5 : 2.5}mm 0 0;background:${a.c};color:#fff;border-radius:2mm 2mm 0 0;padding:${compact ? 1 : 1.5}mm 3mm;font-weight:900;font-size:${fs + 0.8}pt;${ex}"><span>${a.ic} ${a.t}${cont ? ' (تابع)' : ''}</span>${a.h && !cont ? `<span style="font-weight:500;font-size:${fs - 1.2}pt;opacity:.95">— ${a.h}</span>` : ''}<span style="margin-inline-start:auto;background:#fff;color:${a.c};border-radius:99px;padding:0 3mm;font-size:${fs}pt">${n}</span></div>`;
  const td = (v, o) => `<td style="border:1px solid ${o.bd};padding:${compact ? 0.9 : 1.3}mm 1.6mm;font-size:${o.fs || fs}pt;vertical-align:middle;${o.al ? 'text-align:' + o.al + ';' : ''}${o.w ? 'width:' + o.w + ';' : ''}${o.b ? 'font-weight:800;' : ''}${o.c ? 'color:' + o.c + ';' : ''}">${v}</td>`;
  const rowsOf = (a, A, off) => A.map((it, j) => { const o = { bd: a.bd }, late = khSt(it) === 'late', third = a.k === 'send' ? `<b style="color:${KH_GR[khGapR(it)][2]}">${KH_GR[khGapR(it)][0]} ${esc(khGapAct(it))}</b>${it.ex ? `<br><span style="color:#64748b">${esc(String(it.ex).split(/[\n]/)[0].slice(0, 80))}</span>` : ''}` : a.k === 'fix' ? esc(khFixTxt(it)) : a.k === 'add' ? `<b>لديك ${it.F.length} من ${it.min}</b> — ${esc(khAddTxt(it))}` : 'قيد المراجعة';
    return `<tr style="background:${j % 2 ? '#fff' : a.bg};${ex}">${td(off + j + 1, Object.assign({ al: 'center', w: '6%', b: 1, c: a.c }, o))}${td(esc(it.t) + (late ? ` <span style="color:#dc2626;font-weight:800;font-size:${fs - 1.5}pt">● متأخر</span>` : ''), Object.assign({ w: '42%', b: 1 }, o))}${td(esc(it.x.id.toUpperCase()), Object.assign({ al: 'center', w: '8%', fs: fs - 1 }, o))}${td(third, Object.assign({ fs: fs - 0.8, c: a.k === 'fix' ? '#9a3412' : '#334155' }, o))}${a.k === 'wait' ? '' : td('☐', Object.assign({ al: 'center', w: '6%', fs: fs + 2 }, o))}</tr>`; });
  const okBox = A => `<div style="margin-top:${compact ? 1.5 : 2.5}mm;border:1px solid #bbf7d0;background:#f0fdf4;border-radius:2mm;padding:${compact ? 1 : 1.6}mm 3mm;font-size:${fs - 0.8}pt;color:#166534;line-height:1.7;${ex}"><b>✅ مكتملة — شكراً لك (${A.length}):</b> ${A.map(it => esc(it.t)).join(' · ')}</div>`;
  const sig = `<div style="display:flex;justify-content:space-between;margin-top:${compact ? 3 : 7}mm;font-size:${fs}pt"><span>المسؤول: ${esc(nm || p.w)}<br>التوقيع: ................ &nbsp; التاريخ: ..../..../....هـ</span><span style="text-align:center">مدير المدرسة<br>${esc(S.s.principal || '')}</span></div>`;
  return { G, head, band, rowsOf, okBox, sig, fs }; }
function khSheetPages(p, compact) { const X = khSheetParts(p, compact), T0 = khTitleFor(p.w), pages = [], cap0 = compact ? 999 : 16, cap = 23, BW = 0.9, W = { send: 1.7, fix: 1.1, add: 2, wait: 0.9 }; let cur = [], used = 0, first = true;
  const flush = () => { pages.push(cur.join('')); cur = []; used = 0; first = false; };
  const tbl = rows => `<table style="width:100%;border-collapse:collapse">${rows.join('')}</table>`;
  X.G.filter(g => g.a.k !== 'ok' && g.A.length).forEach(g => { const w = W[g.a.k]; let i = 0; while (i < g.A.length) { const lim = (first ? cap0 : cap) - used - BW; if (lim < w) { flush(); continue; }
      const take = Math.max(1, Math.min(g.A.length - i, Math.floor(lim / w))); cur.push(X.band(g.a, g.A.length, i > 0) + tbl(X.rowsOf(g.a, g.A.slice(i, i + take), i))); used += BW + take * w; i += take; if (i < g.A.length) flush(); } });
  const okG = X.G.find(g => g.a.k === 'ok'), tail = (okG.A.length ? 1.2 + Math.ceil(okG.A.length / 4) * 0.8 : 0) + 2.4; if (!compact && used && used + tail > (first ? cap0 : cap)) flush(); if (okG.A.length) cur.push(X.okBox(okG.A)); cur.push(X.sig); flush();
  return pages.map((b, i) => (i === 0 ? (compact ? `<p style="margin:0;text-align:center;font-weight:900;font-size:13pt">${esc(T0)}</p><p style="margin:0 0 1.5mm;text-align:center;font-size:8.5pt;color:#475569">${esc(S.s.school || '')} — ${pfHij(Date.now())}</p>` : title(T0, (S.s.school || '') + ' — ' + pfHij(Date.now()))) + X.head : `<p style="font-weight:800;margin:0 0 2mm">${esc(T0)} — ${esc(p.w)} (تابع)</p>`) + b); }
function khSheetGroups(p) { return khSheetPages(p, false).map(pg => ({ land: false, t: khTitleFor(p.w) + ' — ' + p.w, pages: [pg] })); }
function khHalf(p) { return `<div style="min-height:120mm">${khSheetPages(p, true)[0]}</div>`; }
async function khPrint(ws) { const { P } = kzRData(), sel = P.filter(p => ws.includes(p.w) && p.F.length); if (!sel.length) return toast('لا توجد شواهد بالحالات المختارة لدى المحددين', true);
  try { await portQRLib(); } catch (e) { }
  const G = []; if (KZR.sum && sel.length > 1) { const U = new Map(); sel.forEach(p => p.A.forEach(it => U.set(it.k, it))); const T0 = khStats([...U.values()]);
    G.push(...kzTblG('ملخص استكمال الشواهد', (S.s.school || '') + ' — ' + pfHij(Date.now()) + ` — الإجمالي: التوفر ${T0.have}% · الاكتمال ${T0.done}% · الجودة ${T0.q}% · النقص ${T0.lack}%`, ['م', 'المسؤول', 'المطلوب', 'مكتمل', 'جزئي', 'بانتظار المراجعة', 'يحتاج تعديل', 'لم يُرسل / متأخر', 'التوفر', 'الاكتمال', 'آخر تذكير'], sel.map((p, i) => [kzLab(i + 1), kzC(p.w, 'right'), kzC(p.R.n), kzC(p.R.c.ok), kzC(p.R.c.part || '—'), kzC(p.R.c.inb || '—'), kzC(p.R.c.fix || '—'), kzC(p.R.c.miss + p.R.c.late || '—'), kzC(p.R.have + '%'), kzC(p.R.done + '%'), kzC(p.RL.length ? khAgo(p.RL[p.RL.length - 1].at) : '—')]), { land: true })); }
  const short = KZR.two ? sel.filter(p => p.F.length <= 6) : [], long = sel.filter(p => !short.includes(p));
  long.forEach(p => G.push(...khSheetGroups(p))); for (let i = 0; i < short.length; i += 2) G.push({ land: false, t: 'إشعارات استكمال الشواهد', pages: [khHalf(short[i]) + (short[i + 1] ? `<div style="border-top:1.5px dashed #94a3b8;margin:3mm 0 3mm;text-align:center;font-size:8pt;color:#94a3b8;line-height:0"><span style="background:#fff;padding:0 3mm">✂</span></div>` + khHalf(short[i + 1]) : '')] });
  khLog(sel.map(p => p.w), 'pr'); if (kzOutOp() !== 'pdf') lfModalX(); else setTimeout(kzRDraw, 50);
  return pfOut(G, fname(sel.length === 1 ? 'إشعار استكمال الشواهد - ' + sel[0].w : 'إشعارات استكمال الشواهد'), kzOutOp()); }
document.addEventListener('click', async e => { const b = e.target.closest && e.target.closest('[data-kzr]'); if (!b || !KZR || b.tagName === 'INPUT' || b.tagName === 'SELECT') return; const a = b.dataset.kzr, K = khCfg();
  if (a === 'st') { KZR.st.has(b.dataset.s) ? KZR.st.delete(b.dataset.s) : KZR.st.add(b.dataset.s); K.remSt = [...KZR.st]; save(); return kzRDraw(); }
  if (a === 'dom') { KZR.dom.has(b.dataset.d) ? KZR.dom.delete(b.dataset.d) : KZR.dom.add(b.dataset.d); return kzRDraw(); }
  if (a === 'pre') { KZR.st = new Set(KH_PRE[b.dataset.p]); K.remSt = [...KZR.st]; save(); return kzRDraw(); }
  if (a === 'sa' || a === 'sn' || a === 'sl') { const { P } = kzRData(); KZR.sel = new Set(a === 'sn' ? [] : P.filter(p => a === 'sa' || p.A.some(it => KH_PRE.lack.includes(khSt(it)))).map(p => p.w)); return kzRDraw(); }
  if (a === 'op') { KZR.open = KZR.open === b.dataset.w ? null : b.dataset.w; return kzRDraw(); }
  if (a === 'mk') { const u = pfEvmEnsure(b.dataset.w); if (!u) return toast('يلزم تفعيل المزامنة أولاً لإنشاء روابط الرفع', true); toast('🔗 أُنشئ رابط ' + b.dataset.w); return kzRDraw(); }
  if (a === 'cert') return khCert([b.dataset.w]);
  if (a === 'pr1') return khPrint([b.dataset.w]);
  if (a === 'prAll') return khPrint([...KZR.sel]);
  if (a === 'wa' || a === 'cp') { const p = kzRData().P.find(z => z.w === b.dataset.w); if (!p) return; const t = khText(p);
    if (a === 'cp') { try { await navigator.clipboard.writeText(t); khLog([p.w], 'cp'); toast('📋 نُسخت الرسالة'); kzRDraw(); } catch (x) { toast('تعذّر النسخ', true); } return; }
    khLog([p.w], 'wa'); window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank'); setTimeout(kzRDraw, 300); } });
document.addEventListener('change', e => { const el = e.target; if (!el.dataset || !el.dataset.kzr || !KZR) return; const a = el.dataset.kzr, K = khCfg(), C = pfEvmCfg();
  if (a === 'sel') { el.checked ? KZR.sel.add(el.dataset.w) : KZR.sel.delete(el.dataset.w); return kzRDraw(); }
  if (a === 'it') { const key = el.dataset.w + '|' + el.dataset.k; el.checked ? KZR.ex.delete(key) : KZR.ex.add(key); return kzRDraw(); }
  if (a === 'sum') { KZR.sum = el.checked ? 1 : 0; return; }
  if (a === 'two') { KZR.two = el.checked ? 1 : 0; K.remTwo = KZR.two; save(); return; }
  if (a === 'due') { K.remDue = el.value.trim(); save(); return; }
  if (a === 'nm') { const v = el.value.trim().slice(0, 60); if (v) K.nameW[el.dataset.w] = v; else delete K.nameW[el.dataset.w]; save(); return kzRDraw(); }
  if (a === 'dueW') { C.dueW = C.dueW || {}; if (el.value) C.dueW[el.dataset.w] = new Date(el.value + 'T23:59:00').getTime(); else delete C.dueW[el.dataset.w]; save(); try { pfEvmPushSoon(); } catch (x) { } toast(el.value ? '⏰ حُفظ موعد ' + el.dataset.w : 'أُلغي الموعد الخاص'); return kzRDraw(); }
  if (a === 'out') { K.opt.out = el.value; const s2 = document.querySelector('[data-kz="out"]'); if (s2) s2.value = el.value; save(); } });

/* ---------- 🏅 شهادات الشكر ---------- */
function khCert(ws) { const { L } = kzData(), K = khCfg(), yr = S.s.yearTxt || '';
  const ok = ws.filter(w => { const s = khStats(pfEvmOf(L, w)); return s.n && s.done === 100; }); if (!ok.length) return toast('لا يوجد من أكمل جميع شواهده بعد', true);
  const G = ok.map(w => { const n = pfEvmOf(L, w).length, nm = K.nameW[w];
    return { land: true, t: 'شهادة شكر — ' + w, pages: [`<div style="border:2.5mm solid #0e7490;outline:1mm solid #f59e0b;outline-offset:-5mm;border-radius:4mm;padding:12mm 16mm;min-height:150mm;text-align:center;display:flex;flex-direction:column;justify-content:center;gap:4mm;background:linear-gradient(180deg,#f0fdfa,#ffffff 40%,#fffbeb)">
      <p style="margin:0;font-size:12pt;color:#0e7490;font-weight:700">${esc(S.s.school || '')}</p>
      <p style="margin:0;font-size:30pt;font-weight:900;color:#0f172a">شهادة شكر وتقدير</p>
      <p style="margin:0;font-size:13pt;color:#475569">تتقدم إدارة المدرسة بخالص الشكر والتقدير إلى</p>
      <p style="margin:0;font-size:22pt;font-weight:900;color:#b45309">${esc(nm || w)}</p>${nm ? `<p style="margin:0;font-size:12pt;color:#475569">${esc(w)}</p>` : ''}
      <p style="margin:0 auto;font-size:13.5pt;line-height:1.9;max-width:200mm">لإكماله جميع الشواهد المسندة إليه في ملف إنجاز المدرسة (${n} ${pfW(n, 'شاهد')}) ${yr ? 'للعام الدراسي ' + esc(yr) : ''}، تقديراً لجهوده وتميزه، متمنين له دوام التوفيق والنجاح.</p>
      <div style="display:flex;justify-content:space-between;margin-top:8mm;font-size:12pt"><span>التاريخ: ${pfHij(Date.now())}</span><span>مدير المدرسة<br><b>${esc(S.s.principal || '')}</b></span></div></div>`] }; });
  if (KZR && document.getElementById('kzRB') && kzOutOp() !== 'pdf') lfModalX();
  return pfOut(G, fname(ok.length === 1 ? 'شهادة شكر - ' + ok[0] : 'شهادات الشكر للمكتملين'), kzOutOp()); }

/* ---------- ⚠ كشف المتأخرين للمدير ---------- */
function khLate() { const { L } = kzData(), now = Date.now(), rows = [];
  L.forEach(it => { const s = khSt(it); if (!(s === 'late' || ((s === 'miss') && it.due && it.due < now))) return; const dd = Math.max(1, Math.floor((now - it.due) / KH_DAY));
    pfWhoList(it.w).forEach(w => rows.push({ w, it, dd, rl: khRL(w) })); });
  if (!rows.length) return toast('✓ لا توجد شواهد متأخرة عن موعدها');
  rows.sort((a, b) => b.dd - a.dd); const byW = new Map(); rows.forEach(r => { const z = byW.get(r.w) || { w: r.w, n: 0, mx: 0, rl: r.rl }; z.n++; z.mx = Math.max(z.mx, r.dd); byW.set(r.w, z); });
  const S0 = [...byW.values()].sort((a, b) => b.mx - a.mx || b.n - a.n);
  const G = kzTblG('كشف الشواهد المتأخرة — للعرض على مدير المدرسة', (S.s.school || '') + ' — ' + pfHij(now) + ` — ${rows.length} ${pfW(rows.length, 'شاهد')} لدى ${S0.length} ${khWho(S0.length)}`, ['م', 'المسؤول', 'المتأخر', 'أقصى تأخير', 'عدد التذكيرات', 'آخر تذكير', 'الإجراء المقترح'], S0.map((z, i) => [kzLab(i + 1), kzC(z.w, 'right'), kzC(z.n), kzC(khDays(z.mx)), kzC(z.rl.length || '—'), kzC(z.rl.length ? khAgo(z.rl[z.rl.length - 1].at) : 'لم يُذكَّر'), kzC(!z.rl.length ? 'إرسال إشعار أول' : z.mx > 14 && z.rl.length >= 2 ? 'لقاء مباشر مع المدير' : 'تذكير ثانٍ بموعد محدد', 'right')]), { land: true });
  G.push(...kzTblG('تفاصيل الشواهد المتأخرة', 'مرتبة بالأطول تأخيراً', ['م', 'المسؤول', 'الشاهد', 'المؤشر', 'الموعد', 'أيام التأخير'], rows.map((r, i) => [kzLab(i + 1), kzC(r.w, 'right'), kzC(r.it.t, 'right'), kzC(r.it.x.id.toUpperCase()), kzC(pfHij(r.it.due)), kzC(khDays(r.dd))]), { land: true }));
  return pfOut(G, fname('كشف الشواهد المتأخرة'), kzOutOp()); }

/* ---------- 📊 تصدير Excel ---------- */
function khXlsx() { if (!window.XLSX) return toast('مكتبة Excel لم تُحمَّل بعد — أعد المحاولة بعد لحظات', true); const { L } = kzData(), K = khCfg(), wb = XLSX.utils.book_new(), RD = khReady(L);
  const sh = (name, aoa, w) => { const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = w.map(x => ({ wch: x })); XLSX.utils.book_append_sheet(wb, ws, name); };
  sh('المكلفون', [['المسؤول', 'الاسم', 'المطلوب', 'مكتمل', 'جزئي', 'بانتظار المراجعة', 'يحتاج تعديل', 'لم يُرسل', 'متأخر', 'التوفر %', 'الاكتمال %', 'الجودة %', 'عدد التذكيرات', 'آخر تذكير'], ...pfEvmWhos(L).map(w => { const s = khStats(pfEvmOf(L, w)), rl = khRL(w); return [w, K.nameW[w] || '', s.n, s.c.ok, s.c.part, s.c.inb, s.c.fix, s.c.miss, s.c.late, s.have, s.done, s.q, rl.length, rl.length ? pfHij(rl[rl.length - 1].at) : '']; })], [22, 18, 9, 8, 8, 12, 10, 9, 8, 9, 10, 9, 11, 16]);
  sh('الشواهد', [['المجال', 'المؤشر', 'الشاهد', 'المسؤول', 'الحالة', 'الملفات', 'الحد الأدنى', 'تخطيط', 'تنفيذ', 'أثر', 'أقوى شاهد', 'الموعد'], ...L.map(it => [it.D.d, it.x.id.toUpperCase() + ' ' + it.x.t, it.t, it.w, KH_STM[khSt(it)][2], it.F.length, it.min, it.pei.has('p') ? '✓' : '', it.pei.has('e') ? '✓' : '', it.pei.has('i') ? '✓' : '', it.F.length ? it.best : '', it.due ? pfHij(it.due) : ''])], [16, 34, 44, 20, 14, 8, 10, 7, 7, 7, 10, 16]);
  sh('المؤشرات', [['المجال', 'المؤشر', 'الشواهد المطلوبة', 'لها ملفات', 'لها شاهد قوي', 'الجاهزية'], ...RD.R.map(r => [r.D.d, r.x.id.toUpperCase() + ' ' + r.x.t, r.A.length, r.has, r.strong, r.lvl === 'r' ? 'جاهز' : r.lvl === 'p' ? 'جزئي' : 'غير جاهز'])], [16, 50, 14, 10, 12, 12]);
  wb.Workbook = { Views: [{ RTL: true }] };
  download(new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), fname('متابعة الشواهد') + '.xlsx'); }

/* ---------- إضافة ملف مُنشأ إلى مجلده ---------- */
async function khAdd(files, k, txt) { const P = PO(), before = new Set(P.files.map(f => f.id)); await pfEvmAddLinked(files, k);
  const nw = P.files.filter(f => !before.has(f.id)); nw.forEach(f => { f.kzHome = k; f.kzSure = k; delete f.kzNone; if (txt && String(f.txt || '').length < 40) f.txt = txt; if (!f.dt) f.dt = Date.now(); f.kzMine = 1; delete f.auto; });
  try { const ov = document.getElementById('pfRev'); if (ov && typeof PF_REV !== 'undefined' && PF_REV) { PF_REV = PF_REV.filter(id => !nw.some(f => f.id === id)); if (!PF_REV.length) ov.hidden = true; else pfRevDraw(); } } catch (e) { }
  save(); return nw.length; }
async function khPdfBlob(G, name) { const b = await downloadPdf(G, name, { blob: true }); return b ? new File([b], name.replace(/[\/:*?"<>|]/g, ' ').slice(0, 120) + '.pdf', { type: 'application/pdf' }) : null; }
function khImgData(file, max) { return new Promise(res => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { const s = Math.min(1, (max || 1200) / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); res(c.toDataURL('image/jpeg', .85)); }; im.onerror = () => { URL.revokeObjectURL(u); res(''); }; im.src = u; }); }
const khItemSel = (L, cur, attr, filt) => `<select class="in" ${attr}>${khDoms().map(D => { const A = L.filter(it => khDomK(it) === D.k && (!filt || filt(it))); return A.length ? `<optgroup label="${esc(D.ic + ' ' + D.d)}">${A.map(it => khOpt(it.k, cur, it.x.id.toUpperCase() + ' — ' + it.t)).join('')}</optgroup>` : ''; }).join('')}</select>`;

/* ---------- 📅 تقويم الشواهد ---------- */
const KH_OCC = [['اليوم الوطني السعودي', '09-23', ['e7', 'e83'], /الوطني/], ['اليوم العالمي للمعلم', '10-05', ['e11'], /المعلم/], ['اليوم العالمي لمكافحة السكري', '11-14', ['e86'], /السكر/], ['اليوم الدولي للتسامح', '11-16', ['e93'], /التسامح/], ['اليوم العالمي للطفل', '11-20', ['e45'], /الطفل|حقوق/], ['اليوم العالمي للتطوع', '12-05', ['e88'], /التطوع|تطوع/], ['اليوم العالمي للغة العربية', '12-18', ['e7', 'e92'], /العربيه|العربية/], ['يوم التأسيس', '02-22', ['e7', 'e83'], /التاسيس|التأسيس/], ['اليوم العالمي للدفاع المدني', '03-01', ['e97', 'e99'], /الدفاع المدني|اخلاء|إخلاء/], ['يوم العلم', '03-11', ['e7', 'e83'], /يوم العلم|العلم السعودي/], ['اليوم العالمي للصحة', '04-07', ['e86'], /الصحه|الصحة|صحي/], ['اليوم العالمي للكتاب', '04-23', ['e92'], /الكتاب|القراءه|القراءة/]];
function khOcc(L) { let t1 = ''; try { t1 = (CAL() || {}).t1 || ''; } catch (e) { } const now = new Date(), y0 = t1 ? +t1.slice(0, 4) : (now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1), st = t1 || (y0 + '-08-15');
  return KH_OCC.map(([n, md, ks, rx]) => { let iso = y0 + '-' + md; if (iso < st) iso = (y0 + 1) + '-' + md; const ts = khTs(iso), A = ks.map(k => L.find(it => it.k === k)).filter(Boolean);
    const docs = A.flatMap(it => it.F.filter(f => rx.test(normName(String(f.name || '') + ' ' + String(f.txt || '').slice(0, 3000))))); let hol = ''; try { hol = holOf(iso); } catch (e) { }
    return { n, iso, ts, A, docs, hol, dl: Math.ceil((ts - Date.now()) / KH_DAY) }; }).filter(o => o.A.length).sort((a, b) => a.ts - b.ts); }
function khBanner() { try { if (!kzOn() || KZ.ev) return ''; const { L } = kzData(), o = khOcc(L).find(z => z.dl >= -7 && z.dl <= 3 && !z.docs.length); if (!o) return '';
  return `<div class="khban"><span>📅 <b>${esc(o.n)}</b> ${o.dl > 0 ? `بعد ${khDays(o.dl)}` : o.dl === 0 ? 'اليوم' : `مضى ${khDays(-o.dl)} ولم يُوثَّق`}${o.hol ? ` <small>(${esc(o.hol)} — وثّق الفعالية في آخر يوم دراسي قبلها)</small>` : ''}</span><button type="button" class="btn sm pri" data-kh="doc" data-k="${o.A[0].k}" data-o="${esc(o.n)}">📸 وثّق الآن</button></div>`; } catch (e) { return ''; } }

/* ---------- 🧭 خطة سد الفجوات: أسرع طريق حقيقي لكل بند ناقص ---------- */
const KH_GR = { sys: ['🗄', 'من الأنظمة', '#0891b2'], doc: ['📸', 'الموجود فعلاً', '#7c3aed'], quick: ['⚡', 'برنامج قصير', '#d97706'], plan: ['🧭', 'خطة تحسين', '#0f766e'] };
function khGapAuto(it) { const t = normName(it.t);
  if (/استبان|قياس/.test(t)) return 'quick';
  if (/^(برامج|برنامج|البرامج|المعارض|دروس|البحوث|مشاريع|تبادل|التطوير المهني)/.test(t)) return 'quick';
  if (/منصه|منصة|مدرستي|الكتروني|إلكتروني|نظام نور|احصاي|إحصائ|غياب|حضور/.test(t)) return 'sys';
  if (/^(خطه|خطة|الخطه|الخطة|خطط|سجل|مسابقات|مشاركات|مشاركه|مشاركة|صور|تجهيزات|جداول|قواعد|نماذج|عينه|عينة|متابعه|متابعة|تشخيص)/.test(t)) return 'doc';
  if (/نتايج|نتائج|احصاي|إحصائ|حضور|غياب|منصه|منصة|مدرستي|نظام نور|تفاعل|تحصيل|اختبار|درجات|الكتروني|إلكتروني/.test(t)) return 'sys';
  if (/^خطه|^خطة|الخطه|الخطة|توثيق|فعاليات|اليوم|احتفال|اذاعه|إذاعة|زيار|لقاء|اجتماع|محضر|محاضر|تكريم|مسابق|حفل|مناسب|ورش|دوره|دورة|قرار|تشكيل|سجل|نشر|يثبت|تقارير|تقرير|ملف|ميثاق|جدول|حصر|توزيع|اسناد|إسناد|رسائل|نشرات|شهاد/.test(t)) return 'doc';
  if (/توعي|برامج|برنامج|مبادر|انشطه|أنشطة|رضا|اثر|أثر|نادي|اندية|أندية|مشاركات/.test(t)) return 'quick'; return 'plan'; }
const khGapR = it => { const g = khCfg().gap[it.k]; return (g && KH_GR[g.r]) ? g.r : khGapAuto(it); };
function khGapAct(it) { const r = khGapR(it), t = normName(it.t);
  if (r === 'sys') return /حضور|غياب|انضباط|تاخر|تأخر/.test(t) ? 'تقرير الحضور والغياب من نور' : /منصه|منصة|مدرستي|الكتروني|إلكتروني|تفاعل|رقمي/.test(t) ? 'تقرير التفاعل والإنجاز من منصة مدرستي' : /نتايج|نتائج|تحصيل|اختبار|درجات/.test(t) ? 'تقرير النتائج وتحليلها من نور' : 'تقرير مطبوع من نور أو مدرستي';
  if (r === 'doc') return 'ارفع الموجود أو وثّق ما نُفّذ بتاريخه الحقيقي (تقرير، محضر، قرار، صور، رسائل)';
  if (r === 'quick') return 'برنامج مصغّر خلال أسبوعين: تنفيذ + كشف حضور + استبانة أثر قصيرة';
  return 'خطة تحسين: الفجوة والإجراءات والمسؤول والموعد، مع أول خطوة منفذة'; }
const khGapAll = L => L.filter(it => ['miss', 'late'].includes(khSt(it)));
function khGapP(L) { const K = khCfg(), dk = KZ.hubDom || '', rf = KZ.gapR || '', all = khGapAll(L), A = all.filter(it => (!dk || khDomK(it) === dk) && (!rf || khGapR(it) === rf)), cnt = {};
  Object.keys(KH_GR).forEach(r => { cnt[r] = all.filter(it => khGapR(it) === r).length; }); const done = all.filter(it => (K.gap[it.k] || {}).ok).length;
  const row = it => { const r = khGapR(it), g = K.gap[it.k] || {}, z = KH_GR[r];
    const btn = r === 'doc' ? `<button type="button" class="btn sm pri" data-kh="doc" data-k="${it.k}">📸 وثّق</button>` : r === 'quick' ? `<button type="button" class="btn sm" data-kh="tpl" data-k="${it.k}" data-y="all">📝 النماذج</button>` : r === 'plan' ? `<button type="button" class="btn sm" data-kh="gapPlan" data-k="${it.k}">🖨 خطة التحسين</button>` : `<button type="button" class="btn sm" data-kz="open" data-k="${it.k}">📂 المجلد</button>`;
    return `<div class="khgp${g.ok ? ' ok' : ''}" style="--c:${z[2]}"><div class="khgh"><label class="khgk"><input type="checkbox" data-kh="gapOk" data-k="${it.k}"${g.ok ? ' checked' : ''} title="بدأ التنفيذ"></label><div><b>${esc(it.t)}</b><small>${esc(it.x.id.toUpperCase())} · 👤 ${esc(it.w)}${khSt(it) === 'late' ? ' · <em style="color:#dc2626;font-style:normal">متأخر</em>' : ''}</small><small class="khga">${z[0]} ${esc(khGapAct(it))}</small></div></div>
      <div class="khgc"><select class="in sm" data-kh="gapR" data-k="${it.k}">${Object.keys(KH_GR).map(x => khOpt(x, r, KH_GR[x][0] + ' ' + KH_GR[x][1] + (x === khGapAuto(it) ? ' (مقترح)' : ''))).join('')}</select>${btn}</div></div>`; };
  return khHead('🧭', 'خطة سد الفجوات', 'لكل بند لم يصل منه شيء أسرع طريق حقيقي لتغطيته: ما نُفّذ أو يمكن تنفيذه، لا شواهد شكلية.', '#0f766e')
    + `<div class="khgs">${Object.keys(KH_GR).map(r => `<button type="button" class="khgr${rf === r ? ' on' : ''}" data-kh="gapF" data-r="${r}" style="--c:${KH_GR[r][2]}"><b>${cnt[r]}</b><span>${KH_GR[r][0]} ${KH_GR[r][1]}</span></button>`).join('')}</div>
    <div class="khbar2" style="background:#f0fdfa;border-color:#99f6e4"><span><b>${all.length}</b> بنداً بلا شواهد · بدأ تنفيذ <b>${done}</b>${rf ? ` · المعروض: ${KH_GR[rf][1]} <button type="button" class="lnk" data-kh="gapF" data-r="${rf}">إظهار الكل</button>` : ''}</span><span class="acts"><button type="button" class="btn sm pri" data-kh="gapPr"${all.length ? '' : ' disabled'}>🖨 ورقة لكل مسؤول</button><button type="button" class="btn sm" data-kh="gapPrAll"${all.length ? '' : ' disabled'}>📋 الخطة كاملة</button></span></div>
    ${khDomChips(dk, 'data-kh="hubDom"')}
    ${A.length ? A.map(row).join('') : '<div class="khempty">✅ لا توجد بنود بلا شواهد في هذا النطاق</div>'}
    <p class="kzh">الطريق مقترح من عنوان البند ويمكنك تغييره، ويظهر في ورقة إشعار المسؤول ورسالته. والبند الذي لا يمكن تغطيته الآن تكفيه خطة تحسين صادقة؛ فاللجان تقدّر المدرسة التي تعرف فجوتها وتعالجها.</p>`; }
function khGapPlanPages(it) { const box = (l, h) => `<tr><th style="width:30%;background:${LCOL};border:1px solid #94a3b8;padding:2mm;text-align:right;vertical-align:top">${l}</th><td style="border:1px solid #94a3b8;padding:2mm;height:${h || 9}mm"></td></tr>`;
  return [{ land: false, t: 'خطة تحسين', pages: [title('خطة تحسين: ' + esc(it.t), `${esc(S.s.school || '')} — ${esc(it.x.id.toUpperCase())} ${esc(it.x.t)}`) + `<table style="width:100%;border-collapse:collapse;font-size:11pt">${box('المؤشر')}${box('الوضع الحالي (الفجوة)', 16)}${box('الهدف المطلوب', 12)}${box('المسؤول')}${box('مؤشر النجاح (كيف نقيس التحسن؟)', 12)}</table>`
    + `<p style="margin:3mm 0 1mm;font-weight:800">الإجراءات</p>` + T([['م', 'الإجراء', 'المنفذ', 'الموعد', 'الحالة'].map(h => H(h)), ...[1, 2, 3, 4, 5].map(i => [kzLab(i), kzC(''), kzC(''), kzC(''), kzC('☐')])], { cls: 'dense' })
    + `<p style="margin:3mm 0 1mm;font-weight:800">الخطوة الأولى المنفذة (مع تاريخها وشاهدها)</p><div style="border:1px solid #94a3b8;height:22mm"></div><div style="display:flex;justify-content:space-between;margin-top:8mm;font-size:11pt"><span>المسؤول: ................ التوقيع: ........</span><span style="text-align:center">مدير المدرسة<br>${esc(S.s.principal || '')}</span></div>`] }]; }
function khGapPrint(perW) { const { L } = kzData(), all = khGapAll(L); if (!all.length) return toast('✓ لا توجد بنود بلا شواهد');
  const way = it => KH_GR[khGapR(it)][0] + ' ' + KH_GR[khGapR(it)][1];
  if (!perW) return pfOut(kzTblG('خطة سد الفجوات', (S.s.school || '') + ' — ' + pfHij(Date.now()) + ` — ${all.length} بنداً`, ['م', 'المسؤول', 'الشاهد', 'المؤشر', 'الطريق', 'الإجراء المطلوب'], all.map((it, i) => [kzLab(i + 1), kzC(it.w), kzC(it.t, 'right'), kzC(it.x.id.toUpperCase()), kzC(way(it)), kzC(khGapAct(it), 'right')]), { land: true, per: 12 }), fname('خطة سد الفجوات'), kzOutOp());
  const G = []; pfEvmWhos(L).forEach(w => { const A = all.filter(it => pfWhoList(it.w).includes(w)); if (!A.length) return; const due = khDueTxt(w);
    G.push(...kzTblG('خطة سد الفجوات — ' + w, `${S.s.school || ''} — ${pfHij(Date.now())}${due ? ' — آخر موعد: ' + due : ''} — ${A.length} بنداً`, ['م', 'الشاهد', 'المؤشر', 'الطريق', 'الإجراء المطلوب', 'تم'], A.map((it, i) => [kzLab(i + 1), kzC(it.t, 'right'), kzC(it.x.id.toUpperCase()), kzC(way(it)), kzC(khGapAct(it), 'right'), kzC('☐')]), { per: 13, foot: `<div style="display:flex;justify-content:space-between;margin-top:6mm;font-size:11pt"><span>المسؤول: ${esc(khCfg().nameW[w] || w)} — التوقيع: ........</span><span style="text-align:center">مدير المدرسة<br>${esc(S.s.principal || '')}</span></div>` })); });
  return pfOut(G, fname('خطة سد الفجوات لكل مسؤول'), kzOutOp()); }

/* ---------- لوحة المركز ---------- */
const KH_TOOLS = [['gap', '🧭', 'خطة سد الفجوات', '#0f766e'], ['who', '👥', 'المكلفون والإشعارات', '#2563eb'], ['enh', '🧩', 'تعزيز الشواهد', '#d97706'], ['rdy', '🎯', 'الجاهزية والجودة', '#7c3aed'], ['cal', '📅', 'التقويم والتوثيق', '#db2777']];
const KH_XTOOLS = [['imp', '📈', 'رسم الأثر', '#16a34a'], ['sv', '📝', 'الاستبانات', '#9333ea'], ['peer', '🤝', 'مراجعة الزميل', '#0d9488'], ['mock', '🎭', 'بروفة المقيّم', '#e11d48']];
function khHub() { const { L } = kzData(), K = khCfg(), T = khStats(L), RD = khReady(L), base = khBase(), W = pfEvmWhos(L); try { khSnap(L); } catch (e) { } try { pfEvmPushSoon(); } catch (e) { }
  const tool = KZ.hub || ''; if (tool) return `<div class="khhub"><button type="button" class="btn sm ghost khback" data-kh="go" data-t="">→ كل الأدوات</button>${khPanel(tool, L)}</div>`;
  const occ = khOcc(L), nx = occ.find(o => o.dl >= 0), lackW = W.filter(w => pfEvmOf(L, w).some(it => KH_PRE.lack.includes(khSt(it)))), done100 = W.filter(w => { const s = khStats(pfEvmOf(L, w)); return s.n && s.done === 100; }), now = Date.now();
  const lateN = L.filter(it => khSt(it) === 'late' || (khSt(it) === 'miss' && it.due && it.due < now)).length, peerN = khDoms().filter(D => (K.peer[D.k] || {}).at).length, lm = K.mock[K.mock.length - 1];
  const stat = { gap: (n0 => n0 ? `${n0} بنداً بلا شواهد` : 'لا فجوات ✓')(L.filter(it => ['miss', 'late'].includes(khSt(it))).length), who: lackW.length ? `${lackW.length} ${khN(lackW.length, 'لديه نواقص', 'لديهما نواقص', 'لديهم نواقص', 'لديهم نواقص')}` : 'لا نواقص ✓', enh: T.c.part ? `${T.c.part} ${pfW(T.c.part, 'شاهد')} جزئي` : 'لا يوجد جزئي ✓', rdy: `جاهزية ${RD.pct}% · جودة ${T.q}%`, cal: nx ? `${nx.n}: ${nx.dl ? 'بعد ' + khDays(nx.dl) : 'اليوم'}` : 'انتهت مناسبات العام', doc: 'تقرير جاهز من الجوال', imp: 'أرقامك ← رسم بياني', sv: K.sv.length ? `${K.sv.length} ${khN(K.sv.length, 'استبانة', 'استبانتان', 'استبانات', 'استبانة')}` : 'قياس رضا وأثر', peer: `${peerN} من ${khDoms().length} ${pfW(khDoms().length, 'مجال')}`, mock: lm ? `آخر نتيجة ${lm.s}%` : 'جرّب زيارة افتراضية', cert: done100.length ? `${done100.length} ${khN(done100.length, 'مكتمل', 'مكتملان', 'مكتملين', 'مكتملاً')}` : 'لا مكتمل بعد', late: lateN ? `${lateN} ${pfW(lateN, 'شاهد')} متأخر` : 'لا متأخر ✓', xls: '3 أوراق جاهزة' };
  const steps = []; { const g0 = L.filter(it => ['miss', 'late'].includes(khSt(it))).length; if (g0) steps.push(['🧭', `${g0} بنداً لم يصل منه شيء — خطة سد الفجوات تقترح لكل بند أسرع طريق حقيقي`, 'gap']); }
  if (lackW.length) steps.push(['👥', `${lackW.length} ${khWho(lackW.length)} لديهم نواقص — اطبع إشعاراتهم أو ذكّرهم`, 'who']);
  if (T.c.part) steps.push(['🧩', `${T.c.part} ${pfW(T.c.part, 'شاهد')} لم يبلغ حدّه الأدنى — اطلب تعزيزه`, 'enh']);
  const stale = W.filter(w => { const r = khRL(w), s = khStats(pfEvmOf(L, w)); return s.done < 100 && (!r.length || now - r[r.length - 1].at > 14 * KH_DAY); }); if (stale.length) steps.push(['⏰', `${stale.length} ${khWho(stale.length)} لم يُذكَّروا منذ أسبوعين`, 'who']);
  const oc = occ.find(o => o.dl >= -7 && o.dl <= 7 && !o.docs.length); if (oc) steps.push(['📅', `${oc.n} ${oc.dl > 0 ? 'بعد ' + khDays(oc.dl) : oc.dl === 0 ? 'اليوم' : 'مضى ولم يُوثّق'} — وثّقه`, 'cal']);
  if (RD.pct < 100) { const n = RD.R.filter(r => r.lvl !== 'r').length; steps.push(['🎯', `${n} ${pfW(n, 'مؤشر')} غير جاهز للمقيّم`, 'rdy']); }
  return `<div class="khhub">
    <div class="khrings">${khRing(T.have, '#2563eb', 'التوفّر', 'وصل منها شيء', khTr(T.have, base && base.T[0]))}${khRing(T.done, '#16a34a', 'الاكتمال', 'بلغ حدّه الأدنى', khTr(T.done, base && base.T[1]))}${khRing(T.q, '#0891b2', 'الجودة', 'له شاهد قوي', khTr(T.q, base && base.T[2]))}${khRing(RD.pct, '#7c3aed', 'الجاهزية', 'مؤشرات جاهزة للمقيّم', khTr(RD.pct, base && base.T[3]))}</div>
    <div class="khlgd">${khBar(T, 12)}<span class="khlg">${KH_ST.filter(z => T.c[z[0]]).map(z => `<i><b style="background:${z[3]}"></b>${z[2]} ${T.c[z[0]]}</i>`).join('')}</span>${base ? `<small class="khmut">الأسهم ▲▼ مقارنة بـ ${pfHij(base.at)}</small>` : '<small class="khmut">ستظهر أسهم التقدم بعد أسبوع من المتابعة</small>'}</div>
    ${steps.length ? `<div class="khsteps"><b>🧭 الخطوات التالية</b>${steps.slice(0, 4).map(s => `<button type="button" data-kh="go" data-t="${s[2]}"><i>${s[0]}</i><span>${esc(s[1])}</span><em>←</em></button>`).join('')}</div>` : '<div class="khsteps ok"><b>✅ لا خطوات عاجلة — الخزانة في حالة ممتازة</b></div>'}
    <div class="khtools">${KH_TOOLS.map(t => `<button type="button" class="khtool" data-kh="go" data-t="${t[0]}" style="--c:${t[3]}"><i>${t[1]}</i><b>${t[2]}</b><small>${esc(stat[t[0]] || '')}</small></button>`).join('')}</div>
    <details class="khx"${KZ.hubX ? ' open' : ''}><summary data-kh="hubX">🧰 أدوات إضافية <small>رسم الأثر · الاستبانات · مراجعة الزميل · بروفة المقيّم</small></summary><div class="khtools sm">${KH_XTOOLS.map(t => `<button type="button" class="khtool" data-kh="go" data-t="${t[0]}" style="--c:${t[3]}"><i>${t[1]}</i><b>${t[2]}</b><small>${esc(stat[t[0]] || '')}</small></button>`).join('')}</div></details>
    <p class="kzh khfoot">كل المطبوعات (إشعارات، متأخرون، تقارير، شهادات، Excel) في تبويب <button type="button" class="lnk" data-kz="tab" data-t="out">🖨 المخرجات</button>.</p></div>`; }
function khPanel(t, L) { try { return ({ gap: khGapP, enh: khEnh, rdy: L2 => khRdyP(L2) + khQualP(L2, 1), qual: L2 => khRdyP(L2) + khQualP(L2, 1), cal: khCalP, doc: khDocP, imp: khImpP, sv: khSvP, peer: khPeerP, mock: khMockP }[t] || (() => ''))(L); } catch (e) { console.error(e); return '<p class="kzh">تعذّر عرض هذه الأداة.</p>'; } }
function khHead(ic, t, sub, c) { return `<div class="khph" style="--c:${c}"><i>${ic}</i><div><h3>${t}</h3><p>${sub}</p></div></div>`; }
function khDomChips(cur, attr) { return `<div class="kzrcs">${[{ k: '', d: 'كل المجالات', c: '#334155', ic: '🗂' }, ...khDoms()].map(D => `<button type="button" class="kzrc${(cur || '') === D.k ? ' on' : ''}" ${attr} data-d="${D.k}" style="--c:${D.c}"><span>${D.ic} ${esc(D.d)}</span></button>`).join('')}</div>`; }
function khTyChips(it) { return `<span class="khty">${['p', 'e', 'i'].map(t => `<i class="${it.pei.has(t) ? 'on' : ''}" style="--c:${KH_TY[t][2]}" title="${KH_TY[t][1]}${it.pei.has(t) ? ' ✓' : ' — ناقص'}">${KH_TY[t][0]} ${KH_TY[t][1]}</i>`).join('')}</span>`; }

/* ---------- 🧩 تعزيز الشواهد ---------- */
function khSug(it, L) { if (!PF_EVM_MODEL || !PF_EVM_MODEL.rank) return []; const own = new Set(it.F.map(f => f.id)), out = [];
  L.forEach(o => { if (o === it) return; o.F.forEach(f => { if (own.has(f.id) || out.some(z => z.f.id === f.id)) return; let r; try { r = PF_EVM_MODEL.rank(f); } catch (e) { return; } const ix = r.findIndex(z => z[0] === it.k); if (ix < 0 || ix > 3) return; const c = r[ix][1], top = r[0][1]; if (c >= 0.12 && c >= top * 0.6) out.push({ f, o, c }); }); });
  return out.sort((a, b) => b.c - a.c).slice(0, 4); }
function khEnh(L) { const K = khCfg(), dk = KZ.hubDom || '', A = L.filter(it => (!dk || khDomK(it) === dk) && it.F.length && (khSt(it) === 'part' || it.pei.size < 3 || it.alsoIds.size)), op = KZ.enhOp;
  const minSel = (attr, cur, def) => `<select class="in sm" ${attr}>${def ? `<option value="">${def}</option>` : ''}${[1, 2, 3, 4, 5].map(n => khOpt(n, cur, n + ' ' + pfW(n, 'شاهد'))).join('')}</select>`;
  const row = it => { const s = khSt(it), o = op === it.k, sg = o ? khSug(it, L) : [];
    return `<div class="khen${s === 'part' ? ' part' : ''}${o ? ' op' : ''}"><div class="khenh"><div><b>${esc(it.t)}</b><small>${esc(it.x.id.toUpperCase())} · 👤 ${esc(it.w)} · ${it.F.length} من ${it.min} ${pfW(it.min, 'شاهد')}${s === 'part' ? ' · <em style="color:#d97706">◐ جزئي</em>' : ' · ✅'}</small>${khTyChips(it)}</div><button type="button" class="btn sm ghost" data-kh="enhOp" data-k="${it.k}">${o ? '▴' : '▾'}</button></div>
      ${o ? `<div class="khend"><div class="khrow"><label>الحد الأدنى لهذا الشاهد ${minSel(`data-kh="minI" data-k="${it.k}"`, K.minI[it.k] || '', 'حسب المجال (' + khMin(Object.assign({}, it, { k: '__' })) + ')')}</label></div>
        <b class="khdt">📝 نماذج توثيق جاهزة باسم هذا الشاهد</b><div class="acts wrap"><button type="button" class="btn sm" data-kh="tpl" data-k="${it.k}" data-y="rep">⚙️ تقرير تنفيذ</button><button type="button" class="btn sm" data-kh="tpl" data-k="${it.k}" data-y="att">🧾 كشف حضور</button><button type="button" class="btn sm" data-kh="tpl" data-k="${it.k}" data-y="sv">📈 استبانة أثر</button><button type="button" class="btn sm" data-kh="tpl" data-k="${it.k}" data-y="all">🖨 الثلاثة</button></div>
        <b class="khdt">🔗 ملفات من مجلدات أخرى تصلح شاهداً هنا أيضاً</b>${sg.length ? `<div class="kzcl">${sg.map(z => `<div class="kzcr"><span class="kzth">${kzThumb(z.f)}</span><div><b>${esc(String(z.f.name).slice(0, 70))}</b><small>📂 في: ${esc(z.o.t)} · تطابق ${Math.round(z.c * 100)}%</small></div><span class="kzca"><button type="button" class="btn sm" data-kz="openf" data-k="${z.o.k}" data-id="${z.f.id}">فتح</button><button type="button" class="btn sm pri" data-kh="also" data-k="${it.k}" data-id="${z.f.id}">🔗 أضفه هنا أيضاً</button></span></div>`).join('')}</div><p class="kzh">الإضافة لا تنسخ الملف ولا تنقله؛ يبقى في مجلده ويُحسب هنا أيضاً.</p>` : '<p class="kzh">لا توجد ملفات أخرى مطابقة بدرجة كافية.</p>'}
        ${it.alsoIds.size ? `<b class="khdt">مرتبط هنا من مجلدات أخرى</b><div class="kzcl">${it.F.filter(f => it.alsoIds.has(f.id)).map(f => `<div class="kzcr"><span class="kzth">${kzThumb(f)}</span><div><b>${esc(String(f.name).slice(0, 70))}</b></div><span class="kzca"><button type="button" class="btn sm ghost" data-kh="alsoX" data-k="${it.k}" data-id="${f.id}">✕ فك الربط</button></span></div>`).join('')}</div>` : ''}
        <b class="khdt">🏷 نوع كل ملف (للتصحيح عند الحاجة)</b><div class="kzcl">${it.F.map(f => `<div class="kzcr"><span class="kzth">${kzThumb(f)}</span><div><b>${esc(String(f.name).slice(0, 60))}</b></div><span class="kzca"><select class="in sm" data-kh="fty" data-id="${f.id}">${khOpt('', f.kzT || '', 'تلقائي: ' + khTypes(Object.assign({}, f, { kzT: '' }), it).map(t => KH_TY[t][1]).join('+'))}${Object.keys(KH_TY).map(t => khOpt(t, f.kzT || '', KH_TY[t][0] + ' ' + KH_TY[t][1])).join('')}</select></span></div>`).join('')}</div></div>` : ''}</div>`; };
  const nPart = A.filter(it => khSt(it) === 'part').length;
  return khHead('🧩', 'تعزيز الشواهد', 'الشاهد لا يُعد مكتملاً حتى يبلغ حدّه الأدنى من الملفات، ويُستحسن أن يجمع التخطيط والتنفيذ والأثر.', '#d97706')
    + `<div class="khcard"><b>الحد الأدنى للملفات</b><div class="khrow"><label>العام ${minSel('data-kh="minN"', K.minN)}</label>${khDoms().map(D => `<label>${D.ic} ${esc(D.d)} ${minSel(`data-kh="minD" data-d="${D.k}"`, K.minD[D.k] || '', 'كالعام')}</label>`).join('')}</div><p class="kzh">القرارات والشهادات والخطة المعتمدة يكفيها ملف واحد تلقائياً، ويمكنك تغيير حدّ أي شاهد من تفاصيله.</p></div>
    ${khDomChips(dk, 'data-kh="hubDom"')}
    <div class="khbar2"><span><b>${nPart}</b> ${pfW(nPart, 'شاهد')} جزئي · <b>${A.length - nPart}</b> مكتمل ينقصه نوع</span><span class="acts"><button type="button" class="btn sm pri" data-kh="reqPart"${nPart ? '' : ' disabled'}>🖨 طلب تعزيز من المسؤولين</button><button type="button" class="btn sm" data-kh="tplAll"${A.length ? '' : ' disabled'}>📝 نماذج لكل ما يلزم</button></span></div>
    ${A.length ? A.sort((a, b) => (khSt(a) === 'part' ? 0 : 1) - (khSt(b) === 'part' ? 0 : 1) || a.F.length - b.F.length).map(row).join('') : '<div class="khempty">✅ كل الشواهد في هذا النطاق بلغت حدّها الأدنى وجمعت الأنواع الثلاثة</div>'}`; }
function khTplPages(it, y) { const sch = esc(S.s.school || ''), hd = (t) => title(t, `${sch} — ${esc(it.x.id.toUpperCase())} ${esc(it.x.t)}`), box = (l, h) => `<tr><th style="width:32%;background:${LCOL};border:1px solid #94a3b8;padding:2mm;text-align:right">${l}</th><td style="border:1px solid #94a3b8;padding:2mm;height:${h || 9}mm"></td></tr>`, tb = r => `<table style="width:100%;border-collapse:collapse;font-size:11pt">${r}</table>`;
  const sig = `<div style="display:flex;justify-content:space-between;margin-top:8mm;font-size:11pt"><span>المنفذ: ................ التوقيع: ........</span><span style="text-align:center">مدير المدرسة<br>${esc(S.s.principal || '')}</span></div>`;
  const P = [];
  if (y === 'rep' || y === 'all') P.push(hd('تقرير تنفيذ: ' + esc(it.t)) + tb(box('اسم البرنامج / النشاط') + box('التاريخ واليوم') + box('المكان') + box('المنفذ / المنفذون') + box('الفئة المستهدفة وعدد المستفيدين') + box('الأهداف', 22) + box('إجراءات التنفيذ', 30) + box('النتائج والأثر (بالأرقام إن أمكن)', 22) + box('التوصيات', 14)) + `<p style="margin:3mm 0 1mm;font-weight:800">صور التنفيذ</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm">${'<div style="border:1px dashed #94a3b8;height:38mm"></div>'.repeat(4)}</div>` + sig);
  if (y === 'att' || y === 'all') P.push(hd('كشف حضور: ' + esc(it.t)) + `<p style="font-size:11pt;margin:0 0 2mm">البرنامج: ........................................ التاريخ: ..../..../....هـ &nbsp; المكان: ................</p>` + T([['م', 'الاسم', 'الصف / الصفة', 'التوقيع'].map(h => H(h)), ...Array.from({ length: 22 }, (z, i) => [kzLab(i + 1), kzC(''), kzC(''), kzC('')])], { cls: 'dense' }) + sig);
  if (y === 'sv' || y === 'all') P.push(khSvForm({ t: 'استبانة قياس أثر: ' + it.t, k: it.k, aud: 'st', sc: 3, q: khSvDef('st', it.t) }, it));
  return P.map(pg => ({ land: false, t: it.t, pages: [pg] })); }

/* ---------- 🎯 جاهزية المؤشرات ---------- */
function khRdyP(L) { const RD = khReady(L), dk = KZ.hubDom || '', D = khDoms();
  return khHead('🎯', 'جاهزية المؤشرات للمقيّم', 'المؤشر «جاهز» إذا وصلت كل شواهده المطلوبة وفيها شاهد قوي واحد على الأقل.', '#7c3aed') + khDomChips(dk, 'data-kh="hubDom"')
    + D.filter(d => !dk || d.k === dk).map(d => { const R = RD.R.filter(r => r.D.k === d.k); if (!R.length) return ''; const p = khPc(R.filter(r => r.lvl === 'r').length, R.length);
      return `<div class="khcard" style="--c:${d.c}"><div class="khdh"><b>${d.ic} ${esc(d.d)}</b><span class="khpct" style="color:${d.c}">${p}%</span></div><span class="khbar" style="height:9px"><i style="width:${p}%;background:${d.c}"></i></span>
        <div class="khind">${R.map(r => `<div class="khi ${r.lvl}"><b>${esc(r.x.id.toUpperCase())}</b><span>${esc(r.x.t)}<small>${r.has}/${r.A.length} وصل · ${r.strong} قوي</small></span><i>${r.lvl === 'r' ? '✅ جاهز' : r.lvl === 'p' ? '⚠ جزئي' : '🔴 غير جاهز'}</i></div>`).join('')}</div></div>`; }).join('')
    + `<div class="acts"><button type="button" class="btn pri" data-kh="prRdy">🖨 طباعة تقرير الجاهزية</button></div>`; }
function khRdyPrint() { const { L } = kzData(), RD = khReady(L); return pfOut(kzTblG('تقرير جاهزية المؤشرات للتقويم', (S.s.school || '') + ' — ' + pfHij(Date.now()) + ` — الجاهزية ${RD.pct}%`, ['م', 'المجال', 'المؤشر', 'المطلوب', 'وصل', 'قوي', 'الحالة'], RD.R.map((r, i) => [kzLab(i + 1), kzC(r.D.d), kzC(r.x.id.toUpperCase() + ' ' + r.x.t, 'right'), kzC(r.A.length), kzC(r.has), kzC(r.strong), kzC(r.lvl === 'r' ? '✅ جاهز' : r.lvl === 'p' ? '⚠ جزئي' : '🔴 غير جاهز')]), { land: true }), fname('تقرير جاهزية المؤشرات'), kzOutOp()); }

/* ---------- ⭐ الجودة والاستمرارية ---------- */
function khCont(it) { const ds = it.F.map(f => f.dt || f.ts).filter(Boolean).sort((a, b) => a - b); if (ds.length < 2) return null; const span = Math.round((ds[ds.length - 1] - ds[0]) / KH_DAY), mon = new Set(ds.map(t => pfHij(t).replace(/^\d+\s*/, ''))).size; return { span, mon, n: ds.length }; }
function khQualP(L, sub) { const dk = KZ.hubDom || '', A = L.filter(it => !dk || khDomK(it) === dk), weak = A.filter(it => it.F.length && !it.strong), cont = A.map(it => ({ it, c: khCont(it) })).filter(z => z.c && z.c.span < 7);
  const tip = it => { const f = it.F.slice().sort((a, b) => (it.sc[b.id] ? it.sc[b.id].s : 0) - (it.sc[a.id] ? it.sc[a.id].s : 0))[0], s = f && it.sc[f.id], T = []; if (!it.pei.has('i')) T.push('أضف شاهد أثر بالأرقام (قبل/بعد) أو نتائج استبانة'); if (s && !s.why.includes('مؤرخ')) T.push('اذكر التاريخ في التقرير'); if (s && s.why.includes('دقة منخفضة')) T.push('ارفع صورة أوضح'); if (!T.length) T.push('أضف تقريراً مكتوباً يصف التنفيذ والنتائج'); return T.join(' · '); };
  return (sub ? '<h3 class="khsub">⭐ الجودة والاستمرارية <small>الشاهد القوي موثّق ومؤرخ ويُظهر أثراً مقاساً، والمقيّم يفضّل شواهد موزعة على الفصل.</small></h3>' : khHead('⭐', 'الجودة والاستمرارية', 'الشاهد القوي: موثّق ومؤرخ ويُظهر أثراً مقاساً. والمقيّم يفضّل شواهد موزعة على الفصل لا مجمّعة في أسبوع.', '#0891b2') + khDomChips(dk, 'data-kh="hubDom"'))
    + `<div class="khcard"><b>الجودة حسب المجال</b>${khDoms().map(d => { const B = L.filter(it => khDomK(it) === d.k); if (!B.length) return ''; const q = khPc(B.filter(it => it.strong).length, B.length); return `<div class="khqd"><span>${d.ic} ${esc(d.d)}</span><span class="khbar" style="height:9px"><i style="width:${q}%;background:${d.c}"></i></span><b>${q}%</b></div>`; }).join('')}</div>
    <div class="khcard"><b>💪 شواهد وصلت لكنها ضعيفة (${weak.length})</b>${weak.length ? weak.slice(0, 60).map(it => `<div class="khwk"><div><b>${esc(it.t)}</b><small>👤 ${esc(it.w)} · أقوى ملف ${it.best}/100</small><small class="khtip">💡 ${esc(tip(it))}</small></div><button type="button" class="btn sm" data-kz="open" data-k="${it.k}">📂 فتح</button></div>`).join('') : '<p class="kzh">✅ كل ما وصل في هذا النطاق شواهد قوية.</p>'}</div>
    <div class="khcard"><b>📆 شواهد مجمّعة في أقل من أسبوع (${cont.length})</b>${cont.length ? cont.slice(0, 60).map(z => `<div class="khwk"><div><b>${esc(z.it.t)}</b><small>${z.c.n} ${pfW(z.c.n, 'ملف')} خلال ${khDays(Math.max(1, z.c.span))} — يُستحسن إضافة شاهد من فترة أخرى يثبت الاستمرار</small></div></div>`).join('') : '<p class="kzh">✅ لا توجد شواهد مجمّعة في فترة قصيرة.</p>'}<p class="kzh">تُحسب الفترة من تاريخ المستند إن وُجد، وإلا من تاريخ الرفع.</p></div>
    <div class="acts"><button type="button" class="btn pri" data-kh="prQual">🖨 طباعة تقرير الجودة</button></div>`; }
function khQualPrint() { const { L } = kzData(), weak = L.filter(it => it.F.length && !it.strong); if (!weak.length) return toast('✓ لا توجد شواهد ضعيفة'); return pfOut(kzTblG('تقرير جودة الشواهد — ما يحتاج تقوية', (S.s.school || '') + ' — ' + pfHij(Date.now()), ['م', 'المجال', 'الشاهد', 'المسؤول', 'الملفات', 'أقوى ملف', 'الأنواع الناقصة'], weak.map((it, i) => [kzLab(i + 1), kzC(it.D.d), kzC(it.t, 'right'), kzC(it.w), kzC(it.F.length), kzC(it.best + '/100'), kzC(['p', 'e', 'i'].filter(t => !it.pei.has(t)).map(t => KH_TY[t][1]).join('، ') || '—')]), { land: true }), fname('تقرير جودة الشواهد'), kzOutOp()); }

/* ---------- 📅 لوحة التقويم ---------- */
function khCalP(L) { const O = khOcc(L);
  return khHead('📅', 'التقويم والتوثيق', 'كل مناسبة مرتبطة بشاهدها: وثّقها يوم حدوثها بدل البحث عنها لاحقاً.', '#db2777') + `<div class="acts"><button type="button" class="btn pri" data-kh="go" data-t="doc">📸 توثيق فعالية الآن</button></div>`
    + `<div class="khcal">${O.map(o => { const st = o.docs.length ? ['ok', '✅ موثّقة', `${o.docs.length} ${pfW(o.docs.length, 'ملف')}`] : o.dl > 0 ? ['up', '⏳ قادمة', 'بعد ' + khDays(o.dl)] : o.dl === 0 ? ['now', '📍 اليوم', 'وثّقها الآن'] : ['miss', '⚠ لم تُوثّق', 'مضى ' + khDays(-o.dl)];
      return `<div class="khoc ${st[0]}"><div class="khod"><b>${new Date(o.ts).getDate()}</b><small>${new Date(o.ts).toLocaleDateString('ar-SA-u-ca-gregory', { month: 'short' })}</small></div><div class="khot"><b>${esc(o.n)}</b><small>${pfHij(o.ts)}${o.hol ? ` · <em>${esc(o.hol)}</em>` : ''}</small><small>📂 ${o.A.map(it => esc(it.t)).join(' · ')}</small></div><div class="khos"><i>${st[1]}</i><small>${st[2]}</small>${o.docs.length ? '' : `<button type="button" class="btn sm pri" data-kh="doc" data-k="${o.A[0].k}" data-o="${esc(o.n)}">📸 وثّق</button>`}</div></div>`; }).join('')}</div>
    <p class="kzh">تُعد المناسبة موثّقة إذا وُجد في مجلدها ملف يذكرها في اسمه أو محتواه. والمناسبة التي تقع في إجازة تُوثَّق فعاليتها في آخر يوم دراسي قبلها.</p>`; }

/* ---------- 📸 وثّق الآن ---------- */
let KH_DOCF = [];
function khDocP(L) { const d = KZ.docD || {}, k = d.k || (L.find(it => khSt(it) !== 'ok') || L[0] || {}).k;
  const fld = (n, l, ph, ta) => ta ? `<label class="khf"><span>${l}</span><textarea class="in" rows="3" data-khd="${n}" placeholder="${ph || ''}">${esc(d[n] || '')}</textarea></label>` : `<label class="khf"><span>${l}</span><input class="in" data-khd="${n}" value="${esc(d[n] || '')}" placeholder="${ph || ''}"></label>`;
  return khHead('📸', 'وثّق الآن', 'املأ ما تعرفه وأرفق الصور، فيُنشأ تقرير توثيق مرتب بشعار المدرسة ويدخل مجلد الشاهد مباشرة.', '#059669')
    + `<div class="khcard khform"><label class="khf"><span>الشاهد</span>${khItemSel(L, k, 'data-khd="k"')}</label>
      ${fld('t', 'اسم البرنامج / الفعالية', 'مثال: الاحتفاء بيوم التأسيس')}<div class="khrow2">${fld('dt', 'التاريخ', pfHij(Date.now()))}${fld('pl', 'المكان', 'الساحة المدرسية')}</div>
      <div class="khrow2">${fld('ex', 'المنفذ', 'رائد النشاط')}${fld('bn', 'المستفيدون وعددهم', 'طلاب المدرسة (450 طالباً)')}</div>
      ${fld('go', 'الأهداف', 'هدف في كل سطر', 1)}${fld('ds', 'وصف التنفيذ', 'ماذا حدث؟', 1)}${fld('rs', 'النتائج والأثر (اختياري)', 'مثال: شارك 120 طالباً، وارتفعت نسبة … من 60% إلى 80%', 1)}
      <label class="khf"><span>الصور (حتى 4 في التقرير)</span><input type="file" accept="image/*" multiple data-kh="docImg"></label><div class="khthumbs">${KH_DOCF.map((f, i) => `<span><img src="${f.u}" alt=""><button type="button" data-kh="docImgX" data-i="${i}">✕</button></span>`).join('')}</div>
      <label class="kzrck"><input type="checkbox" data-khd="sep"${d.sep === 0 ? '' : ' checked'}> حفظ الصور منفصلة أيضاً في المجلد</label>
      <div class="acts"><button type="button" class="btn pri" data-kh="docGo">💾 إنشاء التقرير وحفظه في المجلد</button><button type="button" class="btn" data-kh="docPv">👁 معاينة</button><button type="button" class="btn ghost" data-kh="docClr">مسح</button></div></div>`; }
async function khDocBuild() { const d = KZ.docD || {}, { L } = kzData(), it = L.find(z => z.k === d.k); if (!it) { toast('اختر الشاهد أولاً', true); return null; } if (!String(d.t || '').trim()) { toast('اكتب اسم البرنامج أو الفعالية', true); return null; }
  const imgs = []; for (const f of KH_DOCF.slice(0, 4)) { const u = await khImgData(f.f, 1100); if (u) imgs.push(u); }
  const r = (l, v) => v ? `<tr><th style="width:26%;background:${LCOL};border:1px solid #94a3b8;padding:2mm;text-align:right;vertical-align:top">${l}</th><td style="border:1px solid #94a3b8;padding:2mm;white-space:pre-line">${esc(v)}</td></tr>` : '';
  const html = title('تقرير توثيق: ' + esc(d.t), `${esc(S.s.school || '')} — ${esc(it.x.id.toUpperCase())} ${esc(it.x.t)}`) + `<table style="width:100%;border-collapse:collapse;font-size:11pt">${r('الشاهد', it.t)}${r('التاريخ', d.dt || pfHij(Date.now()))}${r('المكان', d.pl)}${r('المنفذ', d.ex)}${r('المستفيدون', d.bn)}${r('الأهداف', d.go)}${r('وصف التنفيذ', d.ds)}${r('النتائج والأثر', d.rs)}</table>`
    + (imgs.length ? `<div style="display:grid;grid-template-columns:${imgs.length === 1 ? '1fr' : '1fr 1fr'};gap:3mm;margin-top:3mm">${imgs.map(u => `<img src="${u}" style="width:100%;height:${imgs.length <= 2 ? 70 : 52}mm;object-fit:cover;border-radius:2mm;border:1px solid #cbd5e1">`).join('')}</div>` : '')
    + `<div style="display:flex;justify-content:space-between;margin-top:6mm;font-size:11pt"><span>المنفذ: ${esc(d.ex || '................')}</span><span style="text-align:center">مدير المدرسة<br>${esc(S.s.principal || '')}</span></div>`;
  const txt = ['تقرير توثيق', d.t, it.t, d.dt, d.pl, d.ex, d.bn, d.go, d.ds, d.rs].filter(Boolean).join(' — ');
  return { it, G: [{ land: false, t: d.t, pages: [html] }], txt, name: `${it.t} - تقرير توثيق ${d.t}` }; }

/* ---------- 📈 رسم الأثر ---------- */
function khImpD() { const K = khCfg(); if (!K.impD || typeof K.impD !== 'object') K.impD = { k: '', m: '', u: '%', pts: [['قبل البرنامج', ''], ['بعد البرنامج', '']], nt: '' }; if (!Array.isArray(K.impD.pts)) K.impD.pts = [['قبل البرنامج', ''], ['بعد البرنامج', '']]; return K.impD; }
function khImpTxt(D) { const v = D.pts.filter(p => p[1] !== '' && isFinite(+p[1])); if (v.length < 2) return ''; const a = +v[0][1], b = +v[v.length - 1][1], d = +(b - a).toFixed(1), u = D.u === '%' ? '%' : '';
  return `${d >= 0 ? 'ارتفعت' : 'انخفضت'} ${D.m || 'القيمة'} من ${a}${u} إلى ${b}${u} (${d > 0 ? '+' : ''}${d}${u === '%' ? ' نقطة' : ''})`; }
function khChart(D, w, h) { const c = document.createElement('canvas'), dpr = 2; c.width = w * dpr; c.height = h * dpr; const x = c.getContext('2d'); x.scale(dpr, dpr); const ff = getComputedStyle(document.body).fontFamily || 'sans-serif';
  const P = D.pts.filter(p => p[1] !== '' && isFinite(+p[1])); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); if (!P.length) return c.toDataURL('image/png');
  const mx = Math.max(...P.map(p => +p[1]), D.u === '%' ? 100 : 1) * 1.12, pad = { t: Math.round(w / 15), b: Math.round(w / 12), l: 20, r: 20 }, cw = w - pad.l - pad.r, ch = h - pad.t - pad.b, bw = Math.min(110, cw / P.length * 0.56), cols = ['#94a3b8', '#60a5fa', '#34d399', '#16a34a', '#0d9488', '#7c3aed'];
  x.strokeStyle = '#e2e8f0'; x.lineWidth = 1; for (let i = 0; i <= 4; i++) { const y = pad.t + ch * i / 4; x.beginPath(); x.moveTo(pad.l, y); x.lineTo(w - pad.r, y); x.stroke(); }
  P.forEach((p, i) => { const v = +p[1], bh = ch * v / mx, cx = pad.l + cw * (i + 0.5) / P.length, y = pad.t + ch - bh, col = i === P.length - 1 ? '#16a34a' : cols[Math.min(i, cols.length - 1)];
    const g = x.createLinearGradient(0, y, 0, y + bh); g.addColorStop(0, col); g.addColorStop(1, col + 'aa'); x.fillStyle = g; const r = 8; x.beginPath(); x.moveTo(cx - bw / 2, y + bh); x.lineTo(cx - bw / 2, y + r); x.quadraticCurveTo(cx - bw / 2, y, cx - bw / 2 + r, y); x.lineTo(cx + bw / 2 - r, y); x.quadraticCurveTo(cx + bw / 2, y, cx + bw / 2, y + r); x.lineTo(cx + bw / 2, y + bh); x.closePath(); x.fill();
    x.fillStyle = '#0f172a'; x.font = `800 ${Math.round(w / 24)}px ${ff}`; x.textAlign = 'center'; x.fillText(v + (D.u === '%' ? '%' : ''), cx, y - 8); x.fillStyle = '#334155'; x.font = `600 ${Math.round(w / 32)}px ${ff}`; x.fillText(String(p[0] || '').slice(0, 24), cx, h - pad.b + Math.round(w / 22)); });
  return c.toDataURL('image/png'); }
function khImpP(L) { const D = khImpD(), k = D.k || (L.find(it => it.F.length && !it.pei.has('i')) || L[0] || {}).k, tx = khImpTxt(D), img = D.pts.some(p => p[1] !== '') ? khChart(D, 640, 300) : '';
  return khHead('📈', 'رسم الأثر', 'أدخل أرقامك الحقيقية قبل البرنامج وبعده، فيُنشأ رسم بياني ونص أثر جاهزان، ويُحفظان شاهد أثر في المجلد.', '#16a34a')
    + `<div class="khcard khform"><label class="khf"><span>الشاهد</span>${khItemSel(L, k, 'data-khi="k"')}</label>
      <div class="khrow2"><label class="khf"><span>ماذا تقيس؟</span><input class="in" data-khi="m" value="${esc(D.m)}" placeholder="مثال: نسبة الحضور، متوسط الدرجات"></label><label class="khf"><span>الوحدة</span><select class="in" data-khi="u">${khOpt('%', D.u, 'نسبة %')}${khOpt('n', D.u, 'عدد / درجة')}</select></label></div>
      <b class="khdt">القراءات (من الأقدم للأحدث)</b>${D.pts.map((p, i) => `<div class="khpt"><input class="in" data-khi="pl" data-i="${i}" value="${esc(p[0])}" placeholder="الفترة"><input class="in" type="number" inputmode="decimal" data-khi="pv" data-i="${i}" value="${esc(String(p[1]))}" placeholder="القيمة">${D.pts.length > 2 ? `<button type="button" class="btn sm ghost" data-kh="ptX" data-i="${i}">✕</button>` : ''}</div>`).join('')}${D.pts.length < 6 ? '<button type="button" class="btn sm" data-kh="ptAdd">＋ قراءة</button>' : ''}
      <label class="khf"><span>ملاحظة تظهر تحت الرسم (اختياري)</span><input class="in" data-khi="nt" value="${esc(D.nt || '')}" placeholder="مصدر الأرقام: نظام نور — الفصل الأول"></label>
      ${img ? `<div class="khchart"><img src="${img}" alt="رسم الأثر">${tx ? `<p>${esc(tx)}</p>` : ''}</div>` : '<p class="kzh">أدخل قراءتين على الأقل ليظهر الرسم.</p>'}
      <div class="acts"><button type="button" class="btn pri" data-kh="impGo"${tx ? '' : ' disabled'}>💾 حفظه شاهد أثر في المجلد</button><button type="button" class="btn" data-kh="impPr"${tx ? '' : ' disabled'}>🖨 طباعة</button></div></div>`; }
function khImpGroups(D, it) { const img = khChart(D, 760, 360), tx = khImpTxt(D);
  return [{ land: false, t: 'شاهد أثر', pages: [title('قياس أثر: ' + esc(D.m || it.t), `${esc(S.s.school || '')} — ${esc(it.x.id.toUpperCase())} ${esc(it.x.t)}`) + `<p style="font-size:12pt;margin:0 0 3mm"><b>الشاهد:</b> ${esc(it.t)}</p><img src="${img}" style="width:100%;border:1px solid #e2e8f0;border-radius:3mm">`
    + `<div style="margin-top:4mm;padding:3mm 4mm;border-radius:3mm;background:#f0fdf4;border:1px solid #86efac;font-size:13pt;font-weight:800;color:#166534">📈 ${esc(tx)}</div>` + T([['الفترة', 'القيمة'].map(h => H(h)), ...D.pts.filter(p => p[1] !== '').map(p => [kzC(p[0]), kzC(p[1] + (D.u === '%' ? '%' : ''))])], { cls: 'dense' })
    + (D.nt ? `<p style="font-size:10pt;color:#475569;margin-top:2mm">${esc(D.nt)}</p>` : '') + `<div style="display:flex;justify-content:flex-end;margin-top:8mm;font-size:11pt"><span style="text-align:center">مدير المدرسة<br>${esc(S.s.principal || '')}</span></div>`] }]; }

/* ---------- 📝 الاستبانات ---------- */
function khSvDef(aud, t) { const n = '«' + String(t || 'البرنامج').slice(0, 60) + '»';
  return aud === 'pa' ? [`اطلعت على برنامج ${n} الذي قدمته المدرسة.`, 'لاحظت أثراً إيجابياً على ابني بعد البرنامج.', 'كان تواصل المدرسة معي بشأن البرنامج واضحاً.', 'أرى أن البرنامج يلبي احتياجات الطلاب.', 'أؤيد استمرار المدرسة في تقديم برامج مماثلة.']
    : aud === 'te' ? [`أسهم برنامج ${n} في تطوير ممارساتي المهنية.`, 'كانت أهداف البرنامج واضحة ومحددة.', 'أستطيع تطبيق ما تعلمته داخل الفصل.', 'كان تنظيم البرنامج ووقته مناسبين.', 'أرغب في المشاركة في برامج مماثلة.']
    : [`استفدت من برنامج ${n}.`, 'كانت أهداف البرنامج واضحة لي.', 'أسهم البرنامج في تطوير معارفي أو سلوكي.', 'كان تنظيم البرنامج ووقته مناسبين.', 'أرغب في المشاركة في برامج مماثلة.']; }
const KH_AUD = { st: 'الطلاب', pa: 'أولياء الأمور', te: 'المعلمون' };
const khSc = sc => sc === 5 ? ['موافق بشدة', 'موافق', 'محايد', 'غير موافق', 'غير موافق بشدة'] : ['موافق', 'محايد', 'غير موافق'];
const khScW = sc => sc === 5 ? [1, .75, .5, .25, 0] : [1, .5, 0];
function khSvRes(s) { const W = khScW(s.sc), per = s.q.map((q, i) => { const c = (s.cnt && s.cnt[i]) || [], n = c.reduce((a, v) => a + (+v || 0), 0); return { n, p: n ? Math.round(c.reduce((a, v, j) => a + (+v || 0) * W[j], 0) / n * 100) : null }; }), ok = per.filter(z => z.p != null);
  return { per, all: ok.length ? Math.round(ok.reduce((a, z) => a + z.p, 0) / ok.length) : null, n: Math.max(0, ...per.map(z => z.n)) }; }
function khSvForm(s, it) { const sc = khSc(s.sc);
  return title(esc(s.t), `${esc(S.s.school || '')} — الفئة: ${esc(KH_AUD[s.aud] || '')}`) + `<p style="font-size:11pt;margin:0 0 3mm">عزيزي المشارك: نرجو التكرم بوضع علامة (✓) في الخانة التي تعبّر عن رأيك، علماً بأن الاستبانة لا تتطلب ذكر الاسم.</p>`
    + T([['م', 'العبارة', ...sc].map(h => H(h)), ...s.q.map((q, i) => [kzLab(i + 1), kzC(q, 'right'), ...sc.map(() => kzC('◯'))])], { cls: 'dense' }) + `<p style="font-size:11pt;margin-top:4mm">مقترحاتك: ...........................................................................................</p><p style="text-align:center;margin-top:6mm;font-size:11pt">شاكرين تعاونكم — إدارة المدرسة</p>`; }
function khSvP(L) { const K = khCfg(), ed = KZ.svEd, nw = KZ.svNew;
  const card = (s, i) => { const it = L.find(z => z.k === s.k), R = khSvRes(s), o = ed === s.id, sc = khSc(s.sc);
    return `<div class="khsv"><div class="khsvh"><div><b>${esc(s.t)}</b><small>👥 ${esc(KH_AUD[s.aud] || '')} · 📂 ${esc(it ? it.t : '—')}${R.all != null ? ` · <em class="khok">الرضا ${R.all}% (${R.n} ${khN(R.n, 'مشارك', 'مشاركان', 'مشاركين', 'مشاركاً')})</em>` : ' · لم تُدخل النتائج'}</small></div>
      <span class="acts"><button type="button" class="btn sm" data-kh="svPr" data-i="${i}">🖨 الاستبانة</button><button type="button" class="btn sm${o ? ' pri' : ''}" data-kh="svEd" data-id="${s.id}">✏️ النتائج</button><button type="button" class="btn sm pri" data-kh="svSave" data-i="${i}"${R.all != null && it ? '' : ' disabled'}>💾 حفظها شاهداً</button><button type="button" class="btn sm ghost" data-kh="svDel" data-i="${i}">🗑</button></span></div>
      ${o ? `<div class="khsvq">${s.q.map((q, qi) => `<div class="khsvr"><div class="khsvt"><span>${qi + 1}. ${esc(q)}</span><b>${R.per[qi].p != null ? R.per[qi].p + '%' : '—'}</b></div><div class="khsvc" style="grid-template-columns:repeat(${sc.length},1fr)">${sc.map((z, j) => `<label><small>${z}</small><input class="in sm" type="number" min="0" inputmode="numeric" data-kh="svC" data-i="${i}" data-q="${qi}" data-j="${j}" value="${(s.cnt && s.cnt[qi] && s.cnt[qi][j]) || ''}"></label>`).join('')}</div></div>`).join('')}</div><p class="kzh">اكتب عدد من اختار كل إجابة من الاستبانات الورقية المجمّعة.</p>` : ''}</div>`; };
  return khHead('📝', 'استبانات الرضا والأثر', 'استبانة ورقية جاهزة باسم الشاهد، تدخل نتائجها بالأعداد فتُحسب نسب الرضا وتُحفظ شاهد أثر.', '#9333ea')
    + (nw ? `<div class="khcard khform"><b>استبانة جديدة</b><label class="khf"><span>الشاهد</span>${khItemSel(L, nw.k, 'data-khs="k"')}</label><div class="khrow2"><label class="khf"><span>الفئة</span><select class="in" data-khs="aud">${Object.keys(KH_AUD).map(a => khOpt(a, nw.aud, KH_AUD[a])).join('')}</select></label><label class="khf"><span>المقياس</span><select class="in" data-khs="sc">${khOpt(3, nw.sc, 'ثلاثي')}${khOpt(5, nw.sc, 'خماسي')}</select></label></div>
      <label class="khf"><span>العبارات (عبارة في كل سطر — عدّلها كما تريد)</span><textarea class="in" rows="6" data-khs="q">${esc(nw.q.join('\n'))}</textarea></label><div class="acts"><button type="button" class="btn pri" data-kh="svAdd">✓ إنشاء الاستبانة</button><button type="button" class="btn ghost" data-kh="svNewX">إلغاء</button></div></div>` : `<div class="acts"><button type="button" class="btn pri" data-kh="svNew">＋ استبانة جديدة</button></div>`)
    + (K.sv.length ? K.sv.map(card).join('') : '<div class="khempty">لا توجد استبانات بعد.</div>') + '<p class="kzh">الاستبانة ورقية؛ جمع الإجابات إلكترونياً يحتاج نموذجاً خارجياً، ويمكنك إدخال نتائجه هنا بالأعداد نفسها.</p>'; }
function khSvGroups(s, it) { const R = khSvRes(s), sc = khSc(s.sc), D = { m: 'نسبة الرضا', u: '%', pts: s.q.map((q, i) => ['العبارة ' + (i + 1), R.per[i].p == null ? '' : R.per[i].p]) }, img = khChart(D, 760, 320);
  return [{ land: false, t: 'نتائج استبانة', pages: [title('نتائج ' + esc(s.t), `${esc(S.s.school || '')} — الفئة: ${esc(KH_AUD[s.aud] || '')} — ${R.n} ${khN(R.n, 'مشارك', 'مشاركان', 'مشاركين', 'مشاركاً')}`) + `<p style="font-size:12pt;margin:0 0 2mm"><b>الشاهد:</b> ${esc(it.t)}</p>`
    + T([['م', 'العبارة', ...sc, 'نسبة الرضا'].map(h => H(h)), ...s.q.map((q, i) => [kzLab(i + 1), kzC(q, 'right'), ...sc.map((z, j) => kzC((s.cnt && s.cnt[i] && s.cnt[i][j]) || 0)), kzC(R.per[i].p == null ? '—' : R.per[i].p + '%')])], { cls: 'dense' })
    + `<img src="${img}" style="width:100%;margin-top:3mm;border:1px solid #e2e8f0;border-radius:3mm"><div style="margin-top:3mm;padding:3mm 4mm;border-radius:3mm;background:#faf5ff;border:1px solid #d8b4fe;font-size:13pt;font-weight:800;color:#6b21a8">نسبة الرضا العامة ${R.all}% من ${R.n} ${khN(R.n, 'مشارك', 'مشاركَين', 'مشاركين', 'مشاركاً')}</div>`] }]; }

/* ---------- 🤝 مراجعة الزميل ---------- */
function khPeerP(L) { const K = khCfg();
  return khHead('🤝', 'مراجعة الزميل', 'يراجع عضو من لجنة التميز شواهد مجال لا يخصه بقائمة تحقق مطبوعة، قبل أن تصل للمقيّم.', '#0d9488')
    + khDoms().map(D => { const A = L.filter(it => khDomK(it) === D.k), p = K.peer[D.k] || {}; if (!A.length) return '';
      return `<div class="khcard" style="--c:${D.c}"><div class="khdh"><b>${D.ic} ${esc(D.d)}</b><small>${A.length} ${pfW(A.length, 'شاهد')} · ${A.filter(it => it.F.length).length} وصل</small></div>
        <div class="khrow"><label>المراجع <input class="in sm" data-kh="peerN" data-d="${D.k}" value="${esc(p.n || '')}" placeholder="اسم عضو اللجنة"></label><button type="button" class="btn sm pri" data-kh="peerPr" data-d="${D.k}">🖨 قائمة التحقق</button><button type="button" class="btn sm${p.at ? ' khokb' : ''}" data-kh="peerOk" data-d="${D.k}">${p.at ? '✅ رُوجع ' + pfHij(p.at) : '☐ تمت المراجعة'}</button></div></div>`; }).join(''); }
function khPeerPrint(dk) { const { L } = kzData(), K = khCfg(), D = khDoms().find(d => d.k === dk), A = L.filter(it => khDomK(it) === dk), p = K.peer[dk] || {}; if (!D || !A.length) return;
  const crit = ['مرتبط بالمؤشر', 'واضح ومقروء', 'مؤرخ', 'معتمد / موقّع', 'يثبت الأثر'];
  return pfOut(kzTblG('قائمة تحقق مراجعة الزميل — ' + D.d, `${S.s.school || ''} — المراجع: ${p.n || '................'} — ${pfHij(Date.now())}`, ['م', 'الشاهد', 'الملفات', 'الأنواع', ...crit, 'ملاحظات'], A.map((it, i) => [kzLab(i + 1), kzC(it.t, 'right'), kzC(it.F.length || '—'), kzC(['p', 'e', 'i'].filter(t => it.pei.has(t)).map(t => KH_TY[t][1][0]).join('/') || '—'), ...crit.map(() => kzC('☐')), kzC('')]), { land: true, per: 14, foot: `<div style="display:flex;justify-content:space-between;margin-top:6mm;font-size:11pt"><span>المراجع: ${esc(p.n || '................')} — التوقيع: ........</span><span>رئيس لجنة التميز: ................</span></div>` }), fname('مراجعة الزميل - ' + D.d), kzOutOp()); }

/* ---------- 🎭 بروفة المقيّم ---------- */
function khMockP(L) { const K = khCfg(), M = KZ.mock;
  if (!M) return khHead('🎭', 'بروفة زيارة المقيّم', 'يختار النظام مؤشرات عشوائية كما يفعل المقيّم، وتجيب: هل تستطيع إبراز شاهدها الآن؟', '#e11d48')
    + `<div class="khcard"><b>عدد المؤشرات</b><div class="acts">${[5, 8, 12].map(n => `<button type="button" class="btn${n === 8 ? ' pri' : ''}" data-kh="mockGo" data-n="${n}">${n} ${pfW(n, 'مؤشر')}</button>`).join('')}</div></div>`
    + (K.mock.length ? `<div class="khcard"><b>البروفات السابقة</b>${K.mock.slice(-8).reverse().map(m => `<div class="khqd"><span>${pfHij(m.at)} · ${m.n} ${pfW(m.n, 'مؤشر')}</span><span class="khbar" style="height:9px"><i style="width:${m.s}%;background:${m.s >= 80 ? '#16a34a' : m.s >= 50 ? '#d97706' : '#dc2626'}"></i></span><b>${m.s}%</b></div>`).join('')}</div>` : '');
  const RD = khReady(L).R;
  if (M.i >= M.X.length) { const ans = M.a, s = khPc(ans.reduce((a, v) => a + (v === 'r' ? 1 : v === 'w' ? .5 : 0), 0), ans.length), weak = M.X.map((id, i) => [RD.find(r => r.x.id === id), ans[i]]).filter(z => z[0] && z[1] !== 'r');
    return khHead('🎭', 'نتيجة البروفة', 'هذه قراءتك لجاهزيتك أمام المقيّم.', '#e11d48') + `<div class="khres" style="--c:${s >= 80 ? '#16a34a' : s >= 50 ? '#d97706' : '#dc2626'}"><b>${s}%</b><span>${s >= 80 ? 'جاهزية عالية — أحسنت' : s >= 50 ? 'جاهزية متوسطة — قوِّ المؤشرات أدناه' : 'تحتاج استعداداً — ابدأ بالمؤشرات أدناه'}</span></div>`
      + (weak.length ? `<div class="khcard"><b>ما يحتاج تقوية</b>${weak.map(([r, v]) => `<div class="khwk"><div><b>${esc(r.x.id.toUpperCase())} ${esc(r.x.t)}</b><small>${v === 'w' ? '⚠ ضعيف' : '❌ لا يوجد'} · ${r.A.map(it => esc(it.t)).join(' · ')}</small></div></div>`).join('')}</div>` : '')
      + `<div class="acts"><button type="button" class="btn pri" data-kh="mockPr">🖨 طباعة النتيجة</button><button type="button" class="btn" data-kh="mockNew">↺ بروفة جديدة</button></div>`; }
  const r = RD.find(z => z.x.id === M.X[M.i]); if (!r) { M.i++; return khMockP(L); } const sug = r.lvl === 'r' ? 'r' : r.lvl === 'p' ? 'w' : 'n';
  return `<div class="khmock"><div class="khmp"><span class="khbar" style="height:7px"><i style="width:${M.i / M.X.length * 100}%;background:#e11d48"></i></span><small>المؤشر ${M.i + 1} من ${M.X.length}</small></div>
    <div class="khmq"><small>🎭 المقيّم يسأل:</small><b>«أرني ما يثبت: ${esc(r.x.t)}»</b><small>${esc(r.x.id.toUpperCase())} · ${esc(r.D.d)}</small></div>
    ${r.A.map(it => `<div class="khma"><b>${esc(it.t)}</b><small>${it.F.length ? `${it.F.length} ${pfW(it.F.length, 'ملف')} · أقوى ${it.best}/100` : 'لا ملفات'}</small><div class="khmt">${it.F.slice().sort((a, b) => (it.sc[b.id] ? it.sc[b.id].s : 0) - (it.sc[a.id] ? it.sc[a.id].s : 0)).slice(0, 3).map(f => `<button type="button" class="kzth" data-kz="openf" data-k="${it.k}" data-id="${f.id}" title="${esc(String(f.name))}">${kzThumb(f)}</button>`).join('')}</div></div>`).join('')}
    <p class="kzh">تقدير النظام: ${sug === 'r' ? '✅ جاهز' : sug === 'w' ? '⚠ ضعيف' : '❌ لا يوجد'} — والقرار لك بعد النظر في الشواهد.</p>
    <div class="khmb"><button type="button" class="btn${sug === 'r' ? ' pri' : ''}" data-kh="mockA" data-v="r">✅ أستطيع إبرازه</button><button type="button" class="btn${sug === 'w' ? ' pri' : ''}" data-kh="mockA" data-v="w">⚠ ضعيف</button><button type="button" class="btn${sug === 'n' ? ' pri' : ''}" data-kh="mockA" data-v="n">❌ غير موجود</button></div></div>`; }

/* ---------- الأحداث ---------- */
const khRe = () => { if (typeof kzRe === 'function') kzRe(); };
document.addEventListener('click', async e => { const b = e.target.closest && e.target.closest('[data-kh]'); if (!b || b.tagName === 'INPUT' || b.tagName === 'SELECT' || b.tagName === 'TEXTAREA') return; const a = b.dataset.kh, K = khCfg();
  if (a === 'go') { const t = b.dataset.t; if (t === 'who') return kzRemAll(); if (t === 'cert') { const { L } = kzData(); return khCert(pfEvmWhos(L)); } if (t === 'late') return khLate(); if (t === 'xls') return khXlsx(); KZ.tab = 'hub'; KZ.hub = t; khRe(); try { const h = document.querySelector('.khhub'); if (h) h.scrollIntoView({ block: 'start' }); } catch (x) { } return; }
  if (a === 'doc') { KZ.tab = 'hub'; KZ.hub = 'doc'; KZ.docD = Object.assign({}, KZ.docD || {}, { k: b.dataset.k, t: b.dataset.o ? 'الاحتفاء بـ' + b.dataset.o : (KZ.docD || {}).t }); khRe(); return; }
  if (a === 'hubX') { e.preventDefault(); KZ.hubX = KZ.hubX ? 0 : 1; return khRe(); }
  if (a === 'hubDom') { KZ.hubDom = b.dataset.d || ''; return khRe(); }
  if (a === 'enhOp') { KZ.enhOp = KZ.enhOp === b.dataset.k ? null : b.dataset.k; return khRe(); }
  if (a === 'also') { (K.also[b.dataset.k] = K.also[b.dataset.k] || []).includes(b.dataset.id) || K.also[b.dataset.k].push(b.dataset.id); save(); toast('🔗 أُضيف — يُحسب شاهداً هنا أيضاً'); try { pfEvmPushSoon(); } catch (x) { } return khRe(); }
  if (a === 'alsoX') { K.also[b.dataset.k] = (K.also[b.dataset.k] || []).filter(id => id !== b.dataset.id); if (!K.also[b.dataset.k].length) delete K.also[b.dataset.k]; save(); return khRe(); }
  if (a === 'reqPart') return kzRemAll(null, 'part');
  if (a === 'gapF') { KZ.gapR = KZ.gapR === b.dataset.r ? '' : (b.dataset.r || ''); return khRe(); }
  if (a === 'gapPlan') { const { L } = kzData(), it = L.find(z => z.k === b.dataset.k); if (it) return pfOut(khGapPlanPages(it), fname('خطة تحسين - ' + it.t.slice(0, 40)), kzOutOp()); return; }
  if (a === 'gapPr') return khGapPrint(1); if (a === 'gapPrAll') return khGapPrint(0);
  if (a === 'tpl') { const { L } = kzData(), it = L.find(z => z.k === b.dataset.k); if (!it) return; return pfOut(khTplPages(it, b.dataset.y), fname('نماذج توثيق - ' + it.t.slice(0, 40)), kzOutOp()); }
  if (a === 'tplAll') { const { L } = kzData(), dk = KZ.hubDom || '', A = L.filter(it => (!dk || khDomK(it) === dk) && it.F.length && (khSt(it) === 'part' || it.pei.size < 3)); if (!A.length) return; const G = []; A.forEach(it => { const y = !it.pei.has('i') && !it.pei.has('e') ? 'all' : !it.pei.has('i') ? 'sv' : 'rep'; G.push(...khTplPages(it, y)); }); return pfOut(G, fname('نماذج توثيق للتعزيز'), kzOutOp()); }
  if (a === 'prRdy') return khRdyPrint(); if (a === 'prQual') return khQualPrint();
  if (a === 'docImgX') { const f = KH_DOCF.splice(+b.dataset.i, 1)[0]; if (f) URL.revokeObjectURL(f.u); return khRe(); }
  if (a === 'docClr') { KH_DOCF.forEach(f => URL.revokeObjectURL(f.u)); KH_DOCF = []; KZ.docD = { k: (KZ.docD || {}).k }; return khRe(); }
  if (a === 'docPv' || a === 'docGo') { const R = await khDocBuild(); if (!R) return; if (a === 'docPv') return pfOut(R.G, fname(R.name), 'pv');
    toast('⏳ يُنشأ التقرير…'); const pdf = await khPdfBlob(R.G, R.name); if (!pdf) return toast('تعذّر إنشاء التقرير', true); const files = [pdf];
    if ((KZ.docD || {}).sep !== 0) KH_DOCF.forEach((f, i) => files.push(new File([f.f], `${R.it.t} - ${(KZ.docD || {}).t} ${i + 1}.${(f.f.name.split('.').pop() || 'jpg').toLowerCase()}`.replace(/[\/:*?"<>|]/g, ' '), { type: f.f.type })));
    const n = await khAdd(files, R.it.k, R.txt); KH_DOCF.forEach(f => URL.revokeObjectURL(f.u)); KH_DOCF = []; KZ.docD = { k: R.it.k }; toast(`✅ حُفظ التقرير${n > 1 ? ' و' + (n - 1) + ' صور' : ''} في «${R.it.t.slice(0, 40)}»`); return khRe(); }
  if (a === 'ptAdd') { const D = khImpD(); D.pts.push(['', '']); save(); return khRe(); }
  if (a === 'ptX') { const D = khImpD(); D.pts.splice(+b.dataset.i, 1); save(); return khRe(); }
  if (a === 'impGo' || a === 'impPr') { const D = khImpD(), { L } = kzData(), it = L.find(z => z.k === (D.k || (document.querySelector('[data-khi="k"]') || {}).value)); if (!it) return toast('اختر الشاهد', true); const G = khImpGroups(D, it);
    if (a === 'impPr') return pfOut(G, fname('قياس أثر - ' + (D.m || it.t)), kzOutOp()); toast('⏳ يُنشأ شاهد الأثر…'); const pdf = await khPdfBlob(G, `${it.t} - قياس أثر ${D.m || ''}`); if (!pdf) return toast('تعذّر الإنشاء', true);
    await khAdd([pdf], it.k, `قياس أثر ${D.m || ''}: ${khImpTxt(D)} ${D.nt || ''}`); toast('✅ حُفظ شاهد الأثر في «' + it.t.slice(0, 40) + '»'); return khRe(); }
  if (a === 'svNew') { const { L } = kzData(), it = L.find(z => z.F.length && !z.pei.has('i')) || L[0]; KZ.svNew = { k: it ? it.k : '', aud: 'st', sc: 3, q: khSvDef('st', it ? it.t : '') }; return khRe(); }
  if (a === 'svNewX') { KZ.svNew = null; return khRe(); }
  if (a === 'svAdd') { const n = KZ.svNew; if (!n) return; const q = n.q.map(s => s.trim()).filter(Boolean).slice(0, 15); if (!q.length) return toast('أضف عبارة واحدة على الأقل', true); const { L } = kzData(), it = L.find(z => z.k === n.k);
    K.sv.push({ id: Date.now().toString(36), k: n.k, aud: n.aud, sc: +n.sc, q, cnt: [], t: 'استبانة قياس أثر: ' + (it ? it.t : ''), at: Date.now() }); KZ.svNew = null; KZ.svEd = K.sv[K.sv.length - 1].id; save(); return khRe(); }
  if (a === 'svEd') { KZ.svEd = KZ.svEd === b.dataset.id ? null : b.dataset.id; return khRe(); }
  if (a === 'svDel') { const s = K.sv[+b.dataset.i]; if (!s || !(await confirmBox('حذف الاستبانة «' + s.t.slice(0, 50) + '» ونتائجها؟'))) return; K.sv.splice(+b.dataset.i, 1); save(); return khRe(); }
  if (a === 'svPr') { const s = K.sv[+b.dataset.i]; if (!s) return; const { L } = kzData(); return pfOut([{ land: false, t: s.t, pages: [khSvForm(s, L.find(z => z.k === s.k))] }], fname(s.t.slice(0, 50)), kzOutOp()); }
  if (a === 'svSave') { const s = K.sv[+b.dataset.i], { L } = kzData(), it = s && L.find(z => z.k === s.k); if (!it) return; const R = khSvRes(s); toast('⏳ تُحفظ النتائج…'); const pdf = await khPdfBlob(khSvGroups(s, it), `${it.t} - نتائج ${s.t.replace(/^استبانة قياس أثر:\s*/, 'استبانة ')}`); if (!pdf) return toast('تعذّر الحفظ', true);
    await khAdd([pdf], it.k, `نتائج استبانة قياس أثر ${KH_AUD[s.aud]}: نسبة الرضا العامة ${R.all}% من ${R.n} مشاركاً`); toast('✅ حُفظت النتائج شاهد أثر في «' + it.t.slice(0, 40) + '»'); return khRe(); }
  if (a === 'peerPr') return khPeerPrint(b.dataset.d);
  if (a === 'peerOk') { const p = K.peer[b.dataset.d] = K.peer[b.dataset.d] || {}; if (p.at) delete p.at; else p.at = Date.now(); save(); return khRe(); }
  if (a === 'mockGo') { const { L } = kzData(), R = khReady(L).R.map(r => r.x.id); for (let i = R.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [R[i], R[j]] = [R[j], R[i]]; } KZ.mock = { X: R.slice(0, Math.min(+b.dataset.n, R.length)), i: 0, a: [] }; return khRe(); }
  if (a === 'mockA') { const M = KZ.mock; if (!M) return; M.a[M.i] = b.dataset.v; M.i++; if (M.i >= M.X.length) { K.mock.push({ at: Date.now(), n: M.X.length, s: khPc(M.a.reduce((x, v) => x + (v === 'r' ? 1 : v === 'w' ? .5 : 0), 0), M.a.length) }); if (K.mock.length > 30) K.mock = K.mock.slice(-30); save(); } return khRe(); }
  if (a === 'mockNew') { KZ.mock = null; return khRe(); }
  if (a === 'mockPr') { const M = KZ.mock, { L } = kzData(), RD = khReady(L).R; if (!M) return; const s = K.mock[K.mock.length - 1]; return pfOut(kzTblG('نتيجة بروفة زيارة المقيّم', `${S.s.school || ''} — ${pfHij(Date.now())} — النتيجة ${s ? s.s : 0}%`, ['م', 'المؤشر', 'الشواهد', 'الإجابة'], M.X.map((id, i) => { const r = RD.find(z => z.x.id === id); return [kzLab(i + 1), kzC(r ? r.x.id.toUpperCase() + ' ' + r.x.t : id, 'right'), kzC(r ? r.A.map(it => it.t).join('، ') : '', 'right'), kzC(M.a[i] === 'r' ? '✅ جاهز' : M.a[i] === 'w' ? '⚠ ضعيف' : '❌ غير موجود')]; })), fname('بروفة المقيّم'), kzOutOp()); } });
document.addEventListener('change', async e => { const el = e.target; if (!el.dataset) return; const K = khCfg();
  if (el.dataset.khd) { const d = KZ.docD = KZ.docD || {}; if (el.dataset.khd === 'sep') d.sep = el.checked ? 1 : 0; else d[el.dataset.khd] = el.value; if (el.dataset.khd === 'k') khRe(); return; }
  if (el.dataset.khi) { const D = khImpD(), a = el.dataset.khi; if (a === 'pl') D.pts[+el.dataset.i][0] = el.value; else if (a === 'pv') D.pts[+el.dataset.i][1] = el.value === '' ? '' : +el.value; else D[a] = el.value; save(); return khRe(); }
  if (el.dataset.khs) { const n = KZ.svNew; if (!n) return; const a = el.dataset.khs; if (a === 'q') n.q = el.value.split('\n'); else { n[a] = a === 'sc' ? +el.value : el.value; if (a === 'aud' || a === 'k') { const { L } = kzData(), it = L.find(z => z.k === n.k); n.q = khSvDef(n.aud, it ? it.t : ''); return khRe(); } } return; }
  const a = el.dataset.kh; if (!a) return;
  if (a === 'minN') { K.minN = +el.value || 2; save(); try { pfEvmPushSoon(); } catch (x) { } return khRe(); }
  if (a === 'minD') { if (el.value) K.minD[el.dataset.d] = +el.value; else delete K.minD[el.dataset.d]; save(); try { pfEvmPushSoon(); } catch (x) { } return khRe(); }
  if (a === 'minI') { if (el.value) K.minI[el.dataset.k] = +el.value; else delete K.minI[el.dataset.k]; save(); try { pfEvmPushSoon(); } catch (x) { } return khRe(); }
  if (a === 'gapR') { const g = K.gap[el.dataset.k] = K.gap[el.dataset.k] || {}; g.r = el.value; save(); return khRe(); }
  if (a === 'gapOk') { const g = K.gap[el.dataset.k] = K.gap[el.dataset.k] || {}; if (el.checked) g.ok = Date.now(); else delete g.ok; save(); return khRe(); }
  if (a === 'fty') { const f = PO().files.find(z => z.id === el.dataset.id); if (!f) return; if (el.value) f.kzT = el.value; else delete f.kzT; save(); return khRe(); }
  if (a === 'peerN') { const p = K.peer[el.dataset.d] = K.peer[el.dataset.d] || {}; p.n = el.value.trim().slice(0, 60); save(); return; }
  if (a === 'docImg') { [...el.files].forEach(f => { if (/^image\//.test(f.type) && KH_DOCF.length < 12) KH_DOCF.push({ f, u: URL.createObjectURL(f) }); }); el.value = ''; return khRe(); }
  if (a === 'svC') { const s = K.sv[+el.dataset.i]; if (!s) return; s.cnt = s.cnt || []; const qi = +el.dataset.q; s.cnt[qi] = s.cnt[qi] || []; s.cnt[qi][+el.dataset.j] = Math.max(0, Math.round(+el.value || 0)); save(); return khRe(); } });

/* ---------- صفحة المسؤول: حالته كما تراها المدرسة ---------- */
if (typeof pfEvmPayload === 'function') { const _khPP = pfEvmPayload; pfEvmPayload = function (w) { const d = _khPP(w); try { const { L } = kzData(), M = new Map(pfEvmOf(L, w).map(it => [it.k, it]));
  d.items.forEach(x => { const it = M.get(x.k); if (!it) return; x.st = khSt(it); x.n = it.F.length; x.min = it.min; x.need = khSt(it) === 'part' ? khNeedTxt(it) : ''; x.fix = it.fixF && it.fixF.length ? it.fixF.map(f => (f.fix && f.fix.n) || 'يحتاج تعديل').join('، ').slice(0, 300) : ''; });
  const R = khStats([...M.values()]); d.sum = { have: R.have, done: R.done, n: R.n }; } catch (e) { } return d; }; }

/* ================= 📱 الرابط السريع التفاعلي (من رأس الملف مباشرة) ================= */
function portWebCol() { try { const T = portTheme(); return T.th === 'moe' ? '#0b3b5c' : PF_THEMES.find(x => x.k === T.th).c[1]; } catch (e) { return '#0b3b5c'; } }
async function portWebSheet(busy) { try { await portQRLib(); } catch (e) { }
  let ov = document.getElementById('pfWS'); if (!ov) { ov = document.createElement('div'); ov.id = 'pfWS'; ov.className = 'pfws'; document.body.appendChild(ov);
    ov.addEventListener('click', async e => { const b = e.target.closest('[data-ws]'); if (e.target === ov || (b && b.dataset.ws === 'x')) { ov.hidden = true; return; } if (!b) return; const a = b.dataset.ws, u = portWebUrl();
      if (a === 'pub') { b.disabled = true; b.textContent = '⏳ يُنشر…'; const ok = await portWebPublish(); portWebSheet(); if (ok) toast('📱 الرابط جاهز'); return; }
      if (a === 'cp') { try { await navigator.clipboard.writeText(u); toast('📋 نُسخ الرابط'); } catch (err) { prompt('الرابط:', u); } return; }
      if (a === 'sh') { try { await navigator.share({ title: PO().title || 'ملف الإنجاز', text: 'ملف الإنجاز التفاعلي — ' + (S.s.school || ''), url: u }); } catch (err) { } return; }
      if (a === 'wa') { const t = 'ملف الإنجاز التفاعلي — ' + (S.s.school || '') + '\n' + u, w = 'https://wa.me/?text=' + encodeURIComponent(t); if (!window.open(w, '_blank')) location.href = w; return; }
      if (a === 'card') { ov.hidden = true; const q = portQR(u, 520, portWebCol()), P = PO(); return openPreview([{ t: 'بطاقة الملف التفاعلي', pages: [`<div style="text-align:center;padding-top:14mm"><p style="font-size:22pt;font-weight:800;color:#0b3b5c;margin:0 0 4mm">${esc(P.title || 'ملف الإنجاز')}</p><p style="font-size:13pt;margin:0 0 10mm;color:#475569">${esc(S.s.school || '')} · ${esc(P.year || '')}</p><div style="display:inline-block;padding:6mm;border:2px solid #cbd5e1;border-radius:6mm">${q.replace(/width="\d+" height="\d+"/, 'width="460" height="460"')}</div><p style="font-size:15pt;font-weight:700;margin:9mm 0 2mm">📱 امسح الرمز لتصفّح ملف الإنجاز التفاعلي</p><p style="font-size:9.5pt;color:#64748b;direction:ltr">${esc(u)}</p></div>`] }], 'بطاقة الملف التفاعلي'); }
    }); ov.addEventListener('change', e => { if (e.target.dataset.ws === 'qr') { const P = PO(); P.sec = P.sec || {}; P.sec.qr = e.target.checked ? 1 : 0; save(); toast(e.target.checked ? '✓ سيظهر الباركود على غلاف الملف' : 'أُخفي الباركود من الغلاف'); } }); }
  const P = PO(), u = portWebUrl(), col = portWebCol(), code = typeof pfCode === 'function' && pfCode();
  ov.innerHTML = `<div class="pfws-b" role="dialog" aria-label="الرابط التفاعلي"><div class="pfws-h"><b>📱 الرابط التفاعلي لملف الإنجاز</b><button type="button" data-ws="x" aria-label="إغلاق">✕</button></div>${u ? `
    <div class="pfws-q">${portQR(u, 210, col)}</div><p class="pfws-u" dir="ltr">${esc(u)}</p><small class="pfws-t">آخر تحديث: ${new Date(P.webTs || Date.now()).toLocaleString('ar-SA-u-nu-latn', { dateStyle: 'medium', timeStyle: 'short' })} · يتحدث تلقائياً مع كل نشر للشواهد</small>
    <div class="pfws-a"><button type="button" class="btn pri" data-ws="cp">📋 نسخ الرابط</button><a class="btn" href="${esc(u)}" target="_blank" rel="noopener">↗ فتح</a>${navigator.share ? '<button type="button" class="btn" data-ws="sh">📤 مشاركة</button>' : ''}<button type="button" class="btn" data-ws="wa">💬 واتساب</button><button type="button" class="btn" data-ws="card">🖨 بطاقة الباركود</button><button type="button" class="btn ghost" data-ws="pub">↻ تحديث المحتوى الآن</button></div>
    <label class="pf-chk"><input type="checkbox" data-ws="qr" ${portSecOn('qr') ? 'checked' : ''}> إظهار الباركود على غلاف الملف المطبوع</label>`
    : `<p class="pfws-n">صفحة ويب أنيقة لملف الإنجاز كاملاً: الرؤية والأهداف والمجالات والبرامج والشواهد، يفتحها المشرف أو المقيّم من الجوال بالرابط أو الباركود.</p>${code ? '<div class="pfws-a"><button type="button" class="btn pri" data-ws="pub">📱 انشر الرابط الآن</button></div>' : '<p class="pfws-w">⚠ النشر يحتاج تفعيل المزامنة أولاً من «الحفظ والنسخ».</p>'}`}</div>`;
  ov.hidden = false; }
