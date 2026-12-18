/* Dentro de un marco (vista previa), los enlaces a páginas propias se abren en el mismo marco */
if(window.self!==window.top)document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[target=_blank]");if(a&&a.origin===location.origin)a.removeAttribute("target")},true);
/* Tarjetas para toda ocasión — Creaciones Orozco™
   tarjeta.html                → selector de ocasiones
   tarjeta.html?o=graduacion   → muestra de esa ocasión
   Datos opcionales para un cliente:
   &para=Daniela &de=Tu familia &quien=Don José (luctuoso) &n=3 años (luctuoso)
   &m=Mensaje propio &v=2027-06-20 (cuenta regresiva) &w=WhatsApp de quien manda &lang=en
   Aniversario luctuoso: &p=general|angelito|joven|mama|papa|abuelos|pareja|amistad
   &r=Su risa|Sus tamales|Sus canciones (recuerdos propios, separados con |) */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const CFG=window.CO_CONFIG||{}, OC=window.CO_OCASIONES||[];
const Q=new URLSearchParams(location.search);
const get=(k,max)=>(Q.get(k)||"").trim().slice(0,max);
const L=Q.get("lang")==="en"?"en":"es";
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt=(s,v)=>String(s||"").replace(/\{(\w+)\}/g,(_,k)=>v[k]??"");
const waBiz=(CFG.whatsapp||"").replace(/\D/g,"");
document.documentElement.lang=L;

const U={
  es:{para:"Para:",de:"De:",abrir:"TOCA PARA ABRIR",firma:"Con cariño, {de}",girar:"¡Girar!",resLbl:"¡Te tocó!",resWa:"Contarle por WhatsApp",
    waGano:"¡Me tocó en mi tarjeta: {p}! 💛",responder:"Responder por WhatsApp",waResp:"¡Recibí tu tarjeta! 💛 Gracias.",
    ruletaP:"Gírala y descubre tu sorpresa.",accionHold:"Mantén presionado el botón hasta que se llene.",accionTap:"Toca el botón.",
    cuenta:"días para el gran día",cuenta1:"día para el gran día",cuentaHoy:"¡Hoy es el gran día! 🎉",
    pie:"Hecho con ❤️ por Creaciones Orozco™.",pieLink:"Crea una tarjeta para alguien especial",
    dmLbl:"Muestra:",dmOrder:"Quiero una así →",waOrder:"¡Hola! Me interesa una tarjeta de “{o}” de Creaciones Orozco™ 💌",
    elKicker:"Creaciones Orozco™",elTitulo:"Tarjetas para toda ocasión",elSub:"Toca una ocasión para ver la muestra. Todas se personalizan con nombres, mensaje y fecha, y se mandan por WhatsApp.",
    elG1:"🎉 Para celebrar",elG2:"🤍 Para acompañar",elDist:"🌎 Te recuerdo en la distancia",elOrder:"Pedir una por WhatsApp",elHome:"← Volver a Creaciones Orozco",
    waGeneral:"¡Hola! Me interesa una tarjeta para una ocasión especial 💌"},
  en:{para:"To:",de:"From:",abrir:"TAP TO OPEN",firma:"With love, {de}",girar:"Spin!",resLbl:"You got:",resWa:"Tell them on WhatsApp",
    waGano:"I got this on my card: {p}! 💛",responder:"Reply on WhatsApp",waResp:"I got your card! 💛 Thank you.",
    ruletaP:"Spin it and discover your surprise.",accionHold:"Press and hold the button until it fills up.",accionTap:"Tap the button.",
    cuenta:"days until the big day",cuenta1:"day until the big day",cuentaHoy:"Today is the big day! 🎉",
    pie:"Made with ❤️ by Creaciones Orozco™.",pieLink:"Make a card for someone special",
    dmLbl:"Sample:",dmOrder:"I want one →",waOrder:"Hi! I’m interested in a “{o}” card from Creaciones Orozco™ 💌",
    elKicker:"Creaciones Orozco™",elTitulo:"Cards for every occasion",elSub:"Tap an occasion to see the sample. Each one is personalized with names, message and date, and sent on WhatsApp.",
    elG1:"🎉 To celebrate",elG2:"🤍 To comfort",elDist:"🌎 Missing you from afar",elOrder:"Order one on WhatsApp",elHome:"← Back to Creaciones Orozco",
    waGeneral:"Hi! I’m interested in a card for a special occasion 💌"}
}[L];

