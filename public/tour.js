// First-visit tour: a short, skippable dialog that explains the tabs. Shown once (localStorage "pato-tour"),
// re-opened any time from the "? How to use" button in the header.
(()=>{
const KEY = "pato-tour";
const STEPS = [
  {h:"Welcome to the pathology atlas",
   p:`All 40 slides from the module 6 pathology course, built to get you through the OSCE. This 1-minute tour shows where everything is. You can skip it and open it again any time from the <b>?</b> button at the top.`,
   demo:`<div class="tabs tdemo"><span aria-selected="true">Atlas</span><span>OSCE test</span><span>Look-alikes</span><span>Markers &amp; genetics</span><span>My progress</span></div>`},
  {h:"Atlas: one card per slide",
   p:`Each card shows the original course images (overview, low and high power) next to what to look for, read left to right: specimen, organ, low power, high power. Tap an image to enlarge it. Mark each slide <b>Know it</b> or <b>Review</b> as you go.`,
   demo:`<span class="btn ok" aria-pressed="true">Know it</span> <span class="btn again">Review</span>`},
  {h:"Zoom in and hear the lecturer",
   p:`<b>Zoom at full resolution</b> opens the whole slide, just like the virtual microscope. <b>▶ Lecturer walkthrough</b> plays the part of the lecture where he goes through that slide.`,
   demo:`<span class="btn zoom">Zoom at full resolution</span> <span class="btn">▶ Lecturer walkthrough</span>`},
  {h:"His words on the exam",
   p:`Under <b>His words on the exam</b> you get the lecturer's own sentences about what he expects at the OSCE. The ▶ link after each quote plays the exact moment he says it.`,
   demo:`<span class="tdq">“You need to remember 6 and 11 for the low-risk and 16 and 18 for the high risk.” <span class="tsl">▶ Micro1 10:11</span></span>`},
  {h:"Flag the hard ones and filter",
   p:`Press <b>⚑ Difficult</b> on any slide you struggle with. The organ chips, <b>⚑ Difficult only</b> and the search box narrow the list, and the same filter carries over to the OSCE test and Look-alikes.`,
   demo:`<span class="chip">All</span> <span class="chip">Cervix</span> <span class="chip" aria-pressed="true">⚑ Difficult only</span>`},
  {h:"Test yourself",
   p:`<b>OSCE test</b> shows an unlabelled slide: describe it out loud, reveal the answer, and score yourself. Slides you mark Review come back more often. <b>Look-alikes</b> drills slides that are easy to mix up, and <b>Markers &amp; genetics</b> quizzes IHC, molecular and serum markers.`,
   demo:`<div class="tabs tdemo"><span>Atlas</span><span aria-selected="true">OSCE test</span><span aria-selected="true">Look-alikes</span><span aria-selected="true">Markers &amp; genetics</span><span>My progress</span></div>`},
  {h:"Track your progress",
   p:`<b>My progress</b> shows what you know, what to review and your flagged slides. Everything is saved only in this browser, with no account and nothing sent anywhere. Good luck!`,
   demo:`<span class="progress">12 of 40 known · 5 to review</span>`}
];
const css = `
#tour{border:0; padding:0; border-radius:14px; width:min(460px, calc(100vw - 24px)); max-height:calc(100dvh - 24px); background:var(--surface); color:var(--ink); box-shadow:0 20px 60px rgba(0,0,0,.35); overflow:auto}
#tour::backdrop{background:rgba(10,12,14,.55)}
#tour .tin{padding:22px 22px 16px; display:grid; gap:12px}
#tour .tstep{font-size:12px; color:var(--muted); font-weight:600; letter-spacing:.04em; text-transform:uppercase}
#tour h2{font-size:21px}
#tour p{margin:0}
#tour .tdemo-wrap{background:var(--sunk); border:1px solid var(--line); border-radius:10px; padding:12px; display:flex; flex-wrap:wrap; gap:6px; align-items:center; pointer-events:none; overflow:hidden}
#tour .tabs.tdemo{flex-wrap:wrap}
#tour .tabs.tdemo span{padding:4px 9px; font-size:13px; border-radius:6px; color:var(--muted); font-weight:500}
#tour .tabs.tdemo span[aria-selected="true"]{background:var(--strong); color:var(--on-strong)}
#tour .tdq{font-style:italic; font-size:14px}
#tour .tdq .tsl{font-style:normal; color:var(--link); margin-left:6px}
#tour .tnav{display:flex; align-items:center; gap:8px; margin-top:4px}
#tour .tdots{display:flex; gap:6px; flex:1}
#tour .tdots button{width:8px; height:8px; padding:0; border:0; border-radius:50%; background:var(--line)}
#tour .tdots button[aria-current="step"]{background:var(--strong)}
#tour .tb{border:1px solid var(--line); background:var(--surface); color:var(--ink); border-radius:8px; padding:7px 14px; font-weight:500}
#tour .tb.pri{background:var(--strong); border-color:var(--strong); color:var(--on-strong)}
#tour .tskip{border:0; background:none; color:var(--muted); padding:7px 4px; font-size:14px}
.helpbtn{border:1px solid var(--line); background:var(--surface); color:var(--ink); border-radius:999px; padding:5px 12px; font-size:13px; font-weight:500; white-space:nowrap}
.helpbtn b{display:inline-grid; place-items:center; width:18px; height:18px; margin-right:6px; border-radius:50%; background:var(--strong); color:var(--on-strong); font-size:12px}
@media (max-width:700px){
  #tour .tin{padding:18px 16px 14px}
  #tour h2{font-size:19px}
  #tour .tdots button{width:10px; height:10px}
  #tour .tb{padding:10px 16px}
  #tour .tskip{padding:10px 4px}
  header.top .row{flex-wrap:nowrap}
  .helpbtn{padding:0; width:40px; height:40px; flex-shrink:0; display:grid; place-items:center}
  .helpbtn b{margin:0; width:24px; height:24px; font-size:14px}
  .helpbtn .hl{position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0)}
}`;
let i = 0, dlg;
function seen(){ try{ localStorage.setItem(KEY, "1"); }catch(e){} }
function draw(){
  const s = STEPS[i], last = i===STEPS.length-1;
  dlg.innerHTML = `<div class="tin">
    <div class="tstep">${i+1} of ${STEPS.length}</div>
    <h2 id="tourh">${s.h}</h2>
    <p>${s.p}</p>
    <div class="tdemo-wrap" aria-hidden="true">${s.demo}</div>
    <div class="tnav">
      <div class="tdots">${STEPS.map((_,k)=>`<button data-tgo="${k}" aria-label="Step ${k+1}"${k===i?' aria-current="step"':""}></button>`).join("")}</div>
      ${last?"":`<button class="tskip" data-tact="close">Skip</button>`}
      ${i?`<button class="tb" data-tact="back">Back</button>`:""}
      <button class="tb pri" data-tact="${last?"close":"next"}">${last?"Start studying":"Next"}</button>
    </div></div>`;
}
function open(){
  if(!dlg){
    dlg = document.createElement("dialog"); dlg.id = "tour"; dlg.setAttribute("aria-labelledby","tourh");
    document.body.appendChild(dlg);
    dlg.addEventListener("click", e=>{
      if(e.target===dlg){ dlg.close(); return; } // click on the backdrop
      const g = e.target.closest("[data-tgo]"); if(g){ i=+g.dataset.tgo; draw(); return; }
      const a = e.target.closest("[data-tact]"); if(!a) return;
      if(a.dataset.tact==="next"){ i++; draw(); dlg.querySelector(".tb.pri").focus({focusVisible:false}); } else if(a.dataset.tact==="back"){ i--; draw(); dlg.querySelector(".tb.pri").focus({focusVisible:false}); } else dlg.close();
    });
    // Keep the page's own shortcuts (quiz keys, Escape for the lightbox) from firing behind the dialog.
    dlg.addEventListener("keydown", e=>{ e.stopPropagation();
      if(e.key==="ArrowRight" && i<STEPS.length-1){ i++; draw(); } else if(e.key==="ArrowLeft" && i>0){ i--; draw(); } });
    dlg.addEventListener("close", seen);
  }
  i = 0; draw();
  if(dlg.showModal) dlg.showModal(); else dlg.setAttribute("open","");
  dlg.querySelector(".tb.pri").focus();
}
function init(){
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const row = document.querySelector("header.top .row");
  if(row){ const b = document.createElement("button"); b.className="helpbtn"; b.id="helpbtn"; b.type="button";
    b.innerHTML = `<b aria-hidden="true">?</b><span class="hl">How to use</span>`; b.onclick = open; row.appendChild(b); }
  let done = null; try{ done = localStorage.getItem(KEY); }catch(e){ done = "1"; }
  if(!done && !/[?&]notour\b/.test(location.search)) open();
}
window.patoTour = open;
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
