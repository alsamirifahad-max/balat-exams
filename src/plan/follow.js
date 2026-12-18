// 📈 متابعة تنفيذ خطة المدرسة (نسخة المشرف): الحالة، التعثر، المحضر، توصيات المشرف، التقارير والتصدير، معايير المشرف
/* ================= 📈 متابعة تنفيذ خطة المدرسة (نسخة المشرف) =================
   تقرير متابعة المبادرات · الأثر مقابل المستهدف · سجل التعثر والإجراء التصحيحي · المحضر الشهري · توصيات المشرف · رابط اطلاع للمشرف
   كل الحسابات من الاستمارات المحفوظة وخطة المدرسة المرفوعة — لا أرقام مخترعة. */
const FU=Object.assign({kpi:{},stall:{},notes:[],share:null,mins:{}},LS.get("ipf2.fu",{}));
window.IPF_DB=()=>DB;
let FU_T=0, FU_TAB="prog", FU_PV=false, FU_MON="";
function fuSave(){ FU._at=Date.now(); LS.set("ipf2.fu",FU); clearTimeout(FU_T); FU_T=setTimeout(()=>{ try{ cloudPut("app/follow",FU); }catch(e){} },800); }
const fuK=it=>(it.no||"").trim()||it.id;
const fuSeq=()=>allWeekKeys();
const fuIdx=k=>fuSeq().indexOf(k);
const fuCurK=()=>CUR?CUR.t+"-"+CUR.w:key();
const fuWL=k=>{ const[t,w]=String(k).split("-").map(Number); return `ف${t}/${w}`; };
const fuWH=k=>{ const[t,w]=String(k).split("-").map(Number), x=weekOf(t,w); return x?x.h[0]:""; };
const fuShort=(s,n)=>{ s=String(s||"").replace(/\s+/g," ").trim(); return s.length>n?s.slice(0,n-1)+"…":s; };
const fuEl=it=>stripNo(it.el||"").split("\n")[0].trim();
const fuPlanned=it=>cleanLines(it.proc).filter(l=>!SUP_START.test(l)&&!/^الشواهد/.test(l));
const fuItems=()=>SCHOOL.items.filter(it=>it.on!==false).slice().sort((a,b)=>(parseInt(a.no,10)||999)-(parseInt(b.no,10)||999));
function fuDB(){ const o=Object.assign({},DB); o[key()]=Object.assign({},DB[key()]||{},{rows:ROWS}); return o; }
/* ربط الاستمارات المحفوظة بالمبادرات: أسابيع التنفيذ، الإجراءات المنفذة، الشواهد */
function fuMap(){ const D=fuDB(), M={};
  Object.entries(D).forEach(([k,v])=>(v&&v.rows||[]).forEach(r=>{ const hits=new Set(); splitLines(r.el||"").forEach(l=>{ const it=schoolItemFor(l,r.d); if(it) hits.add(it); }); if(!hits.size) return;
    let evn=0; try{ evn=evOfRow(r,k).length; }catch(e){}
    const pl=cleanLines(r.proc||"").filter(l=>!/^الشواهد/.test(l));
    hits.forEach(it=>{ const m=M[it.id]=M[it.id]||{weeks:new Set(),procs:[],ev:0}; m.weeks.add(k); m.procs.push(...pl); m.ev+=evn; }); }));
  return M; }
const fuOv=(a,b)=>{ const A=ndSt(a), B=ndSt(b); if(!A.size) return 0; let n=0; A.forEach(x=>{ if(B.has(x)) n++; }); return n/A.size; };
/* حالة كل مبادرة وفق مواعيدها النسبية في الخطة */
function fuProg(it,M){ const m=(M||fuMap())[it.id]||{weeks:new Set(),procs:[],ev:0}, s=itemWeeks(it), ci=fuIdx(fuCurK());
  const keys=(s&&s.keys)||[], due=keys.filter(k=>fuIdx(k)<=ci&&fuIdx(k)>=0), done=[...m.weeks].sort((a,b)=>fuIdx(a)-fuIdx(b)), di=done.map(fuIdx);
  /* الموعد يُعدّ منفذاً إن نُفّذت المبادرة في أسبوعه أو قبله بأسبوع أو قبل موعدها التالي */
  const covDue=due.filter((k,j)=>{ const a=fuIdx(k)-1, b=j+1<keys.length?fuIdx(keys[keys.indexOf(k)+1])-1:ci; return di.some(x=>x>=a&&x<=Math.max(a+1,b)); });
  const P=fuPlanned(it), pd=P.filter(p=>m.procs.some(l=>fuOv(p,l)>=.5)).length, pp=P.length?pd/P.length:0;
  const last2=due.slice(-2), missRecent=last2.length===2&&!last2.some(k=>covDue.includes(k));
  let st; if(!due.length) st=done.length?"run":"soon"; else if(!done.length) st=due.length>=2?"late":"none"; else if(missRecent&&due.length>=3) st="late"; else if(pp>=.9&&covDue.length>=Math.ceil(due.length*.8)) st="ok"; else st="run";
  return {it,m,keys,due,covDue,done,P,pd,pp,st,last:done[done.length-1]||""}; }
