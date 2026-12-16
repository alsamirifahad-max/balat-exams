/* =====================================================================
   ⭐ مبادرات المدرسة النوعية — تكتب المبادرة فقط، ويستكمل النظام الباقي آلياً:
   المجال والمؤشر، الأهداف والقياس، دورة الحياة، الشواهد وتكليفها، استبانة الأثر،
   التقييم بمعايير التميز، النموذج الرسمي، وصفحة الإبراز في الملف.
   المبادرة = برنامج داخل مجاله يحمل وسم ini — فتدخل تلقائياً في المعايير والشواهد وصفحات المجالات.
   ===================================================================== */
const PF_INI_ST = [['idea', 'فكرة', '💡', '#64748b'], ['apr', 'معتمدة', '✅', '#0ea5e9'], ['run', 'منفّذة', '🚀', '#8b5cf6'], ['eval', 'مقيَّمة', '📊', '#f59e0b'], ['gen', 'معمَّمة', '🌍', '#16a34a']];
const PF_INI_RB = [['inn', 'الابتكار'], ['imp', 'الأثر'], ['sus', 'الاستدامة'], ['gen', 'قابلية التعميم'], ['par', 'الشراكة']];
const PF_INI_DOMRX = [
  ['al', /تعلم نشط|التعلم النشط|استراتيجيات التعلم/],
  ['pd', /مهني|خبرات|تبادل الخبر|معلم يقود|تطوير مهني|التطوير المهني|تدريب المعلم|مجتمعات التعلم|مجتمع تعلم|زيارات تبادلي|زيارات متبادل|دروس تطبيقي|رخصه مهنيه|الرخصه المهنيه|ورش عمل للمعلم|نمو مهني/],
  ['act', /نشاط|انشطه|مسابق|رحله|رحلات|نادي|اندي|موهب|كشاف|رياض|مسرح|تطوع|معرض|فعاليه|احتفال|اليوم الوطني|يوم التاسيس|هوايه/],
  ['gui', /توجيه|ارشاد|سلوك|غياب|تاخر|انضباط|مواظبه|تنمر|قيم|صحه نفسيه|اسر|اولياء الامور|اولياء امور|شراكه|مجتمع|تفوق|متفوق|موهوب|تعثر|دعم الطلاب|رعايه/],
  ['out', /تحصيل|قدرات|نافس|نواتج|اختبار|نتائج|علاج|ضعف|فاقد|درجات|مهارات القراءه|القرائي|الكتابي|الرياضيات|اتقان/],
  ['env', /بيئه|مبني|صيانه|نظافه|امن|سلامه|اخلاء|مقصف|تشجير|ترشيد|جمال|فناء|ممرات|تجهيز|مختبر|مصادر التعلم|مكتبه/],
  ['tch', /تدريس|الدرس|دروس|الحصه|الصف|تقويم الطلاب|التقويم التكويني|واجبات|منصه مدرستي|تعليم رقمي|اثراء|اثرائي/],
  ['adm', /اداره|خطه تشغيليه|تخطيط|جوده|حوكمه|اتصال|تحفيز المنسوبين|منسوبين|اجتماعات|لجان|تقويم ذاتي|تميز مؤسسي/]];
const PF_INI_STD2DOM = { adm: 'adm', tl: 'tch', out: 'out', env: 'env' };
const PF_INI_KPI = { out: ['متوسط درجات الطلاب المستهدفين', '%', 1], gui: ['نسبة غياب الطلاب المستهدفين', '%', -1], act: ['نسبة مشاركة الطلاب في المبادرة', '%', 1], pd: ['نسبة المعلمين المطبقين لما تدربوا عليه', '%', 1], tch: ['نسبة الدروس المطبقة لأساليب المبادرة', '%', 1], env: ['نسبة رضا المستفيدين عن البيئة المدرسية', '%', 1], adm: ['نسبة تحقق مؤشرات الخطة التشغيلية', '%', 1], al: ['نسبة الحصص المطبقة للتعلم النشط', '%', 1] };
const PF_INI_Q = ['حققت المبادرة الهدف الذي أُعلن عنه', 'استفدت فعلياً من المبادرة', 'كانت أنشطة المبادرة منظمة وواضحة', 'أرغب في استمرار المبادرة وتكرارها', 'أنصح بتطبيق المبادرة في مدارس أخرى'];
const PF_INI_GRP = ['طالب', 'معلم', 'ولي أمر', 'إداري'];
const PF_INI_GENRX = /تعميم|نقل التجرب|نقل الخبر|مدارس اخري|مدارس أخرى|مدرسه اخري|اداره التعليم|إدارة التعليم|مكتب التعليم|ممارسه متميزه|الممارسات المتميزه|جائزه|مسابقه علي مستوي/;
let PF_INI_OPEN = '', PF_INI_SV = {}, PF_INI_SVT = 0, PF_INI_Q0 = '';

const pfIniId = () => 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
/* كل المبادرات (في المجالات المفعّلة) */
function pfIniAll() { const P = PO(), out = []; P.doms.forEach((d, di) => { if (!d.on) return; d.pr.forEach((p, pi) => { if (p && p.ini && (p.t || '').trim()) out.push({ d, di, p, pi, x: p.ini }); }); }); return out; }
function pfIniFind(id) { return pfIniAll().find(o => o.x.id === id) || null; }
const pfIniFiles = o => PO().files.filter(f => f.dom === o.d.id && f.prog === o.pi);
const pfIniNum = v => { const n = parseFloat(toWestern(String(v == null ? '' : v)).replace(/[٫,]/g, '.').replace(/[^\d.\-]/g, '')); return isFinite(n) ? n : null; };

/* ---------- التصنيف الآلي: المؤشر والمجال من عنوان المبادرة ---------- */
const PF_INI_DIND = { env: ['d11', 'd13', 'd21', 'd22', 'd23', 'd12', 'c23'], gui: ['a24', 'a23', 'c25', 'a52', 'a51', 'a32', 'a33', 'a31', 'b18', 'c22'], pd: ['a42', 'a41'], act: ['a25', 'c24', 'a21', 'c21', 'b15', 'c27', 'c26'],
  out: ['c11', 'c12', 'b16', 'b22', 'b17', 'b110'], tch: ['b13', 'b14', 'b19', 'b12', 'b21', 'b23', 'b15', 'b11', 'b110'], al: ['b13', 'b17', 'b15'], adm: ['a11', 'a12', 'a43', 'a44', 'a31', 'a22', 'a33'] };
function pfIniClassify(t) {
  const n = normName(t || ''), ALL = pfStdAll(), on = new Set(portDoms().map(d => d.id));
  const score = x => (x.rx.test(n) ? 3 : 0) + (typeof pfStdHits === 'function' ? pfStdHits(x.rx, n) : 0) + (typeof pfGS === 'function' && typeof pfGT === 'function' ? pfGS(pfGT(x.t), n) : 0);
  let dom = (PF_INI_DOMRX.find(([k, rx]) => on.has(k) && rx.test(n)) || [])[0];
  if (dom) { const L = (PF_INI_DIND[dom] || []).map(id => ALL.find(x => x.id === id)).filter(Boolean), best = L.map((x, i) => [x, score(x) + (L.length - i) * 0.01]).sort((a, b) => b[1] - a[1])[0];
    return { dom, ind: best ? best[0].id : '' }; }
  const sc = ALL.map(x => [x, score(x)]).filter(z => z[1] > 0).sort((a, b) => b[1] - a[1]), ind = sc.length ? sc[0][0] : null;
  if (ind) dom = Object.keys(PF_INI_DIND).find(k => on.has(k) && PF_INI_DIND[k].includes(ind.id)) || PF_INI_STD2DOM[ind.D.k];
  if (!dom || !on.has(dom)) dom = on.has('adm') ? 'adm' : [...on][0];
  return { ind: ind ? ind.id : (PF_INI_DIND[dom] || [])[0] || '', dom };
}
const pfIniTgt = t => { const n = normName(t || ''); return /معلم|منسوب/.test(n) ? 'المعلمون' : /اولياء|اسر|ولي امر/.test(n) ? 'أولياء الأمور' : /مجتمع/.test(n) ? 'المجتمع المحلي' : 'الطلاب'; };
/* ملء آلي لكل ما لم تكتبه — لا يمس ما كتبته بيدك */
function pfIniAuto(o) {
  const x = o.x, ind = pfStdAll().find(z => z.id === x.ind), K = PF_INI_KPI[o.d.id] || PF_INI_KPI.adm, n = normName(o.p.t);
  const A = {};
  A.goal = ind ? `الارتقاء بمؤشر «${ind.t}» إلى مستوى التميز، وتحقيق أثر ملموس ومقاس لدى ${pfIniTgt(o.p.t)}` : `تحقيق أثر ملموس ومقاس لدى ${pfIniTgt(o.p.t)} في مجال «${o.d.t}»`;
  A.tgt = o.p.tgt || pfIniTgt(o.p.t);
  A.kpi = /غياب|تاخر|مخالف|تنمر/.test(n) ? 'نسبة ' + (n.match(/غياب|تاخر|مخالف|تنمر/)[0] === 'تاخر' ? 'التأخر' : n.match(/مخالف/) ? 'المخالفات السلوكية' : n.match(/تنمر/) ? 'حالات التنمر' : 'الغياب') + ' لدى المستهدفين' : /رضا|استبان/.test(n) ? 'نسبة رضا المستفيدين' : /مشارك/.test(n) ? 'نسبة مشاركة المستهدفين' : K[0];
  A.unit = K[1]; A.dir = /غياب|تاخر|مخالف|تنمر|رسوب|تسرب|ضعف/.test(normName(x.kpi || A.kpi)) ? -1 : K[2];
  const evx = []; if (ind) PF_EVM.forEach((r, i) => { if (r[0] === ind.id && PF_EVM_EX[i]) pfEvmExL(PF_EVM_EX[i]).slice(0, 3).forEach(e => evx.push(e)); });
  A.ev = [...new Set(['خطة المبادرة المعتمدة (الأهداف والفئة والمدة)', 'صور التنفيذ وكشوف الحضور', ...evx.slice(0, 3), 'نتائج القياس قبل التنفيذ وبعده', 'التقرير الختامي للمبادرة وتوصياته'])];
  A.steps = ['إعداد خطة المبادرة واعتمادها', 'التهيئة والإعلان للمستفيدين', 'القياس القبلي للمؤشر', 'تنفيذ أنشطة المبادرة ومتابعتها', 'القياس البعدي للأثر', 'التقويم وكتابة التقرير الختامي والتوصيات', 'نشر التجربة وتعميمها'];
  return A;
}
const pfIniV = (o, k) => { const v = o.x[k]; return v != null && String(v).trim() !== '' ? v : pfIniAuto(o)[k]; };

