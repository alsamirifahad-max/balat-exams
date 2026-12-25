/* ===================== لوحة المدير: الاختبارات · النشاط الطلابي · الانتظار — في شاشة واحدة ===================== */
function dashWait() {
  const t = todayIso(), sun = weekSun(t), out = { days: [], abs: 0, need: 0, done: 0, today: null };
  if (!D().tt) return out;
  for (let k = 0; k < 5; k++) { const iso = addDays(sun, k); if (iso > t) break; if (!isSchoolDay(iso)) continue;
    const wd = wdOf(iso), w = D().wait[iso] || { blocks: [] }, abs = w.blocks.filter(b => b.abs); let need = 0, done = 0;
    abs.forEach(b => { for (let p = 1; p <= 7; p++) { const has = wd >= 0 && ttCell(b.abs, wd, p) && blkNeeds(b, p), r = (b.rows || {})[p] || {}; if (has || r.t) { need++; if (r.t) done++; } } });
    const d = { iso, abs: abs.length, need, done }; out.days.push(d); out.abs += d.abs; out.need += need; out.done += done; if (iso === t) out.today = d; }
  return out;
}
function dashAct() {
  const a = S.act && Array.isArray(S.act.rows) ? A() : null; if (!a) return null;
  const sem = actWS(), wi = actCurWeek(sem), t = todayIso(), tot = a.rows.reduce((s, r) => s + (+r.n || 0), 0), ex = a.rows.reduce((s, r) => s + Math.min(+r.ex || 0, +r.n || 0), 0);
  const wk = actWeekSessions(sem, wi), late = []; a.rows.forEach(r => { const n = actSes(r, sem).filter(s => s.d < t && !s.done).length; if (n) late.push({ r, n }); });
  late.sort((x, y) => y.n - x.n); const st = actStats();
  return { tot, ex, pct: tot ? Math.round(ex / tot * 100) : 0, wk: wk.length, wkDone: wk.filter(x => x.s.done).length, wi, sem, w: actWeeks(sem)[wi], late, lateN: late.reduce((s, x) => s + x.n, 0), over: st.over, conf: st.conf, imgs: Object.values(S.actImg || {}).filter(v => v && !v.del).length };
}
function dashEx() { const L = typeof roadList === 'function' ? roadList() : [], done = L.filter(x => roadState(x).done).length, nx = typeof roadNext === 'function' ? roadNext() : null, ev = typeof evStat === 'function' ? evStat() : { n: 0, done: 0 };
  const nextDay = S.days.find(d => d.g >= todayIso()); return { pct: L.length ? Math.round(done / L.length * 100) : 0, done, n: L.length, nx, plan: !!(S.s.plan && S.s.plan.ok), ev, stu: S.students.length, moves: (S.s.moves || []).length, nextDay, dist: !!S.distributed }; }
function dashTile(o) { return `<article class="dtile" style="--dc:${o.c}"><header><i>${o.ic}</i><b>${o.t}</b>${o.go ? `<button type="button" class="btn sm ghost" data-tab="${o.go}">فتح ←</button>` : ''}</header>
  <div class="dtb"><div class="rdring sm" style="--p:${o.p}"><b>${o.big}</b><small>${o.sub}</small></div><ul>${o.l.map(x => `<li class="${x[2] || ''}"><span>${x[0]}</span><b>${x[1]}</b></li>`).join('')}</ul></div>${o.foot || ''}</article>`; }
/* ===== مركز القيادة: مؤشرات حية + اليوم + تنبيهات + رسوم — كل رقم من بيانات الموقع ===== */
function dashPlan() { if (IS_ADULT) return null; try { const o = JSON.parse(localStorage.getItem('ipf2.sum') || 'null'); return o && o.n ? Object.assign(o, { pct: Math.round((o.c.ok || 0) / o.n * 100) }) : null; } catch (e) { return null; } }
function dashFiles() { const L = typeof stageTasks === 'function' ? stageTasks('files') : []; const d = L.filter(x => x.ok).length; return { L, d, n: L.length, pct: L.length ? Math.round(d / L.length * 100) : 0 }; }
function dashStu() { const gt = gradeTotals(), n = S.students.length || G.reduce((a, g) => a + (+gt[g] || 0), 0);
  const grp = IS_ADULT ? STG_ORDER.map(st => ({ t: EDU_STAGES[st].a, v: stageG(st).reduce((a, g) => a + (+gt[g] || 0), 0), gs: stageG(st).map(g => ({ g, v: +gt[g] || 0 })) })) : [{ t: '', v: n, gs: G.map(g => ({ g, v: +gt[g] || 0 })) }];
  return { n, gt, grp }; }
