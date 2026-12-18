/* ===== 🎙️ واجهة المساعد الصوتي المشتركة (المنصة + استمارة خطة التحسين) =====
   مستقلة بذاتها: الميكروفون، الإجابة الصوتية، المحادثة المتواصلة، الإملاء في أي خانة، التراجع،
   «هل تقصد؟» عند عدم الفهم، وتذكّر سياق المحادثة (فلان، بكرة…). كل صفحة تسجّل محرّكها عبر VXUI.init */
(function () {
  if (window.VXUI) return;
  var K = 'vxui-', ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(K + k); localStorage.setItem(K + k, v); } catch (e) { } return null; };
  var q$ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var dig = function (s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }); };
  /* تطبيع عربي موحّد: همزات، تاء مربوطة، ألف مقصورة، تشكيل، بن/ابن، عبد */
  function N(s) {
    return dig(s).replace(/[ً-ْـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/عبد\s+/g, 'عبد').replace(/\s+(بن|ابن)\s+/g, ' ').replace(/[؟?!.,،:؛«»"']/g, ' ').replace(/\s+/g, ' ').trim();
  }
  /* كلمات لا تدخل في مطابقة الأسماء */
  var STOP = new Set(('من مين وش ما ماذا هل كم اين وين متي لي لو في الي علي عن مع و او ثم يا ' +
    'سجل سجلي اضف ضيف الغ الغي الغاء شيل احذف افتح اعرض اذهب روح انتقل ودني خذني اطبع طباعه ابحث ابي ابغي اريد عطني اعطني قل لي ' +
    'غياب غايب غايبه غيابه حضر حاضر المعلم معلم الاستاذ استاذ الاستاذه المعلمه الطالب طالب طالبه الطالبه ' +
    'اليوم بكره غدا غدوه باكر امس البارحه بعد الحين الان هسه حاليا هذا هذه هاذا ' +
    'جدول جدوله حصص حصه الحصه حصته لجنه اللجنه رقم جلوس فصل الصف صف عند فاضي فاضيين متفرغ').split(' '));
  function words(s) { return N(s).split(' ').filter(function (w) { return w.length > 1 && !STOP.has(w) && !STOP.has(w.replace(/^و/, '')); }); }
  /* أفضل تطابق لاسم من قائمة — يعيد {v, s} أو null */
  function best(q, list, min) {
    var qw = Array.isArray(q) ? q : words(q); if (!qw.length || !list || !list.length) return null; var B = null, bs = 0, second = 0;
    list.forEach(function (n) {
      var nw = N(n).split(' '), s = 0, used = {};
      qw.forEach(function (w, i) {
        var hit = -1; for (var j = 0; j < nw.length; j++) { if (used[j]) continue; var x = nw[j]; if (x === w || x === 'ال' + w || 'ال' + x === w) { hit = j; break; } if (hit < 0 && w.length >= 3 && x.length >= 3 && (x.indexOf(w) === 0 || w.indexOf(x) === 0)) hit = j; }
        if (hit >= 0) { used[hit] = 1; s += (N(nw[hit]) === w || nw[hit] === 'ال' + w ? 3 : 2) + (hit === i ? 0.5 : 0); }
      });
      if (s > bs) { second = bs; bs = s; B = n; } else if (s > second) second = s;
    });
    var need = min != null ? min : Math.min(4, qw.length * 2);
    return bs >= need ? { v: B, s: bs, sure: bs - second >= 2 || qw.length === 1 } : null;
  }
  var NUMW = { 'اول': 1, 'الاول': 1, 'اولي': 1, 'الاولي': 1, 'واحد': 1, 'ثاني': 2, 'الثاني': 2, 'ثانيه': 2, 'الثانيه': 2, 'اثنين': 2, 'اثنان': 2, 'ثالث': 3, 'الثالث': 3, 'ثالثه': 3, 'الثالثه': 3, 'ثلاث': 3, 'ثلاثه': 3, 'رابع': 4, 'الرابع': 4, 'رابعه': 4, 'الرابعه': 4, 'اربع': 4, 'اربعه': 4, 'خامس': 5, 'الخامس': 5, 'خامسه': 5, 'الخامسه': 5, 'خمس': 5, 'خمسه': 5, 'سادس': 6, 'السادس': 6, 'سادسه': 6, 'السادسه': 6, 'ست': 6, 'سته': 6, 'سابع': 7, 'السابع': 7, 'سابعه': 7, 'السابعه': 7, 'سبع': 7, 'سبعه': 7, 'ثامن': 8, 'الثامن': 8, 'ثامنه': 8, 'الثامنه': 8, 'ثمان': 8, 'ثمانيه': 8, 'تاسع': 9, 'التاسع': 9, 'تسعه': 9, 'عاشر': 10, 'العاشر': 10, 'عشر': 10, 'عشره': 10 };
  function num(s, after) { s = N(s); if (after) { var m0 = new RegExp(after + '\\s+(\\S+)').exec(s); if (!m0) return null; s = m0[1]; } var m = /(\d+)/.exec(s); if (m) return +m[1]; var ws = s.split(' '); for (var i = 0; i < ws.length; i++) if (NUMW[ws[i]]) return NUMW[ws[i]]; return null; }
  var ORD = ['', 'الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة', 'التاسعة', 'العاشرة'];
  /* خانات السياق: عند المتابعة «و…» يُستبدل ما يقابلها في السؤال السابق */
  var SLOTS = [/(ال)?حصه\s+\S+/, /(^|\s)(اليوم|بكره|غدا|امس|البارحه|بعد بكره|بعد غد|الاحد|الاثنين|الثلاثاء|الاربعاء|الخميس|يوم\s+\S+)(?=\s|$)/, /(ال)?فصل\s+\S+/, /(ال)?اسبوع\s+\S+/, /لجنه\s+\S+/, /(ال)?صف\s+\S+/];
  /* 🗣️ اللهجة: تُحذف عبارات المجاملة والرغبة، وتُوحَّد أدوات السؤال والوقت الدارجة — يُجرَّب بعد النص الأصلي */
  function DIA(q) {
    q = ' ' + q + ' ';
    q = q.replace(/\s(لو سمحت|لو تكرمت|الله يعافيك|الله يسعدك|الله يخليك|يعطيك العافيه|طال عمرك|بليز|please|من فضلك|تكفي|ممكن|يا مساعد|يا ذكي|ياخي|يا اخي|بسرعه|عاد|طيب|يلا|يالله)(?=\s)/g, ' ');
    q = q.replace(/\s(ابي|ابغي|ابغا|ابغاك|ابيك|ودي|اريد|بدي|عاوز|حاب|احتاج|نبي|نبغي)(?=\s)/g, ' ').replace(/\s(ان|انك|تـ)\s/g, ' ');
    q = q.replace(/\s(وش|ايش|شنو|شو|ويش)(?=\s)/g, ' ما').replace(/\s(مين|منو)(?=\s)/g, ' من').replace(/\s(وين|فين)(?=\s)/g, ' اين').replace(/\s(بكرا|باكر|بكره|غدوه)(?=\s)/g, ' بكره')
      .replace(/\s(الحين|هالحين|دحين|ذحين|هسه|هلا|حاليا)(?=\s)/g, ' الان').replace(/\s(طلع لي|طلعلي|طلع|وريني|ورني|فرجني|جيب لي|جيبلي|هات لي|هاتلي|عطني|عطيني|اعطني|ورينا)(?=\s)/g, ' اعرض').replace(/\s(اشوف|شوف|نشوف|خلني اشوف|ابي اشوف|اطالع|طالع)(?=\s)/g, ' اعرض').replace(/\s(اعرض)\s(اعرض)(?=\s)/g, ' اعرض')
      .replace(/\s(دق|نزل لي|نزللي)(?=\s)/g, ' نزل').replace(/\s(كم باقي|كم بقي|كم يبقي)(?=\s)/g, ' كم باقي').replace(/\s(ذا|هذي|هذيك|ذاك)(?=\s)/g, ' هذا');
    return q.replace(/\s+/g, ' ').trim();
  }
  var CFG = { examples: [], suggest: function () { return []; }, page: function () { return ''; }, help: '', run: function () { return null; }, catalog: function () { return []; }, bottom: '84px', tel: function () { } };
  var X = { on: false, rec: null, und: [], acts: [], ctx: {}, field: null, last: null, hist: [] };
  var VX_SP = function () { return ls('sp') !== '0'; }, VX_CONT = function () { return ls('cont') === '1'; };

  function css() {
    if (q$('#vxCss')) return; var s = document.createElement('style'); s.id = 'vxCss';
    s.textContent = '#vxFab{position:fixed;inset-inline-start:14px;bottom:calc(var(--vxb,84px) + env(safe-area-inset-bottom));z-index:60;width:54px;height:54px;border-radius:50%;border:0;font-size:24px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#6d4aff,#2457d6 60%,#0e9fb8);box-shadow:0 10px 24px -8px rgba(36,87,214,.7),0 0 0 3px rgba(255,255,255,.75);transition:transform .15s}#vxFab:active{transform:scale(.92)}#vxFab.live{background:linear-gradient(135deg,#e1306c,#be123c);animation:vxfp 1.2s ease-out infinite}@keyframes vxfp{0%{box-shadow:0 0 0 0 rgba(225,48,108,.55),0 0 0 3px #fff}100%{box-shadow:0 0 0 16px rgba(225,48,108,0),0 0 0 3px #fff}}' +
      '.vx-pg{display:block;font-size:.72rem;font-weight:700;color:#6d4aff;margin-top:2px}.vx-sg{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 4px;padding:10px;border-radius:14px;background:linear-gradient(135deg,#f5f3ff,#eef2ff)}.vx-sg small{width:100%;font-weight:800;color:#6d4aff;font-size:.75rem}.vx-sg button{border:0;background:#6d4aff;color:#fff;border-radius:99px;padding:7px 12px;font:inherit;font-size:.82rem;font-weight:700;cursor:pointer}' +
      '@media print{#vxFab,#vxSheet{display:none!important}}body.vx-open #vxFab{display:none}#vxFab{transition:transform .25s,opacity .25s}#vxFab.vx-hid{transform:translateY(150%);opacity:0;pointer-events:none}body:has(.ov.on) #vxFab,body:has(.modal.on) #vxFab,body:has(dialog[open]) #vxFab{display:none}' +
      '#vxSheet{position:fixed;inset:0;z-index:2000;background:rgba(10,20,40,.45);backdrop-filter:blur(3px);display:none;align-items:flex-end;justify-content:center;direction:rtl;font-family:inherit}#vxSheet.on{display:flex}' +
      '#vxSheet .vb{background:#fff;color:#0f172a;width:min(560px,100%);max-height:92vh;overflow:auto;border-radius:24px 24px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -20px 50px -20px rgba(0,0,0,.4);animation:vxup .22s ease;text-align:center}@media(min-width:700px){#vxSheet{align-items:center}#vxSheet .vb{border-radius:24px}}@keyframes vxup{from{transform:translateY(40px);opacity:0}}' +
      '.vx-h{display:flex;align-items:center;gap:8px}.vx-h b{flex:1;text-align:right;font-size:1.08rem}.vx-t{border:0;background:#eef2f7;border-radius:999px;height:34px;min-width:34px;padding:0 10px;font:inherit;font-size:.8rem;cursor:pointer;color:#334155}.vx-t.on{background:#e0e7ff;color:#3730a3;font-weight:700}' +
      '.vx-mic{position:relative;width:96px;height:96px;border-radius:50%;border:0;margin:12px auto 4px;display:grid;place-items:center;cursor:pointer;background:linear-gradient(135deg,#6d4aff,#2457d6 60%,#0e9fb8);box-shadow:0 14px 30px -10px rgba(36,87,214,.75)}.vx-mic.off{filter:grayscale(1);opacity:.45;cursor:not-allowed}.vx-ic{font-size:40px;position:relative;z-index:1}' +
      '.vx-ring{position:absolute;inset:-8px;border-radius:50%;border:3px solid rgba(225,48,108,.5);opacity:0}.vx-mic.rec{background:linear-gradient(135deg,#e1306c,#be123c)}.vx-mic.rec .vx-ring{opacity:1;animation:vxp 1.2s ease-out infinite}@keyframes vxp{0%{transform:scale(.9);opacity:1}100%{transform:scale(1.35);opacity:0}}' +
      '.vx-st{margin:4px 0;color:#64748b;font-size:.9rem}.vx-heard{min-height:1.3em;font-weight:700;color:#0f172a;margin:2px 0}' +
      '.vx-r{text-align:right;background:#f1f5f9;border-radius:16px;padding:12px 14px;line-height:1.85;margin:10px 0 6px;font-size:1rem;white-space:pre-line}.vx-r.ok{background:#ecfdf3;color:#14532d;border:1px solid #bbf7d0}.vx-r.ask{background:#fff7ed;color:#7c2d12;border:1px solid #fed7aa}' +
      '.vx-a{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-start}.vx-a button{font:inherit;font-size:.88rem;font-weight:700;border:1px solid #c7d2fe;background:#eef2ff;color:#3730a3;border-radius:12px;padding:8px 12px;cursor:pointer}.vx-a button.p{background:linear-gradient(135deg,#4f46e5,#2457d6);color:#fff;border:0}' +
      '.vx-f{display:flex;gap:8px;margin:12px 0 8px}.vx-f input{flex:1;font:inherit;font-size:16px;border:1.5px solid #cbd5e1;border-radius:14px;padding:10px 12px;min-width:0;background:#fff;color:#0f172a}.vx-f input:focus{outline:0;border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,.15)}.vx-f button{font:inherit;font-weight:800;border:0;border-radius:14px;padding:0 18px;background:linear-gradient(135deg,#4f46e5,#2457d6);color:#fff;cursor:pointer}' +
      '.vx-ex{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:2px}.vx-ex button{font:inherit;font-size:.78rem;border:1px dashed #cbd5e1;background:#fff;color:#475569;border-radius:999px;padding:5px 10px;cursor:pointer}' +
      '.vx-fd{font-size:.78rem;color:#6366f1;margin:6px 0 0;text-align:right}.vx-hist{text-align:right;margin-top:10px;border-top:1px solid #e2e8f0;padding-top:8px}.vx-hist button{display:block;width:100%;text-align:right;font:inherit;font-size:.82rem;border:0;background:none;color:#475569;padding:4px 2px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';
    document.head.appendChild(s);
    var s2 = document.createElement('style'); s2.textContent = '.vx-pulse{animation:vxpl 1s ease-in-out 6;position:relative;z-index:2}@keyframes vxpl{0%,100%{box-shadow:0 0 0 0 rgba(250,204,21,.9)}50%{box-shadow:0 0 0 12px rgba(250,204,21,0);transform:scale(1.06)}}'; document.head.appendChild(s2);
  }
  function speak(t, after) {
    try {
      if (!('speechSynthesis' in window) || !VX_SP()) { if (after) setTimeout(after, 500); return; }
      speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(String(t).replace(/[«»•✓↶📷📄🔁🎙️⚠️]/g, '').replace(/\n/g, '، ').slice(0, 600)); u.lang = 'ar-SA';
      var v = speechSynthesis.getVoices().filter(function (x) { return /^ar/i.test(x.lang); }); if (v.length) u.voice = v.find(function (x) { return /SA/i.test(x.lang); }) || v[0];
      u.rate = 1.03; if (after) { u.onend = after; } speechSynthesis.speak(u);
    } catch (e) { if (after) after(); }
  }
  /* تذكّر آخر خانة كتابة كانت مفتوحة — للإملاء «اكتب …» */
  document.addEventListener('focusin', function (e) { var t = e.target; if (t && t.matches && t.matches('textarea,input[type=text],input:not([type]),input[type=search]') && !t.closest('#vxSheet')) X.field = t; }, true);
  function sheet() {
    var w = q$('#vxSheet'); if (w) return w; css(); w = document.createElement('div'); w.id = 'vxSheet'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'المساعد الصوتي'); document.body.appendChild(w);
    w.addEventListener('click', click); w.addEventListener('submit', function (e) { e.preventDefault(); var i = q$('#vxIn'); if (i.value.trim()) run(i.value); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && w.classList.contains('on')) close(); }); return w;
  }
  function SR() { return window.SpeechRecognition || window.webkitSpeechRecognition; }
  function open(listen) {
    var w = sheet(), sr = SR();
    w.innerHTML = '<div class="vb"><div class="vx-h"><b>🎙️ المساعد الذكي' + (function () { var p = ''; try { p = CFG.page() || ''; } catch (e) { } return p ? '<small class="vx-pg">📍 ' + esc(p) + '</small>' : ''; })() + '</b><button type="button" class="vx-t' + (VX_CONT() ? ' on' : '') + '" data-vx="cont" title="يستمع تلقائياً بعد كل إجابة">🔁 متواصل</button><button type="button" class="vx-t" data-vx="sp" title="الرد الصوتي">' + (VX_SP() ? '🔊' : '🔇') + '</button><button type="button" class="vx-t" data-vx="x" aria-label="إغلاق">✕</button></div>' +
      '<button type="button" class="vx-mic' + (sr ? '' : ' off') + '" data-vx="mic" ' + (sr ? '' : 'disabled') + ' aria-label="تحدث"><span class="vx-ring"></span><span class="vx-ic">🎙️</span></button>' +
      '<p class="vx-st" id="vxSt">' + (sr ? 'المس الميكروفون وتكلّم بطبيعتك' : 'اكتب الأمر، أو استخدم ميكروفون لوحة المفاتيح 🎤') + '</p><div class="vx-heard" id="vxHeard"></div><div id="vxAns"></div>' +
      '<form class="vx-f"><input id="vxIn" placeholder="اكتب ما تريد…" autocomplete="off" enterkeyhint="go"><button type="submit">نفّذ</button></form>' +
      (function () { var sg = []; try { sg = CFG.suggest() || []; } catch (e) { } return sg.length ? '<div class="vx-sg"><small>✨ مقترح لك هنا</small>' + sg.map(function (x) { return '<button type="button" data-vx="ex" data-t="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' : ''; })() +
      '<div class="vx-ex">' + (typeof CFG.examples === 'function' ? CFG.examples() : CFG.examples).map(function (x) { return '<button type="button" data-vx="ex" data-t="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' +
      (X.field && document.contains(X.field) ? '<p class="vx-fd">✍️ للإملاء في الخانة التي كنت فيها قل: «اكتب …»</p>' : '') +
      (X.hist.length ? '<div class="vx-hist">' + X.hist.slice(-4).reverse().map(function (h) { return '<button type="button" data-vx="ex" data-t="' + esc(h) + '">↺ ' + esc(h) + '</button>'; }).join('') + '</div>' : '') + '</div>';
    w.classList.add('on'); document.body.classList.add('vx-open');
    if (listen && sr) listenNow(); else if (!sr && matchMedia('(hover:none)').matches) setTimeout(function () { try { q$('#vxIn').focus(); } catch (e) { } }, 200);
  }
  function close() { stop(); try { speechSynthesis.cancel(); } catch (e) { } var w = q$('#vxSheet'); if (w) w.classList.remove('on'); document.body.classList.remove('vx-open'); var f = q$('#vxFab'); if (f) f.classList.remove('live'); }
  function click(e) {
    var w = q$('#vxSheet'); if (e.target === w) return close(); var b = e.target.closest('[data-vx]'); if (!b) return; var a = b.dataset.vx;
    if (a === 'x') return close(); if (a === 'mic') return X.on ? stop() : listenNow();
    if (a === 'sp') { ls('sp', VX_SP() ? '0' : '1'); b.textContent = VX_SP() ? '🔊' : '🔇'; if (!VX_SP()) try { speechSynthesis.cancel(); } catch (_) { } return; }
    if (a === 'cont') { ls('cont', VX_CONT() ? '0' : '1'); b.classList.toggle('on', VX_CONT()); return; }
    if (a === 'ex') { var t = b.dataset.t; if (/…/.test(t)) { var i = q$('#vxIn'); i.value = t.replace(/\s*…\s*/, ' ').replace(/؟/, '').trim() + ' '; i.focus(); } else run(t); return; }
    if (a === 'act') { var A = X.acts[+b.dataset.i]; if (!A) return; if (A.cmd) { var mq = X.miss; run(A.cmd); if (mq && X.miss == null) learnAlias(mq, A.cmd); return; } var r; try { r = A.f && A.f(); } catch (err) { r = { t: 'تعذر تنفيذ ذلك.' }; } if (A.close) close(); else if (r && r.t) show(r, A.l); }
  }
  function listenNow() {
    var S = SR(); if (!S || X.on) return; try { speechSynthesis.cancel(); } catch (e) { }
    var r = new S(); r.lang = 'ar-SA'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 4; X.rec = r; X.on = true; var fin = null, alts = [];
    var m = q$('#vxSheet .vx-mic'); if (m) m.classList.add('rec'); var f = q$('#vxFab'); if (f) f.classList.add('live');
    q$('#vxSt').textContent = 'أستمع… تكلّم الآن'; q$('#vxHeard').textContent = '';
    var done = false, finish = function () { if (done) return; var t = fin || (q$('#vxHeard').textContent || '').replace(/[«»]/g, ''); if (!t.trim()) return; done = true; clearTimeout(X.sil); try { r.abort(); } catch (e) { } X.on = false; var mm = q$('#vxSheet .vx-mic'); if (mm) mm.classList.remove('rec'); var ff = q$('#vxFab'); if (ff) ff.classList.remove('live'); run(t, alts.length > 1 ? alts : null); };
    r.onresult = function (ev) { var t = ''; for (var i = 0; i < ev.results.length; i++) { var res = ev.results[i]; t += res[0].transcript; if (res.isFinal) { fin = t; alts = []; for (var j = 0; j < res.length; j++) alts.push(res[j].transcript); } } q$('#vxHeard').textContent = '«' + t + '»';
      /* ⚡ التنفيذ فور انتهاء الجملة: نتيجة نهائية ← تنفيذ مباشر، وإلا فبعد صمت قصير */
      clearTimeout(X.sil); if (fin) finish(); else X.sil = setTimeout(finish, 900); };
    r.onerror = function (ev) { X.err = ev.error; q$('#vxSt').textContent = ev.error === 'not-allowed' || ev.error === 'service-not-allowed' ? (/iPhone|iPad|Mac/.test(navigator.userAgent) ? 'اسمح بالميكروفون: اضغط «ᴀA» في شريط العنوان ← إعدادات موقع الويب ← الميكروفون ← سماح. وتأكد أن «Siri والإملاء» مفعّلان في إعدادات الجهاز' : 'اسمح للمتصفح باستخدام الميكروفون (من رمز القفل بجانب العنوان) ثم حاول مجدداً') : ev.error === 'no-speech' ? 'لم أسمع شيئاً — المس الميكروفون وتكلّم' : ev.error === 'network' ? 'الإملاء الصوتي يحتاج اتصالاً بالإنترنت — اكتب الأمر بدلاً من ذلك' : 'تعذر الاستماع — اكتب الأمر بدلاً من ذلك'; };
    r.onend = function () { clearTimeout(X.sil); if (done) return; done = true; X.on = false; var mm = q$('#vxSheet .vx-mic'); if (mm) mm.classList.remove('rec'); var ff = q$('#vxFab'); if (ff) ff.classList.remove('live'); var t = fin || (q$('#vxHeard').textContent || '').replace(/[«»]/g, ''); if (t.trim()) run(t, alts.length > 1 ? alts : null); else if (/^أستمع/.test(q$('#vxSt').textContent)) q$('#vxSt').textContent = 'المس الميكروفون وتكلّم'; };
    X.err = null; try { r.start(); } catch (e) { X.on = false; }
  }
  function stop() { try { X.rec && X.rec.stop(); } catch (e) { } X.on = false; }
  /* أوامر عامة تعمل في كل الصفحات */
  function core(q, raw) {
    if (/^(تراجع|تراجعي|ارجع اللي|الغ اخر|الغ اخر امر|كنسل)$/.test(q)) { var u = X.und.pop(); if (!u) return { t: 'لا يوجد ما أتراجع عنه.' }; try { u.f(); } catch (e) { } return { t: '↶ تراجعت عن: ' + u.l, ok: 1 }; }
    if (/^(مساعده|ساعدني|ماذا تستطيع|وش تقدر|ايش تقدر|الاوامر|وش اقول|كيف استخدمك)/.test(q)) return { t: CFG.help, ok: 1 };
    if (/^(اسكت|توقف|كفايه|خلاص|اغلق|سكر|قفل)$/.test(q)) { setTimeout(close, 150); return { t: 'حاضر.', ok: 1, quiet: 1 }; }
    if (/^(شكرا|مشكور|يعطيك العافيه|جزاك الله)/.test(q)) return { t: 'العفو، في الخدمة دائماً.', ok: 1 };
    var m = /^\s*(?:[اأإ]كتب[ي]?|[اأإ]مل[يى]|سط[ّ]?ر)\s*(?:في\s+الخان[ةه])?\s*[:：]?\s+([\s\S]+)$/.exec(raw);
    if (m) {
      var fd = X.field; if (!fd || !document.contains(fd) || fd.disabled || fd.readOnly) return { t: 'افتح الخانة التي تريد الكتابة فيها أولاً (المسها)، ثم افتح المساعد وقل: «اكتب …».' };
      var txt = m[1].trim().replace(/\s*(سطر جديد|نزل سطر)\s*/g, '\n').replace(/\s*(فاصله)\s*/g, '، ').replace(/\s*(نقطه)\s*$/g, '.'), old = fd.value;
      fd.value = old && old.trim() ? old.replace(/\s+$/, '') + (fd.tagName === 'TEXTAREA' ? '\n' : ' ') + txt : txt;
      fd.dispatchEvent(new Event('input', { bubbles: true })); fd.dispatchEvent(new Event('change', { bubbles: true }));
      return { t: '✍️ كُتب في الخانة: «' + txt + '»', ok: 1, und: { l: 'الإملاء', f: function () { fd.value = old; fd.dispatchEvent(new Event('input', { bubbles: true })); fd.dispatchEvent(new Event('change', { bubbles: true })); } }, acts: [{ l: 'إغلاق والعودة للخانة', close: 1, f: function () { setTimeout(function () { try { fd.focus(); } catch (e) { } }, 100); } }] };
    }
    return null;
  }
  /* «هل تقصد؟» — أقرب الأوامر والصفحات والأسماء لما قيل */
  function guess(q) {
    var W = words(q), C = []; try { C = CFG.catalog() || []; } catch (e) { }
    var sc = C.map(function (c) { var b0 = best(W, [c.l + ' ' + (c.k || '')], 2); return { c: c, s: b0 ? b0.s : 0 }; }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 4);
    var acts = sc.map(function (x) { return { l: x.c.l, cmd: x.c.cmd || x.c.l }; });
    if (acts.length < 4) { var ex = []; try { ex = (typeof CFG.examples === 'function' ? CFG.examples() : CFG.examples) || []; } catch (e) { } ex.filter(function (e) { return !/…/.test(e) && !acts.some(function (a) { return a.l === e; }); }).slice(0, 4 - acts.length).forEach(function (e) { acts.push({ l: e, cmd: e }); }); }
    return { t: 'ما المقصود بـ«' + q + '»؟ اختر الأقرب — وسأتذكّر اختيارك لهذه العبارة فأنفّذها مباشرة في المرة القادمة.', ask: 1, acts: acts };
  }
  /* 🧠 عباراتك الخاصة: إن لم أفهم عبارة ثم اخترتَ أمراً من «هل تقصد» حُفظت، فتُنفَّذ مباشرة في المرة القادمة */
  function aliases() { try { return JSON.parse(ls('alias') || '{}'); } catch (e) { return {}; } }
  function learnAlias(from, cmd) { if (!from || !cmd || N(cmd) === from) return; var A = aliases(); A[from] = cmd; var k = Object.keys(A); if (k.length > 150) delete A[k[0]]; ls('alias', JSON.stringify(A)); }
  function exec(raw) {
    var q = N(raw); if (!q) return null;
    { var A = aliases(), al = A[q] || A[DIA(q)]; if (al && N(al) !== q) { var ra = exec(al); if (ra && ra.ok) return ra; } }
    var r = core(q, raw); if (r) return r;
    /* متابعة السياق: «وبكرة؟» «والحصة الرابعة؟» تعيد آخر سؤال بالتعديل الجديد */
    if (X.last && /^و/.test(q) && /^و/.test(DIA(q)) && q.split(' ').length <= 4) {
      var alone = CFG.run(q, raw, X.ctx, {}); if (alone && (alone.ok || alone.ask) && !/^و(بكره|غدا|امس|الحصه|الفتره|اليوم|الاسبوع|الفصل|بعد)/.test(q)) { if (!alone.noCtx) X.last = q; return alone; }
      var tail = q.replace(/^و/, ''), base = X.last;
      SLOTS.forEach(function (re) { if (re.test(tail)) base = base.replace(new RegExp(re.source, 'g'), ' '); });
      var nq = N(base + ' ' + tail); r = CFG.run(nq, nq, X.ctx, { follow: tail }); if (r && r.ok) { X.last = nq; return r; } }
    /* اللهجة أولاً (تُوحَّد «بكرا/الحين/وش/مين» وتُحذف المجاملات)، ثم النص كما هو إن لم يُفهم */
    var d = DIA(q), r2 = null; if (d && d !== q) { r2 = core(d, raw) || CFG.run(d, raw, X.ctx, {}); if (r2 && r2.ok) { if (!r2.noCtx) X.last = d; return r2; } }
    r = CFG.run(q, raw, X.ctx, {}); if (r && r.ok) { if (!r.noCtx) X.last = q; return r; }
    return r2 || r || null;
  }
  function run(text, alts) {
    var r = null, used = text;
    try { r = exec(text); if ((!r || !r.ok) && alts) for (var i = 1; i < alts.length; i++) { var r2 = exec(alts[i]); if (r2 && r2.ok) { r = r2; used = alts[i]; break; } } } catch (e) { r = { t: 'حدث خطأ أثناء التنفيذ — جرّب بصيغة أخرى.' }; try { CFG.err && CFG.err(e); } catch (_) { } }
    if (!r) r = guess(N(text));
    X.miss = r.ok ? null : N(used);
    try { CFG.tel(r.ok ? 'voice_ok' : 'voice_miss'); } catch (e) { }
    if (r.ok) { X.hist = X.hist.filter(function (h) { return h !== used.trim(); }); X.hist.push(used.trim()); if (X.hist.length > 8) X.hist.shift(); }
    if (r.und) { X.und.push(r.und); if (X.und.length > 10) X.und.shift(); }
    if (!q$('#vxSheet.on')) open(false);
    q$('#vxHeard').textContent = '«' + used + '»'; show(r);
  }
  function show(r) {
    X.acts = (r.acts || []).slice(); if (r.und) X.acts.unshift({ l: '↶ تراجع', f: function () { var u = X.und.pop(); if (u) { u.f(); return { t: '↶ تم التراجع.', ok: 1 }; } } });
    q$('#vxSt').textContent = r.ok ? '✓ تم' : r.ask ? '🤔' : '';
    q$('#vxAns').innerHTML = '<p class="vx-r' + (r.ok ? ' ok' : r.ask ? ' ask' : '') + '">' + esc(r.t) + '</p>' + (X.acts.length ? '<div class="vx-a">' + X.acts.map(function (a, i) { return '<button type="button" class="' + (a.p ? 'p' : '') + '" data-vx="act" data-i="' + i + '">' + esc(a.l) + '</button>'; }).join('') + '</div>' : '');
    q$('#vxIn').value = '';
    if (r.quiet) return;
    var again = VX_CONT() && SR() && !r.go ? function () { if (q$('#vxSheet.on') && !X.on) setTimeout(listenNow, 60); } : null;
    var s1 = String(r.t || '').split('\n')[0], cut = s1.search(/[.!؟]\s/); speak((cut > 20 ? s1.slice(0, cut + 1) : s1).slice(0, 140), again);
    if (r.go) setTimeout(function () { var w = q$('#vxSheet'); stop(); if (w) w.classList.remove('on'); document.body.classList.remove('vx-open'); r.go(); }, 120);
  }
  function fab() {
    if (q$('#vxFab') || !document.body) return; css(); var b = document.createElement('button'); b.id = 'vxFab'; b.type = 'button'; b.title = 'المساعد الذكي — اضغط مطولاً للتحدث فوراً'; b.setAttribute('aria-label', 'المساعد الصوتي'); b.textContent = '🎙️';
    document.documentElement.style.setProperty('--vxb', CFG.bottom); var t = null, long = false;
    /* يختفي الزر أثناء التمرير للأسفل فلا يغطي المحتوى، ويعود عند التوقف أو التمرير للأعلى */
    (function () { var ly = scrollY, it = null; addEventListener('scroll', function () { var y = scrollY; if (y > ly + 6 && y > 120) b.classList.add('vx-hid'); else if (y < ly - 6) b.classList.remove('vx-hid'); ly = y; clearTimeout(it); it = setTimeout(function () { b.classList.remove('vx-hid'); }, 1400); }, { passive: true }); })();
    b.addEventListener('pointerdown', function () { long = false; t = setTimeout(function () { long = true; open(true); }, 450); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { clearTimeout(t); }); });
    b.addEventListener('click', function () { if (!long) open(!!SR()); }); document.body.appendChild(b);
    /* اختصار لوحة المفاتيح: Ctrl/⌘ + ⇧ + Space */
    document.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === 'Space') { e.preventDefault(); var w = q$('#vxSheet.on'); if (w) { if (X.on) stop(); else listenNow(); } else open(true); } });
  }
  window.VXUI = {
    init: function (c) { for (var k in c) CFG[k] = c[k]; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fab); else fab(); },
    open: open, run: run, close: close, N: N, words: words, best: best, num: num, ORD: ORD, esc: esc, speak: speak, x: X
  };
})();
