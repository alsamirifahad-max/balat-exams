/* =====================================================================
   التعديل المباشر من المعاينة: اضغط أي رقم أو اسم أو نص في النموذج وعدّله في مكانه.
   يُحفظ التعديل لكل نموذج، ويظهر في المعاينة والطباعة وPDF وWord وExcel.
   مفتاح التعديل مربوط بالنص الأصلي وموضعه؛ فإن تغيّرت البيانات الأصلية يسقط التعديل ولا يُطبَّق خطأً.
   ===================================================================== */
const OVR = () => { S.s.ovr = S.s.ovr || {}; return S.s.ovr; };
let OV_ON = (() => { try { return localStorage.getItem(BASE_KEY + '-ovOn') !== '0'; } catch (e) { return true; } })();
const ovN = t => String(t || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
function ovHash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
function ovOrig(el) { if (el.dataset && el.dataset.o != null) return el.dataset.o; if (!el.querySelector('[data-o]')) return ovN(el.textContent); const c = el.cloneNode(true); c.querySelectorAll('[data-o]').forEach(x => { x.textContent = x.dataset.o; }); return ovN(c.textContent); }
function ovSig(root) { const t = root.querySelector('.dt'), tb = root.querySelector('table'); return ovHash((t ? ovOrig(t) : '') + '¦' + (tb ? ovOrig(tb).slice(0, 400) : '')); }
const OV_SKIP = 'table,img,svg,input,select,textarea,button,canvas,.fidm';
/* كل عنصر قابل للتعديل في الصفحة مع مفتاحه الثابت */
function ovTargets(root) {
  const out = [], sig = ovSig(root);
  [...root.querySelectorAll('table')].forEach((tb, ti) => {
    const rows = [...tb.rows]; if (!rows.length) return; const pos = tr => { let p = 0; return [...tr.cells].map(c => { const x = p; p += +c.colSpan || 1; return x; }); };
    const h0 = rows[0], hp = pos(h0), hdr = {}; [...h0.cells].forEach((c, i) => { hdr[hp[i]] = ovOrig(c).slice(0, 40); });
    rows.forEach((tr, ri) => { const ps = pos(tr), cells = [...tr.cells], rk = cells[0] ? ovOrig(cells[0]).slice(0, 60) : '';
      cells.forEach((c, ci) => { if (c.closest('table') !== tb || c.querySelector(OV_SKIP)) return; const o = ovOrig(c); if (!o && ri === 0) return;
        out.push([c, `${sig}|t${ti}|${ci === 0 || !rk ? 'r' + ri : rk}|${hdr[ps[ci]] != null && ri ? hdr[ps[ci]] : 'c' + ps[ci]}|${o}`]); }); });
  });
  const seen = {}; root.querySelectorAll('p,li,h1,h2,h3,h4').forEach(el => { if (el.closest('table') || el.querySelector(OV_SKIP)) return; const o = ovOrig(el); if (!o || /^[\s.]*$/.test(o)) return; const k = el.tagName + '|' + o; seen[k] = (seen[k] || 0) + 1; out.push([el, `${sig}|p|${k}|${seen[k]}`]); });
  return out;
}
function ovApply(html, O) {
  const tp = document.createElement('template'); tp.innerHTML = html; let n = 0;
  ovTargets(tp.content).forEach(([el, k]) => { const v = O[k]; if (!v) return; el.dataset.o = ovOrig(el); el.innerHTML = v.h; el.classList.add('ovr'); n++; });
  return n ? tp.innerHTML : html;
}
/* كل صفحة من buildForm تحمل علامة النموذج، والتعديلات تُطبَّق في المرحلة التي تمر بها كل المخرجات */
{ const _bf = buildForm; buildForm = function (f, o) { const P = _bf(f, o); if (!f || !Array.isArray(P)) return P; const m = `<i class="fidm" data-fid="${esc(f.id)}" hidden></i>`; return P.map(p => typeof p === 'string' && p && !p.startsWith('<!--raw-->') && !p.includes('class="fidm"') ? p + m : p); }; }
{ const _bh = benHtml; benHtml = function (h) { const r = _bh(h), m = /class="fidm" data-fid="([^"]+)"/.exec(r); if (!m) return r; const O = (S.s.ovr || {})[m[1]]; return O && Object.keys(O).length ? ovApply(r, O) : r; }; }
/* تنظيف ما يُكتب: نص وتنسيق بسيط فقط */
function ovClean(el) {
  const ok = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'BR', 'SPAN', 'SMALL', 'SUP', 'SUB']);
  const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 1) { walk(c); if (!ok.has(c.tagName)) { c.replaceWith(...c.childNodes); return; } [...c.attributes].forEach(a => { if (!(c.tagName === 'SPAN' && a.name === 'style')) c.removeAttribute(a.name); }); if (c.tagName === 'SPAN' && /url\(|expression/i.test(c.getAttribute('style') || '')) c.removeAttribute('style'); } else if (c.nodeType !== 3) c.remove(); });
  const x = el.cloneNode(true); walk(x); return x.innerHTML.replace(/(<br>\s*)+$/, '').trim();
}
let OV_ED = null;
function ovPageOf(el) { const pb = el.closest('.pbody'); if (!pb) return null; const m = pb.querySelector('.fidm'); return m ? { pb, fid: m.dataset.fid } : null; }
function ovKeyOf(el, pb) { const hit = ovTargets(pb).find(x => x[0] === el); return hit ? hit[1] : null; }
function ovStart(el) {
  if (OV_ED) ovCommit(); const pg = ovPageOf(el); if (!pg) return; const key = ovKeyOf(el, pg.pb); if (!key) return;
  OV_ED = { el, key, fid: pg.fid, html0: el.innerHTML, orig: ovOrig(el) };
  el.setAttribute('contenteditable', 'true'); el.classList.add('oved'); el.focus();
  try { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } catch (e) { }
}
function ovCommit(cancel) {
  const E = OV_ED; if (!E) return; OV_ED = null; const el = E.el; el.removeAttribute('contenteditable'); el.classList.remove('oved');
  if (cancel) { el.innerHTML = E.html0; return; }
  const h = ovClean(el), t = ovN(el.textContent), O = OVR(); O[E.fid] = O[E.fid] || {};
  if (t === E.orig) { delete O[E.fid][E.key]; el.classList.remove('ovr'); if (el.dataset.o != null) { delete el.dataset.o; } }
  else { O[E.fid][E.key] = { h, at: Date.now() }; el.dataset.o = E.orig; el.classList.add('ovr'); }
  if (!Object.keys(O[E.fid]).length) delete O[E.fid];
  if (h !== E.html0) { save(); ovBars(); toast(t === E.orig ? 'أُعيد النص الأصلي' : 'حُفظ التعديل ✓ — يظهر في الطباعة وPDF وWord وExcel'); }
}
const OV_ZONES = '#pvBody, #preview';
document.addEventListener('click', e => {
  if (!OV_ON || OV_ED && OV_ED.el.contains(e.target)) return;
  const el = e.target.closest && e.target.closest('td,th,p,li,h1,h2,h3,h4'); if (!el || !el.closest(OV_ZONES)) { if (OV_ED) ovCommit(); return; }
  if (el.closest('.raw,[data-pe],a,button,select,input') || el.querySelector(OV_SKIP)) return;
  e.preventDefault(); ovStart(el);
}, true);
document.addEventListener('keydown', e => { if (!OV_ED) return; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); ovCommit(true); } else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ovCommit(); } else if (e.key === 'Tab') { e.preventDefault(); const pg = ovPageOf(OV_ED.el), L = pg ? ovTargets(pg.pb).map(x => x[0]) : [], i = L.indexOf(OV_ED.el); ovCommit(); const nx = L[i + (e.shiftKey ? -1 : 1)]; if (nx) ovStart(nx); } }, true);
document.addEventListener('focusout', e => { if (OV_ED && e.target === OV_ED.el) setTimeout(() => { if (OV_ED && document.activeElement !== OV_ED.el) ovCommit(); }, 0); });
document.addEventListener('paste', e => { if (!OV_ED || !OV_ED.el.contains(e.target)) return; e.preventDefault(); const t = (e.clipboardData || window.clipboardData).getData('text/plain'); document.execCommand('insertText', false, t); });
/* شريط التحكم فوق المعاينة */
function ovFids(zone) { return [...new Set([...document.querySelectorAll(zone + ' .fidm')].map(x => x.dataset.fid))]; }
function ovBar(zone, anchor) {
  const host = document.querySelector(anchor); if (!host) return; let bar = host.parentNode.querySelector(':scope > .ovbar[data-z="' + zone + '"]');
  const fids = ovFids(zone); if (!fids.length) { if (bar) bar.remove(); return; }
  const n = fids.reduce((a, f) => a + Object.keys((S.s.ovr || {})[f] || {}).length, 0);
  if (!bar) { bar = document.createElement('div'); bar.className = 'ovbar'; bar.dataset.z = zone; host.parentNode.insertBefore(bar, host); }
  bar.innerHTML = `<button type="button" class="ovt${OV_ON ? ' on' : ''}" data-ov="tog" aria-pressed="${OV_ON}">✏️ ${OV_ON ? 'التعديل بالضغط مفعّل' : 'التعديل بالضغط متوقف'}</button><span class="ovh">${OV_ON ? 'اضغط أي رقم أو اسم لتعديله · Enter حفظ · Esc إلغاء' : 'فعّله لتعديل الأرقام والأسماء من المعاينة'}</span>${n ? `<button type="button" class="ovr0" data-ov="reset" data-fids="${esc(fids.join(','))}">↺ إلغاء تعديلاتي (${n})</button>` : ''}`;
  document.body.classList.toggle('ov-on', OV_ON);
}
function ovBars() { ovBar('#pvBody', '#pvBody'); ovBar('#preview', '#preview'); }
document.addEventListener('click', async e => {
  const b = e.target.closest && e.target.closest('[data-ov]'); if (!b) return;
  if (b.dataset.ov === 'tog') { OV_ON = !OV_ON; try { localStorage.setItem(BASE_KEY + '-ovOn', OV_ON ? '1' : '0'); } catch (x) { } if (OV_ED) ovCommit(); return ovBars(); }
  if (b.dataset.ov === 'reset') { if (!(await confirmBox('إلغاء كل تعديلاتك اليدوية على هذا النموذج والعودة للبيانات الأصلية؟'))) return; b.dataset.fids.split(',').forEach(f => { delete OVR()[f]; }); save();
    if (PV && !$('#pvModal').hidden) { const y = $('#pvBody').scrollTop; openPreview(PV.orig, PV.name); $('#pvBody').scrollTop = y; } else if (typeof renderPreview === 'function' && $('#preview')) renderPreview(); ovBars(); toast('أُعيدت البيانات الأصلية ✓'); }
});
{ const _op = openPreview; openPreview = function () { if (OV_ED) ovCommit(); const r = _op.apply(this, arguments); ovBars(); return r; }; }
{ const _rp = renderPreview; renderPreview = function () { if (OV_ED) ovCommit(); const r = _rp.apply(this, arguments); ovBars(); return r; }; }
{ const _cp = closePreview; closePreview = function () { if (OV_ED) ovCommit(); return _cp.apply(this, arguments); }; }
