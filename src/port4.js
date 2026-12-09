/* ===================== 🏆 ملف الإنجاز — الحزمة الرابعة: توزيع الشواهد بلا أخطاء =====================
   ١ قراءة النص داخل الصور وملفات PDF الممسوحة ضوئياً (OCR عربي، مستضاف ذاتياً ويُحمَّل عند الحاجة فقط)
   ٢ معاينة حقيقية لملفات Word وExcel وPowerPoint: صفحة مرسومة من نصها + صورها المضمّنة
   ٣ مصنِّف يحسب الثقة: يتجاهل الأسماء العشوائية (IMG_1234) ويوازن بين أفضل موضعين
   ٤ شاشة «مراجعة التوزيع» بعد كل رفع: كل ملف بصورته وما قُرئ منه والموضع المقترح — تعديل بلمسة واعتماد بلمسة
   ٥ التعلّم من تصحيحاتك: كل نقل يدوي يُحفظ ويُستفاد منه في التصنيفات القادمة */

/* ---------- ١) OCR ---------- */
let PF_OCR = null;
function pfLoadScript(src) { return new Promise((res, rej) => { if ([...document.scripts].some(s => s.src && s.src.endsWith(src))) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
function pfOcrWorker() {
  if (PF_OCR) return PF_OCR;
  PF_OCR = (async () => { const base = location.origin + '/ocr/'; await pfLoadScript(base + 'tesseract.min.js');
    return Tesseract.createWorker('ara', 1, { workerPath: base + 'worker.min.js', corePath: base, langPath: base, gzip: true, workerBlobURL: false, logger: () => { } }); })().catch(e => { PF_OCR = null; throw e; });
  return PF_OCR;
}
async function pfBlobCanvas(blob, max) {
  const u = URL.createObjectURL(blob); try { const im = await new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = u; });
    const k = Math.min(1, (max || 1700) / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); return c; } finally { URL.revokeObjectURL(u); }
}
/* نتيجة OCR تُنقّى: تُبقى الكلمات العربية/اللاتينية الحقيقية، وإن كانت قليلة (صورة بلا نص) تُهمل */
async function pfOcr(canvas) { try { const w = await pfOcrWorker(), r = await w.recognize(canvas), W = (r.data.words || []).filter(x => x.confidence >= 68 && /^[\p{L}]{2,}$/u.test((x.text || '').replace(/[.,:;،؛!?()«»"']/g, ''))).map(x => x.text.replace(/[.,:;،؛!?()«»"']/g, ''));
  return W.length >= 4 ? W.join(' ') : ''; } catch (e) { return ''; } }
const pfIsImg = f => /^image\//.test(f.type || '') || /\.(jpe?g|png|webp|gif|bmp|heic)$/i.test(f.name || '');
const pfIsOffice = f => /\.(docx|xlsx|xls|csv|pptx)$/i.test(f.name || '');
/* نص الملف للتصنيف: النص المضمّن، ثم OCR للصور وملفات PDF الممسوحة */
async function pfReadText(file) {
  let t = ''; try { t = await pfPeek(file); } catch (e) { }
  try {
    if (/\.pptx$/i.test(file.name)) { const z = XLSX.CFB.read(new Uint8Array(await file.arrayBuffer()), { type: 'array' }); t = z.FullPaths.map((p, i) => /slides\/slide\d+\.xml$/.test(p) ? new TextDecoder('utf-8').decode(z.FileIndex[i].content || new Uint8Array()).replace(/<[^>]+>/g, ' ') : '').join(' ').slice(0, 20000); }
    if (pfIsImg(file)) t = await pfOcr(await pfBlobCanvas(file, 1700));
    else if (/\.pdf$/i.test(file.name) && t.replace(/\s/g, '').length < 40) { await ensurePdfJs(); const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise, pg = await pdf.getPage(1), v0 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: 1700 / Math.max(v0.width, v0.height) }), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); await pg.render({ canvasContext: x, viewport: vp }).promise; t = (t + ' ' + await pfOcr(c)).trim(); }
  } catch (e) { }
  return String(t || '').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
}

/* ---------- ٢) معاينة Word/Excel/PowerPoint ---------- */
async function pfOfficeThumb(blob) {
  const out = [], n = (blob.name || '').toLowerCase(); if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) { } }
  const W = 420, H = 594, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), kind = /\.docx$/.test(n) ? 'w' : /\.pptx$/.test(n) ? 'p' : 'x', col = { w: '#2563eb', x: '#16a34a', p: '#ea580c' }[kind], FF = getComputedStyle(document.body).fontFamily || 'sans-serif';
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.fillStyle = col; x.fillRect(0, 0, W, 10); x.direction = 'rtl'; x.textAlign = 'right';
  const wrap = (s, y, fs, lh, color, maxY, bold) => { x.font = `${bold ? '700 ' : ''}${fs}px ${FF}`; x.fillStyle = color; const words = s.split(' '); let line = ''; for (const w of words) { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > W - 44 && line) { if (y > maxY) return y; x.fillText(line, W - 22, y); y += lh; line = w; } else line = t; } if (line && y <= maxY) { x.fillText(line, W - 22, y); y += lh; } return y; };
  let y = 44; y = wrap(String(blob.name || '').replace(/\.[^.]+$/, ''), y, 17, 24, '#0f172a', 90, 1); x.fillStyle = col; x.globalAlpha = .25; x.fillRect(22, y - 8, W - 44, 2); x.globalAlpha = 1; y += 14;
  let z = null; try { z = XLSX.CFB.read(new Uint8Array(await blob.arrayBuffer()), { type: 'array' }); } catch (e) { }
  const xml = p => { if (!z) return ''; const i = z.FullPaths.findIndex(q => q.endsWith(p)); return i < 0 ? '' : new TextDecoder('utf-8').decode(z.FileIndex[i].content || new Uint8Array()); };
  const dec = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").trim();
  if (kind === 'w' || kind === 'p') { const src = kind === 'w' ? xml('word/document.xml') : z ? z.FullPaths.filter(p => /slides\/slide\d+\.xml$/.test(p)).sort((a, b) => +a.match(/(\d+)\.xml$/)[1] - +b.match(/(\d+)\.xml$/)[1]).map(p => xml(p)).join('</a:p>') : '';
    const paras = src.split(/<\/w:p>|<\/a:p>/).map(dec).filter(Boolean); paras.forEach(p => { if (y < H - 24) y = wrap(p, y, 13, 20, '#334155', H - 24) + 6; }); }
  else { try { const wb = XLSX.read(new Uint8Array(await blob.arrayBuffer()), { type: 'array' }), rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false, defval: '' }).filter(r => r.some(v => String(v).trim())).slice(0, 22), nc = Math.min(6, Math.max(1, ...rows.map(r => r.length))), cw = (W - 44) / nc, rh = 21;
    x.font = `12px ${FF}`; rows.forEach((r, ri) => { if (y + rh > H - 16) return; if (!ri) { x.fillStyle = 'rgba(22,163,74,.14)'; x.fillRect(22, y - 15, W - 44, rh); } for (let ci = 0; ci < nc; ci++) { const xr = W - 22 - ci * cw; x.strokeStyle = '#cbd5e1'; x.strokeRect(xr - cw, y - 15, cw, rh); let s = String(r[ci] == null ? '' : r[ci]); x.font = `${ri ? '' : '700 '}12px ${FF}`; while (s && x.measureText(s).width > cw - 8) s = s.slice(0, -1); x.fillStyle = '#0f172a'; x.fillText(s, xr - 4, y); } y += rh; }); } catch (e) { } }
  out.push(c.toDataURL('image/jpeg', .8));
  /* الصور المضمّنة (صور الفعالية داخل ملف Word/PowerPoint) */
  if (z) { const med = z.FullPaths.map((p, i) => ({ p, e: z.FileIndex[i] })).filter(o => /\/media\/[^/]+\.(jpe?g|png)$/i.test(o.p) && o.e.content && o.e.content.length > 15000).slice(0, 2);
    for (const m of med) { try { const cv = await pfBlobCanvas(new Blob([m.e.content], { type: /png$/i.test(m.p) ? 'image/png' : 'image/jpeg' }), 300); out.push(cv.toDataURL('image/jpeg', .7)); } catch (e) { } } }
  return out;
}

