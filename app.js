/* Dentro de un marco (vista previa), los enlaces a páginas propias se abren en el mismo marco */
if(window.self!==window.top)document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[target=_blank]");if(a&&a.origin===location.origin)a.removeAttribute("target")},true);
(function(){
"use strict";
const CFG=window.CO_CONFIG||{}, P=window.CO_SCREENS, ITEMS=window.CO_ITEMS, INC=window.CO_INCLUDES, T=window.CO_T,
      WHEEL=window.CO_WHEEL, PRESETS=window.CO_PRESETS||[], SEASONS=window.CO_SEASONS||[], CAL=window.CO_CAL;
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const smooth=()=>reduced?"auto":"smooth";

let L=store.get("co_lang")==="en"?"en":"es";
let F="todo", Q="", SORT="dest", current=null;
const tx=(k,v)=>{let s=(T[L][k]||"").replace("{a}",CFG.anticipo||50);if(v)for(const x in v)s=s.split("{"+x+"}").join(v[x]);return s};
const money=n=>"$"+(Number.isInteger(n)?n:n.toFixed(2));
const waNum=(CFG.whatsapp||"").replace(/\D/g,"");
const wa=msg=>`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const locale=()=>L==="es"?"es-MX":"en-US";
const today0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};

/* ---------- Phones ---------- */
function pantalla(k){
  const p=P[k];let h=`<small>${p.s[L]}</small><div class="t">${p.t[L]}</div>`;
  if(p.emo)h+=`<div class="emo">${p.emo}</div>`;
  if(p.doors)h+=`<div class="puertas">${Array.from({length:12},(_,i)=>`<i style="background:${p.doors[i%4]}"></i>`).join("")}</div>`;
  if(p.pill)h+=`<div class="pill">${p.pill[L]}</div>`;
  return `<div class="phone"><div class="scr" style="background:${p.bg};color:${p.c}">${h}</div></div>`;
}
const priceHTML=it=>(it.desde?`<small>${tx("desde")}</small>`:"")+money(it.price);

/* ---------- Season banner ---------- */
function seasonDate(s,y){
  if(s.dom3){const first=new Date(y,s.m-1,1);const sun=1+((7-first.getDay())%7);return new Date(y,s.m-1,sun+14)}
  return new Date(y,s.m-1,s.d);
}
function nextSeason(){
  const t=today0();let best=null;
  SEASONS.forEach(s=>{
    let d=seasonDate(s,t.getFullYear());if(d<t)d=seasonDate(s,t.getFullYear()+1);
    const days=Math.round((d-t)/864e5);
    if(!best||days<best.days)best={s,d,days};
  });
  return best&&best.days<=75?best:null;
}
let SEASON=nextSeason();
function renderSeason(){
  const box=$("#season");
  if(!SEASON||store.get("co_season_x")===SEASON.s.id+SEASON.d.getFullYear()){box.hidden=true;document.body.classList.remove("has-season");return}
  const {s,d,days}=SEASON, o=s[L], e=s.emo;
  $("#seasonTxt").textContent=days===0?tx("s_hoy",{o,e}):days===1?tx("s_manana",{o,e}):tx("s_dias",{o,e,n:days});
  const by=new Date(d);by.setDate(by.getDate()-(CFG.diasEntrega??2));
  $("#seasonSub").textContent="· "+(today0()<=by?tx("s_antes",{f:by.toLocaleDateString(locale(),{day:"numeric",month:"long"})}):tx("s_ultimo"));
  box.hidden=false;document.body.classList.add("has-season");
}
$("#seasonLink").addEventListener("click",e=>{if(SEASON){e.preventDefault();openItem(SEASON.s.item)}});
$("#seasonX").addEventListener("click",()=>{if(SEASON)store.set("co_season_x",SEASON.s.id+SEASON.d.getFullYear());renderSeason()});

/* ---------- Ocasiones ---------- */
$("#ocList").addEventListener("click",e=>{
  const b=e.target.closest(".oc");if(!b)return;
  if(b.dataset.oc==="toda"){$("#ocasiones").scrollIntoView({behavior:smooth()});return}
  if(b.dataset.oc==="negocios"){setFilter("negocios");$("#muestras").scrollIntoView({behavior:smooth()});return}
  openItem(b.dataset.oc);
});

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
  grid.innerHTML=list.map((it,i)=>{
    const [t,d]=it[L];
    return `<article class="card" data-id="${it.id}" style="animation-delay:${Math.min(i,8)*40}ms">
      <div class="vitrina" aria-hidden="true">${it.nuevo?`<span class="badge">${tx("nuevo")}</span>`:""}${it.diy?`<span class="badge oro">⚡ ${tx("instante")}</span>`:""}
        <span class="brillo" style="top:22%;right:18%">✦</span><span class="brillo" style="bottom:20%;left:16%">✧</span>${pantalla(it.k)}</div>
      <div class="cuerpo"><span class="cat-mini">${esc(tx("cat_"+it.cat))}</span><h3><button type="button" data-open="${it.id}">${esc(t)}</button></h3><p>${esc(d)}</p>
      <div class="pie"><span class="precio">${priceHTML(it)}</span><span class="ver" aria-hidden="true">${tx("ver")} →</span></div></div></article>`;
  }).join("");
  $("#empty").hidden=list.length>0;
  $$(".chip").forEach(c=>{const f=c.dataset.f;c.querySelector(".cnt").textContent=f==="todo"?ITEMS.length:ITEMS.filter(i=>i.cat===f).length});
}
function setFilter(f){F=f;$$(".chip").forEach(x=>x.setAttribute("aria-pressed",x.dataset.f===f));renderGrid()}
$("#chips").addEventListener("click",e=>{const c=e.target.closest(".chip");if(c)setFilter(c.dataset.f)});
let qTimer;$("#q").addEventListener("input",e=>{clearTimeout(qTimer);qTimer=setTimeout(()=>{Q=e.target.value;renderGrid()},120)});
$("#sort").addEventListener("change",e=>{SORT=e.target.value;renderGrid()});
$("#clearBtn").addEventListener("click",()=>{Q="";$("#q").value="";setFilter("todo")});
$("#grid").addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openItem(c.dataset.id)});

/* ---------- Modal ---------- */
const modal=$("#modal");
function navList(){const v=visibleItems();return current&&v.some(i=>i.id===current.id)?v:ITEMS}
function fillModal(){
  const it=current;if(!it)return;
  const [t,d]=it[L];
  $("#mPhone").innerHTML=pantalla(it.k);
  $("#mCat").textContent=tx("cat_"+it.cat)+(it.diy?" · ⚡ "+tx("instante"):"");
  $("#mTitle").textContent=t;$("#mDesc").textContent=d;
  $("#mPrice").innerHTML=priceHTML(it);
  $("#mInc").innerHTML=INC[it.cat][L].map(x=>`<li>${esc(x)}</li>`).join("");
  $("#mDemo").href=it.url;
  const list=navList(), i=list.findIndex(x=>x.id===it.id);
  $("#mPos").textContent=`${i+1} / ${list.length}`;
}
function openItem(id,push=true){
  current=ITEMS.find(i=>i.id===id);if(!current)return;
  fillModal();
  if(!modal.open){if(modal.showModal)modal.showModal();else modal.setAttribute("open","")}
  if(push){const u=new URL(location);u.searchParams.set("c",id);u.hash="";history.replaceState(null,"",u)}
}
function step(dir){const list=navList(), i=list.findIndex(x=>x.id===current.id);openItem(list[(i+dir+list.length)%list.length].id)}
const closeModal=()=>{if(modal.open)modal.close()};
modal.addEventListener("close",()=>{current=null;const u=new URL(location);if(u.searchParams.has("c")){u.searchParams.delete("c");history.replaceState(null,"",u)}});
$("#mClose").addEventListener("click",closeModal);
$("#mPrev").addEventListener("click",()=>step(-1));
$("#mNext").addEventListener("click",()=>step(1));
modal.addEventListener("keydown",e=>{if(e.target.matches("input,textarea,select"))return;if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
let tStart=null;
modal.addEventListener("touchstart",e=>{tStart=e.touches[0].clientX},{passive:true});
modal.addEventListener("touchend",e=>{if(tStart===null)return;const dx=e.changedTouches[0].clientX-tStart;tStart=null;if(Math.abs(dx)>70)step(dx<0?1:-1)},{passive:true});
$("#mOrder").addEventListener("click",()=>{const id=current.id;closeModal();$("#f_prod").value=id;updateSummary();saveDraft();$("#pedido").scrollIntoView({behavior:smooth()});setTimeout(()=>$("#f_nombre").focus({preventScroll:true}),500)});
async function shareOrCopy(data,okMsg){
  if(navigator.share){try{await navigator.share(data);return}catch(e){if(e&&e.name==="AbortError")return}}
  try{await navigator.clipboard.writeText(data.url||data.text);toast(okMsg)}catch(e){prompt("URL",data.url||data.text)}
}
$("#mShare").addEventListener("click",()=>{
  const u=new URL(location.origin+location.pathname);u.searchParams.set("c",current.id);
  shareOrCopy({title:"Creaciones Orozco · "+current[L][0],text:current[L][1],url:u.toString()},tx("copiado"));
});

/* ---------- Tabs ---------- */
const tabs=[$("#tabW"),$("#tabK")];
function selectTab(i,focus){
  tabs.forEach((t,j)=>{t.setAttribute("aria-selected",i===j);t.tabIndex=i===j?0:-1;$("#"+t.getAttribute("aria-controls")).hidden=i!==j});
  if(focus)tabs[i].focus();
  if(i===1)renderCal();
}
tabs.forEach((t,i)=>{
  t.addEventListener("click",()=>selectTab(i));
  t.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();selectTab(1-i,true)}});
});

/* ---------- Wheel ---------- */
const COLORS=[["#5A1838","#FFF4F7"],["#E4C47E","#3F0F27"],["#F6D6DF","#5A1838"],["#8A2D55","#FFF4F7"],["#FFF4F7","#5A1838"],["#B8893A","#FFF7EE"]];
let prizes=null, shared=null, rot=0, spinning=false, sound=store.get("co_sound")!=="0", actx=null;
function loadPrizes(){try{const a=JSON.parse(store.get("co_prizes"));if(Array.isArray(a)&&a.length>=2)return a}catch(e){}return null}
const curPrizes=()=>shared||prizes||WHEEL[L];
const cleanList=a=>a.map(s=>String(s).trim().slice(0,40)).filter(Boolean).slice(0,10);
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
  const dots=Array.from({length:24},(_,i)=>{const[x,y]=pt(i*15,R+5);return `<circle class="dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${i%2?"#E4C47E":"#FFF4F7"}"/>`}).join("");
  $("#wheel").innerHTML=`<circle cx="150" cy="150" r="149" fill="#3F0F27"/><g class="rot" style="transform:rotate(${rot}deg)">${g}</g>${dots}`;
  $("#prizes").value=list.join("\n");
}
function tick(){
  if(!sound)return;
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    const o=actx.createOscillator(), g=actx.createGain(), t=actx.currentTime;
    o.type="triangle";o.frequency.value=1400;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.04);
    o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.05);
  }catch(e){}
  if(navigator.vibrate)try{navigator.vibrate(4)}catch(e){}
}
function chime(){
  if(!sound||!actx)return;
  try{[880,1108,1318].forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+i*.09;o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.15,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.55)})}catch(e){}
}
function spin(){
  if(spinning)return;
  const list=curPrizes(), n=list.length, s=360/n;
  const win=Math.floor(Math.random()*n);
  const jitter=(Math.random()-.5)*s*.7;
  const target=360-(win*s+s/2+jitter);
  const from=rot, base=rot-(rot%360);
  rot=base+360*(reduced?1:6)+((target%360)+360)%360;
  spinning=true;$("#spinBtn").disabled=true;$("#result").hidden=true;$("#wheel").classList.add("spinning");
  const g=$("#wheel .rot");
  const done=()=>{spinning=false;$("#spinBtn").disabled=false;$("#wheel").classList.remove("spinning");g.style.transform=`rotate(${rot}deg)`;$("#prize").textContent=list[win];$("#result").hidden=false;confetti();chime()};
  if(reduced){done();return}
  if(sound&&!actx)tick();
  const dur=5200, t0=performance.now(), to=rot;
  let lastSeg=-1;
  (function frame(now){
    const p=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-p,4), a=from+(to-from)*e;
    g.style.transform=`rotate(${a}deg)`;
    const seg=Math.floor((((360-(a%360))%360)+360)%360/s);
    if(seg!==lastSeg){if(lastSeg!==-1)tick();lastSeg=seg}
    if(p<1)requestAnimationFrame(frame);else done();
  })(t0);
}
$("#spinBtn").addEventListener("click",spin);
$("#againBtn").addEventListener("click",spin);
function setSound(on){sound=on;store.set("co_sound",on?"1":"0");$("#soundBtn").setAttribute("aria-pressed",on)}
$("#soundBtn").addEventListener("click",()=>setSound(!sound));
function useList(a,save){
  shared=null;$("#gift").hidden=true;prizes=a;if(save)store.set("co_prizes",JSON.stringify(a));
  $("#wheelErr").hidden=true;$("#result").hidden=true;drawWheel();
}
$("#applyBtn").addEventListener("click",()=>{
  const a=cleanList($("#prizes").value.split("\n"));
  if(a.length<2){$("#wheelErr").hidden=false;return}
  useList(a,true);toast("✓");
});
$("#resetBtn").addEventListener("click",()=>{store.del("co_prizes");useList(null,false);renderPresets()});
function renderPresets(){
  $("#presets").innerHTML=PRESETS.map(p=>`<button type="button" class="preset" data-p="${p.id}"><span aria-hidden="true">${p.emo}</span> ${esc(p[L][0])}</button>`).join("");
}
$("#presets").addEventListener("click",e=>{
  const b=e.target.closest(".preset");if(!b)return;
  const p=PRESETS.find(x=>x.id===b.dataset.p);useList(p[L].slice(1),true);
  $$(".preset").forEach(x=>x.classList.toggle("on",x===b));
});
/* Compartir ruleta: ?r=<base64url JSON> */
const b64e=s=>{const b=new TextEncoder().encode(s);let bin="";b.forEach(c=>bin+=String.fromCharCode(c));return btoa(bin).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
const b64d=s=>{const bin=atob(s.replace(/-/g,"+").replace(/_/g,"/"));return new TextDecoder().decode(Uint8Array.from(bin,c=>c.charCodeAt(0)))};
$("#shareWheel").addEventListener("click",()=>{
  const data={p:curPrizes()};const from=$("#shareFrom").value.trim().slice(0,30);if(from)data.d=from;
  const u=new URL(location.origin+location.pathname);u.searchParams.set("r",b64e(JSON.stringify(data)));u.hash="prueba";
  const text=tx("w_compartir_t");
  if(navigator.share){shareOrCopy({title:"Creaciones Orozco",text,url:u.toString()},tx("w_copiado"));return}
  window.open(`https://wa.me/?text=${encodeURIComponent(text+" "+u.toString())}`,"_blank","noopener");
});
function readSharedWheel(){
  const r=new URLSearchParams(location.search).get("r");if(!r)return;
  try{
    const d=JSON.parse(b64d(r)), a=cleanList(Array.isArray(d.p)?d.p:[]);
    if(a.length<2)return;
    shared=a;const from=typeof d.d==="string"?d.d.trim().slice(0,30):"";
    const gift=$("#gift");gift.dataset.from=from;gift.hidden=false;paintGift();
    setTimeout(()=>$("#prueba").scrollIntoView({behavior:smooth()}),300);
  }catch(e){}
}
function paintGift(){const g=$("#gift");if(g.hidden)return;g.textContent=g.dataset.from?tx("w_regalo",{n:g.dataset.from}):tx("w_regalo_anon")}

function confetti(){
  if(reduced)return;
  const box=$("#confetti"), cols=["#E4C47E","#5A1838","#F6D6DF","#B8893A","#D7263D","#FFF4F7"];
  for(let i=0;i<90;i++){
    const c=document.createElement("i");
    c.style.left=Math.random()*100+"vw";c.style.background=cols[i%cols.length];
    c.style.setProperty("--dx",(Math.random()*200-100)+"px");c.style.setProperty("--r",(Math.random()*720)+"deg");
    c.style.animationDuration=(1.8+Math.random()*1.6)+"s";c.style.animationDelay=(Math.random()*.4)+"s";
    if(i%3===0)c.style.borderRadius="50%";
    box.appendChild(c);
  }
  setTimeout(()=>box.innerHTML="",4000);
}

/* ---------- Surprise calendar sample ---------- */
const DOOR=["#D7263D","#1B7A5A","#E9A93A","#3C5AA6","#5A1838","#B8893A"];
const calOpen=()=>{try{const a=JSON.parse(store.get("co_cal")||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}};
function calUnlocked(n){const t=new Date();return t.getMonth()!==11||n<=t.getDate()}
const emojiOf=m=>{const x=m.match(/(\p{Extended_Pictographic}️?)\s*$/u);return x?x[1]:"🎁"};
function renderCal(){
  const open=calOpen(), msgs=CAL[L];
  $("#calDemo").hidden=new Date().getMonth()===11;
  $("#calGrid").innerHTML=msgs.map((m,i)=>{
    const n=i+1, o=open.includes(n), lock=!calUnlocked(n);
    return `<button type="button" class="door${o?" open":""}${lock?" locked":""}" data-n="${n}" style="--c:${DOOR[i%DOOR.length]}" aria-label="${esc(tx("k_dia",{n}))}${lock?" 🔒":""}">
      <span class="door-in" aria-hidden="true">${emojiOf(m)}</span><span class="door-front" aria-hidden="true">${n}</span></button>`;
  }).join("");
  $("#calCount").textContent=tx("k_abiertas",{n:open.length});
}
$("#calGrid").addEventListener("click",e=>{
  const b=e.target.closest(".door");if(!b)return;
  const n=+b.dataset.n;
  if(!calUnlocked(n)){b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");toast(tx("k_bloq",{n}));return}
  const open=calOpen();if(!open.includes(n)){open.push(n);store.set("co_cal",JSON.stringify(open))}
  b.classList.add("open");
  const msg=$("#calMsg");msg.innerHTML=`<span class="script">${esc(tx("k_dia",{n}))}</span><strong>${esc(CAL[L][n-1])}</strong>`;msg.hidden=false;
  $("#calCount").textContent=tx("k_abiertas",{n:open.length});
  if(open.length===24)confetti();
});
$("#calReset").addEventListener("click",()=>{store.del("co_cal");$("#calMsg").hidden=true;renderCal()});

/* ---------- Negocios: cinta, cupones de precio, rasca y gana ---------- */
const TICKER=window.CO_TICKER, SCRATCH=window.CO_SCRATCH||[];
const bizItems=()=>ITEMS.filter(i=>i.cat==="negocios");
function renderBiz(){
  const list=TICKER[L].map(t=>`<span>${esc(t)}</span>`).join("");
  $("#ticker").innerHTML=list+list;
  const min=Math.min(...bizItems().map(i=>i.price));
  $("#bizSticker").textContent=tx("biz",{p:money(min)});
  $("#coupons").innerHTML=bizItems().map(it=>`<button type="button" class="coupon" data-open="${it.id}">
    <span class="cp-emo" aria-hidden="true">${P[it.k].emo||"🗓️"}</span>
    <span class="cp-body"><span class="cp-name">${esc(it[L][0])}</span><span class="cp-link">${esc(tx("n_ver_ej"))} →</span></span>
    <span class="cp-price">${it.desde?`<small>${esc(tx("desde"))}</small>`:""}${money(it.price)}</span></button>`).join("");
  paintScratchPrize();
  if(scratch.cv&&!scratch.done)coverScratch();
}
$("#coupons").addEventListener("click",e=>{const b=e.target.closest(".coupon");if(b)openItem(b.dataset.open)});

const scratch={cv:$("#scratchCv"),ctx:null,idx:Math.floor(Math.random()*SCRATCH.length),done:false,down:false,moves:0,last:null};
function paintScratchPrize(){const p=SCRATCH[scratch.idx];if(!p)return;$("#scratchTxt").textContent=p[L];$("#scratchCode").textContent=p.code}
function coverScratch(){
  const cv=scratch.cv, box=cv.parentElement.getBoundingClientRect(), dpr=Math.min(2,window.devicePixelRatio||1);
  if(!box.width)return;
  cv.width=Math.round(box.width*dpr);cv.height=Math.round(box.height*dpr);
  const c=scratch.ctx=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);
  c.globalCompositeOperation="source-over";
  const w=box.width,h=box.height,g=c.createLinearGradient(0,0,w,h);
  g.addColorStop(0,"#B8893A");g.addColorStop(.45,"#F3DDA6");g.addColorStop(.55,"#E4C47E");g.addColorStop(1,"#A87A2E");
  c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle="rgba(63,15,39,.08)";
  for(let i=0;i<260;i++){c.fillRect(Math.random()*w,Math.random()*h,2,2)}
  c.fillStyle="#3F0F27";c.textAlign="center";c.textBaseline="middle";
  c.font=`700 ${Math.max(18,Math.min(30,w/12))}px Outfit, sans-serif`;c.fillText("✨ "+tx("sc_cover")+" ✨",w/2,h/2-10);
  c.font=`500 ${Math.max(12,Math.min(15,w/26))}px Outfit, sans-serif`;c.fillText("🪙",w/2,h/2+22);
  cv.style.opacity="1";cv.style.pointerEvents="auto";
}
function scratchAt(x,y){
  const c=scratch.ctx;if(!c)return;
  c.globalCompositeOperation="destination-out";c.lineCap="round";c.lineJoin="round";c.lineWidth=38;
  c.beginPath();const l=scratch.last||{x,y};c.moveTo(l.x,l.y);c.lineTo(x,y);c.stroke();
  c.beginPath();c.arc(x,y,19,0,Math.PI*2);c.fill();
  scratch.last={x,y};
  if(++scratch.moves%12===0&&clearedRatio()>.45)revealScratch();
}
function clearedRatio(){
  const cv=scratch.cv;const d=scratch.ctx.getImageData(0,0,cv.width,cv.height).data;let clear=0,n=0;
  for(let i=3;i<d.length;i+=4*40){n++;if(d[i]===0)clear++}
  return clear/n;
}
function revealScratch(){
  if(scratch.done)return;scratch.done=true;
  scratch.cv.style.opacity="0";scratch.cv.style.pointerEvents="none";
  $("#scratch").classList.add("won");$("#scratchReveal").hidden=true;$("#scratchAgain").hidden=false;
  confetti();chime();
}
function pos(e){const r=scratch.cv.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
scratch.cv.addEventListener("pointerdown",e=>{if(scratch.done)return;scratch.down=true;scratch.last=null;try{scratch.cv.setPointerCapture(e.pointerId)}catch(_){}const p=pos(e);scratchAt(p.x,p.y)});
scratch.cv.addEventListener("pointermove",e=>{if(scratch.done)return;if(!scratch.down){if(!(e.buttons&1))return;scratch.down=true;scratch.last=null}const p=pos(e);scratchAt(p.x,p.y)});
["pointerup","pointercancel","lostpointercapture"].forEach(ev=>scratch.cv.addEventListener(ev,()=>{scratch.down=false;scratch.last=null}));
$("#scratchReveal").addEventListener("click",revealScratch);
$("#scratchAgain").addEventListener("click",()=>{
  scratch.idx=(scratch.idx+1+Math.floor(Math.random()*(SCRATCH.length-1)))%SCRATCH.length;
  scratch.done=false;scratch.moves=0;$("#scratch").classList.remove("won");$("#scratchReveal").hidden=false;$("#scratchAgain").hidden=true;
  paintScratchPrize();coverScratch();
});
let rsT;addEventListener("resize",()=>{clearTimeout(rsT);rsT=setTimeout(()=>{if(!scratch.done)coverScratch()},200)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(!scratch.done)coverScratch()});

/* ---------- Aviso emergente para negocios ---------- */
(function(){
  const pop=$("#bizPop"), KEY="co_bizpop";let seen=false;
  try{seen=sessionStorage.getItem(KEY)==="1"}catch(e){}
  const close=()=>{pop.classList.remove("show");setTimeout(()=>pop.hidden=true,350);try{sessionStorage.setItem(KEY,"1")}catch(e){}seen=true};
  $("#bpX").addEventListener("click",close);
  $("#bpGo").addEventListener("click",close);
  if(seen||!("IntersectionObserver" in window))return;
  let inNeg=false;
  new IntersectionObserver(es=>es.forEach(e=>{inNeg=e.isIntersecting;if(inNeg&&!pop.hidden)close()}),{threshold:.25}).observe($("#negocios"));
  const trig=new IntersectionObserver(es=>es.forEach(e=>{
    if(seen||inNeg||!e.isIntersecting)return;trig.disconnect();
    setTimeout(()=>{if(seen||inNeg||modal.open)return;pop.hidden=false;requestAnimationFrame(()=>pop.classList.add("show"))},1200);
  }),{rootMargin:"0px 0px -55% 0px"});
  trig.observe($("#grid"));
})();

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
  const f=$("#f_fecha").value, hint=$("#fechaHint");
  hint.hidden=true;hint.className="hint";$("#f_fecha").removeAttribute("aria-invalid");
  if(f){
    const days=(new Date(f+"T00:00")-today0())/864e5;
    if(days<0){hint.textContent=tx("o_fecha_err");hint.classList.add("warn");hint.hidden=false;$("#f_fecha").setAttribute("aria-invalid","true")}
    else if(days<(CFG.diasEntrega??2)&&!(it&&it.diy)){hint.textContent=tx("o_rapido");hint.hidden=false}
  }
}
function formData(){const d={};new FormData(form).forEach((v,k)=>d[k]=v);return d}
function saveDraft(){store.set("co_order",JSON.stringify(formData()))}
function loadDraft(){
  try{const d=JSON.parse(store.get("co_order")||"null");if(!d)return;
    Object.entries(d).forEach(([k,v])=>{const el=form.elements[k];if(!el)return;if(el instanceof RadioNodeList){$$(`[name="${k}"]`).forEach(r=>r.checked=r.value===v)}else el.value=v});
  }catch(e){}
}
function validOrder(){
  const d=formData(), err=$("#orderErr");
  if(!d.prod||!d.nombre.trim()){
    err.textContent=tx("o_req");err.hidden=false;
    if(!d.prod)$("#f_prod").setAttribute("aria-invalid","true");
    if(!d.nombre.trim())$("#f_nombre").setAttribute("aria-invalid","true");
    (d.prod?$("#f_nombre"):$("#f_prod")).focus();return null;
  }
  if($("#f_fecha").getAttribute("aria-invalid")==="true"){err.textContent=tx("o_fecha_err");err.hidden=false;$("#f_fecha").focus();return null}
  return d;
}
function orderMessage(d){
  const it=ITEMS.find(i=>i.id===d.prod);
  const lab=L==="es"
    ?{h:"¡Hola! Quiero hacer un pedido en Creaciones Orozco™ 🎁",p:"Creación",n:"Mi nombre",para:"Para",o:"Ocasión",i:"Idioma",f:"Fecha",x:"Detalles"}
    :{h:"Hi! I’d like to place an order with Creaciones Orozco™ 🎁",p:"Design",n:"My name",para:"For",o:"Occasion",i:"Language",f:"Date",x:"Details"};
  const idi={es:tx("o_es"),en:tx("o_en"),ambos:tx("o_ambos")}[d.idioma];
  const lines=[lab.h,"",`• ${lab.p}: ${it?it[L][0]+" ("+(it.desde?tx("desde")+" ":"")+money(it.price)+")":tx("o_otro")}`,`• ${lab.n}: ${d.nombre.trim()}`];
  if(d.para.trim())lines.push(`• ${lab.para}: ${d.para.trim()}`);
  if(d.ocasion.trim())lines.push(`• ${lab.o}: ${d.ocasion.trim()}`);
  lines.push(`• ${lab.i}: ${idi}`);
  if(d.fecha)lines.push(`• ${lab.f}: ${new Date(d.fecha+"T12:00").toLocaleDateString(locale(),{weekday:"long",day:"numeric",month:"long",year:"numeric"})}`);
  if(d.notas.trim())lines.push("",`${lab.x}: ${d.notas.trim()}`);
  return lines.join("\n");
}
form.addEventListener("input",()=>{updateSummary();saveDraft();$("#orderErr").hidden=true;$$("[aria-invalid]").forEach(x=>{if(x.id!=="f_fecha")x.removeAttribute("aria-invalid")})});
form.addEventListener("change",()=>{updateSummary();saveDraft()});
$("#clearForm").addEventListener("click",()=>{form.reset();store.del("co_order");updateSummary()});
form.addEventListener("submit",e=>{e.preventDefault();const d=validOrder();if(d)window.open(wa(orderMessage(d)),"_blank","noopener")});
$("#copyOrder").addEventListener("click",async()=>{const d=validOrder();if(!d)return;const m=orderMessage(d);try{await navigator.clipboard.writeText(m);toast(tx("o_copiado"))}catch(e){prompt("",m)}});
$("#mailOrder").addEventListener("click",()=>{const d=validOrder();if(!d)return;const it=ITEMS.find(i=>i.id===d.prod);
  location.href=`mailto:${encodeURIComponent(CFG.email)}?subject=${encodeURIComponent("Creaciones Orozco · "+(it?it[L][0]:tx("o_otro")))}&body=${encodeURIComponent(orderMessage(d))}`});
$("#mailOrder").hidden=!CFG.email;

/* ---------- FAQ ---------- */
function renderFAQ(){
  const open=$$("#faqList details").map(d=>d.open);
  const n=[1,2,3,4,5,6,7];
  $("#faqList").innerHTML=n.map((i,j)=>`<details${open[j]?" open":""}><summary>${esc(tx("q"+i))}</summary><p>${esc(tx("a"+i))}</p></details>`).join("");
  let ld=$("#faqLD");if(!ld){ld=document.createElement("script");ld.type="application/ld+json";ld.id="faqLD";document.head.appendChild(ld)}
  ld.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:n.map(i=>({"@type":"Question",name:tx("q"+i),acceptedAnswer:{"@type":"Answer",text:tx("a"+i)}}))});
}

