/* ===== 🎙️ المساعد الإداري الصوتي: تتكلم أو تكتب أمراً بالعربية فتنفّذه المنصة وتجيبك بصوت ===== */
var VX = { on: false, rec: null, busy: false, last: null };
const VX_EX = ['سجّل غياب المعلم …', 'من الاحتياط الآن؟', 'من الغائبون اليوم؟', 'ألغِ غياب …', 'أين لجنة الطالب …', 'كم عدد طلاب الصف الثالث؟', 'من ملاحظ لجنة 5؟', 'افتح يوم الاختبار', 'اطبع كشف المناداة'];
function vxN(s) { return normName(String(s || '')).replace(/[؟?!.,،]/g, ' ').replace(/\s+/g, ' ').trim(); }
function vxSpeak(t) { try { if (!('speechSynthesis' in window) || !vxVoiceOn()) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(t).replace(/[«»•✓⚠️🎙️]/g, '')); u.lang = 'ar-SA'; const v = speechSynthesis.getVoices().find(x => /^ar/i.test(x.lang)); if (v) u.voice = v; u.rate = 1.02; speechSynthesis.speak(u); } catch (e) { } }
function vxVoiceOn() { try { return localStorage.getItem(LS_KEY + '-vxsp') !== '0'; } catch (e) { return true; } }
/* أفضل تطابق لاسم من قائمة: بالكلمات المشتركة وبداياتها */
function vxBest(q, list) { const qw = vxN(q).split(' ').filter(w => w.length > 1 && !/^(ال)?(معلم|المعلم|استاذ|الاستاذ|أ|طالب|الطالب|غياب|غائب)$/.test(w)); if (!qw.length) return null; let best = null, bs = 0;
  list.forEach(n => { const nw = vxN(n).split(' '); let s = 0; qw.forEach((w, i) => { const hit = nw.findIndex(x => x === w || (w.length >= 3 && (x.startsWith(w) || w.startsWith(x) && x.length >= 3))); if (hit >= 0) s += (hit === i ? 3 : 2); }); if (s > bs) { bs = s; best = n; } });
  return bs >= Math.min(4, qw.length * 2) ? best : null; }