/* ---------- القياس: يدوي، أو من نواتج التعلم في المنصة، أو من الاستبانة ---------- */
function pfIniKpi(o) {
  const x = o.x, src = x.src || 'm', A = pfIniAuto(o); let b = null, a = null, lab = x.kpi || A.kpi, unit = x.unit || A.unit, from = '';
  if (src === 'T' || src === 'Q') { const S0 = portOutStats(src === 'T' ? 't' : 'q'); if (S0 && S0.v.length > 1) { b = S0.prev; a = S0.last; lab = src === 'T' ? 'متوسط الاختبار التحصيلي' : 'متوسط اختبار القدرات'; unit = 'درجة'; from = `${S0.ys[S0.ys.length - 2]}هـ ← ${S0.ys[S0.ys.length - 1]}هـ`; } }
  else if (src === 'sv') { const s = pfIniSvSum(o); if (s && s.n >= 5) { b = pfIniNum(x.b4); a = Math.round(s.avg / 5 * 1000) / 10; lab = 'رضا المستفيدين عن المبادرة'; unit = '%'; from = 'استبانة ' + s.n + ' مستفيد'; } }
  else { b = pfIniNum(x.b4); a = pfIniNum(x.af); }
  const dir = x.dir != null && x.dir !== '' ? +x.dir : A.dir, has = b != null && a != null;
  const d = has ? +(a - b).toFixed(2) : null, gain = has ? (dir < 0 ? b - a : a - b) : null, pct = has && b ? Math.round(Math.abs(a - b) / Math.abs(b) * 1000) / 10 : null;
  return { b, a, lab, unit, dir, has, d, gain, pct, good: has && gain > 0, from, src };
}
function pfIniSvSum(o) { const t = o.x.sv; if (!t) return null; const r = PF_INI_SV[t]; if (r && r.n != null) return { n: r.n, avg: r.avg && r.avg.length ? r.avg.filter(v => v != null).reduce((a, b) => a + b, 0) / Math.max(1, r.avg.filter(v => v != null).length) : 0, per: r.avg || [], g: r.g || {}, c: r.c || [] }; const s = o.x.svs; return s && s.n ? { n: s.n, avg: s.avg, per: s.per || [], g: s.g || {}, c: [] } : null; }

/* ---------- دورة الحياة: تُستنتج من الأدلة الفعلية — لا تتقدم بلا دليل ---------- */
function pfIniStage(o) {
  const x = o.x, F = pfIniFiles(o), K = pfIniKpi(o), S = pfIniSvSum(o), P = PO();
  const apr = x.by !== 's' || !!x.apr, run = F.length > 0, ev = (K.has) || (S && S.n >= 5);
  const gtxt = F.some(f => PF_INI_GENRX.test(normName((f.name || '') + ' ' + String(f.txt || '').slice(0, 1500))));
  const inVer = (P.vers || []).some(v => { try { return JSON.stringify(v).includes(o.p.t) && (v.at || 0) < (x.at || Date.now()) + 864e5 * 120 && (v.at || 0) > 0 && (v.at || 0) < Date.now() - 864e5 * 60; } catch (e) { return false; } });
  const gen = ev && (gtxt || inVer || !!x.genX);
  const k = !apr ? 'idea' : !run ? 'apr' : !ev ? 'run' : !gen ? 'eval' : 'gen', i = PF_INI_ST.findIndex(s => s[0] === k);
  const next = { idea: 'اعتمد الفكرة بلمسة لتبدأ المبادرة', apr: 'ارفع أول شاهد تنفيذ (صور أو كشف حضور) — أو أرسل رابط الرفع للمسؤول', run: 'أدخل قياس المؤشر قبل التنفيذ وبعده (رقمان فقط) لتنتقل إلى «مقيَّمة»', eval: 'ارفع شاهداً على نقل التجربة أو تعميمها (خطاب، مشاركة، تكريم)', gen: 'اكتملت دورة المبادرة — مرشحة للإبراز والجوائز' }[k];
  return { k, i, s: PF_INI_ST[i], next, F, K, S, gtxt, inVer };
}
/* ---------- التقييم الذاتي بمعايير التميز (من ١ إلى ٥ لكل معيار) — آلي بالكامل ---------- */
function pfIniScore(o, st) {
  st = st || pfIniStage(o); const x = o.x, K = st.K, S = st.S, n = normName(o.p.t + ' ' + (x.idea || '')), F = st.F;
  const base = new Set(PORT_DOMS.flatMap(d => (d.pr || []).map(p => normName(p.t || ''))));
  const inn = Math.min(5, 2 + (!base.has(normName(o.p.t)) ? 1 : 0) + (/منصه|تطبيق|ذكاء|رقمي|ابتكار|مبتكر|تقنيه|الكتروني|تحدي|هاكاثون|بودكاست|روبوت|برمجه/.test(n) ? 1 : 0) + ((x.idea || '').trim().length > 30 || (x.part || '').trim() ? 1 : 0));
  const sv = S && S.n >= 5 ? S.avg : 0, kp = K.has ? (K.gain > 0 ? (K.pct >= 20 ? 5 : K.pct >= 10 ? 4 : 3) : 2) : 0;
  const imp = Math.max(1, kp, sv >= 4.3 ? 5 : sv >= 3.8 ? 4 : sv >= 3 ? 3 : 0, (o.p.imp || '').trim() && st.i >= 2 ? 2 : 0);
  const months = new Set(F.map(f => { const t = f.at || f.t || f.ts || 0; return t ? new Date(t).getFullYear() * 12 + new Date(t).getMonth() : 0; }).filter(Boolean)).size;
  const sus = st.k === 'gen' || st.inVer ? 5 : months >= 3 ? 4 : months >= 2 || F.length >= 4 ? 3 : st.i >= 2 ? 2 : 1;
  const rec = S && S.per && S.per[4] != null && S.n >= 5 ? S.per[4] : 0;
  const gen = st.k === 'gen' ? 5 : rec >= 4 ? 4 : st.i >= 3 ? 3 : st.i >= 2 ? 2 : 1;
  const pn = String(x.part || '').split(/[،,;؛\n]| و /).map(z => z.trim()).filter(Boolean).length, par = pn >= 2 ? 5 : pn === 1 ? 4 : /مجتمع|اسر|اولياء|شراكه|جامعه|جمعيه|مستشفي|مجمع/.test(n) ? 3 : 1;
  const R = { inn, imp, sus, gen, par }, tot = Object.values(R).reduce((a, b) => a + b, 0);
  return { R, tot, pct: Math.round(tot / 25 * 100) };
}
/* المبادرة جاهزة للعرض على المقيّم: منفذة + شاهد + أثر (قياس إيجابي أو رضا أو أثر مكتوب) — غير ذلك يبقى داخلياً */
function pfIniShowable(o, st) { st = st || pfIniStage(o); return st.i >= 2 && st.F.length > 0 && ((st.K.has && st.K.good) || (st.S && st.S.n >= 5 && st.S.avg >= 3.5) || !!(o.p.imp || '').trim()); }
function pfIniRank() { return pfIniAll().map(o => { const st = pfIniStage(o), sc = pfIniScore(o, st); return { o, st, sc, show: pfIniShowable(o, st) }; }).sort((a, b) => (b.show - a.show) || (b.sc.tot - a.sc.tot) || (b.st.i - a.st.i)); }

/* ---------- الإنشاء والاعتماد ---------- */
function pfIniCreate(t, by, ind0) {
  t = String(t || '').replace(/\s+/g, ' ').trim(); if (!t) return null; const P = PO();
  if (pfIniAll().some(o => normName(o.p.t) === normName(t))) { toast('توجد مبادرة بهذا الاسم', true); return null; }
  const c = pfIniClassify(t), d = P.doms.find(z => z.id === c.dom); if (!d) return null;
  const ind = ind0 || c.ind, x = { id: pfIniId(), at: Date.now(), by: by || 'u', ind };
  if (by !== 's') x.apr = Date.now();
  d.pr.push({ t, n: '', who: '', tgt: pfIniTgt(t), ini: x }); const pi = d.pr.length - 1;
  if (ind) { const C = pfStdCfg(); C.on[ind] = [...new Set([...(C.on[ind] || []), d.id + '|' + pi])]; }
  return { d, pi, x };
}
/* الأفكار المقترحة: من المؤشرات ذات الأولوية التي لا تخدمها مبادرة بعد (داخلية فقط) */
function pfIniIdeas() {
  let X; try { X = pfStd(); } catch (e) { return []; } const have = new Set(pfIniAll().map(o => o.x.ind)), seen = new Set(), out = [], dis = new Set(PO().iniNo || []);
  const pool = [...X.pri.map(z => z.x), ...X.L.filter(x => !x.E.length)];
  for (const x of pool) { if (out.length >= 6) break; if (have.has(x.id) || seen.has(x.id) || dis.has(x.id)) continue; seen.add(x.id); out.push({ ind: x, t: 'مبادرة: ' + x.t }); }
  return out;
}
/* ---------- ربط آلي بجدول الشواهد المطلوبة والتكليفات: بند لكل مبادرة بمسؤولها وعناصرها ---------- */
function pfIniSyncEvm() {
  if (typeof pfEvmCfg !== 'function') return; const C = pfEvmCfg(), L = pfIniAll(), keep = new Set(); let ch = 0;
  const SC = pfStdCfg(); L.forEach(o => { if (o.x.ind) { const kk = o.d.id + '|' + o.pi; if (!(SC.on[o.x.ind] || []).includes(kk)) { SC.on[o.x.ind] = [...(SC.on[o.x.ind] || []), kk]; ch++; } } });
  L.forEach(o => { if (!o.x.ind || pfIniStage(o).k === 'idea') return; const k = 'ini_' + o.x.id; keep.add(k);
    const w = (o.p.who || '').trim() || 'مدير المدرسة', t = 'شواهد مبادرة «' + o.p.t + '»', ex = (o.x.ev || pfIniAuto(o).ev).join('؛ ');
    let a = C.add.find(z => z.k === k); if (!a) { C.add.push({ k, id: o.x.ind, w, t, ex }); ch++; } else if (a.id !== o.x.ind || a.w !== w || a.t !== t || a.ex !== ex) { Object.assign(a, { id: o.x.ind, w, t, ex }); ch++; } });
  const n0 = C.add.length; C.add = C.add.filter(a => !/^ini_/.test(a.k) || keep.has(a.k)); if (C.add.length !== n0) ch++;
  return ch;
}
/* ما يُعتمد من شواهد بند المبادرة يدخل مباشرة في برنامجها */
if (typeof pfEvmAddLinked === 'function') { const _al = pfEvmAddLinked; pfEvmAddLinked = async function (files, k, meta) { const n = await _al(files, k, meta); try { if (/^ini_/.test(k || '')) { const o = pfIniFind(k.slice(4)); if (o) { const C = pfEvmCfg(); (C.link[k] || []).forEach(id => { const f = PO().files.find(z => z.id === id); if (f && (f.dom !== o.d.id || f.prog !== o.pi)) { f.dom = o.d.id; f.prog = o.pi; f.auto = 0; f.conf = 3; } }); save(); } } } catch (e) { } return n; }; }