/* ---------- Language ---------- */
function applyLang(l){
  L=l;store.set("co_lang",l);document.documentElement.lang=l;
  $$(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===l));
  $$("[data-t]").forEach(el=>{el.textContent=tx(el.dataset.t)});
  $$("[data-tp]").forEach(el=>{el.placeholder=tx(el.dataset.tp)});
  $$("[data-ta]").forEach(el=>{el.setAttribute("aria-label",tx(el.dataset.ta));el.title=tx(el.dataset.ta)});
  $$("a.wa").forEach(a=>a.href=wa(tx("wa")));
  $$(".wa-wheel").forEach(a=>a.href=wa(tx("wa_wheel")));
  $$(".wa-cal").forEach(a=>a.href=wa(tx("wa_item",{n:ITEMS.find(i=>i.id==="cal")[L][0]})));
  $$(".wa-neg").forEach(a=>a.href=wa(tx("n_wa")));
  document.title=tx("title");
  $(".skip").textContent=l==="es"?"Saltar al contenido":"Skip to content";
  $("#wheel").setAttribute("aria-label",l==="es"?"Ruleta de premios":"Prize wheel");
  const hero=["mama","amor","taco"];if(SEASON&&!hero.includes(SEASON.s.item))hero[1]=SEASON.s.item;
  $("#heroPhones").innerHTML=hero.map(pantalla).join("");
  renderSeason();renderBiz();$("#lejosPhone").innerHTML=pantalla("lejos");renderTodas();$("#anPhone").innerHTML=pantalla("pan");renderGrid();buildProdOptions();updateSummary();drawWheel();renderPresets();paintGift();fillModal();renderFAQ();
  if(!$("#panelK").hidden)renderCal();
}
$$(".lang button").forEach(b=>b.addEventListener("click",()=>applyLang(b.dataset.l)));