/* ---------- ٣) التصنيف مع الثقة والتعلّم ---------- */
const PF_GENERIC = /^(img|image|whatsapp|photo|pxl|dsc|scan|screenshot|screen shot|cam|camscanner|doc|document|file|new|صورة|لقطة|مستند|ملف)[\s_\-]*[\d\s_\-().:]*$/i;
function pfNameUseful(name) { const b = String(name || '').replace(/\.[^.]+$/, '').trim(); return !(PF_GENERIC.test(b) || /^[\d\s_\-().:a-z]*$/i.test(b) && !/[a-z]{4,}/i.test(b.replace(/whatsapp|image|img|photo/gi, ''))); }
function pfClassify2(name, body, only) {
  const P = PO(), useName = pfNameUseful(name), TN = useName ? pfToks(name) : new Set(), TB = body ? pfToks(body.slice(0, 5000)) : new Set(), C = {};
  const put = (dom, prog, s) => { const k = dom + '|' + prog; if (!C[k] || C[k].s < s) C[k] = { dom, prog, s }; };
  P.doms.filter(d => !only || d.id === only).forEach(d => {
    const dk = d.t + ' ' + (PF_DKW[d.id] || ''), ds = pfScore(TN, dk) * 1.2 + pfScore(TB, dk) * .3; put(d.id, -1, ds);
    d.pr.forEach((p, pi) => { if (!(p.t || '').trim()) return; const ext = Object.entries(PF_SYN).filter(([k]) => normName(p.t).includes(k)).map(([, v]) => v).join(' '), key = p.t + ' ' + ext;
      put(d.id, pi, pfScore(TN, key) * 3 + pfScore(TB, key) * .7 + ds); }); });
  /* تعلّم: تشابه نص الملف مع ملفات صحّحتَ مكانها سابقاً */
  (P.learn || []).forEach(L => { const d = P.doms.find(x => x.id === L.dom); if (!d || only && d.id !== only) return; const pi = L.pt ? d.pr.findIndex(p => normName(p.t || '') === normName(L.pt)) : -1, T = pfToks(L.k); let s = 0; [...TN, ...TB].forEach(w => { if (w.length > 2 && T.has(w)) s += 1; }); if (s >= 2) { const k = d.id + '|' + pi; put(d.id, pi, (C[k] ? C[k].s : 0) + s * 1.5); } });
  const L = Object.values(C).sort((a, b) => b.s - a.s), b0 = L[0] || { dom: only || 'gen', prog: -1, s: 0 }, b1 = L.find(x => x !== b0 && !(x.dom === b0.dom && x.prog === b0.prog)) || { s: 0 };
  if (b0.s < (only ? 1 : 2)) return { dom: only || 'gen', prog: -1, s: 0, conf: 0, why: (body || '').trim().length > 20 ? 'قرأتُ نصه ولم يطابق أي برنامج — اختر مكانه (وسأتعلّم منه)' : useName ? 'لم أجد ما يدل على مكانه — اختر برنامجه' : 'صورة بلا نص واسمها عام — اختر برنامجها' };
  const conf = b0.prog >= 0 && b0.s >= 6 && b0.s >= b1.s * (b1.dom && b1.dom !== b0.dom ? 1.5 : 1.35) ? 2 : b0.s >= 3.5 && b0.s >= b1.s * 1.15 ? 1 : 0;
  const nm = o => { const d = P.doms.find(x => x.id === o.dom); return d ? (o.prog >= 0 && d.pr[o.prog] ? d.pr[o.prog].t : d.t) : ''; };
  return { dom: b0.dom, prog: b0.prog, s: b0.s, conf, alt: b1.s ? { dom: b1.dom, prog: b1.prog } : null, why: conf < 2 && b1.s ? `متردد بين «${nm(b0)}» و«${nm(b1)}» — اختر الأدق` : conf < 2 ? 'الدلائل قليلة — تأكد من الموضع' : '' };
}
function pfLearn(f) { const P = PO(); if (!f || f.dom === 'gen') return; const d = P.doms.find(x => x.id === f.dom); if (!d) return; const k = ((pfNameUseful(f.name) ? f.name + ' ' : '') + (f.txt || '')).slice(0, 400).trim(); if (k.length < 6) return;
  P.learn = (P.learn || []).filter(L => L.fid !== f.id); P.learn.push({ fid: f.id, k, dom: d.id, pt: f.prog >= 0 && d.pr[f.prog] ? d.pr[f.prog].t : '' }); if (P.learn.length > 300) P.learn.splice(0, P.learn.length - 300); }