/* ---------- استبانة الأثر (رابط عام مجهول الهوية) ---------- */
async function pfIniSvMake(o) {
  const c = pfCode(); if (!c) return toast('فعّل المزامنة أولاً حتى يعمل رابط الاستبانة', true);
  const t = o.x.sv || pfEvmTokGen(), qs = (o.x.qs && o.x.qs.length ? o.x.qs : PF_INI_Q).slice(0, 12);
  const body = { t: 'استبانة أثر مبادرة: ' + o.p.t, school: S.s.school || '', intro: 'شاركنا رأيك في مبادرة «' + o.p.t + '» لقياس أثرها وتطويرها. الاستبانة مجهولة الهوية وتستغرق أقل من دقيقة.', qs, groups: PF_INI_GRP, off: o.x.svOff ? 1 : 0 };
  try { const r = await fetch('/api/sync?svt=' + t, { method: 'PUT', headers: { 'x-code': c, 'content-type': 'application/json' }, body: JSON.stringify(body) }); if (!r.ok) throw 0; o.x.sv = t; save(); PF_INI_SVT = 0; render(); toast('📋 جاهزة — انسخ الرابط أو اعرض الباركود للمستفيدين'); }
  catch (e) { toast('تعذّر إنشاء الاستبانة — تحقق من الاتصال', true); }
}
async function pfIniSvPull(force) {
  const c = pfCode(), L = pfIniAll().filter(o => o.x.sv); if (!c || !L.length) return; if (!force && Date.now() - PF_INI_SVT < 60000) return; PF_INI_SVT = Date.now();
  try { const r = await fetch('/api/sync?svq=' + L.map(o => o.x.sv).join(','), { headers: { 'x-code': c }, cache: 'no-store' }); if (!r.ok) return; const J = await r.json(); let ch = 0;
    L.forEach(o => { const z = J[o.x.sv]; if (!z) return; const old = JSON.stringify(PF_INI_SV[o.x.sv] || {}); PF_INI_SV[o.x.sv] = z; if (old !== JSON.stringify(z)) ch++;
      const s = pfIniSvSum(o); if (s && (!o.x.svs || o.x.svs.n !== s.n)) { o.x.svs = { n: s.n, avg: Math.round(s.avg * 100) / 100, per: s.per, g: s.g, at: Date.now() }; ch++; } });
    if (ch) { save(); if (TAB === 'port' && portStage() === 'dom') { const y = scrollY; render(); scrollTo(0, y); } } } catch (e) { }
}
const pfIniSvUrl = o => PF_ORIGIN() + '/api/sync?svp=' + o.x.sv;

/* ---------- التواريخ والتنبيهات ---------- */
const pfIniIso = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v || ''));
function pfIniDate(v) { if (!pfIniIso(v)) return String(v || ''); try { return hijriOf(v) + 'هـ'; } catch (e) { return v; } }
const pfIniDateIn = (path, v) => pfIniIso(v) || !v ? `<input class="in" type="date" data-pk="${path}" value="${esc(v || '')}">` : `<input class="in" data-pk="${path}" value="${esc(v)}">`;
const pfIniDays = iso => Math.round((isoToDate(iso).getTime() - isoToDate(todayIso()).getTime()) / 864e5);
/* تتبع آخر تغير في المرحلة (لاكتشاف المبادرات المتوقفة) */
function pfIniTrack() { let ch = 0; pfIniAll().forEach(o => { const k = pfIniStage(o).k; if (o.x.sk !== k) { o.x.sk = k; o.x.skAt = Date.now(); ch++; } }); return ch; }
function pfIniAlerts() {
  const out = []; pfIniAll().forEach(o => { const st = pfIniStage(o), x = o.x, nm = '«' + o.p.t + '»'; if (st.k === 'idea') return;
    if (x.to && pfIniIso(x.to) && st.i < 3) { const d = pfIniDays(x.to); if (d < 0) out.push(['bad', `${nm} انتهت منذ ${-d === 1 ? 'يوم' : -d === 2 ? 'يومين' : -d + ' أيام'} ولم يُقس أثرها — أدخل قياس قبل/بعد`, x.id]); else if (d <= 7) out.push(['warn', `${nm} تنتهي ${d === 0 ? 'اليوم' : d === 1 ? 'غداً' : 'خلال ' + d + ' أيام'} — جهّز القياس البعدي`, x.id]); }
    if (x.from && pfIniIso(x.from) && st.k === 'apr' && pfIniDays(x.from) < -7) out.push(['warn', `${nm} بدأت منذ ${-pfIniDays(x.from)} يوماً بلا شاهد تنفيذ`, x.id]);
    else if ((st.k === 'apr' || st.k === 'run') && x.skAt && Date.now() - x.skAt > 864e5 * 21) out.push(['warn', `${nm} متوقفة عند «${st.s[1]}» منذ ${Math.round((Date.now() - x.skAt) / 864e5)} يوماً`, x.id]); });
  return out;
}
/* ---------- المبادرات المكررة: اقتراح دمج ---------- */
function pfIniDups() {
  const L = pfIniAll(), no = new Set(PO().iniDupNo || []), out = [];
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const A = new Set(pfIniTok(L[i].p.t)), B = pfIniTok(L[j].p.t); if (!A.size || !B.length) continue;
    const inter = B.filter(w => A.has(w)).length, sim = inter / Math.min(A.size, B.length), k = [L[i].x.id, L[j].x.id].sort().join('|');
    if (sim >= 0.6 && inter >= 1 && !no.has(k)) { const a = pfIniFiles(L[i]).length, b = pfIniFiles(L[j]).length; out.push(a >= b ? [L[i], L[j], k] : [L[j], L[i], k]); } }
  return out;
}
function pfIniMerge(keepId, dropId) {
  const K = pfIniFind(keepId), Dr = pfIniFind(dropId), P = PO(); if (!K || !Dr || K === Dr) return false;
  P.files.forEach(f => { if (f.dom === Dr.d.id && f.prog === Dr.pi) { f.dom = K.d.id; f.prog = K.pi; } });
  ['who', 'tgt', 'ben', 'imp'].forEach(k => { if (!(K.p[k] || '').toString().trim() && (Dr.p[k] || '').toString().trim()) K.p[k] = Dr.p[k]; });
  ['idea', 'goal', 'kpi', 'b4', 'af', 'unit', 'from', 'to', 'part', 'sv', 'svs', 'genX'].forEach(k => { if ((K.x[k] == null || String(K.x[k]).trim() === '') && Dr.x[k] != null && String(Dr.x[k]).trim() !== '') K.x[k] = Dr.x[k]; });
  try { const C = pfEvmCfg(), a = 'ini_' + keepId, b = 'ini_' + dropId; if (C.link[b]) { C.link[a] = [...new Set([...(C.link[a] || []), ...C.link[b]])]; delete C.link[b]; } } catch (e) { }
  try { const C = pfStdCfg(), k = Dr.d.id + '|' + Dr.pi; Object.keys(C.on).forEach(i => { C.on[i] = (C.on[i] || []).filter(z => z !== k); }); } catch (e) { }
  Dr.d.pr[Dr.pi] = { t: '', n: '', who: '' }; /* يُفرَّغ مكانه بدل الحذف حتى لا تختل أرقام البرامج الأخرى */
  pfIniSyncEvm(); return true;
}
/* ---------- لوحة المدير والتقارير الأسبوعية ---------- */
function pfIniSum() { const R = pfIniRank(); return { R, n: R.length, by: PF_INI_ST.map(s => R.filter(r => r.st.k === s[0]).length), show: R.filter(r => r.show).length, top: R.filter(r => r.show).slice(0, 3), al: pfIniAlerts() }; }
if (typeof vDash === 'function') { const _vd = vDash; vDash = function () { let h = _vd.apply(this, arguments); try { const Z = pfIniSum(); if (!Z.n) return h;
  const pct = Math.round(Z.R.reduce((a, r) => a + r.st.i, 0) / (Z.n * 4) * 100);
  const tile = dashTile({ t: 'مبادرات المدرسة النوعية', ic: '⭐', c: '#ea580c', go: 'port', p: pct, big: Z.n, sub: Z.n === 1 ? 'مبادرة' : Z.n === 2 ? 'مبادرتان' : Z.n < 11 ? 'مبادرات' : 'مبادرة', l: PF_INI_ST.map((s, i) => [s[2] + ' ' + s[1], Z.by[i]]).filter(z => z[1]).concat([['جاهزة للإبراز', Z.show]]),
    foot: Z.al.length ? `<div class="dlate"><small>تنبيهات:</small>${Z.al.slice(0, 4).map(a => `<span>${esc(a[1])}</span>`).join('')}</div>` : (Z.top.length ? `<div class="dlate"><small>الأقرب للإبراز:</small>${Z.top.map(r => `<span>${esc(r.o.p.t)} <i>${r.sc.pct}%</i></span>`).join('')}</div>` : '') });
  const i = h.lastIndexOf('</div>\n  <div class="acts wrap">'); if (i > 0) h = h.slice(0, i) + tile + h.slice(i); } catch (e) { } return h; }; }
