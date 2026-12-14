"use strict";
const $ = s => document.querySelector(s);
const put = (s,v) => $(s).textContent=v;
const slug = v => v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const sections=PORTFOLIO_DATA.sections;
const all=sections.flatMap((s,i)=>s.projects.map(p=>({...p,group:i+1,key:slug(s.slug+"-"+p.title)})));
const byName=name=>all.find(p=>p.title===name);
const ordered=[...PROJECT_PRIORITY.map(byName),...all.filter(p=>!PROJECT_PRIORITY.includes(p.title))].filter(p=>!HIDDEN_PROJECTS.includes(p.title));
const reel=HOME_REEL_PROJECTS.filter(title=>clips[title]&&!HIDDEN_PROJECTS.includes(title)).map(title=>{
 const p=byName(title);
 p.clip="clips/"+clips[title]+".mp4";
 p.hdClip="clips/"+clips[title]+"-hq.mp4";
 return p;
});
const externalArrow='<svg class="out-arrow" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M4 3h9v9"/></svg>';
$("#featured").insertAdjacentHTML("beforeend",externalArrow);
const mobile=matchMedia("(max-width:700px)"), reduced=matchMedia("(prefers-reduced-motion:reduce)");
const detail=$("#detail"), viewer=$("#viewer"), stage=$("#stage");
let en=false, group=0, expanded=false, slide=0, paused=reduced.matches, visible=true;
const header=$("header"), strip=$(".strip");
header.addEventListener("click",event=>{
 const link=event.target.closest("a");
 if(!detail.open||!link||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 returnPoint=null;
 navigate(link.hash,true);
 $(link.hash).scrollIntoView({behavior:"instant"});
 link.focus({preventScroll:true});
});
let returnPoint;
let active, piece, opener, video, timer;
try{en=localStorage.getItem("ic2-language")==="en"}catch{}
const t=(es,english)=>en?english:es;
const names=()=>t(["Todos","Edición + IA","Imagen y video IA","Producciones"],["All","Editing + AI","AI image & video","Productions"]);
const gallery=p=>p.kind==="gallery";
const quantity=p=>p.pieces.length+" "+(gallery(p)?t("imágenes","images"):t("videos","videos"))+(p.videos?.length?" · "+p.videos.length+" videos":"");
const list=()=>ordered.filter(p=>!group||p.group===group);
const url=p=>"#project/"+p.key;
function translate(){
 document.documentElement.lang=t("es","en");
 put("#skip",t("Saltar a proyectos","Skip to projects"));
 $("header>a").ariaLabel=t("Ivan Churba · Inicio","Ivan Churba · Home");
 $("nav").ariaLabel=t("Filtrar proyectos","Filter projects");
 document.querySelectorAll(".segment button").forEach(b=>{
  b.setAttribute("aria-pressed",b.lang===document.documentElement.lang);
  b.onclick=()=>{en=b.lang==="en";try{localStorage.setItem("ic2-language",b.lang)}catch{}translate()};
 });
 put("#projects",t("Proyectos","Projects"));
 put("footer h2",put("#contactLink",t("Contacto","Contact")));
 put("#lead",t("Edición, generación audiovisual, producción, postproducción y sonido para piezas de marca, campañas y contenidos digitales.","Editing, audiovisual generation, production, post-production, and sound for brand pieces, campaigns, and digital content."));
 put("#cta span",t("Ver proyectos","View projects"));
 put("#up",t("Volver arriba ↑","Back to top ↑"));
 resetCopy();
 for(const s of ["#prev","#left"])$(s).ariaLabel=t("Anterior","Previous");
 for(const s of ["#next","#right"])$(s).ariaLabel=t("Siguiente","Next");

 $("nav").innerHTML=names().map((label,i)=>'<button data-group="'+i+'">'+label+'</button>').join("");

 grid(); labels();
 if(detail.open){
  const project=active;
  const selected=detail.querySelector("[data-film]") && detail.querySelector("iframe")?.src;
  renderProject(project);
  if(selected){
   const index=project.videos.findIndex(v=>selected.includes(v.youtubeId));
   detail.querySelector('[data-film="'+index+'"]')?.click();
  }
  if(!gallery(project))route();
 }
}
function resetCopy(){put("#copy",t("Copiar mail","Copy email"))}
$("#copy").onclick=async()=>{
 try{await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);put("#copy",t("Copiado ✓","Copied ✓"))}
 catch{prompt(t("Copiar mail","Copy email"),PORTFOLIO_DATA.profile.email)}
 clearTimeout(timer);timer=setTimeout(resetCopy,2200);
};
function updateFilterControls(){
 document.querySelectorAll("nav button").forEach((b,i)=>b.setAttribute("aria-pressed",i===group));
 put("#filterToggle span",names()[group]);
 $("#filterToggle").ariaLabel=t("Filtrar proyectos","Filter projects")+" · "+names()[group];
}
function grid(){
 const items=list(), limit=group && mobile.matches?2:4, shown=expanded?items:items.slice(0,limit);
 put("#heading","/ "+$("#projects").textContent+" ("+items.length+")");
 updateFilterControls();
 $("#grid").innerHTML=shown.map(p=>`<a class="card" href="${url(p)}"><img loading="lazy" src="${p.main.preview}" alt="">
 ${p.brandLogo?`<img loading="lazy" class="logo" src="${p.brandLogo}" alt="">`:""}
 <div><strong>${p.title}</strong>${names()[p.group]}${p.pieces.length>1?" · "+quantity(p):""}</div></a>`).join("");
 put("#count",shown.length+t(" de "," of ")+items.length+(mobile.matches?"":t(" proyectos"," projects")));
 $("#expand").hidden=items.length<=limit;
 $("#expand").setAttribute("aria-expanded",expanded);
 put("#expand",expanded?t("Ver menos ↑","Show less ↑"):t("Ver todos ↓","View all ↓"));
}
let filterScrollFrame;
function filter(i){
 const work=$("#work");
 cancelAnimationFrame(filterScrollFrame);
 if(group!==Number(i)){group=Number(i);expanded=false}
 updateFilterControls();
 function finish(){
  grid();
  measureHeader();
 }
 if(reduced.matches){
  finish();work.scrollIntoView({block:"start",behavior:"instant"});return;
 }
 // Leave the posters in place during the trip back to the top.
 work.scrollIntoView({block:"start",behavior:"smooth"});
 let lastY=scrollY, lastMove=performance.now();
 function track(now){
  if(scrollY!==lastY){lastY=scrollY;lastMove=now}
  const gap=work.getBoundingClientRect().top-header.getBoundingClientRect().bottom;
  if(Math.abs(gap)<1||now-lastMove>180){finish();return}
  filterScrollFrame=requestAnimationFrame(track);
 }
 filterScrollFrame=requestAnimationFrame(track);
}
const toggle=$("#filterToggle"), dock=$(".filterDock");
function showFilters(open){
 toggle.setAttribute("aria-expanded",String(open));
 dock.classList.toggle("open",open);
}
toggle.onclick=()=>showFilters(!dock.classList.contains("open"));
$("nav").onclick=e=>{
 const button=e.target.closest("[data-group]");
 if(!button)return;
 showFilters(false);
 if(mobile.matches)toggle.focus({preventScroll:true});
 filter(button.dataset.group);
};
document.addEventListener("pointerdown",e=>{if(!dock.contains(e.target))showFilters(false)});
dock.addEventListener("focusout",e=>{if(!dock.contains(e.relatedTarget))showFilters(false)});
dock.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&dock.classList.contains("open")){
  showFilters(false);toggle.focus({preventScroll:true});
 }
});
function layoutHero(){
 const reelBar=$(".reel");
 if(mobile.matches)$("#media").after(reelBar);
 else $(".heroText").append(reelBar);
}
layoutHero();
mobile.onchange=()=>{layoutHero();showFilters(false);grid()};
let touchedCard=null;
document.documentElement.classList.toggle("touch-input",matchMedia("(pointer:coarse)").matches);

