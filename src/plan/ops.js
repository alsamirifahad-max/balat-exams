// 🧭 الخطة التشغيلية: جدول البرامج والمبادرات + الخيط الذهبي + شواهد التنفيذ المرنة + التوصيات المفتوحة
/* ================= 🧭 الخطة التشغيلية والخيط الذهبي =================
   سلسلة واحدة: برامج الخطة ← الاستمارات الأسبوعية ← شواهد التنفيذ ← الأثر. كل الأرقام من الاستمارات المحفوظة وخطة المدرسة
   والصور الحقيقية في «الشواهد» — لا رقم ولا صورة مخترعة. الإعدادات في ST.ops فتُزامن وتُحفظ في النسخة الاحتياطية مع بيانات المدرسة. */
const OPS=()=>{ ST.ops=ST.ops||{}; const o=ST.ops; o.p=o.p||{}; o.g=o.g||{}; o.c=o.c||{}; return o; };
let OPS_TAB="rd", OPS_K=null, OPS_NC=0, OPS_W=0, OPS_F="all", OPS_OPEN="", OPS_PVK="";
const opsSave=()=>{ try{ saveSet(); }catch(e){} };
const opsNW=(n,one,two,few,many)=>n===1?one:n===2?two:n>=3&&n<=10?n+" "+few:n+" "+many;
const opsE=s=>esc(String(s==null?"":s));
const opsSch=()=>{ const s=String(ST.school||"").trim(); return s?(/^مدرس|^ثانوي|^مجمع/.test(s)?s:"مدرسة "+s+(ST.stage?" "+ST.stage:"")):""; };
/* ترويسة موحّدة بطابع نماذج الوزارة (الشريط الأخضر الداكن) */
function opsHead(t,sub){ if(OPS_W) return `<div class="hd">${LOGO?`<img src="${LOGO.url}" alt="">`:""}<div class="ttl">${opsE(t||"شاهد تنفيذ")}<div>${opsE(opsSch())}${sub?" · "+opsE(sub):""}</div></div></div>`; return `<div class="ops-hd"><div class="ops-hr"><b>المملكة العربية السعودية</b><b>وزارة التعليم</b><b>${opsE(ST.edu||"الإدارة العامة للتعليم بمحافظة جدة")}</b><b>${opsE(opsSch())}</b></div>${LOGO?`<img src="${LOGO.url}" alt="">`:`<div class="ops-moe">وزارة التعليم<small>Ministry of Education</small></div>`}</div>${t?`<div class="ops-tt">${opsE(t)}</div>`:""}${sub?`<div class="ops-st">${opsE(sub)}</div>`:""}`; }
const opsFoot=(i,n)=>OPS_W?"":`<div class="ops-ft"><span>${opsE(opsSch())} · 1448هـ</span><span>صفحة ${i} من ${n}</span></div>`;
const opsStd=t=>{ try{ const s=[...stdOfLine(t||"")][0]; if(s){ const [g,x]=s.split("|"); return {g,s:x}; } }catch(e){} return {g:"",s:""}; };
const opsBen=t=>{ t=norm(t||""); return /ذوي الاعاق|ذوي الهمم|التربيه الخاصه/.test(t)?"المتعلمون من ذوي الإعاقة":/ولي الامر|اولياء|الاسر|اسره|الاباء/.test(t)?"أولياء الأمور":/معلم|منسوب|الكادر|الموظف/.test(t)&&!/طالب|طلاب|متعلم/.test(t)?"المعلمون":/طالب|طلاب|متعلم/.test(t)?"المتعلمون":"منسوبو المدرسة"; };
function opsWeeks(keys){ const by={1:[],2:[]}; (keys||[]).forEach(k=>{ const [t,w]=String(k).split("-").map(Number); if(by[t]) by[t].push(w); });
  const rng=a=>{ a=[...new Set(a)].sort((x,y)=>x-y); const o=[]; let s=null,p=null; a.forEach(x=>{ if(s===null){ s=p=x; } else if(x===p+1) p=x; else { o.push(s===p?s:s+"–"+p); s=p=x; } }); if(s!==null) o.push(s===p?s:s+"–"+p); return o.join("، "); };
  const tr=[by[1].length?"الأول":"",by[2].length?"الثاني":""].filter(Boolean);
  return {term:tr.length===2?"الأول والثاني":tr[0]||"—",wk:[by[1].length?(tr.length===2?"ف1: ":"")+rng(by[1]):"",by[2].length?(tr.length===2?"ف2: ":"")+rng(by[2]):""].filter(Boolean).join(" · ")||"—"}; }

/* ---------- 📋 برامج ومبادرات ومشاريع الخطة التشغيلية ---------- */
/* المسؤول الفعلي: من الخطة، وإلا من «لجان المدرسة» في الاستمارات التي نُفّذ فيها البرنامج */
function opsCommMap(){ const M={}; try{ Object.values(fuDB()).forEach(v=>((v&&v.rows)||[]).forEach(r=>{ if(!String(r.comm||"").trim()) return; splitLines(r.el||"").forEach(l=>{ let it=null; try{ it=schoolItemFor(l,r.d); }catch(e){} if(it&&!M[it.id]) M[it.id]=r.comm; }); })); }catch(e){} return M; }
function opsRows(){ let A=[]; try{ A=fuAll(); }catch(e){ A=[]; } const CM=opsCommMap();
  return A.map((P,i)=>{ const it=P.it, o=OPS().p[fuK(it)]||{}, txt=[it.el,it.need,it.proc,it.comm].join(" "), sd=opsStd((it.el||"")+" "+(it.need||""));
    const cm=String(it.comm||CM[it.id]||"").split(/\s*[\/،,+؛]\s*|\n/).map(x=>x.trim()).filter(Boolean), sched=(P.keys&&P.keys.length?P.keys:[...P.done]);
    const gk=(sd.g||it.dplan||it.d||"أخرى")+"|"+String(it.goal||"").trim().slice(0,90), G=OPS().g[gk]||{};
    return { P, it, i, gk, dg:sd.g||it.dplan||it.d||"", ds:sd.s||it.need||"", sg:G.sg||"", og:G.og||"",
      goal:String(it.goal||"").trim(), el:String(schoolElLine(it)||it.el||"").split("\n")[0].trim(), ben:o.ben||opsBen(txt), fin:o.fin!=null?!!o.fin:/مكافا|شراء|تكلف|ميزاني|مالي|جوائز|هدايا|تمويل/.test(norm(txt)),
      meth:o.meth||it.meth||(cleanLines(it.proc||"")[0]||"").replace(/[.،؛]\s*$/,"").slice(0,70), lead:o.lead||cm[0]||"", sup2:o.sup2!=null?o.sup2:cm.slice(1,3).join(" / "),
      ind:o.ind||it.target||"", when:opsWeeks(sched) }; }); }
function opsGroups(R){ const M=new Map(); R.forEach(r=>{ if(!M.has(r.gk)) M.set(r.gk,{gk:r.gk,dg:r.dg,sg:r.sg,og:r.og||r.goal,R:[]}); M.get(r.gk).R.push(r); });
  return [...M.values()].map(g=>Object.assign(g,{ds:[...new Set(g.R.map(r=>r.ds).filter(Boolean))].join("، ")})); }
function opsTblPages(){ const R=opsRows(); if(!R.length) return []; const G=opsGroups(R), pages=[], PER=9; let cur=[], used=0, n=0;
  const hdr=`<tr><th rowspan="2" style="width:4%">م</th><th rowspan="2" style="width:17%">اسم البرنامج / المشروع</th><th colspan="2">زمن التنفيذ</th><th rowspan="2" style="width:10%">المستهدفون</th><th colspan="2">المتطلبات</th><th rowspan="2" style="width:11%">أسلوب التنفيذ</th><th colspan="2">مسؤول التنفيذ</th><th rowspan="2" style="width:13%">مؤشر الإنجاز</th></tr><tr><th style="width:7%">الفصل</th><th style="width:8%">الأسبوع</th><th style="width:5%">مالية</th><th style="width:5%">غير مالية</th><th style="width:10%">رئيس</th><th style="width:10%">مساند</th></tr>`;
  const gh=(g,cont)=>{ const own=!!(g.sg||g.og); return `<table class="ops-g"><tr><th>${own?"الهدف الاستراتيجي":"مجال التقويم المدرسي"}</th><td>${opsE(own?g.sg||g.dg:g.dg)}${cont?" <small>(تابع)</small>":""}</td></tr><tr><th class="l">${own?"الهدف التشغيلي":"المعيار / العنصر"}</th><td class="l">${opsE(own?g.og||g.ds:g.ds)}</td></tr></table>`; };
  const flush=()=>{ if(cur.length) pages.push(cur.join("")); cur=[]; used=0; };
  G.forEach(g=>{ let rows=g.R.slice(), cont=false;
    while(rows.length){ if(used>=PER-2) flush(); const take=rows.splice(0,Math.max(1,PER-used-1));
      cur.push(gh(g,cont)+`<table class="ops-t">${hdr}${take.map(r=>{ n++; return `<tr><td class="n">${n}</td><td class="r">${opsE(r.el)}</td><td>${opsE(r.when.term)}</td><td>${opsE(r.when.wk)}</td><td>${opsE(r.ben)}</td><td>${r.fin?"✓":""}</td><td>${r.fin?"":"✓"}</td><td>${opsE(r.meth)}</td><td>${opsE(r.lead)}</td><td>${opsE(r.sup2)}</td><td>${opsE(r.ind)}</td></tr>`; }).join("")}</table>`);
      used+=take.length+1.6; cont=true; if(rows.length) flush(); } });
  flush(); return pages.map((p,i)=>`${opsHead(i?"":"برامج ومبادرات ومشاريع الخطة التشغيلية",i?"":"العام الدراسي 1448هـ")}<div class="ops-body">${p}</div>${opsFoot(i+1,pages.length)}`); }
