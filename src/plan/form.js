// 📝 الاستمارة: المجالات الخمسة، التراجع، الطيّ، تنبيه التحديث، ترتيب الإجراءات
/* ===== المجالات الخمسة دائماً (حسب توجيه المشرف): نواتج التعلم · التدريس · التوجيه الطلابي · النشاط الطلابي · التطوير المهني =====
   كل استمارة تشمل المجالات الخمسة؛ المجال الفارغ يُكمَّل آلياً من مبادرة الخطة الأنسب له هذا الأسبوع (المستحقة ← المتأخرة ← الأقل تنفيذاً) */
function fiveMissing(){ return CORE_DOMS.filter(d=>!ROWS.some(r=>r.d===d&&String(r.el||"").trim())); }
function fivePick(d){ const its=SCHOOL.items.filter(it=>it.on!==false&&rowDomain(it)===d); if(!its.length) return null; const k=key(); let A=null; try{ A=fuAll(); }catch(e){}
  const st=it=>{ const p=A&&A.find(x=>x.it===it); return p||{st:"soon",m:{weeks:new Set()},due:[]}; }, due=new Set((typeof schoolDueThisWeek==="function"?schoolDueThisWeek(k):[]));
  const sc=it=>{ const p=st(it); return (due.has(it)?100:0)+(p.st==="late"?60:p.st==="none"?50:p.st==="run"?20:0)-p.m.weeks.size*3; };
  return its.slice().sort((a,b)=>sc(b)-sc(a))[0]; }
function fiveFill(quiet){ if(!SCHOOL.items.length) return 0; const miss=fiveMissing(); let n=0;
  miss.forEach(d=>{ const it=fivePick(d); if(!it) return; let i=ROWS.findIndex(r=>r.d===d); if(i<0){ ROWS.push(newRow(d)); i=ROWS.length-1; } const ls=splitLines(ROWS[i].el||""), l=schoolElLine(it); if(!ls.includes(l)) ls.push(l); ROWS[i].el=ls.join("\n"); ROWS[i].man={}; regenRow(i); n++; });
  ROWS.sort((a,b)=>{ const x=CORE_DOMS.indexOf(a.d), y=CORE_DOMS.indexOf(b.d); return (x<0?99:x)-(y<0?99:y); });
  if(n){ try{ polishRows(ROWS); finishFill(); }catch(e){} renderRows(); renderPrev(); save(); if(!quiet) toast(`✓ اكتملت المجالات الخمسة — أُضيف ${n===1?"مجال واحد":n===2?"مجالان":n+" مجالات"} من خطة المدرسة`); }
  return n; }

/* ↩️ تراجع بعد كل إجراء تلقائي + رسالة ختامية واحدة صحيحة */
function fuSnap(){ return JSON.stringify({R:ROWS,REC}); }
function fuRestore(z){ const o=JSON.parse(z); ROWS=o.R; REC=o.REC; renderRows(); $("#rec").value=REC||""; renderPrev(); save(); try{ renderCompass(); }catch(e){} toast("↩️ أُعيدت الاستمارة كما كانت قبل آخر إجراء"); }
function fuUndo(msg,z,ms){ const t=$("#toast"); t.innerHTML=esc(msg)+' <button type="button" class="tundo">↩️ تراجع</button>'; t.style.pointerEvents="auto"; t.classList.add("on"); clearTimeout(t._t);
  t.querySelector(".tundo").onclick=()=>{ t.classList.remove("on"); t.style.pointerEvents="none"; fuRestore(z); }; t._t=setTimeout(()=>{ t.classList.remove("on"); t.style.pointerEvents="none"; },ms||7000); }
function fuSum(){ const r=ROWS.filter(x=>String(x.el||"").trim()), n=r.reduce((a,x)=>a+splitLines(x.el).length,0), d=new Set(r.map(x=>x.d)).size; return `${n===1?"عنصر واحد":n===2?"عنصران":n<=10?n+" عناصر":n+" عنصراً"} على ${d===5?"المجالات الخمسة":d===1?"مجال واحد":d===2?"مجالين":d+" مجالات"}`; }
{ const _s2=$("#bSmart").onclick; $("#bSmart").onclick=e=>{ const z=fuSnap(); _s2(e); setTimeout(()=>{ fiveFill(true); if(fuSnap()!==z) fuUndo(`✓ الاستمارة جاهزة: ${fuSum()} — راجع «فحص الجودة»`,z); },160); }; }
{ const _sc=supChecks; supChecks=function(){ const out=_sc.apply(this,arguments); if(ROWS.some(r=>String(r.el||"").trim())&&SCHOOL.items.length){ const m=fiveMissing(); if(m.length) out.unshift({i:-1,lv:"bad",fx:"five",msg:`المجالات الخمسة غير مكتملة — ينقص: ${m.join("، ")}.`}); } return out; };
  const _sf=supFix; supFix=function(){ const z=fuSnap(), n=fiveFill(true)+_sf.apply(this,arguments); if(n) setTimeout(()=>fuUndo(`✓ أُصلحت ${n===1?"ملاحظة واحدة":n===2?"ملاحظتان":n+" ملاحظات"} — الاستمارة الآن: ${fuSum()}`,z),0); return n; }; }

