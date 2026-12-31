/* ===================== 🏆 ملف إنجاز المدرسة =====================
   صفحة كاملة قابلة للتحرير: الهوية والرؤية والرسالة والقيم والأهداف، فريق الإعداد والفريق الإداري (مرتبطان ببيانات المنصة)،
   أعداد الطلاب والمعلمين (تلقائياً من المنصة أو يدوياً أو من ملف Excel) ومقارنة السنوات، ومحاور التميز التشغيلي ببرامجها ومسؤوليها
   وشواهدها (ملفات PDF/Word/Excel/صور تُرفع وتُنشر برابط وباركود). الإخراج: شرائح أفقية مصممة ← معاينة/طباعة/PDF، ونسخة Word منظمة، وExcel للبيانات.
   لا أسماء ولا بيانات حقيقية في الكود: كل ذلك يُدخله المستخدم أو يُسحب من بيانات المنصة المحفوظة في حسابه. */
const PORT_DOMS = [
  { id: 'adm', t: 'الإدارة المدرسية', c: '#1d4ed8', ic: '🏫', ax: ['بناء خطة تشغيلية دقيقة تنظّم العمل المدرسي وتضمن انسيابيته.', 'تكامل أدوار الفريق الإداري والتعليمي وتفويض الصلاحيات بوضوح.', 'تطبيق معايير الحوكمة وضمان كفاءة الأداء والالتزام باللوائح.'], pr: ['الاجتماعات واللقاءات', 'الزيارات الصفية', 'التقويم المدرسي (الذاتي والخارجي)', 'الخطة التشغيلية ومتابعتها', 'اللجان والحوكمة'] },
  { id: 'tch', t: 'التدريس', c: '#0f766e', ic: '📚', ax: ['تخطيط الدروس وفق نواتج التعلم ونظام المسارات.', 'تنويع استراتيجيات التدريس وتوظيف التقنية والمنصات التعليمية.', 'التقويم البنائي المستمر والتغذية الراجعة الفاعلة.'], pr: ['التخطيط للدروس', 'تنويع استراتيجيات التدريس', 'توظيف التقنية ومنصة مدرستي', 'التقويم البنائي', 'المشاريع والواجبات الأدائية'] },
  { id: 'out', t: 'نواتج التعلم', c: '#7c3aed', ic: '🎯', ax: ['تحليل نتائج الاختبارات وبناء الخطط العلاجية والإثرائية.', 'الاستعداد المبكر للاختبارات الوطنية (القدرات والتحصيلي ونافس).', 'رعاية الموهوبين والمتفوقين وتحفيزهم.'], pr: ['تحليل نتائج الاختبارات', 'الخطط العلاجية والإثرائية', 'الاستعداد لاختبارات القدرات والتحصيلي', 'رعاية الموهوبين'] },
  { id: 'gui', t: 'التوجيه الطلابي', c: '#0891b2', ic: '🧭', ax: ['برامج وقائية وإنمائية تعزّز الصحة النفسية والسلوك الإيجابي.', 'الإرشاد الأكاديمي والمهني لاختيار المسارات والتخصص الجامعي.', 'شراكة فاعلة مع الأسرة ومتابعة الحالات الفردية.'], pr: ['البرامج الوقائية', 'دراسة الحالات الفردية', 'الإرشاد المهني والجامعي', 'تعزيز السلوك الإيجابي والانضباط', 'التواصل مع أولياء الأمور', 'تكريم المتفوقين', 'الشراكة المجتمعية'] },
  { id: 'pd', t: 'التطوير المهني', c: '#ea580c', ic: '📈', ax: ['تحديد الاحتياجات التدريبية وبناء خطة تطوير مهني.', 'نقل أثر التدريب إلى الممارسة الصفية.', 'بناء مجتمعات تعلم مهنية فاعلة وتبادل الخبرات.'], pr: ['الدورات التدريبية', 'مجتمعات التعلم المهنية', 'الزيارات المتبادلة', 'الدروس التطبيقية', 'الورش والقراءات التربوية'] },
  { id: 'act', t: 'النشاط الطلابي', c: '#16a34a', ic: '🏅', ax: ['برامج نوعية تعزّز الهوية الوطنية والقيم.', 'اكتشاف المواهب وتنمية المهارات عبر الأندية والمسابقات.', 'العمل التطوعي والشراكة المجتمعية.'], pr: ['خطة برامج النشاط (حسبة 10%)', 'الأندية الطلابية', 'المناسبات الوطنية والعالمية', 'المسابقات', 'البرامج التطوعية', 'الرحلات والزيارات'] },
  { id: 'env', t: 'البيئة المدرسية', c: '#ca8a04', ic: '🌿', ax: ['بيئة آمنة وصحية ومحفّزة للتعلم.', 'جاهزية المرافق والمعامل والتجهيزات.', 'خطط الأمن والسلامة والإخلاء.'], pr: ['الأمن والسلامة والإخلاء', 'النظافة والصيانة', 'تهيئة الفصول والمعامل', 'الصحة المدرسية', 'تحسين المرافق'] },
  { id: 'al', t: 'التعلم النشط', c: '#db2777', ic: '💡', ax: ['جعل الطالب محور العملية التعليمية.', 'تنويع استراتيجيات التعلم النشط داخل الصف.', 'قياس أثر التعلم النشط على نواتج التعلم.'], pr: ['التعلم التعاوني', 'الخرائط الذهنية', 'التعلم القائم على المشروعات', 'العصف الذهني', 'التعلم باللعب والمحاكاة', 'الصف المقلوب'] }
];
const PORT_ICONS = ['🏫', '📚', '🎯', '🧭', '📈', '🏅', '🌿', '💡', '🤝', '🧪', '💻', '📊', '🛡️', '🌟', '🎓', '🗂️'];
const PORT_ADMIN_RX = /مدير|وكيل|موجه|مرشد|رائد|إداري|اداري|مسجل|محضر|سكرتير|أمين|امين/;
const pid = () => Array.from(crypto.getRandomValues(new Uint8Array(15)), b => 'abcdefghijkmnopqrstuvwxyz23456789'[b % 33]).join('') + Date.now().toString(36);
function portDef() {
  return {
    v: 1, title: 'ملف إنجاز ' + portSchoolShort(), slogan: 'تعليم نوعي.. نحو عام دراسي استثنائي', year: (S.s.yearTxt || '1448هـ').replace(/\s*هـ?$/, '') + 'هـ',
    intro: 'تسعى المدرسة إلى تقديم تعليم ثانوي نوعي عبر نظام المسارات، في بيئة تعليمية آمنة ومحفّزة تُنمّي المعارف والمهارات والقيم، وتهيّئ الطلاب للتعليم الجامعي وسوق العمل، بشراكة فاعلة مع الأسرة والمجتمع، تحقيقاً لمستهدفات رؤية المملكة 2030 وبرنامج تنمية القدرات البشرية.',
    vision: 'بيئة تعليمية محفّزة تُخرّج جيلاً متميزاً، معتزاً بدينه ووطنه، مبدعاً ومنافساً عالمياً.',
    mission: 'تقديم تعليم ثانوي نوعي عبر نظام المسارات، بكوادر مؤهلة وممارسات تدريسية حديثة وشراكة مجتمعية فاعلة، تُنمّي المعرفة والمهارة والقيم وتهيّئ الطالب للجامعة وسوق العمل.',
    values: [{ t: 'الانتماء', i: '🇸🇦' }, { t: 'الإتقان', i: '🎯' }, { t: 'الانضباط', i: '⏱️' }, { t: 'المسؤولية', i: '🤝' }, { t: 'الإبداع', i: '💡' }, { t: 'التعاون', i: '🧩' }],
    goals: [
      { t: 'رفع نواتج التعلم', d: 'تحسين نتائج الطلاب في الاختبارات المدرسية والوطنية (القدرات والتحصيلي).' },
      { t: 'تفعيل نظام المسارات', d: 'إرشاد أكاديمي ومهني يساعد الطالب على اختيار المسار والتخصص المناسب.' },
      { t: 'تعزيز الانضباط والقيم', d: 'ترسيخ السلوك الإيجابي والهوية الوطنية والمواظبة.' },
      { t: 'تطوير الممارسات التدريسية', d: 'نشر استراتيجيات التعلم النشط وتوظيف التقنية في التعليم.' },
      { t: 'التطوير المهني المستدام', d: 'بناء مجتمعات تعلم مهنية وتبادل الخبرات ونقل أثر التدريب.' },
      { t: 'بيئة آمنة وشراكة فاعلة', d: 'بيئة مدرسية محفّزة وشراكة مثمرة مع الأسرة والمجتمع.' }
    ],
    team: [{ n: S.s.principal || '', w: 'المشرف العام' }, { n: S.s.eduDep || '', w: 'الإعداد' }, { n: '', w: 'التنسيق والإخراج' }, { n: '', w: 'فريق التوثيق' }],
    admin: portAdminSeed(),
    counts: null, cls: null, tchN: null, staffN: null, hist: [],
    doms: PORT_DOMS.map(d => ({ id: d.id, t: d.t, c: d.c, ic: d.ic, on: true, ax: d.ax.slice(), pr: d.pr.map(t => ({ t, n: '', who: '' })), url: '', pub: '' })),
    head: ['المملكة العربية السعودية', 'وزارة التعليم', 'إدارة تعليم جدة', S.s.school || 'مدرسة بلاط الشهداء الثانوية'], teamNote: '',
    files: [], closing: 'شكراً لكم', sec: { team: 1, vm: 1, goals: 1, admin: 1, counts: 1, hist: 1, doms: 1 }
  };
}
function portSchoolShort() { const n = String(S.s.school || 'المدرسة').trim(), m = n.match(/^مدرسة\s+(.+?)\s+(الثانوية|المتوسطة|الابتدائية)$/); return m ? { 'الثانوية': 'ثانوية ', 'المتوسطة': 'متوسطة ', 'الابتدائية': 'ابتدائية ' }[m[2]] + m[1] : n; }
function portAdminSeed() {
  const L = [], add = (n, w) => { n = String(n || '').trim(); if (n && !L.some(x => normName(x.n) === normName(n))) L.push({ n, w }); };
  add(S.s.principal, 'مدير المدرسة'); add(S.s.eduDep, 'وكيل الشؤون التعليمية'); add(S.s.stuDep, 'وكيل شؤون الطلاب');
  try { planPeople().forEach(p => { const w = (p.l.map(o => o.x.w).find(w => PORT_ADMIN_RX.test(w || '')) || '').trim(); if (w) add(p.n, w); }); } catch (e) { }
  const ord = w => ['مدير', 'وكيل الشؤون التعليمية', 'وكيل الشؤون المدرسية', 'وكيل شؤون الطلاب', 'موجه', 'مرشد', 'رائد'].findIndex(k => w.includes(k));
  return L.sort((a, b) => ((ord(a.w) + 1) || 99) - ((ord(b.w) + 1) || 99));
}
/* ===== 🗄️ المصغّرات خارج ذاكرة المتصفح المحدودة: سفاري يسمح بنحو 5 م.ب فقط لكل الموقع، والمصغّرات وحدها قد تبلغ ميغابايت
   فكان الحفظ يفشل بصمت وتعود الحالة القديمة عند فتح الصفحة. الآن: تبقى في الذاكرة، وتُحفظ في IndexedDB (سعة كبيرة)، ولا تدخل localStorage ولا السحابة ===== */
let PF_THC = null, PF_THPC = null, PF_THT = 0;
function pfSerial(S0) { if (!S0 || !S0.port) return S0; const p = Object.assign({}, S0.port); delete p.thumbs; delete p.pthumbs; return Object.assign({}, S0, { port: p }); }
function pfThumbsPersist() { clearTimeout(PF_THT); PF_THT = setTimeout(() => { const P = S.port; if (!P) return; try { if (P.thumbs) pfPut('__thumbs', P.thumbs).catch(() => { }); if (P.pthumbs) pfPut('__pthumbs', P.pthumbs).catch(() => { }); } catch (e) { } }, 900); }
async function pfThumbsLoad() { try { const [t, pt] = await Promise.all([pfGet('__thumbs'), pfGet('__pthumbs')]); if (!S.port) return; const P = S.port; let ch = false;
  if (t && typeof t === 'object') { const m = Object.assign({}, t, P.thumbs || {}); if (Object.keys(m).length !== Object.keys(P.thumbs || {}).length) ch = true; P.thumbs = PF_THC = m; }
  if (pt && typeof pt === 'object') { P.pthumbs = PF_THPC = Object.assign({}, pt, P.pthumbs || {}); }
  if (ch && typeof TAB !== 'undefined' && TAB === 'port') render(); pfThumbsPersist(); } catch (e) { } }
setTimeout(pfThumbsLoad, 0);
function PO() { if (!S.port || S.port.v !== 1) S.port = portDef(); const P = S.port; if (!Array.isArray(P.head)) P.head = ['المملكة العربية السعودية', 'وزارة التعليم', 'إدارة تعليم جدة', S.s.school || 'مدرسة بلاط الشهداء الثانوية']; if (P.teamNote == null) P.teamNote = ''; if (!P.sec || P.sec.div == null) P.sec = Object.assign({ div: 1 }, P.sec || {}); if (!P.mig2) portMig2(P); if (!P.mig3) portMig3(P); if (!P.mig4) portMig4(P);
  /* بعد سحب نسخة من السحابة (بلا مصغّرات) تُستعاد المصغّرات من الذاكرة */
  if (!P.thumbs || (PF_THC && P.thumbs !== PF_THC && !Object.keys(P.thumbs).length)) P.thumbs = PF_THC || {}; PF_THC = P.thumbs;
  if (!P.pthumbs || (PF_THPC && P.pthumbs !== PF_THPC && !Object.keys(P.pthumbs).length)) P.pthumbs = PF_THPC || {}; PF_THPC = P.pthumbs;
  return P; }
