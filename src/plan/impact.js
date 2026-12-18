// 🎯 قياس الأثر من مصادر حقيقية، الاستبانات وبطاقات الملاحظة، التقاط الأرقام، توصيات الأسبوع، واجهة الأثر
/* ================= 🎯 قياس الأثر من مصادر حقيقية + 💡 توصيات الأسبوع =================
   لا رقم بلا مصدر: آلي من الاستمارات، أو عدد من عدد مُدخل، أو استبانة/بطاقة ملاحظة برابط، أو رقم ملتقط مما لُصق (يُعتمد بضغطة).
   نسبة تقدم التنفيذ ونسبة تحقق الأثر مؤشران منفصلان في تقرير المشرف. */
FU.wr=FU.wr||{}; FU.capD=FU.capD||{};
const fuElNo=it=>{ const e=elxOf(it||{}); return e?ELX.indexOf(e)+1:0; };
const FU_MP={
  1:{k:"auto",rx:/موعد/,lab:"نسبة الإجراءات المستحقة المنفذة في موعدها"},
  2:{k:"cnt",rx:/بلاغ/,a:"بلاغات أُغلقت في موعدها",n:"البلاغات المستحقة",lab:"نسبة البلاغات المغلقة في موعدها"},
  3:{k:"cnt",rx:/عوايق|عوائق/,a:"عوائق عولجت",n:"العوائق القابلة للحل مدرسياً",lab:"نسبة العوائق المعالجة"},
  4:{k:"sv",noTgt:1,tn:"استبانة أثر الشراكة لأولياء الأمور",who:"أولياء الأمور",lab:"نسبة الاستجابات الإيجابية لأولياء الأمور",
     qs:["أطّلع بانتظام على مستوى ابني وتقدمه الدراسي","تتواصل المدرسة معي بوضوح وفي الوقت المناسب","البرامج الأسرية التي تقدمها المدرسة مفيدة لي ولابني","أشارك في برامج المدرسة وأنشطتها"]},
  5:{k:"cnt",rx:/تحسن/,a:"مستفيدون تحسّن مستواهم",n:"المستفيدون",lab:"نسبة المستفيدين الذين تحسّن مستواهم في المهارة المستهدفة"},
  6:{k:"sv",rx:/الدروس/,multi:1,tn:"بطاقة ملاحظة صفية",who:"الملاحِظ بعد كل زيارة صفية",lg:["لم يتحقق","متحقق تماماً"],lab:"نسبة تحقق مؤشرات التنويع في الدروس الملاحظة",
     qs:["نوّع المعلم استراتيجيات التدريس بما يناسب أهداف الدرس","شارك معظم الطلاب مشاركة نشطة","رُبط التعلم بمواقف من حياة الطلاب","تحقق المعلم من فهم الطلاب أثناء الدرس"]},
  7:{k:"cnt",rx:/اتقان/,pre:1,a:"طلاب أتقنوا المهارات المستهدفة",n:"الطلاب المختبَرون",lab:"نسبة إتقان المهارات القرائية والعددية المستهدفة"},
  8:{k:"cnt",rx:/تحسن/,a:"طلاب تحسّن أداؤهم",n:"العينة المستهدفة",lab:"نسبة العينة التي تحسّن أداؤها في مهارات التفكير"},
  9:{k:"cnt",rx:/مهمه رقميه|انجاز/,a:"طلاب أنجزوا المهمة الرقمية بإتقان",n:"الطلاب المستهدفون",lab:"نسبة إنجاز المهمة الرقمية وفق معيار الإتقان"},
  10:{k:"cnt",rx:/التغذيه|استجابه/,a:"أعمال ظهرت فيها الاستجابة للتغذية الراجعة",n:"أعمال العينة المفحوصة",lab:"نسبة ظهور الاستجابة للتغذية الراجعة"},
  11:{k:"sv",rx:/دافعيه/,pre:1,tn:"استبانة دافعية التعلم للطلاب",who:"الطلاب",lab:"نسبة الاستجابات الإيجابية في استبانة الدافعية",
     qs:["أحب الحضور إلى المدرسة","أشارك في الحصص بحماس","أشعر بالتقدير عندما أبذل جهداً","أحرص على الانضباط والالتزام بالأنظمة"]},
  12:{k:"cnt",rx:/انتاج|مقوم/,a:"مشاركون أنتجوا عملاً مقوّماً",n:"المشاركون المنتظمون",lab:"نسبة المشاركين المنتجين لعمل مقوّم"},
  13:{k:"cnt",rx:/ممارسه|المعلمين/,a:"معلمون طبّقوا الممارسة المحسّنة",n:"المعلمون المستهدفون",lab:"نسبة المعلمين المطبّقين للممارسة المحسّنة"},
  14:{k:"cnt",rx:/اتقان/,pre:1,ext:1,a:"طلاب أتقنوا المهارات المستهدفة",n:"الطلاب المختبَرون",lab:"نسبة إتقان المهارات المستهدفة (تحصيلي/قدرات)"},
  15:{k:"num",rx:/نقل/,a:"ممارسات ناجحة نُقلت ووُثّق أثرها",lab:"عدد الممارسات الناجحة المنقولة والموثق أثرها"}
};
const fuMP=it=>FU_MP[fuElNo(it)]||{k:"m"};
const fuHas=v=>v!==undefined&&v!==null&&String(v).trim()!=="";
const fuNum=v=>+AR_DIG(String(v)).replace(/[٫,]/,".");
function fuClauses(it){ return String(it.target||"").split(/—\s*دليل القياس|دليل القياس/)[0].split(/[؛;]/).map(s=>s.replace(/^[\s.،:-]+|[\s.،:-]+$/g,"")).filter(Boolean); }
function fuTgt1(t,k){ t=AR_DIG(t); if(k==="num"){ const m=t.match(/(\d+)\s*(?:ممارس|برنامج|برامج|ادوات|أدوات|لقاء)/); if(m) return {mode:"num",v:+m[1]}; if(/ممارستين|برنامجين|أداتين|اداتين|لقاءين|نشاطين/.test(t)) return {mode:"num",v:2}; return null; } return fuTgtParse(t); }
function fuTgtOf(it,mp){ const C=fuClauses(it); let c=mp.rx?C.find(x=>mp.rx.test(norm(x))):null, p=c?fuTgt1(c,mp.k):null;
  if(!p&&!mp.noTgt) for(const x of C){ const q=fuTgt1(x,mp.k); if(q){ p=q; c=x; break; } }
  return {c:c||C[0]||"",p:mp.noTgt?null:p}; }
