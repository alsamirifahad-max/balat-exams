/* ================= 🎯 الجاهزية · الطيار الآلي · الأثر من بيانات المنصة · التصحيح الذاتي · رابط المشرف · حزمة الاعتماد =================
   كل ما هنا يُبنى من بياناتك الفعلية فقط؛ لا أرقام مختلقة. ما يخص الضعف (الفجوات والتصحيح) داخلي لا يظهر في أي مخرج للمقيّم. */
const RD=()=>{ const o=OPS(); o.rd=o.rd||{}; o.rd.cor=o.rd.cor||{}; o.rd.done=o.rd.done||{}; o.rd.pk=o.rd.pk||{ops:1,wk:1,fin:1,rec:0}; return o.rd; };
const rdCurK=()=>CUR.t+"-"+CUR.w;
const rdCode=()=>{ try{ return localStorage.getItem("balat-exams-v1-code")||""; }catch(e){ return ""; } };
const rdFilled=k=>k===key()?ROWS.some(r=>String(r.el||"").trim()):!!(DB[k]&&(DB[k].rows||[]).some(r=>String(r.el||"").trim()));
/* الأسابيع المستحقة: من أول أسبوع عُبّئ في الفصل الجاري حتى الأسبوع الحالي (لا تُحسب أسابيع ما قبل بدء استخدام الاستمارة) */
const rdDue=()=>{ const t=CUR.t, L=CAL[t].items.filter(x=>!x.brk&&x.w<=CUR.w).map(x=>t+"-"+x.w), i=L.findIndex(k=>rdFilled(k)); return i<0?L.slice(-1):L.slice(i); };
const rdNm=it=>String(schoolElLine(it)||it.el||"").split("\n")[0].replace(/^\s*[\d٠-٩]+\s*[-.)]\s*/,"").trim().slice(0,70);
function rdGo(k){ const [t,w]=String(k).split("-").map(Number); if(!weekOf(t,w)) return; T=t; W=w; hide("#ovOps"); afterNav(); setTimeout(()=>{ try{ document.querySelector("#rows")?.scrollIntoView({behavior:"smooth",block:"start"}); }catch(e){} },120); }

/* ---------- ١) الجاهزية وما ينقصني ---------- */
function rdCalc(){ const parts=[], todo=[]; let L=[]; try{ L=opsThread(); }catch(e){}
  const due=rdDue(), miss=due.filter(k=>!rdFilled(k));
  if(due.length){ parts.push({ic:"📝",lab:"الاستمارات الأسبوعية",v:due.length-miss.length,of:due.length});
    miss.slice(-3).reverse().forEach(k=>todo.push({ic:"📝",t:`استمارة الأسبوع ${k.split("-")[1]} لم تُعبأ بعد`,b:"افتحها",a:"wk",k})); if(miss.length>3) todo.push({ic:"📝",t:`و${opsNW(miss.length-3,"أسبوع آخر","أسبوعان آخران","أسابيع أخرى","أسبوعاً آخر")} قبلها`,a:""}); }
  let items=[]; try{ items=fuItems(); }catch(e){}
  if(items.length){ let OR=[]; try{ OR=opsRows(); }catch(e){} const inc=OR.filter(r=>!String(r.ind||"").trim()||!String(r.lead||"").trim());
    parts.push({ic:"📋",lab:"بيانات البرامج (المؤشر والمسؤول)",v:OR.length-inc.length,of:OR.length});
    if(inc.length) todo.push({ic:"📋",t:`${opsNW(inc.length,"برنامج تنقصه","برنامجان تنقصهما","برامج تنقصها","برنامجاً تنقصه")} بيانات المؤشر أو المسؤول`,b:"أكملها",a:"tbl"}); }
  const ex=L.filter(x=>x.ex>0), und=ex.filter(x=>!x.ev), unm=ex.filter(x=>!x.ms);
  if(ex.length){ parts.push({ic:"📷",lab:"توثيق البرامج المنفذة",v:ex.length-und.length,of:ex.length}); parts.push({ic:"📈",lab:"قياس الأثر",v:ex.length-unm.length,of:ex.length});
    und.slice(0,3).forEach(x=>todo.push({ic:"📷",t:`«${rdNm(x.P.it)}» نُفّذ بلا صورة شاهد`,b:"أضف الصور",a:"ev",k:x.P.last}));
    if(und.length>3) todo.push({ic:"📷",t:`و${opsNW(und.length-3,"برنامج آخر","برنامجان آخران","برامج أخرى","برنامجاً آخر")} بلا صور`,a:""});
    if(unm.length) todo.push({ic:"📈",t:`${opsNW(unm.length,"برنامج منفذ لم يُقس أثره","برنامجان منفذان لم يُقس أثرهما","برامج منفذة لم يُقس أثرها","برنامجاً منفذاً لم يُقس أثره")} بعد`,b:"سجّل القياس",a:"kpi"}); }
  const N=(typeof FU!=="undefined"&&FU.notes)||[], op=N.filter(n=>n.st!=="d");
  if(N.length){ parts.push({ic:"🔁",lab:"توصيات المشرف المغلقة",v:N.length-op.length,of:N.length}); if(op.length) todo.push({ic:"🔁",t:`${opsNW(op.length,"توصية مفتوحة","توصيتان مفتوحتان","توصيات مفتوحة","توصية مفتوحة")}`,b:"تابعها",a:"rec"}); }
  const pct=parts.length?Math.round(parts.reduce((s,p)=>s+(p.of?p.v/p.of:1),0)/parts.length*100):null;
  return {pct,parts,todo,L}; }

