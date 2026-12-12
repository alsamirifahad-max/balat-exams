/* ===================== 🏆 ملف الإنجاز — الحزمة الثالثة عشرة: إكمال ما ينقص =====================
   ١ قراءة تقرير التقويم الممسوح ضوئياً (OCR لكل الصفحات): مستوى كل مؤشر وتوصية المقيّم «لتحقيق مستوى متميز…»
   ٢ OCR يحفظ الأرقام (هوية/جوال) فيعمل حجب البيانات الشخصية على الصور أيضاً
   ٣ قراءة متأخرة للشواهد القديمة بلا نص (في الخلفية، بضعة ملفات كل مرة)
   ٤ معايرة المحاكي بدرجات المدرسة الرسمية ومستوياتها */

/* صياغة المؤشرات كما ترد في تقارير التقويم (نص المعايير العام) — لرفع دقة المطابقة */
const PF_STD_ALT = {a11: 'تضع المدرسة خطة تشغيلية مكتملة العناصر وفق أهداف تطويرية محددة', a12: 'تتابع المدرسة تنفيذ خطتها وتطورها بما يضمن تحقيق أهدافها', a21: 'تعزز المدرسة القيم الإسلامية والهوية الوطنية', a22: 'تلتزم المدرسة بقيم مهنة التعليم وأخلاقياتها', a52: 'توفر المدرسة مناخا آمنا للتعلم والنمو نفسيا واجتماعيا', a23: 'تنشر المدرسة قواعد السلوك والمواظبة وتتابع تطبيقها', a24: 'توفر المدرسة برامج وأنشطة تربوية داعمة للسلوك الإيجابي', a25: 'توفر المدرسة برامج وأنشطة إثرائية غير صفية لتطوير مواهب المتعلمين وتهيئتهم للمستقبل', a31: 'تعزز المدرسة بناء العلاقات الإيجابية والتعاون في المجتمع المدرسي', a32: 'تعزز المدرسة مشاركة الأسرة في تعلم أبنائهم', a33: 'تعزز المدرسة الشراكة المجتمعية لدعم التعلم', a41: 'تشجع المدرسة منسوبيها للحصول على الرخصة المهنية', a42: 'تدعم المدرسة التطوير المهني لمنسوبيها وفقا لنتائج تقويم الأداء', a43: 'تطبق المدرسة التقويم الذاتي المبني على المعايير', a44: 'تنفذ المدرسة خطة التحسين بناء على نتائج التقويم', b11: 'توفر المدرسة فرصا متكافئة للتعلم تلبي احتياجات المتعلمين ومنهم ذوو الإعاقة والموهوبون', b12: 'تدعم المدرسة تنفيذ المناهج لتحقيق نواتج التعلم', b13: 'تنوع المدرسة في استراتيجيات التدريس لتلبية احتياجات المتعلمين', b14: 'تفعل المدرسة التعلم الإلكتروني لتلبية احتياجات المتعلمين', b15: 'توفر المدرسة أنشطة تعلم تطبيقية ترتبط بحياة المتعلمين', b16: 'تنمي المدرسة المهارات القرائية والعددية الأساسية', b17: 'تنمي المدرسة مهارات التفكير العليا لدى المتعلمين', b18: 'تنمي المدرسة المهارات العاطفية والاجتماعية', b19: 'تنمي المدرسة المهارات الرقمية لدى المتعلمين', b110: 'تعزز المدرسة دافعية المتعلمين للتعلم والاستمرار فيه', b21: 'تقوم المدرسة أداء المتعلمين باستخدام أساليب متنوعة', b22: 'تحلل المدرسة نتائج تقويم المتعلمين وتوظفها في تحسين التعلم', b23: 'تقدم المدرسة التغذية الراجعة للمتعلمين بانتظام', c11: 'يحقق المتعلمون نتائج متقدمة في الاختبارات التحصيلية', c12: 'يحقق المتعلمون نتائج متقدمة في اختبارات القدرات', c21: 'يظهر المتعلمون الاعتزاز بالقيم الإسلامية والهوية الوطنية', c22: 'يظهر المتعلمون اتجاهات إيجابية نحو ذواتهم', c23: 'يظهر المتعلمون التزاما بالممارسات الصحية', c24: 'يشارك المتعلمون في الأنشطة المجتمعية والأعمال التطوعية', c25: 'يلتزم المتعلمون بقواعد السلوك والانضباط المدرسي', c26: 'يظهر المتعلمون القدرة على البحث والتعلم الذاتي', c27: 'يظهر المتعلمون اعتزازا بثقافتهم واحتراما للتنوع', d11: 'تنظيم مبنى المدرسة ملائم لعدد المتعلمين والمعلمين', d12: 'تتوافر فصول ومعامل ملائمة للعملية التعليمية', d13: 'تلبي المرافق والخدمات المساندة احتياجات المتعلمين', d21: 'تتوافر في فصول المدرسة ومعاملها وجميع مرافقها متطلبات الأمن والسلامة', d22: 'تتابع المدرسة صيانة المبنى المدرسي وتجهيزاته', d23: 'تعمل المدرسة على نظافة المبنى المدرسي وجميع مرافقه'};
PF_STD.forEach(D => D.S.forEach(S => S.I.forEach(i => { if (PF_STD_ALT[i.id]) i.f2 = PF_STD_ALT[i.id]; })));

