/* ===================== 🗄 خزانة الشواهد — للمدير وحده =====================
   رفوف المجالات (أو رفوفك الخاصة) ← المؤشرات ← مجلد لكل شاهد مطلوب، تُملأ تلقائياً مما يُعتمد من روابط المكلفين أو ما ترفعه أنت.
   عارض كامل (صور بتدوير وتكبير وقص · PDF بكل صفحاته · Word وExcel بشكلهما) · اعتماد الوارد وإعادته من داخل العارض ·
   نقل بين المجلدات وترتيب الملفات · تنظيم الهيكل (إضافة/تسمية/إخفاء/ترتيب/رفوف خاصة) · القارئ الذكي · الفحص · متابعة المكلفين ·
   وضع المقيّم · أغلفة وفهرس وطباعة بكل المستويات · تصدير ZIP منظّم · تنبيه الجديد · ذاكرة الأعوام. لا بيانات حقيقية في الكود. */
let KZ = { v: 'dom', f: 'all', ev: 0, ed: 0, sel: new Set(), pan: '', addI: '' };
const KZ_ST = { ok: ['✅', 'مكتمل', '#16a34a'], fix: ['↩', 'يحتاج تعديل', '#ea580c'], inb: ['📥', 'بانتظار مراجعتك', '#2563eb'], late: ['🔴', 'متأخر', '#dc2626'], miss: ['⏳', 'لم يُرسل', '#64748b'] };
const KZ_F = [['all', 'الكل'], ['nw', '🆕 الجديد'], ['miss', 'الناقص'], ['ok', 'المكتمل'], ['inb', 'الوارد'], ['fix', 'يحتاج تعديل'], ['star', '⭐ المميز'], ['warn', '⚠ تنبيهات'], ['week', 'هذا الأسبوع']];
const KZ_SHC = ['#0f766e', '#7c3aed', '#db2777', '#ea580c', '#2563eb', '#16a34a', '#b45309', '#475569'];
try { [['مجلد', ['مجلد', 'مجلدان', 'مجلدات', 'مجلداً']], ['لقطة', ['لقطة', 'لقطتان', 'لقطات', 'لقطة']], ['ملف', ['ملف', 'ملفان', 'ملفات', 'ملفاً']], ['شاهد', ['شاهد', 'شاهدان', 'شواهد', 'شاهداً']]].forEach(([k, v]) => { if (!PF_NW[k]) PF_NW[k] = v; }); } catch (e) { }
function kzOn() { return typeof ROLE === 'undefined' || ROLE === 'admin'; }
function kzCfg() { const C = pfEvmCfg(); C.kz = C.kz || {}; const K = C.kz; ['unl', 'ord', 'ford', 'shOf'].forEach(k => { if (!K[k] || typeof K[k] !== 'object' || Array.isArray(K[k])) K[k] = {}; }); if (!Array.isArray(K.arc)) K.arc = []; if (!Array.isArray(K.sh)) K.sh = []; K.opt = Object.assign({ cov: 1, idx: 1, qr: 1, note: 0 }, K.opt || {}); return K; }
function kzY0() { const K = kzCfg(); if (K.y0) return K.y0; const d = new Date(), y = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1; return new Date(y, 7, 1).getTime(); }
const kzYearNum = () => { const m = toWestern(String((S.s && S.s.yearTxt) || '')).match(/14\d\d/g); return m ? Math.max(...m.map(Number)) : 0; };
const kzIsDoc = f => /wordprocessingml|msword/i.test(f.type || '') || /\.docx?$/i.test(f.name || '');
const kzIsXls = f => /spreadsheet|excel|csv/i.test(f.type || '') || /\.(xlsx?|csv)$/i.test(f.name || '');
const kzIsPdf = f => /pdf/i.test(f.type || '') || /\.pdf$/i.test(f.name || '');
function kzWarn(f, X) {
  if (f.kzOk) return []; const W = [], t = toWestern(String(f.txt || ''));
  if (X.dup.has(f.id)) W.push(['dup', 'مكرر — نفس الملف أو نفس الاسم والحجم موجود']);
  if (f.id in X.mis) W.push(['mis', 'قد يكون في غير موضعه' + (X.mis[f.id] ? ' — الأنسب: «' + X.mis[f.id] + '»' : '')]);
  if (pfIsImgRec(f) && !t.trim() && pfStdBlind(f)) W.push(['nod', 'صورة بلا وصف ولا اسم دال']);
  if (pfIsImgRec(f) && f.size && f.size < 40000) W.push(['low', 'دقة منخفضة']);
  const yn = kzYearNum(), ys = (t.match(/14[2-5]\d/g) || []).map(Number);
  if ((f.dt && f.dt < X.y0 - 30 * 864e5) || (yn && ys.length && Math.max(...ys) < yn - 1)) W.push(['old', 'قد يكون من عام سابق']);
  if (/(^|[^\d])[12]\d{9}([^\d]|$)/.test(t) || /(^|[^\d])05\d{8}([^\d]|$)/.test(t)) W.push(['pii', 'قد يحوي بيانات شخصية (هوية أو جوال)']);
  return W;
}
function kzData() {
  const K = kzCfg(), L = pfEvmItems(), I = (() => { try { return pfIntel(); } catch (e) { return { dup: new Set(), S: {} }; } })();
  const mis = {}; try { (pfStd().mis || []).forEach(m => { if (m.f) mis[m.f.id] = m.sug ? m.sug.t : ''; }); } catch (e) { }
  const X = { dup: I.dup || new Set(), mis, y0: kzY0() }, wk = Date.now() - 7 * 864e5, inbox = typeof EVM_IN !== 'undefined' ? EVM_IN : [], seen = K.seen || 0;
  L.forEach((it, i) => {
    const fo = K.ford[it.k] || []; it.F = it.F.slice().sort((a, b) => { const ia = fo.indexOf(a.id), ib = fo.indexOf(b.id); return (ia < 0 ? 1e9 + (a.ts || 0) / 1e6 : ia) - (ib < 0 ? 1e9 + (b.ts || 0) / 1e6 : ib); });
    it.Q = inbox.filter(q => q.k === it.k); it.inb = it.Q.length; it.sc = {}; it.wn = {}; it.F.forEach(f => { it.sc[f.id] = I.S && I.S[f.id] ? I.S[f.id] : pfEvScore(f); it.wn[f.id] = kzWarn(f, X); });
    const newest = it.F.reduce((a, f) => Math.max(a, f.ts || 0), 0); it.fixF = it.F.filter(f => f.fix && !(newest > (f.fix.at || 0) && (f.ts || 0) < newest));
    it.st = it.F.length ? (it.fixF.length ? 'fix' : 'ok') : it.inb ? 'inb' : it.late ? 'late' : 'miss';
    it.star = it.F.filter(f => f.star).length; it.nw = it.F.reduce((a, f) => a + it.wn[f.id].length, 0); it.wk = it.F.some(f => (f.ts || 0) >= wk);
    it.fresh = seen ? it.F.filter(f => (f.ts || 0) > seen && !f.kzMine).length + it.Q.filter(q => (q.at || q.ts || 0) > seen).length : 0;
    it.D = it.x.D; it.o = K.ord[it.k] != null ? K.ord[it.k] : i;
  });
  L.sort((a, b) => a.o - b.o); return { L, X, K };
}
function kzPass(it) { const f = KZ.f; return f === 'all' || (f === 'miss' ? ['miss', 'late'].includes(it.st) : f === 'star' ? it.star > 0 : f === 'warn' ? it.nw > 0 : f === 'week' ? it.wk : f === 'nw' ? it.fresh > 0 : it.st === f); }
const kzIcon = f => kzIsPdf(f) ? '📄' : kzIsDoc(f) ? '📝' : kzIsXls(f) ? '📊' : pfIsImg(f) ? '🖼' : '📎';
const kzThumb = f => { const t = (PO().thumbs || {})[f.id]; return t && t[0] ? `<img src="${t[0]}" alt="" loading="lazy"${f.rot ? ` style="transform:rotate(${f.rot}deg)"` : ''}>` : `<i class="kzic">${kzIcon(f)}</i>`; };
function kzEvFiles(it) { const F = it.F.filter(f => !f.kzPii && !f.kzOld), s = F.filter(f => f.star); return s.length ? s : F.slice().sort((a, b) => it.sc[b.id].s - it.sc[a.id].s).slice(0, 3); }
function kzFolder(it, ev, nb) {
  const s = KZ_ST[it.st], files = ev ? kzEvFiles(it) : it.F, sel = KZ.sel.has(it.k), avg = it.F.length ? Math.round(it.F.reduce((a, f) => a + it.sc[f.id].s, 0) / it.F.length) : 0, K = kzCfg();
  const ed = KZ.ed && !ev ? `<div class="kzed"><input class="in sm" data-kz="tt" data-k="${it.k}" value="${esc(it.t)}" aria-label="اسم المجلد">
      <button type="button" class="btn sm" data-kz="mv" data-k="${it.k}" data-d="-1" ${nb[0] ? '' : 'disabled'} title="تقديم">▲</button><button type="button" class="btn sm" data-kz="mv" data-k="${it.k}" data-d="1" ${nb[1] ? '' : 'disabled'} title="تأخير">▼</button>
      ${K.sh.length ? `<select class="in sm" data-kz="shOf" data-k="${it.k}"><option value="">رف خاص…</option>${K.sh.map(h => `<option value="${h.id}"${K.shOf[it.k] === h.id ? ' selected' : ''}>${esc(h.ic + ' ' + h.t)}</option>`).join('')}</select>` : ''}
      <button type="button" class="btn sm ghost" data-kz="hide" data-k="${it.k}" title="إخفاء المجلد">🙈</button></div>` : '';
  return `<div class="kzf st-${it.st}${sel ? ' on' : ''}" data-s="${esc(normName(it.t + ' ' + it.w + ' ' + it.x.t + ' ' + it.F.map(f => f.name).join(' ')))}">
    <div class="kzfr"><label class="kzck"><input type="checkbox" data-kz="sel" data-k="${it.k}"${sel ? ' checked' : ''}></label>
    <button type="button" class="kzfb" data-kz="open" data-k="${it.k}">
      <span class="kzth">${files.slice(0, 2).map(kzThumb).join('') || `<i class="kzic">${s[0]}</i>`}</span>
      <span class="kzft"><b>${esc(it.t)}${!ev && it.fresh ? ' <i class="kznew">جديد</i>' : ''}</b><small>👤 ${esc(it.w)}${ev ? '' : ` · <i style="color:${s[2]}">${s[0]} ${s[1]}</i>`}${files.length ? ` · ${files.length} ${pfW(files.length, 'ملف')}` : ''}${!ev && it.inb ? ` · 📥 ${it.inb}` : ''}${!ev && it.star ? ` · ⭐ ${it.star}` : ''}${!ev && it.nw ? ` · <i class="kzw">⚠ ${it.nw}</i>` : ''}${!ev && it.due && !it.F.length ? ` · ⏰ ${pfHij(it.due)}` : ''}</small></span>
      ${it.F.length ? `<span class="kzsc" title="متوسط قوة الشواهد">${avg}</span>` : ''}</button>
    ${ev ? '' : `<label class="kzpb kzup" title="أضف ملفاً لهذا المجلد">➕<input type="file" multiple hidden data-kz="up" data-k="${it.k}"></label>`}${files.length ? `<button type="button" class="kzpb" data-kz="pr" data-k="${it.k}" title="طباعة المجلد">🖨</button>` : ''}</div>${ed}</div>`;
}
function kzGroups(L) {
  const K = kzCfg();
  if (KZ.v === 'who') { const M = new Map(); L.forEach(it => { const w = pfWhoList(it.w)[0] || it.w; if (!M.has(w)) M.set(w, []); M.get(w).push(it); }); return [...M].map(([w, A]) => ({ k: 'w:' + w, t: '👤 ' + w, A, c: '#0f766e' })); }
  if (KZ.v === 'st') return Object.keys(KZ_ST).map(k => ({ k: 's:' + k, t: KZ_ST[k][0] + ' ' + KZ_ST[k][1], A: L.filter(it => it.st === k), c: KZ_ST[k][2] })).filter(g => g.A.length);
  if (KZ.v === 'new') { const A = L.filter(it => it.F.length).sort((a, b) => Math.max(...b.F.map(f => f.ts || 0)) - Math.max(...a.F.map(f => f.ts || 0))); return [{ k: 'n', t: '🕘 الأحدث وصولاً', A, c: '#7c3aed' }]; }
  if (KZ.v === 'own') { const G = K.sh.map(h => ({ k: 'h:' + h.id, t: h.ic + ' ' + h.t, A: L.filter(it => K.shOf[it.k] === h.id), c: h.c })); const rest = L.filter(it => !K.sh.some(h => h.id === K.shOf[it.k])); if (rest.length) G.push({ k: 'h:', t: '📦 غير مصنّف في رفوفك', A: rest, c: '#94a3b8' }); return G.filter(g => g.A.length || KZ.ed); }
  return PF_STD.map(D => ({ k: 'd:' + D.k, t: D.ic + ' ' + D.d, D, A: L.filter(it => it.D === D), c: D.c })).filter(g => g.A.length || KZ.ed);
}
function kzAddForm(x) { const roles = [...new Set([...PF_EVM_ROLES, ...pfEvmWhos(pfEvmItems())])];
  return `<div class="kzadd"><input class="in sm" id="kzAddT" placeholder="اسم الشاهد / المجلد الجديد"><select class="in sm" id="kzAddW">${roles.map(r => `<option>${esc(r)}</option>`).join('')}</select><button type="button" class="btn sm pri" data-kz="addGo" data-x="${esc(x.id)}">＋ إضافة</button><button type="button" class="btn sm ghost" data-kz="addX">إلغاء</button></div>`; }
