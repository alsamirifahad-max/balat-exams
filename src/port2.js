/* ===================== 🏆 ملف الإنجاز — الحزمة الثانية =====================
   ١ نواتج التعلم الوطنية (قدرات/تحصيلي) باستيراد ملف «ترتيب» + قراءة تحليلية وتوصيات (قواعد تربوية)
   ٢ مؤشر جاهزية الزيارة الإشرافية   ٣ جسر خطة التحسين (العناصر المنفذة وصورها)   ٤ وضع العرض التقديمي
   ٥ التقرير الأسبوعي للمدير          ٦ المناسبات القادمة وتنبيهاتها                   ٧ التقاط الشاهد بالأمر الصوتي */

/* ---------- ١) نواتج التعلم الوطنية ---------- */
function portOutD() { const P = PO(); if (!P.out) P.out = { t: { y: {} }, q: { y: {} } }; return P.out; }
const PF_TN = { t: 'تحصيلي', q: 'قدرات' };
/* قراءة ملف «ترتيب» PDF: الدرجات والمتوسط والترتيب وسلسلة السنوات — تُعرض للتأكيد قبل الاعتماد */
async function portTarteeb(file) {
  try { await ensurePdfJs(); const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise; let raw = '';
    for (let i = 1; i <= pdf.numPages; i++) { const tc = await (await pdf.getPage(i)).getTextContent(); raw += ' ' + tc.items.map(x => x.str).join(' '); }
    const t = raw.normalize('NFKC').replace(/[‎‏‪-‮⁦-⁩-]/g, ' ').replace(/\s+/g, ' ');
    /* النص العربي في ملفات «ترتيب» قد يخرج مقلوب الحروف، والأرقام قد تتفكك (63 . 888)؛ فالاعتماد على الأرقام وبنيتها */
    const u = t.replace(/(\d)\s*\.\s*(?=\d)/g, '$1.');
    const sc = []; u.replace(/(\d{2}\.\d+)\s*-\s*[^\d]{0,8}?(14\d\d)|(14\d\d)\s*-\s*(\d{2}\.\d+)/g, (m, v1, y1, y2, v2) => { const v = +(v1 || v2), y = +(y1 || y2); if (!sc.some(s => s.v === v)) sc.push({ v, y }); return m; });
    if (!sc.length) return toast('لم أتعرف على بيانات «ترتيب» في الملف — أدخل الأرقام يدوياً في الجدول', true);
    /* سلاسل السنوات: نوافذ من ثلاث قيم متتالية تتضمن درجة العام، وثلاث سنوات متتالية تحدد ترتيبها */
    const tk = u.split(' '), isV = x => /^\d{2}(\.\d+)?$/.test(x), isD = x => /^\d{2}\.\d+$/.test(x), yT = [];
    for (let i = 0; i + 2 < tk.length; i++) { const w = tk.slice(i, i + 3); if (w.every(x => /^14\d\d$/.test(x)) && new Set(w).size === 3) yT.push(w.map(Number)); }
    const serOf = v => { let best = null; for (let i = 0; i + 2 < tk.length; i++) { const w = tk.slice(i, i + 3); if (!w.every(isV) || !w.some(x => Math.abs(+x - v) < .051)) continue; const nd = w.filter(isD).length; if (nd < 2) continue; if (!best || nd > best.nd) best = { nd, V: w.map(Number), k: yT.length ? i : 0 }; } return best; };
    const SER = sc.slice(0, 2).map(s0 => serOf(s0.v)), inSer = v => SER.some(x => x && x.V.includes(v));
    const regs = []; u.replace(/(%\s*)?(\d{2}\.\d{2,})(\s*%)?/g, (m, p1, v, p2) => { v = +v; if (!p1 && !p2 && !sc.some(s => s.v === v) && !inSer(v) && !regs.includes(v)) regs.push(v); return m; });
    const rk = []; u.replace(/\(\s*(\d+)\s*(?:من|ن\s*م|م\s*ن)\s*(\d+)\s*\)/g, (m, a1, b1) => { rk.push([Math.min(+a1, +b1), Math.max(+a1, +b1)]); return m; });
    const pc = (u.match(/%\s*(\d{1,2}(?:\.\d+)?)/g) || []).map(x => +x.replace(/[^\d.]/g, ''));
    const O = portOutD(), nat = rk.filter(r => r[1] > 400), loc = rk.filter(r => r[1] <= 400), r2 = v => Math.round(v * 100) / 100;
    ['t', 'q'].forEach((k, i) => { const o = O[k], s0 = sc[i]; if (!s0) return; o.y[s0.y] = r2(s0.v); if (regs[i]) o.reg = r2(regs[i]); if (nat[i]) o.nat = nat[i]; if (loc[i]) o.loc = loc[i]; if (pc.length >= 4) { o.natP = pc[i * 2]; o.locP = pc[i * 2 + 1]; }
      const se = SER[i]; if (!se) return; const V = se.V, pos = V.findIndex(v => Math.abs(v - s0.v) < .051);
      /* السنوات المقابلة: ثلاثية السنوات ذات الترتيب نفسه (بالتسلسل) التي تضع سنة الدرجة في موضعها */
      const cand = [yT[i], ...yT].filter(Boolean).find(Y => Y[pos] === s0.y && Y.every(y => Math.abs(y - s0.y) <= 2));
      const Y = cand || (pos === 0 ? [s0.y, s0.y - 1, s0.y - 2] : [s0.y - 2, s0.y - 1, s0.y]); V.forEach((v, j) => { if (j !== pos) o.y[Y[j]] = r2(v); }); });
    save(); render(); toast(`📥 اُستوردت نواتج «ترتيب»: تحصيلي ${sc[0] ? sc[0].v : '—'} · قدرات ${sc[1] ? sc[1].v : '—'} — راجع الأرقام`);
  } catch (e) { toast('تعذرت قراءة الملف', true); }
}
function portOutStats(k) { const o = portOutD()[k], ys = Object.keys(o.y).map(Number).filter(y => o.y[y] !== '' && o.y[y] != null && !isNaN(+o.y[y])).sort(); if (!ys.length) return null;
  const v = ys.map(y => +o.y[y]), last = v[v.length - 1], prev = v.length > 1 ? v[v.length - 2] : null, first = v[0];
  const dec = v.length > 2 && v.every((x, i) => !i || x <= v[i - 1]), inc = v.length > 1 && v.every((x, i) => !i || x >= v[i - 1]);
  return { ys, v, last, prev, d1: prev == null ? null : +(last - prev).toFixed(2), dAll: +(last - first).toFixed(2), dec, inc, reg: +o.reg || null, gap: o.reg ? +(last - o.reg).toFixed(2) : null, natP: o.natP !== '' && o.natP != null && !isNaN(+o.natP) ? +o.natP : o.nat ? +(100 - o.nat[0] / o.nat[1] * 100).toFixed(1) : null, locP: o.locP !== '' && o.locP != null && !isNaN(+o.locP) ? +o.locP : o.loc ? +(100 - o.loc[0] / o.loc[1] * 100).toFixed(1) : null, o }; }