/* ---------- ١) تقرير التقويم الممسوح: مستوى المؤشر من عبارة «تحقق بدرجة …» + التوصية ---------- */
const PF_OLV = [[/تحقق بدرجه متميزه|بدرجه عاليه جدا/, 'التميز', 92], [/تحقق بدرجه متقدمه/, 'التقدم', 82], [/تحقق بدرجه متوسطه/, 'الانطلاق', 62], [/اقل من ال?متوقع|اقل من التوقع|بدرجه ضعيفه|بدرجه منخفضه/, 'التهيئة', 40]];
/* تصحيح أخطاء OCR الشائعة في الخط الرسمي (سقوط الميم بعد «ال»، ونحوها) */
const PF_OCRFIX = [[/(^|\s)([وب]?)(?:لل|الل)(درس|تعلمين|تعلمون|ناسب|جتمع|هار|عارف|عرف|رافق|شارك|شكل|ناقش|تنوع|صادر|ؤسس|هني|حلي|واظب|بتكر|دى|ستقبل|ستمر|ستهدف|سؤول|واد|حافظ|وهوب|شاعر)/g, '$1$2الم$3'], [/مواهبيم/g, 'مواهبهم'], [/عن الشاعر/g, 'عن المشاعر'], [/تميزًاء/g, 'تميزًا،'], [/(^|\s)بهاء(?=\s)/g, '$1بها،'], [/(^|\s)(?:للب|البق)(?=\s|$|[،.])/g, '$1المبنى'], [/(^|\s)لجالات/g, '$1لمجالات'], [/(^|\s)فق(?=\s)/g, '$1في'], [/العايير/g, 'المعايير'], [/العتمدة/g, 'المعتمدة'], [/الستند/g, 'المستند'], [/العارف/g, 'المعارف'], [/الهارات/g, 'المهارات'], [/والعامل/g, 'والمعامل'], [/لدييم/g, 'لديهم'], [/أبنائيم/g, 'أبنائهم'], [/ذواتيم/g, 'ذواتهم'], [/تشجعيم/g, 'تشجعهم'], [/قدراتيم/g, 'قدراتهم'], [/البوية|اليوية/g, 'الهوية'], [/تجييزات/g, 'تجهيزات'], [/وتجميزاتها/g, 'وتجهيزاتها'], [/بيثة/g, 'بيئة'], [/فوربة/g, 'فورية'], [/بروج/g, 'بروح'], [/ولمواظبة/g, 'والمواظبة'], [/،(?=\s|$)/g, '،'], [/([ء-ي])،(?=\s)/g, (m, a) => /[اوي]/.test(a) ? a + 'ء' : a + '،'], [/»/g, '،'], [/الدرسة/g, 'المدرسة'], [/الدرسي/g, 'المدرسي'], [/الدرسية/g, 'المدرسية'], [/الؤشر|اللؤشر/g, 'المؤشر'], [/(^|\s)التعلمين/g, '$1المتعلمين'], [/(^|\s)التعلمون/g, '$1المتعلمون'], [/(^|\s)الجتمع/g, '$1المجتمع'], [/الحلي/g, 'المحلي'], [/الشاركة/g, 'المشاركة'], [/الشكلات/g, 'المشكلات'], [/الستقبلية/g, 'المستقبلية'], [/السابقات/g, 'المسابقات'], [/الواظبة/g, 'المواظبة'], [/الناسبات/g, 'المناسبات'], [/التنوعة/g, 'المتنوعة'], [/التبادل/g, 'المتبادل'], [/مينة/g, 'مهنة'], [/الإيجاي/g, 'الإيجابي'], [/وتنابع/g, 'وتتابع'], [/وتلي(?=\s)/g, 'وتلبي'], [/تهيثهم/g, 'تهيئتهم'], [/وتقّمها/g, 'وتقوّمها'], [/(^|\s)(?:لل|ال)ست(ه|م)دفة/g, '$1المستهدفة'], [/أهدافما/g, 'أهدافها'], [/خصائص الرحلة/g, 'خصائص المرحلة'], [/جميع الراحل/g, 'جميع المراحل'], [/(^|\s)(?:الل|ال)عرفة/g, '$1المعرفة'], [/للعرفة/g, 'المعرفة'], [/وللوهوبون/g, 'والموهوبون'], [/وللحافظة/g, 'والمحافظة'], [/وللواد/g, 'والمواد'], [/للتبادل/g, 'المتبادل'], [/(?:الل|ال)?سؤولية/g, 'المسؤولية'], [/المالمسؤولية|بالمسؤولية/g, 'بالمسؤولية'], [/الحتملة/g, 'المحتملة'], [/باللخاطر/g, 'بالمخاطر'], [/اللدرسة/g, 'المدرسة'], [/الوثوقة/g, 'الموثوقة'], [/المينية/g, 'المهنية'], [/(^|\s)لمهي(?=\s)/g, '$1المهني'], [/(^|\s)وف(?=\s)/g, '$1وفي'], [/(^|\s)بانتظا(?=\s|$)/g, '$1بانتظام'], [/([\u0621-\u064A]{2,})هاء(?=\s)/g, '$1ها،'], [/تعلميم/g, 'تعلمهم'], [/ميوليم/g, 'ميولهم'], [/اهتماماتيم/g, 'اهتماماتهم'], [/دافعيتيم/g, 'دافعيتهم'], [/احتياجاتيم/g, 'احتياجاتهم'], [/مستقبليم/g, 'مستقبلهم'], [/وتشركيم/g, 'وتشركهم'], [/وتشاركيم/g, 'وتشاركهم'], [/(^|\s)فييم/g, '$1فيهم'], [/وحفظما/g, 'وحفظها'], [/بدور هم/g, 'بدورهم'], [/خطضًا/g, 'خططًا'], [/(^|\s)الناهج/g, '$1المناهج'], [/(^|\s)العامل(?=\s|،)/g, '$1المعامل'], [/أدائيم/g, 'أدائهم'], [/تقدميم/g, 'تقدمهم'], [/(^|\s)ال تواجييم/g, '$1التي تواجههم'], [/تواجييم/g, 'تواجههم'], [/منسوبيهاء/g, 'منسوبيها،'], [/الستمر/g, 'المستمر'], [/\s+,/g, '،'], [/,/g, '،']];
const pfOcrFix = t => PF_OCRFIX.reduce((s, [a, b]) => s.replace(a, b), String(t || '')).replace(/\s+/g, ' ').trim();
/* التوصية تنتهي عند أول عنوان معيار/مجال أو جدول أو رمز يليها في الصفحة */
/* التوصية تُؤخذ جملةً جملة وتتوقف عند أول جملة «ضجيج» (رموز/حروف مبعثرة) أو عنوان معيار/مجال أو جدول */
const PF_RECHD = /^(?:©|»)?\s*(?:الإدارة المدرسية|التعليم والتعلم|نواتج التعلم|البيئة المدرسية|التخطيط|قيادة العملية التعليمية|المجتمع المدرسي|التطوير المؤسسي|حقوق المتعلم وحمايته|بناء خبرات التعلم|تقويم التعلم|التحصيل التعليمي|التطور الشخصي والصحي والاجتماعي|المبنى المدرسي|الأمن والسلامة)\s*$/;
const pfJunk = s => { const w = s.trim().split(/\s+/).filter(Boolean); if (!w.length) return true; if (/[©|“”»«]|\d/.test(s) || /رقم المؤشر|مقترحات التحسين/.test(s)) return true; const sh = w.filter(x => x.replace(/[^ء-ي]/g, '').length <= 2).length; return sh / w.length > .34; };
const pfRecClean = t => { const S0 = String(t || '').replace(/\s(?:[*©»]|(?:الإدارة المدرسية|التعليم والتعلم|نواتج التعلم|البيئة المدرسية)\s*[*©»])[\s\S]*$/, '.').split(/(?<=[.؛])\s+/), out = [];
  const ST = pfStdAll().flatMap(x => [x.f, x.f2].filter(Boolean)).map(pfBig);
  for (const x of S0) { let y = x.trim(); if (!y) continue; const z = y.replace(/^[،*\s]+/, '').replace(/[.،؛]+$/, ''), hd = PF_RECHD.source.replace(/^\^\(\?:©\|»\)\?\\s\*/, '').replace(/\\s\*\$$/, '');
    if (PF_RECHD.test(z) || (new RegExp('^' + hd).test(z) && z.split(/\s+/).length <= 7) || pfJunk(z)) break;
    const pm = /[^،؛]+$/.exec(z); if (pm && ST.some(B => pfDice(pfBig(pm[0]), B) > .62)) { const k = y.lastIndexOf(pm[0]); y = y.slice(0, k).replace(/[\s،؛]+$/, ''); if (y) out.push(y + '.'); break; }
    out.push(y); }
  let r = out.join(' ').replace(/\s*\.(\s*\.)+/g, '.').replace(/\s+([.،؛])/g, '$1').replace(/[\s،؛:]+$/, ''); if (!r) return ''; if (!/[.؛]$/.test(r)) r += '.'; return r.length > 600 ? r.slice(0, 600).replace(/\s+\S*$/, '') + '…' : r; };
