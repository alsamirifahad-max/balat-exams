/* ===================== 🏆 ملف الإنجاز — الحزمة الثالثة: الإخراج الإنفوجرافيكي =====================
   ١ صفحة «محاور وبرامج التنفيذ» لكل مجال بأسلوب الإنفوجرافيك (عدد كبير، محاور بأيقونات، برامج مرقّمة أو عدّادات، باركود، موجة وعبارة)
   ٢ غلاف لكل مجال   ٣ صفحات الشواهد العائمة لكل برنامج   ٤ الرؤية والرسالة والقيم هرمياً   ٥ عجلة الأهداف
   ٦ مدير الأقسام: إظهار/إخفاء كل قسم واختيار تصميمه — كل شيء قابل للتعديل والإضافة والحذف */

/* ---------- مقترحات تربوية لكل مجال (نظام التعليم السعودي · ثانوي بنين · نظام المسارات) ---------- */
const PF_DX = {
  adm: { unit: 'برنامجاً إدارياً', tag: 'قيادة تصنع الفرق', sug: ['الاجتماعات واللقاءات', 'الزيارات الصفية', 'التقويم المدرسي (الذاتي والخارجي)', 'الخطة التشغيلية ومتابعتها', 'اللجان والحوكمة', 'الشراكة المجتمعية', 'متابعة الانضباط والمواظبة', 'إدارة نظامي نور ومدرستي', 'التهيئة للعام الدراسي', 'تحفيز المتميزين من المنسوبين', 'متابعة الجداول وحصص الانتظار', 'التواصل مع أولياء الأمور', 'إدارة الاختبارات وتنظيمها'] },
  tch: { unit: 'برنامجاً تدريسياً', tag: 'تدريس يصنع الأثر', sug: ['التخطيط للدروس', 'تنويع استراتيجيات التدريس', 'توظيف التقنية ومنصة مدرستي', 'التقويم البنائي', 'المشاريع والواجبات الأدائية', 'التدريس المتمايز', 'تعليم مهارات التفكير', 'القراءة والكتابة عبر المنهج', 'تعزيز القيم في المواد الدراسية', 'بنوك الأسئلة والاختبارات القصيرة', 'المحتوى الرقمي والفصول الافتراضية', 'الربط بالحياة وسوق العمل'] },
  out: { unit: 'برنامجاً لرفع النواتج', tag: 'نواتج تليق بطموحنا', sug: ['تحليل نتائج الاختبارات', 'الخطط العلاجية والإثرائية', 'الاستعداد لاختبارات القدرات والتحصيلي', 'اختبارات محاكية للقدرات والتحصيلي', 'أكاديمية القدرات', 'رعاية الموهوبين', 'تكريم المتفوقين', 'متابعة منخفضي التحصيل', 'الأولمبياد ومنافسات موهبة', 'لوحة الشرف والمتفوقين', 'مؤشرات الأداء ومتابعتها', 'المسابقات العلمية'] },
  gui: { unit: 'برنامجاً توجيهياً', tag: 'نرعى.. ونوجّه', sug: ['التهيئة الإرشادية للصف الأول', 'اختيار المسارات والتخصص', 'البرامج الوقائية', 'دراسة الحالات الفردية', 'الإرشاد المهني والجامعي', 'تعزيز السلوك الإيجابي والانضباط', 'تكريم المتفوقين والمنضبطين', 'التوعية بأضرار المخدرات', 'اليوم العالمي للصحة النفسية', 'مكافحة التنمر', 'رعاية منخفضي المستوى الدراسي', 'التواصل مع أولياء الأمور', 'اليوم العالمي للتسامح', 'تعزيز الانتماء الوطني', 'تحليل نتائج الاختبارات وتوجيه الطلاب'] },
  pd: { unit: 'برنامجاً مهنياً', tag: 'نتعلّم لنُعلِّم', sug: ['الدورات التدريبية', 'مجتمعات التعلم المهنية', 'الزيارات المتبادلة', 'الدروس التطبيقية', 'الورش والقراءات التربوية', 'حصر الاحتياجات التدريبية', 'نقل أثر التدريب', 'التدريب عبر المنصات الوطنية', 'تهيئة المعلم الجديد ومتابعته', 'تبادل الخبرات مع المدارس', 'البحث الإجرائي', 'الرخصة المهنية'] },
  act: { unit: 'برنامجاً وفعالية', tag: 'قيمنا حياة', sug: ['خطة برامج النشاط (حسبة 10%)', 'الأندية الطلابية', 'اليوم الوطني السعودي', 'يوم التأسيس', 'يوم العلم', 'اليوم العالمي للغة العربية', 'اليوم العالمي للمعلم', 'اليوم العالمي للتطوع', 'المسابقات', 'البرامج التطوعية', 'الرحلات والزيارات', 'الإذاعة المدرسية', 'الكشافة', 'تطبيقات STEM', 'المهارات الحياتية والمهنية'] },
  env: { unit: 'برنامجاً للبيئة المدرسية', tag: 'بيئة آمنة.. تعلّم ممتع', sug: ['الأمن والسلامة والإخلاء', 'النظافة والصيانة', 'تهيئة الفصول والمعامل', 'الصحة المدرسية', 'تحسين المرافق', 'التجارب الافتراضية للإخلاء', 'المقصف المدرسي الصحي', 'تشجير المدرسة وتجميلها', 'مركز مصادر التعلم', 'الإشراف اليومي والمناوبة', 'سلامة المعامل والمختبرات', 'الترشيد والاستدامة'] },
  al: { unit: 'برنامجاً تطبيقياً', tag: 'الطالب محور التعلّم', lay: 'tiles', sug: ['التعلم التعاوني', 'التعلم الذاتي', 'العصف الذهني', 'التعلم بالأقران', 'خرائط المفاهيم', 'الحوار والمناقشة', 'التعلم بالاستكشاف', 'القراءة الفعالة', 'المقابلات الثلاثية', 'التفكير الناقد', 'التعلم بالمشاريع', 'فكّر - زاوج - شارك', 'الخرائط الذهنية', 'الصف المقلوب', 'التعلم باللعب والمحاكاة'] }
};
function portDX(d) { const x = PF_DX[d.id] || {}; return { unit: d.unit != null && d.unit !== '' ? d.unit : (x.unit || 'برنامجاً'), tag: d.tag != null ? d.tag : (x.tag || ''), lay: d.lay || x.lay || 'pills', sug: x.sug || [] }; }
function portSecOn(k) { if (k === 'voices') return false; const s = PO().sec; return s[k] == null ? (k === 'gal' ? 0 : 1) : !!+s[k]; }
function portStyle() { const P = PO(); P.style = Object.assign({ vm: 'pyr', goals: 'wheel' }, P.style || {}); return P.style; }

