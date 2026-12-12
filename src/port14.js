/* ===================== ✍️ المدقّق اللغوي الآلي للأعداد والمعدودات =====================
   يضبط كل «رقم + معدود» في الواجهة والمعاينة وPDF وبوربوينت والرسائل وفق قواعد العربية:
   ١ مفرد · ٢ مثنى · ٣–١٠ جمع · ١١–٩٩ مفرد منصوب · المئات والألوف مفرد مجرور · صفر بالجمع */
const PF_GRAM = [['شاهد', 'شاهدان', 'شواهد', 'شاهداً'], ['برنامج', 'برنامجان', 'برامج', 'برنامجاً'], ['تنفيذ', 'تنفيذان', 'تنفيذات', 'تنفيذاً'], ['مؤشر', 'مؤشران', 'مؤشرات', 'مؤشراً'], ['مستفيد', 'مستفيدان', 'مستفيدين', 'مستفيداً'], ['طالب', 'طالبان', 'طلاب', 'طالباً'], ['معلم', 'معلمان', 'معلمين', 'معلماً'], ['إداري', 'إداريان', 'إداريين', 'إدارياً'], ['فصل', 'فصلان', 'فصول', 'فصلاً'], ['مجال', 'مجالان', 'مجالات', 'مجالاً'], ['ملف', 'ملفان', 'ملفات', 'ملفاً'], ['صورة', 'صورتان', 'صور', 'صورة'], ['مهمة', 'مهمتان', 'مهام', 'مهمة'], ['سؤال', 'سؤالان', 'أسئلة', 'سؤالاً'], ['نسخة', 'نسختان', 'نسخ', 'نسخة']];
const PF_GW = (() => { const M = {}; PF_GRAM.forEach(F => F.forEach(w => { if (!M[w]) M[w] = F; })); return M; })();
const pfGForm = (n, F) => { n = Math.abs(n); const r = n % 100; return n === 0 ? F[2] : n === 1 ? F[0] : n === 2 ? F[1] : r >= 3 && r <= 10 ? F[2] : r >= 11 ? F[3] : F[0]; };
const PF_GRX = new RegExp('(^|[^\\d.,٫\\-/])(\\d{1,3}(?:,\\d{3})*|\\d+)(\\s+)(' + Object.keys(PF_GW).sort((a, b) => b.length - a.length).join('|') + ')(?=$|[\\s.,،؛:)»<!؟?—–-])', 'g');
function pfGram(s) { return String(s).replace(PF_GRX, (m, a, n, sp, w) => { const F = PF_GW[w], v = +n.replace(/,/g, ''); return isFinite(v) ? a + n + sp + pfGForm(v, F) : m; }); }
/* pfW نفسها تتبع القاعدة الكاملة (المئات والصفر) */
pfW = function (n, k) { const F = PF_NW[k] || PF_GW[k] || [k, k, k, k]; return pfGForm(+n || 0, F); };
/* تطبيق تلقائي على كل نص يُعرض في الصفحة (الواجهة، المعاينة، صفحات PDF قبل التقاطها، الرسائل) */
const PF_GRX2 = new RegExp('^(\\s+)(' + Object.keys(PF_GW).sort((a, b) => b.length - a.length).join('|') + ')(?=$|[\\s.,،؛:)»<!؟?—–-])');
(() => { const fixNode = t => { let v = t.nodeValue; if (!v) return; let g = /\d/.test(v) ? pfGram(v) : v;
    /* الرقم في عنصر مستقل (<b>12</b> شاهداً) */
    const ps = t.previousSibling, m = PF_GRX2.exec(g); if (m && ps && ps.nodeType === 1 && /^\s*[\d,]+\s*$/.test(ps.textContent || '')) { const n = +(ps.textContent || '').replace(/[,\s]/g, ''); if (isFinite(n)) g = m[1] + pfGForm(n, PF_GW[m[2]]) + g.slice(m[0].length); }
    if (g !== v) t.nodeValue = g; };
  const walk = root => { if (!root) return; if (root.nodeType === 3) return fixNode(root); if (root.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(root.nodeName) || root.isContentEditable) return; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName) || (n.parentNode && n.parentNode.isContentEditable) ? 2 : 1 }); let n; while ((n = w.nextNode())) fixNode(n); };
  const mo = new MutationObserver(L => { L.forEach(m => { if (m.type === 'characterData') fixNode(m.target); else m.addedNodes.forEach(walk); }); });
  const go = () => { walk(document.body); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go); })();
