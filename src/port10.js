/* ================================================================
   🧠 محرك التحليل الذكي لملف الإنجاز
   يقرأ كل شاهد (اسمه، نصه المستخرج، نوعه، تاريخه، جودته) ويبني تلقائياً:
   ١) نوع الشاهد في دورة الجودة: تخطيط ← تنفيذ ← قياس أثر ← توثيق رسمي
   ٢) قوة الشاهد (0–100) مع أسبابها — وفق ما يرفع تقييم المدرسة: الربط بالبرنامج، القياس، الرسمية، التاريخ، الوضوح
   ٣) الأثر المقاس المستخرج من نصوص الشواهد نفسها (نسب ومقارنات) — لا يُخترع رقم أبداً
   ٤) اكتمال دورة كل برنامج وجاهزية كل مجال، ومؤشراً عاماً لجودة التوثيق
   ٥) أقوى الشواهد تلقائياً، وأولويات ترفع التقييم (تظهر للمدرسة فقط، لا في الملف المسلَّم)
   يُعاد الحساب عند كل تغيير، فيبني الملف نفسه بنفسه كلما أُضيفت شواهد.
   ================================================================ */
const PF_EVK = [
  { k: 'qyas', t: 'قياس أثر', ic: '📈', c: '#16a34a', rx: /نتايج|نتيجه|نسبه|تحليل|استبان|استطلاع|احصاي|مقارنه|قبل وبعد|تحسن|ارتفاع|ارتفعت|انخفاض|انخفضت|تقرير (ال)?(اثر|متابعه|نتايج|انجاز)|رسم بياني|مؤشر|قياس|الاثر|اختبار (قبلي|بعدي)|%/ },
  { k: 'rasmi', t: 'توثيق رسمي', ic: '🏅', c: '#b45309', rx: /خطاب|شهاده|شكر|تكريم|اعتماد|تعميم|قرار|محضر|ختم|توقيع|افاده|مشهد|وثيقه|عقد|اتفاقيه|مذكره تفاهم/ },
  { k: 'takh', t: 'تخطيط', ic: '🗓️', c: '#2563eb', rx: /خطه|جدول|توزيع|تكليف|برنامج زمني|تشغيليه|اجنده|تخطيط|اليه|دليل/ },
  { k: 'tanf', t: 'تنفيذ', ic: '🎬', c: '#7c3aed', rx: /ورشه|تنفيذ|فعاليه|اذاعه|حضور|لقاء|مسابقه|زياره|دوره|نشاط|احتفال|معرض|حمله|يوم|فرضيه|تجربه|درس|حصه|مبادره|بروشور|نشره|مطويه/ }
];
const PF_EVKM = Object.fromEntries(PF_EVK.map(x => [x.k, x]));
const pfIntelTx = f => normName(String(f.name || '').replace(/\.[^.]+$/, '').replace(/[_\-]+/g, ' ') + ' ' + String(f.txt || '').slice(0, 4000));
const PF_QY = /نتايج|نتيجه|تحليل|استبان|استطلاع|احصاي|مقارنه|قبل وبعد|تحسن|ارتفاع|ارتفعت|انخفاض|انخفضت|رسم بياني|مؤشر|قياس|الاثر|قبلي|بعدي|متوسط|درجات|نسبه/g;
function pfEvKinds(f) { const t = pfIntelTx(f), qn = new Set(t.match(PF_QY) || []).size, K = PF_EVK.filter(x => x.k === 'qyas' ? (qn >= 2 || pfMetrics(f).length > 0) : x.rx.test(t)).map(x => x.k); if (!K.length || (pfIsImgRec(f) && !K.includes('tanf') && !K.includes('qyas'))) K.push('tanf'); return [...new Set(K)]; }