const fuPc=(a,b)=>fuHas(a)&&fuHas(b)&&fuNum(b)>0&&fuNum(a)>=0&&fuNum(a)<=fuNum(b)?Math.round(fuNum(a)/fuNum(b)*1000)/10:null;
const fuDue=A=>{ let d=0,c=0; A.forEach(p=>{ d+=p.due.length; c+=p.covDue.length; }); return {d,c}; };
function fuKpi(it,A){ const kk=fuK(it), o=FU.kpi[kk]||{}, mp=fuMP(it), T=fuTgtOf(it,mp), p=T.p||{};
  let kind=o.kind||((fuHas(o.pre)||fuHas(o.post))&&mp.k!=="num"?"m":mp.k); if(kind==="auto"&&mp.k!=="auto") kind="m";
  const mode=o.mode||(kind==="num"?"num":p.mode)||"abs", tv=fuHas(o.tv)?fuNum(o.tv):(p.v!==undefined?p.v:null);
  let pre=null, post=null, from="", wait=""; const mn=mp.multi?3:5;
  if(kind==="auto"){ const D=fuDue(A||fuAll()); if(D.d){ post=Math.round(D.c/D.d*100); from=`آلياً من استمارات الخطة الأسبوعية: ${D.c} من ${D.d} موعداً مستحقاً`; } else wait="لم يحن أي موعد مستحق بعد"; }
  else if(kind==="cnt"){ pre=fuPc(o.preA,o.preN); post=fuPc(o.postA,o.postN); const s=[]; if(pre!==null) s.push(`القبلي ${o.preA} من ${o.preN}`); if(post!==null) s.push(`البعدي ${o.postA} من ${o.postN}`); if(s.length) from=(fuHas(o.from)?o.from.trim()+": ":"")+s.join("، "); }
  else if(kind==="sv"){ const R=o.rs||{}, f=z=>z&&z.n>=mn&&z.pos!=null?z.pos:null; pre=f(R.pre); post=f(R.post); const nm=mp.tn||"استبانة قياس"; const s=[]; if(R.pre&&R.pre.n) s.push(`القبلي ن=${R.pre.n}`); if(R.post&&R.post.n) s.push(`البعدي ن=${R.post.n}`); if(s.length) from=`${nm} (${s.join("، ")})`;
    const ph=o.sv_post?"post":o.sv_pre?"pre":""; if(ph&&(!R[ph]||R[ph].n<mn)) wait=`بانتظار ${mn} ${mp.multi?"بطاقات":"استجابات"} على الأقل في ${ph==="pre"?"القبلي":"البعدي"} (الحالي: ${R[ph]&&R[ph].n||0})`; }
  else { pre=fuHas(o.pre)?fuNum(o.pre):null; post=fuHas(o.post)?fuNum(o.post):null; if(fuHas(o.from)) from=o.from.trim(); }
  const dir=+(o.dir||1)<0?-1:1, needPre=mode==="delta"||!!mp.pre;
  let res=null; if(post!==null){ if(tv!==null){ if(mode==="delta"){ if(pre!==null) res=(post-pre)*dir>=tv; } else res=dir>0?post>=tv:post<=tv; } else if(pre!==null) res=(post-pre)*dir>0; }
  if(post!==null&&!from&&kind!=="auto") wait=wait||"اذكر مصدر الرقم ليقبله المشرف";
  if(res===null&&post!==null&&mode==="delta"&&pre===null) wait="يلزم القياس القبلي للمقارنة";
  const ind=fuHas(o.ind)?o.ind:(mp.lab||fuShort(T.c,140));
  return {kind,mode,tv,pre,post,ind,res,diff:pre!==null&&post!==null?+(post-pre).toFixed(2):null,from,wait,needPre,unit:kind==="num"||mode==="num"?"":"%",mp,o,dir,clause:T.c}; }
/* المؤشران المنفصلان */
function fuInd(A){ A=A||fuAll(); const D=fuDue(A), K=A.map(p=>fuKpi(p.it,A)), M=K.filter(k=>k.res!==null), ok=M.filter(k=>k.res).length;
  return {exe:D.d?Math.round(D.c/D.d*100):null,d:D.d,c:D.c,meas:M.length,ach:ok,imp:M.length?Math.round(ok/M.length*100):null,tot:A.length}; }