const FU_ST={ok:["✅ منجز","st-ok"],run:["⏳ جارٍ","st-mid"],late:["⚠️ متأخر","st-no"],none:["⭕ لم يبدأ","st-no"],soon:["🕓 لم يحن موعدها","st-soon"]};
function fuAll(){ const M=fuMap(); return fuItems().map(it=>fuProg(it,M)); }
/* ===== الأثر: المستهدف من نص الخطة، والقياس القبلي والبعدي منك ===== */
function fuTgtParse(t){ t=AR_DIG(String(t||"")); let m=t.match(/(\d+(?:\.\d+)?)\s*(?:نقط[ةه]|نقاط)\s*مئوي/); if(m) return {mode:"delta",v:+m[1]}; m=t.match(/(\d+(?:\.\d+)?)\s*%/); if(m) return {mode:"abs",v:+m[1]}; return null; }
/* ===== التعثر والإجراء التصحيحي ===== */
const FU_WHY=["ضيق الوقت وكثافة المهام","تأخر توفر المتطلبات أو التجهيزات","تزامن مع الاختبارات أو المناسبات","غياب المسؤول أو تكليفه بمهام أخرى","الحاجة إلى تدريب أو دعم فني","أخرى"];
function fuNextWeeks(n){ const S=fuSeq(), i=fuIdx(fuCurK()); return S.slice(i+1,i+1+(n||6)); }
function fuStall(p){ const o=FU.stall[fuK(p.it)]||{}, comm=commOf(p.it.comm||p.it.resp), nw=o.nw||fuNextWeeks(1)[0]||"";
  const act=o.act||`إعادة جدولة «${fuShort(fuPlanned(p.it)[0]||fuEl(p.it),90)}» في ${nw?"الأسبوع "+fuWL(nw):"الأسبوع القادم"}، وتكليف ${comm[0]||"لجنة التميز"} بالتنفيذ، ومتابعته في اجتماع لجنة التميز.`;
  const fixed=o.at&&[...p.m.weeks].some(k=>fuIdx(k)>=fuIdx(o.at));
  return {why:o.why||"",whyX:o.whyX||"",act,who:o.who||comm.join(" / ")||"لجنة التميز",nw,closed:!!o.closed||fixed,auto:fixed&&!o.closed}; }
const fuLate=A=>(A||fuAll()).filter(p=>p.st==="late"||p.st==="none"&&p.due.length||FU.stall[fuK(p.it)]&&FU.stall[fuK(p.it)].keep);
/* ===== توصيات المشرف ===== */
const FU_NS={n:["🆕 جديدة","st-no"],w:["⏳ قيد التنفيذ","st-mid"],d:["✅ منفذة","st-ok"]};
const fuToday=()=>{ try{ return new Date().toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"numeric",year:"numeric"}).replace(/\s*هـ/,""); }catch(e){ return ""; } };
/* ===== صفحات التقرير (أفقية، بنمط التقرير الفصلي) ===== */
function fuHead(t){ return `<div class="hd">${LOGO?`<img src="${LOGO.url}" alt="">`:""}<div class="ttl">${esc(t)}</div></div>`; }
function fuBasic(){ const s=ST, L=x=>`<td class="lb">${x}</td>`, V=x=>`<td>${esc(x)}</td>`; return `<table><tr>${L("اسم المدرسة:")}${V(s.school)}${L("المرحلة:")}${V(s.stage)}${L("الرقم الوزاري:")}${V(s.ministry)}${L("تاريخ التقرير:")}${V(fuToday()+" هـ")}</tr></table>`; }
function fuFoot(){ const s=ST; return `<div class="foot"><div>منسق التميز: ................................<br>التوقيع: ................................</div><div>مدير المدرسة: ${esc(s.principal)}<br>التوقيع: ................................</div><div>المشرف التربوي: ${esc(s.supervisor)}<br>التوقيع: ................................</div></div>`; }
function fuChunk(a,n){ const o=[]; for(let i=0;i<a.length;i+=n) o.push(a.slice(i,i+n)); return o.length?o:[[]]; }
function fuProgPages(A,word){ A=A||fuAll(); const c={ok:0,run:0,late:0,none:0,soon:0}; A.forEach(p=>c[p.st]++);
  const dueAll=A.reduce((a,p)=>a+p.due.length,0), covAll=A.reduce((a,p)=>a+p.covDue.length,0), comp=dueAll?Math.round(covAll/dueAll*100):0, ev=A.reduce((a,p)=>a+p.m.ev,0);
  const I=fuInd(A); const kpI=[[A.length,"مبادرة في الخطة"],[c.ok+c.run,"منجزة أو جارية"],[c.late+c.none,"متأخرة أو لم تبدأ"],[dueAll?comp+"%":"—","نسبة تقدم التنفيذ"],[I.imp===null?"—":I.imp+"%","نسبة تحقق الأثر"],[ev,"شاهداً موثقاً"]];
  const kp=word?`<table><tr>${kpI.map(x=>`<td style="text-align:center"><b style="font-size:18pt;color:#3f7d17">${x[0]}</b><br>${x[1]}</td>`).join("")}</tr></table>`:`<div class="kp">${kpI.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>`;
  const bar=v=>word?`${Math.round(v*100)}%`:`<div class="bar"><i style="width:${Math.round(v*100)}%;background:${v>=.75?"#54A021":v>=.35?"#d4a017":"#e0a0a0"}"></i></div><small>${Math.round(v*100)}%</small>`;
  const row=p=>`<tr><td class="d">${esc(p.it.no||"—")}</td><td style="text-align:right">${esc(fuShort(fuEl(p.it),70))}</td><td>${esc(String(p.it.dplan||"").trim()||rowDomain(p.it))}</td><td>${p.covDue.length}/${p.due.length}</td><td style="width:13%">${p.P.length?bar(p.pp):"—"}<small>${p.P.length?` ${p.pd}/${p.P.length}`:""}</small></td><td>${p.m.ev||"—"}</td><td>${p.last?esc(fuWL(p.last)):"—"}</td><td><span class="${FU_ST[p.st][1]}">${FU_ST[p.st][0]}</span></td></tr>`;
  const th=`<tr><th>م</th><th>المبادرة / العنصر المراد تحسينه</th><th>المجال</th><th>الأسابيع المنفذة / المستحقة</th><th>تنفيذ الإجراءات المخططة</th><th>الشواهد</th><th>آخر تنفيذ</th><th>الحالة</th></tr>`;
  const ch=fuChunk(A,9); return ch.map((g,i)=>`${fuHead("تقرير متابعة تنفيذ خطة البناء والتحسين — نسخة المشرف التربوي")}${i?"":`<h4>أولاً: البيانات الأساسية والمؤشرات العامة:</h4>${fuBasic()}${kp}`}<h4>${i?"تابع — ":"ثانياً: "}حالة تنفيذ المبادرات حتى الأسبوع ${esc(fuWL(fuCurK()))}:</h4><table>${th}${g.map(row).join("")}</table>${i===ch.length-1?`<p class="fu-n">الحالة محسوبة آلياً من الاستمارات المحفوظة ومواعيد كل مبادرة في الخطة (نسبةً إلى أسبوع اعتمادها).</p>`:""}`); }