/* الأثر المقاس من نص الشاهد: «من 60% إلى 75%»، «ارتفعت نسبة الحضور إلى 92%»، «نسبة النجاح 88%» */
function pfMetrics(f) {
  const raw = toWestern(String(f.txt || '')).replace(/[٫,](?=\d)/g, '.').replace(/\s+/g, ' '); if (!raw.trim()) return [];
  /* تطبيع يحافظ على الطول (حرف بحرف) لتبقى مواضع المطابقة صالحة لقصّ العبارة الأصلية بإملائها الصحيح */
  const r0 = raw.replace(/[ً-ْـ]/g, ''), n = r0.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
  const out = [], num = s => +String(s).replace(',', '.'), ok = v => isFinite(v) && v >= 0 && v <= 100, seen = v => out.some(o => o.a === v || o.b === v || o.v === v);
  const ar = s => s.replace(/[^ء-ي\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const ctx = i => { let w = ar(r0.slice(Math.max(0, i - 48), i).replace(/^\S*\s/, '')).split(' ').slice(-4); const k = w.findIndex(x => /^(ب|ل|و)?(ال)?نسب[ةه]$/.test(x)); if (k >= 0) w = w.slice(k); while (w.length && /^(و|وقد|قد|حيث|كما|ثم|فقد|لقد|بعد|في|و?التي|الذي)$/.test(w[0])) w.shift(); return w.join(' '); };
  let m; const R1 = /من\s*(\d{1,3}(?:\.\d+)?)\s*%?\s*(?:الي|حتي|ل)\s*(\d{1,3}(?:\.\d+)?)\s*%/g;
  while ((m = R1.exec(n)) && out.length < 3) { const a = num(m[1]), b = num(m[2]); if (ok(a) && ok(b) && a !== b && !seen(a)) out.push({ k: 'ab', a, b, d: +(b - a).toFixed(1), l: ctx(m.index) }); }
  const R2 = /(ارتفع|ارتفاع|زياده|زادت|زاد|تحسن|تحسنت|انخفض|انخفاض|تراجع|تناقص|قلت|انخفضت|ارتفعت)[^.\n%]{0,40}?(\d{1,3}(?:\.\d+)?)\s*%/g;
  while ((m = R2.exec(n)) && out.length < 3) { const v = num(m[2]); if (!ok(v) || seen(v)) continue; out.push({ k: /انخفض|انخفاض|تراجع|تناقص|قلت/.test(m[1]) ? 'dn' : 'up', v, l: ar(r0.slice(m.index, m.index + m[0].length).replace(/\d.*$/, '')).split(' ').slice(0, 6).join(' ') }); }
  const R3 = /نسبه\s+([ء-ي\s]{2,30}?)\s*(\d{1,3}(?:\.\d+)?)\s*%/g;
  while ((m = R3.exec(n)) && out.length < 3) { const v = num(m[2]); if (!ok(v) || seen(v)) continue; out.push({ k: 'v', v, l: ar(r0.slice(m.index, m.index + m[0].length).replace(/[\d%.\s]+$/, '')) }); }
  return out;
}
const pfMetricTx = x => x.k === 'ab' ? `${x.l ? x.l + ': ' : ''}من ${x.a}% إلى ${x.b}% (${x.d > 0 ? '+' : ''}${x.d})` : x.k === 'v' ? `${x.l}: ${x.v}%` : `${x.l || (x.k === 'up' ? 'ارتفاع' : 'انخفاض')} ${x.v}%`;

/* قوة الشاهد وأسبابها */
function pfEvScore(f, ctx) {
  const K = pfEvKinds(f), t = String(f.txt || ''), why = []; let s = 0;
  const kb = { qyas: 32, rasmi: 24, takh: 18, tanf: 16 }, top = K.reduce((a, k) => Math.max(a, kb[k] || 0), 0); s += top; why.push(PF_EVKM[K.find(k => kb[k] === top)].t);
  if (K.length > 1) { s += Math.min(10, (K.length - 1) * 5); }
  const M = pfMetrics(f); if (M.length) { s += 18; why.push('أثر مقاس'); } else if (/\d/.test(toWestern(t))) s += 4;
  const L = t.replace(/\s+/g, '').length; if (L > 80) s += Math.min(12, Math.round(L / 120)); if (L > 400) why.push('محتوى غني');
  if (f.dt) { s += 6; why.push('مؤرخ'); } else if (/\d{1,2}\s*\/\s*\d{1,2}\s*\/\s*1[34]\d\d|14\d\d\s*ه/.test(toWestern(t))) { s += 5; why.push('مؤرخ'); }
  if (f.dom && f.dom !== 'gen' && f.prog >= 0) { s += 8; } else if (f.dom && f.dom !== 'gen') s += 3;
  if ((f.conf || 0) >= 2 || f.lock) s += 4;
  if (f.size > 250000) s += 4; if (f.size && f.size < 40000 && pfIsImgRec(f)) { s -= 8; why.push('دقة منخفضة'); }
  if (f.star) { s += 15; why.push('اختيارك ⭐'); }
  if (ctx && ctx.dup && ctx.dup.has(f.id)) { s -= 12; why.push('مكرر'); }
  return { s: Math.max(0, Math.min(100, Math.round(s))), K, M, why: why.filter((x, i, a) => a.indexOf(x) === i) };
}

/* التحليل الشامل (مُخزَّن مؤقتاً حتى يتغير شيء) */
let PF_INTEL = null, PF_INTEL_K = '';
/* حماية من الاستدعاء الذاتي: pfVisStats تطلب pfIntel أثناء حسابها — كانت تتكرر بلا نهاية وتجمّد الصفحة مع كثرة الشواهد */
let PF_INTEL_BUSY = null;
function pfIntel() {
  if (PF_INTEL_BUSY) return PF_INTEL_BUSY;
  const P = PO(), D = portDoms(), key = P.files.map(f => f.id.slice(0, 6) + f.dom + f.prog + (f.star ? 's' : '') + (f.txt ? String(f.txt).length : 0) + (f.dt ? 'd' : '') + (f.vh ? 'v' + f.vd : '')).join(',') + '|' + D.map(d => d.id + d.pr.map(p => (p.t || '').length + ':' + (p.n || '')).join('.')).join(',');
  if (PF_INTEL && PF_INTEL_K === key) return PF_INTEL;
  /* المكرر: الاسم نفسه أو الحجم نفسه داخل البرنامج نفسه */
  const dup = new Set(), seen = {}; P.files.forEach(f => { const k1 = f.dom + '|' + f.prog + '|' + normName(String(f.name).replace(/\.[^.]+$/, '').replace(/\s*\(\d+\)$/, '')), k2 = f.dom + '|' + f.prog + '|' + f.size; if (seen[k1] || (f.size && seen[k2])) dup.add(f.id); seen[k1] = seen[k2] = 1; });
  try { pfVisDup().forEach(id => dup.add(id)); } catch (e) { }
  const S = {}; P.files.forEach(f => { S[f.id] = pfEvScore(f, { dup }); });
  const progs = [], doms = [];
  D.forEach(d => { const L = [];
    d.pr.forEach((p, pi) => { if (!(p.t || '').trim()) return; const F = P.files.filter(f => f.dom === d.id && f.prog === pi), ks = new Set(F.flatMap(f => S[f.id].K)), best = F.slice().sort((a, b) => S[b.id].s - S[a.id].s)[0];
      const cyc = ['tanf', 'qyas', 'takh|rasmi'].map(k => k.split('|').some(z => ks.has(z))), cov = cyc.filter(Boolean).length / 3, mx = best ? S[best.id].s : 0;
      const sc = F.length ? Math.round(Math.min(100, mx * .55 + cov * 35 + Math.min(10, F.length * 2.5))) : (+p.n > 0 ? 12 : 0);
      const M = F.flatMap(f => S[f.id].M.map(m => Object.assign({ f }, m)));
      const o = { d, p, pi, F, ks, cyc, sc, best, M }; L.push(o); progs.push(o); });
    const sc = L.length ? Math.round(L.reduce((a, o) => a + o.sc, 0) / L.length) : 0;
    doms.push({ d, L, sc, cyc: ['tanf', 'qyas', 'takh|rasmi'].map((k, i) => L.length ? L.filter(o => o.cyc[i]).length / L.length : 0) }); });
  const live = P.files.filter(f => f.dom !== 'gen' && D.some(d => d.id === f.dom));
  /* أقوى الشواهد: اختيارك ⭐ أولاً ثم الأعلى قوة، مع تنويع المجالات والبرامج */
  const rank = live.slice().sort((a, b) => S[b.id].s - S[a.id].s), top = [], usedP = new Set(), usedD = {};
  rank.filter(f => f.star).forEach(f => { if (top.length < 6) { top.push(f); usedP.add(f.dom + '|' + f.prog); usedD[f.dom] = (usedD[f.dom] || 0) + 1; } });
  rank.forEach(f => { if (top.length >= 6 || top.includes(f) || dup.has(f.id) || usedP.has(f.dom + '|' + f.prog) || (usedD[f.dom] || 0) >= 2) return; top.push(f); usedP.add(f.dom + '|' + f.prog); usedD[f.dom] = (usedD[f.dom] || 0) + 1; });
  rank.forEach(f => { if (top.length < 6 && !top.includes(f) && !dup.has(f.id)) top.push(f); });
  const metrics = progs.flatMap(o => o.M.map(m => Object.assign({ o }, m))).slice(0, 8);
  const idx = progs.length ? Math.round(progs.reduce((a, o) => a + o.sc, 0) / progs.length) : 0;
  const cycAll = ['tanf', 'qyas', 'takh|rasmi'].map((k, i) => progs.length ? Math.round(progs.filter(o => o.cyc[i]).length / progs.length * 100) : 0);
  /* أولويات ترفع التقييم (للمدرسة فقط) */
  const pri = [];
  progs.filter(o => o.F.length && !o.cyc[1]).sort((a, b) => b.F.length - a.F.length).slice(0, 3).forEach(o => pri.push({ w: 9 + o.F.length, t: `أضف شاهد قياس أثر لبرنامج «${o.p.t}»`, s: 'نتائج قبل/بعد، استبانة رضا، تقرير متابعة، أو نسبة تحسّن — الشاهد المقاس هو الأعلى وزناً في التقييم', d: o.d.id, pi: o.pi }));
  progs.filter(o => !o.F.length).sort((a, b) => (+b.p.n || 0) - (+a.p.n || 0)).slice(0, 3).forEach(o => pri.push({ w: 8, t: `برنامج بلا شاهد: «${o.p.t}»`, s: `${o.d.t} — ارفع صورة تنفيذ أو تقرير واحد على الأقل`, d: o.d.id, pi: o.pi }));
  progs.filter(o => o.F.length && !o.cyc[2]).slice(0, 2).forEach(o => pri.push({ w: 4, t: `أكمل دورة «${o.p.t}» بشاهد تخطيط أو توثيق رسمي`, s: 'خطة البرنامج أو خطاب/شهادة/محضر يثبت التنفيذ رسمياً', d: o.d.id, pi: o.pi }));
  const weak = live.filter(f => S[f.id].s < 25 && !dup.has(f.id)); if (weak.length >= 3) pri.push({ w: 3, t: `${weak.length} ${pfW(weak.length, 'شاهد')} ضعيفة التوثيق`, s: 'أضف لها تاريخاً أو اسماً واضحاً، أو استبدلها بصور أوضح' });
  try { PF_INTEL_BUSY = { S, progs, doms, top: [], metrics, pri: [], dup, n: live.length }; const V = pfVisStats(); V.onlyDoc.slice(0, 2).forEach(o => pri.push({ w: 5, t: `«${o.p.t}»: كل صوره مستندات مصوّرة`, s: 'أضف صورة تنفيذ ميدانية واحدة على الأقل (الطلاب أثناء البرنامج) — الصورة الميدانية تُثبت التنفيذ الفعلي', d: o.d.id, pi: o.pi })); } catch (e) { }
  PF_INTEL_BUSY = null;
  if (dup.size) pri.push({ w: 2, t: `${dup.size} ${pfW(dup.size, 'شاهد')} مكررة`, s: 'التكرار يُضعف الملف — احذف النسخ الزائدة من «كل الشواهد»' });
  if (!metrics.length && live.length >= 5) pri.push({ w: 7, t: 'لا يوجد أثر مقاس بالأرقام بعد', s: 'شاهد واحد فيه نسبة قبل/بعد (مثل: الحضور من 85% إلى 94%) يرفع قوة الملف كثيراً' });
  pri.sort((a, b) => b.w - a.w);
  /* أرقام إيجابية للملف المسلَّم (عدّ لا نِسب): ما أُنجز ووُثّق فعلاً */
  const kpi = [[progs.filter(o => o.F.length).length, 'البرامج الموثّقة بالشواهد', '#7c3aed'], [progs.filter(o => o.cyc[1]).length, 'البرامج ذات الأثر المقاس', '#16a34a'], [live.filter(f => S[f.id].K.includes('rasmi')).length, 'الشواهد الرسمية', '#b45309'], [live.length, 'الشواهد المحلَّلة', '#0284c7']].filter(x => x[0] > 0);
  const domN = doms.map(x => ({ d: x.d, n: P.files.filter(f => f.dom === x.d.id).length, p: x.L.filter(o => o.F.length).length, t: x.L.length })).filter(x => x.n);
  PF_INTEL = { S, progs, doms, top, metrics, idx, cycAll, pri, dup, n: live.length, kpi, domN, showIdx: idx >= 70 }; PF_INTEL_K = key; return PF_INTEL;
}
const pfIntelLv = v => v >= 85 ? ['ممتاز', '#16a34a'] : v >= 70 ? ['متقدم', '#0ea5e9'] : v >= 50 ? ['متوسط', '#f59e0b'] : ['يحتاج دعماً', '#dc2626'];
const pfPlace = f => { const d = PO().doms.find(z => z.id === f.dom); return d ? (f.prog >= 0 && d.pr[f.prog] ? d.pr[f.prog].t : d.t) : ''; };

/* بطاقة «التحليل الذكي» داخل التطبيق (حيّة) */
function portIntelCard() {
  const I = pfIntel(), lv = pfIntelLv(I.idx), r = 34, Lc = 2 * Math.PI * r, TH = PO().thumbs || {};
  setTimeout(pfVisRun, 900); if (!I.n) return '<p class="pf-hint">ارفع شواهدك وسيحلّلها النظام تلقائياً: نوعها وقوتها وأثرها، ويُبرز أقواها.</p>';
  const ring = `<div class="pin-ring"><svg viewBox="0 0 84 84" width="104" height="104"><circle cx="42" cy="42" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="9"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="${lv[1]}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${Lc * I.idx / 100} ${Lc}" transform="rotate(-90 42 42)"/></svg><b>${I.idx}</b><small style="color:${lv[1]}">${lv[0]}</small></div>`;
  const cyc = `<div class="pin-cyc">${[['🎬 تنفيذ', I.cycAll[0], '#7c3aed'], ['📈 قياس أثر', I.cycAll[1], '#16a34a'], ['🗓️ تخطيط/توثيق', I.cycAll[2], '#2563eb']].map(([t, v, c]) => `<div><span>${t}</span><i><em style="width:${Math.max(3, v)}%;background:${c}"></em></i><b>${v}%</b></div>`).join('')}<small>نسبة البرامج التي يغطيها كل نوع من الشواهد</small></div>`;
  const top = I.top.map(f => { const sc = I.S[f.id], t = pfAnyImg(f.id) || (TH[f.id] || [])[0]; return `<button type="button" class="pin-ev" data-pa="intelOpen" data-id="${f.id}"><span class="pin-th"${t ? ` style="background-image:url(${t})"` : ''}>${t ? '' : PF_IC(f.type || f.name)}</span><em style="background:${pfIntelLv(sc.s)[1]}">${sc.s}</em><b>${esc(pfPlace(f))}</b><small>${esc(sc.why.slice(0, 3).join(' · '))}</small></button>`; }).join('');
  const met = I.metrics.length ? `<div class="pin-sec"><h4>📈 أثر مقاس استُخرج من شواهدك</h4>${I.metrics.slice(0, 5).map(m => `<p><b>${esc(m.o.p.t)}</b> — ${esc(pfMetricTx(m))} <small>من «${esc(String(m.f.name).replace(/\.[^.]+$/, '').slice(0, 30))}»</small></p>`).join('')}</div>` : '';
  const pri = I.pri.length ? `<div class="pin-sec pin-pri"><h4>🎯 أولويات ترفع تقييم المدرسة <small>(تظهر لك فقط)</small></h4>${I.pri.slice(0, 5).map((x, i) => `<div><i>${i + 1}</i><p><b>${esc(x.t)}</b><small>${esc(x.s)}</small></p>${x.d ? `<button type="button" class="btn sm ghost" data-pa="intelGo" data-d="${x.d}" data-pi="${x.pi == null ? -1 : x.pi}">اذهب ←</button>` : ''}</div>`).join('')}</div>` : '<div class="pin-sec"><h4>✅ لا أولويات عاجلة — التوثيق مكتمل الدورة</h4></div>';
  const dm = `<div class="pin-sec"><h4>🧩 جودة التوثيق في كل مجال</h4><div class="pin-dm">${I.doms.filter(x => x.L.length).sort((a, b) => b.sc - a.sc).map(x => `<div><span>${x.d.ic} ${esc(x.d.t)}</span><i><em style="width:${Math.max(3, x.sc)}%;background:${x.d.c}"></em></i><b>${x.sc}</b></div>`).join('')}</div></div>`;
  const V = pfVisStats(), vis = V.n ? `<div class="pin-vis">👁️ فحص الصور بصرياً: <b>${pfNum(V.ph)}</b> ميدانية · <b>${pfNum(V.doc)}</b> مستندات مصوّرة${I.dup.size ? ` · <b>${I.dup.size}</b> مكررة (حتى لو اختلف اسمها أو حجمها)` : ' · لا تكرار'}</div>` : '';
  return `<div class="pin">${vis}<div class="pin-hd">${ring}<div><b>مؤشر جودة التوثيق والأثر</b><p>يُحسب تلقائياً من ${pfNum(I.n)} ${pfW(I.n, 'شاهد')}: قوة كل شاهد، واكتمال دورة كل برنامج (تخطيط ← تنفيذ ← قياس أثر)، والأثر المقاس.</p>${cyc}</div></div>
    <div class="pin-sec"><h4>⭐ أقوى الشواهد الآن <small>— تتجدد تلقائياً مع كل شاهد جديد</small></h4><div class="pin-top">${top}</div></div>${met}${pri}${dm}</div>`;
}

/* صفحة الملف (PDF/طباعة): تحليل الأثر وجودة التوثيق — بلا «أولويات» لأن الملف يُسلَّم للمقيّم */
function portIntelSlide() {
  const I = pfIntel(); if (!I.n || !I.top.length) return ''; const lv = pfIntelLv(I.idx), r = 46, Lc = 2 * Math.PI * r, mx = Math.max(1, ...I.domN.map(x => x.n));
  const top = I.top.slice(0, 4).map((f, i) => { const sc = I.S[f.id]; return `<figure><div class="pfcv"${pfLnk(f)}><img class="pfc" src="${pfAnyImg(f.id) || ((PO().thumbs || {})[f.id] || [])[0] || ''}" alt=""></div><em class="rk">⭐ ${i + 1}</em><figcaption><b>${esc((t => t.length > 40 ? t.slice(0, 38).replace(/\s+\S*$/, '') + '…' : t)(pfPlace(f)))}</b><small>${esc(sc.why.slice(0, 2).join(' · '))}</small></figcaption></figure>`; }).join('');
  return `<h2 class="ps-h">الأثر وقوة الشواهد</h2><div class="pinx">
    <div class="pinx-l">${I.showIdx ? `<div class="pinx-ring"><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="11"/><circle cx="55" cy="55" r="${r}" fill="none" stroke="${lv[1]}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${Lc * I.idx / 100} ${Lc}" transform="rotate(-90 55 55)"/></svg><b>${I.idx}</b><small>${lv[0]}</small></div><p class="pinx-t">مؤشر جودة التوثيق والأثر</p>` : ''}
      <div class="pinx-k">${I.kpi.map(([v, t, c]) => `<div style="--k:${c}"><b>${pfNum(v)}</b><small>${t}</small></div>`).join('')}</div>
      <p class="pinx-st">الشواهد في كل مجال</p><div class="pinx-d">${I.domN.slice().sort((a, b) => b.n - a.n).slice(0, 8).map(x => `<div><span>${x.d.ic} ${esc(x.d.t)}</span><i><em style="width:${Math.max(4, x.n / mx * 100)}%;background:${x.d.c}"></em></i><b>${x.n}</b></div>`).join('')}</div></div>
    <div class="pinx-r"><h4>⭐ أقوى الشواهد</h4><div class="pinx-e">${top}</div>${I.metrics.length ? `<h4>📈 أثر مقاس من الشواهد</h4><ul class="pinx-m">${I.metrics.slice(0, 4).map(m => `<li><b>${esc(m.o.p.t)}</b><span>${esc(pfMetricTx(m))}</span></li>`).join('')}</ul>` : ''}</div></div>`;
}

/* بيانات النسخة التفاعلية */
async function portIntelWeb() {
  const I = pfIntel(); if (!I.n || !I.top.length) return null; const P = PO();
  const top = []; for (const f of I.top.slice(0, 6)) { const sc = I.S[f.id]; top.push({ t: pfPlace(f), s: sc.s, w: sc.why.slice(0, 3), id: f.up ? f.id : '', im: await pfSmall(pfAnyImg(f.id), 480, .7) }); }
  return { idx: I.showIdx ? I.idx : null, lv: pfIntelLv(I.idx)[0], lc: pfIntelLv(I.idx)[1], kpi: I.kpi, doms: I.domN.map(x => ({ t: x.d.t, ic: x.d.ic, c: x.d.c, n: x.n })), top, met: I.metrics.slice(0, 6).map(m => ({ p: m.o.p.t, x: pfMetricTx(m) })), n: I.n, best: Object.fromEntries(P.files.filter(f => f.up).map(f => [f.id, I.S[f.id] ? I.S[f.id].s : 0])) };
}

/* تنبيه ذكي عند إضافة شواهد جديدة: هل دخل أحدها «أقوى الشواهد»؟ */
let PF_INTEL_TOP = null;
function pfIntelWatch() { try { const I = pfIntel(), ids = I.top.map(f => f.id); if (PF_INTEL_TOP) { const nw = I.top.filter(f => !PF_INTEL_TOP.includes(f.id) && Date.now() - (f.ts || 0) < 600000); if (nw.length && I.S[nw[0].id].s >= 60) { const f = nw[0]; setTimeout(() => toast(`⭐ شاهد قوي جديد (${I.S[f.id].s}/100) دخل «أقوى الشواهد»: ${pfPlace(f)} — ${I.S[f.id].why.slice(0, 2).join(' · ')}`), 2600); } } PF_INTEL_TOP = ids; } catch (e) { } }

document.addEventListener('click', e => { const b = e.target.closest('[data-pa="intelOpen"],[data-pa="intelGo"]'); if (!b || TAB !== 'port') return;
  if (b.dataset.pa === 'intelOpen') return pfOpen(b.dataset.id);
  const d = b.dataset.d, pi = +b.dataset.pi; portSetStage(pi >= 0 ? 'dom' : 'ev'); render(); setTimeout(() => { const el = document.querySelector(`[data-dom="${d}"]`) || document.querySelector('[data-pf="doms"]'); if (el) { el.classList && el.classList.remove('closed'); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, 120); });