function highlightTouch(card){
 if(card===touchedCard)return;
 touchedCard?.classList.remove("touch-preview");
 card?.classList.add("touch-preview");
 touchedCard=card;
}
const gridElement=$("#grid");
function followTouch(event){
 const point=event.touches.length===1&&event.touches[0];
 highlightTouch(point?document.elementFromPoint(point.clientX,point.clientY)?.closest(".card"):null);
}
for(const name of ["touchstart","touchmove"])gridElement.addEventListener(name,followTouch,{passive:true});
for(const name of ["touchend","touchcancel"])gridElement.addEventListener(name,()=>highlightTouch(null),{passive:true});
document.addEventListener("pointerdown",e=>{
 document.documentElement.classList.toggle("touch-input",e.pointerType==="touch");
},{capture:true,passive:true});
document.addEventListener("keydown",()=>document.documentElement.classList.remove("touch-input"),true);

$("#expand").onclick=e=>{
 expanded=!expanded;grid();
 if(!expanded)$("#work").scrollIntoView();
 else if(e.detail===0)$("#grid").children[mobile.matches?2:4].focus({preventScroll:true});
};
function labels(){
 const p=reel[slide];
 $("#featured").href=url(p);
 put("#featured span",p.title+" / "+(gallery(p)?t("Ver galería","View gallery"):t("Ver video","Watch video")));
 put("#position",(slide+1)+" / "+reel.length);
 $("#pause").hidden=!video;
 put("#pause",paused?t("Reproducir","Play"):t("Pausar","Pause"));
}
function playback(){
 const v=video;
 if(v){
  if((mobile.matches?reduced.matches:paused)||detail.open||document.hidden||!visible)v.pause();
  else v.play().catch(e=>{if(video===v&&e.name==="NotAllowedError"){paused=true;labels()}});
 }
 labels();
}
function showSlide(delta){
 slide=(slide+delta+reel.length)%reel.length;
 const p=reel[slide], poster=new Image();
 poster.src=p.main.preview;poster.alt="";
 if(video){video.pause();video.removeAttribute("src");video.load()}
 video=null;$("#media").replaceChildren(poster);
 if(p.clip){
  const v=video=document.createElement("video");
  v.loop=v.muted=v.defaultMuted=v.playsInline=true;
  v.onloadedmetadata=()=>v.classList.toggle("portrait",v.videoHeight>v.videoWidth);

  v.preload="none";v.poster=poster.src;
  const fullHD=!mobile.matches && !navigator.connection?.saveData;
  v.src=fullHD?p.hdClip:p.clip;
  v.onerror=()=>{
   if(v!==video)return;
   if(v.getAttribute("src")===p.hdClip){v.src=p.clip;playback();return}
   v.remove();video=null;labels();
  };
  $("#media").append(v);
 }
 playback();
}
$("#pause").onclick=()=>{paused=!paused;playback()};
$("#prev").onclick=()=>showSlide(-1);
$("#next").onclick=()=>showSlide(1);
const heroMedia=$("#media");
let swipeStart=null;
heroMedia.addEventListener("touchstart",event=>{
 const finger=event.touches[0];
 swipeStart=mobile.matches&&event.touches.length===1?{x:finger.clientX,y:finger.clientY}:null;
},{passive:true});
heroMedia.addEventListener("touchcancel",()=>{swipeStart=null},{passive:true});
heroMedia.addEventListener("touchend",event=>{
 if(!swipeStart)return;
 const finger=event.changedTouches[0];
 const dx=finger.clientX-swipeStart.x, dy=finger.clientY-swipeStart.y;
 swipeStart=null;
 if(Math.abs(dx)>=44&&Math.abs(dx)>1.5*Math.abs(dy))showSlide(dx<0?1:-1);
},{passive:true});
document.onvisibilitychange=playback;
reduced.onchange=()=>{paused=reduced.matches;playback()};
new IntersectionObserver(([e])=>{visible=e.isIntersecting;playback()}).observe($("#media"));

