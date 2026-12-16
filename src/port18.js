/* =====================================================================
   تقارير التنفيذ الآلية للشواهد المصوّرة التي بلا تقرير
   - اكتشاف: صور ميدانية (لا مستند ممسوح ولا شهادة) في برنامج ليس له تقرير قريب التاريخ
   - تجميع محافظ: نفس البرنامج + نفس اليوم + صلة مؤكدة (عنوان متقارب أو تشابه بصري) — وإلا فصل
   - محتوى من البيانات الفعلية فقط؛ ما لا بيانات له يبقى سطراً يُكمل — بلا رقم أو اسم أو تاريخ مخترع
   - التعلم من تقارير المدرسة الموجودة في المجال نفسه (الأهداف والتوصيات بلا أرقام ولا أسماء)
   - مسودة حتى الاعتماد؛ عند الاعتماد يُثبَّت التجميع فلا يتغير لاحقاً
   ===================================================================== */
const ER_MAX = 6;
function erCfg() { const P = PO(); P.erep = P.erep || {}; P.erTag = P.erTag || {}; return P; }
/* عنوان الصورة: من اسم الملف بعد تنظيفه — ويُعدّ غير دال إن كان اسماً آلياً للكاميرا أو التطبيق */
function erTitle(f) {
  let t = String(f.name || '').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[_\-–—+()[\]{}]+/g, ' ').replace(/[\d٠-٩]+([\/.:\-][\d٠-٩]+)*/g, ' ').replace(/\b(at|am|pm|copy|edited|final)\b/gi, ' ').replace(/\s+/g, ' ').trim();
  if (/^(img|image|photo|pic|picture|whatsapp( image)?|wa|dsc[nf]?|pxl|screenshot|screen shot|snapchat|scan|cam|camera|mvimg|burst|signal|telegram|photo output|unnamed|download|file|new|edit)\b/i.test(t)) t = t.replace(/^(img|image|photo|pic|picture|whatsapp( image)?|wa|dsc[nf]?|pxl|screenshot|screen shot|snapchat|scan|cam|camera|mvimg|burst|signal|telegram|photo output|unnamed|download|file|new|edit)\b/i, '').trim();
  t = t.replace(/^(صورة|صوره|صور|لقطة|لقطه|مقطع)\s*(شاشة|شاشه|من)?\s*/, '').trim();
  return /[؀-ۿ]{3}/.test(t) && t.length >= 4 ? t : '';
}
const ER_STOP = new Set(['في', 'من', 'على', 'الى', 'إلى', 'عن', 'مع', 'او', 'أو', 'ثم', 'صور', 'صورة', 'صوره', 'لقطة', 'جزء', 'تابع', 'اليوم', 'يوم', 'المدرسة', 'مدرسة', 'برنامج', 'نشاط', 'فعالية', 'فعاليه']);
const erTok = t => normName(t).replace(/[^؀-ۿ\s]/g, ' ').split(/\s+/).map(w => w.replace(/^(و|ب|ل|ف)(?=ال)/, '').replace(/^ال(?=\S{3})/, '').replace(/[ةه]$/, 'ه')).filter(w => w.length > 1 && !ER_STOP.has(w));
function erTitleSim(a, b) { const A = erTok(a), B = erTok(b); if (!A.length || !B.length) return 0; const SA = new Set(A), SB = new Set(B), i = [...SA].filter(w => SB.has(w)).length; const sh = SA.size <= SB.size ? SA : SB; if (i === sh.size && i >= 1) return 1; return i / new Set([...A, ...B]).size; }
/* بصمة لونية (متوسط الألوان في ٤ أرباع) — للتمييز بين لقطات المشهد نفسه ومشاهد مختلفة */
const ER_VQ = new Set(); let ER_VRUN = false;
async function erVisRun(L) {
  if (ER_VRUN) return; ER_VRUN = true; let ch = 0;
  try { for (const f of L.filter(f => !f.vc && !ER_VQ.has(f.id)).slice(0, 40)) { ER_VQ.add(f.id); const u = pfAnyImg(f.id); if (!u) continue; const im = new Image(); await new Promise(r => { im.onload = im.onerror = r; im.src = u; }); if (!im.naturalWidth) continue;
      const c = document.createElement('canvas'); c.width = c.height = 2; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 2, 2); const d = x.getImageData(0, 0, 2, 2).data; f.vc = [0, 1, 2, 3].flatMap(i => [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]]); ch++; } } catch (e) { }
  ER_VRUN = false; if (ch) { PF_ER = null; save(); if (TAB === 'port' && portStage() === 'ev') { const y = scrollY; render(); scrollTo(0, y); } }
}
function erVisSim(a, b) { if (!a.vc || !b.vc) return false; let s = 0; for (let i = 0; i < 12; i++) s += Math.abs(a.vc[i] - b.vc[i]); const col = s / 12 <= 26; const st = a.vh && b.vh && a.vh.length === 16 && b.vh.length === 16 ? pfHam(a.vh, b.vh) <= 22 : true; return col && st; }
const erDay = f => { const t = pfFT(f); if (!t) return ''; const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
/* هل الملف تقرير مكتوب؟ */
function erIsReport(f) { const n = normName(f.name || ''), tx = String(f.txt || ''); if (/تقرير|محضر|report/i.test(n)) return true; return tx.length > 140 && /(الاهداف|الأهداف|الهدف)/.test(tx) && /(المستفيد|المستهدف|التوصيات|الفئه|الفئة|التنفيذ)/.test(tx); }
/* الصور المرشحة: ميدانية، في برنامج أو مجال معروف، ليست شهادة/خطاباً/مستنداً ممسوحاً */
function erCands() { const P = PO(), I = pfIntel(), D = portDoms(); return P.files.filter(f => pfIsImgRec(f) && D.some(d => d.id === f.dom) && f.vd !== 1 && !((I.S[f.id] || {}).K || []).includes('rasmi') && !/شهاد|شكر|خطاب|تعميم|قرار|جدول|كشف|نموذج|خطة|خطه|اعلان|إعلان|بوستر|تصميم|شعار/.test(normName(f.name || ''))); }
let PF_ER = null;
function erGroups() {
  if (RENDERING && RC.er) return RC.er; const P = erCfg(), D = portDoms(), C = erCands(), R = P.files.filter(erIsReport);
  const key = P.files.length + '|' + C.map(f => f.id + f.dom + f.prog + (f.vc ? 'c' : '') + (f.vh ? 'h' : '') + (P.erTag[f.id] || '')).join(',') + '|' + R.length;
  if (PF_ER && PF_ER.k === key) return RENDERING ? (RC.er = PF_ER.v) : PF_ER.v;
  const bins = new Map(), tagged = new Map();
  C.forEach(f => { const tg = P.erTag[f.id]; if (tg) { if (!tagged.has(tg)) tagged.set(tg, []); tagged.get(tg).push(f); return; } const day = erDay(f), k = f.dom + '|' + f.prog + '|' + (day || 'x' + f.id); if (!bins.has(k)) bins.set(k, []); bins.get(k).push(f); });
  const out = [];
  bins.forEach(L => { const par = L.map((_, i) => i), fd = i => par[i] === i ? i : (par[i] = fd(par[i])), T = L.map(erTitle);
    for (let i = 0; i < L.length; i++) for (let j = 0; j < i; j++) { let link = false; if (T[i] && T[j]) link = erTitleSim(T[i], T[j]) >= .5; else link = erVisSim(L[i], L[j]); if (link) par[fd(i)] = fd(j); }
    const G = new Map(); L.forEach((f, i) => { const r = fd(i); if (!G.has(r)) G.set(r, []); G.get(r).push(f); });
    G.forEach(g => { g.sort((a, b) => (pfFT(a) || 0) - (pfFT(b) || 0)); for (let k = 0; k < g.length; k += ER_MAX) out.push(g.slice(k, k + ER_MAX)); }); });
  tagged.forEach(g => out.push(g));
  const res = out.map(F => { const gid = [...F].map(f => f.id).sort()[0], tg = P.erTag[F[0].id]; const id = tg || 'e' + gid, f0 = F[0], d = D.find(z => z.id === f0.dom), p = d && f0.prog >= 0 ? d.pr[f0.prog] : null, day = erDay(f0), t0 = pfFT(f0);
      /* تقرير مكتوب موجود للنشاط نفسه؟ نفس البرنامج وخلال ٧ أيام، أو عنوان مطابق */
      const tt = F.map(erTitle).find(Boolean) || '', cov = R.find(r => (r.dom === f0.dom && r.prog === f0.prog && f0.prog >= 0 && (!t0 || !pfFT(r) || Math.abs(pfFT(r) - t0) <= 7 * 864e5)) || (tt && erTitleSim(tt, (r.name || '').replace(/تقرير/g, '')) >= .8));
      return { id, F, d, p, day, t0, tt, cov, pin: !!tg }; }).filter(g => g.d && (!g.cov || (P.erep[g.id] || {}).st === 'a'));
  res.sort((a, b) => (b.t0 || 0) - (a.t0 || 0)); PF_ER = { k: key, v: res }; if (RENDERING) RC.er = res; return res;
}
/* قاعدة معرفة: أهداف وتوصيات حسب طبيعة النشاط */
const ER_KB = [
  ['صحة', /صح|توعي|تغذي|اسعاف|إسعاف|تدخين|مخدرات|نظافه شخصيه|اسنان|أسنان|نظر|سمع|سمنه|سمنة/, ['رفع الوعي الصحي لدى الطلاب وتعزيز الممارسات الصحية السليمة', 'تعزيز الشراكة مع الجهات الصحية في خدمة الطلاب', 'الوقاية من السلوكيات الصحية الخاطئة'], ['استمرار البرامج التوعوية الصحية بشكل دوري', 'إشراك الأسرة في تعزيز الممارسات الصحية', 'قياس أثر التوعية باستبانة قصيرة للطلاب']],
  ['سلامة', /سلام|اخلاء|إخلاء|دفاع مدني|حريق|طوارئ|امن|أمن/, ['تدريب الطلاب والمنسوبين على إجراءات الأمن والسلامة', 'رفع جاهزية المدرسة للتعامل مع الحالات الطارئة', 'نشر ثقافة السلامة في البيئة المدرسية'], ['تكرار التدريب على الإخلاء خلال العام الدراسي', 'مراجعة خطة الإخلاء ومسارات الطوارئ دورياً', 'توثيق زمن الإخلاء ومقارنته في كل تجربة']],
  ['سلوك', /سلوك|قيم|انضباط|توجيه|ارشاد|إرشاد|تنمر|مواطن|وطني|هويه|هوية|اخلاق|أخلاق/, ['تعزيز القيم والسلوك الإيجابي لدى الطلاب', 'تنمية الانتماء الوطني والمسؤولية', 'الوقاية من السلوكيات غير المرغوبة'], ['تعزيز الطلاب ذوي السلوك المتميز وتكريمهم', 'متابعة الحالات الفردية بالتنسيق مع الأسرة', 'تضمين القيم في الأنشطة الصفية وغير الصفية']],
  ['مناسبة', /اليوم الوطني|يوم التاسيس|يوم التأسيس|احتفال|احتفاء|مناسبه|مناسبة|يوم المعلم|اليوم العالمي|عيد|رمضان/, ['تعزيز الانتماء والاعتزاز بالمناسبات الوطنية والعالمية', 'إتاحة الفرصة للطلاب لإبراز مواهبهم ومشاركاتهم', 'تعزيز التواصل بين المدرسة والمجتمع'], ['توسيع مشاركة الطلاب في التخطيط والتنفيذ', 'توثيق المشاركات المتميزة ونشرها', 'ربط المناسبة بأنشطة تعلم صفية']],
  ['نشاط', /نشاط|مسابق|رحله|رحلة|زياره|زيارة|مسرح|اذاع|إذاع|معرض|رياض|كشاف|تطوع|نادي/, ['تنمية مهارات الطلاب وصقل مواهبهم', 'إثراء الخبرات التعليمية خارج الصف', 'تعزيز روح العمل الجماعي والمنافسة الإيجابية'], ['زيادة عدد المشاركين وتنويع الأنشطة', 'تكريم المتميزين وإبراز مشاركاتهم', 'تقويم النشاط واستطلاع آراء المشاركين']],
  ['تطوير', /دوره|دورة|ورشه|ورشة|تدريب|مجتمع(ات)? التعلم|تطوير مهني|درس تطبيقي|زيارات تبادليه|زيارات تبادلية|لقاء تربوي|رخصه|رخصة/, ['تطوير الممارسات التدريسية والمهنية للمعلمين', 'تبادل الخبرات بين المعلمين', 'نقل أثر التدريب إلى الممارسة الصفية'], ['متابعة نقل أثر التدريب داخل الصفوف', 'استمرار مجتمعات التعلم المهنية بشكل دوري', 'توثيق الممارسات المتميزة ومشاركتها']],
  ['أسرة', /اسر|أسر|اولياء|أولياء|ولي الامر|ولي الأمر|اباء|آباء|امهات|أمهات|شراك|مجتمع/, ['تعزيز الشراكة بين المدرسة والأسرة والمجتمع', 'إطلاع أولياء الأمور على مستوى أبنائهم وبرامج المدرسة', 'توظيف الشراكات في دعم تعلم الطلاب'], ['تنويع قنوات التواصل مع الأسرة', 'جدولة لقاءات دورية مع أولياء الأمور', 'تفعيل اتفاقيات الشراكة بمؤشرات أثر واضحة']],
  ['تحصيل', /اختبار|تحصيل|قدرات|نافس|علاجي|اثرائي|إثرائي|تقويه|تقوية|فاقد|متفوق|تكريم/, ['تحسين مستوى التحصيل الدراسي للطلاب', 'معالجة جوانب الضعف وتعزيز جوانب القوة', 'تحفيز الطلاب نحو التفوق'], ['متابعة تقدم الطلاب بقياسات دورية', 'تكييف الخطط العلاجية وفق نتائج القياس', 'تكريم الطلاب المتقدمين لتحفيز زملائهم']],
  ['تعلم', /تدريس|استراتيج|تعلم|تعليم|درس|صفي|صفيه|تقني|رقمي|مدرستي|مهارات|قراء|كتاب|مكتب/, ['تنويع استراتيجيات التدريس لتحسين نواتج التعلم', 'تنمية مهارات التفكير والتعلم النشط', 'توظيف التقنية في دعم التعلم'], ['تعميم الممارسات المتميزة على المعلمين', 'قياس أثر الاستراتيجية على تعلم الطلاب', 'توثيق التجربة ومشاركتها في مجتمعات التعلم']],
  ['بيئة', /بيئ|نظاف|تشجير|زراع|صيان|تجهيز|معمل|مختبر|فصول|ساحه|ساحة/, ['تهيئة بيئة مدرسية آمنة وجاذبة للتعلم', 'تعزيز المسؤولية تجاه المحافظة على البيئة المدرسية', 'رفع جاهزية المرافق والتجهيزات'], ['استمرار المتابعة الدورية للمرافق', 'إشراك الطلاب في المحافظة على البيئة المدرسية', 'إعداد خطة صيانة وقائية']],
  ['عام', /./, ['تحقيق أهداف المدرسة التربوية والتعليمية', 'تنمية مهارات الطلاب وتعزيز مشاركتهم', 'الإسهام في تحسين جودة الأداء المدرسي'], ['الاستمرار في تنفيذ البرنامج وتطويره', 'قياس الأثر وتوثيقه', 'تعزيز مشاركة الطلاب والمجتمع المدرسي']]
];
const erKind = g => { const s = normName([g.tt, g.p && g.p.t, g.d && g.d.t].filter(Boolean).join(' ')); return ER_KB.find(k => k[1].test(s)) || ER_KB[ER_KB.length - 1]; };
/* التعلم من تقارير المدرسة: أقرب تقرير في المجال — نقتبس عبارات الأهداف والتوصيات فقط إن خلت من الأرقام والأسماء */
function erLearn(g) {
  const P = PO(), R = P.files.filter(f => erIsReport(f) && String(f.txt || '').length > 140), key = [g.tt, g.p && g.p.t].filter(Boolean).join(' ');
  const best = R.map(r => ({ r, s: (r.dom === g.d.id ? .4 : 0) + (r.prog === (g.F[0].prog) && r.dom === g.d.id ? .3 : 0) + erTitleSim(key, (r.name || '') + ' ' + String(r.txt).slice(0, 200)) })).filter(x => x.s >= .55).sort((a, b) => b.s - a.s)[0];
  if (!best) return null; const tx = String(best.r.txt).replace(/\r/g, '');
  const sec = rx => { const m = tx.match(rx); if (!m) return []; const rest = tx.slice(m.index + m[0].length, m.index + m[0].length + 600).split(/(?:الأهداف|الاهداف|التوصيات|المقترحات|وصف|آلية|الية|الإجراءات|الاجراءات|المستفيد|الفئة|الفئه|التاريخ|المنفذ|الشواهد|التوقيع|مدير المدرس)/)[0];
    return rest.split(/\n|•|▪|-\s|\s\d+\s*[-.)]|[؛;]/).map(s => s.replace(/^[\s:.\-–•*▪]+|[\s.،]+$/g, '').trim()).filter(s => s.length >= 10 && s.length <= 120 && !/[0-9٠-٩]/.test(s) && !/الأستاذ|الاستاذ|أ\.|المعلم\s+\S+\s+\S+|الطالب\s+\S+\s+\S+|مدير\s+\S+\s+\S+/.test(s) && /[؀-ۿ]{3}/.test(s)).slice(0, 3); };
  const ob = sec(/(?:الأهداف|الاهداف|أهداف البرنامج|اهداف البرنامج|الهدف العام)\s*[:：]?/), rc = sec(/(?:التوصيات|المقترحات|التوصية)\s*[:：]?/);
  return ob.length || rc.length ? { ob, rc, src: best.r.name } : null;
}
/* المسودة: بيانات فعلية + معرفة — وتعديلاتك فوقها */
function erDraft(g) {
  const P = erCfg(), o = P.erep[g.id] || {}, K = erKind(g), L = erLearn(g), p = g.p || {};
  const who = (p.who || '').trim(), whoN = who && isPersonName(who) ? triName(who) : who;
  let ind = []; try { ind = pfStd().L.filter(x => (x.PR || []).some(z => z.d.id === g.d.id && z.pi === g.F[0].prog)).slice(0, 2).map(x => x.t); } catch (e) { }
  const t = o.t != null ? o.t : (g.tt || (p.t || '').trim() || 'نشاط ' + g.d.t);
  const progT = (p.t || '').trim(), dt = g.t0 ? pfHij(g.t0) : '';
  /* عدد المستفيدين: من البرنامج فقط إن كان هذا تنفيذه الوحيد الموثق — وإلا يُترك لتكمله */
  let ben = ''; try { const nAll = PO().files.filter(f => f.dom === g.d.id && f.prog === g.F[0].prog && pfIsImgRec(f)).length; if (pfBen(p) && nAll === g.F.length) ben = String(pfBen(p)); } catch (e) { }
  const ds0 = `نفّذت المدرسة ${t === progT || !progT ? `«${t}»` : `«${t}» ضمن برنامج «${progT}»`} في مجال «${g.d.t}»${dt ? ` بتاريخ ${dt}` : ''}${whoN ? `، بإشراف ${whoN}` : ''}${(p.tgt || '').trim() ? `، واستهدف ${p.tgt.trim()}` : ''}. وتعرض الصور المرفقة جانباً من التنفيذ${g.F.length > 1 ? ` في ${g.F.length === 2 ? 'لقطتين' : g.F.length + ' لقطات'}` : ''}.${(p.imp || '').trim() ? ' ' + p.imp.trim().replace(/([^.!؟])$/, '$1.') : ''}`;
  return { t, prog: progT, dom: g.d.t, ind, dt, who: o.who != null ? o.who : whoN, tgt: o.tgt != null ? o.tgt : (p.tgt || '').trim(), ben: o.ben != null ? o.ben : ben,
    ob: o.ob != null ? o.ob : (L && L.ob.length >= 2 ? L.ob : K[2]).join('\n'), ds: o.ds != null ? o.ds : ds0, rc: o.rc != null ? o.rc : (L && L.rc.length >= 2 ? L.rc : K[3]).join('\n'),
    cap: g.F.map((f, i) => (o.cap || {})[f.id] != null ? o.cap[f.id] : (erTitle(f) || t)), src: L ? L.src : '', st: o.st || 'd' };
}
/* صفحة التقرير الرسمية (A4) */
async function erImgs(g, max) { const U = {}; for (const f of g.F) { let u = PF_MED[f.id]; if (!u) { try { u = await pfImgData(f.id, max || 1100); } catch (e) { } } if (!u) u = pfAnyImg(f.id); U[f.id] = u || ''; } return U; }
function erPage(g, U) {
  const r = erDraft(g), n = g.F.length, cols = n === 1 ? 1 : n <= 4 ? 2 : 3, hmm = n === 1 ? 88 : n <= 2 ? 58 : n <= 4 ? 44 : 38, wpx = cols === 1 ? 520 : cols === 2 ? 300 : 200, hpx = Math.round(wpx * hmm / (cols === 1 ? 160 : cols === 2 ? 82 : 54));
  const kv = (a, b) => [L(a, { w: '24%', st: 'white-space:nowrap' }), { v: b ? esc(b) : '<span style="color:#94a3b8">' + dots(30) + '</span>', al: 'right' }];
  const li = s => s.split('\n').map(z => z.trim()).filter(Boolean).map(z => `<li>${esc(z)}</li>`).join('') || `<li>${dots(60)}</li>`;
  const img = (f, i) => `<td style="width:${Math.round(100 / cols)}%;text-align:center;vertical-align:top;padding:4px"><img src="${U[f.id] || ''}" width="${wpx}" height="${hpx}" style="width:100%;height:${hmm}mm;object-fit:cover;border-radius:6px;border:1px solid #cbd5e1"><div style="font-size:9pt;color:#334155;margin-top:2px">${esc(r.cap[i] || '')}</div></td>`;
  const rows = []; for (let i = 0; i < n; i += cols) rows.push(`<tr>${g.F.slice(i, i + cols).map((f, k) => img(f, i + k)).join('')}</tr>`);
  return title('تقرير تنفيذ', esc(S.s.school || '')) + T([kv('البرنامج / النشاط', r.t), ...(r.prog && r.prog !== r.t ? [kv('البرنامج الأم', r.prog)] : []), kv('المجال', r.dom), ...(r.ind.length ? [kv('المؤشر المرتبط', r.ind.join(' — '))] : []), kv('تاريخ التنفيذ', r.dt), kv('المنفّذ / المشرف', r.who), kv('الفئة المستهدفة', r.tgt), kv('عدد المستفيدين', r.ben)]) + sp(6)
    + `<p class="txt" style="margin:4px 0"><b>الأهداف:</b></p><ul class="txt" style="margin:0 18px 4px 0">${li(r.ob)}</ul><p class="txt" style="margin:4px 0"><b>وصف التنفيذ:</b> ${esc(r.ds)}</p>`
    + `<p class="txt" style="margin:6px 0 2px"><b>الشواهد المصوّرة:</b></p><table width="100%" style="border-collapse:collapse">${rows.join('')}</table>`
    + `<p class="txt" style="margin:6px 0 2px"><b>التوصيات:</b></p><ul class="txt" style="margin:0 18px 4px 0">${li(r.rc)}</ul>` + sp(8) + sigs([['المنفّذ', r.who || ''], ['مدير المدرسة', S.s.principal || '']]);
}
async function erOut(L, o) { if (!L.length) return toast('لا توجد تقارير معتمدة بعد — اعتمد التقارير أولاً', true); toast('⏳ أجهّز الصور بدقة عالية…'); const pages = []; for (const g of L) pages.push(erPage(g, await erImgs(g))); return pfOut([{ land: false, pages }], fname(L.length === 1 ? 'تقرير ' + erDraft(L[0]).t : 'تقارير التنفيذ'), o); }
/* بطاقة المراجعة */
let ER_OPEN = '';
function portErCard() {
  const G = erGroups(), P = erCfg(); setTimeout(() => erVisRun(erCands()), 300);
  if (!G.length) return '<p class="pf-hint">✅ كل الشواهد المصوّرة مغطاة بتقارير مكتوبة. عند رفع صور نشاط بلا تقرير سيُجهَّز تقريرها هنا تلقائياً.</p>';
  const A = G.filter(g => (P.erep[g.id] || {}).st === 'a'), X = G.filter(g => (P.erep[g.id] || {}).st === 'x'), Dr = G.filter(g => !['a', 'x'].includes((P.erep[g.id] || {}).st));
  const TH = P.thumbs || {}, th = f => (TH[f.id] || [])[0] || PF_MED[f.id] || '';
  const row = g => { const r = erDraft(g), st = r.st, op = ER_OPEN === g.id;
    return `<div class="erc ${st === 'a' ? 'ok' : st === 'x' ? 'off' : ''}${op ? ' op' : ''}" style="--c:${g.d.c}"><div class="erc-h"><div class="erc-th">${g.F.map(f => `<img src="${th(f)}" alt="" loading="lazy">`).join('')}</div><div class="erc-m"><b>${esc(r.t)}</b><small>${esc(g.d.t)}${r.dt ? ' · ' + r.dt : ' · بلا تاريخ'} · ${g.F.length === 1 ? 'صورة واحدة' : g.F.length === 2 ? 'صورتان' : g.F.length + ' صور'}${r.src ? ' · 📚 بأسلوب تقرير «' + esc(pfStdCut(String(r.src).replace(/\.[^.]+$/, ''), 26)) + '»' : ''}</small></div>
      <span class="erc-st">${st === 'a' ? '✅ معتمد' : st === 'x' ? 'مرفوض' : '📝 مسودة'}</span></div>
      <div class="acts wrap erc-a">${st !== 'a' ? `<button type="button" class="btn sm pri" data-er="ok" data-id="${g.id}">✅ اعتماد</button>` : `<button type="button" class="btn sm ghost" data-er="un" data-id="${g.id}">↩ إلغاء الاعتماد</button>`}<button type="button" class="btn sm" data-er="pv" data-id="${g.id}">👁 معاينة</button><button type="button" class="btn sm ghost" data-er="ed" data-id="${g.id}">${op ? '▴ إغلاق' : '✏️ تعديل'}</button>${st !== 'x' ? `<button type="button" class="btn sm ghost" data-er="x" data-id="${g.id}">✕ رفض</button>` : `<button type="button" class="btn sm ghost" data-er="un" data-id="${g.id}">↩ استرجاع</button>`}</div>
      ${op ? `<div class="erc-f">${[['t', 'عنوان النشاط', r.t], ['who', 'المنفّذ / المشرف', r.who], ['tgt', 'الفئة المستهدفة', r.tgt], ['ben', 'عدد المستفيدين', r.ben]].map(([k, l, v]) => `<label>${l}<input class="in" data-erf="${k}" data-id="${g.id}" value="${esc(v || '')}"${k === 'ben' ? ' inputmode="numeric"' : ''}></label>`).join('')}
        ${[['ob', 'الأهداف (سطر لكل هدف)', r.ob], ['ds', 'وصف التنفيذ', r.ds], ['rc', 'التوصيات (سطر لكل توصية)', r.rc]].map(([k, l, v]) => `<label>${l}<textarea class="in" rows="3" data-erf="${k}" data-id="${g.id}">${esc(v || '')}</textarea></label>`).join('')}
        <div class="erc-ph">${g.F.map((f, i) => `<div><img src="${th(f)}" alt=""><input class="in" data-erc="${f.id}" data-id="${g.id}" value="${esc(r.cap[i] || '')}" placeholder="وصف الصورة">${g.F.length > 1 ? `<button type="button" class="btn sm ghost" data-er="split" data-id="${g.id}" data-f="${f.id}" title="فصلها في تقرير مستقل">✂️ فصل</button>` : ''}</div>`).join('')}</div>
        <div class="acts wrap">${(() => { const near = G.filter(z => z !== g && z.d.id === g.d.id && (P.erep[z.id] || {}).st !== 'x').slice(0, 6); return near.length ? `<select class="in" data-erm="${g.id}"><option value="">🔗 دمج مع تقرير آخر في المجال…</option>${near.map(z => `<option value="${z.id}">${esc(pfStdCut(erDraft(z).t, 40))}${z.day ? ' · ' + (z.t0 ? pfHij(z.t0) : '') : ''}</option>`).join('')}</select>` : ''; })()}<button type="button" class="btn sm ghost" data-er="rs" data-id="${g.id}">🪄 إعادة الصياغة الآلية</button></div>
        <p class="hint">لا يُكتب رقم أو اسم أو تاريخ لم تُدخله أنت أو تثبته بيانات الشاهد؛ الحقل الفارغ يظهر في التقرير سطراً للإكمال.</p></div>` : ''}</div>`; };
  return `<p class="hint">تقرير تنفيذ رسمي يُجهَّز آلياً لكل نشاط مصوّر ليس له تقرير مكتوب: الصور تُجمع في تقرير واحد فقط إن كانت من البرنامج نفسه واليوم نفسه وبينها صلة مؤكدة (عنوان متقارب أو تشابه بصري)، وإلا فصلت. يُبنى من بياناتك وبأسلوب تقارير مدرستك، ويبقى مسودة حتى تعتمده.</p>
    <div class="erk"><span><b>${Dr.length}</b> مسودة</span><span class="ok"><b>${A.length}</b> معتمد</span>${X.length ? `<span><b>${X.length}</b> مرفوض</span>` : ''}</div>
    <div class="acts wrap">${Dr.length ? `<button type="button" class="btn sm ghost" data-er="pvall">👁 معاينة كل المسودات</button><button type="button" class="btn sm pri" data-er="okall">✅ اعتماد الكل بعد المراجعة</button>` : ''}${A.length ? `<button type="button" class="btn sm" data-er="out" data-o="pdf">📄 PDF المعتمدة</button><button type="button" class="btn sm" data-er="out" data-o="word">📝 Word</button>` : ''}</div>
    <div class="erl">${[...Dr, ...A, ...X].slice(0, 60).map(row).join('')}</div>`;
}
const erRe = () => { PF_ER = null; save(); const y = scrollY; render(); scrollTo(0, y); };
const erPin = g => { const P = erCfg(); g.F.forEach(f => { P.erTag[f.id] = g.id; }); };
document.addEventListener('click', async e => { const b = e.target.closest('button[data-er]'); if (!b || TAB !== 'port') return; const a = b.dataset.er, P = erCfg(), G = erGroups(), g = G.find(z => z.id === b.dataset.id), set = (id, k, v) => { P.erep[id] = P.erep[id] || {}; P.erep[id][k] = v; };
  if (a === 'ok' && g) { set(g.id, 'st', 'a'); erPin(g); erRe(); return toast('✅ اعتُمد التقرير — وسيظهر في ملف الإنجاز'); }
  if (a === 'un' && g) { set(g.id, 'st', 'd'); erRe(); return; }
  if (a === 'x' && g) { set(g.id, 'st', 'x'); erPin(g); erRe(); return toast('رُفض التقرير — لن يظهر في الملف'); }
  if (a === 'ed') { ER_OPEN = ER_OPEN === b.dataset.id ? '' : b.dataset.id; const y = scrollY; render(); scrollTo(0, y); return; }
  if (a === 'rs' && g) { const o = P.erep[g.id] || {}; P.erep[g.id] = { st: o.st }; erRe(); return toast('🪄 أُعيدت الصياغة من البيانات'); }
  if (a === 'split' && g) { const f = g.F.find(z => z.id === b.dataset.f); if (!f) return; erPin(g); P.erTag[f.id] = 'e' + f.id + 's'; erRe(); return toast('✂️ فُصلت الصورة في تقرير مستقل'); }
  if (a === 'okall') { const L = G.filter(z => !['a', 'x'].includes((P.erep[z.id] || {}).st)); L.forEach(z => { set(z.id, 'st', 'a'); erPin(z); }); erRe(); return toast(`✅ اعتُمد ${L.length === 1 ? 'تقرير واحد' : L.length === 2 ? 'تقريران' : L.length + ' تقارير'}`); }
  if (a === 'pv' && g) return erOut([g], 'pv');
  if (a === 'pvall') return erOut(G.filter(z => !['a', 'x'].includes((P.erep[z.id] || {}).st)), 'pv');
  if (a === 'out') return erOut(G.filter(z => (P.erep[z.id] || {}).st === 'a'), b.dataset.o); });
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset) return; const P = erCfg();
  if (el.dataset.erm) { const G = erGroups(), g = G.find(z => z.id === el.dataset.erm), h = G.find(z => z.id === el.value); if (!g || !h) return; if (g.F.length + h.F.length > ER_MAX) { el.value = ''; return toast(`لا يتسع التقرير لأكثر من ${ER_MAX} صور`, true); } erPin(g); h.F.forEach(f => { P.erTag[f.id] = g.id; }); erRe(); return toast('🔗 دُمج التقريران'); } });