function fuStallPage(A,word){ A=A||fuAll(); const L=fuLate(A);
  const body=L.length?L.map(p=>{ const s=fuStall(p); return `<tr><td class="d">${esc(p.it.no||"—")}</td><td style="text-align:right">${esc(fuShort(fuEl(p.it),50))}</td><td><span class="${FU_ST[p.st][1]}">${FU_ST[p.st][0]}</span></td><td>${esc(s.why==="أخرى"?s.whyX:s.why)||"—"}</td><td style="text-align:right;font-size:12.5px">${esc(s.act)}</td><td>${esc(s.who)}</td><td>${s.nw?esc(fuWL(s.nw)):"—"}</td><td>${s.closed?'<span class="st-ok">✅ عولج</span>':'<span class="st-mid">مفتوح</span>'}</td></tr>`; }).join(""):`<tr><td colspan="8">لا توجد مبادرات متعثرة حتى الأسبوع ${esc(fuWL(fuCurK()))} ✓</td></tr>`;
  return `<h4>رابعاً: سجل التعثر والإجراء التصحيحي:</h4><table><tr><th>م</th><th>المبادرة</th><th>الحالة</th><th>سبب التعثر</th><th>الإجراء التصحيحي</th><th>المسؤول</th><th>الموعد الجديد</th><th>الوضع</th></tr>${body}</table>`; }
function fuNotesTbl(){ const N=FU.notes; if(!N.length) return `<tr><td colspan="6">لا توجد توصيات مسجلة.</td></tr>`;
  return N.map(n=>{ const it=n.it?SCHOOL.items.find(x=>fuK(x)===n.it):null; return `<tr><td>${esc(n.dt||"")}</td><td>${esc(n.src||"")}</td><td style="text-align:right">${esc(n.t||"")}</td><td>${it?esc((it.no?it.no+" — ":"")+fuShort(fuEl(it),30)):"—"}</td><td style="text-align:right">${esc(n.res||"")||"—"}</td><td><span class="${FU_NS[n.st||"n"][1]}">${FU_NS[n.st||"n"][0]}</span></td></tr>`; }).join(""); }