/* مؤشرات خارجية مساندة (القدرات والتحصيلي) من ملف الإنجاز في المنصة */
function fuExt(){ const P=platData(), o=P&&P.out; if(!o) return []; return [["t","متوسط التحصيلي"],["q","متوسط القدرات"]].map(([k,n])=>{ const s=o[k]; if(!s||!s.v||s.v.length<2) return null; const L=s.v.length, a=s.v[L-2], b=s.v[L-1]; return {n,y0:s.ys[L-2],y1:s.ys[L-1],a,b,d:+(b-a).toFixed(2)}; }).filter(Boolean); }
/* ===== الاستبانات وبطاقات الملاحظة (روابط عامة مجهولة الهوية) ===== */
let FU_SVT=0;
const fuTok=()=>[...crypto.getRandomValues(new Uint8Array(28))].map(x=>"abcdefghijklmnopqrstuvwxyz0123456789"[x%36]).join("");
const fuSvUrl=t=>location.origin+"/api/sync?svp="+t;
function fuQs(it,o){ const q=fuHas(o.qs)?String(o.qs).split("\n").map(x=>x.trim()).filter(Boolean):null; if(q&&q.length) return q.slice(0,12); const mp=fuMP(it); if(mp.qs) return mp.qs.slice(); const e=fuShort(fuEl(it),60); return [`حققت مبادرة «${e}» أهدافها`,`لاحظتُ أثراً إيجابياً للمبادرة على التعلم`,`أرغب في استمرار المبادرة وتطويرها`]; }
function fuSvBody(it,o,ph,off){ const mp=fuMP(it); return {t:`${mp.tn||"استبانة قياس أثر"} — ${ph==="pre"?"القياس القبلي":"القياس البعدي"}`,school:ST.school||"",intro:mp.multi?"تُعبَّأ بطاقة لكل زيارة أو حالة، دون ذكر أسماء. قيّم كل عبارة من 1 إلى 5.":`لقياس أثر «${fuShort(fuEl(it),70)}» وتطويرها. الاستبانة مجهولة الهوية وتستغرق أقل من دقيقة.`,qs:fuQs(it,o),groups:[],lg:mp.lg||null,multi:mp.multi?1:0,off:off?1:0}; }
async function fuSvPut(tok,body){ const c=evCode(); const r=await fetch("/api/sync?svt="+tok,{method:"PUT",headers:{"x-code":c,"content-type":"application/json"},body:JSON.stringify(body)}); if(!r.ok) throw new Error(r.status); }
async function fuSvMake(kk,ph){ const c=evCode(); if(!c) return toast("افتح المنصة الرئيسية وسجّل الدخول برمز المدرسة أولاً، ثم أعد المحاولة",4500);
  const it=SCHOOL.items.find(x=>fuK(x)===kk); if(!it) return; const o=FU.kpi[kk]=FU.kpi[kk]||{}; o.kind="sv"; busy("جارٍ إنشاء الرابط…");
  try{ const tok=fuTok(); await fuSvPut(tok,fuSvBody(it,o,ph)); if(ph==="post"&&o.sv_pre){ try{ await fuSvPut(o.sv_pre,fuSvBody(it,o,"pre",1)); }catch(e){} }
    o["sv_"+ph]=tok; o.rs=o.rs||{}; o.rs[ph]={n:0,pos:null}; fuSave(); busy(null); fuDraw(); toast(ph==="pre"?"📋 رابط القياس القبلي جاهز — أرسله للمستهدفين":"📋 رابط القياس البعدي جاهز — وأُغلق القبلي",4000); }
  catch(e){ busy(null); toast("تعذّر إنشاء الرابط — تحقق من الاتصال وأعد المحاولة",4000); } }
const fuPos=z=>{ if(!z||!z.n) return {n:0,pos:null}; let a=0,t=0; (z.dist||[]).forEach(d=>{ a+=(d[3]||0)+(d[4]||0); t+=d.reduce((x,y)=>x+y,0); }); return {n:z.n,pos:t?Math.round(a/t*1000)/10:null}; };
async function fuSvPull(force){ const c=evCode(), L=[]; Object.values(FU.kpi).forEach(o=>{ if(o.sv_pre) L.push(o.sv_pre); if(o.sv_post) L.push(o.sv_post); });
  if(!c||!L.length||!navigator.onLine) return false; if(!force&&Date.now()-FU_SVT<60000) return false; FU_SVT=Date.now();
  try{ const r=await fetch("/api/sync?svq="+L.join(","),{headers:{"x-code":c},cache:"no-store"}); if(!r.ok) return false; const J=await r.json(); let ch=0;
    Object.values(FU.kpi).forEach(o=>{ ["pre","post"].forEach(ph=>{ const t=o["sv_"+ph]; if(!t||!J[t]) return; const v=fuPos(J[t]); o.rs=o.rs||{}; if(JSON.stringify(o.rs[ph])!==JSON.stringify(v)){ o.rs[ph]=v; ch++; } }); });
    if(ch){ fuSave(); const ae=document.activeElement; if(FU_TAB==="kpi"&&!FU_PV&&$("#ovFU").classList.contains("on")&&!(ae&&ae.closest&&ae.closest("#fuBody")&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName))) fuDraw(); }
    return true; }catch(e){ return false; } }
/* ===== التقاط أرقام الأثر مما يُلصق أو يُكتب في الاستمارات ===== */
const FU_UNITS="طلاب|الطلاب|دروس|الدروس|معلمين|المعلمين|مبادرات|المبادرات|إجراءات|الإجراءات|اجراءات|بلاغات|البلاغات|مستفيدين|المستفيدين|العينة|عينة|مشاركين|المشاركين|حصص|الحصص|الخطط|خطط|أولياء|اولياء";
function fuNumIn(l){ const t=AR_DIG(String(l||"")).replace(/٪/g,"%").replace(/(\d)[٫,](\d)/g,"$1.$2"); const ok=v=>v>=0&&v<=100;
  let m=t.match(/من\s*(\d+(?:\.\d+)?)\s*%?\s*(?:إلى|الى|حتى|ل)\s*(\d+(?:\.\d+)?)\s*%/); if(m&&ok(+m[1])&&ok(+m[2])) return {pre:+m[1],post:+m[2]};
  m=t.match(/(?:القبلي|قبلي|قبل)[^\d]{0,15}(\d+(?:\.\d+)?)\s*%?[^\d]{1,40}?(?:البعدي|بعدي|بعد)[^\d]{0,15}(\d+(?:\.\d+)?)/); if(m&&ok(+m[1])&&ok(+m[2])) return {pre:+m[1],post:+m[2]};
  m=t.match(new RegExp("(\\d+(?:\\.\\d+)?)\\s*%\\s*من\\s*(?:"+FU_UNITS+")")); if(m&&ok(+m[1])) return {pre:null,post:+m[1]};
  return null; }
