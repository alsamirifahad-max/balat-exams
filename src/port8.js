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
/* ===== 🔄 قبل وبعد — تلقائي ومرن: مقارنات بالأرقام من نواتجك الحقيقية، وأزواج صور من شواهدك، وكل شيء قابل للتعديل ===== */
const pfBAok = x => x.k === 'num' ? x.bv !== '' && x.bv != null && x.av !== '' && x.av != null : !!(x.b && x.a);
const pfNumF = v => { const n = +String(v).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)); return isNaN(n) ? null : n; };
/* الاقتراحات: (١) مؤشرات القدرات والتحصيلي من أول سنة لآخر سنة (٢) صور تحمل «قبل/بعد» في اسمها أو نصها (٣) برامج التحسين المادي التي لها صورتان أو أكثر */
function portBASug() {
  const P = PO(), out = [], have = new Set((P.ba || []).map(x => x.k === 'num' ? 'num:' + x.src : 'img:' + x.b + '|' + x.a));
  [['t', 'التحصيلي (علمي)'], ['q', 'القدرات (علمي)']].forEach(([k, nm]) => { const S0 = portOutStats(k); if (!S0 || S0.ys.length < 2 || have.has('num:' + k)) return; const d = S0.dAll;
    out.push({ k: 'num', src: k, t: `نتائج ${nm}: من ${S0.ys[0]} إلى ${S0.ys[S0.ys.length - 1]}هـ`, bv: S0.v[0], bl: `عام ${S0.ys[0]}هـ`, av: S0.last, al: `عام ${S0.ys[S0.ys.length - 1]}هـ`, n: d > 0 ? `تحسّن بمقدار ${d} نقطة خلال ${S0.ys.length - 1 === 1 ? 'سنة واحدة' : S0.ys.length - 1 === 2 ? 'سنتين' : (S0.ys.length - 1) + ' سنوات'}` : d < 0 ? `انخفاض ${Math.abs(d)} نقطة — مؤشر لخطة التحسين` : 'ثبات في الأداء', dom: 'out', up: d > 0 }); });
  const im = P.files.filter(f => pfIsImgRec(f) || /pdf/i.test((f.type || '') + f.name)), cue = (f, re) => re.test(normName((f.name || '') + ' ' + (f.txt || '').slice(0, 300)));
  const B = im.filter(f => cue(f, /(^|[\s_\-(])قبل($|[\s_\-)0-9.])|before/i)), A = im.filter(f => cue(f, /(^|[\s_\-(])بعد($|[\s_\-)0-9.])|after/i)), used = new Set((P.ba || []).flatMap(y => y.k === 'num' ? [] : [y.b, y.a]).filter(Boolean));
  B.filter(b => !used.has(b.id)).forEach(b => { const st = normName(b.name).replace(/قبل|before|\.[a-z]+$/gi, '').trim(); const a = A.filter(x => !used.has(x.id) && x.id !== b.id).sort((x, y) => (x.dom === b.dom && x.prog === b.prog ? -1 : 0) - (y.dom === b.dom && y.prog === b.prog ? -1 : 0) || pfScore(pfToks(st), y.name) - pfScore(pfToks(st), x.name))[0]; if (!a || have.has('img:' + b.id + '|' + a.id)) return; used.add(a.id);
    const d = P.doms.find(z => z.id === a.dom), pr = d && d.pr[a.prog]; out.push({ k: 'img', b: b.id, a: a.id, t: pr ? pr.t : String(b.name).replace(/\.[^.]+$/, '').replace(/قبل/g, '').trim(), n: d && pr ? portImp(d, pr, 1) : '', dom: a.dom, why: 'اسم الصورة يحدد «قبل» و«بعد»' }); });
  P.doms.forEach(d => d.pr.forEach((p, pi) => { if (!/تحسين|تهيئ|صيان|تجهيز|مرافق|نظاف|تطوير|ترميم|تشجير/.test(normName(p.t || '')) && d.id !== 'env') return;
    const L = im.filter(f => f.dom === d.id && f.prog === pi && pfIsImgRec(f) && !used.has(f.id)).sort((x, y) => pfWhen(x) - pfWhen(y)); if (L.length < 2) return; const b = L[0], a = L[L.length - 1]; if (have.has('img:' + b.id + '|' + a.id)) return;
    out.push({ k: 'img', b: b.id, a: a.id, t: p.t, n: portImp(d, p, 1), dom: d.id, why: 'أقدم صورة وأحدث صورة في البرنامج' }); }));
  return out.slice(0, 6);
}

/* ===== 🔗 الربط الذاتي لقبل/بعد =====
   ١) المطابقة الدلالية: عنوان المقارنة ↔ اسم الصورة ونصها واسم برنامجها ومجالها
   ٢) الزمن الحقيقي: تاريخ التصوير من بيانات الصورة (EXIF) ثم تاريخ الملف ثم تاريخ الرفع — الأقدم «قبل» والأحدث «بعد»
   ٣) الإشارات الصريحة: «قبل/بعد» في الاسم أو النص تتقدّم على الزمن
   ٤) التطابق البصري: «بعد» تُختار لأنها تصوّر المكان نفسه (بنية الحواف وتكوين اللقطة) لا مجرد صورة من البرنامج
   اختيارك اليدوي لا يُمَس أبداً؛ الربط يملأ الفارغ فقط أو يُعاد بزر «🪄 ربط تلقائي». */