/* ---------- ٤) التصحيح الذاتي: مؤشر لم يبلغ مستهدفه أو برنامج متأخر ← أسلوب لم يُجرَّب بعد من خطتكم نفسها ---------- */
function rdCor(L){ const out=[]; (L||[]).forEach(x=>{ const it=x.P.it, ck=fuK(it), st=RD().cor[ck]; if(st==="x"||st==="a") return;
    const bad=x.K&&x.K.res===false, late=x.P.st==="late"&&x.ex>0; if(!bad&&!late) return;
    const used=(x.P.m&&x.P.m.procs)||[], cand=[...cleanLines(it.meth||""),...cleanLines(it.proc||"")].map(s=>s.replace(/[.،؛]\s*$/,"").trim()).filter(s=>s.length>8);
    const m=cand.find(c=>!used.some(u=>{ try{ return fuOv(c,u)>=.5; }catch(e){ return norm(c)===norm(u); } })); if(!m) return;
    const why=bad?`المؤشر ${x.K.post}${x.K.mode==="num"?"":"%"} لم يبلغ المستهدف${x.K.tv!=null?` (${x.K.tv}${x.K.mode==="num"?"":"%"})`:""}`:"متأخر عن موعده في الخطة";
    out.push({ck,it,m,why,bad}); }); return out.sort((a,b)=>b.bad-a.bad).slice(0,4); }
function rdCorApply(ck,m){ const it=(fuItems()||[]).find(i=>fuK(i)===ck); if(!it) return;
  let i=ROWS.findIndex(r=>splitLines(r.el||"").some(l=>schoolItemFor(l,r.d)===it));
  if(i<0){ const d=rowDomain(it); i=ROWS.findIndex(r=>r.d===d); if(i<0){ ROWS.push(newRow(d)); i=ROWS.length-1; } const ls=ROWS[i].el.split("\n").filter(Boolean); ls.push(schoolElLine(it)); ROWS[i].el=ls.join("\n"); regenRow(i); }
  const pl=String(ROWS[i].proc||"").split("\n").filter(Boolean); if(!pl.some(l=>norm(l)===norm(m))) pl.push(m); ROWS[i].proc=pl.join("\n"); ROWS[i].man=Object.assign({},ROWS[i].man,{proc:1});
  RD().cor[ck]="a"; opsSave(); renderRows(); renderPrev(); save(); toast(`✓ أُدرج الإجراء التصحيحي في استمارة الأسبوع ${W}`,3500); }

/* ---------- ٣) الأثر من بيانات المنصة الحقيقية (قراءة فقط): رصد الحضور في مدرستي، ونتائج الاختبارات الوطنية ---------- */
function rdSources(){ const S=[];
  try{ const h=JSON.parse(localStorage.getItem("hy1")||"null"), dk=k=>{ const p=String(k||"").split("/").map(Number); return p[0]>999?p[0]*1e4+p[1]*100+p[2]:p[2]*1e4+p[1]*100+p[0]; };
    const A=h&&h.att?Object.values(h.att).filter(r=>r&&r.tot>0&&r.pct!=null).sort((a,b)=>dk(a.k)-dk(b.k)):[];
    if(A.length>=4){ const n=Math.min(5,Math.floor(A.length/2)), av=L=>Math.round(L.reduce((s,r)=>s+r.pct,0)/L.length), a=A.slice(0,n), b=A.slice(-n);
      S.push({id:"att",rx:/حضور|غياب|انضباط|رصد|مدرستي/,lab:"نسبة رصد الحضور في منصة مدرستي",pre:av(a),post:av(b),unit:"%",from:`منصة مدرستي — نسبة رصد الحضور: متوسط أول ${n} أيام مستوردة (${a[0].d} هـ) ← آخر ${n} أيام (${b[b.length-1].d} هـ)`}); } }catch(e){}
  try{ const B=JSON.parse(localStorage.getItem("balat-plan-bridge")||"null"), o=B&&B.out;
    [["t","التحصيل الدراسي"],["q","القدرات العامة"]].forEach(([k,n])=>{ const z=o&&o[k]; if(z&&z.ys&&z.ys.length>1){ const i=z.ys.length-1;
      S.push({id:"nt"+k,rx:/تحصيل|قدرات|اختبارات وطني|الاختبارات الوطنيه|نواتج التعلم|نافس/,lab:`متوسط اختبار ${n}`,pre:z.v[i-1],post:z.v[i],unit:"",mode:"num",from:`نتائج اختبار ${n} (من ملف الإنجاز): ${z.ys[i-1]} ← ${z.ys[i]}`}); } }); }catch(e){}
  return S; }
