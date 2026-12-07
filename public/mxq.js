// Markers quiz (inside "Markers & genetics") and the progress log used by "My progress".
// Questions are generated from MXG (mx.js). Four kinds:
//  A  slide -> which marker / genetic finding / serum marker belongs to it
//  B  marker -> which slide it belongs to
//  C  slide + marker -> which result (p53 aberrant/wild-type, p16 block, Ki-67 high, PTEN lost, EMA negative ...)
//  D  description -> which marker (name hidden)
// Spaced repetition: a question last answered wrong comes up far more often, unseen ones next, known ones rarely.
// Everything is kept in this browser (localStorage "pato-v2-prog").
(()=>{
// ---------- progress log ----------
const PK = "pato-v2-prog";
const blank = () => ({osce:{}, self:{}, mx:{}, last:null, days:[]});
let P = blank();
try{ const r = JSON.parse(localStorage.getItem(PK)); if(r && typeof r==="object") P = Object.assign(blank(), r); }catch(e){}
const save = () => { try{ localStorage.setItem(PK, JSON.stringify(P)); }catch(e){} };
const today = () => new Date().toLocaleDateString("sv");
const day = () => { const d = today(); if(P.days[P.days.length-1] !== d){ P.days.push(d); if(P.days.length > 200) P.days.shift(); } };
window.progLog = {
  osce(id, score, n){ if(!n) return; const o = P.osce[id] || {n:0, best:0, last:0}; const pct = Math.round(100*score/n);
    o.n++; o.best = Math.max(o.best, pct); o.last = pct; o.t = Date.now(); P.osce[id] = o; day(); save(); },
  self(id, v){ const o = P.self[id] || {ok:0, again:0}; o[v] = (o[v]||0)+1; o.t = Date.now(); P.self[id] = o; day(); save(); },
  mx(key, ok){ const o = P.mx[key] || {r:0, w:0}; ok ? o.r++ : o.w++; o.last = ok?1:0; o.t = Date.now(); P.mx[key] = o; day(); save(); },
  seen(card){ if(P.last && P.last.card===card) return; P.last = {card, t:Date.now()}; day(); save(); },
  get: () => P,
  reset(){ P = blank(); save(); }
};

// ---------- question bank ----------
const slug = k => k.toLowerCase().replace(/[^a-z0-9]+/g,"-");
const shuffle = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
const nm = id => { const s = window.S.find(x=>x.id===id); return s ? (typeof s.name==="object" ? s.name.en : s.name) : id; };
const GRP = {lineage:"What cell", pathway:"What drives it", blood:"Blood & urine"};
const RES = { // result options for kind C, by result code
  abr:["Aberrant (mutation pattern)","Wild-type (patchy, normal)"], vt:["Aberrant (mutation pattern)","Wild-type (patchy, normal)"],
  blok:["Block-positive","Patchy or negative"], "høj":["High","Low"], lav:["High","Low"],
  tab:["Lost (abnormal)","Retained (normal)"], "+":["Positive","Negative"], "-":["Positive","Negative"] };
const RIGHT = {abr:0, vt:1, blok:0, "høj":0, lav:1, tab:0, "+":0, "-":1};
const STOP = new Set(["serum","and","markers","marker","antibody","serology","metabolites","mutation","neural"]);

let M = [], BYS = {}, BANK = [];
function build(){
  if(BANK.length) return;
  for(const g of window.MXG) for(const sg of g.sub) for(const m of sg.m){ const x = {...m, g:g.id, sub:sg.t, s:slug(m.k)}; M.push(x);
    for(const u of m.u) (BYS[u[0]] ||= []).push({m:x, c:u[1], n:u[2]||""}); }
  const kindOf = (g,c) => g==="lineage" ? (c==="+"?"A":null) : g==="pathway" ? (c==="mut"?"A":null) : "A";
  for(const m of M){
    for(const u of m.u){ const [sid, c] = u;
      if(kindOf(m.g, c)==="A") BANK.push({key:`A|${sid}|${m.k}`, kind:"A", g:m.g, m, sid});
      const both = m.g==="lineage" && m.u.some(v=>v[1]==="-");      // +/− only where a negative actually occurs
      if(RES[c] && (m.g==="pathway" ? c!=="+" : both)) BANK.push({key:`C|${sid}|${m.k}`, kind:"C", g:m.g, m, sid, c});
    }
    if(m.u.some(u=>kindOf(m.g,u[1])==="A")) BANK.push({key:`B|${m.k}`, kind:"B", g:m.g, m});
    if(m.hvad && m.hvad.replace(/<[^>]+>/g,"").length > 40) BANK.push({key:`D|${m.k}`, kind:"D", g:m.g, m});
  }
}
const toks = k => k.split(/,\s*|\s+and\s+|\/|\s+/).map(x=>x.replace(/[()]/g,"")).filter(x=>x.length>1 && !STOP.has(x.toLowerCase()));
const clash = (a,b) => { const ta = toks(a.k).map(x=>x.toLowerCase()); return toks(b.k).some(x=>{ x = x.toLowerCase(); return ta.some(y=>y.includes(x)||x.includes(y)); }); };
const onSlide = sid => new Set((BYS[sid]||[]).map(x=>x.m.k));

// turn a bank item into a concrete question {q, opts:[{t,ok}], m, sid}
function make(it){
  const m = it.m;
  if(it.kind==="A"){
    const here = onSlide(it.sid), mine = (BYS[it.sid]||[]).map(x=>x.m);
    const pool = M.filter(o => o.g===m.g && !here.has(o.k) && !mine.some(x=>clash(x,o)) && !clash(m,o));
    const sib = shuffle(pool.filter(o=>o.sub===m.sub)), rest = shuffle(pool.filter(o=>o.sub!==m.sub));
    const dis = [...sib, ...rest].slice(0,3);
    const q = m.g==="lineage" ? `Which stain is <b>positive</b> in <b>${nm(it.sid)}</b>?`
            : m.g==="pathway" ? `Which genetic finding fits <b>${nm(it.sid)}</b>?`
            : `Which serum or urine marker is followed in <b>${nm(it.sid)}</b>?`;
    return {q, opts: shuffle([{t:m.k, ok:true}, ...dis.map(o=>({t:o.k, ok:false}))]), m, sid:it.sid};
  }
  if(it.kind==="B"){
    const good0 = goodU(m), goodF = F ? good0.filter(u=>F.has(u[0])) : good0, good = goodF.length ? goodF : good0;
    const pick = good[Math.floor(Math.random()*good.length)][0], used = new Set(m.u.map(u=>u[0]));
    const sibS = shuffle([...new Set(M.filter(o=>o.sub===m.sub && o.k!==m.k && !clash(m,o)).flatMap(o=>o.u.map(u=>u[0])))].filter(s=>!used.has(s)));
    const org = window.S.find(s=>s.id===pick).org;
    const sameOrg = shuffle(window.S.filter(s=>s.org===org && !used.has(s.id)).map(s=>s.id));
    const any = shuffle(window.S.map(s=>s.id).filter(s=>!used.has(s)));
    const dis = [...new Set([...sibS, ...sameOrg, ...any])].slice(0,3);
    const q = m.g==="lineage" ? `Which of these slides is <b>${m.k}</b>-positive?`
            : m.g==="pathway" ? `In which slide is <b>${m.k}</b> the typical genetic finding?`
            : `In which slide is <b>${m.k}</b> used?`;
    return {q, opts: shuffle([{t:nm(pick), ok:true, s:pick}, ...dis.map(s=>({t:nm(s), ok:false, s}))]), m, sid:pick};
  }
  if(it.kind==="C"){
    const o = RES[it.c];
    return {q:`<b>${m.k}</b> in <b>${nm(it.sid)}</b>: what is the result?`, opts:o.map((t,i)=>({t, ok:i===RIGHT[it.c]})), m, sid:it.sid, fixed:true};
  }
  // D
  let h = m.hvad.replace(/<[^>]+>/g,"");
  for(const t of toks(m.k).sort((a,b)=>b.length-a.length)) h = h.replace(new RegExp("(?<![A-Za-z0-9])"+t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![A-Za-z0-9])","gi"), "▢▢▢");
  const pool = M.filter(o => o.k!==m.k && !clash(m,o));
  const dis = [...shuffle(pool.filter(o=>o.sub===m.sub)), ...shuffle(pool.filter(o=>o.g===m.g && o.sub!==m.sub)), ...shuffle(pool)];
  const uniq = [...new Map(dis.map(o=>[o.k,o])).values()].slice(0,3);
  return {q:`Which marker is this? <span class="mxdesc">“${h}”</span>`, opts: shuffle([{t:m.k, ok:true}, ...uniq.map(o=>({t:o.k, ok:false}))]), m};
}

// ---------- round state ----------
const MK = "pato-mxmode";
let mode = "overview"; try{ mode = JSON.parse(localStorage.getItem(MK)) || "overview"; }catch(e){}
let filt = "all", R = null; // round: {items, qs, i, pick, score, miss}
// Slides allowed by the top-bar filter (organ chips, priority 1, search); null = all slides.
let F = null;
const goodU = m => m.u.filter(u => m.g==="lineage" ? u[1]==="+" : m.g==="pathway" ? u[1]==="mut" : true);
const fKey = () => { const f = window.filtered ? window.filtered() : window.S; return f.length < window.S.length ? f.map(s=>s.id).join(",") : ""; };
const inF = it => !F || (it.sid ? F.has(it.sid) : (it.kind==="B" ? goodU(it.m) : it.m.u).some(u=>F.has(u[0])));
const N = 10;
function weight(it){ const s = P.mx[it.key]; let w = !s ? 2 : s.last===0 ? 6 : (s.r/(s.r+s.w) < .7 ? 2.5 : .6);
  if(s && Date.now()-s.t < 8*60e3) w *= .25; return w; }
function newRound(){
  build(); const key = fKey(); F = key ? new Set(key.split(",")) : null;
  const pool = BANK.filter(it => (filt==="all" || it.g===filt) && inF(it));
  const items = []; const bag = pool.map(it=>({it, w:weight(it)}));
  while(items.length < Math.min(N, bag.length)){
    const tot = bag.reduce((a,b)=>a+b.w,0); let r = Math.random()*tot, j = 0;
    for(; j<bag.length-1; j++){ r -= bag[j].w; if(r<=0) break; }
    const it = bag.splice(j,1)[0].it;
    if(items.some(x=>x.m.k===it.m.k && x.kind===it.kind && bag.length > N)) continue; // vary the round
    items.push(it); }
  R = {items, qs: items.map(make), i:0, pick:null, score:0, miss:[], key};
}
const main = () => document.getElementById("main");
const U = () => window.MXU;

window.mxBar = () => `<div class="mxtop"><div class="qmode" role="tablist">${[["overview","Overview"],["quiz","Quiz"]].map(([k,l])=>`<button data-mxm="${k}" aria-pressed="${mode===k}">${l}</button>`).join("")}</div></div>`;
window.mxq = {
  get mode(){ return mode; },
  set mode(v){ mode = v; try{ localStorage.setItem(MK, JSON.stringify(v)); }catch(e){} },
  count(){ build(); return BANK.length; },
  bank(){ build(); return BANK; }
};

function explain(Q){
  const m = Q.m, u = U();
  const chips = m.u.map(x=>`<a class="mkc ${u.PCLS[x[1]]}" data-s="${x[0]}">${nm(x[0])}${u.PTXT[x[1]]?` <small>${u.PTXT[x[1]]}</small>`:""}</a>`).join("");
  return `<div class="mxexp"><p><b>${m.k}</b> · ${m.hvad}</p><div class="mslides">${chips}</div>
    <p class="note"><a data-mk="${m.s}">Open ${m.k} in the overview</a></p></div>`;
}
window.renderMxQuiz = () => {
  if(!R || R.key!==fKey()) newRound();
  const el = main(), n = R.qs.length;
  const filters = `<div class="mxfilt">${[["all","All"],...Object.entries(GRP)].map(([k,l])=>`<button class="chip" data-mxf="${k}" aria-pressed="${filt===k}">${l}</button>`).join("")}</div>`;
  if(!n){ el.innerHTML = `<div class="mx">${mxBar()}${filters}<p class="empty">No questions${F ? " for the slides chosen in the filter" : ""}.</p></div>`; wire(); return; }
  if(R.i >= n){ // summary
    const weak = weakMarkers(6);
    el.innerHTML = `<div class="mx">${mxBar()}${filters}<section class="mxq mxsum">
      <h2>${R.score} of ${n} correct</h2>
      <div class="mqbar"><i style="width:${Math.round(100*R.score/n)}%"></i></div>
      ${R.miss.length ? `<h4>Missed this round</h4><ul class="mxmiss">${R.miss.map(x=>`<li>${x.q.replace(/<span class="mxdesc">.*<\/span>/,"(description)")} <span class="note">→ ${x.a}</span> <a data-mk="${x.s}">${x.k}</a></li>`).join("")}</ul>` : `<p>All correct. Missed questions come back more often; known ones rarely.</p>`}
      ${weak.length ? `<h4>Your weakest markers so far</h4><div class="mslides">${weak.map(w=>`<a class="mkc p-abn" data-mk="${slug(w.k)}">${w.k} <small>${w.r}/${w.r+w.w}</small></a>`).join("")}</div>` : ""}
      <div class="actions"><button class="btn primary" id="mxnew">New round<span class="kbd" style="color:inherit">↵</span></button></div>
    </section></div>`;
    wire(); return;
  }
  const Q = R.qs[R.i], done = R.pick!==null, ok = done && Q.opts[R.pick].ok;
  const opts = Q.opts.map((o,j)=>{ let c = ""; if(done){ c = o.ok ? "right" : j===R.pick ? "wrong" : "dim"; }
    return `<button class="opt ${c}" data-mxo="${j}" ${done?"disabled":""}><span class="kbd">${j+1}</span> ${o.t}</button>`; }).join("");
  el.innerHTML = `<div class="mx">${mxBar()}${filters}<section class="mxq">
    <div class="mqhead"><span class="note">${GRP[R.items[R.i].g]} · question ${R.i+1} of ${n}</span><span class="note">${R.score} correct</span></div>
    <div class="mqbar"><i style="width:${Math.round(100*(R.i+(done?1:0))/n)}%"></i></div>
    <div class="mxqq"><p class="mqq">${Q.q}</p><div class="opts">${opts}</div></div>
    ${done ? `<p class="fb ${ok?"ok":"no"}"><b>${ok?"Correct.":"Wrong."}</b>${ok?"":` Correct answer: ${Q.opts.find(o=>o.ok).t}.`}</p>${explain(Q)}
      <div class="actions"><button class="btn primary" id="mxgo">${R.i===n-1?"See the result":"Next question"}<span class="kbd" style="color:inherit">↵</span></button></div>` : ""}
    <p class="stats">Keys: 1–${Q.opts.length} answer · Enter next. Questions are built from the marker overview; wrong answers come back more often.</p>
  </section></div>`;
  wire();
};
function answer(j){ if(!R || R.i>=R.qs.length || R.pick!==null) return; const Q = R.qs[R.i]; if(j<0 || j>=Q.opts.length) return;
  R.pick = j; const ok = Q.opts[j].ok; if(ok) R.score++; else R.miss.push({q:Q.q, a:Q.opts.find(o=>o.ok).t, k:Q.m.k, s:Q.m.s});
  progLog.mx(R.items[R.i].key, ok); renderMxQuiz(); }
function advance(){ if(!R) return; if(R.i>=R.qs.length){ newRound(); renderMxQuiz(); window.scrollTo(0,0); return; } if(R.pick===null) return; R.i++; R.pick=null; renderMxQuiz(); }
function wire(){
  const el = main();
  el.querySelectorAll("[data-mxm]").forEach(b=>b.onclick=()=>{ window.mxq.mode = b.dataset.mxm; renderMarkers(); });
  el.querySelectorAll("[data-mxf]").forEach(b=>b.onclick=()=>{ filt = b.dataset.mxf; newRound(); renderMxQuiz(); });
  el.querySelectorAll("[data-mxo]").forEach(b=>b.onclick=()=>answer(+b.dataset.mxo));
  const g = document.getElementById("mxgo"); if(g) g.onclick = advance;
  const nw = document.getElementById("mxnew"); if(nw) nw.onclick = advance;
}
window.mxWire = wire;
document.addEventListener("keydown", e=>{
  if(typeof view==="undefined" || view!=="markers" || mode!=="quiz" || !R) return;
  if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  if(/^[1-4]$/.test(e.key)) answer(+e.key-1);
  else if(e.key==="Enter"){ e.preventDefault(); advance(); }
});

// ---------- helpers for the dashboard ----------
function weakMarkers(n){
  const agg = {};
  for(const [k,v] of Object.entries(P.mx)){ const mk = k.split("|").pop(); const a = agg[mk] ||= {k:mk, r:0, w:0}; a.r += v.r; a.w += v.w; }
  return Object.values(agg).filter(a=>a.w>0).sort((a,b)=>(a.r/(a.r+a.w))-(b.r/(b.r+b.w)) || b.w-a.w).slice(0,n);
}
window.mxWeak = weakMarkers;
})();
