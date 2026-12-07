// "My progress": a small personal dashboard built from what this browser has logged
// (Know it / Review, OSCE stations, markers quiz, confusions, last card read in the atlas).
(()=>{
const nm = s => typeof s.name==="object" ? s.name.en : s.name;
const fmtAgo = t => { if(!t) return ""; const m = Math.round((Date.now()-t)/60000);
  return m < 2 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m/60)} h ago` : `${Math.round(m/1440)} d ago`; };
let confirmReset = false;

window.renderProgress = () => {
  const P = progLog.get(), main = document.getElementById("main"), Sx = window.S;
  const st = id => status[id];
  const known = Sx.filter(s=>st(s.id)==="ok").length, review = Sx.filter(s=>st(s.id)==="again").length;
  const osIds = Object.keys(P.osce).filter(id=>byId[id]);
  const osAvg = osIds.length ? Math.round(osIds.reduce((a,id)=>a+P.osce[id].best,0)/osIds.length) : 0;
  const mxv = Object.values(P.mx), mxR = mxv.reduce((a,v)=>a+v.r,0), mxW = mxv.reduce((a,v)=>a+v.w,0);
  const mxTot = window.mxq ? mxq.count() : 0, mxKnown = mxv.filter(v=>v.last===1).length;
  const week = new Date(Date.now()-6*864e5).toLocaleDateString("sv"), daysWeek = P.days.filter(d=>d>=week).length;
  const selfN = Object.keys(P.self).filter(id=>byId[id]).length;
  const F = typeof flags==="object" && flags || {}, flagged = Sx.filter(s=>F[s.id]).sort((a,b)=>F[b.id]-F[a.id]);
  const empty = !known && !review && !osIds.length && !mxv.length && !selfN && !flagged.length;

  const tile = (big, small, lab, pct) => `<div class="tile"><span class="lab">${lab}</span><b>${big}</b><span class="sm">${small}</span>${pct!=null?`<span class="tbar"><i style="width:${pct}%"></i></span>`:""}</div>`;
  const tiles = `<div class="tiles">
    ${tile(`${known}<small>/${Sx.length}</small>`, `marked Know it or passed as OSCE station (≥80%) · ${review} to review`, "Slides you know", Math.round(100*known/Sx.length))}
    ${tile(`${osIds.length}<small>/${Sx.length}</small>`, osIds.length?`best score on average ${osAvg}%`:"no stations yet", "OSCE stations done", Math.round(100*osIds.length/Sx.length))}
    ${tile(mxR+mxW ? `${Math.round(100*mxR/(mxR+mxW))}<small>%</small>` : "–", mxR+mxW ? `${mxR+mxW} answers · ${mxKnown}/${mxTot} questions right last time` : "not started", "Markers quiz", mxTot?Math.round(100*mxKnown/mxTot):0)}
    ${tile(P.days.length, `${daysWeek} of the last 7 days`, "Days studied", null)}
  </div>`;

  // continue
  const last = P.last && byId[P.last.card] ? byId[P.last.card] : null;
  const next = Sx.find(s=>st(s.id)==="again") || Sx.find(s=>!P.osce[s.id] && !st(s.id));
  const cont = `<section class="dpanel cont"><div><h3>Pick up where you left off</h3>
      <p class="note">${last ? `Last card read in the atlas: <b>${nm(last)}</b> (${fmtAgo(P.last.t)}).` : "Nothing read yet in this browser."}</p></div>
    <div class="actions">${last?`<a class="btn primary" data-s="${last.id}">Continue in the atlas</a>`:""}
      ${next?`<button class="btn" data-osce="${next.id}">OSCE station: ${nm(next)}</button>`:""}
      <button class="btn" data-gomx>Markers quiz</button></div></section>`;

  // organ grid
  const grid = `<section class="dpanel"><div class="dhead"><h3>All ${Sx.length} slides</h3>
      <span class="dleg"><i class="ok"></i>Passed <i class="again"></i>Review <i></i>Not done · ⚑ difficult · % = best OSCE score</span></div>
    ${Object.entries(ORG).map(([k,v])=>`<div class="orgrow"><span class="on">${v.en||v}</span><div class="pchips">${Sx.filter(s=>s.org===k).map(s=>{
      const o = P.osce[s.id], sf = P.self[s.id]; return `<a class="pchip ${st(s.id)||""}${F[s.id]?" flagged":""}" data-s="${s.id}" title="${nm(s)}${o?` · OSCE best ${o.best}%, ${o.n}×`:""}${sf?` · blind test: Know it ${sf.ok||0}×, Review ${sf.again||0}×`:""}">${nm(s)}${o?`<small>${o.best}%</small>`:""}</a>`; }).join("")}</div></div>`).join("")}
  </section>`;

  // slides the user marked "Difficult" in the atlas
  const flagP = `<section class="dpanel"><div class="dhead"><h3>Marked as difficult</h3>${flagged.length?`<span class="note">${flagged.length} slide${flagged.length>1?"s":""}</span>`:""}</div>
    ${flagged.length ? `<div class="pchips">${flagged.map(s=>`<a class="pchip ${st(s.id)||""}" data-s="${s.id}">${nm(s)}</a>`).join("")}</div>
      <div class="actions"><button class="btn" data-flagview>Show only these in the atlas</button>${flagged.find(s=>!P.osce[s.id]||P.osce[s.id].last<80)?`<button class="btn" data-osce="${(flagged.find(s=>!P.osce[s.id]||P.osce[s.id].last<80)).id}">OSCE station on one</button>`:""}</div>`
      : `<p class="note">None yet. Tap ⚑ Difficult on a slide in the atlas to collect it here.</p>`}</section>`;

  // weak spots
  const weakS = Sx.map(s=>{ const o = P.osce[s.id]; const why = [];
      if(st(s.id)==="again" && !(o && o.last<80)) why.push("to review"); if(o && o.last < 80) why.push(`OSCE last ${o.last}%`);
      return {s, why, sc:(st(s.id)==="again"?1:0) + (o && o.last<80 ? (100-o.last)/50 : 0)}; })
    .filter(x=>x.why.length).sort((a,b)=>b.sc-a.sc).slice(0,8);
  const weakM = window.mxWeak ? mxWeak(8) : [];
  const confRows = Object.entries(typeof conf==="object"&&conf||{}).map(([k,n])=>{ const [a,b]=k.split(">"); return {a,b,n}; })
    .filter(x=>byId[x.a]&&byId[x.b]).sort((x,y)=>y.n-x.n).slice(0,5);
  const weak = `<div class="dcols">
    <section class="dpanel"><h3>Slides to work on</h3>${weakS.length ? `<ul class="dlist">${weakS.map(x=>`<li><a data-s="${x.s.id}">${nm(x.s)}</a><span class="note">${x.why.join(" · ")}</span><button class="btn sm" data-osce="${x.s.id}">Station</button></li>`).join("")}</ul>` : `<p class="note">None yet. Slides you score under 80% on as an OSCE station show up here.</p>`}</section>
    <section class="dpanel"><h3>Markers to work on</h3>${weakM.length ? `<div class="mslides">${weakM.map(w=>`<a class="mkc p-abn" data-mk="${w.k.toLowerCase().replace(/[^a-z0-9]+/g,"-")}">${w.k} <small>${w.r}/${w.r+w.w}</small></a>`).join("")}</div><div class="actions"><button class="btn" data-gomx>Drill them in the quiz</button></div>` : `<p class="note">None yet. Markers you get wrong in the quiz show up here.</p>`}
      ${confRows.length ? `<h3 style="margin-top:14px">Slides you mix up</h3><ul class="dlist">${confRows.map(x=>`<li><span><a data-s="${x.a}">${nm(byId[x.a])}</a> → you said <a data-s="${x.b}">${nm(byId[x.b])}</a></span><span class="note">${x.n}×</span></li>`).join("")}</ul>` : ""}</section>
  </div>`;

  const reset = `<section class="dfoot"><p class="note">Saved only in this browser (not on other devices). Clearing site data clears it too.</p>
    ${confirmReset ? `<span class="rconf">Clear all progress: OSCE scores, markers quiz and mix-ups? <button class="btn again" id="dreset2">Yes, clear it</button><button class="btn" id="dcancel">Cancel</button></span>` : `<button class="btn" id="dreset">Reset progress</button>`}</section>`;

  main.innerHTML = `<div class="dash">${empty?`<p class="lead">Nothing logged yet. Run OSCE stations in the blind test or take the markers quiz, and your progress shows up here.</p>`:""}${tiles}${cont}${flagP}${weak}${grid}${reset}</div>`;
  main.querySelectorAll("[data-osce]").forEach(b=>b.onclick=()=>{ const id=b.dataset.osce;
    org="alle"; p1only=false; q=""; const si=document.getElementById("search"); if(si) si.value="";
    qMode="mcq"; try{ localStorage.setItem("pato-qmode", JSON.stringify("mcq")); }catch(e){}
    mq = buildMCQ(byId[id]); qImg = 0; setView("quiz"); });
  main.querySelectorAll("[data-flagview]").forEach(b=>b.onclick=()=>{ org="alle"; p1only=false; q=""; const si=document.getElementById("search"); if(si) si.value="";
    flagOnly=true; document.getElementById("flagonly")?.setAttribute("aria-pressed","true"); document.getElementById("p1only")?.setAttribute("aria-pressed","false"); setView("atlas"); scrollTo(0,0); });
  main.querySelectorAll("[data-gomx]").forEach(b=>b.onclick=()=>{ if(window.mxq) mxq.mode="quiz"; setView("markers"); });
  const r1=document.getElementById("dreset"); if(r1) r1.onclick=()=>{ confirmReset=true; renderProgress(); };
  const r0=document.getElementById("dcancel"); if(r0) r0.onclick=()=>{ confirmReset=false; renderProgress(); };
  const r2=document.getElementById("dreset2"); if(r2) r2.onclick=()=>{ confirmReset=false; progLog.reset();
    for(const k in status) delete status[k]; saveStatus(); if(typeof conf==="object") for(const k in conf) delete conf[k];
    try{ localStorage.setItem("pato-conf","{}"); }catch(e){} renderProgress(); };
};

// remember the card at the top of the screen while reading the atlas
let tm = 0;
addEventListener("scroll", ()=>{ if(tm) return; tm = setTimeout(()=>{ tm = 0;
  if(typeof view==="undefined" || view!=="atlas") return;
  const cards = document.querySelectorAll("#main article.card"); let id = null;
  for(const c of cards){ const r = c.getBoundingClientRect(); if(r.bottom > 160){ if(r.top < innerHeight*0.6) id = c.id; break; } }
  if(id && window.progLog) progLog.seen(id); }, 900); }, {passive:true});
})();