const fuHash=s=>{ let h=5381; s=String(s); for(let i=0;i<s.length;i++) h=((h<<5)+h+s.charCodeAt(i))|0; return (h>>>0).toString(36); };
function fuCaps(){ const D=fuDB(), out=[], seen=new Set();
  Object.entries(D).forEach(([k,v])=>(v&&v.rows||[]).forEach(r=>{ const els=splitLines(r.el||""), its=els.map(l=>schoolItemFor(l,r.d)).filter(Boolean);
    els.concat(cleanLines(r.proc||"")).forEach(l=>{ if(/مستهدف|المستهدفه|قياس الاثر ومقارنه/.test(norm(l))) return; const m=fuNumIn(l); if(!m) return; const it=els.includes(l)?(schoolItemFor(l,r.d)||its[0]):(new Set(its).size===1?its[0]:(schoolItemFor(l,r.d)||its[0])); if(!it) return; if(SCHOOL.items.some(x=>norm(String(x.proc||"")+" "+String(x.target||"")).includes(norm(l).slice(0,60)))) return; const id=fuHash(fuK(it)+"|"+l); if(seen.has(id)||FU.capD[id]) return; seen.add(id); out.push({id,k,l,it,pre:m.pre,post:m.post}); }); }));
  return out.sort((a,b)=>fuIdx(b.k)-fuIdx(a.k)); }
/* ===== 💡 توصيات الأسبوع: منبثقة من خطة المدرسة المعتمدة لدى المشرف ومن حالة التنفيذ الفعلية ===== */
const fuSplit=s=>String(s||"").split(/[؛;،,\n]/).map(x=>x.replace(/^[\s.\-–•]+|[\s.]+$/g,"")).filter(x=>x.length>2);
function fuWeekRecs(){ const A=fuAll(), ck=fuCurK(), ci=Math.max(0,fuIdx(ck)), R=[], per={};
  const TK=allWeekKeys(+String(ck).split("-")[0]), left=TK.length-1-TK.indexOf(ck);
  const who=it=>commOf(it.comm||it.resp)[0]||"لجنة التميز";
  const CAP={1:3,2:3,3:2,4:2,5:2,6:4}, nb={}; const add=(p,pri,ic,t,why,act)=>{ const kk=p?fuK(p.it):"_"; if(p&&(per[kk]||0)>=2) return; if((nb[pri]||0)>=CAP[pri]) return; t=t.replace(/\s+/g," ").trim(); if(R.some(r=>r.t===t)) return; if(p) per[kk]=(per[kk]||0)+1; nb[pri]=(nb[pri]||0)+1; R.push({id:fuHash(kk+"|"+t),pri,ic,t,why,who:p?who(p.it):"مدير المدرسة",it:p?p.it:null,act}); };
  const lastDue=p=>p.due.length?fuIdx(p.due[p.due.length-1]):-1; A.slice().sort((x,y)=>lastDue(y)-lastDue(x)).forEach(p=>{ const no=p.it.no||"", pend=p.P.filter(x=>!p.m.procs.some(l=>fuOv(x,l)>=.5)), first=pend[0]||p.P[ci%Math.max(1,p.P.length)]||fuEl(p.it);
    if(p.st==="late"||(p.st==="none"&&p.due.length)) add(p,1,"⚠️",`استدرك المبادرة ${no}: ${fuShort(first,120)}`,"فات موعدها في الخطة دون تنفيذ","add");
    else if(p.keys.includes(ck)&&!p.m.weeks.has(ck)) add(p,2,"📅",`نفّذ هذا الأسبوع (المبادرة ${no}): ${fuShort(first,120)}`,"موعدها في الخطة هذا الأسبوع","add");
    const k=fuKpi(p.it,A);
    if(k.kind!=="auto"&&p.done.length&&k.needPre&&k.pre===null&&!(k.kind==="sv"&&k.o.sv_pre)) add(p,3,"🎯",`طبّق القياس القبلي للمبادرة ${no}: ${fuShort(k.ind,90)}`,"بدأ التنفيذ ويلزم رقم قبلي للمقارنة","kpi");
    else if(k.kind!=="auto"&&left<=3&&p.done.length&&k.post===null) add(p,3,"🎯",`طبّق القياس البعدي للمبادرة ${no}: ${fuShort(k.ind,90)}`,`بقي ${left===0?"هذا الأسبوع فقط":left===1?"أسبوع واحد":left===2?"أسبوعان":"3 أسابيع"} على نهاية الفصل`,"kpi");
    if(p.done.length&&!p.m.ev){ const e=fuSplit(p.it.evid)[0]; add(p,4,"📷",`وثّق شاهداً للمبادرة ${no}${e?`: ${fuShort(e,70)}`:""}`,"نُفّذت دون شاهد موثق","ev"); }
    { const G=fuGNext(p.it,1)[0]; if(p.keys.includes(ck)&&G){ const n0=R.length; add(p,5,G.star?"⭐":"🧩",`نشاط مقترح للمبادرة ${p.it.no||""}: ${G.t}`,G.star?"متوافق مع المشرف وخطة المدرسة":G.src.has("sup")?"من خطة المشرف":G.src.has("sch")?"من خطة المدرسة التحسينية":"مثال تطبيقي يسير","gx"); if(R.length>n0){ R[n0].gid=G.id; R[n0].who=fuWho(G); } } }
    if(p.keys.includes(ck)){ const ms=fuSplit(p.it.meth); if(ms.length) add(p,5,"💡",`جرّب أسلوب «${fuShort(ms[ci%ms.length],60)}» في «${fuShort(fuEl(p.it),60)}»`,"من أساليب التحسين في خطة المدرسة",null); } });
  FU.notes.filter(n=>n.st!=="d").slice(0,2).forEach(n=>add(null,2,"🧑‍🏫",`نفّذ توصية المشرف: ${fuShort(n.t,120)}`,"توصية مسجلة لم تُغلق بعد","notes"));
  if(R.length<5){ const px=A.filter(p=>fuGuideActs(p.it).length); for(let j=0;j<px.length&&R.length<5;j++){ const p=px[(ci*3+j)%px.length], G=fuGNext(p.it,1)[0]; if(!G) continue; const n0=R.length; add(p,6,G.star?"⭐":"🧩",`نشاط مقترح للمبادرة ${p.it.no||""}: ${G.t}`,G.star?"متوافق مع المشرف وخطة المدرسة":G.src.has("sup")?"من خطة المشرف":G.src.has("sch")?"من خطة المدرسة التحسينية":"مثال تطبيقي يسير","gx"); if(R.length>n0){ R[n0].gid=G.id; R[n0].who=fuWho(G); } } }
  if(R.length<5){ const pool=A.filter(p=>fuSplit(p.it.meth).length); for(let j=0;j<pool.length&&R.length<5;j++){ const p=pool[(ci+j)%pool.length], ms=fuSplit(p.it.meth); add(p,6,"💡",`جرّب أسلوب «${fuShort(ms[(ci+j)%ms.length],60)}» في «${fuShort(fuEl(p.it),60)}»`,"من أساليب التحسين في خطة المدرسة",null); } }
  return R.sort((a,b)=>a.pri-b.pri).slice(0,7); }
