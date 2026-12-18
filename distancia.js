/* Dentro de un marco (vista previa), los enlaces a páginas propias se abren en el mismo marco */
if(window.self!==window.top)document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[target=_blank]");if(a&&a.origin===location.origin)a.removeAttribute("target")},true);
/* Te recuerdo en la distancia — Creaciones Orozco
   Enlace personalizado (todos opcionales):
   ?t=rec|fel  modelo: "Te recuerdo" o "Felicitándote"
   &para=Mamá  &de=Karla  &a=Chicago  &b=Michoacán
   &m=Mensaje propio (máx. 600)   &v=2027-06-20 (fecha del reencuentro)
   &w=521234567890 (WhatsApp de quien lo manda)   &lang=en  */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const CFG=window.CO_CONFIG||{};
const Q=new URLSearchParams(location.search);
const get=(k,max)=>(Q.get(k)||"").trim().slice(0,max);
const isDemo=!Q.has("para");
let M=Q.get("t")==="fel"?"fel":"rec";
const L=Q.get("lang")==="en"?"en":"es";
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

const T={
  es:{
    rec:{kicker:"Un abrazo que cruza fronteras",titulo:"Te recuerdo en la distancia",
      msg:"Aunque nos separen kilómetros y fronteras, te llevo conmigo todos los días.\nCada vez que veo algo bonito pienso: «esto le encantaría».\nLa distancia no cambia lo que siento. Pronto nos daremos ese abrazo que nos debemos.",
      ruletaT:"Ruleta de promesas a distancia",ruletaP:"Gírala y mira lo que te toca de mi parte, aunque estemos lejos.",
      premios:[["Videollamada 📱","Una videollamada larga y sin prisa"],["Carta a mano ✉️","Una carta escrita a mano, por correo"],["Película juntos 🎬","Vemos la misma película al mismo tiempo"],["Misma receta 🍲","Cocinamos la misma receta, cada quien en su casa"],["Tu canción 🎶","Una canción que me recuerda a ti"],["Mi cielo de hoy 🌙","Una foto del cielo de mi ciudad esta noche"],["Paquete sorpresa 📦","Un paquete sorpresa en camino"],["Abrazo guardado 🤗","Un abrazo guardado para cuando nos veamos"]]},
    fel:{kicker:"Celebrando contigo desde lejos",titulo:"Felicitándote en la distancia",
      msg:"Hoy me hubiera encantado estar ahí para abrazarte y celebrar contigo.\nComo no puedo, te mando este pedacito de mí hasta donde estés.\n¡Muchas felicidades! Brindo por ti desde aquí y guardo tu abrazo para cuando nos volvamos a ver.",
      ruletaT:"Ruleta de regalos a distancia",ruletaP:"Gírala y descubre tu regalo. Yo me encargo de cumplirlo.",
      premios:[["Te canto 🎤","Te canto por videollamada, ¡aunque desafine!"],["Pastel 🍰","Un pastel a domicilio de mi parte"],["Brindis 🥂","Un brindis juntos por videollamada"],["Regalo en camino 🎁","Un regalo sorpresa ya va en camino"],["Playlist 🎶","Una playlist hecha solo para ti"],["Carta ✉️","Una carta para que la guardes"],["Fiesta virtual 🎉","Fiesta virtual con toda la familia"],["Abrazo enorme 🤗","Un abrazo enorme guardado para ti"]]},
    para:"Para:",de:"De:",abrir:"TOCA PARA ABRIR",firma:"Con todo mi cariño, {de}",
    abrazoT:"Mándame un abrazo",abrazoP:"Mantén presionado el botón hasta que se llene.",abrazoLbl:"Mantén presionado",
    abrazoOk:"¡Abrazo enviado! 🤗 Llegó hasta {b}.",abrazoOkSin:"¡Abrazo enviado! 🤗 Ya va en camino.",
    cuenta:"días para volver a vernos",cuenta1:"día para volver a vernos 🥹",cuentaHoy:"¡Hoy nos volvemos a ver! 🥹",
    girar:"¡Girar!",resLbl:"¡Te tocó!",resWa:"Contarle por WhatsApp",waMsg:"¡Gané en mi ruleta a distancia: {p}! 💛 Te quiero.",
    pie:"Hecho con ❤️ por Creaciones Orozco™.",pieLink:"Crea uno para alguien que extrañas",
    dmLbl:"Muestra:",dmRec:"Te recuerdo",dmFel:"Felicidades",dmOrder:"Quiero una así →",
    waOrder:"¡Hola! Me interesa “Te recuerdo en la distancia™” de Creaciones Orozco™ 🌎💌",
    demoPara:"Mamá",demoDe:"Karla",demoA:"Chicago",demoB:"Michoacán"},
  en:{
    rec:{kicker:"A hug that crosses borders",titulo:"Missing you from afar",
      msg:"Even with miles and borders between us, I carry you with me every day.\nEvery time I see something beautiful I think: “they’d love this.”\nDistance doesn’t change how I feel. Soon we’ll share that hug we owe each other.",
      ruletaT:"Long-distance promise wheel",ruletaP:"Spin it and see what you get from me, even from far away.",
      premios:[["Video call 📱","A long, unhurried video call"],["Handwritten ✉️","A handwritten letter in the mail"],["Movie together 🎬","We watch the same movie at the same time"],["Same recipe 🍲","We cook the same recipe, each at home"],["Your song 🎶","A song that reminds me of you"],["My sky tonight 🌙","A photo of my city’s sky tonight"],["Surprise box 📦","A surprise package on its way"],["Saved hug 🤗","A hug saved for when we meet"]]},
    fel:{kicker:"Celebrating you from afar",titulo:"Celebrating you from afar",
      msg:"Today I would have loved to be there to hug you and celebrate with you.\nSince I can’t, I’m sending this little piece of me wherever you are.\nCongratulations! I’m raising a toast to you from here and saving your hug for when we meet again.",
      ruletaT:"Long-distance gift wheel",ruletaP:"Spin it to find your gift. I’ll make it happen.",
      premios:[["I’ll sing 🎤","I’ll sing to you on video, off-key and all!"],["Cake 🍰","A cake delivered from me"],["A toast 🥂","A toast together on video call"],["Gift on its way 🎁","A surprise gift is already on its way"],["Playlist 🎶","A playlist made just for you"],["A letter ✉️","A letter for you to keep"],["Virtual party 🎉","A virtual party with the whole family"],["Big hug 🤗","A huge hug saved for you"]]},
    para:"To:",de:"From:",abrir:"TAP TO OPEN",firma:"With all my love, {de}",
    abrazoT:"Send me a hug",abrazoP:"Press and hold the button until it fills up.",abrazoLbl:"Press and hold",
    abrazoOk:"Hug sent! 🤗 It reached {b}.",abrazoOkSin:"Hug sent! 🤗 It’s on its way.",
    cuenta:"days until we see each other",cuenta1:"day until we see each other 🥹",cuentaHoy:"We see each other today! 🥹",
    girar:"Spin!",resLbl:"You got:",resWa:"Tell them on WhatsApp",waMsg:"I won on my long-distance wheel: {p}! 💛 Love you.",
    pie:"Made with ❤️ by Creaciones Orozco™.",pieLink:"Make one for someone you miss",
    dmLbl:"Sample:",dmRec:"Missing you",dmFel:"Celebrate",dmOrder:"I want one →",
    waOrder:"Hi! I’m interested in “Missing you from afar™” from Creaciones Orozco™ 🌎💌",
    demoPara:"Mom",demoDe:"Karla",demoA:"Chicago",demoB:"Michoacán"}
}[L];
document.documentElement.lang=L;

