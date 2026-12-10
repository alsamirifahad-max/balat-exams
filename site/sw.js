/* عامل الخدمة: يعمل الموقع بدون إنترنت — الصفحة من الشبكة أولاً ثم من النسخة المحفوظة */
const V = '1796885969', CACHE = 'balat-' + V;
const ASSETS = ["./", "plan/", "plan/sync.js", "cal-1448-t2.jpg", "cal-1448.webp", "docx.umd.js", "html2canvas.min.js", "icon-180.png", "icon-192.png", "icon-512.png", "jspdf.umd.min.js", "manifest.webmanifest", "pdf.min.js", "pdf.worker.min.js", "pptxgen.bundle.js", "qrcode.js", "xlsx.full.min.js", "fonts/almarai-arabic-400-normal.woff2", "fonts/almarai-arabic-700-normal.woff2", "fonts/almarai-arabic-800-normal.woff2", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/cairo-arabic-400-normal.woff2", "fonts/cairo-arabic-500-normal.woff2", "fonts/cairo-arabic-700-normal.woff2", "fonts/cairo-arabic-800-normal.woff2", "fonts/cairo-latin-400-normal.woff2", "fonts/cairo-latin-500-normal.woff2", "fonts/cairo-latin-700-normal.woff2", "fonts/cairo-latin-800-normal.woff2", "fonts/el-messiri-arabic-400-normal.woff2", "fonts/el-messiri-arabic-700-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2", "fonts/tajawal-arabic-400-normal.woff2", "fonts/tajawal-arabic-700-normal.woff2", "fonts/tajawal-arabic-800-normal.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('balat-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || u.pathname.startsWith('/.netlify/') || u.pathname.endsWith('version.txt')) return;
  const isPage = r.mode === 'navigate' || u.pathname === '/' || u.pathname.endsWith('.html');
  /* كل صفحة تُحفظ باسمها: المنصة «./» والاستمارة «plan/» — فلا تطغى إحداهما على الأخرى دون اتصال */
  const pk = /^\/plan(\/|\/index\.html)?$/.test(u.pathname) ? 'plan/' : './';
  if (isPage) { e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(pk, cp)); } return res; }).catch(() => caches.match(pk).then(m => m || (pk === './' ? caches.match('index.html') : null) || Response.error()))); return; }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })));
});