function pfStdParseReport(txt) {
  /* كل مؤشر في التقرير = سطر عبارته (غالباً برمزه 1-1-1-1) ثم فقرة «تشير النتائج…». نقسم عند كل «تشير النتائج»:
     ذيل الجزء السابق = عبارة المؤشر، والجزء نفسه = المستوى والتوصية */
  const L = pfStdAll(), FB = L.map(x => [x, pfBig(x.f), pfBig(x.t), x.f2 ? pfBig(x.f2) : null]), DK = { 1: 'adm', 2: 'tl', 3: 'out', 4: 'env' }, out = {};
  const CODE = /\d{1,2}\s*-\s*\d\s*-\s*\d\s*-\s*\d{1,2}/, AR = l => (l.match(/[\u0621-\u064A]/g) || []).length;
  const noise = l => AR(l) < 8 || /تقرير التقويم|الصفحة \d|أداء المدرسة وفق/.test(l);
  const parts = String(txt || '').split(/(?=تشير النتائج)/), tail = seg => { const ls = seg.split(/\n/).map(l => l.trim()).filter(l => l); let k = -1; for (let q = ls.length - 1; q >= Math.max(0, ls.length - 4); q--) if (CODE.test(ls[q])) { k = q; break; }
    if (k < 0) for (let q = ls.length - 1; q >= 0; q--) if (!noise(ls[q])) { k = q; break; } return { ls, k }; };
  for (let i = 1; i < parts.length; i++) { const pv = tail(parts[i - 1]); if (pv.k < 0) continue; const st = pv.ls[pv.k], cur = tail(parts[i]), body = (i < parts.length - 1 && cur.k >= 0 ? cur.ls.slice(0, cur.k) : cur.ls).filter(l => !noise(l) || /تشير/.test(l)).join(' ');
    const B = pfBig(st.replace(CODE, ' ').replace(/[\d\-.|]+/g, ' ')); if (B.size < 8) continue; const dg = DK[((CODE.exec(st) || [''])[0].match(/\d/) || [])[0]];
    let best = null, bs = 0; FB.forEach(([x, f, t, f2]) => { const s0 = Math.max(pfDice(B, f), pfDice(B, t) * .96, f2 ? pfDice(B, f2) : 0) + (dg && x.D.k === dg ? .06 : 0); if (s0 > bs) { bs = s0; best = x; } }); if (!best || bs < .5 || out[best.id]) continue;
    const nb = normName(body), lv = PF_OLV.find(z => z[0].test(nb)), rm = /يتوقع من (?:ال)?[لم]?[لم]?درس[ةه]\s*([\s\S]{20,900})/.exec(body);
    if (lv || rm) out[best.id] = { lv: lv ? lv[1] : '', v: lv ? lv[2] : null, rec: rm ? pfRecClean(pfOcrFix(rm[1])) : '' }; }
  return out;
}
async function pfOcrPdfAll(blob, prog) {
  await ensurePdfJs(); const w = await pfOcrWorker(), pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), isEvalSupported: false }).promise, out = [];
  for (let k = 1; k <= Math.min(pdf.numPages, 16); k++) { if (prog) prog(k, pdf.numPages); const pg = await pdf.getPage(k), v0 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: 2000 / Math.max(v0.width, v0.height) }), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); await pg.render({ canvasContext: x, viewport: vp }).promise;
    try { const r = await w.recognize(c); out.push(r.data.text || ''); } catch (e) { } c.width = c.height = 0; try { pg.cleanup(); } catch (e) { } }
  try { await pdf.destroy(); } catch (e) { } return out.join('\n');
}
/* يعمل ضمن التشغيل الذاتي: أي «تقرير تقويم» ممسوح يُقرأ كاملاً مرة واحدة */
async function pfStdOcrReports() {
  const P = PO(), C = pfStdCfg(); C.ocf = C.ocf || []; C.olv = C.olv || {}; C.rec = C.rec || {};
  const f = P.files.find(f => /pdf/i.test(f.type || f.name) && !C.ocf.includes(f.id) && /تقرير ?التقويم|التقويم ?المدرسي|تقويم ?(ذاتي|خارجي)|التقويم ?(الذاتي|الخارجي)/.test(normName(String(f.name || ''))) && String(f.txt || '').replace(/\s/g, '').length < 400);
  if (!f) return ''; C.ocf.push(f.id); save();
  try { let b = await pfGet(f.id); if (!b && f.up) { const r = await fetch('/api/sync?pf=' + f.id); if (r.ok) b = await r.blob(); } if (!b) return '';
    toast('🔎 يقرأ النظام «' + pfStdCut(String(f.name).replace(/\.[^.]+$/, ''), 30) + '» صفحة صفحة… قد يستغرق دقيقة');
    const t = await pfOcrPdfAll(b, (k, n) => { const el = document.getElementById('pfOcrP'); if (el) el.textContent = `${k}/${n}`; }), R = pfStdParseReport(t), ks = Object.keys(R); if (!ks.length) return '';
    const ext = /خارجي/.test(normName(f.name)); ks.forEach(k => { const cur = C.olv[k]; if (cur && cur.src === 'التقويم الخارجي' && !ext) return; if (R[k].lv) C.olv[k] = { lv: R[k].lv, v: R[k].v, src: ext ? 'التقويم الخارجي' : 'التقويم الذاتي' }; if (R[k].rec) C.rec[k] = R[k].rec; else if (ext) delete C.rec[k]; });
    PF_STDC = null; save(); return `📑 قُرئ «${pfStdCut(String(f.name).replace(/\.[^.]+$/, ''), 28)}»: مستوى ${ks.length} ${pfW(ks.length, 'مؤشر')} وتوصيات المقيّم`; } catch (e) { return ''; }
}

