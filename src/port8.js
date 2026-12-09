/* ===================== 🏆 ملف الإنجاز — الحزمة الثامنة: صفحات القصة والأثر =====================
   ١ قصة العام (أين كنا ← ماذا صنعنا ← أين وصلنا)   ٢ قبل وبعد   ٣ صوت المستفيدين
   ٤ خريطة الأثر (الأهداف ← البرامج ← الشواهد)   ٥ ملخص المشرف (أهم الأرقام وأقوى الشواهد) */

const PF_VK = { 'طالب': ['🎓', '#0ea5e9'], 'معلم': ['📘', '#7c3aed'], 'ولي أمر': ['🏡', '#16a34a'], 'مشرف': ['🧭', '#ea580c'], 'إداري': ['🏛️', '#0f766e'], 'شريك': ['🤝', '#db2777'] };
const pfNum = v => Number(v || 0).toLocaleString('en');

/* ---------- ١) قصة العام ---------- */
function portStoryData() {
  const P = PO(), A = portAdvice(), D = portDoms(), C = portCounts(), I = portImpact(), st = P.story || {}; let rd = 0; try { rd = portReady().pct; } catch (e) { }
  const top = D.slice().sort((a, b) => portPrN(b) - portPrN(a))[0], H = P.hist.filter(h => h.y).sort((a, b) => a.y - b.y)[0];
  const a = [], b = [], c = [];
  if (A.T) a.push(['chart', `تحصيلي علمي ${A.T.v[0]}`, `عام ${A.T.ys[0]}هـ`]); if (A.Q) a.push(['chart', `قدرات علمي ${A.Q.v[0]}`, `عام ${A.Q.ys[0]}هـ`]);
  if (H) a.push(['users', `${pfNum(G.reduce((s, g) => s + (+H[g] || 0), 0))} طالباً`, `عام ${H.y}هـ`]); if (!a.length) a.push(['school', `${pfNum(portSum(C.c))} طالباً و${pfNum(C.t)} معلماً`, 'نقطة الانطلاق']);
  b.push(['star', `${pfNum(D.reduce((s, d) => s + portPrN(d), 0))} برنامجاً`, `في ${D.length} مجالات للتميز`]); const ex = D.reduce((s, d) => s + portProgN(d), 0); if (ex) b.push(['check', `${pfNum(ex)} تنفيذاً`, 'للبرامج خلال العام']);
  const ev = D.reduce((s, d) => s + portFN(d), 0); if (ev) b.push(['clip', `${pfNum(ev)} شاهداً`, 'موثّقاً بالباركود']); if (I.tot) b.push(['heart', `${pfNum(I.tot)} مستفيداً`, 'من البرامج']); else if (top) b.push(['target', top.t, `أكثر المجالات برامج (${portPrN(top)})`]);
  if (A.T) c.push(['trend', `تحصيلي ${A.T.last}`, A.T.dAll ? `${A.T.dAll > 0 ? '▲ +' : '▼ '}${A.T.dAll} منذ ${A.T.ys[0]}هـ` : `${A.T.ys[A.T.ys.length - 1]}هـ`]);
  if (A.Q) c.push(['trend', `قدرات ${A.Q.last}`, A.Q.natP != null ? `أعلى من ${A.Q.natP}% من مدارس المملكة` : `${A.Q.ys[A.Q.ys.length - 1]}هـ`]);
  if (A.T && A.T.natP != null) c.push(['award', `أعلى من ${A.T.natP}%`, 'من مدارس المملكة في التحصيلي']); c.push(['target', `جاهزية ${rd}%`, 'للزيارة الإشرافية']);
  return { a: a.slice(0, 3), b: b.slice(0, 4), c: c.slice(0, 3), ta: st.a || '', tb: st.b || '', tc: st.c || '' };
}
function portStorySlide() {
  const P = PO(), S0 = portStoryData(), T = portTheme(), TH = PF_THEMES.find(x => x.k === T.th), ac = T.th === 'moe' ? '#f59e0b' : TH.c[2];
  const ch = (n, t, sub, L, txt, k, c) => `<div class="pst-c" style="--c:${c}"><div class="pst-n"><b>${n}</b></div><h3>${t}</h3><small>${sub}</small>${txt ? `<p data-pe="story.${k}">${esc(txt)}</p>` : ''}<ul>${L.map(([ic, v, s]) => `<li><span>${ICO(ic === 'trend' ? 'chart' : ic, 18, c, 2.2)}</span><div><b>${esc(v)}</b><small>${esc(s)}</small></div></li>`).join('')}</ul></div>`;
  return `<h2 class="ps-h">رحلتنا في عام ${esc(P.year)}</h2><div class="pst"><svg class="pst-p" viewBox="0 0 300 40" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 20 C40 2 70 38 100 20 S160 2 200 20 S260 38 300 20" fill="none" stroke="${ac}" stroke-width="1.6" stroke-dasharray="4 3" opacity=".7"/></svg>
    ${ch(1, 'أين كنا', 'نقطة الانطلاق', S0.a, S0.ta, 'a', '#64748b')}${ch(2, 'ماذا صنعنا', 'العمل والإنجاز', S0.b, S0.tb, 'b', TH.c[0])}${ch(3, 'أين وصلنا', 'الأثر والنتائج', S0.c, S0.tc, 'c', ac)}</div>`;
}
function portStoryCard() { const P = PO(), st = P.story || {};
  return `<p class="hint">تُبنى القصة تلقائياً من أرقامك (النواتج، البرامج، الشواهد، المستفيدون، الجاهزية). أضف إن شئت جملة لكل فصل تحكي القصة بلسانك:</p>
    <label>١ أين كنا <input class="in" data-pk="story.a" value="${esc(st.a || '')}" placeholder="مثال: بدأنا العام بتحديات في نتائج القدرات وانتظام الحضور"></label>
    <label>٢ ماذا صنعنا <input class="in" data-pk="story.b" value="${esc(st.b || '')}" placeholder="مثال: أطلقنا خطة متكاملة للتعلم النشط ومجتمعات التعلم"></label>
    <label>٣ أين وصلنا <input class="in" data-pk="story.c" value="${esc(st.c || '')}" placeholder="مثال: تحسّن التحصيلي وارتفعت المشاركة في الأنشطة"></label>`; }

