// Exam-eve note from JK: a card in the bottom corner with a confetti burst, shown until the end of 15 Dec 2026 (Oslo time).
// Not modal, sits below the guided tour (z-index 1000) so the tour covers it for first-time visitors.
// Closing it is remembered in localStorage "pato-gl2". ?gl in the URL always shows it (for testing).
// Clicking the clover fires the confetti again.
(()=>{
const KEY = "pato-gl2", END = Date.UTC(2026, 11, 15, 23, 0); // 16 Dec 00:00 in Oslo
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const COLORS = ["#2e9e5b","#5cc983","#f2c230","#e8578a","#4a8fe0","#f08a3c"];
function confetti(from){
  if(still) return;
  const r = from.getBoundingClientRect(), ox = r.left + r.width/2, oy = r.top + r.height/2;
  for(let i=0; i<70; i++){
    const s = document.createElement("i");
    s.className = "glc";
    const clover = i % 7 === 0;
    if(clover) s.textContent = "🍀"; else s.style.background = COLORS[i % COLORS.length];
    if(!clover && i % 3 === 0) s.style.borderRadius = "50%";
    s.style.left = ox + "px"; s.style.top = oy + "px";
    document.body.appendChild(s);
    const ang = -Math.PI/2 + (Math.random() - .5) * 2.4, v = 220 + Math.random() * 320;
    const dx = Math.cos(ang) * v, dy = Math.sin(ang) * v, rot = (Math.random() - .5) * 1440;
    const a = s.animate([
      {transform:"translate(-50%,-50%) rotate(0) scale(1)", opacity:1},
      {transform:`translate(calc(-50% + ${dx*.6}px), calc(-50% + ${dy*.6}px)) rotate(${rot*.5}deg) scale(1)`, opacity:1, offset:.45},
      {transform:`translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 420}px)) rotate(${rot}deg) scale(.7)`, opacity:0}
    ], {duration:1600 + Math.random()*900, easing:"cubic-bezier(.2,.7,.4,1)"});
    a.onfinish = () => s.remove();
  }
}
function init(){
  const force = /[?&]gl\b/.test(location.search);
  let done = null; try{ done = localStorage.getItem(KEY); }catch(e){}
  if(!force && (done || Date.now() >= END)) return;
  const st = document.createElement("style");
  st.textContent = `
#glx{position:fixed; right:20px; bottom:20px; z-index:900; width:400px; max-width:calc(100vw - 40px); box-sizing:border-box;
  background:linear-gradient(135deg, color-mix(in srgb, var(--surface) 88%, #5cc983), var(--surface) 60%);
  color:var(--ink); border:1px solid var(--line); border-left:5px solid #2e9e5b; border-radius:16px; padding:20px 48px 20px 20px;
  box-shadow:0 14px 40px rgba(0,0,0,.22); display:grid; grid-template-columns:auto 1fr; gap:16px; align-items:center;
  animation:glin .7s cubic-bezier(.34,1.56,.64,1) both}
#glx .clv{font-size:52px; line-height:1; border:0; background:none; padding:0; cursor:pointer; animation:glwig 2.4s ease-in-out .7s infinite; transform-origin:50% 90%}
#glx .clv:hover{animation-duration:.6s}
#glx p{margin:0; font-size:19px; line-height:1.4; font-weight:600}
#glx .sig{margin-top:8px; color:var(--muted); font-size:16px; font-weight:400; font-style:italic}
#glx .x{position:absolute; top:8px; right:8px; width:36px; height:36px; border:0; border-radius:10px; background:none;
  color:var(--muted); font-size:24px; line-height:1; cursor:pointer}
#glx .x:hover{background:var(--sunk); color:var(--ink)}
#glx.out{animation:glout .35s ease-in forwards}
.glc{position:fixed; z-index:901; width:9px; height:14px; pointer-events:none; font-style:normal; font-size:18px; line-height:1}
@keyframes glin{0%{opacity:0; transform:translateY(60px) scale(.6) rotate(-4deg)} 100%{opacity:1; transform:none}}
@keyframes glout{to{opacity:0; transform:translateY(30px) scale(.9)}}
@keyframes glwig{0%,60%,100%{transform:rotate(0) scale(1)} 70%{transform:rotate(-16deg) scale(1.12)} 80%{transform:rotate(13deg) scale(1.12)} 90%{transform:rotate(-6deg)}}
@media (max-width:600px){ #glx{left:12px; right:12px; width:auto; max-width:none; bottom:calc(12px + env(safe-area-inset-bottom)); padding:16px 44px 16px 16px; gap:12px}
  #glx .clv{font-size:42px} #glx p{font-size:17px} #glx .sig{font-size:15px} }
@media (prefers-reduced-motion:reduce){ #glx, #glx .clv{animation:none} }`;
  document.head.appendChild(st);
  const box = document.createElement("div");
  box.id = "glx"; box.setAttribute("role", "status");
  box.innerHTML = `<button type="button" class="clv" aria-label="More confetti">🍀</button>
<div><p>Good luck on the final sprint! May Ben Davidson bless you tomorrow.</p><p class="sig">Love, JK</p></div>
<button type="button" class="x" aria-label="Close">×</button>`;
  const clv = box.querySelector(".clv");
  clv.addEventListener("click", ()=>confetti(clv));
  box.querySelector(".x").addEventListener("click", ()=>{
    try{ localStorage.setItem(KEY, "1"); }catch(e){}
    if(still) return box.remove();
    box.classList.add("out"); box.addEventListener("animationend", ()=>box.remove(), {once:true});
  });
  document.body.appendChild(box);
  // burst once the card has landed, but not while the guided tour is on screen
  const fire = () => document.getElementById("tourx") ? setTimeout(fire, 800) : confetti(clv);
  setTimeout(fire, 650);
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