/* ---------- ٢) OCR يحفظ الأرقام الطويلة (هوية/جوال) لكشف البيانات الشخصية في الصور ---------- */
if (typeof pfOcr === 'function') pfOcr = async function (canvas) { try { const w = await pfOcrWorker(), r = await w.recognize(canvas), W = (r.data.words || []).filter(x => x.confidence >= 68).map(x => (x.text || '').replace(/[.,:;،؛!?()«»"']/g, '')).filter(t => /^[\p{L}]{2,}$/u.test(t) || /^\+?\d{9,14}$/.test(t));
  return W.filter(t => /\p{L}/u.test(t)).length >= 4 ? W.join(' ') : ''; } catch (e) { return ''; } };

/* ---------- ٣) قراءة متأخرة للشواهد بلا نص (صور ومسوحات رُفعت قبل OCR أو تعذّرت قراءتها) ---------- */
async function pfOcrBackfill() {
  const P = PO(), L = P.files.filter(f => !f.ocrT && !String(f.txt || '').trim() && (pfIsImgRec(f) || /pdf/i.test(f.type || f.name))).slice(0, 3); let n = 0;
  for (const f of L) { f.ocrT = 1; try { let b = await pfGet(f.id); if (!b && f.up) { const r = await fetch('/api/sync?pf=' + f.id); if (r.ok) b = await r.blob(); } if (!b) continue; const file = new File([b], f.name, { type: f.type || b.type }); const t = await pfReadText(file); if (t) { f.txt = t.slice(0, 1500); n++; } } catch (e) { } }
  if (L.length) save(); return n;
}
/* ربطها بالتشغيل الذاتي: بعد كل دورة، خطوة OCR واحدة في الخلفية (لا تُبطئ الواجهة) */
let PF_OCRRUN = false;
async function pfAutoOcr() { if (PF_OCRRUN || TAB !== 'port' || !pfAutoOn()) return; PF_OCRRUN = true;
  try { const m = await pfStdOcrReports(); const n = await pfOcrBackfill(); if (m || n) { PF_STDC = null; try { PF_INTEL = null; } catch (e) { } const y = scrollY; render(); scrollTo(0, y); if (m) toast(m); } } catch (e) { } PF_OCRRUN = false; }
if (typeof pfAutoRun === 'function') { const _ar = pfAutoRun; pfAutoRun = async function () { await _ar.apply(this, arguments); setTimeout(pfAutoOcr, 1200); }; }

/* ---------- ٤) معايرة المحاكي: الدرجة الرسمية ← المستوى الرسمي ← توثيق معايَر بمتوسط درجات مدرستكم في المجال ---------- */
if (typeof pfSim === 'function') { const _sim = pfSim; pfSim = function () { const R = _sim.apply(this, arguments), C = pfStdCfg(), OL = C.olv || {}, RC = C.rec || {};
  R.D.forEach(z => { const off = z.L.filter(x => x.sc != null).map(x => x.sc).concat(z.L.filter(x => x.sc == null && OL[x.id] && OL[x.id].v).map(x => OL[x.id].v)), av = off.length >= 3 ? off.reduce((a, v) => a + v, 0) / off.length : null;
    z.L.forEach(x => { x.olv = OL[x.id] || null; x.rec = RC[x.id] || ''; if (x.sc != null) { x.estK = 'رسمية'; return; } if (x.olv && x.olv.v) { x.est = x.olv.v; x.estK = 'مستوى «' + x.olv.lv + '»'; return; } if (av != null) { x.est = Math.round(x.doc * .5 + av * .5); x.estK = 'معايَر'; } else x.estK = 'توثيق'; });
    z.est = Math.round(z.L.reduce((a, x) => a + x.est, 0) / Math.max(1, z.L.length) * 100) / 100; });
  R.all = Math.round(R.D.reduce((a, z) => a + z.est, 0) / Math.max(1, R.D.length) * 100) / 100; return R; }; }
/* توصية المقيّم الخارجي تظهر حيث تُعرض الفجوة: خطة الإغلاق وتقرير الفجوات والمحاكي */
if (typeof pfSimNeed === 'function') { const _nd = pfSimNeed; pfSimNeed = function (x) { const r = _nd.apply(this, arguments), rc = (pfStdCfg().rec || {})[x.id]; if (rc) r.rec = rc; return r; }; }
