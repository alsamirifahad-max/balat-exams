// فحص آلي شامل سريع — يُشغَّل محلياً:  node tests/smoke.mjs   (وللاستمارة بالتفصيل: node tests/plan.mjs)   (يتطلب: npm i -D playwright && npx playwright install chromium)
// يفتح المنصة (الملفين) والاستمارة بخادم ثابت محلي، ويتحقق من: عدم وجود أخطاء برمجية، بناء كل النماذج دون فراغ أو نص معطوب،
// تعبئة أسابيع الخطة آلياً كاملة، وتوليد التقرير الفصلي والسنوي. لا يعتمد على أي بيانات خاصة.
import { chromium } from 'playwright';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'site');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.startsWith('/api/')) { r.writeHead(503); return r.end('{}'); } if (u.endsWith('/')) u += 'index.html'; const f = path.join(ROOT, u); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MT[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const BASE = 'http://localhost:' + srv.address().port;
const fails = []; const ok = m => console.log('✓', m); const bad = m => { fails.push(m); console.log('✗', m); };
const b = await chromium.launch();
async function page() { const c = await b.newContext({ viewport: { width: 1280, height: 900 } }); await c.route(/fonts\.g|cdnjs|jsdelivr|unpkg/, r => r.abort()); const p = await c.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); await p.addInitScript(() => { localStorage.setItem('balat-exams-v1-role', 'admin'); localStorage.setItem('balat-exams-v1-tour', '1'); }); return p; }
for (const prof of ['main', 'adult']) {
  const p = await page(); await p.goto(`${BASE}/?p=${prof}`); await p.waitForTimeout(2000);
  const r = await p.evaluate(() => { const out = []; let n = 0; const root = document.getElementById('printRoot'); if (root) root.style.display = 'block';
    for (const f of FORMS) { let pages; try { pages = buildForm(f, {}); } catch (e) { out.push(f.id + ' استثناء: ' + e.message); continue; } n++; const h = (pages || []).join(''); if (/undefined|NaN|\[object/.test(h)) out.push(f.id + ' نص معطوب'); }
    return { n, out }; });
  r.out.length ? r.out.forEach(x => bad(`${prof}: ${x}`)) : ok(`${prof}: ${r.n} نموذجاً بُني بلا أخطاء`);
  p.errs.length ? bad(`${prof}: أخطاء الصفحة ${p.errs.join(' | ')}`) : ok(`${prof}: لا أخطاء برمجية`);
}
{ const p = await page(); await p.goto(`${BASE}/plan/`); await p.waitForTimeout(2000);
  await p.evaluate(() => { const m = document.getElementById('moreOpts'); if (m) m.open = true; });
  for (const w of [1, 2, 3, 4]) { await p.click(`#strip .wk[data-w="${w}"]`); await p.click('#bSmart'); await p.waitForTimeout(150); }
  const q = await p.evaluate(() => { const R = window.IPF_QA.rows(); return { n: R.length, miss: R.filter(r => r.el.trim() && (!r.proc.trim() || !r.sup.trim())).length }; });
  q.n && !q.miss ? ok(`الاستمارة: التعبئة الآلية كاملة (${q.n} صفاً)`) : bad(`الاستمارة: صفوف ناقصة ${q.miss}/${q.n}`);
  if (!(await p.isVisible('#bRep'))) await p.click('#bMoreTools'); await p.click('#bRep'); await p.waitForTimeout(400);
  for (const t of [1, 0]) { await p.click(`#repTabs [data-rt="${t}"]`); await p.waitForTimeout(300); const s = await p.$$eval('#repWrap .sheet', x => x.length); s ? ok(`التقرير ${t ? 'الفصلي' : 'السنوي'}: ${s} صفحة`) : bad(`التقرير ${t} فارغ`); }
  p.errs.length ? bad('الاستمارة: ' + p.errs.join(' | ')) : ok('الاستمارة: لا أخطاء برمجية'); }
await b.close(); srv.close();
console.log(fails.length ? `\n${fails.length} مشكلة` : '\nكل الفحوص ناجحة ✓'); process.exit(fails.length ? 1 : 0);