function pfIniRepRows() { const Z = pfIniSum(); if (!Z.n) return null; return { Z, rows: [['عدد المبادرات', `${Z.n} — ${PF_INI_ST.map((s, i) => Z.by[i] ? s[1] + ' ' + Z.by[i] : '').filter(Boolean).join('، ')}`], ['الجاهزة للإبراز', Z.show ? Z.top.map(r => esc(r.o.p.t)).join('، ') + (Z.show > 3 ? ` (+${Z.show - 3})` : '') : 'لا يوجد بعد'], ...(Z.al.length ? [['تحتاج متابعة', Z.al.slice(0, 5).map(a => '• ' + esc(a[1])).join('<br>')]] : [])] }; }
if (typeof dashRepPages === 'function') { const _dr = dashRepPages; dashRepPages = function () { const L = _dr.apply(this, arguments); try { const X = pfIniRepRows(); if (!X) return L; const sec = T([[{ v: '<b>مبادرات المدرسة النوعية</b>', cs: 2, bg: HCOL }], ...X.rows.map(r => [{ v: r[0], al: 'right', bg: LCOL, w: '38%' }, { v: r[1], al: 'right' }])]) + sp(6);
  const k = L[0].indexOf('ملاحظات وتوجيهات المدير'), j = k > 0 ? L[0].lastIndexOf('<table', k) : -1; if (j > 0) L[0] = L[0].slice(0, j) + sec + L[0].slice(j); else L[0] += sec; } catch (e) { } return L; }; }
if (typeof portWeekly === 'function') { const _pw = portWeekly; portWeekly = function () { const w = _pw.apply(this, arguments); try { const X = pfIniRepRows(); if (!X) return w; const pg = w.groups[0].pages[0], j = pg.indexOf('</table>');
  if (j > 0) w.groups[0].pages[0] = pg.slice(0, j + 8) + sp(6) + T([[H('مبادرات المدرسة النوعية', { cs: 2 })], ...X.rows.map(r => [{ v: '<b>' + r[0] + '</b>', al: 'right' }, { v: r[1], al: 'right' }])]) + pg.slice(j + 8);
  w.txt += `\n⭐ المبادرات: ${X.Z.n}${X.Z.show ? ' · جاهزة للإبراز ' + X.Z.show : ''}${X.Z.al.length ? '\n' + X.Z.al.slice(0, 3).map(a => '⚠️ ' + a[1]).join('\n') : ''}`; } catch (e) { } return w; }; }
/* ---------- ملف الإنجاز بصيغة Word: صفحة «مبادراتنا النوعية» ---------- */
if (typeof portWordGroups === 'function') { const _wg = portWordGroups; portWordGroups = function () { const G = _wg.apply(this, arguments); try { if (!portSecOn('ini')) return G; const R = pfIniRank().filter(r => r.show); if (!R.length) return G;
  const rows = R.map((r, i) => { const o = r.o, K = r.st.K, S0 = r.st.S, b = typeof pfBen === 'function' ? pfBen(o.p) : 0;
    const k = [K.has && K.good ? `${esc(K.lab)}: ${K.b} ← ${K.a}${K.pct != null ? ` (${K.dir < 0 ? 'انخفاض' : 'تحسّن'} ${K.pct}%)` : ''}` : '', S0 && S0.n >= 5 ? `رضا المستفيدين ${Math.round(S0.avg / 5 * 100)}%` : '', b ? `المستفيدون: ${b.toLocaleString('en')}` : ''].filter(Boolean).join('<br>');
    return [i + 1, { v: `<b>${esc(o.p.t)}</b><br><small>${esc(o.d.t)}</small>`, al: 'right' }, { v: esc((o.p.imp || '').trim() || pfIniImpTxt(o, r.st) || pfIniV(o, 'goal')), al: 'right' }, { v: k || '—', al: 'right' }, r.st.F.length]; });
  G[0].pages.push(title('مبادراتنا النوعية', 'منفذة بأثر مقاس وشواهد موثقة') + T([[H('م', { w: '5%' }), H('المبادرة', { w: '26%' }), H('الأثر'), H('المؤشرات', { w: '24%' }), H('الشواهد', { w: '8%' })], ...rows])); } catch (e) { } return G; }; }