async function pfExifDate(file) { try { if (!/jpe?g/i.test((file.type || '') + (file.name || ''))) return 0; const b = new DataView(await file.slice(0, 196608).arrayBuffer()); if (b.getUint16(0) !== 0xFFD8) return 0; let o = 2;
  while (o < b.byteLength - 10) { const m = b.getUint16(o), L = b.getUint16(o + 2);
    if (m === 0xFFE1 && b.getUint32(o + 4) === 0x45786966) { const t = o + 10, le = b.getUint16(t) === 0x4949, g16 = p => b.getUint16(p, le), g32 = p => b.getUint32(p, le);
      const rd = ifd => { const n = g16(t + ifd), out = {}; for (let i = 0; i < n && i < 400; i++) { const e = t + ifd + 2 + i * 12; out[g16(e)] = e; } return out; };
      const I0 = rd(g32(t + 4)); let de = null; if (I0[0x8769]) { const ex = rd(g32(I0[0x8769] + 8)); de = ex[0x9003] || ex[0x9004]; } if (!de) de = I0[0x0132]; if (!de) return 0;
      const off = g32(de + 8); let s = ''; for (let i = 0; i < 19; i++) s += String.fromCharCode(b.getUint8(t + off + i));
      const q = s.match(/(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/); return q && +q[1] > 1990 ? new Date(+q[1], +q[2] - 1, +q[3], +q[4], +q[5], +q[6]).getTime() : 0; }
    if ((m & 0xFF00) !== 0xFF00) break; o += 2 + L; } } catch (e) { } return 0; }
let PF_DTQ = null;
function pfBADates() { if (PF_DTQ) return PF_DTQ; const P = PO(), L = P.files.filter(f => pfIsImgRec(f) && f.dt == null);
  if (!L.length) return Promise.resolve(); PF_DTQ = (async () => { for (const f of L.slice(0, 120)) { try { const bl = await pfGet(f.id); f.dt = bl ? await pfExifDate(bl) : 0; if (!f.lm && bl && bl.lastModified) f.lm = bl.lastModified; } catch (e) { f.dt = 0; } } save(); PF_DTQ = null; })(); return PF_DTQ; }
const pfWhen = f => f.dt || f.lm || f.ts || 0;
const PF_SIG = {};
async function pfSig(id) { if (PF_SIG[id] !== undefined) return PF_SIG[id]; const u = pfAnyImg(id); if (!u) return (PF_SIG[id] = null);
  const im = new Image(); await new Promise(r => { im.onload = im.onerror = r; im.src = u; }); if (!im.naturalWidth) return (PF_SIG[id] = null);
  const N = 28, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'); x.drawImage(im, 0, 0, N, N); const d = x.getImageData(0, 0, N, N).data, g = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) g[i] = .299 * d[i * 4] + .587 * d[i * 4 + 1] + .114 * d[i * 4 + 2];
  const M = N - 2, v = new Float32Array(M * M * 2); let k = 0; /* بنية الحواف واتجاهها فقط — تتجاهل الإضاءة والألوان التي تتغير بعد التحسين */
  for (let yy = 1; yy < N - 1; yy++) for (let xx = 1; xx < N - 1; xx++) { const p = yy * N + xx, gx = g[p + 1] - g[p - 1], gy = g[p + N] - g[p - N]; const mg = Math.hypot(gx, gy) || 1e-6; v[k++] = gx * Math.abs(gx) / mg; v[k++] = gy * Math.abs(gy) / mg; }
  let mu = 0; v.forEach(z => mu += z); mu /= v.length; let sd = 0; v.forEach(z => sd += (z - mu) ** 2); sd = Math.sqrt(sd / v.length) || 1; for (let i = 0; i < v.length; i++) v[i] = (v[i] - mu) / sd; return (PF_SIG[id] = v); }
/* التشابه بعد تمويه بسيط للتسامح مع اختلاف زاوية التصوير قليلاً */
const pfSimV = (a, b) => { if (!a || !b) return 0; let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s / a.length; };
const pfCueB = f => /(^|[\s_\-(])قبل($|[\s_\-)0-9.])|before/i.test(normName((f.name || '') + ' ' + (f.txt || '').slice(0, 300))), pfCueA = f => /(^|[\s_\-(])بعد($|[\s_\-)0-9.])|after/i.test(normName((f.name || '') + ' ' + (f.txt || '').slice(0, 300)));
async function pfBAMatch(x, i) {
  const P = PO(), used = new Set((P.ba || []).flatMap((y, j) => j === i || y.k === 'num' ? [] : [y.b, y.a]).filter(Boolean));
  let C = P.files.filter(f => pfIsImgRec(f) && !used.has(f.id)); if (C.length < 2 && !(x.b || x.a)) return null;
  const anc = x.mb && x.b ? P.files.find(f => f.id === x.b) : x.ma && x.a ? P.files.find(f => f.id === x.a) : null;
  const STP = new Set(pfToks('المدرسة المدرسية مدرسي مدرسية تحسين تطوير برنامج برامج الطلاب الطالب المعلمين تفعيل تنفيذ مشروع قبل بعد العام الدراسي خلال')), T = new Set([...pfToks(x.t || '')].filter(w => !STP.has(w))), lbl = f => { const d = P.doms.find(z => z.id === f.dom), pr = d && d.pr[f.prog]; return (f.name || '') + ' ' + (f.txt || '').slice(0, 400) + ' ' + (pr ? pr.t + ' ' + pr.t : '') + ' ' + (d ? d.t : ''); };
  const sc = f => (T.size ? pfScore(T, lbl(f)) : 0) + (x.dom && f.dom === x.dom ? 1.5 : 0);
  const G = {}; C.forEach(f => { const k = f.dom + '|' + f.prog; (G[k] = G[k] || []).push(f); });
  let key; if (anc) key = anc.dom + '|' + anc.prog;
  else { const R = Object.entries(G).filter(([, L]) => L.length >= 2).map(([k, L]) => [k, Math.max(...L.map(sc)) + L.reduce((a, f) => a + sc(f), 0) / L.length / 3]).sort((a, b) => b[1] - a[1]);
    if (R.length && R[0][1] >= 2) key = R[0][0];
    else { const L = C.map(f => [f, sc(f)]).filter(z => z[1] >= 2).sort((a, b) => b[1] - a[1]).map(z => z[0]);
      if (L.length >= 2) { G.__ = L.slice(0, 8); key = '__'; }
      else { /* لا تطابق نصي: أقرب برنامج تحسين مادي له صورتان فأكثر، وإلا أي برنامج — ويُنبَّه للتأكد */
        const imp = k => { const [di, pi] = k.split('|'), d = P.doms.find(z => z.id === di), pr = d && d.pr[+pi]; return (/تحسين|تهيي|صيان|تجهيز|مرافق|نظاف|تطوير|ترميم|تشجير|بيي/.test(normName(pr ? pr.t : '')) ? 2 : 0) + (di === 'env' ? 1 : 0); };
        const K = Object.keys(G).filter(k => G[k].length >= 2).sort((p, q) => imp(q) - imp(p) || G[q].length - G[p].length); if (!K.length) return null; key = K[0]; x.__guess = 1; } } }
  let L = (G[key] || []).slice(); if (anc && !L.some(f => f.id === anc.id)) L.push(anc); if (L.length < 2) return null;
  L.sort((p, q) => pfWhen(p) - pfWhen(q));
  let b, a, why;
  if (anc && x.mb) { b = anc; } else if (anc && x.ma) { a = anc; }
  if (!b) { const cb = L.filter(f => f !== a && pfCueB(f)); b = cb[0] || (a ? L.filter(f => f !== a && pfWhen(f) <= pfWhen(a))[0] : null) || L.find(f => f !== a); }
  if (!a) { const ca = L.filter(f => f !== b && pfCueA(f)); if (ca.length) { a = ca[ca.length - 1]; why = 'اسم الصورة يحدد «بعد»'; }
    else { const sb = await pfSig(b.id), rest = L.filter(f => f !== b && pfWhen(f) >= pfWhen(b)), pool = rest.length ? rest : L.filter(f => f !== b); let best = null, bs = -9;
      for (const f of pool) { const sv = pfSimV(sb, await pfSig(f.id)), s = sv + (pfWhen(f) > pfWhen(b) ? .15 : 0) + (pfWhen(f) === pfWhen(pool[pool.length - 1]) ? .05 : 0); if (s > bs) { bs = s; best = f; } } a = best; why = bs > .25 ? 'اللقطة نفسها للمكان قبل التحسين وبعده' : 'أقدم صورة وأحدث صورة'; } }
  if (!b || !a || b === a) return null;
  if (!pfCueB(b) && !pfCueA(a) && pfWhen(b) > pfWhen(a)) [b, a] = [a, b];
  const d = P.doms.find(z => z.id === b.dom), pr = d && d.pr[b.prog];
  const g = x.__guess; delete x.__guess;
  return { g, b: b.id, a: a.id, dom: b.dom, t: pr && !g ? pr.t : '', n: d && pr && !g ? portImp(d, pr, 1) : '', why: (why || (pfCueB(b) ? 'اسم الصورة يحدد «قبل»' : 'الترتيب الزمني للتصوير')) + (g ? ' — أقرب صورتين متاحتين، تأكد منهما' : '') };
}
async function pfBAAuto(i, force, quiet) { const P = PO(), x = (P.ba || [])[i]; if (!x || x.k === 'num') return false; await pfBADates();
  const keep = { b: x.mb ? x.b : force ? '' : x.b, a: x.ma ? x.a : force ? '' : x.a }; const y = Object.assign({}, x, keep); if (keep.b && keep.a) return false;
  const m = await pfBAMatch(y, i); if (!m) { if (!quiet) toast('لم أجد صورتين مترابطتين لهذا العنوان — اختر يدوياً أو غيّر العنوان', true); return false; }
  if (!keep.b) x.b = m.b; if (!keep.a) x.a = m.a; if (!x.dom && !m.g) x.dom = m.dom; if (!(x.t || '').trim() && m.t) x.t = m.t; if (!(x.n || '').trim() && m.n) x.n = m.n; x.why = m.why;
  for (const id of [x.b, x.a]) if (id && !PF_MED[id]) { try { const u = await pfImgData(id, 1400); if (u) PF_MED[id] = u; } catch (e) { } }
  save(); render(); if (!quiet) toast(`🔗 رُبطت «قبل» و«بعد» تلقائياً — ${m.why}`); return true; }
function portBASlides() {
  const P = PO(); return (P.ba || []).map((x, i) => ({ x, i })).filter(o => pfBAok(o.x)).map(({ x, i }) => { const d = P.doms.find(z => z.id === x.dom), c = d ? d.c : '#0f766e';
    if (x.k === 'num') { const bv = pfNumF(x.bv), av = pfNumF(x.av), mx = Math.max(bv || 0, av || 0) || 1, lo = Math.min(bv || 0, av || 0) * .9, hb = v => mx - lo > 0 ? 30 + 55 * ((v || 0) - lo) / (mx - lo) : 60, df = bv != null && av != null ? +(av - bv).toFixed(2) : null, up = df > 0;
      return `<h2 class="ps-h" data-pe="ba.${i}.t">${esc(x.t || 'قبل وبعد')}</h2><div class="pbn" style="--c:${c}">
        <div class="pbn-c b"><small>قبل</small><b data-pe="ba.${i}.bv">${esc(String(x.bv))}</b><em data-pe="ba.${i}.bl">${esc(x.bl || '')}</em><i style="--h:${hb(bv).toFixed(1)}%"></i></div>
        <div class="pbn-m"><span class="${up ? 'up' : df < 0 ? 'dn' : ''}">${df == null ? '' : (up ? '▲ +' : df < 0 ? '▼ ' : '') + df}</span><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></div>
        <div class="pbn-c a"><small>بعد</small><b data-pe="ba.${i}.av">${esc(String(x.av))}</b><em data-pe="ba.${i}.al">${esc(x.al || '')}</em><i style="--h:${hb(av).toFixed(1)}%"></i></div></div>${x.n ? `<p class="pba-n" data-pe="ba.${i}.n">✨ ${esc(x.n)}</p>` : ''}`; }
    const ib = pfAnyImg(x.b), ia = pfAnyImg(x.a);
    return `<h2 class="ps-h" data-pe="ba.${i}.t">${esc(x.t || 'قبل وبعد')}</h2><div class="pba" style="--c:${c}"><figure class="pba-f b"><div class="pba-i pfcv"><img class="pfc" src="${ib}" alt=""></div><figcaption>قبل</figcaption></figure>
      <div class="pba-m"><span><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></span></div><figure class="pba-f a"><div class="pba-i pfcv"><img class="pfc" src="${ia}" alt=""></div><figcaption>بعد</figcaption></figure></div>${x.n ? `<p class="pba-n" data-pe="ba.${i}.n">✨ ${esc(x.n)}</p>` : ''}`; });
}
function portBACard() {
  const P = PO(), L = P.ba || [], im = pfImgList(), SG = portBASug();
  const pick = (i, k) => { const f = P.files.find(z => z.id === L[i][k]), u = f && pfAnyImg(f.id); return `<button type="button" class="pf-bat${u ? ' on' : ''}" data-pa="baPick" data-i="${i}" data-k="${k}"${u ? ` style="background-image:url(${u})"` : ''}>${u ? `<span>${esc(String(f.name).replace(/\.[^.]+$/, '').slice(0, 34))} · تغيير</span>` : '<span>🖼️ المس لاختيار صورة</span>'}</button>`; };
  const doms = `<option value="">المجال (للون)</option>${P.doms.map(d => `<option value="${d.id}">${esc(d.ic + ' ' + d.t)}</option>`).join('')}`;
  const sug = SG.length ? `<div class="pf-bas"><b>🪄 مقارنات جاهزة من بياناتك — المس «＋» لإضافتها</b>${SG.map((o, j) => { const ub = o.k === 'img' && pfAnyImg(o.b), ua = o.k === 'img' && pfAnyImg(o.a);
      return `<div class="pf-basi"><div class="pf-basv">${o.k === 'num' ? `<span class="n">${o.bv}</span><i>←</i><span class="n ${o.up ? 'up' : 'dn'}">${o.av}</span>` : `<span class="t"${ub ? ` style="background-image:url(${ub})"` : ''}></span><i>←</i><span class="t"${ua ? ` style="background-image:url(${ua})"` : ''}></span>`}</div><div class="pf-bast"><b>${esc(o.t)}</b><small>${o.k === 'num' ? '📈 من نتائج «ترتيب» الحقيقية' : '🖼️ ' + esc(o.why)}${o.n ? ' · ' + esc(o.n) : ''}</small></div><button type="button" class="btn sm pri" data-pa="baSug" data-j="${j}">＋</button></div>`; }).join('')}${SG.length > 1 ? '<button type="button" class="btn sm" data-pa="baSugAll">＋ أضف كل المقترحات</button>' : ''}</div>` : '';
  return `${sug}${L.map((x, i) => `<div class="pf-ba${pfBAok(x) ? '' : ' inc'}"><div class="pf-bah"><span class="pf-bak">${x.k === 'num' ? '📈 بالأرقام' : '🖼️ بالصور'}</span><input class="in" data-pk="ba.${i}.t" value="${esc(x.t || '')}" placeholder="العنوان: مثال — تحسين المكتبة المدرسية"><select class="in sm pf-bad" data-pk="ba.${i}.dom">${doms.replace(`value="${x.dom}"`, `value="${x.dom}" selected`)}</select>${x.k !== 'num' ? `<button type="button" class="pmv" data-pa="baAuto" data-i="${i}" title="ربط تلقائي">🪄</button>${x.b && x.a ? `<button type="button" class="pmv" data-pa="baSwap" data-i="${i}" title="تبديل قبل وبعد">⇄</button>` : ''}` : ''}<button type="button" class="pmv" data-pa="baDel" data-i="${i}" title="حذف">✕</button></div>
    ${x.k === 'num' ? `<div class="pf-bag"><div><small>قبل</small><input class="in pf-ban" data-pk="ba.${i}.bv" value="${esc(x.bv ?? '')}" placeholder="القيمة" inputmode="decimal"><input class="in sm" data-pk="ba.${i}.bl" value="${esc(x.bl || '')}" placeholder="الوصف: عام 1444هـ"></div><div><small>بعد</small><input class="in pf-ban" data-pk="ba.${i}.av" value="${esc(x.av ?? '')}" placeholder="القيمة" inputmode="decimal"><input class="in sm" data-pk="ba.${i}.al" value="${esc(x.al || '')}" placeholder="الوصف: عام 1446هـ"></div></div>`
      : `<div class="pf-bag"><div><small>قبل</small>${pick(i, 'b')}</div><div><small>بعد</small>${pick(i, 'a')}</div></div>`}
    ${x.k !== 'num' && x.why && x.b && x.a ? `<small class="pf-bawhy">🔗 ربط تلقائي: ${esc(x.why)}${x.mb || x.ma ? ' · مع اختيارك اليدوي' : ''}</small>` : ''}<input class="in" data-pk="ba.${i}.n" value="${esc(x.n || '')}" placeholder="ما الذي تغيّر؟ (اختياري) — مثال: قاعة مجهزة بالتقنية بدل قاعة تقليدية">${pfBAok(x) ? '' : `<small class="pf-bainc">${x.k !== 'num' ? '✍️ اكتب العنوان وسأربط «قبل» و«بعد» تلقائياً، أو المس 🪄 — أو اختر الصورتين يدوياً' : '⚠️ أكمل الطرفين ليظهر في الملف'}</small>`}</div>`).join('')}
    <div class="acts wrap"><button type="button" class="btn pri" data-pa="baAdd">＋ مقارنة بالصور</button><button type="button" class="btn" data-pa="baAddN">＋ مقارنة بالأرقام</button></div>${im.length ? '' : '<p class="hint">لمقارنة بالصور ارفع صور «قبل» و«بعد» ضمن الشواهد (تسميتها «قبل…» و«بعد…» تجعل النظام يقترحها تلقائياً).</p>'}`;
}
/* منتقي صور مرئي مصنّف بالمجالات بدل قائمة الأسماء */
function pfBAPick(i, k) { const P = PO(), im = pfImgList(); let ov = document.getElementById('pfBAp'); if (!ov) { ov = document.createElement('div'); ov.id = 'pfBAp'; document.body.appendChild(ov); } ov.hidden = false;
  const tile = f => { const u = pfAnyImg(f.id); return `<button type="button" class="pfg-it" data-bp="${f.id}"><span class="pfg-th"${u ? ` style="background-image:url(${u})"` : ''}>${u ? '' : PF_IC(f.type || f.name)}</span><span class="pfg-nm">${esc(String(f.name).replace(/\.[^.]+$/, ''))}</span></button>`; };
  const G = P.doms.map(d => [d, im.filter(f => f.dom === d.id)]).filter(x => x[1].length);
  ov.innerHTML = `<div class="pmv-box"><div class="pmv-hd"><div class="pmv-tt"><b>🖼️ اختر صورة «${k === 'b' ? 'قبل' : 'بعد'}»</b><small>من شواهدك مصنّفةً بالمجالات</small></div><button type="button" class="pfr-x" data-bp="x">✕</button></div><div class="pmv-b">${G.map(([d, L]) => `<div class="pmv-sec"><b style="color:${d.c}">${d.ic} ${esc(d.t)}</b><div class="pfg-g pf-bapg">${L.map(tile).join('')}</div></div>`).join('') || '<p class="hint">لا توجد صور بعد</p>'}</div></div>`;
  ov.onclick = e => { const b = e.target.closest('[data-bp]'); if (!b && e.target !== ov) return; ov.hidden = true; if (!b || b.dataset.bp === 'x') return; const x = P.ba[i]; x[k] = b.dataset.bp; x['m' + k] = 1; const f = P.files.find(z => z.id === b.dataset.bp); if (f && !x.dom) x.dom = f.dom;
    if (!(x.t || '').trim() && f) { const d = P.doms.find(z => z.id === f.dom), pr = d && d.pr[f.prog]; if (pr) x.t = pr.t; } if (!(x.n || '').trim() && x.b && x.a && f) { const d = P.doms.find(z => z.id === f.dom), pr = d && d.pr[f.prog]; if (pr) x.n = portImp(d, pr, 1); } save(); render(); if (!(x.b && x.a)) pfBAAuto(i, false, true).then(ok => { if (ok) toast('🔗 أكملتُ الطرف الآخر تلقائياً من الصور نفسها للمكان — غيّره إن شئت'); }); }; }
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
/* توسيع دلالي لنص الهدف: «بيئة آمنة» تعني الأمن والسلامة والإخلاء والصيانة، و«شراكة» تعني الأسرة والمجتمع... */
const PF_GEXP = [[/امن|سلام/, 'الامن السلامه الاخلاء الطوارئ'], [/بيي/, 'البيئه المدرسيه المرافق الصيانه النظافه الفصول المعامل الصحه'], [/شراك|مجتمعي|المحلي|الاسر|اسره|اولياء/, 'الشراكه المجتمعيه المجتمع المحلي الاسره'], [/انضباط|قيم|سلوك/, 'الانضباط السلوك المواظبه القيم الوقائيه'], [/نواتج|تحصيل/, 'نتائج الاختبارات العلاجيه الاثرائيه القدرات التحصيلي'], [/مسار/, 'الارشاد الجامعي المسارات التخصصات والجامعات'], [/(التطوير|النمو|التنميه) المهني/, 'الدورات مجتمعات التعلم المهنيه الزيارات المتبادله الدروس التطبيقيه'], [/تدريس|ممارس/, 'استراتيجيات التدريس التعلم النشط التقويم البنايي التخطيط']];
/* مطابقة الأهداف بالبرامج: جذور مباشرة فقط (دون المقلوبة الخاصة بنصوص PDF) ودون الكلمات العامة، فلا تتولد روابط عشوائية */
const PF_GSTOP = new Set(['مدرس', 'طالب', 'طلاب', 'تحسين', 'تطوير', 'تعزيز', 'تفعيل', 'برنامج', 'برامج', 'بناء', 'نقل', 'عل', 'في', 'من', 'مع', 'مناسب', 'يساعد', 'اختيا', 'نظام', 'مستدا']);
const pfGT = t => { const L = new Set(); normName(String(t || '').replace(/[^\p{L}\s]+/gu, ' ')).split(' ').filter(w => w.length > 1).forEach(w => { const st = pfStem(w); if (st.length > 1 && !PF_GSTOP.has(st)) L.add(st); }); return L; };
const pfGS = (A, txt) => { let n = 0; pfGT(txt).forEach(w => { if (A.has(w)) n += w.length > 3 ? 2 : 1; }); return n; };
function pfGoalExp(t) { const n = normName(t || ''); return PF_GEXP.filter(([r]) => r.test(n)).map(x => x[1]).join(' '); }
function portGmapLinks() {
  const P = PO(), D = portDoms(), G2 = P.goals.map((g, i) => ({ g, i })).filter(o => (o.g.t || '').trim()).slice(0, 8), PR = [];
  D.forEach(d => d.pr.forEach((p, pi) => { if ((p.t || '').trim()) PR.push({ k: d.id + '|' + pi, d, p, pi, toks: pfToks(p.t + ' ' + d.t + ' ' + (PF_DKW[d.id] || '')) }); }));
  return G2.map(({ g, i }) => { const man = P.gmap && P.gmap[i]; if (man) return { g, i, L: man.map(k => PR.find(x => x.k === k)).filter(Boolean) };
    const T = pfGT(g.t + ' ' + (g.d || '') + ' ' + pfGoalExp(g.t + ' ' + (g.d || ''))), sc = PR.map(x => ({ x, s: (2 * pfGS(T, x.p.t) + .5 * pfGS(T, x.d.t + ' ' + (PF_DKW[x.d.id] || ''))) + (P.files.some(f => f.dom === x.d.id && f.prog === x.pi) ? .5 : 0) })).filter(o => o.s >= 1.5).sort((a, b) => b.s - a.s);
    /* الهدف المركّب من فكرتين مختلفتين («بيئة آمنة» و«شراكة فاعلة»): لكل فكرة برنامجها الأقوى، فلا تُهمل إحداهما */
    const parts = String(g.t || '').split(/\s+و(?=[^\s])/).map(x => x.trim()).filter(x => x.length > 2);
    if (parts.length >= 2) { const ex = parts.map(pfGoalExp); if (ex.every(Boolean) && new Set(ex).size === ex.length) {
      const per = parts.map((pt, k) => { const Tk = pfGT(pt + ' ' + ex[k]); return PR.map(x => ({ x, s: (2 * pfGS(Tk, x.p.t) + .5 * pfGS(Tk, x.d.t + ' ' + (PF_DKW[x.d.id] || ''))) + (P.files.some(f => f.dom === x.d.id && f.prog === x.pi) ? .5 : 0) })).filter(o => o.s >= 1.5).sort((a, b) => b.s - a.s); });
      const pick = [], quota = parts.length === 2 ? [2, 1] : parts.map(() => 1);
      per.forEach((L, k) => L.filter(o => !pick.some(z => z.x.k === o.x.k)).slice(0, quota[k] || 1).forEach(o => pick.push(o)));
      if (pick.length) { sc.filter(o => !pick.some(z => z.x.k === o.x.k)).forEach(o => { if (pick.length < 3) pick.push(o); }); return { g, i, L: pick.slice(0, 3).map(o => o.x) }; } } }
    return { g, i, L: sc.slice(0, 3).map(o => o.x) }; });
}
function portGmapSlide() {
  const P = PO(), LK = portGmapLinks().filter(o => o.L.length); if (!LK.length) return '';
  /* كل هدف يُضمن له برامجه: توزيع دوري (برنامج من كل هدف بالتناوب) حتى ١٨ برنامجاً، فلا يبقى هدف بلا روابط */
  const progs = []; for (let r = 0; r < 3; r++) LK.forEach(o => { const x = o.L[r]; if (x && !progs.some(y => y.k === x.k) && progs.length < 18) progs.push(x); }); const PRS = progs.slice().sort((a, b) => LK.findIndex(o => o.L.some(z => z.k === a.k)) - LK.findIndex(o => o.L.some(z => z.k === b.k)));
  const W = 269, H = 146, gh = Math.min(22, (H - 4 * (LK.length - 1)) / LK.length), ph = Math.min(14, (H - 2.5 * (PRS.length - 1)) / PRS.length), gy = i => (H - (LK.length * gh + (LK.length - 1) * 4)) / 2 + i * (gh + 4), py = i => (H - (PRS.length * ph + (PRS.length - 1) * 2.5)) / 2 + i * (ph + 2.5);
  const col = i => PF_GC[i % PF_GC.length], gx = W - 82, px0 = 106; let paths = '';
  LK.forEach((o, gi) => o.L.forEach(x => { const pi = PRS.findIndex(y => y.k === x.k); if (pi < 0) return; const y1 = gy(gi) + gh / 2, y2 = py(pi) + ph / 2; paths += `<path d="M${gx} ${y1} C${gx - 50} ${y1} ${px0 + 50} ${y2} ${px0} ${y2}" fill="none" stroke="${col(gi)}" stroke-width="${Math.max(.9, ph * .12)}" opacity=".55"/>`; }));
  const nF = x => P.files.filter(f => f.dom === x.d.id && f.prog === x.pi).length;
  return `<h2 class="ps-h">خريطة الأثر: من الأهداف إلى البرامج والشواهد</h2><div class="pgm" style="height:${H}mm"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">${paths}</svg>
    <div class="pgm-h g">🎯 أهداف المدرسة</div><div class="pgm-h p">🧩 البرامج المنفذة · 📎 الشواهد</div>
    ${LK.map((o, i) => `<div class="pgm-g" style="top:${gy(i).toFixed(1)}mm;height:${gh.toFixed(1)}mm;--c:${col(i)}"><span>${i + 1}</span><b>${esc(o.g.t)}</b></div>`).join('')}
    ${PRS.map((x, i) => `<div class="pgm-p" style="top:${py(i).toFixed(1)}mm;height:${ph.toFixed(1)}mm;--c:${x.d.c}"><i></i><b style="font-size:${((t, h) => { const L = Math.max(t.length, 1), one = Math.min(9.5, 440 / L); return one >= 7.8 ? one : Math.max(6.6, Math.min(9.5, 880 / L, h / 1.08)); })(x.p.t || '', ph).toFixed(1)}pt">${esc(x.p.t)}</b>${nF(x) ? `<em>📎 ${nF(x)}</em>` : ''}</div>`).join('')}</div>`;
}
function portGmapCard() {
  const P = PO(), LK = portGmapLinks(), opts = portDoms().map(d => `<optgroup label="${esc(d.t)}">${d.pr.map((p, pi) => p.t ? `<option value="${d.id}|${pi}">${esc(p.t)}</option>` : '').join('')}</optgroup>`).join('');
  return `<p class="hint">رُبطت الأهداف بالبرامج تلقائياً حسب معناها — احذف أي رابط بـ✕ أو أضف برنامجاً لأي هدف.</p>${LK.map(o => `<div class="pf-gm"><b>🎯 ${esc(o.g.t)}${P.gmap && P.gmap[o.i] ? ' <small class="mut">(يدوي)</small>' : ''}</b><div class="pf-sug">${o.L.map(x => `<span class="pf-sg all">${esc(x.p.t)} <button type="button" data-pa="gmDel" data-g="${o.i}" data-k="${x.k}">✕</button></span>`).join('') || '<small>لا روابط</small>'}<select class="in sm" data-pa="gmAdd" data-g="${o.i}"><option value="">＋ ربط ببرنامج…</option>${opts}</select>${P.gmap && P.gmap[o.i] ? `<button type="button" class="pf-sg" data-pa="gmAuto" data-g="${o.i}">↺ تلقائي</button>` : ''}</div></div>`).join('') || '<p class="hint">أضف أهداف المدرسة أولاً من مرحلة «الهوية والفريق».</p>'}`;
}

/* ---------- ٥) ملخص المشرف ---------- */
function portExecData() {
  const P = PO(), V = portCovVals(), A = portAdvice(), TH = P.thumbs || {}; let rd = 0; try { rd = portReady().pct; } catch (e) { }
  const K = [[V.stu, 'طالباً', 'cap', '#0ea5e9'], [V.tch, 'معلماً', 'users', '#7c3aed'], [V.dom, 'مجالات', 'target', '#0f766e'], [V.prog, 'برنامجاً', 'star', '#f59e0b'], [V.exe, 'تنفيذاً', 'check', '#16a34a'], [V.ev, 'شاهداً', 'clip', '#db2777'], [V.ben, 'مستفيداً', 'heart', '#e11d48'], A.T && [A.T.last, 'تحصيلي علمي', 'chart', '#0284c7'], A.Q && [A.Q.last, 'قدرات علمي', 'chart', '#7c3aed'], [rd + '%', 'الجاهزية', 'award', '#ca8a04']].filter(x => x && x[0] && x[0] !== '0%').slice(0, 10);
  /* أقوى الشواهد من محرك التحليل: اختيارك ⭐ أولاً ثم الأعلى قوة مع تنويع المجالات */
  let best = []; try { best = pfIntel().top.filter(f => pfAnyImg(f.id) || (TH[f.id] || [])[0]); } catch (e) { } best = best.slice(0, 3); const pl = f => { const d = P.doms.find(z => z.id === f.dom); return d ? (f.prog >= 0 && d.pr[f.prog] ? d.pr[f.prog].t : d.t) : ''; };
  const str = (A.str || []).slice(0, 3); if (!str.length) str.push(`${pfNum(V.prog)} برنامجاً موثّقاً بـ${pfNum(V.ev)} شاهداً في ${V.dom} مجالات`);
  return { K, best, pl, str, u: portWebUrl(), img: f => pfAnyImg(f.id) || (TH[f.id] || [])[0] || '' };
}
function portExecSlide() {
  const X = portExecData(), K = X.K;
  return `<h2 class="ps-h">ملخص تنفيذي للمشرف</h2><div class="pex"><div class="pex-k" style="grid-template-columns:repeat(${K.length > 8 ? 5 : 4},minmax(0,1fr))">${K.map(([v, l, ic, c]) => `<div style="--c:${c}"><span>${ICO(ic, 18, c, 2.2)}</span><b>${typeof v === 'number' ? pfNum(v) : esc(v)}</b><small>${l}</small></div>`).join('')}</div>
    <div class="pex-r"><div class="pex-b"><b>⭐ أقوى الشواهد</b><div class="pex-e">${X.best.map(f => `<figure><div class="pfcv"${pfLnk(f)}><img class="pfc" src="${X.img(f)}" alt=""></div><figcaption>${esc((t => t.length > 44 ? t.slice(0, 42).replace(/\s+\S*$/, '') + '…' : t)(X.pl(f)))}</figcaption></figure>`).join('') || '<small>ميّز شواهدك بـ⭐ من معرض الشواهد</small>'}</div></div>
      <div class="pex-s"><b>✅ أبرز نقاط القوة</b>${X.str.map(x => `<p>${esc(x)}</p>`).join('')}${X.u ? `<div class="pex-q">${portQR(X.u, 70, '#0b3b5c')}<small>الملف التفاعلي كاملاً</small></div>` : ''}</div></div></div>`;
}

/* ---------- النسخة التفاعلية (الويب): بيانات الأقسام الجديدة مع صور مصغّرة خفيفة ---------- */
const pfSmall = (u, mx, q) => new Promise(res => { if (!u) return res(''); const im = new Image(); im.onload = () => { const k = Math.min(1, mx / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k)); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); try { res(c.toDataURL('image/jpeg', q || .7)); } catch (e) { res(''); } }; im.onerror = () => res(''); im.src = u; });
async function portWebExtra() {
  const P = PO(), on = k => portSecOn(k), fo = async (id, mx) => { const f = P.files.find(z => z.id === id); return { im: await pfSmall(pfAnyImg(id), mx || 420, .68), id: f && f.up ? id : '' }; }, o = { ord: portOrder() };
  if (on('team')) { o.team = P.team.filter(x => (x.n || '').trim()).map(x => ({ n: x.n, w: x.w || '' })); o.teamNote = P.teamNote || ''; }
  if (on('story')) { const S0 = portStoryData(); o.story = [['أين كنا', 'نقطة الانطلاق', S0.a, S0.ta, '#64748b'], ['ماذا صنعنا', 'العمل والإنجاز', S0.b, S0.tb, ''], ['أين وصلنا', 'الأثر والنتائج', S0.c, S0.tc, '']].map(([t, s0, L, x, c]) => ({ t, s: s0, x, c, L: L.map(r => [r[1], r[2]]) })); }
  if (on('ba')) { o.ba = []; for (const x of (P.ba || []).filter(pfBAok).slice(0, 8)) { const d = P.doms.find(z => z.id === x.dom); if (x.k === 'num') { o.ba.push({ k: 'num', t: x.t || 'قبل وبعد', n: x.n || '', c: d ? d.c : '', bv: String(x.bv), bl: x.bl || '', av: String(x.av), al: x.al || '' }); continue; } o.ba.push({ t: x.t || 'قبل وبعد', n: x.n || '', c: d ? d.c : '', b: await fo(x.b), a: await fo(x.a) }); } }
  if (on('voices')) o.voices = (P.voices || []).filter(v => (v.q || '').trim()).map(v => { const K = PF_VK[v.k] || PF_VK['طالب']; return { q: v.q, n: v.n || '', k: v.k || '', i: K[0], c: K[1] }; });
  if (on('gmap')) o.gmap = portGmapLinks().filter(x => x.L.length).map((x, i) => ({ t: x.g.t, d: x.g.d || '', c: PF_GC[i % PF_GC.length], L: x.L.map(y => ({ t: y.p.t, d: y.d.t, c: y.d.c, n: P.files.filter(f => f.dom === y.d.id && f.prog === y.pi).length })) }));
  if (on('intel')) { try { const X = await portIntelWeb(); if (X) o.intel = X; } catch (e) { } }
  if (on('std')) { try { const X = portStdWeb(); if (X) o.std = X; } catch (e) { } }
  if (on('rep')) { try { const R = portDoms().filter(d => portPrN(d) && pfRep(d)).map(d => ({ t: d.t, ic: d.ic, c: d.c, x: pfRep(d) })); if (R.length) o.rep = R; } catch (e) { } }
  if (on('exec')) { const E = portExecData(), best = []; for (const f of E.best) best.push(Object.assign({ t: E.pl(f) }, await fo(f.id, 480))); o.exec = { K: E.K.map(([v, l, , c]) => [typeof v === 'number' ? pfNum(v) : String(v), l, c]), best, str: E.str }; }
  return o;
}

