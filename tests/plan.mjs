// فحص آلي لاستمارة المدرسة (2) — المتابعة والأثر والدليل والمجالات الخمسة وأمان البيانات.
// يُشغَّل محلياً:  node tests/plan.mjs   (يتطلب playwright، و xlsx اختيارياً للعمل دون اتصال)
// يعتمد على خطة تجريبية عامة تُولَّد داخل الاختبار — لا بيانات مدرسية حقيقية.
import { chromium } from 'playwright';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'site');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.startsWith('/api/')) { r.writeHead(503); return r.end('{}'); } if (u.endsWith('/')) u += 'index.html'; const f = path.join(ROOT, u); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MT[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const BASE = 'http://localhost:' + srv.address().port;
let XLSX_LOCAL = null; for (const base of [process.cwd(), path.join(ROOT, '..')]) { try { XLSX_LOCAL = createRequire(path.join(base, 'x.js')).resolve('xlsx/dist/xlsx.full.min.js'); break; } catch (e) { } }
if (!XLSX_LOCAL) try { XLSX_LOCAL = createRequire(import.meta.url).resolve('xlsx/dist/xlsx.full.min.js'); } catch (e) { }
const fails = []; const ok = m => console.log('✓', m); const bad = m => { fails.push(m); console.log('✗', m); }; const chk = (c, m) => c ? ok(m) : bad(m);
// خطة تجريبية: 15 مبادرة عامة على المجالات الخمسة (نصوص عامة لا تخص مدرسة)
const PLAN = [
 ['التطوير المهني','متابعة الخطة التشغيلية وخطة التحسين','مراجعة شهرية للإنجاز؛ اجتماع لجنة التميز','لوحة متابعة؛ اجتماعات مراجعة','الفصل الأول','لجنة التميز','إنجاز 90% من الإجراءات المستحقة في موعدها'],
 ['البيئة المدرسية','الأمن والسلامة والصيانة والنظافة','جولة سلامة أسبوعية؛ سجل بلاغات','جولات؛ قوائم فحص','الفصل الأول','وكيل المدرسة؛ الموجه الطلابي','إغلاق 90% من البلاغات في موعدها'],
 ['البيئة المدرسية','ملاءمة المرافق والخدمات المساندة وإتاحتها','حصر الاحتياجات؛ معالجة العوائق','جولات تشخيص؛ خطة تجهيز مرحلية','الفصل الأول','وكيل المدرسة','معالجة 80% من العوائق القابلة للحل'],
 ['التوجيه الطلابي','الشراكة المجتمعية ومشاركة الأسرة','لقاءات أولياء الأمور؛ برامج أسرية','لقاءات أسرية؛ شراكات تعليمية','الفصل الأول','الموجه الطلابي','تنفيذ برنامجين أسريين'],
 ['التدريس','تكافؤ فرص التعلم والاستجابة للفروق الفردية','اختبار تشخيصي؛ خطط دعم فردية','تعليم متمايز؛ مهام متدرجة','الفصل الأول','فرق المواد','تحسن مستوى مهارة مستهدفة لدى 70% من المستفيدين'],
 ['التدريس','تنويع استراتيجيات التدريس وربط التعلم بالحياة','زيارات تبادلية؛ دروس تطبيقية','زيارات تبادلية؛ مهام تطبيقية','الفصل الأول','فرق المواد','تحقق التنويع في 80% من الدروس الملاحظة'],
 ['نواتج التعلم','المهارات القرائية والعددية الأساسية','اختبار تشخيصي؛ مجموعات علاجية','مجموعات علاجية؛ تعليم الأقران','الفصل الأول','لجنة التحصيل الدراسي','ارتفاع نسبة الإتقان 15 نقطة مئوية'],
 ['التدريس','مهارات التفكير العليا والبحث والتعلم الذاتي','مهام تفكير عليا؛ مشروع بحثي','تعلم بالمشروعات','الفصل الأول','فرق المواد','تحسن الأداء لدى 70% من العينة'],
 ['التدريس','المهارات الرقمية والتعلم الإلكتروني','مهام رقمية عبر المنصة','مشروعات رقمية؛ تعلم مدمج','الفصل الأول','رائد التقنية','إنجاز المهمة الرقمية لدى 80% من الطلاب'],
 ['نواتج التعلم','تنويع التقويم والتغذية الراجعة','بطاقات خروج؛ اختبارات قصيرة','بطاقات خروج؛ تقويم ذاتي وأقران','الفصل الأول','فرق المواد','ظهور الاستجابة للتغذية الراجعة في 80% من العينة'],
 ['التوجيه الطلابي','دافعية التعلم والبرامج الداعمة للسلوك','لوحة شرف؛ برنامج تحفيزي','صوت الطالب؛ تعزيز إيجابي','الفصل الأول','الموجه الطلابي','ارتفاع الدافعية الإيجابية 10 نقاط مئوية'],
 ['النشاط الطلابي','اكتشاف المواهب والبرامج الإثرائية غير الصفية','استبانة ميول؛ أندية','أندية علمية وثقافية وتقنية','الفصل الأول','رائد النشاط','إنتاج عمل مقوم لدى 80% من المشاركين'],
 ['التطوير المهني','نقل أثر التطوير المهني إلى الصف ودعم الترخيص','مجتمعات تعلم مهنية؛ متابعة التطبيق','تدريب تطبيقي؛ تأمل مهني','الفصل الأول','منسق التطوير المهني','تطبيق ممارسة محسنة لدى 80% من المعلمين'],
 ['نواتج التعلم','التحصيل الدراسي والاستعداد لاختبارات القدرات','اختبار محاكٍ؛ حصص مراجعة','مسائل استدلال؛ اختبارات متكافئة','الفصل الأول','لجنة التحصيل الدراسي','ارتفاع نسبة الإتقان 15 نقطة مئوية'],
 ['النشاط الطلابي','استدامة التميز ونقل الممارسات الفاعلة','توثيق ممارسة ناجحة؛ مراجعة المؤشرات','مراجعة فصلية؛ تعلم أقران','الفصل الأول','لجنة التميز','نقل ممارستين ناجحتين وتوثيق أثرهما']];
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
await ctx.route(/fonts\.g/, r => r.abort());
if (XLSX_LOCAL) await ctx.route(/xlsx.*\.js/, r => r.fulfill({ path: XLSX_LOCAL, contentType: 'application/javascript' }));
await ctx.route(/\/api\/sync\?svt=/, r => r.fulfill({ status: 200, body: '{"ok":true}', contentType: 'application/json' }));
await ctx.route(/\/api\/sync\?svq=/, r => { const ts = new URL(r.request().url()).searchParams.get('svq').split(','); const o = {}; ts.forEach((t, i) => o[t] = { n: 8, dist: i ? [[0,0,1,3,4],[0,0,1,4,3]] : [[1,3,2,1,1],[2,2,2,1,1]] }); r.fulfill({ status: 200, body: JSON.stringify(o), contentType: 'application/json' }); });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.addInitScript(() => { localStorage.setItem('balat-exams-v1-code', 'TEST'); localStorage.setItem('ipf2.importX', '1'); });
await p.goto(`${BASE}/plan/`); await p.waitForTimeout(2000);
// ١) رفع خطة المشرف
const n = await p.evaluate(async (PLAN) => { await LIBX.load('xlsx'); const H = ['المجال','العنصر / المكون / العملية المراد تحسينها','إجراءات التحسين','أساليب وطرق التحسين','مدة الإنجاز','لجان المدرسة','مؤشر القياس والمستهدف التشغيلي'];
  const ws = XLSX.utils.aoa_to_sheet([H, ...PLAN.map((r, i) => [r[0], String(i + 1).padStart(2, '0') + ' ' + r[1], ...r.slice(2)])]), wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'خطة'); const buf = XLSX.write(wb, { type: 'array', bookType: 'xlsx' });
  document.querySelector('#schFile').onchange({ target: { files: [new File([buf], 'plan.xlsx')], value: '' } }); await new Promise(r => setTimeout(r, 3000)); return SCHOOL.items.length; }, PLAN);