function fuNotesPage(){ return `<h4>خامساً: متابعة توصيات المشرف التربوي:</h4><table><tr><th style="width:9%">التاريخ</th><th style="width:10%">المصدر</th><th>التوصية</th><th style="width:16%">المبادرة</th><th>الإجراء المتخذ</th><th style="width:9%">الحالة</th></tr>${fuNotesTbl()}</table>`; }
function fuFullPages(word){ const A=fuAll(); const p=fuProgPages(A,word); p.push(...fuExNextPages(A)); p.push(fuKpiPage(A,word)); p.push(`${fuHead("التعثر والتصحيح ومتابعة توصيات المشرف")}${fuStallPage(A,word)}${fuNotesPage()}${fuFoot()}`); return p; }
/* ===== المحضر الشهري ===== */
function fuMonths(){ const S=fuSeq(), ci=fuIdx(fuCurK()), M=[]; S.forEach((k,i)=>{ if(i>ci) return; const h=fuWH(k).split("/"); if(h.length<3) return; const mk=h[1]+"/"+h[2]; let o=M.find(x=>x.k===mk); if(!o){ o={k:mk,m:+h[1],y:+h[2],weeks:[]}; M.push(o); } o.weeks.push(k); }); return M.reverse(); }
const FU_HM=["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];
function fuMinPage(mk,word){ const mo=fuMonths().find(x=>x.k===mk)||fuMonths()[0]; if(!mo) return `${fuHead("محضر متابعة الخطة")}<p>لا توجد أسابيع منقضية بعد.</p>`;
  const A=fuAll(), o=FU.mins[mo.k]||{}, inM=new Set(mo.weeks), mn=`${FU_HM[mo.m-1]||mo.m} ${mo.y}هـ`;
  const doneIn=A.filter(p=>[...p.m.weeks].some(k=>inM.has(k)));
  const D=fuDB(); const procsIn=it=>{ const out=[]; mo.weeks.forEach(k=>((D[k]||{}).rows||[]).forEach(r=>{ if(splitLines(r.el||"").some(l=>schoolItemFor(l,r.d)===it)) cleanLines(r.proc||"").filter(l=>!/^الشواهد/.test(l)).forEach(l=>{ if(!out.some(x=>fuOv(x,l)>=.7)) out.push(l); }); })); return out; };
  const att=(o.att||`${ST.principal?"مدير المدرسة / "+ST.principal:"مدير المدرسة"}\nوكيل الشؤون التعليمية\nمنسق التميز\nالموجه الطلابي\nرائد النشاط`).split("\n").map(x=>x.trim()).filter(Boolean);
  const late=fuLate(A).filter(p=>!fuStall(p).closed), notes=FU.notes.filter(n=>n.st!=="d");
  const dec=[]; late.forEach(p=>{ const s=fuStall(p); dec.push(`المبادرة ${p.it.no||""}: ${s.act}`); }); notes.forEach(n=>dec.push(`متابعة توصية المشرف: «${fuShort(n.t,90)}» — ${n.res?fuShort(n.res,70):"يُحدَّد الإجراء ومسؤوله خلال أسبوع"}.`));
  (o.dec||"").split("\n").map(x=>x.trim()).filter(Boolean).forEach(x=>dec.push(x)); if(!dec.length) dec.push("الاستمرار في تنفيذ المبادرات وفق مواعيدها وتوثيق شواهدها.");
  return `${fuHead(`محضر اجتماع لجنة التميز لمتابعة تنفيذ خطة البناء والتحسين — شهر ${mn}`)}
  <table><tr><td class="lb">اليوم:</td><td>${esc(o.day||"..............")}</td><td class="lb">التاريخ:</td><td>${esc(o.dt||"....../....../"+mo.y+"هـ")}</td><td class="lb">المكان:</td><td>${esc(o.place||"مكتب مدير المدرسة")}</td><td class="lb">الأسابيع المشمولة:</td><td>${mo.weeks.map(fuWL).join("، ")}</td></tr></table>
  <h4>جدول الأعمال:</h4><ul><li>استعراض ما نُفّذ من مبادرات خطة التحسين خلال الشهر وشواهده.</li><li>دراسة المبادرات المتعثرة وأسبابها واعتماد الإجراءات التصحيحية.</li><li>متابعة توصيات المشرف التربوي.</li></ul>
  <h4>أولاً: ما نُفّذ خلال الشهر:</h4><table><tr><th>م</th><th>المبادرة</th><th>أبرز الإجراءات المنفذة</th><th>الأسابيع</th><th>الشواهد</th></tr>${doneIn.length?doneIn.map(p=>`<tr><td class="d">${esc(p.it.no||"—")}</td><td style="text-align:right">${esc(fuShort(fuEl(p.it),48))}</td><td style="text-align:right;font-size:12.5px">${esc(procsIn(p.it).slice(0,2).map(x=>fuShort(x,110)).join(" • "))||"—"}</td><td>${[...p.m.weeks].filter(k=>inM.has(k)).map(fuWL).join("، ")}</td><td>${p.m.ev||"—"}</td></tr>`).join(""):`<tr><td colspan="5">لم تُسجَّل مبادرات منفذة في استمارات هذا الشهر.</td></tr>`}</table>
  <h4>ثانياً: المبادرات المتعثرة والقرارات:</h4><ul>${dec.slice(0,9).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
  <h4>ثالثاً: الحضور والتوقيع:</h4><table><tr><th style="width:6%">م</th><th>الاسم / الصفة</th><th style="width:30%">التوقيع</th></tr>${att.map((a,i)=>`<tr><td>${i+1}</td><td style="text-align:right">${esc(a)}</td><td></td></tr>`).join("")}</table>`; }
/* ===== التصدير: PDF / Word / طباعة — بنفس محرك التقرير الفصلي ===== */
async function fuPdfBlob(pages){ const [h2c,jp]=await Promise.all([LIBX.load("h2c"),LIBX.load("jspdf")]); try{ await document.fonts.ready; }catch(e){}
  const host=$("#pdfHost"), pdf=new jp.jsPDF({orientation:"landscape",unit:"mm",format:"a4",compress:true}), PW=297, PH=210, M=7;
  for(let i=0;i<pages.length;i++){ host.innerHTML=`<div class="sheet rep">${pages[i]}</div>`; h2cPrep(host.firstElementChild); const c=await h2c(host.firstElementChild,{scale:2,backgroundColor:"#ffffff",logging:false,useCORS:true}); const img=c.toDataURL("image/jpeg",0.92); let w=PW-2*M, h=c.height*w/c.width; if(h>PH-2*M){ h=PH-2*M; w=c.width*h/c.height; } if(i) pdf.addPage("a4","landscape"); pdf.addImage(img,"JPEG",(PW-w)/2,M,w,h); }
  host.innerHTML=""; return pdf; }
async function fuPdf(pages,name,print){ busy(print?"جارٍ تجهيز الطباعة…":"جارٍ تجهيز الملف…"); try{ const pdf=await fuPdfBlob(pages); if(print) pdf.autoPrint(); busy(null); const ok=await saveFile(name+(print?" (طباعة)":"")+".pdf",pdf.output("blob")); if(ok&&print) toast("افتح الملف وستظهر نافذة الطباعة تلقائياً 🖨️",4500); }catch(e){ busy(null); $("#pdfHost").innerHTML=""; toast("تعذر تجهيز الملف — تحقق من الاتصال وأعد المحاولة",3500); } }
async function fuWord(pages,name){ const css="table{border-collapse:collapse;width:100%;margin:4pt 0}td,th{border:1px solid #7f7f7f;padding:3pt 4pt;text-align:center;font-size:11pt;font-weight:bold}th{background:#54A021;color:#fff}td.lb,td.d{background:#e9f6d0}.ttl{text-align:center;font-size:16pt;font-weight:bold;margin:4pt 0 8pt}h4{font-size:13pt;margin:8pt 0 3pt}ul{font-size:12pt;font-weight:bold}.st-ok{color:#2f7d17}.st-mid{color:#a16207}.st-no{color:#b91c1c}.foot{margin-top:18pt}.foot div{display:inline-block;width:32%;font-weight:bold;font-size:12pt;vertical-align:top}.hd img{height:50pt}.fu-n{font-size:10pt;color:#555}";
  const html=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="ar" dir="rtl"><head><meta charset="utf-8"><style>@page{size:29.7cm 21cm;mso-page-orientation:landscape;margin:1cm}${css}body{font-family:'Sakkal Majalla','Traditional Arabic',Tahoma;direction:rtl}.pb{page-break-before:always}</style></head><body>${pages.map((h,i)=>`<div class="${i?"pb":""}">${h}</div>`).join("").replace(/<div class="bar">.*?<\/div>/g,"").replace(/<table(?![^>]*border=)/g,'<table border="1" cellspacing="0" cellpadding="4"')}</body></html>`;
  const ok=await saveFile(name+".doc",new Blob(["\ufeff"+html],{type:"application/msword"})); if(ok) toast("تم تنزيل ملف Word ✓"); }
function fuTabPages(word){ if(FU_TAB==="wk") return [fuWkPage()]; if(FU_TAB==="ex") return fuGuidePages(); if(FU_TAB==="kpi") return [fuKpiPage(null,word)]; if(FU_TAB==="stall") return [`${fuHead("سجل التعثر والإجراء التصحيحي لمبادرات خطة التحسين")}${fuStallPage(null,word)}${fuFoot()}`]; if(FU_TAB==="notes") return [`${fuHead("متابعة توصيات المشرف التربوي")}${fuNotesPage()}${fuFoot()}`]; if(FU_TAB==="mins") return [fuMinPage(FU_MON,word)]; return fuFullPages(word); }
const fuTabName=()=>({ex:"دليل الأنشطة التطبيقية لمبادرات خطة التحسين",wk:"توصيات الأسبوع "+fuWL(fuCurK()).replace("/","-"),prog:"تقرير متابعة تنفيذ خطة التحسين - نسخة المشرف",kpi:"قياس أثر مبادرات الخطة",stall:"سجل التعثر والإجراء التصحيحي",notes:"متابعة توصيات المشرف",mins:"محضر متابعة الخطة - "+(FU_MON||""),share:"تقرير متابعة تنفيذ خطة التحسين - نسخة المشرف"})[FU_TAB];
/* ===== الواجهة ===== */
function fuOpen(tab){ if(!SCHOOL.items.length){ toast("ارفع خطة المدرسة أولاً — فتحتُ لك نافذة الرفع",4500); try{ openSch("files"); }catch(e){} return; } if(tab) FU_TAB=tab; FU_PV=false; fuDraw(); show("#ovFU"); }
function fuDraw(){ const _g=(($(`#fuTabs [data-ft="${FU_TAB}"]`)||{}).dataset||{}).g||"w"; $$("#fuGrp [data-fg]").forEach(b=>b.classList.toggle("on",b.dataset.fg===_g)); $$("#fuTabs [data-ft]").forEach(b=>{ b.classList.toggle("on",b.dataset.ft===FU_TAB); b.hidden=b.dataset.g!==_g; }); const B=$("#fuBody"); if(!B) return;
  $("#fuActs").classList.toggle("hide",FU_TAB==="share"); $("#fuPvBtn").textContent=FU_PV?"✍️ رجوع للتعبئة":"👁️ معاينة";
  if(FU_PV){ B.innerHTML=`<div class="repwrap" id="fuWrap">${fuTabPages().map(h=>`<div class="sheet rep">${h}</div>`).join("")}</div>`; fuFit(); return; }
  try{ B.innerHTML=({prog:fuUiProg,wk:fuUiWk,ex:fuUiGuide,kpi:fuUiKpi,stall:fuUiStall,mins:fuUiMins,notes:fuUiNotes,share:fuUiShare})[FU_TAB](); }catch(e){ B.innerHTML=`<p class="sub">تعذر العرض: ${esc(e.message)}</p>`; } }
function fuFit(){ const wr=$("#fuWrap"); if(!wr) return; const sc=Math.min(1,(wr.clientWidth-24)/1056); $$("#fuWrap .sheet").forEach(s=>{ s.style.transform=sc<1?`scale(${sc})`:""; s.style.transformOrigin="top right"; s.style.marginBottom=sc<1?`${-(s.offsetHeight*(1-sc))+12}px`:"12px"; s.style.marginInlineEnd=sc<1?`${-(1056*(1-sc))}px`:""; }); }
addEventListener("resize",()=>{ if($("#ovFU")&&$("#ovFU").classList.contains("on")&&FU_PV) fuFit(); });
function fuUiProg(){ const A=fuAll(), c={ok:0,run:0,late:0,none:0,soon:0}; A.forEach(p=>c[p.st]++);
  return `<div class="fu-sum">${Object.entries(c).filter(([,n])=>n).map(([k,n])=>`<span class="${FU_ST[k][1]}">${FU_ST[k][0]} <b>${n}</b></span>`).join("")}</div>
  <p class="sub">حتى الأسبوع ${esc(fuWL(fuCurK()))} — محسوبة من استماراتك المحفوظة ومواعيد كل مبادرة في الخطة.</p>
  <div class="fu-list">${A.map(p=>`<div class="fu-c ${p.st}"><div class="fu-h"><b>${esc(p.it.no||"—")}</b><span>${esc(fuShort(fuEl(p.it),80))}</span><em class="${FU_ST[p.st][1]}">${FU_ST[p.st][0]}</em></div>
    <div class="fu-m"><span>${esc(String(p.it.dplan||"").trim()||rowDomain(p.it))}</span><span>الأسابيع: ${p.covDue.length}/${p.due.length}</span><span>الإجراءات: ${p.pd}/${p.P.length}</span><span>الشواهد: ${p.m.ev}</span>${p.last?`<span>آخر تنفيذ: ${esc(fuWL(p.last))}</span>`:""}</div>
    <div class="fu-bar"><i style="width:${Math.round(p.pp*100)}%"></i></div>
    ${fuExChips(p.it)}
    ${p.st==="late"||p.st==="none"?`<div class="fu-a"><button class="btn sm pri" data-fua="add" data-id="${p.it.id}">➕ أدرجها في استمارة هذا الأسبوع</button><button class="btn sm" data-fua="stall">⚠️ سجّل الإجراء التصحيحي</button></div>`:""}</div>`).join("")}</div>`; }
function fuUiStall(){ const A=fuAll(), L=fuLate(A), nw=fuNextWeeks(8);
  if(!L.length) return `<div class="fu-empty">✅ لا توجد مبادرات متعثرة حتى الأسبوع ${esc(fuWL(fuCurK()))}.<br><small>تظهر هنا تلقائياً أي مبادرة يفوت موعدها دون تنفيذ في الاستمارة.</small></div>`;
  return `<p class="sub">يُكتشف التعثر آلياً من مواعيد الخطة، ويُقترح الإجراء التصحيحي؛ عدّل ما شئت. يُغلق السجل تلقائياً عند تنفيذ المبادرة بعد تسجيله.</p><div class="fu-list">${L.map(p=>{ const s=fuStall(p), kk=fuK(p.it);
  return `<div class="fu-c late" data-sk="${esc(kk)}"><div class="fu-h"><b>${esc(p.it.no||"—")}</b><span>${esc(fuShort(fuEl(p.it),80))}</span><em class="${s.closed?"st-ok":"st-no"}">${s.closed?"✅ عولج":FU_ST[p.st][0]}</em></div>
   <div class="fu-g"><label class="fu-f">سبب التعثر<select class="in" data-sf2="why"><option value="">— اختر —</option>${FU_WHY.map(w=>`<option${s.why===w?" selected":""}>${w}</option>`).join("")}</select></label>${s.why==="أخرى"?`<label class="fu-f">اكتب السبب<input class="in" data-sf2="whyX" value="${esc(s.whyX)}"></label>`:""}
   <label class="fu-f">المسؤول<input class="in" data-sf2="who" value="${esc(s.who)}"></label><label class="fu-f">الموعد الجديد<select class="in" data-sf2="nw">${nw.map(k=>`<option value="${k}"${s.nw===k?" selected":""}>الأسبوع ${fuWL(k)} (${esc(fuWH(k))})</option>`).join("")}</select></label></div>
   <label class="fu-f">الإجراء التصحيحي<textarea class="in" rows="2" data-sf2="act">${esc(s.act)}</textarea></label>
   <div class="fu-a"><button class="btn sm pri" data-fua="add" data-id="${p.it.id}">➕ أدرجها في استمارة هذا الأسبوع</button><label class="sw"><input type="checkbox" data-sf2="closed"${s.closed?" checked":""}> عولج</label></div></div>`; }).join("")}</div>`; }
function fuUiMins(){ const M=fuMonths(); if(!M.length) return `<div class="fu-empty">لا توجد أسابيع منقضية بعد.</div>`; if(!FU_MON||!M.some(x=>x.k===FU_MON)) FU_MON=M[0].k; const o=FU.mins[FU_MON]||{};
  return `<p class="sub">محضر شهري يُولَّد من استمارات الشهر: ما نُفّذ، والمتعثر وقراراته، وتوصيات المشرف — جاهز للتوقيع.</p>
  <div class="fu-g"><label class="fu-f">الشهر<select class="in" id="fuMon">${M.map(m=>`<option value="${m.k}"${m.k===FU_MON?" selected":""}>${FU_HM[m.m-1]||m.m} ${m.y}هـ (${m.weeks.length===1?"أسبوع واحد":m.weeks.length===2?"أسبوعان":m.weeks.length+" أسابيع"})</option>`).join("")}</select></label><label class="fu-f">اليوم<input class="in" data-mf2="day" value="${esc(o.day||"")}" placeholder="مثال: الأحد"></label><label class="fu-f">التاريخ<input class="in" data-mf2="dt" value="${esc(o.dt||"")}" placeholder="مثال: 28/6/1448"></label><label class="fu-f">المكان<input class="in" data-mf2="place" value="${esc(o.place||"")}" placeholder="مكتب مدير المدرسة"></label></div>
  <label class="fu-f">الحضور (سطر لكل عضو)<textarea class="in" rows="4" data-mf2="att" placeholder="مدير المدرسة&#10;منسق التميز…">${esc(o.att||"")}</textarea></label>
  <label class="fu-f">قرارات إضافية (اختياري، سطر لكل قرار)<textarea class="in" rows="2" data-mf2="dec">${esc(o.dec||"")}</textarea></label>
  <p class="sub">اضغط «👁️ معاينة» لرؤية المحضر كاملاً، أو نزّله مباشرة.</p>`; }
function fuUiNotes(){ const its=fuItems();
  return `<div class="fu-c"><div class="fu-g"><label class="fu-f">التاريخ<input class="in" id="fuNdt" value="${esc(fuToday())}"></label><label class="fu-f">المصدر<select class="in" id="fuNsrc"><option>زيارة إشرافية</option><option>اجتماع</option><option>رسالة أو تواصل</option></select></label><label class="fu-f">المبادرة (اختياري)<select class="in" id="fuNit"><option value="">—</option>${its.map(it=>`<option value="${esc(fuK(it))}">${esc((it.no?it.no+" — ":"")+fuShort(fuEl(it),40))}</option>`).join("")}</select></label></div>
   <label class="fu-f">نص التوصية<textarea class="in" rows="2" id="fuNt" placeholder="مثال: تفعيل الزيارات التبادلية بين معلمي الرياضيات"></textarea></label><div class="fu-a"><button class="btn sm pri" data-fua="nadd">＋ إضافة التوصية</button></div></div>
  <div class="fu-list">${FU.notes.slice().reverse().map(n=>`<div class="fu-c" data-nid="${esc(n.id)}"><div class="fu-h"><b>${esc(n.dt||"")}</b><span>${esc(n.t||"")}</span><em class="${FU_NS[n.st||"n"][1]}">${FU_NS[n.st||"n"][0]}</em></div>
   <div class="fu-m"><span>${esc(n.src||"")}</span>${n.it?`<span>المبادرة ${esc(n.it)}</span>`:""}</div>
   <label class="fu-f">الإجراء المتخذ<textarea class="in" rows="2" data-nf="res" placeholder="ما الذي نُفّذ استجابةً للتوصية؟">${esc(n.res||"")}</textarea></label>
   <div class="fu-a"><select class="in" data-nf="st" style="max-width:160px">${Object.entries(FU_NS).map(([k,v])=>`<option value="${k}"${(n.st||"n")===k?" selected":""}>${v[0]}</option>`).join("")}</select><button class="btn sm ghost" data-fua="ndel">🗑️ حذف</button></div></div>`).join("")||`<div class="fu-empty">لا توجد توصيات بعد. سجّل توصيات المشرف بعد كل زيارة لتُعرض عليه في الزيارة التالية بما نُفّذ منها.</div>`}</div>`; }
function fuUiShare(){ const s=FU.share, url=s&&s.id?location.origin+"/api/sync?pf="+s.id:"";
  return `<div class="fu-c"><p>🔗 رابط للقراءة فقط يفتح <b>تقرير المتابعة الكامل</b> (حالة المبادرات، الأثر، التعثر، توصيات المشرف) بصيغة PDF.</p>
   <p class="sub">⚠️ يطّلع على التقرير كل من يملك الرابط؛ أرسله للمشرف فقط. يمكنك إيقافه في أي وقت. الرابط ثابت — حدّثه بعد كل تعديل ليرى المشرف آخر نسخة.</p>
   ${url?`<div class="fu-link"><input class="in" readonly value="${esc(url)}" id="fuUrl"><button class="btn sm" data-fua="copy">📋 نسخ</button><a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener">فتح</a></div><small class="sub">آخر تحديث: ${esc(new Date(s.at).toLocaleString("ar-SA-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"long",hour:"numeric",minute:"2-digit"}))}</small>`:""}
   <div class="fu-a"><button class="btn pri" data-fua="share">${url?"🔄 تحديث الرابط بآخر البيانات":"🔗 إنشاء الرابط"}</button>${url?`<button class="btn" data-fua="wa">💬 إرسال عبر واتساب</button><button class="btn ghost" data-fua="unshare">⛔ إيقاف الرابط</button>`:""}</div></div>`; }
