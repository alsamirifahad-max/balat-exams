/* ===================== 🗄 خزانة الشواهد — للمدير وحده =====================
   رفوف المجالات ← مؤشرات التقويم ← مجلد لكل شاهد مطلوب، تُملأ تلقائياً مما يعتمده المدير من روابط المكلفين.
   فتح كامل بلمسة (صور وPDF بكل صفحاته) · قارئ ذكي (القوة والأثر والتاريخ) · تنبيهات التكرار والأخطاء والبيانات الشخصية ·
   شارة مميز/يحتاج تعديل · متابعة المكلفين وتذكير واتساب · وضع المقيّم · أغلفة تلقائية · طباعة ملف/مجلد/رف/محدد/كامل · ذاكرة الأعوام.
   لا أسماء ولا بيانات حقيقية في الكود. */
let KZ = { v: 'dom', f: 'all', ev: 0, sel: new Set(), pan: '' };
const KZ_ST = { ok: ['✅', 'مكتمل', '#16a34a'], fix: ['↩', 'يحتاج تعديل', '#ea580c'], inb: ['📥', 'بانتظار مراجعتك', '#2563eb'], late: ['🔴', 'متأخر', '#dc2626'], miss: ['⏳', 'لم يُرسل', '#64748b'] };
const KZ_F = [['all', 'الكل'], ['miss', 'الناقص'], ['ok', 'المكتمل'], ['inb', 'الوارد'], ['fix', 'يحتاج تعديل'], ['star', '⭐ المميز'], ['warn', '⚠ تنبيهات'], ['week', 'وصل هذا الأسبوع']];
function kzOn() { return typeof ROLE === 'undefined' || ROLE === 'admin'; }
function kzCfg() { const C = pfEvmCfg(); C.kz = C.kz || {}; const K = C.kz; if (!K.unl || typeof K.unl !== 'object') K.unl = {}; if (!Array.isArray(K.arc)) K.arc = []; K.opt = Object.assign({ cov: 1, idx: 1, qr: 1, note: 0 }, K.opt || {}); return K; }
function kzY0() { const K = kzCfg(); if (K.y0) return K.y0; const d = new Date(), y = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1; return new Date(y, 7, 1).getTime(); }
const kzYearNum = () => { const m = toWestern(String((S.s && S.s.yearTxt) || '')).match(/14\d\d/g); return m ? Math.max(...m.map(Number)) : 0; };
/* تنبيهات الملف الواحد */
function kzWarn(f, X) {
  if (f.kzOk) return []; const W = [], t = toWestern(String(f.txt || ''));
  if (X.dup.has(f.id)) W.push(['dup', 'مكرر — نفس الملف أو نفس الاسم والحجم موجود']);
  if (X.mis[f.id]) W.push(['mis', 'قد يكون في غير موضعه' + (X.mis[f.id] ? ' — الأنسب: «' + X.mis[f.id] + '»' : '')]);
  if (pfIsImgRec(f) && !t.trim() && pfStdBlind(f)) W.push(['nod', 'صورة بلا وصف ولا اسم دال']);
  if (pfIsImgRec(f) && f.size && f.size < 40000) W.push(['low', 'دقة منخفضة']);
  const yn = kzYearNum(), ys = (t.match(/14[2-5]\d/g) || []).map(Number);
  if ((f.dt && f.dt < X.y0 - 30 * 864e5) || (yn && ys.length && Math.max(...ys) < yn - 1)) W.push(['old', 'قد يكون من عام سابق']);
  if (/(^|[^\d])[12]\d{9}([^\d]|$)/.test(t) || /(^|[^\d])05\d{8}([^\d]|$)/.test(t)) W.push(['pii', 'قد يحوي بيانات شخصية (هوية أو جوال)']);
  return W;
}
/* حالة كل مجلد (شاهد مطلوب) */
function kzData() {
  const C = pfEvmCfg(), K = kzCfg(), L = pfEvmItems(), I = (() => { try { return pfIntel(); } catch (e) { return { dup: new Set(), S: {} }; } })();
  const mis = {}; try { (pfStd().mis || []).forEach(m => { if (m.f) mis[m.f.id] = m.sug ? m.sug.t : ''; }); } catch (e) { }
  const X = { dup: I.dup || new Set(), mis, y0: kzY0() }, wk = Date.now() - 7 * 864e5, inbox = typeof EVM_IN !== 'undefined' ? EVM_IN : [];
  L.forEach(it => {
    it.inb = inbox.filter(q => q.k === it.k).length; it.sc = {}; it.wn = {}; it.F.forEach(f => { it.sc[f.id] = I.S && I.S[f.id] ? I.S[f.id] : pfEvScore(f); it.wn[f.id] = kzWarn(f, X); });
    const newest = it.F.reduce((a, f) => Math.max(a, f.ts || 0), 0); it.fixF = it.F.filter(f => f.fix && !(newest > (f.fix.at || 0) && (f.ts || 0) < newest));
    it.st = it.F.length ? (it.fixF.length ? 'fix' : 'ok') : it.inb ? 'inb' : it.late ? 'late' : 'miss';
    it.star = it.F.filter(f => f.star).length; it.nw = it.F.reduce((a, f) => a + it.wn[f.id].length, 0); it.wk = it.F.some(f => (f.ts || 0) >= wk);
    it.best = it.F.length ? Math.max(...it.F.map(f => it.sc[f.id].s)) : 0; it.D = it.x.D;
  });
  return { L, X, C, K };
}
function kzPass(it) { const f = KZ.f; return f === 'all' || (f === 'miss' ? ['miss', 'late'].includes(it.st) : f === 'star' ? it.star > 0 : f === 'warn' ? it.nw > 0 : f === 'week' ? it.wk : it.st === f); }
const kzThumb = f => { const t = (PO().thumbs || {})[f.id]; return t && t[0] ? `<img src="${t[0]}" alt="" loading="lazy">` : `<i class="kzic">${/pdf/i.test(f.type + f.name) ? '📄' : /word|docx?$/i.test(f.type + f.name) ? '📝' : /sheet|xlsx?$|csv$/i.test(f.type + f.name) ? '📊' : pfIsImgRec(f) ? '🖼' : '📎'}</i>`; };
function kzFolder(it, ev) {
  const s = KZ_ST[it.st], files = ev ? kzEvFiles(it) : it.F, sel = KZ.sel.has(it.k), avg = it.F.length ? Math.round(it.F.reduce((a, f) => a + it.sc[f.id].s, 0) / it.F.length) : 0;
  return `<div class="kzf st-${it.st}${sel ? ' on' : ''}" data-s="${esc(normName(it.t + ' ' + it.w + ' ' + it.x.t + ' ' + it.F.map(f => f.name).join(' ')))}">
    <label class="kzck"><input type="checkbox" data-kz="sel" data-k="${it.k}"${sel ? ' checked' : ''}></label>
    <button type="button" class="kzfb" data-kz="open" data-k="${it.k}"${files.length || it.inb ? '' : ' disabled'}>
      <span class="kzth">${files.slice(0, 2).map(kzThumb).join('') || `<i class="kzic">${s[0]}</i>`}</span>
      <span class="kzft"><b>${esc(it.t)}</b><small>👤 ${esc(it.w)}${ev ? '' : ` · <i style="color:${s[2]}">${s[0]} ${s[1]}</i>`}${files.length ? ` · ${files.length} ${pfW(files.length, 'ملف')}` : ''}${!ev && it.inb ? ` · 📥 ${it.inb}` : ''}${!ev && it.star ? ` · ⭐ ${it.star}` : ''}${!ev && it.nw ? ` · <i class="kzw">⚠ ${it.nw}</i>` : ''}${!ev && it.due && !it.F.length ? ` · ⏰ ${pfHij(it.due)}` : ''}</small></span>
      ${it.F.length ? `<span class="kzsc" title="متوسط قوة الشواهد">${avg}</span>` : ''}</button>
    ${files.length ? `<button type="button" class="kzpb" data-kz="pr" data-k="${it.k}" title="طباعة المجلد">🖨</button>` : ''}</div>`;
}
/* ما يظهر للمقيّم: المميز إن وُجد، وإلا الأقوى (حتى 3) */
function kzEvFiles(it) { const s = it.F.filter(f => f.star); return s.length ? s : it.F.slice().sort((a, b) => it.sc[b.id].s - it.sc[a.id].s).slice(0, 3); }
function kzGroups(L) {
  if (KZ.v === 'who') { const M = new Map(); L.forEach(it => pfWhoList(it.w).slice(0, 1).forEach(w => { if (!M.has(w)) M.set(w, []); M.get(w).push(it); })); return [...M].map(([w, A]) => ({ k: 'w:' + w, t: '👤 ' + w, A, c: '#0f766e' })); }
  if (KZ.v === 'st') return Object.keys(KZ_ST).map(k => ({ k: 's:' + k, t: KZ_ST[k][0] + ' ' + KZ_ST[k][1], A: L.filter(it => it.st === k), c: KZ_ST[k][2] })).filter(g => g.A.length);
  if (KZ.v === 'new') { const A = L.filter(it => it.F.length).sort((a, b) => Math.max(...b.F.map(f => f.ts || 0)) - Math.max(...a.F.map(f => f.ts || 0))); return [{ k: 'n', t: '🕘 الأحدث وصولاً', A, c: '#7c3aed' }]; }
  return PF_STD.map(D => ({ k: 'd:' + D.k, t: D.ic + ' ' + D.d, D, A: L.filter(it => it.D === D), c: D.c })).filter(g => g.A.length);
}
function portKzCard() {
  if (!kzOn()) return '<p class="pf-hint">الخزانة خاصة بحساب مدير المدرسة.</p>';
  const { L, K } = kzData(), ev = KZ.ev, n = k => L.filter(it => it.st === k).length, nw = L.reduce((a, it) => a + it.nw, 0), tot = L.length, okN = n('ok') + n('fix');
  const L2 = L.filter(it => (!ev || it.F.length) && kzPass(it)), G = kzGroups(L2);
  const body = G.map(g => {
    let inner;
    if (g.D) { const byI = []; g.A.forEach(it => { let b = byI.find(z => z.x === it.x); if (!b) byI.push(b = { x: it.x, A: [] }); b.A.push(it); });
      inner = byI.map(b => { const strong = b.A.reduce((a, it) => a + it.F.filter(f => it.sc[f.id].s >= 60).length, 0), has = b.A.some(it => it.F.length), cov = strong >= 2 ? ['✅', 'مغطى بقوة', '#16a34a'] : has ? ['⚠', 'شاهد ضعيف أو وحيد', '#ca8a04'] : ['🔴', 'بلا شاهد', '#dc2626'];
        return `<div class="kzi"><div class="kzih"><b>${esc(b.x.id.toUpperCase())}</b> ${esc(b.x.t)}${ev ? '' : `<span class="kzcov" style="color:${cov[2]}">${cov[0]} ${cov[1]}</span>`}</div><div class="kzfs">${b.A.map(it => kzFolder(it, ev)).join('')}</div></div>`; }).join('');
    } else inner = `<div class="kzfs">${g.A.map(it => kzFolder(it, ev)).join('')}</div>`;
    const done = g.A.filter(it => it.F.length).length, pct = g.A.length ? Math.round(done / g.A.length * 100) : 0;
    return `<details class="kzs" open style="--kc:${g.c}"><summary><b>${esc(g.t)}</b><span class="kzbar"><i style="width:${pct}%"></i></span><small>${done}/${g.A.length}</small>
      <button type="button" class="btn sm" data-kz="selg" data-g="${esc(g.k)}">☑</button><button type="button" class="btn sm" data-kz="prg" data-g="${esc(g.k)}">🖨 الرف</button></summary>${inner}</details>`;
  }).join('') || '<p class="pf-hint">لا توجد مجلدات بهذا التصفية.</p>';
  const kpi = ev ? '' : `<div class="kzk">${[['all', tot, 'مطلوب', '#334155'], ['ok', okN, 'وصل', '#16a34a'], ['inb', n('inb'), 'بانتظارك', '#2563eb'], ['miss', n('miss') + n('late'), 'ناقص', '#64748b'], ['fix', n('fix'), 'يحتاج تعديل', '#ea580c'], ['warn', nw, 'تنبيه', '#ca8a04']].map(([f, v, t, c]) => `<button type="button" class="kzkp${KZ.f === f ? ' on' : ''}" data-kz="flt" data-f="${f}" style="--kc:${c}"><b>${v}</b>${t}</button>`).join('')}<span class="kzpct"><b>${tot ? Math.round(okN / tot * 100) : 0}%</b> اكتمال</span></div>`;
  const O = K.opt;
  return `<div class="kz${ev ? ' kzev' : ''}">
    ${kpi}
    <div class="kzt"><input class="in" type="search" id="kzQ" placeholder="🔎 ابحث: اسم شاهد، مسؤول، مؤشر، ملف…">
      <select class="in sm" data-kz="view">${[['dom', 'حسب المجال والمؤشر'], ['who', 'حسب المسؤول'], ['st', 'حسب الحالة'], ['new', 'الأحدث وصولاً']].map(([v, t]) => `<option value="${v}"${KZ.v === v ? ' selected' : ''}>${t}</option>`).join('')}</select>
      <button type="button" class="btn sm${ev ? ' pri' : ''}" data-kz="ev">${ev ? '✓ وضع المقيّم' : '👁 وضع المقيّم'}</button></div>
    ${ev ? '<p class="kzh">👁 وضع المقيّم: المميز ⭐ فقط (أو الأقوى إن لم تميّز)، بلا حالات ولا نواقص ولا ملاحظات داخلية.</p>' : `<div class="kzfl">${KZ_F.map(([f, t]) => `<button type="button" class="chip${KZ.f === f ? ' on' : ''}" data-kz="flt" data-f="${f}">${t}</button>`).join('')}</div>`}
    <div class="kzpbar"><b>🖨 الطباعة:</b>
      <button type="button" class="btn sm pri" data-kz="prsel" ${KZ.sel.size ? '' : 'disabled'}>المحدد (${KZ.sel.size})</button>
      <button type="button" class="btn sm" data-kz="prall">${ev ? 'ملف المقيّم كاملاً' : 'الخزانة كاملة'}</button>
      ${ev ? '' : '<button type="button" class="btn sm" data-kz="prev">📘 ملف المقيّم</button>'}
      ${KZ.sel.size ? '<button type="button" class="btn sm ghost" data-kz="selx">✕ إلغاء التحديد</button>' : ''}
      <select class="in sm" data-kz="out"><option value="pdf">PDF</option><option value="pv">معاينة</option></select>
      <label class="eick"><input type="checkbox" data-kz="opt" data-o="cov"${O.cov ? ' checked' : ''}> أغلفة</label><label class="eick"><input type="checkbox" data-kz="opt" data-o="idx"${O.idx ? ' checked' : ''}> فهرس</label><label class="eick"><input type="checkbox" data-kz="opt" data-o="qr"${O.qr ? ' checked' : ''}> باركود</label>${ev ? '' : `<label class="eick"><input type="checkbox" data-kz="opt" data-o="note"${O.note ? ' checked' : ''}> ملاحظاتي الداخلية</label>`}</div>
    <div class="kzb">${body}</div>
    ${ev ? '' : kzPanels(L)}</div>`;
}
/* ---------- اللوحات: المكلفون · الفحص · ذاكرة الأعوام ---------- */
function kzPanels(L) {
  const C = pfEvmCfg(), K = kzCfg(), W = pfEvmWhos(L), allW = L.flatMap(it => it.F.flatMap(f => it.wn[f.id].map(w => ({ it, f, w })))), byF = new Map(); allW.forEach(z => { if (!byF.has(z.f.id)) byF.set(z.f.id, { it: z.it, f: z.f, W: [] }); byF.get(z.f.id).W.push(z.w); });
  const who = `<details class="kzp"${KZ.pan === 'who' ? ' open' : ''} data-kzp="who"><summary>👥 متابعة المكلفين <small>${W.length}</small></summary><div class="tw"><table class="et dense"><tr><th>المسؤول</th><th>مطلوب</th><th>وصل</th><th>بانتظارك</th><th>تعديل</th><th>متأخر</th><th>الإنجاز</th><th></th></tr>
    ${W.map(w => { const A = pfEvmOf(L, w), ok = A.filter(it => it.st === 'ok').length, inb = A.filter(it => it.st === 'inb').length, fx = A.filter(it => it.st === 'fix').length, lt = A.filter(it => it.st === 'late').length, p = A.length ? Math.round((ok + fx) / A.length * 100) : 0;
      return `<tr><td><b>${esc(w)}</b>${C.tok[w] ? ' <small title="له رابط رفع">🔗</small>' : ''}</td><td>${A.length}</td><td>${ok}</td><td>${inb || '—'}</td><td>${fx ? `<b style="color:#ea580c">${fx}</b>` : '—'}</td><td>${lt ? `<b style="color:#dc2626">${lt}</b>` : '—'}</td><td><span class="kzbar sm"><i style="width:${p}%"></i></span> ${p}%</td>
        <td class="kzwa">${p < 100 || fx ? `<button type="button" class="btn sm pri" data-kz="wa" data-w="${esc(w)}">💬 تذكير</button><button type="button" class="btn sm" data-kz="cp" data-w="${esc(w)}">📋</button>` : '✅'}<button type="button" class="btn sm ghost" data-kz="who" data-w="${esc(w)}">📂</button></td></tr>`; }).join('')}</table></div>
    <p class="kzh">«💬 تذكير» يفتح واتساب برسالة جاهزة بما ينقص المسؤول تحديداً وملاحظات التعديل ورابطه الخاص — وأنت من يختار المرسَل إليه ويرسل.</p></details>`;
  const chk = `<details class="kzp"${KZ.pan === 'chk' ? ' open' : ''} data-kzp="chk"><summary>🔍 فحص الخزانة <small>${byF.size ? byF.size + ' ' + pfW(byF.size, 'ملف') + ' ⚠' : '✅ سليمة'}</small></summary>
    ${byF.size ? `<div class="kzcl">${[...byF.values()].slice(0, 120).map(z => `<div class="kzcr"><span class="kzth">${kzThumb(z.f)}</span><div><b>${esc(String(z.f.name).slice(0, 60))}</b><small>📂 ${esc(z.it.t)}</small>${z.W.map(w => `<i class="kzw">⚠ ${esc(w[1])}</i>`).join('')}</div><span class="kzca"><button type="button" class="btn sm" data-kz="openf" data-k="${z.it.k}" data-id="${z.f.id}">فتح</button><button type="button" class="btn sm pri" data-kz="okf" data-id="${z.f.id}">✓ سليم</button><button type="button" class="btn sm ghost" data-kz="unl" data-k="${z.it.k}" data-id="${z.f.id}">✕ من المجلد</button></span></div>`).join('')}</div>` : '<p class="kzh">لا تكرار ولا أخطاء ولا بيانات شخصية ظاهرة في الشواهد المعتمدة.</p>'}
    <p class="kzh">الفحص يشمل: التكرار، والشاهد في غير موضعه، والصور بلا وصف أو بدقة منخفضة، والمؤرخ بعام سابق، وأرقام الهوية والجوال في نص الملف.</p></details>`;
  const yr = kzYears(L);
  return who + chk + `<details class="kzp"${KZ.pan === 'yr' ? ' open' : ''} data-kzp="yr"><summary>📚 ذاكرة الأعوام <small>${K.arc.length ? K.arc.length + ' ' + pfW(K.arc.length, 'لقطة') : 'لا لقطات بعد'}</small></summary>${yr}</details>`;
}
function kzSnap(L) { const by = {}, dom = {}; L.forEach(it => { by[it.x.id] = (by[it.x.id] || 0) + it.F.length; const d = dom[it.D.k] = dom[it.D.k] || { ok: 0, tot: 0, n: 0 }; d.tot++; if (it.F.length) d.ok++; d.n += it.F.length; });
  return { y: PO().year || '', at: Date.now(), tot: L.length, ok: L.filter(it => it.F.length).length, n: L.reduce((a, it) => a + it.F.length, 0), by, dom }; }
