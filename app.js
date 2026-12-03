(function(){
"use strict";
const CFG=window.CO_CONFIG||{}, P=window.CO_SCREENS, ITEMS=window.CO_ITEMS, INC=window.CO_INCLUDES, T=window.CO_T, WHEEL=window.CO_WHEEL;
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

let L=store.get("co_lang")==="en"?"en":"es";
let F="todo", Q="", SORT="dest", current=null;
const tx=k=>(T[L][k]||"").replace("{a}",CFG.anticipo||50);
const money=n=>"$"+(Number.isInteger(n)?n:n.toFixed(2));
const wa=msg=>`https://wa.me/${(CFG.whatsapp||"").replace(/\D/g,"")}?text=${encodeURIComponent(msg)}`;
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");

/* ---------- Phones ---------- */
function pantalla(k){
  const p=P[k];let h=`<small>${p.s[L]}</small><div class="t">${p.t[L]}</div>`;
  if(p.emo)h+=`<div class="emo">${p.emo}</div>`;
  if(p.doors)h+=`<div class="puertas">${Array.from({length:12},(_,i)=>`<i style="background:${p.doors[i%4]}"></i>`).join("")}</div>`;
  if(p.pill)h+=`<div class="pill">${p.pill[L]}</div>`;
  return `<div class="phone"><div class="scr" style="background:${p.bg};color:${p.c}">${h}</div></div>`;
}
function priceHTML(it){
  return (it.desde?`<small>${tx("desde")}</small>`:"")+money(it.price);
}

/* ---------- Catalog ---------- */
function visibleItems(){
  const q=norm(Q.trim());
  let list=ITEMS.filter(it=>(F==="todo"||F===it.cat)&&(!q||norm(it.es.join(" ")+" "+it.en.join(" ")+" "+tx("cat_"+it.cat)).includes(q)));
  if(SORT==="bajo")list=list.slice().sort((a,b)=>a.price-b.price);
  if(SORT==="alto")list=list.slice().sort((a,b)=>b.price-a.price);
  return list;
}
function renderGrid(){
  const grid=$("#grid"), list=visibleItems();
  grid.innerHTML=list.map(it=>{
    const [t,d]=it[L];
    return `<article class="card" data-id="${it.id}">
      <div class="vitrina" aria-hidden="true">${it.nuevo?`<span class="badge">${tx("nuevo")}</span>`:""}${it.diy?`<span class="badge oro">⚡ ${tx("instante")}</span>`:""}
        <span class="brillo" style="top:22%;right:18%">✦</span><span class="brillo" style="bottom:20%;left:16%">✧</span>${pantalla(it.k)}</div>
      <div class="cuerpo"><h3><button type="button" data-open="${it.id}">${esc(t)}</button></h3><p>${esc(d)}</p>
      <div class="pie"><span class="precio">${priceHTML(it)}</span><span class="ver" aria-hidden="true">${tx("ver")} →</span></div></div></article>`;
  }).join("");
  $("#empty").hidden=list.length>0;
  $$(".chip").forEach(c=>{
    const f=c.dataset.f;
    c.querySelector(".cnt").textContent=f==="todo"?ITEMS.length:ITEMS.filter(i=>i.cat===f).length;
  });
}
$("#chips").addEventListener("click",e=>{
  const c=e.target.closest(".chip");if(!c)return;
  F=c.dataset.f;$$(".chip").forEach(x=>x.setAttribute("aria-pressed",x===c));renderGrid();
});
let qTimer;$("#q").addEventListener("input",e=>{clearTimeout(qTimer);qTimer=setTimeout(()=>{Q=e.target.value;renderGrid()},120)});
$("#sort").addEventListener("change",e=>{SORT=e.target.value;renderGrid()});
$("#clearBtn").addEventListener("click",()=>{Q="";F="todo";$("#q").value="";$$(".chip").forEach(x=>x.setAttribute("aria-pressed",x.dataset.f==="todo"));renderGrid()});
$("#grid").addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openItem(c.dataset.id)});