function fuWkPage(){ const ck=fuCurK(), R=fuWeekRecs(), D=FU.wr[ck]||{};
  return `${fuHead(`توصيات الأسبوع لرفع مستوى تنفيذ خطة البناء والتحسين — الأسبوع ${fuWL(ck)} (${fuWH(ck)}هـ)`)}${fuBasic()}<h4>المهام المقترحة لهذا الأسبوع (من إجراءات الخطة وأساليبها وشواهدها ومواعيدها):</h4>
  <table><tr><th style="width:5%">م</th><th>التوصية</th><th style="width:9%">المبادرة</th><th style="width:16%">المسؤول</th><th style="width:20%">المسوّغ</th><th style="width:9%">التنفيذ</th></tr>${R.map((r,i)=>`<tr><td class="d">${i+1}</td><td style="text-align:right">${esc(r.t)}</td><td>${esc(r.it?r.it.no||"—":"—")}</td><td>${esc(r.who)}</td><td style="font-size:12px">${esc(r.why)}</td><td>${D[r.id]?'<span class="st-ok">✅ تم</span>':"☐"}</td></tr>`).join("")||`<tr><td colspan="6">لا توجد توصيات لهذا الأسبوع.</td></tr>`}</table>${fuFoot()}`; }
function fuUiWk(){ const ck=fuCurK(), R=fuWeekRecs(), D=FU.wr[ck]||{}, n=R.filter(r=>D[r.id]).length;
  return `<div class="fu-wkh"><b>💡 توصيات الأسبوع ${esc(fuWL(ck))}</b><span class="${n===R.length&&R.length?"st-ok":""}">${n} من ${R.length} منفذة</span></div>
  <p class="sub">مهام بسيطة منبثقة من خطة المدرسة المعتمدة لدى المشرف (إجراءاتها وأساليبها وشواهدها ومواعيدها) ومن حالة التنفيذ الفعلية. تتجدد تلقائياً كل أسبوع.</p>
  <div class="fu-list">${R.map(r=>`<div class="fu-c fu-wr${D[r.id]?" done":""}" data-wid="${r.id}"${r.it?` data-xk="${esc(fuK(r.it))}"`:""}><label class="fu-wt"><input type="checkbox" data-fwr="1"${D[r.id]?" checked":""}><span>${esc(r.t)}</span></label>
    <div class="fu-m"><span>${r.ic} ${esc(r.why)}</span>${r.it?`<span>المبادرة ${esc(r.it.no||"")}</span>`:""}<span>👤 ${esc(r.who)}</span></div>
    ${r.act==="add"&&r.it?`<div class="fu-a"><button class="btn sm" data-fua="add" data-id="${r.it.id}">➕ أدرجها في استمارة هذا الأسبوع</button></div>`:r.act==="gx"&&r.it?`<div class="fu-a"><button class="btn sm" data-fua="gadd" data-gid="${r.gid}">➕ أضفه لاستمارة هذا الأسبوع</button></div>`:r.act==="kpi"?`<div class="fu-a"><button class="btn sm" data-fua="go" data-t="kpi">🎯 افتح أداة القياس</button></div>`:r.act==="notes"?`<div class="fu-a"><button class="btn sm" data-fua="go" data-t="notes">🧑‍🏫 توصيات المشرف</button></div>`:""}</div>`).join("")||`<div class="fu-empty">✅ لا توجد مهام معلّقة لهذا الأسبوع.</div>`}</div>`; }