/* ---------- الواجهة: بطاقة «⭐ مبادرات المدرسة النوعية» ---------- */
function portIniCard() {
  const R = pfIniRank(), D = portDoms(), ideas = pfIniIdeas();
  setTimeout(() => { try { pfIniScanOld(); } catch (e) { } let ch = pfIniSyncEvm(); if (pfIniTrack()) ch = 1; if (ch) save(); pfIniSvPull(); if (R.some(r => r.o.x.sv)) portQRLib().catch(() => { }); }, 0);
  const byD = D.map(d => ({ d, n: R.filter(r => r.o.d.id === d.id).length })), none = byD.filter(z => !z.n);
  const cnt = PF_INI_ST.map(s => R.filter(r => r.st.k === s[0]).length), top = R.filter(r => r.show).slice(0, 5).map(r => r.o.x.id);
  const add = `<div class="pnv-add"><input class="in" id="pnvNew" placeholder="✍️ اكتب اسم المبادرة فقط — مثال: مبادرة «قارئ المستقبل» لتحسين مهارات القراءة" autocomplete="off"><button type="button" class="btn pri" data-ia="new">＋ إضافة المبادرة</button></div>
    <p class="hint">يحدد النظام مجالها ومؤشرها، ويكتب أهدافها وخطواتها ومؤشر قياسها وشواهدها، ويُنشئ لها بند تكليف ورابط رفع واستبانة أثر — وتتقدّم دورة حياتها وحدها كلما توفّر دليل.</p>`;
  const pipe = `<div class="pnv-pipe">${PF_INI_ST.map((s, i) => `<div class="pnv-ps" style="--c:${s[3]}"><i>${s[2]}</i><b>${cnt[i]}</b><small>${s[1]}</small></div>`).join('<span class="pnv-ar">←</span>')}</div>`;
  const doms = `<div class="pnv-doms">${byD.map(z => `<span class="pnv-dc${z.n ? '' : ' no'}" style="--c:${z.d.c}" title="${z.n ? '' : 'مجال بلا مبادرة — يظهر لك فقط'}">${z.d.ic} ${esc(z.d.t)} <b>${z.n || '—'}</b></span>`).join('')}</div>${none.length && R.length ? `<p class="pnv-warn">🔒 داخلي: ${none.length === 1 ? 'مجال' : 'مجالات'} بلا مبادرة نوعية (${none.map(z => esc(z.d.t)).join('، ')}) — المجال الخالي من مبادرة هو غالباً أضعف نقطة أمام المقيّم.</p>` : ''}`;
  const idea = ideas.length ? `<details class="pnv-ideas"><summary>💡 أفكار مبادرات مقترحة من فجوات المؤشرات <small>(داخلية — لا تظهر في الملف)</small></summary>${ideas.map(z => `<div class="pnv-idea"><span><b>${esc(z.ind.t)}</b><small>${esc(z.ind.D.d)}</small></span><button type="button" class="btn sm pri" data-ia="adopt" data-ind="${z.ind.id}" data-t="${esc(z.t)}">✅ اعتمدها مبادرة</button><button type="button" class="btn sm ghost" data-ia="ideaNo" data-ind="${z.ind.id}" title="إخفاء الاقتراح">✕</button></div>`).join('')}</details>` : '';
  const list = R.length ? `<div class="pnv-list">${R.map(r => pfIniRow(r, top.includes(r.o.x.id))).join('')}</div>` : `<p class="pf-empty">لا توجد مبادرات بعد — اكتب اسم أول مبادرة بالأعلى.</p>`;
  const outB = R.length ? `<div class="acts wrap pnv-outb"><button type="button" class="btn sm" data-ia="repAll" data-o="pdf">📄 سجل المبادرات PDF</button><button type="button" class="btn sm" data-ia="repAll" data-o="word">📝 Word</button><button type="button" class="btn sm ghost" data-ia="repAll" data-o="pv">👁 معاينة</button>${R.some(r => r.o.x.sv) ? `<button type="button" class="btn sm ghost" data-ia="svPull">🔄 تحديث نتائج الاستبانات</button>` : ''}</div>` : '';
  const AL = pfIniAlerts(), DU = pfIniDups();
  const alB = AL.length ? `<div class="pnv-al">${AL.map(a => `<button type="button" class="pnv-ali ${a[0]}" data-ia="open" data-id="${a[2]}"><i>${a[0] === 'bad' ? '!' : '•'}</i>${esc(a[1])}</button>`).join('')}</div>` : '';
  const duB = DU.length ? `<div class="pnv-dup">${DU.slice(0, 3).map(([a, b, k]) => `<div><span>🔀 قد تكونان مبادرة واحدة: <b>${esc(a.p.t)}</b> و<b>${esc(b.p.t)}</b></span><button type="button" class="btn sm pri" data-ia="merge" data-a="${a.x.id}" data-b="${b.x.id}">دمجهما مع الشواهد</button><button type="button" class="btn sm ghost" data-ia="dupNo" data-k="${k}">ليستا واحدة</button></div>`).join('')}</div>` : '';
  return add + (R.length ? pipe + doms : '') + alB + duB + idea + list + outB;
}
function pfIniRow(r, top) {
  const { o, st, sc } = r, x = o.x, open = PF_INI_OPEN === x.id, K = st.K, S = st.S, ind = pfStdAll().find(z => z.id === x.ind);
  const bar = `<div class="pnv-life">${PF_INI_ST.map((s, i) => `<span class="${i < st.i ? 'dn' : i === st.i ? 'cur' : ''}" style="--c:${s[3]}" title="${s[1]}">${s[2]}<em>${s[1]}</em></span>`).join('')}</div>`;
  const kp = K.has ? `<span class="pnv-k${K.good ? ' up' : ' dn'}">📈 ${esc(K.lab)}: ${K.b}${K.unit === '%' ? '%' : ''} ← ${K.a}${K.unit === '%' ? '%' : ''}${K.pct != null ? ` (${K.good ? 'تحسّن' : 'تغيّر'} ${K.pct}%)` : ''}</span>` : '';
  const sv = S && S.n ? `<span class="pnv-k">📋 ${S.n} ${S.n > 2 && S.n < 11 ? 'ردود' : 'رداً'} · ${(+S.avg).toFixed(1)}/5</span>` : '';
  const head = `<div class="pnv-h" data-ia="open" data-id="${x.id}"><div class="pnv-t"><b>⭐ ${esc(o.p.t)}</b><small><span class="pnv-dm" style="--c:${o.d.c}">${o.d.ic} ${esc(o.d.t)}</span>${ind ? ` · 🎯 ${esc(ind.t)}` : ''}${o.p.who ? ` · 👤 ${esc(o.p.who)}` : ''}</small>
    <div class="pnv-kk"><span class="pnv-st" style="--c:${st.s[3]}">${st.s[2]} ${st.s[1]}</span><span class="pnv-k">🗂️ ${st.F.length ? st.F.length + ' ' + (st.F.length === 1 ? 'شاهد' : st.F.length === 2 ? 'شاهدان' : st.F.length < 11 ? 'شواهد' : 'شاهداً') : 'بلا شواهد بعد'}</span>${kp}${sv}<span class="pnv-k" title="التقييم الذاتي الآلي بمعايير التميز">🏅 ${sc.pct}%</span>${top ? '<span class="pnv-top">مرشحة للإبراز</span>' : ''}${!r.show ? '<span class="pnv-in" title="لا تظهر في الملف حتى تكتمل: تنفيذ + شاهد + أثر">🔒 داخلية</span>' : ''}</div></div><span class="pnv-chev">${open ? '▴' : '▾'}</span></div>`;
  const nx = `<p class="pnv-next">➡️ ${esc(st.next)}</p>`;
  return `<div class="pnv-r${open ? ' open' : ''}" style="--c:${o.d.c}">${head}${bar}${nx}${open ? pfIniDet(r) : ''}</div>`;
}
function pfIniDet(r) {
  const { o, st, sc } = r, x = o.x, A = pfIniAuto(o), di = o.di, pi = o.pi, pk = k => `doms.${di}.pr.${pi}.ini.${k}`, K = st.K, S = st.S, P = PO();
  const inp = (k, ph, v) => `<input class="in" data-pk="${pk(k)}" value="${esc(v != null ? v : x[k] || '')}" placeholder="${esc(ph)}">`;
  const pin = (k, ph) => `<input class="in" data-pk="doms.${di}.pr.${pi}.${k}" value="${esc(o.p[k] || '')}" placeholder="${esc(ph)}"${k === 'who' ? ' list="pfWho"' : ''}>`;
  const ta = (k, ph, auto) => `<textarea class="in" rows="2" data-pk="${pk(k)}" placeholder="${esc(ph)}">${esc(x[k] || '')}</textarea>${!(x[k] || '').trim() && auto ? `<small class="pnv-auto">🪄 يُكتب تلقائياً: ${esc(auto)}</small>` : ''}`;
  const ALL = pfStdAll(), dsel = `<select class="in" data-ia="dom" data-id="${x.id}">${portDoms().map(d => `<option value="${d.id}"${d.id === o.d.id ? ' selected' : ''}>${d.ic} ${esc(d.t)}</option>`).join('')}</select>`;
  const isel = `<select class="in" data-ia="ind" data-id="${x.id}"><option value="">— بلا مؤشر —</option>${pfStdList().map(z => `<optgroup label="${esc(z.D.d)}">${z.S.flatMap(S0 => S0.I).map(i => `<option value="${i.id}"${i.id === x.ind ? ' selected' : ''}>${esc(i.t)}</option>`).join('')}</optgroup>`).join('')}</select>`;
  const hasT = !!portOutStats('t'), hasQ = !!portOutStats('q');
  const ssel = `<select class="in" data-ia="src" data-id="${x.id}">${[['m', 'إدخال القيم قبل/بعد'], ...(hasT ? [['T', 'من نتائج التحصيلي في المنصة']] : []), ...(hasQ ? [['Q', 'من نتائج القدرات في المنصة']] : []), ['sv', 'من استبانة المستفيدين']].map(([v, l]) => `<option value="${v}"${(x.src || 'm') === v ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
  const kpi = `<div class="pnv-sec"><h4>📏 قياس الأثر</h4><div class="pnv-g"><label>مصدر القياس ${ssel}</label>${(x.src || 'm') === 'm' ? `<label class="w">المؤشر ${inp('kpi', A.kpi)}</label><label>قبل التنفيذ ${inp('b4', 'مثال: 62')}</label><label>بعد التنفيذ ${inp('af', 'مثال: 78')}</label><label>الاتجاه الأفضل <select class="in" data-ia="dir" data-id="${x.id}"><option value="1"${K.dir > 0 ? ' selected' : ''}>الأعلى أفضل</option><option value="-1"${K.dir < 0 ? ' selected' : ''}>الأقل أفضل (كالغياب)</option></select></label>` : x.src === 'sv' ? `<label>نسبة الرضا قبل (اختياري) ${inp('b4', 'إن وُجد قياس سابق')}</label>` : ''}</div>
    ${K.has ? `<div class="pnv-kv ${K.good ? 'up' : 'dn'}"><span>قبل<b>${K.b}</b></span><span>بعد<b>${K.a}</b></span><span>${K.good ? 'تحسّن' : 'تغيّر'}<b>${K.pct != null ? K.pct + '%' : K.d}</b></span>${K.from ? `<small>${esc(K.from)}</small>` : ''}</div>` : `<small class="mut">لا قياس بعد — لن يُكتب أي رقم في الملف ما لم يُدخل أو يُستخرج من المنصة.</small>`}</div>`;
  const svB = `<details class="pnv-sec pnv-svd"><summary><b>📋 استبانة أثر المستفيدين</b> <small class="mut">(اختيارية${S && S.n ? ` — ${S.n} ${S.n > 2 && S.n < 11 ? 'ردود' : 'رداً'}` : ''})</small></summary>${x.sv ? `<div class="pnv-sv"><div class="pnv-qr" data-qr="${esc(pfIniSvUrl(o))}">${portQR(pfIniSvUrl(o), 96, '#1e3a8a')}</div><div><input class="in pnv-url" readonly value="${esc(pfIniSvUrl(o))}"><div class="acts wrap"><button type="button" class="btn sm" data-ia="svCopy" data-id="${x.id}">📋 نسخ</button><button type="button" class="btn sm" data-ia="svShare" data-id="${x.id}">📤 مشاركة / واتساب</button><a class="btn sm ghost" href="${esc(pfIniSvUrl(o))}" target="_blank" rel="noopener">👁 فتح</a><button type="button" class="btn sm ghost" data-ia="svOff" data-id="${x.id}">${x.svOff ? '🔓 إعادة فتح' : '🔒 إغلاق الاستبانة'}</button></div></div></div>
      ${S && S.n ? `<div class="pnv-svr"><b>${S.n} ${S.n > 2 && S.n < 11 ? 'مستفيدين' : 'مستفيداً'} · متوسط ${(+S.avg).toFixed(2)} من 5</b>${(x.qs && x.qs.length ? x.qs : PF_INI_Q).map((q, i) => S.per[i] != null ? `<div class="pnv-svb"><span>${esc(q)}</span><i><em style="width:${S.per[i] / 5 * 100}%"></em></i><b>${(+S.per[i]).toFixed(1)}</b></div>` : '').join('')}${Object.keys(S.g || {}).length ? `<small>${Object.entries(S.g).map(([g, n]) => esc(g) + ': ' + n).join(' · ')}</small>` : ''}${(S.c || []).length ? `<details><summary>💬 ملاحظات المستفيدين (${S.c.length})</summary>${S.c.slice().reverse().map(z => `<p class="pnv-cm">«${esc(z.c)}»</p>`).join('')}</details>` : ''}</div>` : '<small class="mut">لا ردود بعد — تتحدث النتائج تلقائياً.</small>'}`
    : `<p class="hint">لمن يرغب فقط: ٥ عبارات بالنجوم يجيب عنها المستفيدون من المبادرة (الطلاب المشاركون أو المعلمون أو أولياء الأمور) — مجهولة الهوية، وتعطي المبادرة رقم أثر إن لم يوجد قياس قبل/بعد.</p><button type="button" class="btn sm pri" data-ia="svMake" data-id="${x.id}">📋 إنشاء رابط الاستبانة والباركود</button>`}</details>`;
  const evB = `<div class="pnv-sec"><h4>🗂️ الشواهد (${st.F.length})</h4><p class="hint">العناصر المطلوبة — أُضيفت تلقائياً بنداً في «🧾 الشواهد المطلوبة والتكليفات» بمسؤولها ورابط رفعها، وما يُعتمد منها يدخل هنا مباشرة:</p><ul class="pnv-ev">${(x.ev || A.ev).map(e => `<li>${esc(e)}</li>`).join('')}</ul>
    ${st.F.length ? `<div class="pnv-fl">${st.F.slice(0, 12).map(f => `<span>${PF_IC(f.type || '')} ${esc(pfStdCut(String(f.name || '').replace(/\.[^.]+$/, ''), 40))}</span>`).join('')}${st.F.length > 12 ? `<span>+${st.F.length - 12}</span>` : ''}</div>` : ''}
    <div class="acts wrap"><label class="btn sm pri">📎 رفع شاهد مباشرة<input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,image/*" data-ia="up" data-id="${x.id}" hidden></label>${x.ind ? `<button type="button" class="btn sm" data-ia="goEvm">🧾 بند التكليف ورابط المسؤول</button>` : ''}</div></div>`;
  const rb = `<div class="pnv-sec"><h4>🏅 التقييم الذاتي بمعايير التميز <small class="mut">(آلي — داخلي)</small></h4><div class="pnv-rb">${PF_INI_RB.map(([k, l]) => `<div><span>${l}</span><i>${[1, 2, 3, 4, 5].map(v => `<em class="${v <= sc.R[k] ? 'on' : ''}"></em>`).join('')}</i><b>${sc.R[k]}/5</b></div>`).join('')}</div><p class="pnv-tot">المجموع ${sc.tot}/25 (${sc.pct}%) ${sc.pct >= 80 ? '— مستوى تميز، مرشحة للجوائز' : sc.pct >= 60 ? '— جيدة، ترتفع بقياس الأثر وتوثيق الاستمرار' : '— تحتاج قياساً وتوثيقاً أكثر'}</p></div>`;
  const plan = `<div class="pnv-sec"><h4>📝 بطاقة المبادرة <small class="mut">(اترك أي خانة فارغة ليكتبها النظام)</small></h4><div class="pnv-g">
    <label>المجال ${dsel}</label><label class="w">المؤشر المرتبط ${isel}</label>
    <label>المسؤول ${pin('who', 'اسم المسؤول')}</label><label>الفئة المستهدفة ${pin('tgt', A.tgt)}</label><label>عدد المستفيدين ${pin('ben', 'مثال: 120')}</label>
    <label>تاريخ البداية ${pfIniDateIn(pk('from'), x.from)}</label><label>تاريخ النهاية ${pfIniDateIn(pk('to'), x.to)}${x.to && /^\d{4}-/.test(x.to) ? `<small class="pnv-auto">📅 <bdi>${esc(pfIniDate(x.to))}</bdi></small>` : ''}</label><label class="w">الشركاء ${inp('part', 'مثال: جمعية … · مستشفى … · أولياء الأمور')}</label>
    <label class="w">فكرة المبادرة ومبررها ${ta('idea', 'سطر أو سطران عن الفكرة', '')}</label><label class="w">الهدف ${ta('goal', A.goal, A.goal)}</label>
    <label class="w">✨ الأثر في سطر <textarea class="in" rows="2" data-pk="doms.${di}.pr.${pi}.imp" placeholder="يُكتب تلقائياً من القياس إن تُرك">${esc(o.p.imp || '')}</textarea>${!(o.p.imp || '').trim() && pfIniImpTxt(o, st) ? `<small class="pnv-auto">🪄 يظهر في الملف: ${esc(pfIniImpTxt(o, st))}</small>` : ''}</label></div>
    <details class="pnv-steps"><summary>🧭 خطوات التنفيذ (${A.steps.length})</summary><ol>${A.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></details></div>`;
  const acts = `<div class="acts wrap pnv-acts"><button type="button" class="btn sm pri" data-ia="form" data-id="${x.id}" data-o="pdf">🖨️ النموذج الرسمي PDF</button><button type="button" class="btn sm" data-ia="form" data-id="${x.id}" data-o="word">📝 Word</button><button type="button" class="btn sm ghost" data-ia="form" data-id="${x.id}" data-o="pv">👁 معاينة</button>
    ${st.k === 'eval' || st.k === 'gen' ? `<label class="pnv-gx"><input type="checkbox" data-ia="genX" data-id="${x.id}" ${x.genX ? 'checked' : ''}> نُقلت التجربة لجهة أخرى (يكفي مع شاهد)</label>` : ''}<button type="button" class="btn sm ghost" data-ia="unIni" data-id="${x.id}" title="تبقى برنامجاً عادياً بشواهده">↩️ إلغاء صفة المبادرة</button></div>`;
  return `<div class="pnv-d">${plan}${kpi}${svB}${evB}${rb}${acts}</div>`;
}
/* الأثر المكتوب آلياً — من الأرقام الفعلية فقط */
function pfIniImpTxt(o, st) {
  st = st || pfIniStage(o); const K = st.K, S = st.S, b = typeof pfBen === 'function' ? pfBen(o.p) : 0, u = K.unit === '%' ? '%' : '', p = [];
  if (K.has && K.good) p.push(`${K.dir < 0 ? 'انخفضت' : 'تحسّن'} ${K.lab} من ${K.b}${u} إلى ${K.a}${u}${K.pct != null ? ` (بنسبة ${K.pct}%)` : ''}`);
  if (S && S.n >= 5 && S.avg >= 3.5) p.push(`بلغ رضا المستفيدين ${Math.round(S.avg / 5 * 100)}% من استجابات ${S.n} ${S.n > 2 && S.n < 11 ? 'مستفيدين' : 'مستفيداً'}`);
  if (b) { const tg = String(pfIniV(o, 'tgt') || ''); p.push(`استفاد منها ${b.toLocaleString('en')} ${/طلاب|الطلاب/.test(tg) ? 'طالباً' : /معلم/.test(tg) ? 'معلماً' : /اولياء|أولياء/.test(tg) ? 'من أولياء الأمور' : 'مستفيداً'}`); }
  return p.join('، ');
}
/* الأثر المكتوب آلياً يظهر في الملف وفي صفحات المجالات حين لا يُكتب يدوياً */
if (typeof portImp === 'function') { const _pi = portImp; portImp = function (d, p, noBen) { if (p && p.ini && !(p.imp || '').trim()) { const o = pfIniAll().find(z => z.p === p); if (o) { const t = pfIniImpTxt(o); if (t) return t; } } return _pi.apply(this, arguments); }; }

/* ---------- النموذج الرسمي للمبادرة (صفحة للطباعة والاعتماد) ---------- */
function portIniForm(o) {
  const st = pfIniStage(o), sc = pfIniScore(o, st), A = pfIniAuto(o), x = o.x, K = st.K, SV = st.S, ind = pfStdAll().find(z => z.id === x.ind), P = PO();
  const R = (l, v) => [H(l, { w: '24%' }), { v: v || '<span style="color:#94a3b8">—</span>', al: 'right' }];
  const qr = x.sv ? portQR(pfIniSvUrl(o), 92, '#0f172a') : '';
  const kRow = K.has ? `${esc(K.lab)}: قبل <b>${K.b}${K.unit === '%' ? '%' : ''}</b> ← بعد <b>${K.a}${K.unit === '%' ? '%' : ''}</b>${K.pct != null ? ` (${K.good ? 'تحسّن' : 'تغيّر'} ${K.pct}%)` : ''}${K.from ? ` — ${esc(K.from)}` : ''}` : esc(x.kpi || A.kpi) + ' — يُقاس قبل التنفيذ وبعده';
  const h = title('نموذج مبادرة نوعية', esc(S.s.school || '') + (P.year ? ' — ' + esc(P.year) : '')) +
    `<div style="display:flex;gap:10px;align-items:flex-start"><div style="flex:1">` + T([R('اسم المبادرة', `<b style="font-size:12pt">${esc(o.p.t)}</b>`), R('المجال', esc(o.d.t)), R('المؤشر المرتبط', ind ? esc(ind.t) + ` <small>(${esc(ind.D.d)})</small>` : ''), R('المسؤول', esc(o.p.who || '')), R('الفئة المستهدفة', esc(pfIniV(o, 'tgt'))), R('المدة', [x.from, x.to].filter(Boolean).map(v => esc(pfIniDate(v))).join(' — ')), R('الشركاء', esc(x.part || ''))]) + `</div>${qr ? `<div style="text-align:center;font-size:8pt;width:100px">${qr}<br>استبانة الأثر</div>` : ''}</div>` + sp(6) +
    T([R('الفكرة والمبرر', esc(x.idea || (ind ? `الارتقاء بمؤشر «${ind.t}» وتحقيق مستوى التميز فيه.` : ''))), R('الهدف', esc(pfIniV(o, 'goal'))), R('مؤشر القياس', kRow), R('الأثر', esc((o.p.imp || '').trim() || pfIniImpTxt(o, st)))]) + sp(6) +
    T([[H('م', { w: '6%' }), H('خطوات التنفيذ'), H('المسؤول', { w: '22%' }), H('الحالة', { w: '16%' })], ...A.steps.map((s, i) => [i + 1, { v: esc(s), al: 'right' }, esc(o.p.who || ''), i === 0 ? (st.i >= 1 ? '✓' : '') : i <= 3 ? (st.i >= 2 ? '✓' : '') : i <= 5 ? (st.i >= 3 ? '✓' : '') : (st.i >= 4 ? '✓' : '')])]) + sp(6) +
    T([[H('الشواهد المطلوبة', { w: '60%' }), H('المتوفر', { w: '40%' })], [{ v: (x.ev || A.ev).map(e => '• ' + esc(e)).join('<br>'), al: 'right' }, { v: `${st.F.length} ${st.F.length > 2 && st.F.length < 11 ? 'شواهد' : 'شاهداً'}${SV && SV.n ? `<br>استبانة: ${SV.n} ${SV.n > 2 && SV.n < 11 ? 'مستفيدين' : 'مستفيداً'} · ${(+SV.avg).toFixed(1)}/5` : ''}` }]]) + sp(4) +
    `<p style="font-size:9pt;margin:4px 0">مرحلة المبادرة: <b>${st.s[1]}</b></p>` + sp(10) + sigs([['المسؤول عن المبادرة', o.p.who || ''], ['مدير المدرسة', S.s.principal || '']]);
  return [{ land: false, pages: [h] }];
}
function portIniRegister() {
  const R = pfIniRank(); if (!R.length) return [];
  const rows = R.map((r, i) => { const o = r.o, K = r.st.K; return [i + 1, { v: `<b>${esc(o.p.t)}</b>`, al: 'right' }, esc(o.d.t), esc(o.p.who || ''), r.st.s[1], r.st.F.length, K.has ? `${K.b} ← ${K.a}` : '—', r.st.S && r.st.S.n ? `${(+r.st.S.avg).toFixed(1)}/5 (${r.st.S.n})` : '—']; });
  const pages = []; for (let k = 0; k < rows.length; k += 18) pages.push(title('سجل مبادرات المدرسة النوعية' + (k ? ' (تابع)' : ''), esc(S.s.school || '')) + T([[H('م', { w: '5%' }), H('المبادرة'), H('المجال', { w: '14%' }), H('المسؤول', { w: '16%' }), H('المرحلة', { w: '10%' }), H('الشواهد', { w: '8%' }), H('القياس', { w: '11%' }), H('رضا المستفيدين', { w: '11%' })], ...rows.slice(k, k + 18)]) + (k + 18 >= rows.length ? sp(14) + sigs([['منسق التميز', ''], ['مدير المدرسة', S.s.principal || '']]) : ''));
  return [{ land: true, pages }];
}

/* ---------- صفحة «مبادراتنا النوعية» في الملف: الجاهزة فقط، مرتبة بقوة الأثر ---------- */
function portIniSlides() {
  const R = pfIniRank().filter(r => r.show); if (!R.length) return [];
  const TH = PO().thumbs || {}, out = [];
  const cardH = r => { const o = r.o, st = r.st, K = st.K, S = st.S, f = st.F.find(z => (TH[z.id] || []).length), img = f ? TH[f.id][0] : '', b = typeof pfBen === 'function' ? pfBen(o.p) : 0;
    const qr = f && f.up && PO().qrEv !== 0 ? portQR(PF_ORIGIN() + '/api/sync?pf=' + f.id, 54, '#0f172a') : '';
    const kv = [K.has && K.good ? `<span><b dir="ltr">${K.pct != null ? (K.dir < 0 ? '−' : '+') + K.pct + '%' : K.a}</b>${K.dir < 0 ? 'انخفاض ' : ''}${esc(K.lab)}</span>` : '', S && S.n >= 5 ? `<span><b>${Math.round(S.avg / 5 * 100)}%</b>رضا المستفيدين</span>` : '', b ? `<span><b>${b.toLocaleString('en')}</b>مستفيداً</span>` : '', `<span><b>${st.F.length}</b>${st.F.length === 1 ? 'شاهد' : st.F.length === 2 ? 'شاهدان' : st.F.length < 11 ? 'شواهد' : 'شاهداً'}</span>`].filter(Boolean).slice(0, 3).join('');
    return `<div class="pini-c" style="--c:${o.d.c}">${img ? `<div class="pini-im" style="background-image:url('${img}')"></div>` : `<div class="pini-im ill">${ILL(PF_DILL[o.d.id] || 'bulb', 70)}</div>`}<div class="pini-b"><span class="pini-d">${o.d.ic} ${esc(o.d.t)}</span><h3>${esc(o.p.t)}</h3><p>${esc((o.p.imp || '').trim() || pfIniImpTxt(o, st) || pfIniV(o, 'goal'))}</p><div class="pini-k">${kv}</div>${st.k === 'gen' ? '<em class="pini-g">🌍 تجربة معمَّمة</em>' : ''}</div>${qr ? `<i class="pini-q">${qr}</i>` : ''}</div>`; };
  for (let k = 0; k < R.length; k += 4) { const part = R.slice(k, k + 4); out.push(`<h2 class="ps-h">⭐ مبادراتنا النوعية${k ? ' <small>(تابع)</small>' : ''}</h2>${!k ? `<p class="ps-sub">${R.length} ${R.length === 1 ? 'مبادرة' : R.length === 2 ? 'مبادرتان' : R.length < 11 ? 'مبادرات' : 'مبادرة'} نوعية منفذة بأثر مقاس وشواهد موثقة</p>` : ''}<div class="pini n${part.length}">${part.map(cardH).join('')}</div>`); }
  return out;
}

/* ---------- الأحداث ---------- */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-ia]'); if (!b || TAB !== 'port' || b.tagName === 'SELECT' || (b.tagName === 'INPUT' && b.type !== 'button')) return; const a = b.dataset.ia, id = b.dataset.id, o = id ? pfIniFind(id) : null, y = scrollY;
  const rr = () => { render(); scrollTo(0, y); };
  if (a === 'new') { const el = document.getElementById('pnvNew'), t = el && el.value; if (!String(t || '').trim()) return toast('اكتب اسم المبادرة', true); const r = pfIniCreate(t, 'u'); if (!r) return; PF_INI_OPEN = r.x.id; pfIniSyncEvm(); save(); rr(); const d = r.d, ind = pfStdAll().find(z => z.id === r.x.ind); toast(`⭐ أُضيفت في «${d.t}»${ind ? ' ومرتبطة بمؤشر «' + ind.t + '»' : ''} — واستُكمل الباقي آلياً`); return; }
  if (a === 'adopt') { const r = pfIniCreate(b.dataset.t, 'u', b.dataset.ind); if (!r) return; PF_INI_OPEN = r.x.id; pfIniSyncEvm(); save(); rr(); toast('✅ اعتُمدت المبادرة — عدّل اسمها كما تشاء'); return; }
  if (a === 'ideaNo') { const P = PO(); P.iniNo = [...new Set([...(P.iniNo || []), b.dataset.ind])]; save(); rr(); return; }
  if (a === 'open') { PF_INI_OPEN = PF_INI_OPEN === id ? '' : id; rr(); return; }
  if (a === 'repAll') { const G = portIniRegister(); return b.dataset.o === 'pv' ? openPreview(G, fname('سجل المبادرات النوعية')) : pfOut(G, fname('سجل المبادرات النوعية'), b.dataset.o); }
  if (a === 'svPull') { await pfIniSvPull(true); toast('🔄 حُدّثت نتائج الاستبانات'); return; }
  if (a === 'goEvm') return portGoCard('evm');
  if (a === 'merge') { const A = pfIniFind(b.dataset.a), B = pfIniFind(b.dataset.b); if (!A || !B) return; if (!confirm(`دمج «${B.p.t}» في «${A.p.t}»؟ تنتقل كل شواهدها وبياناتها، ويبقى الاسم الأول.`)) return; if (pfIniMerge(A.x.id, B.x.id)) { PF_INI_OPEN = A.x.id; save(); rr(); toast('🔀 دُمجت المبادرتان مع شواهدهما'); } return; }
  if (a === 'dupNo') { const P = PO(); P.iniDupNo = [...new Set([...(P.iniDupNo || []), b.dataset.k])]; save(); rr(); return; }
  if (!o) return;
  if (a === 'form') { const G = portIniForm(o); return b.dataset.o === 'pv' ? openPreview(G, fname('مبادرة - ' + o.p.t)) : pfOut(G, fname('مبادرة - ' + o.p.t), b.dataset.o); }
  if (a === 'svMake') return pfIniSvMake(o);
  if (a === 'svCopy') { try { await navigator.clipboard.writeText(pfIniSvUrl(o)); toast('📋 نُسخ رابط الاستبانة'); } catch (x) { toast('انسخ الرابط من الخانة', true); } return; }
  if (a === 'svShare') { const t = `📋 شاركنا رأيك في مبادرة «${o.p.t}» — ${S.s.school || ''}\n(استبانة قصيرة مجهولة الهوية — أقل من دقيقة)\n${pfIniSvUrl(o)}`; if (navigator.share) navigator.share({ text: t }).catch(() => { }); else window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank'); return; }
  if (a === 'svOff') { o.x.svOff = !o.x.svOff; save(); await pfIniSvMake(o); return; }
  if (a === 'unIni') { if (!confirm('إلغاء صفة المبادرة؟ يبقى «' + o.p.t + '» برنامجاً عادياً بكل شواهده.')) return; const sv = o.x.sv; delete o.p.ini; pfIniSyncEvm(); save(); if (sv && pfCode()) fetch('/api/sync?svt=' + sv, { method: 'DELETE', headers: { 'x-code': pfCode() } }).catch(() => { }); rr(); return; }
});
document.addEventListener('change', async e => {
  const el = e.target; if (!el.dataset || !el.dataset.ia || TAB !== 'port') return; const a = el.dataset.ia, o = el.dataset.id ? pfIniFind(el.dataset.id) : null, y = scrollY; if (!o && a !== 'up') return;
  if (a === 'dom') { const P = PO(), to = P.doms.find(d => d.id === el.value); if (!to || to.id === o.d.id) return; const C = pfStdCfg(), k0 = o.d.id + '|' + o.pi; if (o.x.ind && C.on[o.x.ind]) C.on[o.x.ind] = C.on[o.x.ind].filter(z => z !== k0); const j = portMoveProg(o.d.id, o.pi, to.id); if (j >= 0 && o.x.ind) C.on[o.x.ind] = [...new Set([...(C.on[o.x.ind] || []), to.id + '|' + j])]; pfIniSyncEvm(); save(); render(); scrollTo(0, y); toast('نُقلت المبادرة بشواهدها إلى «' + to.t + '»'); return; }
  if (a === 'ind') { const C = pfStdCfg(), k = o.d.id + '|' + o.pi; if (o.x.ind && C.on[o.x.ind]) C.on[o.x.ind] = C.on[o.x.ind].filter(z => z !== k); o.x.ind = el.value; if (el.value) C.on[el.value] = [...new Set([...(C.on[el.value] || []), k])]; pfIniSyncEvm(); save(); render(); scrollTo(0, y); return; }
  if (a === 'src') { o.x.src = el.value; save(); render(); scrollTo(0, y); return; }
  if (a === 'dir') { o.x.dir = +el.value; save(); render(); scrollTo(0, y); return; }
  if (a === 'genX') { o.x.genX = el.checked ? Date.now() : 0; save(); render(); scrollTo(0, y); return; }
  if (a === 'up') { const o2 = pfIniFind(el.dataset.id); if (!o2 || !el.files.length) return; const P = PO(), before = new Set(P.files.map(f => f.id)); toast('⏳ يُرفع ويُقرأ…'); await pfAdd([...el.files], o2.d.id, o2.pi);
    P.files.filter(f => !before.has(f.id)).forEach(f => { f.dom = o2.d.id; f.prog = o2.pi; f.auto = 0; f.conf = 3; }); save(); render(); scrollTo(0, y); toast('✅ أُضيفت الشواهد إلى المبادرة'); return; }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target && e.target.id === 'pnvNew') { e.preventDefault(); const b = document.querySelector('[data-ia="new"]'); if (b) b.click(); } });