function vxTeachers() { try { return [...new Set([...(typeof ttNames === 'function' ? ttNames() : []), ...tchAll()])]; } catch (e) { return S.teachers || []; } }
function vxPName(p) { return ['', 'الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة'][p] || p; }
function vxNum(s) { const m = /(\d+)/.exec(String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))); if (m) return +m[1]; const W = { 'اول': 1, 'الاول': 1, 'ثاني': 2, 'الثاني': 2, 'ثالث': 3, 'الثالث': 3, 'رابع': 4, 'الرابع': 4, 'خامس': 5, 'الخامس': 5, 'سادس': 6, 'السادس': 6, 'سابع': 7, 'السابع': 7, 'ثامن': 8, 'الثامن': 8, 'واحد': 1, 'اثنين': 2, 'ثلاثه': 3, 'اربعه': 4, 'خمسه': 5, 'سته': 6, 'سبعه': 7, 'ثمانيه': 8, 'تسعه': 9, 'عشره': 10 }; for (const w of vxN(s).split(' ')) if (W[w]) return W[w]; return null; }
function vxCan(k) { return typeof roleAllows !== 'function' || roleAllows(k); }
/* المحرّك: يفهم الأمر ويعيد {t:نص الإجابة, ok, go?} */
function vxRun(raw) {
  const q = vxN(raw); if (!q) return { t: 'لم أسمع شيئاً — حاول مرة أخرى.' };
  const iso = todayIso(), wd = typeof wdOf === 'function' ? wdOf(iso) : -1;
  // مساعدة
  if (/^(مساعده|ماذا تستطيع|وش تقدر|الاوامر)/.test(q)) return { t: 'أستطيع: تسجيل غياب معلم أو إلغاءه، معرفة الاحتياط الآن والغائبين، البحث عن لجنة طالب، أعداد الطلاب، ملاحظ أي لجنة، فتح أي قسم، وطباعة أي نموذج.', ok: 1 };
  // إلغاء غياب
  if (/(الغ|الغي|الغاء|شيل|احذف).*(غياب)|حضر المعلم|(\S+) حضر$/.test(q)) { if (!vxCan('daily')) return { t: 'ليست لديك صلاحية الانتظار.' };
    const n = vxBest(q.replace(/(الغ[يا]?ء?|الغي|شيل|احذف|غياب|حضر|المعلم)/g, ' '), ((D().wait[iso] || {}).blocks || []).map(b => b.abs)); if (!n) return { t: 'لم أجد هذا المعلم بين غايبي اليوم.' };
    const w = W(iso), i = w.blocks.findIndex(b => normName(b.abs) === normName(n)), rm = w.blocks.splice(i, 1)[0]; save(); render(); return { t: `أُلغي غياب ${n}.`, ok: 1, und: () => { w.blocks.splice(i, 0, rm); save(); render(); } }; }
  // تسجيل غياب
  if (/(سجل|سجلي|اضف|ضيف)?.*غياب|غايب|غايب|ما حضر|لم يحضر/.test(q) && !/الغايبون|الغايبين|من غايب|مين غايب|كم غايب/.test(q)) { if (!vxCan('daily')) return { t: 'ليست لديك صلاحية الانتظار.' };
    if (wd < 0) return { t: 'اليوم ليس يوماً دراسياً.' };
    const n = vxBest(q.replace(/(سجل|سجلي|اضف|ضيف|غياب|غايب|غايب|ما حضر|لم يحضر|اليوم|المعلم|الاستاذ)/g, ' '), vxTeachers()); if (!n) return { t: 'لم أتعرف على اسم المعلم — قل الاسم الأول واسم العائلة.' };
    const w = W(iso); if (w.blocks.some(b => normName(b.abs) === normName(n))) return { t: `${n} مسجل غايباً اليوم من قبل.`, ok: 1 };
    const nb = { abs: n, rows: {} }; w.blocks.push(nb); const x = reflow(iso, n); save(); render(); VX.last = nb;
    const got = (x.got || []).filter(g => g.t), miss = (x.got || []).length - got.length;
    return { t: `سُجّل غياب ${n}${got.length ? `، ووُزّعت ${got.length} ${got.length === 1 ? 'حصة' : got.length === 2 ? 'حصتان' : 'حصص'} انتظار` : ''}${miss ? `، وبقيت ${miss} بلا منتظر` : ''}.`, ok: 1, go: 'daily', und: () => { const i = w.blocks.indexOf(nb); if (i >= 0) w.blocks.splice(i, 1); save(); render(); } }; }
  // الاحتياط الآن / في حصة
  if (/احتياط|انتظار|ينتظر|منتظر|بديل/.test(q)) { const p = vxNum(q) && /حصه|الحصه/.test(q) ? vxNum(q) : (typeof curP === 'function' ? curP() : 1); const bl = (D().wait[iso] || {}).blocks || [];
    const L = bl.map(b => b.rows && b.rows[p] && b.rows[p].t ? `${b.rows[p].t} بدل ${b.abs}` : null).filter(Boolean), empty = bl.filter(b => blkNeeds(b, p) && ttCell(b.abs, wd, p) && !(b.rows && b.rows[p] && b.rows[p].t)).length;
    if (!bl.length) return { t: 'لا يوجد غايبون مسجلون اليوم، فلا انتظار.', ok: 1 };
    return { t: L.length ? `الحصة ${vxPName(p)}: ${L.join('، ')}${empty ? `. وتبقى ${empty} بلا منتظر` : ''}.` : `لا انتظار في الحصة ${vxPName(p)}${empty ? `، لكن ${empty} حصة بلا منتظر` : ''}.`, ok: 1, go: 'daily' }; }
  // الغايبون اليوم
  if (/الغايبون|الغايبين|من غايب|مين غايب|كم غايب|غياب اليوم/.test(q)) { const L = ((D().wait[iso] || {}).blocks || []).map(b => b.abs); return { t: L.length ? `الغائبون اليوم ${L.length}: ${L.join('، ')}.` : 'لا يوجد غايبون مسجلون اليوم.', ok: 1 }; }
  // ملاحظ لجنة
  if (/ملاحظ|يلاحظ/.test(q) && /لجنه/.test(q)) { const no = vxNum(q); const c = S.com.find(x => +x.no === no); if (!c) return { t: 'لم أجد هذه اللجنة.' };
    const di = S.days.findIndex(d => d.g === iso); if (di < 0) return { t: 'لا يوجد اختبار اليوم.', ok: 1 };
    const L = S.days[di].p.map((p, pi) => { const o = obsList(`${di}_${pi}_${c.no}`).filter(Boolean); return `${p.n || 'الفترة ' + (pi + 1)}: ${o.length ? o.join(' و') : 'بلا ملاحظ'}`; });
    return { t: `لجنة ${c.no}: ${L.join('. ')}.`, ok: 1 }; }
  // لجنة طالب
  if (/طالب|لجنه الطالب|رقم جلوس|اين لجنه|وين لجنه/.test(q)) { const st = vxBest(q.replace(/(اين|وين|لجنه|رقم|جلوس|الطالب|طالب|ابحث|عن|ماهي|ما هي)/g, ' '), S.students.map(x => x.n)); if (!st) return { t: 'لم أجد هذا الطالب — قل اسمه الثلاثي.' };
    const x = S.students.find(y => y.n === st), com = typeof stuComTxt === 'function' ? stuComTxt(x) : x.com, seat = typeof stuSeat === 'function' ? stuSeat(x) : x.seat;
    return { t: `${x.n}: ${GNAME[x.g] || ''} فصل ${typeof secLbl === 'function' ? secLbl(x) : x.sec}${com != null && com !== '' ? `، لجنة ${com}، رقم الجلوس ${seat}` : '، لم يُوزَّع على لجنة بعد'}${x.vi ? '، من طلاب العوق البصري' : ''}.`, ok: 1, stu: sKey(x) }; }
  // أعداد
  if (/كم عدد|عدد الطلاب|كم طالب/.test(q)) { const g = /ثالث|3/.test(q) ? 3 : /ثاني|2/.test(q) ? 2 : /اول|1/.test(q) ? 1 : 0; const L = S.students.filter(x => !g || x.g === g), ex = L.filter(x => typeof exOut === 'function' && exOut(x)).length;
    return { t: `${g ? 'طلاب ' + GNAME[g] : 'الطلاب'}: ${L.length}${ex ? `، منهم ${ex} خارج اللجان العامة` : ''}.`, ok: 1 }; }
  // طباعة نموذج
  if (/^(اطبع|طباعه|افتح نموذج|نموذج|كشف|عاين)/.test(q)) { const t = q.replace(/^(اطبع|طباعه|افتح نموذج|نموذج|عاين)\s*/, ''); const f = vxBest(t, FORMS.map(x => x.t)); const F = f && FORMS.find(x => x.t === f); if (!F) return { t: 'لم أجد هذا النموذج — قل اسمه كما في المطبوعات.' };
    setTimeout(() => { const b = document.createElement('button'); b.dataset.act = 'qopen'; b.dataset.form = F.id; b.hidden = true; document.body.appendChild(b); b.click(); b.remove(); }, 250); return { t: `فتحت «${F.t}» للمعاينة والطباعة.`, ok: 1 }; }
  // تنقل
  if (/^(افتح|اذهب|روح|انتقل|ودني|خذني|اعرض)/.test(q) || PAGES.some(p => q === vxN(p.t))) { const t = q.replace(/^(افتح|اذهب الى|اذهب|روح ل?|انتقل الى|انتقل|ودني|خذني|اعرض)\s*/, ''); const syn = { 'الانتظار': 'daily', 'الاحتياط': 'daily', 'المناوبه': 'daily', 'الطلاب': 'files', 'الملفات': 'files', 'الملاحظين': 'staff', 'الاعدادات': 'settings', 'الرئيسيه': 'home', 'اللوحه': 'home', 'المطبوعات': 'forms', 'النماذج': 'forms', 'يوم الاختبار': 'today', 'الجدول': 'schedule', 'اللجان': 'committees', 'الخطه': 'plan' };
    let k = Object.entries(syn).find(([w]) => t.includes(w)); k = k ? k[1] : null; if (!k) { const p = vxBest(t, PAGES.map(x => x.t)); k = p && PAGES.find(x => x.t === p).k; }
    if (k === 'plan' && !TABS.some(x => x[0] === 'plan')) { location.href = '/plan/'; return { t: 'أفتح استمارة خطة التحسين.', ok: 1 }; }
    if (!k || !TABS.some(x => x[0] === k)) return { t: 'لم أعرف القسم المطلوب.' }; return { t: `فتحت «${(PAGES.find(x => x.k === k) || {}).t || k}».`, ok: 1, go: k }; }
  return { t: 'لم أفهم الأمر. جرّب مثلاً: «سجّل غياب المعلم …» أو «من الاحتياط الآن؟» أو «أين لجنة الطالب …».' };
}
/* الواجهة */
function vxOpen() { let w = $('#vxSheet'); if (!w) { w = document.createElement('div'); w.id = 'vxSheet'; w.className = 'modal vxs'; document.body.appendChild(w); w.addEventListener('click', vxClick); w.addEventListener('submit', e => { e.preventDefault(); const i = $('#vxIn'); if (i.value.trim()) vxDo(i.value); }); }
  const sr = window.SpeechRecognition || window.webkitSpeechRecognition;
  w.innerHTML = `<div class="box"><div class="vx-h"><b>🎙️ المساعد الإداري</b><button type="button" class="vx-sp" data-vx="sp" title="الرد الصوتي">${vxVoiceOn() ? '🔊' : '🔇'}</button><button type="button" class="btn sm ghost" data-vx="x">✕</button></div>
    <button type="button" class="vx-mic${sr ? '' : ' off'}" data-vx="mic" ${sr ? '' : 'disabled'}><span class="vx-ring"></span><span class="vx-ic">🎙️</span></button>
    <p class="vx-st" id="vxSt">${sr ? 'المس الميكروفون وتكلّم' : 'الإملاء الصوتي غير متاح في هذا المتصفح — اكتب الأمر، أو استخدم ميكروفون لوحة المفاتيح'}</p>
    <div class="vx-heard" id="vxHeard"></div><div class="vx-ans" id="vxAns"></div>
    <form class="vx-f"><input id="vxIn" class="in" placeholder="أو اكتب الأمر هنا…" autocomplete="off"><button class="btn pri" type="submit">نفّذ</button></form>
    <div class="vx-ex">${VX_EX.map(x => `<button type="button" data-vx="ex" data-t="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`;
  w.hidden = false; w.classList.add('on'); }