chk(n === 15, `رفع خطة المشرف: ${n} مبادرة`);
await p.evaluate(() => document.querySelectorAll('.ov.on').forEach(o => o.classList.remove('on')));
chk(await p.evaluate(() => document.body.classList.contains('deep-off')), 'الصفحة قصيرة: الاستمارة التفصيلية مطوية على الجوال');
// ٢) التعبئة التلقائية: المجالات الخمسة + رسالة + تراجع
await p.evaluate(() => document.querySelector('#bSmart').click()); await p.waitForTimeout(1200);
chk(await p.evaluate(() => IPF_FU.five().length === 0), 'التعبئة التلقائية تشمل المجالات الخمسة');
chk(/الاستمارة جاهزة/.test(await p.evaluate(() => document.querySelector('#toast').innerText)), 'رسالة ختامية واحدة بعد التعبئة');
await p.evaluate(() => document.querySelector('#toast .tundo').click()); await p.waitForTimeout(400);
chk(await p.evaluate(() => IPF_QA.rows().every(r => !String(r.el || '').trim())), 'زر التراجع يعيد الاستمارة كما كانت');
// ٣) اللصق ناقص مجالاً ← يُكمَل
await p.evaluate(() => { document.querySelector('#bPaste').click(); const t = document.querySelector('#pasteTx'); t.value = 'زيارات المعلمين في الحصص\nالانضباط المدرسي والالتزام بالزي الرسمي\nحصص النشاط المفعلة في الذكاء الاصطناعي\nتطبيق مجتمعات التعلم المهنية لتطوير المعلمين'; t.dispatchEvent(new Event('input')); });
await p.waitForTimeout(600); await p.evaluate(() => document.querySelector('#bApplyPaste').click()); await p.waitForTimeout(900);
chk(await p.evaluate(() => IPF_FU.five().length === 0), 'اللصق يُكمل المجال الناقص (نواتج التعلم)');
chk(await p.evaluate(() => IPF_QA.rows().every(r => !String(r.proc || '').split('\n').some((l, i, L) => /^الشواهد:/.test(l) && L.slice(i + 1).some(x => x.trim() && !/^الشواهد:/.test(x))))), 'سطر الشواهد في آخر الإجراءات');
chk(await p.evaluate(() => new Set(IPF_QA.rows().map(r => r.comm)).size > 1), 'لجان المدرسة تختلف حسب المجال (من الخطة)');
// ٤) الطيّ والصفحة القصيرة
await p.evaluate(() => document.querySelector('#guide [data-gd=edit]')?.click()); await p.waitForTimeout(300);
chk(await p.evaluate(() => !document.body.classList.contains('deep-off')), '«تعديل سطر» يفتح الاستمارة التفصيلية');
// ٥) المتابعة: الأقسام والأثر والتوصيات والدليل
await p.evaluate(() => document.querySelector('#bFU').click()); await p.waitForTimeout(500);
chk(await p.evaluate(() => document.querySelectorAll('#fuTabs [data-ft]:not([hidden])').length === 3), 'نافذة المتابعة: ثلاثة تبويبات في قسم الأسبوع');
chk(await p.evaluate(() => IPF_FU.recs().length >= 3), 'توصيات الأسبوع');
{ const gd = await p.evaluate(() => IPF_FU.gdom()); const be = gd.find(g => g[0] === 'البيئة المدرسية');
  chk(be && be[1].includes('02') && be[1].includes('03') && !gd.some(g => g[0] === 'التوجيه الطلابي' && g[1].includes('02')), 'الدليل يعرض مجال المبادرة كما في خطة المشرف (البيئة المدرسية لـ 02 و03)'); }
