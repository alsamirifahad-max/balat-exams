/* ===================== 🏆 ملف الإنجاز — الحزمة الخامسة: إدارة الشواهد بصرياً =====================
   ١ معرض شواهد لكل مجال (يُفتح بلمس عدد الشواهد): صور مصغّرة، تصفية بالبرنامج، تحديد متعدد، حذف ونقل وفتح
   ٢ سلة المحذوفات: الحذف آمن دائماً — يُسترجع الشاهد بلمسة خلال ٣٠ يوماً، ثم يُحذف نهائياً تلقائياً
   ٣ الأمر الصوتي: «احذف آخر شاهد» */
const PF_KEEP = 30 * 864e5;
let PF_G = null; /* { dom, prog: 'all'|number|'gen', sel:Set, trash:bool } */

/* ---------- السلة ---------- */
function pfTrash(ids, quiet) {
  const P = PO(); P.trash = P.trash || []; const moved = []; ids.forEach(id => { const i = P.files.findIndex(f => f.id === id); if (i < 0) return; const f = P.files.splice(i, 1)[0]; f.del = Date.now(); P.trash.unshift(f); moved.push(f); });
  if (!moved.length) return; save(); render(); pfGalDraw(); pfPublish();
  if (!quiet) pfToastU(moved.length === 1 ? `🗑 نُقل «${moved[0].name.replace(/\.[^.]+$/, '').slice(0, 30)}» إلى السلة` : `🗑 نُقل ${moved.length} شواهد إلى السلة`, () => pfRestore(moved.map(f => f.id)));
}
function pfRestore(ids) {
  const P = PO(); let n = 0; ids.forEach(id => { const i = (P.trash || []).findIndex(f => f.id === id); if (i < 0) return; const f = P.trash.splice(i, 1)[0]; delete f.del; if (f.dom !== 'gen' && !P.doms.some(d => d.id === f.dom)) { f.dom = 'gen'; f.prog = -1; } else { const d = P.doms.find(x => x.id === f.dom); if (d && f.prog >= d.pr.length) f.prog = -1; } P.files.push(f); n++; });
  if (n) { save(); render(); pfGalDraw(); pfPublish(); toast(`↩️ استُرجع ${n === 1 ? 'الشاهد' : n + ' شواهد'} إلى مكانه`); }
}
function pfPurge(ids) {
  const P = PO(), c = pfCode(); ids.forEach(id => { const i = (P.trash || []).findIndex(f => f.id === id); if (i < 0) return; const f = P.trash.splice(i, 1)[0]; pfDel(f.id); pfDel('hi2:' + f.id); pfDel('hi3:' + f.id); if (P.thumbs) delete P.thumbs[f.id]; P.learn = (P.learn || []).filter(L => L.fid !== f.id); if (c && f.up) fetch('/api/sync?pfdel=' + f.id, { method: 'PUT', headers: { 'x-code': c } }).catch(() => { }); });
  save();
}
function pfPurgeOld() { const P = PO(), old = (P.trash || []).filter(f => Date.now() - (f.del || 0) > PF_KEEP).map(f => f.id); if (old.length) pfPurge(old); }