function vxClick(e) { const w = $('#vxSheet'); if (e.target === w) return vxClose(); const b = e.target.closest('[data-vx]'); if (!b) return; const a = b.dataset.vx;
  if (a === 'x') return vxClose(); if (a === 'mic') return VX.on ? vxStop() : vxListen();
  if (a === 'sp') { try { localStorage.setItem(LS_KEY + '-vxsp', vxVoiceOn() ? '0' : '1'); } catch (_) { } b.textContent = vxVoiceOn() ? '🔊' : '🔇'; return; }
  if (a === 'ex') { const t = b.dataset.t; if (t.includes('…')) { const i = $('#vxIn'); i.value = t.replace('…', '').replace('؟', ''); i.focus(); } else vxDo(t); }
  if (a === 'und' && VX.und) { VX.und(); VX.und = null; $('#vxAns').innerHTML = '<p class="vx-r">↶ تم التراجع.</p>'; }
  if (a === 'go' && VX.go) { const k = VX.go; vxClose(); go(k); }
  if (a === 'stu' && VX.stu) { const k = VX.stu; vxClose(); stuSheet(k); } }
function vxClose() { vxStop(); const w = $('#vxSheet'); if (w) { w.classList.remove('on'); w.hidden = true; } }
function vxListen() { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return; try { speechSynthesis && speechSynthesis.cancel(); } catch (e) { }
  const r = new SR(); r.lang = 'ar-SA'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 3; VX.rec = r; VX.on = true; let fin = '';
  $('#vxSheet .vx-mic').classList.add('rec'); $('#vxSt').textContent = 'أستمع… تكلّم الآن'; $('#vxHeard').textContent = '';
  r.onresult = ev => { let t = ''; for (const res of ev.results) { t += res[0].transcript; if (res.isFinal) fin = t; } $('#vxHeard').textContent = '«' + t + '»'; };
  r.onerror = ev => { $('#vxSt').textContent = ev.error === 'not-allowed' ? 'اسمح للمتصفح باستخدام الميكروفون ثم حاول مجدداً' : ev.error === 'no-speech' ? 'لم أسمع شيئاً — المس الميكروفون وتكلّم' : 'تعذر الاستماع — اكتب الأمر بدلاً من ذلك'; };
  r.onend = () => { VX.on = false; const m = $('#vxSheet .vx-mic'); if (m) m.classList.remove('rec'); const t = fin || ($('#vxHeard').textContent || '').replace(/[«»]/g, ''); if (t.trim()) vxDo(t); else if ($('#vxSt').textContent.startsWith('أستمع')) $('#vxSt').textContent = 'المس الميكروفون وتكلّم'; };
  try { r.start(); } catch (e) { VX.on = false; } }