async function fuShare(){ const c=evCode(); if(!c) return toast("افتح المنصة الرئيسية وسجّل الدخول برمز المدرسة أولاً، ثم أعد المحاولة",4500);
  busy("جارٍ تجهيز التقرير ورفعه…"); try{ try{ await fuSvPull(true); }catch(e){} const pdf=await fuPdfBlob(fuFullPages()); const b=new Uint8Array(await pdf.output("blob").arrayBuffer());
    const id=(FU.share&&FU.share.id)||[...crypto.getRandomValues(new Uint8Array(18))].map(x=>"abcdefghijklmnopqrstuvwxyz0123456789"[x%36]).join(""), CH=4*1024*1024, n=Math.max(1,Math.ceil(b.byteLength/CH));
    for(let i=0;i<n;i++){ const r=await fetch(`/api/sync?pfput=${id}&part=${i}&of=${n}`,{method:"PUT",headers:{"x-code":c,"content-type":"application/pdf","x-name":encodeURIComponent("تقرير متابعة خطة التحسين.pdf")},body:b.slice(i*CH,(i+1)*CH)}); if(!r.ok) throw new Error(r.status); }
    FU.share={id,at:Date.now()}; fuSave(); busy(null); fuDraw(); toast("✅ الرابط جاهز بآخر البيانات",3500); }catch(e){ busy(null); $("#pdfHost").innerHTML=""; toast("تعذر رفع التقرير — تحقق من الاتصال وأعد المحاولة",4000); } }