/* ---------- Modal ---------- */
const modal=$("#modal");
function fillModal(){
  const it=current;if(!it)return;
  const [t,d]=it[L];
  $("#mPhone").innerHTML=pantalla(it.k);
  $("#mCat").textContent=tx("cat_"+it.cat)+(it.diy?" · ⚡ "+tx("instante"):"");
  $("#mTitle").textContent=t;$("#mDesc").textContent=d;
  $("#mPrice").innerHTML=priceHTML(it);
  $("#mInc").innerHTML=INC[it.cat][L].map(x=>`<li>${esc(x)}</li>`).join("");
  $("#mDemo").href=it.url;
}
function openItem(id,push=true){
  current=ITEMS.find(i=>i.id===id);if(!current)return;
  fillModal();
  if(!modal.open){if(modal.showModal)modal.showModal();else modal.setAttribute("open","")}
  if(push){const u=new URL(location);u.searchParams.set("c",id);u.hash="";history.replaceState(null,"",u)}
}
function closeModal(){
  if(modal.open)modal.close();
}
modal.addEventListener("close",()=>{current=null;const u=new URL(location);if(u.searchParams.has("c")){u.searchParams.delete("c");history.replaceState(null,"",u)}});
$("#mClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
$("#mOrder").addEventListener("click",()=>{const id=current.id;closeModal();$("#f_prod").value=id;updateSummary();saveDraft();$("#pedido").scrollIntoView({behavior:reduced?"auto":"smooth"});setTimeout(()=>$("#f_nombre").focus({preventScroll:true}),500)});
$("#mShare").addEventListener("click",async()=>{
  const u=new URL(location.origin+location.pathname);u.searchParams.set("c",current.id);
  const data={title:"Creaciones Orozco · "+current[L][0],text:current[L][1],url:u.toString()};
  if(navigator.share){try{await navigator.share(data)}catch(e){}return}
  try{await navigator.clipboard.writeText(data.url);toast(tx("copiado"))}catch(e){prompt("URL",data.url)}
});

/* ---------- Wheel ---------- */
const COLORS=[["#5A1838","#FFF4F7"],["#E4C47E","#3F0F27"],["#F6D6DF","#5A1838"],["#8A2D55","#FFF4F7"],["#FFF4F7","#5A1838"],["#B8893A","#FFF7EE"]];
let prizes=null, rot=0, spinning=false;
function loadPrizes(){const s=store.get("co_prizes");try{const a=JSON.parse(s);if(Array.isArray(a)&&a.length>=2)return a}catch(e){}return null}
function curPrizes(){return prizes||WHEEL[L]}
function drawWheel(){
  const list=curPrizes(), n=list.length, s=360/n, R=140, cx=150, cy=150;
  const pt=(a,r)=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];
  let g="";
  list.forEach((p,i)=>{
    const a0=i*s,a1=(i+1)*s,[x0,y0]=pt(a0,R),[x1,y1]=pt(a1,R);
    const [bg,fg]=COLORS[(i===n-1&&n>1&&(n-1)%COLORS.length===0)?2:i%COLORS.length];
    const mid=a0+s/2, label=p.length>16?p.slice(0,15)+"…":p;
    g+=`<path d="M${cx} ${cy}L${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 ${s>180?1:0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z" fill="${bg}" stroke="#FFF4F7" stroke-width="2"/>`;
    g+=`<text transform="rotate(${mid} ${cx} ${cy}) translate(${cx} ${cy-R+18}) rotate(90)" fill="${fg}" text-anchor="start" dominant-baseline="middle">${esc(label)}</text>`;
  });
  const dots=Array.from({length:24},(_,i)=>{const[x,y]=pt(i*15,R+5);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${i%2?"#E4C47E":"#FFF4F7"}"/>`}).join("");
  $("#wheel").innerHTML=`<circle cx="150" cy="150" r="149" fill="#3F0F27"/><g class="rot" style="transform:rotate(${rot}deg)">${g}</g>${dots}`;
  $("#prizes").value=list.join("\n");
}
function spin(){
  if(spinning)return;
  const list=curPrizes(), n=list.length, s=360/n;
  const win=Math.floor(Math.random()*n);
  // ángulo destino: centro de la porción ganadora bajo el puntero (arriba), con algo de variación
  const jitter=(Math.random()-.5)*s*.7;
  const target=360-(win*s+s/2+jitter);
  const base=rot-(rot%360);
  rot=base+360*(reduced?1:6)+((target%360)+360)%360;
  spinning=true;$("#spinBtn").disabled=true;$("#result").hidden=true;
  const g=$("#wheel .rot");g.style.transform=`rotate(${rot}deg)`;
  const done=()=>{spinning=false;$("#spinBtn").disabled=false;$("#prize").textContent=list[win];$("#result").hidden=false;confetti()};
  if(reduced)done();else setTimeout(done,5100);
}
$("#spinBtn").addEventListener("click",spin);
$("#applyBtn").addEventListener("click",()=>{
  const a=$("#prizes").value.split("\n").map(s=>s.trim()).filter(Boolean).slice(0,10);
  if(a.length<2){$("#wheelErr").hidden=false;return}
  $("#wheelErr").hidden=true;prizes=a;store.set("co_prizes",JSON.stringify(a));$("#result").hidden=true;drawWheel();toast("✓");
});
$("#resetBtn").addEventListener("click",()=>{prizes=null;store.del("co_prizes");$("#wheelErr").hidden=true;$("#result").hidden=true;drawWheel()});

function confetti(){
  if(reduced)return;
  const box=$("#confetti"), cols=["#E4C47E","#5A1838","#F6D6DF","#B8893A","#D7263D","#FFF4F7"];
  for(let i=0;i<90;i++){
    const c=document.createElement("i");
    c.style.left=Math.random()*100+"vw";c.style.background=cols[i%cols.length];
    c.style.setProperty("--dx",(Math.random()*200-100)+"px");c.style.setProperty("--r",(Math.random()*720)+"deg");
    c.style.animationDuration=(1.8+Math.random()*1.6)+"s";c.style.animationDelay=(Math.random()*.4)+"s";
    box.appendChild(c);
  }
  setTimeout(()=>box.innerHTML="",4000);
}

/* ---------- Order form ---------- */
const form=$("#orderForm");
function buildProdOptions(){
  const sel=$("#f_prod"), v=sel.value;
  const groups=["tarjetas","calendarios","negocios"].map(cat=>`<optgroup label="${esc(tx("cat_"+cat))}">${ITEMS.filter(i=>i.cat===cat).map(i=>`<option value="${i.id}">${esc(i[L][0])} — ${i.desde?tx("desde")+" ":""}${money(i.price)}</option>`).join("")}</optgroup>`).join("");
  sel.innerHTML=`<option value="">${esc(tx("o_elige"))}</option>${groups}<option value="otro">${esc(tx("o_otro"))}</option>`;
  sel.value=v;
}
function updateSummary(){
  const id=$("#f_prod").value, it=ITEMS.find(i=>i.id===id);
  $("#sumPhone").innerHTML=it?pantalla(it.k):`<span class="sum-empty">${id==="otro"?"💡":"🎁"}</span>`;
  $("#sumPrecio").innerHTML=it?priceHTML(it):"—";
  const a=CFG.anticipo||50;
  $("#sumAnticipo").innerHTML=it?(it.desde?`<small>${tx("desde")}</small> `:"")+money(Math.round(it.price*a)/100):"—";
  // fecha
  const f=$("#f_fecha").value, hint=$("#fechaHint");
  hint.hidden=true;hint.className="hint";$("#f_fecha").removeAttribute("aria-invalid");
  if(f){
    const days=(new Date(f+"T12:00")-new Date())/864e5;
    if(days<-1){hint.textContent=tx("o_fecha_err");hint.classList.add("warn");hint.hidden=false;$("#f_fecha").setAttribute("aria-invalid","true")}
    else if(days<2&&!(it&&it.diy)){hint.textContent=tx("o_rapido");hint.hidden=false}
  }
}
function formData(){const d={};new FormData(form).forEach((v,k)=>d[k]=v);return d}
function saveDraft(){store.set("co_order",JSON.stringify(formData()))}
function loadDraft(){
  try{const d=JSON.parse(store.get("co_order")||"null");if(!d)return;
    Object.entries(d).forEach(([k,v])=>{const el=form.elements[k];if(!el)return;if(el instanceof RadioNodeList){$$(`[name="${k}"]`).forEach(r=>r.checked=r.value===v)}else el.value=v});
  }catch(e){}
}
form.addEventListener("input",()=>{updateSummary();saveDraft();$("#orderErr").hidden=true;$$("[aria-invalid]").forEach(x=>{if(x.id!=="f_fecha")x.removeAttribute("aria-invalid")})});
form.addEventListener("change",()=>{updateSummary();saveDraft()});
$("#clearForm").addEventListener("click",()=>{form.reset();store.del("co_order");updateSummary()});
form.addEventListener("submit",e=>{
  e.preventDefault();
  const d=formData(), it=ITEMS.find(i=>i.id===d.prod);
  const err=$("#orderErr");
  if(!d.prod||!d.nombre.trim()){
    err.textContent=tx("o_req");err.hidden=false;
    if(!d.prod)$("#f_prod").setAttribute("aria-invalid","true");
    if(!d.nombre.trim())$("#f_nombre").setAttribute("aria-invalid","true");
    (d.prod?$("#f_nombre"):$("#f_prod")).focus();return;
  }
  if($("#f_fecha").getAttribute("aria-invalid")==="true"){err.textContent=tx("o_fecha_err");err.hidden=false;$("#f_fecha").focus();return}
  const lab=L==="es"
    ?{h:"¡Hola! Quiero hacer un pedido en Creaciones Orozco 🎁",p:"Creación",n:"Mi nombre",para:"Para",o:"Ocasión",i:"Idioma",f:"Fecha",x:"Detalles"}
    :{h:"Hi! I’d like to place an order with Creaciones Orozco 🎁",p:"Design",n:"My name",para:"For",o:"Occasion",i:"Language",f:"Date",x:"Details"};
  const idi={es:tx("o_es"),en:tx("o_en"),ambos:tx("o_ambos")}[d.idioma];
  const lines=[lab.h,"",`• ${lab.p}: ${it?it[L][0]+" ("+(it.desde?tx("desde")+" ":"")+money(it.price)+")":tx("o_otro")}`,`• ${lab.n}: ${d.nombre.trim()}`];
  if(d.para.trim())lines.push(`• ${lab.para}: ${d.para.trim()}`);
  if(d.ocasion.trim())lines.push(`• ${lab.o}: ${d.ocasion.trim()}`);
  lines.push(`• ${lab.i}: ${idi}`);
  if(d.fecha)lines.push(`• ${lab.f}: ${new Date(d.fecha+"T12:00").toLocaleDateString(L==="es"?"es-MX":"en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}`);
  if(d.notas.trim())lines.push("",`${lab.x}: ${d.notas.trim()}`);
  window.open(wa(lines.join("\n")),"_blank","noopener");
});

/* ---------- Language ---------- */
function applyLang(l){
  L=l;store.set("co_lang",l);document.documentElement.lang=l;
  $$(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===l));
  $$("[data-t]").forEach(el=>{el.textContent=tx(el.dataset.t)});
  $$("[data-tp]").forEach(el=>{el.placeholder=tx(el.dataset.tp)});
  $$("[data-ta]").forEach(el=>{el.setAttribute("aria-label",tx(el.dataset.ta));el.title=tx(el.dataset.ta)});
  $$("a.wa").forEach(a=>a.href=wa(tx("wa")));
  $$(".wa-wheel").forEach(a=>a.href=wa(tx("wa_wheel")));
  document.title=tx("title");
  $(".skip").textContent=l==="es"?"Saltar al contenido":"Skip to content";
  $("#wheel").setAttribute("aria-label",l==="es"?"Ruleta de premios":"Prize wheel");
  $("#heroPhones").innerHTML=["mama","amor","taco"].map(pantalla).join("");
  renderGrid();buildProdOptions();updateSummary();drawWheel();fillModal();
}
$$(".lang button").forEach(b=>b.addEventListener("click",()=>applyLang(b.dataset.l)));

/* ---------- Theme ---------- */
$("#themeBtn").addEventListener("click",()=>{
  const dark=document.documentElement.dataset.theme?document.documentElement.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
  const next=dark?"light":"dark";document.documentElement.dataset.theme=next;store.set("co_theme",next);
  document.querySelector('meta[name="theme-color"]').content=next==="dark"?"#1A0B13":"#5A1838";
});

/* ---------- Nav: mobile menu, scroll state, active link ---------- */
const links=$("#links"), menuBtn=$("#menuBtn");
function setMenu(o){links.classList.toggle("open",o);menuBtn.setAttribute("aria-expanded",o)}
menuBtn.addEventListener("click",()=>setMenu(!links.classList.contains("open")));
links.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
document.addEventListener("click",e=>{if(links.classList.contains("open")&&!e.target.closest("#nav"))setMenu(false)});
const topBtn=$("#topBtn");
topBtn.addEventListener("click",()=>scrollTo({top:0,behavior:reduced?"auto":"smooth"}));
addEventListener("scroll",()=>{const y=scrollY;$("#nav").classList.toggle("scrolled",y>10);topBtn.hidden=y<700},{passive:true});
if("IntersectionObserver" in window){
  const secs=["muestras","prueba","como","pedido","faq"].map(id=>document.getElementById(id));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$(".links a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
  secs.forEach(s=>io.observe(s));
  const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
  $$(".reveal").forEach(el=>rv.observe(el));
}else $$(".reveal").forEach(el=>el.classList.add("in"));

/* ---------- Toast ---------- */
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,2200)}

/* ---------- Footer / init ---------- */
$("#year").textContent=new Date().getFullYear();
$("#ubic").textContent=CFG.ubicacion||"";
const soc=[];if(CFG.instagram)soc.push(`<a href="${esc(CFG.instagram)}" target="_blank" rel="noopener">Instagram</a>`);if(CFG.facebook)soc.push(`<a href="${esc(CFG.facebook)}" target="_blank" rel="noopener">Facebook</a>`);
$("#social").innerHTML=soc.join(" · ");
$("#f_fecha").min=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
prizes=loadPrizes();
applyLang(L);
loadDraft();
updateSummary();
const startId=new URLSearchParams(location.search).get("c");
if(startId)openItem(startId,false);

/* ---------- PWA ---------- */
if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
})();