function vxStop() { try { VX.rec && VX.rec.stop(); } catch (e) { } VX.on = false; }
function vxDo(text) { let r; try { r = vxRun(text); } catch (e) { r = { t: 'حدث خطأ أثناء التنفيذ — حاول بصيغة أخرى.' }; try { TEL.err('voice: ' + e.message, e.stack); } catch (_) { } }
  try { TEL.ev(r.ok ? 'voice_ok' : 'voice_miss'); } catch (e) { }
  VX.und = r.und || null; VX.go = r.go || null; VX.stu = r.stu || null;
  $('#vxHeard').textContent = '«' + text + '»'; $('#vxSt').textContent = r.ok ? '✓ تم' : '🤔';
  $('#vxAns').innerHTML = `<p class="vx-r${r.ok ? ' ok' : ''}">${esc(r.t)}</p><div class="vx-a">${r.und ? '<button type="button" class="btn sm" data-vx="und">↶ تراجع</button>' : ''}${r.go ? `<button type="button" class="btn sm pri" data-vx="go">انتقل إلى القسم</button>` : ''}${r.stu ? '<button type="button" class="btn sm pri" data-vx="stu">بطاقة الطالب</button>' : ''}</div>`;
  $('#vxIn').value = ''; vxSpeak(r.t); }
(function vxBoot() { const add = () => { if ($('#vxFab') || !document.body) return; const b = document.createElement('button'); b.id = 'vxFab'; b.type = 'button'; b.title = 'المساعد الإداري الصوتي'; b.setAttribute('aria-label', 'المساعد الإداري الصوتي'); b.innerHTML = '🎙️'; b.onclick = vxOpen; document.body.appendChild(b); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add(); })();