/* قراءة تحليلية وتوصيات: قواعد تربوية مبنية على الاتجاه والمقارنة بالمتوسط والترتيب (لا نموذج لغوي) */
function portAdvice() {
  const T = portOutStats('t'), Q = portOutStats('q'), str = [], con = [], rec = [], add = (a, x) => { if (!a.includes(x)) a.push(x); };
  [[T, 'التحصيلي'], [Q, 'القدرات']].forEach(([S0, n]) => { if (!S0) return;
    if (S0.natP != null && S0.natP >= 70) add(str, `${n}: أعلى من ${S0.natP}% من مدارس المملكة.`);
    if (S0.d1 > 0) add(str, `${n}: تحسّن ${S0.d1}+ عن العام السابق.`);
    if (S0.dec) add(con, `${n}: تراجع مستمر عبر ${S0.ys.length} سنوات (${S0.dAll}).`); else if (S0.d1 < 0) add(con, `${n}: انخفاض ${S0.d1} عن العام السابق.`);
    if (S0.gap != null && S0.gap < 0) add(con, `${n}: أدنى من متوسط إدارة التعليم بفارق ${Math.abs(S0.gap)}.`); else if (S0.gap > 0) add(str, `${n}: أعلى من متوسط إدارة التعليم بـ ${S0.gap}.`);
    if (S0.locP != null && S0.locP < 50) add(con, `${n}: الترتيب داخل الإدارة دون المنتصف (أعلى من ${S0.locP}% فقط).`); });
  if (Q && (Q.dec || Q.d1 < 0)) { add(rec, 'تنمية مهارات التفكير العليا (التحليل والاستدلال) في الحصص اليومية'); add(rec, 'اختبارات محاكية لاختبار القدرات شهرياً'); add(rec, 'أكاديمية القدرات بعد الدوام للمستويات المتوسطة'); }
  if (T && (T.gap < 0 || T.d1 < 0)) { add(rec, 'مراجعات تراكمية للمواد العلمية ببنوك أسئلة التحصيلي'); add(rec, 'تحليل نتائج المواد وبناء خطط علاجية لكل مادة'); }
  if (T && Q && Math.abs((T.d1 || 0) - (Q.d1 || 0)) > 1) add(rec, 'خطة تحسين مستدامة بمؤشرات ربع سنوية بدل الجهود الطارئة');
  if ([T, Q].some(x => x && x.locP != null && x.locP < 50)) { add(rec, 'مقارنة مرجعية مع المدارس المتصدرة في جدة وتبادل الخبرات'); add(rec, 'مجتمعات تعلم مهنية لمعلمي المواد العلمية حول نواتج القياس'); }
  if ([T, Q].some(x => x && x.natP >= 70) && !rec.length) add(rec, 'المحافظة على الأداء ببرامج إثراء للمتفوقين');
  return { T, Q, str, con, rec };
}
/* رسم نواتج التعلم: لوحة مستقلة لكل اختبار بمقياسها الخاص — لا تتراكب الخطوط ولا الأرقام أبداً
   القيم في كبسولات فوق النقاط، ومتوسط الإدارة خط متقطع وتسميته في رأس اللوحة لا فوق الرسم */