function rdSrcMatches(){ const S=rdSources(); if(!S.length) return {S,M:[]}; const M=[]; let items=[]; try{ items=fuItems(); }catch(e){}
  items.forEach(it=>{ const o=OPS().p[fuK(it)]||{}, tx=norm([schoolElLine(it),it.el,o.ind||it.target||""].join(" ")); S.forEach(s=>{ if(!s.rx.test(tx)) return; const K=(FU.kpi||{})[fuK(it)]||{}; M.push({it,s,used:K.from===s.from}); }); });
  return {S,M}; }
function rdSrcApply(kk,id){ const it=(fuItems()||[]).find(i=>fuK(i)===kk), s=rdSources().find(x=>x.id===id); if(!it||!s) return;
  const o=FU.kpi[kk]=FU.kpi[kk]||{}; o.kind="m"; o.pre=String(s.pre); o.post=String(s.post); o.from=s.from; if(s.mode) o.mode=s.mode; fuSave(); toast("✓ سُجّل القياس من بيانات المنصة الفعلية مع ذكر مصدره",3500); }

/* ---------- ٢) الطيار الآلي: استمارة الأسبوع الجاري تُجهَّز من خطتكم عند فتح الصفحة — بعد اكتمال المزامنة فقط، ومرة واحدة لكل أسبوع ---------- */
function rdAuto(){ try{ const r=RD(), k=rdCurK(); if(r.auto===false||key()!==k||r.done[k]) return;
    if(!SCHOOL.items.length||curSrc()==="lib"||rdFilled(k)) return; if(typeof schoolDueThisWeek==="function"&&!schoolDueThisWeek(k).length) return;
    $("#bSmart").click();
    setTimeout(()=>{ if(!rdFilled(k)) return; r.done[k]=1; opsSave(); toast(`✨ جهّزتُ استمارة الأسبوع ${W} تلقائياً من خطة المدرسة — راجعها واعتمدها`,6000); },700); }catch(e){} }
(function rdAutoWhenReady(){ const code=rdCode(); let n=0; const tick=()=>{ n++; if((typeof CLOUD!=="undefined"&&CLOUD.done)||(!code&&n>4)) return rdAuto(); if(n<50) setTimeout(tick,400); }; setTimeout(tick,1500); })();

/* ---------- ٥) رابط المشرف المباشر: صفحة عامة للقراءة فقط، إيجابية الصياغة، تتحدث تلقائياً ---------- */
function rdPid(){ const r=RD(); if(!r.pub){ r.pub=Array.from(crypto.getRandomValues(new Uint8Array(15)),b=>"abcdefghijkmnopqrstuvwxyz23456789"[b%33]).join("")+Date.now().toString(36); opsSave(); } return r.pub; }
const rdURL=()=>location.origin+"/api/sync?pv="+RD().pub;
function rdPubData(){ let L=[]; try{ L=opsThread(); }catch(e){} const m=pfxMeta(), up=new Set(m?m.files.filter(f=>f.up).map(f=>f.id):[]), ph=[];
  try{ savedKeys().forEach(k=>opsCardsOf(k).forEach(c=>{ if(!c.on) return; c.ph.forEach(e=>{ const id=String(e.id).slice(3); if(e.pf&&up.has(id)&&!ph.some(p=>p.id===id)&&ph.length<16) ph.push({id,t:c.l.slice(0,60)}); }); })); }catch(e){}
  const pr=L.map(x=>{ const it=x.P.it, st=x.P.st==="ok"?"ok":x.ex>0?"run":x.P.st==="soon"?"soon":"sch", K=x.K; let imp="";
    if(K&&K.res===true&&K.post!=null) imp=`${K.pre!=null?K.pre+(K.mode==="num"?"":"%")+" ← ":""}${K.post}${K.mode==="num"?"":"%"}`;
    return {n:rdNm(it),d:it.d||"",s:(opsStd(rdNm(it))||{}).s||"",st,wk:x.ex,ev:x.ev,imp}; });
  const N=((typeof FU!=="undefined"&&FU.notes)||[]).map(n=>({t:n.t||"",dt:n.dt||"",d:n.st==="d",res:n.res||""}));
  return {kind:"plan",v:1,school:ST.school?("ثانوية "+String(ST.school).replace(/^(مدرسة|ثانوية)\s+/,"")):"",stage:ST.stage||"",principal:ST.principal||"",term:CAL[CUR.t].name,week:CUR.w,at:Date.now(),
    pr,rec:N,ph,pack:RD().pack||null,sum:{p:pr.length,ex:pr.filter(p=>p.wk>0).length,ev:pr.filter(p=>p.ev>0).length,rc:N.filter(n=>n.d).length,rn:N.length}}; }