/* ---------- PowerPoint: شرائح أصلية قابلة للتعديل لكل الأقسام الجديدة ---------- */
const pfImgDim = u => new Promise(res => { if (!u) return res(null); const im = new Image(); im.onload = () => res({ w: im.naturalWidth || 1, h: im.naturalHeight || 1 }); im.onerror = () => res(null); im.src = u; });
async function pfPptImg(s, u, x, y, bw, bh, o) { u = await pfToData(u); const d = await pfImgDim(u); if (!d) return false; const k = Math.min(bw / d.w, bh / d.h), w = d.w * k, hh = d.h * k;
  s.addImage(Object.assign({ data: u, x: x + (bw - w) / 2, y: y + (bh - hh) / 2, w, h: hh }, o || {})); return true; }
function portPptx8(X) {
  const { px, T0, base, qrPng, W, Hh, c1, c2, ac, h } = X, P = PO(), hx = c => h(String(c || '#0f766e')), R = px.ShapeType.roundRect;
  return {
    team: async () => { const L = P.team.filter(x => (x.n || '').trim()); if (!portSecOn('team') || (!L.length && !(P.teamNote || '').trim())) return;
      const s = base('فريق إعداد الملف'), lead = L[0], rest = L.slice(1), cols = rest.length <= 4 ? 2 : 3, w = Math.min(4, (W - 1.6 - (cols - 1) * .3) / cols), hh = .95;
      if (lead) { s.addShape(R, { x: W / 2 - 2.6, y: 1.45, w: 5.2, h: 1.1, fill: { color: ac }, rectRadius: .15 }); if (lead.w) T0(s, lead.w, W / 2 - 2.6, 1.5, 5.2, { h: .4, fontSize: 12, bold: true, color: c2, align: 'center' }); T0(s, lead.n, W / 2 - 2.6, lead.w ? 1.88 : 1.6, 5.2, { h: .55, fontSize: 20, bold: true, color: c2, align: 'center' }); }
      const tot = cols * w + (cols - 1) * .3, x0 = (W + tot) / 2;
      rest.forEach((x, i) => { const r = Math.floor(i / cols), n = Math.min(cols, rest.length - r * cols), off = (cols - n) * (w + .3) / 2, xx = x0 - off - (i % cols + 1) * w - (i % cols) * .3, y = 2.85 + r * (hh + .25);
        s.addShape(R, { x: xx, y, w, h: hh, fill: { color: c2 }, rectRadius: .12 }); if (x.w) T0(s, x.w, xx, y + .05, w, { h: .38, fontSize: 11, color: 'CBD5E1', align: 'center' }); T0(s, x.n, xx, y + (x.w ? .4 : .2), w, { h: .5, fontSize: 16, bold: true, color: 'FFFFFF', align: 'center' }); });
      if ((P.teamNote || '').trim()) T0(s, P.teamNote, 1, Hh - 1.5, W - 2, { h: .8, fontSize: 13, color: '475569', align: 'center' }); },
    story: async () => { if (!portSecOn('story')) return; const S0 = portStoryData(), s = base('رحلتنا في عام ' + P.year), CH = [['أين كنا', 'نقطة الانطلاق', S0.a, S0.ta, '64748B'], ['ماذا صنعنا', 'العمل والإنجاز', S0.b, S0.tb, c1], ['أين وصلنا', 'الأثر والنتائج', S0.c, S0.tc, ac]], w = 3.85, gap = .35, x0 = (W + 3 * w + 2 * gap) / 2;
      s.addShape(px.ShapeType.line, { x: 1.2, y: 1.95, w: W - 2.4, h: 0, line: { color: ac, width: 2, dashType: 'dash' } });
      CH.forEach(([t, sub, L, txt, c], i) => { const x = x0 - (i + 1) * w - i * gap, y = 1.95;
        s.addShape(R, { x, y, w, h: 4.75, fill: { color: 'FFFFFF' }, line: { color: c, width: 2 }, rectRadius: .15, shadow: { type: 'outer', blur: 8, offset: 3, angle: 90, color: '94A3B8', opacity: .35 } });
        s.addShape(px.ShapeType.ellipse, { x: x + w / 2 - .38, y: y - .38, w: .76, h: .76, fill: { color: c }, line: { color: 'FFFFFF', width: 3 } }); T0(s, String(i + 1), x + w / 2 - .38, y - .38, .76, { h: .76, fontSize: 22, bold: true, color: 'FFFFFF', align: 'center' });
        T0(s, t, x, y + .45, w, { h: .55, fontSize: 24, bold: true, color: c, align: 'center' }); T0(s, sub, x, y + .98, w, { h: .32, fontSize: 11, color: '94A3B8', align: 'center' });
        let yy = y + 1.4; if (txt) { T0(s, txt, x + .2, yy, w - .4, { h: .7, fontSize: 12, color: '334155', align: 'center' }); yy += .78; }
        L.forEach(([ic, v, sb]) => { s.addShape(R, { x: x + .2, y: yy, w: w - .4, h: .74, fill: { color: 'F8FAFC' }, line: { color: 'E2E8F0', width: .75 }, rectRadius: .1 }); T0(s, [{ text: v + '\n', options: { fontSize: 15, bold: true, color: '0F172A' } }, { text: sb, options: { fontSize: 10.5, color: '64748B' } }], x + .3, yy, w - .6, { h: .74 }); yy += .84; }); }); },
    ba: async () => { if (!portSecOn('ba')) return; for (const [i, x] of (P.ba || []).filter(pfBAok).entries()) { const s = base(x.t || 'قبل وبعد'), d = P.doms.find(z => z.id === x.dom), dc = hx(d ? d.c : '#0f766e'),
      _n = x.k === 'num' && (() => { const bv = pfNumF(x.bv), av = pfNumF(x.av), df = bv != null && av != null ? +(av - bv).toFixed(2) : null, cw = 4.2, ch = 3.6, y = 1.6;
        [[x.bv, x.bl, 'قبل', '64748B', W - .9 - cw], [x.av, x.al, 'بعد', dc, .9]].forEach(([v, l, lab, col, xx]) => { s.addShape(R, { x: xx, y, w: cw, h: ch, fill: { color: 'FFFFFF' }, line: { color: col, width: 2.5 }, rectRadius: .18 });
          T0(s, lab, xx, y + .2, cw, { h: .45, fontSize: 18, bold: true, color: col, align: 'center' }); T0(s, String(v), xx, y + .8, cw, { h: 1.5, fontSize: 66, bold: true, color: col, align: 'center' }); T0(s, l || '', xx, y + 2.5, cw, { h: .5, fontSize: 15, color: '475569', align: 'center' }); });
        s.addShape(px.ShapeType.ellipse, { x: W / 2 - .6, y: y + ch / 2 - .6, w: 1.2, h: 1.2, fill: { color: dc } }); T0(s, '←', W / 2 - .6, y + ch / 2 - .6, 1.2, { h: 1.2, fontSize: 32, bold: true, color: 'FFFFFF', align: 'center' });
        if (df != null) T0(s, (df > 0 ? '▲ +' : df < 0 ? '▼ ' : '') + df, W / 2 - 1.2, y + ch / 2 + .75, 2.4, { h: .5, fontSize: 18, bold: true, color: df > 0 ? '16A34A' : df < 0 ? 'DC2626' : '64748B', align: 'center' });
        if (x.n) T0(s, '✨ ' + x.n, 1, y + ch + .3, W - 2, { h: .6, fontSize: 15, bold: true, color: '1E293B', align: 'center', fill: { color: 'FFFFFF' }, line: { color: dc, width: 1 }, shape: R, rectRadius: .15 }); return true; })();
      if (_n) continue; const bw = 5.6, bh = x.n ? 4.3 : 4.8, y = 1.45;
      for (const [id, lab, col, xx] of [[x.b, 'قبل', '64748B', W - .8 - bw], [x.a, 'بعد', dc, .8]]) { s.addShape(R, { x: xx, y, w: bw, h: bh, fill: { color: 'FFFFFF' }, line: { color: col, width: 2.5 }, rectRadius: .12 }); await pfPptImg(s, pfAnyImg(id), xx + .12, y + .12, bw - .24, bh - .7);
        T0(s, lab, xx + bw / 2 - .9, y + bh - .52, 1.8, { h: .42, fontSize: 15, bold: true, color: 'FFFFFF', align: 'center', fill: { color: col }, shape: R, rectRadius: .2 }); }
      s.addShape(px.ShapeType.ellipse, { x: W / 2 - .45, y: y + bh / 2 - .45, w: .9, h: .9, fill: { color: dc }, line: { color: 'FFFFFF', width: 3 } }); T0(s, '←', W / 2 - .45, y + bh / 2 - .45, .9, { h: .9, fontSize: 26, bold: true, color: 'FFFFFF', align: 'center' });
      if (x.n) T0(s, '✨ ' + x.n, 1, y + bh + .15, W - 2, { h: .6, fontSize: 15, bold: true, color: '1E293B', align: 'center', fill: { color: 'FFFFFF' }, line: { color: dc, width: 1 }, shape: R, rectRadius: .15 }); } },
    voices: async () => { if (!portSecOn('voices')) return; const L = (P.voices || []).filter(v => (v.q || '').trim());
      for (let k = 0; k < L.length; k += 6) { const part = L.slice(k, k + 6), cols = part.length <= 2 ? part.length : part.length === 4 ? 2 : 3, rows = Math.ceil(part.length / cols), s = base('صوت المستفيدين' + (k ? ' (تابع)' : '')), gap = .3, w = (W - 1.6 - (cols - 1) * gap) / cols, hh = (5.3 - (rows - 1) * gap) / rows;
        part.forEach((v, i) => { const K = PF_VK[v.k] || PF_VK['طالب'], c = hx(K[1]), x = W - .8 - (i % cols + 1) * w - (i % cols) * gap, y = 1.4 + Math.floor(i / cols) * (hh + gap);
          s.addShape(R, { x, y, w, h: hh, fill: { color: 'FFFFFF' }, line: { color: c, width: 1.5 }, rectRadius: .14, shadow: { type: 'outer', blur: 6, offset: 2, angle: 90, color: '94A3B8', opacity: .3 } }); s.addShape(px.ShapeType.rect, { x: x + w - .1, y: y + .2, w: .1, h: hh - .4, fill: { color: c } });
          T0(s, '❝', x + w - .75, y + .05, .6, { h: .6, fontSize: 34, bold: true, color: c }); T0(s, v.q, x + .25, y + .55, w - .5, { h: hh - 1.25, fontSize: rows > 1 ? 13 : 15, color: '1E293B', valign: 'top', italic: true });
          T0(s, [{ text: K[0] + ' ' + (v.n || v.k || ''), options: { bold: true, color: c, fontSize: 13 } }, { text: v.n && v.k ? '  ·  ' + v.k : '', options: { color: '64748B', fontSize: 11 } }], x + .25, y + hh - .62, w - .5, { h: .45 }); }); } },
    gmap: async () => { if (!portSecOn('gmap')) return; const LK = portGmapLinks().filter(o => o.L.length); if (!LK.length) return; const s = base('خريطة الأثر: من الأهداف إلى البرامج والشواهد'), progs = [];
      for (let r = 0; r < 3; r++) LK.forEach(o => { const x = o.L[r]; if (x && !progs.some(y => y.k === x.k) && progs.length < 18) progs.push(x); }); progs.sort((a, b) => LK.findIndex(o => o.L.some(z => z.k === a.k)) - LK.findIndex(o => o.L.some(z => z.k === b.k))); const PRS = progs, top = 1.55, H = Hh - top - .7, gw = 3.6, pw = 4.6, gx = W - .7 - gw, px0 = .7 + pw;
      const gh = Math.min(.75, (H - .12 * (LK.length - 1)) / LK.length), ph = Math.min(.5, (H - .06 * (PRS.length - 1)) / PRS.length), gy = i => top + (H - (LK.length * gh + (LK.length - 1) * .12)) / 2 + i * (gh + .12), py = i => top + (H - (PRS.length * ph + (PRS.length - 1) * .06)) / 2 + i * (ph + .06);
      T0(s, '🎯 أهداف المدرسة', gx, top - .38, gw, { h: .32, fontSize: 11, bold: true, color: '64748B' }); T0(s, '🧩 البرامج المنفذة · 📎 الشواهد', .7, top - .38, pw, { h: .32, fontSize: 11, bold: true, color: '64748B' });
      LK.forEach((o, gi) => { const col = hx(PF_GC[gi % PF_GC.length]); o.L.forEach(x => { const pi = PRS.findIndex(y => y.k === x.k); if (pi < 0) return; const y1 = gy(gi) + gh / 2, y2 = py(pi) + ph / 2;
        s.addShape(px.ShapeType.line, { x: px0, y: Math.min(y1, y2), w: gx - px0, h: Math.max(.001, Math.abs(y2 - y1)), flipV: y2 > y1, line: { color: col, width: 1.75, transparency: 35 } }); }); });
      LK.forEach((o, i) => T0(s, `${i + 1}  ${o.g.t}`, gx, gy(i), gw, { h: gh, fontSize: 13, bold: true, color: 'FFFFFF', fill: { color: hx(PF_GC[i % PF_GC.length]) }, shape: R, rectRadius: .12 }));
      PRS.forEach((x, i) => { const n = P.files.filter(f => f.dom === x.d.id && f.prog === x.pi).length; s.addShape(R, { x: .7, y: py(i), w: pw, h: ph, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', width: .75 }, rectRadius: .08 }); s.addShape(px.ShapeType.rect, { x: .7, y: py(i), w: .07, h: ph, fill: { color: hx(x.d.c) } });
        T0(s, x.p.t, 1.35, py(i), pw - .75, { h: ph, fontSize: x.p.t.length > 40 ? 9.5 : 11, bold: true, color: '0F172A', fit: 'shrink' }); if (n) T0(s, '📎 ' + n, .8, py(i), .6, { h: ph, fontSize: 9.5, bold: true, color: hx(x.d.c), align: 'left' }); }); },
    intel: async () => { if (!portSecOn('intel')) return; const I = pfIntel(); if (!I.n || !I.top.length) return; const s = base('الأثر وقوة الشواهد'), lw = 4.6, lx = W - .7 - lw, y0 = 1.3, H = Hh - .6 - y0;
      s.addShape(R, { x: lx, y: y0, w: lw, h: H, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', width: .5 }, rectRadius: .12 }); let y = y0 + .2;
      if (I.showIdx) { const lv = pfIntelLv(I.idx); s.addShape(px.ShapeType.ellipse, { x: lx + lw / 2 - .65, y, w: 1.3, h: 1.3, fill: { color: 'FFFFFF' }, line: { color: hx(lv[1]), width: 6 } }); T0(s, String(I.idx), lx + lw / 2 - .65, y + .22, 1.3, { h: .55, fontSize: 28, bold: true, color: hx(lv[1]), align: 'center' }); T0(s, lv[0], lx + lw / 2 - .65, y + .78, 1.3, { h: .3, fontSize: 9.5, bold: true, color: '475569', align: 'center' }); y += 1.45; T0(s, 'مؤشر جودة التوثيق والأثر', lx, y, lw, { h: .3, fontSize: 11, bold: true, color: '0F172A', align: 'center' }); y += .4; }
      const kw = (lw - .5) / 2; I.kpi.forEach(([v, t, c], i) => { const x = lx + lw - .2 - (i % 2 + 1) * kw - (i % 2) * .1, yy = y + Math.floor(i / 2) * .88; s.addShape(R, { x, y: yy, w: kw, h: .78, fill: { color: 'F8FAFC' }, line: { color: 'E2E8F0', width: .5 }, rectRadius: .08 }); s.addShape(px.ShapeType.rect, { x: x + .08, y: yy, w: kw - .16, h: .06, fill: { color: hx(c) } }); T0(s, pfNum(v), x, yy + .06, kw, { h: .4, fontSize: 20, bold: true, color: hx(c), align: 'center' }); T0(s, t, x, yy + .44, kw, { h: .28, fontSize: 8.5, bold: true, color: '475569', align: 'center', fit: 'shrink' }); });
      y += Math.ceil(I.kpi.length / 2) * .88 + .12; T0(s, 'الشواهد في كل مجال', lx + .2, y, lw - .4, { h: .3, fontSize: 10.5, bold: true, color: '0F172A' }); y += .34;
      const mx = Math.max(1, ...I.domN.map(x => x.n)), DN = I.domN.slice().sort((a, b) => b.n - a.n).slice(0, Math.max(1, Math.floor((y0 + H - .15 - y) / .32)));
      DN.forEach((x, i) => { const yy = y + i * .32; T0(s, x.d.t, lx + 1.75, yy, lw - 1.95, { h: .28, fontSize: 9.5, bold: true, color: '334155', fit: 'shrink' }); s.addShape(R, { x: lx + .55, y: yy + .09, w: 1.15, h: .11, fill: { color: 'E2E8F0' }, rectRadius: .05 }); const bw = 1.15 * Math.max(.04, x.n / mx); s.addShape(R, { x: lx + .55 + 1.15 - bw, y: yy + .09, w: bw, h: .11, fill: { color: hx(x.d.c) }, rectRadius: .05 }); T0(s, String(x.n), lx + .12, yy, .42, { h: .28, fontSize: 9.5, bold: true, color: hx(x.d.c), align: 'left' }); });
      const rw = W - 1.4 - lw - .25, rx = .7; s.addShape(R, { x: rx, y: y0, w: rw, h: H, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', width: .5 }, rectRadius: .12 }); T0(s, '⭐ أقوى الشواهد', rx + .2, y0 + .08, rw - .4, { h: .38, fontSize: 14, bold: true, color: '0F172A' });
      const T4 = I.top.filter(f => pfAnyImg(f.id) || ((P.thumbs || {})[f.id] || [])[0]).slice(0, 4), fw = (rw - .4 - .15 * 3) / 4, fh = I.metrics.length ? 2.6 : H - 1.0;
      for (const [i, f] of T4.entries()) { const x = rx + rw - .2 - (i + 1) * fw - i * .15, sc = I.S[f.id]; s.addShape(R, { x, y: y0 + .55, w: fw, h: fh, fill: { color: 'F8FAFC' }, rectRadius: .08 }); await pfPptImg(s, pfAnyImg(f.id) || ((P.thumbs || {})[f.id] || [])[0], x + .06, y0 + .62, fw - .12, fh - .78);
        T0(s, '⭐ ' + (i + 1), x + fw - .72, y0 + .68, .6, { h: .3, fontSize: 10.5, bold: true, color: '7C2D12', align: 'center', fill: { color: 'FCD34D' }, shape: R, rectRadius: .1 }); T0(s, pfPlace(f), x + .04, y0 + .55 + fh - .62, fw - .08, { h: .55, fontSize: 9.5, bold: true, color: '1E293B', align: 'center', fit: 'shrink' }); }
      if (I.metrics.length) { const my = y0 + .7 + fh; T0(s, '📈 أثر مقاس من الشواهد', rx + .2, my, rw - .4, { h: .36, fontSize: 13, bold: true, color: '0F172A' }); I.metrics.slice(0, 4).forEach((m, i) => T0(s, m.o.p.t + ' — ' + pfMetricTx(m), rx + .2, my + .42 + i * .42, rw - .4, { h: .38, fontSize: 11, color: '334155', fit: 'shrink' })); } },
    exec: async () => { if (!portSecOn('exec')) return; const E = portExecData(), s = base('ملخص تنفيذي للمشرف'), K = E.K, cols = K.length > 8 ? 5 : 4, gap = .2, w = (W - 1.4 - (cols - 1) * gap) / cols, kh = .95;
      K.forEach(([v, l, ic, c], i) => { const x = W - .7 - (i % cols + 1) * w - (i % cols) * gap, y = 1.35 + Math.floor(i / cols) * (kh + gap), cc = hx(c); s.addShape(R, { x, y, w, h: kh, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', width: .5 }, rectRadius: .1 }); s.addShape(px.ShapeType.rect, { x: x + .1, y, w: w - .2, h: .07, fill: { color: cc } });
        T0(s, typeof v === 'number' ? pfNum(v) : String(v), x, y + .08, w, { h: .5, fontSize: 24, bold: true, color: cc, align: 'center' }); T0(s, l, x, y + .56, w, { h: .3, fontSize: 11, bold: true, color: '475569', align: 'center' }); });
      const y0 = 1.35 + Math.ceil(K.length / cols) * (kh + gap) + .1, bh = Hh - .6 - y0, bw = 7.6, sw = W - 1.4 - bw - .25;
      s.addShape(R, { x: .7 + sw + .25, y: y0, w: bw, h: bh, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', width: .5 }, rectRadius: .12 }); T0(s, '⭐ أقوى الشواهد', .7 + sw + .45, y0 + .08, bw - .4, { h: .38, fontSize: 14, bold: true, color: '0F172A' });
      const fw = (bw - .4 - .3) / 3; for (const [i, f] of E.best.entries()) { const x = .7 + sw + .25 + bw - .2 - (i + 1) * fw - i * .15; s.addShape(R, { x, y: y0 + .55, w: fw, h: bh - .7, fill: { color: 'F8FAFC' }, rectRadius: .08 }); await pfPptImg(s, E.img(f), x + .06, y0 + .62, fw - .12, bh - 1.35); T0(s, E.pl(f), x + .04, y0 + bh - .66, fw - .08, { h: .5, fontSize: 9.5, bold: true, color: '1E293B', align: 'center', fit: 'shrink' }); }
      s.addShape(R, { x: .7, y: y0, w: sw, h: bh, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', width: .5 }, rectRadius: .12 }); T0(s, '✅ أبرز نقاط القوة', .85, y0 + .08, sw - .3, { h: .38, fontSize: 14, bold: true, color: '0F172A' });
      E.str.forEach((x, i) => { s.addShape(px.ShapeType.rect, { x: .7 + sw - .22, y: y0 + .6 + i * .55, w: .05, h: .42, fill: { color: '16A34A' } }); T0(s, x, .85, y0 + .58 + i * .55, sw - .45, { h: .46, fontSize: 11.5, color: '334155', fit: 'shrink' }); });
      if (E.u) { const q = await qrPng(E.u, 300); if (q) { s.addImage({ data: q, x: .9, y: y0 + bh - 1.3, w: 1.15, h: 1.15 }); T0(s, 'الملف التفاعلي كاملاً', 2.1, y0 + bh - .95, sw - 1.6, { h: .45, fontSize: 11, bold: true, color: c2 }); } } },
    doms: async () => { const D = portDoms(); if (!portSecOn('doms') || !D.length) return; const s = base('محاور التميز التشغيلي .. منظومة متكاملة'), totP = D.reduce((a, d) => a + portPrN(d), 0), totF = D.reduce((a, d) => a + portFN(d), 0);
      T0(s, `${totP} برنامجاً نوعياً${totF ? ` · ${totF} شاهداً` : ''} في ${D.length} مجالات`, 1, 1.15, W - 2, { h: .35, fontSize: 13, color: '475569', align: 'center' });
      s.addChart(px.ChartType.doughnut, [{ name: 'البرامج', labels: D.map(d => d.t), values: D.map(d => portPrN(d) || .0001) }], { x: .5, y: 1.6, w: 4.6, h: 4.9, holeSize: 58, chartColors: D.map(d => hx(d.c)), showLegend: false, showValue: false, showPercent: false, dataLabelColor: 'FFFFFF' });
      T0(s, String(totP), 1.8, 3.65, 2, { h: .6, fontSize: 34, bold: true, color: c2, align: 'center' }); T0(s, 'برنامجاً', 1.8, 4.2, 2, { h: .3, fontSize: 11, color: '64748B', align: 'center' });
      const cols = 2, gap = .2, w = 3.7, rows = Math.ceil(D.length / cols), hh = Math.min(1, (5 - (rows - 1) * gap) / rows);
      D.forEach((d, i) => { const x = W - .7 - (i % cols + 1) * w - (i % cols) * gap, y = 1.65 + Math.floor(i / cols) * (hh + gap), dc = hx(d.c); s.addShape(R, { x, y, w, h: hh, fill: { color: dc }, rectRadius: .2 });
        T0(s, [{ text: (d.ic || '') + ' ' + d.t + '\n', options: { fontSize: 15, bold: true, color: 'FFFFFF' } }, { text: `البرامج: ${portPrN(d)}   ·   الشواهد: ${portFN(d)}`, options: { fontSize: 10.5, color: 'F1F5F9' } }], x + .2, y, w - .4, { h: hh }); }); }
  };
}

/* ---------- الأحداث ---------- */
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pa]'); if (!b || TAB !== 'port' || b.tagName === 'SELECT') return; const a = b.dataset.pa, P = PO();
  if (a === 'baAdd') { (P.ba = P.ba || []).push({ k: 'img', t: '', b: '', a: '', n: '' }); const i = P.ba.length - 1, sg = portBASug().find(o => o.k === 'img');
    save(); render(); pfBAAuto(i, false, true).then(ok => { if (ok) toast(`🔗 أُنشئت المقارنة ورُبطت تلقائياً${P.ba[i].t ? ': «' + P.ba[i].t + '»' : ''} — عدّلها كما تشاء`); else if (sg) toast('اكتب عنوان المقارنة وسأربط صورتيها تلقائياً'); }); }
  if (a === 'baAuto') { const i = +b.dataset.i, x = P.ba[i]; if (x) { if (!x.mb) x.b = ''; if (!x.ma) x.a = ''; pfBAAuto(i, true); } }
  if (a === 'baSwap') { const x = P.ba[+b.dataset.i]; if (x) { [x.b, x.a] = [x.a, x.b]; [x.mb, x.ma] = [x.ma, x.mb]; x.why = 'بدّلتَ الترتيب يدوياً'; save(); render(); } }
  if (a === 'baAddN') { (P.ba = P.ba || []).push({ k: 'num', t: '', bv: '', bl: '', av: '', al: '', n: '' }); save(); render(); }
  if (a === 'baPick') pfBAPick(+b.dataset.i, b.dataset.k);
  if (a === 'baSug' || a === 'baSugAll') { const SG = portBASug(), L = a === 'baSug' ? [SG[+b.dataset.j]] : SG; L.filter(Boolean).forEach(o => { const x = Object.assign({}, o); delete x.up; (P.ba = P.ba || []).push(x); }); save(); render(); toast(`🔄 أُضيفت ${L.length === 1 ? 'المقارنة' : L.length + ' مقارنات'} — عدّل أي شيء كما تشاء`); }
  if (a === 'baDel') { const i = +b.dataset.i, v = P.ba.splice(i, 1)[0]; save(); render(); pfToastU('حُذفت المقارنة', () => { P.ba.splice(i, 0, v); save(); render(); }); }
  if (a === 'voAdd') { (P.voices = P.voices || []).push({ q: '', n: '', k: 'طالب' }); save(); render(); }
  if (a === 'voDel') { const i = +b.dataset.i, v = P.voices.splice(i, 1)[0]; save(); render(); pfToastU('حُذف الاقتباس', () => { P.voices.splice(i, 0, v); save(); render(); }); }
  if (a === 'gmDel') { const gi = +b.dataset.g, cur = portGmapLinks().find(o => o.i === gi); P.gmap = P.gmap || {}; P.gmap[gi] = (cur ? cur.L.map(x => x.k) : []).filter(k => k !== b.dataset.k); save(); render(); }
  if (a === 'gmAuto') { if (P.gmap) delete P.gmap[+b.dataset.g]; save(); render(); } });
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset) return; const P = PO();
  { const m = /^ba\.(\d+)\.(t|dom)$/.exec(el.dataset.pk || ''); if (m) { const i = +m[1], x = (P.ba || [])[i]; if (x && x.k !== 'num' && !(x.b && x.a)) { portSetPath(el.dataset.pk, el.value); setTimeout(() => pfBAAuto(i, false, !(x.t || '').trim()), 60); } } }
  if (el.dataset.pa === 'gmAdd' && el.value) { const gi = +el.dataset.g, cur = portGmapLinks().find(o => o.i === gi); P.gmap = P.gmap || {}; const L = cur ? cur.L.map(x => x.k) : []; if (!L.includes(el.value)) L.push(el.value); P.gmap[gi] = L; save(); render(); }
  if (/^ba\.\d+\.[ab]$/.test(el.dataset.pk || '')) { setTimeout(async () => { const id = el.value; if (id && !PF_MED[id] && pfIsImgRec(PO().files.find(f => f.id === id) || {})) { const u = await pfImgData(id, 1400); if (u) PF_MED[id] = u; } render(); }, 50); } });
