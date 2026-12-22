/* =====================================================================
   حاسبة النشاط الطلابي — دليل الخطط الدراسية (الإصدار السادس 1448هـ)
   حصة كل صف من النشاط ← مصادرها من المواد (لا تتجاوز 10% من الحد الأعلى لكل مادة)
   ← نصيب كل معلم من شعبه ومواده ← مجاله وبرنامجه (من ملف معلمي النشاط) ← تطبيق على الإسناد
   ===================================================================== */
/* الحد الأعلى السنوي لحصص النشاط للشعبة (التعليم العام — الثانوية) — دليل الخطط الدراسية الإصدار السادس 1448هـ */
const ACTC_TRK = {
  1: [['all', 'السنة الأولى المشتركة', 118]],
  2: [['gen', 'المسار العام', 72], ['cs', 'علوم الحاسب والهندسة', 72], ['hl', 'الصحة والحياة', 72], ['biz', 'إدارة الأعمال', 108], ['sh', 'المسار الشرعي', 108]],
  3: [['gen', 'المسار العام', 72], ['cs', 'علوم الحاسب والهندسة', 72], ['hl', 'الصحة والحياة', 72], ['biz', 'إدارة الأعمال', 72], ['sh', 'المسار الشرعي', 72]]
};
const actcN = (n, w) => ({ row: arN(n, 'سطر واحد', 'سطران', 'أسطر', 'سطراً'), tch: arN(n, 'معلم واحد', 'معلمان', 'معلمين', 'معلماً'), sh: arN(n, 'نصيب واحد', 'نصيبان', 'أنصبة', 'نصيباً') })[w];
const actcSec = n => arN(n, 'شعبة واحدة', 'شعبتان', 'شعب', 'شعبة');
const ACTC_REF = 'دليل الخطط الدراسية — الإصدار السادس 1448هـ (المركز الوطني للمناهج)';
const ACTC_ALIAS = [[/كشاف|كشفي/, 'النشاط الكشفي'], [/مواطن|الحياه$|اجتماعي|تطوع/, 'المواطنة والحياة'], [/علوم|علمي|تقني|تقنيه|ابتكار|روبوت/, 'العلوم والتقنية'], [/ثقاف|فنون|فني|مسرح|اعلام|خط عربي/, 'الثقافة والفنون'], [/رياض|بدني|صحه|صحي|لياقه/, 'الرياضة والصحة']];
let ACTC_T = '';
function AC() { const a = A(); a.calc = a.calc || {}; const c = a.calc; ['trk', 'sec', 'gmax', 'sub', 'take', 'tgt'].forEach(k => { c[k] = c[k] || {}; }); c.td = Array.isArray(c.td) ? c.td : []; return c; }
function actcSubK(s) { return normName(String(s || '')).replace(/\s*[\d٠-٩].*$/, '').replace(/\s*\(.*?\)\s*/g, ' ').trim(); }
function actcGs() { return IS_ADULT ? G : G.filter(g => ACTC_TRK[g]); }
/* أسابيع الدراسة من تقويم خطة النشاط (الأسابيع التي ليست إجازة)، ويمكن تعديلها */
function actcWeeks() { const c = AC(), n = s => (actWeeks(s) || []).filter(w => !actWkOff(w)).length; const w1 = +c.w1 > 0 ? +c.w1 : n(1) || 18, w2 = +c.w2 > 0 ? +c.w2 : n(2) || 18; return { w1, w2, y: w1 + w2, src: +c.w1 > 0 || +c.w2 > 0 ? 'يدوي' : 'من تقويم خطة النشاط' }; }
function actcTrack(g) { const L = ACTC_TRK[g]; if (!L) return null; const k = AC().trk[g]; return L.find(x => x[0] === k) || L[0]; }
function actcGuideMax(g) { const c = AC(); if (+c.gmax[g] > 0) return { v: +c.gmax[g], src: 'يدوي' }; const t = actcTrack(g); return t ? { v: t[2], src: 'الدليل' } : { v: 0, src: '' }; }
/* الشعب والمواد من إسناد المواد والجدول الدراسي */
function actcTA(g) { return actTA().filter(x => +x.g === +g && x.t && x.sub); }
function actcTSecs(x) { const s = actSecs({ g: x.g, t: x.t, sub: x.sub }); if (s.size) return s; const cells = actCells({ g: x.g, t: x.t, sub: x.sub }); return new Set(cells.map(c => +c.s).filter(Boolean)); }
function actcSecCount(g) { const c = AC(); if (+c.sec[g] > 0) return { v: +c.sec[g], src: 'يدوي' }; const u = new Set(); actcTA(g).forEach(x => actcTSecs(x).forEach(n => u.add(n))); return { v: u.size, src: u.size ? 'من إسناد المواد' : '' }; }
function actcSubjects(g) {
  const m = new Map(); actcTA(g).forEach(x => { const k = actcSubK(x.sub); if (!k) return; if (!m.has(k)) m.set(k, { k, n: x.sub, ws: [], t: [] }); const e = m.get(k); const w = actWeekly({ g, t: x.t, sub: x.sub }).w; if (w > 0) e.ws.push(w); e.t.push(x); });
  const c = AC(), wy = actcWeeks().y;
  return [...m.values()].map(e => { const o = c.sub[g + '|' + e.k] || {}; const f = {}; e.ws.forEach(w => f[w] = (f[w] || 0) + 1); const wAuto = +Object.keys(f).sort((a, b) => f[b] - f[a] || b - a)[0] || 0;
    const w = +o.w > 0 ? +o.w : wAuto, max = +o.max > 0 ? +o.max : Math.round(w * wy), cap = Math.floor(max * (+A().cfg.pct || 10) / 100);
    return { k: e.k, n: e.n, w, wSrc: +o.w > 0 ? 'يدوي' : wAuto ? 'من الجدول' : '', max, maxSrc: +o.max > 0 ? 'رسمي' : max ? 'محسوب' : '', cap, ta: e.t }; }).sort((a, b) => b.cap - a.cap || a.n.localeCompare(b.n, 'ar'));
}
/* توزيع المستهدف على المواد بنسبة سقوفها، بأعداد صحيحة لا تتجاوز سقف أي مادة */
function actcDistribute(subs, T) {
  const capT = subs.reduce((s, x) => s + x.cap, 0), out = {}; if (!capT || T <= 0) { subs.forEach(x => out[x.k] = 0); return out; }
  if (T >= capT) { subs.forEach(x => out[x.k] = x.cap); return out; }
  const fr = subs.map(x => { const v = T * x.cap / capT; out[x.k] = Math.floor(v); return { k: x.k, f: v - Math.floor(v), cap: x.cap }; });
  let r = T - Object.values(out).reduce((s, v) => s + v, 0); fr.sort((a, b) => b.f - a.f || b.cap - a.cap); for (const x of fr) { if (r <= 0) break; if (out[x.k] < x.cap) { out[x.k]++; r--; } }
  return out;
}
function actcGrade(g) {
  const c = AC(), subs = actcSubjects(g), gm = actcGuideMax(g), capT = subs.reduce((s, x) => s + x.cap, 0), tgt = +c.tgt[g] > 0 ? +c.tgt[g] : gm.v;
  const auto = actcDistribute(subs, Math.min(tgt, capT)), man = c.take[g] || {}, take = {};
  subs.forEach(x => { take[x.k] = man[x.k] != null && man[x.k] !== '' ? Math.max(0, Math.min(+man[x.k] || 0, x.cap)) : auto[x.k]; });
  const sum = Object.values(take).reduce((s, v) => s + v, 0), secs = actcSecCount(g), wk = actcWeeks();
  const weekly = subs.reduce((s, x) => s + x.w, 0);
  return { g, subs, gm, tgt, capT, take, sum, secs, man: Object.keys(man).length > 0, weekly, pctW: weekly && wk.y ? Math.round(sum / (weekly * wk.y) * 1000) / 10 : null,
    st: !subs.length ? 'nodata' : sum === tgt ? 'ok' : sum < tgt ? 'short' : 'over' };
}
/* نصيب كل معلم: لكل مادة يدرّسها في الصف = عدد شعبه × حصص النشاط المأخوذة من المادة للشعبة */
function actcSplit(n) { const w = actcWeeks(), s1 = Math.round(n * w.w1 / w.y); return [s1, n - s1]; }
function actcTeachers() {
  const m = new Map();
  actcGs().forEach(g => { const R = actcGrade(g); R.subs.forEach(s => s.ta.forEach(x => { const k = personKey(x.t); if (!k) return; const sec = actcTSecs(x).size, n = sec * (R.take[s.k] || 0);
    if (!m.has(k)) m.set(k, { t: x.t, l: [], y: 0 }); const e = m.get(k); const ex = e.l.find(z => z.g === g && z.k === s.k); if (ex) { ex.sec += sec; ex.y += n; } else e.l.push({ g, k: s.k, sub: x.sub, sec, y: n }); e.y += n; })); });
  const td = AC().td, rows = A().rows;
  return [...m.values()].map(e => { e.l.forEach(z => { [z.s1, z.s2] = actcSplit(z.y); }); e.s1 = e.l.reduce((s, z) => s + z.s1, 0); e.s2 = e.l.reduce((s, z) => s + z.s2, 0);
    const has = sameTeacher([e.t]), f = td.filter(x => has(x.t)), own = rows.filter(r => has(r.t));
    e.dom = [...new Set([...f.map(x => x.dom), ...own.map(r => r.dom)].filter(Boolean))]; e.prog = [...new Set([...f.map(x => x.prog), ...own.map(r => r.prog)].filter(Boolean))];
    e.fromFile = f.length > 0; e.asg = own.filter(r => +r.n).reduce((s, r) => s + (+r.n || 0), 0); return e; }).sort((a, b) => b.y - a.y || a.t.localeCompare(b.t, 'ar'));
}
function actcSem() { const c = AC(); return c.sem === 2 || c.sem === 1 ? c.sem : actSemN(); }
function actcQuota(g, t, sub) { const L = actcTeachers().find(e => sameTeacher([e.t])(t)); if (!L) return null; const k = actcSubK(sub); const z = L.l.find(z => z.g === +g && (z.k === k || z.k.includes(k) || k.includes(z.k))); return z ? (actcSem() === 2 ? z.s2 : z.s1) : null; }
/* ----- ملف معلمي النشاط ومجالاتهم (Excel · CSV · Word · PDF) ----- */
function actcDomOf(s) { const n = normName(s); if (!n) return ''; const d = A().doms.find(d => normName(d.n) === n || n.includes(normName(d.n))); if (d) return d.n; for (const [re, v] of ACTC_ALIAS) if (re.test(n)) return v; return ''; }
function actcProgOf(s) { const n = normName(s); if (n.length < 3) return null; for (const d of A().doms) for (const p of d.p) { const q = normName(p.n); if (q && (n === q || (q.length > 5 && n.includes(q)) || (n.length > 5 && q.includes(n)))) return { dom: d.n, prog: p.n }; } return null; }
function actcKnown() { const L = [...actTeachers()], tt = actTTData(); if (tt) tt.teachers.forEach(x => L.push(x.n)); actTA().forEach(x => L.push(x.t)); return [...new Set(L.filter(Boolean))]; }
function actcMatchName(s) { const n = String(s || '').replace(/^(أ|ا|الأستاذ|الاستاذ|المعلم)[\s./:]+/, '').trim(); if (normName(n).split(' ').length < 2) return null; const k = actcKnown().find(x => sameTeacher([x])(n)); return k || null; }
async function actcFileRows(file) {
  const buf = new Uint8Array(await file.arrayBuffer());
  if (/\.(xlsx|xls|csv)$/i.test(file.name)) { const wb = XLSX.read(buf, { type: 'array' }); return wb.SheetNames.flatMap(n => XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, defval: '' }).map(r => r.map(v => String(v).trim()))); }
  if (/\.docx$/i.test(file.name)) return docxRows(buf).map(r => r.map(String));
  if (/\.doc$/i.test(file.name)) return docBinaryRows(buf).map(r => r.map(String));
  if (buf[0] === 0x25 && buf[1] === 0x50) return (await pdfLineRows(buf)).map(r => r.map(String));
  throw new Error('صيغة غير مدعومة — استخدم Excel أو CSV أو Word أو PDF');
}
function actcParseTD(rows) {
  const out = []; let hi = -1, cN = -1, cD = -1, cP = -1, cG = -1;
  rows.slice(0, 15).forEach((r, i) => { if (hi >= 0) return; const n = r.map(normName); const a = n.findIndex(x => /^(اسم )?المعلم|^الاسم|^اسم /.test(x)), d = n.findIndex(x => /المجال/.test(x)); if (a >= 0 && d >= 0) { hi = i; cN = a; cD = d; cP = n.findIndex(x => /البرنامج|النادي|النشاط المسند/.test(x)); cG = n.findIndex(x => /^الصف/.test(x)); } });
  let lastD = '';
  rows.slice(hi + 1).forEach(r => {
    const cells = r.map(x => String(x || '').trim()).filter(Boolean); if (!cells.length) return;
    let t = cN >= 0 ? actcMatchName(r[cN]) || (normName(r[cN] || '').split(' ').length >= 2 && !actcDomOf(r[cN]) ? String(r[cN]).trim() : null) : null;
    if (!t) for (const x of cells) { t = actcMatchName(x); if (t) break; }
    let dom = cD >= 0 ? actcDomOf(r[cD]) : '', pg = cP >= 0 ? actcProgOf(r[cP]) : null;
    if (!dom) for (const x of cells) { if (t && sameTeacher([t])(x)) continue; dom = actcDomOf(x); if (dom) break; }
    if (!pg) for (const x of cells) { if (t && sameTeacher([t])(x)) continue; pg = actcProgOf(x); if (pg) break; }
    if (!dom && pg) dom = pg.dom; if (dom) lastD = dom; else if (t && cD >= 0 && !String(r[cD] || '').trim()) dom = lastD; /* خلية المجال المدمجة */
    const gm = cG >= 0 ? /(أول|ثاني|ثالث|1|2|3)/.exec(normName(r[cG]) || '') : null, g = gm ? ({ اول: 1, ثاني: 2, ثالث: 3 }[gm[1]] || +gm[1]) : 0;
    if (t && (dom || pg)) out.push({ t, dom: dom || (pg && pg.dom) || '', prog: pg ? pg.prog : (cP >= 0 ? String(r[cP] || '').trim() : ''), g });
  });
  const seen = new Set(); return out.filter(x => { const k = personKey(x.t) + '|' + normName(x.dom) + '|' + normName(x.prog); if (seen.has(k)) return false; seen.add(k); return true; });
}
async function actcUpload(file) {
  try {
    const L = actcParseTD(await actcFileRows(file));
    if (!L.length) throw new Error('لم يُعثر على معلمين ومجالاتهم — يلزم عمود «المعلم» وعمود «المجال» (أو البرنامج).');
    const nd = new Set(L.map(x => x.dom)).size, unk = L.filter(x => !actcMatchName(x.t)).length;
    if (!(await choiceBox(`قُرئ ${actcN(new Set(L.map(x => personKey(x.t))).size, 'tch')} في ${arN(nd, 'مجال واحد', 'مجالين', 'مجالات', 'مجالاً')} (مثل: ${L.slice(0, 2).map(x => x.t + ' — ' + x.dom).join('، ')}).${unk ? `\n${arN(unk, 'اسم واحد', 'اسمان', 'أسماء', 'اسماً')} غير موجود في الجدول أو إسناد المواد — سيظهر للمراجعة.` : ''}\nاعتماده بيانات معلمي النشاط؟`, 'اعتماد', 'إلغاء'))) return;
    const c = AC(); c.td = L; c.tdSrc = { name: file.name, at: stamp() }; actSave(); toast(`اعتُمدت بيانات معلمي النشاط (${actcN(L.length, 'row')}) ✓`);
  } catch (e) { console.error(e); toast(`${file.name}: ${e.message || e}`, true); }
}
function actcTplXlsx() {
  const T = actcTeachers(), aoa = [['المعلم', 'المجال', 'البرنامج', 'الصف']]; T.forEach(e => aoa.push([e.t, e.dom[0] || '', e.prog[0] || '', '']));
  if (!T.length) actcKnown().forEach(n => aoa.push([n, '', '', '']));
  const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = [26, 20, 30, 10].map(w => ({ wch: w })); ws['!views'] = [{ RTL: true }];
  const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] }; XLSX.utils.book_append_sheet(wb, ws, 'معلمو النشاط');
  const dv = XLSX.utils.aoa_to_sheet([['المجالات المعتمدة', 'البرامج'], ...A().doms.flatMap(d => d.p.map((p, i) => [i ? '' : d.n, p.n]))]); dv['!views'] = [{ RTL: true }]; dv['!cols'] = [{ wch: 22 }, { wch: 40 }]; XLSX.utils.book_append_sheet(wb, dv, 'المجالات والبرامج');
  download(new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), fname('قالب معلمي النشاط ومجالاتهم') + '.xlsx');
}
/* ----- تطبيق النتائج على إسناد البرامج ----- */
function actcPlanApply(dry) {
  const sem = actcSem(), a = A(), T = actcTeachers(), upd = [], add = [], miss = [];
  T.forEach(e => { const has = sameTeacher([e.t]); e.l.forEach(z => { const q = sem === 2 ? z.s2 : z.s1; if (!q) return;
    const rs = a.rows.filter(r => +r.g === z.g && has(r.t) && (k => !k || k === z.k || k.includes(z.k) || z.k.includes(k))(actcSubK(r.sub)) && actcSubK(r.sub));
    if (rs.length) { const tot = rs.reduce((s, r) => s + (+r.n || 0), 0); let left = q; rs.forEach((r, i) => { const v = i === rs.length - 1 ? left : tot ? Math.round(q * (+r.n || 0) / tot) : Math.floor(q / rs.length); left -= v; if ((+r.n || 0) !== v) upd.push({ r, v }); }); }
    else { const f = AC().td.find(x => has(x.t) && (!x.g || x.g === z.g)) || AC().td.find(x => has(x.t)); const dom = (f && f.dom) || e.dom[0] || ''; const d = actDom(dom);
      const prog = (f && f.prog) || (d && d.p[0] ? d.p[0].n : ''); if (dom && prog) add.push({ g: z.g, t: e.t, sub: z.sub, dom, prog, n: q }); else miss.push({ t: e.t, g: z.g, sub: z.sub, n: q }); } }); });
  if (dry) return { upd, add, miss };
  AC().undo = { at: stamp(), rows: clone(a.rows) };
  upd.forEach(x => { x.r.n = x.v; }); add.forEach(x => { actEnsureProg(x.dom, x.prog); a.rows.push({ id: actNewId(), g: x.g, t: x.t, sub: x.sub, dom: x.dom, prog: x.prog, n: x.n, slots: [] }); });
  return { upd, add, miss };
}
/* ----- الواجهة ----- */
/* كل خلية تحمل عنوان عمودها: على الجوال يتحول الجدول إلى بطاقات مقروءة بلا تمرير أفقي */
function actcLab(tbl) { const th = [...tbl.matchAll(/<th>([\s\S]*?)<\/th>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim()); return tbl.replace(/<tr[^>]*>[\s\S]*?<\/tr>/g, row => { let i = 0; return row.replace(/<td(?=[\s>])/g, () => `<td data-l="${esc(th[i++] || '')}"`); }); }
function actcStatus(R) { return { ok: ['ok', '✓ مطابق للمستهدف'], short: ['bad', `ناقص ${R.tgt - R.sum}`], over: ['bad', `زائد ${R.sum - R.tgt}`], nodata: ['mut', 'لا توجد مواد'] }[R.st]; }
function actcStep(cfgHtml) {
  const a = A(), c = AC(), wk = actcWeeks(), gs = actcGs(), pct = +a.cfg.pct || 10, ro = actRO();
  const Rs = gs.map(actcGrade), T = actcTeachers(), sem = actcSem(), dry = Rs.some(R => R.subs.length) ? actcPlanApply(true) : { upd: [], add: [], miss: [] };
  const nodom = T.filter(e => e.y && !e.dom.length), q = normName(ACTC_T), TL = T.filter(e => e.y && (!q || normName(e.t + ' ' + e.dom.join(' ') + ' ' + e.prog.join(' ')).includes(q)));
  const totY = Rs.reduce((s, R) => s + R.sum * R.secs.v, 0), totT = T.reduce((s, e) => s + e.y, 0);
  const dc = a.doms.map(d => { const L = T.filter(e => e.y && e.dom.some(x => normName(x) === normName(d.n))); return { d, L, n: L.reduce((s, e) => s + (sem === 2 ? e.s2 : e.s1) / Math.max(1, e.dom.length), 0) }; });
  const head = `<div class="acx-hero"><div class="acx-ic">🧮</div><div><b>حاسبة النشاط الطلابي</b><small>تحسب حصة كل صف من النشاط، وتأخذها من المواد بما لا يتجاوز ${pct}% من الحد الأعلى لكل مادة، ثم نصيب كل معلم ومجاله — ويُطبَّق الناتج على الإسناد بضغطة.</small></div></div>
    <div class="plstats ast acx-st"><div><b>${wk.y}</b><span>أسبوعاً دراسياً</span></div><div><b>${totY}</b><span>حصة نشاط سنوياً للمدرسة</span></div><div><b>${T.filter(e => e.y).length}</b><span>معلم له نصيب</span></div><div class="${Rs.some(R => R.st === 'short' || R.st === 'over') || nodom.length ? 'bad' : 'ok'}"><b>${Rs.filter(R => R.st !== 'ok').length + nodom.length || '✓'}</b><span>${Rs.some(R => R.st !== 'ok') || nodom.length ? 'تحتاج مراجعة' : 'كل شيء مطابق'}</span></div></div>`;
  const s1 = `<details class="acx-d" open><summary><b>١</b> حصة كل صف من النشاط <small>الحد الأعلى السنوي للشعبة حسب المسار</small></summary>
    <div class="agrid acx-wk"><label class="plf">أسابيع الفصل الأول <input class="in" type="number" min="1" max="30" data-acx="w1" value="${+c.w1 || ''}" placeholder="${wk.w1}"></label><label class="plf">أسابيع الفصل الثاني <input class="in" type="number" min="1" max="30" data-acx="w2" value="${+c.w2 || ''}" placeholder="${wk.w2}"></label><label class="plf">النسبة القصوى من كل مادة (%) <input class="in" type="number" min="1" max="100" data-ac="pct" value="${esc(pct)}"></label></div>
    <div class="tw">${actcLab(`<table class="et dense acx-t acx-tg"><tr><th>الصف</th><th>المسار</th><th>الشعب</th><th>الحد الأعلى للشعبة سنوياً</th><th>المستهدف</th><th>متاح من المواد (سقف ${pct}%)</th><th>الموزَّع</th><th>الحالة</th></tr>
    ${Rs.map(R => { const L = ACTC_TRK[R.g], st = actcStatus(R); return `<tr><td><span class="gdot" style="--gc:var(--g${R.g})"></span>${GSHORT[R.g]}</td>
      <td>${L && L.length > 1 ? `<select class="in" data-acx-trk="${R.g}">${L.map(x => `<option value="${x[0]}"${actcTrack(R.g)[0] === x[0] ? ' selected' : ''}>${x[1]}</option>`).join('')}</select>` : L ? L[0][1] : '—'}</td>
      <td><input class="in" type="number" min="0" data-acx-sec="${R.g}" value="${+c.sec[R.g] || ''}" placeholder="${R.secs.v || '—'}"></td>
      <td><input class="in" type="number" min="0" data-acx-gm="${R.g}" value="${+c.gmax[R.g] || ''}" placeholder="${ACTC_TRK[R.g] ? actcTrack(R.g)[2] : 'من الدليل'}"><small class="mut">${R.gm.src === 'الدليل' ? 'الدليل' : R.gm.src}</small></td>
      <td><input class="in" type="number" min="0" data-acx-tgt="${R.g}" value="${+c.tgt[R.g] || ''}" placeholder="${R.gm.v || '—'}"></td>
      <td><b class="${R.capT < R.tgt ? 'warnt' : ''}">${R.capT || '—'}</b></td><td><b>${R.sum}</b> <small class="mut">× ${actcSec(R.secs.v)} = ${R.sum * R.secs.v}</small></td><td><span class="acx-b ${st[0]}">${st[1]}</span></td></tr>`; }).join('')}
    </table>`)}</div>
    <p class="hint">المرجع: ${ACTC_REF}. حصص النشاط في الدليل هي <b>الحد الأعلى خلال العام</b>، وتُغطّى من الحد الأدنى لحصص المواد بما لا يتجاوز ${pct}% من الحد الأعلى المعتمد لكل مادة، ودون زيادة الإجمالي.${IS_ADULT ? ' <b>التعليم المستمر له خطة مستقلة في الدليل — اكتب الحد الأعلى من الدليل لكل صف.</b>' : ''} الخانة الفارغة تأخذ القيمة الرمادية. أسابيع الدراسة ${wk.src === 'يدوي' ? 'معدّلة يدوياً' : 'من تقويم خطة النشاط'}: الأول ${wk.w1} والثاني ${wk.w2}.</p></details>`;
  const s2 = `<details class="acx-d"${Rs.some(R => R.st !== 'ok') ? ' open' : ''}><summary><b>٢</b> مصادر الحصص من المواد <small>كم يؤخذ من كل مادة للشعبة سنوياً</small></summary>
    ${Rs.map(R => `<div class="acx-g"><div class="acx-gh"><b><span class="gdot" style="--gc:var(--g${R.g})"></span>${GNAME[R.g]}</b><span class="acx-b ${actcStatus(R)[0]}">${R.sum} من ${R.tgt}</span>${R.man ? `<button type="button" class="lnk" data-acxa="auto" data-g="${R.g}">↺ توزيع تلقائي</button>` : ''}</div>
      ${R.subs.length ? `<div class="tw">${actcLab(`<table class="et dense acx-t acx-ts"><tr><th>المادة</th><th>أسبوعياً للشعبة</th><th>الحد الأعلى السنوي</th><th>سقف ${pct}%</th><th>المأخوذ للشعبة</th><th>المعلمون</th></tr>
      ${R.subs.map(s => `<tr><td class="tnames">${esc(s.n)}</td><td><input class="in" type="number" step="0.5" min="0" data-acx-sw="${R.g}|${esc(s.k)}" value="${(c.sub[R.g + '|' + s.k] || {}).w || ''}" placeholder="${s.w || '—'}"></td>
        <td><input class="in" type="number" min="0" data-acx-sm="${R.g}|${esc(s.k)}" value="${(c.sub[R.g + '|' + s.k] || {}).max || ''}" placeholder="${s.max || '—'}"><small class="mut">${s.maxSrc}</small></td><td>${s.cap}</td>
        <td><div class="astep sm"><button type="button" class="btn sm" data-acxa="tk" data-g="${R.g}" data-k="${esc(s.k)}" data-d="-1"${R.take[s.k] <= 0 ? ' disabled' : ''}>−</button><b>${R.take[s.k]}</b><button type="button" class="btn sm" data-acxa="tk" data-g="${R.g}" data-k="${esc(s.k)}" data-d="1"${R.take[s.k] >= s.cap ? ' disabled' : ''}>+</button></div></td>
        <td class="acx-tn">${[...new Set(s.ta.map(x => x.t))].map(n => esc(n)).join('، ')}</td></tr>`).join('')}
      <tr class="acx-tot"><td>المجموع</td><td>${R.weekly || '—'}</td><td></td><td>${R.capT}</td><td><b>${R.sum}</b></td><td>${R.pctW != null ? `≈ ${R.pctW}% من حصص المواد` : ''}</td></tr></table>`)}</div>
      ${R.capT < R.tgt ? `<p class="warnt">مجموع سقوف المواد (${R.capT}) أقل من المستهدف (${R.tgt}) — راجع الحصص الأسبوعية أو الحد الأعلى الرسمي للمواد، أو اكتب المستهدف المعتمد لمدرستك.</p>` : ''}`
      : '<p class="warnt">لا توجد مواد لهذا الصف — ارفع «إسناد المواد» و«الجدول الدراسي العام» من خطوة المصادر.</p>'}</div>`).join('')}
    <p class="hint">الحد الأعلى السنوي للمادة = حصصها الأسبوعية × ${wk.y} أسبوعاً ما لم تكتب الرقم الرسمي من الدليل. التوزيع التلقائي يأخذ من كل مادة بنسبة سقفها، بأعداد صحيحة لا تتجاوز السقف. لا تُنقل حصص مادة إلى أخرى، ولأن الحصص لا تُجزّأ قد يقل الإجمالي قليلاً عن الحسبة النظرية.</p></details>`;
  const s3 = `<details class="acx-d" open><summary><b>٣</b> المعلمون ومجالاتهم <small>نصيب كل معلم من شعبه ومواده</small></summary>
    <article class="asrc${c.td.length ? ' ok' : ''} acx-up"><div class="asrch"><span class="asrci">👥</span><div><b>بيانات معلمي النشاط ومجالاتهم</b><small>ملف فيه المعلم ومجاله (والبرنامج والصف إن وُجدا) — يُربط كل معلم بنصيبه تلقائياً</small></div><span class="asrcb">${c.td.length ? '✓' : '!'}</span></div>
      <div class="asrcm">${c.td.length ? `${actcN(new Set(c.td.map(x => personKey(x.t))).size, 'tch')} · ${arN(new Set(c.td.map(x => x.dom)).size, 'مجال واحد', 'مجالان', 'مجالات', 'مجالاً')}<small>${esc((c.tdSrc || {}).name || '')} — ${esc((c.tdSrc || {}).at || '')}</small>` : `<em>غير مرفوع — تُؤخذ المجالات من الإسناد الحالي (${actcN(a.rows.length, 'row')})</em>`}</div>
      <div class="acts wrap"><label class="btn sm ${c.td.length ? '' : 'pri'}" for="acxFile">⬆ ${c.td.length ? 'رفع ملف آخر' : 'رفع الملف'}</label><input type="file" id="acxFile" accept=".xlsx,.xls,.csv,.docx,.doc,.pdf" hidden><button type="button" class="btn sm ghost" data-acxa="tpl">⬇ قالب Excel جاهز بالأسماء</button>${c.td.length ? '<button type="button" class="btn sm ghost" data-acxa="tdx">✕ إزالة الملف</button>' : ''}</div><small class="asrcf">Excel · CSV · Word · PDF</small></article>
    <div class="acx-doms">${dc.map(x => `<div class="acx-dm${x.L.length ? '' : ' no'}" style="--dc:${x.d.c}"><b>${esc(x.d.n)}</b><span>${x.L.length ? actcN(x.L.length, 'tch') + ' · ' + Math.round(x.n) + ' حصة' : 'لا يوجد معلم'}</span></div>`).join('')}</div>
    ${nodom.length ? `<p class="warnt">${actcN(nodom.length, 'tch')} لهم نصيب بلا مجال: ${nodom.map(e => esc(e.t)).join('، ')} — أضفهم في ملف معلمي النشاط أو في الإسناد.</p>` : ''}
    <div class="acx-sem seg">${[1, 2].map(s => `<button type="button" class="${sem === s ? 'on' : ''}" data-acxa="sem" data-v="${s}">الفصل ${s === 1 ? 'الأول' : 'الثاني'} (${s === 1 ? wk.w1 : wk.w2} أسبوعاً)</button>`).join('')}</div>
    <input class="in plq" type="search" placeholder="🔎 ابحث بمعلم أو مجال أو برنامج…" value="${esc(ACTC_T)}" data-acx="q">
    <div class="acx-tl">${TL.map(e => { const q2 = sem === 2 ? e.s2 : e.s1, d = e.asg - q2; return `<div class="acx-tc" style="--dc:${e.dom.length ? actDomColor(e.dom[0]) : '#94a3b8'}"><div class="acx-tch"><b>${esc(e.t)}</b><span class="acx-q"><b>${q2}</b><small>حصة في الفصل</small></span></div>
      <div class="acx-tm">${e.dom.length ? e.dom.map(x => `<span class="acx-chip" style="--dc:${actDomColor(x)}">${esc(x)}</span>`).join('') : '<span class="acx-chip no">بلا مجال</span>'}${e.prog.slice(0, 3).map(x => `<span class="acx-chip p">${esc(x)}</span>`).join('')}${e.fromFile ? '' : e.dom.length ? '<small class="mut">من الإسناد</small>' : ''}</div>
      <div class="acx-tz">${e.l.filter(z => z.y).map(z => `<span>${GSHORT[z.g]} · ${esc(z.sub)} · ${actcSec(z.sec)} → <b>${sem === 2 ? z.s2 : z.s1}</b></span>`).join('')}</div>
      <div class="acx-tf"><small>السنة ${e.y} · أسبوعياً ≈ ${Math.round(q2 / Math.max(1, sem === 2 ? wk.w2 : wk.w1) * 10) / 10}</small>${e.asg ? `<span class="acx-b ${d === 0 ? 'ok' : 'bad'}">${d === 0 ? '✓ الإسناد مطابق' : `المسند ${e.asg} (${d > 0 ? '+' : ''}${d})`}</span>` : '<span class="acx-b mut">غير مسند</span>'}</div></div>`; }).join('') || '<p class="mut">لا يوجد معلمون بنصيب بعد — أكمل الخطوتين ١ و٢.</p>'}</div>
    <p class="hint">نصيب المعلم = عدد شعبه في المادة × حصص النشاط المأخوذة من المادة للشعبة، ويُقسم على الفصلين بحسب أسابيعهما. المجموع: ${totT} حصة سنوياً.</p></details>`;
  const s4 = `<details class="acx-d" open><summary><b>٤</b> التطبيق على الإسناد والطباعة</summary>
    <p class="hint">للفصل ${sem === 2 ? 'الثاني' : 'الأول'}: ${dry.upd.length ? `تحديث عدد الحصص في <b>${actcN(dry.upd.length, 'row')}</b>` : 'الأسطر الحالية مطابقة'}${dry.add.length ? `، وإضافة <b>${actcN(dry.add.length, 'row')}</b> لمعلمين لهم مجال وليس لهم إسناد` : ''}${dry.miss.length ? `، و<b>${actcN(dry.miss.length, 'sh')}</b> بحاجة إلى مجال أولاً` : ''}.</p>
    <div class="acts wrap"><button type="button" class="btn pri" data-acxa="apply"${ro || !(dry.upd.length || dry.add.length) ? ' disabled' : ''}>✓ تطبيق على إسناد البرامج</button>${c.undo ? `<button type="button" class="btn ghost" data-acxa="undo">↶ تراجع عن آخر تطبيق (${esc(c.undo.at)})</button>` : ''}
      <button type="button" class="btn" data-act="qopen" data-form="actCalcR">🖨 تقرير الحاسبة</button><button type="button" class="btn ghost" data-acxa="xlsx">⬇ Excel</button></div></details>`;
  return `<section class="card acx"><h2>حاسبة النشاط</h2>${head}${s1}${s2}${s3}${s4}
    <details class="pladv"><summary>إعدادات الإسناد والتواقيع</summary>${cfgHtml || ''}</details></section>`;
}
/* ----- تقرير الحاسبة (معاينة · PDF · Word · طباعة) ----- */
function actcPages() {
  const wk = actcWeeks(), pct = +A().cfg.pct || 10, Rs = actcGs().map(actcGrade), TT = actcTeachers().filter(e => e.y), sem = actcSem();
  const T1 = [[H('الصف', { w: '12%' }), H('المسار'), H('الشعب', { w: '8%' }), H('الحد الأعلى للشعبة سنوياً', { w: '14%' }), H('الموزَّع على المواد', { w: '14%' }), H('إجمالي الصف سنوياً', { w: '14%' })]];
  Rs.forEach(R => T1.push([GSHORT[R.g] + (IS_ADULT ? '' : ' ثانوي'), actcTrack(R.g) ? actcTrack(R.g)[1] : '—', R.secs.v, R.tgt, R.sum, `<b>${R.sum * R.secs.v}</b>`]));
  let p1 = title('حاسبة النشاط الطلابي — حصص النشاط ومصادرها', `العام الدراسي ${esc(S.s.yearTxt)} · ${wk.y} أسبوعاً دراسياً (الأول ${wk.w1} · الثاني ${wk.w2})`) + T(T1) + sp(6);
  Rs.filter(R => R.subs.length).forEach(R => { const T2 = [[H('المادة'), H('أسبوعياً', { w: '10%' }), H('الحد الأعلى السنوي', { w: '15%' }), H(`سقف ${pct}%`, { w: '11%' }), H('المأخوذ للشعبة', { w: '13%' }), H('إجمالي الصف', { w: '12%' })]];
    R.subs.forEach(s => T2.push([{ v: esc(s.n), al: 'right' }, s.w || '—', s.max || '—', s.cap, `<b>${R.take[s.k]}</b>`, R.take[s.k] * R.secs.v]));
    T2.push([{ v: '<b>المجموع</b>', bg: LCOL }, { v: R.weekly || '', bg: LCOL }, { v: '', bg: LCOL }, { v: R.capT, bg: LCOL }, { v: `<b>${R.sum}</b>`, bg: LCOL }, { v: `<b>${R.sum * R.secs.v}</b>`, bg: LCOL }]);
    p1 += `<p style="margin:6px 0 2px;font-weight:700">${esc(GNAME[R.g])}</p>` + T(T2); });
  p1 += `<p style="font-size:9pt;margin-top:6px">المرجع: ${ACTC_REF} — لا تتجاوز الحصص المأخوذة ${pct}% من الحد الأعلى المعتمد لكل مادة، ولا تُنقل حصص مادة إلى أخرى.</p>`;
  const T3 = [[H('م', { w: '5%' }), H('المعلم', { w: '22%' }), H('المجال والبرنامج'), H('المواد والشعب', { w: '30%' }), H('سنوياً', { w: '8%' }), H(`الفصل ${sem === 2 ? 'الثاني' : 'الأول'}`, { w: '9%' })]];
  TT.forEach((e, i) => T3.push([i + 1, { v: esc(e.t), al: 'right' }, { v: esc([...e.dom, ...e.prog.slice(0, 2)].join(' · ') || '—'), al: 'right', fs: '9pt' }, { v: esc(e.l.filter(z => z.y).map(z => `${GSHORT[z.g]} ${z.sub} (${z.sec})`).join('، ')), al: 'right', fs: '9pt' }, e.y, `<b>${sem === 2 ? e.s2 : e.s1}</b>`]));
  T3.push([{ v: '<b>المجموع</b>', cs: 4, bg: LCOL }, { v: `<b>${TT.reduce((s, e) => s + e.y, 0)}</b>`, bg: LCOL }, { v: `<b>${TT.reduce((s, e) => s + (sem === 2 ? e.s2 : e.s1), 0)}</b>`, bg: LCOL }]);
  return [p1 + sp(8) + actSigs(), title('نصيب المعلمين من حصص النشاط ومجالاتهم', `الفصل الدراسي ${sem === 2 ? 'الثاني' : 'الأول'} ${esc(S.s.yearTxt)}`) + T(T3) + sp(10) + actSigs()];
}
FORMS.push({ id: 'actCalcR', grp: 'النشاط الطلابي', t: 'تقرير حاسبة النشاط الطلابي', build: () => actcPages() });
function actcXlsx() {
  const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] }; const add = (aoa, n, cols) => { const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!views'] = [{ RTL: true }]; ws['!cols'] = cols.map(w => ({ wch: w })); XLSX.utils.book_append_sheet(wb, ws, n); };
  const Rs = actcGs().map(actcGrade), pct = +A().cfg.pct || 10;
  add([['الصف', 'المسار', 'الشعب', 'الحد الأعلى للشعبة', 'المستهدف', `متاح (سقف ${pct}%)`, 'الموزع للشعبة', 'إجمالي الصف'], ...Rs.map(R => [GNAME[R.g], actcTrack(R.g) ? actcTrack(R.g)[1] : '', R.secs.v, R.gm.v, R.tgt, R.capT, R.sum, R.sum * R.secs.v])], 'حصة الصفوف', [16, 20, 8, 14, 10, 14, 12, 12]);
  add([['الصف', 'المادة', 'أسبوعياً', 'الحد الأعلى السنوي', `سقف ${pct}%`, 'المأخوذ للشعبة', 'إجمالي الصف'], ...Rs.flatMap(R => R.subs.map(s => [GNAME[R.g], s.n, s.w, s.max, s.cap, R.take[s.k], R.take[s.k] * R.secs.v]))], 'مصادر المواد', [16, 22, 9, 14, 10, 12, 12]);
  add([['المعلم', 'المجال', 'البرنامج', 'الصف', 'المادة', 'الشعب', 'سنوياً', 'الفصل الأول', 'الفصل الثاني'], ...actcTeachers().filter(e => e.y).flatMap(e => e.l.filter(z => z.y).map(z => [e.t, e.dom.join('، '), e.prog.join('، '), GSHORT[z.g], z.sub, z.sec, z.y, z.s1, z.s2]))], 'نصيب المعلمين', [24, 18, 26, 8, 18, 7, 8, 10, 10]);
  download(new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), fname('حاسبة النشاط الطلابي') + '.xlsx');
}
/* بعد تطبيق الحاسبة يصبح نصيب المعلم من الحاسبة هو الحد الأعلى لأسطره في الإسناد (مجموع برامجه في المادة نفسها) */
let ACTC_MEMO = null;
function actcMap() { const key = (A().at || '') + '|' + actTA().length + '|' + ((actTTData() || {}).teachers || []).length + '|' + actcSem();
  if (ACTC_MEMO && ACTC_MEMO.k === key) return ACTC_MEMO.m; const m = new Map(); actcTeachers().forEach(e => e.l.forEach(z => m.set(personKey(e.t) + '|' + z.g + '|' + z.k, actcSem() === 2 ? z.s2 : z.s1))); ACTC_MEMO = { k: key, m }; return m; }
{ const _c = actCalc; actCalc = function (r) { const c = _c(r); if (!AC().on || !r || !r.t) return c; const k = actcSubK(r.sub), m = actcMap();
  let q = m.get(personKey(r.t) + '|' + (+r.g) + '|' + k); if (q == null) for (const [kk, v] of m) { const [p, g, s] = kk.split('|'); if (p === personKey(r.t) && +g === +r.g && s && k && (s.includes(k) || k.includes(s))) { q = v; break; } }
  if (q == null) return c; const sum = A().rows.filter(x => +x.g === +r.g && personKey(x.t) === personKey(r.t) && actcSubK(x.sub) === k).reduce((s, x) => s + (+x.n || 0), 0);
  return Object.assign(c, { max: q, over: sum > q, src: 'الحاسبة' }); }; }
