/* ===================== 🏆 ملف الإنجاز — الحزمة السادسة =====================
   ١ صفحة التحرير مراحل (الهوية · الأعداد · المجالات · الشواهد · الإخراج) بمؤشر اكتمال لكل مرحلة
   ٢ بطاقة البرنامج (التاريخ، الفئة، المستفيدون، الأثر) + صفحة «أثر البرامج»
   ٣ صور حقيقية لغلاف الملف وأغلفة المجالات   ٤ ثيمات وخطوط
   ٥ نسخة ويب تفاعلية للملف كاملاً وباركودها على الغلاف   ٦ تصدير بوربوينت بعناصر قابلة للتعديل
   ٧ نسخ الفصول ومقارنتها واسترجاعها   ٨ التعديل المباشر على المعاينة وترتيب الأقسام */

/* ---------- ١) المراحل ---------- */
const PF_STG = [
  { k: 'id', t: 'الهوية والفريق', ic: '🎨', cards: ['cover', 'id', 'team', 'vm', 'goals', 'admin'] },
  { k: 'num', t: 'الأعداد والنواتج', ic: '📊', cards: ['counts', 'hist', 'out', 'story'] },
  { k: 'dom', t: 'المجالات والبرامج', ic: '🧩', cards: ['occ', 'doms', 'gmap', 'rep'] },
  { k: 'ev', t: 'الشواهد', ic: '🗂️', cards: ['files', 'intel', 'std', 'sim', 'gplan', 'evm', 'visit', 'heat', 'ba'] },
  { k: 'out', t: 'التصميم والإخراج', ic: '✨', cards: ['ready', 'design', 'covers', 'secs', 'share', 'show', 'film', 'vers', 'trend', 'tch'] }
];
function portStage() { let k = ''; try { k = localStorage.getItem('pf-stage') || ''; } catch (e) { } return PF_STG.some(s => s.k === k) ? k : 'id'; }
function portSetStage(k) { try { localStorage.setItem('pf-stage', k); } catch (e) { } }
function portStagePct(k) {
  const P = PO(), D = portDoms(), C = portCounts(), r = a => Math.round(a.reduce((x, y) => x + (y ? 1 : 0), 0) / a.length * 100);
  if (k === 'id') return r([P.title, P.slogan, P.intro, P.vision, P.mission, P.values.filter(v => v.t).length >= 3, P.goals.filter(g => g.t).length >= 3, P.admin.filter(x => x.n).length >= 3, P.team.some(x => x.n)]);
  if (k === 'num') return r([portSum(C.c) > 0, C.t > 0, P.hist.some(h => h.y), !!(portOutStats('t') || portOutStats('q'))]);
  if (k === 'dom') { if (!D.length) return 0; const a = D.map(d => { const pr = d.pr.filter(p => (p.t || '').trim()); return Math.min(1, pr.length / 3) * .6 + (pr.length ? pr.filter(p => p.date || p.ben || p.imp).length / pr.length : 0) * .4; }); return Math.round(a.reduce((x, y) => x + y, 0) / a.length * 100); }
  if (k === 'ev') { if (!D.length) return 0; return Math.round(D.filter(d => portFN(d)).length / D.length * (P.files.some(f => f.auto) ? 85 : 100)); }
  try { return portReady().pct; } catch (e) { return 0; }
}
function portStaged(hero, body, card) {
  const P = PO(), st = portStage(), map = {};
  body.split(/(?=<section class="card pf-c" data-pf=")/).forEach(h => { const m = /data-pf="([^"]+)"/.exec(h); if (m) map[m[1]] = h; });
  if (st === 'num') map.story = card('story', '📖 قصة العام', portStoryCard(), 'صفحة تروي رحلة المدرسة: أين كنا ← ماذا صنعنا ← أين وصلنا');
  if (st === 'dom') { map.gmap = card('gmap', '🗺️ خريطة الأثر', portGmapCard(), 'كل هدف ← البرامج التي خدمته ← شواهدها'); map.rep = card('rep', '📝 التقرير الوصفي للمجالات', portRepCard(), 'فقرة لكل مجال تُكتب تلقائياً من شواهدك الفعلية — قابلة للتحرير'); }
  if (st === 'ev') { map.intel = card('intel', '🧠 التحليل الذكي للشواهد والأثر', portIntelCard(), 'يقرأ كل شاهد ويقيس قوته وأثره تلقائياً، ويُبرز أقواها ويقترح ما يرفع تقييم المدرسة'); map.std = card('std', '🏅 معايير التقويم المدرسي', portStdCard(), 'كل برنامج وشاهد مربوط بمؤشره في المعايير · التغطية والفجوات وأولويات رفع التقييم'); map.ba = card('ba', '🔁 قبل وبعد', portBACard(), 'صورتان متقابلتان لكل تحسين ملموس'); map.voices = card('voices', '💬 صوت المستفيدين', portVoicesCard(), 'اقتباسات الطلاب والمعلمين وأولياء الأمور'); }
  if (st === 'id') map.cover = card('cover', '🎆 صفحة الغلاف', portCoverCard(), 'العنوان والتاريخ وبيانات المدرسة — بمعاينة حيّة');
  if (st === 'out') {
    map.ready = portReadyCard().replace('<section', '<section data-pf="ready"');
    map.design = card('design', '🎨 الثيم والخط', portDesignCard(), 'يتغيّر الملف كله بلمسة — الألوان والخلفيات والخط');
    map.covers = card('covers', '🖼️ صور الأغلفة', portCoversCard(), 'صورة حقيقية لغلاف الملف ولغلاف كل مجال — من شواهدك أو ترفعها');
    map.share = card('share', '📱 الملف التفاعلي والتصدير', portShareCard(), 'نسخة ويب للملف كاملاً يفتحها المشرف بالباركود · وتصدير بوربوينت قابل للتعديل');
    map.vers = card('vers', '🗃️ نسخ الفصول الدراسية', portVersCard(), 'احفظ نسخة لكل فصل وقارن بينها أو استرجعها');
    map.trend = card('trend', '📈 تتبّع الأثر عبر الفصول', portTrendCard(), 'منحنيات تطوّر المدرسة من نسخة فصل إلى آخر');
  }
  if (typeof portCards12 === 'function') portCards12(st, map, card);
  const S0 = PF_STG.find(s => s.k === st), i0 = PF_STG.indexOf(S0);
  const bar = `<nav class="pf-stg" aria-label="مراحل ملف الإنجاز">${PF_STG.map((s, i) => { const p = portStagePct(s.k); const tip = { id: 'نسبة اكتمال بيانات الهوية والفريق', num: 'نسبة اكتمال الأعداد والنواتج', dom: 'نسبة اكتمال برامج المجالات وبياناتها', ev: '100% تعني أن كل مجال فيه شاهد واحد على الأقل — ليست عدد الشواهد، ويمكنك الإضافة دائماً', out: 'جاهزية الملف للإخراج' }[s.k] || ''; return `<button type="button" class="pf-st${s.k === st ? ' on' : ''}${p >= 100 ? ' done' : ''}" data-pa="stage" data-k="${s.k}" style="--p:${p}" title="${tip}"><span class="pf-sr"><i>${p >= 100 ? '✓' : s.ic}</i></span><b>${i + 1}. ${s.t}</b><small>${p}%</small></button>`; }).join('')}</nav>`;
  const nav = `<div class="pf-snav">${i0 > 0 ? `<button type="button" class="btn" data-pa="stage" data-k="${PF_STG[i0 - 1].k}">→ ${PF_STG[i0 - 1].t}</button>` : '<span></span>'}${i0 < PF_STG.length - 1 ? `<button type="button" class="btn pri" data-pa="stage" data-k="${PF_STG[i0 + 1].k}">${PF_STG[i0 + 1].t} ←</button>` : `<button type="button" class="btn pri" data-pa="out" data-op="pv">👁 معاينة الملف وطباعته</button>`}</div>`;
  return hero + bar + S0.cards.map(k => map[k] || '').join('') + nav;
}
function portGoCard(k) { const s = PF_STG.find(x => x.cards.includes(k)); if (s && s.k !== portStage()) { portSetStage(s.k); render(); } setTimeout(() => { const el = document.querySelector(`[data-pf="${k}"]`); if (el) { el.classList.remove('closed'); try { if (el.classList.contains('acc')) ACC[accKey(el)] = true; } catch (e) {} el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, 60); }

/* ---------- ٢) بطاقة البرنامج والأثر ---------- */
let PORT_PD = {};
const pfBen = p => +String((p && p.ben) || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d]/g, '') || 0;
function portPrDet(d, di, pi) {
  const p = d.pr[pi], inp = (k, ph, cls) => `<input class="in${cls ? ' ' + cls : ''}" data-pk="doms.${di}.pr.${pi}.${k}" value="${esc(p[k] || '')}" placeholder="${esc(ph)}">`;
  return `<tr class="pf-pdr"><td colspan="5"><div class="pf-pd"><label>📅 تاريخ التنفيذ ${inp('date', 'مثال: 12/3/1448هـ أو الأسبوع السادس')}</label><label>🎯 الفئة المستهدفة ${inp('tgt', 'مثال: طلاب الصف الأول ثانوي')}</label><label>👥 عدد المستفيدين <span class="pf-bnr">${inp('ben', 'مثال: 390', 'n')}<select class="in sm" data-pk="doms.${di}.pr.${pi}.benU">${Object.keys(PF_BU).map(u => `<option${(p.benU || 'مستفيد') === u ? ' selected' : ''}>${u}</option>`).join('')}</select></span><label class="pf-chk sm"><input type="checkbox" data-pk="doms.${di}.pr.${pi}.benOff" ${p.benOff ? 'checked' : ''}> إخفاء العدد من جملة الأثر</label></label>
    <label class="w">✨ الأثر / النتيجة ${!(p.imp || '').trim() && portImp(d, p) ? '<small class="pf-impa">🪄 يُكتب تلقائياً في الملف — اكتب أثرك لتستبدله</small>' : ''}<textarea class="in" rows="2" data-pk="doms.${di}.pr.${pi}.imp" placeholder="${esc(portImp(d, p, 1) || 'مثال: ارتفاع نسبة الحضور 12% بعد البرنامج')}">${esc(p.imp || '')}</textarea></label>
    ${portImp(d, p) ? `<div class="pf-impv w"><small>👁 يظهر في الملف هكذا:</small><p>✨ ${esc(portImp(d, p))}</p></div>` : ''}
    <div class="pf-imps w"><small>اقتراحات متوائمة مع «${esc(d.t)}» — المس لاعتماده:</small>${pfImpSug(d, p).map(t => `<button type="button" class="pf-impc" data-pa="impSug" data-di="${di}" data-pi="${pi}" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div></div></td></tr>`;
}
function portImpact() {
  const D = portDoms(), rows = [], byD = D.map(d => ({ d, b: d.pr.reduce((a, p) => a + pfBen(p), 0) })).filter(x => x.b);
  D.forEach(d => d.pr.forEach((p, pi) => { const im = portImp(d, p); if ((p.t || '').trim() && (pfBen(p) || im)) rows.push({ d, p, b: pfBen(p), im }); }));
  return { rows, byD, tot: byD.reduce((a, x) => a + x.b, 0) };
}
/* المستفيدون في صفحة «أثر البرامج»: نص افتراضي «جميع أعضاء الهيئة التعليمية والطلاب»، أو مجموع الأعداد تلقائياً، أو رقم يدوي */
const PF_BEN_TXT = 'جميع أعضاء الهيئة التعليمية والطلاب';
function pfBenHead(tot) { const H = PO().benH || {}, m = H.m || 'txt';
  if (m === 'num' && +H.n > 0) return { v: (+H.n).toLocaleString('en'), s: pfBenW(+H.n, 'مستفيد') + ' من البرامج', pe: 'benH.n', txt: 0 };
  if (m === 'auto' && tot > 0) return { v: tot.toLocaleString('en'), s: pfBenW(tot, 'مستفيد') + ' من البرامج', txt: 0 };
  return { v: (H.txt || '').trim() || PF_BEN_TXT, s: 'المستفيدون من البرامج', pe: 'benH.txt', txt: 1 }; }
function portBenHCtl() { const H = PO().benH || {}, m = H.m || 'txt', tot = portImpact().tot;
  return `<div class="pf-benh"><b>👥 المستفيدون في صفحة «أثر البرامج»</b><select class="in sm" data-pk="benH.m"><option value="txt"${m === 'txt' ? ' selected' : ''}>نص</option><option value="auto"${m === 'auto' ? ' selected' : ''}>مجموع أعداد البرامج تلقائياً${tot ? ' (' + tot.toLocaleString('en') + ')' : ''}</option><option value="num"${m === 'num' ? ' selected' : ''}>رقم أكتبه</option></select>${m === 'num' ? `<input class="in sm" data-pk="benH.n" value="${esc(H.n || '')}" inputmode="numeric" placeholder="مثال: 1250">` : m === 'txt' ? `<input class="in" data-pk="benH.txt" value="${esc(H.txt || '')}" placeholder="${PF_BEN_TXT}">` : tot ? '' : '<small>لا توجد أعداد مدخلة في البرامج بعد — سيظهر النص الافتراضي</small>'}</div>`; }
function portImpactSlide() {
  const I = portImpact(); if (!I.rows.length) return '';
  const mx = Math.max(1, ...I.byD.map(x => x.b)), top = I.rows.slice().sort((a, b) => b.b - a.b).slice(0, 6);
  return `<h2 class="ps-h">أثر البرامج المنفذة</h2><div class="pim"><div class="pim-l">${(B => `<div class="pim-k${B.txt ? ' t' : ''}"><b${B.pe ? ` data-pe="${B.pe}"` : ''}>${esc(B.v)}</b><small>${B.s}</small></div>`)(pfBenHead(I.tot))}<div class="pim-k s"><b>${I.rows.length}</b><small>${I.rows.length === 1 ? 'برنامج منفذ ذو أثر' : I.rows.length === 2 ? 'برنامجان منفذان ذوا أثر' : I.rows.length % 100 >= 3 && I.rows.length % 100 <= 10 ? 'برامج منفذة ذات أثر' : 'برنامجاً منفذاً ذا أثر'}</small></div>
    ${(() => { const B = I.byD.length ? I.byD.map(x => ({ d: x.d, v: x.b })) : portDoms().map(d => ({ d, v: I.rows.filter(r => r.d === d).length })).filter(x => x.v), mx2 = Math.max(1, ...B.map(x => x.v));
      return B.length ? `<div class="pim-bars"><small class="pim-bt">${I.byD.length ? 'المستفيدون حسب المجال' : 'البرامج المنفذة ذات الأثر حسب المجال'}</small>${B.sort((a, b) => b.v - a.v).map(x => `<div class="pim-b" style="--c:${x.d.c}"><span>${x.d.ic} ${esc(x.d.t)}</span><i><em style="width:${Math.max(6, x.v / mx2 * 100)}%"></em></i><b>${x.v.toLocaleString('en')}</b></div>`).join('')}</div>` : ''; })()}</div>
    <div class="pim-r">${top.map(x => `<div class="pim-c" style="--c:${x.d.c}"><div class="pim-ch"><b>${esc(x.p.t)}</b>${x.b ? `<span>👥 <i style="font-style:normal" data-pe="doms.${PO().doms.indexOf(x.d)}.pr.${x.d.pr.indexOf(x.p)}.ben">${x.b.toLocaleString('en')}</i></span>` : ''}</div>${x.p.date || x.p.tgt ? `<small>${x.p.date ? '📅 ' + esc(x.p.date) : ''}${x.p.date && x.p.tgt ? ' · ' : ''}${x.p.tgt ? '🎯 ' + esc(x.p.tgt) : ''}</small>` : ''}${x.im ? `<p>✨ ${portImpHtml(x.d, x.p)}</p>` : ''}</div>`).join('')}</div></div>`;
}

/* ---------- ٣) صور الأغلفة ---------- */
let PF_MED = {};
async function pfImgData(id, max) {
  const P = PO(), rec = [...P.files, ...(P.media || [])].find(f => f.id === id); let b = await pfGet(id);
  if (!b && rec && rec.up) { try { const r = await fetch('/api/sync?pf=' + id); if (r.ok) b = await r.blob(); } catch (e) { } }
  if (!b) return null; try { const c = await pfBlobCanvas(b, max || 1600); return c.toDataURL('image/jpeg', .82); } catch (e) { return null; }
}
const pfIsImgRec = f => /^image\//.test(f.type || '') || /\.(jpe?g|png|webp)$/i.test(f.name || '');
/* الغلاف التلقائي: صورة أفقية «حقيقية» من الشواهد (لا مستند ممسوح ولا ملصق مليء بالنص) — وإلا فالرسم التوضيحي */
function portDomCovId(d) { if (d.cov === 'none') return ''; if (d.cov) return d.cov; const P = PO(), TH = P.thumbs || {};
  const f = P.files.filter(x => x.dom === d.id && pfIsImgRec(x) && String(x.txt || '').length < 80).map(x => ({ x, a: PF_ASP[(TH[x.id] || [])[0]] || 0 })).filter(o => o.a > 1.15).sort((a, b) => b.a - a.a)[0]; return f ? f.x.id : ''; }
async function portMediaLoad() {
  const P = PO(), ids = [P.cover, ...portDoms().map(portDomCovId), ...(P.ba || []).flatMap(x => [x.b, x.a]), ...P.files.filter(f => f.star).map(f => f.id)].filter(id => id && pfIsImgRec([...P.files, ...(P.media || [])].find(f => f.id === id) || {}));
  for (const id of ids) if (!PF_MED[id]) { const u = await pfImgData(id, 1600); if (u) PF_MED[id] = u; }
}
function portCoversCard() {
  if (!window.PF_ASPD) { window.PF_ASPD = 1; portAspects().then(() => { if (TAB === 'port' && portStage() === 'out') render(); }).catch(() => { }); }
  const P = PO(), TH = P.thumbs || {}, th = id => id && (PF_MED[id] || (TH[id] || [])[0]);
  const box = (id, lbl, act, extra) => `<div class="pf-cv"><div class="pf-cvi"${th(id) ? ` style="background-image:url(${th(id)})"` : ''}>${th(id) ? '' : '🎨'}</div><div class="pf-cvt"><b>${lbl}</b>${extra || ''}<div class="acts wrap"><label class="btn sm">📷 رفع صورة<input type="file" accept="image/*" data-pa="covUp" data-k="${act}" hidden></label>${id ? `<button type="button" class="btn sm ghost" data-pa="covNone" data-k="${act}">✕ بلا صورة</button>` : ''}</div></div></div>`;
  return box(P.cover, 'غلاف الملف', 'main', `<small>${P.cover ? 'صورة مخصصة' : 'التصميم الافتراضي (بلا صورة)'}</small>`) +
    portDoms().map(d => { const id = portDomCovId(d), imgs = P.files.filter(f => f.dom === d.id && pfIsImgRec(f));
      return box(id, `${d.ic} ${esc(d.t)}`, d.id, `<small>${d.cov === 'none' ? 'رسم توضيحي (بلا صورة)' : d.cov ? 'صورة مختارة' : id ? 'تلقائياً: أنسب صورة من شواهده' : 'رسم توضيحي — اختر صورة من شواهده أو ارفع صورة'}</small>${imgs.length ? `<select class="in sm" data-pa="covPick" data-k="${d.id}"><option value="">اختر من صور شواهده (${imgs.length})…</option>${imgs.map(f => `<option value="${f.id}"${d.cov === f.id ? ' selected' : ''}>${esc(f.name.replace(/\.[^.]+$/, '').slice(0, 40))}</option>`).join('')}</select>` : ''}`); }).join('');
}
async function portCovUp(file, k) {
  const P = PO(); P.media = P.media || []; const id = pid(); const c = await pfBlobCanvas(file, 2000), blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .86));
  await pfPut(id, blob); P.media.push({ id, name: 'غلاف - ' + (k === 'main' ? 'الملف' : k) + '.jpg', type: 'image/jpeg', size: blob.size, up: 0 });
  P.thumbs = P.thumbs || {}; P.thumbs[id] = [c.toDataURL('image/jpeg', .5)]; PF_MED[id] = c.toDataURL('image/jpeg', .82);
  if (k === 'main') P.cover = id; else { const d = P.doms.find(x => x.id === k); if (d) d.cov = id; }
  save(); render(); pfPublish(); toast('🖼️ وُضعت الصورة في الغلاف');
}

/* ---------- ٤) الثيمات والخطوط ---------- */
const PF_THEMES = [
  { k: 'moe', t: 'هوية الوزارة', c: ['#0f766e', '#0b3b5c', '#14b8a6'] },
  { k: 'royal', t: 'ملكي فاخر', c: ['#1e2a5a', '#0b1230', '#c9a24a'] },
  { k: 'night', t: 'عصري داكن', c: ['#111827', '#020617', '#38bdf8'] },
  { k: 'sand', t: 'رملي دافئ', c: ['#8a5a2b', '#3f2a16', '#e9c46a'] },
  { k: 'green', t: 'أخضر وطني', c: ['#166534', '#052e16', '#84cc16'] },
  { k: 'violet', t: 'بنفسجي إبداعي', c: ['#5b21b6', '#1e1b4b', '#f472b6'] }
];
const PF_FONTS = [['cairo', 'Cairo', 'القاهرة (الافتراضي)'], ['tajawal', 'Tajawal', 'تجوّل'], ['almarai', 'Almarai', 'المراعي'], ['plex', 'IBM Plex Sans Arabic', 'بلكس'], ['messiri', 'El Messiri', 'المسيري (عناوين أنيقة)'], ['amiri', 'Amiri', 'أميري (نسخ كلاسيكي)']];
function portTheme() { const P = PO(); return { th: PF_THEMES.some(x => x.k === P.theme) ? P.theme : 'moe', fn: PF_FONTS.some(x => x[0] === P.font) ? P.font : 'cairo' }; }
function portDesignCard() {
  const T = portTheme(), P = PO();
  return `<button type="button" class="btn pri pf-qab" data-pa="qaRun">🩺 فحص جودة الملف قبل الإخراج${PF_QA_LAST ? ` — ${PF_QA_LAST.score}/100` : ''}</button>
    <div class="pf-lbl">نمط صفحات الشواهد لكل الملف <small class="mut">(ويمكن لكل مجال نمطه من إعداداته)</small></div><div class="pf-cvs">${PF_EVS.map(([k, l]) => `<button type="button" class="pf-sg${(P.evs || 'float') === k ? ' all' : ''}" data-pa="evsAll" data-k="${k}">${l}</button>`).join('')}</div>
    <div class="pf-lbl">الثيم</div><div class="pf-ths">${PF_THEMES.map(x => `<button type="button" class="pf-th${T.th === x.k ? ' on' : ''}" data-pa="theme" data-k="${x.k}"><span style="background:linear-gradient(135deg,${x.c[0]},${x.c[1]})"><i style="background:${x.c[2]}"></i></span><b>${x.t}</b></button>`).join('')}</div>
    <div class="pf-lbl">الخط</div><div class="pf-fns">${PF_FONTS.map(([k, fam, l]) => `<button type="button" class="pf-fn${T.fn === k ? ' on' : ''}" data-pa="font" data-k="${k}" style="font-family:'${fam}',sans-serif"><b>ملف الإنجاز</b><small>${l}</small></button>`).join('')}</div>`;
}
async function portFontsReady() { const fam = (PF_FONTS.find(x => x[0] === portTheme().fn) || [])[1]; if (fam && document.fonts) { try { await Promise.all([document.fonts.load(`400 16px "${fam}"`), document.fonts.load(`700 16px "${fam}"`)]); } catch (e) { } } }

/* ---------- ٥) النسخة التفاعلية للملف كاملاً ---------- */
function portWebUrl() { const P = PO(); return P.webId && P.webUp ? PF_ORIGIN() + '/api/sync?pv=' + P.webId : ''; }
async function portWebPublish(quiet) {
  const P = PO(), c = pfCode(); if (!c) { if (!quiet) toast('النشر يحتاج رمز المزامنة — فعّله من «الحفظ والنسخ»', true); return false; }
  if (!P.webId) { P.webId = pid(); save(); }
  const C = portCounts(), A = portAdvice(), T = portTheme(), th = PF_THEMES.find(x => x.k === T.th);
  const d = { kind: 'port', t: P.title, sub: P.slogan + ' · ' + P.year, school: S.s.school || '', c: th.c[0], c2: th.c[1], acc: th.c[2], intro: P.intro, vision: P.vision, mission: P.mission, values: P.values.filter(v => v.t).map(v => v.t), goals: P.goals.filter(g => g.t).map(g => ({ t: g.t, d: g.d })),
    admin: P.admin.filter(x => x.n).map(x => ({ n: x.n, w: x.w })), kpi: [[portSum(C.c), 'طالب'], [C.t, 'معلم'], [portDoms().length, 'مجال'], [portDoms().reduce((a, d) => a + portPrN(d), 0), 'برنامج'], [P.files.filter(f => f.up).length, 'شاهد']].filter(x => x[0]).map(x => [x[0], pfW(x[0], x[1])]).concat((B => { const n = +String(B.v).replace(/,/g, ''); return B.txt || !(n > 0) ? [] : [[n, pfBenW(n, 'مستفيد')]]; })(pfBenHead(portImpact().tot))).filter(x => x[0]), benTxt: (B => B.txt ? B.v : '')(pfBenHead(portImpact().tot)),
    out: [A.T && { n: 'تحصيلي', v: A.T.last, y: A.T.ys[A.T.ys.length - 1], reg: A.T.reg }, A.Q && { n: 'قدرات', v: A.Q.last, y: A.Q.ys[A.Q.ys.length - 1], reg: A.Q.reg }].filter(Boolean),
    doms: portDoms().map(dm => ({ t: dm.t, c: dm.c, ic: dm.ic, ax: dm.ax.filter(Boolean), tag: portDX(dm).tag, pr: dm.pr.map((p, pi) => ({ t: p.t, n: portPN(dm, pi), date: p.date || '', tgt: p.tgt || '', ben: pfBen(p), imp: portImp(dm, p, 1) || '', f: P.files.filter(f => f.dom === dm.id && f.prog === pi && f.up).map(f => ({ id: f.id, name: f.name.replace(/\.[^.]+$/, ''), type: f.type })) })).filter(p => (p.t || '').trim()), g: P.files.filter(f => f.dom === dm.id && f.prog < 0 && f.up).map(f => ({ id: f.id, name: f.name.replace(/\.[^.]+$/, ''), type: f.type })) })),
    ts: Date.now() };
  try { Object.assign(d, await portWebExtra()); } catch (e) { console.warn('webExtra', e); }
  try { const r = await fetch('/api/sync?pfidx=' + P.webId, { method: 'PUT', headers: { 'x-code': c, 'content-type': 'application/json' }, body: JSON.stringify(d) }); if (!r.ok) throw 0; P.webUp = 1; P.webTs = Date.now(); save(); if (!quiet) { render(); toast('📱 نُشرت النسخة التفاعلية للملف'); } return true; } catch (e) { if (!quiet) toast('تعذر النشر — تحقق من الاتصال', true); return false; }
}
function portShareCard() {
  const P = PO(), u = portWebUrl();
  return `<div class="pf-shr"><div class="pf-shq">${u ? portQR(u, 150, portTheme().th === 'moe' ? '#0b3b5c' : PF_THEMES.find(x => x.k === portTheme().th).c[1]) : '<div class="pf-shn">📱</div>'}</div><div class="pf-sht">
    <b>${u ? 'النسخة التفاعلية منشورة' : 'انشر نسخة تفاعلية من الملف'}</b><small>${u ? `آخر تحديث: ${new Date(P.webTs || Date.now()).toLocaleString('ar-SA-u-nu-latn', { dateStyle: 'medium', timeStyle: 'short' })} · تتحدث تلقائياً مع كل نشر للشواهد` : 'صفحة ويب أنيقة فيها ملخص المشرف وقصة العام والرؤية والأهداف والفريق وقبل/بعد وصوت المستفيدين وخريطة الأثر والمجالات وبرامجها وكل الشواهد — يفتحها المشرف من جواله بمسح الباركود المطبوع على الغلاف'}</small>
    <div class="acts wrap"><button type="button" class="btn sm pri" data-pa="webPub">${u ? '↻ تحديث النسخة' : '📱 انشر الآن'}</button>${u ? `<button type="button" class="btn sm" data-pa="webCopy">📋 نسخ الرابط</button><a class="btn sm ghost" href="${u}" target="_blank" rel="noopener">فتح ↗</a>` : ''}</div>
    <label class="pf-chk"><input type="checkbox" data-pa="secOn" data-k="qr" ${portSecOn('qr') ? 'checked' : ''}> إظهار باركود النسخة التفاعلية على غلاف الملف</label></div></div>
    <div class="pf-exp"><b>تصدير بوربوينت</b><small>كل أقسام الملف بترتيبك نفسه — كل نص وجدول ورسم بياني وصورة عنصرٌ مستقل تعدّله في PowerPoint أو Keynote أو Google Slides</small><button type="button" class="btn pri" data-pa="pptx">📊 تصدير PowerPoint</button></div>`;
}

/* ---------- ٦) بوربوينت قابل للتعديل ---------- */
async function portPptx() {
  toast('📊 أجهّز ملف PowerPoint…');
  try { await pfLoadScript(location.origin + '/pptxgen.bundle.js'); } catch (e) { return toast('تعذر تحميل أداة PowerPoint — تحقق من الاتصال', true); }
  try { await portQRLib(); await portEnsureThumbs(); await portAspects(); await portMediaLoad(); } catch (e) { }
  const P = PO(), C = portCounts(), D = portDoms(), T = portTheme(), TH = PF_THEMES.find(x => x.k === T.th), FAM = (PF_FONTS.find(x => x[0] === T.fn) || PF_FONTS[0])[1], h = c => c.replace('#', '');
  const px = new PptxGenJS(); px.layout = 'LAYOUT_WIDE'; px.rtlMode = true; px.title = P.title; px.company = S.s.school || '';
  const W = 13.333, Hh = 7.5, c1 = h(TH.c[0]), c2 = h(TH.c[1]), ac = h(TH.c[2]);
  const T0 = (s, x, y, w, hh, o) => s.addText(Array.isArray(x) ? x.map(z => z && typeof z.text === 'string' && typeof pfGram === 'function' ? Object.assign({}, z, { text: pfGram(z.text) }) : z) : (typeof pfGram === 'function' ? pfGram(String(x == null ? '' : x)) : String(x == null ? '' : x)), Object.assign({ x: y, y: w, w: hh, fontFace: FAM, fontSize: 16, color: '0F172A', align: 'right', rtlMode: true, valign: 'middle', lang: 'ar-SA' }, o));
  const base = (title) => { const s = px.addSlide(); s.background = { color: 'F8FAFC' }; s.addShape(px.ShapeType.rect, { x: 0, y: 0, w: W, h: .12, fill: { color: c1 } }); s.addShape(px.ShapeType.rect, { x: W * .66, y: 0, w: W * .34, h: .12, fill: { color: ac } });
    if (title) { T0(s, title, .6, .35, W - 1.2, { h: .7, fontSize: 26, bold: true, color: c2, align: 'center' }); s.addShape(px.ShapeType.line, { x: W / 2 - 1.2, y: 1.08, w: 2.4, h: 0, line: { color: ac, width: 2.5 } }); }
    T0(s, `${P.title} · ${P.year}`, .4, Hh - .45, 6, { h: .35, fontSize: 9, color: '64748B', align: 'left' }); T0(s, S.s.school || '', W - 6.4, Hh - .45, 6, { h: .35, fontSize: 9, color: c1, bold: true }); return s; };
  const qrPng = (u, sz) => new Promise(res => { try { const svg = portQR(u, sz || 300, '#' + c2); const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = sz || 300; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/png')); }; im.onerror = () => res(null); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')); } catch (e) { res(null); } });
  /* الغلاف */
  { const s = px.addSlide(); if (PF_MED[P.cover]) { s.addImage({ data: PF_MED[P.cover], x: 0, y: 0, w: W, h: Hh, sizing: { type: 'cover', w: W, h: Hh } }); s.addShape(px.ShapeType.rect, { x: 0, y: 0, w: W, h: Hh, fill: { color: c2, transparency: 28 } }); } else s.background = { color: c2 };
    s.addShape(px.ShapeType.rect, { x: W - .18, y: 0, w: .18, h: Hh, fill: { color: ac } });
    P.head.filter(Boolean).forEach((l, i) => T0(s, l, W - 5.4, .35 + i * .36, 4.9, { h: .36, fontSize: 13, bold: true, color: 'FFFFFF' }));
    T0(s, P.year, W / 2 - 1, 2.2, 2, { h: .45, fontSize: 14, bold: true, color: c2, align: 'center', fill: { color: ac }, shape: px.ShapeType.roundRect, rectRadius: .2 });
    T0(s, P.title, .8, 2.8, W - 1.6, { h: 1.1, fontSize: 44, bold: true, color: 'FFFFFF', align: 'center' }); T0(s, P.slogan, .8, 3.85, W - 1.6, { h: .6, fontSize: 20, color: 'E2E8F0', align: 'center' });
    const K = [[portSum(C.c), 'طالباً'], [C.t, 'معلماً'], [D.length, 'مجالات'], [D.reduce((a, d) => a + portPrN(d), 0), 'برنامجاً']]; K.forEach((k, i) => { const x = W / 2 - K.length * 1.05 + i * 2.1; s.addShape(px.ShapeType.roundRect, { x, y: 4.75, w: 1.9, h: 1, fill: { color: 'FFFFFF', transparency: 85 }, line: { color: 'FFFFFF', transparency: 60 }, rectRadius: .15 }); T0(s, String(k[0]), x, 4.8, 1.9, { h: .55, fontSize: 24, bold: true, color: 'FFFFFF', align: 'center' }); T0(s, k[1], x, 5.3, 1.9, { h: .4, fontSize: 12, color: 'E2E8F0', align: 'center' }); });
    const u = portWebUrl(); if (u && portSecOn('qr')) { const q = await qrPng(u, 300); if (q) { s.addImage({ data: q, x: .5, y: Hh - 1.9, w: 1.3, h: 1.3 }); T0(s, 'الملف التفاعلي', .3, Hh - .55, 1.7, { h: .3, fontSize: 9, color: 'FFFFFF', align: 'center' }); } } }
  const SEC = {};
  SEC.intro = async () => {
  if (portSecOn('intro')) { const s = base('المقدمة'); T0(s, P.intro, 1, 1.5, W - 2, { h: 4.6, fontSize: 20, lineSpacingMultiple: 1.4, valign: 'top' }); }
  };
  SEC.vm = async () => {
  if (portSecOn('vm')) { const s = base('الرؤية والرسالة والقيم'); [['الرؤية', P.vision, '7B62B8'], ['الرسالة', P.mission, '2A86A3']].forEach(([t, v, c], i) => { const y = 1.45 + i * 1.75; s.addShape(px.ShapeType.roundRect, { x: .8, y, w: W - 1.6, h: 1.55, fill: { color: 'FFFFFF' }, line: { color: c, width: 1.5 }, rectRadius: .12 }); s.addShape(px.ShapeType.rect, { x: W - .95, y, w: .15, h: 1.55, fill: { color: c } }); T0(s, t, W - 3, y + .08, 1.9, { h: .45, fontSize: 16, bold: true, color: c }); T0(s, v, 1, y + .5, W - 2.1, { h: .95, fontSize: 16 }); });
    const V = P.values.filter(v => v.t); V.forEach((v, i) => { const n = V.length, w = Math.min(2, (W - 1.6) / n - .15), x = W - .8 - (i + 1) * (w + .15) + .15; s.addShape(px.ShapeType.roundRect, { x, y: 5.15, w, h: .75, fill: { color: '138078' }, rectRadius: .3 }); T0(s, (v.i || '') + ' ' + v.t, x, 5.15, w, { h: .75, fontSize: 15, bold: true, color: 'FFFFFF', align: 'center' }); }); }
  };
  SEC.goals = async () => {
  if (portSecOn('goals')) { const G2 = P.goals.filter(g => g.t), s = base('أهداف المدرسة'), cols = G2.length > 4 ? 3 : 2, w = (W - 1.6 - (cols - 1) * .3) / cols, hh = Math.min(1.6, 4.9 / Math.ceil(G2.length / cols) - .2);
    G2.forEach((g, i) => { const c = h(PF_GC[i % PF_GC.length]), x = W - .8 - (i % cols + 1) * w - (i % cols) * .3, y = 1.4 + Math.floor(i / cols) * (hh + .2); s.addShape(px.ShapeType.roundRect, { x, y, w, h: hh, fill: { color: 'FFFFFF' }, line: { color: c, width: 1.5 }, rectRadius: .12 }); T0(s, `${i + 1}. ${g.t}`, x + .15, y + .08, w - .3, { h: .5, fontSize: 16, bold: true, color: c }); T0(s, g.d, x + .15, y + .55, w - .3, { h: hh - .65, fontSize: 12.5, color: '334155', valign: 'top' }); }); }
  };
  SEC.admin = async () => {
  if (portSecOn('admin')) { const L = P.admin.filter(x => x.n), s = base('الفريق الإداري'), cols = L.length <= 6 ? 2 : L.length <= 12 ? 3 : 4, rows = Math.ceil(L.length / cols), w = (W - 1.6 - (cols - 1) * .25) / cols, hh = Math.min(1.1, 5 / rows - .15);
    L.forEach((x, i) => { const hue = [174, 205, 262, 330, 24, 145, 190, 292, 42, 222, 350, 160][i % 12], col = (() => { const f = (n, k = (n + hue / 30) % 12) => { const a = .7 * Math.min(.42, 1 - .42); return Math.round(255 * (.42 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return f(0) + f(8) + f(4); })();
      const xx = W - .8 - (i % cols + 1) * w - (i % cols) * .25, y = 1.4 + Math.floor(i / cols) * (hh + .15), lead = i === 0 && /مدير/.test(x.w || '');
      s.addShape(px.ShapeType.roundRect, { x: xx, y, w, h: hh, fill: { color: lead ? col : 'FFFFFF' }, line: { color: col, width: 1.5 }, rectRadius: .14 });
      if (x.w) T0(s, x.w, xx + .2, y + .06, w - .4, { h: .38, fontSize: 11, bold: true, color: lead ? 'FFFFFF' : col, align: 'center' }); T0(s, x.n, xx + .1, y + (x.w ? .4 : .1), w - .2, { h: hh - (x.w ? .45 : .2), fontSize: 15, bold: true, color: lead ? 'FFFFFF' : '1E293B', align: 'center' }); }); }
  };
  SEC.counts = async () => {
  if (portSecOn('counts')) { const s = base('أعداد الطلاب لعام ' + P.year), rowsT = [[{ text: 'الصف', options: { bold: true, color: 'FFFFFF', fill: { color: c1 } } }, { text: 'الفصول', options: { bold: true, color: 'FFFFFF', fill: { color: c1 } } }, { text: 'الطلاب', options: { bold: true, color: 'FFFFFF', fill: { color: c1 } } }], ...G.map(g => [GNAME[g], String(C.cl[g] || 0), String(C.c[g] || 0)]), [{ text: 'المجموع', options: { bold: true } }, String(portSum(C.cl)), { text: String(portSum(C.c)), options: { bold: true } }]];
    s.addTable(rowsT, { x: W - 5.6, y: 1.5, w: 4.8, fontFace: FAM, fontSize: 14, align: 'center', border: { type: 'solid', color: 'CBD5E1', pt: 1 }, rowH: .5 });
    s.addChart(px.ChartType.bar, [{ name: 'الطلاب', labels: G.map(g => GNAME[g]), values: G.map(g => C.c[g] || 0) }], { x: .7, y: 1.4, w: 6.8, h: 5, barDir: 'col', chartColors: [c1, ac, h(PF_GC[1])], showValue: true, dataLabelFontSize: 12, catAxisLabelFontFace: FAM, catAxisLabelFontSize: 12, valAxisHidden: true, valGridLine: { style: 'none' } }); }
  };
  SEC.hist = async () => {
  if (portSecOn('hist') && P.hist.some(x => x.y)) { const s = base('مقارنة أعداد الطلاب عبر السنوات'), HY = P.hist.filter(x => x.y).sort((a, b) => a.y - b.y); s.addChart(px.ChartType.bar, G.map(g => ({ name: GNAME[g], labels: HY.map(x => x.y + 'هـ'), values: HY.map(x => +x[g] || 0) })), { x: .8, y: 1.4, w: W - 1.6, h: 5.2, barDir: 'col', barGrouping: 'clustered', chartColors: PF_GC.slice(0, 3).map(h), showValue: true, showLegend: true, legendPos: 'b', legendFontFace: FAM, catAxisLabelFontFace: FAM }); }
  };
  SEC.out = async () => {
  if (portSecOn('out')) { const O1 = portOutStats('t'), O2 = portOutStats('q'); if (O1 || O2) { const s = base('نواتج التعلم في الاختبارات الوطنية'), ys = O1 && O2 ? O1.ys.filter(y => O2.ys.includes(y)) : (O1 || O2).ys;
    s.addChart(px.ChartType.line, [O1 && { name: 'تحصيلي علمي', labels: ys.map(y => y + 'هـ'), values: ys.map(y => O1.v[O1.ys.indexOf(y)]) }, O2 && { name: 'قدرات علمي', labels: ys.map(y => y + 'هـ'), values: ys.map(y => O2.v[O2.ys.indexOf(y)]) }].filter(Boolean), { x: .6, y: 1.4, w: 7.6, h: 5.1, chartColors: ['0EA5E9', '8B5CF6'], lineSize: 3, lineDataSymbolSize: 9, showValue: true, showLegend: true, legendPos: 'b', legendFontFace: FAM, catAxisLabelFontFace: FAM, valAxisMinVal: Math.floor(Math.min(...[...(O1 ? O1.v : []), ...(O2 ? O2.v : [])]) - 3) });
    [[O1, 'تحصيلي علمي', '0EA5E9'], [O2, 'قدرات علمي', '8B5CF6']].filter(x => x[0]).forEach(([o, n, c], i) => { const y = 1.5 + i * 2.55; s.addShape(px.ShapeType.roundRect, { x: 8.6, y, w: 4.1, h: 2.35, fill: { color: 'FFFFFF' }, line: { color: c, width: 2 }, rectRadius: .12 }); T0(s, n, 8.75, y + .1, 3.8, { h: .4, fontSize: 13, bold: true, color: c }); T0(s, String(o.last), 8.75, y + .5, 3.8, { h: .8, fontSize: 34, bold: true, color: c }); T0(s, [o.natP != null ? `أعلى من ${o.natP}% وطنياً` : '', o.locP != null ? `أعلى من ${o.locP}% في الإدارة` : '', o.gap != null ? `${o.gap >= 0 ? 'فوق' : 'دون'} متوسط الإدارة بـ ${Math.abs(o.gap)}` : ''].filter(Boolean).join('\n'), 8.75, y + 1.3, 3.8, { h: 1, fontSize: 11, color: '334155', valign: 'top' }); }); } }
  };
  SEC.impact = async () => {
  if (portSecOn('impact')) { const I = portImpact(); if (I.rows.length) { const s = base('أثر البرامج المنفذة'); if (I.byD.length) s.addChart(px.ChartType.bar, [{ name: 'المستفيدون', labels: I.byD.map(x => x.d.t), values: I.byD.map(x => x.b) }], { x: .6, y: 1.4, w: 7.4, h: 5.1, barDir: 'bar', chartColors: I.byD.map(x => h(x.d.c)), showValue: true, catAxisLabelFontFace: FAM, catAxisLabelFontSize: 13, valAxisHidden: true, valGridLine: { style: 'none' } });
    const BH = pfBenHead(I.tot); T0(s, BH.v, 8.5, 1.5, 4.2, { h: 1, fontSize: BH.txt ? 20 : 44, bold: true, color: c1, align: 'center' }); T0(s, BH.s, 8.5, 2.45, 4.2, { h: .45, fontSize: 14, color: '475569', align: 'center' });
    I.rows.slice().sort((a, b) => b.b - a.b).slice(0, 4).forEach((x, i) => T0(s, `${x.p.t}${x.b ? ' — ' + x.b + ' مستفيداً' : ''}${x.im ? '\n✨ ' + x.im : ''}`, 8.5, 3.1 + i * .9, 4.2, { h: .82, fontSize: 11, color: '1E293B', fill: { color: 'FFFFFF' }, line: { color: h(x.d.c), width: 1 }, valign: 'top' })); } }
  };
  SEC.domains = async () => {
  for (const d of D) { const dc = h(d.c), X = portDX(d);
    if (portSecOn('dcov')) { const s = px.addSlide(), im = PF_MED[portDomCovId(d)]; if (im) { s.addImage({ data: im, x: 0, y: 0, w: W, h: Hh, sizing: { type: 'cover', w: W, h: Hh } }); s.addShape(px.ShapeType.rect, { x: 0, y: 0, w: W, h: Hh, fill: { color: dc, transparency: 35 } }); } else s.background = { color: h(pfDark(d.c, .45)) };
      s.addShape(px.ShapeType.rect, { x: W - 6.2, y: 2.9, w: 6.2, h: 1.1, fill: { color: 'FFFFFF' } }); s.addShape(px.ShapeType.rect, { x: W - 6.38, y: 2.9, w: .18, h: 1.1, fill: { color: h(pfDark(d.c, .6)) } }); T0(s, d.t, W - 6, 2.9, 5.6, { h: 1.1, fontSize: 34, bold: true, color: h(pfDark(d.c, .6)) });
      if (d.ax[0]) T0(s, d.ax[0], W - 7, 4.15, 6.5, { h: .9, fontSize: 15, color: 'FFFFFF' }); if (X.tag) T0(s, X.tag, W - 3.8, 5.2, 3.3, { h: .5, fontSize: 14, bold: true, color: dc, align: 'center', fill: { color: 'FFFFFF' }, shape: px.ShapeType.roundRect, rectRadius: .25 }); }
    if (portSecOn('dinfo')) { const s = base(''), prs = d.pr.map((p, pi) => ({ p, pi })).filter(o => (o.p.t || '').trim());
      T0(s, `${d.t} .. محاور وبرامج التنفيذ`, 2.2, .3, W - 4.4, { h: .75, fontSize: 24, bold: true, color: 'FFFFFF', align: 'center', fill: { color: dc }, shape: px.ShapeType.roundRect, rectRadius: .3 });
      s.addShape(px.ShapeType.roundRect, { x: W - 3.3, y: 1.35, w: 2.6, h: 1.25, fill: { color: 'FFFFFF' }, line: { color: dc, width: 2.5 }, rectRadius: .15 }); T0(s, String(prs.length), W - 3.3, 1.38, 2.6, { h: .75, fontSize: 32, bold: true, color: dc, align: 'center' }); T0(s, X.unit, W - 3.3, 2.05, 2.6, { h: .45, fontSize: 12, bold: true, color: dc, align: 'center' });
      d.ax.filter(Boolean).slice(0, 4).forEach((a, i) => T0(s, a, W - 4.1, 2.85 + i * 1.02, 3.4, { h: .9, fontSize: 12, color: '1E293B', fill: { color: 'FFFFFF' }, line: { color: dc, width: 1 }, shape: px.ShapeType.roundRect, rectRadius: .1 }));
      const cols = prs.length <= 6 ? 2 : 3, pw = (W - 4.6 - 2.2 - (cols - 1) * .2) / cols, ph = Math.min(.75, 4.9 / Math.ceil(Math.max(1, prs.length) / cols) - .15);
      prs.slice(0, 21).forEach(({ p, pi }, i) => { const x = W - 4.6 - (i % cols + 1) * pw - (i % cols) * .2, y = 1.45 + Math.floor(i / cols) * (ph + .15), n = portPN(d, pi); T0(s, `${i + 1}. ${p.t}${n ? ` (${n})` : ''}`, x, y, pw, { h: ph, fontSize: X.lay === 'tiles' ? 13 : 12.5, bold: true, color: '0F172A', fill: { color: h(pfRgbHex(d.c, .12)) }, line: { color: dc, width: .75 }, shape: px.ShapeType.roundRect, rectRadius: .2 }); });
      const u = portDomLink(d); if (u) { const q = await qrPng(u, 300); if (q) { s.addImage({ data: q, x: .45, y: 1.5, w: 1.55, h: 1.55 }); T0(s, 'شواهد التنفيذ', .3, 3.1, 1.85, { h: .35, fontSize: 10, bold: true, color: dc, align: 'center' }); } }
      if (X.tag) T0(s, X.tag, W / 2 - 1.6, Hh - 1, 3.2, { h: .45, fontSize: 13, bold: true, color: dc, align: 'center' }); }
    if (portSecOn('dev')) for (const g of portEvItems(d)) { const its = g.it.filter(x => x.u), per = 6; for (let k = 0; k < its.length; k += per) { const part = its.slice(k, k + per), L = pfFloat(part.map(x => x.a), 266, 136), s = base('');
      T0(s, g.t, W - 7.6, .3, 7, { h: .65, fontSize: 22, bold: true, color: dc, fill: { color: 'E8ECF2' } }); const mm = Math.min((W - .9) / 266, (Hh - 1.75) / 136), ox = (W - 266 * mm) / 2;
      for (const [i, x] of part.entries()) { const l = L[i]; s.addImage({ data: await pfToData(x.u), x: ox + l.x * mm, y: 1.25 + l.y * mm, w: l.w * mm, h: l.h * mm, rotate: l.r, shadow: { type: 'outer', blur: 6, offset: 3, angle: 45, color: '334155', opacity: .35 } }); }
      const p = g.key >= 0 ? d.pr[g.key] : null; if (p && (p.date || p.tgt || p.ben)) T0(s, [p.date && '📅 ' + p.date, p.tgt && '🎯 ' + p.tgt, pfBen(p) && '👥 ' + pfBen(p) + ' مستفيداً'].filter(Boolean).join('   ·   '), .6, .32, 5.6, { h: .55, fontSize: 11, color: '475569', align: 'left' }); } } }
  };
  SEC.end = async () => {
  if (portSecOn('end')) { const s = px.addSlide(); s.background = { color: c2 }; T0(s, P.closing || 'شكراً لكم', 0, 2.8, W, { h: 1.3, fontSize: 54, bold: true, color: 'FFFFFF', align: 'center' }); T0(s, S.s.school || '', 0, 4.1, W, { h: .6, fontSize: 20, color: h(TH.c[2]), align: 'center' }); }
  };
  Object.assign(SEC, portPptx8({ px, T0, base, qrPng, W, Hh, c1, c2, ac, h, FAM }));
  Object.assign(SEC, portPptx11({ px, T0, base, W, Hh, h }));
  for (const k of portOrder()) if (SEC[k]) { try { await SEC[k](); } catch (e) { console.warn('pptx', k, e); } }
  const blob = await px.write({ outputType: 'blob' }); download(blob, fname(P.title) + '.pptx'); toast('📊 جُهّز ملف PowerPoint — كل عناصره قابلة للتعديل');
}
const pfRgbHex = (c, a) => { const m = String(c).replace('#', ''), n = parseInt(m.length === 3 ? m.replace(/./g, x => x + x) : m, 16), mix = v => Math.round(v * a + 255 * (1 - a)).toString(16).padStart(2, '0'); return '#' + mix(n >> 16 & 255) + mix(n >> 8 & 255) + mix(n & 255); };

/* ---------- ٧) نسخ الفصول ---------- */
function portSum0() { const P = PO(), D = portDoms(), A = portAdvice(); let rd = 0; try { rd = portReady().pct; } catch (e) { }
  return { prog: D.reduce((a, d) => a + portPrN(d), 0), exe: D.reduce((a, d) => a + portProgN(d), 0), ev: P.files.length, ben: portImpact().tot, rd, stu: portSum(portCounts().c), t: A.T ? A.T.last : null, q: A.Q ? A.Q.last : null, d: Object.fromEntries(D.map(d => [d.t, [portPrN(d), portFN(d)]])) }; }
function portVersCard() {
  const P = PO(), L = (P.snaps || []).slice().reverse(), sem = /^(1|١)/.test(String(S.s.term || '')) ? 'الفصل الدراسي الأول' : 'الفصل الدراسي';
  return `<div class="pf-vadd"><input class="in" id="pfSnapNm" placeholder="اسم النسخة" value="${esc(sem + ' ' + P.year)}"><button type="button" class="btn pri" data-pa="snap">📸 حفظ نسخة الآن</button></div>
    ${L.length ? `<div class="pf-vl">${L.map(v => `<div class="pf-v"><div><b>${esc(v.name)}</b><small>${new Date(v.ts).toLocaleDateString('ar-SA-u-nu-latn', { dateStyle: 'medium' })} · ${v.sum.prog} برنامجاً · ${v.sum.ev} شاهداً · جاهزية ${v.sum.rd}%</small></div><div class="acts"><button type="button" class="btn sm pri" data-pa="snapCmp" data-id="${v.id}">⇄ مقارنة</button><button type="button" class="btn sm" data-pa="snapRest" data-id="${v.id}">↩ استرجاع</button><button type="button" class="btn sm ghost" data-pa="snapDel" data-id="${v.id}">✕</button></div></div>`).join('')}</div>` : '<p class="hint">لا نسخ محفوظة بعد — احفظ نسخة في نهاية كل فصل لتقارن تطوّر الملف.</p>'}`;
}
async function portSnap(name) {
  const P = PO(), id = pid(), data = JSON.parse(JSON.stringify(P)); delete data.thumbs; delete data.pthumbs; delete data.learn; delete data.snaps;
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' }); await pfPut(id, blob);
  P.snaps = P.snaps || []; P.snaps.push({ id, name: name || 'نسخة', ts: Date.now(), sum: portSum0(), up: 0 }); P.media = P.media || []; P.media.push({ id, name: 'نسخة - ' + (name || '') + '.json', type: 'application/json', size: blob.size, up: 0, snap: 1 });
  save(); render(); pfPublish(); toast('📸 حُفظت النسخة «' + (name || '') + '»');
}
async function portSnapData(id) { let b = await pfGet(id); if (!b) { try { const r = await fetch('/api/sync?pf=' + id); if (r.ok) b = await r.blob(); } catch (e) { } } if (!b) return null; try { return JSON.parse(await b.text()); } catch (e) { return null; } }
function portSnapCmp(id) {
  const P = PO(), v = (P.snaps || []).find(x => x.id === id); if (!v) return; const a = v.sum, b = portSum0();
  const row = (l, x, y, suf) => { const dx = x == null || y == null ? null : +(y - x).toFixed(2); return `<tr><td>${l}</td><td>${x == null ? '—' : x + (suf || '')}</td><td><b>${y == null ? '—' : y + (suf || '')}</b></td><td class="${dx > 0 ? 'up' : dx < 0 ? 'dn' : ''}">${dx == null || !dx ? '—' : `${dx > 0 ? '▲' : '▼'} <bdi dir="ltr">${dx > 0 ? '+' : '−'}${Math.abs(dx)}</bdi>`}</td></tr>`; };
  const doms = [...new Set([...Object.keys(a.d || {}), ...Object.keys(b.d)])];
  let ov = document.getElementById('pfCmp'); if (!ov) { ov = document.createElement('div'); ov.id = 'pfCmp'; document.body.appendChild(ov); } ov.hidden = false;
  ov.innerHTML = `<div class="pfr-box"><div class="pfr-hd"><div><b>⇄ مقارنة: «${esc(v.name)}» مع الآن</b><small>${new Date(v.ts).toLocaleDateString('ar-SA-u-nu-latn', { dateStyle: 'long' })}</small></div><button type="button" class="pfr-x" data-cx="1">✕</button></div><div class="pfr-l"><table class="et pf-cmp"><tr><th>المؤشر</th><th>${esc(v.name)}</th><th>الآن</th><th>التغيّر</th></tr>
    ${row('البرامج', a.prog, b.prog)}${row('مرات التنفيذ', a.exe, b.exe)}${row('الشواهد', a.ev, b.ev)}${row('المستفيدون (طلاب المدرسة)', a.stu != null ? a.stu : a.ben, b.stu != null ? b.stu : b.ben)}${row('الجاهزية', a.rd, b.rd, '%')}${row('الطلاب', a.stu, b.stu)}${row('تحصيلي', a.t, b.t)}${row('قدرات', a.q, b.q)}
    <tr><th colspan="4">المجالات (برامج · شواهد)</th></tr>${doms.map(k => { const x = (a.d || {})[k] || [0, 0], y = b.d[k] || [0, 0]; return `<tr><td>${esc(k)}</td><td>${x[0]} · ${x[1]}</td><td><b>${y[0]} · ${y[1]}</b></td><td class="${y[1] - x[1] > 0 ? 'up' : y[1] - x[1] < 0 ? 'dn' : ''}">${y[1] - x[1] ? `${y[1] - x[1] > 0 ? '▲' : '▼'} <bdi dir="ltr">${y[1] - x[1] > 0 ? '+' : '−'}${Math.abs(y[1] - x[1])}</bdi> شاهد` : '—'}</td></tr>`; }).join('')}</table></div></div>`;
  ov.onclick = e => { if (e.target === ov || e.target.closest('[data-cx]')) ov.hidden = true; };
}
async function portSnapRestore(id) {
  const P = PO(), v = (P.snaps || []).find(x => x.id === id); if (!v) return; if (!confirm(`استرجاع نسخة «${v.name}»؟ سأحفظ النسخة الحالية أولاً تلقائياً لتعود إليها متى شئت.`)) return;
  const d = await portSnapData(id); if (!d) return toast('تعذر قراءة النسخة', true);
  await portSnap('قبل الاسترجاع ' + new Date().toLocaleDateString('ar-SA-u-nu-latn')); const keep = { thumbs: P.thumbs, pthumbs: P.pthumbs, learn: P.learn, snaps: P.snaps, media: P.media, trash: P.trash };
  S.port = Object.assign(d, keep); save(); render(); toast('↩ استُرجعت النسخة «' + v.name + '»');
}

/* ---------- ٨) التعديل المباشر على المعاينة + ترتيب الأقسام ---------- */
const PF_ORD = [['team', 'فريق الإعداد'], ['intro', 'المقدمة'], ['story', 'قصة العام'], ['vm', 'الرؤية والرسالة'], ['goals', 'الأهداف'], ['admin', 'نبذة والفريق الإداري'], ['counts', 'أعداد الطلاب'], ['hist', 'مقارنة السنوات'], ['out', 'نواتج التعلم'], ['impact', 'أثر البرامج'], ['ba', 'قبل وبعد'], ['doms', 'المحاور الشاملة'], ['gmap', 'خريطة الأثر'], ['domains', 'المجالات وشواهدها'], ['gal', 'معرض الشواهد'], ['intel', 'الأثر وقوة الشواهد'], ['std', 'المعايير وشواهدها'], ['rep', 'التقرير الوصفي للمجالات'], ['istory', 'قصص الأثر'], ['tcmp', 'التحسّن المستمر عبر الفصول'], ['exec', 'ملخص المشرف'], ['end', 'الختام']];
function portOrder() { const P = PO(), def = PF_ORD.map(x => x[0]), o = (P.order || []).filter(k => def.includes(k)); def.forEach(k => { if (!o.includes(k)) o.splice(def.indexOf(k), 0, k); }); return o; }
function portOrderHtml() { const o = portOrder(); return `<div class="pf-ord"><small>ترتيب أقسام الملف — حرّك أي قسم بالأسهم:</small>${o.map((k, i) => `<div class="pf-or"><span>${i + 1}</span><b>${(PF_ORD.find(x => x[0] === k) || [])[1]}</b><button type="button" data-pa="ordMv" data-k="${k}" data-d="-1" ${i ? '' : 'disabled'}>▲</button><button type="button" data-pa="ordMv" data-k="${k}" data-d="1" ${i < o.length - 1 ? '' : 'disabled'}>▼</button></div>`).join('')}<button type="button" class="btn sm ghost" data-pa="ordReset">↺ الترتيب الافتراضي</button></div>`; }
let PF_PVED = false;
function portPvEditInit() {
  const hd = document.getElementById('pvEdit'); if (!hd) return; let b = document.getElementById('pfPvEd');
  if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'pfPvEd'; b.className = 'btn sm'; hd.parentNode.insertBefore(b, hd); b.onclick = () => { PF_PVED = !PF_PVED; portPvEditApply(); }; }
  b.hidden = false; PF_PVED = false; portPvEditApply();
}
function portPvEditApply() {
  const b = document.getElementById('pfPvEd'), body = document.getElementById('pvBody'); if (!b || !body) return;
  b.textContent = PF_PVED ? '✓ إنهاء التعديل' : '✏️ تعديل النصوص مباشرة'; b.classList.toggle('pri', PF_PVED); body.classList.toggle('pf-ed', PF_PVED);
  body.querySelectorAll('[data-pe]').forEach(el => { if (PF_PVED) el.setAttribute('contenteditable', 'true'); else el.removeAttribute('contenteditable'); });
  if (PF_PVED) toast('✏️ المس أي نص مظلل لتعديله — يُحفظ فور خروجك منه');
}
document.addEventListener('focusout', e => { const el = e.target.closest && e.target.closest('#pvBody [data-pe]'); if (!el || !PF_PVED) return; const path = el.dataset.pe, v = el.innerText.replace(/\s+\n/g, '\n').trim(); if (!v) return;
  const P = PO(), ks = path.split('.'); let o = P; for (let i = 0; i < ks.length - 1; i++) { o = o[ks[i]]; if (o == null) return; } if (String(o[ks[ks.length - 1]] || '') === v) return; o[ks[ks.length - 1]] = v; save(); toast('✓ حُفظ التعديل'); });
document.addEventListener('keydown', e => { const el = e.target.closest && e.target.closest('#pvBody [data-pe]'); if (el && e.key === 'Enter' && !e.shiftKey && !/intro|mission|vision|imp|\.d$|teamNote|\.ax\./.test(el.dataset.pe)) { e.preventDefault(); el.blur(); } });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-act="pvClose"]'); if (b) { PF_PVED = false; const x = document.getElementById('pfPvEd'); if (x) x.hidden = true; } }, true);

/* ---------- الأحداث ---------- */
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pa]'); if (!b || TAB !== 'port' || b.tagName === 'INPUT' || b.tagName === 'SELECT') return; const a = b.dataset.pa, P = PO();
  if (a === 'stage') { portSetStage(b.dataset.k); render(); scrollTo({ top: 0, behavior: 'smooth' }); }
  if (a === 'prDet') { PORT_PD[b.dataset.k] = !PORT_PD[b.dataset.k]; render(); }
  if (a === 'theme') { P.theme = b.dataset.k; save(); render(); toast('🎨 ' + PF_THEMES.find(x => x.k === b.dataset.k).t); }
  if (a === 'font') { P.font = b.dataset.k; save(); render(); }
  if (a === 'covNone') { const k = b.dataset.k; if (k === 'main') P.cover = ''; else { const d = P.doms.find(x => x.id === k); if (d) d.cov = 'none'; } save(); render(); }
  if (a === 'webPub') portWebPublish();
  if (a === 'webQuick') portWebSheet();
  if (a === 'webCopy') { const u = portWebUrl(); try { navigator.clipboard.writeText(u); toast('📋 نُسخ الرابط'); } catch (err) { prompt('الرابط:', u); } }
  if (a === 'pptx') portPptx();
  if (a === 'snap') { const n = (document.getElementById('pfSnapNm') || {}).value; portSnap((n || '').trim() || 'نسخة'); }
  if (a === 'snapCmp') portSnapCmp(b.dataset.id);
  if (a === 'snapRest') portSnapRestore(b.dataset.id);
  if (a === 'snapDel') { const i = (P.snaps || []).findIndex(x => x.id === b.dataset.id); if (i < 0) return; const v = P.snaps.splice(i, 1)[0]; save(); render(); pfToastU('حُذفت النسخة «' + v.name + '»', () => { P.snaps.splice(i, 0, v); save(); render(); }); }
  if (a === 'ordMv') { const o = portOrder(), i = o.indexOf(b.dataset.k), j = i + +b.dataset.d; if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; P.order = o; save(); render(); }
  if (a === 'ordReset') { P.order = null; save(); render(); } });
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset) return; const P = PO();
  if (el.dataset.pa === 'covUp' && el.files[0]) { portCovUp(el.files[0], el.dataset.k); el.value = ''; }
  if (el.dataset.pa === 'covPick' && el.value) { const d = P.doms.find(x => x.id === el.dataset.k); if (d) { d.cov = el.value; delete PF_MED[el.value]; save(); render(); } } });

/* ---------- ٩) الغلاف الفاخر: نقش هندسي إسلامي، خاتم ثماني، شريط السنة، بطاقات بيانات زجاجية، شريط المجالات ---------- */
const PF_CK = [['stu', 'طالباً', 'cap'], ['tch', 'معلماً', 'users'], ['adm', 'إدارياً', 'school'], ['cls', 'فصلاً', 'book'], ['dom', 'مجالات', 'target'], ['prog', 'برنامجاً', 'star'], ['exe', 'تنفيذاً', 'chart'], ['ev', 'شاهداً', 'clip'], ['ben', 'مستفيداً', 'heart']];
function portCovVals() { const C = portCounts(), D = portDoms(); return { stu: portSum(C.c), tch: C.t, adm: C.s, cls: portSum(C.cl), dom: D.length, prog: D.reduce((a, d) => a + portPrN(d), 0), exe: D.reduce((a, d) => a + portProgN(d), 0), ev: D.reduce((a, d) => a + portFN(d), 0), ben: portImpact().tot }; }
function portCovCfg() { const P = PO(); P.cov = Object.assign({ style: 'grand', k: ['stu', 'tch', 'dom', 'prog', 'ev'], doms: 1, ill: 1, date: '' }, P.cov || {}); return P.cov; }
function portCoverGrand() {
  const P = PO(), K = portCovCfg(), V = portCovVals(), T = portTheme(), TH = PF_THEMES.find(x => x.k === T.th), c0 = TH.c[0], c1 = TH.c[1], ac = T.th === 'moe' ? '#fbbf24' : TH.c[2], img = PF_MED[P.cover], webU = portSecOn('qr') ? portWebUrl() : '', u = Math.random().toString(36).slice(2, 7);
  const star = (r, sw, op) => { const p = a => [100 + r * Math.cos(a), 100 + r * Math.sin(a)].map(v => v.toFixed(2)).join(','), sq = o => [0, 1, 2, 3].map(i => p(o + i * Math.PI / 2)).join(' '); return `<polygon points="${sq(0)}" fill="none" stroke="${ac}" stroke-width="${sw}" opacity="${op}"/><polygon points="${sq(Math.PI / 4)}" fill="none" stroke="${ac}" stroke-width="${sw}" opacity="${op}"/>`; };
  const khatam = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${star(96, .5, .5)}${star(80, .35, .35)}<circle cx="100" cy="100" r="70" fill="none" stroke="${ac}" stroke-width=".35" opacity=".35"/><circle cx="100" cy="100" r="98.5" fill="none" stroke="${ac}" stroke-width=".25" opacity=".3"/>${star(56, .3, .25)}</svg>`;
  const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><defs><pattern id="pt${u}" width="46" height="46" patternUnits="userSpaceOnUse"><g fill="none" stroke="#fff" stroke-width=".7" opacity=".09"><rect x="13" y="13" width="20" height="20"/><rect x="13" y="13" width="20" height="20" transform="rotate(45 23 23)"/><circle cx="23" cy="23" r="4"/><path d="M0 0L9 9M46 0L37 9M0 46L9 37M46 46L37 37"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#pt${u})"/></svg>`;
  const ks = K.k.filter(k => PF_CK.some(x => x[0] === k) && V[k]), D = portDoms();
  return `<!--raw--><div class="ps ps-cover pcg${img ? ' has-img' : ''}" style="--c0:${c0};--c1:${c1};--ac:${ac}">
    ${img ? `<div class="pc-img" style="background-image:url(${img})"></div>` : ''}<div class="pcg-bg"></div><div class="pcg-pt">${tile}</div><div class="pcg-beam"></div><div class="pcg-kh">${khatam}</div>
    <div class="pcg-hd"><div class="pcg-off">${P.head.filter(Boolean).map((l, i, A) => `<span${i === A.length - 1 ? ' class="sch"' : ''} data-pe="head.${P.head.indexOf(l)}">${esc(l)}</span>`).join('')}</div><img class="pcg-logo" src="${LOGO.src}" alt=""></div>
    <div class="pcg-in">
      <div class="pcg-yr"><i></i><span data-pe="year">${esc(P.year)}</span>${K.date ? `<em data-pe="cov.date">${esc(K.date)}</em>` : ''}<i></i></div>
      <h1 data-pe="title">${esc(P.title)}</h1>
      <div class="pcg-orn"><i></i><b></b><i></i></div>
      ${P.slogan ? `<p data-pe="slogan">${esc(P.slogan)}</p>` : ''}
      ${ks.length ? `<div class="pcg-k" style="--n:${ks.length}">${ks.map(k => { const x = PF_CK.find(y => y[0] === k); return `<div><span class="pcg-ki">${ICO(x[2], 20, ac, 2)}</span><b>${Number(V[k]).toLocaleString('en')}</b><small>${x[1]}</small></div>`; }).join('')}</div>` : ''}
    </div>
    ${K.doms && D.length ? `<div class="pcg-dm"><small>مجالات التميز التشغيلي</small><div>${D.map(d => `<span><i style="background:${d.c}"></i>${esc(d.t)}</span>`).join('')}</div></div>` : ''}
    ${webU ? `<div class="pc-qr pcg-qr">${portQR(webU, 84, c1)}<small>📱 الملف التفاعلي</small></div>` : ''}
  </div>`;
}
function portCoverCard() {
  const P = PO(), K = portCovCfg(), V = portCovVals();
  const prev = `<div class="pf-cvp">${portCovPrev()}</div>`;
  return `${prev}<div class="pf-cvs">${[['grand', '✨ فاخر'], ['split', '🌗 مقسوم بصورة'], ['minimal', '🤍 أنيق هادئ'], ['classic', '🎨 كلاسيكي']].map(([k, l]) => `<button type="button" class="pf-sg${K.style === k ? ' all' : ''}" data-pa="covStyle" data-k="${k}">${l}</button>`).join('')}</div>
    <label>عنوان الغلاف<input class="in" data-pk="title" value="${esc(P.title)}"></label>
    <div class="pf-g2"><label>العبارة تحت العنوان<input class="in" data-pk="slogan" value="${esc(P.slogan)}"></label><label>السنة<input class="in" data-pk="year" value="${esc(P.year)}"></label></div>
    <label>سطر تاريخ إضافي <small class="mut">(اختياري — مثل: الفصل الدراسي الأول · 2026م)</small><input class="in" data-pk="cov.date" value="${esc(K.date)}" placeholder="الفصل الدراسي الأول · 2026م"></label>
    <div class="pf-sug"><small>بيانات المدرسة على الغلاف — المس لإظهارها أو إخفائها:</small>${PF_CK.map(([k, l]) => `<button type="button" class="pf-sg${K.k.includes(k) ? ' all' : ''}" data-pa="covK" data-k="${k}">${K.k.includes(k) ? '✓ ' : '＋ '}${Number(V[k] || 0).toLocaleString('en')} ${l}</button>`).join('')}</div>
    <div class="pf-g2"><label class="pf-chk"><input type="checkbox" data-pa="covT" data-k="doms" ${K.doms ? 'checked' : ''}> شريط المجالات أسفل الغلاف</label><label class="pf-chk"><input type="checkbox" data-pa="secOn" data-k="qr" ${portSecOn('qr') ? 'checked' : ''}> باركود الملف التفاعلي</label></div>
    <p class="hint">الأعداد تُحسب تلقائياً من بياناتك (الطلاب والمعلمون من «الملفات الأساسية»، والبرامج والشواهد من المجالات) — والصورة الخلفية من «٥ التصميم والإخراج ← صور الأغلفة».</p>`;
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pa="covStyle"],[data-pa="covK"]'); if (!b || TAB !== 'port') return; const K = portCovCfg();
  if (b.dataset.pa === 'covStyle') K.style = b.dataset.k; else { const i = K.k.indexOf(b.dataset.k); if (i >= 0) K.k.splice(i, 1); else K.k.splice(PF_CK.findIndex(x => x[0] === b.dataset.k), 0, b.dataset.k); K.k = PF_CK.map(x => x[0]).filter(k => K.k.includes(k)); }
  save(); render(); });
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset || el.dataset.pa !== 'covT') return; portCovCfg()[el.dataset.k] = el.checked ? 1 : 0; save(); render(); });

function portCovPrev() { try { const h = portCovCfg().style === 'classic' ? portSlides()[0] : portCoverGrand(); const T = portTheme(); return pageWrap(h.replace(/class="ps(?=[ "])/, `class="ps th-${T.th} fn-${T.fn}`), true); } catch (e) { return ''; } }
/* معاينة حيّة للغلاف أثناء الكتابة */
document.addEventListener('input', e => { const el = e.target; if (TAB !== 'port' || !el.closest || !el.closest('[data-pf="cover"]')) return; clearTimeout(window.PF_CVT); window.PF_CVT = setTimeout(() => { const v = document.querySelector('.pf-cvp'); if (v) v.innerHTML = portCovPrev(); }, 450); });