const para=isDemo?T.demoPara:get("para",40), de=isDemo?T.demoDe:get("de",40);
const ciudadA=isDemo?T.demoA:get("a",30), ciudadB=isDemo?T.demoB:get("b",30);
const propio=isDemo?"":get("m",600), waDe=get("w",20).replace(/\D/g,"");
const fmt=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k]??"");

/* ---------- Textos ---------- */
function render(){
  const m=T[M];
  document.title=m.titulo+" 💌";
  $("#kicker").textContent=m.kicker;$("#titulo").textContent=m.titulo;{const tm=document.createElement("sup");tm.className="tm";tm.textContent="™";$("#titulo").appendChild(tm)}
  $("#mensaje").textContent=propio||m.msg;
  $("#firma").textContent=de?fmt(T.firma,{de}):"";
  $("#lblPara").textContent=T.para;$("#nPara").textContent=para||"—";
  $("#lblDe").textContent=T.de;$("#nDe").textContent=de||"—";
  $(".de-para").hidden=!para&&!de;
  $("#ciudadA").textContent=ciudadA;$("#ciudadB").textContent=ciudadB;
  $("#sobrePara").textContent=para?T.para+" "+para:"💌";$("#sobreTap").textContent=T.abrir;
  $("#abrazoT").textContent=T.abrazoT;$("#abrazoP").textContent=T.abrazoP;$("#abrazoLbl").textContent=T.abrazoLbl;
  $("#ruletaT").textContent=m.ruletaT;$("#ruletaP").textContent=m.ruletaP;
  $("#spinBtn").textContent=T.girar;$("#resLbl").textContent=T.resLbl;$("#resWaLbl").textContent=T.resWa;
  $("#pieTxt").textContent=T.pie;$("#pieLink").textContent=T.pieLink;
  $("#wheel").setAttribute("aria-label",m.ruletaT);
  $("#result").hidden=true;drawWheel();
}