function kzHidName(k) { const C = pfEvmCfg(); if (C.tt[k]) return C.tt[k]; const a = C.add.find(z => z.k === k); if (a) return a.t; const r = PF_EVM[+String(k).slice(1)]; return r ? r[2] : k; }
function portKzCard() {
  if (!kzOn()) return '<p class="pf-hint">الخزانة خاصة بحساب مدير المدرسة.</p>';
  const { L, K } = kzData(), ev = KZ.ev, ed = KZ.ed && !ev, n = k => L.filter(it => it.st === k).length, nw = L.reduce((a, it) => a + it.nw, 0), tot = L.length, okN = n('ok') + n('fix');
  const L2 = L.filter(it => (!ev || it.F.length) && kzPass(it)), G = kzGroups(L2), XL = (() => { try { return pfStd().L; } catch (e) { return []; } })();
  const body = G.map(g => {
    let inner; const nbOf = (A, i) => [i > 0, i < A.length - 1];
    if (g.D) { const byI = []; g.A.forEach(it => { let b = byI.find(z => z.x === it.x); if (!b) byI.push(b = { x: it.x, A: [] }); b.A.push(it); });
      if (ed) XL.filter(x => x.D === g.D && !byI.some(b => b.x === x)).forEach(x => byI.push({ x, A: [] }));
      inner = byI.map(b => { const strong = b.A.reduce((a, it) => a + it.F.filter(f => it.sc[f.id].s >= 60).length, 0), has = b.A.some(it => it.F.length), cov = strong >= 2 ? ['✅', 'مغطى بقوة', '#16a34a'] : has ? ['⚠', 'شاهد ضعيف أو وحيد', '#ca8a04'] : ['🔴', 'بلا شاهد', '#dc2626'];
        return `<div class="kzi"><div class="kzih"><b>${esc(b.x.id.toUpperCase())}</b> ${esc(b.x.t)}${ev ? '' : `<span class="kzcov" style="color:${cov[2]}">${cov[0]} ${cov[1]}</span>`}${ed ? `<button type="button" class="btn sm ghost" data-kz="addI" data-x="${esc(b.x.id)}">＋ مجلد</button>` : ''}</div>${ed && KZ.addI === b.x.id ? kzAddForm(b.x) : ''}<div class="kzfs">${b.A.map((it, i) => kzFolder(it, ev, nbOf(b.A, i))).join('')}</div></div>`; }).join('');
    } else inner = `<div class="kzfs">${g.A.map((it, i) => kzFolder(it, ev, nbOf(g.A, i))).join('')}</div>` + (!g.A.length ? '<p class="kzh">لا مجلدات بعد — اختر الرف من قائمة «رف خاص…» في كل مجلد.</p>' : '');
    const done = g.A.filter(it => it.F.length).length, pct = g.A.length ? Math.round(done / g.A.length * 100) : 0;
    return `<details class="kzs" open style="--kc:${g.c}"><summary><b>${esc(g.t)}</b><span class="kzbar"><i style="width:${pct}%"></i></span><small>${done}/${g.A.length}</small>
      <button type="button" class="btn sm" data-kz="selg" data-g="${esc(g.k)}" title="تحديد الرف">☑</button><button type="button" class="btn sm" data-kz="prg" data-g="${esc(g.k)}">🖨 الرف</button><button type="button" class="btn sm ghost" data-kz="zipg" data-g="${esc(g.k)}" title="تنزيل الرف ZIP">🗜</button></summary>${inner}</details>`;
  }).join('') || `<div class="kzempty"><p>لا توجد مجلدات بهذه التصفية${KZ.f !== 'all' ? ` (${(KZ_F.find(z => z[0] === KZ.f) || ['', KZ.f])[1]})` : ''}${KZ.v === 'own' ? ' في رفوفك الخاصة' : ''}.</p><button type="button" class="btn sm pri" data-kz="reset">عرض كل المجلدات</button></div>`;
  const fresh = L.reduce((a, it) => a + it.fresh, 0), frN = L.filter(it => it.fresh).length;
  const banner = !ev && fresh ? `<div class="kznb"><b>🆕 منذ زيارتك الأخيرة (${pfHij(K.seen)}):</b> وصل ${fresh} ${pfW(fresh, 'ملف')} في ${frN} ${pfW(frN, 'مجلد')}<span><button type="button" class="btn sm pri" data-kz="flt" data-f="nw">عرض الجديد</button><button type="button" class="btn sm ghost" data-kz="seen">✓ اطّلعت</button></span></div>` : '';
  const kpi = ev ? '' : `<div class="kzk">${[['all', tot, 'مطلوب', '#334155'], ['ok', okN, 'وصل', '#16a34a'], ['inb', n('inb'), 'بانتظارك', '#2563eb'], ['miss', n('miss') + n('late'), 'ناقص', '#64748b'], ['fix', n('fix'), 'يحتاج تعديل', '#ea580c'], ['warn', nw, 'تنبيه', '#ca8a04']].map(([f, v, t, c]) => `<button type="button" class="kzkp${KZ.f === f ? ' on' : ''}" data-kz="flt" data-f="${f}" style="--kc:${c}"><b data-cnt="kz${f}">${v}</b>${t}</button>`).join('')}<span class="kzpct">اكتمال <b data-cnt="kzpct">${tot ? Math.round(okN / tot * 100) : 0}%</b></span></div>`;
  const O = K.opt, CF = pfEvmCfg(), hid = Object.keys(CF.off).filter(k => CF.off[k]);
  const shMgr = ed ? `<div class="kzsh"><b>🗂 رفوفك الخاصة</b> <small>(اجمع المجلدات كما تحب: «ملف الزيارة»، «المجلد الأحمر»… ثم اعرض «حسب رفوفي الخاصة»)</small><div class="kzshl">${K.sh.map((h, i) => `<span class="kzshi" style="--kc:${h.c}"><input class="in sm" data-kz="shIc" data-i="${i}" value="${esc(h.ic)}" style="width:3.4em" aria-label="أيقونة"><input class="in sm" data-kz="shT" data-i="${i}" value="${esc(h.t)}" aria-label="اسم الرف"><button type="button" class="mpx" data-kz="shDel" data-i="${i}" title="حذف الرف">✕</button></span>`).join('')}<button type="button" class="btn sm pri" data-kz="shAdd">＋ رف خاص</button></div>
    ${hid.length ? `<div class="kzhid"><b>🙈 مجلدات مخفية (${hid.length}):</b> ${hid.slice(0, 60).map(k => `<button type="button" class="chip" data-kz="unhide" data-k="${k}">↺ ${esc(String(kzHidName(k)).slice(0, 50))}</button>`).join('')}</div>` : ''}
    <p class="kzh">في وضع التنظيم: غيّر اسم أي مجلد مباشرة، ورتّبه بـ ▲▼، وانقله لرف خاص، أو أخفِه 🙈، وأضف مجلداً جديداً لأي مؤشر بـ «＋ مجلد».</p></div>` : '';
  const tab = KZ.tab || 'cab', nx = kzNext(L);
  const views = `<select class="in sm" data-kz="view">${[['dom', 'حسب المجال والمؤشر'], ['own', 'حسب رفوفي الخاصة'], ['who', 'حسب المسؤول'], ['st', 'حسب الحالة'], ['new', 'الأحدث وصولاً']].map(([v, t]) => `<option value="${v}"${KZ.v === v ? ' selected' : ''}>${t}</option>`).join('')}</select>`;
  const outs = `<div class="kzout">${[['prev', '📘', 'ملف المقيّم', 'المميز ⭐ أو الأقوى لكل شاهد — بأغلفة وفهرس، بلا نواقص'], ['prall', '🗄', 'الخزانة كاملة', 'كل الشواهد المعتمدة مرتبة بالمجالات'], ['prw', '👥', 'متابعة المكلفين', 'ملخص + صفحة لكل مسؤول بشواهده وتوقيعه'], ['prlist', '📋', 'قائمة الشواهد وحالتها', 'جدول واحد لكل المطلوب: وصل أو ناقص'], ['zip', '🗜', 'ZIP بالملفات الأصلية', 'مجلدات مرتبة للحفظ أو التسليم']].map(([a2, ic, t, d]) => `<button type="button" class="kzob" data-kz="${a2}"${a2 === 'prw' ? ' data-m="each"' : ''}><i>${ic}</i><b>${t}</b><small>${d}</small></button>`).join('')}</div>
    ${KZ.sel.size ? `<div class="kzpbar"><b>☑ المحدد (${KZ.sel.size}):</b><button type="button" class="btn sm pri" data-kz="prsel">🖨 طباعة المحدد</button><button type="button" class="btn sm" data-kz="zip">🗜 ZIP المحدد</button><button type="button" class="btn sm ghost" data-kz="selx">✕ إلغاء التحديد</button></div>` : '<p class="kzh">لطباعة مجلدات بعينها: حدّدها بالمربع ☐ في الخزانة ثم ارجع هنا.</p>'}
    <div class="kzpbar"><b>الإخراج:</b><select class="in sm" data-kz="out"><option value="pdf"${O.out !== 'pv' ? ' selected' : ''}>PDF</option><option value="pv"${O.out === 'pv' ? ' selected' : ''}>معاينة</option></select>
      <label class="eick"><input type="checkbox" data-kz="opt" data-o="cov"${O.cov ? ' checked' : ''}> أغلفة</label><label class="eick"><input type="checkbox" data-kz="opt" data-o="idx"${O.idx ? ' checked' : ''}> فهرس</label><label class="eick"><input type="checkbox" data-kz="opt" data-o="qr"${O.qr ? ' checked' : ''}> باركود</label><label class="eick"><input type="checkbox" data-kz="opt" data-o="note"${O.note ? ' checked' : ''}> ملاحظاتي الداخلية</label>
      <button type="button" class="btn sm${ev ? ' pri' : ''}" data-kz="ev">${ev ? '✓ أعرض ما يراه المقيّم' : '👁 اعرض الخزانة كما يراها المقيّم'}</button></div>`;
  const setP = KZ.set ? `<div class="kzset"><div class="acts wrap"><button type="button" class="btn sm${ed ? ' pri' : ''}" data-kz="ed">${ed ? '✓ إنهاء التنظيم' : '✏️ تنظيم المجلدات والرفوف'}</button><button type="button" class="btn sm" data-kz="audit">🗂 مراجعة شاملة لأماكن كل الملفات</button><button type="button" class="btn sm pri" data-kz="exp">📤 تصدير الملفات لمراجعة Claude</button><label class="btn sm">📥 استيراد تصنيف Claude<input type="file" accept=".json,application/json" hidden data-kz="imp"></label>${kzCfg().impUndo ? '<button type="button" class="btn sm ghost" data-kz="impx">↩ إلغاء التصنيف المستورد</button>' : ''}<button type="button" class="btn sm ghost" data-kz="adv">🧰 الأقسام المتقدّمة (المصفوفة والروابط والمواعيد…)</button></div>${shMgr}${kzPanels(L)}</div>` : '';
  return `<div class="kz${ev ? ' kzev' : ''}${ed ? ' kzedm' : ''}">
    ${nx}
    ${!ev && (PF_EVM_DOUBT || []).length ? `<div class="kznx wn"><span><b>🗂 ${(n3 => n3 === 1 ? 'ملف سابق واحد مكانه محل شك' : n3 === 2 ? 'ملفان سابقان مكانهما محل شك' : n3 + ' ملفات سابقة أماكنها محل شك')((PF_EVM_DOUBT || []).length)}</b><small>فحصتُ كل الملفات الموجودة؛ هذه وحدها تحتاج تأكيدك</small></span><button type="button" class="btn pri" data-kz="audit">🗂 مراجعة الملفات السابقة</button></div>` : ''}
    <div class="kztabs"><button type="button" class="${tab === 'cab' ? 'on' : ''}" data-kz="tab" data-t="cab">🗄 الخزانة</button><button type="button" class="${tab === 'out' ? 'on' : ''}" data-kz="tab" data-t="out">🖨 المخرجات</button><button type="button" class="kzgear${KZ.set ? ' on' : ''}" data-kz="set" title="الإعدادات والأدوات">⚙️</button></div>
    ${setP}
    ${tab === 'out' ? outs : `${banner}${kpi}
    <div class="kzt"><input class="in" type="search" id="kzQ" placeholder="🔎 ابحث: اسم شاهد، مسؤول، مؤشر، ملف…">${views}</div>
    ${ev ? '<p class="kzh">👁 هكذا يراها المقيّم: المميز ⭐ فقط (أو الأقوى إن لم تميّز)، بلا حالات ولا نواقص. <button type="button" class="lnk" data-kz="ev">رجوع للعرض الكامل</button></p>' : `<div class="kzfl">${KZ_F.map(([f, t]) => `<button type="button" class="chip${KZ.f === f ? ' on' : ''}" data-kz="flt" data-f="${f}">${t}</button>`).join('')}</div>`}
    <div class="kzb">${body}</div>`}</div>`;
}
/* الخطوة التالية: شريط واحد يقول لك ماذا تفعل الآن */
function kzReadyEv(L) { const by = new Map(); L.forEach(it => { if (!by.has(it.x)) by.set(it.x, []); by.get(it.x).push(it); }); const miss = []; by.forEach((A, x) => { const ok = A.some(it => it.F.some(f => f.star || (it.sc[f.id] && it.sc[f.id].s >= 60))); if (!ok) miss.push(x); }); return { miss, tot: by.size }; }
function kzQueue() { const { L } = kzData(), Q = []; const IN = typeof EVM_IN !== 'undefined' ? EVM_IN : [];
  IN.forEach(q => { if (L.some(it => it.k === q.k)) Q.push({ q: q.q, k: q.k }); });
  (typeof PF_EVM_AMB !== 'undefined' ? PF_EVM_AMB : []).forEach(a => { const o = a.opts.filter(k => L.some(it => it.k === k)); if (o.length) Q.push({ f: a.f.id, k: o[0], amb: o }); });
  L.forEach(it => it.F.forEach(f => { if (it.wn[f.id].length && !Q.some(e => e.f === f.id)) Q.push({ f: f.id, k: it.k, wn: 1 }); }));
  return Q; }
function kzNext(L) { if (KZ.ev) return ''; const inb = L.reduce((a, it) => a + it.inb, 0), sg = (typeof PF_EVM_AMB !== 'undefined' ? PF_EVM_AMB.length : 0), wn = L.reduce((a, it) => a + it.nw, 0), miss = L.filter(it => ['miss', 'late'].includes(it.st)).length, fx = L.filter(it => it.st === 'fix').length, R = kzReadyEv(L), pct = L.length ? Math.round(L.filter(it => it.F.length).length / L.length * 100) : 0;
  const rv = inb + sg + wn;
  if (rv) return `<div class="kznx rv"><span><b>📥 ${rv} ${rv === 1 ? 'شيء ينتظر' : 'أشياء تنتظر'} قرارك</b><small>${[inb ? inb + ' وارد من المكلفين' : '', sg ? (sg === 1 ? 'ملف واحد يحتاج تأكيد مجلده' : sg === 2 ? 'ملفان يحتاجان تأكيد مجلديهما' : sg + ' ملفات تحتاج تأكيد مجلداتها') : '', wn ? wn + ' تنبيه' : ''].filter(Boolean).join(' · ')}</small></span><span class="kzrva">${(PF_EVM_AMB || []).some(a => a.best) ? `<button type="button" class="btn pri" data-kz="verify">🔍 تحقّق من ${(PF_EVM_AMB || []).filter(a => a.best).length} ${(PF_EVM_AMB || []).filter(a => a.best).length === 1 ? 'مقترح' : 'مقترحات'} دفعة واحدة</button>` : ''}<button type="button" class="btn${(PF_EVM_AMB || []).some(a => a.best) ? '' : ' pri'}" data-kz="decide">🤖 قرّر عني</button><button type="button" class="btn" data-kz="review">▶ أراجعها واحداً واحداً</button></span></div>`;
  if (miss || fx) return `<div class="kznx ms"><span><b>⏳ ${miss + fx} ${(n2 => n2 === 1 ? 'شاهد ناقص' : n2 === 2 ? 'شاهدان ناقصان' : n2 <= 10 ? 'شواهد ناقصة' : 'شاهداً ناقصاً')(miss + fx)} — الاكتمال ${pct}%</b><small>${miss ? miss + ' لم يُرسل' : ''}${miss && fx ? ' · ' : ''}${fx ? fx + ' يحتاج تعديل' : ''}</small></span><button type="button" class="btn pri" data-kz="remAll">👥 متابعة المكلفين</button></div>`;
  if (R.miss.length) return `<div class="kznx wn"><span><b>🟡 كل الشواهد وصلت — بقي ${R.miss.length} ${R.miss.length === 1 ? 'مؤشر' : 'مؤشرات'} بلا شاهد قوي أو مميز</b><small>${R.miss.slice(0, 4).map(x => x.id.toUpperCase()).join('، ')}${R.miss.length > 4 ? '…' : ''} — ميّز ⭐ أقوى شاهد في كل منها</small></span><button type="button" class="btn" data-kz="flt" data-f="ok">عرض المكتمل</button></div>`;
  return `<div class="kznx ok"><span><b>✅ الخزانة جاهزة للمقيّم</b><small>كل مؤشر له شاهد قوي أو مميز (${R.tot} مؤشر)</small></span><button type="button" class="btn pri" data-kz="prev">📘 ملف المقيّم</button></div>`; }
function kzMini() { try { if (!kzOn() || typeof PO !== 'function' || !PO() || typeof pfEvmItems !== 'function') return ''; const { L } = kzData(); if (!L.length) return ''; const inb = L.reduce((a, it) => a + it.inb, 0), pct = Math.round(L.filter(it => it.F.length).length / L.length * 100), nxt = inb ? `📥 ${inb} بانتظارك` : L.some(it => ['miss', 'late'].includes(it.st)) ? `⏳ ${L.filter(it => ['miss', 'late'].includes(it.st)).length} ناقص` : '✅ مكتملة';
  return `<button type="button" class="kzmini" data-kzm="go"><i>🗄</i><span><b>الشواهد ${pct}%</b><small>${nxt}</small></span><em class="kzbar sm"><i style="width:${pct}%"></i></em></button>`; } catch (e) { return ''; } }
async function kzReview() {
  const IN = typeof EVM_IN !== 'undefined' ? EVM_IN : []; if (IN.length && typeof pfEvmSmart === 'function') { toast('🤖 أفحص الوارد: أعتمد السليم الواضح وأُبقي لك ما يحتاج قرارك…'); try { await pfEvmSmart(IN.slice()); } catch (e) { } }
  const Q = kzQueue(); if (!Q.length) { toast('✓ لا شيء ينتظرك — الخزانة مرتبة'); return kzRe(); }
  KZV = { rv: 1, k: Q[0].k, i: 0, E: Q, url: {}, tok: 0, z: 1, crop: 0, ret: 0, qb: {} };
  let el = document.getElementById('kzV'); if (!el) { el = document.createElement('div'); el.id = 'kzV'; el.className = 'kzv'; document.body.appendChild(el); }
  try { history.pushState({ kzv: 1 }, ''); } catch (e) { } document.body.classList.add('kzv-on'); kzVDraw(); }
/* ---------- 👥 متابعة المكلفين: اختيار مرن + نسب + إشعارات استكمال مطبوعة ---------- */
let KZR = null;
const kzRW = n => n === 1 ? 'مسؤول' : n === 2 ? 'مسؤولَين' : n <= 10 ? 'مسؤولين' : 'مسؤولاً';
const KZR_ST = [['ok', '✅', 'مكتمل', '#16a34a'], ['inb', '📥', 'وصل — بانتظار مراجعتك', '#2563eb'], ['fix', '↩', 'يحتاج تعديل', '#ea580c'], ['miss', '⏳', 'لم يُرسل', '#94a3b8'], ['late', '🔴', 'متأخر', '#dc2626']];
const KZR_PRE = { lack: ['miss', 'late', 'fix'], got: ['ok', 'inb', 'fix'], all: ['ok', 'inb', 'fix', 'miss', 'late'], miss: ['miss', 'late'] };
function kzRSt(A) { const c = { ok: 0, inb: 0, fix: 0, miss: 0, late: 0 }; A.forEach(it => c[it.st]++); const n = A.length, pc = v => n ? Math.round(v / n * 100) : 0;
  return { c, n, done: pc(c.ok), have: pc(c.ok + c.inb + c.fix), lack: n ? 100 - pc(c.ok + c.inb + c.fix) : 0, fixP: pc(c.fix), inbP: pc(c.inb) }; }
function kzRBar(R, h) { if (!R.n) return ''; return `<span class="kzrbar" style="height:${h || 10}px">${KZR_ST.map(z => R.c[z[0]] ? `<i style="width:${R.c[z[0]] / R.n * 100}%;background:${z[3]}" title="${z[2]}: ${R.c[z[0]]}"></i>` : '').join('')}</span>`; }
function kzRemAll(only) { const { L } = kzData(), W = pfEvmWhos(L), K = kzCfg();
  if (!W.length) return toast('لا يوجد مسؤولون مسندة إليهم شواهد');
  const lackW = W.filter(w => pfEvmOf(L, w).some(it => ['miss', 'late', 'fix'].includes(it.st)));
  KZR = { sel: new Set(only ? [only] : (lackW.length ? lackW : W)), st: new Set((K.remSt && K.remSt.length) ? K.remSt : KZR_PRE.lack), sum: 1 };
  lfModal(`<h2>👥 متابعة المكلفين وإشعارات الاستكمال</h2><p class="lfsub">اختر المسؤولين والحالات التي تريدها — تتحدث النسب فوراً، ثم اطبع لكل مسؤول ورقته أو ذكّره عبر واتساب.</p><div id="kzRB"></div>`, 'lfwide');
  kzRDraw(); }
function kzRData() { const { L } = kzData(), W = pfEvmWhos(L); const P = W.map(w => { const A = pfEvmOf(L, w); return { w, A, R: kzRSt(A), F: A.filter(it => KZR.st.has(it.st)) }; }).sort((a, b) => a.R.done - b.R.done || a.R.have - b.R.have || b.A.length - a.A.length);
  const U = new Map(); P.filter(p => KZR.sel.has(p.w)).forEach(p => p.A.forEach(it => U.set(it.k, it))); return { L, P, R: kzRSt([...U.values()]) }; }
function kzRDraw() { const el = document.getElementById('kzRB'); if (!el || !KZR) return; const { P, R } = kzRData(), K = kzCfg(), ns = KZR.sel.size, pr = P.filter(p => KZR.sel.has(p.w) && p.F.length).length;
  const chip = z => `<button type="button" class="kzrc${KZR.st.has(z[0]) ? ' on' : ''}" data-kzr="st" data-s="${z[0]}" style="--c:${z[3]}"><span>${z[1]} ${z[2]}</span><b>${R.c[z[0]]}</b></button>`;
  el.innerHTML = `<div class="kzrsum"><div class="kzrk"><b>${R.have}%</b><small>التوفّر<br>وصل منها شيء</small></div><div class="kzrk ok"><b>${R.done}%</b><small>الاكتمال<br>معتمد ومكتمل</small></div><div class="kzrk bad"><b>${R.lack}%</b><small>النقص<br>لم يصل بعد</small></div>
      <div class="kzrw">${kzRBar(R, 14)}<small>${ns ? `${ns} ${ns === 1 ? 'مسؤول محدد' : ns === 2 ? 'مسؤولان محددان' : ns <= 10 ? 'مسؤولين محددين' : 'مسؤولاً محدداً'} · ${R.n} ${pfW(R.n, 'شاهد')}` : 'لم تحدد أحداً'}</small></div></div>
    <div class="kzrsec"><b>الشواهد المشمولة في الورقة والرسالة</b><div class="kzrcs">${KZR_ST.map(chip).join('')}</div>
      <div class="kzrq"><button type="button" class="btn sm" data-kzr="pre" data-p="lack">النواقص وما يحتاج تعديل</button><button type="button" class="btn sm" data-kzr="pre" data-p="miss">ما لم يُرسل فقط</button><button type="button" class="btn sm" data-kzr="pre" data-p="got">ما وصل</button><button type="button" class="btn sm" data-kzr="pre" data-p="all">الكل</button></div></div>
    <div class="kzrsec"><div class="kzrhd"><b>المسؤولون</b><span><button type="button" class="btn sm ghost" data-kzr="sa">الكل</button><button type="button" class="btn sm ghost" data-kzr="sl">من لديهم نواقص</button><button type="button" class="btn sm ghost" data-kzr="sn">لا أحد</button></span></div>
      <ul class="kzrl">${P.map(p => `<li class="${KZR.sel.has(p.w) ? 'on' : ''}"><label class="kzrn"><input type="checkbox" data-kzr="sel" data-w="${esc(p.w)}"${KZR.sel.has(p.w) ? ' checked' : ''}><span><b>${esc(p.w)}</b><small>${p.A.length} ${pfW(p.A.length, 'شاهد')} · مكتمل ${p.R.done}% · متوفر ${p.R.have}%${p.R.c.fix ? ` · ↩ ${p.R.c.fix}` : ''}${p.R.c.miss + p.R.c.late ? ` · ناقص ${p.R.c.miss + p.R.c.late}` : ''}</small>${kzRBar(p.R, 8)}</span></label>
        <span class="kzra"><em title="عدد الشواهد المطابقة للحالات المختارة">${p.F.length}</em><button type="button" class="btn sm" data-kzr="pr1" data-w="${esc(p.w)}" title="طباعة ورقته"${p.F.length ? '' : ' disabled'}>🖨</button><button type="button" class="btn sm pri" data-kzr="wa" data-w="${esc(p.w)}" title="واتساب"${p.F.length ? '' : ' disabled'}>💬</button><button type="button" class="btn sm" data-kzr="cp" data-w="${esc(p.w)}" title="نسخ الرسالة"${p.F.length ? '' : ' disabled'}>📋</button></span></li>`).join('')}</ul></div>
    <div class="kzrsec kzro"><label>مهلة الاستكمال (اختياري) <input class="in sm" data-kzr="due" value="${esc(K.remDue || '')}" placeholder="مثال: الخميس 1448/7/15هـ"></label><label class="kzrck"><input type="checkbox" data-kzr="sum"${KZR.sum ? ' checked' : ''}> صفحة ملخص بنسب المحددين في البداية</label>
      <label>المخرج <select class="in sm" data-kzr="out"><option value="pdf"${kzOutOp() === 'pdf' ? ' selected' : ''}>📄 PDF</option><option value="pv"${kzOutOp() === 'pv' ? ' selected' : ''}>👁 معاينة وطباعة</option></select></label></div>
    <div class="kzrgo"><button type="button" class="btn pri" data-kzr="prAll"${pr ? '' : ' disabled'}>🖨 طباعة إشعارات ${pr} ${kzRW(pr)}</button><small>${ns && pr < ns ? `${ns - pr} محدد بلا شواهد بالحالات المختارة — لن تُطبع له ورقة` : 'لكل مسؤول ورقة مستقلة فيها نسبه وجدول شواهده وسطر توقيعه'}</small></div>`; }