function dashActWeeks(ac) { if (!ac) return []; const out = []; for (let w = 0; w <= ac.wi; w++) { const L = actWeekSessions(ac.sem, w); out.push({ w, n: L.length, d: L.filter(x => x.s.done).length, o: (actWeeks(ac.sem)[w] || {}).o || '' }); } return out.slice(-10); }
function dashActDoms() { if (!S.act || !Array.isArray(S.act.rows)) return []; const a = A(), m = new Map(); a.rows.forEach(r => { const k = r.dom || '—'; const e = m.get(k) || { n: 0, ex: 0 }; e.n += +r.n || 0; e.ex += Math.min(+r.ex || 0, +r.n || 0); m.set(k, e); });
  return a.doms.map(d => ({ t: d.n, c: d.c, ...(m.get(d.n) || { n: 0, ex: 0 }) })).filter(x => x.n || a.doms.length <= 6); }
function dashToday() { const t = todayIso(), out = []; const di = S.days.findIndex(d => d.g === t);
  if (di >= 0) { const d = S.days[di]; d.p.forEach(p => { const subs = G.filter(g => (p.s[g] || '').trim()).map(g => `${GSHORT[g]}: ${p.s[g].trim()}`); if (subs.length) out.push({ ic: '📝', t: `${p.n}${p.t ? ' · ' + p.t : ''}`, s: subs.join(' · '), go: 'daily' }); }); }
  if (S.act && Array.isArray(S.act.rows)) { try { const sem = actWS(), wi = actCurWeek(sem); const L = actWeekSessions(sem, wi).filter(x => x.s.d === t); if (L.length) out.push({ ic: '⭐', t: `${L.length} حصة نشاط اليوم`, s: `${L.filter(x => x.s.done).length} منفّذة · ${[...new Set(L.map(x => x.r.prog))].slice(0, 3).join('، ')}`, go: 'activity' }); } catch (e) { } }
  const wt = dashWait(); if (wt.today) out.push({ ic: '⏱', t: `${wt.today.abs} غائب اليوم`, s: `${wt.today.done} من ${wt.today.need} حصة انتظار مسددة`, go: 'daily', bad: wt.today.need > wt.today.done });
  return out; }