/* ---------- الربط بالمراحل والإخراج ---------- */
{ const s = PF_STG.find(z => z.k === 'dom'); if (s && !s.cards.includes('ini')) s.cards.splice(Math.max(0, s.cards.indexOf('doms') + 1), 0, 'ini'); }
if (!PF_SECS.some(z => z[0] === 'ini')) { const i = PF_SECS.findIndex(z => z[0] === 'story'); PF_SECS.splice(i < 0 ? PF_SECS.length - 1 : i, 0, ['ini', 'مبادراتنا النوعية']); }
if (!PF_ORD.some(z => z[0] === 'ini')) { const i = PF_ORD.findIndex(z => z[0] === 'gal'); PF_ORD.splice(i < 0 ? PF_ORD.length - 1 : i + 1, 0, ['ini', 'مبادراتنا النوعية']); }
if (typeof portCards12 === 'function') { const _c12 = portCards12; portCards12 = function (st, map, card) { _c12.apply(this, arguments); setTimeout(() => { try { pfIniScanOld(); } catch (e) { } }, 0); if (st === 'dom') { const n = pfIniAll().length; map.ini = card('ini', '⭐ مبادرات المدرسة النوعية' + (n ? ` <small class="pnv-n">${n}</small>` : ''), portIniCard(), 'اكتب اسم المبادرة فقط — ويستكمل النظام مجالها ومؤشرها وأهدافها وقياسها وشواهدها واستبانتها ودورة حياتها ونموذجها الرسمي آلياً'); } }; }
/* شارة المبادرات في بطاقة كل مجال، ونجمة على اسم المبادرة بين البرامج */
if (typeof portDomCard === 'function') { const _dc = portDomCard; portDomCard = function (d, di) { let h = _dc.apply(this, arguments); try { const n = d.pr.filter(p => p && p.ini && (p.t || '').trim()).length;
  if (n) h = h.replace(`<b>${esc(d.t)}</b>`, `<b>${esc(d.t)}</b><span class="pnv-db" title="مبادرات نوعية في هذا المجال">⭐ ${n}</span>`);
  d.pr.forEach((p, pi) => { if (p && p.ini) h = h.replace(`<input class="in" data-pk="doms.${di}.pr.${pi}.t"`, `<input class="in pnv-it" title="⭐ مبادرة نوعية" data-pk="doms.${di}.pr.${pi}.t"`); }); } catch (e) { } return h; }; }