function kzRText(w, F) { const C = pfEvmCfg(), lab = it => KZR_ST.find(z => z[0] === it.st), due = kzCfg().remDue, by = {}; F.forEach(it => (by[it.st] = by[it.st] || []).push(it));
  const lines = [`السلام عليكم ورحمة الله — ${w}`, `نفيدكم بحالة الشواهد المسندة إليكم في ملف إنجاز ${S.s.school || 'المدرسة'}:`];
  KZR_ST.forEach(z => { const A = by[z[0]]; if (!A) return; lines.push('', `${z[1]} ${z[2]} (${A.length}):`, ...A.map(it => `▫️ ${it.t}${it.fixF && it.fixF.length && it.st === 'fix' ? ' — ' + it.fixF.map(f => (f.fix && f.fix.n) || 'يحتاج تعديل').join('، ') : ''}`)); });
  const R = kzRSt(F.length ? pfEvmOf(kzData().L, w) : []); lines.push('', `نسبة التوفر ${R.have}% · نسبة الاكتمال ${R.done}%`);
  if (due) lines.push(`نأمل الاستكمال في موعد أقصاه: ${due}`);
  const tok = C.tok && C.tok[w]; if (tok) { try { const base = pfEvmRemind(w).match(/https?:\/\/\S+/); if (base) lines.push('', 'رابط الرفع الخاص بكم:', base[0]); } catch (e) { } }
  lines.push('', 'شاكرين تعاونكم'); return lines.join('\n'); }
function kzRSheet(p, first) { const K = kzCfg(), R = p.R, F = p.F, due = K.remDue, per = 16, G = [], n = Math.max(1, Math.ceil(F.length / per)), lab = it => KZR_ST.find(z => z[0] === it.st);
  const stat = `<table style="width:100%;border-collapse:collapse;margin:2mm 0 3mm;font-size:10.5pt;text-align:center"><tr>${['المطلوب', 'مكتمل', 'بانتظار المراجعة', 'يحتاج تعديل', 'لم يُرسل / متأخر', 'نسبة التوفر', 'نسبة الاكتمال'].map(h => `<th style="border:1px solid #94a3b8;background:${LCOL};padding:1.5mm">${h}</th>`).join('')}</tr><tr>${[R.n, R.c.ok, R.c.inb, R.c.fix, R.c.miss + R.c.late, R.have + '%', R.done + '%'].map((v, i) => `<td style="border:1px solid #94a3b8;padding:1.5mm;font-weight:${i > 4 ? 800 : 600}">${v}</td>`).join('')}</tr></table>
    <div style="display:flex;height:4mm;border-radius:2mm;overflow:hidden;border:1px solid #cbd5e1;margin-bottom:3mm">${KZR_ST.map(z => R.c[z[0]] ? `<div style="width:${R.c[z[0]] / R.n * 100}%;background:${z[3]}"></div>` : '').join('')}</div>`;
  const intro = `<p style="margin:0 0 2mm;font-size:11.5pt"><b>إلى: ${esc(p.w)}</b> — وفقه الله</p><p style="margin:0 0 2mm;font-size:11pt;line-height:1.7">السلام عليكم ورحمة الله وبركاته، نفيدكم بحالة الشواهد المسندة إليكم في ملف إنجاز المدرسة، ونأمل استكمال ما يلزم${due ? ` في موعد أقصاه <b>${esc(due)}</b>` : ' في أقرب وقت'}، شاكرين تعاونكم.</p>`;
  const sh = [...new Set(F.map(it => it.st))].map(s2 => KZR_ST.find(z => z[0] === s2)[2]).join('، ');
  for (let i = 0; i < n; i++) { const rows = F.slice(i * per, (i + 1) * per).map((it, j) => [kzLab(i * per + j + 1), kzC(it.t, 'right'), kzC(it.x.id.toUpperCase()), kzC(lab(it)[1] + ' ' + lab(it)[2]), kzC(it.st === 'fix' && it.fixF && it.fixF.length ? it.fixF.map(f => (f.fix && f.fix.n) || 'يحتاج تعديل').join('، ') : (['miss', 'late'].includes(it.st) ? String(it.ex || '').split(/[،,\n]/)[0].slice(0, 70) : it.st === 'ok' ? (it.F.length + ' ' + pfW(it.F.length, 'ملف')) : ''), 'right'), kzC('☐')]);
    const last = i === n - 1;
    G.push({ land: false, t: 'إشعار استكمال الشواهد — ' + p.w, pages: [(i ? `<p style="font-weight:800;margin:0 0 2mm">إشعار استكمال الشواهد — ${esc(p.w)} (تابع)</p>` : title('إشعار استكمال الشواهد', (S.s.school || '') + ' — ' + pfHij(Date.now())) + intro + stat + `<p style="margin:0 0 1.5mm;font-weight:800">الشواهد المشمولة: ${esc(sh)} (${F.length})</p>`)
      + T([['م', 'الشاهد المطلوب', 'المؤشر', 'الحالة', 'المطلوب / الملاحظة', 'تم'].map(h => H(h)), ...rows], { cls: 'dense' })
      + (last ? `<div style="display:flex;justify-content:space-between;margin-top:9mm;font-size:11pt"><span>المسؤول: ${esc(p.w)}<br>التوقيع: ................ &nbsp; التاريخ: ..../..../....هـ</span><span style="text-align:center">مدير المدرسة<br>${esc(S.s.principal || '')}</span></div>` : '')] }); }
  return G; }
function kzRPrint(ws) { const { P } = kzRData(), sel = P.filter(p => ws.includes(p.w) && p.F.length); if (!sel.length) return toast('لا توجد شواهد بالحالات المختارة لدى المحددين', true);
  const G = []; if (KZR.sum && sel.length > 1) { const U = new Map(); sel.forEach(p => p.A.forEach(it => U.set(it.k, it))); const T0 = kzRSt([...U.values()]);
    G.push(...kzTblG('ملخص استكمال الشواهد', (S.s.school || '') + ' — ' + pfHij(Date.now()) + ` — الإجمالي: التوفر ${T0.have}% · الاكتمال ${T0.done}% · النقص ${T0.lack}%`, ['م', 'المسؤول', 'المطلوب', 'مكتمل', 'بانتظار المراجعة', 'يحتاج تعديل', 'لم يُرسل / متأخر', 'التوفر', 'الاكتمال'], sel.map((p, i) => [kzLab(i + 1), kzC(p.w, 'right'), kzC(p.R.n), kzC(p.R.c.ok), kzC(p.R.c.inb || '—'), kzC(p.R.c.fix || '—'), kzC(p.R.c.miss + p.R.c.late || '—'), kzC(p.R.have + '%'), kzC(p.R.done + '%')]))); }
  sel.forEach(p => G.push(...kzRSheet(p))); if (kzOutOp() !== 'pdf') lfModalX(); return pfOut(G, fname(sel.length === 1 ? 'إشعار استكمال الشواهد - ' + sel[0].w : 'إشعارات استكمال الشواهد'), kzOutOp()); }