const g = await p.evaluate(() => IPF_FU.guide('07')); chk(g.length >= 8 && g.some(x => x.src.includes('sup')) && g.some(x => x.src.includes('sug')), `دليل الأنشطة: ${g.length} نشاطاً للمبادرة 07`);
chk(g.every(x => x.t.split(' ').length >= 3), 'صياغة كاملة لكل الأنشطة (لا كلمات مقتضبة)');
await p.evaluate(() => document.querySelector('#fuGrp [data-fg=k]').click()); await p.waitForTimeout(300);
await p.evaluate(() => { const c = document.querySelector('[data-kk="05"]'); const set = (f, v) => { const i = c.querySelector(`[data-kf="${f}"]`); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }; set('postA', '15'); set('postN', '20'); set('from', 'سجل المتابعة'); });
await p.waitForTimeout(500); chk(await p.evaluate(() => IPF_FU.kpi('05').res === true), 'قياس الأثر: عدد من عدد (15 من 20 ≥ 70%) ✅');
await p.evaluate(() => document.querySelector('[data-kk="11"] [data-fua=svmk][data-ph=pre]').click()); await p.waitForTimeout(500);
await p.evaluate(() => document.querySelector('[data-kk="11"] [data-fua=svmk][data-ph=post]').click()); await p.waitForTimeout(500);
await p.evaluate(() => document.querySelector('[data-kk="11"] [data-fua=svpull]').click()); await p.waitForTimeout(800);
const k11 = await p.evaluate(() => IPF_FU.kpi('11')); chk(k11.pre !== null && k11.post !== null && k11.res === true, `الاستبانة القبلية والبعدية: ${k11.pre}% ← ${k11.post}%`);
const ind = await p.evaluate(() => IPF_FU.ind()); chk(ind.meas >= 2 && ind.imp !== null, `مؤشرا التنفيذ والأثر: تنفيذ ${ind.exe}% · أثر ${ind.imp}%`);
await p.evaluate(() => { document.querySelector('#fuGrp [data-fg=w]').click(); document.querySelector('#fuPvBtn').click(); }); await p.waitForTimeout(800);
chk(await p.evaluate(() => document.querySelectorAll('#fuWrap .sheet').length >= 3), 'تقرير المشرف يُبنى بصفحاته');
// ٦) تصحيح نص خطة تميز المستخرج من PDF
const fx = await p.evaluate(() => IPF_FU.fix('إجراءات التحسني في املدرسة لتعزيز التمزي'));
chk(fx === 'إجراءات التحسين في المدرسة لتعزيز التميز', 'تصحيح الحروف المقلوبة في PDF تميز: ' + fx);
const pr = await p.evaluate(() => IPF_FU.parse(['تعزز المدرسة مشاركة الأسرة في تعلم أبنائهم.الإجراء 1', 'إجراءات التحسين', 'إعداد خطة للتواصل مع الأسرة عقد لقاءات دورية مع أولياء الأمور', 'آليات تنفيذ إجراءات التحسين', 'مجلس أولياء الأمور – رسائل تواصل', 'مسؤولية التنفيذ', 'مدير المدرسة – الموجه الطلابي']));
chk(pr.length === 1 && pr[0].procs.length === 2 && pr[0].mech.length === 2 && pr[0].resp.length === 2, 'قراءة إجراءات خطة تميز وآلياتها ومسؤوليها');
// ٧) النسخ الاحتياطية التلقائية
await p.evaluate(() => IPF_FU.bkSnap('اختبار')); await p.waitForTimeout(500);
chk((await p.evaluate(() => IPF_FU.bkAll())).length >= 1, 'نسخة احتياطية تلقائية على الجهاز');
{ await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await p.waitForTimeout(300); const sm = await p.evaluate(() => { try { return JSON.parse(localStorage.getItem('ipf2.sum')); } catch (e) { return null; } });
  chk(sm && sm.n > 0 && sm.c && Object.values(sm.c).reduce((a, b) => a + b, 0) === sm.n && !JSON.stringify(sm).match(/[\u0600-\u06FF]{12,}/), 'ملخص الخطة للوحة المدير (أرقام فقط)'); }
chk(errs.length === 0, 'لا أخطاء برمجية' + (errs.length ? ': ' + errs.join(' | ') : ''));
// ٨) شريط التحديث
const p2 = await ctx.newPage(); await p2.route(/\/plan\/\?pv=/, r => r.fulfill({ body: fs.readFileSync(path.join(ROOT, 'plan/index.html'), 'utf8').replace(/<meta name="pv" content="[^"]*">/, '<meta name="pv" content="x-new">'), contentType: 'text/html' }));
await p2.goto(`${BASE}/plan/`); await p2.waitForTimeout(5500); chk(await p2.evaluate(() => !!document.querySelector('.upd-bar')), 'شريط «يتوفر تحديث» عند صدور نسخة أحدث');
await b.close(); srv.close();
console.log(fails.length ? `\n${fails.length} مشكلة` : '\nكل فحوص الاستمارة ناجحة ✓'); process.exit(fails.length ? 1 : 0);