async function rdPublish(quiet){ const c=rdCode(); if(!c){ if(!quiet) toast("رابط المشرف يحتاج رمز المزامنة في المنصة — فعّل المزامنة أولاً",4500); return false; } if(!navigator.onLine){ if(!quiet) toast("لا يوجد اتصال الآن — يُنشر الرابط عند عودة الاتصال",3500); return false; }
  const id=rdPid(); try{ const r=await fetch("/api/sync?pfidx="+encodeURIComponent(id),{method:"PUT",headers:{"x-code":c,"content-type":"application/json"},body:JSON.stringify(RD().off?{kind:"plan",off:1}:rdPubData())});
    if(!r.ok) throw 0; RD().pubAt=Date.now(); opsSave(); if(!quiet) toast(RD().off?"أُوقف الرابط":"✓ حُدّث رابط المشرف",2500); return true; }catch(e){ if(!quiet) toast("تعذّر النشر الآن — أعد المحاولة",3500); return false; } }
let RD_PT=0; function rdPubSoon(){ const r=RD(); if(!r.pub||r.off||!rdCode()) return; clearTimeout(RD_PT); RD_PT=setTimeout(()=>rdPublish(true),15000); }
{ const _s=save; save=function(){ const x=_s.apply(this,arguments); try{ rdPubSoon(); }catch(e){} return x; }; }
{ const _f=fuSave; fuSave=function(){ const x=_f.apply(this,arguments); try{ rdPubSoon(); }catch(e){} return x; }; }
function rdQRLib(){ if(window.qrcode) return Promise.resolve(); return new Promise((res,rej)=>{ const s=document.createElement("script"); s.src="/qrcode.js"; s.onload=res; s.onerror=rej; document.head.appendChild(s); }); }
function rdQR(text,size){ try{ const q=window.qrcode(0,"M"); q.addData(unescape(encodeURIComponent(text))); q.make(); const n=q.getModuleCount(), k=size/n; let d="";
  for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(q.isDark(r,c)) d+=`M${(c*k).toFixed(2)},${(r*k).toFixed(2)}h${k.toFixed(2)}v${k.toFixed(2)}h-${k.toFixed(2)}z`;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#fff"/><path d="${d}" fill="#0f3d4c"/></svg>`; }catch(e){ return ""; } }

/* ---------- ٦) حزمة الاعتماد: ملف PDF واحد بغلاف وفهرس وترقيم موحد ورمز تحقق ---------- */
function rdPackParts(){ const pk=RD().pk, t=CUR.t, S=[];
  if(pk.ops){ const P=opsTblPages(); if(P.length) S.push({t:"برامج ومبادرات ومشاريع الخطة التشغيلية",cls:"sheet ops-sheet",P}); }
  if(pk.wk){ const ks=savedKeys().filter(k=>+k.split("-")[0]===t&&rdFilled(k)); if(ks.length){ const nc=OPS_NC; OPS_NC=OPS().evOn?0:1; let P=[]; try{ P=pagesFor(ks); }finally{ OPS_NC=nc; }
      S.push({t:`استمارات تنفيذ الخطة الأسبوعية (${opsNW(ks.length,"أسبوع واحد","أسبوعان","أسابيع","أسبوعاً")})${OPS().evOn?" مع شواهد التنفيذ":""}`,cls:"sheet",P:P.map(p=>sheetHTML(p.x,p.rows,p.rec))}); } }
  if(pk.fin){ const f0=FIN_T; try{ if(FIN_T==null) FIN_T=t; const P=finOut(t); if(P&&P.length&&finData(t).W.length) S.push({t:"التقرير الختامي للفصل",cls:"sheet rep",P}); }catch(e){} finally{ FIN_T=f0; } }
  if(pk.rec){ const N=(FU.notes||[]); if(N.length) S.push({t:"متابعة توصيات المشرف التربوي",cls:"sheet rep",P:[fuHead("متابعة توصيات المشرف التربوي")+fuNotesPage()]}); }
  return S; }
function rdCover(S,total,qr){ let pg=2; const idx=S.map(s=>{ const r=`<tr><td>${opsE(s.t)}</td><td style="text-align:center;width:16%">${pg}${s.P.length>1?" – "+(pg+s.P.length-1):""}</td></tr>`; pg+=s.P.length; return r; }).join("");
  const today=new Date().toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"long",year:"numeric"});
  return `${opsHead("","")}<div style="padding:18px 34px 10px;text-align:center"><div class="ops-ban" style="margin:6px auto 14px"><span style="font-size:24px;padding:10px 46px">ملف اعتماد خطة التحسين المدرسية</span></div>
    <div style="font-size:19px;font-weight:800;color:#0f3d4c">${opsE(CAL[CUR.t].name)} — ${opsE(today)}</div>
    <table class="rd-ix" style="width:78%;margin:18px auto 0;border-collapse:collapse;font-size:15px"><tr><th style="text-align:start">المحتوى</th><th style="width:16%">الصفحات</th></tr>${idx}</table>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;margin:22px 8% 0;gap:20px"><div style="text-align:start;font-size:15px"><div style="color:#64748b;font-weight:700">مدير المدرسة</div><b style="font-size:17px">${opsE(ST.principal||"")}</b></div>
      ${qr?`<div style="text-align:center">${qr}<div style="font-size:11.5px;color:#475569;font-weight:700;margin-top:3px">امسح للتحقق من الملف ومتابعة التنفيذ مباشرة</div></div>`:""}<div style="font-size:12px;color:#64748b">عدد الصفحات: ${total}</div></div></div>`; }