document.addEventListener('click', async e => { const b = e.target.closest && e.target.closest('[data-kzr]'); if (!b || !KZR || b.tagName === 'INPUT' || b.tagName === 'SELECT') return; const a = b.dataset.kzr, K = kzCfg();
  if (a === 'st') { KZR.st.has(b.dataset.s) ? KZR.st.delete(b.dataset.s) : KZR.st.add(b.dataset.s); K.remSt = [...KZR.st]; save(); return kzRDraw(); }
  if (a === 'pre') { KZR.st = new Set(KZR_PRE[b.dataset.p]); K.remSt = [...KZR.st]; save(); return kzRDraw(); }
  if (a === 'sa' || a === 'sn' || a === 'sl') { const { P } = kzRData(); KZR.sel = new Set(a === 'sn' ? [] : P.filter(p => a === 'sa' || p.A.some(it => ['miss', 'late', 'fix'].includes(it.st))).map(p => p.w)); return kzRDraw(); }
  if (a === 'pr1') return kzRPrint([b.dataset.w]);
  if (a === 'prAll') return kzRPrint([...KZR.sel]);
  if (a === 'wa' || a === 'cp') { const p = kzRData().P.find(z => z.w === b.dataset.w); if (!p) return; const t = kzRText(p.w, p.F); if (a === 'cp') { try { await navigator.clipboard.writeText(t); toast('📋 نُسخت الرسالة'); } catch (x) { toast('تعذّر النسخ', true); } return; } window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank'); } });
document.addEventListener('change', e => { const el = e.target; if (!el.dataset || !el.dataset.kzr || !KZR) return; const a = el.dataset.kzr, K = kzCfg();
  if (a === 'sel') { el.checked ? KZR.sel.add(el.dataset.w) : KZR.sel.delete(el.dataset.w); return kzRDraw(); }
  if (a === 'sum') { KZR.sum = el.checked ? 1 : 0; return; }
  if (a === 'due') { K.remDue = el.value.trim(); save(); return; }
  if (a === 'out') { K.opt.out = el.value; const s2 = document.querySelector('[data-kz="out"]'); if (s2) s2.value = el.value; save(); } });
/* ---------- اللوحات ---------- */
function kzPanels(L) {
  const C = pfEvmCfg(), K = kzCfg(), W = pfEvmWhos(L), byF = new Map(); L.forEach(it => it.F.forEach(f => { const w = it.wn[f.id]; if (w.length) byF.set(f.id, { it, f, W: w }); }));
  const who = `<details class="kzp"${KZ.pan === 'who' ? ' open' : ''} data-kzp="who"><summary>👥 متابعة المكلفين <small>${W.length}</small></summary><div class="tw"><table class="et dense"><tr><th>المسؤول</th><th>مطلوب</th><th>وصل</th><th>بانتظارك</th><th>تعديل</th><th>متأخر</th><th>الإنجاز</th><th></th></tr>
    ${W.map(w => { const A = pfEvmOf(L, w), ok = A.filter(it => it.st === 'ok').length, inb = A.filter(it => it.st === 'inb').length, fx = A.filter(it => it.st === 'fix').length, lt = A.filter(it => it.st === 'late').length, p = A.length ? Math.round((ok + fx) / A.length * 100) : 0;
      return `<tr><td><b>${esc(w)}</b>${C.tok[w] ? ' <small title="له رابط رفع">🔗</small>' : ''}</td><td>${A.length}</td><td>${ok}</td><td>${inb || '—'}</td><td>${fx ? `<b style="color:#ea580c">${fx}</b>` : '—'}</td><td>${lt ? `<b style="color:#dc2626">${lt}</b>` : '—'}</td><td><span class="kzbar sm"><i style="width:${p}%"></i></span> ${p}%</td>
        <td class="kzwa">${p < 100 || fx ? `<button type="button" class="btn sm pri" data-kz="wa" data-w="${esc(w)}">💬 تذكير</button><button type="button" class="btn sm" data-kz="cp" data-w="${esc(w)}" title="نسخ الرسالة">📋</button>` : '✅'}<button type="button" class="btn sm ghost" data-kz="who" data-w="${esc(w)}" title="مجلداته">📂</button></td></tr>`; }).join('')}</table></div>
    <div class="acts wrap kzprt"><button type="button" class="btn sm pri" data-kz="remAll">🎯 اختيار المسؤولين والحالات وطباعة إشعارات الاستكمال</button></div><div class="acts wrap kzprt"><b>🖨 طباعة:</b><button type="button" class="btn sm" data-kz="prw" data-m="sum">الملخص</button><button type="button" class="btn sm" data-kz="prw" data-m="each">الملخص + صفحة لكل مسؤول</button><button type="button" class="btn sm" data-kz="prw" data-m="late">المتأخرون والنواقص فقط</button></div>
    <p class="kzh">«💬 تذكير» يفتح واتساب برسالة جاهزة بما ينقص المسؤول تحديداً وملاحظات التعديل ورابطه الخاص — وأنت من يختار المرسَل إليه ويرسل. وصفحة كل مسؤول فيها شواهده وحالتها ومواعيدها وسطر توقيعه.</p></details>`;
  const chk = `<details class="kzp"${KZ.pan === 'chk' ? ' open' : ''} data-kzp="chk"><summary>🔍 فحص الخزانة <small>${byF.size ? byF.size + ' ' + pfW(byF.size, 'ملف') + ' ⚠' : '✅ سليمة'}</small></summary>
    ${byF.size ? `<div class="kzcl">${[...byF.values()].slice(0, 120).map(z => `<div class="kzcr"><span class="kzth">${kzThumb(z.f)}</span><div><b>${esc(String(z.f.name).slice(0, 60))}</b><small>📂 ${esc(z.it.t)}</small>${z.W.map(w => `<i class="kzw">⚠ ${esc(w[1])}</i>`).join('')}</div><span class="kzca"><button type="button" class="btn sm" data-kz="openf" data-k="${z.it.k}" data-id="${z.f.id}">فتح</button><button type="button" class="btn sm pri" data-kz="okf" data-id="${z.f.id}">✓ سليم</button><button type="button" class="btn sm ghost" data-kz="unl" data-k="${z.it.k}" data-id="${z.f.id}">✕ من المجلد</button></span></div>`).join('')}</div>` : '<p class="kzh">لا تكرار ولا أخطاء ولا بيانات شخصية ظاهرة في الشواهد المعتمدة.</p>'}
    <p class="kzh">يشمل: التكرار، والشاهد في غير موضعه، والصور بلا وصف أو بدقة منخفضة، والمؤرخ بعام سابق، وأرقام الهوية والجوال في نص الملف. وللنقل إلى المجلد الصحيح: افتح الملف ← «📂 نقل».</p>${byF.size ? '<div class="acts"><button type="button" class="btn sm" data-kz="prchk">🖨 طباعة تقرير الفحص</button></div>' : ''}</details>`;
  return kzAutoPanel(L) + who + chk + `<details class="kzp"${KZ.pan === 'yr' ? ' open' : ''} data-kzp="yr"><summary>📚 ذاكرة الأعوام <small>${K.arc.length ? K.arc.length + ' ' + pfW(K.arc.length, 'لقطة') : 'لا لقطات بعد'}</small></summary>${kzYears(L)}</details>`;
}
function kzSnap(L) { const by = {}, dom = {}; L.forEach(it => { by[it.x.id] = (by[it.x.id] || 0) + it.F.length; const d = dom[it.D.k] = dom[it.D.k] || { ok: 0, tot: 0, n: 0 }; d.tot++; if (it.F.length) d.ok++; d.n += it.F.length; });
  return { y: PO().year || '', at: Date.now(), tot: L.length, ok: L.filter(it => it.F.length).length, n: L.reduce((a, it) => a + it.F.length, 0), by, dom }; }
function kzYears(L) {
  const K = kzCfg(), now = kzSnap(L), A = K.arc.slice(-3);
  return `<div class="tw"><table class="et dense"><tr><th>المجال</th><th>الآن</th>${A.map(a => `<th>${esc(a.y || pfHij(a.at))}</th>`).join('')}</tr>${PF_STD.filter(D => now.dom[D.k]).map(D => { const c = now.dom[D.k]; return `<tr><td>${D.ic} ${esc(D.d)}</td><td><b>${c.ok}/${c.tot}</b> <small>(${c.n} ملف)</small></td>${A.map(a => { const o = a.dom[D.k]; if (!o) return '<td>—</td>'; const d = c.n - o.n; return `<td>${o.ok}/${o.tot} <small>(${o.n})</small> ${d ? `<b style="color:${d > 0 ? '#16a34a' : '#dc2626'}">${d > 0 ? '▲' : '▼'}${Math.abs(d)}</b>` : ''}</td>`; }).join('')}</tr>`; }).join('')}
    <tr class="acx-tot"><td>المجموع</td><td><b>${now.ok}/${now.tot}</b> (${now.n})</td>${A.map(a => `<td>${a.ok}/${a.tot} (${a.n})</td>`).join('')}</tr></table></div>
    <div class="acts wrap"><button type="button" class="btn sm" data-kz="snap">📦 حفظ لقطة الآن</button><button type="button" class="btn sm ghost" data-kz="pryr">🖨 طباعة المقارنة</button><button type="button" class="btn sm pri" data-kz="newy">🆕 بدء عام جديد بنفس الهيكل</button>${K.y0 && K.undoY ? '<button type="button" class="btn sm ghost" data-kz="undoy">↩ تراجع عن بدء العام</button>' : ''}</div>
    <p class="kzh">«بدء عام جديد» يحفظ لقطة العام الحالي، ويبقي المجلدات والمسؤولين والمواعيد والروابط كما هي، ويبدأ الخزانة فارغة لشواهد العام الجديد — دون حذف أي ملف من ملف الإنجاز.</p>`;
}
/* ---------- قراءة الملفات: صور بتدوير وقص · Word · Excel ---------- */
const KZ_BC = new Map();
async function kzBlob(f) { if (KZ_BC.has(f.id)) return KZ_BC.get(f.id); let b = null; try { b = await pfGet(f.id); } catch (e) { } if (!b && f.up) { try { const r = await fetch('/api/sync?pf=' + f.id); if (r.ok) b = await r.blob(); } catch (e) { } } if (b) { if (KZ_BC.size > 30) KZ_BC.delete(KZ_BC.keys().next().value); KZ_BC.set(f.id, b); } return b; }
async function kzImgCanvas(b, f, max) {
  let c = await pfBlobCanvas(b, max || 1600); const r = ((f.rot || 0) % 360 + 360) % 360;
  if (r) { const o = document.createElement('canvas'), sw = r % 180 !== 0; o.width = sw ? c.height : c.width; o.height = sw ? c.width : c.height; const x = o.getContext('2d'); x.translate(o.width / 2, o.height / 2); x.rotate(r * Math.PI / 180); x.drawImage(c, -c.width / 2, -c.height / 2); c = o; }
  const k = f.crop; if (k && k.w > 0.02 && k.h > 0.02) { const o = document.createElement('canvas'); o.width = Math.max(1, Math.round(c.width * k.w)); o.height = Math.max(1, Math.round(c.height * k.h)); o.getContext('2d').drawImage(c, Math.round(c.width * k.x), Math.round(c.height * k.y), o.width, o.height, 0, 0, o.width, o.height); c = o; }
  return c;
}
async function kzDocxHtml(buf) {
  const z = XLSX.CFB.read(new Uint8Array(buf), { type: 'array' }), g = p => XLSX.CFB.find(z, p) || XLSX.CFB.find(z, '/' + p), td = f => f ? new TextDecoder('utf-8').decode(f.content) : '';
  const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', dp = s => new DOMParser().parseFromString(s, 'application/xml');
  const doc = dp(td(g('word/document.xml'))), rels = {}; [...dp(td(g('word/_rels/document.xml.rels')) || '<r/>').getElementsByTagName('Relationship')].forEach(r => rels[r.getAttribute('Id')] = r.getAttribute('Target'));
  const ch = (el, n) => el ? [...el.childNodes].filter(c => c.localName === n) : [], c1 = (el, n) => ch(el, n)[0], val = el => el ? (el.getAttributeNS(W, 'val') || el.getAttribute('w:val') || '') : '';
  const img = id => { const t = rels[id]; if (!t) return ''; const f = g('word/' + t.replace(/^\/?word\//, '')) || g(t.replace(/^\//, '')); if (!f) return ''; const ext = (t.split('.').pop() || '').toLowerCase(), mime = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', bmp: 'image/bmp', webp: 'image/webp' }[ext]; if (!mime) return '';
    const u = f.content instanceof Uint8Array ? f.content : new Uint8Array(f.content); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return `<img src="data:${mime};base64,${btoa(s)}" style="max-width:100%;height:auto">`; };
  const run = r => { const pr = c1(r, 'rPr'); let st = ''; if (pr) { const b = c1(pr, 'b'); if (b && val(b) !== '0' && val(b) !== 'false') st += 'font-weight:700;'; if (c1(pr, 'i')) st += 'font-style:italic;'; const u = c1(pr, 'u'); if (u && val(u) !== 'none') st += 'text-decoration:underline;'; const sz = c1(pr, 'sz'); if (sz && +val(sz)) st += `font-size:${Math.min(28, +val(sz) / 2)}pt;`; const co = c1(pr, 'color'); if (co && /^[0-9a-f]{6}$/i.test(val(co))) st += `color:#${val(co)};`; if (c1(pr, 'highlight')) st += 'background:#fef08a;'; }
    let h = ''; [...r.childNodes].forEach(n => { if (n.localName === 't') h += esc(n.textContent); else if (n.localName === 'tab') h += '&emsp;'; else if (n.localName === 'br' || n.localName === 'cr') h += '<br>'; else if (n.localName === 'drawing' || n.localName === 'pict' || n.localName === 'object') { const bl = n.getElementsByTagNameNS('*', 'blip')[0] || n.getElementsByTagNameNS('*', 'imagedata')[0]; if (bl) h += img(bl.getAttributeNS(R, 'embed') || bl.getAttributeNS(R, 'id') || bl.getAttribute('r:embed') || bl.getAttribute('r:id')); } });
    return st && h ? `<span style="${st}">${h}</span>` : h; };
  const para = p => { const pr = c1(p, 'pPr'); let st = 'margin:0 0 4pt;', tag = 'p'; const num = pr && c1(pr, 'numPr');
    if (pr) { const jc = val(c1(pr, 'jc')); if (jc) st += `text-align:${jc === 'center' ? 'center' : jc === 'both' || jc === 'distribute' ? 'justify' : jc === 'left' ? 'left' : 'right'};`; const ps = val(c1(pr, 'pStyle')); if (/^(heading1|Title|1)$/i.test(ps)) tag = 'h2'; else if (/^heading[2-4]$/i.test(ps)) tag = 'h3'; const sh = c1(pr, 'shd'), fl = sh ? (sh.getAttributeNS(W, 'fill') || '') : ''; if (/^[0-9a-f]{6}$/i.test(fl)) st += `background:#${fl};`; }
    let h = ''; const walk = el => [...el.childNodes].forEach(n => { if (n.localName === 'r') h += run(n); else if (['hyperlink', 'ins', 'smartTag', 'fldSimple', 'sdt', 'sdtContent'].includes(n.localName)) walk(n); }); walk(p);
    return `<${tag} style="${st}${num ? 'padding-right:12pt;' : ''}">${num ? '• ' : ''}${h || '&nbsp;'}</${tag}>`; };
  const tbl = t => `<table style="border-collapse:collapse;width:100%;margin:4pt 0;font-size:10pt">${ch(t, 'tr').map(tr => `<tr>${ch(tr, 'tc').map(tc => { const pr = c1(tc, 'tcPr'), gs = c1(pr, 'gridSpan'), vm = c1(pr, 'vMerge'), sh = c1(pr, 'shd'), bg = sh ? (sh.getAttributeNS(W, 'fill') || '') : '', cont = vm && val(vm) !== 'restart';
      return `<td${gs ? ` colspan="${+val(gs) || 1}"` : ''} style="border:1px solid #64748b;${cont ? 'border-top-color:transparent;' : ''}padding:3pt 5pt;vertical-align:top${/^[0-9a-f]{6}$/i.test(bg) ? ';background:#' + bg : ''}">${cont ? '' : body(tc)}</td>`; }).join('')}</tr>`).join('')}</table>`;
  const body = el => el ? [...el.childNodes].map(n => n.localName === 'p' ? para(n) : n.localName === 'tbl' ? tbl(n) : n.localName === 'sdt' ? body(c1(n, 'sdtContent')) : '').join('') : '';
  return `<div dir="rtl" style="line-height:1.75;font-size:11pt">${body(doc.getElementsByTagNameNS(W, 'body')[0])}</div>`;
}
async function kzXlsHtml(buf) { const wb = XLSX.read(new Uint8Array(buf), { type: 'array' }); return `<div dir="rtl">${wb.SheetNames.slice(0, 6).map(n => { const h = XLSX.utils.sheet_to_html(wb.Sheets[n], { editable: false }), m = h.match(/<table[\s\S]*<\/table>/i); return `<p style="font-weight:800;margin:4pt 0">📊 ${esc(n)}</p>${(m ? m[0] : '').replace(/<table[^>]*>/i, '<table style="border-collapse:collapse;width:100%;font-size:9.5pt">').replace(/<td/gi, '<td style="border:1px solid #94a3b8;padding:2pt 4pt"')}`; }).join('')}</div>`; }
async function kzDocHtml(f, b) { try { const buf = await b.arrayBuffer(); if (kzIsXls(f)) return await kzXlsHtml(buf); if (/\.docx$/i.test(f.name) || /wordprocessingml/i.test(f.type || b.type || '')) return await kzDocxHtml(buf); } catch (e) { console.warn('kzDoc', e); } return ''; }
function kzPaginate(html, wpx, hpx) {
  const host = document.createElement('div'); host.style.cssText = `position:absolute;left:-99999px;top:0;width:${wpx}px;font-family:Cairo,sans-serif;font-size:11pt;line-height:1.75`; host.innerHTML = html; document.body.appendChild(host);
  const root = host.children.length === 1 ? host.firstElementChild : host, out = []; let cur = [], h = 0;
  const flush = () => { if (cur.length) out.push(`<div dir="rtl" style="line-height:1.75;font-size:11pt">${cur.join('')}</div>`); cur = []; h = 0; };
  [...root.children].forEach(el => { const eh = el.getBoundingClientRect().height + 6;
    if (el.tagName === 'TABLE' && eh > hpx) { const rows = [...el.rows], tb = r => `<table style="${el.getAttribute('style') || ''}">${r.join('')}</table>`; let part = [], ph = 0;
      rows.forEach(r => { const rh = r.getBoundingClientRect().height; if (h + ph + rh > hpx && (part.length || cur.length)) { if (part.length) cur.push(tb(part)); flush(); part = []; ph = 0; } part.push(r.outerHTML); ph += rh; }); if (part.length) { cur.push(tb(part)); h += ph; } return; }
    if (h + eh > hpx && cur.length) flush(); cur.push(el.outerHTML); h += eh; });
  flush(); host.remove(); return out.length ? out : [html];
}
/* ---------- العارض بملء الشاشة ---------- */
let KZV = null;
function kzEntries(it) { const F = KZ.ev ? kzEvFiles(it) : it.F; return F.map(f => ({ f: f.id })).concat(KZ.ev ? [] : it.Q.map(q => ({ q: q.q }))); }
function kzOpen(k, id) {
  const { L } = kzData(), it = L.find(z => z.k === k); if (!it) return; const E = kzEntries(it);
  if (!E.length) return toast('المجلد فارغ — أضف ملفاً بزر ➕ أو انتظر ما يرسله المسؤول');
  KZV = { k, i: Math.max(0, id ? E.findIndex(e => e.f === id) : 0), E, url: {}, tok: 0, z: 1, crop: 0, ret: 0, qb: {} };
  let el = document.getElementById('kzV'); if (!el) { el = document.createElement('div'); el.id = 'kzV'; el.className = 'kzv'; document.body.appendChild(el); }
  try { history.pushState({ kzv: 1 }, ''); } catch (e) { } document.body.classList.add('kzv-on'); kzVDraw();
}
function kzClose(fromPop) { if (!KZV) return; Object.values(KZV.url).forEach(u => URL.revokeObjectURL(u)); KZV = null; const el = document.getElementById('kzV'); if (el) el.remove(); document.body.classList.remove('kzv-on'); if (!fromPop) { try { if (history.state && history.state.kzv) history.back(); } catch (e) { } } kzRe(); }
window.addEventListener('popstate', () => { if (KZV) kzClose(true); });
function kzVRefresh() { if (!KZV) return; if (KZV.rv) { KZV.E = kzQueue(); if (!KZV.E.length) { kzClose(); return toast('✓ انتهت المراجعة — لا شيء ينتظرك'); } KZV.i = Math.min(KZV.i, KZV.E.length - 1); KZV.z = 1; KZV.ret = 0; return kzVDraw(); } const { L } = kzData(), it = L.find(z => z.k === KZV.k); if (!it) return kzClose(); const cur = KZV.E[KZV.i]; KZV.E = kzEntries(it); if (!KZV.E.length) return kzClose(); const j = cur ? KZV.E.findIndex(e => (e.f && e.f === cur.f) || (e.q && e.q === cur.q)) : -1; KZV.i = j >= 0 ? j : Math.min(KZV.i, KZV.E.length - 1); kzVDraw(); }
function kzVDraw() {
  const el = document.getElementById('kzV'); if (!el || !KZV) return; const E = KZV.E, e = E[KZV.i]; if (!e) return kzClose(); if (e.k) KZV.k = e.k;
  const { L } = kzData(), it = L.find(z => z.k === KZV.k); if (!it) { if (KZV.rv) { KZV.E.splice(KZV.i, 1); return KZV.E.length ? kzVDraw() : kzClose(); } return kzClose(); }
  const P = PO(), ev = KZ.ev, tok = ++KZV.tok;
  const q = e.q ? (typeof EVM_IN !== 'undefined' ? EVM_IN : []).find(z => z.q === e.q) : null, f = e.f ? P.files.find(z => z.id === e.f) : null; if (!f && !q) { KZV.E.splice(KZV.i, 1); KZV.i = Math.min(KZV.i, KZV.E.length - 1); return KZV.E.length ? kzVDraw() : kzClose(); }
  const nm = f ? f.name : (q.name || 'شاهد'), isImg = f ? pfIsImg(f) : /^image\//.test(q.type || '');
  const strip = E.length > 1 ? `<div class="kzstrip">${E.map((x, i) => { const g = x.f ? P.files.find(z => z.id === x.f) : null; return `<button type="button" class="${i === KZV.i ? 'on' : ''}${x.q ? ' kzq' : ''}" data-kz="vg" data-i="${i}" title="${x.q ? 'بانتظار مراجعتك' : ''}">${g ? kzThumb(g) : '<i class="kzic">📥</i>'}</button>`; }).join('')}</div>` : '';
  let info = '', acts = '';
  if (q) { const cw = (typeof EVM_CHK !== 'undefined' && EVM_CHK[q.q] && EVM_CHK[q.q].why) || []; info = `<div class="kzqb">📥 <b>بانتظار مراجعتك</b> — أرسله ${esc(q.w || '')}${q.at ? ' · ' + pfHij(q.at) : ''}${cw.length ? `<br>⚠ ${esc(cw.join(' · '))}` : ''}</div>`;
    acts = `<button type="button" class="btn sm pri" data-kz="qAp" data-q="${q.q}">✅ اعتماد</button><button type="button" class="btn sm" data-kz="qRt" data-q="${q.q}">↩ إعادة للمسؤول</button><button type="button" class="btn sm" data-kz="zm" data-d="1" title="تكبير">＋</button><button type="button" class="btn sm" data-kz="zm" data-d="-1" title="تصغير">－</button>`;
    if (KZV.ret) acts += `<div class="kzfxb"><textarea class="in" id="kzRtT" rows="2" placeholder="سبب الإعادة — يظهر للمسؤول بالأحمر في صفحته"></textarea><button type="button" class="btn sm pri" data-kz="qRtGo" data-q="${q.q}">إرسال</button></div>`; }
  else { const sc = it.sc[f.id] || pfEvScore(f), M = sc.M || [], W = it.wn[f.id] || [], fi = it.F.indexOf(f);
    if (e.amb) { const { L: LL } = kzData(); const ab = (PF_EVM_AMB.find(z => z.f.id === f.id) || {}).best; info += `<div class="kzqb">${ab ? '🔎 <b>أقترح هذا المجلد — أكّده أو اختر غيره</b> (لا يُوضع ملف بلا تأكيدك أو دليل قاطع):' : '❓ <b>لم أجزم بمجلد هذا الملف</b> — اختر مجلده الصحيح مرة واحدة وسأتذكره:'}<div class="kzamb">${e.amb.map(k => { const o = LL.find(z => z.k === k); return o ? `<button type="button" class="btn sm${k === ab ? ' pri' : ''}" data-kz="amb" data-to="${k}" data-id="${f.id}">${k === ab ? '✓ نعم: ' : ''}${esc(o.x.id.toUpperCase())} · ${esc(o.t.slice(0, 60))}</button>` : ''; }).join('')}<button type="button" class="btn sm" data-kz="mvq">📂 مجلد آخر…</button><button type="button" class="btn sm ghost" data-kz="ambNo" data-id="${f.id}">ليس شاهداً لأي مجلد</button></div></div>`; }
    if (e.sg) info += `<div class="kzqb">💡 <b>اقتراح:</b> ${e.sg.to ? `انقله إلى «${esc(e.sg.to.t.slice(0, 70))}»` : `أخرجه من هذا المجلد؛ مكانه الأنسب «${esc((e.sg.keepIn || {}).t || '')}»`}<span class="kzrva"><button type="button" class="btn sm pri" data-kz="rvSgOk">✓ ${e.sg.to ? 'انقل' : 'أخرج'}</button><button type="button" class="btn sm" data-kz="rvSgNo">✕ اتركه مكانه</button></span></div>`;
    if (e.wn && W.length) info += `<div class="kzqb wn">⚠ <b>${esc(W.map(w => w[1]).join(' · '))}</b><span class="kzrva"><button type="button" class="btn sm pri" data-kz="rvOk" data-id="${f.id}">✓ سليم</button><button type="button" class="btn sm" data-kz="unl" data-k="${it.k}" data-id="${f.id}">✕ أخرجه من المجلد</button></span></div>`;
    info += ev ? '' : `<div class="kzvs"><span class="kzsc big" title="${esc(sc.why.join('، '))}">${sc.s}</span><span>${(sc.K || []).map(k => PF_EVKM[k] ? `<i class="chip on">${PF_EVKM[k].t}</i>` : '').join('')}${M.slice(0, 2).map(m => `<i class="chip on">📈 ${esc(pfMetricTx(m))}</i>`).join('')}${sc.why.length ? `<small>${esc(sc.why.join(' · '))}</small>` : ''}</span></div>
      ${e.wn ? '' : W.map(w => `<i class="kzw">⚠ ${esc(w[1])}</i>`).join('')}${f.fix ? `<div class="kzfix">↩ ملاحظة التعديل: ${esc(f.fix.n || '')}</div>` : ''}`;
    acts = `<button type="button" class="btn sm${f.star ? ' pri' : ''}" data-kz="star" data-id="${f.id}">${f.star ? '⭐ مميز' : '☆ تمييز'}</button>
      ${isImg ? `<button type="button" class="btn sm" data-kz="rot" data-id="${f.id}" title="تدوير">⟳</button><button type="button" class="btn sm${KZV.crop ? ' pri' : ''}" data-kz="crop" data-id="${f.id}" title="قص">✂</button>${f.crop || f.rot ? `<button type="button" class="btn sm ghost" data-kz="imgX" data-id="${f.id}" title="إلغاء التدوير والقص">↺</button>` : ''}` : ''}
      <button type="button" class="btn sm" data-kz="zm" data-d="1" title="تكبير">＋</button><button type="button" class="btn sm" data-kz="zm" data-d="-1" title="تصغير">－</button>
      ${ev ? '' : `${it.F.length > 1 ? `<button type="button" class="btn sm" data-kz="ford" data-id="${f.id}" data-d="-1" ${fi > 0 ? '' : 'disabled'} title="تقديم في الترتيب">⇢</button><button type="button" class="btn sm" data-kz="ford" data-id="${f.id}" data-d="1" ${fi < it.F.length - 1 ? '' : 'disabled'} title="تأخير في الترتيب">⇠</button>` : ''}
      <button type="button" class="btn sm" data-kz="fixq" data-id="${f.id}">${f.fix ? '↩ الملاحظة' : '↩ يحتاج تعديل'}</button>${f.fix ? `<button type="button" class="btn sm ghost" data-kz="fixx" data-id="${f.id}">✓ عُدّل</button>` : ''}
      <button type="button" class="btn sm" data-kz="mvq">📂 نقل</button>`}
      ${kzIsPdf(f) ? `<button type="button" class="btn sm" data-kz="orig" data-id="${f.id}" title="فتح بقارئ الجهاز الأصلي — أدق للخطوط العربية">📄 الأصل</button>` : ''}<button type="button" class="btn sm" data-kz="prf" data-id="${f.id}" title="طباعة الملف">🖨</button><button type="button" class="btn sm" data-kz="dl" data-id="${f.id}" title="تنزيل">⬇</button>${ev ? '' : `<button type="button" class="btn sm ghost" data-kz="unl" data-k="${it.k}" data-id="${f.id}" title="إخراج من المجلد">✕</button>`}
      <div class="kzfxb" data-b="fix" hidden><textarea class="in" id="kzFxT" rows="2" placeholder="ما المطلوب تعديله؟ (تظهر في رسالة التذكير للمسؤول)">${esc((f.fix && f.fix.n) || '')}</textarea><button type="button" class="btn sm pri" data-kz="fixs" data-id="${f.id}">حفظ</button></div>
      <div class="kzfxb" data-b="mv" hidden><select class="in sm" id="kzMvS">${L.filter(z => z.k !== it.k).map(z => `<option value="${z.k}">${esc(z.x.id.toUpperCase() + ' · ' + z.t.slice(0, 70))}</option>`).join('')}</select><button type="button" class="btn sm pri" data-kz="mvGo" data-id="${f.id}">نقل</button></div>`; }
  el.innerHTML = `<div class="kzvh"><button type="button" class="kzx" data-kz="vx" aria-label="إغلاق">✕</button><div class="kzvt"><b>${esc(it.t)}</b><small>${esc(it.D.ic + ' ' + it.D.d)} › ${esc(it.x.t)} · 👤 ${esc(it.w)}</small></div>${ev ? '' : `<label class="btn sm kzvadd" title="أضف ملفاً لهذا المجلد">➕<input type="file" multiple hidden data-kz="up" data-k="${it.k}"></label>`}<span class="kzvn">${KZV.rv ? '📥 مراجعة ' : ''}${KZV.i + 1} / ${E.length}</span></div>
    <div class="kzvm" id="kzVM"><div class="kzld">⏳ يُفتح الملف…</div></div>
    <button type="button" class="kzar kzprv" data-kz="vp" ${KZV.i ? '' : 'disabled'} aria-label="السابق">›</button><button type="button" class="kzar kznxt" data-kz="vn" ${KZV.i < E.length - 1 ? '' : 'disabled'} aria-label="التالي">‹</button>
    <div class="kzvi"><div class="kzvin">${f && !e.amb && PF_EVM_HOW[f.id] ? `<i class="kzhow">${{ u: '👤 مكانه باختيارك', r: '🔒 رفعه المسؤول لهذا الشاهد', a: '🔒 اعتُمد لهذا الشاهد', l: '🔗 مربوط بهذا الشاهد', m: '🤖 مطابقة قوية' }[PF_EVM_HOW[f.id]] || ''}</i> ` : ''}<b>${esc(nm)}</b> <small>${f && f.ts ? 'وصل ' + pfHij(f.ts) : ''}${f && f.dt ? ' · مؤرخ ' + pfHij(f.dt) : ''}${f && f.size ? ' · ' + (f.size > 1048576 ? (f.size / 1048576).toFixed(1) + ' م.ب' : Math.round(f.size / 1024) + ' ك.ب') : ''}</small></div>${info}<div class="kzva">${acts}</div>${strip}</div>`;
  kzShow(f, q, tok);
}
async function kzShow(f, q, tok) {
  const box = document.getElementById('kzVM'); if (!box) return; let b = null;
  if (q) { b = KZV.qb[q.q] || (KZV.qb[q.q] = await pfEvmFetch(q).catch(() => null)); } else b = await kzBlob(f);
  if (!KZV || KZV.tok !== tok) return; const g = f || { name: q.name || '', type: q.type || (b && b.type) || '' };
  if (!b) { box.innerHTML = `<div class="kzld">${q ? 'تعذّر جلب الملف من الوارد — تحقق من الاتصال' : '📱 أصل هذا الملف على جهاز آخر ولم يُنشر بعد — افتح الموقع على ذلك الجهاز فيُنشر تلقائياً.'}</div>`; return; }
  const z = KZV.z || 1;
  if (pfIsImg(g) || /^image\//.test(b.type)) {
    let src; if (f && (f.rot || f.crop)) { const c = await kzImgCanvas(b, f, 2200); src = c.toDataURL('image/jpeg', 0.9); } else { const key = f ? f.id : q.q; src = KZV.url[key] = KZV.url[key] || URL.createObjectURL(b); }
    if (!KZV || KZV.tok !== tok) return;
    box.innerHTML = `<div class="kzimw"${z > 1 ? ` style="width:${z * 100}%"` : ''}><img class="kzimg${z > 1 ? ' zm' : ''}" src="${src}" alt="" draggable="false"></div>${KZV.crop ? '<div class="kzcrop-h">✂ اسحب على الصورة لتحديد الجزء المراد إبقاؤه</div>' : ''}`;
    if (KZV.crop && f) kzCropUI(box, f); return; }
  if (kzIsPdf(g) || /pdf/i.test(b.type)) { box.innerHTML = `<div class="kzpdf"${z > 1 ? ` style="max-width:none;width:${z * 100}%"` : ''}></div>`; const host = box.firstChild;
    try { await ensurePdfJs(); const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await b.arrayBuffer()), isEvalSupported: false }).promise, N = Math.min(pdf.numPages, 150), wpx = Math.min(1800, Math.max(700, box.clientWidth * z * (window.devicePixelRatio || 1)));
      for (let i = 1; i <= N; i++) { if (!KZV || KZV.tok !== tok) return; const pg = await pdf.getPage(i), v0 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: wpx / v0.width }), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; host.appendChild(c); await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise; }
      if (pdf.numPages > N) host.insertAdjacentHTML('beforeend', `<p class="kzld">… و${pdf.numPages - N} صفحة أخرى — نزّل الملف لرؤيتها</p>`);
    } catch (e) { box.innerHTML = '<div class="kzld">تعذّر عرض ملف PDF — نزّله لفتحه</div>'; } return; }
  const h = (kzIsDoc(g) || kzIsXls(g)) ? await kzDocHtml(g, b) : ''; if (!KZV || KZV.tok !== tok) return;
  box.innerHTML = h ? `<div class="kzpaper"${z > 1 ? ` style="zoom:${z}"` : ''}>${h}</div>` : `<div class="kzdoc"><i class="kzic">${kzIcon(g)}</i><b>${esc(g.name)}</b>${f && f.txt ? `<p>${esc(String(f.txt).slice(0, 900))}</p>` : ''}${f ? `<button type="button" class="btn pri" data-kz="dl" data-id="${f.id}">⬇ فتح / تنزيل الملف</button>` : ''}</div>`;
}
function kzCropUI(box, f) {
  const im = box.querySelector('.kzimg'); if (!im) return; const w = im.parentElement; w.style.position = 'relative'; w.style.touchAction = 'none'; w.style.cursor = 'crosshair'; let r = null, s = null;
  const sel = document.createElement('div'); sel.className = 'kzcsel'; sel.hidden = true; w.appendChild(sel);
  const pt = e => { const b = im.getBoundingClientRect(); return { x: Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), y: Math.min(1, Math.max(0, (e.clientY - b.top) / b.height)), b }; };
  w.addEventListener('pointerdown', e => { s = pt(e); r = null; sel.hidden = false; try { w.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); });
  w.addEventListener('pointermove', e => { if (!s) return; const p = pt(e), b = p.b, wb = w.getBoundingClientRect(); r = { x: Math.min(s.x, p.x), y: Math.min(s.y, p.y), w: Math.abs(p.x - s.x), h: Math.abs(p.y - s.y) }; Object.assign(sel.style, { left: (b.left - wb.left + r.x * b.width) + 'px', top: (b.top - wb.top + r.y * b.height) + 'px', width: r.w * b.width + 'px', height: r.h * b.height + 'px' }); });
  w.addEventListener('pointerup', async () => { s = null; if (!r || r.w < 0.03 || r.h < 0.03) { sel.hidden = true; return; } const r0 = r; if (!(await confirmBox('اعتماد القص؟ يُطبّق في العرض والطباعة، ويبقى الأصل محفوظاً ويمكن إلغاؤه بـ ↺'))) { sel.hidden = true; return; }
    const o = f.crop; f.crop = o ? { x: o.x + r0.x * o.w, y: o.y + r0.y * o.h, w: r0.w * o.w, h: r0.h * o.h } : r0; if (KZV) KZV.crop = 0; save(); kzVDraw(); toast('✂ قُصّت الصورة'); });
}
/* ---------- الطباعة ---------- */
const kzCap = it => `<div style="font-size:8.5pt;color:#475569;border-bottom:1px solid #e2e8f0;padding:0 0 1mm;margin:0 0 1.5mm;display:flex;justify-content:space-between;gap:6px"><span><b style="color:${it.D.c}">${esc(it.D.d)}</b> › ${esc(it.x.t)}</span><span>${esc(it.t)}</span></div>`;
async function kzFilePages(f, it, O, ev) {
  const out = [], b = await kzBlob(f), qr = O.qr && f.up && typeof portQR === 'function' ? portQR(PF_ORIGIN() + '/api/sync?pf=' + f.id, 56) : '';
  const foot = `<div style="display:flex;justify-content:space-between;align-items:center;font-size:8pt;color:#64748b;margin-top:1.5mm"><span>${esc(String(f.name).slice(0, 70))}${!ev && O.note && f.fix ? ` · <b style="color:#ea580c">↩ ${esc(f.fix.n || 'يحتاج تعديل')}</b>` : ''}</span>${qr ? `<span style="width:14mm">${qr}</span>` : ''}</div>`;
  const img = (src, land) => out.push({ land, h: kzCap(it) + `<img src="${src}" style="display:block;margin:0 auto;max-width:100%;max-height:${land ? 142 : 226}mm;object-fit:contain">` + foot });
  if (!b) { out.push({ land: false, h: kzCap(it) + `<div style="border:2px dashed #cbd5e1;border-radius:4mm;padding:14mm;text-align:center;margin-top:20mm"><b>${esc(f.name)}</b><p>أصل الملف على جهاز آخر ولم يُنشر بعد</p></div>` + foot }); return out; }
  try {
    if (pfIsImg(f) || /^image\//.test(b.type)) { const c = await kzImgCanvas(b, f, 1600); img(c.toDataURL('image/jpeg', 0.84), c.width > c.height * 1.15); return out; }
    if (kzIsPdf(f) || /pdf/i.test(b.type)) { await ensurePdfJs(); const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await b.arrayBuffer()), isEvalSupported: false }).promise, N = Math.min(pdf.numPages, 120);
      for (let i = 1; i <= N; i++) { const pg = await pdf.getPage(i), v0 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: 1240 / Math.max(v0.width, v0.height) }), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); await pg.render({ canvasContext: x, viewport: vp }).promise; img(c.toDataURL('image/jpeg', 0.74), v0.width > v0.height * 1.1); c.width = c.height = 0; }
      if (pdf.numPages > N) out.push({ land: false, h: kzCap(it) + `<p style="text-align:center;margin-top:30mm">… بقية صفحات الملف (${pdf.numPages - N}) في النسخة الرقمية${qr ? ' — امسح الباركود' : ''}</p>` + foot }); return out; }
    if (kzIsDoc(f) || kzIsXls(f)) { const h = await kzDocHtml(f, b); if (h) { const land = kzIsXls(f) && (h.slice(0, 6000).match(/<tr[\s\S]*?<\/tr>/i) || [''])[0].split('<td').length > 7;
      kzPaginate(h, land ? 1000 : 690, land ? 520 : 800).forEach(pgH => out.push({ land, h: kzCap(it) + `<div style="overflow:hidden;max-height:${land ? 145 : 228}mm">${pgH}</div>` + foot })); return out; } }
  } catch (e) { console.warn('kzPrint', e); }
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
  const K = kzCfg(), O = Object.assign({}, K.opt, ev ? { note: 0 } : {}), A = items.map(it => Object.assign(it, { FF: it.only || (ev ? kzEvFiles(it) : it.F) })).filter(it => it.FF.length);
  if (!A.length) { items.forEach(it => { delete it.only; }); return toast('لا توجد ملفات للطباعة في هذا الاختيار', true); }
  const nf = A.reduce((a, it) => a + it.FF.length, 0); toast(`⏳ أجهّز ${nf} ${pfW(nf, 'ملف')} للطباعة…`);
  const body = [], idx = []; let pg = 0, done = 0; const push = (h, land) => { body.push({ land: !!land, pages: [h] }); pg++; };
  const multi = new Set(A.map(it => it.D.k)).size > 1 || A.length > 6;
  for (const D of PF_STD) { const As = A.filter(it => it.D === D); if (!As.length) continue;
    if (O.cov && multi) { push(kzShelfCover(D, As)); idx.push({ sh: 1, t: D.ic + ' ' + D.d, p: pg }); }
    for (const it of As) { idx.push({ t: it.t, w: it.w, x: it.x.id.toUpperCase(), n: it.FF.length, p: pg + 1 });
      if (O.cov && !it.only) push(kzCover(it, it.FF, ev));
      for (const f of it.FF) { (await kzFilePages(f, it, O, ev)).forEach(z => push(z.h, z.land)); done++; if (nf > 4 && done % 4 === 0) toast(`⏳ ${done} من ${nf}…`); } } }
  let G = body;
  if (O.idx && idx.length > 1) { const per = 22, np = Math.ceil(idx.length / per), pages = []; for (let i = 0; i < np; i++) pages.push(title(i ? 'فهرس الشواهد (تابع)' : (ev ? 'ملف شواهد التقويم المدرسي' : 'فهرس الشواهد'), esc(S.s.school || '') + ' — ' + esc(PO().year || '')) + T([[H('م', { w: '6%' }), H('الشاهد'), H('المؤشر', { w: '10%' }), H('المسؤول', { w: '22%' }), H('الملفات', { w: '8%' }), H('الصفحة', { w: '9%' })], ...idx.slice(i * per, (i + 1) * per).map((r, j) => r.sh ? [{ v: '<b>' + esc(r.t) + '</b>', cs: 5, bg: '#eef2ff', al: 'right' }, L(r.p + np)] : [L(i * per + j + 1), { v: esc(r.t), al: 'right' }, L(r.x), { v: esc(r.w) }, L(r.n), L(r.p + np)])], { cls: 'dense' }));
    G = [{ land: false, pages }, ...body]; }
  A.forEach(it => { delete it.FF; delete it.only; }); pfOut(G, fname(name), op || 'pdf');
}
/* ---------- تصدير ZIP منظّم بالملفات الأصلية ---------- */
function kzCrc(u) { let t = kzCrc.t; if (!t) { t = kzCrc.t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } } let c = ~0; for (let i = 0; i < u.length; i++) c = t[(c ^ u[i]) & 255] ^ (c >>> 8); return (~c) >>> 0; }
async function kzZipBlob(E) {
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0; const d = new Date(), dt = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), dd = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  for (const e of E) { const nm = enc.encode(e.name), data = e.data instanceof Uint8Array ? e.data : new Uint8Array(await e.blob.arrayBuffer()), crc = kzCrc(data), h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(10, dt, true); h.setUint16(12, dd, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nm.length, true); parts.push(h.buffer, nm, data);
    const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(12, dt, true); c.setUint16(14, dd, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nm.length, true); c.setUint32(42, off, true); cen.push(c.buffer, nm); off += 30 + nm.length + data.length; }
  const cs = cen.reduce((a, b) => a + (b.byteLength != null ? b.byteLength : b.length), 0), end = new DataView(new ArrayBuffer(22)); end.setUint32(0, 0x06054b50, true); end.setUint16(8, E.length, true); end.setUint16(10, E.length, true); end.setUint32(12, cs, true); end.setUint32(16, off, true);
  return new Blob([...parts, ...cen, end.buffer], { type: 'application/zip' });
}
async function kzZip(items, name) {
  const A = items.filter(it => it.F.length); if (!A.length) return toast('لا توجد ملفات في هذا الاختيار', true);
  const cl = s => String(s || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '-').replace(/\s+/g, ' ').trim().slice(0, 70) || 'ملف', E = [], rows = [['المجال', 'المؤشر', 'الشاهد', 'المسؤول', 'الملف', 'تاريخ الوصول', 'مميز', 'المسار']], miss = [];
  const nf = A.reduce((a, it) => a + it.F.length, 0); let n = 0; toast(`⏳ أجمع ${nf} ${pfW(nf, 'ملف')} في ملف مضغوط…`);
  PF_STD.forEach((D, di) => A.filter(it => it.D === D).forEach(it => it.F.forEach((f, fi) => E.push({ it, f, path: `${di + 1}- ${cl(D.d)}/${cl(it.x.id.toUpperCase() + ' - ' + it.t)}/${fi + 1}- ${cl(f.name.replace(/\.[^.]+$/, ''))}${(f.name.match(/\.[^.]+$/) || [''])[0]}` }))));
  const out = []; for (const e of E) { const b = await kzBlob(e.f); n++; if (n % 6 === 0) toast(`⏳ ${n} من ${nf}…`); if (!b) { miss.push(e.f.name); continue; } out.push({ name: e.path, blob: b }); rows.push([e.it.D.d, e.it.x.id.toUpperCase() + ' ' + e.it.x.t, e.it.t, e.it.w, e.f.name, e.f.ts ? pfHij(e.f.ts) : '', e.f.star ? 'نعم' : '', e.path]); }
  const csv = '\ufeff' + rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\r\n'); out.unshift({ name: '0- فهرس الخزانة.csv', data: new TextEncoder().encode(csv) });
  const zb = await kzZipBlob(out); download(zb, fname(name) + '.zip'); toast(`🗜 نُزّل الملف المضغوط: ${out.length - 1} ${pfW(out.length - 1, 'ملف')} في مجلدات مرتبة${miss.length ? ` — تعذّر ${miss.length} (على جهاز آخر)` : ''}`, !!miss.length);
}
/* ---------- جداول قابلة للطباعة (لكل لوحة) ---------- */
function kzTblG(ttl, sub, head, rows, o) { o = o || {}; const per = o.per || (o.land ? 16 : 24), G = [], n = Math.max(1, Math.ceil(rows.length / per));
  for (let i = 0; i < n; i++) G.push({ land: !!o.land, t: ttl, pages: [(i ? `<p style="font-weight:800;margin:0 0 2mm">${esc(ttl)} (تابع)</p>` : title(ttl, sub || '')) + T([head.map(h => H(h)), ...rows.slice(i * per, (i + 1) * per)], { cls: 'dense' }) + (i === n - 1 && o.foot ? o.foot : '')] });
  return G; }