function opsTblV(){ const R=opsRows(); if(!R.length) return `<div class="ops-empty">📋 ارفع خطة المدرسة من «🏫 التقويم الخاص» أولاً — يُبنى منها جدول البرامج تلقائياً، ويُملأ زمن التنفيذ من أسابيعها.</div>`;
  const G=opsGroups(R);
  return `<p class="sub" style="margin:0 0 8px">مرتب حسب المجال والمعيار. اكتب الهدف الاستراتيجي والتشغيلي من خطتكم فيظهر بصيغة النموذج، والمس أي برنامج لتعديل خاناته.</p>${G.map(g=>`<div class="ops-grp"><div class="ops-gh"><div><small>${g.sg?"الهدف الاستراتيجي":"المجال"}</small><b>${opsE(g.sg||g.dg||"—")}</b></div><div><small>${g.og?"الهدف التشغيلي":"المعيار / العنصر"}</small><b>${opsE(g.og||g.ds||"—")}</b></div><button class="btn sm" data-og="${opsE(g.gk)}">✏️ الأهداف</button></div>
    ${OPS_OPEN==="g:"+g.gk?`<div class="ops-ed"><label>الهدف الاستراتيجي<input class="in" data-gf="sg" data-gk="${opsE(g.gk)}" value="${opsE(g.sg)}" placeholder="مثال: ضمان وصول التعليم للجميع"></label><label>الهدف التشغيلي<input class="in" data-gf="og" data-gk="${opsE(g.gk)}" value="${opsE(g.og)}" placeholder="مثال: وضع خطط استيعابية تضمن تعليم جميع الطلاب"></label></div>`:""}
    ${g.R.map(r=>{ const k=fuK(r.it), op=OPS_OPEN==="p:"+k; return `<div class="ops-pr${op?" on":""}"><button class="ops-prh" data-op="${opsE(k)}"><span class="ops-no">${r.it.no||r.i+1}</span><b>${opsE(r.el)}</b><small>${opsE(r.when.term)} · ${opsE(r.when.wk)} · ${opsE(r.lead||"—")}</small></button>
      ${op?`<div class="ops-ed">${[["ben","المستهدفون",r.ben],["meth","أسلوب التنفيذ",r.meth],["lead","المسؤول الرئيس",r.lead],["sup2","المساند",r.sup2],["ind","مؤشر الإنجاز",r.ind]].map(([f,l,v])=>`<label>${l}<input class="in" data-pf="${f}" data-pk="${opsE(k)}" value="${opsE(v)}"${f==="ind"?' placeholder="مثال: خطة مكتملة 100%"':""}></label>`).join("")}<label class="ops-chk"><input type="checkbox" data-pf="fin" data-pk="${opsE(k)}"${r.fin?" checked":""}> يحتاج متطلبات مالية</label></div>`:""}</div>`; }).join("")}</div>`).join("")}`; }

/* ---------- 🧵 الخيط الذهبي: مخطط ← منفذ ← موثق ← أثر ---------- */
function opsThread(){ let A=[]; try{ A=fuAll(); }catch(e){} return A.map(P=>{ let K=null; try{ K=fuKpi(P.it,A); }catch(e){}
  const pl=P.keys.length, ex=P.done.length, ev0=P.m.ev||0, pfv=ev0||!ex?0:opsPfDoc(P), ev=ev0+pfv, ms=!!(K&&K.post!=null), ok=!!(K&&K.res===true);
  const gap=P.due.length&&!ex?"exe":ex&&!ev?"doc":ex&&!ms?"imp":null;
  return {P,K,pl,ex,ev,pfv,ms,ok,gap,full:ex>0&&ev>0&&ms}; }); }
/* صور ملف الإنجاز المعتمدة في بطاقات أسابيع تنفيذ البرنامج تُحسب توثيقاً له */
function opsPfDoc(P){ if(!pfxOn()) return 0; let n=0; try{ P.done.forEach(k=>opsCardsOf(k).forEach(c=>{ if(!c.on) return; let it=null; try{ it=schoolItemFor(c.l,c.d); }catch(e){} if(it&&it.id===P.it.id) n+=c.ph.filter(e=>e.pf).length; })); }catch(e){} return n; }
function opsPlanNotes(){ const out=[], CMx=(()=>{ try{ return opsCommMap(); }catch(e){ return {}; } })(); (typeof fuItems==="function"?fuItems():[]).forEach(it=>{ const o=OPS().p[fuK(it)]||{}, ind=o.ind||it.target||"", nm=String(schoolElLine(it)||it.el||"").split("\n")[0].slice(0,60);
    if(!ind.trim()) out.push(["warn",`«${nm}»: لا يوجد مؤشر إنجاز — اكتبه في جدول البرامج.`]);
    else if(!/\d|٪|%/.test(AR_DIG(ind))) out.push(["tip",`«${nm}»: المؤشر «${ind.slice(0,40)}» بلا رقم — أضف نسبة أو عدداً ليكون قابلاً للقياس.`]);
    if(!String(o.lead||it.comm||(CMx[it.id]||"")).trim()) out.push(["warn",`«${nm}»: لم يُحدد المسؤول عن التنفيذ.`]);
    let s=null; try{ s=itemWeeks(it); }catch(e){} if(!s||!s.keys||!s.keys.length) out.push(["tip",`«${nm}»: بلا مدة تنفيذ مجدولة — اكتب المدة في الخطة ليُتابع موعده.`]); }); return out; }
function opsThreadV(){ const L=opsThread(); if(!L.length) return `<div class="ops-empty">🧵 ارفع خطة المدرسة من «🏫 التقويم الخاص» ليظهر الخيط الذهبي لكل برنامج.</div>`;
  const c={all:L.length,exe:L.filter(x=>x.gap==="exe").length,doc:L.filter(x=>x.gap==="doc").length,imp:L.filter(x=>x.gap==="imp").length,full:L.filter(x=>x.full).length};
  const F=OPS_F==="all"?L:OPS_F==="full"?L.filter(x=>x.full):L.filter(x=>x.gap===OPS_F), N=opsPlanNotes();
  const node=(on,lab,val,cls)=>`<span class="ops-nd ${on?cls||"ok":"no"}"><b>${lab}</b><small>${val}</small></span>`;
  const act={exe:"مستحق ولم يظهر في أي استمارة — أدرجه في استمارة هذا الأسبوع.",doc:"نُفّذ بلا صورة — أضف صور الشاهد من «📷 الشواهد» في أسبوع تنفيذه.",imp:"نُفّذ ووُثّق، بقي قياس أثره — أدخل القياس من «📈 متابعة الخطة» ← الأثر."};
  return `<div class="ops-kpis">${[["all","كل البرامج",c.all,"#0f4c5c"],["full","مكتمل السلسلة",c.full,"#15803d"],["exe","فجوة تنفيذ",c.exe,"#b91c1c"],["doc","فجوة توثيق",c.doc,"#c2410c"],["imp","فجوة أثر",c.imp,"#a16207"]].map(([k,l,v,col])=>`<button class="ops-kp${OPS_F===k?" on":""}" data-of="${k}" style="--c:${col}"><b>${v}</b><small>${l}</small></button>`).join("")}</div>
  <div class="ops-th">${F.map(x=>{ const P=x.P, K=x.K, nm=String(schoolElLine(P.it)||P.it.el||"").split("\n")[0];
    const kv=K&&K.post!=null?`${K.pre!=null?K.pre+" ← ":""}${K.post}${K.mode==="num"?"":"%"}${K.tv!=null?" (المستهدف "+K.tv+(K.mode==="num"?"":"%")+")":""}`:"لم يُقس";
    return `<div class="ops-tc${x.gap?" g-"+x.gap:x.full?" g-full":""}"><div class="ops-tch"><span class="ops-no">${P.it.no||"•"}</span><b>${opsE(nm)}</b><em class="${(FU_ST[P.st]||[])[1]||""}">${(FU_ST[P.st]||["—"])[0]}</em></div>
      <div class="ops-pipe">${node(x.pl>0,"مخطط",x.pl?opsWeeks(P.keys).wk:"بلا جدولة")}<i>←</i>${node(x.ex>0,"منفذ",x.ex?opsNW(x.ex,"أسبوع واحد","أسبوعان","أسابيع","أسبوعاً"):"لم يُنفذ")}<i>←</i>${node(x.ev>0,"موثق",x.ev?opsNW(x.ev,"شاهد واحد","شاهدان","شواهد","شاهداً")+(x.pfv?" 📁":""):"بلا شاهد")}<i>←</i>${node(x.ms,"أثر",kv,x.ok?"ok":"mid")}</div>
      ${x.gap?`<p class="ops-act">💡 ${act[x.gap]}</p>`:""}</div>`; }).join("")||'<p class="sub">لا توجد برامج بهذه التصفية ✓</p>'}</div>
  ${N.length?`<details class="ops-notes"${N.some(n=>n[0]==="warn")?" open":""}><summary>🩺 ملاحظات على صياغة الخطة (${N.length})</summary>${N.map(n=>`<div class="qi ${n[0]}"><span class="ic">${n[0]==="warn"?"⚠️":"💡"}</span><span>${opsE(n[1])}</span></div>`).join("")}</details>`:""}`; }