function tema(t){
  const r=document.documentElement.style;
  r.setProperty("--c1",t.c1);r.setProperty("--c2",t.c2);r.setProperty("--acc",t.acc);r.setProperty("--ink",t.ink);
  document.body.classList.toggle("oscuro",!!t.oscuro);
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t.c2;
}

/* ---------- Selector ---------- */
const oc=OC.find(x=>x.id===Q.get("o"));
if(!oc){
  tema({c1:"#6B1236",c2:"#2B0A1C",acc:"#E4C47E",ink:"#FFF4F7",oscuro:true});
  $("#elegir").hidden=false;
  ["elKicker","elTitulo","elSub","elG1","elG2","elDist","elOrder","elHome"].forEach(k=>$("#"+k).textContent=U[k]);
  const card=o=>{const a=document.createElement("a");a.className="oc-card";a.href="tarjeta.html?o="+o.id+(L==="en"?"&lang=en":"");
    a.style.setProperty("--t1",o.tema.c1);a.style.setProperty("--t2",o.tema.c2);a.style.setProperty("--tink",o.tema.ink);
    const e=document.createElement("span");e.className="e";e.textContent=o.emo;const n=document.createElement("span");n.textContent=o[L].nombre;
    a.append(e,n);return a};
  OC.filter(o=>o.g==="celebrar").forEach(o=>$("#elCelebrar").appendChild(card(o)));
  OC.filter(o=>o.g!=="celebrar").forEach(o=>$("#elAcompanar").appendChild(card(o)));
  $("#elOrder").href=`https://wa.me/${waBiz}?text=${encodeURIComponent(U.waGeneral)}`;
  document.title=U.elTitulo+" · Creaciones Orozco";
  return;
}

/* ---------- Tarjeta ---------- */
const isDemo=!Q.has("para")&&!Q.has("quien");
const est=oc.estilos?(oc.estilos.find(e=>e.id===Q.get("p"))||oc.estilos[0]):null;
const T=Object.assign({},oc[L],est?est[L]:{});
const para=isDemo?T.dp:get("para",50), de=isDemo?"":get("de",50);
const quien=isDemo?(T.dq||""):get("quien",50), n=isDemo?(est?(L==="es"?"3 años":"3 years"):""):get("n",20);
const propio=isDemo?"":get("m",700), waDe=get("w",20).replace(/\D/g,"");
const V={para:para||(L==="es"?"ti":"you"),quien:quien||(L==="es"?"nuestro ser querido":"our loved one"),n};
tema(oc.tema);
document.title=T.titulo+" "+oc.emo;
$("#sobre").hidden=false;$("#tarjeta").hidden=false;

$("#emoBig").textContent=oc.emo;$("#kicker").textContent=T.kicker;
$("#titulo").textContent=T.titulo;
const sub=[];if(T.memoria&&(quien||est))sub.push(fmt(T.memoria,V));if(T.anios&&n)sub.push(fmt(T.anios,V));
if(sub.length){$("#sub").textContent=sub.join(" · ");$("#sub").hidden=false}
$("#lblPara").textContent=U.para;$("#nPara").textContent=para||"—";$("#lblDe").textContent=U.de;$("#nDe").textContent=de||"—";
if(!de)$("#lblDe").parentElement.innerHTML=`<span>${U.para}</span> <b></b>`,$("#dePara b").textContent=para||"—";
if(!para&&!de)$("#dePara").hidden=true;
let msg=T.msg;
if(!quien)msg=msg.replace(/, \{quien\}\./,".");          /* "te recordamos, {quien}." sin nombre */
if(T.extraQuien&&quien)msg+="\n"+T.extraQuien;
$("#mensaje").textContent=propio||fmt(msg,V);
const propios=isDemo?[]:get("r",500).split("|").map(x=>x.trim().slice(0,40)).filter(Boolean).slice(0,8);
if(T.recuerdos&&propios.length)T.recuerdos=propios;
$("#firma").textContent=de?fmt(U.firma,{de}):"";
$("#sobreEmo").textContent=oc.emo;$("#sobrePara").textContent=para?U.para+" "+para:oc.emo;$("#sobreTap").textContent=U.abrir;
$("#pieTxt").textContent=U.pie;$("#pieLink").textContent=U.pieLink;
$("#responder").textContent=U.responder;$("#responder").href=`https://wa.me/${waDe}?text=${encodeURIComponent(U.waResp)}`;
$("#responderBox").hidden=isDemo;

