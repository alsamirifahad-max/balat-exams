/* عامل الخدمة: يعمل الموقع بدون إنترنت — الصفحة من الشبكة أولاً (وإن تأخرت الشبكة تُعرض المحفوظة فوراً) */
const V = '__BUILD__', CACHE = 'balat-' + V, META = '__meta__';
const ASSETS = __ASSETS__; /* [المسار، بصمة المحتوى] — ما لم تتغير بصمته يُنسخ من النسخة السابقة بلا تحميل */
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