/* ---------- Theme ---------- */
function themeColor(){const t=document.documentElement.dataset.theme, dark=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.querySelector('meta[name="theme-color"]').content=dark?"#1A0B13":"#5A1838";return dark}
$("#themeBtn").addEventListener("click",()=>{
  const next=themeColor()?"light":"dark";document.documentElement.dataset.theme=next;store.set("co_theme",next);themeColor();
});

/* ---------- Nav ---------- */
const links=$("#links"), menuBtn=$("#menuBtn");
function setMenu(o){links.classList.toggle("open",o);menuBtn.setAttribute("aria-expanded",o)}
menuBtn.addEventListener("click",()=>setMenu(!links.classList.contains("open")));
links.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
document.addEventListener("click",e=>{if(links.classList.contains("open")&&!e.target.closest("#nav"))setMenu(false)});
const topBtn=$("#topBtn");
topBtn.addEventListener("click",()=>scrollTo({top:0,behavior:smooth()}));
function onScroll(){const y=scrollY;$("#nav").classList.toggle("scrolled",y>10);topBtn.hidden=y<700;document.body.classList.toggle("past-hero",y>innerHeight*.6)}
addEventListener("scroll",onScroll,{passive:true});onScroll();
function renderTodas(){
  const OC=window.CO_OCASIONES||[];
  const tile=o=>{const a=document.createElement("a");a.className="ta-card";a.target="_blank";a.rel="noopener";
    a.href="tarjeta.html?o="+o.id+(L==="en"?"&lang=en":"");
    a.style.setProperty("--t1",o.tema.c1);a.style.setProperty("--t2",o.tema.c2);a.style.setProperty("--tink",o.tema.ink);
    const e=document.createElement("span");e.className="ta-e";e.textContent=o.emo;
    const n=document.createElement("span");n.textContent=o[L].nombre;a.append(e,n);return a};
  $("#taCelebrar").replaceChildren(...OC.filter(o=>o.g==="celebrar").map(tile));
  $("#taAcompanar").replaceChildren(...OC.filter(o=>o.g!=="celebrar").map(tile));
  $("#taTodas").href="tarjeta.html"+(L==="en"?"?lang=en":"");
}
$("#taPedir").addEventListener("click",()=>openItem("toda"));
$("#lejosPedir").addEventListener("click",()=>openItem("distancia"));
$("#negVer").addEventListener("click",()=>{setFilter("negocios");$("#muestras").scrollIntoView({behavior:smooth()})});
if("IntersectionObserver" in window){
  const secs=["muestras","prueba","negocios","como","pedido","faq"].map(id=>document.getElementById(id));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$(".links a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
  secs.forEach(s=>io.observe(s));
  const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
  $$(".reveal").forEach(el=>rv.observe(el));
}else $$(".reveal").forEach(el=>el.classList.add("in"));

/* ---------- Toast ---------- */
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,2400)}

/* ---------- Footer / init ---------- */
$("#year").textContent=new Date().getFullYear();
$("#ubic").textContent=CFG.ubicacion||"";
const safeUrl=u=>/^https:\/\//i.test(u||"")?u:"";
const soc=[["instagram","i-ig","Instagram"],["facebook","i-fb","Facebook"],["tiktok","i-tt","TikTok"]].filter(([k])=>safeUrl(CFG[k]))
  .map(([k,i,n])=>`<a href="${esc(CFG[k])}" target="_blank" rel="noopener" aria-label="${n}" title="${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${i}"/></svg></a>`);
if(CFG.email)soc.push(`<a href="mailto:${esc(CFG.email)}" aria-label="Email" title="${esc(CFG.email)}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-mail"/></svg></a>`);
$("#social").innerHTML=soc.join("");
$("#f_fecha").min=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
prizes=loadPrizes();
setSound(sound);
readSharedWheel();
applyLang(L);
themeColor();
loadDraft();
updateSummary();
const startId=new URLSearchParams(location.search).get("c");
if(startId)openItem(startId,false);

/* ---------- PWA ---------- */
if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
})();
