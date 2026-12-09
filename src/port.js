/* ===================== 🏆 ملف إنجاز المدرسة =====================
   صفحة كاملة قابلة للتحرير: الهوية والرؤية والرسالة والقيم والأهداف، فريق الإعداد والفريق الإداري (مرتبطان ببيانات المنصة)،
   أعداد الطلاب والمعلمين (تلقائياً من المنصة أو يدوياً أو من ملف Excel) ومقارنة السنوات، ومحاور التميز التشغيلي ببرامجها ومسؤوليها
   وشواهدها (ملفات PDF/Word/Excel/صور تُرفع وتُنشر برابط وباركود). الإخراج: شرائح أفقية مصممة ← معاينة/طباعة/PDF، ونسخة Word منظمة، وExcel للبيانات.
   لا أسماء ولا بيانات حقيقية في الكود: كل ذلك يُدخله المستخدم أو يُسحب من بيانات المنصة المحفوظة في حسابه. */
const PORT_DOMS = [
  { id: 'adm', t: 'الإدارة المدرسية', c: '#1d4ed8', ic: '🏫', ax: ['بناء خطة تشغيلية دقيقة تنظّم العمل المدرسي وتضمن انسيابيته.', 'تكامل أدوار الفريق الإداري والتعليمي وتفويض الصلاحيات بوضوح.', 'تطبيق معايير الحوكمة وضمان كفاءة الأداء والالتزام باللوائح.'], pr: ['الاجتماعات واللقاءات', 'الزيارات الصفية', 'الزيارات المتبادلة', 'الدروس التطبيقية', 'الدورات التدريبية', 'مجتمعات التعلم المهنية'] },
  { id: 'tch', t: 'التدريس', c: '#0f766e', ic: '📚', ax: ['تخطيط الدروس وفق نواتج التعلم ونظام المسارات.', 'تنويع استراتيجيات التدريس وتوظيف التقنية والمنصات التعليمية.', 'التقويم البنائي المستمر والتغذية الراجعة الفاعلة.'], pr: ['التخطيط للدروس', 'تنويع استراتيجيات التدريس', 'توظيف التقنية ومنصة مدرستي', 'التقويم البنائي', 'المشاريع والواجبات الأدائية'] },
  { id: 'out', t: 'نواتج التعلم', c: '#7c3aed', ic: '🎯', ax: ['تحليل نتائج الاختبارات وبناء الخطط العلاجية والإثرائية.', 'الاستعداد المبكر للاختبارات الوطنية (القدرات والتحصيلي ونافس).', 'رعاية الموهوبين والمتفوقين وتحفيزهم.'], pr: ['تحليل نتائج الاختبارات', 'الخطط العلاجية والإثرائية', 'الاستعداد لاختبارات القدرات والتحصيلي', 'رعاية الموهوبين', 'تكريم المتفوقين'] },
  { id: 'gui', t: 'التوجيه الطلابي', c: '#0891b2', ic: '🧭', ax: ['برامج وقائية وإنمائية تعزّز الصحة النفسية والسلوك الإيجابي.', 'الإرشاد الأكاديمي والمهني لاختيار المسارات والتخصص الجامعي.', 'شراكة فاعلة مع الأسرة ومتابعة الحالات الفردية.'], pr: ['البرامج الوقائية', 'دراسة الحالات الفردية', 'الإرشاد المهني والجامعي', 'تعزيز السلوك الإيجابي والانضباط', 'التواصل مع أولياء الأمور'] },
  { id: 'pd', t: 'التطوير المهني', c: '#ea580c', ic: '📈', ax: ['تحديد الاحتياجات التدريبية وبناء خطة تطوير مهني.', 'نقل أثر التدريب إلى الممارسة الصفية.', 'بناء مجتمعات تعلم مهنية فاعلة وتبادل الخبرات.'], pr: ['الدورات التدريبية', 'مجتمعات التعلم المهنية', 'الزيارات المتبادلة', 'الدروس التطبيقية', 'الورش والقراءات التربوية'] },
  { id: 'act', t: 'النشاط الطلابي', c: '#16a34a', ic: '🏅', ax: ['برامج نوعية تعزّز الهوية الوطنية والقيم.', 'اكتشاف المواهب وتنمية المهارات عبر الأندية والمسابقات.', 'العمل التطوعي والشراكة المجتمعية.'], pr: ['الأندية الطلابية', 'المناسبات الوطنية والعالمية', 'المسابقات', 'البرامج التطوعية', 'الرحلات والزيارات'] },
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
function PO() { if (!S.port || S.port.v !== 1) S.port = portDef(); return S.port; }
/* الأعداد من المنصة: الطلاب لكل صف وعدد الفصول، والمعلمون */
function portAuto() {
  const c = {}, cl = {}; G.forEach(g => { const L = (S.students || []).filter(x => x.g === g); c[g] = L.length; cl[g] = new Set(L.map(x => x.sec)).size; });
  let t = 0; try { t = tchAll().length; } catch (e) { }
  return { c, cl, t };
}
function portCounts() { const P = PO(), a = portAuto(); return { c: Object.fromEntries(G.map(g => [g, P.counts && P.counts[g] !== '' && P.counts[g] != null ? +P.counts[g] : a.c[g]])), cl: Object.fromEntries(G.map(g => [g, P.cls && P.cls[g] !== '' && P.cls[g] != null ? +P.cls[g] : a.cl[g]])), t: P.tchN !== '' && P.tchN != null ? +P.tchN : a.t, s: +P.staffN || PO().admin.length }; }
const portSum = o => Object.values(o).reduce((a, b) => a + (+b || 0), 0);
function portProgN(d) { return d.pr.reduce((a, p) => a + (+p.n || 0), 0); }
function portPrN(d) { return d.pr.filter(p => (p.t || '').trim()).length; }
function portDoms() { return PO().doms.filter(d => d.on); }

/* ===================== الواجهة ===================== */
let PORT_OPEN = {};
function vPort() {
  const P = PO(), C = portCounts(), A = portAuto(), D = portDoms(), totS = portSum(C.c), totP = D.reduce((a, d) => a + portPrN(d), 0), nF = P.files.length;
  const inp = (k, v, ph, cls) => `<input class="in${cls ? ' ' + cls : ''}" data-pk="${k}" value="${esc(v == null ? '' : v)}" placeholder="${esc(ph || '')}">`;
  const ta = (k, v, r) => `<textarea class="in" rows="${r || 3}" data-pk="${k}">${esc(v || '')}</textarea>`;
  const people = (key, L, roleP) => `<div class="pf-ppl">${L.map((x, i) => `<div class="pf-pr"><span class="pf-av" style="--h:${(i * 47) % 360}">${esc((x.n || '؟').trim().charAt(0) || '؟')}</span>${inp(`${key}.${i}.n`, x.n, 'الاسم')}${inp(`${key}.${i}.w`, x.w, roleP)}<span class="pf-ops"><button type="button" data-pa="mv" data-l="${key}" data-i="${i}" data-d="-1" ${i ? '' : 'disabled'} title="تقديم">▲</button><button type="button" data-pa="mv" data-l="${key}" data-i="${i}" data-d="1" ${i < L.length - 1 ? '' : 'disabled'} title="تأخير">▼</button><button type="button" data-pa="rm" data-l="${key}" data-i="${i}" title="حذف">✕</button></span></div>`).join('')}</div>
    <div class="acts wrap"><button type="button" class="btn sm pri" data-pa="add" data-l="${key}">＋ إضافة</button>${portPeopleList().length ? `<select class="in sm" data-pa="pick" data-l="${key}"><option value="">＋ من منسوبي المدرسة…</option>${portPeopleList().filter(p => !L.some(x => normName(x.n) === normName(p.n))).map(p => `<option value="${esc(p.n)}|${esc(p.w)}">${esc(p.n)}${p.w ? ' — ' + esc(p.w) : ''}</option>`).join('')}</select>` : ''}${key === 'admin' ? '<button type="button" class="btn sm ghost" data-pa="adminSeed">↻ تحديث من بيانات المنصة</button>' : ''}</div>`;
  const hero = `<div class="pf-hero"><div class="pf-hl"><small>${esc(S.s.school || '')}</small><h1>🏆 ${esc(P.title)}</h1><p>${esc(P.slogan)} · ${esc(P.year)}</p>
      <div class="pf-kpi"><span><b>${totS}</b>طالباً</span><span><b>${C.t}</b>معلماً</span><span><b>${D.length}</b>مجالات</span><span><b>${totP}</b>برنامجاً</span><span><b>${nF}</b>شاهداً</span></div></div>
    <div class="pf-out"><button type="button" class="btn pri" data-pa="out" data-op="pv">👁 معاينة وطباعة</button><button type="button" class="btn" data-pa="out" data-op="pdf">PDF</button><button type="button" class="btn" data-pa="out" data-op="word">Word</button><button type="button" class="btn" data-pa="out" data-op="xls">Excel</button></div></div>`;
  const card = (k, t, body, sub) => `<section class="card pf-c" data-pf="${k}"><h2>${t}</h2>${sub ? `<p class="hint">${sub}</p>` : ''}${body}</section>`;
  const histYears = P.hist.slice().sort((a, b) => a.y - b.y);
  return hero +
    card('id', '🎨 الهوية والمقدمة', `<div class="pf-g2"><label>عنوان الملف ${inp('title', P.title)}</label><label>الشعار ${inp('slogan', P.slogan)}</label><label>العام ${inp('year', P.year)}</label><label>عبارة الختام ${inp('closing', P.closing)}</label></div><label>المقدمة ${ta('intro', P.intro, 4)}</label>`) +
    card('team', '👥 فريق إعداد الملف', people('team', P.team, 'الدور في الملف'), 'يظهر في صفحة «فريق إعداد الملف»') +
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
    card('doms', '🧩 محاور التميز التشغيلي ومجالاته', `<p class="hint">فعّل المجالات التي تريدها، وعدّل محاور التنفيذ والبرامج وأعدادها ومسؤوليها، وأرفق شواهد كل برنامج. يُولَّد لكل مجال باركود يفتح شواهده.</p>
      <div class="pf-doms">${P.doms.map((d, di) => portDomCard(d, di)).join('')}</div><button type="button" class="btn sm pri" data-pa="domAdd">＋ مجال جديد</button>`) +
    card('files', '🗂️ الملفات والشواهد', portFilesHtml(), 'PDF · Word · Excel · صور — تُحفظ في حساب المدرسة وتُنشر برابط وباركود');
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
  return `<div class="pf-dom${d.on ? '' : ' off'}${open ? ' open' : ''}" style="--dc:${d.c}">
    <div class="pf-dh"><button type="button" class="pf-dic" data-pa="domIc" data-i="${di}" title="تغيير الرمز">${d.ic}</button><b>${esc(d.t)}</b><span class="pf-dn">${portPrN(d)} برامج${portProgN(d) ? ' · ' + portProgN(d) + ' تنفيذاً' : ''} · ${nF} شاهداً</span>
      <label class="pf-sw" title="إظهار في الملف"><input type="checkbox" data-pa="domOn" data-i="${di}" ${d.on ? 'checked' : ''}><i></i></label><button type="button" class="btn sm ghost" data-pa="domOpen" data-id="${d.id}">${open ? 'إغلاق ▲' : 'تحرير ▼'}</button></div>
    ${open ? `<div class="pf-db"><div class="pf-g2"><label>اسم المجال ${inp('t', d.t)}</label><label>اللون <input type="color" class="in" data-pk="doms.${di}.c" value="${esc(d.c)}"></label></div>
      <label>محاور التنفيذ <small class="mut">(كل محور في سطر)</small><textarea class="in" rows="3" data-pk="doms.${di}.ax" data-lines="1">${esc(d.ax.join('\n'))}</textarea></label>
      <div class="tw"><table class="et pf-pt"><tr><th>البرنامج المنفذ</th><th>العدد</th><th>المسؤول عن التنفيذ</th><th>الشواهد</th><th></th></tr>${d.pr.map((p, pi) => { const fs = PO().files.filter(f => f.dom === d.id && f.prog === pi); return `<tr><td>${inp(`pr.${pi}.t`, p.t, 'اسم البرنامج')}</td><td class="n">${inp(`pr.${pi}.n`, p.n, '0')}</td><td>${inp(`pr.${pi}.who`, p.who, 'الاسم', 'who')}</td><td><label class="btn sm ghost pf-up">📎 ${fs.length || ''}<input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,image/*" data-pa="upload" data-dom="${d.id}" data-prog="${pi}" hidden></label></td><td><button type="button" class="pmv" data-pa="rm" data-l="doms.${di}.pr" data-i="${pi}">✕</button></td></tr>`; }).join('')}</table></div>
      <datalist id="pfWho">${portPeopleList().map(p => `<option value="${esc(p.n)}">`).join('')}</datalist>
      <div class="acts wrap"><button type="button" class="btn sm pri" data-pa="add" data-l="doms.${di}.pr">＋ برنامج</button><label class="btn sm">📎 شواهد عامة للمجال<input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,image/*" data-pa="upload" data-dom="${d.id}" data-prog="-1" hidden></label>
        <label class="pf-url">🔗 رابط شواهد خارجي (اختياري) ${inp('url', d.url, 'https://drive.google.com/…')}</label>${PORT_DOMS.some(x => x.id === d.id) ? '' : `<button type="button" class="btn sm ghost" data-pa="domDel" data-i="${di}">🗑 حذف المجال</button>`}</div></div>` : ''}</div>`;
}
const PF_IC = t => /pdf/.test(t) ? '📕' : /word|document/.test(t) ? '📘' : /sheet|excel|csv/.test(t) ? '📗' : /presentation|powerpoint/.test(t) ? '📙' : /image/.test(t) ? '🖼️' : '📄';
function portFilesHtml() {
  const P = PO(); if (!P.files.length) return `<div class="pf-empty">📂 لا توجد ملفات بعد. أرفق الشواهد من «تحرير» داخل كل مجال، أو ارفع ملفات عامة هنا (تقارير الأعداد، إحصائيات المعلمين…).</div><label class="btn pri">📤 رفع ملفات<input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,image/*" data-pa="upload" data-dom="gen" data-prog="-1" hidden></label>`;
  const dn = id => id === 'gen' ? 'ملفات عامة' : (P.doms.find(d => d.id === id) || {}).t || '—';
  const groups = [...new Set(P.files.map(f => f.dom))];
  return groups.map(g => `<div class="pf-fg"><b>${esc(dn(g))}</b>${P.files.filter(f => f.dom === g).map(f => { const d = P.doms.find(x => x.id === f.dom), pr = d && f.prog >= 0 && d.pr[f.prog]; return `<div class="pf-f"><span class="pf-fi">${PF_IC(f.type)}</span><span class="pf-ft"><b>${esc(f.name)}</b><small>${pr ? esc(pr.t) + ' · ' : ''}${(f.size / 1048576).toFixed(f.size > 1048576 ? 1 : 2)} م.ب · ${f.up ? '☁️ منشور' : '⏳ على هذا الجهاز'}</small></span><button type="button" class="btn sm" data-pa="fOpen" data-id="${f.id}">فتح</button><button type="button" class="btn sm ghost" data-pa="fDel" data-id="${f.id}">✕</button></div>`; }).join('')}</div>`).join('') +
    `<div class="acts wrap"><label class="btn sm pri">📤 رفع ملفات عامة<input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,image/*" data-pa="upload" data-dom="gen" data-prog="-1" hidden></label>${P.files.some(f => !f.up) ? '<button type="button" class="btn sm" data-pa="fSync">☁️ نشر الملفات المعلّقة</button>' : ''}</div>`;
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
function portDomLink(d) { if (d.url && /^https?:\/\//.test(d.url)) return d.url; if (d.pub && PO().files.some(f => f.dom === d.id && f.up)) return PF_ORIGIN() + '/api/sync?pv=' + d.pub; return ''; }

/* ===================== الملفات: تخزين محلي + رفع مجزأ + نشر الفهارس ===================== */
const PFDB = { db: null };
function pfDB() { if (!PFDB.db) PFDB.db = new Promise((res, rej) => { const o = indexedDB.open('port-files', 1); o.onupgradeneeded = () => o.result.createObjectStore('f'); o.onsuccess = () => res(o.result); o.onerror = () => rej(o.error); }); return PFDB.db; }
async function pfTx(mode, fn) { const d = await pfDB(); return new Promise((res, rej) => { const t = d.transaction('f', mode), st = t.objectStore('f'); let out; const r = fn(st); if (r) r.onsuccess = () => { out = r.result; }; t.oncomplete = () => res(out); t.onerror = () => rej(t.error); }); }
const pfGet = id => pfTx('readonly', st => st.get(id)).catch(() => null), pfPut = (id, b) => pfTx('readwrite', st => { st.put(b, id); }), pfDel = id => pfTx('readwrite', st => { st.delete(id); }).catch(() => { });
const pfCode = () => (typeof SYNC_CODE !== 'undefined' && SYNC_CODE) || '';
let PF_UNDO = null;
function pfToastU(msg, fn) { PF_UNDO = fn; const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span><button type="button" class="tundo" data-pa="undo">↶ تراجع</button>`; t.className = 'toast show tu'; clearTimeout(t._t); t._t = setTimeout(() => t.className = 'toast', 9000); }
async function pfUpload(f) {
  const b = await pfGet(f.id), c = pfCode(); if (!b || !c || !navigator.onLine) return false; const CH = 4 * 1024 * 1024, n = Math.max(1, Math.ceil(b.size / CH));
  try { for (let i = 0; i < n; i++) { const r = await fetch(`/api/sync?pfput=${f.id}&part=${i}&of=${n}`, { method: 'PUT', headers: { 'x-code': c, 'content-type': f.type || 'application/octet-stream', 'x-name': encodeURIComponent(f.name) }, body: b.slice(i * CH, (i + 1) * CH) }); if (!r.ok) return false; } f.up = 1; return true; } catch (e) { return false; }
}
async function pfPublish() {
  const P = PO(), c = pfCode(); if (!c || !navigator.onLine) return; let ch = false;
  for (const f of P.files) if (!f.up && await pfUpload(f)) ch = true;
  for (const d of P.doms) { const fs = P.files.filter(f => f.dom === d.id && f.up); if (!fs.length) continue; if (!d.pub) { d.pub = pid(); ch = true; }
    const idx = { t: 'شواهد ' + d.t, sub: P.title + ' · ' + P.year, school: S.s.school || '', c: d.c, foot: 'تُعرض هذه الصفحة عبر الباركود المطبوع في ملف الإنجاز', items: fs.map(f => ({ id: f.id, name: f.name, type: f.type, p: f.prog >= 0 && d.pr[f.prog] ? d.pr[f.prog].t : '' })) };
    try { await fetch(`/api/sync?pfidx=${d.pub}`, { method: 'PUT', headers: { 'x-code': c, 'content-type': 'application/json' }, body: JSON.stringify(idx) }); } catch (e) { } }
  if (ch) { save(); if (TAB === 'port') render(); }
}
async function pfAdd(files, dom, prog) {
  const P = PO(), big = []; let n = 0;
  for (const file of files) { if (file.size > 150 * 1024 * 1024) { big.push(file.name); continue; } const id = pid(); await pfPut(id, file); P.files.push({ id, name: file.name, type: file.type || '', size: file.size, dom, prog: +prog, ts: Date.now(), up: 0 }); n++; }
  save(); render(); if (n) toast(`📎 أُرفق ${n === 1 ? 'ملف' : n === 2 ? 'ملفان' : n + ' ملفات'}${pfCode() ? ' — جارٍ نشرها' : ' — ستُنشر عند تفعيل المزامنة'}`); if (big.length) toast('ملفات كبيرة جداً لم تُرفق: ' + big.join('، '), true);
  pfPublish();
}
async function pfOpen(id) { const f = PO().files.find(x => x.id === id); if (!f) return; const b = await pfGet(id); if (b) { const u = URL.createObjectURL(b); window.open(u, '_blank') || download(b, f.name); return; } if (f.up) window.open('/api/sync?pf=' + id, '_blank'); else toast('الملف محفوظ على جهاز آخر ولم يُنشر بعد', true); }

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
function portSetPath(path, v) { const P = PO(), ks = path.split('.'); let o = P; for (let i = 0; i < ks.length - 1; i++) { const k = ks[i]; if (o[k] == null) o[k] = /^\d+$/.test(ks[i + 1]) && k !== 'counts' && k !== 'cls' ? [] : {}; o = o[k]; } o[ks[ks.length - 1]] = v; }
let PF_T = null;
document.addEventListener('input', e => { const el = e.target.closest && e.target.closest('[data-pk]'); if (!el || TAB !== 'port') return; let v = el.value; if (el.dataset.lines) v = v.split('\n').map(x => x.trim()).filter(Boolean); else if (/^(counts|cls)\.|^(tchN|staffN)$|\.n$/.test(el.dataset.pk) && el.dataset.pk !== 'title') v = v.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d]/g, '');
  portSetPath(el.dataset.pk, v); clearTimeout(PF_T); PF_T = setTimeout(() => { save(); if (/^(counts|cls|tchN|staffN|hist)/.test(el.dataset.pk) || /\.(t|c|n)$/.test(el.dataset.pk) && el.dataset.pk.startsWith('doms')) { const y = scrollY, f = document.activeElement && document.activeElement.dataset.pk; render(); scrollTo(0, y); if (f) { const n = document.querySelector(`[data-pk="${f}"]`); if (n) { n.focus(); try { n.setSelectionRange(n.value.length, n.value.length); } catch (_) { } } } } }, 900); });
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset) return; const a = el.dataset.pa, P = PO();
  if (a === 'upload' && el.files.length) { pfAdd([...el.files], el.dataset.dom, el.dataset.prog); el.value = ''; }
  if (a === 'cntImp' && el.files[0]) { portImport(el.files[0]); el.value = ''; }
  if (a === 'domOn') { P.doms[+el.dataset.i].on = el.checked; save(); render(); }
  if (a === 'pick' && el.value) { const [n, w] = el.value.split('|'); P[el.dataset.l].push({ n, w: el.dataset.l === 'team' ? '' : w }); save(); render(); }
});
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
  if (a === 'domDel') { const i = +b.dataset.i, d = P.doms[i]; P.doms.splice(i, 1); save(); render(); pfToastU('حُذف المجال', () => { P.doms.splice(i, 0, d); save(); render(); }); }
  if (a === 'fOpen') pfOpen(b.dataset.id);
  if (a === 'fDel') { const i = P.files.findIndex(f => f.id === b.dataset.id), f = P.files[i]; P.files.splice(i, 1); save(); render(); pfToastU('حُذف الملف', () => { P.files.splice(i, 0, f); save(); render(); }); setTimeout(() => { if (!P.files.includes(f)) { pfDel(f.id); const c = pfCode(); if (c && f.up) fetch('/api/sync?pfdel=' + f.id, { method: 'PUT', headers: { 'x-code': c } }).catch(() => { }); pfPublish(); } }, 8000); }
  if (a === 'fSync') { toast('جارٍ النشر…'); pfPublish().then(() => toast(PO().files.some(f => !f.up) ? 'تعذر نشر بعض الملفات — تحقق من الاتصال ورمز المزامنة' : '☁️ نُشرت جميع الملفات', PO().files.some(f => !f.up))); }
  if (a === 'out') portOut(b.dataset.op);
  if (a === 'undo' && PF_UNDO) { const f = PF_UNDO; PF_UNDO = null; f(); $('#toast').className = 'toast'; }
});

/* ===================== الإخراج ===================== */
async function portOut(op) {
  try { await portQRLib(); } catch (e) { }
  const nm = fname(PO().title);
  if (op === 'xls') return portXls();
  if (op === 'word') return wordDoc(portWordGroups(), nm);
  const g = [{ land: true, pages: portSlides(), t: PO().title }];
  if (op === 'pdf') return downloadPdf(g, nm);
  if (op === 'print') return printPages(g);
  openPreview(g, nm);
}
const PFX = (k, body, cls) => `<!--raw--><div class="ps ${cls || ''}"><div class="ps-top"><span class="ps-tag">${esc(k)}</span><span class="ps-sch">${esc(S.s.school || '')}</span></div>${body}<div class="ps-ft"><span>${esc(PO().title)} · ${esc(PO().year)}</span><span class="ps-pn"></span></div></div>`;
function portSlides() {
  const P = PO(), C = portCounts(), D = portDoms(), totS = portSum(C.c), totP = D.reduce((a, d) => a + portPrN(d), 0), totX = D.reduce((a, d) => a + portProgN(d), 0), pages = [], toc = [];
  const add = (k, body, cls, inToc) => { if (inToc) toc.push({ t: k, p: pages.length + 2 }); pages.push(PFX(k, body, cls)); };
  const people = L => L.filter(x => x.n || x.w);
  /* الغلاف */
  const cover = `<!--raw--><div class="ps ps-cover"><div class="pc-glow"></div><div class="pc-in"><img class="pc-logo" src="${LOGO.src}" alt=""><small>${esc(S.s.school || '')}</small><h1>${esc(P.title)}</h1><p>${esc(P.slogan)}</p><span class="pc-y">${esc(P.year)}</span>
    <div class="pc-k"><span><b>${totS}</b>طالباً</span><span><b>${C.t}</b>معلماً</span><span><b>${D.length}</b>مجالات</span><span><b>${totP}</b>برنامجاً</span>${totX ? `<span><b>${totX}</b>تنفيذاً</span>` : ''}</div></div><div class="pc-dots">${D.map(d => `<i style="background:${d.c}"></i>`).join('')}</div></div>`;
  if (P.sec.team && people(P.team).length) add('فريق إعداد الملف', `<h2 class="ps-h">فريق إعداد الملف</h2><div class="pt-hex">${people(P.team).map((x, i) => `<div class="hx${i === 0 ? ' lead' : ''}"><small>${esc(x.w)}</small><b>${esc(x.n)}</b></div>`).join('')}</div>`, '', true);
  add('المقدمة', `<div class="pi"><div class="pi-q">❝</div><h2 class="ps-h">المقدمة</h2><p>${esc(P.intro)}</p><div class="pi-t">${D.slice(0, 4).map(d => `<span style="${pfv(d.c)}">${d.ic} ${esc(d.t)}</span>`).join('')}</div></div>`, '', true);
  if (P.sec.vm) add('الرؤية والرسالة والقيم', `<h2 class="ps-h">الرؤية والرسالة والقيم</h2><div class="pv"><div class="pv-c"><div class="pv-v"><small>الرؤية</small><p>${esc(P.vision)}</p></div><div class="pv-m"><small>الرسالة</small><p>${esc(P.mission)}</p></div></div><div class="pv-vals">${P.values.filter(v => v.t).map((v, i) => `<span style="--c:${PF_GC[i % PF_GC.length]}"><i>${esc(v.i || '⭐')}</i>${esc(v.t)}</span>`).join('')}</div></div>`, '', true);
  if (P.sec.goals && P.goals.length) add('أهداف المدرسة', `<h2 class="ps-h">أهداف المدرسة لعام ${esc(P.year)}</h2><div class="pg">${P.goals.filter(g => g.t || g.d).map((g, i) => `<div class="pg-c" style="--c:${PF_GC[i % PF_GC.length]}"><span>${i + 1}</span><b>${esc(g.t)}</b><p>${esc(g.d)}</p></div>`).join('')}</div>`, '', true);
  if (P.sec.admin && people(P.admin).length) { const L = people(P.admin), per = 12; for (let i = 0; i < L.length; i += per) add('الفريق الإداري', `<h2 class="ps-h">الفريق الإداري${i ? ' <small>(تابع)</small>' : ''}</h2><div class="pa">${L.slice(i, i + per).map((x, j) => `<div class="pa-c" style="--h:${((i + j) * 47) % 360}"><span>${esc((x.n || '؟').trim().charAt(0))}</span><div><small>${esc(x.w)}</small><b>${esc(x.n)}</b></div></div>`).join('')}</div>`, '', !i); }
  if (P.sec.counts) add('أعداد الطلاب', `<h2 class="ps-h">أعداد الطلاب لعام ${esc(P.year)}</h2><div class="pn"><div class="pn-t">${T([[H('الصف'), H('عدد الفصول'), H('عدد الطلاب')], ...G.map((g, i) => [{ v: `<b>${esc(GNAME[g])}</b>`, bg: PF_GC[i % PF_GC.length] + '22' }, C.cl[g] || 0, { v: `<b>${C.c[g] || 0}</b>` }]), [H('المجموع'), H(String(portSum(C.cl))), H(String(totS))]])}
      <div class="pn-k"><span style="--c:#0ea5e9"><b>${totS}</b>طالباً</span><span style="--c:#8b5cf6"><b>${C.t}</b>معلماً</span><span style="--c:#f59e0b"><b>${C.s}</b>إدارياً</span><span style="--c:#10b981"><b>${C.t ? (totS / C.t).toFixed(1) : '—'}</b>طالب لكل معلم</span></div></div><div class="pn-c">${portBarSvg(C, 520, 360, 1.25)}</div></div>`, '', true);
  if (P.sec.hist && P.hist.some(h => h.y)) add('مقارنة الأعداد', `<h2 class="ps-h">مقارنة أعداد الطلاب عبر السنوات</h2><div class="ph">${portHistSvg(980, 430, 1.5)}</div>`, '', true);
  if (P.sec.doms && D.length) add('محاور التميز التشغيلي', `<h2 class="ps-h">محاور التميز التشغيلي.. منظومة متكاملة</h2><p class="ps-sub">${totP} برنامجاً نوعياً${totX ? ` و${totX} تنفيذاً` : ''} في ${D.length} مجالات لبناء بيئة تعليمية محفّزة</p><div class="po"><div class="po-ar">${D.map((d, i) => `<div class="po-a${i % 2 ? ' r' : ''}" style="${pfv(d.c)}"><span class="po-n"><b>${portPrN(d)}</b>${portPrN(d) > 2 && portPrN(d) < 11 ? 'برامج' : 'برنامج'}</span><span class="po-t">${d.ic} ${esc(d.t)}</span></div>`).join('')}</div><div class="po-d">${portDonutSvg(D, 120)}</div></div>`, '', true);
  D.forEach((d, di) => { const link = portDomLink(d), qr = link ? portQR(link, 118, d.c) : '', prs = d.pr.filter(p => p.t);
    add(d.t, `<h2 class="ps-h" style="${pfv(d.c)}">${d.ic} ${esc(d.t)} .. محاور وبرامج التنفيذ</h2><div class="pd" style="${pfv(d.c)}"><div class="pd-ax"><div class="pd-cap">⚙️ محاور التنفيذ</div>${d.ax.map(x => `<p>${esc(x)}</p>`).join('')}<div class="pd-bigs"><div class="pd-big"><b>${prs.length}</b>${prs.length > 2 && prs.length < 11 ? 'برامج' : 'برنامجاً'}</div>${portProgN(d) ? `<div class="pd-big alt"><b>${portProgN(d)}</b>تنفيذاً</div>` : ''}</div></div>
      <div class="pd-pr"><div class="pd-cap">📋 البرامج المنفذة</div><div class="pd-g">${prs.map((p, i) => `<div class="pd-p" style="--k:${PF_GC[i % PF_GC.length]};--k1:${pfRgb(PF_GC[i % PF_GC.length], .1)}"><span class="pd-c">${esc(p.n || '✓')}</span><div><b>${esc(p.t)}</b>${p.who ? `<small>👤 ${esc(p.who)}</small>` : ''}</div></div>`).join('')}</div></div>
      <div class="pd-qr">${qr ? `${qr}<b>شواهد التنفيذ</b><small>امسح الباركود</small>` : `<div class="pd-noqr">📎</div><b>شواهد التنفيذ</b><small>${PO().files.some(f => f.dom === d.id) ? 'تُنشر عند المزامنة' : 'أرفق الشواهد'}</small>`}</div></div>`, '', di === 0);
  });
  add(P.closing || 'شكراً لكم', `<div class="pz"><h1>${esc(P.closing || 'شكراً لكم')}</h1><p>${esc(S.s.school || '')}</p><div class="pz-d">${D.map(d => `<i style="background:${d.c}"></i>`).join('')}</div></div>`, 'ps-end');
  /* المحتويات بعد الغلاف */
  const tocP = PFX('المحتويات', `<h2 class="ps-h">المحتويات</h2><div class="pt">${toc.map((x, i) => `<div class="pt-r" style="--c:${PF_GC[i % PF_GC.length]}"><span class="pt-n">${i + 1}</span><b>${esc(x.t === (D[0] || {}).t ? 'مجالات التميز التشغيلي' : x.t)}</b><i></i><span class="pt-p">${x.p + 1}</span></div>`).join('')}</div>`);
  const all = [cover, tocP, ...pages];
  return all.map((h, i) => h.replace('<span class="ps-pn"></span>', `<span class="ps-pn">${i + 1}</span>`));
}
/* نسخة Word منظمة قابلة للتحرير (عناوين وجداول) */
function portWordGroups() {
  const P = PO(), C = portCounts(), D = portDoms(), p = [];
  p.push(title(esc(P.title), esc(P.slogan + ' — ' + P.year)) + `<p class="ds" style="text-align:right">${esc(P.intro)}</p>` + T([[H('الرؤية'), { v: esc(P.vision), al: 'right' }], [H('الرسالة'), { v: esc(P.mission), al: 'right' }], [H('القيم'), { v: P.values.map(v => esc(v.t)).filter(Boolean).join(' · '), al: 'right' }]]));
  p.push(title('أهداف المدرسة') + T([[H('م', { w: '6%' }), H('الهدف', { w: '30%' }), H('الوصف')], ...P.goals.map((g, i) => [i + 1, { v: `<b>${esc(g.t)}</b>`, al: 'right' }, { v: esc(g.d), al: 'right' }])]) + title('فريق إعداد الملف') + T([[H('م', { w: '6%' }), H('الاسم'), H('الدور')], ...P.team.filter(x => x.n || x.w).map((x, i) => [i + 1, { v: esc(x.n), al: 'right' }, esc(x.w)])]));
  p.push(title('الفريق الإداري') + T([[H('م', { w: '6%' }), H('الاسم'), H('المهمة')], ...P.admin.filter(x => x.n).map((x, i) => [i + 1, { v: `<b>${esc(x.n)}</b>`, al: 'right' }, esc(x.w)])]) + title('أعداد الطلاب والمعلمين') + T([[H('الصف'), H('عدد الفصول'), H('عدد الطلاب')], ...G.map(g => [GNAME[g], C.cl[g] || 0, C.c[g] || 0]), [H('المجموع'), H(String(portSum(C.cl))), H(String(portSum(C.c)))]]) + T([[H('عدد المعلمين'), C.t, H('عدد الإداريين'), C.s]]) +
    (P.hist.some(h => h.y) ? title('مقارنة الأعداد عبر السنوات') + T([[H('العام'), ...G.map(g => H(GNAME[g])), H('المجموع')], ...P.hist.filter(h => h.y).sort((a, b) => a.y - b.y).map(h => [esc(h.y), ...G.map(g => +h[g] || 0), G.reduce((a, g) => a + (+h[g] || 0), 0)])]) : ''));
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