function opsThreadPages(){ const L=opsThread(); if(!L.length) return []; const P=[], per=12; for(let i=0;i<L.length;i+=per) P.push(L.slice(i,i+per));
  const yes=(b,t)=>b?`<span style="color:#15803d;font-weight:800">✓ ${opsE(t)}</span>`:`<span style="color:#9ca3af">—</span>`;
  return P.map((ch,pi)=>`${opsHead(pi?"":"الخيط الذهبي لتنفيذ برامج الخطة",pi?"":"من التخطيط إلى التنفيذ والتوثيق والأثر — العام الدراسي 1448هـ")}<div class="ops-body"><table class="ops-t"><tr><th style="width:4%">م</th><th style="width:30%">البرنامج</th><th>مخطط</th><th>منفذ</th><th>موثق</th><th>الأثر</th><th style="width:11%">الحالة</th></tr>${ch.map((x,j)=>{ const K=x.K;
    return `<tr><td class="n">${pi*per+j+1}</td><td class="r">${opsE(String(schoolElLine(x.P.it)||x.P.it.el||"").split("\n")[0])}</td><td>${yes(x.pl,opsWeeks(x.P.keys).wk)}</td><td>${yes(x.ex,opsNW(x.ex,"أسبوع واحد","أسبوعان","أسابيع","أسبوعاً"))}</td><td>${yes(x.ev,opsNW(x.ev,"شاهد واحد","شاهدان","شواهد","شاهداً"))}</td><td>${K&&K.post!=null?`<b>${K.pre!=null?K.pre+" ← ":""}${K.post}${K.mode==="num"?"":"%"}</b>`:"—"}</td><td>${(FU_ST[x.P.st]||["—"])[0]}</td></tr>`; }).join("")}</table></div>${opsFoot(pi+1,P.length)}`); }

/* ---------- 📷 شاهد التنفيذ (مرن: يُضاف أو يُخفى لكل عنصر، ويُرفق بالاستمارة اختيارياً) ---------- */
const opsCk=l=>norm(l).slice(0,70);
/* هدف الشاهد من صياغة المؤشر: «تدعم المدرسة…» ← «الإسهام في أن تدعم المدرسة…»، و«تكافؤ فرص التعلم» ← «تعزيز تكافؤ فرص التعلم» */
const opsGoal=l=>{ const n=norm(l); return /^[تي]\S+\s+(ال)?(مدرس|معلم|طلاب|طالب|اسر|اداره|قياد|منسوب)/.test(n)?"الإسهام في أن "+l:/^(تعزيز|تحسين|رفع|تطوير|دعم|تنميه|تفعيل|بناء|اعداد|متابعه)/.test(n)?l:"تعزيز "+l; };
function opsWeekRows(k){ const src=(k===key())?{rows:ROWS}:DB[k]; return ((src&&src.rows)||[]).filter(r=>String(r.el||"").trim()); }
/* ---------- 📁 جسر ملف الإنجاز: قراءة فقط — لا كتابة ولا حذف ولا نسخ في ملف الإنجاز إطلاقاً ----------
   يقرأ فهرس صور الخزانة من حالة الموقع المحفوظة، والصورة نفسها من مخزنها عند الحاجة فقط (مصغّرة في الذاكرة، لا تُحفظ في أي مكان) */
const PFX={m:null,at:0,raw:0,db:null,th:null,bl:{}};
const pfxOn=()=>OPS().pfOn!==false;
function pfxMeta(){ const now=Date.now(); if(PFX.m!==null&&now-PFX.at<4000) return PFX.m; PFX.at=now; let raw=""; try{ raw=localStorage.getItem("balat-exams-v1")||""; }catch(e){}
  if(raw.length===PFX.raw&&PFX.m!==null) return PFX.m; PFX.raw=raw.length; PFX.m=false; if(!raw) return PFX.m;
  try{ const P=(JSON.parse(raw)||{}).port; if(P&&Array.isArray(P.files)&&Array.isArray(P.doms)){ const img=f=>f&&f.id&&(/^image\/(jpe?g|png|webp|gif)$/i.test(f.type||"")||(!f.type&&/\.(jpe?g|png|webp|gif)$/i.test(f.name||"")));
    PFX.m={doms:P.doms.map(d=>({id:d.id,t:d.t||"",pr:(d.pr||[]).map(x=>typeof x==="string"?x:(x&&x.t)||"")})),files:P.files.filter(img).map(f=>({id:f.id,n:f.name||"",dom:f.dom,prog:f.prog,dt:+f.dt||0,lm:+f.lm||0,up:!!f.up}))}; } }catch(e){ PFX.m=false; }
  return PFX.m; }
addEventListener("storage",e=>{ if(e.key==="balat-exams-v1"){ PFX.at=0; PFX.raw=-1; } });
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible"){ PFX.at=0; } });
function pfxDB(){ if(!PFX.db) PFX.db=new Promise((res,rej)=>{ const o=indexedDB.open("port-files",1); o.onupgradeneeded=()=>{ if(!o.result.objectStoreNames.contains("f")) o.result.createObjectStore("f"); }; o.onsuccess=()=>res(o.result); o.onerror=()=>rej(o.error); }).catch(()=>null); return PFX.db; }
async function pfxGet(k){ const d=await pfxDB(); if(!d) return null; return new Promise(r=>{ try{ const q=d.transaction("f","readonly").objectStore("f").get(k); q.onsuccess=()=>r(q.result||null); q.onerror=()=>r(null); }catch(e){ r(null); } }); }
async function pfxThumbs(){ if(PFX.th) return PFX.th; const t=await pfxGet("__thumbs"); PFX.th=t&&typeof t==="object"?t:{}; return PFX.th; }
async function pfxBlob(id){ if(PFX.bl[id]) return PFX.bl[id]; const m=pfxMeta(), f=m&&m.files.find(x=>x.id===id); let b=await pfxGet(id);
  if(!b&&f&&f.up&&navigator.onLine){ try{ const r=await fetch("/api/sync?pf="+encodeURIComponent(id)); if(r.ok&&/image/.test(r.headers.get("content-type")||"")) b=await r.blob(); }catch(e){} }
  if(!b) return null; try{ const s=await evShrink(b); if(s&&s.b) b=s.b; }catch(e){} return PFX.bl[id]=b; }
{ const _eb=evBlob; evBlob=async function(id){ return String(id).startsWith("pf:")?pfxBlob(String(id).slice(3)):_eb.apply(this,arguments); }; }
const pfxTok=s=>new Set(norm(s).split(" ").map(w=>w.replace(/^(وال|بال|فال|كال|لل|ال)/,"").replace(/(ات|ين|ون|يه|ه|ي)$/,"")).filter(w=>w.length>2).map(w=>w.slice(0,5)));
const PFX_STOP=new Set(["متابع","تنفيذ","برنام","خلال","الطل","طلاب","مدرس","تعزيز","تفعيل","رصد","توثيق","شواه","شاهد"].map(w=>w.slice(0,5)));
function pfxDom(m,d){ const n=norm(d||""); if(!n) return null; return m.doms.find(x=>norm(x.t)===n)||m.doms.find(x=>{ const t=norm(x.t); return t&&(t.includes(n)||n.includes(t)); })||null; }
/* مطابقة صور الخزانة لعناصر أسبوع واحد: المجال شرط، ثم تاريخ التصوير داخل الأسبوع، ثم تقارب الكلمات؛ وكل صورة تذهب لعنصر واحد فقط (الأنسب) */
const PFX_WK={};
function pfxWeek(k,items){ const m=pfxOn()&&pfxMeta(); if(!m||!m.files.length) return {}; const [t,w]=String(k).split("-").map(Number), x=weekOf(t,w); if(!x||!x.gs) return {};
  const sig=k+"|"+PFX.raw+"|"+items.map(i=>i.ck).join(","); if(PFX_WK[k]&&PFX_WK[k].sig===sig) return PFX_WK[k].r;
  const a=new Date(x.gs+"T00:00:00").getTime(), b=a+7*864e5, out={};
  m.files.forEach(f=>{ const inE=f.dt&&f.dt>=a&&f.dt<b, inL=!f.dt&&f.lm&&f.lm>=a&&f.lm<b; let best=null;
    items.forEach(it=>{ const D=pfxDom(m,it.d); if(!D||D.id!==f.dom) return; const TL=pfxTok(it.l), TP=pfxTok(it.p||""); let kw=0, kp=0; pfxTok(f.n+" "+(D.pr[f.prog]||"")).forEach(z=>{ if(PFX_STOP.has(z)) return; if(TL.has(z)) kw++; else if(TP.has(z)) kp++; }); kw+=Math.floor(kp/2);
      const sc=(inE?10:inL?4:0)+kw*3+kp; if(!(inE||inL||kw>=2)) return; if(!best||sc>best.sc) best={ck:it.ck,sc,strong:!!inE&&(kw>=1||items.filter(j=>{ const Dj=pfxDom(m,j.d); return Dj&&Dj.id===f.dom; }).length===1)}; });
    if(best) (out[best.ck]=out[best.ck]||[]).push({id:"pf:"+f.id,pf:1,strong:best.strong,sc:best.sc,el:"",cap:""}); });
  Object.values(out).forEach(L=>L.sort((p,q)=>q.sc-p.sc)); PFX_WK[k]={sig,r:out}; return out; }