/* ترحيل تربوي: برامج التطوير المهني (المتبادلة، التطبيقية، الدورات، مجتمعات التعلم) مكانها «التطوير المهني» لا «الإدارة المدرسية» — تُنقل مع شواهدها */
/* ترحيل ٤: «تكريم المتفوقين» ينتقل إلى التوجيه الطلابي (بشواهده وتفاصيله)، و«صوت المستفيدين» يُخفى، والمواضع الواثقة تُعتمد تلقائياً */
function portMig4(P) {
  P.mig4 = 1; const gui = P.doms.find(d => d.id === 'gui');
  if (gui) P.doms.forEach(d => { if (d.id === 'gui') return; for (let i = d.pr.length - 1; i >= 0; i--) if (/تكريم/.test(d.pr[i].t || '') && /متفوق|المتميز/.test(d.pr[i].t || '')) { const ex = gui.pr.findIndex(p => normName(p.t || '') === normName(d.pr[i].t));
      if (ex >= 0) { (P.files || []).forEach(f => { if (f.dom === d.id) { if (f.prog === i) { f.dom = 'gui'; f.prog = ex; } else if (f.prog > i) f.prog--; } }); d.pr.splice(i, 1); } else portMoveProg(d.id, i, 'gui'); } });
  P.sec = P.sec || {}; P.sec.voices = 0; (P.files || []).forEach(f => { if (f.auto && (f.conf ?? 0) >= 2) f.auto = 0; });
}
/* ترحيل ٣: «الشراكة المجتمعية» برنامج في التوجيه الطلابي (تنتقل بشواهدها وتفاصيلها)، وشاهد التعاون مع مجمع ندى ناصر الطبي يوضع فيها */
function portMig3(P) {
  P.mig3 = 1; const gui = P.doms.find(d => d.id === 'gui'); if (!gui) return; const isP = t => /الشراك[ةه] المجتمعي[ةه]/.test(String(t || ''));
  let gi = gui.pr.findIndex(p => isP(p.t)); if (gi < 0) { gui.pr.push({ t: 'الشراكة المجتمعية', n: '', who: '' }); gi = gui.pr.length - 1; }
  const remap = (dom, i, to) => { (P.files || []).forEach(f => { if (f.dom === dom) { if (f.prog === i) { f.dom = 'gui'; f.prog = to; } else if (f.prog > i) f.prog--; } });
    if (P.gmap) Object.keys(P.gmap).forEach(g => { P.gmap[g] = (P.gmap[g] || []).map(k => { const [dd, pp] = k.split('|'); if (dd !== dom) return k; return +pp === i ? 'gui|' + to : +pp > i ? dd + '|' + (+pp - 1) : k; }); }); };
  P.doms.forEach(d => { if (d.id === 'gui') return;
    for (let i = d.pr.length - 1; i >= 0; i--) if (isP(d.pr[i].t)) { const src = d.pr[i], dst = gui.pr[gi]; ['n', 'who', 'date', 'tgt', 'ben', 'imp'].forEach(k => { if (src[k] && !dst[k]) dst[k] = src[k]; }); remap(d.id, i, gi); d.pr.splice(i, 1); }
    if (isP(d.t) && d.id !== 'gui') { (P.files || []).forEach(f => { if (f.dom === d.id) { f.dom = 'gui'; f.prog = gi; } }); d.on = false; } });
  (P.files || []).forEach(f => { const t = normName((f.name || '') + ' ' + (f.txt || '')); if (/ندي ناصر|مجمع [^ ]{0,12} ?الطبي|المجمع الطبي/.test(t)) { f.dom = 'gui'; f.prog = gi; f.auto = 0; f.conf = 3; } });
  if ((P.files || []).some(f => f.dom === 'gui') && !gui.pub) gui.pub = pid();
}
function portMig2(P) {
  P.mig2 = 1; const adm = P.doms.find(d => d.id === 'adm'), pd = P.doms.find(d => d.id === 'pd'); if (!adm || !pd) return;
  const MOVE = ['الزيارات المتبادلة', 'الدروس التطبيقية', 'الدورات التدريبية', 'مجتمعات التعلم المهنية'];
  for (let i = adm.pr.length - 1; i >= 0; i--) { const t = (adm.pr[i].t || '').trim(); if (!MOVE.includes(t)) continue;
    let j = pd.pr.findIndex(p => (p.t || '').trim() === t); if (j < 0) { pd.pr.push({ t, n: adm.pr[i].n, who: adm.pr[i].who }); j = pd.pr.length - 1; } else { if (!String(pd.pr[j].n).trim() && String(adm.pr[i].n).trim()) pd.pr[j].n = adm.pr[i].n; if (!pd.pr[j].who) pd.pr[j].who = adm.pr[i].who; }
    P.files.forEach(f => { if (f.dom === 'adm') { if (f.prog === i) { f.dom = 'pd'; f.prog = j; } else if (f.prog > i) f.prog--; } });
    adm.pr.splice(i, 1); }
  ['التقويم المدرسي (الذاتي والخارجي)', 'الخطة التشغيلية ومتابعتها'].forEach(t => { if (!adm.pr.some(p => p.t === t)) adm.pr.push({ t, n: '', who: '' }); });
  if (P.files.some(f => f.dom === 'pd') && !pd.pub) pd.pub = pid();
}
/* الأعداد من المنصة: الطلاب لكل صف وعدد الفصول، والمعلمون */
function portAuto() {
  const c = {}, cl = {}; G.forEach(g => { const L = (S.students || []).filter(x => x.g === g); c[g] = L.length; cl[g] = new Set(L.map(x => x.sec)).size; });
  let t = 0; try { t = tchAll().length; } catch (e) { }
  return { c, cl, t };
}
function portCounts() { const P = PO(), a = portAuto(); return { c: Object.fromEntries(G.map(g => [g, P.counts && P.counts[g] !== '' && P.counts[g] != null ? +P.counts[g] : a.c[g]])), cl: Object.fromEntries(G.map(g => [g, P.cls && P.cls[g] !== '' && P.cls[g] != null ? +P.cls[g] : a.cl[g]])), t: P.tchN !== '' && P.tchN != null ? +P.tchN : a.t, s: +P.staffN || PO().admin.length }; }
const portSum = o => Object.values(o).reduce((a, b) => a + (+b || 0), 0);
function portProgN(d) { return d.pr.reduce((a, p, i) => a + (p.t ? portPN(d, i) : 0), 0); }
/* عدد البرنامج: ما يُكتب يدوياً، وإن تُرك فارغاً فعدد شواهده المرفوعة — فيتغيّر تلقائياً مع الملفات */
function portPN(d, pi) { const p = d.pr[pi]; if (p && String(p.n).trim() !== '') return +p.n || 0; return PO().files.filter(f => f.dom === d.id && f.prog === pi).length; }
function portFN(d) { return PO().files.filter(f => f.dom === d.id).length; }
function portPrN(d) { return d.pr.filter(p => (p.t || '').trim()).length; }
function portDoms() { return PO().doms.filter(d => d.on); }