const kzC = (v, al) => ({ v: v == null ? '' : String(v), al: al || 'center' }), kzLab = v => ({ v: String(v), bg: LCOL, b: true });
function kzWhoGroups(L, mode) { const W = pfEvmWhos(L), C = pfEvmCfg(), G = [], stT = it => KZ_ST[it.st][1];
  const rows = W.map(w => { const A = pfEvmOf(L, w), ok = A.filter(it => it.st === 'ok').length, fx = A.filter(it => it.st === 'fix').length, lt = A.filter(it => it.st === 'late').length, inb = A.filter(it => it.st === 'inb').length, p = A.length ? Math.round((ok + fx) / A.length * 100) : 0; return { w, A, ok, fx, lt, inb, p }; }).filter(r => mode !== 'late' || r.A.some(it => ['late', 'fix', 'miss'].includes(it.st)));
  if (!rows.length) return [];
  G.push(...kzTblG('متابعة المكلفين بالشواهد', (S.s.school || '') + ' — ' + pfHij(Date.now()), ['م', 'المسؤول', 'مطلوب', 'وصل', 'بانتظار المراجعة', 'يحتاج تعديل', 'متأخر', 'نسبة الإنجاز'], rows.map((r, i) => [kzLab(i + 1), kzC(r.w, 'right'), kzC(r.A.length), kzC(r.ok), kzC(r.inb || '—'), kzC(r.fx || '—'), kzC(r.lt || '—'), kzC(r.p + '%')])));
  if (mode === 'each' || mode === 'late') rows.forEach(r => { const A = mode === 'late' ? r.A.filter(it => ['late', 'fix', 'miss'].includes(it.st)) : r.A;
    G.push(...kzTblG('متابعة شواهد: ' + r.w, `المطلوب ${r.A.length} · وصل ${r.ok + r.fx} · الإنجاز ${r.p}%`, ['م', 'الشاهد المطلوب', 'المؤشر', 'الحالة', 'الموعد', 'ملاحظة'], A.map((it, i) => [kzLab(i + 1), kzC(it.t, 'right'), kzC(it.x.id.toUpperCase()), kzC(stT(it)), kzC(it.due ? pfHij(it.due) : '—'), kzC(it.fixF && it.fixF.length ? it.fixF.map(f => (f.fix && f.fix.n) || 'يحتاج تعديل').join('، ') : '', 'right')]),
      { foot: `<div style="display:flex;justify-content:space-between;margin-top:8mm;font-size:11pt"><span>المسؤول: ${esc(r.w)} — التوقيع: ................</span><span>مدير المدرسة: ${esc(S.s.principal || '')}</span></div>` })); });
  return G; }
