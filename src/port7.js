/* ===================== 🏆 ملف الإنجاز — الحزمة السابعة: الجودة والتنوّع والعرض =====================
   ١ PDF بثلاث جودات + شواهد بدقة عالية تُقرأ من الملفات الأصلية عند الإخراج
   ٢ أنماط صفحات الشواهد (عائم · بولارويد · خط زمني · فسيفساء) لكل مجال + تخطيطات الغلاف (فاخر · مقسوم · أنيق · كلاسيكي)
   ٣ انتقالات العرض التقديمي وظهور العناصر تدريجياً وعدّ الأرقام
   ٤ الملاءمة التلقائية للصفحات + فاحص الجودة قبل الإخراج */

/* ---------- ١) الشواهد بدقة عالية ---------- */
let PF_HI = {};
/* نسخ عالية الدقة لكل شاهد: تُحفظ في ذاكرة الجهاز الدائمة (IndexedDB) فتُجهَّز مرة واحدة فقط، وتُستعمل كروابط blob لا كنصوص ضخمة
   (أخف كثيراً على ذاكرة الآيفون)، وتُحرَّر ذاكرة كل لوحة رسم فور استعمالها — آيفون يرفض إنشاء لوحات جديدة إذا امتلأت ذاكرتها فتبقى الشواهد بالمصغّرات */