/* ---------- Muestra (sin parámetros) ---------- */
if(isDemo){
  $("#demoBar").hidden=false;$("#dmLbl").textContent=T.dmLbl;
  const [b1,b2]=document.querySelectorAll("#dmBtns button");b1.textContent=T.dmRec;b2.textContent=T.dmFel;
  const num=(CFG.whatsapp||"").replace(/\D/g,"");
  $("#dmOrder").textContent=T.dmOrder;$("#dmOrder").href=`https://wa.me/${num}?text=${encodeURIComponent(T.waOrder)}`;
  $("#dmBtns").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;M=b.dataset.m;
    document.querySelectorAll("#dmBtns button").forEach(x=>x.setAttribute("aria-pressed",x===b));render()});
  document.querySelectorAll("#dmBtns button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.m===M));
}

/* ---------- Sobre ---------- */
const sobre=$("#sobre");
$("#sobreBtn").addEventListener("click",()=>{
  sobre.classList.add("abriendo");
  setTimeout(()=>{sobre.classList.add("abierto");corazones(24);$("#main").focus?.()},reduced?0:650);
});

/* ---------- Cuenta regresiva ---------- */
const v=get("v",10);
if(/^\d{4}-\d{2}-\d{2}$/.test(v)){
  const t=new Date();t.setHours(0,0,0,0);const d=new Date(v+"T00:00");
  const n=Math.round((d-t)/864e5);
  if(n>=0){$("#cuenta").hidden=false;
    if(n===0){$("#cuentaNum").textContent="🎉";$("#cuentaTxt").textContent=T.cuentaHoy}
    else{$("#cuentaNum").textContent=n;$("#cuentaTxt").textContent=n===1?T.cuenta1:T.cuenta}}
}

/* ---------- Abrazo (mantener presionado) ---------- */
const ab=$("#abrazoBtn");let hold=null,t0=0,done=false;
function startHug(e){
  if(done)return;if(e&&e.cancelable)e.preventDefault();
  if(hold)return;ab.classList.add("on");t0=performance.now();
  const dur=1600;
  (function step(now){
    const p=Math.min(1,(now-t0)/dur);ab.style.setProperty("--p",p);
    if(p>=1){finishHug();return}
    if(navigator.vibrate&&Math.round(p*10)%3===0)try{navigator.vibrate(5)}catch(_){}
    hold=requestAnimationFrame(step);
  })(t0);
}
function stopHug(){if(done)return;cancelAnimationFrame(hold);hold=null;ab.classList.remove("on");ab.style.setProperty("--p",0)}
function finishHug(){
  done=true;cancelAnimationFrame(hold);hold=null;ab.classList.remove("on");ab.classList.add("hecho");
  $("#abrazoLbl").textContent="💛";
  const ok=$("#abrazoOk");ok.textContent=ciudadB?fmt(T.abrazoOk,{b:ciudadB}):T.abrazoOkSin;ok.hidden=false;
  if(navigator.vibrate)try{navigator.vibrate([60,40,120])}catch(_){}
  corazones(40);
}
ab.addEventListener("pointerdown",startHug);
["pointerup","pointercancel","pointerleave"].forEach(ev=>ab.addEventListener(ev,stopHug));
ab.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault();startHug()}});
ab.addEventListener("keyup",e=>{if(e.key===" "||e.key==="Enter")stopHug()});
ab.addEventListener("contextmenu",e=>e.preventDefault());