async function fuUnshare(){ const c=evCode(), s=FU.share; if(!s) return; try{ await fetch(`/api/sync?pfdel=${s.id}`,{method:"PUT",headers:{"x-code":c}}); }catch(e){} FU.share=null; fuSave(); fuDraw(); toast("⛔ أُوقف الرابط — لم يعد يفتح لأحد"); }
function fuSet(o,k,v){ o[k]=v; fuSave(); }
document.addEventListener("click",async e=>{ const g=e.target.closest("#fuGrp [data-fg]"); if(g){ const f=$(`#fuTabs [data-g="${g.dataset.fg}"]`); if(f){ FU_TAB=f.dataset.ft; FU_PV=false; fuDraw(); } return; } const t=e.target.closest("#fuTabs [data-ft]"); if(t){ FU_TAB=t.dataset.ft; FU_PV=false; fuDraw(); return; }
  const b=e.target.closest("[data-fua]"); if(!b||!b.closest("#ovFU")) return; const a=b.dataset.fua;
  if(a==="add"){ const it=SCHOOL.items.find(x=>x.id===b.dataset.id); if(!it) return; const kk=fuK(it); FU.stall[kk]=Object.assign(FU.stall[kk]||{},{at:FU.stall[kk]&&FU.stall[kk].at||key()}); fuSave(); addSchoolToWeek(it); toast(`أُدرجت المبادرة ${it.no||""} في استمارة هذا الأسبوع ✓`); fuDraw(); return; }
  if(a==="stall"){ FU_TAB="stall"; fuDraw(); return; }
  if(a==="nadd"){ const t2=$("#fuNt").value.trim(); if(!t2) return toast("اكتب نص التوصية أولاً"); FU.notes.push({id:"n"+Date.now().toString(36),dt:$("#fuNdt").value.trim(),src:$("#fuNsrc").value,it:$("#fuNit").value,t:t2,st:"n",res:""}); fuSave(); fuDraw(); toast("✓ سُجّلت التوصية"); return; }
  if(a==="ndel"){ const id=b.closest("[data-nid]").dataset.nid; FU.notes=FU.notes.filter(n=>n.id!==id); fuSave(); fuDraw(); return; }
  if(a==="share") return fuShare(); if(a==="unshare") return fuUnshare();
  if(a==="copy"){ try{ await navigator.clipboard.writeText($("#fuUrl").value); toast("📋 نُسخ الرابط"); }catch(er){ $("#fuUrl").select(); } return; }
  if(a==="wa"){ const u=$("#fuUrl")?$("#fuUrl").value:""; window.open("https://wa.me/?text="+encodeURIComponent(`تقرير متابعة تنفيذ خطة البناء والتحسين — ${ST.school||""}\n${u}`),"_blank"); return; } });