document.addEventListener('input', e => { const el = e.target; if (TAB !== 'port' || !el.dataset || !(el.dataset.erf || el.dataset.erc)) return; const P = erCfg(), id = el.dataset.id; P.erep[id] = P.erep[id] || {};
  if (el.dataset.erf) P.erep[id][el.dataset.erf] = el.value; else { P.erep[id].cap = P.erep[id].cap || {}; P.erep[id].cap[el.dataset.erc] = el.value; }
  clearTimeout(window.ER_T); window.ER_T = setTimeout(() => save(), 500); });
/* شرائح ملف الإنجاز: تقرير معتمد لكل صفحة (أفقية) */
function portErSlides() {
  const P = erCfg(), G = erGroups().filter(g => (P.erep[g.id] || {}).st === 'a'); if (!G.length) return [];
  const TH = P.thumbs || {}, src = f => PF_MED[f.id] || (PF_HI[f.id] || [])[0] || (TH[f.id] || [])[0] || '';
  return G.map(g => { const r = erDraft(g), n = g.F.length, li = s => s.split('\n').map(z => z.trim()).filter(Boolean).slice(0, 3).map(z => `<li>${esc(z)}</li>`).join('');
    return `<h2 class="ps-h">${esc(pfStdCut(r.t, 60))}</h2><p class="ps-sub">${esc(r.dom)}${r.dt ? ' · ' + r.dt : ''}${r.who ? ' · ' + esc(r.who) : ''}${r.ben ? ' · المستفيدون: ' + esc(r.ben) : ''}</p>
      <div class="per"><div class="per-g n${n}">${g.F.map((f, i) => `<figure><img src="${src(f)}" alt=""><figcaption>${esc(pfStdCut(r.cap[i] || '', 40))}</figcaption></figure>`).join('')}</div>
      <div class="per-t">${r.ind.length ? `<p class="per-i">🎯 ${esc(r.ind.join(' — '))}</p>` : ''}<h4>الأهداف</h4><ul>${li(r.ob)}</ul><h4>وصف التنفيذ</h4><p>${esc(pfStdCut(r.ds, 330))}</p><h4>التوصيات</h4><ul>${li(r.rc)}</ul></div></div>`; });
}
/* الربط */
{ const s = PF_STG.find(z => z.k === 'ev'); if (s && !s.cards.includes('erep')) s.cards.splice(s.cards.indexOf('files') + 1, 0, 'erep'); }
if (!PF_SECS.some(z => z[0] === 'erep')) { const i = PF_SECS.findIndex(z => z[0] === 'rep'); PF_SECS.splice(i < 0 ? PF_SECS.length : i + 1, 0, ['erep', 'تقارير التنفيذ المعتمدة']); }
if (!PF_ORD.some(z => z[0] === 'erep')) { const i = PF_ORD.findIndex(z => z[0] === 'rep'); PF_ORD.splice(i < 0 ? PF_ORD.length - 1 : i + 1, 0, ['erep', 'تقارير التنفيذ']); }
if (typeof portCards12 === 'function') { const _c18 = portCards12; portCards12 = function (st, map, card) { _c18.apply(this, arguments); if (st === 'ev') { let n = 0; try { const P = erCfg(); n = erGroups().filter(g => !['a', 'x'].includes((P.erep[g.id] || {}).st)).length; } catch (e) { }
  map.erep = card('erep', '📝 تقارير التنفيذ للشواهد المصوّرة' + (n ? ` <small class="pnv-n" style="background:#0ea5e9">${n}</small>` : ''), portErCard(), 'تقرير رسمي بالصور والعنوان لكل نشاط بلا تقرير — يُجهَّز آلياً ويُعتمد منك'); } }; }