function kzListGroups(L) { return kzTblG('قائمة الشواهد المطلوبة وحالتها', (S.s.school || '') + ' — ' + pfHij(Date.now()), ['م', 'المجال', 'المؤشر', 'الشاهد', 'المسؤول', 'الملفات', 'الحالة'], L.map((it, i) => [kzLab(i + 1), kzC(it.D.d), kzC(it.x.id.toUpperCase()), kzC(it.t, 'right'), kzC(it.w), kzC(it.F.length || '—'), kzC(KZ_ST[it.st][1])]), { land: true }); }
/* ---------- 🤖 الفحص والترتيب التلقائي ---------- */
const KZ_STOP = new Set(['على', 'الى', 'إلى', 'من', 'في', 'عن', 'مع', 'او', 'أو', 'ثم', 'هذا', 'هذه', 'ذلك', 'التي', 'الذي', 'لكل', 'كل', 'بين', 'حول', 'خلال', 'وفق', 'حسب', 'عند', 'بعد', 'قبل', 'مدرس', 'مدرسي', 'طلاب', 'شاهد', 'شواهد', 'صور', 'صور', 'ملف', 'نموذج', 'عام', 'دراسي', 'jpg', 'jpeg', 'png', 'pdf', 'docx', 'img', 'image']);
function kzTok(s) { return new Set(normName(toWestern(String(s || ''))).replace(/[^\u0600-\u06FFa-z0-9 ]/gi, ' ').split(/\s+/).map(w => w.replace(/^(وال|بال|فال|كال|لل|ال)/, '').replace(/(ات|ون|ين|يه|ية|ه|ة)$/, '')).filter(w => w.length >= 3 && !/^\d+$/.test(w) && !KZ_STOP.has(w))); }
function kzFit(f, it, ft) { let s = 0; const tx = String(f.name || '') + ' ' + String(f.txt || '').slice(0, 2000); if (it.rx && it.rx.test(tx)) s += 6; const T2 = it._tk || (it._tk = kzTok(it.t + ' ' + (it.ex || ''))); ft.forEach(w => { if (T2.has(w)) s++; }); return s; }
async function kzHash(f) { if (f.hs) return f.hs; const b = await kzBlob(f); if (!b || !crypto.subtle) return ''; const d = await crypto.subtle.digest('SHA-256', await b.arrayBuffer()); f.hs = [...new Uint8Array(d)].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join(''); return f.hs; }
async function kzScan() {
  const { L } = kzData(), P = PO(), C = pfEvmCfg(), where = new Map(); L.forEach(it => it.F.forEach(f => { if (!where.has(f.id)) where.set(f.id, []); where.get(f.id).push(it); }));
  const files = [...where.keys()].map(id => P.files.find(f => f.id === id)).filter(Boolean), bySize = new Map(); files.forEach(f => { if (f.size > 0) { if (!bySize.has(f.size)) bySize.set(f.size, []); bySize.get(f.size).push(f); } });
  let hashed = 0; for (const A of bySize.values()) { if (A.length < 2) continue; for (const f of A) { if (!f.hs) { try { await kzHash(f); hashed++; } catch (e) { } } } }
  const linked = new Set(Object.values(C.link).flat()), byH = new Map(); files.forEach(f => { if (f.hs && f.size) { const k = f.hs + ':' + f.size; if (!byH.has(k)) byH.set(k, []); byH.get(k).push(f); } });
  const dup = []; byH.forEach(A => { if (A.length < 2) return; A.sort((a, b) => ((b.star ? 2 : 0) + (linked.has(b.id) ? 1 : 0)) - ((a.star ? 2 : 0) + (linked.has(a.id) ? 1 : 0)) || (a.ts || 0) - (b.ts || 0)); A.slice(1).forEach(f => dup.push({ f, keep: A[0], its: where.get(f.id) })); });
  const dId = new Set(dup.map(d => d.f.id)), mv = []; if (true) { if (hashed) save(); return { dup, mv, at: Date.now() }; }
  files.forEach(f => { if (dId.has(f.id) || f.kzMan || f.kzOk) return; const ft = kzTok(f.name + ' ' + String(f.txt || '').slice(0, 2000)); if (ft.size < 2) return; const its = where.get(f.id);
    const all = L.map(it => [it, kzFit(f, it, ft)]).sort((a, b) => b[1] - a[1]), cur = its.map(it => [it, kzFit(f, it, ft)]).sort((a, b) => b[1] - a[1]), best = all[0], c0 = cur[0];
    if (best && !its.includes(best[0]) && best[1] >= 5 && best[1] >= c0[1] + 3) mv.push({ f, from: c0[0], to: best[0], s: best[1], s0: c0[1], h: best[1] >= 8 && c0[1] <= 2 });
    else if (its.length > 1) cur.slice(1).forEach(([it, sc]) => { if (c0[1] >= sc + 4) mv.push({ f, from: it, to: null, keepIn: c0[0], s: c0[1], s0: sc, h: c0[1] >= 7 && sc <= 1 }); }); });
  if (hashed) save(); return { dup, mv, at: Date.now() };
}
function kzLog(e) { const K = kzCfg(); K.flog = [Object.assign({ at: Date.now() }, e), ...(K.flog || [])].slice(0, 150); }
function kzApplyOne(z, auto) { const C = pfEvmCfg(), K = kzCfg();
  if (z.f && z.keep) { const add = []; (z.its || []).forEach(it => { if (!(C.link[it.k] || []).includes(z.keep.id)) { C.link[it.k] = [...(C.link[it.k] || []), z.keep.id]; add.push(it.k); } if (K.unl[it.k]) K.unl[it.k] = K.unl[it.k].filter(id => id !== z.keep.id); });
    pfTrash([z.f.id], true); kzLog({ t: 'dup', fid: z.f.id, name: z.f.name, keep: z.keep.id, add, auto: !!auto }); return; }
  if (z.to) { kzMoveFile(z.f.id, z.from.k, z.to.k); kzLog({ t: 'mv', fid: z.f.id, name: z.f.name, from: z.from.k, to: z.to.k, ft: z.from.t, tt: z.to.t, auto: !!auto }); }
  else { K.unl[z.from.k] = [...new Set([...(K.unl[z.from.k] || []), z.f.id])]; if (C.link[z.from.k]) C.link[z.from.k] = C.link[z.from.k].filter(id => id !== z.f.id); kzLog({ t: 'unl', fid: z.f.id, name: z.f.name, from: z.from.k, ft: z.from.t, tt: z.keepIn ? z.keepIn.t : '', auto: !!auto }); } }
function kzUndoLog(i) { const K = kzCfg(), C = pfEvmCfg(), e = (K.flog || [])[i]; if (!e) return; const f = () => PO().files.find(z => z.id === e.fid);
  if (e.t === 'dup') { pfRestore([e.fid]); (e.add || []).forEach(k => { if (C.link[k]) C.link[k] = C.link[k].filter(id => id !== e.keep); }); }
  if (e.t === 'ok') { const g = f(); if (g) { ['kzOk', 'kzOld', 'kzPii'].forEach(k => { if (e.prev && e.prev[k]) g[k] = e.prev[k]; else delete g[k]; }); } K.flog.splice(i, 1); save(); return; }
  if (e.t === 'qap' || e.t === 'qrt') { toast('اعتماد الوارد أو إعادته لا يُتراجع عنه من هنا — افتح المجلد وأخرج الملف إن لزم', true); return; }
  if (e.t === 'mv') kzMoveFile(e.fid, e.to, e.from); if (e.t === 'unl') { if (K.unl[e.from]) K.unl[e.from] = K.unl[e.from].filter(id => id !== e.fid); }
  const g = f(); if (g) g.kzMan = 1; K.flog.splice(i, 1); save(); }
let KZA = { run: 0, sig: '', sug: null };
function kzSig() { const P = PO(), C = pfEvmCfg(); return P.files.length + ':' + P.files.reduce((a, f) => a + (f.ts || 0) % 997, 0) + ':' + Object.values(C.link).flat().length + ':' + (kzCfg().flog || []).length; }
async function kzAutoRun(manual) {
  if (KZA.run) return; const K = kzCfg(); if (!manual && K.auto === 0) return; const sg = kzSig(); if (!manual && sg === KZA.sig) return; KZA.run = 1; KZA.sig = sg;
  try { if (manual) toast('🔍 أفحص الخزانة: التطابق التام والمكان الأنسب…'); const r = await kzScan(); let nd = 0, nm = 0; const sugg = [];
    r.dup.forEach(z => { kzApplyOne(z, !manual); nd++; });
    r.mv.forEach(z => { if (z.h) { kzApplyOne(z, !manual); nm++; } else sugg.push(z); });
    KZA.sug = sugg; if (nd || nm) save(); KZA.sig = kzSig();
    if (nd || nm || manual) toast(`🤖 ${nd ? `أُزيل ${nd} ${pfW(nd, 'ملف')} مكرر تماماً (إلى السلة)` : 'لا مكرر متطابق'}${nm ? ` · نُقل ${nm} إلى مجلده الأنسب` : ''}${sugg.length ? ` · ${sugg.length} اقتراح بانتظار قرارك` : ''}`);
    if (kzCfg().dec !== 0 && !manual) setTimeout(() => kzDecide(true), 300); else if (TAB === 'port') kzRe();
  } catch (e) { console.warn('kzAuto', e); } finally { KZA.run = 0; } }
function kzAutoPanel(L) { const K = kzCfg(), lg = K.flog || [], sg = (KZA.sug || []).filter(z => PO().files.some(f => f.id === z.f.id));
  return `<details class="kzp"${KZ.pan === 'auto' || sg.length ? ' open' : ''} data-kzp="auto"><summary>🤖 الترتيب التلقائي <small>${sg.length ? sg.length + ' اقتراح · ' : ''}${lg.length ? lg.length + ' إجراء' : 'يعمل عند كل وصول'}</small></summary>
    <div class="acts wrap"><label class="eick"><input type="checkbox" data-kz="auto"${K.auto === 0 ? '' : ' checked'}> تلقائياً: إزالة المكرر المتطابق تماماً + نقل الشاهد لمجلده الأنسب</label><label class="eick"><input type="checkbox" data-kz="strict"${K.strict === 0 ? '' : ' checked'}> 🔒 الصرامة: لا يُوضع ملف إلا بتأكيدك أو بدليل قاطع (موصى به)</label><label class="eick"><input type="checkbox" data-kz="dec"${K.dec === 0 ? '' : ' checked'}> 🤖 قرّر عني تلقائياً في كل ما يصل (اعتماد السليم، إعادة المعيب، قبول التنبيهات البسيطة)</label><button type="button" class="btn sm pri" data-kz="scan">🔍 افحص الآن</button>${lg.length ? '<button type="button" class="btn sm ghost" data-kz="prlog">🖨 سجل الإجراءات</button>' : ''}</div>
    ${sg.length ? `<p class="kzh"><b>اقتراحات تحتاج قرارك (ثقة متوسطة):</b></p><div class="kzcl">${sg.slice(0, 60).map((z, i) => `<div class="kzcr kzsg"><span class="kzth">${kzThumb(z.f)}</span><div><b>${esc(String(z.f.name).slice(0, 60))}</b><small>من «${esc(z.from.t.slice(0, 60))}» ${z.to ? `← إلى «${esc(z.to.t.slice(0, 60))}»` : `— يبقى في «${esc(z.keepIn.t.slice(0, 50))}» فقط`}</small><small>مدى المطابقة: ${z.s0} ← ${z.s}</small></div><span class="kzca"><button type="button" class="btn sm" data-kz="openf" data-k="${z.from.k}" data-id="${z.f.id}">فتح</button><button type="button" class="btn sm pri" data-kz="sgOk" data-i="${i}">✓ ${z.to ? 'انقل' : 'أخرجه'}</button><button type="button" class="btn sm ghost" data-kz="sgNo" data-i="${i}">✕ اتركه</button></span></div>`).join('')}</div>${sg.length > 1 ? '<div class="acts"><button type="button" class="btn sm pri" data-kz="sgAll">✓ تطبيق كل الاقتراحات</button></div>' : ''}` : ''}
    ${lg.length ? `<p class="kzh"><b>آخر ما نُفّذ:</b> كل إجراء يمكن التراجع عنه — والمكرر يذهب إلى سلة ملف الإنجاز لا إلى الحذف النهائي.</p><div class="kzlog">${lg.slice(0, 40).map((e, i) => `<div><span>${{ dup: '🗑 مكرر متطابق', mv: '📂 نُقل', unl: '✂ أُخرج', ok: '✓ قُبل', qap: '✅ اعتُمد', qrt: '↩ أُعيد للمسؤول' }[e.t] || e.t}</span><b>${esc(String(e.name).slice(0, 50))}</b><small>${e.t === 'mv' ? `«${esc(String(e.ft).slice(0, 40))}» ← «${esc(String(e.tt).slice(0, 40))}»` : e.t === 'unl' ? `من «${esc(String(e.ft).slice(0, 40))}»` : e.t === 'dup' ? 'أُبقيت النسخة الأصلية' : esc(String(e.why || '').slice(0, 120))} · ${pfHij(e.at)}${e.auto ? ' · تلقائي' : ''}</small>${e.t === 'qap' || e.t === 'qrt' ? '' : `<button type="button" class="btn sm ghost" data-kz="ulog" data-i="${i}">↩</button>`}</div>`).join('')}</div><div class="acts"><button type="button" class="btn sm ghost" data-kz="ulogAll">↩ تراجع عن الكل</button></div>` : ''}</details>`; }
/* ---------- 🔍 قائمة التحقق: كل مقترح أمامك بملفه ومجلده المقترح — تؤكد الكل أو تعدّل ما تشاء ---------- */
function kzVerify() { const { L } = kzData(), A = (PF_EVM_AMB || []).filter(a => a.best); if (!A.length) return toast('لا مقترحات بانتظار التحقق');
  const nm = k => { const o = L.find(z => z.k === k); return o ? o.x.id.toUpperCase() + ' · ' + o.t : ''; };
  lfModal(`<h2>🔍 تحقّق من أماكن الملفات</h2><p class="lfsub">لا يُوضع أي ملف في مجلد إلا بتأكيدك أو بدليل قاطع (رفعه المسؤول لهذا الشاهد أو اعتمدته له). راجع المقترح أمام كل ملف، وغيّره من القائمة إن لزم، ثم اعتمد.</p>
    <div class="kzvl">${A.map((a, i) => `<div class="kzvr"><label class="eick"><input type="checkbox" data-vi="${i}" checked></label><span class="kzth">${kzThumb(a.f)}</span><div><b>${esc(String(a.f.name).slice(0, 80))}</b><select class="in sm" data-vs="${i}">${a.opts.map(k => `<option value="${k}"${k === a.best ? ' selected' : ''}>${esc(nm(k).slice(0, 80))}</option>`).join('')}<option value="__none">ليس شاهداً لأي مجلد</option></select></div><button type="button" class="btn sm" data-kz="pkrow" data-sel="vs" data-i="${i}" data-id="${a.f.id}" title="بحث في كل المجلدات">🔎</button><button type="button" class="btn sm" data-kz="openf" data-k="${a.best}" data-id="${a.f.id}" title="فتح الملف">👁</button></div>`).join('')}</div>
    <div class="acts"><button type="button" class="btn pri" data-kz="vfyGo">✓ اعتماد المحدد</button><button type="button" class="btn ghost" data-kz="vfyAll">☑ تحديد الكل / إلغاؤه</button></div>`, 'lfwide');
  KZA.vfy = A; }
/* ---------- 🗂 المراجعة الشاملة للملفات السابقة: محل الشك أولاً، ثم كل ملف بمجلده ومصدر مكانه ---------- */
function kzAudit() { const { L } = kzData(), D = (PF_EVM_DOUBT || []).filter(d => PO().files.includes(d.f)), H = PF_EVM_HOW || {}, nm = k => { const o = L.find(z => z.k === k); return o ? o.x.id.toUpperCase() + ' · ' + o.t : ''; };
  const how = { u: '👤 اختيارك', r: '🔒 رفعه المسؤول له', a: '🔒 اعتُمد له', l: '🔗 مربوط', m: '🤖 مطابقة' }, dId = new Set(D.map(d => d.f.id)), byD = [];
  PF_STD.forEach(Dm => { const A = L.filter(it => it.D === Dm && it.F.length); if (A.length) byD.push([Dm, A]); });
  const tot = L.reduce((a, it) => a + it.F.length, 0);
  lfModal(`<h2>🗂 مراجعة شاملة لأماكن الملفات</h2><p class="lfsub">${tot} ${pfW(tot, 'ملف')} في المجلدات. ${D.length ? `<b style="color:#b45309">${D.length} محل شك</b> — راجعها أولاً.` : '<b style="color:#15803d">لا شيء محل شك ✓</b>'} وبعدها كل ملف بمجلده ومصدر مكانه؛ وإن وجدت ملفاً في غير مكانه افتحه بـ 👁 ثم «📂 نقل».</p>
    ${D.length ? `<h3 class="kzah">⚠ محل شك (${D.length})</h3><div class="kzvl">${D.map((d, i) => `<div class="kzvr wn"><label class="eick"><input type="checkbox" data-di="${i}" checked></label><span class="kzth">${kzThumb(d.f)}</span><div><b>${esc(String(d.f.name).slice(0, 80))}</b><small>${esc(d.why)} — الحالي: ${esc(nm(d.cur).slice(0, 60))}</small><select class="in sm" data-ds="${i}">${[...new Set(d.opts)].map(k => `<option value="${k}"${k === d.best ? ' selected' : ''}>${k === d.cur ? '(الحالي) ' : ''}${esc(nm(k).slice(0, 80))}</option>`).join('')}<option value="__none">ليس شاهداً لأي مجلد</option></select></div><button type="button" class="btn sm" data-kz="pkrow" data-sel="ds" data-i="${i}" data-id="${d.f.id}" title="بحث في كل المجلدات">🔎</button><button type="button" class="btn sm" data-kz="openf" data-k="${d.cur}" data-id="${d.f.id}" title="فتح">👁</button></div>`).join('')}</div>
      <div class="acts"><button type="button" class="btn pri" data-kz="audGo">✓ اعتماد اختياراتي لمحل الشك</button></div>` : ''}
    <h3 class="kzah">📂 كل الملفات بمجلداتها</h3>${byD.map(([Dm, A]) => `<details class="kzad"><summary>${Dm.ic} ${esc(Dm.d)} <small>(${A.reduce((a, it) => a + it.F.length, 0)})</small></summary>${A.map(it => `<div class="kzaf"><b>${esc(it.x.id.toUpperCase())} · ${esc(it.t)}</b>${it.F.map(f => `<div class="kzar2${dId.has(f.id) ? ' wn' : ''}"><span>${esc(String(f.name).slice(0, 70))}</span><i>${how[H[f.id]] || ''}</i><button type="button" class="btn sm ghost" data-kz="openf" data-k="${it.k}" data-id="${f.id}">👁</button></div>`).join('')}</div>`).join('')}</details>`).join('')}
    <div class="acts"><button type="button" class="btn sm" data-kz="audOk">✓ راجعتها — كل ما ليس محل شك في مكانه الصحيح</button></div>`, 'lfwide');
  KZA.aud = D; }
/* ---------- 📂 منتقي المجلد: الأنسب حسب محتوى الملف أولاً + بحث فوري ---------- */
function kzPick(fid, cb) { const f = PO().files.find(z => z.id === fid); if (!f) return; const { L } = kzData(), R = PF_EVM_MODEL && PF_EVM_MODEL.rank ? PF_EVM_MODEL.rank(f) : [], sim = new Map(R), top = (R[0] && R[0][1]) || 1;
  const list = L.slice().sort((a, b) => (sim.get(b.k) || 0) - (sim.get(a.k) || 0)); KZA.pk = cb;
  let el = document.getElementById('kzPk'); if (!el) { el = document.createElement('div'); el.id = 'kzPk'; el.className = 'lfm kzpkm'; document.body.appendChild(el); el.addEventListener('click', e => { if (e.target === el || e.target.closest('[data-kzpkx]')) el.hidden = true; const b = e.target.closest('[data-kzpk]'); if (b) { el.hidden = true; const fn = KZA.pk; KZA.pk = null; if (fn) fn(b.dataset.kzpk); } }); }
  el.innerHTML = `<div class="lfbox lfwide"><button type="button" class="lfx" data-kzpkx aria-label="إغلاق">✕</button><h2>📂 اختر مجلد الملف</h2><p class="lfsub">${esc(String(f.name).slice(0, 90))}</p><input class="in" id="kzPkQ" type="search" placeholder="🔎 اكتب كلمة: نشاط، إخلاء، زيارات، رمز المؤشر…" autocomplete="off"><div class="kzpk" id="kzPkL"></div></div>`; el.hidden = false;
  const box = el.querySelector('#kzPkL'), draw = q => { const nq = normName(q || ''), A = (nq ? list.filter(it => normName(it.t + ' ' + it.x.t + ' ' + it.w + ' ' + it.D.d + ' ' + it.x.id).includes(nq)) : list).slice(0, nq ? 80 : 10);
    box.innerHTML = (nq ? '' : '<small class="kzpkh">⭐ الأنسب حسب اسم الملف ومحتواه — أو اكتب للبحث في كل المجلدات:</small>') + (A.map((it, i) => { const r = Math.round((sim.get(it.k) || 0) / top * 100); return `<button type="button" class="kzpki" data-kzpk="${it.k}"><b>${!nq && i < 3 && r >= 45 ? '⭐ ' : ''}${esc(it.x.id.toUpperCase())} · ${esc(it.t)}</b><small>${it.D.ic} ${esc(it.D.d)} · 👤 ${esc(it.w)}</small>${r > 0 ? `<em class="kzbar sm"><i style="width:${r}%"></i></em>` : ''}</button>`; }).join('') || '<p class="lfsub">لا نتائج — جرّب كلمة أخرى</p>'); };
  draw(''); const q = el.querySelector('#kzPkQ'); q.addEventListener('input', () => draw(q.value)); setTimeout(() => { try { q.focus({ preventScroll: true }); } catch (e) { } }, 50); }