document.addEventListener("input",e=>{ const el=e.target; if(!el.closest||!el.closest("#ovFU")) return;
  const kc=el.closest("[data-kk]"); if(kc&&el.dataset.kf){ const o=FU.kpi[kc.dataset.kk]=FU.kpi[kc.dataset.kk]||{}; o[el.dataset.kf]=el.value; fuSave(); clearTimeout(fuDraw.t); if(el.tagName==="SELECT") fuDraw(); else fuDraw.t=setTimeout(()=>fuKpiLive(kc),300); return; }
  const sc=el.closest("[data-sk]"); if(sc&&el.dataset.sf2){ const o=FU.stall[sc.dataset.sk]=FU.stall[sc.dataset.sk]||{}; if(!o.at) o.at=key(); o[el.dataset.sf2]=el.type==="checkbox"?el.checked:el.value; fuSave(); if(el.tagName==="SELECT"||el.type==="checkbox") fuDraw(); return; }
  const nc=el.closest("[data-nid]"); if(nc&&el.dataset.nf){ const n=FU.notes.find(x=>x.id===nc.dataset.nid); if(n){ n[el.dataset.nf]=el.value; fuSave(); if(el.tagName==="SELECT") fuDraw(); } return; }
  if(el.dataset.mf2){ const o=FU.mins[FU_MON]=FU.mins[FU_MON]||{}; o[el.dataset.mf2]=el.value; fuSave(); return; }
  if(el.id==="fuMon"){ FU_MON=el.value; fuDraw(); } });