/* ===== واجهة الأثر ===== */
function fuIndBox(I){ return `<div class="fu-ind"><div><b>${I.exe===null?"—":I.exe+"%"}</b><span>نسبة تقدم التنفيذ</span><small>${I.d?`${I.c} من ${I.d} موعداً مستحقاً — آلياً من الاستمارات`:"لم يحن أي موعد بعد"}</small></div><div><b>${I.imp===null?"—":I.imp+"%"}</b><span>نسبة تحقق الأثر</span><small>${I.meas?`تحقق ${I.ach} من ${I.meas} ${I.meas>2&&I.meas<11?"مستهدفات مقيسة":"مستهدفاً مقيساً"}`:"لم يكتمل قياس أي مستهدف بعد"}</small></div></div>`; }
const fuV=(x,u)=>x===null?"—":x+(u||"");
const fuNr=(n,m)=>m?(n===1?"بطاقة واحدة":n===2?"بطاقتان":n>=3&&n<=10?n+" بطاقات":n+" بطاقة"):(n===1?"استجابة واحدة":n===2?"استجابتان":n>=3&&n<=10?n+" استجابات":n+" استجابة");
function fuSvBox(it,k){ const o=k.o, mp=k.mp, R=o.rs||{}, mn=mp.multi?3:5;
  if(!o.sv_pre&&!o.sv_post) return `<div class="fu-sv"><p class="sub" style="margin:4px 0">📋 ${esc(mp.tn||"استبانة قياس")} — يعبئها: ${esc(mp.who||"المستفيدون")}. ${mp.multi?"بطاقة لكل زيارة أو حالة.":"مجهولة الهوية، أقل من دقيقة."} تُحسب النسبة من الاستجابات الإيجابية (4 و5 من 5).</p>
    <label class="fu-f">العبارات (سطر لكل عبارة)<textarea class="in" rows="4" data-kf="qs">${esc(fuQs(it,o).join("\n"))}</textarea></label>
    <div class="fu-a"><button class="btn sm pri" data-fua="svmk" data-ph="pre">📋 أنشئ رابط القياس القبلي</button>${k.needPre?"":`<button class="btn sm" data-fua="svmk" data-ph="post">أو قياس بعدي فقط</button>`}</div></div>`;
  const row=(ph,l)=>{ const t=o["sv_"+ph]; if(!t) return ""; const z=R[ph]||{n:0}; const u=fuSvUrl(t);
    return `<div class="fu-svr"><b>${l}</b><span>${z.n?fuNr(z.n,mp.multi):"لا ردود بعد"}${z.pos!=null?` — إيجابية ${z.pos}%`:""}${(z.n||0)<mn?` <small>(الحد الأدنى ${mn})</small>`:""}${ph==="pre"&&o.sv_post?" <small>🔒 مغلق</small>":""}</span>
     ${ph==="pre"&&o.sv_post?"":`<div class="fu-a"><button class="btn sm" data-fua="svcp" data-u="${esc(u)}">📋 نسخ الرابط</button><button class="btn sm" data-fua="svwa" data-u="${esc(u)}" data-n="${esc(mp.tn||"استبانة")}">💬 واتساب</button><a class="btn sm" href="${esc(u)}" target="_blank" rel="noopener">فتح</a></div>`}</div>`; };
  return `<div class="fu-sv">${row("pre","القياس القبلي")}${row("post","القياس البعدي")}<div class="fu-a">${o.sv_pre&&!o.sv_post?`<button class="btn sm pri" data-fua="svmk" data-ph="post">⏭️ أغلق القبلي وابدأ البعدي</button>`:""}<button class="btn sm ghost" data-fua="svpull">🔄 تحديث النتائج</button></div></div>`; }