async function rdPack(){ const S=rdPackParts(); if(!S.length) return toast("لا توجد محتويات للحزمة بعد — عبّئ الاستمارات أو جدول البرامج أولاً",4000);
  const n=1+S.reduce((a,s)=>a+s.P.length,0); let qr="";
  if(rdCode()&&RD().pub&&!RD().off){ try{ await rdQRLib(); qr=rdQR(rdURL(),118); }catch(e){} }
  const pages=[{cls:"sheet ops-sheet",h:rdCover(S,n,qr)}]; S.forEach(s=>s.P.forEach(h=>pages.push({cls:s.cls,h})));
  busy("جارٍ تجهيز حزمة الاعتماد…"); const host=$("#pdfHost");
  try{ if(OPS().evOn){ const C=[]; savedKeys().filter(k=>+k.split("-")[0]===CUR.t).forEach(k=>opsCardsOf(k).filter(c=>c.on).forEach(c=>C.push(c))); await opsHydrate(C); }
    const [h2c,jp]=await Promise.all([LIBX.load("h2c"),LIBX.load("jspdf")]); try{ await document.fonts.ready; }catch(e){}
    const pdf=new jp.jsPDF({orientation:"landscape",unit:"mm",format:"a4",compress:true}), PW=297, PH=210, M=6;
    for(let i=0;i<pages.length;i++){ busy(`جارٍ تجهيز الصفحة ${i+1} من ${pages.length}…`);
      host.innerHTML=`<div class="${pages[i].cls}" style="position:relative">${pages[i].h}<div style="position:absolute;bottom:5px;left:14px;font-size:11px;font-weight:700;color:#64748b">صفحة ${i+1} من ${pages.length}</div></div>`;
      await Promise.all([...host.querySelectorAll("img")].map(im=>im.complete?1:new Promise(r=>{ im.onload=im.onerror=r; })));
      h2cPrep(host.firstElementChild); const c=await h2c(host.firstElementChild,{scale:1.7,backgroundColor:"#ffffff",logging:false,useCORS:true}), img=c.toDataURL("image/jpeg",0.88);
      let w=PW-2*M, h=c.height*w/c.width; if(h>PH-2*M){ h=PH-2*M; w=c.width*h/c.height; } if(i) pdf.addPage("a4","landscape"); pdf.addImage(img,"JPEG",(PW-w)/2,M,w,h); }
    host.innerHTML=""; busy(null); RD().pack={at:Date.now(),n:pages.length}; opsSave(); rdPubSoon();
    await saveFile(`ملف اعتماد خطة التحسين - ${CAL[CUR.t].name}.pdf`,pdf.output("blob"));
  }catch(e){ host.innerHTML=""; busy(null); toast("تعذّر تجهيز الحزمة — أعد المحاولة",3500); } }