let PF_HIMISS = [];
const pfCvBlob = (c, q) => new Promise(r => { try { c.toBlob(b => { r(b); c.width = c.height = 0; }, 'image/jpeg', q || .88); } catch (e) { c.width = c.height = 0; r(null); } });
async function portHiRes(prog) {
  const P = PO(), L = portDoms().flatMap(d => P.files.filter(f => f.dom === d.id)).filter(f => !PF_HI[f.id] && (pfIsImgRec(f) || /pdf/i.test((f.type || '') + f.name))); PF_HIMISS = [];
  for (let i = 0; i < L.length; i++) { const f = L[i]; if (prog) prog(i + 1, L.length);
    try { const cached = await pfGet('hi3:' + f.id); if (Array.isArray(cached) && cached.length && cached.every(b => b && b.size)) { PF_HI[f.id] = cached.map(b => URL.createObjectURL(b)); continue; }
      let b = await pfGet(f.id); if (!b && f.up) { const r = await fetch('/api/sync?pf=' + f.id); if (r.ok) b = await r.blob(); } if (!b) { PF_HIMISS.push(f.name); continue; }
      const out = [];
      if (pfIsImgRec(f)) { const c = await pfBlobCanvas(b, 2200), bl = await pfCvBlob(c, .88); if (bl) out.push(bl); }
      else { await ensurePdfJs(); const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await b.arrayBuffer()), isEvalSupported: false }).promise, n = Math.min(pdf.numPages, Math.max(1, ((P.thumbs || {})[f.id] || []).length));
        /* صفحات المحتوى فقط: تُتخطّى صفحة الغلاف الزخرفية والصفحة البيضاء ما دام في الملف صفحات أخرى */
        let skipped = 0; for (let k = 1; k <= pdf.numPages && out.length < n && k <= n + 3; k++) { const pg = await pdf.getPage(k), v0 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: 2000 / Math.max(v0.width, v0.height) }), c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); await pg.render({ canvasContext: x, viewport: vp }).promise;
          if (k < pdf.numPages && !skipped && pfInk(c) === 0) { skipped++; c.width = c.height = 0; try { pg.cleanup(); } catch (e) { } continue; }
          const bl = await pfCvBlob(c, .86); if (bl) out.push(bl); try { pg.cleanup(); } catch (e) { } }
        try { await pdf.destroy(); } catch (e) { } }
      if (!out.length) { PF_HIMISS.push(f.name); continue; }
      PF_HI[f.id] = out.map(bl => URL.createObjectURL(bl)); try { await pfPut('hi3:' + f.id, out); } catch (e) { } } catch (e) { PF_HIMISS.push(f.name); } }
  return PF_HIMISS;
}
/* بوربوينت يحتاج الصورة نصاً (data:) لا رابط blob */
const pfToData = u => !u || !/^blob:/.test(u) ? Promise.resolve(u) : fetch(u).then(r => r.blob()).then(b => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = () => r(''); fr.readAsDataURL(b); })).catch(() => '');
/* ترقية المعاينة إلى الدقة العالية تدريجياً: تُفتح فوراً بالمصغّرات ثم تُستبدل كل صورة بنسختها الحادة دون أن ينتظر المستخدم */
let PF_PVUP = 0;
async function portPvHiRes() {
  const run = ++PF_PVUP, TH = PO().thumbs || {}, done = new Set(), body = () => document.getElementById('pvBody');
  const swap = () => { const b = body(); if (!b || run !== PF_PVUP) return false; const M = new Map(); Object.keys(PF_HI).forEach(id => { if (done.has(id)) return; done.add(id); (TH[id] || []).forEach((t, k) => { const hu = (PF_HI[id] || [])[k]; if (t && hu) M.set(t, hu); }); }); if (!M.size) return true;
    b.querySelectorAll('[style*="url("]').forEach(el => { const st = el.getAttribute('style') || '', i = st.indexOf('url('); if (i < 0) return; let j = st.indexOf(')', i), u = st.slice(i + 4, j).trim().replace(/^["']|["']$/g, ''); const hu = M.get(u); if (hu) el.style.backgroundImage = 'url("' + hu + '")'; });
    b.querySelectorAll('img').forEach(im => { const hu = M.get(im.getAttribute('src')); if (hu) im.src = hu; }); return true; };
  try { await portHiRes(() => { if (!swap()) throw 0; }); } catch (e) { } swap();
}
/* ---------- ١) اختيار جودة PDF ---------- */
let PF_PDFM = null;
function portPdfSheet() {
  let ov = document.getElementById('pfPdf'); if (!ov) { ov = document.createElement('div'); ov.id = 'pfPdf'; document.body.appendChild(ov); } ov.hidden = false;
  const saf = printViaPdf(), qa = PF_QA_LAST;
  ov.innerHTML = `<div class="pfr-box"><div class="pfr-hd"><div><b>📄 تصدير ملف الإنجاز PDF</b><small>اختر الجودة المناسبة لغرضك</small></div><button type="button" class="pfr-x" data-q="x">✕</button></div><div class="pfq-l">
    <button type="button" class="pfq-o" data-q="light"><span>⚡</span><div><b>خفيف للمشاركة</b><small>حجم صغير يناسب الواتساب والبريد — وضوح جيد على الجوال</small></div></button>
    <button type="button" class="pfq-o rec" data-q="high"><span>💎</span><div><b>فائق الدقة للطباعة والتسليم <em>موصى به</em></b><small>صفحات أوضح بكثير، والشواهد تُرسم من ملفاتها الأصلية بدقة عالية فتُقرأ نصوصها — والمس أي شاهد داخل الملف ليفتح أصله كاملاً (للشواهد المنشورة) — يستغرق وقتاً أطول</small></div></button>
    <button type="button" class="pfq-o${saf ? ' off' : ''}" data-q="vector" ${saf ? 'disabled' : ''}><span>🖨️</span><div><b>نصّي متجه (من المتصفح)</b><small>${saf ? 'غير متاح في سفاري/الآيفون — متاح من Chrome أو Edge على الحاسب: نص حقيقي قابل للبحث والنسخ وأصغر حجماً' : 'نص حقيقي قابل للبحث والنسخ، أوضح ما يكون عند أي تكبير وأصغر حجماً — اختر «حفظ بتنسيق PDF» في نافذة الطباعة'}</small></div></button>
    <button type="button" class="pfq-qa" data-q="qa">🩺 ${qa ? (qa.n ? `فحص الجودة: ${qa.n} ملاحظة — اعرضها` : 'فحص الجودة: الملف سليم ✓') : 'افحص جودة الملف قبل الإخراج'}</button></div></div>`;
  ov.onclick = async e => { if (e.target === ov) { ov.hidden = true; return; } const b = e.target.closest('[data-q]'); if (!b) return; const q = b.dataset.q; if (q === 'x') { ov.hidden = true; return; }
    if (q === 'qa') { ov.hidden = true; return portQA(); }
    ov.hidden = true; PF_PDFM = q; try { await portOut(q === 'vector' ? 'print' : 'pdf'); } finally { PF_PDFM = null; } };
}

/* ---------- ٢) أنماط صفحات الشواهد ---------- */
const PF_EVS = [['float', '🪶 عائم'], ['polaroid', '📸 بولارويد'], ['timeline', '🕒 خط زمني'], ['mosaic', '🧩 فسيفساء']];
function portEvStyle(d) { const P = PO(); return d.evs || P.evs || 'float'; }
const pfDateAr = ts => { try { return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long' }).format(new Date(ts)); } catch (e) { return ''; } };
const pfNm = f => esc(String((f && f.name) || '').replace(/\.[^.]+$/, '').replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '').replace(/[_]+/g, ' ').trim());
/* صورة الشاهد عنصر <img> حقيقي (لا خلفية): أداة تحويل الصفحات إلى PDF ترسم الخلفيات بحجمها على الشاشة فقط فتفقد الدقة، أما <img> فتُرسم بكامل دقتها
   «contain» للعائمة (تُرى كاملة)، و«cover» لباقي الأنماط (تُقص من الأعلى بحساب دقيق بعد التخطيط). ورابط للملف الأصلي إن كان منشوراً */
const pfLnk = f => f && f.up && f.id ? ` data-lnk="${PF_ORIGIN()}/api/sync?pf=${f.id}"` : '';
function pfEvItem(x, cls) { if (!x.u) return `<div class="pev-doc"><span>${PF_IC(x.f.type || x.f.name)}</span><b>${pfNm(x.f)}</b></div>`;
  return cls === 'pev-i' ? `<div class="pev-i"${pfLnk(x.f)}><img src="${x.u}" alt=""></div>` : `<div class="${cls} pfcv"${pfLnk(x.f)}><img class="pfc" data-a="${(+x.a || .72).toFixed(4)}" src="${x.u}" alt=""></div>`; }
function pfCoverFix(root) { (root || document).querySelectorAll('img.pfc').forEach(im => { if (!im.complete && !im._fx) { im._fx = 1; im.addEventListener('load', () => { im._fx = 0; pfCoverFix(im.parentElement); }, { once: true }); } const b = im.parentElement, bw = b.offsetWidth, bh = b.offsetHeight, a = im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : +im.dataset.a || .72; if (!bw || !bh) return;
  if (a > bw / bh) { const w = bh * a; Object.assign(im.style, { width: w + 'px', height: bh + 'px', left: ((bw - w) / 2) + 'px', top: '0px' }); } else Object.assign(im.style, { width: bw + 'px', height: (bw / a) + 'px', left: '0px', top: '0px' }); }); }
function portEvBody(d, g, part, k, style) {
  const W = 266, H = 146;
  if (style === 'polaroid') { const n = part.length, cols = n <= 2 ? n : n <= 4 ? 2 : 3, rows = Math.ceil(n / cols), R0 = [-2.5, 1.8, -1.2, 2.2, -1.8, 1.4];
    return `<div class="ppo" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(0,1fr))">${part.map((x, i) => `<figure class="ppo-c" style="transform:rotate(${R0[i % 6]}deg)"><i class="ppo-t"></i>${pfEvItem(x, 'ppo-i')}<figcaption>${pfNm(x.f)}${x.k ? ` <small>(${x.k + 1})</small>` : ''}</figcaption></figure>`).join('')}</div>`; }
  if (style === 'timeline') { const n = part.length, w = Math.min(78, 236 / n), ds = part.map(x => x.f && x.f.ts ? pfDateAr(x.f.ts) : ''), uniq = new Set(ds).size > 1;
    return `<div class="ptl"><i class="ptl-ax"></i>${part.map((x, i) => { const up = i % 2 === 0, lx = (i + .5) / n * 100; return `<div class="ptl-c ${up ? 'up' : 'dn'}" style="right:calc(${lx}% - ${w / 2}mm);width:${w}mm"><div class="ptl-f">${pfEvItem(x, 'ptl-i')}</div><i class="ptl-l"></i><span class="ptl-d">${uniq && ds[i] ? ds[i] : k + i + 1}</span><b>${pfNm(x.f)}</b></div>`; }).join('')}</div>`; }
  if (style === 'mosaic') { const n = part.length, big = n === 3 || n === 5, G = { 1: ['1fr', '1fr'], 2: ['1fr 1fr', '1fr'], 3: ['1.5fr 1fr', '1fr 1fr'], 4: ['1fr 1fr', '1fr 1fr'], 5: ['1.6fr 1fr 1fr', '1fr 1fr'] }[n] || ['1fr 1fr 1fr', '1fr 1fr'];
    return `<div class="pmo" style="grid-template-columns:${G[0]};grid-template-rows:${G[1]}">${part.map((x, i) => `<figure class="pmo-c${big && i === 0 ? ' big' : ''}">${pfEvItem(x, 'pmo-i')}<figcaption>${pfNm(x.f)}</figcaption></figure>`).join('')}</div>`; }
  const L = pfFloat(part.map(x => x.a), W, H);
  return `<div class="pev-st" style="width:${W}mm;height:${H}mm"><i class="pev-b1"></i><i class="pev-b2"></i>${part.map((x, i) => { const l = L[i]; return `<figure class="pev-f" style="left:${l.x.toFixed(1)}mm;top:${l.y.toFixed(1)}mm;width:${l.w.toFixed(1)}mm;height:${l.h.toFixed(1)}mm;transform:rotate(${l.r}deg);z-index:${l.z}">${pfEvItem(x, 'pev-i')}</figure>`; }).join('')}</div>`;
}

/* ---------- ٢) تخطيطات الغلاف الإضافية ---------- */
function portCovBits() { const P = PO(), K = portCovCfg(), V = portCovVals(), T = portTheme(), TH = PF_THEMES.find(x => x.k === T.th), ac = T.th === 'moe' ? '#fbbf24' : TH.c[2], ks = K.k.filter(k => PF_CK.some(x => x[0] === k) && V[k]);
  const img = PF_MED[P.cover] || (portDoms().map(d => PF_MED[portDomCovId(d)]).find(Boolean));
  return { P, K, V, T, TH, ac, ks, img, c0: TH.c[0], c1: TH.c[1], head: P.head.filter(Boolean).map((l, i, A) => `<span${i === A.length - 1 ? ' class="sch"' : ''} data-pe="head.${P.head.indexOf(l)}">${esc(l)}</span>`).join(''), webU: portSecOn('qr') ? portWebUrl() : '' }; }
function portCoverSplit() {
  const B = portCovBits(), { P, K, V, ks, img, ac, c0, c1 } = B;
  return `<!--raw--><div class="ps ps-cover pcs" style="--c0:${c0};--c1:${c1};--ac:${ac}">
    <div class="pcs-img"${img ? ` style="background-image:url(${img})"` : ''}>${img ? '' : `<div class="pcs-ph">${['books', 'cap', 'atom', 'trophy'].map(k => `<span>${ILL(k, 120)}</span>`).join('')}</div>`}</div><div class="pcs-edge"></div>
    <div class="pcs-p"><div class="pcs-hd"><img src="${LOGO.src}" alt=""><div class="pcs-off">${B.head}</div></div>
      <div class="pcs-yr"><span data-pe="year">${esc(P.year)}</span>${K.date ? `<em data-pe="cov.date">${esc(K.date)}</em>` : ''}</div>
      <h1 data-pe="title">${esc(P.title)}</h1><i class="pcs-ln"></i>${P.slogan ? `<p data-pe="slogan">${esc(P.slogan)}</p>` : ''}
      ${ks.length ? `<div class="pcs-k">${ks.map(k => { const x = PF_CK.find(y => y[0] === k); return `<div><b>${Number(V[k]).toLocaleString('en')}</b><small>${x[1]}</small></div>`; }).join('')}</div>` : ''}
      ${K.doms ? `<div class="pcs-dm">${portDoms().map(d => `<span><i style="background:${d.c}"></i>${esc(d.t)}</span>`).join('')}</div>` : ''}</div>
    ${B.webU ? `<div class="pc-qr pcs-qr">${portQR(B.webU, 84, c1)}<small>📱 الملف التفاعلي</small></div>` : ''}</div>`;
}
function portCoverMinimal() {
  const B = portCovBits(), { P, K, V, ks, ac, c0, c1 } = B, corner = `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="${ac}" stroke-width="1"><rect x="10" y="10" width="20" height="20"/><rect x="10" y="10" width="20" height="20" transform="rotate(45 20 20)"/><circle cx="20" cy="20" r="3.5"/></g></svg>`;
  return `<!--raw--><div class="ps ps-cover pcm" style="--c0:${c0};--c1:${c1};--ac:${ac}"><div class="pcm-f"></div><div class="pcm-f2"></div>${[0, 1, 2, 3].map(i => `<span class="pcm-cn c${i}">${corner}</span>`).join('')}
    <div class="pcm-in"><img class="pcm-logo" src="${LOGO.src}" alt=""><div class="pcm-off">${B.head}</div>
      <div class="pcm-yr"><i></i><span data-pe="year">${esc(P.year)}</span>${K.date ? `<em data-pe="cov.date">${esc(K.date)}</em>` : ''}<i></i></div>
      <h1 data-pe="title">${esc(P.title)}</h1><div class="pcg-orn"><i></i><b></b><i></i></div>${P.slogan ? `<p data-pe="slogan">${esc(P.slogan)}</p>` : ''}
      ${ks.length ? `<div class="pcm-k">${ks.map(k => { const x = PF_CK.find(y => y[0] === k); return `<div><b>${Number(V[k]).toLocaleString('en')}</b><small>${x[1]}</small></div>`; }).join('')}</div>` : ''}
      ${K.doms ? `<div class="pcm-dm">${portDoms().map(d => `<span><i style="background:${d.c}"></i>${esc(d.t)}</span>`).join('')}</div>` : ''}</div>
    ${B.webU ? `<div class="pc-qr pcm-qr">${portQR(B.webU, 84, c1)}<small>📱 الملف التفاعلي</small></div>` : ''}</div>`;
}
function portCoverAny(classic) { const s = portCovCfg().style; return s === 'classic' ? classic : s === 'split' ? portCoverSplit() : s === 'minimal' ? portCoverMinimal() : portCoverGrand(); }

/* ---------- ٤) الملاءمة التلقائية: إن زاد المحتوى عن الصفحة يُصغَّر بتناسق حتى 78% ---------- */
function portAutoFit(page) {
  try { pfCoverFix(page); } catch (e) { }
  const b = page && page.querySelector && page.querySelector('.ps-b'); if (!b || b.dataset.fit) return 1;
  const sh = b.scrollHeight, ch = b.clientHeight, cw = b.clientWidth; if (sh <= ch + 3) return 1;
  const r = Math.max(.78, ch / sh); b.dataset.fit = r.toFixed(3);
  b.style.flex = 'none'; b.style.height = sh + 'px'; b.style.width = cw + 'px'; b.style.transform = `scale(${r})`; b.style.transformOrigin = 'top center'; b.style.marginBottom = (-(sh * (1 - r))) + 'px';
  return ch / sh;
}

/* ---------- ٤) فاحص الجودة ---------- */
let PF_QA_LAST = null;
async function portQA(silent) {
  if (!silent) toast('🩺 أفحص صفحات الملف…');
  try { await portQRLib(); await portEnsureThumbs(); await portAspects(); await portMediaLoad(); await portFontsReady(); } catch (e) { }
  const P = PO(), sl = portSlides(), box = document.createElement('div'); box.className = 'pdfstage'; document.body.appendChild(box); const I = [];
  const add = (lv, pg, t, fix) => I.push({ lv, pg, t, fix }), LOW = [];
  try {
    for (let i = 0; i < sl.length; i++) { box.innerHTML = pageWrap(sl[i], true); const pg = box.firstElementChild, ps = pg.querySelector('.ps'); if (!ps) continue;
      await Promise.all([...pg.querySelectorAll('img')].map(im => im.complete ? 1 : new Promise(r => { im.onload = r; im.onerror = r; })));
      const tag = (ps.querySelector('.ps-tag') || {}).textContent || (i === 0 ? 'الغلاف' : '');
      const r = portAutoFit(pg); if (r < .78) add(2, i + 1, `«${tag}»: المحتوى أكبر من الصفحة بنحو ${Math.round((1 / r - 1) * 100)}% — اختصر النصوص أو وزّع البرامج`, ps.classList.contains('ps-info') ? { l: 'عرض البرامج عدّادات', a: 'lay', k: tag } : null);
      else if (r < .9) add(0, i + 1, `«${tag}»: صُغّر المحتوى تلقائياً إلى ${Math.round(r * 100)}% ليتسع`, null);
      /* نصوص مقطوعة */
      [...ps.querySelectorAll('h1,h2,.pev-h b,.pin-p b,.pin-t span,.pa-c b,.pa-c small,.pg-c b,.pim-ch b,.pt-r b,.pdc-lb span,.pin-hd h2')].forEach(el => { const cs = getComputedStyle(el); if ((cs.overflow === 'hidden' || cs.textOverflow === 'ellipsis' || cs.webkitLineClamp !== 'none') && (el.scrollWidth > el.clientWidth + 3 || el.scrollHeight > el.clientHeight + 3) && el.textContent.trim().length > 3) add(1, i + 1, `«${tag}»: نص مقطوع «${el.textContent.trim().slice(0, 40)}»`, null); });
      /* صفحة شبه فارغة */
      const b = pg.querySelector('.ps-b'); if (b && !ps.classList.contains('ps-end')) { const kids = [...b.querySelectorAll('*')], rb = b.getBoundingClientRect(); let mx = rb.top; kids.forEach(k => { const rr = k.getBoundingClientRect(); if (rr.height && rr.bottom > mx && rr.bottom <= rb.bottom + 5) mx = rr.bottom; }); if ((mx - rb.top) / rb.height < .35 && !b.querySelector('svg,.pev-i,.ppo-i,.ptl-i,.pmo-i')) add(1, i + 1, `«${tag}»: صفحة شبه فارغة — أضف محتوى أو أخفِ القسم`, null); }
      /* دقة الصور */
      if (!Object.keys(PF_HI).length) { const ims = [...ps.querySelectorAll('.pev-i,.ppo-i,.ptl-i,.pmo-i')]; let low = 0; ims.forEach(el => { const w = el.getBoundingClientRect().width; if (w > 260) low++; }); if (low) LOW.push(i + 1); }
    }
  } finally { box.remove(); }
  if (LOW.length) add(1, LOW[0], `صور الشواهد في ${LOW.length} صفحات معروضة من مصغّرات — تصدير «فائق الدقة» يعالجها تلقائياً من الملفات الأصلية`, { l: '💎 جهّز الدقة العالية', a: 'hires' });
  /* فحص البيانات */
  portDoms().forEach(d => { const pr = d.pr.filter(p => (p.t || '').trim()); if (!pr.length) add(2, 0, `مجال «${d.t}» بلا برامج`, { l: 'أضف البرامج', a: 'go', k: 'doms' }); else if (!portFN(d)) add(1, 0, `مجال «${d.t}» بلا شواهد`, { l: 'ارفع شواهده', a: 'go', k: 'files' }); const nf = pr.filter(p => !P.files.some(f => f.dom === d.id && f.prog === d.pr.indexOf(p))).length; if (portFN(d) && nf > 2) add(0, 0, `مجال «${d.t}»: ${nf} برامج بلا شواهد`, null); });
  if (!portOutStats('t') && !portOutStats('q')) add(1, 0, 'نواتج القدرات والتحصيلي غير مضافة', { l: 'أضف ملف «ترتيب»', a: 'go', k: 'out' });
  if (!P.cover) add(0, 0, 'الغلاف بلا صورة للمدرسة — صورة حقيقية تمنحه حضوراً أقوى', { l: 'أضف صورة', a: 'go', k: 'covers' });
  { const g = pfGenFiles(); if (g.length) add(2, 0, `${g.length} ${g.length > 2 && g.length < 11 ? 'شواهد' : 'شاهداً'} بلا مجال — لن ${g.length === 1 ? 'يظهر' : 'تظهر'} في الملف: ${g.slice(0, 3).map(f => '«' + String(f.name).replace(/\.[^.]+$/, '').slice(0, 30) + '»').join('، ')}${g.length > 3 ? '…' : ''}`, { l: 'ضعها في أماكنها', a: 'gen' }); }
  if (P.files.some(f => f.auto)) add(1, 0, `${P.files.filter(f => f.auto).length} شواهد لم يُعتمد توزيعها`, { l: 'راجع التوزيع', a: 'rev' });
  if (!portImpact().rows.length) add(0, 0, 'لا بيانات مستفيدين أو أثر للبرامج — صفحة «أثر البرامج» لن تظهر', { l: 'أضف بطاقات البرامج', a: 'go', k: 'doms' });
  /* دمج المكررات */
  const seen = new Set(), U = I.filter(x => { const k = x.lv + '|' + x.t; if (seen.has(k)) return false; seen.add(k); return true; });
  const score = Math.max(0, Math.round(100 - Math.min(10, U.filter(x => !x.lv).length) * .5 - U.filter(x => x.lv === 1).length * 3 - U.filter(x => x.lv === 2).length * 8)); PF_QA_LAST = { n: U.filter(x => x.lv).length, score, I: U, pages: sl.length };
  if (silent) return PF_QA_LAST; portQAShow(); return PF_QA_LAST;
}
function portQAShow() {
  const Q = PF_QA_LAST; if (!Q) return; let ov = document.getElementById('pfQA'); if (!ov) { ov = document.createElement('div'); ov.id = 'pfQA'; document.body.appendChild(ov); } ov.hidden = false;
  const grp = [[2, '❌ يحتاج إصلاحاً'], [1, '⚠️ تحسين مستحسن'], [0, '💡 اقتراحات']];
  ov.innerHTML = `<div class="pfr-box"><div class="pfr-hd"><div><b>🩺 فحص جودة الملف</b><small>${Q.pages} صفحة · ${Q.n ? Q.n + ' ملاحظة تستحق نظرتك' : 'لا مشكلات — الملف جاهز للإخراج ✓'}</small></div><div class="pfqa-s" style="--p:${Q.score}"><b>${Q.score}</b></div><button type="button" class="pfr-x" data-qa="x">✕</button></div>
    <div class="pfr-l">${grp.map(([lv, t]) => { const L = Q.I.filter(x => x.lv === lv); return L.length ? `<div class="pfqa-g l${lv}"><b>${t} (${L.length})</b>${L.map((x, j) => `<div class="pfqa-i"><span>${x.pg ? `<em>ص ${x.pg}</em>` : ''}${esc(x.t)}</span><div>${x.pg ? `<button type="button" class="btn sm ghost" data-qa="pg" data-p="${x.pg}">👁</button>` : ''}${x.fix ? `<button type="button" class="btn sm pri" data-qa="fix" data-i="${Q.I.indexOf(x)}">${esc(x.fix.l)}</button>` : ''}</div></div>`).join('')}</div>` : ''; }).join('') || '<p class="hint">كل الصفحات سليمة ✓</p>'}</div>
    <div class="pfr-ft"><button type="button" class="btn" data-qa="re">↻ إعادة الفحص</button><button type="button" class="btn pri" data-qa="pdf">📄 تصدير PDF</button></div></div>`;
  ov.onclick = async e => { if (e.target === ov) { ov.hidden = true; return; } const b = e.target.closest('[data-qa]'); if (!b) return; const a = b.dataset.qa;
    if (a === 'x') ov.hidden = true;
    if (a === 're') { ov.hidden = true; portQA(); }
    if (a === 'pdf') { ov.hidden = true; portPdfSheet(); }
    if (a === 'pg') { ov.hidden = true; await portOut('pv'); setTimeout(() => { const p = document.querySelectorAll('#pvBody .page')[+b.dataset.p - 1]; if (p) p.scrollIntoView({ block: 'center' }); }, 400); }
    if (a === 'fix') { const x = Q.I[+b.dataset.i], f = x && x.fix; if (!f) return; ov.hidden = true;
      if (f.a === 'go') portGoCard(f.k); if (f.a === 'rev') pfRevOpen(); if (f.a === 'gen') pfRevOpen(pfGenFiles().map(x => x.id));
      if (f.a === 'hires') { toast('💎 أجهّز الشواهد بدقة عالية…'); await portHiRes((n, t) => toast(`💎 دقة عالية: ${n} من ${t}`)); portQA(); }
      if (f.a === 'lay') { const d = PO().doms.find(z => z.t === f.k); if (d) { d.lay = 'tiles'; save(); render(); portQA(); } } } };
}

/* ---------- ٣) العرض التقديمي: ظهور تدريجي وعدّ الأرقام ورسم الخطوط ---------- */
function portShowAnim(pg) {
  if (!pg) return; portAutoFit(pg);
  const sel = '.ps-h,.pcg-yr,.pcg-in h1,.pcg-orn,.pcg-in p,.pcg-k>div,.pcg-dm span,.pcs-p>*,.pcm-in>*,.pin-big,.pin-a,.pin-p,.pin-t,.pin-q,.pev-f,.ppo-c,.ptl-c,.pmo-c,.pim-k,.pim-b,.pim-c,.pa-c,.hx,.pgw-l,.pt-r,.pg-c,.pyr-r,.po2-k,.pdc-in>*,.pv-c>*,.pn-k span,.po-c,.pi p';
  [...pg.querySelectorAll(sel)].slice(0, 60).forEach((el, i) => { el.classList.add('pfs-a'); el.style.animationDelay = (120 + i * 55) + 'ms'; });
  pg.querySelectorAll('.pcg-k b,.pcs-k b,.pcm-k b,.pim-k b,.pin-big b,.po2-k b,.pc-k b').forEach(el => { const t = el.textContent.trim(), m = /^[\d,.]+$/.test(t) && parseFloat(t.replace(/,/g, '')); if (!m) return; const dec = (t.split('.')[1] || '').length, t0 = performance.now(), dur = 1100;
    const tick = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3), v = m * e; el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en'); if (p < 1) requestAnimationFrame(tick); else el.textContent = t; }; requestAnimationFrame(tick); });
  pg.querySelectorAll('svg polyline').forEach(pl => { try { const L = pl.getTotalLength(); pl.style.strokeDasharray = L; pl.style.strokeDashoffset = L; pl.getBoundingClientRect(); pl.style.transition = 'stroke-dashoffset 1.3s cubic-bezier(.4,0,.2,1) .35s'; pl.style.strokeDashoffset = 0; } catch (e) { } });
  pg.querySelectorAll('.pim-b em').forEach(em => { const w = em.style.width; em.style.width = '0'; em.getBoundingClientRect(); em.style.transition = 'width 1.1s cubic-bezier(.4,0,.2,1) .3s'; em.style.width = w; });
}

/* ---------- الأحداث ---------- */
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset) return; const P = PO();
  if (el.dataset.pa === 'domEvs') { const d = P.doms[+el.dataset.i]; d.evs = el.value || ''; save(); render(); } });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pa="evsAll"],[data-pa="qaRun"]'); if (!b || TAB !== 'port') return; const P = PO();
  if (b.dataset.pa === 'evsAll') { P.evs = b.dataset.k; P.doms.forEach(d => { d.evs = ''; }); save(); render(); toast('🖼️ نمط الشواهد: ' + PF_EVS.find(x => x[0] === b.dataset.k)[1]); }
  if (b.dataset.pa === 'qaRun') portQA(); });