/* Muestra */
if(isDemo){
  $("#demoBar").hidden=false;$("#dmLbl").textContent=U.dmLbl;
  const sel=$("#dmSel");
  OC.forEach(o=>{const op=document.createElement("option");op.value=o.id;op.textContent=o.emo+" "+o[L].nombre;sel.appendChild(op)});
  sel.value=oc.id;
  sel.addEventListener("change",()=>{location.search="?o="+sel.value+(L==="en"?"&lang=en":"")});
  const oName=T.nombre+(est?" ("+T.etq+")":"");
  $("#dmOrder").textContent=U.dmOrder;$("#dmOrder").href=`https://wa.me/${waBiz}?text=${encodeURIComponent(fmt(U.waOrder,{o:oName}))}`;
  if(est){
    $("#dmEstWrap").hidden=false;$("#dmEstLbl").textContent=T.estLbl;const s2=$("#dmEst");
    oc.estilos.forEach(e=>{const op=document.createElement("option");op.value=e.id;op.textContent=e[L].etq;s2.appendChild(op)});
    s2.value=est.id;
    s2.addEventListener("change",()=>{location.search="?o="+oc.id+"&p="+s2.value+(L==="en"?"&lang=en":"")});
  }
}

/* Sobre */
$("#sobreBtn").addEventListener("click",()=>{
  const s=$("#sobre");s.classList.add("abriendo");
  setTimeout(()=>{s.classList.add("abierto");lluvia(oc.g==="celebrar"?26:0)},reduced?0:650);
});

/* Cuenta regresiva */
const v=get("v",10);
if(/^\d{4}-\d{2}-\d{2}$/.test(v)){
  const t=new Date();t.setHours(0,0,0,0);const d=new Date(v+"T00:00"),k=Math.round((d-t)/864e5);
  if(k>=0){$("#cuenta").hidden=false;
    if(k===0){$("#cuentaNum").textContent=oc.emo;$("#cuentaTxt").textContent=U.cuentaHoy}
    else{$("#cuentaNum").textContent=k;$("#cuentaTxt").textContent=k===1?U.cuenta1:U.cuenta}}
}

/* Acción: confeti, abrazo o vela */
$("#accionT").textContent=T.accionT;
const okTxt=fmt(T.accionOk,V);
if(oc.accion==="confeti"){
  $("#accionP").textContent=U.accionTap;
  const b=$("#btnConfeti");b.hidden=false;b.textContent=T.accionBtn;
  b.addEventListener("click",()=>{lluvia(40);chime();$("#accionOk").textContent=okTxt;$("#accionOk").hidden=false});
}else{
  $("#accionP").textContent=U.accionHold;
  const b=$("#btnHold");b.hidden=false;$("#holdLbl").textContent=T.accionBtn;
  if(oc.accion==="vela"){$("#velaArt").hidden=false;b.classList.add("con-vela")}
  let raf=null,t0=0,done=false;
  const start=e=>{if(done||raf)return;if(e&&e.cancelable)e.preventDefault();b.classList.add("on");t0=performance.now();
    (function step(now){const p=Math.min(1,(now-t0)/1600);b.style.setProperty("--p",p);if(p>=1){finish();return}raf=requestAnimationFrame(step)})(t0)};
  const stop=()=>{if(done)return;cancelAnimationFrame(raf);raf=null;b.classList.remove("on");b.style.setProperty("--p",0)};
  const finish=()=>{done=true;cancelAnimationFrame(raf);raf=null;b.classList.remove("on");b.classList.add("hecho");
    $("#holdLbl").textContent=oc.accion==="vela"?"":"💛";$("#accionOk").textContent=okTxt;$("#accionOk").hidden=false;
    if(navigator.vibrate)try{navigator.vibrate(oc.accion==="vela"?40:[60,40,120])}catch(_){}
    if(oc.g==="celebrar"||oc.id==="mejorate")lluvia(30)};
  b.addEventListener("pointerdown",start);
  ["pointerup","pointercancel","pointerleave"].forEach(ev=>b.addEventListener(ev,stop));
  b.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault();start()}});
  b.addEventListener("keyup",e=>{if(e.key===" "||e.key==="Enter")stop()});
  b.addEventListener("contextmenu",e=>e.preventDefault());
}

/* Recuerdos (aniversario luctuoso) */
if(T.recuerdos){
  $("#recuerdosBox").hidden=false;$("#recuerdosT").textContent=T.recuerdosT;
  T.recuerdos.forEach(r=>{const li=document.createElement("li");li.textContent=r;$("#recuerdos").appendChild(li)});
}