function kzYears(L) {
  const K = kzCfg(), now = kzSnap(L), A = K.arc.slice(-3);
  const tbl = `<div class="tw"><table class="et dense"><tr><th>المجال</th><th>الآن</th>${A.map(a => `<th>${esc(a.y || pfHij(a.at))}</th>`).join('')}</tr>${PF_STD.filter(D => now.dom[D.k]).map(D => { const c = now.dom[D.k]; return `<tr><td>${D.ic} ${esc(D.d)}</td><td><b>${c.ok}/${c.tot}</b> <small>(${c.n} ملف)</small></td>${A.map(a => { const o = a.dom[D.k]; if (!o) return '<td>—</td>'; const d = c.n - o.n; return `<td>${o.ok}/${o.tot} <small>(${o.n})</small> ${d ? `<b style="color:${d > 0 ? '#16a34a' : '#dc2626'}">${d > 0 ? '▲' : '▼'}${Math.abs(d)}</b>` : ''}</td>`; }).join('')}</tr>`; }).join('')}
    <tr class="acx-tot"><td>المجموع</td><td><b>${now.ok}/${now.tot}</b> (${now.n})</td>${A.map(a => `<td>${a.ok}/${a.tot} (${a.n})</td>`).join('')}</tr></table></div>`;
  return tbl + `<div class="acts wrap"><button type="button" class="btn sm" data-kz="snap">📦 حفظ لقطة الآن</button><button type="button" class="btn sm pri" data-kz="newy">🆕 بدء عام جديد بنفس الهيكل</button>${K.y0 && K.undoY ? '<button type="button" class="btn sm ghost" data-kz="undoy">↩ تراجع عن بدء العام</button>' : ''}</div>
    <p class="kzh">«بدء عام جديد» يحفظ لقطة العام الحالي، ويبقي المجلدات والمسؤولين والمواعيد والروابط كما هي، ويبدأ الخزانة فارغة لشواهد العام الجديد — دون حذف أي ملف من ملف الإنجاز.</p>`;
}
/* ---------- العارض بملء الشاشة ---------- */
let KZV = null;
async function kzBlob(f) { let b = null; try { b = await pfGet(f.id); } catch (e) { } if (!b && f.up) { try { const r = await fetch('/api/sync?pf=' + f.id); if (r.ok) b = await r.blob(); } catch (e) { } } return b; }
function kzOpen(k, id) {
  const { L } = kzData(), it = L.find(z => z.k === k); if (!it) return; const F = KZ.ev ? kzEvFiles(it) : it.F;
  if (!F.length) { if (it.inb) { portGoCard('evm'); return toast('📥 ملفات هذا الشاهد في «الوارد من المسؤولين» بانتظار اعتمادك'); } return; }
  KZV = { k, i: Math.max(0, id ? F.findIndex(f => f.id === id) : 0), ids: F.map(f => f.id), url: {}, tok: 0 };
  let el = document.getElementById('kzV'); if (!el) { el = document.createElement('div'); el.id = 'kzV'; el.className = 'kzv'; document.body.appendChild(el); }
  try { history.pushState({ kzv: 1 }, ''); } catch (e) { } document.body.classList.add('kzv-on'); kzVDraw();
}
function kzClose(fromPop) { if (!KZV) return; Object.values(KZV.url).forEach(u => URL.revokeObjectURL(u)); KZV = null; const el = document.getElementById('kzV'); if (el) el.remove(); document.body.classList.remove('kzv-on'); if (!fromPop) { try { if (history.state && history.state.kzv) history.back(); } catch (e) { } } }
window.addEventListener('popstate', () => { if (KZV) kzClose(true); });
function kzVDraw() {
  const el = document.getElementById('kzV'); if (!el || !KZV) return; const { L } = kzData(), it = L.find(z => z.k === KZV.k); if (!it) return kzClose();
  const P = PO(), F = KZV.ids.map(id => P.files.find(f => f.id === id)).filter(Boolean); if (!F.length) return kzClose(); KZV.i = Math.min(KZV.i, F.length - 1);
  const f = F[KZV.i], sc = it.sc[f.id] || pfEvScore(f), M = sc.M || [], W = it.wn[f.id] || [], ev = KZ.ev, tok = ++KZV.tok;
  el.innerHTML = `<div class="kzvh"><button type="button" class="kzx" data-kz="vx" aria-label="إغلاق">✕</button><div class="kzvt"><b>${esc(it.t)}</b><small>${esc(it.D.ic + ' ' + it.D.d)} › ${esc(it.x.t)} · 👤 ${esc(it.w)}</small></div><span class="kzvn">${KZV.i + 1} / ${F.length}</span></div>
    <div class="kzvm" id="kzVM"><div class="kzld">⏳ يُفتح الملف…</div></div>
    <button type="button" class="kzar kzprv" data-kz="vp" ${KZV.i ? '' : 'disabled'} aria-label="السابق">›</button><button type="button" class="kzar kznxt" data-kz="vn" ${KZV.i < F.length - 1 ? '' : 'disabled'} aria-label="التالي">‹</button>
    <div class="kzvi"><div class="kzvin"><b>${esc(f.name)}</b> <small>${f.ts ? 'وصل ' + pfHij(f.ts) : ''}${f.dt ? ' · مؤرخ ' + pfHij(f.dt) : ''}${f.size ? ' · ' + (f.size > 1048576 ? (f.size / 1048576).toFixed(1) + ' م.ب' : Math.round(f.size / 1024) + ' ك.ب') : ''}</small></div>
      ${ev ? '' : `<div class="kzvs"><span class="kzsc big" title="${esc(sc.why.join('، '))}">${sc.s}</span><span>${(sc.K || []).map(k => PF_EVKM[k] ? `<i class="chip on">${PF_EVKM[k].t}</i>` : '').join('')}${M.length ? M.slice(0, 2).map(m => `<i class="chip on">📈 ${esc(pfMetricTx(m))}</i>`).join('') : ''}${sc.why.length ? `<small>${esc(sc.why.join(' · '))}</small>` : ''}</span></div>
      ${W.map(w => `<i class="kzw">⚠ ${esc(w[1])}</i>`).join('')}${f.fix ? `<div class="kzfix">↩ ملاحظة التعديل: ${esc(f.fix.n || '')}</div>` : ''}`}
      <div class="kzva"><button type="button" class="btn sm${f.star ? ' pri' : ''}" data-kz="star" data-id="${f.id}">${f.star ? '⭐ مميز' : '☆ تمييز للمقيّم'}</button>${ev ? '' : `<button type="button" class="btn sm" data-kz="fixq" data-id="${f.id}">${f.fix ? '↩ تعديل الملاحظة' : '↩ يحتاج تعديل'}</button>${f.fix ? `<button type="button" class="btn sm ghost" data-kz="fixx" data-id="${f.id}">✓ عُدّل</button>` : ''}`}
        <button type="button" class="btn sm" data-kz="prf" data-id="${f.id}">🖨 طباعة الملف</button><button type="button" class="btn sm" data-kz="dl" data-id="${f.id}">⬇ تنزيل</button>${ev ? '' : `<button type="button" class="btn sm ghost" data-kz="unl" data-k="${it.k}" data-id="${f.id}">✕ من المجلد</button>`}</div>
      <div class="kzfxb" hidden><textarea class="in" id="kzFxT" rows="2" placeholder="ما المطلوب تعديله؟ (تظهر في رسالة التذكير للمسؤول)">${esc((f.fix && f.fix.n) || '')}</textarea><button type="button" class="btn sm pri" data-kz="fixs" data-id="${f.id}">حفظ</button></div>
      ${F.length > 1 ? `<div class="kzstrip">${F.map((g, i) => `<button type="button" class="${i === KZV.i ? 'on' : ''}" data-kz="vg" data-i="${i}">${kzThumb(g)}</button>`).join('')}</div>` : ''}</div>`;
  kzShow(f, tok);
}
async function kzShow(f, tok) {
  const box = document.getElementById('kzVM'); if (!box) return; const b = await kzBlob(f); if (!KZV || KZV.tok !== tok) return;
  if (!b) { box.innerHTML = `<div class="kzld">📱 أصل هذا الملف على جهاز آخر ولم يُنشر بعد — افتح الموقع على ذلك الجهاز فيُنشر تلقائياً.</div>`; return; }
  const isPdf = /pdf/i.test(b.type || f.type) || /\.pdf$/i.test(f.name);
  if (pfIsImg(f) || /^image\//.test(b.type)) { const u = KZV.url[f.id] = KZV.url[f.id] || URL.createObjectURL(b); box.innerHTML = `<img class="kzimg" src="${u}" alt="">`; return; }
  if (isPdf) { box.innerHTML = '<div class="kzpdf"></div>'; const host = box.firstChild;
    try { await ensurePdfJs(); const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await b.arrayBuffer()), isEvalSupported: false }).promise, N = Math.min(pdf.numPages, 60), wpx = Math.min(1400, Math.max(600, box.clientWidth * (window.devicePixelRatio || 1)));
      for (let i = 1; i <= N; i++) { if (!KZV || KZV.tok !== tok) return; const pg = await pdf.getPage(i), v0 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: wpx / v0.width }), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; host.appendChild(c); await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise; }
      if (pdf.numPages > N) host.insertAdjacentHTML('beforeend', `<p class="kzld">… و${pdf.numPages - N} صفحة أخرى — نزّل الملف لرؤيتها كاملة</p>`);
    } catch (e) { box.innerHTML = '<div class="kzld">تعذّر عرض ملف PDF — نزّله لفتحه</div>'; } return; }
  box.innerHTML = `<div class="kzdoc"><i class="kzic">${/sheet|xlsx?$|csv$/i.test(f.type + f.name) ? '📊' : '📝'}</i><b>${esc(f.name)}</b>${f.txt ? `<p>${esc(String(f.txt).slice(0, 900))}${String(f.txt).length > 900 ? '…' : ''}</p>` : ''}<button type="button" class="btn pri" data-kz="dl" data-id="${f.id}">⬇ فتح / تنزيل الملف</button></div>`;
}
/* ---------- الطباعة: ملف · مجلد · رف · محدد · كامل · ملف المقيّم ---------- */
const kzCap = (it) => `<div style="font-size:8.5pt;color:#475569;border-bottom:1px solid #e2e8f0;padding:0 0 1mm;margin:0 0 1.5mm;display:flex;justify-content:space-between;gap:6px"><span><b style="color:${it.D.c}">${esc(it.D.d)}</b> › ${esc(it.x.t)}</span><span>${esc(it.t)}</span></div>`;
async function kzFilePages(f, it, O, ev) {
  const out = [], b = await kzBlob(f), qr = O.qr && f.up && typeof portQR === 'function' ? portQR(PF_ORIGIN() + '/api/sync?pf=' + f.id, 56) : '';
  const foot = `<div style="display:flex;justify-content:space-between;align-items:center;font-size:8pt;color:#64748b;margin-top:1.5mm"><span>${esc(String(f.name).slice(0, 70))}${!ev && O.note && f.fix ? ` · <b style="color:#ea580c">↩ ${esc(f.fix.n || 'يحتاج تعديل')}</b>` : ''}</span>${qr ? `<span style="width:14mm">${qr}</span>` : ''}</div>`;
  const img = (src, land) => out.push({ land, h: kzCap(it) + `<img src="${src}" style="display:block;margin:0 auto;max-width:100%;max-height:${land ? 142 : 226}mm;object-fit:contain">` + foot });
  if (!b) { out.push({ land: false, h: kzCap(it) + `<div style="border:2px dashed #cbd5e1;border-radius:4mm;padding:14mm;text-align:center;margin-top:20mm"><b>${esc(f.name)}</b><p>أصل الملف على جهاز آخر ولم يُنشر بعد</p></div>` + foot }); return out; }
  try {
    if (pfIsImg(f) || /^image\//.test(b.type)) { const c = await pfBlobCanvas(b, 1600); img(c.toDataURL('image/jpeg', 0.86), c.width > c.height * 1.15); return out; }
    if (/pdf/i.test(b.type || f.type) || /\.pdf$/i.test(f.name)) { await ensurePdfJs(); const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await b.arrayBuffer()), isEvalSupported: false }).promise, N = Math.min(pdf.numPages, 30);
      for (let i = 1; i <= N; i++) { const pg = await pdf.getPage(i), v0 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: 1400 / Math.max(v0.width, v0.height) * (v0.width > v0.height ? 1 : 1) }), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); await pg.render({ canvasContext: x, viewport: vp }).promise; img(c.toDataURL('image/jpeg', 0.82), v0.width > v0.height * 1.1); c.width = c.height = 0; }
      if (pdf.numPages > N) out.push({ land: false, h: kzCap(it) + `<p style="text-align:center;margin-top:30mm">… بقية صفحات الملف (${pdf.numPages - N}) في النسخة الرقمية${qr ? ' — امسح الباركود' : ''}</p>` + foot }); return out; }
  } catch (e) { }
  out.push({ land: false, h: kzCap(it) + `<div style="border:1px solid #cbd5e1;border-radius:4mm;padding:8mm;margin-top:6mm"><p style="font-size:14pt;font-weight:800;margin:0 0 3mm">📎 ${esc(f.name)}</p>${f.txt ? `<p style="font-size:10.5pt;line-height:1.9;white-space:pre-wrap">${esc(String(f.txt).slice(0, 1400))}</p>` : '<p>ملف مرفق — يُفتح من النسخة الرقمية</p>'}${qr ? `<div style="width:30mm;margin:6mm auto 0">${portQR(PF_ORIGIN() + '/api/sync?pf=' + f.id, 110)}</div>` : ''}</div>` + foot });
  return out;
}
function kzCover(it, files, ev) {
  const st = KZ_ST[it.st], ds = files.map(f => f.dt || f.ts).filter(Boolean).sort((a, b) => a - b);
  return `<div style="border-radius:5mm;overflow:hidden;border:1.5px solid ${it.D.c};margin-top:18mm">
    <div style="background:${it.D.c};color:#fff;padding:7mm 9mm"><div style="font-size:12pt;opacity:.9">${esc(it.D.ic + ' ' + it.D.d)}</div><div style="font-size:21pt;font-weight:900;line-height:1.5;margin-top:2mm">${esc(it.t)}</div></div>
    <div style="padding:7mm 9mm;font-size:12pt;line-height:2.1"><div>🎯 <b>المؤشر:</b> ${esc(it.x.id.toUpperCase())} — ${esc(it.x.t)}</div><div>👤 <b>المسؤول:</b> ${esc(it.w)}</div><div>📎 <b>عدد الشواهد:</b> ${files.length}</div>${ds.length ? `<div>📅 <b>الفترة:</b> ${pfHij(ds[0])}${ds.length > 1 && pfHij(ds[ds.length - 1]) !== pfHij(ds[0]) ? ' — ' + pfHij(ds[ds.length - 1]) : ''}</div>` : ''}${!ev ? `<div>${st[0]} <b>الحالة:</b> ${st[1]}</div>` : ''}${it.ex ? `<div style="margin-top:3mm;font-size:10.5pt;color:#475569"><b>العناصر المطلوبة:</b><br>${pfEvmExL(it.ex).map(z => '• ' + esc(z)).join('<br>')}</div>` : ''}</div></div>`;
}
function kzShelfCover(D, A) { return `<div style="margin-top:55mm;text-align:center"><div style="font-size:48pt">${D.ic}</div><div style="font-size:28pt;font-weight:900;color:${D.c}">${esc(D.d)}</div><div style="width:40mm;height:2mm;background:${D.c};margin:5mm auto;border-radius:1mm"></div><div style="font-size:13pt;color:#475569">${A.length} ${pfW(A.length, 'شاهد')} · ${A.reduce((a, it) => a + it.FF.length, 0)} ملف</div></div>`; }
async function kzBuild(items, ev, name, op) {
  const K = kzCfg(), O = Object.assign({}, K.opt, ev ? { note: 0 } : {}), A = items.map(it => Object.assign(it, { FF: ev ? kzEvFiles(it) : it.F })).filter(it => it.FF.length);
  if (!A.length) return toast('لا توجد ملفات للطباعة في هذا الاختيار', true);
  const nf = A.reduce((a, it) => a + it.FF.length, 0); toast(`⏳ أجهّز ${nf} ${pfW(nf, 'ملف')} للطباعة…`);
  const body = [], idx = []; let pg = 0, done = 0; const push = (h, land) => { body.push({ land: !!land, pages: [h] }); pg++; };
  const multi = new Set(A.map(it => it.D.k)).size > 1 || A.length > 6;
  for (const D of PF_STD) { const As = A.filter(it => it.D === D); if (!As.length) continue;
    if (O.cov && multi) { push(kzShelfCover(D, As)); idx.push({ sh: 1, t: D.ic + ' ' + D.d, p: pg }); }
    for (const it of As) { idx.push({ t: it.t, w: it.w, x: it.x.id.toUpperCase(), n: it.FF.length, p: pg + 1 });
      if (O.cov) push(kzCover(it, it.FF, ev));
      for (const f of it.FF) { (await kzFilePages(f, it, O, ev)).forEach(z => push(z.h, z.land)); done++; if (nf > 4 && done % 4 === 0) toast(`⏳ ${done} من ${nf}…`); } } }
  let G = body;
  if (O.idx && idx.length > 1) { const per = 22, np = Math.ceil(idx.length / per), pages = []; for (let i = 0; i < np; i++) pages.push(title(i ? 'فهرس الشواهد (تابع)' : (ev ? 'ملف شواهد التقويم المدرسي' : 'فهرس الشواهد'), esc(S.s.school || '') + ' — ' + esc(PO().year || '')) + T([[H('م', { w: '6%' }), H('الشاهد'), H('المؤشر', { w: '10%' }), H('المسؤول', { w: '22%' }), H('الملفات', { w: '8%' }), H('الصفحة', { w: '9%' })], ...idx.slice(i * per, (i + 1) * per).map((r, j) => r.sh ? [{ v: '<b>' + esc(r.t) + '</b>', cs: 5, bg: '#eef2ff', al: 'right' }, L(r.p + np)] : [L(i * per + j + 1), { v: esc(r.t), al: 'right' }, L(r.x), { v: esc(r.w) }, L(r.n), L(r.p + np)])], { cls: 'dense' }));
    G = [{ land: false, pages }, ...body]; }
  pfOut(G, fname(name), op || 'pdf');
}
/* ---------- الأحداث ---------- */
function kzRemindText(w, L) {
  const base = pfEvmRemind(w).split('\n'), fx = pfEvmOf(L, w).filter(it => it.fixF && it.fixF.length);
  if (!fx.length) return base.join('\n'); const sig = base.splice(base.length - 2, 2);
  return [...base, '', '↩️ شواهد وصلت وتحتاج تعديلاً:', ...fx.flatMap(it => it.fixF.map(f => `▫️ ${it.t}${f.fix && f.fix.n ? ' — ' + f.fix.n : ''}`)), ...sig].join('\n');
}
function kzRe() { const y = scrollY; render(); scrollTo(0, y); }
document.addEventListener('click', async e => {
  const b = e.target.closest && e.target.closest('[data-kz]'); if (!b) return; const a = b.dataset.kz; if (b.tagName === 'INPUT' || b.tagName === 'SELECT') return;
  const P = PO(), f = b.dataset.id ? P.files.find(z => z.id === b.dataset.id) : null;
  if (['vx', 'vp', 'vn', 'vg', 'star', 'fixq', 'fixs', 'fixx', 'prf', 'dl', 'unl'].includes(a) && b.closest('#kzV')) e.preventDefault();
  if (a === 'vx') return kzClose(); if (a === 'vp') { KZV.i--; return kzVDraw(); } if (a === 'vn') { KZV.i++; return kzVDraw(); } if (a === 'vg') { KZV.i = +b.dataset.i; return kzVDraw(); }
  if (a === 'star' && f) { f.star = f.star ? 0 : 1; save(); try { PF_INTEL_K = ''; } catch (x) { } kzVDraw(); return toast(f.star ? '⭐ مُيّز للمقيّم' : 'أُلغي التمييز'); }
  if (a === 'fixq') { const x = document.querySelector('#kzV .kzfxb'); if (x) { x.hidden = !x.hidden; if (!x.hidden) x.querySelector('textarea').focus(); } return; }
  if (a === 'fixs' && f) { const n = (document.getElementById('kzFxT') || {}).value || ''; f.fix = { n: n.trim(), at: Date.now() }; save(); kzVDraw(); return toast('↩ سُجّل أنه يحتاج تعديلاً — يظهر في رسالة تذكير المسؤول'); }
  if (a === 'fixx' && f) { delete f.fix; save(); kzVDraw(); return toast('✓ أُزيلت ملاحظة التعديل'); }
  if (a === 'dl' && f) { const bl = await kzBlob(f); if (!bl) return toast('أصل الملف على جهاز آخر ولم يُنشر بعد', true); const u = URL.createObjectURL(bl); const w = window.open(u, '_blank'); if (!w) download(bl, f.name); setTimeout(() => URL.revokeObjectURL(u), 600000); return; }
  if (a === 'prf' && f) { const { L } = kzData(), it = L.find(z => z.F.some(g => g.id === f.id)); if (!it) return; const it2 = Object.assign({}, it, { F: [f] }); return kzBuild([it2], false, 'شاهد - ' + String(f.name).replace(/\.[^.]+$/, '').slice(0, 40), 'pv'); }
  if (a === 'unl' && f) { if (!(await confirmBox(`إخراج «${String(f.name).slice(0, 50)}» من هذا المجلد؟ يبقى الملف في ملف الإنجاز، ولا يُحسب لهذا الشاهد.`))) return; const K = kzCfg(), k = b.dataset.k, C = pfEvmCfg(); K.unl[k] = [...new Set([...(K.unl[k] || []), f.id])]; if (C.link[k]) C.link[k] = C.link[k].filter(id => id !== f.id); save(); if (KZV) { KZV.ids = KZV.ids.filter(id => id !== f.id); kzVDraw(); } kzRe(); return toast('✕ أُخرج من المجلد'); }
  if (TAB !== 'port') return;
  const { L } = kzData();
  if (a === 'open') return kzOpen(b.dataset.k); if (a === 'openf') return kzOpen(b.dataset.k, b.dataset.id);
  if (a === 'flt') { KZ.f = KZ.f === b.dataset.f && b.dataset.f !== 'all' ? 'all' : b.dataset.f; return kzRe(); }
  if (a === 'ev') { KZ.ev = KZ.ev ? 0 : 1; KZ.f = 'all'; return kzRe(); }
  if (a === 'selx') { KZ.sel.clear(); return kzRe(); }
  if (a === 'selg' || a === 'prg') { e.preventDefault(); const g = kzGroups(L.filter(it => (!KZ.ev || it.F.length) && kzPass(it))).find(z => z.k === b.dataset.g); if (!g) return;
    if (a === 'selg') { const all = g.A.every(it => KZ.sel.has(it.k)); g.A.forEach(it => all ? KZ.sel.delete(it.k) : KZ.sel.add(it.k)); return kzRe(); }
    return kzBuild(g.A, KZ.ev, (KZ.ev ? 'ملف المقيّم - ' : 'شواهد - ') + g.t.replace(/^\S+\s/, ''), kzOutOp()); }
  if (a === 'pr') { const it = L.find(z => z.k === b.dataset.k); return it && kzBuild([it], KZ.ev, 'شاهد - ' + it.t.slice(0, 50), kzOutOp()); }
  if (a === 'prsel') return kzBuild(L.filter(it => KZ.sel.has(it.k)), KZ.ev, KZ.ev ? 'ملف المقيّم - المحدد' : 'الشواهد المحددة', kzOutOp());
  if (a === 'prall') return kzBuild(L.filter(it => kzPass(it)), KZ.ev, KZ.ev ? 'ملف شواهد المقيّم' : 'خزانة الشواهد كاملة', kzOutOp());
  if (a === 'prev') return kzBuild(L, true, 'ملف شواهد المقيّم', kzOutOp());
  if (a === 'wa' || a === 'cp') { const t = kzRemindText(b.dataset.w, L); if (a === 'cp') { try { await navigator.clipboard.writeText(t); toast('📋 نُسخت رسالة التذكير'); } catch (x) { toast('تعذّر النسخ', true); } return; } window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank'); return; }
  if (a === 'who') { KZ.v = 'who'; KZ.f = 'all'; KZ.pan = ''; render(); setTimeout(() => { const q = document.getElementById('kzQ'); if (q) { q.value = b.dataset.w; kzQ(q.value); q.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, 60); return; }
  if (a === 'okf' && f) { f.kzOk = 1; save(); KZ.pan = 'chk'; return kzRe(); }
  if (a === 'snap') { kzCfg().arc.push(kzSnap(L)); save(); KZ.pan = 'yr'; kzRe(); return toast('📦 حُفظت لقطة الخزانة'); }
  if (a === 'newy') { if (!(await confirmBox('بدء عام جديد؟ تُحفظ لقطة العام الحالي، وتبقى المجلدات والمسؤولون والروابط، وتبدأ الخزانة فارغة لشواهد العام الجديد. لا يُحذف أي ملف، ويمكنك التراجع.'))) return;
    const K = kzCfg(), C = pfEvmCfg(); K.arc.push(kzSnap(L)); K.undoY = { y0: K.y0 || 0, done: C.done || {}, sub: C.sub || {} }; K.y0 = Date.now(); C.done = {}; C.sub = {}; save(); KZ.pan = 'yr'; kzRe(); return toast('🆕 بدأ عام جديد — الخزانة جاهزة لشواهده'); }
  if (a === 'undoy') { const K = kzCfg(), C = pfEvmCfg(); if (!K.undoY) return; K.y0 = K.undoY.y0 || 0; C.done = K.undoY.done; C.sub = K.undoY.sub; delete K.undoY; save(); KZ.pan = 'yr'; kzRe(); return toast('↩ أُلغي بدء العام الجديد'); }
});
const kzOutOp = () => { const s = document.querySelector('[data-kz="out"]'); return s ? s.value : 'pdf'; };
function kzQ(v) { const q = normName(v || ''); document.querySelectorAll('.kz .kzf').forEach(el => { el.hidden = !!q && !el.dataset.s.includes(q); }); document.querySelectorAll('.kz .kzi, .kz .kzs').forEach(el => { el.hidden = !!q && !el.querySelector('.kzf:not([hidden])'); }); }
document.addEventListener('input', e => { if (e.target && e.target.id === 'kzQ') kzQ(e.target.value); });
document.addEventListener('change', e => { const el = e.target; if (!el.dataset || !el.dataset.kz || TAB !== 'port') return; const a = el.dataset.kz;
  if (a === 'sel') { el.checked ? KZ.sel.add(el.dataset.k) : KZ.sel.delete(el.dataset.k); return kzRe(); }
  if (a === 'view') { KZ.v = el.value; return kzRe(); }
  if (a === 'opt') { kzCfg().opt[el.dataset.o] = el.checked ? 1 : 0; save(); } });
document.addEventListener('toggle', e => { const d = e.target; if (d && d.dataset && d.dataset.kzp) KZ.pan = d.open ? d.dataset.kzp : (KZ.pan === d.dataset.kzp ? '' : KZ.pan); }, true);
document.addEventListener('keydown', e => { if (!KZV) return; if (e.key === 'Escape') kzClose(); else if (e.key === 'ArrowLeft' && KZV.i < KZV.ids.length - 1) { KZV.i++; kzVDraw(); } else if (e.key === 'ArrowRight' && KZV.i > 0) { KZV.i--; kzVDraw(); } });
{ let x0 = null, y0 = 0; document.addEventListener('touchstart', e => { if (KZV && e.target.closest('#kzVM')) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
  document.addEventListener('touchend', e => { if (x0 == null || !KZV) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) { if (dx > 0 && KZV.i < KZV.ids.length - 1) { KZV.i++; kzVDraw(); } else if (dx < 0 && KZV.i > 0) { KZV.i--; kzVDraw(); } } }, { passive: true }); }
/* الربط: أول بطاقة في مرحلة «الشواهد» */
{ const st = PF_STG.find(z => z.k === 'ev'); if (st && !st.cards.includes('kz')) st.cards.unshift('kz'); }
if (typeof portCards12 === 'function') { const _c19 = portCards12; portCards12 = function (st, map, card) { _c19.apply(this, arguments); if (st === 'ev' && kzOn()) { const { L } = kzData(), inb = L.filter(it => it.st === 'inb').length; map.kz = card('kz', '🗄 خزانة الشواهد' + (inb ? ` <small class="pnv-n" style="background:#2563eb">${inb}</small>` : ''), portKzCard(), 'لك وحدك: كل ما يرسله المكلفون مصنّف في رفوف ومجلدات — افتح وراجع وميّز واطبع بلمسة'); } }; }