/* عنوان البطاقة: خطوة الإجراء الأقرب لنص العنصر نفسه (لا أول خطوة في الصف دائماً) */
function opsBestStep(steps,l){ if(!steps.length) return ""; const T=pfxTok(l); let b=steps[0], bs=-1; steps.forEach(z=>{ let n=0; pfxTok(z).forEach(w=>{ if(T.has(w)&&!PFX_STOP.has(w)) n++; }); if(n>bs){ bs=n; b=z; } }); return b; }
function opsCardsOf(k){ const [t,w]=String(k).split("-").map(Number), x=weekOf(t,w); if(!x) return []; const out=[], C=OPS().c[k]||{};
  const its=[]; opsWeekRows(k).forEach(r=>splitLines(r.el||"").forEach(l=>{ l=stripNo(l).trim(); if(l.length>=4) its.push({ck:opsCk(l),l,d:r.d,p:r.proc||""}); })); const PM=pfxWeek(k,its);
  opsWeekRows(k).forEach((r,ri)=>splitLines(r.el||"").forEach(l=>{ l=stripNo(l).trim(); if(l.length<4) return; const ck=opsCk(l), o=C[ck]||{};
    const all=evList(k).filter(e=>evNz(e.el)===evNz(l)), own=all.length?all:(splitLines(r.el||"").length===1?evOfRow(r,k):[]), pfs=PM[ck]||[], rowEv=own.concat(pfs);
    const ch=(o.ph||[]).map(id=>rowEv.find(e=>e.id===id)).filter(Boolean), ph=(ch.length?ch:(own.length?own:pfs.filter(e=>e.strong))).slice(0,4);
    const steps=cleanLines(r.proc||"").filter(s=>!/^الشواهد/.test(s)).map(s=>s.replace(/[.،؛]\s*$/,"")).slice(0,4);
    let it=null; try{ it=schoolItemFor(l,r.d); }catch(e){} let K=null; try{ if(it) K=fuKpi(it); }catch(e){}
    const imp=o.im!=null?o.im:(K&&K.post!=null?`${K.ind?K.ind+": ":""}${K.pre!=null?K.pre+(K.mode==="num"?"":"%")+" ← ":""}${K.post}${K.mode==="num"?"":"%"}`:"");
    const sd=opsStd(l), cm=String(r.comm||"").split(/\s*[\/،,+]\s*|\n/).map(s=>s.trim()).filter(Boolean);
    out.push({k,t,w,x,r,ri,l,ck,o,ev:rowEv,own,pfs,ph, on:o.on!=null?!!o.on:ph.length>0,
      ttl:o.tt||(opsBestStep(steps,l)||l).slice(0,110), d:r.d, g:sd.g, s:sd.s, dt:o.dt!=null?o.dt:(x.h[0]+" هـ"), pl:o.pl||"", ben:o.ben||opsBen([l,r.proc].join(" ")),
      gl:o.gl!=null?o.gl:opsGoal(l), st:o.st!=null?o.st:(o.tt?steps:(steps.length>1?steps.filter(z=>z!==opsBestStep(steps,l)):steps)).join("\n"), im:imp, ex:o.ex!=null?o.ex:(cm[0]||""), }); })); return out; }
function opsCardHTML(c){ const gl=String(c.gl||"").split("\n").map(s=>s.trim()).filter(Boolean), st=String(c.st||"").split("\n").map(s=>s.trim()).filter(Boolean).slice(0,6), ph=c.ph||[];
  const meta=[["📅","التاريخ",c.dt],["📍","المكان",c.pl],["👥","المستهدفون",c.ben]].filter(m=>String(m[2]||"").trim());
  const img=e=>{ const u=(typeof EVX!=="undefined"&&EVX.url&&EVX.url[e.id])||""; return `<figure>${u?`<img src="${u}" alt="">`:`<div class="ops-ph0">📷</div>`}${e.cap?`<figcaption>${opsE(e.cap)}</figcaption>`:""}</figure>`; };
  return `${opsHead("","")}<div class="ops-cb">${OPS_W?"":`<div class="ops-ban"><span>شاهد تنفيذ</span></div>`}<div class="ops-ctt">${opsE(c.ttl)}</div>
    <div class="ops-ind"><span class="ops-il">المؤشر</span><div><b>${opsE(c.l)}</b><small>${c.g?`المجال: ${opsE(c.g)}`:`المجال: ${opsE(c.d)}`}${c.s?`&nbsp;&nbsp;&nbsp; المعيار: ${opsE(c.s)}`:""}</small></div></div>
    ${meta.length?`<div class="ops-meta">${meta.map(m=>`<div><span>${m[0]} ${m[1]}</span><b>${opsE(m[2])}</b></div>`).join("")}</div>`:""}
    <div class="ops-cols"><div class="ops-cr">${gl.length?`<fieldset><legend>🎯 الأهداف</legend>${gl.map(g=>`<p class="ops-b">${opsE(g)}</p>`).join("")}</fieldset>`:""}
      ${st.length?`<fieldset><legend>📋 آلية التنفيذ</legend><div class="ops-steps">${st.map((s,i)=>`<p><i>${i+1}</i>${opsE(s)}</p>`).join("")}</div></fieldset>`:""}
      ${String(c.im||"").trim()?`<div class="ops-imp"><span>الأثر</span><b>${opsE(c.im)}</b></div>`:""}</div>
      ${ph.length?`<div class="ops-cl"><fieldset><legend>🖼 صور الشواهد</legend><div class="ops-ph n${ph.length}">${ph.map(img).join("")}</div></fieldset></div>`:""}</div>
    <div class="ops-sig"><div><span>اسم المنفذ</span><b>${opsE(c.ex||"")}</b></div><div><span>مدير المدرسة</span><b>${opsE(ST.principal||"")}</b></div></div></div>`; }
async function opsHydrate(cards){ for(const c of cards) for(const e of (c.ph||[])){ try{ await evURL(e.id); }catch(x){} } }
function opsCardsV(){ const ks=[...new Set([key(),...savedKeys()])].filter(k=>{ const [t,w]=k.split("-").map(Number); return weekOf(t,w); }).sort((a,b)=>{ const [a1,a2]=a.split("-").map(Number),[b1,b2]=b.split("-").map(Number); return b1-a1||b2-a2; });
  if(!OPS_K||!ks.includes(OPS_K)) OPS_K=key(); const L=opsCardsOf(OPS_K), on=L.filter(c=>c.on).length, o=OPS();
  return `<div class="ops-cfg"><label class="ops-sw"><input type="checkbox" data-evon${o.evOn?" checked":""}><span></span><b>إرفاق شواهد التنفيذ مع الاستمارة عند التنزيل والطباعة</b></label><small>${o.evOn?"مُفعّل: تُضاف بطاقات العناصر المفعّلة بعد استمارة كل أسبوع في PDF والطباعة.":"غير مُفعّل: الاستمارة تخرج كما هي دون بطاقات — ويمكنك طباعة البطاقات منفصلة من هنا."}</small></div>
  ${(()=>{ const m=pfxMeta(), n=L.reduce((a,c)=>a+c.pfs.length,0); if(!m||!m.files.length) return ""; return `<div class="ops-cfg pfx"><label class="ops-sw"><input type="checkbox" data-pfon${pfxOn()?" checked":""}><span></span><b>📁 ربط صور ملف الإنجاز</b></label><small>${pfxOn()?(n?`${opsNW(n,"صورة مطابقة","صورتان مطابقتان","صور مطابقة","صورة مطابقة")} لهذا الأسبوع (حسب المجال وتاريخ التصوير) — تظهر بعلامة 📁 ويمكنك اختيارها أو إزالتها. ملف الإنجاز يبقى كما هو دون أي تغيير.`:"لا توجد صور في الخزانة تطابق عناصر هذا الأسبوع (المجال وتاريخ التصوير). ملف الإنجاز يبقى كما هو دون أي تغيير."):"الربط متوقف — البطاقات تستخدم صور الخطة فقط."}</small></div>`; })()}
  <div class="ops-wk"><label>الأسبوع <select class="in" data-opk>${ks.map(k=>{ const [t,w]=k.split("-").map(Number); return `<option value="${k}"${k===OPS_K?" selected":""}>${CAL[t].name} — الأسبوع ${w}${k===key()?" (الحالي)":""}</option>`; }).join("")}</select></label><span class="ops-cnt">${on} من ${L.length} مُفعّلة</span></div>
  ${L.length?`<div class="acts" style="justify-content:flex-start;margin:6px 0 10px"><button class="btn pri" data-oc="pdf"${on?"":" disabled"}>⬇️ PDF لبطاقات الأسبوع</button><button class="btn" data-oc="print"${on?"":" disabled"}>🖨️ طباعة</button><button class="btn" data-oc="word"${on?"":" disabled"}>📄 Word</button></div>`:""}
  ${L.map((c,i)=>{ const op=OPS_OPEN==="c:"+c.ck; return `<div class="ops-card${c.on?" on":""}"><div class="ops-ch"><label class="ops-sw sm"><input type="checkbox" data-con="${opsE(c.ck)}"${c.on?" checked":""}><span></span></label><div class="ops-chb"><b>${opsE(c.l)}</b><small>${opsE(c.d)} · ${c.own.length?`📷 ${opsNW(c.own.length,"صورة واحدة","صورتان","صور","صورة")}`:""}${c.own.length&&c.pfs.length?" · ":""}${c.pfs.length?`📁 ${opsNW(c.pfs.length,"صورة","صورتان","صور","صورة")} من ملف الإنجاز`:""}${c.ev.length?"":"بلا صور — أضفها من «📷 الشواهد» أو خزانة ملف الإنجاز"}</small></div><button class="btn sm" data-oe="${opsE(c.ck)}">${op?"إغلاق":"✏️ تعديل"}</button><button class="btn sm" data-ov="${opsE(c.ck)}">👁</button></div>
    ${op?`<div class="ops-ed">${[["tt","عنوان الشاهد (الإجراء)",c.ttl,0],["dt","التاريخ",c.dt,0],["pl","المكان",c.pl,0],["ben","المستهدفون",c.ben,0],["gl","الأهداف (سطر لكل هدف)",c.gl,1],["st","آلية التنفيذ (سطر لكل خطوة)",c.st,1],["im","الأثر (اتركه فارغاً إن لم يُقس بعد)",c.im,0],["ex","اسم المنفذ",c.ex,0]].map(([f,l,v,ta])=>`<label>${l}${ta?`<textarea class="in" rows="3" data-cf="${f}" data-ck="${opsE(c.ck)}">${opsE(v)}</textarea>`:`<input class="in" data-cf="${f}" data-ck="${opsE(c.ck)}" value="${opsE(v)}">`}</label>`).join("")}
      ${c.ev.length?`<div class="ops-pk"><small>اختر حتى 4 صور للبطاقة:</small><div>${c.ev.map(e=>`<button class="${c.ph.some(p=>p.id===e.id)?"on":""}${e.pf?" pf":""}" data-cph="${opsE(e.id)}" data-ck="${opsE(c.ck)}"${e.pf?' title="من ملف الإنجاز"':""}><img data-evid="${opsE(e.id)}" alt="">${e.pf?"<i>📁</i>":""}</button>`).join("")}</div></div>`:""}
      <button class="btn sm ghost" data-crs="${opsE(c.ck)}">↺ الصياغة التلقائية</button></div>`:""}
    ${OPS_PVK===c.ck?`<div class="ops-pv"><div class="ops-pvb"><div class="sheet ops-sheet">${opsCardHTML(c)}</div></div></div>`:""}</div>`; }).join("")||'<div class="ops-empty">لا توجد عناصر في استمارة هذا الأسبوع بعد.</div>'}`; }