function fuKpiCard(it,A){ const k=fuKpi(it,A), kk=fuK(it), mp=k.mp, o=k.o, sel=(v,c)=>v===c?" selected":"";
  const kinds=[...(mp.k==="auto"?[["auto","آلي من الاستمارات"]]:[]),["cnt","عدد من عدد ← نسبة"],["sv","استبانة أو بطاقة ملاحظة برابط"],["num","عدد مطلق"],["m","نسبة جاهزة من مصدر آخر"]];
  let body="";
  if(k.kind==="auto") body=`<div class="fu-auto">📊 <b data-live="post">${fuV(k.post,"%")}</b> <small>${esc(k.from||k.wait)}</small></div>`;
  else if(k.kind==="cnt"){ const r=(ph,l)=>`<div class="fu-cnt"><span>${l}</span><input class="in" data-kf="${ph}A" inputmode="decimal" value="${esc(o[ph+"A"]??"")}" placeholder="المحقق"><i>من</i><input class="in" data-kf="${ph}N" inputmode="decimal" value="${esc(o[ph+"N"]??"")}" placeholder="الإجمالي"><b data-live="${ph}">${fuV(k[ph],"%")}</b></div>`;
    body=`<div class="sub fu-fx">📐 النسبة = ${esc(mp.a||"العدد المحقق")} ÷ ${esc(mp.n||"الإجمالي")}</div>${r("pre","القبلي")}${r("post","البعدي")}<label class="fu-f">أداة/سجل القياس (يظهر للمشرف)<input class="in" data-kf="from" value="${esc(o.from||"")}" placeholder="مثال: اختبار تشخيصي، سجل البلاغات، قائمة تحقق"></label>`; }
  else if(k.kind==="sv") body=fuSvBox(it,k);
  else if(k.kind==="num") body=`<div class="fu-g"><label class="fu-f">${esc(mp.a||"العدد المتحقق")}<input class="in" data-kf="post" inputmode="decimal" value="${esc(o.post??"")}"></label><label class="fu-f">الدليل (يظهر للمشرف)<input class="in" data-kf="from" value="${esc(o.from||"")}" placeholder="مثال: ملف الممارسات، تقرير النقل"></label></div>`;
  else body=`<div class="fu-g"><label class="fu-f">القبلي %<input class="in" data-kf="pre" inputmode="decimal" value="${esc(o.pre??"")}"></label><label class="fu-f">البعدي %<input class="in" data-kf="post" inputmode="decimal" value="${esc(o.post??"")}"></label><label class="fu-f">الاتجاه المرغوب<select class="in" data-kf="dir"><option value="1"${sel(String(o.dir||1),"1")}>ارتفاع</option><option value="-1"${sel(String(o.dir||1),"-1")}>انخفاض (غياب، تأخر…)</option></select></label></div><label class="fu-f">مصدر الرقم (إلزامي ليقبله المشرف)<input class="in" data-kf="from" value="${esc(o.from||"")}" placeholder="مثال: نظام نور — تقرير الغياب الشهري"></label>`;
  const ext=mp.ext?fuExt():[];
  return `<div class="fu-c" data-kk="${esc(kk)}"><div class="fu-h"><b>${esc(it.no||"—")}</b><span>${esc(fuShort(fuEl(it),80))}</span>${fuResEm(k)}</div>
   <div class="fu-g"><label class="fu-f">أداة القياس<select class="in" data-kf="kind">${kinds.map(([v,l])=>`<option value="${v}"${sel(k.kind,v)}>${l}</option>`).join("")}</select></label><label class="fu-f">نوع المستهدف<select class="in" data-kf="mode"><option value="abs"${sel(k.mode,"abs")}>بلوغ نسبة</option><option value="delta"${sel(k.mode,"delta")}>زيادة بمقدار (نقطة)</option><option value="num"${sel(k.mode,"num")}>بلوغ عدد</option></select></label><label class="fu-f">المستهدف<input class="in" data-kf="tv" inputmode="decimal" value="${esc(fuHas(o.tv)?o.tv:(k.tv??""))}" placeholder="${k.tv===null?"تحسّن عن القبلي":""}"></label></div>
   <label class="fu-f">مؤشر القياس<input class="in" data-kf="ind" value="${esc(k.ind)}"></label>${k.clause?`<div class="sub fu-fx">من الخطة: ${esc(fuShort(k.clause,140))}</div>`:""}
   ${body}${ext.length?`<div class="fu-ext">📈 مؤشر خارجي مساند من ملف الإنجاز: ${ext.map(x=>`${esc(x.n)} ${x.y0}هـ ← ${x.y1}هـ: ${x.a} ← ${x.b} (${x.d>0?"+":""}${x.d})`).join(" · ")}</div>`:""}
   <small class="fu-src" data-live="src">${k.from?"المصدر: "+esc(k.from):esc(k.wait||"")}</small></div>`; }
function fuResEm(k){ return `<em class="${k.res===true?"st-ok":k.res===false?"st-mid":""}" data-live="res">${k.res===true?"✅ تحقق":k.res===false?"⏳ لم يتحقق بعد":"بانتظار القياس"}</em>`; }
function fuUiKpi(){ fuSvPull(); const A=fuAll(), caps=fuCaps();
  return `${fuIndBox(fuInd(A))}${caps.length?`<div class="fu-c fu-cap"><b>📥 أرقام أثر ملتقطة من استماراتك — اعتمدها بضغطة</b>${caps.slice(0,8).map(c=>`<div class="fu-capr" data-cid="${esc(c.id)}"><span>المبادرة ${esc(c.it.no||"")}: «${esc(fuShort(c.l,90))}» ← ${c.pre!=null?`قبلي ${c.pre}%، `:""}بعدي ${c.post}% <small>(${esc(fuWL(c.k))})</small></span><div class="fu-a"><button class="btn sm pri" data-fua="capok">✓ اعتمد</button><button class="btn sm" data-fua="capno">تجاهل</button></div></div>`).join("")}</div>`:""}
  <p class="sub">لكل مبادرة أداة قياس مقترحة من مؤشرها في الخطة؛ غيّرها متى شئت. لا يُحتسب رقم بلا مصدر، ويظهر مصدر كل رقم في تقرير المشرف.</p>
  <div class="fu-list">${A.map(p=>fuKpiCard(p.it,A)).join("")}</div>`; }
function fuKpiLive(kc){ const it=SCHOOL.items.find(x=>fuK(x)===kc.dataset.kk); if(!it) return; const k=fuKpi(it), q=s=>kc.querySelector(`[data-live="${s}"]`);
  const em=q("res"); if(em) em.outerHTML=fuResEm(k); ["pre","post"].forEach(ph=>{ const e=q(ph); if(e) e.textContent=fuV(k[ph],k.unit); }); const s=q("src"); if(s) s.textContent=k.from?"المصدر: "+k.from:(k.wait||"");
  const ib=$("#fuBody .fu-ind"); if(ib) ib.outerHTML=fuIndBox(fuInd()); }