/* البرامج في صفحات المجالات: نجمة قبل اسم المبادرة */
if (typeof portDomInfo === 'function') { const _di = portDomInfo; portDomInfo = function (d) { const L = _di.apply(this, arguments); try { const T = d.pr.filter(p => p && p.ini && (p.t || '').trim()).map(p => esc(p.t)); if (!T.length) return L; return L.map(h => T.reduce((a, t) => a.split('>' + t + '<').join('>⭐ ' + t + '<'), h)); } catch (e) { return L; } }; }

/* ---------- اكتشاف المبادرات من الملفات المرفوعة (آلياً) ----------
   ملف يخص مبادرة قائمة ← يُنقل إليها. ملف عنوانه «مبادرة …» ولا مقابل له ← تُنشأ المبادرة ويُوضع فيها،
   ثم يستكمل النظام كل شيء آلياً. لا يمس ما وضعته أنت يدوياً. */
const PF_INI_STOP = new Set(['مبادره', 'مبادرات', 'لتحسين', 'تحسين', 'لتعزيز', 'تعزيز', 'في', 'من', 'الى', 'على', 'علي', 'عن', 'مع', 'و', 'ل', 'ال', 'المدرسه', 'مدرسه', 'الطلاب', 'طلاب', 'برنامج', 'شواهد', 'صور', 'تقرير', 'خطه', 'كشف', 'حضور', 'ختامي', 'تنفيذ', 'نموذج', 'استماره', 'للعام', 'العام', 'الدراسي', 'الفصل', 'الاول', 'الثاني', 'الثالث', 'هـ', 'ه']);
const pfIniTok = t => normName(t).replace(/[^؀-ۿ\s]/g, ' ').split(/\s+/).map(w => w.replace(/^(و|ب|ل)(?=ال)/, '')).filter(w => w.length > 1 && !PF_INI_STOP.has(w));
/* عنوان المبادرة من اسم الملف أو من أول سطور محتواه */
function pfIniTitleOf(f) {
  const clean = s => String(s || '').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[_\-–—]+/g, ' ').replace(/[\d٠-٩]+([\/.\-][\d٠-٩]+)*/g, ' ').replace(/\s+/g, ' ').trim();
  const pick = s => { const m = clean(s).match(/(?:^|[\s«"“(])مبادر[ةه]\s*[«"“(]?\s*([^»"”)\n.،,؛:]{3,60})/); if (!m || /^(الخاص|التي|الذي|المذكور|المقترح|الحالي|هذه|هذا|وزار|الوزار|المدرس|مدرس|تم|سيتم|رقم|بعنوان$)/.test(normName(m[1]).trim())) return ''; let t = m[1].replace(/\s+(صور|تقرير|شواهد|خطة|كشف|حضور|ختامي|تنفيذ|نموذج)(\s.*)?$/, '').trim(); const w = pfIniTok(t); return w.length >= 1 && t.length >= 3 ? 'مبادرة ' + t : ''; };
  const t = pick(f.name) || pick(String(f.txt || '').slice(0, 150)); return t && !/وزار|رؤيه|رؤية|تنميه القدرات|تنمية القدرات|الوطني[هة]? لل|الاكاديمي/.test(t) ? t : '';
}
/* مدى انتماء ملف لمبادرة قائمة (٠..١) */
function pfIniMatch(f, o) { const K = pfIniTok(o.p.t); if (!K.length) return 0; const T = new Set(pfIniTok((f.name || '') + ' ' + String(f.txt || '').slice(0, 1500))); const a = K.filter(k => T.has(k)).length / K.length;
  /* أو: عنوان «مبادرة …» في الملف كلماته كلها ضمن اسم المبادرة (مثل «قارئ المستقبل» ↔ «مبادرة قارئ المستقبل لتحسين…») */
  const t = pfIniTitleOf(f), W = t ? pfIniTok(t) : [], KS = new Set(K), b = W.length >= 1 && W.every(w => KS.has(w)) ? Math.max(0.7, W.length / K.length) : 0; return Math.max(a, b); }
function pfIniFromFiles(L) {
  const made = [], moved = []; if (!L || !L.length) return { made, moved };
  const byT = new Map();
  L.forEach(f => { if (f.auto === 0 && (f.conf || 0) >= 3) return; /* وضعته يدوياً */
    const I = pfIniAll(); let best = null, bs = 0; I.forEach(o => { const s = pfIniMatch(f, o); if (s > bs) { bs = s; best = o; } });
    if (best && bs >= 0.67) { if (f.dom !== best.d.id || f.prog !== best.pi) { f.dom = best.d.id; f.prog = best.pi; f.auto = 1; f.conf = 2; moved.push([f, best]); } return; }
    const t = pfIniTitleOf(f); if (!t) return; const k = pfIniTok(t).join(' '); if (!byT.has(k)) byT.set(k, { t, F: [] }); byT.get(k).F.push(f); });
  L.forEach(f => { f.iniC = String(f.txt || '').trim() || !/^image\//.test(f.type || '') ? 2 : 1; });
  byT.forEach(({ t, F }) => { const ex = pfIniAll().find(o => pfIniTok(o.p.t).join(' ') === pfIniTok(t).join(' ')); let o = ex;
    if (!o) { const r = pfIniCreate(t, 'u'); if (!r) return; r.x.by = 'f'; o = pfIniFind(r.x.id); if (!o) return; made.push(o); }
    F.forEach(f => { f.dom = o.d.id; f.prog = o.pi; f.auto = 1; f.conf = 2; moved.push([f, o]); }); });
  /* مرور ثانٍ: ملفات الدفعة نفسها التي تخص مبادرة أُنشئت للتو */
  if (made.length) L.forEach(f => { if ((f.auto === 0 && (f.conf || 0) >= 3) || moved.some(z => z[0] === f)) return; const o = made.find(o => pfIniMatch(f, o) >= 0.67); if (o) { f.dom = o.d.id; f.prog = o.pi; f.auto = 1; f.conf = 2; moved.push([f, o]); } });
  if (made.length || moved.length) { try { pfIniSyncEvm(); } catch (e) { } }
  return { made, moved };
}
if (typeof pfAdd === 'function') { const _pa = pfAdd; pfAdd = async function (files, dom, prog) {
  const P = PO(), before = new Set((P.files || []).map(f => f.id)); const r = await _pa.apply(this, arguments);
  try { if (dom === 'auto' || dom == null || dom === '') { const L = (P.files || []).filter(f => !before.has(f.id)); const R = pfIniFromFiles(L);
    if (R.made.length || R.moved.length) { save(); setTimeout(() => { try { toast(R.made.length ? `⭐ اكتشفتُ ${R.made.length === 1 ? 'مبادرة جديدة' : R.made.length === 2 ? 'مبادرتين جديدتين' : R.made.length + ' مبادرات جديدة'} في ملفاتك: ${R.made.map(o => '«' + o.p.t + '»').join('، ')} — أُضيفت في مجالها واستُكمل الباقي آلياً` : `⭐ رُبط ${R.moved.length === 1 ? 'ملف واحد' : R.moved.length === 2 ? 'ملفان' : R.moved.length + ' ملفات'} بمبادراته تلقائياً`); } catch (e) { } if (typeof render === 'function') { const y = scrollY; render(); scrollTo(0, y); } }, 300); } } } catch (e) { }
  return r; }; }
/* ملفات قديمة: تُفحص مرة واحدة عند فتح ملف الإنجاز */
function pfIniScanOld() { const P = PO(); P.iniScan2 = 1; const L = (P.files || []).filter(f => f.auto !== 0 && (!f.iniC || (f.iniC === 1 && String(f.txt || '').trim()))); if (!L.length) return; const R = pfIniFromFiles(L); if (!R.made.length && !R.moved.length) { save(); return; } if (R.made.length || R.moved.length) { save(); setTimeout(() => { try { toast(`⭐ راجعتُ ملفاتك السابقة: ${R.made.length ? (R.made.length === 1 ? 'مبادرة جديدة' : R.made.length + ' مبادرات') + ' اكتُشفت' : ''}${R.made.length && R.moved.length ? '، و' : ''}${R.moved.length ? R.moved.length + ' ملف رُبط بمبادرته' : ''}`); } catch (e) { } }, 900); } }

/* ---------- إعادة تقدير الملفات التي لم تُراجع بعد بالمعرفة الأحدث (مرة لكل تحديث للمصنّف) ---------- */
const PF_CLS_V = 'c3';
function pfReclassPending() {
  const P = PO(); if (P.clsV === PF_CLS_V || typeof pfClassify2 !== 'function') return; P.clsV = PF_CLS_V; let n = 0, sure = 0;
  /* على دفعات صغيرة في أوقات فراغ الجهاز — فلا تتجمد الصفحة مهما كثرت الملفات */
  const L = (P.files || []).filter(f => { if (!f.auto || f.lock || (f.conf || 0) >= 3) return false; const o = P.doms.find(d => d.id === f.dom), pr = o && f.prog >= 0 ? o.pr[f.prog] : null; return !(pr && pr.ini); });
  const idle = window.requestIdleCallback || (fn => setTimeout(() => fn({ timeRemaining: () => 12 }), 30));
  const step = dl => { const t0 = performance.now(); while (L.length && performance.now() - t0 < 25) { const f = L.shift(); try { const c = pfClassify2(f.name || '', f.txt || ''); if (!c || c.dom === 'gen' || !c.s) continue;
      if (c.dom !== f.dom || c.prog !== f.prog || (c.conf || 0) !== (f.conf || 0)) { f.dom = c.dom; f.prog = c.prog; f.conf = c.conf; f.why = c.why || ''; n++; if (c.conf >= 2) sure++; } } catch (e) { } }
    if (L.length) return idle(step, { timeout: 1500 });
    save(); if (n) { try { toast(`🧠 أعدتُ تقدير ${n === 1 ? 'ملف واحد' : n === 2 ? 'ملفين' : n + ' ملفات'} لم تُراجع بعد${sure ? ` — ${sure} منها صار مكانه مؤكداً` : ''}`); } catch (e) { } if (TAB === 'port') { const y = scrollY; render(); scrollTo(0, y); } } };
  save(); idle(step, { timeout: 1500 });
}
if (typeof portCards12 === 'function') { const _c12b = portCards12; portCards12 = function () { _c12b.apply(this, arguments); setTimeout(() => { try { pfReclassPending(); } catch (e) { } }, 0); }; }

/* ---------- أداء: الحسابات التحليلية الثقيلة تُحسب مرة واحدة في كل عرض للصفحة ----------
   (كانت تُعاد عشرات المرات: مرة لكل مسؤول ولكل بطاقة) — خارج العرض تبقى كما هي دائماً */
['pfIntel', 'pfStd', 'pfSim', 'pfGapPlan', 'pfEvmItems', 'pfIniAll', 'pfIniRank', 'pfIniAlerts', 'pfIniIdeas', 'portCounts', 'pfStdAll', 'pfIniSum'].forEach(n => {
  const f = window[n]; if (typeof f !== 'function' || f.__m) return;
  const w = function () { if (typeof RENDERING === 'undefined' || !RENDERING || arguments.length) return f.apply(this, arguments); const k = '§' + n; if (k in RC) return RC[k]; return (RC[k] = f.apply(this, arguments)); };
  w.__m = 1; window[n] = w; });