/* ---------- الواجهة: تبويب «🎯 الجاهزية» — شاشة واحدة ---------- */
function rdV(){ const R=rdCalc(), r=RD(), p=R.pct, col=p==null?"#94a3b8":p>=90?"#16a34a":p>=70?"#0ea5e9":p>=50?"#f59e0b":"#ef4444", cor=rdCor(R.L), SM=rdSrcMatches(), code=rdCode(), pk=r.pk;
  const ring=`<div class="rd-ring" style="--p:${p||0};--c:${col}"><b>${p==null?"—":p+"٪"}</b></div>`;
  return `<div class="rd-hero">${ring}<div class="rd-ht"><b>${p==null?"ارفع خطة المدرسة لتبدأ":p>=100?"الملف جاهز للاعتماد ✨":"جاهزية ملف الخطة"}</b><small>تُحسب من بياناتك الفعلية: الاستمارات، البرامج، التوثيق، الأثر، التوصيات.</small>
      <div class="rd-hb"><button class="btn pri" data-rd="pack">📦 جهّز حزمة الاعتماد</button><button class="btn" data-rd="link">🔗 رابط المشرف</button></div></div></div>
    ${R.parts.length?`<div class="rd-parts">${R.parts.map(x=>`<div><span>${x.ic} ${x.lab}</span><i><em style="width:${x.of?Math.round(x.v/x.of*100):100}%"></em></i><b>${x.v}/${x.of}</b></div>`).join("")}</div>`:""}
    <h4 class="rd-h">ما ينقصك ${R.todo.filter(t=>t.a).length?"":"— لا شيء 👌"}</h4>
    ${R.todo.length?`<div class="rd-todo">${R.todo.map(t=>`<div><span>${t.ic}</span><p>${opsE(t.t)}</p>${t.a?`<button class="btn sm" data-rda="${t.a}" data-rdk="${opsE(t.k||"")}">${t.b} ←</button>`:""}</div>`).join("")}</div>`:`<div class="ops-empty" style="padding:14px">كل ما يمكن قياسه مكتمل. الصور ونتائج القياس الجديدة تضيفها عند توفرها.</div>`}
    ${cor.length?`<details class="rd-sec" open><summary>🔧 إجراءات تصحيحية مقترحة <small>(داخلية — لا تظهر في أي مخرج)</small></summary>${cor.map(c=>`<div class="rd-cor"><p><b>«${opsE(rdNm(c.it))}»</b><small>${opsE(c.why)}</small><span>أسلوب من خطتكم لم يُجرَّب بعد: <b>${opsE(c.m)}</b></span></p><div><button class="btn sm pri" data-rdc="${opsE(c.ck)}" data-rdm="${opsE(c.m)}">➕ أدرجه في استمارة الأسبوع ${W}</button><button class="btn sm ghost" data-rdx="${opsE(c.ck)}">تجاهل</button></div></div>`).join("")}</details>`:""}
    ${SM.S.length?`<details class="rd-sec"${SM.M.some(m=>!m.used)?" open":""}><summary>📊 قياس الأثر من بيانات المنصة الفعلية</summary>
      <div class="rd-src">${SM.S.map(s=>`<div><small>${opsE(s.lab)}</small><b>${s.pre}${s.unit} ← ${s.post}${s.unit}</b></div>`).join("")}</div>
      ${SM.M.length?SM.M.map(m=>`<div class="rd-cor"><p><b>«${opsE(rdNm(m.it))}»</b><small>${opsE(m.s.from)}</small></p><div>${m.used?`<span class="rd-ok">✓ مُسجّل</span>`:`<button class="btn sm pri" data-rds="${opsE(fuK(m.it))}" data-rdsi="${m.s.id}">استخدمه في قياس الأثر</button>`}</div></div>`).join(""):`<p class="sub" style="margin:6px 0 0">لا يوجد في خطتكم برنامج يقيس هذه المؤشرات مباشرة — تبقى للاطلاع فقط.</p>`}</details>`:""}
    <details class="rd-sec"><summary>⚙️ التشغيل التلقائي ومحتوى الحزمة</summary>
      <label class="ops-sw"><input type="checkbox" data-rdo="auto"${r.auto!==false?" checked":""}><span></span><b>✨ تجهيز استمارة كل أسبوع تلقائياً من خطة المدرسة</b></label><p class="sub" style="margin:2px 0 10px">عند فتح الصفحة في أسبوع جديد لم يُعبأ: تُدرج مبادراته المستحقة، بعد اكتمال المزامنة ومرة واحدة فقط — ثم تراجعها أنت وتعتمدها.</p>
      <div class="rd-pk">${[["ops","جدول برامج الخطة التشغيلية"],["wk","الاستمارات الأسبوعية للفصل"],["fin","التقرير الختامي للفصل"],["rec","متابعة توصيات المشرف"]].map(([k,l])=>`<label class="sw"><input type="checkbox" data-rdp="${k}"${pk[k]?" checked":""}> ${l}</label>`).join("")}<small>بطاقات شواهد التنفيذ تُرفق مع الاستمارات حسب مفتاحها في «📷 شواهد التنفيذ» (${OPS().evOn?"مُفعّل":"غير مُفعّل"}).</small></div></details>
    <div id="rdLink">${rdLinkV()}</div>`; }