/* ===================== الواجهة ===================== */
let PORT_OPEN = {};
let PF_PLAN = null;
function vPort() {
  if (!window.PF_PURGED) { window.PF_PURGED = 1; setTimeout(() => { try { pfPurgeOld(); } catch (e) { } }, 1500); }
  try { PF_PLAN = portPlanData(); } catch (e) { PF_PLAN = {}; }
  const P = PO(), C = portCounts(), A = portAuto(), D = portDoms(), totS = portSum(C.c), totP = D.reduce((a, d) => a + portPrN(d), 0), nF = P.files.length;
  const inp = (k, v, ph, cls) => `<input class="in${cls ? ' ' + cls : ''}" data-pk="${k}" value="${esc(v == null ? '' : v)}" placeholder="${esc(ph || '')}">`;
  const ta = (k, v, r) => `<textarea class="in" rows="${r || 3}" data-pk="${k}">${esc(v || '')}</textarea>`;
  const people = (key, L, roleP) => `<div class="pf-ppl">${L.map((x, i) => `<div class="pf-pr">${inp(`${key}.${i}.n`, x.n, key === 'team' ? 'الاسم أو أي نص' : 'الاسم')}${inp(`${key}.${i}.w`, x.w, roleP)}<span class="pf-ops"><button type="button" data-pa="mv" data-l="${key}" data-i="${i}" data-d="-1" ${i ? '' : 'disabled'} title="تقديم">▲</button><button type="button" data-pa="mv" data-l="${key}" data-i="${i}" data-d="1" ${i < L.length - 1 ? '' : 'disabled'} title="تأخير">▼</button><button type="button" data-pa="rm" data-l="${key}" data-i="${i}" title="حذف">✕</button></span></div>`).join('')}</div>
    <div class="acts wrap"><button type="button" class="btn sm pri" data-pa="add" data-l="${key}">＋ إضافة</button>${portPeopleList().length ? `<select class="in sm" data-pa="pick" data-l="${key}"><option value="">＋ من منسوبي المدرسة…</option>${portPeopleList().filter(p => !L.some(x => normName(x.n) === normName(p.n))).map(p => `<option value="${esc(p.n)}|${esc(p.w)}">${esc(p.n)}${p.w ? ' — ' + esc(p.w) : ''}</option>`).join('')}</select>` : ''}${key === 'admin' ? '<button type="button" class="btn sm ghost" data-pa="adminSeed">↻ تحديث من بيانات المنصة</button>' : ''}</div>`;
  const hero = `<div class="pf-hero"><div class="pf-hl"><small>${esc(S.s.school || '')}</small><h1>🏆 ${esc(P.title)}</h1><p>${esc(P.slogan)} · ${esc(P.year)}</p>
      <div class="pf-kpi"><span><b>${totS}</b>طالباً</span><span><b>${C.t}</b>معلماً</span><span><b>${D.length}</b>مجالات</span><span><b>${totP}</b>برنامجاً</span><span><b>${nF}</b>شاهداً</span></div></div>
    <div class="pf-out"><button type="button" class="btn pri" data-pa="out" data-op="pv">👁 معاينة وطباعة</button><button type="button" class="btn show" data-pa="show">🎬 عرض تقديمي</button><button type="button" class="btn show pf-wq" data-pa="webQuick">📱 الرابط التفاعلي</button><button type="button" class="btn" data-pa="out" data-op="pdf">PDF</button><button type="button" class="btn" data-pa="out" data-op="word">Word</button><button type="button" class="btn" data-pa="out" data-op="xls">Excel</button></div></div>`;
  const card = (k, t, body, sub) => `<section class="card pf-c" data-pf="${k}"><h2>${t}</h2>${sub ? `<p class="hint">${sub}</p>` : ''}${body}</section>`;
  const histYears = P.hist.slice().sort((a, b) => a.y - b.y);
  return portStaged(hero, 
    card('id', '🎨 الهوية والمقدمة', `<label>ترويسة الغلاف <small class="mut">(كل سطر كما تريده أن يظهر)</small><textarea class="in" rows="4" data-pk="head" data-lines="1">${esc(P.head.join('\n'))}</textarea></label><div class="pf-g2"><label>عنوان الملف ${inp('title', P.title)}</label><label>الشعار ${inp('slogan', P.slogan)}</label><label>العام ${inp('year', P.year)}</label><label>عبارة الختام ${inp('closing', P.closing)}</label></div><label>المقدمة ${ta('intro', P.intro, 4)}</label>`) +
    card('secs', '🧱 أقسام الملف وتصميمه', portSecCard(), 'تحكّم كامل: ما يظهر في الملف وما يُخفى، وشكل كل قسم') +
    card('team', '👥 فريق إعداد الملف', people('team', P.team, 'وصف اختياري (يمكن تركه فارغاً)') + `<label>نص حر يظهر في الصفحة <small class="mut">(اختياري — اكتب أي شيء تريده)</small>${ta('teamNote', P.teamNote, 3)}</label>`, 'اكتب في كل سطر ما تريد: اسماً، أو لجنة، أو فريقاً، أو أي عبارة — والوصف اختياري') +
    card('vm', '🌟 الرؤية والرسالة والقيم', `<label>الرؤية ${ta('vision', P.vision, 2)}</label><label>الرسالة ${ta('mission', P.mission, 3)}</label>
      <div class="pf-vals">${P.values.map((v, i) => `<span class="pf-val">${inp(`values.${i}.i`, v.i, '', 'ic')}${inp(`values.${i}.t`, v.t, 'القيمة')}<button type="button" data-pa="rm" data-l="values" data-i="${i}">✕</button></span>`).join('')}<button type="button" class="btn sm" data-pa="add" data-l="values">＋ قيمة</button></div>`) +
    card('goals', '🎯 أهداف المدرسة', `<div class="pf-goals">${P.goals.map((g, i) => `<div class="pf-goal"><span class="pf-n">${i + 1}</span><div>${inp(`goals.${i}.t`, g.t, 'عنوان الهدف')}${ta(`goals.${i}.d`, g.d, 2)}</div><span class="pf-ops"><button type="button" data-pa="mv" data-l="goals" data-i="${i}" data-d="-1" ${i ? '' : 'disabled'}>▲</button><button type="button" data-pa="mv" data-l="goals" data-i="${i}" data-d="1" ${i < P.goals.length - 1 ? '' : 'disabled'}>▼</button><button type="button" data-pa="rm" data-l="goals" data-i="${i}">✕</button></span></div>`).join('')}</div><button type="button" class="btn sm pri" data-pa="add" data-l="goals">＋ هدف</button>`) +
    card('admin', '🏛️ الفريق الإداري', people('admin', P.admin, 'المهمة / الوظيفة'), 'مرتبط بمدير المدرسة والوكلاء ومنسوبي خطة الاختبارات — عدّل وأضف واحذف بحرية') +
    card('counts', '📊 أعداد الطلاب والمعلمين', `<div class="tw"><table class="et pf-ct"><tr><th>الصف</th><th>عدد الطلاب</th><th>عدد الفصول</th></tr>${G.map(g => `<tr><td><b>${GNAME[g]}</b></td><td>${inp(`counts.${g}`, P.counts && P.counts[g] != null ? P.counts[g] : '', String(A.c[g]))}</td><td>${inp(`cls.${g}`, P.cls && P.cls[g] != null ? P.cls[g] : '', String(A.cl[g]))}</td></tr>`).join('')}<tr class="tot"><td><b>المجموع</b></td><td><b>${totS}</b></td><td><b>${portSum(C.cl)}</b></td></tr></table></div>
      <div class="pf-g2"><label>عدد المعلمين ${inp('tchN', P.tchN, String(A.t))}</label><label>عدد الإداريين ${inp('staffN', P.staffN, String(P.admin.length))}</label></div>
      <p class="hint">الخانات الفارغة تُحسب تلقائياً من بيانات المنصة (الرقم الباهت). اكتب رقماً لتثبيته يدوياً.</p>
      <div class="acts wrap"><button type="button" class="btn sm" data-pa="cntAuto">↻ اعتماد أعداد المنصة</button><label class="btn sm ghost">📥 استيراد الأعداد من Excel<input type="file" accept=".xlsx,.xls,.csv" data-pa="cntImp" hidden></label></div>
      <div class="pf-chart">${portBarSvg(C, 520, 210)}</div>`) +
    card('hist', '📈 مقارنة الأعداد عبر السنوات', `<div class="tw"><table class="et pf-ct"><tr><th>العام</th>${G.map(g => `<th>${GNAME[g].replace('الصف ', '')}</th>`).join('')}<th>المجموع</th><th></th></tr>${histYears.map(h => { const i = P.hist.indexOf(h); return `<tr><td>${inp(`hist.${i}.y`, h.y, '1447')}</td>${G.map(g => `<td>${inp(`hist.${i}.${g}`, h[g], '0')}</td>`).join('')}<td><b>${G.reduce((a, g) => a + (+h[g] || 0), 0)}</b></td><td><button type="button" class="pmv" data-pa="rm" data-l="hist" data-i="${i}">✕</button></td></tr>`; }).join('')}</table></div>
      <div class="acts wrap"><button type="button" class="btn sm pri" data-pa="histAdd">＋ عام سابق</button><button type="button" class="btn sm" data-pa="histNow">＋ العام الحالي من الأعداد</button></div>${histYears.length ? `<div class="pf-chart">${portHistSvg(560, 230)}</div>` : '<p class="hint">أضف أعوام سابقة ليظهر رسم المقارنة في الملف.</p>'}`) +
    card('out', '🎯 نواتج التعلم الوطنية (قدرات وتحصيلي)', portOutCard(), 'استورد ملف المدرسة من بوابة «ترتيب» فتُقرأ الدرجات والترتيب، وتظهر قراءة تحليلية وتوصيات') +
    (portOccUpcoming(30).length ? card('occ', '📅 المناسبات القادمة', portOccCard(), 'أضف المناسبة برنامجاً في النشاط، وسيذكّرك النظام برفع شاهدها بعد انقضائها') : '') +
    card('doms', '🧩 محاور التميز التشغيلي ومجالاته', `<p class="hint">فعّل المجالات التي تريدها، وعدّل محاور التنفيذ والبرامج وأعدادها ومسؤوليها، وأرفق شواهد كل برنامج. يُولَّد لكل مجال باركود يفتح شواهده.</p>
      <div class="pf-doms">${P.doms.map((d, di) => portDomCard(d, di)).join('')}</div><button type="button" class="btn sm pri" data-pa="domBuild">🧩 مجال جديد</button><div class="pf-impbar"><label class="pf-chk"><input type="checkbox" data-pa="impAuto" ${pfImpOn() ? 'checked' : ''}> ✨ <b>الأثر التلقائي</b> — لكل برنامج نُفّذ ولم تكتب أثره يُكتب أثر متوائم مع مجاله، مع عدد مستفيديه الحقيقي</label><button type="button" class="btn sm" data-pa="impAll" title="يكتب الأثر المقترح في خانة كل برنامج فارغ لتراجعه وتعدّله">✍️ اكتب الأثر المقترح في الخانات الفارغة</button>${portBenHCtl()}</div>`) +
    card('files', '🗂️ الملفات والشواهد', portFilesHtml(), 'PDF · Word · Excel · صور — تُحفظ في حساب المدرسة وتُنشر برابط وباركود'), card);
}
function portPeopleList() {
  const m = new Map(), add = (n, w) => { n = String(n || '').trim(); if (n && !m.has(normName(n))) m.set(normName(n), { n, w: w || '' }); };
  add(S.s.principal, 'مدير المدرسة'); add(S.s.eduDep, 'وكيل الشؤون التعليمية'); add(S.s.stuDep, 'وكيل شؤون الطلاب');
  try { planPeople().forEach(p => add(p.n, (p.l[0] && p.l[0].x.w) || '')); } catch (e) { }
  try { tchAll().forEach(n => add(n, 'معلم')); } catch (e) { }
  return [...m.values()];
}
function portDomCard(d, di) {
  const open = PORT_OPEN[d.id], nF = PO().files.filter(f => f.dom === d.id).length, inp = (k, v, ph, cls) => `<input class="in${cls ? ' ' + cls : ''}" data-pk="doms.${di}.${k}" value="${esc(v == null ? '' : v)}" placeholder="${esc(ph || '')}">`;
  return `<div class="pf-dom${d.on ? '' : ' off'}${open ? ' open' : ''}" data-dom="${d.id}" style="--dc:${d.c}">
    <div class="pf-dh"><button type="button" class="pf-dic" data-pa="domIc" data-i="${di}" title="تغيير الرمز">${d.ic}</button><b>${esc(d.t)}</b>${(() => { const pl = (PF_PLAN || {})[d.id]; return pl && (pl.els.size || pl.ev.length) ? `<span class="pf-pl" title="عناصر نفّذتها في استمارة خطة التحسين وتخص هذا المجال — مؤشر داخلي لا يظهر في الملف المطبوع">📝 خطة التحسين: ${pl.els.size} عنصراً · ${pl.wk.size} أسابيع${pl.ev.length ? ' · 📷 ' + pl.ev.length : ''}</span>` : ''; })()}<span class="pf-dn">${portPrN(d)} برامج${portProgN(d) ? ' · ' + portProgN(d) + ' تنفيذاً' : ''} · ${nF ? `<button type="button" class="pf-evb" data-pa="galOpen" data-dom="${d.id}" title="عرض الشواهد كصور — حذف ونقل بلمسة">🖼️ <b>${nF}</b> شاهداً</button>` : '<b>0</b> شاهداً'}</span>
      <label class="pf-qup" title="ارفع شواهد هذا المجال (PDF · Word · Excel · صور) — تُوزَّع تلقائياً على برامجه">📎 رفع<input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,image/*" data-pa="upload" data-dom="${d.id}" data-prog="-2" hidden></label><label class="pf-sw" title="إظهار في الملف"><input type="checkbox" data-pa="domOn" data-i="${di}" ${d.on ? 'checked' : ''}><i></i></label><button type="button" class="btn sm ghost" data-pa="domOpen" data-id="${d.id}">${open ? 'إغلاق ▲' : 'تحرير ▼'}</button></div>
    ${open ? `<div class="pf-db"><div class="pf-g2"><label>اسم المجال ${inp('t', d.t)}</label><label>اللون <input type="color" class="in" data-pk="doms.${di}.c" value="${esc(d.c)}"></label></div>
      <label>محاور التنفيذ <small class="mut">(كل محور في سطر)</small><textarea class="in" rows="3" data-pk="doms.${di}.ax" data-lines="1">${esc(d.ax.join('\n'))}</textarea></label>${portDomExtra(d, di)}
      <div class="tw"><table class="et pf-pt"><tr><th>البرنامج المنفذ</th><th title="اتركه فارغاً ليُحسب من عدد الشواهد">العدد</th><th>المسؤول عن التنفيذ</th><th>الشواهد</th><th></th></tr>${d.pr.map((p, pi) => { const fs = PO().files.filter(f => f.dom === d.id && f.prog === pi); return `<tr><td>${inp(`pr.${pi}.t`, p.t, 'اسم البرنامج')}</td><td class="n">${inp(`pr.${pi}.n`, p.n, String(fs.length))}</td><td>${inp(`pr.${pi}.who`, p.who, 'الاسم', 'who')}</td><td>${fs.length ? `<button type="button" class="btn sm ghost" data-pa="galOpen" data-dom="${d.id}" data-prog="${pi}" title="عرض شواهد البرنامج">🖼️ ${fs.length}</button>` : ''}<label class="btn sm ghost pf-up">📎<input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,image/*" data-pa="upload" data-dom="${d.id}" data-prog="${pi}" hidden></label></td><td><button type="button" class="pmv${p.date || p.ben || p.imp || p.tgt ? ' has' : ''}" data-pa="prDet" data-k="${d.id}.${pi}" title="تفاصيل البرنامج: التاريخ والمستفيدون والأثر">${PORT_PD[d.id + '.' + pi] ? '▴' : p.date || p.ben || p.imp || p.tgt ? '📋' : '⋯'}</button>${(p.t || '').trim() && PO().doms.length > 1 ? `<select class="pmv pf-prmv" data-pa="prMv" data-dom="${d.id}" data-pi="${pi}" title="نقل هذا البرنامج بشواهده إلى مجال آخر"><option value="">↪ نقل</option>${PO().doms.filter(x => x.id !== d.id).map(x => `<option value="${x.id}">${esc(x.ic + ' ' + x.t)}</option>`).join('')}</select>` : ''}<button type="button" class="pmv" data-pa="rm" data-l="doms.${di}.pr" data-i="${pi}">✕</button></td></tr>${PORT_PD[d.id + '.' + pi] ? portPrDet(d, di, pi) : ''}`; }).join('')}</table></div>
      <datalist id="pfWho">${portPeopleList().map(p => `<option value="${esc(p.n)}">`).join('')}</datalist>
      <div class="acts wrap"><button type="button" class="btn sm pri" data-pa="add" data-l="doms.${di}.pr">＋ برنامج</button><button type="button" class="btn sm" data-pa="domLink" data-id="${d.id}" title="انقل إلى هذا المجال برامج موجودة في مجالات أخرى — بشواهدها">🔗 ضمّ برامج من مجالات أخرى</button><label class="btn sm">📎 شواهد عامة للمجال<input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,image/*" data-pa="upload" data-dom="${d.id}" data-prog="-1" hidden></label>
        <label class="pf-url">🔗 رابط شواهد خارجي (اختياري) ${inp('url', d.url, 'https://drive.google.com/…')}</label>${PORT_DOMS.some(x => x.id === d.id) ? '' : `<button type="button" class="btn sm ghost" data-pa="domDel" data-i="${di}">🗑 حذف المجال</button>`}</div></div>` : ''}</div>`;
}
const PF_IC = t => /pdf/.test(t) ? '📕' : /word|document/.test(t) ? '📘' : /sheet|excel|csv/.test(t) ? '📗' : /presentation|powerpoint/.test(t) ? '📙' : /image/.test(t) ? '🖼️' : '📄';
const pfDropHtml = () => `<label class="pf-drop" data-pa="drop"><input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.zip,image/*" data-pa="upload" data-dom="auto" data-prog="-2" hidden><span class="pf-dz-i">🪄</span><b>ارفع كل الملفات دفعة واحدة — أو اسحبها وأفلتها هنا</b><small>يقرأ النظام اسم كل ملف ومحتواه ويضعه تلقائياً في مجاله وبرنامجه (PDF · Word · Excel · صور · حزمة ZIP)</small></label>`;
function portFilesHtml() {
  const P = PO(), upl = (typeof kzOn === 'function' && kzOn()) ? '<p class="hint">📥 لرفع شواهد جديدة استخدم شريط «ارفع الشواهد هنا» أعلى الخزانة.</p>' : pfDropHtml();
  if (!P.files.length) return upl + ((P.trash || []).length ? `<div class="acts wrap"><button type="button" class="btn sm ghost" data-pa="trashOpen">🗑 سلة المحذوفات (${P.trash.length})</button></div>` : '');
  const opts = (f) => `<select class="in sm" data-pa="fMove" data-id="${f.id}"><option value="gen"${f.dom === 'gen' ? ' selected' : ''}>📁 ملفات عامة</option>${P.doms.map(d => `<optgroup label="${esc(d.ic + ' ' + d.t)}"><option value="${d.id}|-1"${f.dom === d.id && f.prog < 0 ? ' selected' : ''}>${esc(d.t)} — عام</option>${d.pr.map((p, pi) => p.t ? `<option value="${d.id}|${pi}"${f.dom === d.id && f.prog === pi ? ' selected' : ''}>${esc(p.t)}</option>` : '').join('')}</optgroup>`).join('')}</select>`;
  const groups = ['gen', ...P.doms.map(d => d.id)].filter(g => P.files.some(f => f.dom === g));
  const nRev = P.files.filter(f => f.auto).length;
  const gen = pfGenFiles();
  return upl + (gen.length ? `<div class="pf-revb pf-genb"><span>📁 <b>${gen.length}</b> ${pfW(gen.length, 'شاهد')} بلا مجال — ${gen.length === 1 ? 'لن يظهر' : 'لن تظهر'} في الملف حتى تضعها في مكانها</span><button type="button" class="btn sm pri" data-pa="genFix">🎯 ضعها في أماكنها</button></div>` : '') + (nRev ? `<div class="pf-revb"><span>🔎 <b>${nRev}</b> ${nRev > 2 && nRev < 11 ? 'ملفات وُزّعت' : 'ملفاً وُزّع'} تلقائياً ولم تُعتمد بعد</span><button type="button" class="btn sm pri" data-pa="revOpen">مراجعة التوزيع واعتماده</button></div>` : '') + groups.map(g => { const d = P.doms.find(x => x.id === g); return `<div class="pf-fg" style="--dc:${d ? d.c : '#64748b'}"><b>${d ? d.ic + ' ' + esc(d.t) : '📁 ملفات عامة'} <small>(${P.files.filter(f => f.dom === g).length})</small></b>${P.files.filter(f => f.dom === g).map(f => `<div class="pf-f${f.auto ? ' auto' : ''}"><span class="pf-fi">${PF_IC(f.type)}</span><span class="pf-ft"><b>${esc(f.name)}</b><small>${(f.size / 1048576).toFixed(f.size > 1048576 ? 1 : 2)} م.ب · ${pfStat(f)}${f.auto ? ((f.conf ?? 0) >= 2 ? ' · 🪄 صُنِّف تلقائياً' : ' · ⚠️ يحتاج تأكيدك') : ''}</small></span>${pfIsRemote(f) ? `<button type="button" class="btn sm pf-reup" data-pa="fReup" data-id="${f.id}" title="الملف الأصلي ليس على هذا الجهاز ولم يُنشر — ارفع نسخة منه هنا ليبقى في مكانه نفسه">📤 ارفع نسخة منه</button>` : ''}<button type="button" class="btn sm pf-plc" data-pa="mvSheet" data-id="${f.id}" title="المس لنقل الشاهد — اقتراحات ذكية وبحث">🎯 ${esc(pfPlName(f.dom, f.prog))}</button><button type="button" class="btn sm" data-pa="fOpen" data-id="${f.id}">فتح</button><button type="button" class="btn sm ghost" data-pa="fDel" data-id="${f.id}">✕</button></div>`).join('')}</div>`; }).join('') +
    `<div class="acts wrap"><button type="button" class="btn sm pri" data-pa="galOpen" data-dom="all">🖼️ عرض كل الشواهد كصور</button>${P.files.length ? `<button type="button" class="btn sm" data-pa="smartRe" title="يقرأ كل شاهد من جديد ويضعه في برنامجه الأدق — لا يلمس ما صحّحته بيدك">🧠 إعادة القراءة والتوزيع الذكي</button>` : ''}${(P.trash || []).length ? `<button type="button" class="btn sm ghost" data-pa="trashOpen">🗑 سلة المحذوفات (${P.trash.length})</button>` : ''}${P.files.some(f => !f.up) ? '<button type="button" class="btn sm" data-pa="fSync">☁️ نشر الملفات المعلّقة</button>' : ''}</div>`;
}

/* ===================== الرسوم البيانية (SVG) ===================== */
const pfRgb = (h, a) => { h = String(h || '#0f766e').replace('#', ''); if (h.length === 3) h = h.replace(/./g, x => x + x); const n = parseInt(h, 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
const pfv = c => `--c:${c};--t1:${pfRgb(c, .1)};--t3:${pfRgb(c, .32)};--t7:${pfRgb(c, .72)}`;
const PF_GC = ['#0ea5e9', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444', '#14b8a6'];
function portBarSvg(C, W, H, fs) {
  fs = fs || 1; const u = 'b' + Math.random().toString(36).slice(2, 7), gs = G, mx = Math.max(1, ...gs.map(g => C.c[g] || 0)), bw = Math.min(90, (W - 60) / gs.length - 26), T0 = 30 * fs, ch = H - 54 * fs - T0;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px" xmlns="http://www.w3.org/2000/svg" direction="rtl" font-family="inherit">
    ${[0, .25, .5, .75, 1].map(f => `<line x1="30" x2="${W - 10}" y1="${T0 + ch * (1 - f)}" y2="${T0 + ch * (1 - f)}" stroke="#e2e8f0" stroke-dasharray="${f ? '4 4' : ''}"/>`).join('')}
    ${gs.map((g, i) => { const v = C.c[g] || 0, h = ch * v / mx, x = 40 + i * ((W - 60) / gs.length) + ((W - 60) / gs.length - bw) / 2, y = T0 + ch - h, col = PF_GC[i % PF_GC.length];
      return `<defs><linearGradient id="${u}${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity=".55"/></linearGradient></defs><rect x="${x}" y="${y}" width="${bw}" height="${Math.max(h, 2)}" rx="10" fill="url(#${u}${i})"/><text x="${x + bw / 2}" y="${y - 8}" text-anchor="middle" font-size="${17 * fs}" font-weight="800" fill="#0f172a">${v}</text><text x="${x + bw / 2}" y="${H - 22}" text-anchor="middle" font-size="${13 * fs}" font-weight="700" fill="#334155">${esc(GNAME[g].replace('الصف ', ''))}</text><text x="${x + bw / 2}" y="${H - 6}" text-anchor="middle" font-size="${11 * fs}" fill="#64748b">${C.cl[g] || 0} فصول</text>`; }).join('')}</svg>`;
}
function portHistSvg(W, H, fs) {
  fs = fs || 1;
  const P = PO(), hs = P.hist.slice().filter(h => h.y).sort((a, b) => a.y - b.y); if (!hs.length) return '';
  const tot = h => G.reduce((a, g) => a + (+h[g] || 0), 0), mx = Math.max(1, ...hs.map(h => Math.max(...G.map(g => +h[g] || 0)))), mxT = Math.max(1, ...hs.map(tot)), T0 = 34 * fs, ch = H - 40 * fs - T0, gw = (W - 50) / hs.length, bw = Math.min(26, (gw - 14) / G.length);
  const pts = hs.map((h, i) => [40 + i * gw + gw / 2, T0 + ch * (1 - tot(h) / mxT)]);
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
    ${[0, .5, 1].map(f => `<line x1="30" x2="${W - 8}" y1="${T0 + ch * (1 - f)}" y2="${T0 + ch * (1 - f)}" stroke="#e2e8f0" stroke-dasharray="4 4"/>`).join('')}
    ${hs.map((h, i) => G.map((g, k) => { const v = +h[g] || 0, bh = ch * v / mx, x = 40 + i * gw + (gw - bw * G.length) / 2 + k * bw, y = T0 + ch - bh; return `<rect x="${x + 2}" y="${y}" width="${bw - 4}" height="${Math.max(bh, 1.5)}" rx="5" fill="${PF_GC[k % PF_GC.length]}" opacity=".9"/>${hs.length <= 7 ? `<text x="${x + bw / 2}" y="${y - 4}" text-anchor="middle" font-size="${9.5 * fs}" fill="#475569">${v || ''}</text>` : ''}`; }).join('') + `<text x="${40 + i * gw + gw / 2}" y="${H - 10 * fs}" text-anchor="middle" font-size="${13 * fs}" font-weight="800" fill="#0f172a">${esc(h.y)} — ${tot(h)}</text>`).join('')}
    </svg><div class="pf-leg">${G.map((g, k) => `<span><i style="background:${PF_GC[k % PF_GC.length]}"></i>${esc(GNAME[g].replace('الصف ', ''))}</span>`).join('')}</div>`;
}
function portDonutSvg(D, R) {
  const tot = Math.max(1, D.reduce((a, d) => a + portPrN(d), 0)); let a0 = -Math.PI / 2; const r = R, ri = R * .62, cx = R + 4, cy = R + 4;
  const arcs = D.filter(d => portPrN(d)).map(d => { const v = portPrN(d), a1 = a0 + 2 * Math.PI * v / tot, lg = a1 - a0 > Math.PI ? 1 : 0, p = (rr, a) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
    const [x0, y0] = p(r, a0), [x1, y1] = p(r, a1), [x2, y2] = p(ri, a1), [x3, y3] = p(ri, a0); const s = `<path d="M${x0},${y0} A${r},${r} 0 ${lg} 1 ${x1},${y1} L${x2},${y2} A${ri},${ri} 0 ${lg} 0 ${x3},${y3}Z" fill="${d.c}" stroke="#fff" stroke-width="2"/>`; a0 = a1; return s; }).join('');
  return `<svg viewBox="0 0 ${2 * R + 8} ${2 * R + 8}" width="${2 * R + 8}" xmlns="http://www.w3.org/2000/svg">${arcs}<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="${R * .36}" font-weight="800" fill="#0f172a">${D.reduce((a, d) => a + portPrN(d), 0)}</text><text x="${cx}" y="${cy + R * .3}" text-anchor="middle" font-size="${R * .14}" fill="#64748b">برنامجاً</text></svg>`;
}

/* ===================== الباركود ===================== */
let PF_QR = null;
function portQRLib() { if (window.qrcode) return Promise.resolve(window.qrcode); if (PF_QR) return PF_QR; PF_QR = new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'qrcode.js'; s.onload = () => res(window.qrcode); s.onerror = rej; document.head.appendChild(s); }); return PF_QR; }
function portQR(text, size, col) {
  if (!window.qrcode || !text) return ''; try { const q = window.qrcode(0, 'M'); q.addData(unescape(encodeURIComponent(text))); q.make(); const n = q.getModuleCount(), k = size / n; let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${(c * k).toFixed(2)},${(r * k).toFixed(2)}h${k.toFixed(2)}v${k.toFixed(2)}h-${k.toFixed(2)}z`;
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#fff"/><path d="${d}" fill="${col || '#0f172a'}"/></svg>`; } catch (e) { return ''; }
}
const PF_ORIGIN = () => (location.origin && /^https?:/.test(location.origin) ? location.origin : 'https://balat-examsf03.netlify.app');
function portDomLink(d) { if (d.url && /^https?:\/\//.test(d.url)) return d.url; if (d.pub && PO().files.some(f => f.dom === d.id)) return PF_ORIGIN() + '/api/sync?pv=' + d.pub; return ''; }

/* ===================== الملفات: تخزين محلي + رفع مجزأ + نشر الفهارس ===================== */
const PFDB = { db: null };
function pfDB() { if (!PFDB.db) PFDB.db = new Promise((res, rej) => { const o = indexedDB.open('port-files', 1); o.onupgradeneeded = () => o.result.createObjectStore('f'); o.onsuccess = () => res(o.result); o.onerror = () => rej(o.error); }); return PFDB.db; }
async function pfTx(mode, fn) { const d = await pfDB(); return new Promise((res, rej) => { const t = d.transaction('f', mode), st = t.objectStore('f'); let out; const r = fn(st); if (r) r.onsuccess = () => { out = r.result; }; t.oncomplete = () => res(out); t.onerror = () => rej(t.error); }); }
const pfGet = id => pfTx('readonly', st => st.get(id)).catch(() => null), pfPut = (id, b) => pfTx('readwrite', st => { st.put(b, id); }), pfDel = id => pfTx('readwrite', st => { st.delete(id); }).catch(() => { });
const pfCode = () => (typeof SYNC_CODE !== 'undefined' && SYNC_CODE) || '';
let PF_UNDO = null;
function pfToastU(msg, fn) { PF_UNDO = fn; const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span><button type="button" class="tundo" data-pa="undo">↶ تراجع</button>`; t.className = 'toast show tu'; clearTimeout(t._t); t._t = setTimeout(() => t.className = 'toast', 9000); }
/* ===== ☁️ النشر الموثوق: معرفة مكان كل ملف بدقة، ورفع بأجزاء صغيرة مع إعادة المحاولة، وتقرير صادق بالسبب الحقيقي لأي تعذّر ===== */
let PF_LOCAL = null;
async function pfLocalScan() { try { const keys = await pfTx('readonly', st => st.getAllKeys()); const S2 = new Set((keys || []).filter(k => typeof k === 'string' && !k.startsWith('__') && !/^hi\d:/.test(k))); const ch = !PF_LOCAL || S2.size !== PF_LOCAL.size || [...S2].some(k => !PF_LOCAL.has(k)); PF_LOCAL = S2; if (ch && typeof TAB !== 'undefined' && TAB === 'port') render(); } catch (e) { } }
/* حالة الملف كما هي فعلاً: منشور، أو على هذا الجهاز فقط، أو على جهاز آخر لم يُنشر منه */
function pfStat(f) { if (f.up) return '☁️ منشور'; if (!PF_LOCAL) return '⏳ لم يُنشر بعد'; return PF_LOCAL.has(f.id) ? '📱 على هذا الجهاز — سيُنشر تلقائياً' : '⚠️ على جهاز آخر — لم يُنشر منه بعد'; }
const pfIsRemote = f => !f.up && PF_LOCAL && !PF_LOCAL.has(f.id);
async function pfUpload(f) {
  const b = await pfGet(f.id), c = pfCode(); if (!b) return 'nolocal'; if (!c) return 'nocode'; if (!navigator.onLine) return 'offline';
  const CH = 2 * 1024 * 1024, n = Math.max(1, Math.ceil(b.size / CH));
  for (let i = 0; i < n; i++) { let ok = false, why = 'net';
    for (let t = 0; t < 3 && !ok; t++) { try { const r = await fetch(`/api/sync?pfput=${f.id}&part=${i}&of=${n}`, { method: 'PUT', headers: { 'x-code': c, 'content-type': f.type || 'application/octet-stream', 'x-name': encodeURIComponent(f.name) }, body: b.slice(i * CH, (i + 1) * CH) }); if (r.ok) ok = true; else { why = r.status === 401 || r.status === 403 ? 'auth' : r.status === 413 ? 'size' : r.status === 429 ? 'busy' : 'net'; if (why === 'auth' || why === 'size') return why; } } catch (e) { why = 'net'; } if (!ok) await new Promise(r => setTimeout(r, 800 * (t + 1))); }
    if (!ok) return why; }
  f.up = 1; return 'ok';
}
let PF_PUBR = null, PF_PUBING = null;
async function pfPublish() { if (PF_PUBING) return PF_PUBING; PF_PUBING = pfPublish0().finally(() => { PF_PUBING = null; }); return PF_PUBING; }
async function pfPublish0() {
  const P = PO(), c = pfCode(), R = { ok: 0, nolocal: [], fail: [], why: '' }; PF_PUBR = R; if (!c) { R.why = 'nocode'; return R; } if (!navigator.onLine) { R.why = 'offline'; return R; } let ch = false;
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
  for (const f of [...P.files, ...(P.media || [])]) { if (f.up) continue; const r = await pfUpload(f); if (r === 'ok') { R.ok++; ch = true; } else if (r === 'nolocal') R.nolocal.push(f); else { R.fail.push(f); R.why = r; } }
  (P.snaps || []).forEach(v => { const m = (P.media || []).find(x => x.id === v.id); if (m && m.up && !v.up) { v.up = 1; ch = true; } });
  for (const d of P.doms) { const fs = P.files.filter(f => f.dom === d.id && f.up); if (!fs.length && !d.pub) continue; if (!d.pub) { d.pub = pid(); ch = true; }
    const idx = { t: 'شواهد ' + d.t, sub: P.title + ' · ' + P.year, school: S.s.school || '', c: d.c, foot: 'تُعرض هذه الصفحة عبر الباركود المطبوع في ملف الإنجاز', items: fs.map(f => ({ id: f.id, name: f.name, type: f.type, p: f.prog >= 0 && d.pr[f.prog] ? d.pr[f.prog].t : '' })) };
    try { await fetch(`/api/sync?pfidx=${d.pub}`, { method: 'PUT', headers: { 'x-code': c, 'content-type': 'application/json' }, body: JSON.stringify(idx) }); } catch (e) { } }
  if (ch) { save(); if (TAB === 'port') render(); }
  if (P.webId) { clearTimeout(window.PF_WT); window.PF_WT = setTimeout(() => portWebPublish(true), 1500); }
  return R;
}
/* نشر تلقائي: عند فتح الموقع، وعند عودة الاتصال، وعند الرجوع للصفحة — فالجهاز الذي يحمل الملفات ينشرها دون أن تتذكر */
function pfAutoPub() { const P = S.port; if (!P || !pfCode() || !navigator.onLine) return; pfLocalScan().then(() => { if ((P.files || []).some(f => !f.up && PF_LOCAL && PF_LOCAL.has(f.id)) || (P.media || []).some(m => !m.up)) pfPublish(); }); }
setTimeout(pfAutoPub, 4000); addEventListener('online', pfAutoPub); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(pfAutoPub, 1500); });
setTimeout(pfLocalScan, 500);
/* ===== 🪄 التصنيف الذكي: من اسم الملف ومحتواه (PDF/Word/Excel) إلى المجال والبرنامج ===== */
const PF_SYN = { 'تقويم المدرسي': 'تقويم ذاتي خارجي تميز مدرسي', 'منصه': 'منصه مدرستي يدخلوا دخول المنصه', 'حسبه': 'اسناد نشاط 10 حصص', 'الخطه التشغيليه': 'تشغيليه خطه متابعه', 'شراكه': 'شراكه مجتمعيه اسره', 'اجتماع': 'اجتماعات لقاءات لقاء محضر', 'صفي': 'صفيه فنيه فني اشرافيه', 'متبادل': 'تبادل متبادله تبادليه', 'تطبيقي': 'تطبيقيه نموذجي نموذجيه', 'دوره': 'دورات تدريب تدريبيه ورشه متدرب متدربين ساعات تدريبيه حضور', 'مجتمع': 'مجتمعات plc مهنيه', 'تحليل': 'نتايج تحليل', 'علاجي': 'علاجيه اثرايي اثراييه', 'قدرات': 'قدرات تحصيلي نافس', 'موهوب': 'موهبه موهوبين', 'تكريم': 'متفوقين تكريم', 'وقايي': 'وقاييه توعيه', 'حاله': 'حالات دراسه', 'مهني': 'مهني جامعي مسارات', 'سلوك': 'سلوك انضباط مواظبه', 'اوليا': 'اولياء امور اسره', 'ناد': 'اندي اندیه نادي', 'مناسب': 'مناسبات يوم وطني عالمي', 'مسابق': 'مسابقه مسابقات', 'تطوع': 'تطوعي تطوعيه', 'رحل': 'رحله رحلات زيارات ميدانيه', 'سلام': 'سلامه اخلاء امن', 'نظاف': 'نظافه صيانه', 'معامل': 'معمل مختبر فصول', 'صحه': 'صحيه صحه', 'تعاوني': 'تعاوني مجموعات', 'خراي': 'خرايط ذهنيه', 'مشروع': 'مشروعات مشاريع', 'عصف': 'عصف ذهني', 'لعب': 'لعب محاكاه', 'مقلوب': 'مقلوب', 'تخطيط': 'تحضير تخطيط', 'تقنيه': 'تقنيه منصه مدرستي', 'تقويم': 'تقويم اختبارات قصيره' };
const PF_DKW = { adm: 'اداره اداري اجتماع زياره زيارات', tch: 'تدريس درس دروس تحضير منهج', out: 'نتايج نواتج تحليل اختبار نافس قدرات تحصيلي', gui: 'توجيه ارشاد مرشد سلوك حاله', pd: 'تطوير مهني دوره تدريب مجتمعات متدرب متدربين تدريبيه ساعات', act: 'نشاط مسابقه نادي تطوع رحله مناسبه', env: 'بيئه سلامه اخلاء صيانه نظافه', al: 'تعلم نشط استراتيجيه تعاوني' };
const pfStem = w => { w = w.replace(/^(وال|بال|فال|كال|لل|ال)/, '').replace(/(ات|ين|ون|يه|ه|ي)$/, ''); return w.length > 4 ? w.slice(0, 5) : w; };
const pfToks = t => { const s0 = normName(String(t || '').normalize('NFKC').replace(/[^\p{L}]+/gu, ' ')).split(' ').filter(w => w.length > 1); const L = new Set(); s0.forEach(w => { L.add(pfStem(w)); L.add(pfStem([...w].reverse().join(''))); }); return L; };
function pfScore(T, txt) { let s = 0; pfToks(txt).forEach(w => { if (w.length > 1 && T.has(w)) s += w.length > 3 ? 2 : 1; }); return s; }
function pfClassify(name, body, only) {
  const P = PO(), TN = pfToks(name), TB = body ? pfToks(body.slice(0, 4000)) : new Set(); let best = { dom: only || 'gen', prog: -1, s: 0 };
  P.doms.filter(d => !only || d.id === only).forEach(d => {
    const ds = pfScore(TN, d.t + ' ' + (PF_DKW[d.id] || '')) * 1.2 + pfScore(TB, d.t + ' ' + (PF_DKW[d.id] || '')) * .25;
    d.pr.forEach((p, pi) => { if (!p.t) return; const ext = Object.entries(PF_SYN).filter(([k]) => normName(p.t).includes(k)).map(([, v]) => v).join(' '), key = p.t + ' ' + ext;
      const sc = pfScore(TN, key) * 3 + pfScore(TB, key) * .6 + ds; if (sc > best.s) best = { dom: d.id, prog: pi, s: sc }; });
    if (ds > best.s) best = { dom: d.id, prog: -1, s: ds };
  });
  return best.s >= (only ? 1 : 2) ? best : { dom: only || 'gen', prog: -1, s: 0 };
}
/* 📖 قراءة نص PDF كما يراه الإنسان: كثير من ملفات PDF العربية تخزّن الحروف مقطّعة (ﺔ ﻳ د) أو معكوسة (ةرازو) بترتيب العرض لا القراءة
   فنعيد بناء السطور من مواضع الحروف (من اليمين لليسار)، ونصل الحروف المتجاورة، ونرد الأشكال المعروضة لأصلها، ونصحّح الكلمات المعكوسة */
async function pfPdfText(pdf, maxP) {
  const lines = [];
  for (let i = 1; i <= Math.min(maxP || 2, pdf.numPages); i++) { const pg = await pdf.getPage(i), tc = await pg.getTextContent(), it = tc.items.filter(x => x.str && x.str.trim()).map(x => ({ s: x.str, x: x.transform[4], y: x.transform[5], w: x.width || 0, h: Math.abs(x.transform[3]) || Math.hypot(x.transform[2], x.transform[3]) || 10 }));
    it.sort((a, b) => b.y - a.y); const L = []; it.forEach(o => { const ln = L.find(l => Math.abs(l.y - o.y) < Math.max(2, o.h * .45)); if (ln) ln.it.push(o); else L.push({ y: o.y, it: [o] }); });
    L.forEach(l => { l.it.sort((a, b) => (b.x + b.w) - (a.x + a.w)); let t = '', prev = null; l.it.forEach(o => { if (prev) { const gap = prev.x - (o.x + o.w); t += gap > Math.min(prev.h, o.h) * .1 ? ' ' : ''; } t += o.s; prev = o; }); lines.push(t); });
    try { pg.cleanup(); } catch (e) { } }
  return pfFixArText(lines.join('\n'));
}
function pfFixArText(t) {
  t = String(t || '').normalize('NFKC').replace(/ـ/g, '');
  /* حروف مفردة بينها مسافات (د ا ر ة) ← كلمة واحدة */
  t = t.replace(/(?:^|\s)((?:[ء-ي](?:\s|$)){3,})/g, m => ' ' + m.replace(/\s+/g, '') + ' ');
  /* الكلمات المعكوسة: «ال» في أول الكلمة شائعة جداً، و«لا» في آخرها نادرة — إن غلب المعكوس نقلب كل سطر */
  const W = t.match(/[ء-ي]{3,}/g) || [], f = W.filter(w => /^ال/.test(w)).length, r = W.filter(w => /لا$/.test(w)).length;
  if (r > 3 && r > f * 1.4) t = t.split('\n').map(l => [...l].reverse().join('')).join('\n');
  return t.replace(/[ \t]+/g, ' ').trim();
}
async function pfPeek(file) { /* نص أول صفحتين/ورقة للتصنيف — بلا رفع ولا تخزين */
  try { const n = file.name.toLowerCase(), buf = new Uint8Array(await file.slice(0, 12 * 1024 * 1024).arrayBuffer());
    if (/\.pdf$/.test(n)) { await ensurePdfJs(); const pdf = await pdfjsLib.getDocument({ data: buf, isEvalSupported: false, disableFontFace: true }).promise; const t = await pfPdfText(pdf, 2); try { await pdf.destroy(); } catch (e) { } return t; }
    if (/\.docx$/.test(n)) { const z = XLSX.CFB.read(buf, { type: 'array' }), f = XLSX.CFB.find(z, 'word/document.xml') || XLSX.CFB.find(z, '/word/document.xml'); return f ? new TextDecoder('utf-8').decode(f.content).replace(/<[^>]+>/g, ' ').slice(0, 20000) : ''; }
    if (/\.(xlsx|xls|csv)$/.test(n)) { const wb = XLSX.read(buf, { type: 'array' }); return wb.SheetNames.slice(0, 2).map(sn => XLSX.utils.sheet_to_csv(wb.Sheets[sn])).join(' ').slice(0, 20000); }
  } catch (e) { } return ''; }
/* حزمة شواهد (ZIP): تُفك في المتصفح، ومع ملف manifest.json تُوضع كل وثيقة في مجالها وبرنامجها بدقة (ويُنشأ البرنامج إن لم يوجد) */
const PF_MIME = { pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', csv: 'text/csv' };
async function pfUnzip(file) {
  const z = XLSX.CFB.read(new Uint8Array(await file.arrayBuffer()), { type: 'array' }), out = [];
  let man = null; z.FileIndex.forEach((e, i) => { if (e.type === 2 && /manifest\.json$/i.test(z.FullPaths[i])) { try { man = JSON.parse(new TextDecoder('utf-8').decode(e.content)); } catch (_) { } } });
  z.FileIndex.forEach((e, i) => { const path = z.FullPaths[i]; if (e.type !== 2 || !e.content || !e.content.length || /manifest\.json$|\/\.|__MACOSX|Sh33tJ5/i.test(path) || !/\.[a-z0-9]{2,5}$/i.test(path)) return; const base = path.split('/').pop(), ext = (base.split('.').pop() || '').toLowerCase(), m = man && (man.items || man).find(x => x.file === base || x.file === path);
    out.push({ file: new File([e.content], (m && m.name) || base, { type: PF_MIME[ext] || 'application/octet-stream' }), m }); });
  return out;
}
async function pfAdd(files, dom, prog) {
  const P = PO(), big = [], placed = {}; let n = 0; prog = +prog; try { PF_INTEL_TOP = pfIntel().top.map(f => f.id); } catch (e) { }
  const ex = []; for (const f of files) { if (/\.zip$/i.test(f.name)) { try { ex.push(...await pfUnzip(f)); } catch (e) { toast('تعذر فتح الحزمة ' + f.name, true); } } else ex.push({ file: f }); }
  const fixed = new Map(); ex.forEach(x => { if (x.m && x.m.dom) { const d = P.doms.find(y => y.id === x.m.dom); if (d) { let pi = x.m.prog ? d.pr.findIndex(p => normName(p.t) === normName(x.m.prog)) : -1; if (x.m.prog && pi < 0) { d.pr.push({ t: x.m.prog, n: '', who: '' }); pi = d.pr.length - 1; } fixed.set(x.file, { dom: d.id, prog: pi }); } } });
  /* ملف موجود مسبقاً (نفس الاسم والحجم): يُنقل لمكانه الصحيح بدل تكراره */
  let moved = 0; ex.forEach(x => { const dup = P.files.find(f => f.size === x.file.size && normName(f.name) === normName(x.file.name)) || P.files.find(f => f.size === x.file.size && x.m && x.m.was && x.m.was.includes(f.name)); if (dup) { x.dup = 1; dup.name = x.file.name; const fx = fixed.get(x.file); if (fx && (dup.dom !== fx.dom || dup.prog !== fx.prog)) { dup.dom = fx.dom; dup.prog = fx.prog; dup.auto = 0; dup.name = x.file.name; moved++; const dd = P.doms.find(y => y.id === fx.dom); if (dd && !dd.pub) dd.pub = pid(); } } });
  files = ex.filter(x => !x.dup).map(x => x.file); if (moved) toast(`↪️ نُقل ${moved} من الشواهد الموجودة إلى أماكنها الصحيحة`);
  let nSure = 0; const nAuto = files.filter(f => !fixed.has(f) && (dom === 'auto' || prog === -2)).length, nImg = files.filter(f => !fixed.has(f) && (dom === 'auto' || prog === -2) && pfIsImg(f)).length, rev = []; let k = 0;
  if (nAuto) { const nf = nAuto === 1 ? 'ملف واحد' : nAuto === 2 ? 'ملفين' : nAuto <= 10 ? nAuto + ' ملفات' : nAuto + ' ملفاً', ni = nImg === nAuto ? (nAuto === 1 ? 'وهو صورة تُقرأ نصوصها' : 'كلها صور تُقرأ نصوصها') : nImg === 1 ? 'منها صورة واحدة تُقرأ نصوصها' : nImg === 2 ? 'منها صورتان تُقرأ نصوصهما' : 'منها ' + nImg + (nImg <= 10 ? ' صور' : ' صورة') + ' تُقرأ نصوصها'; toast(nImg ? `🔎 أقرأ محتوى ${nf} (${ni})…` : '🪄 جارٍ قراءة الملفات وتصنيفها…'); }
  for (const file of files) { if (file.size > 150 * 1024 * 1024) { big.push(file.name); continue; }
    let D = dom, pr = prog, auto = 0, txt = '', conf = 3, why = '';
    if (fixed.has(file)) { D = fixed.get(file).dom; pr = fixed.get(file).prog; }
    else if (dom === 'auto' || prog === -2) { k++; if (nAuto > 1) toast(`🔎 قراءة الملف ${k} من ${nAuto}: ${file.name.slice(0, 40)}`); txt = await pfReadText(file); const c = pfClassify2(file.name, txt, dom === 'auto' ? null : dom); D = c.dom; pr = c.prog; conf = c.conf; auto = conf >= 2 ? 0 : 1; why = c.why || ''; if (!auto) nSure++; }
    const id = pid(); await pfPut(id, file); const dt = pfIsImg(file) ? await pfExifDate(file) : 0; P.files.push({ id, name: file.name, type: file.type || '', size: file.size, dom: D, prog: pr, ts: Date.now(), lm: file.lastModified || 0, dt, lock: !auto && (fixed.has(file) || (dom !== 'auto' && prog !== -2)) ? 1 : 0, up: 0, auto, conf, txt: txt.slice(0, 1500), why }); n++; if (auto) rev.push(id);
    { const dd = P.doms.find(x => x.id === D); if (dd && !dd.pub) dd.pub = pid(); } pfThumb(id, file).then(t => { if (t.length) { (P.thumbs = P.thumbs || {})[id] = t; save(); pfRevDraw(); } });
    const d = P.doms.find(x => x.id === D), lbl = d ? d.t + (pr >= 0 && d.pr[pr] ? ' ← ' + d.pr[pr].t : '') : 'ملفات عامة'; placed[lbl] = (placed[lbl] || 0) + 1; }
  save(); render(); pfIntelWatch(); setTimeout(pfVisRun, 2500);
  if (n) { const L = Object.entries(placed); toast(L.length === 1 ? `📎 ${n === 1 ? 'وُضع الملف' : n + ' ملفات وُضعت'} في: ${L[0][0]}` : `🪄 وُزّعت ${n} ملفات على ${L.length} مواضع`, false); }
  if (nSure) setTimeout(() => toast(`✅ ${nSure === 1 ? 'شاهد واحد وُضع' : nSure === 2 ? 'شاهدان وُضعا' : nSure + ' ' + pfW(nSure, 'شاهد') + (nSure > 2 && nSure < 11 ? ' وُضعت' : ' وُضع')} بثقة عالية واعتُمد${nSure === 2 ? 'ا' : nSure > 2 && nSure < 11 ? 'ت' : ''} تلقائياً${rev.length ? ` · ${rev.length} فقط تحتاج نظرتك` : ''}`), 1800);
  if (rev.length) pfRevOpen(rev);
  if (big.length) toast('ملفات كبيرة جداً لم تُرفق: ' + big.join('، '), true);
  pfPublish();
}
/* تقرير النشر بلغة واضحة وسبب حقيقي */
function pfPubReport(R, loud) { if (!R) return; const nm = L => L.slice(0, 2).map(f => '«' + String(f.name).replace(/\.[^.]+$/, '').slice(0, 28) + '»').join('، ') + (L.length > 2 ? ` و${L.length - 2} غيرها` : '');
  if (R.why === 'nocode') return toast('للنشر فعّل المزامنة برمز المدرسة أولاً (من «النسخ الاحتياطي والمزامنة»)', true);
  if (R.why === 'offline') return toast('لا يوجد اتصال بالإنترنت — سيُنشر تلقائياً حين يعود الاتصال', true);
  const msg = []; if (R.ok) msg.push(R.ok === 1 ? '☁️ نُشر ملف واحد' : R.ok === 2 ? '☁️ نُشر ملفان' : `☁️ نُشرت ${R.ok} ${R.ok < 11 ? 'ملفات' : 'ملفاً'}`);
  if (R.nolocal.length) msg.push(`⚠️ ${R.nolocal.length === 1 ? 'ملف واحد أصله' : R.nolocal.length === 2 ? 'ملفان أصلهما' : R.nolocal.length + (R.nolocal.length < 11 ? ' ملفات أصلها' : ' ملفاً أصله')} على جهاز آخر (${nm(R.nolocal)}) — افتح الموقع على ذلك الجهاز فيُنشر تلقائياً، أو اضغط «📤 ارفع نسخة منه» هنا`);
  if (R.fail.length) msg.push(R.why === 'auth' ? '⛔ رمز المزامنة غير مقبول — تحقق منه' : R.why === 'size' ? `⛔ ${nm(R.fail)} أكبر من المسموح` : `⏳ تعذّر رفع ${nm(R.fail)} بسبب ضعف الاتصال — سأعيد المحاولة تلقائياً`);
  if (!msg.length) msg.push('☁️ كل الملفات منشورة'); if (loud || R.nolocal.length || R.fail.length) toast(msg.join(' · '), !!(R.nolocal.length || R.fail.length)); }
/* فتح الشاهد: الصور في عارض داخل الصفحة (لا مغادرة، والرجوع يغلقه)، والملفات المنشورة برابطها الثابت — فلا تظهر صفحة سوداء عند العودة كما يحدث مع روابط blob في سفاري */
async function pfOpen(id) { const f = PO().files.find(x => x.id === id); if (!f) return;
  if (pfIsImgRec(f) && (PF_THC[id] || PF_MED[id] || f.up || await pfGet(id))) return pfLbx(id);
  if (f.up) { window.open('/api/sync?pf=' + id, '_blank'); return; }
  const b = await pfGet(id); if (b) { const u = URL.createObjectURL(b); window.open(u, '_blank') || download(b, f.name); setTimeout(() => URL.revokeObjectURL(u), 600000); return; } if (f.up) window.open('/api/sync?pf=' + id, '_blank'); else toast('📱 أصل هذا الملف على جهاز آخر (غالباً جوالك) ولم يُنشر منه بعد — افتح الموقع على ذلك الجهاز فيُنشر تلقائياً، أو اضغط «📤 ارفع نسخة منه» هنا', true); }
/* رفع نسخة لملف أصله على جهاز آخر: يبقى في مكانه وتصنيفه نفسه، ثم يُنشر فوراً */
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pa="fReup"]'); if (!b || TAB !== 'port') return; e.preventDefault(); const f = PO().files.find(x => x.id === b.dataset.id); if (!f) return;
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = f.type || ''; inp.onchange = async () => { const file = inp.files && inp.files[0]; if (!file) return; toast('📤 أرفع النسخة…');
    try { await pfPut(f.id, file); f.size = file.size; if (file.type) f.type = file.type; f.up = 0; try { pfDel('hi3:' + f.id); delete PF_HI[f.id]; } catch (x) { }
      try { const t = await pfThumb(f.id, file); if (t && t.length) PO().thumbs[f.id] = t; } catch (x) { } save(); await pfLocalScan(); render(); const R = await pfPublish(); pfPubReport(R, true); } catch (x) { toast('تعذّر حفظ النسخة على هذا الجهاز', true); } };
  inp.click(); });

/* ===================== 🖼️ مصغّرات الشواهد: أول صفحتين من كل PDF أو الصورة نفسها (JPEG صغيرة تُحفظ مع الملف وتُزامن) ===================== */
async function pfThumb(id, blob) {
  const out = [], shrink = (src, w, h) => { const c = document.createElement('canvas'), k = Math.min(1, 300 / Math.max(w, h)); c.width = Math.round(w * k); c.height = Math.round(h * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(src, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .62); };
  try { const t = blob.type || '', n = (blob.name || '').toLowerCase();
    if (/pdf/.test(t) || /\.pdf$/.test(n)) { await ensurePdfJs(); const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), isEvalSupported: false }).promise;
      for (let i = 1; i <= Math.min(2, pdf.numPages); i++) { const pg = await pdf.getPage(i), vp0 = pg.getViewport({ scale: 1 }), sc = 300 / Math.max(vp0.width, vp0.height), vp = pg.getViewport({ scale: sc * 1.4 }), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); await pg.render({ canvasContext: x, viewport: vp }).promise; out.push(shrink(c, c.width, c.height)); }
      out.pages = pdf.numPages; }
    else if (/\.(docx|xlsx|xls|csv|pptx)$/.test(n)) out.push(...await pfOfficeThumb(blob));
    else if (/image/.test(t) || /\.(jpe?g|png|webp)$/.test(n)) { const u = URL.createObjectURL(blob), im = await new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = u; }); out.push(shrink(im, im.naturalWidth, im.naturalHeight)); URL.revokeObjectURL(u); }
  } catch (e) { } return out;
}
async function portEnsureThumbs() {
  const P = PO(); P.thumbs = P.thumbs || {}; let ch = false;
  for (const f of P.files) { if (P.thumbs[f.id] && P.thumbs[f.id].length || !/pdf|image/.test(f.type || '') && !/\.(pdf|jpe?g|png|webp|docx|xlsx|xls|csv|pptx)$/i.test(f.name)) continue;
    let b = await pfGet(f.id); if (!b && f.up) { try { const r = await fetch('/api/sync?pf=' + f.id); if (r.ok) b = new File([await r.blob()], f.name, { type: f.type }); } catch (e) { } }
    if (b) { if (!b.name) b = new File([b], f.name, { type: f.type }); const t = await pfThumb(f.id, b); if (t.length) { P.thumbs[f.id] = t; ch = true; } } }
  if (ch) save();
}
/* ===================== استيراد الأعداد من Excel ===================== */
async function portImport(file) {
  try { const wb = XLSX.read(await file.arrayBuffer(), { type: 'array' }), P = PO(), got = {}; let tch = null;
    wb.SheetNames.forEach(sn => XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: false, defval: '' }).forEach(r => { const tx = r.map(x => String(x)).join(' '), nums = r.map(x => +String(x).replace(/[^\d.]/g, '')).filter(x => x > 0 && x < 5000);
      if (!nums.length) return; const nt = normName(tx);
      if (/معلم/.test(nt) && tch == null) tch = nums[nums.length - 1];
      G.forEach(g => { const ord = normName(GNAME[g]).split(' ')[1]; if (ord && nt.includes(ord) && got[g] == null && !/المجموع|الاجمالي/.test(nt)) got[g] = Math.max(...nums); }); }));
    const k = Object.keys(got); if (!k.length && tch == null) return toast('لم أجد أعداداً بأسماء الصفوف في الملف — تأكد أن الصفوف مكتوبة (الأول، الثاني، الثالث)', true);
    P.counts = Object.assign({}, P.counts || {}, got); if (tch != null) P.tchN = tch; save(); render(); toast(`📥 اُستوردت أعداد ${k.length} صفوف${tch != null ? ' وعدد المعلمين' : ''}`);
  } catch (e) { toast('تعذرت قراءة الملف', true); }
}

/* ===================== الأحداث ===================== */
/* تمييز العدد بصيغة عربية صحيحة: ١ مفرد، ٢ مثنى، ٣–١٠ جمع، ١١+ مفرد منصوب */
const PF_NW = { 'شاهد': ['شاهد', 'شاهدان', 'شواهد', 'شاهداً'], 'برنامج': ['برنامج', 'برنامجان', 'برامج', 'برنامجاً'], 'تنفيذ': ['تنفيذ', 'تنفيذان', 'تنفيذات', 'تنفيذاً'], 'طالب': ['طالب', 'طالبان', 'طلاب', 'طالباً'], 'معلم': ['معلم', 'معلمان', 'معلمين', 'معلماً'], 'إداري': ['إداري', 'إداريان', 'إداريين', 'إدارياً'], 'فصل': ['فصل', 'فصلان', 'فصول', 'فصلاً'], 'مجال': ['مجال', 'مجالان', 'مجالات', 'مجالاً'], 'مؤشر': ['مؤشر', 'مؤشران', 'مؤشرات', 'مؤشراً'], 'نسخة': ['نسخة', 'نسختان', 'نسخ', 'نسخة'] };
function pfW(n, k) { const F = PF_NW[k] || [k, k, k, k]; n = Math.abs(+n || 0); const r = n % 100; return n === 1 ? F[0] : n === 2 ? F[1] : r >= 3 && r <= 10 ? F[2] : F[3]; }
function portSetPath(path, v) { const P = PO(), ks = path.split('.'); let o = P; for (let i = 0; i < ks.length - 1; i++) { const k = ks[i]; if (o[k] == null) o[k] = /^\d+$/.test(ks[i + 1]) && k !== 'counts' && k !== 'cls' ? [] : {}; o = o[k]; } o[ks[ks.length - 1]] = v; }
let PF_T = null;
document.addEventListener('input', e => { const el = e.target.closest && e.target.closest('[data-pk]'); if (!el || TAB !== 'port') return; let v = el.value; if (/^out\./.test(el.dataset.pk) && !/\.reg$/.test(el.dataset.pk)) { clearTimeout(PF_T); PF_T = setTimeout(() => { save(); const y = scrollY, f = el.dataset.pk; render(); scrollTo(0, y); const n = document.querySelector(`[data-pk="${f}"]`); if (n) { n.focus(); try { n.setSelectionRange(n.value.length, n.value.length); } catch (_) { } } }, 900); return; } if (el.type === 'checkbox') v = el.checked ? 1 : 0; else if (el.dataset.lines) v = v.split('\n').map(x => x.trim()).filter(Boolean); else if (/^(counts|cls)\.|^(tchN|staffN)$|\.n$/.test(el.dataset.pk) && el.dataset.pk !== 'title' && !/^(ba|voices|story|team)\./.test(el.dataset.pk)) v = v.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d]/g, '');
  portSetPath(el.dataset.pk, v); clearTimeout(PF_T); PF_T = setTimeout(() => { save(); if (/^(counts|cls|tchN|staffN|hist|out)/.test(el.dataset.pk) || /\.(t|c|n|ben|benU|benOff)$/.test(el.dataset.pk) && el.dataset.pk.startsWith('doms')) { const y = scrollY, f = document.activeElement && document.activeElement.dataset.pk; render(); scrollTo(0, y); if (f) { const n = document.querySelector(`[data-pk="${f}"]`); if (n) { n.focus(); try { n.setSelectionRange(n.value.length, n.value.length); } catch (_) { } } } } }, 900); });
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset) return; const a = el.dataset.pa, P = PO();
  if (a === 'upload' && el.files.length) { if (el.closest('.kzdrop') && typeof KZ !== 'undefined') KZ.tab = 'cab'; pfAdd([...el.files], el.dataset.dom, el.dataset.prog); el.value = ''; }
  if (a === 'cntImp' && el.files[0]) { portImport(el.files[0]); el.value = ''; }
  if (a === 'fMove') { const f = P.files.find(x => x.id === el.dataset.id); if (f) { const [dm, pr] = el.value.split('|'); f.dom = dm; f.prog = pr == null ? -1 : +pr; f.auto = 0; f.conf = 3; pfLearn(f); save(); render(); pfPublish(); toast('نُقل الملف ✓ — وسأتذكّر ذلك في التصنيفات القادمة'); } }
  if (a === 'domOn') { P.doms[+el.dataset.i].on = el.checked; save(); render(); }
  if (a === 'pick' && el.value) { const [n, w] = el.value.split('|'); P[el.dataset.l].push({ n, w: el.dataset.l === 'team' ? '' : w }); save(); render(); }
});
['dragover', 'dragleave', 'drop'].forEach(ev => document.addEventListener(ev, e => { const z = e.target.closest && e.target.closest('.pf-drop,.pf-dom'); if (!z || TAB !== 'port') return; e.preventDefault(); z.classList.toggle('over', ev === 'dragover'); if (ev === 'drop' && e.dataTransfer.files.length) { if (z.classList.contains('kzdrop') && typeof KZ !== 'undefined') KZ.tab = 'cab'; const dm = z.classList.contains('pf-dom') ? z.dataset.dom : 'auto'; pfAdd([...e.dataTransfer.files], dm, -2); } }));
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pa]'); if (!b || TAB !== 'port' || b.tagName === 'INPUT' || b.tagName === 'SELECT') return; const a = b.dataset.pa, P = PO();
  const list = p => p.split('.').reduce((o, k) => o[k], P);
  if (a === 'add') { const l = b.dataset.l, L = list(l); L.push(l === 'goals' ? { t: '', d: '' } : l === 'values' ? { t: '', i: '⭐' } : /\.pr$/.test(l) ? { t: '', n: '', who: '' } : { n: '', w: '' }); save(); render(); setTimeout(() => { const ins = $$(`[data-pk^="${l}.${L.length - 1}."]`); if (ins[0]) ins[0].focus(); }, 30); }
  if (a === 'rm') { const L = list(b.dataset.l), i = +b.dataset.i, old = L[i]; L.splice(i, 1); if (/\.pr$/.test(b.dataset.l)) { const d = P.doms[+b.dataset.l.split('.')[1]]; P.files.forEach(f => { if (f.dom === d.id && f.prog > i) f.prog--; else if (f.dom === d.id && f.prog === i) f.prog = -1; }); } save(); render(); pfToastU('حُذف', () => { L.splice(i, 0, old); save(); render(); }); }
  if (a === 'mv') { const L = list(b.dataset.l), i = +b.dataset.i, j = i + +b.dataset.d; if (j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; save(); render(); }
  if (a === 'adminSeed') { const add = portAdminSeed().filter(x => !P.admin.some(y => normName(y.n) === normName(x.n))); P.admin.push(...add); save(); render(); toast(add.length ? `أُضيف ${add.length} من بيانات المنصة` : 'الفريق الإداري محدّث'); }
  if (a === 'cntAuto') { P.counts = null; P.cls = null; P.tchN = null; save(); render(); toast('اعتُمدت أعداد المنصة'); }
  if (a === 'histAdd') { const ys = P.hist.map(h => +h.y).filter(Boolean), y0 = ys.length ? Math.min(...ys) - 1 : (parseInt(P.year) || 1448) - 1; P.hist.push({ y: y0 }); save(); render(); }
  if (a === 'histNow') { const C = portCounts(), y = parseInt(P.year) || 1448, h = P.hist.find(x => +x.y === y) || (P.hist.push({ y }), P.hist[P.hist.length - 1]); G.forEach(g => h[g] = C.c[g]); save(); render(); }
  if (a === 'domOpen') { PORT_OPEN[b.dataset.id] = !PORT_OPEN[b.dataset.id]; render(); }
  if (a === 'domIc') { const d = P.doms[+b.dataset.i]; d.ic = PORT_ICONS[(PORT_ICONS.indexOf(d.ic) + 1) % PORT_ICONS.length]; save(); render(); }
  if (a === 'domAdd') { const id = 'd' + Date.now().toString(36); P.doms.push({ id, t: 'مجال جديد', c: '#0e7490', ic: '🌟', on: true, ax: [], pr: [{ t: '', n: '', who: '' }], url: '', pub: '' }); PORT_OPEN[id] = 1; save(); render(); }
  if (a === 'domDel') { const i = +b.dataset.i, d = P.doms[i], keep = P.files.filter(f => f.dom === d.id).map(f => [f, f.prog]); if (keep.length && !confirm(`في المجال ${keep.length} شاهداً — ستنتقل إلى «بلا مجال» لتضعها حيث تشاء (ولن تُحذف). متابعة؟`)) return; keep.forEach(([f]) => { f.dom = 'gen'; f.prog = -1; }); P.doms.splice(i, 1); save(); render(); pfToastU(`حُذف المجال${keep.length ? ' — وشواهده محفوظة في «بلا مجال»' : ''}`, () => { P.doms.splice(i, 0, d); keep.forEach(([f, p]) => { f.dom = d.id; f.prog = p; }); save(); render(); }); }
  if (a === 'fOpen') pfOpen(b.dataset.id);
  if (a === 'revOpen') pfRevOpen();
  if (a === 'fDel') pfTrash([b.dataset.id]);
  if (a === 'fSync') { toast('☁️ جارٍ النشر…'); pfPublish().then(R => pfPubReport(R, true)); }
  if (a === 'out') portOut(b.dataset.op);
  if (a === 'undo' && PF_UNDO) { const f = PF_UNDO; PF_UNDO = null; f(); $('#toast').className = 'toast'; }
});

/* ===================== الإخراج ===================== */
async function portOut(op) {
  /* لا تصدير من نسخة قديمة للموقع: إن وُجد تحديث يُطبَّق أولاً ثم تعيد التصدير */
  if (op !== 'pv' && !window.PF_VEROK) { try { const r = await fetch('version.txt?t=' + Date.now(), { cache: 'no-store' }); const v = r.ok ? (await r.text()).trim() : ''; if (v && !BUILD_ID.startsWith('__') && v !== BUILD_ID) { toast('✨ يوجد تحديث أحدث للموقع — أُحدّث الصفحة الآن، ثم أعد التصدير'); try { save(true); } catch (e) { } setTimeout(() => location.reload(), 1200); return; } window.PF_VEROK = 1; setTimeout(() => { window.PF_VEROK = 0; }, 600000); } catch (e) { } }
  if (op === 'pdf' && !PF_PDFM) { const g = pfGenFiles(); if (g.length) toast(`⚠️ تنبيه: ${g.length} من الشواهد بلا مجال ولن ${g.length === 1 ? 'يظهر' : 'تظهر'} في الملف — ضعها من «الشواهد»`, true); return portPdfSheet(); }
  try { await portQRLib(); } catch (e) { }
  if (op !== 'xls' && PO().files.length) { try { toast('🖼️ تجهيز مصغّرات الشواهد…'); await portEnsureThumbs(); await portPlanThumbs(); } catch (e) { } }
  try { await portAspects(); await portMediaLoad(); await portFontsReady(); } catch (e) { }
  if (PF_PDFM === 'high' || PF_PDFM === 'vector') { try { const miss = await portHiRes((n, t) => toast(`💎 أجهّز الشواهد بدقة عالية: ${n} من ${t}`)); if (miss.length) { toast(`⚠️ ${miss.length} من الشواهد بقيت بدقة منخفضة لأن ملفها الأصلي ليس على هذا الجهاز ولم يُنشر بعد: ${miss.slice(0, 3).join('، ')}${miss.length > 3 ? '…' : ''} — انشر الشواهد من الجهاز الذي رفعتها منه ثم أعد التصدير`, true); await new Promise(r => setTimeout(r, 2500)); } } catch (e) { } }
  const nm = fname(PO().title);
  if (op === 'xls') return portXls();
  if (op === 'word') return wordDoc(portWordGroups(), nm);
  const g = [{ land: true, pages: portSlides(), t: PO().title }];
  if (op === 'pdf') return downloadPdf(g, nm, PF_PDFM === 'light' ? { scale: 1.5, q: .78 } : { scale: 3.2, q: .9 });
  if (op === 'print') { document.body.classList.add('pf-print'); let st = document.getElementById('pfPageCss'); if (!st) { st = document.createElement('style'); st.id = 'pfPageCss'; document.head.appendChild(st); } st.textContent = '@page{size:297mm 210mm;margin:0}';
    addEventListener('afterprint', () => { document.body.classList.remove('pf-print'); st.textContent = ''; }, { once: true }); return printPages(g); }
  window.PV_LIM = 150; openPreview(g, nm); window.PV_LIM = 0; portPvEditInit(); setTimeout(() => document.querySelectorAll('#pvBody .page').forEach(portAutoFit), 60); setTimeout(portPvHiRes, 400);
}
/* ===== 🎨 رسومات تعليمية (SVG أصلية مسطّحة بتدرجات) ===== */
function ILL(k, sz) {
  const u = 'i' + Math.random().toString(36).slice(2, 7), W = sz || 120, g = (id, a, b) => `<linearGradient id="${u}${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const D = {
    books: `<defs>${g('a', '#38bdf8', '#2563eb')}${g('b', '#fbbf24', '#f97316')}${g('c', '#34d399', '#059669')}${g('d', '#f87171', '#dc2626')}</defs><ellipse cx="60" cy="108" rx="46" ry="6" fill="#0f172a" opacity=".12"/><rect x="18" y="78" width="84" height="22" rx="4" fill="url(#${u}a)"/><rect x="22" y="82" width="76" height="3" fill="#fff" opacity=".5"/><rect x="24" y="56" width="74" height="22" rx="4" fill="url(#${u}b)"/><rect x="28" y="60" width="66" height="3" fill="#fff" opacity=".5"/><rect x="14" y="34" width="80" height="22" rx="4" fill="url(#${u}c)"/><rect x="18" y="38" width="72" height="3" fill="#fff" opacity=".5"/><circle cx="72" cy="22" r="11" fill="url(#${u}d)"/><path d="M72 12c2-6 8-7 10-5-3 1-6 3-8 6" fill="#16a34a"/>`,
    cap: `<defs>${g('a', '#334155', '#0f172a')}${g('b', '#fbbf24', '#f59e0b')}</defs><ellipse cx="60" cy="104" rx="40" ry="6" fill="#0f172a" opacity=".12"/><path d="M34 58v22c0 8 12 14 26 14s26-6 26-14V58" fill="url(#${u}a)"/><path d="M60 26 8 48l52 22 52-22z" fill="url(#${u}a)"/><path d="M60 26 8 48l52 22 52-22z" fill="#fff" opacity=".08"/><path d="M98 54v26" stroke="url(#${u}b)" stroke-width="3"/><circle cx="98" cy="84" r="5" fill="url(#${u}b)"/><path d="M95 86l-3 12h12l-3-12z" fill="url(#${u}b)"/>`,
    bulb: `<defs>${g('a', '#fde047', '#f59e0b')}</defs><g stroke="#f59e0b" stroke-width="4" stroke-linecap="round" opacity=".7"><path d="M60 6v10M24 22l7 7M96 22l-7 7M12 56h10M98 56h10"/></g><path d="M60 24a30 30 0 0 0-18 54c4 4 6 8 6 12h24c0-4 2-8 6-12a30 30 0 0 0-18-54z" fill="url(#${u}a)"/><path d="M48 40a18 18 0 0 1 12-6" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/><rect x="47" y="92" width="26" height="8" rx="3" fill="#64748b"/><rect x="50" y="102" width="20" height="7" rx="3" fill="#475569"/>`,
    atom: `<defs>${g('a', '#a78bfa', '#7c3aed')}</defs><g fill="none" stroke="url(#${u}a)" stroke-width="5"><ellipse cx="60" cy="60" rx="48" ry="18"/><ellipse cx="60" cy="60" rx="48" ry="18" transform="rotate(60 60 60)"/><ellipse cx="60" cy="60" rx="48" ry="18" transform="rotate(-60 60 60)"/></g><circle cx="60" cy="60" r="11" fill="#f472b6"/><circle cx="104" cy="56" r="5" fill="#22d3ee"/><circle cx="32" cy="24" r="5" fill="#fbbf24"/>`,
    chart: `<defs>${g('a', '#22d3ee', '#0891b2')}${g('b', '#a78bfa', '#7c3aed')}${g('c', '#34d399', '#059669')}</defs><rect x="10" y="10" width="100" height="96" rx="12" fill="#fff" opacity=".85"/><rect x="24" y="66" width="16" height="30" rx="4" fill="url(#${u}a)"/><rect x="48" y="50" width="16" height="46" rx="4" fill="url(#${u}b)"/><rect x="72" y="32" width="16" height="64" rx="4" fill="url(#${u}c)"/><path d="M22 58 50 40l20 8 28-26" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M90 20h10v10" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>`,
    globe: `<defs>${g('a', '#38bdf8', '#0369a1')}</defs><circle cx="60" cy="56" r="40" fill="url(#${u}a)"/><path d="M36 34c10 4 12 14 6 20s4 14 12 12 10 8 6 16M74 22c-4 8 4 12 12 10s10 12 4 18" fill="none" stroke="#86efac" stroke-width="7" stroke-linecap="round"/><ellipse cx="60" cy="56" rx="40" ry="14" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/><path d="M60 16v80" stroke="#fff" stroke-width="2" opacity=".5"/><rect x="52" y="98" width="16" height="6" rx="2" fill="#64748b"/><rect x="40" y="104" width="40" height="6" rx="3" fill="#475569"/>`,
    pencil: `<defs>${g('a', '#fbbf24', '#f59e0b')}${g('b', '#60a5fa', '#2563eb')}</defs><g transform="rotate(-38 60 60)"><rect x="18" y="50" width="70" height="18" rx="3" fill="url(#${u}a)"/><rect x="18" y="50" width="12" height="18" rx="3" fill="#f472b6"/><path d="M88 50l18 9-18 9z" fill="#fde68a"/><path d="M100 56l6 3-6 3z" fill="#334155"/></g><rect x="14" y="90" width="92" height="14" rx="3" fill="url(#${u}b)"/><g stroke="#fff" stroke-width="2">${[24, 34, 44, 54, 64, 74, 84, 94].map((x, i) => `<path d="M${x} 90v${i % 2 ? 5 : 8}"/>`).join('')}</g>`,
    trophy: `<defs>${g('a', '#fde047', '#f59e0b')}</defs><path d="M38 18h44v22a22 22 0 0 1-44 0z" fill="url(#${u}a)"/><path d="M38 24H22c0 16 8 22 18 24M82 24h16c0 16-8 22-18 24" fill="none" stroke="#f59e0b" stroke-width="5"/><rect x="54" y="62" width="12" height="18" fill="#f59e0b"/><rect x="40" y="80" width="40" height="10" rx="3" fill="#b45309"/><rect x="34" y="90" width="52" height="12" rx="3" fill="#78350f"/><path d="M60 26l3 7 7 .6-5.4 4.6 1.7 7-6.3-3.8-6.3 3.8 1.7-7L50 33.6l7-.6z" fill="#fff" opacity=".85"/>`,
    school: `<defs>${g('a', '#5eead4', '#0f766e')}${g('b', '#f87171', '#b91c1c')}</defs><rect x="14" y="52" width="92" height="50" rx="4" fill="url(#${u}a)"/><path d="M8 54 60 24l52 30z" fill="url(#${u}b)"/><rect x="50" y="72" width="20" height="30" rx="3" fill="#fff" opacity=".9"/>${[24, 82].map(x => `<rect x="${x}" y="64" width="14" height="12" rx="2" fill="#fff" opacity=".85"/><rect x="${x}" y="82" width="14" height="12" rx="2" fill="#fff" opacity=".85"/>`).join('')}<path d="M60 24V6" stroke="#475569" stroke-width="3"/><path d="M60 6h18l-5 5 5 5H60z" fill="#16a34a"/><circle cx="60" cy="44" r="6" fill="#fff"/>`,
    leaf: `<defs>${g('a', '#86efac', '#16a34a')}</defs><path d="M20 96C20 46 56 16 104 14c0 50-30 84-84 82z" fill="url(#${u}a)"/><path d="M24 92C46 66 70 44 96 24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/><path d="M50 66l-12-4M66 50l-10-8M74 52l14 2" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`,
    team: `<defs>${g('a', '#60a5fa', '#2563eb')}${g('b', '#f472b6', '#db2777')}${g('c', '#34d399', '#059669')}</defs><circle cx="30" cy="40" r="13" fill="url(#${u}b)"/><path d="M8 92c0-18 10-30 22-30s22 12 22 30z" fill="url(#${u}b)"/><circle cx="90" cy="40" r="13" fill="url(#${u}c)"/><path d="M68 92c0-18 10-30 22-30s22 12 22 30z" fill="url(#${u}c)"/><circle cx="60" cy="34" r="16" fill="url(#${u}a)"/><path d="M32 100c0-24 12-38 28-38s28 14 28 38z" fill="url(#${u}a)"/>`
  };
  return `<svg viewBox="0 0 120 120" width="${W}" height="${W}" xmlns="http://www.w3.org/2000/svg">${D[k] || D.books}</svg>`;
}
const PF_DILL = { adm: 'school', tch: 'books', out: 'chart', gui: 'globe', pd: 'cap', act: 'trophy', env: 'leaf', al: 'bulb' };
const PFX = (k, body, cls, ill) => `<!--raw--><div class="ps ${cls || ''}">${ill ? `<div class="ps-ill">${ILL(ill, 150)}</div>` : ''}<div class="ps-top"><span class="ps-tag">${esc(k)}</span><span class="ps-sch">${esc(S.s.school || '')}</span></div><div class="ps-b">${body}</div><div class="ps-ft"><span>${esc(PO().title)} · ${esc(PO().year)}</span><span class="ps-pn"></span></div></div>`;
/* شبكة ذكية: تحسب الأعمدة وحجم الخط من عدد العناصر لتتسع الصفحة الواحدة للجميع */
function pfFit(n, opt) { opt = opt || {}; const cols = n <= 4 ? 2 : n <= 9 ? 3 : n <= 16 ? 4 : n <= 25 ? 5 : 6, rows = Math.ceil(n / cols), sc = Math.max(.5, Math.min(1.15, (opt.h || 6) / rows)); return { cols, sc: +sc.toFixed(2) }; }
function portSlides() {
  const P = PO(), C = portCounts(), D = portDoms(), totS = portSum(C.c), totP = D.reduce((a, d) => a + portPrN(d), 0), totX = D.reduce((a, d) => a + portProgN(d), 0), totF = D.reduce((a, d) => a + portFN(d), 0), pages = [], toc = [];
  const add = (k, body, cls, inToc, ill) => { if (inToc) toc.push({ t: k, p: pages.length + 2 }); pages.push(PFX(k, body, cls, ill)); };
  const people = L => L.filter(x => (x.n || '').trim() || (x.w || '').trim());
  /* كل صفحة تُوسم بقسمها ليُعاد ترتيب الأقسام حسب اختيار المستخدم */
  let SK = 'team'; const pk = [], _push = pages.push.bind(pages); pages.push = (...h) => { h.forEach(() => pk.push(SK)); return _push(...h); };
  const divider = (t, sub, ills, c) => pages.push(`<!--raw--><div class="ps ps-div" style="${pfv(c)}"><div class="pdv-b"></div><div class="pdv-in"><small>${esc(S.s.school || '')}</small><h1>${esc(t)}</h1><p>${esc(sub)}</p></div><div class="pdv-ill">${ills.map((k, i) => `<span style="--d:${i}">${ILL(k, 128)}</span>`).join('')}</div><div class="ps-ft"><span>${esc(P.title)}</span><span class="ps-pn"></span></div></div>`);
  /* الغلاف */
  const covImg = PF_MED[P.cover], webU = portSecOn('qr') ? portWebUrl() : '';
  const cover = `<!--raw--><div class="ps ps-cover${covImg ? ' has-img' : ''}">${covImg ? `<div class="pc-img" style="background-image:url(${covImg})"></div><div class="pc-shade"></div>` : ''}<div class="pc-glow"></div><div class="pc-grid"></div>${webU ? `<div class="pc-qr">${portQR(webU, 84, '#0b3b5c')}<small>📱 الملف التفاعلي</small></div>` : ''}
    <div class="pc-hd"><div class="pc-off">${P.head.filter(Boolean).map((l, i) => `<span${i === P.head.filter(Boolean).length - 1 ? ' class="sch"' : ''} data-pe="head.${P.head.indexOf(l)}">${esc(l)}</span>`).join('')}</div><img class="pc-logo" src="${LOGO.src}" alt=""></div>
    <div class="pc-in"><span class="pc-y" data-pe="year">${esc(P.year)}</span><h1 data-pe="title">${esc(P.title)}</h1><p data-pe="slogan">${esc(P.slogan)}</p>
    <div class="pc-k"><span><b>${totS}</b>طالباً</span><span><b>${C.t}</b>معلماً</span><span><b>${D.length}</b>مجالات</span><span><b>${totP}</b>برنامجاً</span>${totF ? `<span><b>${totF}</b>شاهداً</span>` : ''}</div></div>
    <div class="pc-ill">${['books', 'cap', 'atom', 'bulb', 'chart', 'globe', 'trophy'].map((k, i) => `<span class="b${i}">${ILL(k, 92)}</span>`).join('')}</div><div class="pc-dots">${D.map(d => `<i style="background:${d.c}"></i>`).join('')}</div></div>`;
  /* فريق الإعداد: نص حر وتنسيق يتكيّف مع العدد */
  const tm = people(P.team);
  if (portSecOn('team') && (tm.length || P.teamNote)) { const f = pfFit(Math.max(1, tm.length - 1), { h: 3 });
    add('فريق إعداد الملف', `<h2 class="ps-h">فريق إعداد الملف</h2><div class="pt-hex" style="--sc:${f.sc}">${tm.map((x, i) => `<div class="hx${i === 0 && tm.length > 2 ? ' lead' : ''}">${x.w ? `<small data-pe="team.${P.team.indexOf(x)}.w">${esc(x.w)}</small>` : ''}<b data-pe="team.${P.team.indexOf(x)}.n">${esc(x.n)}</b></div>`).join('')}</div>${P.teamNote ? `<div class="pt-note">${esc(P.teamNote).replace(/\n/g, '<br>')}</div>` : ''}`, '', true, 'team'); }
  SK = 'intro'; if (portSecOn('intro')) add('المقدمة', `<div class="pi"><div class="pi-q">❝</div><h2 class="ps-h">المقدمة</h2><p data-pe="intro">${esc(P.intro)}</p><div class="pi-t">${D.slice(0, 4).map(d => `<span style="${pfv(d.c)}">${d.ic} ${esc(d.t)}</span>`).join('')}</div></div>`, '', true, 'books');
  SK = 'vm'; if (portSecOn('vm') && portStyle().vm === 'pyr') add('الرؤية والرسالة والقيم', portVmPyr(), 'ps-pyr', true);
  else if (portSecOn('vm')) add('الرؤية والرسالة والقيم', `<h2 class="ps-h">الرؤية والرسالة والقيم</h2><div class="pv"><div class="pv-c"><div class="pv-v"><span class="pv-i">${ILL('bulb', 54)}</span><small>الرؤية</small><p data-pe="vision">${esc(P.vision)}</p></div><div class="pv-m"><span class="pv-i">${ILL('globe', 54)}</span><small>الرسالة</small><p data-pe="mission">${esc(P.mission)}</p></div></div><div class="pv-vals">${P.values.filter(v => v.t).map((v, i) => `<span style="--c:${PF_GC[i % PF_GC.length]}"><i>${esc(v.i || '⭐')}</i>${esc(v.t)}</span>`).join('')}</div></div>`, '', true);
  SK = 'goals'; if (portSecOn('goals') && portStyle().goals === 'wheel' && P.goals.filter(g => g.t || g.d).length && P.goals.filter(g => g.t || g.d).length <= 8) add('أهداف المدرسة', portGoalsWheel(), 'ps-gw', true);
  else if (portSecOn('goals') && P.goals.length) { const G2 = P.goals.filter(g => g.t || g.d), f = pfFit(G2.length, { h: 2.2 }); add('أهداف المدرسة', `<h2 class="ps-h">أهداف المدرسة لعام ${esc(P.year)}</h2><div class="pg" style="grid-template-columns:repeat(${Math.min(3, f.cols)},1fr);--sc:${Math.min(1, f.sc)}">${G2.map((g, i) => `<div class="pg-c" style="--c:${PF_GC[i % PF_GC.length]}"><span>${i + 1}</span><b data-pe="goals.${P.goals.indexOf(g)}.t">${esc(g.t)}</b><p data-pe="goals.${P.goals.indexOf(g)}.d">${esc(g.d)}</p></div>`).join('')}</div>`, '', true, 'pencil'); }
  SK = 'admin'; if (portSecOn('div')) divider('نبذة عن المدرسة', 'الفريق الإداري · أعداد الطلاب والمعلمين', ['school', 'team', 'chart'], '#0f766e');
  /* الفريق الإداري: صفحة واحدة دائماً مهما كان العدد */
  if (portSecOn('admin') && people(P.admin).length) { const L = people(P.admin), cols = L.length <= 6 ? 2 : L.length <= 12 ? 3 : L.length <= 24 ? 4 : 5, rows = Math.ceil(L.length / cols), f = { cols, sc: +Math.min(1.05, Math.max(.55, 3.7 / rows)).toFixed(2) };
    add('الفريق الإداري', `<h2 class="ps-h">الفريق الإداري</h2><div class="pa" style="grid-template-columns:repeat(${f.cols},1fr);--sc:${f.sc}">${L.map((x, j) => `<div class="pa-c${j === 0 && /مدير/.test(x.w || '') ? ' lead' : ''}" style="--h:${[174, 205, 262, 330, 24, 145, 190, 292, 42, 222, 350, 160][j % 12]}"><i class="pa-d1"></i><i class="pa-d2"></i>${x.w ? `<small data-pe="admin.${P.admin.indexOf(x)}.w">${esc(x.w)}</small>` : ''}<b data-pe="admin.${P.admin.indexOf(x)}.n">${esc(x.n)}</b></div>`).join('')}</div>`, '', true); }
  SK = 'counts'; if (portSecOn('counts')) add('أعداد الطلاب', `<h2 class="ps-h">أعداد الطلاب لعام ${esc(P.year)}</h2><div class="pn"><div class="pn-t">${T([[H('الصف'), H('عدد الفصول'), H('عدد الطلاب')], ...G.map((g, i) => [{ v: `<b>${esc(GNAME[g])}</b>`, bg: pfRgb(PF_GC[i % PF_GC.length], .14) }, C.cl[g] || 0, { v: `<b>${C.c[g] || 0}</b>` }]), [H('المجموع'), H(String(portSum(C.cl))), H(String(totS))]])}
      <div class="pn-k"><span style="--c:#0ea5e9"><b>${totS}</b>طالباً</span><span style="--c:#8b5cf6"><b>${C.t}</b>معلماً</span><span style="--c:#f59e0b"><b>${C.s}</b>إدارياً</span><span style="--c:#10b981"><b>${C.t ? (totS / C.t).toFixed(1) : '—'}</b>طالب لكل معلم</span></div></div><div class="pn-c">${portBarSvg(C, 520, 360, 1.25)}</div></div>`, '', true);
  SK = 'hist'; if (portSecOn('hist') && P.hist.some(h => h.y)) add('مقارنة الأعداد', `<h2 class="ps-h">مقارنة أعداد الطلاب عبر السنوات</h2><div class="ph">${portHistSvg(980, 430, 1.5)}</div>`, '', true);
  SK = 'out'; if (portSecOn('out')) { const os = portOutSlide(); if (os) add('نواتج التعلم الوطنية', os, '', true); }
  SK = 'impact'; if (portSecOn('impact')) { const im = portImpactSlide(); if (im) add('أثر البرامج', im, 'ps-imp', true); }
  SK = 'doms'; if (portSecOn('div') && D.length) divider('البرامج المنفذة', `${totP} برنامجاً في ${D.length} مجالات للتميز التشغيلي${totF ? ' · ' + totF + ' شاهداً' : ''}`, ['bulb', 'atom', 'trophy'], '#4338ca');
  if (portSecOn('doms') && D.length) add('محاور التميز التشغيلي', `<h2 class="ps-h">محاور التميز التشغيلي.. منظومة متكاملة</h2><p class="ps-sub">${totP} برنامجاً نوعياً${totX ? ` · ${totX} تنفيذاً` : ''}${totF ? ` · ${totF} شاهداً` : ''} في ${D.length} مجالات لبناء بيئة تعليمية محفّزة</p><div class="po"><div class="po-ar" style="--sc:${D.length > 8 ? .82 : 1}">${D.map((d, i) => `<div class="po-a${i % 2 ? ' r' : ''}" style="${pfv(d.c)}"><span class="po-n"><b>${portPrN(d)}</b>${portPrN(d) > 2 && portPrN(d) < 11 ? 'برامج' : 'برنامج'}</span><span class="po-t">${d.ic} ${esc(d.t)}${portFN(d) ? `<small>📎 ${portFN(d)} شاهداً</small>` : ''}</span></div>`).join('')}</div><div class="po-d">${portDonutSvg(D, 120)}</div></div>`, '', true);
  SK = 'domains';
  /* لكل مجال: غلافه، ثم صفحة «محاور وبرامج التنفيذ» الإنفوجرافيكية، ثم صفحات شواهده العائمة لكل برنامج */
  let first = true; D.forEach(d => { if (portSecOn('dcov')) pages.push(portDomCover(d));
    if (portSecOn('dinfo')) portDomInfo(d).forEach(b => { add(d.t, b, 'ps-info', first); first = false; });
    if (portSecOn('dev')) portEvPages(d).forEach(b => add(d.t, b, 'ps-ev', false)); });
  /* 🖼️ معرض الشواهد: فسيفساء ديناميكية بعد صفحات المجالات — تتكيّف لتسع الجميع */
  SK = 'gal'; if (portSecOn('gal')) { const TH = P.thumbs || {}, tiles = []; D.forEach(d => P.files.filter(f => f.dom === d.id).forEach(f => (TH[f.id] || []).forEach((u, k) => tiles.push({ u, d, f, k, pr: f.prog >= 0 && d.pr[f.prog] ? d.pr[f.prog].t : d.t }))));
    Object.values(P.pthumbs || {}).forEach(t => { const d = P.doms.find(x => normName(x.t) === normName(t.d || '')) || D[0]; if (d && d.on) tiles.push({ u: t.u, d, f: null, k: 0, pr: '📝 ' + String(t.el || '').slice(0, 40) }); });
    const other = D.reduce((a, d) => a + P.files.filter(f => f.dom === d.id && !(TH[f.id] || []).length).length, 0);
    if (tiles.length) { const per = 32; for (let k = 0; k < tiles.length; k += per) { const part = tiles.slice(k, k + per), n = part.length, cols = n <= 8 ? 4 : n <= 18 ? 6 : 8, rows = Math.max(2, Math.ceil(n / cols));
      add('معرض الشواهد', `<h2 class="ps-h">🖼️ معرض شواهد التنفيذ${k ? ' <small>(تابع)</small>' : ''}</h2><div class="pgal" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(0,1fr));--n:${n}">${part.map((t, i) => `<figure class="pgal-c${t.k ? ' p2' : ''}" style="--c:${t.d.c};--r:${((i * 37) % 7) - 3}deg"><div class="pgal-i" style="background-image:url(${t.u})"></div><figcaption><i style="background:${t.d.c}"></i>${esc(t.pr)}${t.k ? ' (٢)' : ''}</figcaption></figure>`).join('')}</div><div class="pgal-leg">${D.filter(d => P.files.some(f => f.dom === d.id)).map(d => `<span style="--c:${d.c}"><i></i>${d.ic} ${esc(d.t)} <b>${P.files.filter(f => f.dom === d.id).length}</b></span>`).join('')}${other ? `<span><i style="background:#94a3b8"></i>📎 ملفات Word/Excel أخرى <b>${other}</b></span>` : ''}</div>`, '', !k); } } }
  SK = 'eidx'; if (portSecOn('eidx') && typeof portEidxSlides === 'function') portEidxSlides().forEach((h, i) => add('فهرس المقيّم السريع', h, 'ps-eidx', !i));
  SK = 'swot'; if (portSecOn('swot') && typeof portSwotSlides === 'function') portSwotSlides().forEach((h, i) => add('التحليل الرباعي', h, 'ps-swot', !i));
  SK = 'tline'; if (portSecOn('tline') && typeof portTlineSlides === 'function') portTlineSlides().forEach((h, i) => add('الخط الزمني للعام', h, 'ps-tline', !i));
  SK = 'ini'; if (portSecOn('ini') && typeof portIniSlides === 'function') portIniSlides().forEach((h, i) => add('مبادراتنا النوعية', h, 'ps-ini', !i));
  SK = 'story'; if (portSecOn('story')) add('قصة العام', portStorySlide(), 'ps-story', true);
  SK = 'ba'; if (portSecOn('ba')) portBASlides().forEach((b, i) => add('قبل وبعد', b, 'ps-ba', !i));
  SK = 'voices'; if (portSecOn('voices')) portVoiceSlides().forEach((b, i) => add('صوت المستفيدين', b, 'ps-vo', !i));
  SK = 'gmap'; if (portSecOn('gmap')) { const gm = portGmapSlide(); if (gm) add('خريطة الأثر', gm, 'ps-gm', true); }
  SK = 'intel'; if (portSecOn('intel')) { const h = portIntelSlide(); if (h) add('الأثر وقوة الشواهد', h, 'ps-in', true); }
  SK = 'std'; if (portSecOn('std')) portStdSlides().forEach((h, i) => add('المعايير وشواهدها', h, 'ps-std', !i));
  SK = 'rep'; if (portSecOn('rep')) portRepSlides().forEach((h, i) => add('التقرير الوصفي للمجالات', h, 'ps-rep', !i));
  SK = 'erep'; if (portSecOn('erep') && typeof portErSlides === 'function') portErSlides().forEach((h, i) => add('تقارير التنفيذ', h, 'ps-er', !i));
  SK = 'istory'; if (portSecOn('istory')) portStorySlides().forEach((h, i) => add('قصص الأثر', h, 'ps-istory', !i));
  SK = 'tcmp'; if (portSecOn('tcmp')) portTcmpSlides().forEach((h, i) => add('التحسّن المستمر', h, 'ps-tcmp', !i));
  SK = 'exec'; if (portSecOn('exec')) add('ملخص المشرف', portExecSlide(), 'ps-ex', true);
  SK = 'end'; if (portSecOn('end')) add(P.closing || 'شكراً لكم', `<div class="pz"><div class="pz-ill">${['cap', 'trophy', 'books'].map(k => ILL(k, 110)).join('')}</div><h1 data-pe="closing">${esc(P.closing || 'شكراً لكم')}</h1><p>${esc(S.s.school || '')}</p><div class="pz-d">${D.map(d => `<i style="background:${d.c}"></i>`).join('')}</div></div>`, 'ps-end');
  { const O = portOrder(), idx = pages.map((h, i) => i).sort((a, b) => (O.indexOf(pk[a]) - O.indexOf(pk[b])) || a - b), re = idx.map(i => pages[i]); pages.length = 0; _push(...re); }
  const tocP = PFX('المحتويات', `<h2 class="ps-h">المحتويات</h2><div class="pt">${toc.map((x, i) => `<div class="pt-r" style="--c:${PF_GC[i % PF_GC.length]}"><span class="pt-n">${i + 1}</span><b>${esc(x.t === (D[0] || {}).t ? 'مجالات التميز ومحاور التنفيذ' : x.t)}</b><i></i><span class="pt-p">${x.p + 1}</span></div>`).join('')}</div>`, '', 'books');
  /* أرقام صفحات المحتويات تُحسب بعد إدراج الفواصل */
  const cov0 = portCoverAny(cover);
  const all = portSecOn('toc') ? [cov0, tocP, ...pages] : [cov0, ...pages];
  const pos = {}; all.forEach((h, i) => { const m = h.match(/<span class="ps-tag">([^<]*)<\/span>/); if (m && pos[m[1]] == null) pos[m[1]] = i + 1; });
  /* أرقام الصفحات في فهرس المقيّم تُحل بعد معرفة موضع كل قسم */
  all.forEach((h, i) => { if (h.includes('§PG:')) all[i] = h.replace(/§PG:([^§]*)§/g, (z, t) => pos[t] || '—'); });
  if (portSecOn('toc')) all[1] = PFX('المحتويات', `<h2 class="ps-h">المحتويات</h2><div class="pt">${toc.slice().sort((a, b) => (pos[esc(a.t)] || 999) - (pos[esc(b.t)] || 999)).map((x, i) => `<div class="pt-r" style="--c:${PF_GC[i % PF_GC.length]}"><span class="pt-n">${i + 1}</span><b>${esc(x.t === (D[0] || {}).t ? 'مجالات التميز ومحاور التنفيذ' : x.t)}</b><i></i><span class="pt-p">${pos[esc(x.t)] || ''}</span></div>`).join('')}</div>`, '', 'books');
  const TM = portTheme();
  return all.map((h, i) => h.replace('<span class="ps-pn"></span>', `<span class="ps-pn">${i + 1}</span>`).replace(/class="ps(?=[ "])/, `class="ps th-${TM.th} fn-${TM.fn}`));
}
/* نسخة Word منظمة قابلة للتحرير (عناوين وجداول) */
function portWordGroups() {
  const P = PO(), C = portCounts(), D = portDoms(), p = [];
  p.push(title(esc(P.title), esc(P.slogan + ' — ' + P.year)) + `<p class="ds" style="text-align:right">${esc(P.intro)}</p>` + T([[H('الرؤية'), { v: esc(P.vision), al: 'right' }], [H('الرسالة'), { v: esc(P.mission), al: 'right' }], [H('القيم'), { v: P.values.map(v => esc(v.t)).filter(Boolean).join(' · '), al: 'right' }]]));
  p.push(title('أهداف المدرسة') + T([[H('م', { w: '6%' }), H('الهدف', { w: '30%' }), H('الوصف')], ...P.goals.map((g, i) => [i + 1, { v: `<b>${esc(g.t)}</b>`, al: 'right' }, { v: esc(g.d), al: 'right' }])]) + title('فريق إعداد الملف') + T([[H('م', { w: '6%' }), H('الاسم'), H('الدور')], ...P.team.filter(x => x.n || x.w).map((x, i) => [i + 1, { v: esc(x.n), al: 'right' }, esc(x.w)])]));
  p.push(title('الفريق الإداري') + T([[H('م', { w: '6%' }), H('الاسم'), H('المهمة')], ...P.admin.filter(x => x.n).map((x, i) => [i + 1, { v: `<b>${esc(x.n)}</b>`, al: 'right' }, esc(x.w)])]) + title('أعداد الطلاب والمعلمين') + T([[H('الصف'), H('عدد الفصول'), H('عدد الطلاب')], ...G.map(g => [GNAME[g], C.cl[g] || 0, C.c[g] || 0]), [H('المجموع'), H(String(portSum(C.cl))), H(String(portSum(C.c)))]]) + T([[H('عدد المعلمين'), C.t, H('عدد الإداريين'), C.s]]) +
    (P.hist.some(h => h.y) ? title('مقارنة الأعداد عبر السنوات') + T([[H('العام'), ...G.map(g => H(GNAME[g])), H('المجموع')], ...P.hist.filter(h => h.y).sort((a, b) => a.y - b.y).map(h => [esc(h.y), ...G.map(g => +h[g] || 0), G.reduce((a, g) => a + (+h[g] || 0), 0)])]) : ''));
  { const A = portAdvice(); if (A.T || A.Q) p.push(title('نواتج التعلم في الاختبارات الوطنية') + T([[H('المؤشر'), H('تحصيلي علمي'), H('قدرات علمي')], ...[...new Set([...(A.T ? A.T.ys : []), ...(A.Q ? A.Q.ys : [])])].sort().map(y => [y + 'هـ', A.T && A.T.o.y[y] != null ? A.T.o.y[y] : '—', A.Q && A.Q.o.y[y] != null ? A.Q.o.y[y] : '—']), ['متوسط إدارة التعليم', A.T && A.T.reg || '—', A.Q && A.Q.reg || '—'], ['الترتيب الوطني', A.T && A.T.o.nat ? A.T.o.nat.join(' من ') : '—', A.Q && A.Q.o.nat ? A.Q.o.nat.join(' من ') : '—'], ['ترتيب الإدارة', A.T && A.T.o.loc ? A.T.o.loc.join(' من ') : '—', A.Q && A.Q.o.loc ? A.Q.o.loc.join(' من ') : '—']]) + T([[H('نقاط القوة'), H('مواطن القلق'), H('التوصيات')], [{ v: A.str.map(esc).join('<br>'), al: 'right' }, { v: A.con.map(esc).join('<br>'), al: 'right' }, { v: A.rec.map(esc).join('<br>'), al: 'right' }]])); }
  D.forEach(d => p.push(title(`${esc(d.t)} — محاور وبرامج التنفيذ`) + T([[H('محاور التنفيذ')], ...d.ax.map(x => [{ v: esc(x), al: 'right' }])]) + T([[H('م', { w: '6%' }), H('البرنامج المنفذ'), H('العدد', { w: '10%' }), H('المسؤول عن التنفيذ'), H('الشواهد', { w: '12%' })], ...d.pr.filter(x => x.t).map((x, i) => [i + 1, { v: `<b>${esc(x.t)}</b>`, al: 'right' }, esc(x.n || ''), esc(x.who || ''), PO().files.filter(f => f.dom === d.id && f.prog === d.pr.indexOf(x)).length || ''])]) + (portDomLink(d) ? `<p class="ds">رابط الشواهد: ${esc(portDomLink(d))}</p>` : '')));
  return [{ land: false, pages: p, t: P.title }];
}
function portXls() {
  const P = PO(), C = portCounts(), D = portDoms(), wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
  const sh = (n, rows, w) => { const ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = (w || []).map(x => ({ wch: x })); XLSX.utils.book_append_sheet(wb, ws, n); };
  sh('الهوية', [['البند', 'المحتوى'], ['العنوان', P.title], ['الشعار', P.slogan], ['العام', P.year], ['المقدمة', P.intro], ['الرؤية', P.vision], ['الرسالة', P.mission], ['القيم', P.values.map(v => v.t).join('، ')], [], ['م', 'الهدف', 'الوصف'], ...P.goals.map((g, i) => [i + 1, g.t, g.d])], [12, 50, 70]);
  sh('الفرق', [['فريق إعداد الملف', 'الدور'], ...P.team.map(x => [x.n, x.w]), [], ['الفريق الإداري', 'المهمة'], ...P.admin.map(x => [x.n, x.w])], [36, 30]);
  sh('الأعداد', [['الصف', 'عدد الفصول', 'عدد الطلاب'], ...G.map(g => [GNAME[g], C.cl[g] || 0, C.c[g] || 0]), ['المجموع', portSum(C.cl), portSum(C.c)], [], ['عدد المعلمين', C.t], ['عدد الإداريين', C.s], [], ['العام', ...G.map(g => GNAME[g]), 'المجموع'], ...P.hist.filter(h => h.y).sort((a, b) => a.y - b.y).map(h => [h.y, ...G.map(g => +h[g] || 0), G.reduce((a, g) => a + (+h[g] || 0), 0)])], [22, 16, 16, 16, 12]);
  sh('المجالات والبرامج', [['المجال', 'البرنامج', 'العدد', 'المسؤول', 'عدد الشواهد', 'رابط الشواهد'], ...D.flatMap(d => d.pr.filter(p => p.t).map((p, i) => [d.t, p.t, +p.n || '', p.who || '', P.files.filter(f => f.dom === d.id && f.prog === d.pr.indexOf(p)).length, portDomLink(d)]))], [20, 34, 8, 26, 12, 40]);
  sh('الشواهد', [['الملف', 'المجال', 'البرنامج', 'الحجم (م.ب)', 'منشور', 'الرابط'], ...P.files.map(f => { const d = P.doms.find(x => x.id === f.dom); return [f.name, d ? d.t : 'عام', d && f.prog >= 0 && d.pr[f.prog] ? d.pr[f.prog].t : '', +(f.size / 1048576).toFixed(2), f.up ? 'نعم' : 'لا', f.up ? PF_ORIGIN() + '/api/sync?pf=' + f.id : '']; })], [40, 20, 30, 12, 8, 50]);
  download(new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })]), fname(P.title) + '.xlsx');
}

/* فتح النافذة من أي دور: ملف الإنجاز عمل إداري، فيُنقل الجهاز إلى دور مسؤول الاختبارات إن لزم */
function portGo() { if (IS_ADULT) { try { localStorage.setItem(BASE_KEY + '-role', 'admin'); } catch (e) { } save(); location.hash = 'port'; return switchProfile('main'); } if (!roleAllows('port')) setRole('admin'); go('port'); }
/* ----- التسجيل في النظام ----- */
if (!IS_ADULT) {
  UTILS.splice(2, 0, { k: 'port', t: 'ملف الإنجاز', d: 'ملف إنجاز المدرسة: الرؤية والرسالة والأهداف، الفريق الإداري، الأعداد والرسوم، ومحاور التميز التشغيلي ببرامجها وشواهدها وباركوداتها — طباعة وPDF وWord وExcel', c: '#b45309', ic: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>' });
  PAGES.push(UTILS[2]); ALL_TABS.push(['port', 'ملف الإنجاز']);
  addEventListener('online', () => { if (S.port) pfPublish(); });
}
