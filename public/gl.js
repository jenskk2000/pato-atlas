// Exam-eve note from JK: a small card in the bottom corner, shown until the end of 15 Dec 2026 (Oslo time).
// Not modal, sits below the guided tour (z-index 1000) so the tour covers it for first-time visitors.
// Closing it is remembered in localStorage "pato-gl". ?gl in the URL always shows it (for testing).
(()=>{
const KEY = "pato-gl", END = Date.UTC(2026, 11, 15, 23, 0); // 16 Dec 00:00 in Oslo
function init(){
  const force = /[?&]gl\b/.test(location.search);
  let done = null; try{ done = localStorage.getItem(KEY); }catch(e){}
  if(!force && (done || Date.now() >= END)) return;
  const st = document.createElement("style");
  st.textContent = `
#glx{position:fixed; right:16px; bottom:16px; z-index:900; max-width:320px; background:var(--surface); color:var(--ink);
  border:1px solid var(--line); border-left:4px solid var(--link); border-radius:12px; padding:14px 40px 14px 16px;
  box-shadow:0 8px 28px rgba(0,0,0,.18); font-size:15px; line-height:1.45; animation:glin .35s ease-out}
#glx p{margin:0}
#glx .sig{margin-top:6px; color:var(--muted); font-size:14px}
#glx button{position:absolute; top:6px; right:6px; width:32px; height:32px; border:0; border-radius:8px; background:none;
  color:var(--muted); font-size:20px; line-height:1; cursor:pointer}
#glx button:hover{background:var(--sunk); color:var(--ink)}
@keyframes glin{from{opacity:0; transform:translateY(12px)}to{opacity:1; transform:none}}
@media (max-width:600px){ #glx{left:12px; right:12px; bottom:calc(12px + env(safe-area-inset-bottom)); max-width:none} }
@media (prefers-reduced-motion:reduce){ #glx{animation:none} }`;
  document.head.appendChild(st);
  const box = document.createElement("div");
  box.id = "glx"; box.setAttribute("role", "status");
  box.innerHTML = `<p>🍀 Good luck on the final sprint! May Ben Davidson bless you tomorrow.</p><p class="sig">Love, JK</p>
<button type="button" aria-label="Close">×</button>`;
  box.querySelector("button").addEventListener("click", ()=>{ box.remove(); try{ localStorage.setItem(KEY, "1"); }catch(e){} });
  document.body.appendChild(box);
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
