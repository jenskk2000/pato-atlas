// First-visit guided tour: dims the page, puts a box around the real control and points at it with an arrowed
// bubble. Shown once (localStorage "pato-tour"); re-opened any time from the "?" button in the header.
// ?tour in the URL always starts it; ?notour skips the automatic start.
(()=>{
const KEY = "pato-tour";
const card1 = sel => () => document.querySelector("#main .card " + sel);
const STEPS = [
  {h:"Welcome to the pathology atlas",
   p:`All 40 slides from the module 6 pathology course. This quick tour points out where everything is. Skip it any time.`},
  {el:()=>document.getElementById("tab-atlas"), bar:true, h:"Atlas",
   p:`Here every slide has its own card, grouped by organ. This is where you read up.`},
  {el:card1(".gallery"), h:"The slide itself",
   p:`The original course images: overview, low and high power. Tap an image to enlarge it, or switch to the annotated study-notes images.`},
  {el:card1(".actions"), h:"Zoom and hear the lecturer",
   p:`<b>Zoom at full resolution</b> opens the whole slide like the virtual microscope. <b>▶ Lecturer walkthrough</b> plays the part of the lecture about this slide.`},
  {el:card1(".tips"), h:"His words on the exam",
   p:`The lecturer's own sentences about what he expects at the OSCE. Each ▶ plays the exact moment he says it.`},
  {el:card1(".flag"), h:"Flag the hard ones",
   p:`Press <b>⚑ Difficult</b> on slides you struggle with. Mark them <b>Know it</b> or <b>Review</b> at the bottom of the card as you go.`},
  {el:()=>document.getElementById("flagonly"), bar:true, h:"Filter the list",
   p:`Pick an organ, show only your <b>⚑ Difficult</b> slides, or search. The OSCE test and Look-alikes use the same filter.`},
  {el:()=>document.getElementById("testme"), h:"Test yourself on the cards",
   p:`Hides the answers on every card so you can describe each slide out loud first.`},
  {el:()=>document.getElementById("tab-quiz"), bar:true, h:"OSCE test",
   p:`An unlabelled slide, like at the exam. Describe it out loud, reveal, and score yourself. Slides you get wrong come back more often.`},
  {el:()=>document.getElementById("tab-pairs"), bar:true, h:"Look-alikes",
   p:`Slides that are easy to mix up, side by side, with a drill to tell them apart.`},
  {el:()=>document.getElementById("tab-markers"), bar:true, h:"Markers & genetics",
   p:`IHC, molecular, serum and urine markers for every slide, with a quiz.`},
  {el:()=>document.getElementById("tab-progress"), bar:true, h:"My progress",
   p:`What you know, what to review and your flagged slides. Saved only in this browser: no account, nothing sent anywhere.`},
  {el:()=>document.getElementById("helpbtn"), top:true, h:"That's it",
   p:`Open this tour again any time from the <b>?</b> button. Good luck at the OSCE!`}
];
const css = `
#tourx{position:fixed; inset:0; z-index:1000}
#tourx .tblock{position:absolute; inset:0}
#tourx .thole{position:fixed; border-radius:10px; box-shadow:0 0 0 3px #fff, 0 0 0 6px var(--link), 0 0 0 200vmax rgba(10,12,14,.6); pointer-events:none; transition:top .25s ease, left .25s ease, width .25s ease, height .25s ease}
#tourx .thole.none{top:50%!important; left:50%!important; width:0!important; height:0!important; box-shadow:0 0 0 200vmax rgba(10,12,14,.6)}
#tourx .thole:not(.none)::after{content:""; position:absolute; inset:-6px; border-radius:13px; border:3px solid var(--link); animation:tpulse 1.6s ease-out infinite}
@keyframes tpulse{from{opacity:.9; transform:scale(1)} to{opacity:0; transform:scale(1.08)}}
#tourx .tbub{position:fixed; width:min(340px, calc(100vw - 24px)); background:var(--surface); color:var(--ink); border-radius:12px; padding:16px 16px 12px; box-shadow:0 12px 40px rgba(0,0,0,.35); display:grid; gap:8px; transition:top .25s ease, left .25s ease}
#tourx .tbub::before{content:""; position:absolute; left:var(--ax, 50%); width:16px; height:16px; margin-left:-8px; background:var(--surface); transform:rotate(45deg); border-radius:3px}
#tourx .tbub.below::before{top:-7px}
#tourx .tbub.above::before{bottom:-7px}
#tourx .tbub.center::before, #tourx .tbub.free::before{display:none}
#tourx .tstep{font-size:12px; color:var(--muted); font-weight:600; letter-spacing:.04em; text-transform:uppercase}
#tourx h2{font-size:18px}
#tourx p{margin:0; font-size:14.5px}
#tourx .tnav{display:flex; align-items:center; gap:6px; margin-top:4px}
#tourx .tnav .sp{flex:1}
#tourx .tb{border:1px solid var(--line); background:var(--surface); color:var(--ink); border-radius:8px; padding:6px 14px; font-weight:500; font-size:14px}
#tourx .tb.pri{background:var(--strong); border-color:var(--strong); color:var(--on-strong)}
#tourx .tskip{border:0; background:none; color:var(--muted); padding:6px 4px; font-size:14px}
.helpbtn{border:1px solid var(--line); background:var(--surface); color:var(--ink); border-radius:999px; padding:5px 12px; font-size:13px; font-weight:500; white-space:nowrap}
.helpbtn b{display:inline-grid; place-items:center; width:18px; height:18px; margin-right:6px; border-radius:50%; background:var(--strong); color:var(--on-strong); font-size:12px}
@media (max-width:700px){
  #tourx .tb{padding:10px 16px}
  #tourx .tskip{padding:10px 4px}
  header.top .row{flex-wrap:nowrap}
  .helpbtn{padding:0; width:40px; height:40px; flex-shrink:0; display:grid; place-items:center}
  .helpbtn b{margin:0; width:24px; height:24px; font-size:14px}
  .helpbtn .hl{position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0)}
}
@media (prefers-reduced-motion: reduce){ #tourx .thole, #tourx .tbub{transition:none} #tourx .thole::after{animation:none} }`;
let i = 0, root, hole, bub, steps = [], target = null, lastFocus = null;
const seen = () => { try{ localStorage.setItem(KEY, "1"); }catch(e){} };
const vis = el => el && el.getClientRects().length > 0;

function place(){
  if(!root) return;
  const vw = innerWidth, vh = innerHeight, m = 12, pad = 6;
  bub.className = "tbub";
  if(!target){ hole.className = "thole none";
    bub.classList.add("center"); bub.style.left = Math.max(m,(vw-bub.offsetWidth)/2)+"px"; bub.style.top = Math.max(m,(vh-bub.offsetHeight)/2)+"px"; return; }
  const r = target.getBoundingClientRect();
  const t = Math.max(r.top-pad, 4), b = Math.min(r.bottom+pad, vh-4);
  hole.className = "thole"; Object.assign(hole.style, {left:(r.left-pad)+"px", top:t+"px", width:(r.width+pad*2)+"px", height:Math.max(0,b-t)+"px"});
  const bw = bub.offsetWidth, bh = bub.offsetHeight, gap = 14;
  const cx = r.left + r.width/2, left = Math.min(Math.max(m, cx - bw/2), vw - bw - m);
  let top, cls;
  if(vh - b >= bh + gap + m){ top = b + gap; cls = "below"; }
  else if(t >= bh + gap + m){ top = t - gap - bh; cls = "above"; }
  else { top = vh - bh - m; cls = "free"; } // target fills the screen: bubble sits at the bottom, over it
  bub.classList.add(cls); bub.style.left = left+"px"; bub.style.top = top+"px";
  bub.style.setProperty("--ax", Math.min(Math.max(18, cx-left), bw-18)+"px");
}
function go(n){
  i = n; const s = steps[i], last = i===steps.length-1;
  target = s.el ? s.el() : null;
  if(target){
    if(s.bar || s.top) window.scrollTo({top:0, behavior:"instant"});
    if(s.bar){ document.getElementById("bar")?.classList.remove("hid"); document.getElementById("barpull")?.classList.remove("on"); }
    if(!s.top && !s.bar){ const r = target.getBoundingClientRect();
      if(r.top < 70 || r.bottom > innerHeight - 40) target.scrollIntoView({block: r.height > innerHeight*0.55 ? "start" : "center", behavior:"instant"}); }
    const tb = target.closest(".tabs"); if(tb && tb.scrollWidth > tb.clientWidth) tb.scrollLeft = target.offsetLeft - 40;
  }
  bub.innerHTML = `<div class="tstep">${i+1} of ${steps.length}</div>
    <h2 id="tourh">${s.h}</h2><p>${s.p}</p>
    <div class="tnav">${last?"":`<button class="tskip" data-tact="close">Skip tour</button>`}<span class="sp"></span>
      ${i?`<button class="tb" data-tact="back">Back</button>`:""}
      <button class="tb pri" data-tact="${last?"close":"next"}">${last?"Done":"Next"}</button></div>`;
  place(); requestAnimationFrame(place); setTimeout(place, 300); setTimeout(place, 700); // images and the sticky bar can still move things
  bub.querySelector(".tb.pri").focus({focusVisible:false});
}
function close(){
  if(!root) return; root.remove(); root = null; seen();
  removeEventListener("resize", place); removeEventListener("scroll", place, true); removeEventListener("keydown", onKey, true);
  if(lastFocus && lastFocus.focus) lastFocus.focus({focusVisible:false});
}
function onKey(e){ // capture: the page's own shortcuts (quiz keys, Escape) must not fire behind the tour
  if(e.key==="Escape") close();
  else if(e.key==="ArrowRight" && i<steps.length-1) go(i+1);
  else if(e.key==="ArrowLeft" && i>0) go(i-1);
  else if(e.key==="Tab"){ const f=[...bub.querySelectorAll("button")]; const k=f.indexOf(document.activeElement);
    e.preventDefault(); f[(k+(e.shiftKey?-1:1)+f.length)%f.length].focus(); }
  else if(e.key!=="Enter" && e.key!==" ") e.preventDefault();
  e.stopPropagation();
}
function open(){
  if(root) return;
  lastFocus = document.activeElement;
  const at = document.getElementById("tab-atlas");
  if(at && at.getAttribute("aria-selected")!=="true") at.click(); // the card steps need the atlas view
  steps = STEPS.filter(s=>!s.el || vis(s.el()));
  root = document.createElement("div"); root.id = "tourx";
  root.innerHTML = `<div class="tblock"></div><div class="thole"></div><div class="tbub" role="dialog" aria-modal="true" aria-labelledby="tourh"></div>`;
  document.body.appendChild(root);
  hole = root.querySelector(".thole"); bub = root.querySelector(".tbub");
  bub.addEventListener("click", e=>{ const a = e.target.closest("[data-tact]"); if(!a) return;
    if(a.dataset.tact==="next") go(i+1); else if(a.dataset.tact==="back") go(i-1); else close(); });
  addEventListener("resize", place); addEventListener("scroll", place, true); addEventListener("keydown", onKey, true);
  go(0);
}
function init(){
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const row = document.querySelector("header.top .row");
  if(row){ const b = document.createElement("button"); b.className="helpbtn"; b.id="helpbtn"; b.type="button";
    b.title = "How to use this site"; b.innerHTML = `<b aria-hidden="true">?</b><span class="hl">How to use</span>`; b.onclick = open; row.appendChild(b); }
  let done = null; try{ done = localStorage.getItem(KEY); }catch(e){ done = "1"; }
  const qs = location.search; // ?tour always starts it (handy link); ?notour never does
  if(/[?&]tour\b/.test(qs) || (!done && !/[?&]notour\b/.test(qs))) setTimeout(open, 400); // after the first render
}
window.patoTour = open;
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