/* ---------- أيقونات خطية (SVG) تُختار تلقائياً من النص ---------- */
const PF_ICO = {
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/><path d="M15 6h4v4"/>',
  clip: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><path d="M22 10v6"/>',
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M8.5 13 7 22l5-3 5 3-1.5-9"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.7z"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  school: '<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M10 21v-5h4v5M9 12h.01M15 12h.01"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>'
};
const PF_ICR = [[/اجتماع|لقاء|مجتمع|تعاون|فريق|شراك|اقران|أقران|زاوج|جماعي/, 'users'], [/زيار|مراقب|ملاحظ|مناوب|اشراف|إشراف/, 'eye'], [/تقويم|تقييم|اختبار|قياس|تحليل|نتائج|تحصيل|قدرات|نافس|مؤشر/, 'chart'], [/خطة|خطط|تخطيط|جدول/, 'clip'],
  [/لجان|حوكم|لوائح|انضباط|امن|أمن|سلام|اخلاء|إخلاء|وقائ|حماي|تنمر|مخدر/, 'shield'], [/دوره|دورة|دورات|تدريب|ورش|رخص|مهني|بحث/, 'cap'], [/قراء|كتاب|مكتب|عربي|لغه|لغة|منهج|درس|دروس|مصادر/, 'book'], [/تقني|منص|رقمي|افتراض|مدرستي|نور|حاسب/, 'monitor'],
  [/موهوب|متفوق|تكريم|مسابق|تميز|تميّز|اولمب|أولمب|جائز|شرف/, 'award'], [/وطني|تاسيس|تأسيس|العلم|هوي|انتماء/, 'flag'], [/تطوع|صح|نفسي|رعاي|حالات|تسامح|ذوي|قيم/, 'heart'], [/ارشاد|إرشاد|مسار|توجيه|جامع|تهيئ/, 'compass'],
  [/بيئ|تشجير|نظاف|ترشيد|استدام|زراع/, 'leaf'], [/صيان|مرافق|معامل|مختبر|تجهيز/, 'tool'], [/ذهني|عصف|تفكير|ناقد|مفاهيم|ابداع|إبداع|ابتكار|stem|ستيم|استكشاف/i, 'bulb'], [/مشروع|مشاريع|نشاط|اندي|أندي|رحل|كشاف|مسرح|اذاع|إذاع|فعالي/, 'star'],
  [/تواصل|اولياء|أولياء|حوار|مناقش|اعلام|إعلام|مقابل/, 'chat'], [/هدف|نواتج|رفع|مستوى/, 'target'], [/مدرس|اداري|إداري|قياد/, 'school']];