/* ---------- 📤📥 تصدير الملفات لمراجعة Claude ثم استيراد التصنيف ---------- */
function kzExport() { const { L } = kzData(), P = PO(), H = PF_EVM_HOW || {}, where = new Map(); L.forEach(it => it.F.forEach(f => where.set(f.id, it.k)));
  const DS = new Set(portDoms().map(d => d.id)), files = P.files.filter(f => DS.has(f.dom) || where.has(f.id) || f.evk || f.kzHome);
  const J = { v: 1, kind: 'balat-evidence-review', at: new Date().toISOString(), year: P.year || '', items: L.map(it => ({ k: it.k, code: it.x.id.toUpperCase(), t: it.t, ind: it.x.t, dom: it.D.d, who: it.w, ex: it.ex || '' })),
    files: files.map(f => { const t = String(f.txt || '').replace(/\s+/g, ' ').trim(), th = (P.thumbs || {})[f.id]; return { id: f.id, name: f.name, type: f.type || '', cur: where.get(f.id) || null, how: H[f.id] || '', txt: t.slice(0, 2500), thumb: (!t || t.length < 60) && th && th[0] ? th[0] : undefined }; }) };
  download(new Blob([JSON.stringify(J)], { type: 'application/json' }), fname('مراجعة الشواهد') + '.json');
  toast(`📤 صُدّر ${J.files.length} ${pfW(J.files.length, 'ملف')} — أرسل الملف لـ Claude في المحادثة ليصنّفها، ثم استورد ملف التصنيف الذي يعيده`); }
async function kzImport(file) { let J; try { J = JSON.parse(await file.text()); } catch (e) { return toast('ملف غير صالح — يلزم ملف التصنيف (JSON)', true); }
  const M = J.map || J.assign || {}; const { L } = kzData(), P = PO(), K = kzCfg(), ok = new Set(L.map(it => it.k)), undo = []; let n = 0, z = 0, bad = 0;
  Object.entries(M).forEach(([id, v]) => { const f = P.files.find(x => x.id === id); const k = typeof v === 'object' && v ? v.k : v; if (!f) { bad++; return; } undo.push({ id, h: f.kzHome, n: f.kzNone, s: f.kzSure });
    if (k === '__none' || k === null) { f.kzNone = 1; delete f.kzHome; z++; } else if (ok.has(k)) { f.kzHome = k; f.kzSure = k; delete f.kzNone; n++; } else bad++; });
  K.impUndo = undo; save(); kzRe(); toast(`📥 طُبّق التصنيف: ${n} ${pfW(n, 'ملف')} في مجلداتها${z ? ` · ${z} ليس شاهداً` : ''}${bad ? ` · تعذّر ${bad}` : ''} — يمكن التراجع من ⚙️`); }
function kzImportUndo() { const K = kzCfg(), P = PO(); (K.impUndo || []).forEach(u => { const f = P.files.find(x => x.id === u.id); if (!f) return; ['h', 'n', 's'].forEach((a, i) => { const key = ['kzHome', 'kzNone', 'kzSure'][i]; if (u[a] == null) delete f[key]; else f[key] = u[a]; }); }); delete K.impUndo; save(); kzRe(); toast('↩ أُلغي التصنيف المستورد'); }
/* ---------- 🤖 «قرّر عني»: قرار مدروس لكل ما ينتظر — مع سجل وتراجع ---------- */
async function kzDecide(silent) {
  if (KZA.dec) return; KZA.dec = 1; const C = pfEvmCfg(), K = kzCfg(), st = { ap: 0, rt: 0, mv: 0, ok: 0, ex: 0 };
  try { if (!silent) toast('🤖 أراجع كل ما ينتظر وأتخذ القرار المناسب…');
    const IN = (typeof EVM_IN !== 'undefined' ? EVM_IN : []).slice();
    for (const q of IN) { let f = null; try { f = await pfEvmFetch(q); } catch (e) { } if (!f) continue; let R = { why: [] }; try { R = await pfEvmCheck(q, f); } catch (e) { }
      const lg = (act, why) => { C.alog = [{ at: Date.now(), w: q.w, k: q.k, s: q.s, name: q.name, act, why: why || '' }, ...(C.alog || [])].slice(0, 120); };
      if (R.bad) { await pfEvmReturn(q, R.bad + ' — يُرجى رفع بديل مناسب', true); lg('ret', R.bad); kzLog({ t: 'qrt', name: q.name, why: R.bad, auto: 1 }); st.rt++; continue; }
      if (await pfEvmApprove(q, true, f)) { lg('auto', (R.why || []).join('، ') || 'سليم'); kzLog({ t: 'qap', name: q.name, why: (R.why || []).join('، '), auto: 1 }); st.ap++; } }
    const { L } = kzData();
    (KZA.sug || []).slice().forEach(z => { if (PO().files.some(f => f.id === z.f.id)) { kzApplyOne(z, true); st.mv++; } }); KZA.sug = [];
    const L2 = kzData().L; L2.forEach(it => it.F.forEach(f => { const W = it.wn[f.id]; if (!W.length) return; const ks = W.map(w => w[0]), prev = { kzOk: f.kzOk, kzOld: f.kzOld, kzPii: f.kzPii }, why = [];
      if (false) { const ft = kzTok(f.name + ' ' + String(f.txt || '').slice(0, 2000)), cur = kzFit(f, it, ft), best = L2.map(o => [o, kzFit(f, o, ft)]).sort((a, b) => b[1] - a[1])[0];
        if (best && best[0] !== it && best[1] >= cur + 2 && best[1] >= 3) { kzMoveFile(f.id, it.k, best[0].k); f.kzMan = 0; kzLog({ t: 'mv', fid: f.id, name: f.name, from: it.k, to: best[0].k, ft: it.t, tt: best[0].t, auto: 1 }); st.mv++; return; } why.push('مكانه الحالي مقبول'); }
      if (ks.includes('pii')) { f.kzPii = 1; why.push('فيه بيانات شخصية: يبقى في الخزانة ويُستبعد من ملف المقيّم'); st.ex++; }
      if (ks.includes('old')) { f.kzOld = 1; why.push('من عام سابق: يبقى ويُستبعد من ملف المقيّم'); st.ex++; }
      if (ks.includes('dup')) why.push('تشابه في الاسم والحجم فقط والمحتوى مختلف — يُبقى');
      if (ks.includes('nod')) why.push('صورة بلا وصف — مقبولة');
      if (ks.includes('low')) { why.push('دقة منخفضة — مقبولة ولا تُميَّز'); if (f.star) f.star = 0; }
      f.kzOk = 1; kzLog({ t: 'ok', fid: f.id, name: f.name, why: why.join(' · '), prev, auto: 1 }); st.ok++; }));
    save(); KZA.sig = kzSig();
    const tot = st.ap + st.rt + st.mv + st.ok; if (!silent || tot) toast(tot ? `🤖 قُرّر ${tot}: ${[st.ap ? `اعتُمد ${st.ap}` : '', st.rt ? `أُعيد ${st.rt} معيب` : '', st.mv ? `نُقل ${st.mv} لمجلده الأنسب` : '', st.ok ? `قُبل ${st.ok}` : '', st.ex ? `${st.ex} استُبعد من ملف المقيّم فقط` : ''].filter(Boolean).join(' · ')} — التفاصيل في سجل الترتيب ⚙️` : '✓ لا شيء ينتظر قراراً');
    if (KZV && KZV.rv) kzVRefresh(); else if (TAB === 'port') kzRe();
  } catch (e) { console.warn('kzDecide', e); toast('تعذّر إكمال بعض القرارات — أعد المحاولة', true); } finally { KZA.dec = 0; } }
