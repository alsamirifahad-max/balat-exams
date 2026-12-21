/* ===== 🎙️ محرّك المساعد في المنصة: يفهم الأمر بالعربية العامية أو الفصحى وينفّذه على بيانات المدرسة ===== */
(function () {
  const V = window.VXUI; if (!V) return;
  const N = V.N, ORD = V.ORD;
  const has = (q, re) => re.test(q);
  const tchs = () => { try { return [...new Set([...(typeof ttNames === 'function' ? ttNames() : []), ...tchAll()])]; } catch (e) { return S.teachers || []; } };
  const can = k => typeof roleAllows !== 'function' || roleAllows(k);
  const DAYN = ['الاحد', 'الاثنين', 'الثلاثاء', 'الاربعاء', 'الخميس'];
  /* التاريخ من الكلام: اليوم/بكرة/بعد بكرة/أمس/يوم الثلاثاء */
  function when(q) {
    const t = todayIso();
    const B = re => new RegExp('(^|\\s)(' + re + ')(\\s|$)').test(q);
    if (B('بعد بكره|بعد غد|بعد باكر')) return { iso: addDays(t, 2), l: 'بعد غد' };
    if (B('بكره|وبكره|غدا|وغدا|غدوه|باكر|الغد|بالغد')) return { iso: addDays(t, 1), l: 'غداً' };
    if (B('امس|وامس|البارحه|امبارح')) return { iso: addDays(t, -1), l: 'أمس' };
    /* «أحد» و«اثنين» وحدهما تعنيان «شخص» و«عدد» — اليوم يُشترط معه «ال» أو «يوم» */
    for (let i = 0; i < 5; i++) if (new RegExp('(^|\\s)' + (i < 2 ? '(يوم\\s+(ال)?|ال)' : '(يوم\\s+)?(ال)?') + DAYN[i].replace(/^ال/, '') + '(\\s|$)').test(q)) { let d = t; for (let k = 0; k < 7 && isoToDate(d).getUTCDay() !== i; k++) d = addDays(d, 1); return { iso: d, l: 'يوم ' + TT_DAYS[i] }; }
    return { iso: t, l: 'اليوم', def: 1 };
  }
  const perAsked = q => V.num(q, '(?:الحصه|حصه)') || V.num(q, '(?:في|بال|فى)') && /(^|\s)(في|فى)\s+(ال)?(اولي|ثانيه|ثالثه|رابعه|خامسه|سادسه|سابعه|ثامنه|\d)/.test(q) ? (V.num(q, '(?:الحصه|حصه)') || V.num(q.replace(/^.*?(?:في|فى)\s+/, ''))) : V.num(q, '(?:الحصه|حصه)');
  const tchFind = (q, ctx) => { const b = V.best(q, tchs()); if (b) { ctx.tch = b.v; return b.v; }
    /* اسم أول واحد يطابق معلماً وحيداً ← هو المقصود دون سؤال */
    { const W0 = V.words(q).filter(w => w.length > 2); for (const w of W0) { const L = tchs().filter(n => N(n).split(' ').some(x => x === w || x === 'ال' + w)); if (L.length === 1) { ctx.tch = L[0]; return L[0]; } } } if (/(ه|غيابه|جدوله|حصصه|عنده)(\s|$)/.test(q) && ctx.tch && !V.words(q).length) return ctx.tch; return null; };
  const listAr = (L, n = 8) => L.length > n ? L.slice(0, n).join('، ') + ` و${L.length - n} غيرهم` : L.join('، ');
  const plural = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : n <= 10 ? `${n} ${few}` : `${n} ${many}`;
  const blocks = iso => ((D().wait[iso] || {}).blocks || []);
  const goAct = (l, k) => ({ l, p: 1, close: 1, f: () => go(k) });
  function schedOf(n, iso) { const wd = wdOf(iso); if (wd < 0) return null; const L = []; for (let p = 1; p <= 8; p++) { const c = ttCell(n, wd, p); if (c) L.push({ p, c }); } return L; }
  function gradesIn(q) { const out = []; G.forEach(g => { const nm = N(GNAME[g] || ''); const ord = nm.split(' ').slice(1, 2)[0]; if (ord && (q.includes(' ' + ord) || q.includes(ord.replace(/^ال/, '')))) out.push(g); }); return out; }

  /* ===================== 🖨 الإخراج: اطبع / عاين / PDF / Word / Excel / واتساب لأي نموذج أو تقرير أو حقيبة ===================== */
  const OP = [['word', /(^|\s)(وورد|ورد|word)(\s|$)/i], ['xls', /اكسل|اكسيل|excel/i], ['wa', /واتساب|واتس|(^|\s)ارسل(\s|$)/], ['pdf', /pdf|بي دي اف|بيدي اف/i], ['print', /(^|\s)(اطبع|اطبعه|اطبعها|اطبعلي|اطبعو|طباعه|طبع|اطبعي)(\s|$)/], ['pdf', /(^|\s)(نزل|نزلي|نزله|حمل|حملي|تنزيل|تحميل|صدر)(\s|$)/], ['pv', /(^|\s)(عاين|معاينه|اعرض|اعرضه|وريني|ورني|استعرض|شوفني)(\s|$)/]];
  const OPW = /^(اطبع|اطبعه|اطبعها|اطبعلي|اطبعو|طباعه|طبع|اطبعي|pdf|بي|دي|اف|نزل|نزلي|نزله|حمل|حملي|تنزيل|تحميل|صدر|وورد|ورد|word|اكسل|اكسيل|excel|واتساب|واتس|ارسل|عاين|معاينه|اعرض|اعرضه|وريني|ورني|استعرض|شوفني|ملف|لي|لنا|الي|علي|ب|من|في|ابي|ابغي|اريد|بصيغه|صيغه|نسخه|اليوم|بكره|غدا|امس|بعد|الحين|الان|حق|تبع|حقت|ل|لل|و|الفتره|الحصه|حصه|فتره|الاولي|الثانيه|الثالثه|الرابعه|الخامسه|السادسه|السابعه|للصف|الصف|صف|الاول|الثاني|الثالث|ثانوي|متوسط|ابتدايي)$/;
  const FSYN = { schedule: 'جدول الاختبارات جدول الامتحانات الجدول العام', comSchedule: 'جدول اللجنه جدول اللجان باب اللجنه', qFile: 'توزيع الاسيله نماذج الاجابه', comCounts: 'اعداد اللجان', comPlaces: 'مقرات اللجان اماكن اللجان', sticker: 'كروكي ملصق الباب ملصقات اللجان', callSheet: 'المناداه كشف المناداه التسليم', deliver: 'لوحات التسليم', daily: 'كشف الملاحظين استلام الاوراق', obsNames: 'توقيع الملاحظين اسماء الملاحظين', obsTable: 'استلام اوراق الاجابات', gradeStmt: 'توزيع الدرجات', openEnv: 'فتح المظروف محضر فتح', agree: 'اتفاقيه التصحيح', qEnv: 'ظرف الاسيله ظروف الاسيله', aEnv: 'ظرف الاجابات ظروف الاجابه', specialRoll: 'القوايم الخاصه', special: 'الانتساب العوق البصري', taSheet: 'الاسناد كشف الاسناد', taLoad: 'النصاب نصاب المعلمين', stList: 'واضعو الاسيله معلمو المواد', exList: 'خارج اللجان المستبعدين', viCom: 'لجنه العوق البصري المكفوفين', statRep: 'احصاييه الطلاب اعداد الطلاب', statTrk: 'المسارات احصاييه المسار', tList: 'كشف المعلمين توقيع المعلمين', receipt: 'استلام الاسيله', assign: 'تكليف وضع الاسيله التكليفات', complete: 'انهاء المقرر', correct: 'التصحيح توزيع التصحيح', obsInstr: 'تعليمات الملاحظين', absence: 'محضر غياب طالب', violation: 'مخالفه', cheat: 'غش', dailyAbs: 'الغياب اليومي', late15: 'تعهد تاخر', lateMore: 'محضر تاخر', lateList: 'المتاخرين', absBySub: 'الغايبين حسب المواد', errQ: 'خطا في الاسيله', errA: 'خطا في الاجابه النموذجيه', qData: 'بيانات ورقه الاسيله', qOrig: 'اصل الاسيله', gradeEst: 'تقدير الدرجات', stuGuide: 'ارشادات الطلاب تعليمات الطلاب' };
  function targets() {
    const L = FORMS.map(f => ({ k: 'f', id: f.id, t: f.t, s: FSYN[f.id] || '', f }));
    L.push({ k: 'd', id: 'wait', t: 'استمارة حصص الانتظار', s: 'الانتظار الاحتياط حصص الانتظار' }, { k: 'd', id: 'duty', t: 'تقرير الإشراف والمناوبة اليومي', s: 'المناوبه الاشراف تقرير المناوبه' }, { k: 'd', id: 'tt', t: 'الجدول المدرسي', s: 'جدول الحصص الجدول المدرسي' }, { k: 'd', id: 'stats', t: 'تقرير عدالة توزيع الانتظار', s: 'عداله الانتظار احصاييه الانتظار' });
    L.push({ k: 'b', id: 'day', t: 'حقيبة أوراق يوم الاختبار', s: 'اوراق اليوم حقيبه اليوم اوراق الاختبار ملف اليوم' }, { k: 'b', id: 'alldays', t: 'ملف أوراق كل أيام الاختبارات', s: 'كل الايام جميع الايام' }, { k: 'b', id: 'full', t: 'الملف الشامل لأعمال الاختبارات', s: 'الملف الشامل كل النماذج جميع النماذج' });
    try { STAGES.forEach(st => L.push({ k: 'b', id: 'stage', arg: st.k, t: 'ملف ' + st.t, s: N(st.t) })); } catch (e) { }
    L.push({ k: 's', id: 'stu', t: 'كشف أسماء الطلاب', s: 'قايمه الطلاب اسماء الطلاب كشف الطلاب' });
    if (typeof portOut === 'function') L.push({ k: 'p', id: 'port', t: 'ملف الإنجاز', s: 'ملف الانجاز الانجاز' });
    return L;
  }
  function pickTarget(q) {
    const L = targets(), qn = ' ' + q + ' ';
    const ex = L.filter(x => qn.includes(' ' + N(x.t) + ' ')).sort((a, b) => b.t.length - a.t.length)[0]; if (ex) return { x: ex, sure: 1 };
    const PHR = [['ملف الانجاز', 'p:port'], ['حقيبه اليوم', 'b:day'], ['شنطه اليوم', 'b:day'], ['اوراق اليوم', 'b:day'], ['كشف الطلاب', 's:stu'], ['اسماء الطلاب', 's:stu'], ['الانجاز', 'p:port'], ['اصل الاسيله', 'f:qOrig'], ['ظرف الاسيله', 'f:qEnv'], ['ظروف الاسيله', 'f:qEnv'], ['ظرف اسيله', 'f:qEnv'], ['ظرف الاجابات', 'f:aEnv'], ['ظروف الاجابات', 'f:aEnv'], ['ظرف اوراق الاجابه', 'f:aEnv'], ['ظرف الاجابه', 'f:aEnv'], ['اوراق اليوم', 'b:day'], ['حقيبه اليوم', 'b:day'], ['اوراق يوم', 'b:day'], ['حقيبه', 'b:day'], ['اوراق الاختبار', 'b:day'], ['كل الايام', 'b:alldays'], ['الملف الشامل', 'b:full'], ['كل النماذج', 'b:full'], ['جميع النماذج', 'b:full'],
      ['الانتظار', 'd:wait'], ['الاحتياط', 'd:wait'], ['عداله', 'd:stats'], ['المناوبه', 'd:duty'], ['الاشراف اليومي', 'd:duty'], ['جدول الحصص', 'd:tt'], ['الجدول المدرسي', 'd:tt'],
      ['جدول الاختبارات', 'f:schedule'], ['جدول الامتحانات', 'f:schedule'], ['جدول اللجنه', 'f:comSchedule'], ['جدول اللجان', 'f:comSchedule'], ['المناداه', 'f:callSheet'], ['كروكي', 'f:sticker'], ['ملصق', 'f:sticker'], ['كشف الطلاب', 's:stu'], ['اسماء الطلاب', 's:stu'], ['قايمه الطلاب', 's:stu']];
    for (const [ph, id] of PHR) if (qn.includes(' ' + ph + ' ') || qn.includes(' ل' + ph + ' ')) { const [k, i] = id.split(':'), y = L.find(z => z.k === k && z.id === i); if (y && !(k === 'd' && /عداله|احصاييه/.test(q) && i === 'wait')) return { x: y, sure: 1 }; }
    const W0 = q.split(' ').filter(w => w.length > 1 && !OPW.test(w)).map(w => w.replace(/^(لل|ل)(?=ال)/, '').replace(/^لل/, 'ال')); if (!W0.length) return null;
    let best = null, bs = 0, second = 0;
    L.forEach(x => { const r = V.best(W0, [x.t + ' ' + x.s], 2); const s = r ? r.s + (N(x.t).split(' ').length <= W0.length + 2 ? .3 : 0) : 0; if (s > bs) { second = bs; bs = s; best = x; } else if (s > second) second = s; });
    if (!best) return null; const alts = L.map(x => ({ x, r: V.best(W0, [x.t + ' ' + x.s], 2) })).filter(o => o.r && o.x !== best && o.r.s >= bs - .6).slice(0, 3).map(o => o.x);
    return { x: best, sure: bs - second >= 1 || W0.length >= 2 && bs >= W0.length * 2.5, alts };
  }
  const OPL = { print: 'للطباعة', pv: 'للمعاينة', pdf: 'كملف PDF', word: 'كملف Word', xls: 'كملف Excel', wa: 'للإرسال بواتساب' };
  function hit(act, ds) { const b = document.createElement('button'); b.type = 'button'; b.hidden = true; b.dataset.act = act; Object.entries(ds || {}).forEach(([k, v]) => { b.dataset[k] = typeof v === 'object' ? JSON.stringify(v) : v; }); document.body.appendChild(b); b.click(); setTimeout(() => b.remove(), 50); }
  /* بعد فتح المعاينة: الطباعة مباشرة (وعلى الآيفون يُبرز زر الطباعة لأن النظام يشترط لمسة منك) */
  function thenPrint() { let n = 0; const tick = () => { const m = document.getElementById('pvModal'), btn = m && m.querySelector('[data-act="pvPrint"]'); if (m && PV && getComputedStyle(m).display !== 'none' && btn) { if (printViaPdf()) { btn.classList.add('vx-pulse'); toast('🖨 اضغط «طباعة» — يتطلب الآيفون لمسة منك للطباعة'); } else btn.click(); return; } if (++n < 40) setTimeout(tick, 150); }; setTimeout(tick, 250); }
  /* 📍 سياق الصفحة المفتوحة: ما «اطبع / نزّل / عاين» بلا تحديد يعني نموذجها، والأمثلة والمقترحات تتغير معها */
  const PCTX = {
    files: { def: 's:stu', ex: ['كم عدد طلاب الصف الأول؟', 'كم عدد الطلاب؟', 'اطبع كشف أسماء الطلاب', 'افتح الإسناد'] },
    assign: { ex: ['جدول المعلم …', 'من المتفرغون في الحصة الرابعة؟', 'افتح خطة الاختبارات'] },
    plan: { ex: ['افتح اللجان وتوزيع الطلاب', 'اطبع جدول الاختبارات', 'كم باقي على الاختبارات؟'] },
    committees: { def: 'f:comSchedule', ex: ['وزّع الطلاب', 'أين لجنة الطالب …', 'اطبع جدول اللجان', 'نزّل كشف المناداة PDF'] },
    schedule: { def: 'f:schedule', ex: ['اطبع جدول الاختبارات', 'متى اختبار الرياضيات؟', 'ما اختبارات بكرة؟', 'كم باقي على الاختبارات؟'] },
    staff: { ex: ['وزّع الملاحظين', 'من ملاحظ لجنة 5؟', 'اطبع جدول الاختبارات'] },
    forms: { ex: ['اطبع جدول الاختبارات', 'نزّل كشف المناداة PDF', 'اطبع جدول اللجان', 'اطبع أوراق اليوم'] },
    daily: { def: 'd:wait', ex: ['سجّل غياب المعلم …', 'من الاحتياط الآن؟', 'من المناوب اليوم؟', 'من الغائبون اليوم؟', 'اطبع استمارة الانتظار', 'أرسل الانتظار واتساب'] },
    today: { def: 'b:day', ex: ['اطبع أوراق اليوم', 'ما اختبارات اليوم؟', 'من الغائبون اليوم؟', 'من ملاحظ لجنة 5؟'] },
    port: { def: 'p:port', ex: ['سجّل شاهد …', 'اعرض الشواهد', 'راجع توزيع الشواهد', 'احذف آخر شاهد', 'كم جاهزية الملف؟', 'حلل نتائج القدرات', 'اعرض ملف الإنجاز', 'اطبع ملف الإنجاز', 'سلة المحذوفات'] },
    home: { ex: ['من الغائبون اليوم؟', 'من الاحتياط الآن؟', 'ما اختبارات اليوم؟', 'كم جاهزية ملف الإنجاز؟', 'اطبع أوراق اليوم'] }
  };
  const curTab = () => { try { return TAB; } catch (e) { return ''; } };
  function pageDef() { const c = PCTX[curTab()]; if (!c || !c.def) return null; const [k, i] = c.def.split(':'), y = targets().find(z => z.k === k && z.id === i); return y ? { x: y, sure: 1 } : null; }
  function output(op, q, raw, ctx, wn) {
    let p = pickTarget(q); if (!p && !(typeof PV !== 'undefined' && PV && document.getElementById('pvModal') && getComputedStyle(document.getElementById('pvModal')).display !== 'none')) p = pageDef();
    if (!p) { if (op === 'print' || op === 'pdf' || op === 'word') { if (typeof PV !== 'undefined' && PV && document.getElementById('pvModal') && getComputedStyle(document.getElementById('pvModal')).display !== 'none') return { t: 'جارٍ إخراج المعاينة المفتوحة.', ok: 1, go: () => hit({ print: 'pvPrint', pdf: 'pvPdf', word: 'pvWord' }[op]) };
        return { t: 'ماذا تريد أن أطبع؟', ask: 1, acts: ['جدول الاختبارات العام', 'كشف المناداة وتسليم أوراق الإجابة', 'أوراق اليوم', 'استمارة حصص الانتظار'].map(x => ({ l: x, cmd: ({ print: 'اطبع ', pdf: 'نزل pdf ', word: 'وورد ' }[op] || 'اطبع ') + x })) }; } return null; }
    { const pd = pageDef(); if (pd && p && p.x !== pd.x) { const W0 = q.split(' ').filter(w => w.length > 2 && !OPW.test(w)); const gen = W0.every(w => /^(الملف|ملف|الجدول|جدول|الاستماره|استماره|الكشف|كشف|التقرير|تقرير|هذا|هذه|الصفحه|كامل|كله|الاوراق|اوراق|الورق)$/.test(w)); if (!p.sure && [p.x, ...(p.alts || [])].includes(pd.x) || gen) p = pd; } }
    const x = p.x, explicit = !wn.def || /(^|\s)اليوم(\s|$)/.test(q), iso = wn.iso, dl = wn.def ? 'اليوم' : wn.l, gs = gradesIn(q), per = V.num(q, '(?:الفتره|فتره|الحصه)');
    if (!p.sure && p.alts && p.alts.length) return { t: `أي نموذج تقصد ${OPL[op]}؟`, ask: 1, acts: [x, ...p.alts].slice(0, 4).map(y => ({ l: y.t, cmd: raw.replace(/\s+.*/, '') + ' ' + y.t + (wn.def ? '' : ' ' + wn.l) })) };
    const title = x.t + (gs.length && x.k === 'f' && (x.f.opts || []).includes('grade') ? ' — ' + gs.map(g => GNAME[g]).join(' و') : '');
    const after = op === 'print' ? thenPrint : () => { };
    if (x.k === 'd') {
      if (op === 'xls' && x.id !== 'stats' && x.id !== 'wait') op = 'pv';
      const act = { print: 'dPrint', pv: 'dPrint', pdf: 'dPdf', word: 'dWord', xls: 'dXls', wa: 'waOpen' }[op];
      if (op === 'wa' && !['wait', 'duty'].includes(x.id)) return { t: 'الإرسال بواتساب متاح لاستمارة الانتظار وتقرير المناوبة.' };
      return { t: `«${x.t}» ${dl} ${OPL[op]}.`, ok: 1, go: () => { DAILY_DATE = iso; hit(act, { v: x.id }); after(); } };
    }
    if (x.k === 'b') {
      let arg = x.arg; if (x.id === 'day') { const di = (S.days || []).findIndex(d => d.g === iso); if (di < 0) { const nx = (S.days || []).findIndex(d => d.g >= iso); if (!explicit && nx >= 0) arg = nx; else return { t: `لا يوجد اختبار ${dl}.` }; } else arg = di; }
      const bop = op === 'print' ? 'pv' : op === 'xls' || op === 'wa' ? 'pv' : op;
      const nm = x.id === 'day' ? `أوراق يوم ${dayName(S.days[arg])} ${dateShort(S.days[arg])}` : x.t;
      return { t: `«${nm}» ${OPL[op]}.`, ok: 1, go: () => { runBag(bop, x.id, arg); after(); } };
    }
    if (x.k === 'p') return { t: `«${x.t}» ${OPL[op]}.`, ok: 1, go: () => { go('port'); setTimeout(async () => { await portOut(op === 'print' ? 'pv' : op === 'wa' ? 'pv' : op); after(); }, 300); } };
    if (x.k === 's') { const act = { print: 'stuPrint', pv: 'stuPrint', pdf: 'stuPdf', word: 'stuWord', xls: 'stuExcel' }[op] || 'stuPrint'; return { t: `«${x.t}» ${OPL[op]}.`, ok: 1, go: () => { go('files'); setTimeout(() => hit(act), 300); } }; }
    /* نموذج من المطبوعات */
    const f = x.f, opts = f.opts || [], o = {}; if (gs.length && opts.includes('grade')) o.g = gs;
    const sesOK = opts.includes('ses') || opts.includes('day');
    if (sesOK && (explicit || per)) { const di = (S.days || []).findIndex(d => d.g === iso); if (di < 0) return { t: `لا يوجد اختبار ${dl} — قل «${raw.split(' ')[0]} ${x.t}» لكل الأيام.` }; const d = S.days[di];
      if (per && d.p[per - 1]) o.ses = di + '_' + (per - 1); else if (d.p.length === 1 || opts.includes('day')) o.ses = di + '_0';
      else { /* يوم بعدة فترات: كل الفترات معاً */ return { t: `«${x.t}» ${dl} (${d.p.length} فترات) ${OPL[op]}.`, ok: 1, go: () => { const g = d.p.flatMap((pp, pi) => groupsOf(f.id, Object.assign({}, o, { ses: di + '_' + pi }))); const nm = fname(f.t + ' - ' + dayName(d)); if (op === 'pdf') return downloadPdf(g, nm); if (op === 'word') return wordDoc(g, nm); openPreview(g, nm); after(); } }; } }
    if (f.needs === 'dist' && !S.distributed) return { t: `«${f.t}» يحتاج توزيع الطلاب على اللجان أولاً.`, acts: [{ l: 'وزّع الطلاب الآن', cmd: 'وزع الطلاب على اللجان' }] };
    if (op === 'wa') op = 'pv';
    const act = { print: 'qopen', pv: 'qopen', pdf: 'qpdf', word: 'qword', xls: 'qxls' }[op];
    return { t: `«${title}»${o.ses ? ' ' + dl + (per ? ' — الفترة ' + ORD[per] : '') : ''} ${OPL[op]}.`, ok: 1, go: () => { hit(act, Object.assign({ form: f.id }, Object.keys(o).length ? { o } : {})); after(); } };
  }
  /* ===================== ⚙️ أعمال الاختبارات بأمر واحد (مع تراجع) ===================== */
  function snapUndo(l) { const snap = JSON.stringify({ students: S.students, obs: S.obs, com: S.com, distributed: S.distributed }); return { l, f: () => { Object.assign(S, JSON.parse(snap)); save(true); render(); } }; }
  function examOps(q) {
    if (has(q, /(وزع|توزيع|وزعلي|رتب).*(الطلاب|طلاب|ارقام الجلوس|الجلوس)/) && !has(q, /اطبع|عاين|pdf/)) { if (!S.com || !S.com.length) return { t: 'أضف اللجان أولاً.' };
      return { t: S.distributed ? 'الطلاب موزّعون مسبقاً — إعادة التوزيع تغيّر أرقام الجلوس. أتابع؟' : 'سيُوزَّع الطلاب على اللجان وتُعطى أرقام الجلوس.', ask: 1, acts: [{ l: S.distributed ? '✓ نعم، أعد التوزيع' : '✓ وزّع الآن', p: 1, f: () => { const u = snapUndo('توزيع الطلاب'); const r = distributeStudents(); if (!r.ok) return { t: r.msg }; VXUI.x.und.push(u); save(true); render(); return { t: '✓ وُزّع الطلاب على اللجان وأُعطيت أرقام الجلوس. قل «تراجع» للإلغاء.', ok: 1 }; } }] }; }
    if (has(q, /(وزع|توزيع|عبي|رتب).*(الاعداد|اعداد اللجان)/)) { const u = snapUndo('توزيع الأعداد'); autoCounts(); save(true); render(); return { t: '✓ وُزّعت الأعداد على اللجان حسب السعة.', ok: 1, und: u }; }
    if (has(q, /(وزع|توزيع|عبي|رتب|وزعلي).*(الملاحظين|الملاحظه|المراقبين)/)) { return { t: 'سيُوزَّع الملاحظون على جميع الفترات (يُستبدل التوزيع الحالي).', ask: 1, acts: [{ l: '✓ وزّع الملاحظين', p: 1, f: () => { const u = snapUndo('توزيع الملاحظين'); if (!autoObservers()) return { t: 'أضف أسماء المعلمين أولاً.' }; VXUI.x.und.push(u); save(true); render(); return { t: '✓ وُزّع الملاحظون على جميع الفترات. قل «تراجع» للإلغاء.', ok: 1 }; } }] }; }
    if (has(q, /(^|\s)(زامن|مزامنه|احفظ في السحابه|ارفع البيانات)(\s|$)/)) return { t: 'جارٍ المزامنة…', ok: 1, go: () => hit('syncNow') };
    if (has(q, /نسخه احتياطيه|نسخ احتياطي|باك اب|backup/) && !has(q, /افتح|صفحه/)) return { t: 'نسخة احتياطية من بيانات الاختبارات جاهزة للتنزيل.', ok: 1, acts: [{ l: '⬇️ نزّل النسخة', p: 1, close: 1, f: () => hit('exportJson') }] };
    return null;
  }
  function run(q, raw, ctx) {
    const wn = when(q), iso = wn.iso, wd = typeof wdOf === 'function' ? wdOf(iso) : -1, dl = wn.def ? 'اليوم' : wn.l;
    { const r0 = examOps(q); if (r0) return r0; }
    /* 🏆 ملف الإنجاز: التقاط الشاهد، التحليل، الجاهزية، التقرير الأسبوعي، العرض التقديمي */
    if (typeof portCapture === 'function') {
      const mc = /(?:^|\s)(?:سجل|سجلي|اسجل|نسجل|صور|صوري|اصور|وثق|اوثق|نوثق|وثقي|اضف|ضيف|اضيف|حط|احط|نحط|ارفع|نرفع|ارفعي|نزل)\s+(?:لي\s+)?(?:شاهد|شواهد|صوره شاهد)\s*(.*)$/.exec(q);
      if (mc) { const desc = (raw.replace(/^.*?(?:شاهد|شواهد)\s*/, '').trim() || mc[1] || '').replace(/[.،؟]+$/, '').replace(/^(عن|حق|ل)\s+/, '').replace(/^لل(?=\S)/, 'ال'); if (!desc) return { t: 'ما الشاهد؟ قل مثلاً: «سجّل شاهد زيارة صفية لمعلم الكيمياء».', ask: 1 };
        return { t: `جاهز لتوثيق «${desc}» — التقط الصورة أو اختر الملف، وسيُوضع في مجاله وبرنامجه تلقائياً.`, ok: 1, acts: [{ l: '📷 التقط أو اختر الملف', p: 1, close: 1, f: () => portCapture(desc) }] }; }
      if (/(حلل|تحليل|قراءه)\s*(نتايج|نواتج|اداء|ادا|القدرات|التحصيلي|قدرات|تحصيلي)|^(نتايج|نواتج)\s*(القدرات|التحصيلي)|لماذا\s*تراجع|ليش\s*تراجع|تراجعنا|وضعنا في (القدرات|التحصيلي)|ترتيب المدرسه|نتايج (القدرات|التحصيلي)/.test(q)) { const A = portAdvice();
        if (!A.T && !A.Q) return { t: 'لا توجد بيانات قدرات وتحصيلي بعد — استورد ملف المدرسة من بوابة «ترتيب» في ملف الإنجاز.', acts: [goAct('ملف الإنجاز', 'port')] };
        return { t: [A.T ? `التحصيلي ${A.T.last}${A.T.d1 != null ? ` (${A.T.d1 >= 0 ? '+' : ''}${A.T.d1})` : ''}` : '', A.Q ? `القدرات ${A.Q.last}${A.Q.d1 != null ? ` (${A.Q.d1 >= 0 ? '+' : ''}${A.Q.d1})` : ''}` : ''].filter(Boolean).join(' · ') + (A.con.length ? '\n⚠️ ' + A.con.slice(0, 3).join('\n⚠️ ') : '') + (A.str.length ? '\n✅ ' + A.str.slice(0, 2).join('\n✅ ') : '') + (A.rec.length ? '\n🧭 أوصي: ' + A.rec.slice(0, 3).join('، ') : ''), ok: 1, acts: [goAct('ملف الإنجاز', 'port')] }; }
      if (/جاهزيه|الملف جاهز|جاهز الملف|جاهز للزياره|نسبه الانجاز|نسبه الجاهزيه|وش ناقص|ايش ناقص|ما ناقص|النواقص/.test(q)) { const R = portReady(); return { t: `جاهزية ملف الإنجاز ${R.pct}%` + (R.gaps.length ? '\nأهم ما ينقص:\n• ' + R.gaps.slice(0, 4).map(g => g.t).join('\n• ') : ' — جاهز للزيارة 👏'), ok: 1, acts: [goAct('ملف الإنجاز', 'port')] }; }
      if (/التقرير الاسبوعي|تقرير الاسبوع|ملخص الاسبوع/.test(q)) { const w = portWeekly(); return { t: w.txt.replace(/\*/g, ''), ok: 1, acts: [{ l: '🖨 معاينة وطباعة', p: 1, close: 1, f: () => openPreview(w.groups, fname('التقرير الأسبوعي')) }, { l: '🟢 أرسل واتساب', close: 1, f: () => window.open('https://wa.me/?text=' + encodeURIComponent(w.txt), '_blank') }] }; }
      if (/(احذف|امسح|الغ)\s*(اخر|آخر)\s*(شاهد|ملف|صوره)/.test(q)) { const L = PO().files.slice().sort((a, b) => (b.ts || 0) - (a.ts || 0)), f = L[0]; if (!f) return { t: 'لا توجد شواهد بعد.' };
        return { t: `آخر شاهد: «${f.name.replace(/\.[^.]+$/, '')}» في ${pfPlaceLbl(f)}. أنقله إلى السلة؟ (يُسترجع خلال ٣٠ يوماً)`, ask: 1, acts: [{ l: '🗑 نعم، احذفه', p: 1, close: 1, f: () => pfTrash([f.id]) }, { l: '🖼️ اعرض الشواهد', close: 1, f: () => { go('port'); setTimeout(() => pfGalOpen(f.dom), 350); } }] }; }
      if (/(احذف|امسح|اعرض|افتح|ادار)\S*\s*(معرض\s*|صفحه\s*|قايمه\s*)?(الشواهد|شواهد)|معرض الشواهد|(رجع|ارجع|استرجع|استعد|استعاده)\S*\s.*(محذوف|المحذوف|السله)|سله المحذوفات|المحذوفات|(^|\s)السله(\s|$)|^(احذف|امسح|شيل)\s+(شاهد|ملف|صوره)$/.test(q)) { const tr = /سله|محذوف/.test(q) && !/معرض/.test(q); return { t: tr ? 'أفتح سلة المحذوفات — تسترجع منها أي شاهد بلمسة.' : 'أفتح معرض الشواهد — المس الشاهد لتحديده ثم احذف أو انقل.', ok: 1, go: () => { go('port'); setTimeout(() => pfGalOpen('all', 'all', tr), 350); } }; }
      if (/راجع\S*\s*(توزيع\s*)?(الشواهد|الملفات)|اعتمد\S*\s*(توزيع|الشواهد)/.test(q)) { const n = PO().files.filter(f => f.auto).length; return n ? { t: `أفتح مراجعة توزيع ${n} من الشواهد.`, ok: 1, go: () => { go('port'); setTimeout(() => pfRevOpen(), 300); } } : { t: 'كل الشواهد معتمدة في أماكنها ✓', ok: 1 }; }
      if (/عرض\s*(ال)?تقديمي|العرض التقديمي|وضع العرض|اعرض ملف الانجاز|اعرض الملف|شغل العرض|ابدا العرض/.test(q)) return { t: 'أبدأ العرض التقديمي لملف الإنجاز — استخدم الأسهم أو اسحب للتنقل.', ok: 1, go: () => { go('port'); setTimeout(portShow, 350); } };
    }
    /* 📋 ملخص اليوم */
    if (has(q, /(^|\s)(الوضع|ملخص اليوم|ملخص|اخبار اليوم|تقرير اليوم|وضعنا اليوم|ما عندنا|ما الجديد|ما الاخبار)(\s|$)/) && !has(q, /(القدرات|التحصيلي|الملف|الانجاز)/)) {
      const ab = blocks(iso).map(b => b.abs), d = (S.days || []).find(x => x.g === iso), u = wd >= 0 ? U(iso) : null, du = u ? (u.duty || []).map(r => r.n).filter(Boolean) : [], gaps = ab.length ? blocks(iso).reduce((a, b) => a + Object.values(b.rows || {}).filter(r => !r.t).length, 0) : 0;
      return { t: [`ملخص ${dl}:`, ab.length ? `• الغياب (${ab.length}): ${listAr(ab, 6)}` : '• لا غياب مسجل', ab.length ? `• حصص انتظار بلا منتظر: ${gaps}` : '', d ? `• اختبارات: ${d.p.length} فترة` : '• لا اختبارات', du.length ? `• المناوبون: ${listAr(du, 4)}` : ''].filter(Boolean).join('\n'), ok: 1, acts: [goAct('صفحة الانتظار', 'daily')] }; }
    /* سؤال عن الغياب (لا تسجيل) */
    if (has(q, /^(اعرض|ما|من|كم)\s+(ال)?(غياب|الغايبين|غايبين|الغايبون|المتغيبين)(\s|$)|(^|\s)(الي|اللي|الذين)\s+(غايبين|غايبون|متغيبين)|^(الغياب|غياب)$/) && !has(q, /^(سجل|اضف|حط)/)) {
      const L = blocks(iso).map(b => b.abs + (b.part ? ` (جزئي: ${b.part.a}–${b.part.b})` : ''));
      return { t: L.length ? `الغائبون ${dl} (${L.length}): ${listAr(L, 12)}.` : `لا يوجد غائبون مسجلون ${dl}.`, ok: 1, acts: [goAct('صفحة الانتظار', 'daily')] }; }
    { const op = (OP.find(([, re]) => re.test(q)) || [])[0]; if (op && !(op === 'pv' && !pickTarget(q))) { const r1 = output(op, q, raw, ctx, wn); if (r1) return r1; } }
    /* اسم نموذج بلا فعل («كشف المناداة»، «حقيبة اليوم») ← معاينته مباشرة */
    if (q.split(' ').length <= 6 && /(^|\s)(كشف|كشوف|جدول|محضر|محاضر|استماره|حقيبه|اوراق|نموذج|نماذج|تقرير|قايمه|ملف|ظرف|ظروف|اقرار|بيان|قرار|قرارات)(\s|$)/.test(q) && !has(q, /^(افتح|اذهب|روح|ودني|خذني)/) && !has(q, /(كم|عدد|متي|من |مين|اين|وين)/) && !PAGES.some(p => q === N(p.t)) && !(has(q, /جدول|حصص/) && tchFind(q, {}))) { const pt = pickTarget(q); if (pt) { const r1 = output('pv', q, raw, ctx, wn); if (r1) return r1; } }

    /* ===== التنقل ===== */
    const SYN = { 'الانتظار': 'daily', 'الاحتياط': 'daily', 'المناوبه': 'daily', 'الحصص': 'daily', 'جدول الحصص': 'daily', 'الطلاب': 'files', 'الملفات': 'files', 'نور': 'files', 'الملاحظين': 'staff', 'الملاحظه': 'staff', 'الاعدادات': 'settings', 'الرييسيه': 'home', 'اللوحه': 'home', 'البدايه': 'home', 'المطبوعات': 'forms', 'النماذج': 'forms', 'يوم الاختبار': 'today', 'جدول الاختبارات': 'schedule', 'اللجان': 'committees', 'النسخ الاحتياطي': 'backup', 'النسخه الاحتياطيه': 'backup', 'النشاط': 'act', 'الاسناد': 'ta', 'ملف الانجاز': 'port', 'الانجاز': 'port' };
    { const m = /^(اين|وين)\s+(صفحه\s+)?(.+)$/.exec(q); if (m) { const p0 = V.best(m[3], PAGES.filter(x => TABS.some(y => y[0] === x.k)).map(x => x.t), 2); if (p0 && N(p0.v).split(' ').some(w => m[3].split(' ').includes(w))) { const k = PAGES.find(x => x.t === p0.v).k; return { t: `فتحت «${p0.v}».`, ok: 1, go: () => go(k) }; } } }
    if (has(q, /^(افتح|اذهب|روح|انتقل|ودني|خذني|اعرض|وريني|صفحه|قسم)/) || PAGES.some(p => q === N(p.t))) {
      const t = q.replace(/^(افتح|اذهب الي|اذهب|روح الي|روح|انتقل الي|انتقل|ودني الي|ودني|خذني الي|خذني|اعرض|وريني)\s*(صفحه|قسم)?\s*/, '').replace(/^لل/, 'ال').replace(/^ل(?=ا)/, '');
      if (/خطه التحسين|الخطه|استماره المدرسه|استماره 2/.test(t)) return { t: 'أفتح استمارة خطة التحسين.', ok: 1, go: () => { location.href = '/plan/'; } };
      let k = Object.entries(SYN).find(([w]) => t.includes(w)); k = k ? k[1] : null;
      if (!k || !TABS.some(x => x[0] === k)) { const p = V.best(t, PAGES.filter(x => TABS.some(y => y[0] === x.k)).map(x => x.t), 2); k = p && PAGES.find(x => x.t === p.v).k; }
      if (k && TABS.some(x => x[0] === k)) return { t: `فتحت «${(PAGES.find(x => x.k === k) || {}).t || k}».`, ok: 1, go: () => go(k) };
      const f = V.best(t, FORMS.map(x => x.t), 2); if (f) return run(N('عاين ' + f.v), raw, ctx);
    }
    /* ===== إلغاء غياب ===== */
    if (has(q, /(^|\s)(الغ|الغي|الغاء|شيل|احذف|امسح)\s.*(غياب|غايب)|(^|\s)(حضر|وصل|جاء|جا|داوم)(\s|$)/) && !has(q, /^من |(^|\s)(ما|لم|مو|ماهو|بعده ما)\s+(حضر|وصل|جاء|جا|داوم)|غايب|مستاذن|اجازه|مريض/)) {
      if (!can('daily')) return { t: 'ليست لديك صلاحية الانتظار.' };
      const L = blocks(iso).map(b => b.abs); if (!L.length) return { t: `لا يوجد غائبون مسجلون ${dl}.` };
      const b = V.best(q, L) || (L.length === 1 && !V.words(q).filter(w => w.length > 2 && !/^(حضر|وصل|جاء|جا|داوم|غيابه|غيابها|الغ|الغي|الغاء)$/.test(w)).length ? { v: L[0] } : null); if (b && V.words(q).length && !V.words(q).some(w => N(b.v).split(' ')[0] === w || N(b.v).split(' ')[0] === 'ال' + w)) return { t: `هل تقصد إلغاء غياب ${b.v}؟`, ask: 1, acts: [{ l: 'نعم، ألغِ غياب ' + b.v, p: 1, cmd: 'الغ غياب ' + b.v + (wn.def ? '' : ' ' + wn.l) }] };
      if (!b) return { t: `من تقصد؟ الغائبون ${dl}: ${listAr(L)}.`, ask: 1, acts: L.slice(0, 4).map(n => ({ l: 'ألغِ غياب ' + n, cmd: 'الغ غياب ' + n + (wn.def ? '' : ' ' + wn.l) })) };
      const w = W(iso), i = w.blocks.findIndex(x => normName(x.abs) === normName(b.v)), rm = w.blocks.splice(i, 1)[0]; save(); render(); ctx.tch = b.v;
      return { t: `أُلغي غياب ${b.v} ${dl}، وأُعيدت حصص انتظاره.`, ok: 1, und: { l: 'إلغاء الغياب', f: () => { w.blocks.splice(i, 0, rm); save(); render(); } } };
    }
    /* ===== قائمة الغائبين ===== */
    if (has(q, /الغايبون|الغايبين|من غايب|مين غايب|كم غايب|من الغايب|في احد غايب|احد غايب|كم واحد غايب|كم معلم غايب|في غياب|عندنا غياب|من متغيب|المتغيبين|غياب المعلمين|المعلمين الغايب|غياب (اليوم|بكره|امس)$|^غياب$/) && !has(q, /^(سجل|اضف|حط|سجلي)/)) {
      const L = blocks(iso).map(b => b.abs + (b.part ? ` (جزئي: ${b.part.a}–${b.part.b})` : ''));
      return { t: L.length ? `الغائبون ${dl} (${L.length}): ${listAr(L, 12)}.` : `لا يوجد غائبون مسجلون ${dl}.`, ok: 1, acts: [goAct('صفحة الانتظار', 'daily')] };
    }
    /* ===== تسجيل غياب ===== */
    if (has(q, /غياب|غايب|ما حضر|لم يحضر|ما جا|متغيب|اجازه|مستاذن|مريض/)) {
      if (!can('daily')) return { t: 'ليست لديك صلاحية الانتظار.' };
      if (wd < 0) return { t: `${dl} ليس يوماً دراسياً.` };
      const n = tchFind(q, ctx); if (!n) { const W1 = V.words(q).filter(w => w.length > 2), C1 = tchs().filter(t => N(t).split(' ').some(x => W1.includes(x) || W1.includes(x.replace(/^ال/, '')))); if (C1.length > 1 && C1.length <= 6) return { t: `أي معلم تقصد؟ (${C1.length} بنفس الاسم)`, ask: 1, acts: C1.map(t => ({ l: 'غياب ' + t, cmd: 'سجل غياب ' + t + (wn.def ? '' : ' ' + wn.l) })) }; const g = V.best(q, tchs(), 2); return g ? { t: `هل تقصد ${g.v}؟`, ask: 1, acts: [{ l: 'نعم، سجّل غياب ' + g.v, p: 1, cmd: 'سجل غياب ' + g.v + (wn.def ? '' : ' ' + wn.l) }] } : { t: 'لم أتعرف على اسم المعلم — قل الاسم الأول واسم العائلة.' }; }
      const w = W(iso); if (w.blocks.some(b => normName(b.abs) === normName(n))) return { t: `${n} مسجّل غائباً ${dl} من قبل.`, ok: 1, acts: [{ l: 'ألغِ غيابه', cmd: 'الغ غياب ' + n + (wn.def ? '' : ' ' + wn.l) }] };
      const pa = /من الحصه\s+(\S+)\s+(?:الي|حتي|لين)\s+(?:الحصه\s+)?(\S+)/.exec(q), part = pa && V.num(pa[1]) && V.num(pa[2]) ? { a: V.num(pa[1]), b: V.num(pa[2]) } : null;
      const nb = { abs: n, rows: {} }; if (part) nb.part = part; w.blocks.push(nb); const x = reflow(iso, n) || {}; save(); render();
      const got = (x.got || []).filter(g => g.t), miss = (x.got || []).length - got.length;
      return { t: `سُجّل غياب ${n} ${dl}${part ? ` (من الحصة ${ORD[part.a]} إلى ${ORD[part.b]})` : ''}${got.length ? `، ووُزّعت ${plural(got.length, 'حصة انتظار', 'حصتا انتظار', 'حصص انتظار', 'حصة انتظار')}` : ''}${miss ? `، وبقيت ${miss} بلا منتظر` : ''}.`, ok: 1,
        und: { l: 'غياب ' + n, f: () => { const i = w.blocks.indexOf(nb); if (i >= 0) w.blocks.splice(i, 1); save(); render(); } }, acts: [goAct('صفحة الانتظار', 'daily')] };
    }
    /* ===== الاحتياط / الانتظار ===== */
    if (has(q, /احتياط|انتظار|ينتظر|منتظر|بديل|يغطي/)) {
      const p = perAsked(q) || (wn.def ? curP() : 1), bl = blocks(iso);
      if (!bl.length) return { t: `لا يوجد غائبون ${dl}، فلا انتظار.`, ok: 1 };
      const all = perAsked(q) || wn.def ? [p] : [1, 2, 3, 4, 5, 6, 7, 8];
      const out = all.map(pp => { const L = bl.map(b => b.rows && b.rows[pp] && b.rows[pp].t ? `${b.rows[pp].t} بدل ${b.abs}` : null).filter(Boolean), e = bl.filter(b => blkNeeds(b, pp) && ttCell(b.abs, wd, pp) && !(b.rows && b.rows[pp] && b.rows[pp].t)).length; return { pp, L, e }; }).filter(x => x.L.length || x.e || all.length === 1);
      return { t: out.map(x => `الحصة ${ORD[x.pp]}: ${x.L.length ? x.L.join('، ') : 'لا انتظار'}${x.e ? ` — ${x.e} بلا منتظر ⚠️` : ''}`).join('\n') || `لا انتظار ${dl}.`, ok: 1, acts: [goAct('صفحة الانتظار', 'daily')] };
    }
    /* ===== المعلمون المتفرغون ===== */
    if (has(q, /فاضي|فاضيين|متفرغ|المتفرغين|ما عنده حصه|بدون حصص/) && !V.best(q, tchs())) {
      if (wd < 0) return { t: `${dl} ليس يوماً دراسياً.` }; const p = perAsked(q) || curP(), ab = absentSet(iso);
      const L = (typeof ttNames === 'function' ? ttNames() : []).filter(n => !ttCell(n, wd, p) && !ab.has(normName(n)));
      return { t: L.length ? `المتفرغون في الحصة ${ORD[p]} ${dl} (${L.length}): ${listAr(L, 10)}.` : `لا يوجد متفرغون في الحصة ${ORD[p]}.`, ok: 1 };
    }
    /* ===== المناوبة ===== */
    if (has(q, /مناوب|المناوبه|مناوبه|الاشراف|مشرف الفسحه|الفسحه/)) {
      if (wd < 0) return { t: `${dl} ليس يوماً دراسياً.` }; const u = U(iso), du = (u.duty || []).map(r => r.n).filter(Boolean), br = (u.b || []).map((b, i) => { const L = (b.rows || []).map(r => r.n).filter(Boolean); return L.length ? `الفسحة ${ORD[i + 1]}: ${listAr(L)}` : ''; }).filter(Boolean);
      return { t: (du.length ? `المناوبون ${dl}: ${listAr(du)}.` : `لم يُحدَّد مناوبون ${dl}.`) + (br.length ? '\n' + br.join('\n') : ''), ok: 1, acts: [goAct('صفحة المناوبة', 'daily')] };
    }
    /* ===== الاختبارات ===== */
    if (has(q, /اختبار|اختبارات|امتحان|امتحانات|متي ماده|جدول الاختبارات/)) {
      const ds = S.days || []; if (!ds.length) return { t: 'لم يُضَف جدول الاختبارات بعد.', acts: [goAct('جدول الاختبارات', 'schedule')] };
      const subjOf = (d, pi) => G.map(g => (d.p[pi].s[g] || '').trim() ? `${GSHORT[g] || GNAME[g]}: ${d.p[pi].s[g].trim()}` : '').filter(Boolean);
      if (has(q, /كم باقي|متي تبدا|متي يبدا|متي تبدأ|بدايه الاختبارات|متي تخلص|متي تنتهي|متي تنتهي|نهايه الاختبارات|اخر يوم|متي الاختبارات|موعد الاختبارات/)) { const f = ds[0], n = Math.round((isoToDate(f.g) - isoToDate(todayIso())) / 864e5); return { t: n > 0 ? `تبدأ الاختبارات ${dayName(f)} ${dateShort(f)} — بعد ${plural(n, 'يوم واحد', 'يومين', 'أيام', 'يوماً')}.` : n === 0 ? 'الاختبارات تبدأ اليوم.' : `بدأت الاختبارات ${dayName(f)} ${dateShort(f)}، وتنتهي ${dayName(ds[ds.length - 1])} ${dateShort(ds[ds.length - 1])}.`, ok: 1 }; }
      // مادة محددة
      const subs = [...new Set(ds.flatMap(d => d.p.flatMap(p => G.map(g => (p.s[g] || '').trim()).filter(Boolean))))], sb = V.best(q.replace(/اختبار(ات)?|امتحان(ات)?|ماده|متي|موعد/g, ' '), subs, 2);
      if (sb) { const base = N(sb.v).replace(/\s*\d+$/, ''), gs = gradesIn(q), L = []; ds.forEach(d => d.p.forEach((p, pi) => G.forEach(g => { const sv = N(p.s[g] || ''); if (sv && (sv === N(sb.v) || sv.replace(/\s*\d+$/, '') === base) && (!gs.length || gs.includes(g))) L.push(`${p.s[g].trim()} — ${GNAME[g]}: ${dayName(d)} ${dateShort(d)}${d.p.length > 1 ? ' — الفترة ' + (p.n || pi + 1) : ''}`); })));
        return { t: `موعد اختبار ${base}:\n${L.join('\n')}`, ok: 1 }; }
      const d = ds.find(x => x.g === iso);
      if (!d) { const nx = ds.find(x => x.g > iso); return { t: `لا توجد اختبارات ${dl}.${nx ? ` أقرب يوم: ${dayName(nx)} ${dateShort(nx)}.` : ''}`, ok: 1 }; }
      return { t: `اختبارات ${dl}:\n` + d.p.map((p, pi) => `${d.p.length > 1 ? 'الفترة ' + (p.n || pi + 1) + ': ' : ''}${subjOf(d, pi).join('، ')}`).join('\n'), ok: 1, acts: [goAct('يوم الاختبار', 'today')] };
    }
    /* ===== ملاحظ لجنة ===== */
    if (has(q, /ملاحظ|يلاحظ|مراقب|يراقب|مراقبه/) && has(q, /لجنه/)) {
      const no = V.num(q, 'لجنه'), c = (S.com || []).find(x => +x.no === no); if (!c) return { t: 'لم أجد هذه اللجنة.' };
      const di = S.days.findIndex(d => d.g === iso); if (di < 0) return { t: `لا يوجد اختبار ${dl}.`, ok: 1 };
      const L = S.days[di].p.map((p, pi) => { const o = obsList(`${di}_${pi}_${c.no}`).filter(Boolean); return `${S.days[di].p.length > 1 ? 'الفترة ' + (p.n || pi + 1) + ': ' : ''}${o.length ? o.join(' و') : 'بلا ملاحظ ⚠️'}`; });
      return { t: `ملاحظ لجنة ${c.no} ${dl}: ${L.join('\n')}`, ok: 1, acts: [goAct('الملاحظون', 'staff')] };
    }
    /* ===== أعداد ===== */
    if (has(q, /كم عدد|عدد|كم طالب|كم معلم|كم لجنه|كم لجان|كم فصل|احصاييه|احصاء/)) {
      if (has(q, /معلم|المعلمين|الملاحظين/)) return { t: `عدد المعلمين: ${tchs().length}.`, ok: 1 };
      if (has(q, /لجان|اللجان|لجنه/)) return { t: `عدد اللجان: ${(S.com || []).length}.`, ok: 1 };
      const gs = gradesIn(q), L = S.students.filter(x => !gs.length || gs.includes(x.g)), sec = V.num(q, '(?:فصل|الفصل)');
      const L2 = sec ? L.filter(x => +secLbl(x) === sec) : L, ex = L2.filter(x => exOut(x)).length;
      if (!gs.length && !sec) return { t: `عدد الطلاب: ${L.length}\n` + G.filter(g => S.students.some(x => x.g === g)).map(g => `${GNAME[g]}: ${S.students.filter(x => x.g === g).length}`).join('\n'), ok: 1 };
      return { t: `${gs.length ? gs.map(g => GNAME[g]).join(' و') : 'الطلاب'}${sec ? ' فصل ' + sec : ''}: ${L2.length} طالباً${ex ? `، منهم ${ex} خارج اللجان العامة` : ''}.`, ok: 1 };
    }
    /* ===== جدول / حصص معلم ===== */
    if (has(q, /جدول|حصص|حصه|عنده|فاضي|متفرغ|وش عند|ايش عند|نصاب/)) {
      const n = tchFind(q, ctx); if (n) {
        if (wd < 0) return { t: `${dl} ليس يوماً دراسياً.` }; const L = schedOf(n, iso) || [], pa = perAsked(q), ab = absentSet(iso).has(normName(n));
        if (pa || has(q, /فاضي|متفرغ|الحين|الان/)) { const p = pa || curP(), c = ttCell(n, wd, p); return { t: `${n} في الحصة ${ORD[p]} ${dl}: ${c ? c : 'متفرغ ✓'}${ab ? ' (مسجّل غائباً)' : ''}.`, ok: 1 }; }
        return { t: `${n} ${dl}: ${L.length ? plural(L.length, 'حصة واحدة', 'حصتان', 'حصص', 'حصة') : 'لا حصص'}${ab ? ' — مسجّل غائباً' : ''}\n${L.map(x => `${ORD[x.p]}: ${x.c}`).join('\n')}`, ok: 1, acts: ab ? [] : [{ l: 'سجّل غيابه ' + (wn.def ? 'اليوم' : wn.l), cmd: 'سجل غياب ' + n + (wn.def ? '' : ' ' + wn.l) }] };
      }
    }
    /* ===== طالب ===== */
    if (has(q, /طالب|لجنه|رقم جلوس|جلوس|اين لجنه|وين لجنه|وين يختبر|اين يختبر/)) {
      const st = V.best(q, S.students.map(x => x.n)); if (st) return stuAns(S.students.find(y => y.n === st.v), ctx);
      if (has(q, /طالب|جلوس|يختبر|لجنه الطالب/)) return { t: S.students.length ? 'لم أجد هذا الطالب — قل اسمه الثلاثي.' : 'لا توجد بيانات طلاب بعد — استورد الطلاب من «الملفات الأساسية».', ok: 1 };
    }
    /* ===== اسم فقط: معلم أو طالب ===== */
    const bt = V.best(q, tchs()), bs = V.best(q, S.students.map(x => x.n));
    if (bt && (!bs || bt.s >= bs.s)) { ctx.tch = bt.v; const L = wd >= 0 ? schedOf(bt.v, iso) || [] : [], ab = absentSet(iso).has(normName(bt.v));
      return { t: `${bt.v}: ${wd < 0 ? '' : `${L.length ? plural(L.length, 'حصة واحدة', 'حصتان', 'حصص', 'حصة') : 'لا حصص'} ${dl}`}${ab ? ' — مسجّل غائباً' : ''}.`, ok: 1, acts: [{ l: '📅 جدوله', cmd: 'جدول ' + bt.v + (wn.def ? '' : ' ' + wn.l) }, ab ? { l: 'ألغِ غيابه', cmd: 'الغ غياب ' + bt.v } : { l: 'سجّل غيابه', cmd: 'سجل غياب ' + bt.v + (wn.def ? '' : ' ' + wn.l) }] }; }
    if (bs) return stuAns(S.students.find(y => y.n === bs.v), ctx);
    return null;
  }
  function stuAns(x, ctx) {
    ctx.stu = x.n; const com = stuComTxt(x), seat = stuSeat(x);
    return { t: `${x.n}: ${GNAME[x.g] || ''} فصل ${secLbl(x)}${com != null && com !== '' ? `، لجنة ${com}، رقم الجلوس ${seat}` : '، لم يُوزَّع على لجنة بعد'}${x.vi ? '، من طلاب العوق البصري' : x.ys ? '، من طلاب برنامج يسير' : ''}.`, ok: 1, acts: [{ l: '🪪 بطاقة الطالب', p: 1, close: 1, f: () => stuSheet(sKey(x)) }] };
  }
  function catalog() {
    const C = [
      { l: 'من الغائبون اليوم؟' }, { l: 'من الاحتياط الآن؟' }, { l: 'من المناوب اليوم؟' }, { l: 'ما اختبارات اليوم؟', k: 'امتحان' }, { l: 'كم باقي على الاختبارات؟' },
      { l: 'من المتفرغون الآن؟', k: 'فاضي' }, { l: 'كم عدد الطلاب؟', k: 'احصائية' }, { l: 'سجّل غياب معلم', cmd: 'سجل غياب ' }, { l: 'مساعدة' }
    ];
    try { PAGES.filter(x => TABS.some(y => y[0] === x.k)).forEach(p => C.push({ l: 'افتح ' + p.t })); FORMS.forEach(f => C.push({ l: 'اطبع ' + f.t })); } catch (e) { }
    return C;
  }
  /* ✨ مقترحات تُستنتج من حالة الصفحة والبيانات */
  function suggest() {
    const t = curTab(), L = [];
    try { if (t === 'port') { const P = PO(); if (P.files.some(f => f.auto)) L.push('راجع توزيع الشواهد'); if (!portOutStats('t') && !portOutStats('q')) L.push('كيف أضيف نتائج القدرات؟'); else L.push('حلل نتائج القدرات'); L.push('كم جاهزية الملف؟'); } } catch (e) { }
    try { const iso = todayIso(); if (iso && (S.days || []).some(d => d.g === iso) && ['today', 'home', 'forms', 'staff', 'committees'].includes(t)) L.push('اطبع أوراق اليوم'); } catch (e) { }
    try { if (['daily', 'home'].includes(t)) L.push('من الاحتياط الآن؟'); } catch (e) { }
    try { const c = PCTX[t]; if (c && c.def) { const y = pageDef(); if (y) L.push('اطبع ' + y.x.t); } } catch (e) { }
    return [...new Set(L)].slice(0, 3);
  }
  V.init({
    run,
    catalog, bottom: '84px', suggest,
    page: () => { try { const p = PAGES.find(x => x.k === TAB); return p ? p.t : ''; } catch (e) { return ''; } },
    examples: () => { const c = PCTX[curTab()]; const base = ['من الغائبون اليوم؟', 'من الاحتياط الآن؟', 'ما اختبارات بكرة؟', 'اطبع جدول الاختبارات', 'سجّل غياب المعلم …', 'كم عدد طلاب الصف الثالث؟']; return [...new Set([...(c ? c.ex : []), ...base])].slice(0, 10); },
    help: 'أفهم كلامك العادي، مثلاً:\n• الغياب: «فلان غايب اليوم» أو «بكرة» أو «من الحصة الثالثة إلى الخامسة»، و«ألغِ غيابه»\n• الانتظار والمناوبة: «من الاحتياط الآن؟»، «والحصة الرابعة؟»، «من المناوب بكرة؟»\n• المعلمون: «جدول فلان»، «فلان فاضي الحين؟»، «من المتفرغون في الحصة الخامسة؟»\n• الاختبارات: «ما اختبارات بكرة؟»، «متى اختبار الكيمياء للصف الثاني؟»، «من ملاحظ لجنة 3؟»\n• الطلاب: «وين لجنة الطالب فلان؟»، «كم عدد طلاب الصف الأول فصل 2؟»\n• الطباعة والإخراج لأي نموذج: «اطبع جدول الاختبارات للصف الثالث»، «اطبع كشف المناداة بكرة الفترة الثانية»، «اطبع أوراق اليوم»، «نزّل تقرير المناوبة PDF»، «الانتظار Word»، «أرسل الانتظار واتساب»\n• ملف الإنجاز: «سجّل شاهد زيارة صفية لمعلم الكيمياء»، «حلل نتائج القدرات»، «كم جاهزية الملف؟»، «اعرض ملف الإنجاز»\n• أعمال الاختبارات: «وزّع الطلاب على اللجان»، «وزّع الملاحظين»، «زامن الآن»، «نسخة احتياطية»\n• التنقل: «افتح الانتظار»\n• الإملاء: المس أي خانة ثم قل «اكتب …»\n• «تراجع» يلغي آخر أمر. وفعّل 🔁 للمحادثة المتواصلة.',
    tel: ev => { try { TEL.ev(ev); } catch (e) { } }, err: e => { try { TEL.err('voice: ' + e.message, e.stack); } catch (_) { } }
  });
})();