/* ---------- 🔁 توصيات المشرف المفتوحة ---------- */
const opsOpenNotes=()=>((typeof FU!=="undefined"&&FU.notes)||[]).filter(n=>n.st!=="d");
function opsRecV(){ const N=(FU.notes||[]).slice().sort((a,b)=>(a.st==="d")-(b.st==="d")); if(!N.length) return `<div class="ops-empty">🔁 لا توجد توصيات مسجلة. سجّل توصيات المشرف من «📈 متابعة الخطة» ← التوصيات، فتظهر هنا حتى تُغلق.</div>`;
  return `<p class="sub" style="margin:0 0 8px">كل توصية تبقى ظاهرة هنا حتى تُنفَّذ، مع ما تم حيالها — فيرى المشرف أن الحلقة أُغلقت.</p>${N.map(n=>`<div class="ops-rc s-${n.st||"n"}"><div class="ops-rch"><b>${opsE(n.t||"")}</b><small>${opsE(n.dt||"")}${n.src?" · "+opsE(n.src):""}</small></div>
    <div class="ops-rcs">${Object.entries(FU_NS).map(([k,v])=>`<button class="${(n.st||"n")===k?"on":""}" data-rs="${k}" data-rid="${opsE(n.id)}">${v[0]}</button>`).join("")}</div>
    <textarea class="in" rows="2" data-rr="${opsE(n.id)}" placeholder="ما تم حيال التوصية (يظهر في تقرير المتابعة)">${opsE(n.res||"")}</textarea></div>`).join("")}`; }

/* ---------- الإخراج: PDF وطباعة وWord لصفحات الوحدة ---------- */
async function opsPdf(pages,name,print,cards){ if(!pages.length) return toast("لا توجد صفحات");
  busy(print?"جارٍ تجهيز الطباعة…":"جارٍ تجهيز ملف PDF…");
  try{ if(cards) await opsHydrate(cards); const [h2c,jp]=await Promise.all([LIBX.load("h2c"),LIBX.load("jspdf")]); try{ await document.fonts.ready; }catch(e){}
    const host=$("#pdfHost"), pdf=new jp.jsPDF({orientation:"landscape",unit:"mm",format:"a4",compress:true}), PW=297, PH=210, M=6;
    for(let i=0;i<pages.length;i++){ busy(`جارٍ تجهيز الصفحة ${i+1} من ${pages.length}…`); host.innerHTML=`<div class="sheet ops-sheet">${cards?opsCardHTML(cards[i]):pages[i]}</div>`;
      await Promise.all([...host.querySelectorAll("img")].map(im=>im.complete?1:new Promise(r=>{ im.onload=im.onerror=r; })));
      h2cPrep(host.firstElementChild); const c=await h2c(host.firstElementChild,{scale:2,backgroundColor:"#ffffff",logging:false,useCORS:true}), img=c.toDataURL("image/jpeg",0.92);
      let w=PW-2*M, h=c.height*w/c.width; if(h>PH-2*M){ h=PH-2*M; w=c.width*h/c.height; } if(i) pdf.addPage("a4","landscape"); pdf.addImage(img,"JPEG",(PW-w)/2,M,w,h); }
    host.innerHTML=""; if(print) pdf.autoPrint(); busy(null); const ok=await saveFile(name+(print?" (طباعة)":"")+".pdf",pdf.output("blob")); if(ok&&print) toast("افتح الملف وستظهر نافذة الطباعة تلقائياً 🖨️",4500);
  }catch(e){ busy(null); $("#pdfHost").innerHTML=""; toast("تعذر تجهيز الملف — أعد المحاولة",3500); } }
/* Word حقيقي بمحوّل التقرير الختامي نفسه (جداول وفقرات قابلة للتعديل) */
async function opsWord(fn,name){ let pages=[]; OPS_W=1; try{ pages=fn(); } finally{ OPS_W=0; } if(!pages.length) return toast("لا توجد صفحات"); const _o=finOut, _s=saveFile, _t=FIN_T;
  try{ if(FIN_T==null) FIN_T=T||1; finOut=()=>pages; saveFile=(n,d)=>_s(name+".docx",d); await finDocx(); } finally{ finOut=_o; saveFile=_s; FIN_T=_t; } }

/* بطاقات الشواهد في Word: كل بطاقة صفحة أفقية كاملة بصورتها كما تُطبع (تفتح على الآيفون وأي جهاز) */
async function opsCardsDocx(L,name){ busy("جارٍ تجهيز ملف Word…"); const host=$("#pdfHost");
  try{ await opsHydrate(L); const [h2c,D]=await Promise.all([LIBX.load("h2c"),LIBX.load("docx")]); try{ await document.fonts.ready; }catch(e){} const secs=[];
    for(let i=0;i<L.length;i++){ busy(`جارٍ تجهيز البطاقة ${i+1} من ${L.length}…`); host.innerHTML=`<div class="sheet ops-sheet">${opsCardHTML(L[i])}</div>`;
      await Promise.all([...host.querySelectorAll("img")].map(im=>im.complete?1:new Promise(r=>{ im.onload=im.onerror=r; }))); h2cPrep(host.firstElementChild);
      const c=await h2c(host.firstElementChild,{scale:2,backgroundColor:"#ffffff",logging:false,useCORS:true}), b=Uint8Array.from(atob(c.toDataURL("image/jpeg",0.9).split(",")[1]),x=>x.charCodeAt(0)), W=1000, H=Math.round(W*c.height/c.width);
      secs.push({properties:{page:{size:{orientation:D.PageOrientation.LANDSCAPE,width:11906,height:16838},margin:{top:300,bottom:300,left:300,right:300}}},children:[new D.Paragraph({alignment:D.AlignmentType.CENTER,children:[new D.ImageRun({type:"jpg",data:b,transformation:{width:W,height:Math.min(H,700)}})]})]}); }
    host.innerHTML=""; const blob=await D.Packer.toBlob(new D.Document({sections:secs})); busy(null); await saveFile(name+".docx",blob);
  }catch(e){ busy(null); host.innerHTML=""; toast("تعذر تجهيز ملف Word — أعد المحاولة",3500); } }