/* ---------- ٢) قبل وبعد ---------- */
function pfImgList() { const P = PO(); return P.files.filter(f => pfIsImgRec(f) || /pdf/i.test((f.type || '') + f.name)); }
function pfAnyImg(id) { const TH = PO().thumbs || {}; return PF_MED[id] || (PF_HI[id] || [])[0] || (TH[id] || [])[0] || ''; }
function portBASlides() {
  const P = PO(); return (P.ba || []).filter(x => x.b && x.a).map((x, i) => { const ib = pfAnyImg(x.b), ia = pfAnyImg(x.a), d = P.doms.find(z => z.id === x.dom);
    return `<h2 class="ps-h" data-pe="ba.${i}.t">${esc(x.t || 'قبل وبعد')}</h2><div class="pba" style="--c:${d ? d.c : '#0f766e'}"><figure class="pba-f b"><div class="pba-i" style="background-image:url(${ib})"></div><figcaption>قبل</figcaption></figure>
      <div class="pba-m"><span><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></span></div><figure class="pba-f a"><div class="pba-i" style="background-image:url(${ia})"></div><figcaption>بعد</figcaption></figure></div>${x.n ? `<p class="pba-n" data-pe="ba.${i}.n">✨ ${esc(x.n)}</p>` : ''}`; });
}
function portBACard() {
  const P = PO(), L = P.ba || [], im = pfImgList(), TH = P.thumbs || {}, sel = (i, k) => `<select class="in sm" data-pk="ba.${i}.${k}"><option value="">اختر صورة من الشواهد…</option>${im.map(f => `<option value="${f.id}"${L[i][k] === f.id ? ' selected' : ''}>${esc(f.name.replace(/\.[^.]+$/, '').slice(0, 44))}</option>`).join('')}</select>`;
  return `${L.map((x, i) => `<div class="pf-ba"><div class="pf-bah"><input class="in" data-pk="ba.${i}.t" value="${esc(x.t || '')}" placeholder="العنوان: مثال — تحسين المكتبة المدرسية"><button type="button" class="pmv" data-pa="baDel" data-i="${i}">✕</button></div>
    <div class="pf-bag"><div><small>قبل</small><div class="pf-bat"${x.b && pfAnyImg(x.b) ? ` style="background-image:url(${pfAnyImg(x.b)})"` : ''}></div>${sel(i, 'b')}</div><div><small>بعد</small><div class="pf-bat"${x.a && pfAnyImg(x.a) ? ` style="background-image:url(${pfAnyImg(x.a)})"` : ''}></div>${sel(i, 'a')}</div></div>
    <input class="in" data-pk="ba.${i}.n" value="${esc(x.n || '')}" placeholder="ما الذي تغيّر؟ (اختياري)"></div>`).join('')}
    <button type="button" class="btn pri" data-pa="baAdd">＋ مقارنة قبل/بعد</button>${im.length ? '' : '<p class="hint">ارفع صور «قبل» و«بعد» أولاً ضمن الشواهد، ثم اخترها هنا.</p>'}`;
}