/* ---------- المعرض ---------- */
function pfGalOpen(dom, prog, trash) { PF_G = { dom: dom || 'all', prog: prog == null ? 'all' : prog, sel: new Set(), trash: !!trash }; let ov = document.getElementById('pfGal'); if (!ov) { ov = document.createElement('div'); ov.id = 'pfGal'; document.body.appendChild(ov); } ov.hidden = false; pfGalDraw(); }
function pfGalList() {
  const P = PO(), G = PF_G; if (G.trash) return (P.trash || []);
  return P.files.filter(f => (G.dom === 'all' || f.dom === G.dom) && (G.prog === 'all' || (G.prog === 'gen' ? f.prog < 0 : f.prog === +G.prog)));
}
function pfGalDraw() {
  const ov = document.getElementById('pfGal'); if (!ov || ov.hidden || !PF_G) return; const P = PO(), G = PF_G, d = P.doms.find(x => x.id === G.dom), TH = P.thumbs || {}, L = pfGalList(), c = d ? d.c : G.trash ? '#64748b' : '#0f766e';
  G.sel.forEach(id => { if (!L.some(f => f.id === id)) G.sel.delete(id); });
  const base = G.trash ? [] : P.files.filter(f => G.dom === 'all' || f.dom === G.dom);
  const chips = G.trash ? '' : `<div class="pfg-ch">${[['all', 'الكل', base.length], ...(d ? d.pr.map((p, pi) => [pi, p.t, base.filter(f => f.prog === pi).length]).filter(x => x[1] && x[2]) : []), ...(d && base.some(f => f.prog < 0) ? [['gen', 'عام', base.filter(f => f.prog < 0).length]] : [])].map(([v, t, n]) => `<button type="button" class="pfg-c${String(G.prog) === String(v) ? ' on' : ''}" data-g="flt" data-v="${v}">${esc(t)} <b>${n}</b></button>`).join('')}</div>`;
  const plc = f => { const dd = P.doms.find(x => x.id === f.dom); return dd ? (f.prog >= 0 && dd.pr[f.prog] ? dd.pr[f.prog].t : dd.t + ' — عام') : 'بلا مجال'; };
  const days = f => Math.max(0, Math.ceil((PF_KEEP - (Date.now() - (f.del || 0))) / 864e5));
  const n = G.sel.size, opts = `<option value="">↪️ نقل إلى…</option>${P.doms.map(x => `<optgroup label="${esc(x.ic + ' ' + x.t)}"><option value="${x.id}|-1">${esc(x.t)} — عام</option>${x.pr.map((p, pi) => p.t ? `<option value="${x.id}|${pi}">${esc(p.t)}</option>` : '').join('')}</optgroup>`).join('')}`;
  ov.innerHTML = `<div class="pfg-box" style="--gc:${c}"><div class="pfg-hd"><div><b>${G.trash ? '🗑 سلة المحذوفات' : (d ? d.ic + ' شواهد ' + esc(d.t) : '🖼️ كل الشواهد')}</b><small>${G.trash ? 'تُسترجع بلمسة · تُحذف نهائياً تلقائياً بعد ٣٠ يوماً' : 'المس الشاهد لتحديده — ثم احذف أو انقل بلمسة'}</small></div>${!G.trash && (P.trash || []).length ? `<button type="button" class="pfg-tb" data-g="trash">🗑 السلة <b>${P.trash.length}</b></button>` : ''}<button type="button" class="pfr-x" data-g="x" title="إغلاق">✕</button></div>${chips}
    ${L.length ? `<div class="pfg-g">${L.map(f => { const t = (TH[f.id] || [])[0], on = G.sel.has(f.id); return `<button type="button" class="pfg-it${on ? ' on' : ''}" data-g="tog" data-id="${f.id}"><span class="pfg-th"${t ? ` style="background-image:url(${t})"` : ''}>${t ? '' : PF_IC(f.type || f.name)}</span><i class="pfg-ck">${on ? '✓' : ''}</i><span class="pfg-nm">${f.star ? '⭐ ' : ''}${esc(String(f.name).replace(/\.[^.]+$/, ''))}</span><small>${G.trash ? `⏳ ${days(f)} يوماً` : esc(plc(f))}</small></button>`; }).join('')}</div>` : `<div class="pfg-empty">${G.trash ? 'السلة فارغة ✓' : 'لا شواهد هنا بعد'}</div>`}
    <div class="pfg-bar${n ? ' on' : ''}">${n ? `<span class="pfg-n">${n} محدد</span>` : `<span class="pfg-n mut">لم يُحدَّد شيء</span>`}<button type="button" class="btn sm ghost" data-g="all">${n === L.length && L.length ? 'إلغاء التحديد' : 'تحديد الكل'}</button>
      ${G.trash ? `<button type="button" class="btn sm pri" data-g="rest" ${n ? '' : 'disabled'}>↩️ استرجاع</button><button type="button" class="btn sm danger" data-g="purge" ${n ? '' : 'disabled'}>✕ حذف نهائي</button>`
        : `${n === 1 ? '<button type="button" class="btn sm" data-g="open">👁 فتح</button>' : ''}${n ? `<button type="button" class="btn sm" data-g="star">${[...G.sel].every(id => (P.files.find(f => f.id === id) || {}).star) ? '☆ إلغاء التمييز' : '⭐ تمييز'}</button>` : ''}<button type="button" class="btn sm pri" data-g="mvs" ${n ? '' : 'disabled'}>🎯 نقل${n > 1 ? ' (' + n + ')' : ''}</button><button type="button" class="btn sm danger" data-g="del" ${n ? '' : 'disabled'}>🗑 حذف${n ? ' (' + n + ')' : ''}</button>`}</div></div>`;
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#pfGal [data-g]'); if (!b || b.tagName === 'SELECT') return; const G = PF_G, P = PO(), r = b.dataset.g; if (!G) return;
  if (r === 'x') { document.getElementById('pfGal').hidden = true; return; }
  if (r === 'tog') { const id = b.dataset.id; G.sel.has(id) ? G.sel.delete(id) : G.sel.add(id); }
  if (r === 'flt') { G.prog = b.dataset.v === 'all' || b.dataset.v === 'gen' ? b.dataset.v : +b.dataset.v; G.sel.clear(); }
  if (r === 'all') { const L = pfGalList(); if (G.sel.size === L.length) G.sel.clear(); else L.forEach(f => G.sel.add(f.id)); }
  if (r === 'trash') { PF_G = { dom: 'all', prog: 'all', sel: new Set(), trash: true }; }
  if (r === 'open') pfOpen([...G.sel][0]);
  if (r === 'star') { const L = [...G.sel].map(id => P.files.find(f => f.id === id)).filter(Boolean), on = !L.every(f => f.star); L.forEach(f => { f.star = on ? 1 : 0; }); save(); toast(on ? '⭐ مُيّزت — تظهر في «ملخص المشرف»' : 'أُلغي التمييز'); }
  if (r === 'del') { pfTrash([...G.sel]); G.sel.clear(); }
  if (r === 'rest') { pfRestore([...G.sel]); G.sel.clear(); }
  if (r === 'purge') { const n = G.sel.size; if (!confirm(`حذف ${n === 1 ? 'الشاهد' : n + ' شواهد'} نهائياً؟ لا يمكن التراجع بعد ذلك.`)) return; pfPurge([...G.sel]); G.sel.clear(); toast('✕ حُذف نهائياً'); }
  pfGalDraw(); });
document.addEventListener('change', e => { const el = e.target.closest && e.target.closest('#pfGal [data-g="mv"]'); if (!el || !el.value || !PF_G) return; const P = PO(), [dm, pr] = el.value.split('|'), ids = [...PF_G.sel];
  ids.forEach(id => { const f = P.files.find(x => x.id === id); if (f) { f.dom = dm; f.prog = +pr; f.auto = 0; f.conf = 3; pfLearn(f); } }); const d = P.doms.find(x => x.id === dm); if (d && !d.pub) d.pub = pid();
  PF_G.sel.clear(); save(); render(); pfPublish(); pfGalDraw(); toast(`↪️ نُقل ${ids.length === 1 ? 'الشاهد' : ids.length + ' شواهد'} إلى «${d ? (+pr >= 0 && d.pr[+pr] ? d.pr[+pr].t : d.t) : ''}»`); });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pa="galOpen"],[data-pa="trashOpen"]'); if (!b || TAB !== 'port') return; e.preventDefault(); if (b.dataset.pa === 'trashOpen') pfGalOpen('all', 'all', true); else pfGalOpen(b.dataset.dom || 'all', b.dataset.prog == null ? 'all' : +b.dataset.prog); });