/* ---------- الأحداث ---------- */
function kzRemindText(w, L) {
  const base = pfEvmRemind(w).split('\n'), fx = pfEvmOf(L, w).filter(it => it.fixF && it.fixF.length);
  if (!fx.length) return base.join('\n'); const sig = base.splice(base.length - 2, 2);
  return [...base, '', '↩️ شواهد وصلت وتحتاج تعديلاً:', ...fx.flatMap(it => it.fixF.map(f => `▫️ ${it.t}${f.fix && f.fix.n ? ' — ' + f.fix.n : ''}`)), ...sig].join('\n');
}
function kzRe() { if (TAB !== 'port') return; const y = scrollY; render(); scrollTo(0, y); }
function kzMoveFile(fid, from, to) { const K = kzCfg(), C = pfEvmCfg(); K.unl[from] = [...new Set([...(K.unl[from] || []), fid])]; if (C.link[from]) C.link[from] = C.link[from].filter(id => id !== fid); C.link[to] = [...new Set([...(C.link[to] || []), fid])]; if (K.unl[to]) K.unl[to] = K.unl[to].filter(id => id !== fid); const f = PO().files.find(z => z.id === fid); if (f) { delete f.kzOk; f.kzMan = 1; } save(); }
const kzOutOp = () => { const s = document.querySelector('[data-kz="out"]'); return s ? s.value : (kzCfg().opt.out || 'pdf'); };
const kzVR = () => { KZV.z = 1; KZV.crop = 0; KZV.ret = 0; kzVDraw(); };
document.addEventListener('click', async e => {
  const b = e.target.closest && e.target.closest('[data-kz]'); if (!b) return; const a = b.dataset.kz; if (b.tagName === 'INPUT' || b.tagName === 'SELECT') return;
  const P = PO(), f = b.dataset.id ? P.files.find(z => z.id === b.dataset.id) : null, inV = !!b.closest('#kzV');
  if (inV && KZV) { if (b.tagName !== 'LABEL') e.preventDefault();
    if (a === 'vx') return kzClose(); if (a === 'vp') { KZV.i--; return kzVR(); } if (a === 'vn') { KZV.i++; return kzVR(); } if (a === 'vg') { KZV.i = +b.dataset.i; return kzVR(); }
    if (a === 'rvSgOk' || a === 'rvSgNo') { const e2 = KZV.E[KZV.i]; if (!e2 || !e2.sg) return; const ix = (KZA.sug || []).indexOf(e2.sg); if (a === 'rvSgOk') { kzApplyOne(e2.sg, false); toast(e2.sg.to ? '📂 نُقل' : '✂ أُخرج'); } else { const g = PO().files.find(x => x.id === e2.f); if (g) g.kzMan = 1; } if (ix >= 0) KZA.sug.splice(ix, 1); save(); return kzVRefresh(); }
    if (a === 'rvOk' && f) { f.kzOk = 1; save(); return kzVRefresh(); }
    if (a === 'amb' && f) { f.kzHome = b.dataset.to; delete f.kzNone; save(); toast('✓ حُفظ — سيبقى في هذا المجلد'); return kzVRefresh(); }
    if (a === 'ambNo' && f) { f.kzNone = 1; delete f.kzHome; save(); return kzVRefresh(); }
    if (a === 'zm') { KZV.z = Math.min(4, Math.max(1, (KZV.z || 1) + (+b.dataset.d) * 0.5)); return kzVDraw(); }
    if (a === 'rot' && f) { f.rot = ((f.rot || 0) + 90) % 360; if (f.crop) { delete f.crop; toast('أُلغي القص السابق مع التدوير'); } save(); return kzVDraw(); }
    if (a === 'crop') { KZV.crop = KZV.crop ? 0 : 1; KZV.z = 1; return kzVDraw(); }
    if (a === 'imgX' && f) { delete f.rot; delete f.crop; save(); return kzVDraw(); }
    if (a === 'star' && f) { f.star = f.star ? 0 : 1; save(); try { PF_INTEL_K = ''; } catch (x) { } kzVDraw(); return toast(f.star ? '⭐ مُيّز للمقيّم' : 'أُلغي التمييز'); }
    if (a === 'mvq') { const e2 = KZV.E[KZV.i], fid = e2 && e2.f; if (!fid) return; const fx = PO().files.find(z => z.id === fid); return kzPick(fid, to => { if (!fx) return; if (e2.amb) { fx.kzHome = to; delete fx.kzNone; save(); toast('✓ حُفظ مكانه'); } else { kzMoveFile(fid, KZV.k, to); fx.kzHome = to; save(); const it = kzData().L.find(z => z.k === to); toast(`📂 نُقل إلى «${it ? it.t.slice(0, 50) : ''}»`); } kzVRefresh(); }); }
    if (a === 'fixq') { const x = document.querySelector('#kzV .kzfxb[data-b="fix"]'); if (x) { x.hidden = !x.hidden; if (!x.hidden) x.querySelector('textarea').focus(); } return; }
    if (a === 'fixs' && f) { const n = (document.getElementById('kzFxT') || {}).value || ''; f.fix = { n: n.trim(), at: Date.now() }; save(); kzVDraw(); return toast('↩ سُجّل أنه يحتاج تعديلاً — يظهر في رسالة تذكير المسؤول'); }
    if (a === 'fixx' && f) { delete f.fix; save(); kzVDraw(); return toast('✓ أُزيلت ملاحظة التعديل'); }
    if (a === 'mvGo' && f) { const to = (document.getElementById('kzMvS') || {}).value; if (!to) return; kzMoveFile(f.id, KZV.k, to); f.kzHome = to; save(); const it = kzData().L.find(z => z.k === to); toast(`📂 نُقل إلى «${it ? it.t.slice(0, 50) : ''}»`); return kzVRefresh(); }
    if (a === 'ford' && f) { const it = kzData().L.find(z => z.k === KZV.k), ids = it.F.map(z => z.id), i = ids.indexOf(f.id), j = i + (+b.dataset.d); if (j < 0 || j >= ids.length) return; [ids[i], ids[j]] = [ids[j], ids[i]]; kzCfg().ford[it.k] = ids; save(); KZV.E = kzEntries(kzData().L.find(z => z.k === KZV.k)); KZV.i = Math.max(0, KZV.E.findIndex(x => x.f === f.id)); return kzVDraw(); }
    if (a === 'qAp') { const q = EVM_IN.find(z => z.q === b.dataset.q); if (!q) return; b.disabled = true; const ok = await pfEvmApprove(q, true, KZV && KZV.qb[q.q] ? KZV.qb[q.q] : undefined); if (ok) { const C = pfEvmCfg(); C.alog = [{ at: Date.now(), w: q.w, k: q.k, s: q.s, name: q.name, act: 'auto', why: 'اعتمدته من الخزانة' }, ...(C.alog || [])].slice(0, 120); save(); toast('✅ اعتُمد ودخل المجلد'); } else toast('تعذّر الاعتماد — تحقق من الاتصال', true); return kzVRefresh(); }
    if (a === 'qRt') { KZV.ret = KZV.ret ? 0 : 1; kzVDraw(); setTimeout(() => { const t = document.getElementById('kzRtT'); if (t) t.focus(); }, 30); return; }
    if (a === 'qRtGo') { const q = EVM_IN.find(z => z.q === b.dataset.q), n = ((document.getElementById('kzRtT') || {}).value || '').trim(); if (!n) return toast('اكتب سبب الإعادة', true); if (!q) return; b.disabled = true; await pfEvmReturn(q, n, true); if (KZV) KZV.ret = 0; toast('↩️ أُعيد للمسؤول بملاحظتك'); return kzVRefresh(); }
  }
  if (a === 'orig' && f) { const bl = await kzBlob(f); if (!bl) return toast('أصل الملف على جهاز آخر ولم يُنشر بعد', true); const u = URL.createObjectURL(new Blob([bl], { type: 'application/pdf' })); const w = window.open(u, '_blank'); if (!w) download(bl, f.name); setTimeout(() => URL.revokeObjectURL(u), 600000); return; }
  if (a === 'dl' && f) { const bl = await kzBlob(f); if (!bl) return toast('أصل الملف على جهاز آخر ولم يُنشر بعد', true); return download(bl, f.name); }
  if (a === 'prf' && f) { const it = kzData().L.find(z => z.F.some(g => g.id === f.id)); if (!it) return; it.only = [f]; return kzBuild([it], false, 'شاهد - ' + String(f.name).replace(/\.[^.]+$/, '').slice(0, 40), 'pv'); }
  if (a === 'unl' && f) { if (!(await confirmBox(`إخراج «${String(f.name).slice(0, 50)}» من هذا المجلد؟ يبقى الملف في ملف الإنجاز، ولا يُحسب لهذا الشاهد.`))) return; const K = kzCfg(), k = b.dataset.k, C = pfEvmCfg(); K.unl[k] = [...new Set([...(K.unl[k] || []), f.id])]; if (C.link[k]) C.link[k] = C.link[k].filter(id => id !== f.id); f.kzMan = 1; save(); if (KZV) kzVRefresh(); else kzRe(); return toast('✕ أُخرج من المجلد'); }
  if (TAB !== 'port' || inV) return;
  const { L } = kzData(), K = kzCfg(), C = pfEvmCfg();
  if (a === 'open') return kzOpen(b.dataset.k); if (a === 'openf') { if (b.closest('#lfM')) { const it = kzData().L.find(z => z.k === b.dataset.k), f2 = PO().files.find(z => z.id === b.dataset.id); if (f2 && it && !it.F.includes(f2)) { kzBlob(f2).then(bl => { if (bl) { const u = URL.createObjectURL(bl); window.open(u, '_blank') || download(bl, f2.name); } }); return; } } return kzOpen(b.dataset.k, b.dataset.id); }
  if (a === 'flt') { KZ.f = KZ.f === b.dataset.f && b.dataset.f !== 'all' ? 'all' : b.dataset.f; return kzRe(); }
  if (a === 'seen') { K.seen = Date.now(); if (KZ.f === 'nw') KZ.f = 'all'; save(); return kzRe(); }
  if (a === 'ev') { KZ.ev = KZ.ev ? 0 : 1; KZ.ed = 0; KZ.f = 'all'; return kzRe(); }
  if (a === 'ed') { KZ.ed = KZ.ed ? 0 : 1; KZ.addI = ''; return kzRe(); }
  if (a === 'selx') { KZ.sel.clear(); return kzRe(); }
  if (a === 'selg' || a === 'prg' || a === 'zipg') { e.preventDefault(); const g = kzGroups(L.filter(it => (!KZ.ev || it.F.length) && kzPass(it))).find(z => z.k === b.dataset.g); if (!g) return;
    if (a === 'selg') { const all = g.A.every(it => KZ.sel.has(it.k)); g.A.forEach(it => all ? KZ.sel.delete(it.k) : KZ.sel.add(it.k)); return kzRe(); }
    if (a === 'zipg') return kzZip(g.A, 'خزانة - ' + g.t.replace(/^\S+\s/, ''));
    return kzBuild(g.A, KZ.ev, (KZ.ev ? 'ملف المقيّم - ' : 'شواهد - ') + g.t.replace(/^\S+\s/, ''), kzOutOp()); }
  if (a === 'pr') { const it = L.find(z => z.k === b.dataset.k); return it && kzBuild([it], KZ.ev, 'شاهد - ' + it.t.slice(0, 50), kzOutOp()); }
  if (a === 'prsel') return kzBuild(L.filter(it => KZ.sel.has(it.k)), KZ.ev, KZ.ev ? 'ملف المقيّم - المحدد' : 'الشواهد المحددة', kzOutOp());
  if (a === 'prall') return kzBuild(L.filter(it => kzPass(it)), KZ.ev, KZ.ev ? 'ملف شواهد المقيّم' : 'خزانة الشواهد كاملة', kzOutOp());
  if (a === 'prev') return kzBuild(L, true, 'ملف شواهد المقيّم', kzOutOp());
  if (a === 'zip') return kzZip(KZ.sel.size ? L.filter(it => KZ.sel.has(it.k)) : L, KZ.sel.size ? 'خزانة الشواهد - المحدد' : 'خزانة الشواهد');
  if (a === 'wa' || a === 'cp') { const t = kzRemindText(b.dataset.w, L); if (a === 'cp') { try { await navigator.clipboard.writeText(t); toast('📋 نُسخت رسالة التذكير'); } catch (x) { toast('تعذّر النسخ', true); } return; } window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank'); return; }
  if (a === 'who') { KZ.v = 'who'; KZ.f = 'all'; KZ.pan = ''; render(); setTimeout(() => { const q = document.getElementById('kzQ'); if (q) { q.value = b.dataset.w; kzQ(q.value); q.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, 60); return; }
  if (a === 'okf' && f) { f.kzOk = 1; save(); KZ.pan = 'chk'; return kzRe(); }
  if (a === 'tab') { KZ.tab = b.dataset.t; return kzRe(); }
  if (a === 'set') { KZ.set = KZ.set ? 0 : 1; return kzRe(); }
  if (a === 'adv') { const d = document.getElementById('kzAdv'); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
  if (a === 'review') return kzReview();
  if (a === 'verify') return kzVerify();
  if (a === 'exp') return kzExport();
  if (a === 'impx') return kzImportUndo();
  if (a === 'pkrow') { const sel = document.querySelector(`#lfM [data-${b.dataset.sel}="${b.dataset.i}"]`); return kzPick(b.dataset.id, to => { if (!sel) return; if (![...sel.options].some(o => o.value === to)) { const it = kzData().L.find(z => z.k === to), o = document.createElement('option'); o.value = to; o.textContent = it ? it.x.id.toUpperCase() + ' · ' + it.t : to; sel.insertBefore(o, sel.firstChild); } sel.value = to; const cb = document.querySelector(`#lfM [data-${b.dataset.sel === 'vs' ? 'vi' : 'di'}="${b.dataset.i}"]`); if (cb) cb.checked = true; }); }
  if (a === 'audit') return kzAudit();
  if (a === 'audGo') { const D = KZA.aud || []; let n = 0; document.querySelectorAll('#lfM [data-di]').forEach(x => { if (!x.checked) return; const i = +x.dataset.di, d = D[i], v = (document.querySelector(`#lfM [data-ds="${i}"]`) || {}).value; if (!d || !v) return; if (v === '__none') { d.f.kzNone = 1; delete d.f.kzHome; } else { d.f.kzHome = v; d.f.kzSure = v; delete d.f.kzNone; } n++; }); save(); toast(`✓ حُسم مكان ${n} ${pfW(n, 'ملف')}`); return kzAudit(); }
  if (a === 'audOk') { const { L: LL } = kzData(), H = PF_EVM_HOW || {}, dI = new Set((PF_EVM_DOUBT || []).map(d => d.f.id)); let n = 0; LL.forEach(it => it.F.forEach(f => { if (!dI.has(f.id) && H[f.id] !== 'u') { f.kzSure = it.k; n++; } })); save(); lfModalX(); kzRe(); return toast(`✓ ثُبّت مكان ${n} ${pfW(n, 'ملف')} كما راجعته`); }
  if (a === 'vfyAll') { const cb = [...document.querySelectorAll('#lfM [data-vi]')], all = cb.every(x => x.checked); cb.forEach(x => x.checked = !all); return; }
  if (a === 'vfyGo') { const A = KZA.vfy || []; let n = 0, z = 0; document.querySelectorAll('#lfM [data-vi]').forEach(x => { if (!x.checked) return; const i = +x.dataset.vi, a2 = A[i], v = (document.querySelector(`#lfM [data-vs="${i}"]`) || {}).value; if (!a2 || !v) return; if (v === '__none') { a2.f.kzNone = 1; delete a2.f.kzHome; z++; } else { a2.f.kzHome = v; delete a2.f.kzNone; n++; } }); save(); lfModalX(); kzRe(); return toast(`✓ وُضع ${n} ${pfW(n, 'ملف')} في مجلده${z ? ` · ${z} ليس شاهداً` : ''}`); }
  if (a === 'decide') { KZ.pan = 'auto'; return kzDecide(false); }
  if (a === 'remAll') return kzRemAll();
  if (a === 'reset') { KZ.f = 'all'; KZ.v = 'dom'; KZ.ev = 0; const q = document.getElementById('kzQ'); if (q) q.value = ''; return kzRe(); }
  if (a === 'prw') { const G = kzWhoGroups(L, b.dataset.m); if (!G.length) return toast(b.dataset.m === 'late' ? '✓ لا متأخرين ولا نواقص' : 'لا بيانات', !!0); return pfOut(G, fname('متابعة المكلفين'), kzOutOp()); }
  if (a === 'prlist') return pfOut(kzListGroups(L.filter(it => kzPass(it))), fname('قائمة الشواهد وحالتها'), kzOutOp());
  if (a === 'prchk') { const rows = []; L.forEach(it => it.F.forEach(f2 => { const w = it.wn[f2.id]; if (w.length) rows.push([kzLab(rows.length + 1), kzC(f2.name, 'right'), kzC(it.t, 'right'), kzC(w.map(x => x[1]).join('، '), 'right')]); })); return pfOut(kzTblG('تقرير فحص خزانة الشواهد', pfHij(Date.now()), ['م', 'الملف', 'المجلد', 'الملاحظة'], rows), fname('تقرير فحص الخزانة'), kzOutOp()); }
  if (a === 'pryr') { const now = kzSnap(L), A = K.arc.slice(-3); return pfOut(kzTblG('مقارنة الشواهد بين الأعوام', PO().year || '', ['المجال', 'الآن', ...A.map(x => x.y || pfHij(x.at))], PF_STD.filter(D => now.dom[D.k]).map(D => [kzC(D.d, 'right'), kzC(`${now.dom[D.k].ok}/${now.dom[D.k].tot} (${now.dom[D.k].n} ملف)`), ...A.map(x => kzC(x.dom[D.k] ? `${x.dom[D.k].ok}/${x.dom[D.k].tot} (${x.dom[D.k].n})` : '—'))])), fname('مقارنة الأعوام'), kzOutOp()); }
  if (a === 'prlog') { const lg = K.flog || []; return pfOut(kzTblG('سجل الترتيب التلقائي للخزانة', pfHij(Date.now()), ['م', 'الإجراء', 'الملف', 'التفاصيل', 'التاريخ'], lg.map((e, i) => [kzLab(i + 1), kzC(e.t === 'dup' ? 'إزالة مكرر' : e.t === 'mv' ? 'نقل' : 'إخراج'), kzC(e.name, 'right'), kzC(e.t === 'mv' ? `${e.ft} ← ${e.tt}` : e.ft || '', 'right'), kzC(pfHij(e.at))])), fname('سجل الترتيب التلقائي'), kzOutOp()); }
  if (a === 'scan') { KZ.pan = 'auto'; return kzAutoRun(true); }
  if (a === 'sgOk' || a === 'sgNo') { const z = (KZA.sug || [])[+b.dataset.i]; if (!z) return; if (a === 'sgOk') { kzApplyOne(z, false); toast(z.to ? '📂 نُقل' : '✂ أُخرج'); } else { const g = PO().files.find(x => x.id === z.f.id); if (g) g.kzMan = 1; } KZA.sug.splice(+b.dataset.i, 1); save(); KZ.pan = 'auto'; return kzRe(); }
  if (a === 'sgAll') { const n = (KZA.sug || []).length; (KZA.sug || []).forEach(z => kzApplyOne(z, false)); KZA.sug = []; save(); KZ.pan = 'auto'; kzRe(); return toast(`✓ طُبّقت ${n} اقتراحات`); }
  if (a === 'ulog') { kzUndoLog(+b.dataset.i); KZ.pan = 'auto'; kzRe(); return toast('↩ تم التراجع'); }
  if (a === 'ulogAll') { if (!(await confirmBox('التراجع عن كل إجراءات الترتيب التلقائي المسجلة؟ تعود المكررات من السلة والملفات إلى مجلداتها السابقة.'))) return; const n = (K.flog || []).length; for (let i = n - 1; i >= 0; i--) kzUndoLog(i); KZ.pan = 'auto'; kzRe(); return toast(`↩ تم التراجع عن ${n} إجراء`); }
  if (a === 'mv') { const view = kzGroups(L.filter(it => kzPass(it))), g = view.find(z => z.A.some(it => it.k === b.dataset.k)); if (!g) return; let A = g.A; const it0 = A.find(it => it.k === b.dataset.k); if (g.D) A = A.filter(it => it.x === it0.x);
    const i = A.indexOf(it0), j = i + (+b.dataset.d); if (j < 0 || j >= A.length) return; const oi = it0.o, oj = A[j].o; K.ord[it0.k] = oj; K.ord[A[j].k] = oi === oj ? oi + (+b.dataset.d) : oi; save(); return kzRe(); }
  if (a === 'hide') { C.off[b.dataset.k] = 1; save(); kzRe(); return toast('🙈 أُخفي المجلد — تجده في «مجلدات مخفية» لإرجاعه'); }
  if (a === 'unhide') { delete C.off[b.dataset.k]; save(); return kzRe(); }
  if (a === 'addI') { KZ.addI = KZ.addI === b.dataset.x ? '' : b.dataset.x; kzRe(); setTimeout(() => { const t = document.getElementById('kzAddT'); if (t) t.focus(); }, 40); return; }
  if (a === 'addX') { KZ.addI = ''; return kzRe(); }
  if (a === 'addGo') { const t = ((document.getElementById('kzAddT') || {}).value || '').trim(), w = (document.getElementById('kzAddW') || {}).value || 'مدير المدرسة'; if (!t) return toast('اكتب اسم المجلد', true); C.add.push({ k: 'u' + Date.now().toString(36), id: b.dataset.x, w, t }); KZ.addI = ''; save(); kzRe(); return toast('＋ أُضيف المجلد'); }
  if (a === 'shAdd') { K.sh.push({ id: 's' + Date.now().toString(36), t: 'رف جديد', ic: '📁', c: KZ_SHC[K.sh.length % KZ_SHC.length] }); save(); return kzRe(); }
  if (a === 'shDel') { const h = K.sh[+b.dataset.i]; if (!h || !(await confirmBox(`حذف الرف «${h.t}»؟ تبقى مجلداته كما هي في الخزانة.`))) return; K.sh.splice(+b.dataset.i, 1); Object.keys(K.shOf).forEach(k => { if (K.shOf[k] === h.id) delete K.shOf[k]; }); save(); return kzRe(); }
  if (a === 'snap') { K.arc.push(kzSnap(L)); save(); KZ.pan = 'yr'; kzRe(); return toast('📦 حُفظت لقطة الخزانة'); }
  if (a === 'newy') { if (!(await confirmBox('بدء عام جديد؟ تُحفظ لقطة العام الحالي، وتبقى المجلدات والمسؤولون والروابط، وتبدأ الخزانة فارغة لشواهد العام الجديد. لا يُحذف أي ملف، ويمكنك التراجع.'))) return;
    K.arc.push(kzSnap(L)); K.undoY = { y0: K.y0 || 0, done: C.done || {}, sub: C.sub || {} }; K.y0 = Date.now(); C.done = {}; C.sub = {}; save(); KZ.pan = 'yr'; kzRe(); return toast('🆕 بدأ عام جديد — الخزانة جاهزة لشواهده'); }
  if (a === 'undoy') { if (!K.undoY) return; K.y0 = K.undoY.y0 || 0; C.done = K.undoY.done; C.sub = K.undoY.sub; delete K.undoY; save(); KZ.pan = 'yr'; kzRe(); return toast('↩ أُلغي بدء العام الجديد'); }
});
function kzQ(v) { const q = normName(v || ''); document.querySelectorAll('.kz .kzf').forEach(el => { el.hidden = !!q && !el.dataset.s.includes(q); }); document.querySelectorAll('.kz .kzi, .kz .kzs').forEach(el => { el.hidden = !!q && !el.querySelector('.kzf:not([hidden])'); }); }
document.addEventListener('input', e => { if (e.target && e.target.id === 'kzQ') kzQ(e.target.value); });
document.addEventListener('change', async e => { const el = e.target; if (!el.dataset || !el.dataset.kz) return; const a = el.dataset.kz, K = kzCfg(), C = pfEvmCfg();
  if (a === 'up') { const fl = [...(el.files || [])]; if (!fl.length) return; const k = el.dataset.k; toast(`⏳ أضيف ${fl.length} ${pfW(fl.length, 'ملف')}…`); try { const n = await pfEvmAddLinked(fl, k, { kzMine: 1 }); toast(n ? `➕ أُضيف ${n} ${pfW(n, 'ملف')} إلى المجلد` : 'لم يُضف شيء — قد يكون الملف مكرراً', !n); } catch (x) { toast('تعذّرت الإضافة', true); } el.value = ''; if (KZV && KZV.k === k) kzVRefresh(); else kzRe(); return; }
  if (a === 'imp') { const f2 = el.files && el.files[0]; el.value = ''; if (f2) kzImport(f2); return; }
  if (TAB !== 'port') return;
  if (a === 'sel') { el.checked ? KZ.sel.add(el.dataset.k) : KZ.sel.delete(el.dataset.k); return kzRe(); }
  if (a === 'view') { KZ.v = el.value; return kzRe(); }
  if (a === 'opt') { K.opt[el.dataset.o] = el.checked ? 1 : 0; save(); return; }
  if (a === 'out') { K.opt.out = el.value; save(); return; }
  if (a === 'strict') { K.strict = el.checked ? 1 : 0; save(); kzRe(); return toast(el.checked ? '🔒 الصرامة مفعّلة: المطابقة وحدها لا تضع ملفاً' : 'المطابقة القوية تضع الملفات تلقائياً'); }
  if (a === 'dec') { K.dec = el.checked ? 1 : 0; save(); toast(el.checked ? '🤖 سأقرر تلقائياً في كل ما يصل' : 'القرار لك في كل ما يصل'); if (el.checked) kzDecide(false); return; }
  if (a === 'auto') { K.auto = el.checked ? 1 : 0; save(); toast(el.checked ? '🤖 الترتيب التلقائي مفعّل' : 'أُوقف الترتيب التلقائي'); if (el.checked) kzAutoRun(true); return; }
  if (a === 'tt') { const v = el.value.trim(), k = el.dataset.k, ad = C.add.find(z => z.k === k); if (!v) return toast('لا يمكن ترك الاسم فارغاً', true); if (ad) ad.t = v; else { const i = +k.slice(1); if (v === (PF_EVM[i] || [])[2]) delete C.tt[k]; else C.tt[k] = v; } save(); return toast('✓ حُفظ الاسم'); }
  if (a === 'shOf') { if (el.value) K.shOf[el.dataset.k] = el.value; else delete K.shOf[el.dataset.k]; save(); return toast('✓ حُفظ الرف'); }
  if (a === 'shT' || a === 'shIc') { const h = K.sh[+el.dataset.i]; if (!h) return; if (a === 'shT') h.t = el.value.trim() || h.t; else h.ic = el.value.trim().slice(0, 4) || h.ic; save(); return; } });
document.addEventListener('toggle', e => { const d = e.target; if (d && d.dataset && d.dataset.kzp) KZ.pan = d.open ? d.dataset.kzp : (KZ.pan === d.dataset.kzp ? '' : KZ.pan); }, true);
document.addEventListener('keydown', e => { if (!KZV || (e.target.closest && e.target.closest('textarea,input,select'))) return; if (e.key === 'Escape') kzClose(); else if (e.key === 'ArrowLeft' && KZV.i < KZV.E.length - 1) { KZV.i++; kzVR(); } else if (e.key === 'ArrowRight' && KZV.i > 0) { KZV.i--; kzVR(); } });
{ let x0 = null, y0 = 0, d0 = 0, z0 = 1; const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  document.addEventListener('touchstart', e => { if (!KZV || KZV.crop || !e.target.closest('#kzVM')) return; if (e.touches.length === 2) { d0 = dist(e.touches); z0 = KZV.z || 1; x0 = null; } else if ((KZV.z || 1) === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
  document.addEventListener('touchmove', e => { if (!KZV || !d0 || e.touches.length !== 2) return; const z = Math.min(4, Math.max(1, z0 * dist(e.touches) / d0)), w = document.querySelector('#kzVM .kzimw, #kzVM .kzpdf'); if (w) { w.style.maxWidth = 'none'; w.style.width = (z * 100) + '%'; } KZV.zLive = z; }, { passive: true });
  document.addEventListener('touchend', e => { if (!KZV) return; if (d0 && e.touches.length < 2) { d0 = 0; if (KZV.zLive) { KZV.z = Math.max(1, Math.round(KZV.zLive * 2) / 2); KZV.zLive = 0; } return; } if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) { if (dx > 0 && KZV.i < KZV.E.length - 1) { KZV.i++; kzVR(); } else if (dx < 0 && KZV.i > 0) { KZV.i--; kzVR(); } } }, { passive: true });
  document.addEventListener('dblclick', e => { if (!KZV || KZV.crop || !e.target.closest('#kzVM .kzimg')) return; KZV.z = (KZV.z || 1) > 1 ? 1 : 2; kzVDraw(); }); }
/* الربط: أول بطاقة في مرحلة «الشواهد»، مع شارة الجديد */
{ const st = PF_STG.find(z => z.k === 'ev'); if (st && !st.cards.includes('kz')) st.cards.unshift('kz'); }
if (typeof portCards12 === 'function') { const _c19 = portCards12; portCards12 = function (st, map, card) { _c19.apply(this, arguments); if (st === 'ev' && kzOn()) { const { L } = kzData(), inb = L.filter(it => it.st === 'inb').length, fr = L.reduce((a, it) => a + it.fresh, 0); map.kz = card('kz', '🗄 خزانة الشواهد' + (inb ? ` <small class="pnv-n" style="background:#2563eb" title="بانتظار مراجعتك">${inb}</small>` : '') + (fr ? ` <small class="pnv-n" style="background:#16a34a" title="جديد منذ زيارتك">🆕 ${fr}</small>` : ''), portKzCard(), 'لك وحدك: شريط يخبرك بالخطوة التالية، وخزانة مرتبة، ومخرجات جاهزة بلمسة');
    const S0 = PF_STG.find(z => z.k === 'ev'), rest = S0 ? S0.cards.filter(k => k !== 'kz' && map[k]) : [];
    if (rest.length) { const html = rest.map(k => map[k]).join(''); rest.forEach(k => { map[k] = ''; }); map.kz += `<details class="kzadvw" id="kzAdv"><summary>🧰 الأقسام المتقدّمة <small>(${rest.length}: الملفات، المصفوفة والروابط والمواعيد، المعايير، التقارير…) — للإعداد مرة في العام</small></summary>${html}</details>`; } } }; }
if (typeof portGoCard === 'function') { const _pg19 = portGoCard; portGoCard = function (k) { const r = _pg19.apply(this, arguments); setTimeout(() => { const el = document.querySelector(`[data-pf="${k}"]`), d = el && el.closest('#kzAdv'); if (d && !d.open) { d.open = true; el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, 90); return r; }; }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-kzm]'); if (!b) return; try { localStorage.setItem('pf-stage', 'ev'); } catch (x) { } go('port'); const { L } = kzData(); if (L.some(it => it.inb) || (KZA.sug || []).length || L.some(it => it.nw)) setTimeout(() => kzReview(), 200); else setTimeout(() => { try { portGoCard('kz'); } catch (x) { } }, 150); });
/* ترحيل لمرة واحدة: إلغاء كل نقل/إخراج آلي سابق — فالبيت الآن يُحسم بقواعد صارمة لا بالتشابه اللفظي */
function kzMig2() { try { const K = kzCfg(), C = pfEvmCfg(); if (K.mig2) return; const P = PO(); let n = 0;
  (K.flog || []).forEach(e => { if (!e.auto || !(e.t === 'mv' || e.t === 'unl')) return; if (K.unl[e.from]) K.unl[e.from] = K.unl[e.from].filter(id => id !== e.fid); if (e.to && C.link[e.to]) C.link[e.to] = C.link[e.to].filter(id => id !== e.fid); const f = P.files.find(z => z.id === e.fid); if (f) { delete f.kzMan; if (f.evk === e.to) f.evk = e.from; } n++; });
  K.flog = (K.flog || []).filter(e => !(e.auto && (e.t === 'mv' || e.t === 'unl'))); P.files.forEach(f => { if (f.kzMan && !f.kzHome) delete f.kzMan; }); K.mig2 = 1; KZA.sug = []; if (n) { save(); setTimeout(() => toast(`🔧 أُعيد ${n} ${pfW(n, 'ملف')} إلى مجلده الأصلي بعد تصحيح قواعد التصنيف`), 600); } } catch (e) { console.warn('kzMig2', e); } }
/* أول زيارة: تُسجَّل نقطة البداية لتنبيه «الجديد» */
if (typeof render === 'function') { const _r19 = render; render = function () { const r = _r19.apply(this, arguments); try { if (TAB === 'port' && kzOn()) { kzMig2(); const K = kzCfg(); if (!K.seen) K.seen = Date.now(); if (K.auto !== 0 && document.querySelector('.kz')) { clearTimeout(KZA.t); KZA.t = setTimeout(() => kzAutoRun(false), 1500); } } } catch (e) { } return r; }; }