function rdLinkV(){ const r=RD(), code=rdCode(); if(!RD_LV) return "";
  if(!code) return `<div class="rd-link"><b>🔗 رابط المشرف</b><p class="sub">يحتاج رمز المزامنة في المنصة ليُنشر — فعّل المزامنة من الصفحة الرئيسية ثم عد هنا.</p></div>`;
  if(!r.pub) return `<div class="rd-link"><b>🔗 رابط المشرف المباشر</b><p class="sub">صفحة للقراءة فقط يرى منها المشرف البرامج وما نُفّذ ووُثّق والتوصيات وما تم حيالها — بصياغة إيجابية، وتتحدث تلقائياً كلما حفظت.</p><button class="btn pri" data-rd="mk">إنشاء الرابط</button></div>`;
  const u=rdURL(), at=r.pubAt?new Date(r.pubAt).toLocaleString("ar-SA-u-nu-latn",{hour:"numeric",minute:"2-digit",day:"numeric",month:"short"}):"—";
  return `<div class="rd-link"><b>🔗 رابط المشرف المباشر</b>${r.off?`<p class="sub">الرابط متوقف الآن.</p><button class="btn pri" data-rd="on">إعادة تشغيل الرابط</button>`:`<div class="rd-qr">${window.qrcode?rdQR(u,150):""}</div><p class="sub" style="direction:ltr;word-break:break-all;text-align:center">${opsE(u)}</p><p class="sub" style="text-align:center">آخر تحديث: ${opsE(at)}</p>
    <div class="acts" style="justify-content:center"><button class="btn pri" data-rd="copy">📋 نسخ</button><button class="btn" data-rd="open">↗ فتح</button><button class="btn" data-rd="wa">واتساب</button><button class="btn" data-rd="pub">⟳ تحديث الآن</button><button class="btn ghost" data-rd="off">إيقاف</button></div>`}</div>`; }
let RD_LV=0;
function rdAct(a,el){ const r=RD();
  if(a==="pack") return rdPack();
  if(a==="link"){ RD_LV=1; rdQRLib().catch(()=>{}).then(()=>{ const x=$("#rdLink"); if(x){ x.innerHTML=rdLinkV(); x.scrollIntoView({behavior:"smooth",block:"center"}); } }); return; }
  if(a==="mk"||a==="on"){ r.off=0; rdPid(); return rdPublish().then(()=>rdQRLib().catch(()=>{})).then(()=>{ const x=$("#rdLink"); if(x) x.innerHTML=rdLinkV(); }); }
  if(a==="pub") return rdPublish().then(()=>{ const x=$("#rdLink"); if(x) x.innerHTML=rdLinkV(); });
  if(a==="off"){ r.off=1; return rdPublish().then(()=>{ const x=$("#rdLink"); if(x) x.innerHTML=rdLinkV(); }); }
  const u=r.pub?rdURL():""; if(!u) return;
  if(a==="copy"){ (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast("✓ نُسخ الرابط"),()=>{ prompt("انسخ الرابط:",u); }); }
  if(a==="open") window.open(u,"_blank");
  if(a==="wa") window.open("https://wa.me/?text="+encodeURIComponent("متابعة تنفيذ خطة التحسين المدرسية — رابط مباشر:\n"+u),"_blank"); }
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("#ovOps [data-rd],#ovOps [data-rda],#ovOps [data-rdc],#ovOps [data-rdx],#ovOps [data-rds]"); if(!b) return; const d=b.dataset; e.preventDefault();
  if(d.rd) return rdAct(d.rd,b);
  if(d.rda){ if(d.rda==="wk") return rdGo(d.rdk); if(d.rda==="kpi"){ hide("#ovOps"); return fuOpen("kpi"); } if(d.rda==="ev"&&d.rdk){ OPS_K=d.rdk; } OPS_TAB=d.rda; OPS_OPEN=""; OPS_PVK=""; return opsDraw(); }
  if(d.rdc){ rdCorApply(d.rdc,d.rdm); return opsDraw(); }
  if(d.rdx){ RD().cor[d.rdx]="x"; opsSave(); return opsDraw(); }
  if(d.rds){ rdSrcApply(d.rds,d.rdsi); return opsDraw(); } });
