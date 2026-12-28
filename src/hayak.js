/* ================= 👋 حيَّـاك — أسقط أي ملف، ونخدمك بلغة مدرستنا =================
   كل القراءة تتم داخل الجهاز فقط: لا يُرفع أي ملف أو اسم لأي خادم. */
const HY_K = 'hy1';
const HY = { v: 'home', att: null, tab: 't', tbl: null, img: [], mrg: [], qr: { m: 'make', t: '', r: '' }, dt: {}, tm: { ed: 0 }, last: null, busy: 0 };
function hyDB() { if (hyDB.c) return hyDB.c; let o = {}; try { o = JSON.parse(localStorage.getItem(HY_K) || '{}') || {}; } catch (e) { } o.att = o.att || {}; o.per = o.per || []; return (hyDB.c = o); }
function hySave() { try { const o = hyDB(), ks = Object.keys(o.att).sort(); while (ks.length > 60) delete o.att[ks.shift()]; localStorage.setItem(HY_K, JSON.stringify(o)); } catch (e) { toast('تعذّر الحفظ على الجهاز — المساحة ممتلئة', true); } }
const hyE = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
const hyN = s => String(s == null ? '' : s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s+/g, ' ').trim();
const hySch = () => { try { return (S && S.s && S.s.school) || ''; } catch (e) { return ''; } };
const hC = (v, al) => kzC(hyE(v), al);
const hyPri = () => { try { return (S && S.s && S.s.principal) || ''; } catch (e) { return ''; } };
const hyW = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? n + ' ' + few : n + ' ' + many;
function hyWa(t) { const u = 'https://wa.me/?text=' + encodeURIComponent(t); if (!window.open(u, '_blank')) location.href = u; }
async function hyCopy(t) { try { await navigator.clipboard.writeText(t); toast('✓ نُسخ النص'); } catch (e) { toast('تعذّر النسخ — انسخه يدوياً', true); } }
async function hyLib(file, ok) { if (ok()) return; await new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = file; sc.onload = res; sc.onerror = () => rej(new Error('تعذّر تحميل الأداة — تحقق من الاتصال')); document.head.appendChild(sc); }); if (!ok()) throw new Error('تعذّر تشغيل الأداة'); }
const hyJsPdf = () => (typeof ensureLib === 'function' ? ensureLib('jspdf-src', 'jspdf.umd.min.js', () => !!(window.jspdf && window.jspdf.jsPDF)) : hyLib('jspdf.umd.min.js', () => !!(window.jspdf && window.jspdf.jsPDF)));

/* ---------- الواجهة العامة ---------- */
function hyOpen(v) { let ov = document.getElementById('hyOv'); if (!ov) { ov = document.createElement('div'); ov.id = 'hyOv'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'حيَّـاك'); document.body.appendChild(ov); }
  if (v) HY.v = v; ov.hidden = false; document.documentElement.classList.add('hyon'); hyR(); }
function hyClose() { const ov = document.getElementById('hyOv'); if (ov) ov.hidden = true; document.documentElement.classList.remove('hyon'); clearInterval(HY.tmI); HY.tmI = 0; }
const HY_V = { home: ['👋', 'حيَّـاك'], att: ['📋', 'رصد الحضور في مدرستي'], tbl: ['🧾', 'أي جدول ← كشف بترويستنا'], img: ['🖼', 'صور ← PDF'], mrg: ['📎', 'دمج ملفات PDF'], qr: ['🔳', 'رمز QR'], h2p: ['🌐', 'صفحة ← PDF منسّق'], mt: ['🔗', 'مطابقة الأسماء'], dt: ['🗓️', 'محوّل التاريخ'], tm: ['⏱', 'توقيت الحصص'] };
function hyR() { const ov = document.getElementById('hyOv'); if (!ov || ov.hidden) return; const v = HY.v, h = HY_V[v] || HY_V.home;
  const body = v === 'att' ? hyAttV() : v === 'tbl' ? hyTblV() : v === 'img' ? hyImgV() : v === 'mrg' ? hyMrgV() : v === 'qr' ? hyQrV() : v === 'dt' ? hyDtV() : v === 'tm' ? hyTmV() : v === 'h2p' ? hyH2PV() : v === 'mt' ? hyMtV() : hyHomeV();
  ov.innerHTML = `<div class="hybar">${v === 'home' ? '' : '<button type="button" class="hyb" data-hy="home" aria-label="رجوع">→</button>'}<span class="hyt"><b>${h[0]} ${h[1]}</b>${v === 'home' ? '<small>أسقط أي ملف — نقرؤه ونخدمك بلغة مدرستنا</small>' : ''}</span><button type="button" class="hyb" data-hy="close" aria-label="إغلاق">✕</button></div><div class="hybody">${body}</div>`;
  if (v === 'tm') hyTmTick(); if (v === 'qr' && HY.qr.m === 'make') hyQrDraw(); }

/* ---------- الصفحة الرئيسية ---------- */
const HY_TOOLS = [['att', '📋', 'رصد الحضور', 'تقرير المتابعة اليومي من مدرستي: من لم يرصد، ورسالة لكل معلم'], ['mt', '🔗', 'مطابقة الأسماء', 'من لم يدخل مدرستي مع ملف الإرشاد: الصف والفصل والجوال لكل طالب'], ['h2p', '🌐', 'صفحة ← PDF منسّق', 'أي صفحة محفوظة من مدرستي أو نور تصبح PDF مرتباً بترويستنا'], ['tbl', '🧾', 'أي جدول ← كشف', 'جدول من أي منصة (Excel أو صفحة محفوظة) يصبح كشفاً بترويستنا'], ['img', '🖼', 'صور ← PDF', 'صور الجوال في ملف واحد مرتب وخفيف'], ['mrg', '📎', 'دمج PDF', 'عدة ملفات PDF وصور في ملف واحد بالترتيب الذي تختاره'], ['qr', '🔳', 'رمز QR', 'إنشاء رمز لأي رابط، أو قراءة رمز من صورة'], ['dt', '🗓️', 'محوّل التاريخ', 'هجري ↔ ميلادي بتقويم أم القرى، مع اسم اليوم'], ['tm', '⏱', 'توقيت الحصص', 'الحصة الحالية والوقت المتبقي على شاشة كاملة']];
function hyHomeV() { const A = hyDB().att, ks = Object.keys(A).sort().reverse().slice(0, 6);
  return `<label class="hydrop" data-hy="drop"><input type="file" multiple data-hy="in" hidden><span class="hydi">📥</span><b>أسقط ملفك هنا أو اضغط لاختياره</b><small>صفحة محفوظة من مدرستي أو نور · Excel · PDF · صور — يتعرّف عليها تلقائياً</small></label>
  ${ks.length ? `<div class="hysec"><h4>🕘 آخر ما قرأته</h4><div class="hychips">${ks.map(k => { const r = A[k]; return `<button type="button" class="hychip" data-hy="attOpen" data-k="${hyE(k)}">📋 ${hyE(r.day || '')} ${hyE(r.d)} <i style="--c:${hyPctC(r.pct)}">${r.pct}%</i></button>`; }).join('')}</div></div>` : ''}
  <div class="hysec"><h4>🧰 الخدمات</h4><div class="hygrid">${HY_TOOLS.map(([k, i, t, d]) => `<button type="button" class="hytile" data-hy="${k === 'att' ? 'attGo' : k}"><span class="hyti">${i}</span><b>${t}</b><small>${d}</small></button>`).join('')}</div></div>
  <p class="hysoon">🔜 <b>قريباً:</b> إشعار الفترات · غياب الطلاب من نور · نتائج نافس — يكفي نموذج واحد من كل ملف لتفعيل قراءته.</p>
  <p class="hypriv">🔒 كل الملفات تُقرأ داخل جهازك فقط، ولا يُرفع منها شيء لأي خادم.</p>`; }
const hyDS = d => String(d || '').replace(/^ال/, '');
const hyPctC = p => p >= 90 ? '#16a34a' : p >= 60 ? '#d97706' : '#dc2626';

/* ---------- التعرف الذكي ---------- */
const hyExt = f => (String(f.name || '').toLowerCase().match(/\.([a-z0-9]+)$/) || [])[1] || '';
const hyIsImg = f => /^image\//.test(f.type) || /^(jpe?g|png|webp|gif|heic|heif|bmp)$/.test(hyExt(f));
const hyIsPdf = f => f.type === 'application/pdf' || hyExt(f) === 'pdf';
async function hyIngest(files) { files = [...files]; if (!files.length) return;
  const im = files.filter(hyIsImg), pd = files.filter(hyIsPdf), ot = files.filter(f => !hyIsImg(f) && !hyIsPdf(f));
  if (!ot.length) { if (pd.length) { HY.mrg = HY.mrg.concat(files.map(f => ({ f, id: Math.random().toString(36).slice(2) }))); return hyOpen('mrg'); }
    if (im.length === 1) { HY.one = im[0]; return hyAsk('🖼 صورة واحدة — ماذا تريد بها؟', [['oneImg', '📄 تحويلها إلى PDF'], ['oneQr', '🔍 قراءة رمز QR فيها']]); }
    return hyAddImgs(im); }
  for (const f of ot) await hyRead(f); }