/* Ruleta (solo ocasiones que la tienen) */
const COLORS=[["#FFFFFF","#3A1F2A"],["ACC","C2"],["C2","#FFFFFF"],["#FBF1EE","#3A1F2A"],["C1","#FFFFFF"],["#FFF4D6","#3A1F2A"]];
let rot=0,spinning=false,actx=null;
const col=c=>c==="ACC"?oc.tema.acc:c==="C1"?oc.tema.c1:c==="C2"?oc.tema.c2:c;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function drawWheel(){
  const list=T.premios,k=list.length,s=360/k,R=140,cx=150,cy=150;
  const pt=(a,r)=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];
  let g="";
  list.forEach((p,i)=>{const a0=i*s,a1=(i+1)*s,[x0,y0]=pt(a0,R),[x1,y1]=pt(a1,R),[bg,fg]=COLORS[i%COLORS.length],mid=a0+s/2;
    g+=`<path d="M${cx} ${cy}L${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z" fill="${col(bg)}" stroke="#fff" stroke-width="2"/>`;
    g+=`<text transform="rotate(${mid} ${cx} ${cy}) translate(${cx} ${cy-R+16}) rotate(90)" fill="${col(fg)}" text-anchor="start" dominant-baseline="middle">${esc(p[0])}</text>`});
  const dots=Array.from({length:24},(_,i)=>{const[x,y]=pt(i*15,R+5);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${i%2?oc.tema.acc:"#fff"}"/>`}).join("");
  $("#wheel").innerHTML=`<circle cx="150" cy="150" r="149" fill="${oc.tema.c2}"/><g class="rot" style="transform:rotate(${rot}deg)">${g}</g>${dots}`;
}
function tick(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime;o.type="triangle";o.frequency.value=1300;g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.04);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.05)}catch(_){}}
function chime(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();[880,1108,1318].forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+i*.09;o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.55)})}catch(_){}}
if(T.premios){
  $("#ruletaBox").hidden=false;$("#ruletaT").textContent=T.ruletaT;$("#ruletaP").textContent=U.ruletaP;
  $("#spinBtn").textContent=U.girar;$("#resLbl").textContent=U.resLbl;$("#resWa").textContent=U.resWa;
  $("#wheel").setAttribute("aria-label",T.ruletaT);drawWheel();
  $("#spinBtn").addEventListener("click",()=>{
    if(spinning)return;const list=T.premios,k=list.length,s=360/k,win=Math.floor(Math.random()*k);
    const target=360-(win*s+s/2+(Math.random()-.5)*s*.7),from=rot;
    rot=rot-(rot%360)+360*(reduced?1:6)+((target%360)+360)%360;
    spinning=true;$("#spinBtn").disabled=true;$("#result").hidden=true;
    const g=$("#wheel .rot"),to=rot,t0=performance.now();let last=-1;
    const done=()=>{spinning=false;$("#spinBtn").disabled=false;g.style.transform=`rotate(${rot}deg)`;
      const p=list[win][1];$("#prize").textContent=p;
      $("#resWa").href=`https://wa.me/${waDe}?text=${encodeURIComponent(fmt(U.waGano,{p}))}`;
      $("#result").hidden=false;lluvia(24);chime()};
    if(reduced){done();return}
    tick();
    (function frame(now){const p=Math.min(1,(now-t0)/5000),e=1-Math.pow(1-p,4),a=from+(to-from)*e;g.style.transform=`rotate(${a}deg)`;
      const seg=Math.floor((((360-(a%360))%360)+360)%360/s);if(seg!==last){if(last!==-1)tick();last=seg}
      if(p<1)requestAnimationFrame(frame);else done()})(t0);
  });
}

/* Lluvia de emojis (solo ocasiones alegres) */
function lluvia(k){
  const em=oc.lluvia||[];if(reduced||!k||!em.length)return;const box=$("#lluvia");
  for(let i=0;i<k;i++){const c=document.createElement("i");c.textContent=em[i%em.length];
    c.style.left=Math.random()*100+"vw";c.style.fontSize=(16+Math.random()*22)+"px";
    c.style.setProperty("--dx",(Math.random()*160-80)+"px");c.style.setProperty("--r",(Math.random()*90-45)+"deg");
    c.style.animationDuration=(3+Math.random()*2.5)+"s";c.style.animationDelay=(Math.random()*.5)+"s";box.appendChild(c)}
  setTimeout(()=>{for(let i=0;i<k&&box.firstChild;i++)box.removeChild(box.firstChild)},6500);
}
})();