function dKpi(o) { return `<button type="button" class="dk ${o.cls || ''}" style="--dc:${o.c}" ${o.go ? `data-tab="${o.go}"` : o.href ? `data-href="${o.href}"` : ''}><span class="dki">${o.ic}</span><span class="dkt">${o.t}</span><b data-cnt="dk-${esc(String(o.t))}">${o.v}</b>${o.p != null ? `<i class="dkb"><i style="width:${Math.max(0, Math.min(100, o.p))}%"></i></i>` : ''}<small>${o.s || ''}</small></button>`; }
function dBars(L, max, lab) { max = max || Math.max(1, ...L.map(x => x.v)); return `<div class="dbars">${L.map(x => `<div class="dbr"><span class="dbl">${x.t}</span><span class="dbt"><i style="width:${Math.round(x.v / max * 100)}%;background:${x.c || 'var(--dc,#0e7490)'}"></i>${x.v2 != null ? `<i class="d2" style="width:${Math.round(x.v2 / max * 100)}%"></i>` : ''}</span><b>${x.lab != null ? x.lab : x.v}</b></div>`).join('')}</div>`; }
function vDash() {
  const ex = dashEx(), ac = dashAct(), wt = dashWait(), t = todayIso(), tw = typeof termWeek === 'function' ? termWeek(t) : null, pl = dashPlan(), fl = dashFiles(), st = dashStu(), td = dashToday();
  const tch = tchAll().length, alerts = [];
  fl.L.filter(x => !x.ok).forEach(x => alerts.push(['warn', x.t.replace(/^رفع /, 'لم يُرفع: ').replace(/^تحديث /, 'لم تُحدَّث: '), 'files']));
  if (ac && ac.lateN) alerts.push(['bad', `${ac.lateN} حصة نشاط فات موعدها ولم تُسجَّل منفّذة (${ac.late.length} برنامجاً)`, 'activity']);
  if (wt.today && wt.today.need > wt.today.done) alerts.push(['bad', `حصص انتظار اليوم غير مسددة: ${wt.today.need - wt.today.done} من ${wt.today.need}`, 'daily']);
  if (ac && ac.over) alerts.push(['warn', `${ac.over} برنامج نشاط يتجاوز حد الـ ${A().cfg.pct}%`, 'activity']);
  if (!ex.plan) alerts.push(['warn', 'خطة الاختبارات لم تُعتمد بعد', 'plan']);
  if (ex.nextDay && daysTo(ex.nextDay.g) <= 14 && !ex.dist) alerts.push(['warn', `الاختبارات بعد ${daysTo(ex.nextDay.g)} يوماً ولم يُوزَّع الطلاب على اللجان`, 'committees']);
  if (pl && pl.c.late) alerts.push(['bad', `${pl.c.late} مبادرة متأخرة في خطة البناء والتحسين`, '@/plan/']);
  if (pl && pl.c.none) alerts.push(['warn', `${pl.c.none} مبادرة لم تبدأ في خطة البناء والتحسين`, '@/plan/']);
  const bad = alerts.filter(a => a[0] === 'bad').length;
  const kpis = [
    dKpi({ t: 'الطلاب', ic: '🎓', c: '#0e7490', v: st.n || '—', s: IS_ADULT ? st.grp.map(g => `${g.t} ${g.v}`).join(' · ') : G.map(g => `${GSHORT[g]} ${st.gt[g] || 0}`).join(' · '), go: 'students' }),
    dKpi({ t: 'المعلمون', ic: '👥', c: '#7c3aed', v: tch || '—', s: `${new Set(S.ta.map(x => x.t)).size} في الإسناد`, go: 'files' }),
    dKpi({ t: 'جاهزية الملفات', ic: '📁', c: fl.pct === 100 ? '#16a34a' : '#d97706', v: fl.pct + '%', p: fl.pct, s: `${fl.d} من ${fl.n} ملفات`, go: 'files' }),
    dKpi({ t: 'أعمال الاختبارات', ic: '📝', c: '#0b3a46', v: ex.pct + '%', p: ex.pct, s: ex.nextDay ? `أقرب اختبار بعد ${daysTo(ex.nextDay.g)} يوماً` : `${ex.done} من ${ex.n} خطوة`, go: 'road' }),
    dKpi({ t: 'تنفيذ النشاط', ic: '⭐', c: '#16a34a', v: ac ? ac.pct + '%' : '—', p: ac ? ac.pct : null, s: ac ? `${ac.ex} من ${ac.tot} حصة` : 'لم يبدأ', go: 'activity' }),
    pl ? dKpi({ t: 'خطة البناء والتحسين', ic: '🎯', c: '#be185d', v: pl.pct + '%', p: pl.pct, s: `${pl.c.ok} منجزة من ${pl.n} مبادرة`, href: '/plan/' })
       : dKpi({ t: 'الانتظار هذا الأسبوع', ic: '⏱', c: '#c2410c', v: wt.need ? Math.round(wt.done / wt.need * 100) + '%' : '—', p: wt.need ? Math.round(wt.done / wt.need * 100) : null, s: `${wt.done} من ${wt.need} حصة`, go: 'daily' })
  ];
  const aw = dashActWeeks(ac), doms = dashActDoms(), stuBars = st.grp.map(g => `${g.t ? `<h4 class="dsg">${g.t} <small>${g.v}</small></h4>` : ''}${dBars(g.gs.map(x => ({ t: GSHORT[x.g], v: x.v, c: `color-mix(in srgb, ${GCOL[x.g]} 45%, #0e7490)` })), Math.max(1, ...st.grp.flatMap(z => z.gs.map(y => y.v))))}`).join('');
  const plTile = pl ? `<article class="dtile" style="--dc:#be185d"><header><i>🎯</i><b>خطة البناء والتحسين</b><button type="button" class="btn sm ghost" data-href="/plan/">فتح ←</button></header>
    <div class="dstack">${[['ok', 'منجزة', '#16a34a'], ['run', 'جارية', '#0ea5e9'], ['soon', 'لم يحن موعدها', '#94a3b8'], ['none', 'لم تبدأ', '#f59e0b'], ['late', 'متأخرة', '#dc2626']].filter(k => pl.c[k[0]]).map(k => `<i style="flex:${pl.c[k[0]]};background:${k[2]}" title="${k[1]} ${pl.c[k[0]]}"></i>`).join('')}</div>
    <ul class="dleg">${[['ok', 'منجزة', '#16a34a'], ['run', 'جارية', '#0ea5e9'], ['soon', 'لم يحن موعدها', '#94a3b8'], ['none', 'لم تبدأ', '#f59e0b'], ['late', 'متأخرة', '#dc2626']].map(k => `<li><i style="background:${k[2]}"></i>${k[1]} <b>${pl.c[k[0]] || 0}</b></li>`).join('')}</ul>
    <small class="dnote">حتى ${esc(pl.wk || 'الأسبوع الحالي')} · آخر تحديث ${esc(new Date(pl.at).toLocaleDateString('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long' }))}</small></article>` : '';
  return `<h1 class="acttl">📊 لوحة المدير <small>${esc(dayAr ? dayAr(t) : '')} ${esc(hijriOf ? hijriOf(t) : '')}${tw && tw.txt ? ' · ' + esc(tw.txt) : ''}</small></h1>
  <section class="dkpis">${kpis.join('')}</section>
  <div class="dtop">
    <section class="card dtoday"><h2>اليوم <small>${esc(dayAr(t))}</small></h2>${td.length ? `<ul class="dtl">${td.map(x => `<li class="${x.bad ? 'bad' : ''}"><button type="button" data-tab="${x.go}"><i>${x.ic}</i><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span><em>←</em></button></li>`).join('')}</ul>` : `<p class="dempty">🌤️ لا اختبارات ولا حصص نشاط مسجلة اليوم${D().tt ? '' : ' — ارفع الجدول المدرسي لتظهر حصص الانتظار'}.</p>`}</section>
    <section class="card dalc"><h2>ما يحتاج انتباهك <span class="cnt ${alerts.length ? (bad ? 'r' : 'w') : 'g'}">${alerts.length || '✓'}</span></h2>
      ${alerts.length ? `<div class="dalerts">${alerts.slice(0, 8).map(a => `<button type="button" class="dal ${a[0]}" ${a[2][0] === '@' ? `data-href="${a[2].slice(1)}"` : `data-tab="${a[2]}"`}><i>${a[0] === 'bad' ? '!' : '•'}</i><span>${esc(a[1])}</span><b>←</b></button>`).join('')}${alerts.length > 8 ? `<small class="dnote">و${alerts.length - 8} أخرى</small>` : ''}</div>` : '<div class="dal ok"><i>✓</i><span>لا تنبيهات — كل شيء يسير حسب الخطة</span></div>'}
      <small class="dnote">للإدارة فقط — لا تظهر في أي ملف يُطبع أو يُرسل.</small></section>
  </div>
  <div class="dtiles">
    ${dashTile({ t: 'أعمال الاختبارات', ic: '📝', c: '#0e7490', go: 'road', p: ex.pct, big: ex.pct + '%', sub: `${ex.done} من ${ex.n}`, l: [['الخطوة التالية', esc(ex.nx ? ex.nx.t : 'اكتملت ✓')], ['خطة الاختبارات', ex.plan ? 'معتمدة ✓' : 'لم تُعتمد', ex.plan ? 'ok' : 'warn'], ['الطلاب', `${ex.stu}${ex.moves ? ` · ${ex.moves} حركة` : ''}`], ['أقرب اختبار', ex.nextDay ? `بعد ${daysTo(ex.nextDay.g)} يوماً` : '—'], ['التقويم الذاتي', `${ex.ev.done} من ${ex.ev.n}`]] })}
    ${ac ? dashTile({ t: 'النشاط الطلابي', ic: '⭐', c: '#16a34a', go: 'activity', p: ac.pct, big: ac.pct + '%', sub: `${ac.ex} من ${ac.tot} حصة`, l: [[`هذا الأسبوع (${ac.wi + 1})`, `${ac.wkDone} من ${ac.wk} حصة`, ac.wk && ac.wkDone < ac.wk ? 'warn' : 'ok'], ['متأخرة عن موعدها', ac.lateN ? `${ac.lateN} حصة` : 'لا يوجد ✓', ac.lateN ? 'bad' : 'ok'], ['المناسبة', esc((ac.w && ac.w.o) || '—')], ['صور الشواهد', ac.imgs], ['حد الـ 10%', ac.over ? `${ac.over} تجاوز` : 'ملتزم ✓', ac.over ? 'bad' : 'ok']],
      foot: ac.late.length ? `<div class="dlate"><small>الأكثر تأخراً:</small>${ac.late.slice(0, 5).map(x => `<span>${esc(x.r.t)} <i>${x.n}</i></span>`).join('')}</div>` : '' }) : dashTile({ t: 'النشاط الطلابي', ic: '⭐', c: '#16a34a', go: 'activity', p: 0, big: '—', sub: 'لم يُفتح', l: [['الحالة', 'لم يبدأ رائد النشاط بعد']] })}
    ${dashTile({ t: 'الانتظار هذا الأسبوع', ic: '⏱', c: '#c2410c', go: 'daily', p: wt.need ? Math.round(wt.done / wt.need * 100) : 100, big: wt.need ? Math.round(wt.done / wt.need * 100) + '%' : '—', sub: `${wt.done} من ${wt.need} حصة`, l: [['اليوم', wt.today ? `${wt.today.abs} غائب · ${wt.today.done}/${wt.today.need} مسددة` : (D().tt ? 'لا دراسة اليوم' : 'الجدول غير مرفوع'), wt.today && wt.today.need > wt.today.done ? 'bad' : D().tt ? 'ok' : 'warn'], ['غياب الأسبوع', `${wt.abs} حالة`], ...wt.days.map(d => [dayAr(d.iso).split(' ')[0], `${d.abs} غائب · ${d.done}/${d.need}`, d.need > d.done ? 'warn' : 'ok'])] })}
    ${plTile}
  </div>
  <div class="dcharts">
    <section class="card dch" style="--dc:#0e7490"><h2>توزيع الطلاب</h2>${st.n ? stuBars : '<p class="dempty">لم تُرفع أعداد الطلاب بعد.</p>'}</section>
    ${aw.length ? `<section class="card dch" style="--dc:#16a34a"><h2>تنفيذ النشاط أسبوعاً بأسبوع <small>المنفّذ من المخطط</small></h2><div class="dcols">${aw.map(x => { const p = x.n ? Math.round(x.d / x.n * 100) : 0; return `<div class="dcol" title="${esc(x.o)}"><span class="dcv">${x.n ? p + '%' : '—'}</span><span class="dcb"><i style="height:${x.n ? Math.max(4, p) : 0}%;background:${p >= 80 ? '#16a34a' : p >= 50 ? '#f59e0b' : '#dc2626'}"></i></span><small>${x.w + 1}</small></div>`; }).join('')}</div><small class="dnote">رقم الأسبوع أسفل كل عمود · آخر ${aw.length} أسابيع</small></section>` : ''}
    ${doms.some(d => d.n) ? `<section class="card dch" style="--dc:#7c3aed"><h2>مجالات النشاط <small>المنفّذ من المسند</small></h2>${dBars(doms.map(d => ({ t: d.t, v: d.n, v2: d.ex, c: d.c, lab: `${d.ex}/${d.n}` })))}</section>` : ''}
  </div>
  <div class="acts wrap"><button type="button" class="btn pri" data-act="qopen" data-form="dashRep">🖨 التقرير الأسبوعي للمدير</button></div>`;
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-href]'); if (!b || !b.closest('.dtiles, .dkpis, .dalc')) return; location.href = b.dataset.href; });
function dashRepPages() {
  const ex = dashEx(), ac = dashAct(), wt = dashWait(), t = todayIso();
  const sec = (h, rows) => T([[{ v: `<b>${h}</b>`, cs: 2, bg: HCOL }], ...rows.map(r => [{ v: r[0], al: 'right', bg: LCOL, w: '38%' }, { v: r[1], al: 'right' }])]) + sp(6);
  let h = title('التقرير الأسبوعي لمدير المدرسة', `${esc(dayAr(t))} ${esc(hijriOf(t))}`) +
    sec('أعمال الاختبارات', [['نسبة الإنجاز', `${ex.pct}% (${ex.done} من ${ex.n} خطوة)`], ['الخطوة التالية', esc(ex.nx ? ex.nx.t : 'اكتملت')], ['خطة الاختبارات', ex.plan ? 'معتمدة' : 'لم تُعتمد'], ['الطلاب وحركتهم', `${ex.stu} طالباً · ${ex.moves} حركة`], ['التقويم الذاتي', `${ex.ev.done} من ${ex.ev.n} عنصراً`]]);
  if (ac) h += sec('النشاط الطلابي', [['نسبة التنفيذ', `${ac.pct}% (${ac.ex} من ${ac.tot} حصة)`], [`الأسبوع ${ac.wi + 1}`, `${ac.wkDone} من ${ac.wk} حصة منفّذة${ac.w && ac.w.o ? ' — ' + esc(ac.w.o) : ''}`], ['حصص فات موعدها', ac.lateN ? `${ac.lateN} حصة: ${ac.late.slice(0, 8).map(x => `${esc(x.r.t)} (${x.n})`).join('، ')}` : 'لا يوجد'], ['الالتزام بحد الـ 10%', ac.over ? `${ac.over} تجاوز` : 'ملتزم'], ['صور الشواهد', String(ac.imgs)]]);
  const pl = dashPlan(); if (pl) h += sec('خطة البناء والتحسين', [['المبادرات', `${pl.n} مبادرة`], ['منجزة', String(pl.c.ok || 0)], ['جارية', String(pl.c.run || 0)], ['لم يحن موعدها', String(pl.c.soon || 0)], ['تحتاج متابعة', String((pl.c.none || 0) + (pl.c.late || 0))]]);
  h += sec('حصص الانتظار هذا الأسبوع', [['الإجمالي', `${wt.done} من ${wt.need} حصة مسددة · ${wt.abs} حالة غياب`], ...wt.days.map(d => [esc(dayAr(d.iso)), `${d.abs} غائب · ${d.done} من ${d.need} مسددة`])]);
  h += T([[{ v: '<b>ملاحظات وتوجيهات المدير</b>', al: 'right', bg: LCOL }], [{ v: '&nbsp;', h: '70px' }]]) + sp(10) + sigs([['مدير المدرسة', S.s.principal]]);
  return [h];
}
FORMS.push({ id: 'dashRep', grp: 'خطة الاختبارات', t: 'التقرير الأسبوعي لمدير المدرسة', build: () => dashRepPages() });
UTILS.unshift({ k: 'dash', t: 'لوحة المدير', d: 'مركز القيادة: مؤشرات حية للطلاب والملفات والاختبارات والنشاط وخطة التحسين، وما يحدث اليوم، والتنبيهات والتقرير الأسبوعي', c: '#0b3a46', ic: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM13 3v6h8V3zM3 21h8v-6H3z"/>' });
PAGES.push(UTILS[0]); ALL_TABS.push(['dash', 'لوحة المدير']);