/* ---------- ٣) صوت المستفيدين ---------- */
function portVoiceSlides() {
  const L = (PO().voices || []).map((v, i) => ({ v, i })).filter(o => (o.v.q || '').trim()), out = [];
  for (let k = 0; k < L.length; k += 6) { const part = L.slice(k, k + 6), cols = part.length <= 2 ? part.length : part.length === 4 ? 2 : 3;
    out.push(`<h2 class="ps-h">صوت المستفيدين${k ? ' <small>(تابع)</small>' : ''}</h2><div class="pvo" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${part.map(({ v, i }) => { const K = PF_VK[v.k] || PF_VK['طالب'];
      return `<div class="pvo-c" style="--c:${K[1]}"><span class="pvo-q">❝</span><p data-pe="voices.${i}.q">${esc(v.q)}</p><div class="pvo-w"><span>${K[0]}</span><div><b data-pe="voices.${i}.n">${esc(v.n || v.k || '')}</b><small>${esc(v.k || '')}</small></div></div></div>`; }).join('')}</div>`); }
  return out;
}
function portVoicesCard() { const L = PO().voices || [];
  return `${L.map((v, i) => `<div class="pf-vo"><textarea class="in" rows="2" data-pk="voices.${i}.q" placeholder="الاقتباس: مثال — «برنامج نادي القدرات غيّر طريقتي في المذاكرة»">${esc(v.q || '')}</textarea><div class="pf-g2"><input class="in" data-pk="voices.${i}.n" value="${esc(v.n || '')}" placeholder="الاسم أو الوصف (مثال: طالب بالصف الثالث)"><select class="in sm" data-pk="voices.${i}.k">${Object.keys(PF_VK).map(k => `<option${(v.k || 'طالب') === k ? ' selected' : ''}>${k}</option>`).join('')}</select></div><button type="button" class="pmv" data-pa="voDel" data-i="${i}">✕ حذف</button></div>`).join('')}
    <button type="button" class="btn pri" data-pa="voAdd">＋ اقتباس</button><p class="hint">اقتباسات قصيرة صادقة من طلاب ومعلمين وأولياء أمور ومشرفين — تُظهر الأثر بلسان أصحابه. يُفضّل استئذان صاحب الاقتباس أو الاكتفاء بوصفه دون اسمه.</p>`; }

