/* عامل الخدمة: يعمل الموقع بدون إنترنت — الصفحة من الشبكة أولاً (وإن تأخرت الشبكة تُعرض المحفوظة فوراً) */
const V = '1797543435', CACHE = 'balat-' + V, META = '__meta__';
const ASSETS = [["./", ""], ["plan/", ""], ["plan/sync.js", "9560193772ae"], ["cal-1448-t2.jpg", "357f01c0877e"], ["cal-1448.webp", "604a84bc3616"], ["docx.umd.js", "374f72b8f7e1"], ["html2canvas.min.js", "b987dc0cc6cf"], ["icon-180.png", "ad284013eb86"], ["icon-192.png", "39d4f9f5a1ad"], ["icon-512.png", "607e83ad4c48"], ["jspdf.umd.min.js", "e53ce4fac9ff"], ["manifest.webmanifest", "42fc5b603d31"], ["pdf.min.js", "a4641a2626f3"], ["pdf.worker.min.js", "49162d546a1a"], ["pptxgen.bundle.js", "201dd4e5ab1c"], ["qrcode.js", "4c79be167960"], ["tw_plan.xlsx", "1c667004777c"], ["tw_tmz.pdf", "e409007ff9cf"], ["tw_tmz.xlsx", "7acedc4dbbf6"], ["xlsx.full.min.js", "7f749f81a45a"], ["fonts/almarai-arabic-400-normal.woff2", "1649000ecb76"], ["fonts/almarai-arabic-700-normal.woff2", "38a4b645fee6"], ["fonts/almarai-arabic-800-normal.woff2", "1bb1cfab86e9"], ["fonts/amiri-arabic-400-normal.woff2", "2dfffa914688"], ["fonts/amiri-arabic-700-normal.woff2", "d4fcd1fe15ba"], ["fonts/cairo-arabic-400-normal.woff2", "8991ba35b2fb"], ["fonts/cairo-arabic-500-normal.woff2", "31d7d7335b2c"], ["fonts/cairo-arabic-700-normal.woff2", "81a8a8ee10ad"], ["fonts/cairo-arabic-800-normal.woff2", "dbb5b4d2dea8"], ["fonts/cairo-latin-400-normal.woff2", "1f77ec4258fe"], ["fonts/cairo-latin-500-normal.woff2", "5562c60d297f"], ["fonts/cairo-latin-700-normal.woff2", "c93f95f05c22"], ["fonts/cairo-latin-800-normal.woff2", "7fa7109174b5"], ["fonts/el-messiri-arabic-400-normal.woff2", "023025fa4484"], ["fonts/el-messiri-arabic-700-normal.woff2", "3bdef98d9573"], ["fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", "a9cefdcae546"], ["fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2", "27765dbaf24f"], ["fonts/tajawal-arabic-400-normal.woff2", "86dcc0150b2d"], ["fonts/tajawal-arabic-700-normal.woff2", "18fca0c18f6e"], ["fonts/tajawal-arabic-800-normal.woff2", "2e9470a65377"]]; /* [المسار، بصمة المحتوى] — ما لم تتغير بصمته يُنسخ من النسخة السابقة بلا تحميل */
const PAGE_WAIT = 3500;
self.addEventListener('install', e => { e.waitUntil((async () => {
  const c = await caches.open(CACHE), keys = (await caches.keys()).filter(k => k.startsWith('balat-') && k !== CACHE);
  let om = {}, oc = null; for (const k of keys.reverse()) { const x = await caches.open(k), m = await x.match(META); if (m) { try { om = await m.json(); oc = x; break; } catch (er) { } } }
  const meta = {};
  await Promise.all(ASSETS.map(async ([u, h]) => { meta[u] = h;
    if (h && oc && om[u] === h) { const r = await oc.match(u); if (r) return c.put(u, r); }
    else if (h && !oc && keys.length && /\.(woff2|png|jpe?g|webp)$|\.min\.js$|umd\.js$|bundle\.js$/.test(u)) { const r = await caches.match(u); if (r) return c.put(u, r); }
    try { const r = await fetch(new Request(u, { cache: 'reload' })); if (r.ok) await c.put(u, r); } catch (er) { } }));
  await c.put(META, new Response(JSON.stringify(meta), { headers: { 'content-type': 'application/json' } }));
  await self.skipWaiting(); })()); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('balat-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || u.pathname.startsWith('/.netlify/') || u.pathname.endsWith('version.txt')) return;
  const isPage = r.mode === 'navigate' || u.pathname === '/' || u.pathname.endsWith('.html');
  /* كل صفحة تُحفظ باسمها: المنصة «./» والاستمارة «plan/» — فلا تطغى إحداهما على الأخرى دون اتصال */
  const pk = /^\/plan(\/|\/index\.html)?$/.test(u.pathname) ? 'plan/' : './';
  if (isPage) {
    const net = fetch(r).then(res => { if (res.ok) { const cp = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(pk, cp))); } return res; });
    const cached = () => caches.match(pk).then(m => m || (pk === './' ? caches.match('index.html') : null));
    e.respondWith(new Promise(res => { let done = false; const fin = x => { if (!done && x) { done = true; res(x); } };
      const t = setTimeout(() => cached().then(fin), PAGE_WAIT);
      net.then(x => { clearTimeout(t); fin(x); }).catch(() => { clearTimeout(t); cached().then(m => { if (m) fin(m); else if (!done) { done = true; res(Response.error()); } }); }); }));
    return; }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })));
});