/* ---------- Ruleta ---------- */
const COLORS=[["#5A1838","#FFF4F7"],["#E4C47E","#3F0F27"],["#2A3A7A","#FFF4F7"],["#F6D6DF","#5A1838"],["#8A2D55","#FFF4F7"],["#FFF7E6","#3F0F27"]];
let rot=0,spinning=false,actx=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function drawWheel(){
  const list=T[M].premios,n=list.length,s=360/n,R=140,cx=150,cy=150;
  const pt=(a,r)=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];
  let g="";
  list.forEach((p,i)=>{
    const a0=i*s,a1=(i+1)*s,[x0,y0]=pt(a0,R),[x1,y1]=pt(a1,R),[bg,fg]=COLORS[i%COLORS.length],mid=a0+s/2;
    g+=`<path d="M${cx} ${cy}L${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z" fill="${bg}" stroke="#FFF4F7" stroke-width="2"/>`;
    g+=`<text transform="rotate(${mid} ${cx} ${cy}) translate(${cx} ${cy-R+16}) rotate(90)" fill="${fg}" text-anchor="start" dominant-baseline="middle">${esc(p[0])}</text>`;
  });
  const dots=Array.from({length:24},(_,i)=>{const[x,y]=pt(i*15,R+5);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${i%2?"#E4C47E":"#FFF4F7"}"/>`}).join("");
  $("#wheel").innerHTML=`<circle cx="150" cy="150" r="149" fill="#141B3D"/><g class="rot" style="transform:rotate(${rot}deg)">${g}</g>${dots}`;
}
function tick(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime;o.type="triangle";o.frequency.value=1300;g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.04);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.05)}catch(_){}}
function spin(){
  if(spinning)return;
  const list=T[M].premios,n=list.length,s=360/n,win=Math.floor(Math.random()*n);
  const target=360-(win*s+s/2+(Math.random()-.5)*s*.7),from=rot;
  rot=rot-(rot%360)+360*(reduced?1:6)+((target%360)+360)%360;
  spinning=true;$("#spinBtn").disabled=true;$("#result").hidden=true;
  const g=$("#wheel .rot"),to=rot,dur=5000,t0=performance.now();let last=-1;
  const done=()=>{spinning=false;$("#spinBtn").disabled=false;g.style.transform=`rotate(${rot}deg)`;
    const p=list[win][1];$("#prize").textContent=p;
    const msg=fmt(T.waMsg,{p});$("#resWa").href=`https://wa.me/${waDe}?text=${encodeURIComponent(msg)}`;
    $("#result").hidden=false;corazones(30)};
  if(reduced){done();return}
  tick();
  (function frame(now){
    const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,4),a=from+(to-from)*e;
    g.style.transform=`rotate(${a}deg)`;
    const seg=Math.floor((((360-(a%360))%360)+360)%360/s);if(seg!==last){if(last!==-1)tick();last=seg}
    if(p<1)requestAnimationFrame(frame);else done();
  })(t0);
}
$("#spinBtn").addEventListener("click",spin);

/* ---------- Corazones ---------- */
function corazones(n){
  if(reduced)return;const box=$("#corazones"),em=["❤️","💛","💖","🤍","✨","💌"];
  for(let i=0;i<n;i++){const c=document.createElement("i");c.textContent=em[i%em.length];
    c.style.left=Math.random()*100+"vw";c.style.fontSize=(16+Math.random()*22)+"px";
    c.style.setProperty("--dx",(Math.random()*160-80)+"px");c.style.setProperty("--r",(Math.random()*90-45)+"deg");
    c.style.animationDuration=(3+Math.random()*2.5)+"s";c.style.animationDelay=(Math.random()*.6)+"s";box.appendChild(c)}
  setTimeout(()=>{for(let i=0;i<n&&box.firstChild;i++)box.removeChild(box.firstChild)},6500);
}

render();
})();