/* ---------- ٤) خريطة الأثر ---------- */
function portGmapLinks() {
  const P = PO(), D = portDoms(), G2 = P.goals.map((g, i) => ({ g, i })).filter(o => (o.g.t || '').trim()).slice(0, 8), PR = [];
  D.forEach(d => d.pr.forEach((p, pi) => { if ((p.t || '').trim()) PR.push({ k: d.id + '|' + pi, d, p, pi, toks: pfToks(p.t + ' ' + d.t + ' ' + (PF_DKW[d.id] || '')) }); }));
  return G2.map(({ g, i }) => { const man = P.gmap && P.gmap[i]; if (man) return { g, i, L: man.map(k => PR.find(x => x.k === k)).filter(Boolean) };
    const T = pfToks(g.t + ' ' + (g.d || '')), sc = PR.map(x => ({ x, s: pfScore(T, x.p.t + ' ' + x.d.t + ' ' + (PF_DKW[x.d.id] || '')) + (P.files.some(f => f.dom === x.d.id && f.prog === x.pi) ? .5 : 0) })).filter(o => o.s >= 1.5).sort((a, b) => b.s - a.s);
    return { g, i, L: sc.slice(0, 3).map(o => o.x) }; });
}
function portGmapSlide() {
  const P = PO(), LK = portGmapLinks().filter(o => o.L.length); if (!LK.length) return '';
  const progs = []; LK.forEach(o => o.L.forEach(x => { if (!progs.some(y => y.k === x.k)) progs.push(x); })); const PRS = progs.slice(0, 14);
  const W = 269, H = 146, gh = Math.min(22, (H - 4 * (LK.length - 1)) / LK.length), ph = Math.min(14, (H - 2.5 * (PRS.length - 1)) / PRS.length), gy = i => (H - (LK.length * gh + (LK.length - 1) * 4)) / 2 + i * (gh + 4), py = i => (H - (PRS.length * ph + (PRS.length - 1) * 2.5)) / 2 + i * (ph + 2.5);
  const col = i => PF_GC[i % PF_GC.length], gx = W - 82, px0 = 92; let paths = '';
  LK.forEach((o, gi) => o.L.forEach(x => { const pi = PRS.findIndex(y => y.k === x.k); if (pi < 0) return; const y1 = gy(gi) + gh / 2, y2 = py(pi) + ph / 2; paths += `<path d="M${gx} ${y1} C${gx - 50} ${y1} ${px0 + 50} ${y2} ${px0} ${y2}" fill="none" stroke="${col(gi)}" stroke-width="${Math.max(.9, ph * .12)}" opacity=".55"/>`; }));
  const nF = x => P.files.filter(f => f.dom === x.d.id && f.prog === x.pi).length;
  return `<h2 class="ps-h">خريطة الأثر: من الأهداف إلى البرامج والشواهد</h2><div class="pgm" style="height:${H}mm"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">${paths}</svg>
    <div class="pgm-h g">🎯 أهداف المدرسة</div><div class="pgm-h p">🧩 البرامج المنفذة · 📎 الشواهد</div>
    ${LK.map((o, i) => `<div class="pgm-g" style="top:${gy(i).toFixed(1)}mm;height:${gh.toFixed(1)}mm;--c:${col(i)}"><span>${i + 1}</span><b>${esc(o.g.t)}</b></div>`).join('')}
    ${PRS.map((x, i) => `<div class="pgm-p" style="top:${py(i).toFixed(1)}mm;height:${ph.toFixed(1)}mm;--c:${x.d.c}"><i></i><b>${esc(x.p.t)}</b>${nF(x) ? `<em>📎 ${nF(x)}</em>` : ''}</div>`).join('')}</div>`;
}
function portGmapCard() {
  const P = PO(), LK = portGmapLinks(), opts = portDoms().map(d => `<optgroup label="${esc(d.t)}">${d.pr.map((p, pi) => p.t ? `<option value="${d.id}|${pi}">${esc(p.t)}</option>` : '').join('')}</optgroup>`).join('');
  return `<p class="hint">رُبطت الأهداف بالبرامج تلقائياً حسب معناها — احذف أي رابط بـ✕ أو أضف برنامجاً لأي هدف.</p>${LK.map(o => `<div class="pf-gm"><b>🎯 ${esc(o.g.t)}${P.gmap && P.gmap[o.i] ? ' <small class="mut">(يدوي)</small>' : ''}</b><div class="pf-sug">${o.L.map(x => `<span class="pf-sg all">${esc(x.p.t)} <button type="button" data-pa="gmDel" data-g="${o.i}" data-k="${x.k}">✕</button></span>`).join('') || '<small>لا روابط</small>'}<select class="in sm" data-pa="gmAdd" data-g="${o.i}"><option value="">＋ ربط ببرنامج…</option>${opts}</select>${P.gmap && P.gmap[o.i] ? `<button type="button" class="pf-sg" data-pa="gmAuto" data-g="${o.i}">↺ تلقائي</button>` : ''}</div></div>`).join('') || '<p class="hint">أضف أهداف المدرسة أولاً من مرحلة «الهوية والفريق».</p>'}`;
}

