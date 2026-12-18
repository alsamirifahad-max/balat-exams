/* مزامنة استمارة خطة التحسين مع منصة الإدارة المدرسية المتكاملة
   تقدّم للاستمارة مخزناً سحابياً (doc / collection) مبنياً على /api/sync وبنفس رمز المزامنة في المنصة،
   فتعمل منطق الاستمارة الأصلي (الترحيل والدمج حسب الوقت) دون تغيير.
   - قسمان: ipf (الإعدادات والأسابيع والتقويم الخاص) و ipflib (المكتبة)
   - الكتابة تُجمع وتُرسل بعد ثانية ونصف، ومع التعارض تُدمج على مستوى كل وثيقة ثم يُعاد الإرسال
   - عند العودة إلى الصفحة تُفحص نسخة الحساب، وتُحدَّث الصفحة إن تغيّرت من جهاز آخر */
(function () {
  'use strict';
  var API = '/api/sync', CODE_KEY = 'balat-exams-v1-code', META_KEY = 'ipf2.syncMeta';
  var code = ''; try { code = localStorage.getItem(CODE_KEY) || ''; } catch (e) { }
  var secOf = function (p) { return p.indexOf('library/') === 0 ? 'ipflib' : 'ipf'; };
  var SEC = { ipf: { at: '', docs: {}, pend: {}, t: null, busy: false }, ipflib: { at: '', docs: {}, pend: {}, t: null, busy: false } };
  var clone = function (o) { return o == null ? o : JSON.parse(JSON.stringify(o)); };
  var dev = /Mobi|iPhone|Android/i.test(navigator.userAgent) ? 'جوال' : 'كمبيوتر';
  var lastInput = 0; ['input', 'keydown', 'pointerdown'].forEach(function (ev) { document.addEventListener(ev, function () { lastInput = Date.now(); }, true); });

  function saveMeta() { try { localStorage.setItem(META_KEY, JSON.stringify({ ipf: SEC.ipf.at, ipflib: SEC.ipflib.at })); } catch (e) { } }
  function headers(extra) { var h = { 'x-code': code, 'x-by': encodeURIComponent('plan|' + dev) }; for (var k in extra || {}) h[k] = extra[k]; return h; }
  async function gz(str) {
    if (typeof CompressionStream === 'undefined') return { body: new TextEncoder().encode(str), enc: 'json' };
    var cs = new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'));
    return { body: new Uint8Array(await new Response(cs).arrayBuffer()), enc: 'gzip' };
  }
  async function ungz(buf, enc) {
    if (enc !== 'gzip') return new TextDecoder().decode(buf);
    var ds = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
    return await new Response(ds).text();
  }
  async function call(method, q, opt) {
    opt = opt || {};
    var r = await fetch(API + q, { method: method, cache: 'no-store', headers: headers(opt.headers), body: opt.body });
    if (r.status === 401) { code = ''; status('auth'); throw Object.assign(new Error('auth'), { code: 'not_granted' }); }
    return r;
  }
  async function pull(sec) {
    var r = await call('GET', '?sec=' + sec);
    if ((r.headers.get('content-type') || '').indexOf('json') >= 0) { var j = await r.json(); if (j.none) return { at: '', docs: {} }; throw Object.assign(new Error(j.error || 'err'), { code: 'unavailable' }); }
    var txt = await ungz(new Uint8Array(await r.arrayBuffer()), r.headers.get('x-enc') || 'gzip');
    var d = JSON.parse(txt); return { at: r.headers.get('x-at') || '', docs: (d && d.docs) || {} };
  }
  function schedule(sec, ms) { var S = SEC[sec]; clearTimeout(S.t); S.t = setTimeout(function () { push(sec); }, ms == null ? 1500 : ms); status('saving'); }
  async function push(sec) {
    var S = SEC[sec]; if (S.busy) { schedule(sec, 800); return; }
    var keys = Object.keys(S.pend); if (!keys.length) { if (!pendingAny()) status(''); return; }
    S.busy = true; var sent = S.pend; S.pend = {};
    try {
      for (var tries = 0; tries < 4; tries++) {
        var docs = clone(S.docs); for (var p in sent) { if (sent[p] === null) delete docs[p]; else docs[p] = sent[p]; }
        var pk = await gz(JSON.stringify({ v: 1, docs: docs }));
        var r = await call('PUT', '?sec=' + sec, { body: pk.body, headers: { 'x-base': S.at || '', 'x-enc': pk.enc } });
        if (r.status === 409) { var rem = await pull(sec); S.at = rem.at; S.docs = rem.docs; continue; }
        if (r.status === 413) { status('size'); break; }
        if (!r.ok) throw new Error('http ' + r.status);
        var m = await r.json(); S.at = m.at; S.docs = docs; saveMeta(); break;
      }
      if (ST !== 'size') status(Object.keys(S.pend).length ? 'saving' : '');
    } catch (e) {
      for (var q in sent) if (!(q in S.pend)) S.pend[q] = sent[q];
      status('offline'); setTimeout(function () { schedule(sec, 0); }, 8000);
    } finally { S.busy = false; if (Object.keys(S.pend).length) schedule(sec); }
  }
  function pendingAny() { return Object.keys(SEC.ipf.pend).length || Object.keys(SEC.ipflib.pend).length || SEC.ipf.busy || SEC.ipflib.busy; }

  var DB = {
    doc: function (path) {
      var sec = secOf(path);
      return {
        get: async function () { var S = SEC[sec], has = Object.prototype.hasOwnProperty.call(S.docs, path); return { exists: has, id: path.split('/').pop(), data: function () { return clone(S.docs[path]); } }; },
        set: async function (obj) { var S = SEC[sec]; var v = clone(obj); S.docs[path] = v; S.pend[path] = v; schedule(sec); },
        delete: async function () { var S = SEC[sec]; delete S.docs[path]; S.pend[path] = null; schedule(sec); }
      };
    },
    collection: function (name) {
      var sec = secOf(name + '/');
      return {
        get: async function () {
          var S = SEC[sec], pre = name + '/', ds = Object.keys(S.docs).filter(function (p) { return p.indexOf(pre) === 0 && p.slice(pre.length).indexOf('/') < 0; })
            .map(function (p) { return { id: p.slice(pre.length), exists: true, data: function () { return clone(S.docs[p]); } }; });
          return { empty: !ds.length, size: ds.length, docs: ds };
        }
      };
    }
  };

  var ready = null;
  function init() {
    if (!code) return Promise.resolve(null);
    if (!ready) ready = Promise.all([pull('ipf'), pull('ipflib')]).then(function (r) {
      SEC.ipf.at = r[0].at; SEC.ipf.docs = r[0].docs; SEC.ipflib.at = r[1].at; SEC.ipflib.docs = r[1].docs; saveMeta(); status(''); return DB;
    }).catch(function (e) { ready = null; status('offline'); return null; });
    return ready;
  }

  /* شارة الحالة بجانب «محفوظ في حسابك» */
  var ST = '';
  function status(s) {
    if (s !== undefined) ST = s || '';
    var el = document.getElementById('sync'); if (!el) return;
    var link = document.getElementById('ipfSyncLink');
    if (!code) {
      if (!link) { link = document.createElement('a'); link.id = 'ipfSyncLink'; link.href = '/?go=backup'; link.className = 'pill'; link.style.cssText = 'margin-inline-start:6px;background:#fde68a;color:#3b2500;text-decoration:none;font-weight:700'; el.insertAdjacentElement('afterend', link); }
      link.textContent = ST === 'auth' ? '🔑 رمز المزامنة تغيّر — أعد إدخاله في المنصة' : '🔗 فعّل المزامنة بين أجهزتك';
      return;
    }
    if (link) link.remove();
    var tip = ST === 'saving' ? ' · ⏳ جارٍ الحفظ…' : ST === 'offline' ? ' · ⚠️ بلا اتصال — يُرسل تلقائياً عند عودته' : ST === 'size' ? ' · ⚠️ المكتبة كبيرة جداً للمزامنة' : ' · ✓ متزامن مع أجهزتك';
    var base = el.textContent.split(' · ')[0]; el.textContent = base + tip;
  }

  /* تحديث الصفحة إذا تغيّرت البيانات من جهاز آخر (عند العودة إليها ودون مقاطعة الكتابة) */
  async function checkRemote() {
    if (!code || !ready || pendingAny() || document.visibilityState !== 'visible' || Date.now() - lastInput < 20000) return;
    try {
      var r = await call('GET', '?meta&secs=ipf,ipflib'); if (!r.ok) return; var m = await r.json();
      var ch = ['ipf', 'ipflib'].some(function (s) { return m[s] && m[s].at && m[s].at !== SEC[s].at; });
      if (ch && !pendingAny()) { try { sessionStorage.setItem('ipf2.reloaded', '1'); } catch (e) { } location.reload(); }
    } catch (e) { }
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') checkRemote();
    else ['ipf', 'ipflib'].forEach(function (s) { if (Object.keys(SEC[s].pend).length) { clearTimeout(SEC[s].t); push(s); } });
  });
  setInterval(checkRemote, 60000);
  window.addEventListener('beforeunload', function (e) { if (pendingAny()) { ['ipf', 'ipflib'].forEach(function (s) { clearTimeout(SEC[s].t); push(s); }); } });
  /* شريط استيراد ملف النقل من الاستمارة السابقة (claude.ai) — يظهر حتى تمتلئ المكتبة */
  function libEmpty() { try { var l = JSON.parse(localStorage.getItem('ipf2.lib') || '[]'); return !l.length; } catch (e) { return true; } }
  function importBar() {
    var force = /[?&]import=1/.test(location.search), x = false; try { x = localStorage.getItem('ipf2.importX') === '1'; } catch (e) { } var want = force || (libEmpty() && !x), bar = document.getElementById('ipfImport');
    if (!want) { if (bar) bar.remove(); return; }
    if (bar) return;
    bar = document.createElement('div'); bar.id = 'ipfImport';
    bar.style.cssText = 'position:relative;z-index:40;display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 12px;background:linear-gradient(90deg,#0b3a46,#0e7490);color:#fff;font-weight:700;font-size:13px';
    bar.innerHTML = '<span style="flex:1;min-width:200px">📥 لديك ملف نقل من الاستمارة السابقة؟</span>' +
      '<label style="border:0;border-radius:999px;padding:8px 16px;font-weight:800;color:#3b2500;background:linear-gradient(150deg,#fde68a,#f59e0b);cursor:pointer">📂 استيراد ملف النقل<input type="file" accept=".json,application/json" style="position:absolute;width:1px;height:1px;opacity:0"></label>' +
      '<a href="https://claude.ai/artifact/H8FKK26HdmhFQrjryuByR7" target="_blank" rel="noopener" style="color:#fff;text-decoration:underline">لم تنزّله بعد؟ افتح الاستمارة السابقة ↗</a>' +
      '<button type="button" data-x="1" aria-label="إخفاء" style="border:0;background:transparent;color:#fff;font-size:18px;cursor:pointer">✕</button>';
    bar.querySelector('input[type=file]').onchange = function (e) { var file = e.target.files && e.target.files[0], f = document.getElementById('restoreFile'); if (!file || !f) return; try { var dt = new DataTransfer(); dt.items.add(file); f.files = dt.files; f.dispatchEvent(new Event('change', { bubbles: true })); } catch (x) { alert('افتح ⚙️ بيانات المدرسة ← استعادة نسخة واختر الملف'); } e.target.value = ''; };
    bar.querySelector('[data-x]').onclick = function () { try { localStorage.setItem('ipf2.importX', '1'); } catch (e) { } bar.remove(); };
    document.body.insertBefore(bar, document.body.firstChild);
  }
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'restoreFile') setTimeout(function () { importBar(); if (/[?&]import=1/.test(location.search) && !libEmpty()) { try { history.replaceState(null, '', location.pathname); } catch (x) { } importBar(); } }, 2500); }, true);
  document.addEventListener('DOMContentLoaded', function () {
    importBar(); setTimeout(importBar, 4000);
    status();
    try { if (sessionStorage.getItem('ipf2.reloaded')) { sessionStorage.removeItem('ipf2.reloaded'); setTimeout(function () { var t = document.getElementById('toast'); if (t) { t.textContent = '🔄 حُدِّثت الاستمارة بآخر تعديلاتك من جهاز آخر'; t.classList.add('on'); setTimeout(function () { t.classList.remove('on'); }, 3500); } }, 1200); } } catch (e) { }
  });

  /* واجهة المنصة التي تنتظرها الاستمارة: المخزن السحابي فقط، وبقية الخدمات غير متاحة هنا */
  window.claude = { use: function (name) { return name === 'db' ? init() : Promise.resolve(null); } };
})();