function portLineSvg(W, H, fs) {
  fs = fs || 1; const T = portOutStats('t'), Q = portOutStats('q'), S2 = [[T, '#0284c7', '#e0f2fe', 'تحصيلي علمي'], [Q, '#7c3aed', '#ede9fe', 'قدرات علمي']].filter(x => x[0]); if (!S2.length) return '';
  const n = S2.length, gap = 26 * fs, pw = (W - gap * (n - 1)) / n, u = Math.random().toString(36).slice(2, 7); let g = '';
  S2.forEach(([S0, c, bg, nm], k) => {
    const x0 = W - (k + 1) * pw - k * gap, L = x0 + 40 * fs, R = x0 + pw - 40 * fs, T0 = 78 * fs, B = H - 34 * fs, vals = [...S0.v, ...(S0.reg ? [S0.reg] : [])];
    let mn = Math.min(...vals), mx = Math.max(...vals); const pad = Math.max(1.2, (mx - mn) * .35); mn -= pad; mx += pad;
    const X = i => S0.ys.length === 1 ? (L + R) / 2 : L + (R - L) * i / (S0.ys.length - 1), Y = v => B - (B - T0) * (v - mn) / (mx - mn), pts = S0.v.map((v, i) => [X(i), Y(v)]);
    /* إطار اللوحة ورأسها */
    g += `<rect x="${x0}" y="0" width="${pw}" height="${H}" rx="${16 * fs}" fill="#fff" stroke="${bg}" stroke-width="${2 * fs}"/><rect x="${x0}" y="0" width="${pw}" height="${6 * fs}" rx="${3 * fs}" fill="${c}"/>`;
    g += `<text x="${x0 + pw - 16 * fs}" y="${31 * fs}" direction="rtl" text-anchor="start" font-size="${16 * fs}" font-weight="800" fill="${c}">${nm}</text>`;
    if (S0.reg) g += `<line x1="${x0 + pw - 16 * fs}" x2="${x0 + pw - 40 * fs}" y1="${49 * fs}" y2="${49 * fs}" stroke="${c}" stroke-width="${2.2 * fs}" stroke-dasharray="5 4"/><text x="${x0 + pw - 47 * fs}" y="${53.5 * fs}" direction="rtl" text-anchor="start" font-size="${12 * fs}" font-weight="700" fill="#475569">متوسط إدارة التعليم: ${S0.reg}</text>`;
    /* شبكة خفيفة + منطقة مظللة تحت الخط */
    for (let j = 0; j <= 3; j++) { const yy = T0 + (B - T0) * j / 3; g += `<line x1="${L}" x2="${R}" y1="${yy}" y2="${yy}" stroke="#f1f5f9" stroke-width="${1.2 * fs}"/>`; }
    g += `<defs><linearGradient id="a${u}${k}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".28"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>`;
    if (pts.length > 1) g += `<path d="M${pts[0][0]},${B} L${pts.map(p => p.join(',')).join(' L')} L${pts[pts.length - 1][0]},${B} Z" fill="url(#a${u}${k})"/>`;
    if (S0.reg) g += `<line x1="${L}" x2="${R}" y1="${Y(S0.reg)}" y2="${Y(S0.reg)}" stroke="${c}" stroke-width="${2 * fs}" stroke-dasharray="7 5" opacity=".75"/>`;
    g += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${4 * fs}" stroke-linecap="round" stroke-linejoin="round"/>`;
    /* النقاط وكبسولات القيم (فوق النقطة، أو تحتها إن اقتربت من الرأس) */
    pts.forEach((p, i) => { const last = i === pts.length - 1, v = S0.v[i], w = (String(v).length * 7.6 + 18) * fs, h = 22 * fs, up = p[1] - h - 12 * fs > T0 - 10 * fs, y = up ? p[1] - h - 11 * fs : p[1] + 11 * fs;
      g += `<circle cx="${p[0]}" cy="${p[1]}" r="${(last ? 7.5 : 6) * fs}" fill="${last ? c : '#fff'}" stroke="${c}" stroke-width="${3 * fs}"/>`;
      g += `<rect x="${p[0] - w / 2}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${last ? c : '#fff'}" stroke="${c}" stroke-width="${1.6 * fs}"/><text x="${p[0]}" y="${y + h / 2 + 4.6 * fs}" text-anchor="middle" font-size="${13 * fs}" font-weight="800" fill="${last ? '#fff' : c}">${v}</text>`;
      g += `<text x="${p[0]}" y="${H - 12 * fs}" text-anchor="middle" font-size="${12.5 * fs}" font-weight="800" fill="#334155">${S0.ys[i]}هـ</text>`; });
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${g}</svg>`;
}
function portOutCard() {
  const O = portOutD(), A = portAdvice(), ys = [...new Set([...Object.keys(O.t.y), ...Object.keys(O.q.y)])].map(Number).sort(); if (!ys.length) ys.push((parseInt(PO().year) || 1448) - 2, (parseInt(PO().year) || 1448) - 1);
  const inp = (k, v, ph) => `<input class="in" data-pk="${k}" value="${esc(v == null ? '' : v)}" placeholder="${esc(ph || '')}">`;
  return `<div class="tw"><table class="et pf-ct"><tr><th>العام</th><th>تحصيلي علمي</th><th>قدرات علمي</th></tr>${ys.map(y => `<tr><td><b>${y}هـ</b> <button type="button" class="pmv" data-pa="outYDel" data-y="${y}" title="حذف العام">✕</button></td><td>${inp(`out.t.y.${y}`, O.t.y[y], '—')}</td><td>${inp(`out.q.y.${y}`, O.q.y[y], '—')}</td></tr>`).join('')}
    <tr><td>متوسط إدارة التعليم</td><td>${inp('out.t.reg', O.t.reg, '—')}</td><td>${inp('out.q.reg', O.q.reg, '—')}</td></tr>
    <tr><td>الترتيب الوطني (س/من)</td><td>${inp('out.t.natS', O.t.nat ? O.t.nat.join('/') : '', '—')}</td><td>${inp('out.q.natS', O.q.nat ? O.q.nat.join('/') : '', '—')}</td></tr>
    <tr><td>ترتيب إدارة التعليم (س/من)</td><td>${inp('out.t.locS', O.t.loc ? O.t.loc.join('/') : '', '—')}</td><td>${inp('out.q.locS', O.q.loc ? O.q.loc.join('/') : '', '—')}</td></tr>
    <tr><td>المئين وطنياً (أعلى من ٪)</td><td>${inp('out.t.natP', O.t.natP, '—')}</td><td>${inp('out.q.natP', O.q.natP, '—')}</td></tr>
    <tr><td>المئين في الإدارة (أعلى من ٪)</td><td>${inp('out.t.locP', O.t.locP, '—')}</td><td>${inp('out.q.locP', O.q.locP, '—')}</td></tr></table></div>
    <div class="acts wrap"><label class="btn sm pri">📥 استيراد «ملف المدرسة» من بوابة ترتيب (PDF)<input type="file" accept=".pdf,application/pdf" data-pa="tarteeb" hidden></label><button type="button" class="btn sm" data-pa="outYear">＋ عام</button>${ys.some(y => O.t.y[y] !== '' && O.t.y[y] != null || O.q.y[y] !== '' && O.q.y[y] != null) || O.t.reg || O.q.reg ? '<button type="button" class="btn sm ghost" data-pa="outClr">🧹 تفريغ الجدول</button>' : ''}</div><p class="hint">يدوياً: اكتب الأرقام مباشرة في الخانات · أو آلياً: ارفع «ملف المدرسة» كما تحفظه من بوابة ترتيب (مشاركة ← طباعة ← PDF).</p>
    ${A.T || A.Q ? `<div class="pf-chart">${portLineSvg(560, 280, .9)}</div><div class="pf-adv"><div><b>✅ نقاط القوة</b>${A.str.map(x => `<p>${esc(x)}</p>`).join('') || '<p>—</p>'}</div><div><b>⚠️ مواطن القلق</b>${A.con.map(x => `<p>${esc(x)}</p>`).join('') || '<p>—</p>'}</div><div><b>🧭 التوصيات</b>${A.rec.map(x => `<p>${esc(x)}</p>`).join('') || '<p>—</p>'}${A.rec.length ? '<button type="button" class="btn sm pri" data-pa="recAdd">➕ أضفها برامجاً في «نواتج التعلم»</button>' : ''}</div></div><p class="hint">القراءة التحليلية مبنية على قواعد تربوية من اتجاه الدرجات والمقارنة بالمتوسط والترتيب.</p>` : '<p class="hint">استورد ملف المدرسة من بوابة «ترتيب» أو أدخل الدرجات لتظهر الرسوم والقراءة التحليلية.</p>'}`;
}
function portOutSlide() {
  const A = portAdvice(); if (!A.T && !A.Q) return '';
  const kpi = (S0, n, c) => S0 ? `<div class="po2-k" style="--c:${c}"><small>${n} علمي ${S0.ys[S0.ys.length - 1]}هـ</small><b>${S0.last}</b>${S0.d1 != null ? `<em class="${S0.d1 >= 0 ? 'up' : 'dn'}">${S0.d1 >= 0 ? '▲' : '▼'} ${Math.abs(S0.d1)}</em>` : ''}${S0.natP != null ? `<span>🇸🇦 أعلى من ${S0.natP}% وطنياً</span>` : ''}${S0.locP != null ? `<span>🏙️ أعلى من ${S0.locP}% في الإدارة</span>` : ''}${S0.gap != null ? `<span>${S0.gap >= 0 ? 'فوق' : 'دون'} متوسط الإدارة بـ ${Math.abs(S0.gap)}</span>` : ''}</div>` : '';
  return `<h2 class="ps-h">نواتج التعلم في الاختبارات الوطنية</h2><div class="po2"><div class="po2-l">${kpi(A.T, 'تحصيلي', '#0ea5e9')}${kpi(A.Q, 'قدرات', '#8b5cf6')}</div><div class="po2-c">${portLineSvg(700, 340, 1.05)}</div>
    <div class="po2-a"><div class="g"><b>✅ نقاط القوة</b>${A.str.slice(0, 3).map(x => `<p>${esc(x)}</p>`).join('')}</div><div class="w"><b>⚠️ مواطن القلق</b>${A.con.slice(0, 3).map(x => `<p>${esc(x)}</p>`).join('')}</div><div class="r"><b>🧭 التوصيات</b>${A.rec.slice(0, 3).map(x => `<p>${esc(x)}</p>`).join('')}</div></div></div>`;
}

/* ---------- ٢) مؤشر جاهزية الزيارة الإشرافية ---------- */
function portReady() {
  const P = PO(), C = portCounts(), g = []; let got = 0, tot = 0; const chk = (ok, w, t, k) => { tot += w; if (ok) got += w; else g.push({ t, w, k }); };
  chk((P.vision || '').trim() && (P.mission || '').trim(), 1, 'اكتب الرؤية والرسالة', 'vm'); chk(P.goals.filter(x => x.t).length >= 3, 1, 'أضف 3 أهداف على الأقل', 'goals');
  chk(P.team.some(x => (x.n || '').trim()), 1, 'سمِّ فريق إعداد الملف', 'team'); chk(P.admin.filter(x => x.n).length >= 3, 1, 'أكمل الفريق الإداري', 'admin');
  chk(portSum(C.c) > 0, 1, 'أدخل أعداد الطلاب', 'counts'); chk(!!(portOutStats('t') || portOutStats('q')), 1.5, 'أضف نواتج القدرات والتحصيلي (ملف «ترتيب»)', 'out');
  portDoms().forEach(d => { const prs = d.pr.map((p, i) => ({ p, i })).filter(o => (o.p.t || '').trim());
    chk(prs.length >= 3, 1, `${d.t}: أضف برامج (3 على الأقل)`, 'doms'); chk(portFN(d) > 0, 2, `${d.t}: لا توجد شواهد بعد`, 'doms');
    const nE = prs.filter(o => portPN(d, o.i) > 0).length, nW = prs.filter(o => (o.p.who || '').trim()).length;
    if (prs.length) { tot += 2; got += 2 * nE / prs.length + 0; if (nE < prs.length) g.push({ t: `${d.t}: ${prs.length - nE} برامج بلا عدد ولا شاهد`, w: 1.5 * (1 - nE / prs.length), k: 'doms' });
      tot += 1; got += nW / prs.length; if (nW < prs.length) g.push({ t: `${d.t}: ${prs.length - nW} برامج بلا مسؤول`, w: 1 - nW / prs.length, k: 'doms' }); } });
  return { pct: Math.round(got / Math.max(1, tot) * 100), gaps: g.sort((a, b) => b.w - a.w) };
}
function portReadyCard() {
  const R = portReady(), c = R.pct >= 85 ? '#16a34a' : R.pct >= 60 ? '#f59e0b' : '#dc2626', r = 34, L = 2 * Math.PI * r;
  return `<section class="card pf-ready"><div class="pr-ring"><svg viewBox="0 0 84 84" width="96" height="96"><circle cx="42" cy="42" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="9"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${L * R.pct / 100} ${L}" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle" font-size="18" font-weight="800" fill="${c}">${R.pct}%</text></svg></div>
    <div class="pr-tx"><b>جاهزية الزيارة الإشرافية</b><small>${R.pct >= 85 ? 'ملفك جاهز للعرض 👏' : R.pct >= 60 ? 'قريب من الجاهزية — أكمل ما يلي' : 'ابدأ بالأهم أولاً'}</small>${R.gaps.slice(0, 6).map(x => `<button type="button" class="pr-g" data-pa="goSec" data-k="${x.k}">• ${esc(x.t)}</button>`).join('')}${R.gaps.length > 6 ? `<small>＋ ${R.gaps.length - 6} ملاحظات أخرى</small>` : ''}</div></section>`;
}

/* ---------- ٣) جسر خطة التحسين: العناصر المنفذة وصور شواهدها ---------- */
function portPlanData() {
  let W = null; try { W = JSON.parse(localStorage.getItem('ipf2.weeks') || 'null'); } catch (e) { } const out = {}; if (!W) return out;
  const map = t => { const n = normName(t || ''); const d = PO().doms.find(x => normName(x.t) === n) || PO().doms.find(x => n && (normName(x.t).includes(n) || n.includes(normName(x.t)))); return d && d.id; };
  Object.entries(W).forEach(([k, w]) => { (w.rows || []).forEach(r => { const id = map(r.d); if (!id) return; const o = out[id] = out[id] || { els: new Set(), wk: new Set(), ev: [] }; String(r.el || '').split('\n').map(x => normName(x.replace(/^\s*[\d٠-٩]+\s*[-.)]\s*/, ''))).filter(x => x.length > 3).forEach(x => o.els.add(x)); o.wk.add(k); });
    (w.ev || []).forEach(e => { const id = map(e.d); if (id) { const o = out[id] = out[id] || { els: new Set(), wk: new Set(), ev: [] }; o.ev.push(Object.assign({ k }, e)); } }); });
  return out;
}
async function portPlanThumbs() {
  const P = PO(), PD = portPlanData(), want = Object.values(PD).flatMap(o => o.ev).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 24); P.pthumbs = P.pthumbs || {}; let ch = false;
  if (!want.length) return; let db; try { db = await new Promise((res, rej) => { const o = indexedDB.open('ipf-ev', 1); o.onupgradeneeded = () => o.result.createObjectStore('img'); o.onsuccess = () => res(o.result); o.onerror = rej; }); } catch (e) { return; }
  for (const e of want) { if (P.pthumbs[e.id]) continue; const rec = await new Promise(r => { try { const q = db.transaction('img').objectStore('img').get(e.id); q.onsuccess = () => r(q.result); q.onerror = () => r(null); } catch (x) { r(null); } });
    if (rec && rec.b) { const t = await pfThumb(e.id, new File([rec.b], 'x.jpg', { type: 'image/jpeg' })); if (t[0]) { P.pthumbs[e.id] = { u: t[0], el: e.el, d: e.d, ts: e.ts }; ch = true; } } }
  const keep = new Set(want.map(e => e.id)); Object.keys(P.pthumbs).forEach(k => { if (!keep.has(k)) { delete P.pthumbs[k]; ch = true; } }); if (ch) save();
}

/* ---------- ٤) وضع العرض التقديمي ---------- */
let PF_SH = null;
async function portShow() {
  try { await portQRLib(); } catch (e) { } try { await portEnsureThumbs(); await portPlanThumbs(); await portAspects(); await portMediaLoad(); await portFontsReady(); } catch (e) { }
  const sl = portSlides(); let i = 0, ov = document.getElementById('pfShow'); if (!ov) { ov = document.createElement('div'); ov.id = 'pfShow'; document.body.appendChild(ov); }
  ov.innerHTML = `<div class="pfs-st"></div><div class="pfs-bar"><i></i></div><div class="pfs-ui"><button type="button" data-s="x" title="إغلاق (Esc)">✕</button><span class="pfs-n"></span><button type="button" data-s="p" title="السابقة">›</button><button type="button" data-s="n" title="التالية">‹</button></div>`; ov.hidden = false;
  const st = ov.querySelector('.pfs-st'), fit = () => { const pg = st.firstElementChild; if (!pg) return; const k = Math.min(innerWidth / 1123, innerHeight / 794); pg.style.transform = `translate(-50%,-50%) scale(${k})`; };
  const show = (n, dir) => { i = Math.max(0, Math.min(sl.length - 1, n)); st.innerHTML = pageWrap(sl[i], true); const pg = st.firstElementChild; pg.classList.add('pfs-pg', dir < 0 ? 'in-l' : 'in-r'); fit(); portShowAnim(pg); ov.querySelector('.pfs-n').textContent = `${i + 1} / ${sl.length}`; ov.querySelector('.pfs-bar i').style.width = ((i + 1) / sl.length * 100) + '%'; };
  const close = () => { ov.hidden = true; ov.innerHTML = ''; removeEventListener('keydown', key); removeEventListener('resize', fit); try { document.fullscreenElement && document.exitFullscreen(); } catch (e) { } };
  const key = e => { if (e.key === 'Escape') close(); else if (['ArrowLeft', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); show(i + 1, 1); } else if (['ArrowRight', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); show(i - 1, -1); } else if (e.key === 'Home') show(0, -1); else if (e.key === 'End') show(sl.length - 1, 1); };
  addEventListener('keydown', key); addEventListener('resize', fit);
  ov.onclick = e => { const b = e.target.closest('[data-s]'); if (b) { if (b.dataset.s === 'x') return close(); return show(i + (b.dataset.s === 'n' ? 1 : -1), b.dataset.s === 'n' ? 1 : -1); } show(e.clientX < innerWidth / 2 ? i + 1 : i - 1, e.clientX < innerWidth / 2 ? 1 : -1); };
  let tx = null; ov.ontouchstart = e => { tx = e.touches[0].clientX; }; ov.ontouchend = e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) show(i + (dx > 0 ? 1 : -1), dx > 0 ? 1 : -1); tx = null; };
  try { await ov.requestFullscreen(); } catch (e) { } show(0, 1); PF_SH = { show, close };
}

/* ---------- ٥) التقرير الأسبوعي للمدير ---------- */
function portWeek() { const t = todayIso(); let s = t; for (let k = 0; k < 7 && isoToDate(s).getUTCDay() !== 0; k++) s = addDays(s, -1); return { s, e: addDays(s, 4), days: [0, 1, 2, 3, 4].map(k => addDays(s, k)) }; }
function portWeekly() {
  const P = PO(), wk = portWeek(), dl = iso => { try { return dayName({ g: iso }) + ' ' + dateShort({ g: iso }); } catch (e) { return iso; } };
  let abs = 0, cov = 0, unc = 0; const absN = new Set(); wk.days.forEach(iso => { ((D().wait[iso] || {}).blocks || []).forEach(b => { abs++; absN.add(b.abs); Object.values(b.rows || {}).forEach(r => { if (r && r.t) cov++; else unc++; }); }); });
  const t0 = isoToDate(wk.s).getTime(), t1 = isoToDate(addDays(wk.e, 1)).getTime(), nf = P.files.filter(f => f.ts >= t0 && f.ts < t1), byD = {}; nf.forEach(f => { const d = P.doms.find(x => x.id === f.dom); const k = d ? d.t : 'عام'; byD[k] = (byD[k] || 0) + 1; });
  let pw = 0, pe = 0; try { const W = JSON.parse(localStorage.getItem('ipf2.weeks') || '{}'); Object.values(W).forEach(w => { if (w.ts >= t0 && w.ts < t1) { pw++; pe += (w.rows || []).reduce((a, r) => a + String(r.el || '').split('\n').filter(x => x.trim()).length, 0); } }); } catch (e) { }
  const nx = addDays(wk.e, 3), exams = (S.days || []).filter(d => d.g > wk.e && d.g <= addDays(nx, 7)), occ = portOccUpcoming(14), R = portReady();
  const rows = [[H('البند', { w: '34%' }), H('هذا الأسبوع')],
    [{ v: '<b>غياب المعلمين</b>', al: 'right' }, abs ? `${abs} حالة لـ ${absN.size} معلمين` : 'لا يوجد'], [{ v: '<b>حصص الانتظار</b>', al: 'right' }, `${cov} مغطاة${unc ? ` · ${unc} دون تغطية` : ''}`],
    [{ v: '<b>خطة التحسين</b>', al: 'right' }, pw ? `${pw} أسبوع حُدّث · ${pe} عنصراً` : 'لم تُحدَّث هذا الأسبوع'], [{ v: '<b>شواهد ملف الإنجاز</b>', al: 'right' }, nf.length ? `${nf.length}: ${Object.entries(byD).map(([k, v]) => k + ' ' + v).join('، ')}` : 'لم تُضف شواهد'],
    [{ v: '<b>جاهزية الزيارة الإشرافية</b>', al: 'right' }, `${R.pct}%`]];
  const next = [[H('الأسبوع القادم وما بعده', { cs: 2 })], ...exams.map(d => [{ v: '📝 اختبار', al: 'right' }, dl(d.g)]), ...occ.map(o => [{ v: '📅 ' + esc(o.t), al: 'right' }, `${o.in === 0 ? 'اليوم' : 'بعد ' + o.in + ' يوماً'} (${o.dt})`]), ...R.gaps.slice(0, 4).map(g => [{ v: '🎯 أولوية', al: 'right' }, { v: esc(g.t), al: 'right' }])];
  const page = title('التقرير الأسبوعي لمدير المدرسة', `الأسبوع من ${dl(wk.s)} إلى ${dl(wk.e)}`) + T(rows) + sp(10) + (next.length > 1 ? T(next) : '') + sp(14) + sigs([['وكيل الشؤون التعليمية', S.s.eduDep || ''], ['مدير المدرسة', S.s.principal || '']]);
  const txt = `📋 *التقرير الأسبوعي — ${S.s.school || ''}*\n${dl(wk.s)} ← ${dl(wk.e)}\n\n👥 غياب المعلمين: ${abs ? abs + ' حالة' : 'لا يوجد'}\n⏱️ حصص الانتظار: ${cov} مغطاة${unc ? ' · ' + unc + ' دون تغطية' : ''}\n📝 خطة التحسين: ${pw ? pe + ' عنصراً' : 'لم تُحدَّث'}\n📎 شواهد جديدة: ${nf.length}\n🏆 جاهزية ملف الإنجاز: ${R.pct}%` + (exams.length || occ.length ? `\n\n📅 القادم:\n${[...exams.map(d => '• اختبار ' + dl(d.g)), ...occ.map(o => '• ' + o.t + ' (' + o.dt + ')')].join('\n')}` : '');
  return { groups: [{ land: false, pages: [page], t: 'التقرير الأسبوعي' }], txt };
}

/* ---------- ٦) المناسبات القادمة (ميلادية ثابتة) وتنبيهاتها ---------- */
const PF_OCC = [[2, 22, 'يوم التأسيس'], [3, 11, 'يوم العلم'], [9, 23, 'اليوم الوطني السعودي'], [10, 5, 'اليوم العالمي للمعلم'], [10, 10, 'اليوم العالمي للصحة النفسية'], [11, 14, 'اليوم العالمي للسكري'], [11, 16, 'اليوم الدولي للتسامح'], [11, 20, 'اليوم العالمي للطفل'], [12, 3, 'اليوم الدولي للأشخاص ذوي الإعاقة'], [12, 5, 'اليوم الدولي للتطوع'], [12, 18, 'اليوم العالمي للغة العربية'], [1, 24, 'اليوم الدولي للتعليم'], [3, 22, 'اليوم العالمي للمياه'], [4, 7, 'اليوم العالمي للصحة'], [4, 22, 'يوم الأرض'], [4, 23, 'اليوم العالمي للكتاب'], [5, 31, 'اليوم العالمي للامتناع عن التدخين']];
function portOccUpcoming(n) { const t = todayIso(), now = isoToDate(t), out = []; PF_OCC.forEach(([m, d, nm]) => { let y = now.getUTCFullYear(), dt = Date.UTC(y, m - 1, d); if (dt < now.getTime() - 864e5 * 0.5) dt = Date.UTC(y + 1, m - 1, d); const k = Math.round((dt - now.getTime()) / 864e5); if (k >= 0 && k <= n) out.push({ t: nm, in: k, dt: `${d}/${m}`, m, d }); }); return out.sort((a, b) => a.in - b.in); }
function portOccPast(n) { const now = isoToDate(todayIso()).getTime(), out = []; PF_OCC.forEach(([m, d, nm]) => { const y = new Date(now).getUTCFullYear(); [y, y - 1].forEach(yy => { const k = Math.round((now - Date.UTC(yy, m - 1, d)) / 864e5); if (k > 0 && k <= n) out.push({ t: nm, ago: k }); }); }); return out; }
function portOccCard() {
  const L = portOccUpcoming(30), act = PO().doms.find(d => d.id === 'act'); if (!L.length) return '';
  return `<div class="pf-occ">${L.map(o => { const has = act && act.pr.some(p => normName(p.t) === normName(o.t)); return `<div class="pf-oc"><span class="pf-od">${o.in === 0 ? 'اليوم' : o.in === 1 ? 'غداً' : 'بعد ' + o.in + ' يوماً'}<small>${o.dt}</small></span><b>${esc(o.t)}</b>${has ? '<em>✓ في الملف</em>' : `<button type="button" class="btn sm" data-pa="occAdd" data-t="${esc(o.t)}">＋ برنامج في النشاط</button>`}</div>`; }).join('')}</div>`;
}
function portOccAlerts(add) {
  try { if (IS_ADULT || !S.port) return; const act = PO().doms.find(d => d.id === 'act'); portOccUpcoming(7).forEach(o => add('warn', `📅 ${o.in === 0 ? 'اليوم' : o.in === 1 ? 'غداً' : 'بعد ' + o.in + ' أيام'}: ${o.t} (${o.dt}) — أعدّ برنامجه وكلّف رائده، ثم وثّق شاهده في ملف الإنجاز.`, 'port'));
    if (act) portOccPast(10).forEach(o => { const pi = act.pr.findIndex(p => normName(p.t) === normName(o.t)); if (pi >= 0 && !PO().files.some(f => f.dom === 'act' && f.prog === pi)) add('warn', `📎 مرّ ${o.t} قبل ${o.ago} أيام ولم يُرفع شاهده بعد — قل للمساعد: «سجّل شاهد ${o.t}».`, 'port'); }); } catch (e) { }
}

/* ---------- ٧) التقاط الشاهد بالأمر (صوت/كتابة): الوصف يصبح اسم الملف فيُصنَّف تلقائياً ---------- */
function portCapture(desc) {
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*,.pdf,.doc,.docx,.xls,.xlsx'; i.multiple = true; i.style.display = 'none'; document.body.appendChild(i);
  i.onchange = () => { const fs = [...i.files].map((f, k) => { const ext = (f.name.split('.').pop() || 'jpg').toLowerCase(); return new File([f], `${desc}${i.files.length > 1 ? ' ' + (k + 1) : ''} - ${todayIso()}.${ext}`, { type: f.type }); }); i.remove(); if (fs.length) pfAdd(fs, 'auto', -2); };
  i.click();
}

/* ---------- الأحداث ---------- */
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset) return;
  if (el.dataset.pa === 'tarteeb' && el.files[0]) { portTarteeb(el.files[0]); el.value = ''; } });
document.addEventListener('input', e => { const el = e.target.closest && e.target.closest('[data-pk^="out."]'); if (!el || TAB !== 'port') return; const k = el.dataset.pk, O = portOutD();
  const m = k.match(/^out\.(t|q)\.(natS|locS)$/); if (m) { const p = el.value.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).match(/(\d+)\s*[\/من]+\s*(\d+)/); O[m[1]][m[2] === 'natS' ? 'nat' : 'loc'] = p ? [+p[1], +p[2]] : null; delete O[m[1]][m[2] === 'natS' ? 'natP' : 'locP']; delete O[m[1]][m[2]]; }
  else { const m2 = k.match(/^out\.(t|q)\.y\.(\d+)$/); if (m2) { const v = el.value.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d.]/g, ''); if (v === '') delete O[m2[1]].y[m2[2]]; else O[m2[1]].y[m2[2]] = +v; } } }, true);
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pa]'); if (!b || TAB !== 'port') return; const a = b.dataset.pa, P = PO();
  if (a === 'outYDel') { const O = portOutD(), y = b.dataset.y, old = [O.t.y[y], O.q.y[y]]; delete O.t.y[y]; delete O.q.y[y]; save(); render(); pfToastU('حُذف العام ' + y, () => { O.t.y[y] = old[0]; O.q.y[y] = old[1]; save(); render(); }); }
  if (a === 'outClr') { const P = PO(), old = JSON.stringify(P.out); P.out = null; save(); render(); pfToastU('فُرّغ الجدول', () => { P.out = JSON.parse(old); save(); render(); }); }
  if (a === 'outYear') { const O = portOutD(), ys = [...Object.keys(O.t.y), ...Object.keys(O.q.y)].map(Number), y = ys.length ? Math.max(...ys) + 1 : (parseInt(P.year) || 1448); O.t.y[y] = O.t.y[y] ?? ''; save(); render(); }
  if (a === 'recAdd') { const d = P.doms.find(x => x.id === 'out'); if (!d) return; let n = 0; portAdvice().rec.forEach(t => { if (!d.pr.some(p => normName(p.t) === normName(t))) { d.pr.push({ t, n: '', who: '' }); n++; } }); save(); render(); toast(n ? `أُضيفت ${n} برامج إلى «نواتج التعلم»` : 'التوصيات موجودة مسبقاً'); }
  if (a === 'occAdd') { const d = P.doms.find(x => x.id === 'act'); if (d && !d.pr.some(p => normName(p.t) === normName(b.dataset.t))) { d.pr.push({ t: b.dataset.t, n: '', who: '' }); save(); render(); toast(`أُضيف «${b.dataset.t}» إلى برامج النشاط — حدّد مسؤوله ووثّق شاهده`); } }
  if (a === 'goSec') portGoCard(b.dataset.k);
  if (a === 'show') portShow();
  if (a === 'weekly') { const w = portWeekly(); openPreview(w.groups, fname('التقرير الأسبوعي')); }
  if (a === 'weeklyWa') { const w = portWeekly(); window.open('https://wa.me/?text=' + encodeURIComponent(w.txt), '_blank'); }
});