function pfIcoK(t) { t = String(t || ''); for (const [r, k] of PF_ICR) if (r.test(t)) return k; return 'check'; }
function ICO(k, sz, col, sw) { return `<svg viewBox="0 0 24 24" width="${sz || 24}" height="${sz || 24}" fill="none" stroke="${col || 'currentColor'}" stroke-width="${sw || 1.8}" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${PF_ICO[k] || PF_ICO.check}</svg>`; }
const pfDark = (h, k) => { h = String(h || '#0f766e').replace('#', ''); if (h.length === 3) h = h.replace(/./g, x => x + x); const n = parseInt(h, 16), f = c => Math.round(c * (1 - k)).toString(16).padStart(2, '0'); return '#' + f(n >> 16 & 255) + f(n >> 8 & 255) + f(n & 255); };
const pfWave = (c, u) => `<svg class="pin-wv" viewBox="0 0 1000 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="w${u}" x1="0" x2="1"><stop offset="0" stop-color="${c}"/><stop offset=".5" stop-color="${pfDark(c, .35)}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><path d="M0 34 C160 6 330 58 500 30 S840 4 1000 30 V60 H0z" fill="url(#w${u})" opacity=".22"/><path d="M0 44 C180 20 340 62 500 40 S820 18 1000 42 V60 H0z" fill="url(#w${u})"/></svg>`;