document.addEventListener("change",e=>{ const x=e.target; if(!x.closest||!x.closest("#ovOps")) return; const d=x.dataset;
  if(d.rdo==="auto"){ RD().auto=x.checked; opsSave(); toast(x.checked?"✓ ستُجهَّز استمارة كل أسبوع جديد تلقائياً":"أُوقف التجهيز التلقائي"); }
  if(d.rdp){ RD().pk[d.rdp]=x.checked?1:0; opsSave(); } });
{ const _b=opsBadge; opsBadge=function(){ _b.apply(this,arguments); try{ const el=$("#opsCardN"); if(!el) return; const p=rdCalc().pct, n=opsOpenNotes().length; el.textContent=[p!=null?`🎯 الجاهزية ${p}٪`:"",n?`🔁 ${n} ${n>2&&n<=10?"توصيات مفتوحة":"توصية مفتوحة"}`:""].filter(Boolean).join("  ·  "); }catch(e){} }; }
document.head.insertAdjacentHTML("beforeend",`<style>
.rd-hero{display:flex;gap:16px;align-items:center;padding:14px;border-radius:18px;background:linear-gradient(135deg,#f0fdfa,#ecfeff);border:1px solid #99f6e4}
.rd-ring{--p:0;--c:#0f766e;width:96px;height:96px;flex:0 0 96px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--c) calc(var(--p)*1%),#e2e8f0 0)}
.rd-ring b{width:76px;height:76px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:22px;font-weight:900;color:#0f3d4c}
.rd-ht{flex:1;display:flex;flex-direction:column;gap:4px}.rd-ht>b{font-size:18px;color:#0f3d4c}.rd-ht>small{color:#475569}.rd-hb{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
.rd-parts{display:grid;gap:8px;margin:12px 0}.rd-parts>div{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:8px;align-items:center;font-size:13.5px}.rd-parts i{height:9px;border-radius:9px;background:#e2e8f0;overflow:hidden}.rd-parts em{display:block;height:100%;background:#0f766e;border-radius:9px}.rd-parts b{font-size:13px;color:#0f3d4c}
.rd-h{margin:14px 0 8px;color:#0f3d4c}.rd-todo{display:grid;gap:7px}.rd-todo>div{display:flex;gap:10px;align-items:center;padding:10px 12px;border:1px solid #e2e8f0;border-radius:14px;background:#fff}.rd-todo p{flex:1;margin:0;font-weight:700;font-size:14px}.rd-todo span{font-size:18px}
.rd-sec{margin-top:12px;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;background:#fff}.rd-sec>summary{cursor:pointer;font-weight:800;color:#0f3d4c}.rd-sec>summary small{font-weight:600;color:#64748b}
.rd-cor{display:flex;gap:10px;align-items:center;flex-wrap:wrap;border-top:1px dashed #e2e8f0;padding-top:9px;margin-top:9px}.rd-cor p{flex:1 1 240px;margin:0;display:flex;flex-direction:column;gap:3px;font-size:14px}.rd-cor small{color:#64748b}.rd-cor div{display:flex;gap:6px;flex-wrap:wrap}.rd-ok{color:#16a34a;font-weight:800}
.rd-src{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.rd-src>div{flex:1 1 150px;padding:8px 10px;border-radius:12px;background:#f0f9ff;display:flex;flex-direction:column}.rd-src b{font-size:17px;color:#0f3d4c}
.rd-pk{display:flex;flex-direction:column;gap:6px}.rd-pk small{color:#64748b}
.rd-link{margin-top:12px;padding:14px;border-radius:16px;border:1px solid #bae6fd;background:#f0f9ff}.rd-link>b{font-size:16px;color:#0f3d4c}.rd-qr{display:flex;justify-content:center;margin:10px 0 4px}.rd-qr svg{border-radius:10px;border:6px solid #fff;box-shadow:0 4px 14px -6px #0f3d4c}
.rd-ix th,.rd-ix td{border:1px solid #cbd5e1;padding:7px 12px}.rd-ix th{background:#0f3d4c;color:#fff}
@media(max-width:560px){.rd-hero{flex-direction:column;text-align:center}.rd-hb{justify-content:center}}
</style>`);
window.IPF_RD={calc:rdCalc,cor:rdCor,sources:rdSources,matches:rdSrcMatches,pubData:rdPubData,packParts:rdPackParts,pack:rdPack,auto:rdAuto,cfg:RD};