/* ---------- ٤) شاشة مراجعة التوزيع ---------- */
let PF_REV = null;
function pfPlaceLbl(f) { const d = PO().doms.find(x => x.id === f.dom); return d ? d.ic + ' ' + d.t + (f.prog >= 0 && d.pr[f.prog] ? ' ← ' + d.pr[f.prog].t : ' — عام') : '📁 لم يُحدد مكانه'; }
function pfRevOpen(ids) {
  const P = PO(); PF_REV = (ids || P.files.filter(f => f.auto).map(f => f.id)).filter(id => P.files.some(f => f.id === id)); if (!PF_REV.length) return toast('لا توجد ملفات تحتاج مراجعة ✓');
  let ov = document.getElementById('pfRev'); if (!ov) { ov = document.createElement('div'); ov.id = 'pfRev'; document.body.appendChild(ov); } ov.hidden = false; pfRevDraw();
}
function pfRevDraw() {
  const ov = document.getElementById('pfRev'); if (!ov || ov.hidden || !PF_REV) return; const P = PO(), L = PF_REV.map(id => P.files.find(f => f.id === id)).filter(Boolean).sort((a, b) => (a.conf ?? 0) - (b.conf ?? 0) || (a.dom === 'gen' ? -1 : 1)), TH = P.thumbs || {};
  const opts = f => `<option value="gen"${f.dom === 'gen' ? ' selected' : ''}>📁 بلا مجال (لا يظهر في الملف)</option>${P.doms.map(d => `<optgroup label="${esc(d.ic + ' ' + d.t)}"><option value="${d.id}|-1"${f.dom === d.id && f.prog < 0 ? ' selected' : ''}>${esc(d.t)} — شواهد عامة</option>${d.pr.map((p, pi) => p.t ? `<option value="${d.id}|${pi}"${f.dom === d.id && f.prog === pi ? ' selected' : ''}>${esc(p.t)}</option>` : '').join('')}</optgroup>`).join('')}`;
  const nLo = L.filter(f => f.auto && (f.conf ?? 0) < 2).length, nOk = L.filter(f => !f.auto).length;
  ov.innerHTML = `<div class="pfr-box"><div class="pfr-hd"><div><b>🔎 مراجعة توزيع الشواهد</b><small>${L.length} ملفاً · ${nOk ? `✓ ${nOk} معتمد · ` : ''}${nLo ? `⚠️ ${nLo} يحتاج نظرتك` : 'كل المواضع واثقة'}</small></div><button type="button" class="pfr-x" data-r="x" title="إغلاق">✕</button></div>
    <div class="pfr-l">${L.map(f => { const t = (TH[f.id] || [])[0], c = f.auto ? (f.conf ?? 0) : 3; return `<div class="pfr-r c${c}" data-id="${f.id}"><div class="pfr-th"${t ? ` style="background-image:url(${t})"` : ''}>${t ? '' : PF_IC(f.type || f.name)}</div>
      <div class="pfr-m"><input class="in sm" data-r="nm" data-id="${f.id}" value="${esc(String(f.name).replace(/\.[^.]+$/, ''))}" title="اسم الشاهد (يمكنك تعديله)"><select class="in sm" data-r="mv" data-id="${f.id}">${opts(f)}</select>
        <small>${c === 3 ? '✓ معتمد' : c === 2 ? '✅ واثق من الموضع' : c === 1 ? '🟡 ' + esc(f.why || 'موضع مرجّح — تأكد منه') : '⚠️ ' + esc(f.why || 'لم أتأكد — اختر الموضع')}${f.txt ? ` · 📝 قرأتُ: «${esc(f.txt.slice(0, 70))}${f.txt.length > 70 ? '…' : ''}»` : ''}</small></div>
      <div class="pfr-bt">${f.auto ? `<button type="button" class="btn sm${c >= 1 ? ' pri' : ''}" data-r="ok" data-id="${f.id}" title="اعتماد">✓</button>` : '<span class="pfr-ok">✓</span>'}<button type="button" class="btn sm ghost" data-r="del" data-id="${f.id}" title="حذف (يُسترجع من السلة)">🗑</button></div></div>`; }).join('')}</div>
    <div class="pfr-ft"><button type="button" class="btn pri" data-r="all">✓ اعتماد الكل${nLo ? ` (${nLo} بحاجة لنظرتك)` : ''}</button><button type="button" class="btn ghost" data-r="x">لاحقاً</button></div></div>`;
}
function pfRevSet(f, v) { const P = PO(), [dm, pr] = v.split('|'); f.dom = dm; f.prog = pr == null ? -1 : +pr; f.auto = 0; f.conf = 3; const d = P.doms.find(x => x.id === dm); if (d && !d.pub) d.pub = pid(); pfLearn(f); save(); }
document.addEventListener('change', e => { const el = e.target.closest && e.target.closest('#pfRev [data-r]'); if (!el) return; const f = PO().files.find(x => x.id === el.dataset.id); if (!f) return;
  if (el.dataset.r === 'mv') { pfRevSet(f, el.value); pfRevDraw(); render(); pfPublish(); }
  if (el.dataset.r === 'nm') { const ext = (String(f.name).match(/\.[^.]+$/) || [''])[0], v = el.value.trim(); if (v) { f.name = v + ext; save(); render(); pfPublish(); } } });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#pfRev [data-r]'); if (!b || b.tagName === 'SELECT' || b.tagName === 'INPUT') return; const P = PO(), r = b.dataset.r;
  if (r === 'x') { document.getElementById('pfRev').hidden = true; render(); }
  if (r === 'del') { const id = b.dataset.id; PF_REV = PF_REV.filter(x => x !== id); pfTrash([id]); if (!PF_REV.length) document.getElementById('pfRev').hidden = true; else pfRevDraw(); return; }
  if (r === 'ok') { const f = P.files.find(x => x.id === b.dataset.id); if (f) { f.auto = 0; f.conf = 3; pfLearn(f); save(); pfRevDraw(); } }
  if (r === 'all') { const lo = PF_REV.map(id => P.files.find(f => f.id === id)).filter(f => f && f.auto && f.dom === 'gen'); PF_REV.forEach(id => { const f = P.files.find(x => x.id === id); if (f && f.auto && f.dom !== 'gen') { f.auto = 0; f.conf = 3; pfLearn(f); } }); save(); render();
    if (lo.length) { pfRevDraw(); toast(`اعتُمدت المواضع — بقي ${lo.length} بلا مجال: اختر مكانها أو اتركها خارج الملف`, true); } else { document.getElementById('pfRev').hidden = true; toast('✓ اعتُمد توزيع الشواهد'); } } });