/* ---------- ٥) ملخص المشرف ---------- */
function portExecSlide() {
  const P = PO(), V = portCovVals(), A = portAdvice(), TH = P.thumbs || {}; let rd = 0; try { rd = portReady().pct; } catch (e) { }
  const K = [[V.stu, 'طالباً', 'cap', '#0ea5e9'], [V.tch, 'معلماً', 'users', '#7c3aed'], [V.dom, 'مجالات', 'target', '#0f766e'], [V.prog, 'برنامجاً', 'star', '#f59e0b'], [V.exe, 'تنفيذاً', 'check', '#16a34a'], [V.ev, 'شاهداً', 'clip', '#db2777'], [V.ben, 'مستفيداً', 'heart', '#e11d48'], A.T && [A.T.last, 'تحصيلي علمي', 'chart', '#0284c7'], A.Q && [A.Q.last, 'قدرات علمي', 'chart', '#7c3aed'], [rd + '%', 'الجاهزية', 'award', '#ca8a04']].filter(x => x && x[0] && x[0] !== '0%').slice(0, 10);
  let best = P.files.filter(f => f.star && portDoms().some(d => d.id === f.dom)); if (best.length < 3) { const D = portDoms(); D.map(d => d.pr.map((p, pi) => ({ d, pi, n: P.files.filter(f => f.dom === d.id && f.prog === pi).length })).sort((a, b) => b.n - a.n)[0]).filter(x => x && x.n).sort((a, b) => b.n - a.n).forEach(x => { const f = P.files.find(z => z.dom === x.d.id && z.prog === x.pi && (TH[z.id] || []).length && !best.includes(z)); if (f && best.length < 3) best.push(f); }); }
  best = best.slice(0, 3); const pl = f => { const d = P.doms.find(z => z.id === f.dom); return d ? (f.prog >= 0 && d.pr[f.prog] ? d.pr[f.prog].t : d.t) : ''; }, u = portWebUrl();
  return `<h2 class="ps-h">ملخص تنفيذي للمشرف</h2><div class="pex"><div class="pex-k" style="grid-template-columns:repeat(${K.length > 8 ? 5 : 4},minmax(0,1fr))">${K.map(([v, l, ic, c]) => `<div style="--c:${c}"><span>${ICO(ic, 18, c, 2.2)}</span><b>${typeof v === 'number' ? pfNum(v) : esc(v)}</b><small>${l}</small></div>`).join('')}</div>
    <div class="pex-r"><div class="pex-b"><b>⭐ أقوى الشواهد</b><div class="pex-e">${best.map(f => `<figure><div style="background-image:url(${pfAnyImg(f.id) || (TH[f.id] || [])[0] || ''})"></div><figcaption>${esc(pl(f))}</figcaption></figure>`).join('') || '<small>ميّز شواهدك بـ⭐ من معرض الشواهد</small>'}</div></div>
      <div class="pex-s"><b>✅ أبرز نقاط القوة</b>${(A.str || []).slice(0, 3).map(x => `<p>${esc(x)}</p>`).join('') || `<p>${pfNum(V.prog)} برنامجاً موثّقاً بـ${pfNum(V.ev)} شاهداً في ${V.dom} مجالات</p>`}${u ? `<div class="pex-q">${portQR(u, 70, '#0b3b5c')}<small>الملف التفاعلي كاملاً</small></div>` : ''}</div></div></div>`;
}

/* ---------- الأحداث ---------- */
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pa]'); if (!b || TAB !== 'port' || b.tagName === 'SELECT') return; const a = b.dataset.pa, P = PO();
  if (a === 'baAdd') { (P.ba = P.ba || []).push({ t: '', b: '', a: '', n: '' }); save(); render(); }
  if (a === 'baDel') { const i = +b.dataset.i, v = P.ba.splice(i, 1)[0]; save(); render(); pfToastU('حُذفت المقارنة', () => { P.ba.splice(i, 0, v); save(); render(); }); }
  if (a === 'voAdd') { (P.voices = P.voices || []).push({ q: '', n: '', k: 'طالب' }); save(); render(); }
  if (a === 'voDel') { const i = +b.dataset.i, v = P.voices.splice(i, 1)[0]; save(); render(); pfToastU('حُذف الاقتباس', () => { P.voices.splice(i, 0, v); save(); render(); }); }
  if (a === 'gmDel') { const gi = +b.dataset.g, cur = portGmapLinks().find(o => o.i === gi); P.gmap = P.gmap || {}; P.gmap[gi] = (cur ? cur.L.map(x => x.k) : []).filter(k => k !== b.dataset.k); save(); render(); }
  if (a === 'gmAuto') { if (P.gmap) delete P.gmap[+b.dataset.g]; save(); render(); } });
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset) return; const P = PO();
  if (el.dataset.pa === 'gmAdd' && el.value) { const gi = +el.dataset.g, cur = portGmapLinks().find(o => o.i === gi); P.gmap = P.gmap || {}; const L = cur ? cur.L.map(x => x.k) : []; if (!L.includes(el.value)) L.push(el.value); P.gmap[gi] = L; save(); render(); }
  if (/^ba\.\d+\.[ab]$/.test(el.dataset.pk || '')) { setTimeout(async () => { const id = el.value; if (id && !PF_MED[id] && pfIsImgRec(PO().files.find(f => f.id === id) || {})) { const u = await pfImgData(id, 1400); if (u) PF_MED[id] = u; } render(); }, 50); } });