{ const _ap=applyPaste; applyPaste=function(){ const z=fuSnap(), r=_ap.apply(this,arguments); setTimeout(()=>{ const m=fiveMissing(), n=fiveFill(true); if(fuSnap()!==z) fuUndo(n?`✓ وُزّع ما لصقته، وأُكمل ${m.length===1?"مجال «"+m[0]+"»":"مجالات: "+m.join("، ")} من الخطة — ${fuSum()}`:`✓ وُزّع ما لصقته: ${fuSum()}`,z,8000); },150); return r; }; }

/* زر تنزيل واحد ظاهر: يختفي زر الشريط السفلي ما دام زر الخطوة ③ ظاهراً على الشاشة */
(function(){ if(!("IntersectionObserver" in window)) return; const mx=$("#mExport"); if(!mx) return; let vis=new Set();
  const io=new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting) vis.add(e.target); else vis.delete(e.target); }); mx.classList.toggle("gd-dup",vis.size>0); },{threshold:.6});
  const scan=()=>$$(".gd-dl").forEach(b=>{ if(!b._io){ b._io=1; io.observe(b); } }); scan(); new MutationObserver(scan).observe(document.body,{childList:true,subtree:true}); })();

/* ترتيب «الإجراءات المنفذة»: الإجراءات أولاً ثم سطر «الشواهد» في آخرها (أوضح للمشرف وللمعلم) */
const evLast=t=>{ const L=String(t||"").split("\n"); const ev=L.filter(l=>/^\s*الشواهد\s*:/.test(l)), pr=L.filter(l=>!/^\s*الشواهد\s*:/.test(l)); return ev.length&&pr.length?pr.concat(ev).join("\n"):t; };
{ const _rr=regenRow; regenRow=function(i){ const r=_rr.apply(this,arguments); try{ if(ROWS[i]&&!(ROWS[i].man||{}).proc) ROWS[i].proc=evLast(ROWS[i].proc); }catch(e){} return r; }; }
{ const _pr=polishRows; polishRows=function(R){ const r=_pr.apply(this,arguments); try{ (R||[]).forEach(x=>{ if(!(x.man||{}).proc) x.proc=evLast(x.proc); }); }catch(e){} return r; }; }

/* الصفحة الرئيسية قصيرة: ما بعد الخطوات الثلاث (البوصلة والمحرر التفصيلي والمعاينة الكاملة) مطوي تحت «الاستمارة التفصيلية»
   ويُفتح تلقائياً عند أي انتقال إليه (تعديل سطر، فحص الجودة، المعاينة، الأوامر الصوتية) — ويُحفظ اختيارك على هذا الجهاز */
(function(){ const KEY="ipf2.deep", bar=$("#deepBar"); if(!bar) return;
  const isOpen=()=>!document.body.classList.contains("deep-off");
  const sum=()=>{ const r=ROWS.filter(x=>String(x.el||"").trim()); if(!r.length) return "فارغة — ابدأ من الخطوة ① أعلاه"; const n=r.reduce((a,x)=>a+splitLines(x.el).length,0), d=new Set(r.map(x=>x.d)).size;
    return `${n===1?"عنصر واحد":n===2?"عنصران":n<=10?n+" عناصر":n+" عنصراً"} على ${d===5?"المجالات الخمسة":d===1?"مجال واحد":d===2?"مجالين":d+" مجالات"} · التعديل سطراً بسطر والبوصلة والمعاينة الكاملة`; };
  const upd=()=>{ const e=bar.querySelector(".db-s"); if(e) e.textContent=sum(); bar.querySelector(".db-c").textContent=isOpen()?"▴":"▾"; };
  function set(open,persist){ document.body.classList.toggle("deep-off",!open); bar.setAttribute("aria-expanded",String(open)); if(persist) try{ localStorage.setItem(KEY,open?"1":"0"); }catch(e){} upd(); if(open) setTimeout(()=>{ try{ growSoon(); }catch(e){} try{ fitPrev(); }catch(e){} },40); }
  const saved=(()=>{ try{ return localStorage.getItem(KEY); }catch(e){ return null; } })();
  set(saved?saved==="1":innerWidth>=1000,false);
  bar.onclick=()=>{ const o=!isOpen(); set(o,true); if(o) setTimeout(()=>bar.scrollIntoView({behavior:"smooth",block:"start"}),60); };
  const inDeep=el=>el&&el.closest&&el.closest("#compass,.tools,#vEdit,#vPrev");
  const _si=Element.prototype.scrollIntoView; Element.prototype.scrollIntoView=function(){ if(!isOpen()&&inDeep(this)) set(true,false); return _si.apply(this,arguments); };
  const _fo=HTMLElement.prototype.focus; HTMLElement.prototype.focus=function(){ if(!isOpen()&&inDeep(this)) set(true,false); return _fo.apply(this,arguments); };
  const _sv=setView; setView=function(){ if(!isOpen()) set(true,false); return _sv.apply(this,arguments); };
  const _rp=renderPrev; renderPrev=function(){ const r=_rp.apply(this,arguments); try{ upd(); }catch(e){} return r; };
  window.IPF_DEEP=set; })();