/* ----- الأحداث ----- */
document.addEventListener('click', async e => {
  const b = e.target.closest && e.target.closest('[data-acxa]'); if (!b) return; const k = b.dataset.acxa, c = AC();
  if (k === 'tpl') return actcTplXlsx(); if (k === 'xlsx') return actcXlsx();
  if (k === 'sem') { c.sem = +b.dataset.v; return actSave(); }
  if (actGuard()) return;
  if (k === 'auto') { delete c.take[b.dataset.g]; return actSave(); }
  if (k === 'tk') { const g = +b.dataset.g, R = actcGrade(g), s = R.subs.find(x => x.k === b.dataset.k); if (!s) return; c.take[g] = Object.assign({}, R.take, c.take[g] || {}); c.take[g][s.k] = Math.max(0, Math.min(s.cap, (R.take[s.k] || 0) + +b.dataset.d)); return actSave(); }
  if (k === 'tdx') { if (!(await choiceBox('إزالة ملف معلمي النشاط؟ تبقى المجالات المأخوذة من الإسناد.', 'إزالة', 'إلغاء'))) return; c.td = []; c.tdSrc = null; return actSave(); }
  if (k === 'apply') { const d = actcPlanApply(true); if (!(await choiceBox(`تطبيق الحاسبة على إسناد الفصل ${actcSem() === 2 ? 'الثاني' : 'الأول'}:${d.upd.length ? `\n• تحديث ${actcN(d.upd.length, 'row')}` : ''}${d.add.length ? `\n• إضافة ${actcN(d.add.length, 'row')} — البرنامج من ملف معلمي النشاط، وإن لم يُحدَّد فأول برامج المجال (يمكنك تغييره)` : ''}${d.miss.length ? `\n• ${actcN(d.miss.length, 'sh')} بلا مجال لن يُضاف` : ''}\nيمكنك التراجع بعدها.`, 'تطبيق', 'إلغاء'))) return;
    const r = actcPlanApply(false); c.on = true; actSave(); return toast(`طُبّقت الحاسبة ✓ ${r.upd.length ? 'تحديث ' + actcN(r.upd.length, 'row') : ''}${r.upd.length && r.add.length ? ' و' : ''}${r.add.length ? 'إضافة ' + actcN(r.add.length, 'row') : ''}`); }
  if (k === 'undo') { if (!c.undo) return; A().rows = c.undo.rows; c.undo = null; actSave(); return toast('تم التراجع عن آخر تطبيق ✓'); }
});
document.addEventListener('change', e => {
  const el = e.target; if (!el || !el.closest || !el.closest('.acx')) return;
  if (el.id === 'acxFile') { const f = el.files[0]; el.value = ''; if (!f || actGuard()) return; return actcUpload(f); }
  const d = el.dataset, c = AC(), v = el.value === '' ? '' : +el.value; if (d.acx === 'q') return;
  if (!(d.acx || d.acxTrk || d.acxSec || d.acxGm || d.acxTgt || d.acxSw || d.acxSm)) return; if (actGuard()) return render();
  if (d.acx === 'w1' || d.acx === 'w2') c[d.acx] = v || '';
  else if (d.acxTrk) { c.trk[d.acxTrk] = el.value; delete c.take[d.acxTrk]; }
  else if (d.acxSec) c.sec[d.acxSec] = v || '';
  else if (d.acxGm) { c.gmax[d.acxGm] = v || ''; delete c.take[d.acxGm]; }
  else if (d.acxTgt) { c.tgt[d.acxTgt] = v || ''; delete c.take[d.acxTgt]; }
  else if (d.acxSw || d.acxSm) { const key = d.acxSw || d.acxSm, g = key.split('|')[0]; const o = c.sub[key] = c.sub[key] || {}; o[d.acxSw ? 'w' : 'max'] = v || ''; delete c.take[g]; }
  actSave();
});
document.addEventListener('input', e => { const el = e.target; if (!el || el.dataset.acx !== 'q') return; ACTC_T = el.value; clearTimeout(window._acq); window._acq = setTimeout(() => { const p = el.selectionStart; render(); const i = document.querySelector('[data-acx="q"]'); if (i) { i.focus(); try { i.setSelectionRange(p, p); } catch (x) { } } }, 250); });