document.addEventListener("change",e=>{ const el=e.target; if(el.closest&&el.closest("#ovFU")&&el.type==="checkbox"&&el.dataset.sf2) el.dispatchEvent(new Event("input",{bubbles:true})); });
$("#bFU").onclick=()=>fuOpen();
$("#fuPvBtn").onclick=()=>{ FU_PV=!FU_PV; fuDraw(); };
$("#fuPdf").onclick=()=>fuPdf(fuTabPages(),fuTabName());
$("#fuPrint").onclick=()=>fuPdf(fuTabPages(),fuTabName(),true);
$("#fuWordB").onclick=()=>fuWord(fuTabPages(true),fuTabName());

/* ===== ✅ معايير المشرف قبل الطباعة: الارتباط بالمبادرة، اللجنة، المشرف، الشاهد، الموعد ===== */
const fuNw=n=>n===1?"ملاحظة واحدة":n===2?"ملاحظتان":n<=10?n+" ملاحظات":n+" ملاحظة";
function supChecks(){ const out=[]; if(!ROWS.some(r=>String(r.el||"").trim())) return out; const on=schoolOn();
  ROWS.forEach((r,i)=>{ const ls=splitLines(r.el||""); if(!ls.length) return; const its=ls.map(l=>on?schoolItemFor(l,r.d):null);
    if(on) ls.forEach((l,j)=>{ if(!its[j]) out.push({i,lv:"warn",msg:`«${fuShort(l,60)}» غير مرتبط بمبادرة من خطة المدرسة — أضِف مبادرة من الخطة أو اقبله تنفيذاً إضافياً.`}); });
    const it=its.find(Boolean);
    if(!String(r.comm||"").trim()) out.push({i,lv:"bad",fx:"comm",msg:`مجال «${r.d}»: لجان المدرسة فارغة.`});
    if(!String(r.sup||"").trim()) out.push({i,lv:"bad",fx:"sup",msg:`مجال «${r.d}»: دور المشرف التربوي فارغ.`});
    let ev=0; try{ ev=evOfRow(r,key()).length; }catch(e){} if(!ev&&!/الشواهد/.test(r.proc||"")) out.push({i,lv:"warn",fx:it&&it.evid?"evid":"",msg:`مجال «${r.d}»: لا يوجد شاهد موثق${it&&it.evid?" — يمكن إضافة الشواهد المطلوبة من الخطة":" — أضف صورة من «📷 الشواهد»"}.`});
    if(on) its.forEach((it2,j)=>{ if(!it2) return; const w=itemWeeks(it2); if(w&&w.keys.length&&!w.keys.includes(key())) out.push({i,lv:"tip",msg:`المبادرة ${it2.no||""} ليست في موعدها هذا الأسبوع حسب الخطة (تنفيذ إضافي مقبول).`}); }); });
  return out; }
function supFix(){ let n=0; ROWS.forEach(r=>{ const ls=splitLines(r.el||""); if(!ls.length) return; const it=ls.map(l=>schoolItemFor(l,r.d)).find(Boolean);
    if(!String(r.comm||"").trim()){ const c=it?commOf(it.comm||it.resp):[]; r.comm=(c.length?c.join(" / "):commFix("",r.d,false))||"لجنة التميز"; n++; }
    if(!String(r.sup||"").trim()){ const s=it?cleanLines(it.sup)[0]:""; r.sup=s||deriveSup(cleanLines(r.proc||"")[0]||r.el); n++; }
    let ev=0; try{ ev=evOfRow(r,key()).length; }catch(e){} if(!ev&&!/الشواهد/.test(r.proc||"")&&it&&it.evid){ r.proc=String(r.proc||"").replace(/\s+$/,"")+"\nالشواهد: "+it.evid.replace(/[.،]?$/,"."); n++; } });
  if(n){ renderRows(); save(); renderPrev(); } return n; }
function supDraw(){ let box=$("#qSup"); if(!box){ box=document.createElement("div"); box.id="qSup"; $("#qList").before(box); } const L=supChecks(); if(!ROWS.some(r=>String(r.el||"").trim())){ box.innerHTML=""; return; } const fx=L.filter(x=>x.fx).length, bad=L.filter(x=>x.lv!=="tip").length;
  box.innerHTML=`<div class="qsup ${bad?"":"ok"}"><b>🧑‍🏫 معايير المشرف</b><span>${bad?`${fuNw(bad)} قبل الطباعة`:"✅ كل صف مرتبط بالخطة وله لجنة ومشرف وشاهد"}</span>${fx?`<button class="btn sm pri" id="qSupFix">🛠️ إصلاح ${fuNw(fx)}</button>`:""}</div>${L.slice(0,12).map(o=>`<div class="qi ${o.lv}"><span class="ic">${o.lv==="bad"?"⛔":o.lv==="warn"?"⚠️":"💡"}</span><span>${esc(o.msg)}</span></div>`).join("")}`;
  const f=$("#qSupFix"); if(f) f.onclick=()=>{ const n=supFix(); toast(n?`✓ أُصلحت ${fuNw(n)}${ST.showEvid!==true?" — الشواهد محفوظة؛ فعّل «الشواهد المطلوبة» من خيارات العرض لتظهر في المطبوع":""}`:"لا شيء يحتاج إصلاحاً",4500); supDraw(); }; }
{ const _oq=openQual; openQual=function(){ const r=_oq.apply(this,arguments); try{ supDraw(); }catch(e){} return r; }; }