Object.assign(PIECE_TRANSLATIONS.en,{"Moda joven dupla - Fondo gris":"Youth fashion (Couples) - Gray background","Dupla moda joven - Fondo gris":"Youth fashion (Couples) - Gray background","Dupla moda joven - Fondo amarillo":"Youth fashion (Couples) - Yellow background","Obelisco":"Obelisk","Hogar Gamer":"Gamer home"});

function pieceName(x){return t(x.title,PIECE_TRANSLATIONS.en[x.title]||x.title.replace(/^Foto /,"Photo "))}
function renderProject(p){
 active=p;
 const info=PROJECT_DETAILS[p.title], role=p.role??info?.role??"Contenido audiovisual, edición y postproducción";
 const brief=info?.brief||p.description;
 const photos=gallery(p);
 const thumbs=`<div class="thumbs ${p.title==="Storyboard Prosegur"?"wide":""}">${p.pieces.map((x,i)=>`<button data-index="${i}"><img loading="lazy" src="${photos?x.full:x.preview}" alt="${photos?pieceName(x):""}">${photos?"":pieceName(x)}</button>`).join("")}</div>`;
 const films=p.videos?.length?`<section class="campaign-films"><div class="film-screen"></div><div class="film-picker"></div></section>`:"";
 const about=`<section class="about"><h3>${t("Sobre el proyecto","About the project")}</h3>${role?`<p class="role">${t(role,ROLE_TRANSLATIONS.en[role]||role)}</p>`:""}<p>${t(brief,PROJECT_TRANSLATIONS.en[p.title]||brief)}</p></section>`;
 detail.innerHTML=`<div class="row"><button id="back">← ${$("#projects").textContent}</button><button id="advance">${t("Siguiente proyecto","Next project")} →</button></div>
 <div class="row"><h2 id="title">${p.title}</h2><span class="quantity">${p.pieces.length>1?quantity(p):""}</span></div>
 ${photos?(films?`<div class="campaign-layout">${films}<div class="campaign-gallery">${thumbs}${about}</div></div>`:thumbs+about):`<div class="player"><div class="primary"><div id="screen"></div><div class="row"><span id="pieceName"></span><a id="external" target="_blank" rel="noopener">${t("Ver en YouTube","Watch on YouTube")} ${externalArrow}</a></div>${about}</div>${p.pieces.length>1?thumbs:""}</div>`}
`;
 if(films){
  const selectFilm=(index)=>{
   const v=p.videos[index];
   detail.querySelector(".film-screen").innerHTML=`<iframe title="${p.title} · ${v.title}" src="https://www.youtube-nocookie.com/embed/${v.youtubeId}?playsinline=1&rel=0" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><a target="_blank" rel="noopener" href="https://youtu.be/${v.youtubeId}">${t("Ver en YouTube","Watch on YouTube")} ${externalArrow}</a>`;
   const picker=detail.querySelector(".film-picker");
   picker.innerHTML=p.videos.map((film,i)=>i===index?"":`<button data-film="${i}"><img src="${film.poster}" alt="">${film.title}</button>`).join("");
   picker.querySelectorAll("button").forEach(b=>b.onclick=()=>selectFilm(Number(b.dataset.film)));
  };
  selectFilm(0);
 }
 $("#back").onclick=back;
 $("#advance").onclick=()=>{
  const items=list().includes(p)?list():ordered;
  navigate(url(items[(items.indexOf(p)+1)%items.length]),true);
 };
 detail.querySelectorAll("[data-index]").forEach((b,i)=>b.onclick=()=>navigate(url(p)+"/"+(i+1),!photos));
 detail.prepend(header);
 if(!detail.open)detail.showModal();
 $("#back").focus();detail.scrollTop=0;playback();
}
function playPiece(i){
 const x=active.pieces[i];
 $("#screen").innerHTML = `<iframe title="${active.title} — ${pieceName(x)}" referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/${x.youtubeId}?autoplay=1&playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
 put("#pieceName",String(i+1).padStart(2,"0")+" / "+pieceName(x));
 $("#external").href=x.youtubeUrl;

 detail.querySelectorAll("[data-index]").forEach((b,n)=>b.setAttribute("aria-current",n===i));
 const rail=detail.querySelector(".thumbs");
 if(rail&&rail.scrollHeight>rail.clientHeight){
  const selected=rail.children[i];
  rail.scrollTop=selected.offsetTop-(rail.clientHeight-selected.offsetHeight)/2;
 }
 detail.scrollTop=0;
}
function zoom(on){
 stage.classList.toggle("big",on);
 stage.scrollTo(on?stage.clientWidth/2:0,on?stage.clientHeight/2:0);
 put("#zoom",on?"Zoom −":"Zoom +");
}
function showPhoto(i){
 const film=detail.querySelector(".film-screen iframe");
 if(film)film.src=film.src;
 piece=i;const x=active.pieces[i];
 put("#caption",active.title+"  "+(i+1)+" / "+active.pieces.length);
 put("#closeView",t("Cerrar ×","Close ×"));put("#tiles",t("Miniaturas","Thumbnails"));
 $("#photo").src=x.full;$("#photo").alt=pieceName(x);
 if(!viewer.open)viewer.showModal();
 zoom(false);fullLabel();
}
function step(d){
 const n=active.pieces.length;
 navigate(url(active)+"/"+((piece+d+n)%n+1),true);
}
$("#left").onclick=()=>step(-1);$("#right").onclick=()=>step(1);
$("#tiles").onclick=$("#closeView").onclick=back;
$("#zoom").onclick=$("#photo").onclick=()=>zoom(!stage.classList.contains("big"));
function fullLabel(){put("#full",document.fullscreenElement?t("Reducir","Exit"):t("Expandir","Expand"))}
document.onfullscreenchange=fullLabel;
$("#full").onclick=async()=>{
 if(!document.fullscreenEnabled)return window.open($("#photo").src,"_blank","noopener");
 try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{window.open($("#photo").src,"_blank","noopener")}
};
viewer.onkeydown=e=>{
 if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();step(e.key==="ArrowLeft"?-1:1)}
 if(["+","=","-"].includes(e.key))zoom(e.key!=="-");
};
let touch;
stage.ontouchstart=e=>touch=e.touches.length===1?e.touches[0]:null;
stage.ontouchend=e=>{
 if(!touch||stage.classList.contains("big"))return;
 const end=e.changedTouches[0],dx=end.clientX-touch.clientX;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(end.clientY-touch.clientY))step(dx<0?1:-1);
};
function navigate(hash,replace=false){
 history[replace?"replaceState":"pushState"](replace?history.state:{internal:true},"",hash);
 route();
}
function back(){
 if(history.state?.internal)history.back();
 else if(viewer.open)navigate(url(active),true);
 else{navigate("#work",true);$("#work").scrollIntoView()}
}
detail.oncancel=viewer.oncancel=e=>{e.preventDefault();back()};
document.addEventListener("click",e=>{
 const link=e.target.closest('a[href^="#project/"]');
 if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();opener=link;returnPoint={hash:location.hash,y:scrollY};navigate(link.hash);
});
function route(){
 let hash=location.hash.slice(1);
 try{hash=decodeURIComponent(hash)}catch{}
 const [id,num]=hash.replace(/^(project|proyecto)[/=]/,"").split("/");
 const p=all.find(p=>[p.key,slug(p.title),slug(p.mainId)].includes(slug(id)));
 const i=Number(num)-1, valid=p&&Number.isInteger(i)&&!!p.pieces[i];
 if(viewer.open&&(!valid||active!==p)){
  if(document.fullscreenElement)document.exitFullscreen();
  viewer.close();
  if(active===p)detail.querySelector('[data-index="'+piece+'"]').focus();
 }
 if(!p){
  if(detail.open){
   detail.close();$("#skip").after(header);detail.replaceChildren();active=null;playback();
   if(location.hash==="#top"){
    $("header>a").focus({preventScroll:true});
    window.scrollTo({top:0,behavior:"instant"});
    return;
   }
   const target=opener?.isConnected?opener:([...document.querySelectorAll(".card")].find(a=>a.hash===opener?.hash)||$("#projects"));
   target.focus({preventScroll:true});
   if(returnPoint?.hash===location.hash)scrollTo({top:returnPoint.y,behavior:"instant"});
  }
  return;
 }
 if(active!==p)renderProject(p);
 if(!gallery(p))playPiece(valid?i:Math.max(0,p.pieces.findIndex(x=>x.id===p.mainId)));
 else if(valid)showPhoto(i);
}
window.onhashchange=route;
const query=new URLSearchParams(location.search);
group=Math.max(0,sections.findIndex(s=>s.slug===query.get("section"))+1);
if(query.has("project")&&!location.hash)history.replaceState(null,"","#project/"+encodeURIComponent(query.get("project")));
translate();route();showSlide(0);


function syncHeader(){
 const end=strip.getBoundingClientRect().top+scrollY-header.getBoundingClientRect().bottom;
 const media=$("#media").getBoundingClientRect();
 const start=scrollY+media.top+media.height/2;
 const fraction=Math.min(1,Math.max(0,(scrollY-start)/Math.max(1,end-start)));
 const progress=reduced.matches?Number(scrollY>=end-1):fraction*fraction*(3-2*fraction);
 header.style.setProperty("--progress",progress.toFixed(4));
}
function measureHeader(){
 document.documentElement.style.setProperty("--strip-height",strip.getBoundingClientRect().height+"px");
 $("footer").style.minHeight="calc(100dvh - "+Math.floor($("#work").getBoundingClientRect().height+header.getBoundingClientRect().height)+"px)";

 document.documentElement.style.setProperty("--header-height",header.getBoundingClientRect().height+"px");
 syncHeader();
}
measureHeader();
const headerObserver=new ResizeObserver(measureHeader);
headerObserver.observe(header);
headerObserver.observe(strip);

headerObserver.observe($("#hero"));
window.addEventListener("scroll",syncHeader,{passive:true});
window.addEventListener("pageshow",syncHeader);
headerObserver.observe($("#work"));
reduced.addEventListener("change",syncHeader);
