// 🛡️ أمان البيانات: النسخ الاحتياطية التلقائية، جلب المتابعة وخطة تميز من الحساب، واجهات الاختبار
/* ===== 🛡️ أمان البيانات =====
   ١) نسخ احتياطية تلقائية على الجهاز (IndexedDB): نسخة عند الفتح إن مضى يومان، وقبل الاستعادة — تُحفظ آخر 8 نسخ وتُسترجع بضغطة.
   ٢) المتابعة وخطة تميز تُجلبان من حساب المدرسة عند فتح الاستمارة على جهاز آخر (الأحدث يغلب). */
const BK={db:null,list:[]};
function bkOpen(){ return BK.db?Promise.resolve(BK.db):new Promise((res,rej)=>{ try{ const r=indexedDB.open("ipf2-bk",1); r.onupgradeneeded=()=>r.result.createObjectStore("s",{keyPath:"at"}); r.onsuccess=()=>{ BK.db=r.result; res(BK.db); }; r.onerror=()=>rej(r.error); }catch(e){ rej(e); } }); }
async function bkAll(){ try{ const db=await bkOpen(); return await new Promise(res=>{ const q=db.transaction("s").objectStore("s").getAll(); q.onsuccess=()=>res((q.result||[]).sort((a,b)=>b.at-a.at)); q.onerror=()=>res([]); }); }catch(e){ return []; } }
async function bkSnap(why){ try{ const o=bkObj(), sz=JSON.stringify(o).length, wk=Object.values(DB).filter(v=>v&&(v.rows||[]).some(r=>String(r.el||"").trim())).length; if(!wk&&!SCHOOL.items.length) return;
  const db=await bkOpen(); const tx=db.transaction("s","readwrite"), st=tx.objectStore("s"); st.put({at:Date.now(),why:why||"نسخة تلقائية",wk,n:SCHOOL.items.length,sz,o});
  const L=await bkAll(); L.slice(8).forEach(x=>{ try{ db.transaction("s","readwrite").objectStore("s").delete(x.at); }catch(e){} }); bkDraw(); }catch(e){} }
async function bkDraw(){ const el=$("#bkAuto"); if(!el) return; const L=await bkAll(); BK.list=L;
  const fd=t=>{ const d=new Date(t); return d.toLocaleDateString("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long"})+" · "+d.toLocaleTimeString("ar-SA",{hour:"numeric",minute:"2-digit"}); };
  el.innerHTML=L.length?`<details class="bk"><summary>🛡️ نسخ تلقائية على هذا الجهاز (${L.length}) — آخرها ${esc(fd(L[0].at))}</summary><div class="bk-l">${L.map(x=>`<div class="bk-r"><span><b>${esc(fd(x.at))}</b><small>${esc(x.why)} · ${x.wk} ${x.wk>2&&x.wk<11?"أسابيع":"أسبوعاً"}${x.n?` · ${x.n} مبادرة`:""}</small></span><button class="btn sm" data-bk="${x.at}">↩️ استرجاع</button></div>`).join("")}</div></details>`:`<small class="sub">🛡️ تُحفظ نسخ احتياطية تلقائية على هذا الجهاز بعد أول تعبئة.</small>`; }
document.addEventListener("click",async e=>{ const b=e.target.closest("[data-bk]"); if(!b) return; const x=BK.list.find(y=>String(y.at)===b.dataset.bk); if(!x) return;
  if(!confirm("استرجاع نسخة "+new Date(x.at).toLocaleString("ar-SA")+"؟ ستُحفظ نسختك الحالية أولاً فيمكنك الرجوع إليها.")) return; await bkSnap("قبل الاسترجاع"); try{ restoreObj(x.o); toast("✓ استُرجعت النسخة — ونُسخ وضعك السابق احتياطياً"); }catch(err){ toast("تعذّر الاسترجاع"); } });
(async()=>{ const L=await bkAll(); if(!L.length||Date.now()-L[0].at>2*864e5) setTimeout(()=>bkSnap("نسخة تلقائية"),6000); setTimeout(bkDraw,1500); })();
/* جلب المتابعة وخطة تميز من حساب المدرسة (كانتا تُرفعان فقط) */
(async()=>{ for(let i=0;i<30&&!(CLOUD&&CLOUD.on&&CLOUD.db);i++) await new Promise(r=>setTimeout(r,500)); if(!(CLOUD&&CLOUD.on&&CLOUD.db)) return;
  try{ const f=await CLOUD.db.doc("app/follow").get(); if(f.exists){ const r=f.data()||{}; if((r._at||0)>(FU._at||0)){ Object.keys(FU).forEach(k=>delete FU[k]); Object.assign(FU,{kpi:{},stall:{},notes:[],share:null,mins:{}},JSON.parse(JSON.stringify(r))); LS.set("ipf2.fu",FU); if($("#ovFU").classList.contains("on")) fuDraw(); } else if((FU._at||0)>(r._at||0)) cloudPut("app/follow",FU); } else if(FU._at) cloudPut("app/follow",FU); }catch(e){}
  try{ const t=await CLOUD.db.doc("app/tmz").get(); if(t.exists){ const r=t.data()||{}; if(r.acts&&(r.at||0)>((TMZ&&TMZ.at)||0)){ TMZ=JSON.parse(JSON.stringify(r)); LS.set("ipf2.tmz",TMZ); } } else if(TMZ) cloudPut("app/tmz",TMZ); }catch(e){} })();

Object.assign(window.IPF_FU||(window.IPF_FU={}),{fix:t=>fuFixText(t),parse:L=>fuParseTmz(L),bkAll:()=>bkAll(),bkSnap:w=>bkSnap(w),five:()=>fiveMissing(),gdom:()=>fuGuideData().map(g=>[g.d,g.items.map(x=>fuK(x.it))]),tmz:()=>(TMZ&&TMZ.acts||[]).map(a=>({t:a.t||"",n:fuTmzLink(a),p:(a.procs||[]).slice(0,2)})),guide:no=>{ const it=SCHOOL.items.find(x=>fuK(x)===no); return it?fuGuideActs(it).map(x=>({t:x.t,src:[...x.src],star:x.star,who:fuWho(x)})):[]; }});

/* ملخص الخطة للوحة المدير في الموقع الرئيسي (نفس المتصفح): أرقام فقط بلا نصوص المبادرات */
function fuPubSum(){ try{ if(!SCHOOL||!SCHOOL.items||!SCHOOL.items.length){ localStorage.removeItem("ipf2.sum"); return; } const A=fuAll(), c={ok:0,run:0,late:0,none:0,soon:0}; A.forEach(p=>{ if(c[p.st]!=null) c[p.st]++; });
  localStorage.setItem("ipf2.sum",JSON.stringify({at:Date.now(),n:A.length,c,wk:String(fuWL(fuCurK())||"")})); }catch(e){} }
{ const _s=fuSave; fuSave=function(){ const r=_s.apply(this,arguments); setTimeout(fuPubSum,50); return r; }; }
setTimeout(fuPubSum,2500); addEventListener("visibilitychange",()=>{ if(document.visibilityState==="hidden") fuPubSum(); });