/* ---------- ١) صفحة «محاور وبرامج التنفيذ» الإنفوجرافيكية ---------- */
function portDomInfo(d) {
  const di = PO().doms.indexOf(d), X = portDX(d), link = portDomLink(d), prs = d.pr.map((p, pi) => ({ p, pi })).filter(o => (o.p.t || '').trim()), nF = portFN(d), nX = portProgN(d), tiles = X.lay === 'tiles', avg = prs.reduce((a, o) => a + o.p.t.trim().length, 0) / Math.max(1, prs.length), long = !tiles && avg > 22, per = tiles ? 21 : 16, out = [], dk = pfDark(d.c, .35);
  for (let k = 0; k < Math.max(1, prs.length); k += per) {
    const part = prs.slice(k, k + per), n = part.length, cols = tiles ? (n <= 4 ? Math.max(2, n) : n <= 6 ? 3 : n <= 8 ? 4 : Math.min(7, Math.ceil(n / Math.ceil(n / 7)))) : long || n <= 8 ? 2 : 3, rows = Math.max(1, Math.ceil(n / cols)), sc = tiles ? (rows <= 1 ? 1.9 : rows === 2 ? 1.6 : rows === 3 ? 1.1 : .85) : long ? (rows <= 3 ? 1.15 : rows <= 4 ? 1.05 : rows <= 5 ? 1.02 : rows <= 6 ? 1 : rows <= 7 ? .96 : .86) : (n <= 2 ? 1.45 : n <= 4 ? 1.35 : n <= 6 ? 1.22 : n <= 9 ? 1.02 : n <= 12 ? 1 : .94), u = Math.random().toString(36).slice(2, 7);
    const qr = link ? portQR(link, 112, dk) : '';
    const body = `<div class="pin${!tiles && n > 8 ? ' cmp' : ''}" style="${pfv(d.c)};--dk:${dk}">
      <div class="pin-hd"><i></i><h2>${ICO(pfIcoK(d.t + ' ' + d.id), 30, '#fff', 2)}<span><i data-pe="doms.${di}.t" style="font-style:normal">${esc(d.t)}</i> <em>..</em> محاور وبرامج التنفيذ${k ? ' <small>(تابع)</small>' : ''}</span></h2><i></i></div>
      <div class="pin-b">
        <div class="pin-ax"><div class="pin-big"><span class="pin-bi">${ICO(pfIcoK(d.t), 26, d.c, 2)}</span><b>${prs.length}</b><small data-pe="doms.${di}.unit">${esc(X.unit)}</small></div>
          <div class="pin-al">${d.ax.filter(Boolean).slice(0, 4).map(a => `<div class="pin-a"><span class="pin-ai">${ICO(pfIcoK(a), 22, '#fff', 2)}</span><p data-pe="doms.${di}.ax.${d.ax.indexOf(a)}">${esc(a)}</p></div>`).join('')}</div></div>
        <div class="pin-pr"><div class="pin-cap">${ICO('clip', 18, '#fff', 2.2)} البرامج المنفذة</div>
          ${tiles ? `<div class="pin-tg" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(0,1fr));padding:${rows <= 1 ? 16 : rows === 2 ? 3 : 0}mm ${cols <= 3 ? 6 : 0}mm;--sc:${sc.toFixed(2)};--sl:${Math.min(1.15, sc).toFixed(2)}">${part.map(({ p, pi }, i) => { const v = portPN(d, pi); return `<div class="pin-t" style="--k:${i % 2 ? dk : d.c}"><b>${v || '✓'}</b><span data-pe="doms.${di}.pr.${pi}.t">${esc(p.t)}</span></div>`; }).join('')}</div>`
            : `<div class="pin-g" style="grid-template-columns:repeat(${cols},minmax(0,1fr));--sc:${sc.toFixed(2)}">${part.map(({ p, pi }, i) => { const v = portPN(d, pi); return `<div class="pin-p"><span class="pin-n" style="background:${(k + i) % 2 ? dk : d.c}">${k + i + 1}</span><span class="pin-pi">${ICO(pfIcoK(p.t), 17, d.c, 2)}</span><b data-pe="doms.${di}.pr.${pi}.t">${esc(p.t)}</b>${v ? `<em>نفذ ${v}</em>` : ''}</div>`; }).join('')}</div>`}</div>
        <div class="pin-q"><div class="pin-qh">${ICO('clip', 16, '#fff', 2.2)} شواهد التنفيذ</div>${qr ? `<div class="pin-qr">${qr}</div><small>${!d.url && PO().files.some(f => f.dom === d.id && !f.up) ? '⏳ يكتمل الرفع' : 'امسح الباركود'}</small>` : `<div class="pin-nq">${ICO('clip', 40, '#cbd5e1', 1.6)}</div><small>${nF ? 'تُنشر عند المزامنة' : 'أرفق الشواهد'}</small>`}
          <div class="pin-qs">${nF ? `<span><b>${nF}</b>${pfW(nF, 'شاهد')}</span>` : ''}${nX ? `<span><b>${nX}</b>${pfW(nX, 'تنفيذ')}</span>` : ''}</div></div>
      </div>
      <div class="pin-ft">${pfWave(d.c, u)}<span class="pin-bk">${ICO('book', 30, d.c, 1.8)}</span>${X.tag ? `<span class="pin-tag">${ICO('leaf', 15, d.c, 2.2)} <i data-pe="doms.${di}.tag" style="font-style:normal">${esc(X.tag)}</i></span>` : ''}</div></div>`;
    out.push(body);
  }
  return out;
}

/* ---------- ٢) غلاف المجال ---------- */
function portDomCover(d) {
  const X = portDX(d), dk = pfDark(d.c, .45), dk2 = pfDark(d.c, .7), nF = portFN(d), nX = portProgN(d);
  const im = PF_MED[portDomCovId(d)], di = PO().doms.indexOf(d);
  return `<!--raw--><div class="ps ps-dcov${im ? ' has-img' : ''}" style="--c:${d.c};--dk:${dk};--dk2:${dk2}">${im ? `<div class="pdc-img" style="background-image:url(${im})"></div><div class="pdc-shade"></div>` : `<div class="pdc-bg"></div><div class="pdc-grid"></div><div class="pdc-rings"><i></i><i></i><i></i></div>`}
    <img class="pdc-logo" src="${LOGO.src}" alt="">${im ? '' : `<div class="pdc-ill">${ILL(PF_DILL[d.id] || 'bulb', 300)}</div>`}
    <div class="pdc-in"><small>${esc(S.s.school || '')}</small><div class="pdc-lb"><span data-pe="doms.${di}.t">${esc(d.t)}</span><i></i></div>
      ${d.ax[0] ? `<p>${esc(d.ax[0])}</p>` : ''}<div class="pdc-k"><span><b>${portPrN(d)}</b>${esc(X.unit)}</span>${nX ? `<span><b>${nX}</b>${pfW(nX, 'تنفيذ')}</span>` : ''}${nF ? `<span><b>${nF}</b>${pfW(nF, 'شاهد')}</span>` : ''}</div>${X.tag ? `<em>${esc(X.tag)}</em>` : ''}</div>
    <div class="ps-ft"><span>${esc(PO().title)}</span><span class="ps-pn"></span></div></div>`;
}

/* ---------- ٣) صفحات الشواهد العائمة: صفحة لكل برنامج، عنوانه أعلاها وتحته صور الشواهد عائمة بأحجام متناسقة ---------- */
let PF_ASP = {}, PF_INK = {};
/* «كثافة المحتوى» لصفحة: نسبة الحواف في صورة مصغّرة — صفحة الغلاف (لون واحد وزخرفة صغيرة) قليلة الحواف، وصفحة المستند أو الصورة كثيرتها */
function pfInk(im) { try { const W = 48, H = 64, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(im, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data, hist = {}; let white = 0, n = W * H;
  for (let p = 0; p < d.length; p += 4) { const r = d[p], g = d[p + 1], b = d[p + 2]; if (r > 228 && g > 228 && b > 228) { white++; continue; } const k = (r >> 5) + '-' + (g >> 5) + '-' + (b >> 5); hist[k] = (hist[k] || 0) + 1; }
  c.width = c.height = 0; const dom = Math.max(0, ...Object.values(hist)) / n; /* غلاف: لون واحد غير أبيض يغطي معظم الصفحة، أو صفحة بيضاء فارغة */ return dom >= .5 || white / n > .975 ? 0 : 1; } catch (err) { return 1; } }
async function portAspects() {
  const P = PO(), us = [...Object.values(P.thumbs || {}).flat(), ...Object.values(P.pthumbs || {}).map(t => t.u)].filter(u => u && PF_ASP[u] == null);
  await Promise.all(us.map(u => new Promise(r => { const im = new Image(); im.onload = () => { PF_ASP[u] = im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : .72; PF_INK[u] = pfInk(im); r(); }; im.onerror = () => { PF_ASP[u] = .72; r(); }; im.src = u; })));
}
/* تخطيط عائم: يجرّب صفاً أو صفين أو ثلاثة ويختار الأكثر امتلاءً، ثم يضيف دوراناً وتدرّجاً رأسياً خفيفاً */
function pfFloat(A, W, H) {
  const n = A.length, g = 9; let best = null;
  for (let r = 1; r <= Math.min(3, n); r++) {
    const rows = [], per = Math.ceil(n / r); for (let i = 0; i < n; i += per) rows.push(A.slice(i, i + per).map((a, j) => ({ a, i: i + j })));
    const hs = rows.map(R => Math.min(H * .94, (W - g * (R.length - 1)) / R.reduce((s, x) => s + x.a, 0))), tot = hs.reduce((s, h) => s + h, 0) + g * (rows.length - 1), s = Math.min(1, H / tot);
    const area = rows.reduce((S0, R, k) => S0 + R.reduce((s2, x) => s2 + x.a * (hs[k] * s) ** 2, 0), 0), minH = Math.min(...hs) * s, score = area * (minH > H * .28 || n < 3 ? 1 : .7);
    if (!best || score > best.score) best = { score, rows, hs: hs.map(h => h * s) };
  }
  const R0 = [-2.6, 1.9, -1.3, 2.4, -1.9, 1.2, -2.2, 2.8], out = [], k0 = A.length === 1 ? .97 : .93, tot = best.hs.reduce((s, h) => s + h * k0, 0) + g * 1.4 * (best.rows.length - 1); let y = (H - tot) / 2;
  best.rows.forEach((R, ri) => { const h = best.hs[ri] * k0, ws = R.map(x => x.a * h), rw = ws.reduce((s, w) => s + w, 0) + g * 1.6 * (R.length - 1); let x = (W - rw) / 2;
    R.forEach((it, j) => { const w = ws[j], dy = R.length > 1 ? (j % 2 ? 1 : -1) * Math.min(5, h * .05) : 0; out[it.i] = { x: W - x - w, y: y + dy, w, h, r: R0[it.i % R0.length] * (n === 1 ? .4 : 1), z: (j % 2) + 1 }; x += w + g * 1.6; }); y += h + g * 1.4; });
  return out;
}
function portEvItems(d) {
  const P = PO(), TH = P.thumbs || {}, G0 = [];
  const push = (key, t, fs) => { const it = []; fs.forEach(f => { const T = TH[f.id] || [], HI = PF_HI[f.id] || []; if (T.length || HI.length) (HI.length ? HI : T).forEach((u, k) => { /* صفحة غلاف فارغة المحتوى يليها محتوى حقيقي ← تُتخطّى */ if (!HI.length && k === 0 && T.length > 1 && PF_INK[T[0]] === 0 && PF_INK[T[1]] === 1) return; it.push({ u, a: PF_ASP[T[k]] || PF_ASP[u] || .72, f, k }); }); else it.push({ u: null, a: .72, f }); }); if (it.length) G0.push({ key, t, it }); };
  d.pr.forEach((p, pi) => { if ((p.t || '').trim()) push(pi, p.t, P.files.filter(f => f.dom === d.id && f.prog === pi)); });
  push(-1, 'شواهد عامة — ' + d.t, P.files.filter(f => f.dom === d.id && !(f.prog >= 0 && d.pr[f.prog] && (d.pr[f.prog].t || '').trim())));
  return G0;
}
function portEvPages(d) {
  const out = [], W = 266, H = 146;
  portEvItems(d).forEach(g => { const sty = portEvStyle(d), per = sty === 'timeline' ? 4 : sty === 'polaroid' ? 6 : sty === 'mosaic' ? 5 : g.it.length <= 7 ? 7 : 6;
    for (let k = 0; k < g.it.length; k += per) { const part = g.it.slice(k, k + per);
      const pr = g.key >= 0 ? d.pr[g.key] : null, di = PO().doms.indexOf(d), bn = pr ? pfBen(pr) : 0;
      out.push(`<div class="pev" style="${pfv(d.c)}"><div class="pev-hw"><div class="pev-h"><b${g.key >= 0 ? ` data-pe="doms.${di}.pr.${g.key}.t"` : ''}>${esc(g.t)}</b>${k ? ' <small>(تابع)</small>' : ''}<span>${ICO(pfIcoK(g.t), 16, d.c, 2.2)} ${g.it.length === 1 ? 'شاهد واحد' : g.it.length === 2 ? 'شاهدان' : g.it.length + ' ' + pfW(g.it.length, 'شاهد')}</span></div>${pr && (pr.date || pr.tgt || bn || portImp(d, pr, 1)) ? `<div class="pev-m">${pr.date ? `<span>📅 ${esc(pr.date)}</span>` : ''}${pr.tgt ? `<span>🎯 ${esc(pr.tgt)}</span>` : ''}${bn ? `<span class="b">👥 <i style="font-style:normal" data-pe="doms.${di}.pr.${g.key}.ben">${bn.toLocaleString('en')}</i> ${pfBenW(bn, pr.benU)}</span>` : ''}${portImp(d, pr, 1) ? `<em>✨ ${portImpHtml(d, pr, 1)}</em>` : ''}</div>` : ''}</div>
        ${portEvBody(d, g, part, k, sty)}</div>`); } });
  return out;
}

/* ---------- ٤) الرؤية والرسالة والقيم: هرم ثلاثي ---------- */
function portVmPyr() {
  const P = PO(), V = P.values.filter(v => (v.t || '').trim()), C = [['#4c3d7a', '#7b62b8'], ['#2a86a3', '#5fcde4'], ['#0b5457', '#138078']];
  const tier = (i, y0, y1, xa, xb) => { const m = 110, [c1, c2] = C[i]; return `<path d="M${m - xa} ${y0} L${m} ${y0} L${m} ${y1} L${m - xb} ${y1} Z" fill="${c1}"/><path d="M${m} ${y0} L${m + xa} ${y0} L${m + xb} ${y1} L${m} ${y1} Z" fill="${c2}"/><path d="M${m - xb} ${y1} L${m + xb} ${y1} L${m + xb - 6} ${y1 + 10} L${m - xb + 6} ${y1 + 10} Z" fill="#9aa3ad"/><text x="${m}" y="${(y0 + y1) / 2 + 14}" text-anchor="middle" font-size="40" font-weight="800" fill="#fff">${i + 1}</text>`; };
  const svg = `<svg viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${tier(0, 6, 96, 0, 34)}${tier(1, 106, 196, 40, 78)}${tier(2, 206, 312, 84, 108)}</svg>`;
  const blk = (k, t, ic, body, i) => `<div class="pyr-r" style="--c1:${C[i][0]};--c2:${C[i][1]}"><div class="pyr-t">${ICO(ic, 22, C[i][1], 2)}<b>${t}</b></div><div class="pyr-x">${body}</div></div>`;
  return `<h2 class="ps-h">الرؤية والرسالة والقيم</h2><div class="pyr"><div class="pyr-s">${svg}</div><div class="pyr-c">
    ${blk('v', 'الرؤية', 'bulb', `<p data-pe="vision">${esc(P.vision)}</p>`, 0)}${blk('m', 'الرسالة', 'target', `<p data-pe="mission">${esc(P.mission)}</p>`, 1)}
    ${V.length ? blk('q', 'القيم', 'heart', `<ul class="pyr-v" style="columns:${V.length > 4 ? 2 : 1}">${V.map(v => `<li><i>${esc(v.i || '•')}</i><span data-pe="values.${P.values.indexOf(v)}.t">${esc(v.t)}</span></li>`).join('')}</ul>`, 2) : ''}</div></div>`;
}

/* ---------- ٥) عجلة الأهداف ---------- */
function portGoalsWheel() {
  const P = PO(), G2 = P.goals.filter(g => (g.t || '').trim() || (g.d || '').trim()), n = G2.length; if (!n) return '';
  const cx = 150, cy = 150, R1 = 62, R2 = 92, col = i => ['#5b2a86', '#7c3aed', '#0891b2', '#06b6d4', '#9333ea', '#0e7490', '#4f46e5', '#14b8a6'][i % 8];
  const pt = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)], A = i => -Math.PI / 2 + i * 2 * Math.PI / n;
  let seg = ''; G2.forEach((g, i) => { const a0 = A(i) - Math.PI / n + .03, a1 = A(i) + Math.PI / n - .03, [x1, y1] = pt(R2, a0), [x2, y2] = pt(R2, a1), [x3, y3] = pt(R1, a1), [x4, y4] = pt(R1, a0), lg = a1 - a0 > Math.PI ? 1 : 0, [ax, ay] = pt(R1 - 4, A(i)), [b1x, b1y] = pt(R1 + 8, A(i) - .12), [b2x, b2y] = pt(R1 + 8, A(i) + .12);
    seg += `<path d="M${x1} ${y1} A${R2} ${R2} 0 ${lg} 1 ${x2} ${y2} L${x3} ${y3} A${R1} ${R1} 0 ${lg} 0 ${x4} ${y4}Z" fill="${col(i)}"/><path d="M${ax} ${ay} L${b1x} ${b1y} L${b2x} ${b2y}Z" fill="#fff" opacity=".9"/>`; });
  const svg = `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><circle cx="${cx}" cy="${cy}" r="${R2 + 22}" fill="none" stroke="#99f6e4" stroke-width="2" opacity=".7"/>${seg}<circle cx="${cx}" cy="${cy}" r="${R1 - 8}" fill="#fff" stroke="#e2e8f0" stroke-width="2"/><text x="${cx}" y="${cy + 9}" text-anchor="middle" font-size="26" font-weight="800" fill="#94a3b8">الأهداف</text></svg>`;
  /* المواضع على قطع ناقص حول العجلة (بالـ٪ من مساحة المسرح) */
  const lab = G2.map((g, i) => { const a = A(i), x = 50 + 23 * Math.cos(a), y = 50 + (Math.abs(Math.cos(a)) < .15 ? 44 : 40) * Math.sin(a), right = Math.cos(a) > .15, left = Math.cos(a) < -.15, side = right ? 'r' : left ? 'l' : 'c';
    return `<div class="pgw-l ${side}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--c:${col(i)}"><span class="pgw-i">${ICO(pfIcoK(g.t + ' ' + g.d), 24, col(i), 2)}</span><div class="pgw-x"><b data-pe="goals.${P.goals.indexOf(g)}.t">${esc(g.t)}</b>${g.d ? `<small data-pe="goals.${P.goals.indexOf(g)}.d">${esc(g.d)}</small>` : ''}</div></div>`; }).join('');
  return `<h2 class="ps-h">أهداف ${esc(portSchoolShort())} لعام ${esc(P.year)}</h2><div class="pgw" style="--sc:${n > 6 ? .86 : 1}"><div class="pgw-w">${svg}</div>${lab}</div>`;
}

/* ---------- ٦) مدير الأقسام والتصميم (واجهة) ---------- */
const PF_SECS = [['toc', 'المحتويات'], ['team', 'فريق الإعداد'], ['intro', 'المقدمة'], ['vm', 'الرؤية والرسالة والقيم'], ['goals', 'الأهداف'], ['div', 'صفحات الفواصل'], ['admin', 'الفريق الإداري'], ['counts', 'أعداد الطلاب'], ['hist', 'مقارنة السنوات'], ['out', 'نواتج التعلم الوطنية'], ['impact', 'أثر البرامج'], ['story', 'قصة العام'], ['ba', 'قبل وبعد'], ['gmap', 'خريطة الأثر'], ['intel', 'الأثر وقوة الشواهد'], ['std', 'المعايير وشواهدها'], ['rep', 'التقرير الوصفي للمجالات'], ['istory', 'قصص الأثر'], ['tcmp', 'التحسّن المستمر عبر الفصول'], ['exec', 'ملخص المشرف'], ['doms', 'لوحة المحاور الشاملة'], ['dcov', 'غلاف لكل مجال'], ['dinfo', 'محاور وبرامج كل مجال'], ['dev', 'صفحات الشواهد العائمة'], ['gal', 'معرض الشواهد (فسيفساء)'], ['end', 'الختام']];
function portSecCard() {
  const P = PO(), St = portStyle(), sel = (k, o) => `<select class="in sm" data-pa="style" data-k="${k}">${o.map(([v, l]) => `<option value="${v}"${St[k] === v ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
  return `<div class="pf-secs">${PF_SECS.map(([k, l]) => `<label class="pf-sec${portSecOn(k) ? ' on' : ''}"><input type="checkbox" data-pa="secOn" data-k="${k}" ${portSecOn(k) ? 'checked' : ''}><i></i>${l}</label>`).join('')}</div>
    <div class="pf-g2"><label>تصميم الرؤية والرسالة والقيم ${sel('vm', [['pyr', '🔺 هرمي'], ['cards', '🗂️ بطاقات']])}</label><label>تصميم الأهداف ${sel('goals', [['wheel', '🎯 عجلة دائرية'], ['cards', '🗂️ بطاقات']])}</label></div>
    ${portOrderHtml()}
    <p class="hint">فعّل أو أخفِ أي قسم من الملف بلمسة — وكل مجال يُظهَر أو يُخفى من زرّه في «محاور التميز». المحتوى كله قابل للتعديل في بطاقته.</p>`;
}
function portDomExtra(d, di) {
  const X = portDX(d), have = new Set(d.pr.map(p => normName(p.t || ''))), sug = X.sug.filter(t => !have.has(normName(t)));
  return `<div class="pf-g2"><label>عبارة التذييل <small class="mut">(تظهر أسفل صفحة المجال)</small><input class="in" data-pk="doms.${di}.tag" value="${esc(X.tag)}" placeholder="مثال: قيمنا حياة"></label><label>وصف العدد <small class="mut">(بجوار الرقم الكبير)</small><input class="in" data-pk="doms.${di}.unit" value="${esc(X.unit)}"></label></div>
    <label>عرض البرامج في الملف <select class="in sm" data-pa="domLay" data-i="${di}"><option value="pills"${X.lay === 'pills' ? ' selected' : ''}>قائمة مرقّمة بأيقونات</option><option value="tiles"${X.lay === 'tiles' ? ' selected' : ''}>عدّادات (رقم كبير لكل برنامج)</option></select></label>
    <label>نمط صفحات الشواهد لهذا المجال <select class="in sm" data-pa="domEvs" data-i="${di}"><option value="">نمط الملف (${(PF_EVS.find(x => x[0] === (PO().evs || 'float')) || [])[1]})</option>${PF_EVS.map(([k, l]) => `<option value="${k}"${d.evs === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
    ${sug.length ? `<div class="pf-sug"><small>💡 برامج مقترحة لهذا المجال — المس لإضافتها:</small>${sug.map(t => `<button type="button" class="pf-sg" data-pa="sugAdd" data-i="${di}" data-t="${esc(t)}">＋ ${esc(t)}</button>`).join('')}<button type="button" class="pf-sg all" data-pa="sugAll" data-i="${di}">＋ أضف الكل (${sug.length})</button></div>` : ''}`;
}
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset) return; const P = PO();
  if (el.dataset.pa === 'secOn') { P.sec[el.dataset.k] = el.checked ? 1 : 0; save(); render(); }
  if (el.dataset.pa === 'style') { portStyle()[el.dataset.k] = el.value; save(); render(); }
  if (el.dataset.pa === 'domLay') { P.doms[+el.dataset.i].lay = el.value; save(); render(); } });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pa]'); if (!b || TAB !== 'port') return; const a = b.dataset.pa, P = PO();
  if (a === 'sugAdd') { const d = P.doms[+b.dataset.i], i = d.pr.findIndex(p => !(p.t || '').trim()); if (i >= 0) d.pr[i].t = b.dataset.t; else d.pr.push({ t: b.dataset.t, n: '', who: '' }); save(); render(); toast('أُضيف: ' + b.dataset.t); }
  if (a === 'sugAll') { const d = P.doms[+b.dataset.i], have = new Set(d.pr.map(p => normName(p.t || ''))), add = portDX(d).sug.filter(t => !have.has(normName(t))); add.forEach(t => { const i = d.pr.findIndex(p => !(p.t || '').trim()); if (i >= 0) d.pr[i].t = t; else d.pr.push({ t, n: '', who: '' }); }); save(); render(); toast(`أُضيف ${add.length} برنامجاً`); } });