function hyAsk(t, B) { HY.v = 'home'; hyOpen(); const b = document.querySelector('#hyOv .hybody'); if (!b) return; b.insertAdjacentHTML('afterbegin', `<div class="hyask"><b>${t}</b><div class="hyacts">${B.map(([a, l]) => `<button type="button" class="btn pri" data-hy="${a}">${l}</button>`).join('')}</div></div>`); }
async function hyRead(f) { const x = hyExt(f);
  try {
    if (/^(html?|xhtml|mht|mhtml|txt)$/.test(x) || /html/.test(f.type)) { const h = await f.text(), d = new DOMParser().parseFromString(h, 'text/html'), tx = hyN(d.body ? d.body.textContent : h);
      const nm0 = f.name.replace(/\.[^.]+$/, '').replace(/_+/g, ' ').trim(); HY.h2p = hyH2P(d, nm0); HY.h2pT = hyHtmlTables(d); HY.h2p.ttl = HY.h2p.ttl || nm0;
      if (/رصد الحضور والغياب|متابعة رصد الحضور/.test(tx) && d.querySelector('table')) { const r = hyAttParse(d, tx); if (r && r.L.length + r.tot) { hyAttStore(r); HY.att = r.k; HY.tab = 't'; return hyOpen('att'); } }
      const rc = hyRecs(HY.h2pT, f.name); if (rc.length >= 5) { HY.pend = { f, T: HY.h2pT }; return hyAsk(`📘 في «${hyE(f.name)}» قائمة ${rc.length} اسماً — ماذا تريد؟`, [['pendA', '🔗 مطابقة: هذا ملف الإرشاد'], ['pendB', '🔗 مطابقة: هذا ملف مدرستي'], ['h2p', '🌐 تحويله PDF منسّقاً'], ['pendT', '🧾 كشف بترويستنا']]); }
      if (HY.h2p.B.length) return hyOpen('h2p');
      return hyUnknown(f, 'صفحة بلا محتوى واضح'); }
    if (/^(xlsx|xlsm|xls|csv|ods)$/.test(x)) { if (typeof XLSX === 'undefined') throw new Error('قارئ Excel غير متاح');
      const wb = x === 'csv' ? XLSX.read((await f.text()).replace(/^\uFEFF/, ''), { type: 'string' }) : XLSX.read(new Uint8Array(await f.arrayBuffer()), { type: 'array' }), T0 = wb.SheetNames.map(n => ({ n, R: XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' }).map(r => r.map(hyN)) })), T = T0.map(t => hyClean(t)).filter(t => t.R.length > 1);
      if (!T.length) return hyUnknown(f, 'الملف فارغ');
      const rc = hyRecs(T0, f.name); if (rc.length >= 5) { HY.pend = { f, T: T0, TC: T }; return hyAsk(`📘 في «${hyE(f.name)}» قائمة ${rc.length} اسماً — ماذا تريد؟`, [['pendA', '🔗 مطابقة: هذا ملف الإرشاد'], ['pendB', '🔗 مطابقة: هذا ملف مدرستي'], ['pendT', '🧾 كشف بترويستنا']]); }
      HY.tbl = { name: f.name.replace(/\.[^.]+$/, ''), T, i: hyBig(T), off: {}, q: '' }; return hyOpen('tbl'); }
    return hyUnknown(f);
  } catch (e) { toast('تعذّرت قراءة «' + f.name + '»: ' + (e.message || e), true); } }
function hyUnknown(f, why) { hyAsk(`🤔 لم أتعرّف على «${hyE(f.name)}»${why ? ' — ' + why : ''}. لن أخمّن محتواه؛ أرسل نموذجاً منه لإضافة قراءته. وفي الأثناء:`, [['img', '🖼 صور ← PDF'], ['mrg', '📎 دمج PDF'], ['tbl0', '🧾 جدول ← كشف']]); }

/* ---------- 📋 رصد الحضور من مدرستي ---------- */
function hyT12(s) { const m = hyN(s).match(/(\d{1,2}):(\d{2})\s*([صم])?/); if (!m) return null; let h = +m[1] % 12; if (m[3] === 'م') h += 12; return h * 60 + +m[2]; }
function hyAttParse(d, tx) { const T = x => hyN(x && x.textContent);
  const hm = tx.match(/ملخص اليوم\s+(\S+)\s*-\s*(\d{4}\/\d{1,2}\/\d{1,2})/) || tx.match(/(\S+)\s*-\s*(\d{4}\/\d{1,2}\/\d{1,2})\s*هـ/), um = tx.match(/آخر تحديث[^:]*:\s*\d{4}\/\d{1,2}\/\d{1,2}\s*هـ?\s*-?\s*(\d{1,2}:\d{2}\s*[صم]?)/);
  const g = re => { const m = tx.match(re); return m ? m.slice(1).map(Number) : null; };
  const miss = g(/(\d+) من (\d+) حصة حصص لم ت\S*رصد/), abs = g(/(\d+) من (\d+) طالب الطلاب الغائبون/), msg = g(/(\d+) من (\d+) رسالة رسائل غياب تعذ/), first = g(/(\d+) من (\d+) حصة أولى حصص أولى لم/);
  const tb = [...d.querySelectorAll('table')].find(t => t.rows[0] && /الحصة/.test(T(t.rows[0]))); const per = [], L = [];
  if (tb) { [...tb.rows[0].cells].slice(1).forEach((c, i) => { const dv = [...c.querySelectorAll('div')].map(T).filter(Boolean), tt = (dv[1] || T(c)).split(/\s*-\s*/); per.push({ n: (dv[0] || 'الحصة ' + (i + 1)).replace(/^الحصة\s*/, ''), a: hyT12(tt[0]), b: hyT12(tt[1]) }); });
    [...tb.rows].slice(1).forEach(tr => { const c0 = tr.cells[0]; if (!c0) return; const full = T(c0.querySelector('div') || c0), pr = full.split(/\s+-\s+/), cls = pr.length > 1 ? pr[pr.length - 1] : full, grd = pr.length > 1 ? pr.slice(0, -1).join(' - ') : '';
      [...tr.cells].slice(1).forEach((c, i) => { if (!T(c)) return; const bd = c.querySelector('.badge'), bt = T(bd), dv = [...c.children].filter(x => x.tagName === 'DIV').map(T).filter(Boolean);
        const st = /لم يتم|لم ي?رصد|غير مرصود/.test(bt) ? 'miss' : /تم الرصد|مرصود|تم/.test(bt) ? 'ok' : 'o';
        L.push({ c: cls, g: grd, p: i + 1, t: dv[0] || '', s: dv[1] || '', st, bt: bt || '' }); }); }); }
  const dt = hm ? hm[2] : (new Date().toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-latn', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/[^\d\/]/g, ''));
  const tot = miss ? miss[1] : L.length, mi = miss ? miss[0] : L.filter(x => x.st === 'miss').length;
  return { k: dt.replace(/\/(\d)(?=\/|$)/g, '/0$1'), d: dt, day: hm ? hm[1] : '', upd: um ? um[1] : '', ts: Date.now(), per, L, tot, miss: mi, pct: tot ? Math.round((tot - mi) / tot * 100) : 0, abs: abs ? abs[0] : null, stu: abs ? abs[1] : null, msgF: msg ? msg[0] : null, msgT: msg ? msg[1] : null, first: first ? first[0] : null, firstT: first ? first[1] : null }; }
function hyAttStore(r) { const o = hyDB(), old = o.att[r.k]; o.att[r.k] = r; if (r.per.length && r.per.every(p => p.a != null && p.b != null) && (!o.per.length || o.perSrc === 'att')) { o.per = r.per.map(p => ({ n: p.n, a: p.a, b: p.b })); o.perSrc = 'att'; } hySave();
  toast(old ? '✓ حُدّث سجل ' + r.d + ' بالنسخة الأحدث' : '✓ قُرئ تقرير ' + (r.day ? r.day + ' ' : '') + r.d); }
const hyPerN = (r, p) => 'الحصة ' + ((r.per[p - 1] || {}).n || p);
function hyByT(r) { const M = {}; r.L.filter(x => x.st === 'miss').forEach(x => { const k = x.t || 'غير محدد'; (M[k] = M[k] || []).push(x); }); return Object.keys(M).map(t => ({ t, A: M[t].sort((a, b) => a.p - b.p) })).sort((a, b) => b.A.length - a.A.length || a.t.localeCompare(b.t, 'ar')); }
function hyMsgT(r, w) { return `السلام عليكم ورحمة الله\nأ. ${w.t}\nنذكّركم برصد حضور الطلاب في منصة مدرستي ليوم ${r.day} ${r.d} هـ للحصص التالية:\n${w.A.map(x => `• ${hyPerN(r, x.p)} — ${x.c}${x.s ? ' — ' + x.s : ''}`).join('\n')}\nشاكرين تعاونكم 🌷${hySch() ? '\n' + hySch() : ''}`; }
function hyMsgAll(r) { const W = hyByT(r); return `📋 متابعة رصد الحضور في منصة مدرستي\n${r.day} ${r.d} هـ${r.upd ? ' (حتى ' + r.upd + ')' : ''}\nنسبة الرصد: ${r.pct}% — ${r.tot - r.miss} من ${r.tot} حصة\n` + (W.length ? `\nالحصص التي لم تُرصد:\n${W.map(w => `• أ. ${w.t}: ${w.A.map(x => 'ح' + x.p + ' (' + x.c + ')').join('، ')}`).join('\n')}\n\nنأمل المبادرة بالرصد، شاكرين تعاونكم 🌷` : '\n✅ رُصدت جميع الحصص — شكراً للجميع 🌷') + (hySch() ? '\n' + hySch() : ''); }
function hyAttV() { const A = hyDB().att, r = A[HY.att] || A[Object.keys(A).sort().pop()]; if (!r) return `<div class="hyempty"><p>اقرأ تقرير «متابعة رصد الحضور والغياب اليومي» من منصة مدرستي:</p><ol><li>افتح التقرير في مدرستي (التقارير ← تقارير المعلمين).</li><li>احفظ صفحة التقرير كملف HTML (كما حفظته من قبل).</li><li>أسقط الملف هنا.</li></ol><label class="hydrop sm"><input type="file" data-hy="in" accept=".html,.htm,.mhtml" hidden><span class="hydi">📥</span><b>اختر ملف التقرير</b></label></div>`;
  HY.att = r.k; const W = hyByT(r), ks = Object.keys(A).sort(), tab = HY.tab, c = hyPctC(r.pct);
  const kp = (v, l, cl) => `<div class="hykp"${cl ? ` style="--c:${cl}"` : ''}><b>${v}</b><small>${l}</small></div>`;
  let sec = '';
  if (tab === 't') sec = W.length ? W.map((w, i) => `<div class="hyw"><div class="hywh"><span class="hywn">${i + 1}</span><b>أ. ${hyE(w.t)}</b><em>${hyW(w.A.length, 'حصة واحدة', 'حصتان', 'حصص', 'حصة')}</em><button type="button" class="btn sm" data-hy="waT" data-i="${i}">💬 تذكير</button></div><div class="hywc">${w.A.map(x => `<span>${hyE(hyPerN(r, x.p))} · ${hyE(x.c)}${x.s ? ' · ' + hyE(x.s) : ''}</span>`).join('')}</div></div>`).join('') : '<div class="hyok">✅ رُصدت جميع الحصص في هذا التقرير — شكراً للجميع</div>';
  else if (tab === 'c') { const C = {}; r.L.forEach(x => { (C[x.c] = C[x.c] || []).push(x); });
    sec = Object.keys(C).map(k => `<div class="hycl"><b>${hyE(k)}</b><span>${C[k].sort((a, b) => a.p - b.p).map(x => `<i class="${x.st}" title="${hyE(x.t + ' — ' + x.s)}">ح${x.p}${x.st === 'miss' ? ' ✗' : x.st === 'ok' ? ' ✓' : ''} <small>${hyE((x.t || '').split(' ').slice(-1)[0])}</small></i>`).join('')}</span></div>`).join('') || '<p class="hint">لا توجد حصص في التقرير.</p>'; }
  else sec = hyHistV();
  return `<div class="hyhero" style="--c:${c}"><div class="hyring" style="--p:${r.pct}"><b>${r.pct}%</b><small>نسبة الرصد</small></div><div class="hyhi"><b>${hyE(r.day)} ${hyE(r.d)} هـ</b><small>${r.upd ? 'آخر تحديث للبيانات: ' + hyE(r.upd) : ''}</small><div class="hykps">${kp(r.miss + ' من ' + r.tot, 'حصص لم تُرصد', r.miss ? '#dc2626' : '#16a34a')}${kp(W.length, 'معلمون لم يرصدوا', W.length ? '#d97706' : '#16a34a')}${r.abs != null ? kp(r.abs + ' من ' + r.stu, 'غائبون كامل اليوم') : ''}${r.msgF ? kp(r.msgF, 'رسائل غياب تعذّرت', '#dc2626') : ''}</div></div></div>
  <div class="hyacts wrap"><button type="button" class="btn pri" data-hy="attPrint">🖨 ورقة اليوم</button><button type="button" class="btn" data-hy="attPdf">📄 PDF</button><button type="button" class="btn" data-hy="waAll">💬 رسالة للمجموعة</button><button type="button" class="btn ghost" data-hy="cpAll">📋 نسخ</button>${hyKzOk() ? '<button type="button" class="btn ghost" data-hy="attKz">📥 للخزانة</button>' : ''}${HY.h2p && HY.h2p.B.length ? '<button type="button" class="btn ghost" data-hy="h2p">🌐 الصفحة الأصلية PDF</button>' : ''}</div>
  ${ks.length > 1 ? `<div class="hydays">${ks.slice(-10).reverse().map(k => `<button type="button" class="${k === r.k ? 'on' : ''}" data-hy="attOpen" data-k="${hyE(k)}">${hyE(hyDS(A[k].day))} ${hyE(k.slice(5))}<i style="--c:${hyPctC(A[k].pct)}"></i></button>`).join('')}</div>` : ''}
  <div class="hytabs">${[['t', '👤 حسب المعلم'], ['c', '🏫 حسب الفصل'], ['h', '📈 السجل' + (ks.length > 1 ? ' (' + ks.length + ')' : '')]].map(([k, l]) => `<button type="button" class="${tab === k ? 'on' : ''}" data-hy="tab" data-k="${k}">${l}</button>`).join('')}</div><div class="hysecb">${sec}</div>
  <label class="hydrop sm"><input type="file" data-hy="in" multiple accept=".html,.htm,.mhtml" hidden><span class="hydi">➕</span><b>أضف تقرير يوم آخر</b><small>كل يوم يُحفظ في السجل ويُبنى منه الترتيب الأسبوعي</small></label>`; }
function hyHist() { const A = hyDB().att, ks = Object.keys(A).sort().slice(-10), M = {};
  ks.forEach(k => hyByT(A[k]).forEach(w => { (M[w.t] = M[w.t] || {})[k] = w.A.length; }));
  return { ks, A, rows: Object.keys(M).map(t => ({ t, m: M[t], n: ks.reduce((a, k) => a + (M[t][k] || 0), 0), dz: ks.filter(k => M[t][k]).length })).sort((a, b) => b.n - a.n || b.dz - a.dz) }; }
function hyHistV() { const { ks, A, rows } = hyHist(); if (ks.length < 2) return '<p class="hint">📈 أضف تقارير أيام أخرى ليظهر السجل: نسبة كل يوم، والمعلمون الأكثر تكراراً في عدم الرصد.</p>';
  const avg = Math.round(ks.reduce((a, k) => a + A[k].pct, 0) / ks.length);
  return `<div class="hytrend">${ks.map(k => `<div><i style="height:${Math.max(4, A[k].pct)}%;--c:${hyPctC(A[k].pct)}"></i><small>${A[k].pct}%</small><em>${hyE(hyDS(A[k].day))}<br>${hyE(k.slice(5))}</em></div>`).join('')}</div><p class="hint">متوسط نسبة الرصد في ${hyW(ks.length, 'يوم واحد', 'يومين', 'أيام', 'يوماً')}: <b>${avg}%</b></p>
  ${rows.length ? `<div class="hytw"><table class="hytbl"><tr><th>المعلم</th>${ks.map(k => `<th>${hyE(k.slice(5))}</th>`).join('')}<th>المجموع</th></tr>${rows.map(r => `<tr><td>${hyE(r.t)}</td>${ks.map(k => `<td class="${r.m[k] ? 'x' : ''}">${r.m[k] || '—'}</td>`).join('')}<td><b>${r.n}</b></td></tr>`).join('')}</table></div>` : '<div class="hyok">✅ لا تقصير في كل الأيام المحفوظة</div>'}
  <div class="hyacts wrap"><button type="button" class="btn" data-hy="histPrint">🖨 طباعة السجل</button><button type="button" class="btn ghost" data-hy="attDel">🗑 حذف تقرير هذا اليوم</button></div>`; }
function hyFoot() { const p = hyPri(); return `<div style="display:flex;justify-content:space-between;gap:10mm;margin-top:9mm;font-weight:700;font-size:11pt"><span>وكيل الشؤون التعليمية: ............................</span><span>مدير المدرسة${p ? ': ' + hyE(p) : ': ............................'}</span></div>`; }
function hyAttG(r) { const W = hyByT(r), sub = hyE(`${hySch()} — ${r.day} ${r.d} هـ${r.upd ? ' (حتى ' + r.upd + ')' : ''} — نسبة الرصد ${r.pct}% (${r.tot - r.miss} من ${r.tot} حصة)`);
  if (!W.length) return kzTblG('متابعة رصد الحضور في منصة مدرستي', sub, ['النتيجة'], [[hC('✅ رُصدت جميع الحصص')]], { foot: hyFoot() });
  return kzTblG('متابعة رصد الحضور في منصة مدرستي', sub, ['م', 'المعلم', 'العدد', 'الحصص غير المرصودة (الحصة · الفصل · المادة)', 'التوقيع'], W.map((w, i) => [kzLab(i + 1), hC('أ. ' + w.t, 'right'), hC(w.A.length), hC(w.A.map(x => hyPerN(r, x.p) + ' · ' + x.c + (x.s ? ' · ' + x.s : '')).join('  |  '), 'right'), hC('')]), { land: true, per: 14, foot: hyFoot() }); }
function hyHistG() { const { ks, A, rows } = hyHist(); const sub = hyE(`${hySch()} — من ${A[ks[0]].d} إلى ${A[ks[ks.length - 1]].d} هـ — متوسط الرصد ${Math.round(ks.reduce((a, k) => a + A[k].pct, 0) / ks.length)}%`);
  return kzTblG('سجل متابعة رصد الحضور', sub, ['م', 'المعلم', ...ks.map(k => hyE(hyDS(A[k].day) + ' ' + k.slice(5))), 'المجموع'], [[kzLab('—'), kzLab('نسبة الرصد'), ...ks.map(k => kzLab(A[k].pct + '%')), kzLab('')], ...rows.map((r, i) => [kzLab(i + 1), hC('أ. ' + r.t, 'right'), ...ks.map(k => hC(r.m[k] || '—')), hC(r.n)])], { land: true, foot: hyFoot() }); }
const hyKzOk = () => { try { return typeof kzOn === 'function' && kzOn() && typeof pfAdd === 'function' && typeof PO === 'function'; } catch (e) { return false; } };
async function hyToKz(G, nm) { if (!hyKzOk()) return toast('الخزانة غير متاحة في هذا الملف', true); try { toast('⏳ يُجهَّز الملف…'); const b = await downloadPdf(G, nm, { blob: true }); if (!b) return; await pfAdd([new File([b], nm + '.pdf', { type: 'application/pdf' })], 'auto', -2); toast('✓ أُضيف إلى خزانة الشواهد'); } catch (e) { toast('تعذّرت الإضافة: ' + (e.message || e), true); } }
async function hyBlobToKz(b, nm) { if (!hyKzOk()) return; try { await pfAdd([new File([b], nm, { type: b.type || 'application/pdf' })], 'auto', -2); toast('✓ أُضيف إلى خزانة الشواهد'); } catch (e) { toast('تعذّرت الإضافة', true); } }

/* ---------- 🧾 أي جدول ← كشف ---------- */
function hyClean(t) { let R = t.R.filter(r => r.some(c => c)); const w = Math.max(0, ...R.map(r => r.length)); R = R.map(r => { r = r.slice(); while (r.length < w) r.push(''); return r; });
  const keep = [...Array(w).keys()].filter(j => R.some(r => r[j])); R = R.map(r => keep.map(j => r[j]));
  const hi = R.findIndex(r => r.filter(Boolean).length >= Math.min(2, (R[0] || []).length)); if (hi > 0) R = R.slice(hi); return { n: t.n, R }; }
function hyHtmlTables(d) { return [...d.querySelectorAll('table')].map((t, i) => hyClean({ n: 'جدول ' + (i + 1), R: [...t.rows].map(tr => [...tr.cells].map(c => hyN(c.innerText || c.textContent))) })).filter(t => t.R.length > 1 && t.R[0].length > 1); }
const hyBig = T => T.reduce((b, t, i) => t.R.length * t.R[0].length > T[b].R.length * T[b].R[0].length ? i : b, 0);
function hyTblCur() { const o = HY.tbl, t = o.T[o.i], H = t.R[0], cols = H.map((h, j) => j).filter(j => !o.off[j]), q = hyN(o.q || ''), R = t.R.slice(1).filter(r => !q || r.some(c => c.includes(q))); return { t, H, cols, R }; }
function hyTblV() { const o = HY.tbl; if (!o) return `<div class="hyempty"><p>أسقط ملف Excel أو صفحة محفوظة من أي منصة (نور، مدرستي، نافس…) تحتوي جدولاً، فيتحول إلى كشف مرتب بترويستنا: تختار الأعمدة وتبحث وتطبع أو تنزّله Excel.</p><label class="hydrop sm"><input type="file" data-hy="in" accept=".xlsx,.xls,.csv,.html,.htm,.mhtml" hidden><span class="hydi">📥</span><b>اختر الملف</b></label></div>`;
  const { t, H, cols, R } = hyTblCur();
  return `<div class="hycard"><label class="hyf">عنوان الكشف<input class="in" data-hy="tName" value="${hyE(o.name)}"></label>${o.T.length > 1 ? `<div class="hychips">${o.T.map((x, i) => `<button type="button" class="hychip${i === o.i ? ' on' : ''}" data-hy="tSel" data-i="${i}">${hyE(x.n)} <i>${x.R.length - 1}</i></button>`).join('')}</div>` : ''}
  <p class="hint">الأعمدة (اضغط لإخفاء/إظهار):</p><div class="hychips">${H.map((h, j) => `<button type="button" class="hychip${o.off[j] ? '' : ' on'}" data-hy="tCol" data-j="${j}">${hyE(h || 'عمود ' + (j + 1))}</button>`).join('')}</div>
  <input class="in" data-hy="tQ" placeholder="🔍 بحث داخل الكشف…" value="${hyE(o.q || '')}"><p class="hint"><b>${R.length}</b> صفاً · <b>${cols.length}</b> ${cols.length > 10 ? 'عموداً' : 'أعمدة'}</p>
  <div class="hyacts wrap"><button type="button" class="btn pri" data-hy="tPrint">🖨 كشف بترويستنا</button><button type="button" class="btn" data-hy="tPdf">📄 PDF</button><button type="button" class="btn" data-hy="tXl">📊 Excel</button></div></div>
  <div class="hytw"><table class="hytbl"><tr><th>م</th>${cols.map(j => `<th>${hyE(H[j])}</th>`).join('')}</tr>${R.slice(0, 60).map((r, i) => `<tr><td>${i + 1}</td>${cols.map(j => `<td>${hyE(r[j])}</td>`).join('')}</tr>`).join('')}</table></div>${R.length > 60 ? `<p class="hint">يُعرض أول 60 صفاً هنا — الطباعة وExcel تشمل الـ${R.length} كلها.</p>` : ''}`; }
function hyTblG() { const { H, cols, R } = hyTblCur(), o = HY.tbl; return kzTblG(hyE(o.name || 'كشف'), hyE(hySch()) + ' — ' + (typeof pfHij === 'function' ? pfHij(Date.now()) : ''), ['م', ...cols.map(j => hyE(H[j]))], R.map((r, i) => [kzLab(i + 1), ...cols.map(j => hC(r[j]))]), { land: cols.length > 5, per: cols.length > 5 ? 18 : 26 }); }

/* ---------- 🖼 صور ← PDF ---------- */
function hyAddImgs(F) { HY.img = HY.img.concat([...F].filter(hyIsImg).map(f => ({ f, u: URL.createObjectURL(f), id: Math.random().toString(36).slice(2) }))); HY.out = null; hyOpen('img'); }
function hyImgV() { const L = HY.img, o = HY.io || (HY.io = { m: 1, name: 'صور ' + (typeof pfHij === 'function' ? pfHij(Date.now()) : '') });
  return `<label class="hydrop sm"><input type="file" data-hy="inImg" multiple accept="image/*" hidden><span class="hydi">🖼</span><b>${L.length ? 'أضف صوراً أخرى' : 'اختر الصور'}</b><small>من الاستديو أو الكاميرا — رتّبها بعد ذلك كما تريد</small></label>
  ${L.length ? `<div class="hythumbs">${L.map((x, i) => `<div class="hyth"><img src="${x.u}" alt=""><span class="hythn">${i + 1}</span><div><button type="button" data-hy="iMv" data-i="${i}" data-d="-1" aria-label="قبل">▶</button><button type="button" data-hy="iDel" data-i="${i}" aria-label="حذف">✕</button><button type="button" data-hy="iMv" data-i="${i}" data-d="1" aria-label="بعد">◀</button></div></div>`).join('')}</div>
  <div class="hycard"><label class="hyf">اسم الملف<input class="in" data-hy="ioName" value="${hyE(o.name)}"></label><div class="hychips"><button type="button" class="hychip${o.m ? ' on' : ''}" data-hy="ioM">▢ هوامش بيضاء</button><button type="button" class="hychip${o.fit ? ' on' : ''}" data-hy="ioFit">⤢ ملء الصفحة كاملة</button></div>
  <div class="hyacts wrap"><button type="button" class="btn pri" data-hy="iGo">📄 إنشاء PDF (${hyW(L.length, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')})</button>${HY.out && hyKzOk() ? '<button type="button" class="btn ghost" data-hy="outKz">📥 للخزانة</button>' : ''}<button type="button" class="btn ghost" data-hy="iClr">مسح الكل</button></div></div>` : ''}`; }
function hyLoadImg(u) { return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('صورة لا يمكن فتحها')); im.src = u; }); }
async function hyImgPdf() { if (!HY.img.length || HY.busy) return; HY.busy = 1; toast('⏳ يُجهَّز ملف PDF…');
  try { await hyJsPdf(); const o = HY.io, J = window.jspdf.jsPDF; let doc = null;
    for (const x of HY.img) { const im = await hyLoadImg(x.u), land = im.naturalWidth > im.naturalHeight * 1.05, W = land ? 297 : 210, H = land ? 210 : 297, mg = o.m && !o.fit ? 10 : 0;
      const sc = Math.min(1, 2000 / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * sc); cv.height = Math.round(im.naturalHeight * sc); const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
      const r = o.fit ? Math.max((W - 2 * mg) / cv.width, (H - 2 * mg) / cv.height) : Math.min((W - 2 * mg) / cv.width, (H - 2 * mg) / cv.height), w = cv.width * r, h = cv.height * r;
      if (!doc) doc = new J({ orientation: land ? 'l' : 'p', unit: 'mm', format: 'a4', compress: true }); else doc.addPage('a4', land ? 'l' : 'p');
      doc.addImage(cv.toDataURL('image/jpeg', .82), 'JPEG', (W - w) / 2, (H - h) / 2, w, h, undefined, 'FAST'); }
    const b = doc.output('blob'), nm = (o.name || 'صور').replace(/[\\/:*?"<>|]/g, '-') + '.pdf'; HY.out = { b, nm }; download(b, nm); hyR();
  } catch (e) { toast('تعذّر إنشاء PDF: ' + (e.message || e), true); } finally { HY.busy = 0; } }

/* ---------- 📎 دمج PDF ---------- */
function hyMrgV() { const L = HY.mrg, o = HY.mo || (HY.mo = { name: 'ملف مدمج' });
  return `<label class="hydrop sm"><input type="file" data-hy="inMrg" multiple accept="application/pdf,image/*,.pdf" hidden><span class="hydi">📎</span><b>${L.length ? 'أضف ملفات أخرى' : 'اختر ملفات PDF أو صوراً'}</b><small>تُدمج كلها في ملف واحد بالترتيب الظاهر</small></label>
  ${L.length ? `<div class="hylist">${L.map((x, i) => `<div class="hyli"><span class="hywn">${i + 1}</span><b>${hyIsPdf(x.f) ? '📄' : '🖼'} ${hyE(x.f.name)}</b><small>${x.f.size >= 1048576 ? (x.f.size / 1048576).toFixed(1) + ' م.ب' : Math.max(1, Math.round(x.f.size / 1024)) + ' ك.ب'}</small><span class="hylib"><button type="button" data-hy="mMv" data-i="${i}" data-d="-1" aria-label="أعلى">▲</button><button type="button" data-hy="mMv" data-i="${i}" data-d="1" aria-label="أسفل">▼</button><button type="button" data-hy="mDel" data-i="${i}" aria-label="حذف">✕</button></span></div>`).join('')}</div>
  <div class="hycard"><label class="hyf">اسم الملف الناتج<input class="in" data-hy="moName" value="${hyE(o.name)}"></label><div class="hyacts wrap"><button type="button" class="btn pri" data-hy="mGo">📎 ${L.length === 1 ? 'حفظه كملف PDF' : L.length === 2 ? 'دمج الملفين' : 'دمج ' + hyW(L.length, '', '', 'ملفات', 'ملفاً')}</button>${HY.out && hyKzOk() ? '<button type="button" class="btn ghost" data-hy="outKz">📥 للخزانة</button>' : ''}<button type="button" class="btn ghost" data-hy="mClr">مسح الكل</button></div></div>` : ''}`; }
async function hyMerge() { if (!HY.mrg.length || HY.busy) return; HY.busy = 1; toast('⏳ يُدمج…');
  try { await hyLib('pdf-lib.min.js', () => !!window.PDFLib); const P = window.PDFLib, out = await P.PDFDocument.create(); let bad = 0;
    for (const x of HY.mrg) { const by = new Uint8Array(await x.f.arrayBuffer());
      if (hyIsPdf(x.f)) { try { const src = await P.PDFDocument.load(by, { ignoreEncryption: true }), pg = await out.copyPages(src, src.getPageIndices()); pg.forEach(p => out.addPage(p)); } catch (e) { bad++; } }
      else { const u = URL.createObjectURL(x.f); try { const im = await hyLoadImg(u), sc = Math.min(1, 2000 / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * sc); cv.height = Math.round(im.naturalHeight * sc); const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
        const jp = await out.embedJpg(Uint8Array.from(atob(cv.toDataURL('image/jpeg', .82).split(',')[1]), c => c.charCodeAt(0))), land = cv.width > cv.height, W = land ? 841.89 : 595.28, H = land ? 595.28 : 841.89, r = Math.min((W - 56) / cv.width, (H - 56) / cv.height), pg = out.addPage([W, H]); pg.drawImage(jp, { x: (W - cv.width * r) / 2, y: (H - cv.height * r) / 2, width: cv.width * r, height: cv.height * r }); } catch (e) { bad++; } finally { URL.revokeObjectURL(u); } } }
    if (!out.getPageCount()) throw new Error('لا توجد صفحات صالحة'); const b = new Blob([await out.save()], { type: 'application/pdf' }), nm = (HY.mo.name || 'ملف مدمج').replace(/[\\/:*?"<>|]/g, '-') + '.pdf'; HY.out = { b, nm }; download(b, nm);
    if (bad) toast(`⚠ تعذّر فتح ${bad === 1 ? 'ملف واحد' : bad + ' ملفات'} (قد يكون محمياً بكلمة مرور) — دُمج الباقي`, true); hyR();
  } catch (e) { toast('تعذّر الدمج: ' + (e.message || e), true); } finally { HY.busy = 0; } }

/* ---------- 🔳 رمز QR ---------- */
function hyQrV() { const q = HY.qr; return `<div class="hytabs">${[['make', '✨ إنشاء رمز'], ['read', '🔍 قراءة رمز']].map(([k, l]) => `<button type="button" class="${q.m === k ? 'on' : ''}" data-hy="qM" data-k="${k}">${l}</button>`).join('')}</div>
  ${q.m === 'make' ? `<div class="hycard"><label class="hyf">الرابط أو النص<textarea class="in" rows="3" data-hy="qT" placeholder="مثال: رابط نموذج أو استبانة أو ملف">${hyE(q.t)}</textarea></label><label class="hyf">عنوان تحت الرمز (اختياري)<input class="in" data-hy="qC" value="${hyE(q.c == null ? hySch() : q.c)}"></label>
  <div class="hyqr"><canvas id="hyQrC" width="10" height="10"></canvas></div><div class="hyacts wrap"><button type="button" class="btn pri" data-hy="qDl">⬇ تنزيل صورة</button><button type="button" class="btn" data-hy="qPr">🖨 طباعة</button></div></div>`
  : `<label class="hydrop sm"><input type="file" data-hy="inQr" accept="image/*" hidden><span class="hydi">📷</span><b>صوّر الرمز أو اختر صورته</b><small>يُقرأ داخل جهازك</small></label>${q.r ? `<div class="hycard hyqres"><b>📌 محتوى الرمز:</b><p dir="auto">${hyE(q.r)}</p><div class="hyacts wrap">${/^https?:\/\//i.test(q.r) ? `<a class="btn pri" href="${hyE(q.r)}" target="_blank" rel="noopener noreferrer">↗ فتح الرابط</a>` : ''}<button type="button" class="btn" data-hy="qCp">📋 نسخ</button></div></div>` : ''}`}`; }
function hyQrCanvas(txt, cap, px) { if (!window.qrcode) return null; const q = window.qrcode(0, 'M'); q.addData(unescape(encodeURIComponent(txt))); q.make(); const n = q.getModuleCount(), m = 4, s = Math.max(4, Math.floor((px || 640) / (n + 2 * m))), W = (n + 2 * m) * s, capH = cap ? Math.round(s * 7) : 0;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = W + capH; const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = '#0f2a4d';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) g.fillRect((c + m) * s, (r + m) * s, s, s);
  if (cap) { g.fillStyle = '#0f2a4d'; g.font = `700 ${Math.round(s * 3.2)}px Cairo, Tahoma, sans-serif`; g.textAlign = 'center'; g.direction = 'rtl'; g.fillText(cap, W / 2, W + capH * .45, W - 2 * s); }
  return cv; }
async function hyQrDraw() { const c = document.getElementById('hyQrC'); if (!c) return; const q = HY.qr; if (!q.t.trim()) { c.width = c.height = 1; c.style.display = 'none'; return; }
  try { if (!window.qrcode) { if (typeof portQRLib === 'function') await portQRLib(); else await hyLib('qrcode.js', () => !!window.qrcode); }
    const cv = hyQrCanvas(q.t.trim(), q.c == null ? hySch() : q.c, 640); if (!cv) return; c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0); c.style.display = ''; } catch (e) { toast('النص طويل جداً على رمز واحد', true); } }
async function hyQrRead(f) { try { await hyLib('jsQR.js', () => !!window.jsQR); const u = URL.createObjectURL(f), im = await hyLoadImg(u); URL.revokeObjectURL(u);
  let res = null; for (const mx of [1400, 900, 2200]) { const sc = Math.min(1, mx / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * sc); cv.height = Math.round(im.naturalHeight * sc); const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, cv.width, cv.height); const d = g.getImageData(0, 0, cv.width, cv.height); res = window.jsQR(d.data, cv.width, cv.height, { inversionAttempts: 'attemptBoth' }); if (res) break; }
  if (!res) return toast('لم أجد رمز QR واضحاً في الصورة — قرّب الكاميرا وأعد المحاولة', true);
  let t = res.data; try { if (res.binaryData && res.binaryData.length) t = new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(res.binaryData)); } catch (e) { } HY.qr.r = t; HY.qr.m = 'read'; hyOpen('qr'); } catch (e) { toast('تعذّرت القراءة: ' + (e.message || e), true); } }

/* ---------- 📅 محوّل التاريخ ---------- */
const HY_HMN = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
function hyHP(dt) { const p = {}; new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }).formatToParts(dt).forEach(x => { p[x.type] = x.value; }); return { y: parseInt(p.year, 10), m: +p.month, d: +p.day }; }
function hyH2G(y, m, d) { const base = Date.UTC(622, 6, 19) + Math.round((y - 1) * 354.367 + (m - 1) * 29.53 + (d - 1)) * 864e5; for (let k = 0; k <= 70; k++) for (const s of k ? [k, -k] : [0]) { const t = new Date(base + s * 864e5), h = hyHP(t); if (h.y === y && h.m === m && h.d === d) return t; } return null; }
const hyDayN = t => new Date(t).toLocaleDateString('ar-SA', { weekday: 'long', timeZone: 'UTC' });
const hyGStr = t => { const x = new Date(t); return x.getUTCDate() + ' ' + ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'][x.getUTCMonth()] + ' ' + x.getUTCFullYear() + 'م'; };
function hyDtV() { const now = new Date(), tU = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()), th = hyHP(new Date(tU)), o = HY.dt; if (!o.h) o.h = { y: th.y, m: th.m, d: th.d }; if (!o.g) o.g = new Date(tU).toISOString().slice(0, 10);
  const g = new Date(o.g + 'T00:00:00Z'), gh = isNaN(g) ? null : hyHP(g), hg = hyH2G(o.h.y, o.h.m, o.h.d);
  const diff = t => { const n = Math.round((t - tU) / 864e5); return n === 0 ? 'اليوم' : n > 0 ? 'بعد ' + hyW(n, 'يوم واحد', 'يومين', 'أيام', 'يوماً') : 'قبل ' + hyW(-n, 'يوم واحد', 'يومين', 'أيام', 'يوماً'); };
  return `<div class="hytoday">اليوم: <b>${hyDayN(tU)} ${th.d} ${HY_HMN[th.m - 1]} ${th.y} هـ</b> · ${hyGStr(tU)}</div>
  <div class="hycard"><h4>من هجري إلى ميلادي</h4><div class="hyrow3"><select class="in" data-hy="hD">${[...Array(30).keys()].map(i => `<option${i + 1 === o.h.d ? ' selected' : ''}>${i + 1}</option>`).join('')}</select><select class="in" data-hy="hM">${HY_HMN.map((n, i) => `<option value="${i + 1}"${i + 1 === o.h.m ? ' selected' : ''}>${n}</option>`).join('')}</select><input class="in" type="number" inputmode="numeric" data-hy="hY" value="${o.h.y}" min="1300" max="1600"></div>
  <div class="hyres">${hg ? `<b>${hyDayN(hg)} ${hyGStr(hg)}</b><small>${diff(hg.getTime())}</small>` : '<b>تاريخ غير موجود في تقويم أم القرى</b><small>هذا الشهر لا يبلغ هذا اليوم</small>'}</div></div>
  <div class="hycard"><h4>من ميلادي إلى هجري</h4><input class="in" type="date" data-hy="gIn" value="${o.g}"><div class="hyres">${gh ? `<b>${hyDayN(g)} ${gh.d} ${HY_HMN[gh.m - 1]} ${gh.y} هـ</b><small>${diff(g.getTime())}</small>` : '<b>اختر تاريخاً</b>'}</div></div>
  <p class="hint">يعتمد تقويم أم القرى المعتمد في المملكة.</p>`; }

/* ---------- ⏱ توقيت الحصص ---------- */
const hyHM = m => m == null ? '—' : ((h => (h % 12 || 12))(Math.floor(m / 60))) + ':' + String(m % 60).padStart(2, '0') + ' ' + (m >= 720 ? 'م' : 'ص');
const hyIn = m => m == null ? '' : String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
function hyNow(P) { const d = new Date(), n = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60, S = P.filter(p => p.a != null && p.b != null).sort((a, b) => a.a - b.a);
  if (!S.length) return null; const cur = S.find(p => n >= p.a && n < p.b), nx = S.find(p => p.a > n);
  if (cur) return { k: 'in', p: cur, left: cur.b - n, pct: (n - cur.a) / (cur.b - cur.a) * 100, nx };
  if (n < S[0].a) return { k: 'pre', p: S[0], left: S[0].a - n };
  if (nx) return { k: 'gap', p: nx, left: nx.a - n }; return { k: 'end' }; }
const hyMS = m => { const s = Math.max(0, Math.round(m * 60)), h = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60; return (h ? h + ':' + String(mm).padStart(2, '0') : mm) + ':' + String(ss).padStart(2, '0'); };
function hyTmV() { const P = hyDB().per, ed = HY.tm.ed || !P.length;
  if (ed) return `<div class="hycard"><h4>⚙ أوقات الحصص</h4>${hyDB().perSrc === 'att' ? '<p class="hint">أُخذت الأوقات من آخر تقرير رصد حضور قرأته — عدّلها إن لزم.</p>' : '<p class="hint">أدخل بداية ونهاية كل حصة مرة واحدة — أو اقرأ تقرير رصد الحضور من مدرستي فتؤخذ الأوقات منه تلقائياً.</p>'}
    <div class="hyper">${(P.length ? P : [{ n: 'الأولى', a: null, b: null }]).map((p, i) => `<div><input class="in" data-hy="pN" data-i="${i}" value="${hyE(p.n)}" aria-label="اسم الحصة"><input class="in" type="time" data-hy="pA" data-i="${i}" value="${hyIn(p.a)}" aria-label="البداية"><input class="in" type="time" data-hy="pB" data-i="${i}" value="${hyIn(p.b)}" aria-label="النهاية"><button type="button" class="btn sm ghost" data-hy="pDel" data-i="${i}" aria-label="حذف">✕</button></div>`).join('')}</div>
    <div class="hyacts wrap"><button type="button" class="btn" data-hy="pAdd">＋ حصة</button>${P.length ? '<button type="button" class="btn pri" data-hy="pDone">✓ تم</button>' : ''}</div></div>`;
  return `<div class="hytm" id="hyTm"></div><div class="hyperl">${P.map(p => `<span data-a="${p.a}" data-b="${p.b}"><b>${hyE(p.n)}</b>${hyHM(p.a)} – ${hyHM(p.b)}</span>`).join('')}</div><div class="hyacts"><button type="button" class="btn ghost" data-hy="pEd">⚙ تعديل الأوقات</button></div>`; }
function hyTmTick() { clearInterval(HY.tmI); const f = () => { const el = document.getElementById('hyTm'); if (!el) { clearInterval(HY.tmI); HY.tmI = 0; return; } const s = hyNow(hyDB().per);
  el.innerHTML = !s ? '' : s.k === 'in' ? `<small>الآن</small><b>الحصة ${hyE(s.p.n)}</b><div class="hytmc">${hyMS(s.left)}</div><small>متبقٍ حتى ${hyHM(s.p.b)}</small><div class="hytmb"><i style="width:${s.pct.toFixed(1)}%"></i></div>${s.nx ? `<small>التالية: الحصة ${hyE(s.nx.n)} — ${hyHM(s.nx.a)}</small>` : '<small>آخر حصة في اليوم</small>'}`
    : s.k === 'end' ? '<small>انتهى</small><b>اليوم الدراسي</b><div class="hytmc">✓</div>' : `<small>${s.k === 'pre' ? 'قبل بداية اليوم' : 'بين الحصص'}</small><b>تبدأ الحصة ${hyE(s.p.n)} بعد</b><div class="hytmc">${hyMS(s.left)}</div><small>${hyHM(s.p.a)}</small>`;
  document.querySelectorAll('.hyperl span').forEach(x => { x.classList.toggle('on', !!(s && s.k === 'in' && +x.dataset.a === s.p.a)); }); }; f(); HY.tmI = setInterval(f, 1000); }

/* ---------- 🌐 صفحة HTML ← PDF منسّق بترويستنا ---------- */
const HY_JUNK = 'script,style,noscript,template,nav,header,footer,aside,svg,iframe,object,input,select,textarea,button,form label,.btn,a.btn,.breadcrumb,.navbar,.sidebar,.offcanvas,.modal,.dropdown-menu,.toast,.tooltip,.sf-hidden,.d-none,.visually-hidden,.sr-only,[hidden],[aria-hidden="true"],.cs-banner,.dga-btn-back,.pagination';
function hyLines(el) { const out = []; const rec = n => { if (n.nodeType === 3) { const t = hyN(n.textContent); if (t) { if (out.length && out.cur) out[out.length - 1] += ' ' + t; else out.push(t); out.cur = 1; } return; } if (n.nodeType !== 1) return;
    const blk = /^(DIV|P|LI|BR|TR|H[1-6]|SECTION|ARTICLE|UL|OL|DL|DT|DD|TABLE)$/.test(n.tagName) || /badge|pill/.test(n.className || ''); if (blk) out.cur = 0; [...n.childNodes].forEach(rec); if (blk) out.cur = 0; }; rec(el); return out.filter(Boolean); }
function hyH2P(d, name) { const root = (d.querySelector('main,[role=main],#main-content,#content,.main-content') || d.body).cloneNode(true);
  root.querySelectorAll(HY_JUNK).forEach(x => x.remove()); root.querySelectorAll('[style]').forEach(x => { if (/display\s*:\s*none|visibility\s*:\s*hidden/i.test(x.getAttribute('style'))) x.remove(); });
  const B = [], seen = new Set(), push = b => { const k = b.k + '|' + (b.t || JSON.stringify(b.R || b.I || b.L || '').slice(0, 400)); if (seen.has(k)) return; seen.add(k); B.push(b); };
  const walk = el => { [...el.children].forEach(c => { const tg = c.tagName;
      if (tg === 'TABLE') { const R = [...c.rows].map(tr => [...tr.cells].map(td => ({ L: hyLines(td), h: td.tagName === 'TH' || tr.parentNode.tagName === 'THEAD', cs: td.colSpan || 1 }))).filter(r => r.some(x => x.L.length));
        if (!R.length) return; const w = Math.max(...R.map(r => r.reduce((a, x) => a + x.cs, 0))), keep = [...Array(w).keys()].filter(j => R.some(r => { let k = 0; for (const x of r) { if (j >= k && j < k + x.cs) return x.L.length > 0; k += x.cs; } return false; }));
        const R2 = R.map(r => { const cells = []; r.forEach(x => { for (let i = 0; i < x.cs; i++) cells.push(i ? null : x); }); return keep.map(j => cells[j] === undefined ? { L: [] } : cells[j]).filter(x => x !== null); });
        return push({ k: 't', R: R2, hd: R2[0].every(x => x.h) || R2.length > 1 }); }
      if (/^H[1-6]$/.test(tg)) { const t = hyN(c.textContent); if (t) push({ k: 'h', t, l: +tg[1] }); return; }
      if (c.querySelector('table,h1,h2,h3,h4,h5,h6')) return walk(c);
      let kids = [...c.children].filter(x => hyN(x.textContent)); const txt = hyN(c.textContent); if (!txt) return;
      for (let g = 0; g < 4 && kids.length === 1 && kids[0].children.length; g++) kids = [...kids[0].children].filter(x => hyN(x.textContent));
      if (kids.length >= 2 && kids.length <= 8 && kids.every(x => hyN(x.textContent).length <= 90) && kids.some(x => /\d/.test(x.textContent))) return push({ k: 'g', I: kids.map(hyLines) });
      if (txt.length <= 1200) push({ k: 'p', L: hyLines(c) }); else walk(c); }); };
  walk(root);
  const ttl = hyN((d.querySelector('title') || {}).textContent || '').replace(/^[^|]*\|\s*/, '') || (B.find(b => b.k === 'h') || {}).t || name;
  const BB = B.filter(b => !(b.k === 'h' && b.t === ttl) && !(b.k === 'p' && b.L.join(' ') === ttl));
  return { ttl, B: BB, on: BB.map(() => true), land: BB.some(b => b.k === 't' && b.R[0].length > 6) ? 1 : 0, name }; }
function hyH2PG(o) { const land = o.or === 'l' || (o.or !== 'p' && o.land), H = land ? 138 : 222, W = land ? 270 : 182, G = []; let cur = [], h = 0;
  const flush = () => { if (cur.length) G.push({ land, t: o.ttl, pages: [cur.join('')] }); cur = []; h = 0; };
  const add = (html, mm) => { if (h + mm > H && cur.length) flush(); cur.push(html); h += mm; };
  add(title(hyE(o.ttl), hyE(hySch() + (typeof pfHij === 'function' ? ' — ' + pfHij(Date.now()) : ''))), 16);
  const cellH = (x, cw) => x && x.L ? x.L.reduce((a, t) => a + Math.max(1, Math.ceil(t.length / Math.max(6, cw * .5))), 0) : 1;
  o.B.forEach((b, bi) => { if (!o.on[bi]) return;
    if (b.k === 'h') return add(`<p style="font-weight:800;font-size:${b.l <= 3 ? 12.5 : 11}pt;margin:3mm 0 1.5mm;color:#0f2a4d">${hyE(b.t)}</p>`, 9);
    if (b.k === 'p') return add(`<p style="margin:1mm 0;font-size:10pt;line-height:1.6">${b.L.map(hyE).join('<br>')}</p>`, 5 + b.L.length * 5);
    if (b.k === 'g') return add(`<div style="display:flex;flex-wrap:wrap;gap:2.5mm;margin:2mm 0">${b.I.map(L => `<div style="flex:1 1 28%;border:1px solid #cbd5e1;border-radius:2.5mm;padding:2mm 3mm;text-align:center;background:#f8fafc">${L.map((t, i) => `<div style="${i ? 'font-size:8.5pt;color:#475569' : 'font-size:12pt;font-weight:800;color:#0f2a4d'}">${hyE(t)}</div>`).join('')}</div>`).join('')}</div>`, 6 + Math.ceil(b.I.length / 3) * 16);
    const n = b.R[0].length, cw = W / n, fs = n > 8 ? 7.6 : n > 5 ? 8.4 : 9.4, hdr = b.hd ? b.R[0] : null, rows = b.hd ? b.R.slice(1) : b.R;
    const hl = t => /^(لم يتم|لم ي|غائب|متأخر|غير مرصود|متعثر)/.test(t) ? `<b style="color:#b91c1c">${hyE(t)}</b>` : /^(تم الرصد|حاضر|مكتمل|ناجح)/.test(t) ? `<b style="color:#15803d">${hyE(t)}</b>` : hyE(t), mk = r => r.map(x => ({ v: (x && x.L ? x.L : []).map(hl).join('<br>'), al: 'center', fs: fs + 'pt' }));
    const head = hdr ? [hdr.map(x => ({ v: (x.L || []).map(hyE).join('<br>'), bg: HCOL, b: true, fs: fs + 'pt' }))] : [];
    const hh = hdr ? Math.max(...hdr.map(x => cellH(x, cw))) * 4.3 + 2 : 0; let chunk = [], ch = 0;
    const out = () => { if (chunk.length) { cur.push(T(head.concat(chunk.map(r => r.c)), { cls: 'dense' })); h += hh + ch + 3; } chunk = []; ch = 0; };
    rows.forEach(r => { const rh = Math.max(...r.map(x => cellH(x, cw))) * (fs * .46) + 2; if (h + hh + ch + rh + 3 > H) { out(); flush(); } chunk.push({ c: mk(r), h: rh }); ch += rh; }); out(); });
  flush(); return G; }
function hyH2PV() { const o = HY.h2p; if (!o) return `<div class="hyempty"><p>أسقط صفحة محفوظة (HTML) من أي منصة — مدرستي أو نور أو غيرهما — فتتحول إلى ملف PDF مرتب بترويستنا: تُحذف القوائم والأزرار والإعلانات، وتبقى العناوين والجداول والأرقام في صفحات A4 منسقة.</p><label class="hydrop sm"><input type="file" data-hy="in" accept=".html,.htm,.mhtml" hidden><span class="hydi">🌐</span><b>اختر الصفحة المحفوظة</b></label></div>`;
  const nm = b => b.k === 'h' ? '🔖 ' + b.t : b.k === 't' ? `🧾 جدول (${b.R.length - (b.hd ? 1 : 0)} صفاً × ${b.R[0].length})` : b.k === 'g' ? '🔢 ملخص أرقام (' + b.I.length + ')' : '📝 ' + b.L.join(' · ').slice(0, 60);
  return `<div class="hycard"><label class="hyf">العنوان<input class="in" data-hy="h2Ttl" value="${hyE(o.ttl)}"></label>
  <p class="hint">اتجاه الصفحة:</p><div class="hychips">${[['a', '🔄 تلقائي'], ['p', '▯ عمودي'], ['l', '▭ أفقي']].map(([k, l]) => `<button type="button" class="hychip${(o.or || 'a') === k ? ' on' : ''}" data-hy="h2Or" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="hyacts wrap"><button type="button" class="btn pri" data-hy="h2Pr">🖨 معاينة وطباعة</button><button type="button" class="btn" data-hy="h2Pdf">📄 PDF</button>${o.B.some(b => b.k === 't') ? '<button type="button" class="btn ghost" data-hy="h2Tbl">🧾 الجداول ككشف</button>' : ''}${hyKzOk() ? '<button type="button" class="btn ghost" data-hy="h2Kz">📥 للخزانة</button>' : ''}</div></div>
  <div class="hysec"><h4>📑 محتوى الصفحة (اضغط لإخفاء ما لا تريده)</h4><div class="hylist">${o.B.map((b, i) => `<button type="button" class="hyli hyblk${o.on[i] ? '' : ' off'}" data-hy="h2On" data-i="${i}"><span class="hywn">${o.on[i] ? '✓' : ''}</span><b>${hyE(nm(b))}</b></button>`).join('') || '<p class="hint">لم أجد محتوى واضحاً في الصفحة.</p>'}</div></div>`; }

/* ---------- 🔗 مطابقة أسماء مدرستي مع ملف الإرشاد الطلابي (نور) ---------- */
const hyNm = s => hyN(s).replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[^\u0621-\u064Aa-z0-9 ]/gi, ' ').replace(/(^| )(بن|ابن|بنت)(?= |$)/g, ' ').replace(/(^| )(عبد|ابو|أبو) +/g, '$1$2').replace(/\s+/g, ' ').trim();
const hyTok = s => hyNm(s).split(' ').filter(Boolean);
function hyLev(a, b) { if (a === b) return 0; if (Math.abs(a.length - b.length) > 1) return 2; let d = 0, i = 0, j = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return 2; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } return d + (a.length - i) + (b.length - j); }
const hyTEq = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && hyLev(a, b) <= 1);
function hySubseq(s, l) { let j = 0; for (const t of l) { if (j < s.length && hyTEq(s[j], t)) j++; } return j === s.length; }
const HY_COL = { n: /^(اسم الطالب|الاسم|اسم المستخدم|الاسم الكامل|اسم الطالب رباعي|اسم الطالب الرباعي|اسم)$|^اسم الطالب|^الاسم/, id: /هوي[ةه]|السجل المدني|رقم الطالب|الإقامة|الاقامة|رقم السجل|رقم الهوية/, g: /^(الصف|رقم الصف|الصف الدراسي|المرحلة|السنة)/, c: /الفصل|الشعبة/, ph: /جوال|هاتف|موبايل|رقم ولي|التواصل/, ty: /^(نوع|الفئة|الدور|نوع المستخدم|الصفة)/ };
function hyRecs(T, src) { const out = []; T.forEach(t => { const R = t.R; let hi = R.findIndex(r => r.some(c => HY_COL.n.test(c)) && r.filter(Boolean).length >= 2); if (hi < 0) return;
    const H = R[hi], col = k => H.findIndex(c => HY_COL[k].test(c) && !(k === 'g' && /الفصل/.test(c) && !/^الصف/.test(c))), ci = { n: col('n'), id: col('id'), g: col('g'), c: col('c'), ph: col('ph'), ty: col('ty') };
    if (ci.c === ci.g) ci.c = -1; const above = R.slice(0, hi).map(r => r.join(' ')).join(' ') + ' ' + (t.n || ''), fc = (above.match(/الفصل\s*[:：]?\s*([^\s،,]+)/) || [])[1] || '', fg = (above.match(/الصف\s*[:：]?\s*([^:：]+?)(?=\s+الفصل|$)/) || [])[1] || '';
    R.slice(hi + 1).forEach(r => { const n = (r[ci.n] || '').trim(); if (!n || HY_COL.n.test(n) || hyTok(n).length < 2) return; let g = ci.g >= 0 ? r[ci.g] : fg, c = ci.c >= 0 ? r[ci.c] : fc;
      if (ci.g >= 0 && ci.c < 0 && / - /.test(g || '')) { const pr = g.split(/\s+-\s+/); c = pr.pop(); g = pr.join(' - '); }
      out.push({ n, tk: hyTok(n), id: ci.id >= 0 ? r[ci.id] : '', g: (g || '').trim(), c: (c || '').trim(), ph: ci.ph >= 0 ? r[ci.ph] : '', ty: ci.ty >= 0 ? r[ci.ty] : '', src }); }); }); return out; }
async function hyTables(f) { const x = hyExt(f);
  if (/^(html?|xhtml|mht|mhtml)$/.test(x) || /html/.test(f.type)) return hyHtmlTables(new DOMParser().parseFromString(await f.text(), 'text/html'));
  const wb = x === 'csv' ? XLSX.read((await f.text()).replace(/^\uFEFF/, ''), { type: 'string' }) : XLSX.read(new Uint8Array(await f.arrayBuffer()), { type: 'array' });
  return wb.SheetNames.map(n => ({ n, R: XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' }).map(r => r.map(hyN)) })).filter(t => t.R.length > 1); }
function hyMatch() { const M = HY.mt, A = M.A, ix = {}; A.forEach((a, i) => { a.i = i; a.full = a.tk.join(' '); (ix[a.full] = ix[a.full] || []).push(a); });
  M.res = M.B.map(b => { const tch = /معلم|منسوب|موظف|إداري|اداري/.test(b.ty || ''); if (tch) return { b, st: 't', C: [] };
    const full = b.tk.join(' '); let C = ix[full] || [];
    if (C.length === 1) return { b, st: 'ok', C, a: C[0], how: 'تطابق تام' }; if (C.length > 1) return { b, st: 'sim', C, how: 'أكثر من طالب بالاسم نفسه' };
    C = A.filter(a => b.tk.length >= 2 && hyTEq(a.tk[0], b.tk[0]) && hyTEq(a.tk[a.tk.length - 1], b.tk[b.tk.length - 1]) && hySubseq(b.tk, a.tk));
    if (C.length === 1) return { b, st: 'ok', C, a: C[0], how: C[0].tk.length === b.tk.length ? 'فرق إملائي بسيط' : 'اسم مختصر' }; if (C.length > 1) return { b, st: 'sim', C: C.slice(0, 6), how: 'الاسم مختصر ويطابق أكثر من طالب' };
    const sc = A.map(a => { let m = 0; b.tk.forEach(t => { if (a.tk.some(u => hyTEq(t, u))) m++; }); return { a, s: m / Math.max(b.tk.length, 2) - (hyTEq(a.tk[0], b.tk[0]) ? 0 : .3) }; }).filter(x => x.s >= .6).sort((x, y) => y.s - x.s);
    if (sc.length) return { b, st: 'sim', C: sc.slice(0, 5).map(x => x.a), how: 'تشابه جزئي — يحتاج تأكيدك' };
    return { b, st: 'no', C: [] }; }); M.sel = {}; }
const HY_MST = { ok: ['مطابق', '✅', '#16a34a'], man: ['مؤكد يدوياً', '☑️', '#0d9488'], sim: ['متشابه', '⚠️', '#d97706'], no: ['غير مطابق', '❌', '#dc2626'], t: ['معلم', '👨‍🏫', '#64748b'] };
const hyGc = r => r.a ? r.a.g : r.b.g, hyCc = r => r.a ? r.a.c : r.b.c;
const hyNum = s => { const m = hyN(s).match(/\d+/); return m ? +m[0] : 999; };
function hyMtRows() { const M = HY.mt, f = M.f; return (M.res || []).filter(r => (f.st === 'all' ? r.st !== 't' : f.st === 'ok' ? (r.st === 'ok' || r.st === 'man') : r.st === f.st) && (!f.g || hyGc(r) === f.g) && (!f.c || hyCc(r) === f.c) && (!f.q || (r.b.n + ' ' + (r.a ? r.a.n : '')).includes(f.q)))
  .sort((x, y) => (hyGc(x) || '').localeCompare(hyGc(y) || '', 'ar') || hyNum(hyCc(x)) - hyNum(hyCc(y)) || x.b.n.localeCompare(y.b.n, 'ar')); }
const hyPh = s => { let d = hyN(s).replace(/\D/g, ''); if (/^05\d{8}$/.test(d)) d = '966' + d.slice(1); else if (/^5\d{8}$/.test(d)) d = '966' + d; else if (/^009665\d{8}$/.test(d)) d = d.slice(2); return /^9665\d{8}$/.test(d) ? d : ''; };
const hyPhS = s => { const d = hyPh(s); return d ? '0' + d.slice(3) : hyN(s); };
function hyMtV() { const M = HY.mt || (HY.mt = { A: [], B: [], fa: [], fb: [], f: { st: 'all' }, ph: 1, sel: {} });
  const slot = (k, n, fs, ic, t, d) => `<label class="hydrop sm${fs.length ? ' done' : ''}"><input type="file" data-hy="${k}" multiple accept=".xlsx,.xls,.csv,.html,.htm" hidden><span class="hydi">${fs.length ? '✅' : ic}</span><span><b>${t}</b><small>${fs.length ? hyE(fs.join('، ')) + ' — ' + n + ' اسماً' : d}</small></span></label>`;
  let h = `${slot('inA', M.A.length, M.fa, '📘', '١) ملف بيانات الإرشاد الطلابي (نور)', 'التقارير ← التقارير الإحصائية ← بيانات الإرشاد الطلابي ← تصدير. يمكن رفع ملف لكل فصل دفعة واحدة')}
  ${slot('inB', M.B.length, M.fb, '📗', '٢) ملف مدرستي (من لم يدخل المنصة)', 'كشف الأسماء المصدَّر من مدرستي')}
  ${M.A.length && M.B.length ? `<div class="hyacts"><button type="button" class="btn pri" data-hy="mtGo" style="flex:1">⚡ ${M.res ? 'أعد المطابقة' : 'نفّذ المطابقة'}</button>${M.A.length || M.B.length ? '<button type="button" class="btn ghost" data-hy="mtClr">🗑 مسح</button>' : ''}</div>` : (M.A.length || M.B.length ? '<div class="hyacts"><button type="button" class="btn ghost" data-hy="mtClr">🗑 مسح</button></div>' : '')}`;
  if (!M.res) return h + '<p class="hypriv">🔒 الأسماء والجوالات تُعالج داخل جهازك فقط، ولا تُحفظ بعد إغلاق الصفحة.</p>';
  const R = M.res, cnt = k => R.filter(r => k === 'ok' ? r.st === 'ok' || r.st === 'man' : r.st === k).length, L = hyMtRows(), G = [...new Set(R.filter(r => r.st !== 't').map(hyGc).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ar')), Cc = [...new Set(R.filter(r => r.st !== 't' && (!M.f.g || hyGc(r) === M.f.g)).map(hyCc).filter(Boolean))].sort((a, b) => hyNum(a) - hyNum(b)), nsel = Object.keys(M.sel).length;
  h += `<div class="hykps hykps4">${[['مدرستي', R.filter(r => r.st !== 't').length, '#0f5a6b'], ['مطابق', cnt('ok'), '#16a34a'], ['متشابه', cnt('sim'), '#d97706'], ['غير مطابق', cnt('no'), '#dc2626']].map(([l, v, c]) => `<div class="hykp" style="--c:${c}"><b>${v}</b><small>${l}</small></div>`).join('')}</div>${cnt('t') ? `<p class="hint">👨‍🏫 ${cnt('t')} من منسوبي المدرسة في ملف مدرستي — استُبعدوا من مطابقة الطلاب.</p>` : ''}
  <div class="hychips">${[['all', 'الكل'], ['ok', '✅ مطابق'], ['sim', '⚠️ متشابه'], ['no', '❌ غير مطابق']].concat(cnt('t') ? [['t', '👨‍🏫 المعلمون']] : []).map(([k, l]) => `<button type="button" class="hychip${M.f.st === k ? ' on' : ''}" data-hy="mtSt" data-k="${k}">${l}</button>`).join('')}</div>
  ${G.length > 1 ? `<div class="hychips">${['', ...G].map(g => `<button type="button" class="hychip${(M.f.g || '') === g ? ' on' : ''}" data-hy="mtG" data-k="${hyE(g)}">${g ? hyE(g) : 'كل الصفوف'}</button>`).join('')}</div>` : ''}
  ${Cc.length > 1 ? `<div class="hychips">${['', ...Cc].map(c => `<button type="button" class="hychip${(M.f.c || '') === c ? ' on' : ''}" data-hy="mtC" data-k="${hyE(c)}">${c ? 'فصل ' + hyE(c) : 'كل الفصول'}</button>`).join('')}</div>` : ''}
  <input class="in" data-hy="mtQ" placeholder="🔍 ابحث باسم الطالب…" value="${hyE(M.f.q || '')}">
  <div class="hycard"><div class="hychips"><button type="button" class="hychip${M.ph ? ' on' : ''}" data-hy="mtPh">📱 إظهار الجوال في الكشوف</button><button type="button" class="hychip" data-hy="mtAll">${L.length && L.every(r => M.sel[R.indexOf(r)]) ? '☐ إلغاء التحديد' : '☑ تحديد المعروض'}</button></div><p class="hint">${nsel ? `<b>${nsel}</b> محدد — التصدير يشمل المحدد فقط` : `التصدير يشمل المعروض (<b>${L.length}</b>)`} · الكشف المطبوع مقسّم حسب الفصل.</p>
  <div class="hyacts wrap"><button type="button" class="btn pri" data-hy="mtPr">🖨 كشوف الفصول</button><button type="button" class="btn" data-hy="mtPdf">📄 PDF</button><button type="button" class="btn" data-hy="mtXl">📊 Excel</button></div></div>
  <div class="hymt">${L.slice(0, 200).map(r => { const i = R.indexOf(r), s = HY_MST[r.st], a = r.a;
    return `<div class="hymr" style="--c:${s[2]}"><label class="hymck"><input type="checkbox" data-hy="mtSel" data-i="${i}"${M.sel[i] ? ' checked' : ''}></label><div class="hymb"><div class="hymh"><b>${hyE(r.b.n)}</b><em>${s[1]} ${s[0]}</em></div>
    ${a ? `<small>${a.n !== r.b.n ? '↩ في نور: ' + hyE(a.n) + ' · ' : ''}${hyE([a.g, a.c && 'فصل ' + a.c].filter(Boolean).join(' · '))}${a.id ? ' · ' + hyE(a.id) : ''}${a.ph && M.ph ? ' · 📱 ' + hyE(hyPhS(a.ph)) : ''}</small>` : r.st === 'no' ? '<small>لم يُعثر عليه في ملف الإرشاد: قد يكون منقولاً، أو الاسم مكتوب بطريقة مختلفة كثيراً.</small>' : r.st === 't' ? `<small>${hyE(r.b.ty)}</small>` : `<small>${hyE(r.how || '')} — اختر الطالب الصحيح:</small>`}
    ${r.st === 'sim' ? `<div class="hymc">${r.C.map((c, k) => `<button type="button" data-hy="mtPick" data-i="${i}" data-k="${k}">${hyE(c.n)}<small>${hyE([c.g, c.c && 'فصل ' + c.c].filter(Boolean).join(' · '))}</small></button>`).join('')}<button type="button" class="no" data-hy="mtNo" data-i="${i}">ليس منهم</button></div>` : ''}
    ${r.st === 'man' ? `<button type="button" class="hymu" data-hy="mtUndo" data-i="${i}">↺ تراجع</button>` : ''}</div>${a && hyPh(a.ph) ? `<button type="button" class="hywa" data-hy="mtWa" data-i="${i}" title="رسالة لولي الأمر">💬</button>` : ''}</div>`; }).join('') || '<p class="hint">لا توجد أسماء بهذه التصفية.</p>'}${L.length > 200 ? `<p class="hint">يُعرض أول 200 — الكشوف وExcel تشمل الـ${L.length} كلها.</p>` : ''}</div>`;
  return h; }
async function hyMtAdd(F, isA) { hyMtV(); const M = HY.mt; let n = 0;
  for (const f of F) { try { const rc = hyRecs(await hyTables(f), f.name); if (!rc.length) { toast('لم أجد عمود أسماء في «' + f.name + '» — تأكد أنه الملف الصحيح', true); continue; } if (isA) { M.A = M.A.concat(rc); M.fa.push(f.name); } else { M.B = M.B.concat(rc); M.fb.push(f.name); } n += rc.length; } catch (e) { toast('تعذّرت قراءة «' + f.name + '»', true); } }
  if (n) { M.res = null; toast('✓ قُرئ ' + n + ' اسماً'); } HY.v = 'mt'; hyOpen(); }
function hyMtOut() { const M = HY.mt, R = M.res, ks = Object.keys(M.sel).map(Number); return ks.length ? ks.map(i => R[i]).filter(Boolean).sort((x, y) => (hyGc(x) || '').localeCompare(hyGc(y) || '', 'ar') || hyNum(hyCc(x)) - hyNum(hyCc(y))) : hyMtRows(); }
function hyMtG() { const M = HY.mt, L = hyMtOut(), by = {}; L.forEach(r => { const k = [hyGc(r) || 'بدون صف', hyCc(r) ? 'فصل ' + hyCc(r) : ''].filter(Boolean).join(' — '); (by[k] = by[k] || []).push(r); });
  const ttl = hyE(M.ttl || 'الطلاب الذين لم يدخلوا منصة مدرستي'), head = ['م', 'اسم الطالب', 'رقم الطالب', ...(M.ph ? ['جوال ولي الأمر'] : []), 'الحالة', 'ملاحظات'];
  return Object.keys(by).sort((x, y) => (x === 'بدون صف') - (y === 'بدون صف')).flatMap(k => kzTblG(ttl, hyE(hySch() + ' — ' + k + ' — العدد: ' + by[k].length), head, by[k].map((r, i) => [kzLab(i + 1), hC(r.a ? r.a.n : r.b.n, 'right'), hC(r.a ? r.a.id : ''), ...(M.ph ? [hC(r.a ? hyPhS(r.a.ph) : '')] : []), hC(HY_MST[r.st][0]), hC('')]), { per: 24, foot: hyFoot() })); }
function hyMtWaT(r) { return `السلام عليكم ورحمة الله\nولي أمر الطالب/ ${r.a.n}${r.a.g ? ' — ' + r.a.g : ''}${r.a.c ? ' فصل ' + r.a.c : ''}\nنفيدكم بأن ابنكم لم يسجّل دخوله في منصة مدرستي حتى الآن، ونأمل متابعته في الدخول للمنصة ومتابعة دروسه وواجباته.\nشاكرين تعاونكم 🌷${hySch() ? '\n' + hySch() : ''}`; }

/* ---------- الأحداث ---------- */
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-hy]'); if (!b || !b.closest('#hyOv,.hytop')) return; const a = b.dataset.hy, A = hyDB().att, r = A[HY.att];
  if (b.tagName === 'INPUT' || b.tagName === 'SELECT' || b.tagName === 'TEXTAREA' || a === 'drop') return;
  if (a === 'open') return hyOpen('home'); if (a === 'close') return hyClose(); if (a === 'home') { HY.v = 'home'; return hyR(); }
  if (HY_V[a] && a !== 'att') { HY.v = a; if (a !== 'img' && a !== 'mrg') HY.out = null; return hyR(); }
  if (a === 'attGo') { HY.v = 'att'; return hyR(); } if (a === 'tbl0') { HY.tbl = null; HY.v = 'tbl'; return hyR(); }
  if (a === 'attOpen') { HY.att = b.dataset.k; HY.v = 'att'; return hyR(); } if (a === 'tab') { HY.tab = b.dataset.k; return hyR(); }
  if (a === 'oneImg') return hyAddImgs([HY.one]); if (a === 'oneQr') return hyQrRead(HY.one);
  if (r && a === 'waT') return hyWa(hyMsgT(r, hyByT(r)[+b.dataset.i])); if (r && a === 'waAll') return hyWa(hyMsgAll(r)); if (r && a === 'cpAll') return hyCopy(hyMsgAll(r));
  const nm = r ? 'متابعة رصد الحضور ' + r.d.replace(/\//g, '-') : '';
  if (r && a === 'attPrint') return openPreview(hyAttG(r), nm); if (r && a === 'attPdf') { toast('⏳ يُجهَّز ملف PDF…'); return downloadPdf(hyAttG(r), nm); } if (r && a === 'attKz') return hyToKz(hyAttG(r), nm);
  if (a === 'histPrint') return openPreview(hyHistG(), 'سجل متابعة رصد الحضور');
  if (r && a === 'attDel') { if (b.dataset.ok !== '1') { b.dataset.ok = '1'; b.textContent = '⚠ اضغط مرة أخرى لحذف ' + r.d; return setTimeout(() => { if (b.isConnected) { b.dataset.ok = ''; b.textContent = '🗑 حذف تقرير هذا اليوم'; } }, 3500); } delete A[r.k]; hySave(); HY.att = Object.keys(A).sort().pop() || null; toast('حُذف تقرير ' + r.d); return hyR(); }
  if (a === 'tSel') { HY.tbl.i = +b.dataset.i; HY.tbl.off = {}; return hyR(); } if (a === 'tCol') { const j = b.dataset.j; HY.tbl.off[j] = !HY.tbl.off[j]; if (!hyTblCur().cols.length) HY.tbl.off[j] = false; return hyR(); }
  if (a === 'tPrint') return openPreview(hyTblG(), HY.tbl.name || 'كشف'); if (a === 'tPdf') { toast('⏳ يُجهَّز ملف PDF…'); return downloadPdf(hyTblG(), HY.tbl.name || 'كشف'); }
  if (a === 'tXl') { const { H, cols, R } = hyTblCur(), ws = XLSX.utils.aoa_to_sheet([cols.map(j => H[j]), ...R.map(x => cols.map(j => x[j]))]); ws['!cols'] = cols.map(() => ({ wch: 18 })); const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] }; XLSX.utils.book_append_sheet(wb, ws, 'الكشف'); return XLSX.writeFile(wb, (HY.tbl.name || 'كشف').replace(/[\\/:*?"<>|]/g, '-') + '.xlsx'); }
  if (a === 'iMv' || a === 'mMv') { const L = a === 'iMv' ? HY.img : HY.mrg, i = +b.dataset.i, j = i + +b.dataset.d; if (j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; HY.out = null; return hyR(); }
  if (a === 'iDel') { const x = HY.img.splice(+b.dataset.i, 1)[0]; if (x) URL.revokeObjectURL(x.u); HY.out = null; return hyR(); } if (a === 'mDel') { HY.mrg.splice(+b.dataset.i, 1); HY.out = null; return hyR(); }
  if (a === 'iClr') { HY.img.forEach(x => URL.revokeObjectURL(x.u)); HY.img = []; HY.out = null; return hyR(); } if (a === 'mClr') { HY.mrg = []; HY.out = null; return hyR(); }
  if (a === 'ioM') { HY.io.m = !HY.io.m; return hyR(); } if (a === 'ioFit') { HY.io.fit = !HY.io.fit; return hyR(); }
  if (a === 'iGo') return hyImgPdf(); if (a === 'mGo') return hyMerge(); if (a === 'outKz' && HY.out) return hyBlobToKz(HY.out.b, HY.out.nm);
  if (a === 'qM') { HY.qr.m = b.dataset.k; return hyR(); } if (a === 'qCp') return hyCopy(HY.qr.r);
  if (a === 'qDl' || a === 'qPr') { const q = HY.qr; if (!q.t.trim()) return toast('اكتب الرابط أو النص أولاً', true); const cv = hyQrCanvas(q.t.trim(), q.c == null ? hySch() : q.c, 1200); if (!cv) return;
    if (a === 'qDl') return cv.toBlob(bl => download(bl, 'رمز QR.png'), 'image/png');
    return openPreview([{ t: 'رمز QR', pages: [`<div style="text-align:center;padding-top:30mm"><img src="${cv.toDataURL('image/png')}" style="width:120mm"></div>`] }], 'رمز QR'); }
  if (a === 'pAdd') { const P = hyDB().per, l = P[P.length - 1]; P.push({ n: ['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة', 'التاسعة'][P.length] || String(P.length + 1), a: l && l.b != null ? l.b + 1 : null, b: null }); hyDB().perSrc = 'me'; hySave(); HY.tm.ed = 1; return hyR(); }
  if (a === 'pDel') { hyDB().per.splice(+b.dataset.i, 1); hyDB().perSrc = 'me'; hySave(); return hyR(); }
  if (a === 'pDone') { const P = hyDB().per; if (P.some(p => p.a == null || p.b == null || p.b <= p.a)) return toast('أكمل بداية ونهاية كل حصة (النهاية بعد البداية)', true); P.sort((x, y) => x.a - y.a); hySave(); HY.tm.ed = 0; return hyR(); }
  if (a === 'pEd') { HY.tm.ed = 1; return hyR(); }
  const o2 = HY.h2p; if (o2) { if (a === 'h2On') { o2.on[+b.dataset.i] = !o2.on[+b.dataset.i]; return hyR(); } if (a === 'h2Or') { o2.or = b.dataset.k; return hyR(); }
    const n2 = (o2.ttl || 'صفحة').replace(/[\\/:*?"<>|]/g, '-'); if (a === 'h2Pr') return openPreview(hyH2PG(o2), n2); if (a === 'h2Pdf') { toast('⏳ يُجهَّز ملف PDF…'); return downloadPdf(hyH2PG(o2), n2); } if (a === 'h2Kz') return hyToKz(hyH2PG(o2), n2);
    if (a === 'h2Tbl' && HY.h2pT && HY.h2pT.length) { HY.tbl = { name: o2.ttl, T: HY.h2pT, i: hyBig(HY.h2pT), off: {}, q: '' }; HY.v = 'tbl'; return hyR(); } }
  if (a === 'pendA' || a === 'pendB' || a === 'pendT') { const P = HY.pend; if (!P) return; if (a === 'pendT') { const TC = P.TC || P.T; HY.tbl = { name: P.f.name.replace(/\.[^.]+$/, ''), T: TC, i: hyBig(TC), off: {}, q: '' }; HY.v = 'tbl'; return hyR(); }
    hyMtV(); const M = HY.mt, rc = hyRecs(P.T, P.f.name); if (a === 'pendA') { M.A = M.A.concat(rc); M.fa.push(P.f.name); } else { M.B = M.B.concat(rc); M.fb.push(P.f.name); } M.res = null; HY.pend = null; HY.v = 'mt'; return hyR(); }
  const M = HY.mt; if (M) { const R = M.res || [], r = R[+b.dataset.i];
    if (a === 'mtGo') { hyMatch(); toast('✓ تمت المطابقة'); return hyR(); } if (a === 'mtClr') { if (b.dataset.ok !== '1') { b.dataset.ok = '1'; b.textContent = '⚠ اضغط مرة أخرى للمسح'; return setTimeout(() => { if (b.isConnected) { b.dataset.ok = ''; b.textContent = '🗑 مسح'; } }, 3500); } HY.mt = null; return hyR(); }
    if (a === 'mtSt') { M.f.st = b.dataset.k; M.sel = {}; return hyR(); } if (a === 'mtG') { M.f.g = b.dataset.k; M.f.c = ''; return hyR(); } if (a === 'mtC') { M.f.c = b.dataset.k; return hyR(); } if (a === 'mtPh') { M.ph = !M.ph; return hyR(); }
    if (a === 'mtAll') { const L = hyMtRows(), all = L.length && L.every(x => M.sel[R.indexOf(x)]); L.forEach(x => { const i = R.indexOf(x); if (all) delete M.sel[i]; else M.sel[i] = 1; }); return hyR(); }
    if (r && a === 'mtPick') { r.a = r.C[+b.dataset.k]; r.was = r.st; r.st = 'man'; return hyR(); } if (r && a === 'mtNo') { r.was = r.st; r.st = 'no'; r.a = null; return hyR(); } if (r && a === 'mtUndo') { r.st = r.was || 'sim'; r.a = null; return hyR(); }
    if (r && a === 'mtWa' && r.a) { const u = 'https://wa.me/' + hyPh(r.a.ph) + '?text=' + encodeURIComponent(hyMtWaT(r)); if (!window.open(u, '_blank')) location.href = u; return; }
    if (a === 'mtPr' || a === 'mtPdf') { const G = hyMtG(); if (!G.length) return toast('لا توجد أسماء للتصدير', true); const nm = 'متابعة دخول منصة مدرستي'; if (a === 'mtPr') return openPreview(G, nm); toast('⏳ يُجهَّز ملف PDF…'); return downloadPdf(G, nm); }
    if (a === 'mtXl') { const L = hyMtOut(); if (!L.length) return toast('لا توجد أسماء للتصدير', true); const aoa = [['م', 'الاسم في مدرستي', 'الاسم في نور', 'الصف', 'الفصل', 'رقم الطالب', ...(M.ph ? ['جوال ولي الأمر'] : []), 'الحالة']].concat(L.map((x, i) => [i + 1, x.b.n, x.a ? x.a.n : '', hyGc(x) || '', hyCc(x) || '', x.a ? x.a.id : '', ...(M.ph ? [x.a ? hyPhS(x.a.ph) : ''] : []), HY_MST[x.st][0]]));
      const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = aoa[0].map((h, j) => ({ wch: j === 1 || j === 2 ? 30 : 14 })); const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] }; XLSX.utils.book_append_sheet(wb, ws, 'المطابقة'); return XLSX.writeFile(wb, 'مطابقة الأسماء - مدرستي.xlsx'); } } });
document.addEventListener('change', e => { const el = e.target; if (!el.closest || !el.closest('#hyOv')) return; const a = el.dataset.hy;
  if ((a === 'inA' || a === 'inB') && el.files && el.files.length) { const F = [...el.files]; el.value = ''; return hyMtAdd(F, a === 'inA'); }
  if (a === 'mtSel' && HY.mt) { const i = +el.dataset.i; if (el.checked) HY.mt.sel[i] = 1; else delete HY.mt.sel[i]; return hyR(); }
  if ((a === 'in' || a === 'inImg' || a === 'inMrg' || a === 'inQr') && el.files && el.files.length) { const F = [...el.files]; el.value = '';
    if (a === 'inImg') return hyAddImgs(F); if (a === 'inMrg') { HY.mrg = HY.mrg.concat(F.map(f => ({ f }))); HY.out = null; return hyR(); } if (a === 'inQr') return hyQrRead(F[0]); return hyIngest(F); }
  const o = HY.dt; if (a === 'hD' || a === 'hM' || a === 'hY') { o.h[a === 'hD' ? 'd' : a === 'hM' ? 'm' : 'y'] = +el.value || o.h.y; return hyR(); } if (a === 'gIn') { o.g = el.value; return hyR(); }
  const P = hyDB().per, i = +el.dataset.i; if ((a === 'pA' || a === 'pB' || a === 'pN') && P[i] == null && i === 0) P.push({ n: 'الأولى', a: null, b: null });
  if (a === 'pN' && P[i]) { P[i].n = el.value.trim() || P[i].n; hyDB().perSrc = 'me'; hySave(); }
  if ((a === 'pA' || a === 'pB') && P[i]) { const m = el.value.match(/(\d+):(\d+)/); P[i][a === 'pA' ? 'a' : 'b'] = m ? +m[1] * 60 + +m[2] : null; hyDB().perSrc = 'me'; hySave(); } });
document.addEventListener('input', e => { const el = e.target; if (!el.closest || !el.closest('#hyOv')) return; const a = el.dataset.hy;
  if (a === 'qT') { HY.qr.t = el.value; clearTimeout(HY.qT); HY.qT = setTimeout(hyQrDraw, 250); } if (a === 'qC') { HY.qr.c = el.value; clearTimeout(HY.qT); HY.qT = setTimeout(hyQrDraw, 250); }
  if (a === 'tName' && HY.tbl) HY.tbl.name = el.value; if (a === 'h2Ttl' && HY.h2p) HY.h2p.ttl = el.value;
  if (a === 'mtQ' && HY.mt) { HY.mt.f.q = hyN(el.value); clearTimeout(HY.qT); HY.qT = setTimeout(() => { const p = el.selectionStart; hyR(); const n = document.querySelector('#hyOv [data-hy="mtQ"]'); if (n) { n.focus(); try { n.setSelectionRange(p, p); } catch (x) { } } }, 300); } if (a === 'ioName') HY.io.name = el.value; if (a === 'moName') HY.mo.name = el.value;
  if (a === 'tQ' && HY.tbl) { HY.tbl.q = el.value; clearTimeout(HY.qT); HY.qT = setTimeout(() => { const p = el.selectionStart; hyR(); const n = document.querySelector('#hyOv [data-hy="tQ"]'); if (n) { n.focus(); try { n.setSelectionRange(p, p); } catch (x) { } } }, 300); } });
['dragover', 'dragleave', 'drop'].forEach(ev => document.addEventListener(ev, e => { const z = e.target.closest && e.target.closest('#hyOv .hydrop'); if (!z) return; e.preventDefault(); z.classList.toggle('over', ev === 'dragover');
  if (ev === 'drop' && e.dataTransfer.files.length) { const inp = z.querySelector('input'), k = inp && inp.dataset.hy, F = [...e.dataTransfer.files]; if (k === 'inA' || k === 'inB') hyMtAdd(F, k === 'inA'); else if (k === 'inImg') hyAddImgs(F); else if (k === 'inMrg') { HY.mrg = HY.mrg.concat(F.map(f => ({ f }))); hyR(); } else if (k === 'inQr') hyQrRead(F[0]); else hyIngest(F); } }));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.documentElement.classList.contains('hyon')) hyClose(); });
/* زر «حيَّـاك» في الترويسة الموحّدة */
function hyBtn() { const t = document.querySelector('.topin'); if (!t || t.querySelector('.hytop')) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'hytop'; b.dataset.hy = 'open'; b.title = 'حيَّـاك — أسقط أي ملف ونخدمك'; b.setAttribute('aria-label', 'حيَّـاك'); b.innerHTML = '<span aria-hidden="true">👋</span><b>حيَّـاك</b>';
  const sp = t.querySelector('.sp1'); if (sp) sp.after(b); else t.appendChild(b); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hyBtn); else hyBtn();
window.HY_API = { open: hyOpen, ingest: hyIngest, parse: hyAttParse, db: hyDB, h2g: hyH2G, hp: hyHP, now: hyNow, state: HY };