/* ---------- إرفاق البطاقات بتنزيل الاستمارة وطباعتها (اختياري تماماً) ---------- */
{ const _pf=pagesFor; pagesFor=function(keys){ const P=_pf.apply(this,arguments); if(OPS_NC||!OPS().evOn) return P; const out=[];
    P.forEach(p=>{ out.push(p); opsCardsOf(p.k).filter(c=>c.on).forEach(c=>out.push({k:p.k,x:p.x,t:p.t,w:p.w,title:p.title,rows:{__card:opsCardHTML(c)},rec:""})); }); return out; }; }
{ const _sh=sheetHTML; sheetHTML=function(x,rows,rec){ if(rows&&rows.__card) return `<div class="ops-sheet ops-in">${rows.__card}</div>`; return _sh.apply(this,arguments); }; }
async function opsPre(keys){ if(!OPS().evOn) return; const C=[]; (keys||[]).forEach(k=>opsCardsOf(k).filter(c=>c.on).forEach(c=>C.push(c))); await opsHydrate(C); }
{ const _ep=exportPdf; exportPdf=async function(keys,print){ try{ await opsPre(keys); }catch(e){} return _ep.apply(this,arguments); }; }
{ const _pn=printNative; printNative=function(keys){ const a=arguments; opsPre(keys).catch(()=>{}).then(()=>_pn.apply(this,a)); }; }
{ const _bd=buildDocx; buildDocx=function(D,pages){ const a=[...arguments]; a[1]=(pages||[]).filter(p=>!(p&&p.rows&&p.rows.__card)); return _bd.apply(this,a); }; }
{ const _ew=exportWord; exportWord=async function(){ OPS_NC=1; try{ return await _ew.apply(this,arguments); } finally{ OPS_NC=0; } }; }

/* ---------- الواجهة ---------- */
function opsDraw(){ const b=$("#opsBody"); if(!b) return; const nR=opsOpenNotes().length;
  $$("#opsTabs [data-ot]").forEach(x=>x.classList.toggle("on",x.dataset.ot===OPS_TAB)); const rb=$('#opsTabs [data-ot="rec"]'); if(rb) rb.innerHTML=`🔁 التوصيات${nR?` <i class="ops-bd">${nR}</i>`:""}`;
  const acts=$("#opsActs"); if(acts) acts.innerHTML=OPS_TAB==="tbl"||OPS_TAB==="th"?`<button class="btn pri" data-oo="pdf">⬇️ PDF</button><button class="btn" data-oo="word">📄 Word</button><button class="btn" data-oo="print">🖨️ طباعة</button><button class="btn" data-oo="pv">👁 معاينة</button>`:"";
  b.innerHTML=OPS_TAB==="rd"?rdV():OPS_TAB==="tbl"?opsTblV():OPS_TAB==="th"?opsThreadV():OPS_TAB==="ev"?opsCardsV():opsRecV();
  b.querySelectorAll("img[data-evid]").forEach(async im=>{ try{ const id=im.dataset.evid; if(id.startsWith("pf:")){ const t=(await pfxThumbs())[id.slice(3)], u=Array.isArray(t)?t[0]:t; if(typeof u==="string"&&u.startsWith("data:image")){ im.src=u; return; } } im.src=await evURL(id); }catch(e){} });
  b.querySelectorAll(".ops-pv img").forEach(()=>{}); if(OPS_TAB==="ev"&&OPS_PVK){ const c=opsCardsOf(OPS_K).find(x=>x.ck===OPS_PVK); if(c) opsHydrate([c]).then(()=>{ const pv=b.querySelector(".ops-pv .sheet"); if(pv) pv.innerHTML=opsCardHTML(c); opsFit(); }); }
  opsFit(); opsBadge(); }