/* صفحة الأثر في تقرير المشرف: المؤشران المنفصلان + مصدر كل رقم */
function fuKpiPage(A,word){ A=A||fuAll(); const I=fuInd(A), rows=A.map(p=>({p,k:fuKpi(p.it,A)}));
  const res=x=>x.k.res===true?'<span class="st-ok">✅ تحقق</span>':x.k.res===false?'<span class="st-mid">⏳ لم يتحقق بعد</span>':'<span style="color:#8a9480">بانتظار القياس</span>';
  const tg=x=>x.k.tv===null?(x.k.pre!==null?"تحسّن عن القبلي":"—"):x.k.mode==="delta"?`+${x.k.tv} نقطة`:x.k.mode==="num"?`${x.k.tv}`:`${x.k.tv}%`;
  const tiles=[[fuV(I.exe,"%"),"نسبة تقدم التنفيذ",I.d?`${I.c} من ${I.d} موعداً مستحقاً`:"—"],[fuV(I.imp,"%"),"نسبة تحقق الأثر",I.meas?`${I.ach} من ${I.meas} مستهدفات مقيسة`:"لم يكتمل قياس بعد"],[`${I.meas} / ${I.tot}`,"مبادرات اكتمل قياسها",""]];
  const kp=word?`<table><tr>${tiles.map(x=>`<td style="text-align:center"><b style="font-size:18pt;color:#3f7d17">${x[0]}</b><br>${x[1]}<br><small>${x[2]}</small></td>`).join("")}</tr></table>`:`<div class="kp">${tiles.map(x=>`<div><b>${x[0]}</b><span>${x[1]}${x[2]?`<br><small>${x[2]}</small>`:""}</span></div>`).join("")}</div>`;
  const ext=fuExt().filter(x=>x.d>=0);
  return `${fuHead("قياس أثر مبادرات خطة التحسين مقارنةً بالمستهدف")}<h4>ثالثاً: مؤشرا التنفيذ والأثر:</h4>${kp}<h4>الأثر مقابل المستهدف التشغيلي:</h4><table><tr><th>م</th><th>المبادرة</th><th>مؤشر القياس</th><th>المستهدف</th><th>القبلي</th><th>البعدي</th><th>التغيّر</th><th>مصدر القياس</th><th>النتيجة</th></tr>${rows.map(x=>`<tr><td class="d">${esc(x.p.it.no||"—")}</td><td style="text-align:right">${esc(fuShort(fuEl(x.p.it),46))}</td><td style="text-align:right;font-size:12px">${esc(fuShort(x.k.ind,95))}</td><td>${tg(x)}</td><td>${fuV(x.k.pre,x.k.unit)}</td><td>${fuV(x.k.post,x.k.unit)}</td><td>${x.k.diff===null?"—":(x.k.diff>0?"+":"")+x.k.diff}</td><td style="text-align:right;font-size:11.5px">${esc(fuShort(x.k.from,85))||"—"}</td><td>${res(x)}</td></tr>`).join("")}</table>
  ${ext.length?`<p style="font-weight:700;margin:6px 0">مؤشر خارجي مساند: ${ext.map(x=>`${esc(x.n)} ${x.y0}هـ ← ${x.y1}هـ: ${x.a} ← ${x.b}`).join(" · ")}</p>`:""}
  <p class="fu-n">نسبة تقدم التنفيذ = المواعيد المستحقة المنفذة ÷ المواعيد المستحقة حتى تاريخه. نسبة تحقق الأثر = المستهدفات المتحققة ÷ المستهدفات التي اكتمل قياسها، من مصادرها المذكورة فقط.</p>`; }
window.IPF_FU={caps:()=>fuCaps(),recs:()=>fuWeekRecs(),kpi:no=>{ const it=SCHOOL.items.find(x=>fuK(x)===no); return it?fuKpi(it):null; },ind:()=>fuInd()};
/* أحداث */
document.addEventListener("click",async e=>{ const b=e.target.closest("[data-fua]"); if(!b||!b.closest("#ovFU")) return; const a=b.dataset.fua;
  if(a==="svmk"){ const kk=b.closest("[data-kk]").dataset.kk; return fuSvMake(kk,b.dataset.ph); }
  if(a==="svpull"){ FU_SVT=0; const ok=await fuSvPull(true); fuDraw(); toast(ok?"🔄 حُدّثت النتائج":"تعذّر التحديث — تحقق من الاتصال وتسجيل الدخول",3000); return; }
  if(a==="svcp"){ try{ await navigator.clipboard.writeText(b.dataset.u); toast("📋 نُسخ الرابط"); }catch(er){ prompt("انسخ الرابط:",b.dataset.u); } return; }
  if(a==="svwa"){ window.open("https://wa.me/?text="+encodeURIComponent(`${b.dataset.n} — ${ST.school||""}\n${b.dataset.u}`),"_blank"); return; }
  if(a==="capok"||a==="capno"){ const id=b.closest("[data-cid]").dataset.cid, c=fuCaps().find(x=>x.id===id); FU.capD[id]=a==="capok"?"ok":"no";
    if(c&&a==="capok"){ const o=FU.kpi[fuK(c.it)]=FU.kpi[fuK(c.it)]||{}; o.kind="m"; if(c.pre!=null) o.pre=c.pre; o.post=c.post; o.from=`ما وُثّق في استمارة الأسبوع ${fuWL(c.k)}: «${fuShort(c.l,70)}»`; toast(`✓ اعتُمد رقم الأثر للمبادرة ${c.it.no||""}`); }
    fuSave(); fuDraw(); return; }
  if(a==="go"){ FU_TAB=b.dataset.t; fuDraw(); return; } });
document.addEventListener("change",e=>{ const el=e.target; if(!el.dataset||!el.dataset.fwr||!el.closest("#ovFU")) return; const id=el.closest("[data-wid]").dataset.wid, ck=fuCurK(); FU.wr[ck]=FU.wr[ck]||{}; if(el.checked) FU.wr[ck][id]=1; else delete FU.wr[ck][id]; fuSave(); fuDraw(); });