function opsFit(){ $$("#ovOps .ops-pvb>.sheet").forEach(s=>{ const W=s.parentElement.clientWidth-4, sc=Math.min(1,W/1056); s.style.transform=sc<1?`scale(${sc})`:""; s.style.transformOrigin="top right"; s.parentElement.style.height=(s.offsetHeight*sc+6)+"px"; }); }
function opsBadge(){ const n=opsOpenNotes().length, el=$("#opsCardN"); if(el) el.textContent=n?`🔁 ${n} ${n>2&&n<=10?"توصيات مفتوحة":"توصية مفتوحة"}`:""; }
function opsCurPages(){ return OPS_TAB==="tbl"?opsTblPages():opsThreadPages(); }
function opsCurName(){ return OPS_TAB==="tbl"?"برامج ومبادرات ومشاريع الخطة التشغيلية":"الخيط الذهبي لتنفيذ برامج الخطة"; }
(function(){ if($("#ovOps")) return;
  document.head.insertAdjacentHTML("beforeend",`<style>
.ops-sheet{width:1056px;min-height:746px;background:#fff;color:#0f172a;direction:rtl;font-family:inherit;position:relative;box-sizing:border-box;padding:0 0 34px}
.sheet.ops-sheet{padding:0 0 34px}.ops-in{margin:-6px -8px 0;min-height:0}
.ops-hd{display:flex;align-items:center;justify-content:space-between;background:#0f3d4c;color:#fff;padding:12px 26px;border-bottom:4px solid #5fa8a8}
.ops-hr{display:flex;flex-direction:column;gap:2px;text-align:center}.ops-hr b{font-size:13.5px;font-weight:700;line-height:1.35}
.ops-hd img{height:62px;max-width:190px;object-fit:contain;filter:brightness(0) invert(1)}.ops-moe{font-weight:800;font-size:17px;text-align:center}.ops-moe small{display:block;font-size:9px;font-weight:600;opacity:.85}
.ops-tt{margin:14px 26px 0;background:#0f3d4c;color:#fff;text-align:center;font-weight:800;font-size:20px;padding:10px;border-radius:4px}.ops-st{text-align:center;font-size:12.5px;color:#475569;margin:6px 0 0;font-weight:700}
.ops-body{padding:12px 26px 0}
.ops-g{width:100%;border-collapse:collapse;margin:0 0 6px}.ops-g th,.ops-g td{border:1px solid #94a3b8;padding:6px 10px;font-size:13px;font-weight:800}.ops-g th{width:17%;background:#0f3d4c;color:#fff}.ops-g th.l{background:#dbeceb;color:#0f3d4c}.ops-g td{text-align:center}.ops-g td.l{background:#eef6f5}.ops-g small{color:#64748b;font-weight:600}
.ops-t{width:100%;border-collapse:collapse;margin:0 0 12px;table-layout:fixed}.ops-t th{background:#0f3d4c;color:#fff;font-size:12px;font-weight:800;padding:6px 4px;border:1px solid #94a3b8}.ops-t td{border:1px solid #94a3b8;padding:6px 5px;font-size:12px;font-weight:700;text-align:center;line-height:1.5;vertical-align:middle}.ops-t td.r{text-align:right}.ops-t td.n{background:#dbeceb;color:#0f3d4c;font-weight:800}
.ops-ft{position:absolute;bottom:8px;right:26px;left:26px;display:flex;justify-content:space-between;font-size:10.5px;color:#64748b;border-top:2px solid #5fa8a8;padding-top:4px}
.ops-cb{padding:8px 26px 0}.ops-ban{display:flex;justify-content:center;margin:2px 0 4px}.ops-ban span{background:#0f4c5c;color:#fff;font-weight:800;font-size:21px;padding:6px 90px;clip-path:polygon(4% 0,96% 0,100% 50%,96% 100%,4% 100%,0 50%)}
.ops-ctt{text-align:center;font-weight:800;font-size:15.5px;color:#0f3d4c;margin:2px 0 6px}
.ops-ind{display:flex;border-radius:8px;overflow:hidden;background:#e6f2f1;margin-bottom:7px}.ops-il{background:#0f3d4c;color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;padding:0 22px}.ops-ind>div{padding:6px 14px;display:flex;flex-direction:column;gap:2px}.ops-ind b{font-size:14.5px}.ops-ind small{font-size:11.5px;color:#0f766e;font-weight:700}
.ops-meta{display:flex;gap:8px;margin-bottom:7px}.ops-meta>div{flex:1;border:1px solid #9cc7c4;border-radius:8px;padding:6px 10px;display:flex;gap:8px;align-items:center}.ops-meta span{color:#0f766e;font-weight:800;font-size:12.5px;white-space:nowrap}.ops-meta b{font-size:12.5px}
.ops-cols{display:flex;gap:10px}.ops-cr{flex:1 1 46%;display:flex;flex-direction:column;gap:7px}.ops-cl{flex:1 1 54%}
.ops-cb fieldset{border:1px solid #9cc7c4;border-radius:10px;margin:0;padding:4px 12px 8px}.ops-cb legend{color:#0f766e;font-weight:800;font-size:13px;padding:0 6px}
.ops-b{margin:3px 0;font-size:12.5px;font-weight:700;display:flex;gap:6px}.ops-b:before{content:"";flex:none;width:7px;height:7px;background:#0f766e;margin-top:7px}
.ops-steps{display:grid;grid-template-columns:1fr;gap:4px}.ops-steps p{margin:0;font-size:12px;font-weight:700;display:flex;gap:7px;align-items:flex-start;line-height:1.5}.ops-steps i{flex:none;font-style:normal;width:19px;height:19px;border-radius:50%;background:#dbeceb;color:#0f3d4c;display:grid;place-items:center;font-size:11px;font-weight:800}
.ops-imp{display:flex;border-radius:8px;overflow:hidden;background:#e6f2f1}.ops-imp span{background:#0f3d4c;color:#fff;font-weight:800;padding:7px 16px;font-size:13.5px;display:flex;align-items:center}.ops-imp b{padding:7px 12px;font-size:12.5px}
.ops-ph{display:grid;gap:6px;grid-template-columns:1fr 1fr}.ops-ph.n1{grid-template-columns:1fr}.ops-ph figure{margin:0;border-radius:8px;overflow:hidden;background:#f1f5f9;position:relative}.ops-ph img{width:100%;height:190px;object-fit:cover;display:block}.ops-ph.n1 img{height:392px}.ops-ph.n2 img{height:392px}.ops-ph.n3 figure:first-child{grid-row:span 2}.ops-ph.n3 figure:first-child img{height:392px}
.ops-ph figcaption{position:absolute;bottom:0;right:0;left:0;background:rgba(15,61,76,.78);color:#fff;font-size:10.5px;padding:2px 6px;font-weight:700}.ops-ph0{height:190px;display:grid;place-items:center;font-size:30px;color:#94a3b8}
.ops-sig{display:flex;justify-content:space-around;margin-top:8px}.ops-sig>div{text-align:center;display:flex;flex-direction:column;gap:2px;min-width:200px}.ops-sig>div+div{border-right:1px solid #cbd5e1}.ops-sig span{color:#0f766e;font-weight:800;font-size:13.5px}.ops-sig b{font-size:13px}
#ovOps .xtabs button .ops-bd{font-style:normal;background:#dc2626;color:#fff;border-radius:999px;padding:0 7px;font-size:11px;margin-inline-start:4px}
.ops-empty{padding:18px;border:1px dashed var(--line,#cbd5e1);border-radius:14px;text-align:center;color:#475569;line-height:1.9}
.ops-grp{border:1px solid #cfe3e1;border-radius:14px;margin-bottom:10px;overflow:hidden}.ops-gh{display:flex;gap:10px;align-items:center;background:#0f3d4c;color:#fff;padding:8px 12px}.ops-gh>div{flex:1;display:flex;flex-direction:column}.ops-gh small{opacity:.75;font-size:11px}.ops-gh b{font-size:13.5px}
.ops-pr{border-top:1px solid #e2e8f0}.ops-prh{font:inherit;display:flex;gap:10px;align-items:center;width:100%;background:none;border:0;padding:9px 12px;text-align:start;cursor:pointer;color:inherit;flex-wrap:wrap}.ops-prh b{flex:1;min-width:60%;font-size:13.5px}.ops-prh small{width:100%;padding-inline-start:34px;color:#64748b;font-size:11.5px}
.ops-no{flex:none;width:24px;height:24px;border-radius:8px;background:#dbeceb;color:#0f3d4c;display:grid;place-items:center;font-weight:800;font-size:11.5px}
.ops-ed{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;padding:10px 12px;background:#f8fbfb;border-top:1px dashed #cfe3e1}.ops-ed label{display:flex;flex-direction:column;gap:3px;font-size:12px;font-weight:700;color:#475569}.ops-chk{flex-direction:row!important;align-items:center;gap:6px!important}
.ops-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;margin-bottom:10px}.ops-kp{font:inherit;border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:8px;cursor:pointer;display:flex;flex-direction:column;align-items:center;border-top:4px solid var(--c)}.ops-kp b{font-size:22px;color:var(--c)}.ops-kp small{font-size:11.5px;color:#475569;font-weight:700}.ops-kp.on{box-shadow:0 0 0 2px var(--c) inset}
.ops-th{display:flex;flex-direction:column;gap:8px}.ops-tc{border:1px solid #e2e8f0;border-inline-start:5px solid #94a3b8;border-radius:14px;padding:9px 11px;background:#fff}.ops-tc.g-exe{border-inline-start-color:#dc2626}.ops-tc.g-doc{border-inline-start-color:#ea580c}.ops-tc.g-imp{border-inline-start-color:#ca8a04}.ops-tc.g-full{border-inline-start-color:#16a34a}
.ops-tch{display:flex;gap:8px;align-items:center;margin-bottom:7px}.ops-tch b{flex:1;font-size:13.5px}.ops-tch em{font-style:normal;font-size:11px;font-weight:800;white-space:nowrap}
.ops-pipe{display:flex;align-items:stretch;gap:4px;flex-wrap:wrap}.ops-pipe i{font-style:normal;color:#94a3b8;align-self:center}.ops-nd{flex:1;min-width:70px;border-radius:10px;padding:5px 7px;display:flex;flex-direction:column;text-align:center}.ops-nd b{font-size:12px}.ops-nd small{font-size:10.5px;line-height:1.35}
.ops-nd.ok{background:#dcfce7;color:#166534}.ops-nd.mid{background:#fef9c3;color:#854d0e}.ops-nd.no{background:#f1f5f9;color:#94a3b8}
.ops-act{margin:7px 0 0;font-size:12px;color:#334155;background:#f8fafc;border-radius:9px;padding:6px 9px}
.ops-notes{margin-top:12px;border:1px solid #fde68a;border-radius:12px;padding:6px 10px;background:#fffbeb}.ops-notes summary{font-weight:800;cursor:pointer;padding:4px 0}
.ops-cfg{background:#f0f9f8;border:1px solid #bfe0dc;border-radius:14px;padding:10px 12px;margin-bottom:10px}.ops-cfg small{display:block;color:#475569;margin-top:4px;padding-inline-start:52px}
.ops-sw{display:flex;align-items:center;gap:10px;cursor:pointer}.ops-sw input{position:absolute;opacity:0;pointer-events:none}.ops-sw span{flex:none;width:42px;height:24px;border-radius:999px;background:#cbd5e1;position:relative;transition:.2s}.ops-sw span:after{content:"";position:absolute;top:3px;right:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.2s;box-shadow:0 1px 3px rgba(0,0,0,.3)}.ops-sw input:checked+span{background:#0f766e}.ops-sw input:checked+span:after{right:21px}.ops-sw b{font-size:13.5px}
.ops-sw.sm span{width:36px;height:21px}.ops-sw.sm span:after{width:15px;height:15px}.ops-sw.sm input:checked+span:after{right:18px}
.ops-wk{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;margin-bottom:4px}.ops-wk label{display:flex;flex-direction:column;gap:3px;font-size:12px;font-weight:700;color:#475569;flex:1;min-width:220px}.ops-cnt{font-size:12.5px;font-weight:800;color:#0f766e;padding-bottom:8px}
.ops-card{border:1px solid #e2e8f0;border-radius:14px;margin-bottom:8px;background:#fff;opacity:.72}.ops-card.on{opacity:1;border-color:#9cc7c4;box-shadow:0 2px 10px -6px #0f766e}
.ops-ch{display:flex;align-items:center;gap:8px;padding:9px 10px}.ops-chb{flex:1;min-width:0;display:flex;flex-direction:column}.ops-chb b{font-size:13.5px}.ops-chb small{font-size:11.5px;color:#64748b}
.ops-pk{grid-column:1/-1}.ops-pk div{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}.ops-pk button{padding:0;border:3px solid transparent;border-radius:10px;overflow:hidden;width:74px;height:74px;cursor:pointer;background:#f1f5f9}.ops-pk button.on{border-color:#0f766e}.ops-pk button{position:relative}.ops-pk button i{position:absolute;bottom:2px;left:2px;font-style:normal;font-size:13px;background:#fff;border-radius:6px;padding:0 3px;line-height:1.4}.ops-pk button.pf:not(.on){border-color:#cbd5e1;border-style:dashed}.ops-cfg.pfx{background:#f0f9ff;border-color:#bae6fd}.ops-pk img{width:100%;height:100%;object-fit:cover;display:block}
.ops-pv{padding:8px;border-top:1px dashed #cfe3e1;overflow:hidden}.ops-pv .sheet{box-shadow:0 2px 12px rgba(0,0,0,.15)}
.ops-rc{border:1px solid #e2e8f0;border-inline-start:5px solid #dc2626;border-radius:14px;padding:9px 11px;margin-bottom:8px;background:#fff}.ops-rc.s-w{border-inline-start-color:#ca8a04}.ops-rc.s-d{border-inline-start-color:#16a34a;opacity:.8}
.ops-rch{display:flex;flex-direction:column;gap:2px;margin-bottom:6px}.ops-rch b{font-size:13.5px}.ops-rch small{color:#64748b;font-size:11.5px}
.ops-rcs{display:flex;gap:5px;margin-bottom:6px;flex-wrap:wrap}.ops-rcs button{font:inherit;font-size:11.5px;font-weight:700;border:1px solid #e2e8f0;background:#f8fafc;border-radius:999px;padding:4px 10px;cursor:pointer}.ops-rcs button.on{background:#0f3d4c;color:#fff;border-color:#0f3d4c}
#opsPvWrap .ops-pvb,.ops-pvb{overflow:hidden;margin-bottom:12px}.ops-pvb>.sheet{box-shadow:0 2px 12px rgba(0,0,0,.15);margin:0!important}
</style>`);
  const rb=$("#bFin")||$("#bRep"); if(rb) rb.insertAdjacentHTML("afterend",`<button class="act" id="bOps" style="--c:#0f766e"><span class="ai">🧭</span><b>الخطة التشغيلية</b><small>البرامج والخيط الذهبي وشواهد التنفيذ</small></button>`);
  document.body.insertAdjacentHTML("beforeend",`<div class="ov" id="ovOps"><div class="card dlg" style="width:min(1120px,100%)"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:flex-start"><div><h3 style="margin:0">🧭 الخطة التشغيلية والخيط الذهبي</h3><p class="sub" style="margin:4px 0 0">سلسلة واحدة: برامج الخطة ← الاستمارات الأسبوعية ← شواهد التنفيذ ← الأثر — من بياناتك الفعلية.</p></div><button class="btn sm" data-close="">إغلاق</button></div>
    <div class="xtabs" id="opsTabs"><button data-ot="rd">🎯 الجاهزية</button><button data-ot="tbl">📋 برامج الخطة</button><button data-ot="th">🧵 الخيط الذهبي</button><button data-ot="ev">📷 شواهد التنفيذ</button><button data-ot="rec">🔁 التوصيات</button></div>
    <div class="acts" id="opsActs" style="margin-top:10px;justify-content:flex-start"></div><div id="opsPvWrap"></div><div id="opsBody" style="margin-top:10px"></div></div></div>`);
  const fc=$("#finCard")||$("#moreOpts"); if(fc&&!$("#opsCard")) fc.insertAdjacentHTML(fc.id==="finCard"?"afterend":"beforebegin",`<button type="button" id="opsCard" style="display:flex;align-items:center;gap:12px;width:100%;margin:0 0 12px;padding:14px 16px;border:0;border-radius:18px;cursor:pointer;font:inherit;text-align:start;color:#fff;background:linear-gradient(135deg,#0f3d4c,#0f766e);box-shadow:0 10px 24px -12px #0f3d4c"><span style="font-size:30px">🧭</span><span style="flex:1;display:flex;flex-direction:column;gap:2px"><b style="font-size:17px">الخطة التشغيلية والخيط الذهبي</b><small style="opacity:.92;font-size:13px">الجاهزية · البرامج · التنفيذ والتوثيق والأثر · رابط المشرف · حزمة الاعتماد</small><small id="opsCardN" style="font-size:12.5px;font-weight:800;color:#fde68a"></small></span><span style="font-size:20px;font-weight:900">←</span></button>`);
  const open=()=>{ $("#opsPvWrap").innerHTML=""; show("#ovOps"); opsDraw(); }; $("#bOps")&&($("#bOps").onclick=open); $("#opsCard")&&($("#opsCard").onclick=open);
  const ov=$("#ovOps");
  ov.addEventListener("click",async e=>{ if(e.target.closest("[data-close]")||e.target===ov){ hide("#ovOps"); return; } const t=e.target.closest("button,[data-of]"); if(!t) return; const d=t.dataset;
    if(d.ot){ OPS_TAB=d.ot; OPS_OPEN=""; OPS_PVK=""; $("#opsPvWrap").innerHTML=""; return opsDraw(); }
    if(d.of){ OPS_F=d.of; return opsDraw(); }
    if(d.og){ OPS_OPEN=OPS_OPEN==="g:"+d.og?"":"g:"+d.og; return opsDraw(); }
    if(d.op){ OPS_OPEN=OPS_OPEN==="p:"+d.op?"":"p:"+d.op; return opsDraw(); }
    if(d.oe){ OPS_OPEN=OPS_OPEN==="c:"+d.oe?"":"c:"+d.oe; return opsDraw(); }
    if(d.ov){ OPS_PVK=OPS_PVK===d.ov?"":d.ov; return opsDraw(); }
    if(d.crs){ const C=OPS().c[OPS_K]||{}, o=C[d.crs]; if(o){ const on=o.on; C[d.crs]=on!=null?{on}:{}; opsSave(); } toast("↺ أُعيدت الصياغة التلقائية"); return opsDraw(); }
    if(d.cph){ const C=OPS().c[OPS_K]=OPS().c[OPS_K]||{}, o=C[d.ck]=C[d.ck]||{}, c=opsCardsOf(OPS_K).find(x=>x.ck===d.ck); let ph=(o.ph&&o.ph.length?o.ph:(c?c.ph.map(p=>p.id):[])).slice(); const i=ph.indexOf(d.cph); if(i>=0) ph.splice(i,1); else { if(ph.length>=4) return toast("البطاقة تتسع لأربع صور"); ph.push(d.cph); } o.ph=ph; opsSave(); return opsDraw(); }
    if(d.rs){ const n=(FU.notes||[]).find(x=>x.id===d.rid); if(n){ n.st=d.rs; fuSave(); } return opsDraw(); }
    if(d.oc){ const L=opsCardsOf(OPS_K).filter(c=>c.on), [tt,ww]=OPS_K.split("-").map(Number), nm=`شواهد التنفيذ - ${CAL[tt].name} - الأسبوع ${ww}`; if(!L.length) return;
      if(d.oc==="word") return opsCardsDocx(L,nm); return opsPdf(L.map(()=>""),nm,d.oc==="print",L); }
    if(d.oo){ const P=opsCurPages(); if(!P.length) return toast("لا توجد بيانات بعد"); if(d.oo==="pv"){ const w=$("#opsPvWrap"); w.innerHTML=w.innerHTML?"":P.map(p=>`<div class="ops-pvb"><div class="sheet ops-sheet">${p}</div></div>`).join(""); return opsFit(); }
      if(d.oo==="word") return opsWord(opsCurPages,opsCurName()); return opsPdf(P,opsCurName(),d.oo==="print"); } });
  ov.addEventListener("change",e=>{ const x=e.target, d=x.dataset;
    if(d.evon!==undefined){ OPS().evOn=x.checked; opsSave(); toast(x.checked?"✓ ستُرفق بطاقات شواهد التنفيذ المفعّلة مع الاستمارة":"الاستمارة تُنزَّل وحدها دون بطاقات"); return opsDraw(); }
    if(d.pfon!==undefined){ OPS().pfOn=x.checked; opsSave(); toast(x.checked?"✓ ربط صور ملف الإنجاز مُفعّل (قراءة فقط)":"أُوقف الربط — ملف الإنجاز لم يتأثر"); return opsDraw(); }
    if(d.opk){ OPS_K=x.value; OPS_OPEN=""; OPS_PVK=""; return opsDraw(); }
    if(d.con){ const C=OPS().c[OPS_K]=OPS().c[OPS_K]||{}; (C[d.con]=C[d.con]||{}).on=x.checked; opsSave(); return opsDraw(); }
    if(d.pf==="fin"){ const o=OPS().p[d.pk]=OPS().p[d.pk]||{}; o.fin=x.checked?1:0; opsSave(); return; } });
  ov.addEventListener("input",e=>{ const x=e.target, d=x.dataset; clearTimeout(ov._t);
    if(d.gf){ const g=OPS().g[d.gk]=OPS().g[d.gk]||{}; g[d.gf]=x.value; }
    else if(d.pf&&d.pf!=="fin"){ const o=OPS().p[d.pk]=OPS().p[d.pk]||{}; o[d.pf]=x.value; }
    else if(d.cf){ const C=OPS().c[OPS_K]=OPS().c[OPS_K]||{}, o=C[d.ck]=C[d.ck]||{}; o[d.cf]=x.value; if(OPS_PVK===d.ck){ const c=opsCardsOf(OPS_K).find(z=>z.ck===d.ck), pv=ov.querySelector(".ops-pv .sheet"); if(c&&pv){ pv.innerHTML=opsCardHTML(c); opsFit(); } } }
    else if(d.rr){ const n=(FU.notes||[]).find(z=>z.id===d.rr); if(n){ n.res=x.value; if(x.value.trim()&&n.st==="n") n.st="w"; } ov._t=setTimeout(()=>fuSave(),500); return; }
    else return; ov._t=setTimeout(opsSave,500); });
  addEventListener("resize",()=>{ if(ov.classList.contains("on")) opsFit(); });
  /* مفتاح سريع في «ما يظهر في الاستمارة» (المعاينة ونافذة التنزيل) */
  $$("[data-oo]").forEach(box=>{ const sm=box.querySelector("[data-oon]"); if(sm&&!box.querySelector("[data-opsx]")) sm.insertAdjacentHTML("beforebegin",`<label class="sw"><input type="checkbox" data-opsx> 📷 بطاقات شواهد التنفيذ <b data-opsxn style="font-weight:800;color:#0f766e"></b></label>`); });
  const upd=()=>{ let n=0; try{ n=opsCardsOf(key()).filter(c=>c.on).length; }catch(e){} $$("[data-opsx]").forEach(x=>{ x.checked=!!OPS().evOn; }); $$("[data-opsxn]").forEach(x=>{ x.textContent=OPS().evOn?`(${n} ${n>2&&n<=10?"بطاقات":"بطاقة"})`:""; }); };
  { const _d=drawOutOpts; drawOutOpts=function(){ const r=_d.apply(this,arguments); try{ upd(); }catch(e){} return r; }; }
  document.addEventListener("change",e=>{ if(e.target.matches&&e.target.matches("[data-opsx]")){ OPS().evOn=e.target.checked; opsSave(); upd(); toast(e.target.checked?"✓ ستُرفق بطاقات شواهد التنفيذ المفعّلة بعد الاستمارة (PDF والطباعة) — تحكّم فيها من «🧭 الخطة التشغيلية»":"الاستمارة تُنزَّل وحدها دون بطاقات",4500); } });
  setTimeout(()=>{ opsBadge(); try{ upd(); }catch(e){} },1500); })();
window.IPF_OPS={rows:opsRows,tblPages:opsTblPages,thread:opsThread,threadPages:opsThreadPages,cards:opsCardsOf,cardHTML:opsCardHTML,notes:opsPlanNotes,cfg:OPS,draw:opsDraw,
  setTab:t=>{ OPS_TAB=t; opsDraw(); }, setK:k=>{ OPS_K=k; opsDraw(); }, key:()=>key(), R:()=>ROWS, db:()=>DB, lines:s=>splitLines(s), evurl:id=>evURL(id), save:()=>{ try{ save(); }catch(e){} }, pagesFor:k=>pagesFor(k)};
