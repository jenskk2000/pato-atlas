// Main script for index.html (was inline; moved out so the Content-Security-Policy can forbid inline scripts).
const T = {
 da:{title:"Patologi-atlas til OSCE, modul 6",
  intro:"Alle 40 snit fra UiO's patologikursus for modul 6. Hvert snit vises med de originale billeder fra kursets virtuelle mikroskop (oversigt, lav og høj forstørrelse) og med annoterede billeder fra kompendiet. Til hvert snit står det, du skal se efter: præparattype, hvordan du genkender organet, fund ved lav og høj forstørrelse, de tre kernefund du skal sige højt og den nærmeste differentialdiagnose.",
  atlas:"Atlas", quiz:"OSCE-test", pairs:"Forvekslingspar", all:"Alle", p1:"Kun prioritet 1", search:"Søg snit …",
  prog:(o,a,n)=>`${o} af ${n} kan · ${a} øv igen`,
  tplTitle:"Sådan beskriver du et snit (sig det højt i denne rækkefølge)",
  tpl:["<b>Præparat:</b> biopsi, konisering, udskrab eller resektat?","<b>Organ:</b> hvilke normale strukturer ser jeg?","<b>Lav forstørrelse:</b> arkitektur, afgrænsning, cyster, papiller.","<b>Høj forstørrelse:</b> atypi, K/C-ratio, mitoser, nekrose, særlige fund.","<b>Invasion og rand:</b> basalmembran, stroma, fri rand?","<b>Diagnose:</b> nærmeste differentialdiagnose og én klinisk pointe."],
  toc:"Indhold", orig:"Kursets snit", annot:"Annoteret (kompendium)", ov:"Oversigt", mid:"Lav forst.", hi:"Høj forst.",
  origCap:{ov:"Originalt snit, oversigt",mid:"Originalt snit, lav forstørrelse",hi:"Originalt snit, høj forstørrelse"},
  p1t:"Prioritet 1", p2t:"Prioritet 2", mainT:"Kursets hovedsnit", trainT:"Træningscase",
  mkT:"Markører (underviserens liste 2026)", mkL:{i:"IHC",m:"Molekylært",s:"Serum",u:"Urin",n:"Bemærk"}, lecT:"Underviserens fokus", lecSay:"Svar", lecRoute:"Sådan går han snittet igennem", lecExam:"Det skal du kunne", lecSkip:"Spild ikke tid på", lecTrap:"Fælde:", lecSoon:"Underviserens fokus tilføjes, når Micro4 (placenta og pædiatri) er lagt op.",
  dPrep:"Præparat", dOrgan:"Organ", dLow:"Lav forst.", dHigh:"Høj forst.", dKlin:"Klinik",
  caseSum:"UiO-casen", okB:"Kan den", againB:"Øv igen", lect:"▶ Underviserens gennemgang", zoom:"Zoom i fuld opløsning", zoomQ:"Zoom i snittet", zHome:"Hele snittet", zFull:"Fuld skærm", zClose:"Luk (Esc)", zInfo:"Træk for at flytte · scroll/knib for at zoome · dobbeltklik zoomer ind", zLoad:"Indlæser viewer …", zUnknown:"Ukendt snit",
  qTitle:"Hvilket snit er det?", qPrompt:"Start med oversigten. Beskriv højt, før du åbner svaret, og zoom derefter ind. Billederne er de originale snit uden tekst.",
  qHint:"Vis den kliniske case (kan afsløre svaret)", reveal:"Vis svar", skip:"Spring over", back:"Forrige", ctr:(i,n)=>`Snit ${i} af ${n} i runden`, peek:"Vis svar", peeked:"Svaret er vist og tæller ikke med.", knew:"Jeg kunne den", rep:"Øv igen", next:"Næste",
  qStats:(o,a)=>`Denne runde: ${o} rigtige · ${a} til gentagelse. Snit markeret "Øv igen" kommer oftere.`,
  keysHelp:"Tastatur: mellemrum = vis svar, 1 = kunne den, 2 = øv igen, ← = forrige, → = spring over",
  checkT:"Tjekliste", checks:["Præparat","Organ","Lav forstørrelse","Høj forstørrelse","Invasion/rand","Diagnose + differentialdiagnose"],
  annotCmp:"Sammenlign med det annoterede billede", none:"Ingen snit matcher filteret.",
  hideNames:"Skjul navne (test dig selv)", showNames:"Vis navne",
  close:"Luk",
  foot:"Originale billeder: skærmbilleder fra UiO's virtuelle mikroskop (Pathology course for module 6). Annoterede billeder: \"Pathology – Module 6 Study Notes\" (M. I. Mustapha). Din status (Kan den / Øv igen) gemmes kun i denne browser. Billederne er undervisningsmateriale, så del ikke siden bredt."},
 en:{title:"Pathology atlas for the OSCE, module 6", markers:"Markers & genetics", progress:"My progress",
  intro:"All 40 slides from UiO's module 6 pathology course. Each slide is shown with the original images from the course's virtual microscope (overview, low and high power) and with annotated images from the study notes. For each slide you get what to look for: specimen type, how to recognise the organ, low- and high-power findings, the three key findings to say out loud, and the closest differential diagnosis.",
  atlas:"Atlas", quiz:"OSCE test", pairs:"Look-alikes", all:"All", p1:"Priority 1 only", search:"Search slides …",
  prog:(o,a,n)=>`${o} of ${n} known · ${a} to review`,
  tplTitle:"How to describe a slide (say it out loud in this order)",
  tpl:["<b>Specimen:</b> biopsy, cone, curettings or resection?","<b>Organ:</b> which normal structures can I see?","<b>Low power:</b> architecture, circumscription, cysts, papillae.","<b>High power:</b> atypia, N/C ratio, mitoses, necrosis, special features.","<b>Invasion and margins:</b> basement membrane, stroma, free margin?","<b>Diagnosis:</b> closest differential and one clinical point."],
  toc:"Contents", orig:"Course slide", annot:"Annotated (study notes)", ov:"Overview", mid:"Low power", hi:"High power",
  origCap:{ov:"Original slide, overview",mid:"Original slide, low power",hi:"Original slide, high power"},
  p1t:"Priority 1", p2t:"Priority 2", mainT:"Core course slide", trainT:"Training case",
  mkT:"Markers (lecturer's list 2026)", mkL:{i:"IHC",m:"Molecular",s:"Serum",u:"Urine",n:"Note"}, lecT:"Lecturer's focus", lecSay:"Answer", lecRoute:"How he works through the slide", lecExam:"What you need to know", lecSkip:"Don't waste time on", lecTrap:"Trap:", lecSoon:"The lecturer's focus will be added once Micro4 (placenta and paediatrics) is posted.",
  dPrep:"Specimen", dOrgan:"Organ", dLow:"Low power", dHigh:"High power", dKlin:"Clinical",
  caseSum:"UiO case", okB:"Know it", againB:"Review", lect:"▶ Lecturer walkthrough", zoom:"Zoom at full resolution", zoomQ:"Zoom into the slide", zHome:"Whole slide", zFull:"Full screen", zClose:"Close (Esc)", zInfo:"Drag to move · scroll/pinch to zoom · double-click zooms in", zLoad:"Loading viewer …", zUnknown:"Unknown slide",
  qTitle:"Which slide is this?", qPrompt:"Start with the overview. Describe it out loud before revealing the answer, then zoom in. These are the original slides without any labels.",
  qHint:"Show the clinical case (may give it away)", reveal:"Show answer", skip:"Skip", back:"Previous", ctr:(i,n)=>`Slide ${i} of ${n} this round`, peek:"Show answer", peeked:"Answer shown; not counted.", knew:"I knew it", rep:"Review again", next:"Next",
  qStats:(o,a)=>`This round: ${o} correct · ${a} to review. Slides marked "Review" come up more often.`,
  keysHelp:"Keyboard: space = show answer, 1 = knew it, 2 = review, ← = previous, → = skip",
  checkT:"Checklist", checks:["Specimen","Organ","Low power","High power","Invasion/margins","Diagnosis + differential"],
  annotCmp:"Compare with the annotated image", none:"No slides match the filter.",
  hideNames:"Hide names (test yourself)", showNames:"Show names",
  close:"Close",
  foot:"Original images: screenshots from UiO's virtual microscope (Pathology course for module 6). Annotated images: \"Pathology – Module 6 Study Notes\" (M. I. Mustapha). Your progress (OSCE scores, markers quiz) is stored only in this browser. The images are teaching material, so please don't share this page widely."}
};
const byId = Object.fromEntries(S.map(s=>[s.id,s]));
const origKinds = s => s.id==="c9a" ? ["ov","hi"] : ["ov","mid","hi"];
const origImgs = s => origKinds(s).map(k=>({src:`orig/${s.id}-${k}.jpg`, k}));
const annImgs = s => Array.from({length:s.n},(_,i)=>`img/${s.id}-${i+1}.jpg`);

function store(k,v){ try{ if(v===undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); }catch(e){ return null; } }
let L = "en"; // English only
let status = store("pato-status") || {};
let view = "atlas", org = "alle", p1only = false, q = "", hideNames = false;
let flags = store("pato-flags") || {}, flagOnly = false; // slides marked "Difficult" by the user
function toggleFlag(id){ if(flags[id]) delete flags[id]; else flags[id] = Date.now(); store("pato-flags", flags); }
const t = () => T[L];
const tx = f => (f && typeof f==="object" && !Array.isArray(f)) ? f[L] : f;
const main = document.getElementById("main");

function saveStatus(){ store("pato-status", status); updateProgress(); }
// org is "alle" or one or more organ keys joined with commas (multi-select chips).
const orgSet = () => org==="alle" ? null : new Set(String(org).split(",").filter(k=>ORG[k]));
function filtered(){
  const qq = q.trim().toLowerCase(), os = orgSet();
  return S.filter(s => (!os||os.has(s.org)) && (!p1only || s.p===1) && (!flagOnly || flags[s.id]) &&
    (!qq || (s.name.da+" "+s.name.en+" "+s.uio).toLowerCase().includes(qq)));
}
function updateProgress(){
  const ok = S.filter(s=>status[s.id]==="ok").length, ag = S.filter(s=>status[s.id]==="again").length;
  document.getElementById("progress").textContent = t().prog(ok,ag,S.length);
}
function chrome(){
  document.documentElement.lang = L;
  document.getElementById("title").textContent = t().title;
  document.getElementById("intro").textContent = t().intro;
  { const im=document.getElementById("introMore"), ip=document.getElementById("intro");
    im.onclick=()=>{ const o=ip.classList.toggle("open"); im.setAttribute("aria-expanded",o); im.textContent=o?"Show less":"Read more"; }; }
  document.getElementById("foot").textContent = t().foot;
  document.getElementById("lbclose").textContent = t().close;
  ["atlas","quiz","pairs","markers","progress"].forEach(v=>{ const b=document.getElementById("tab-"+v); b.textContent=t()[v]; b.setAttribute("aria-selected", view===v); });
  { const tb=document.querySelector(".tabs"), sel=document.getElementById("tab-"+view); // narrow screens: keep the active tab visible in the scrolling tab row
    if(tb && sel && tb.scrollWidth>tb.clientWidth) tb.scrollLeft = sel.offsetLeft - (tb.clientWidth - sel.offsetWidth)/2; }
  document.getElementById("p1only").textContent = t().p1;
  document.getElementById("search").placeholder = t().search;
  const c = document.getElementById("chips");
  const opts = [["alle", t().all], ...Object.entries(ORG).map(([k,v])=>[k,v[L]])];
  c.innerHTML = opts.map(([k,v])=>`<button class="chip" data-org="${k}" aria-pressed="${k==="alle" ? org==="alle" : !!orgSet()?.has(k)}">${v}</button>`).join("");
  c.querySelectorAll("button").forEach(b=>b.onclick=()=>{ const k=b.dataset.org;
    if(k==="alle") org="alle";
    else { const os=orgSet()||new Set(); os.has(k)?os.delete(k):os.add(k); org = os.size ? Object.keys(ORG).filter(x=>os.has(x)).join(",") : "alle"; }
    chrome(); render(); });
  updateProgress();
}

// ----- Galleri -----
function galleryHTML(s, mode){
  const isOrig = mode!=="annot";
  const items = isOrig ? origImgs(s).map(o=>({src:o.src, lab:t()[o.k], cap:t().origCap[o.k]}))
                       : annImgs(s).map((src,i)=>({src, lab:"#"+(i+1), cap:(tx(s.cap)||[])[i]||""}));
  return `<div class="gtabs"><button data-g="orig" aria-pressed="${isOrig}">${t().orig}</button><button data-g="annot" aria-pressed="${!isOrig}">${t().annot}</button></div>
   <div class="stage"><img src="${items[0].src}" alt="${tx(s.name)}: ${items[0].cap}" loading="lazy" decoding="async" data-lb></div>
   <div class="thumbs">${items.map((it,i)=>`<figure class="${i===0?"on":""}" data-src="${it.src}" data-cap="${it.cap}"><img src="${it.src.replace(/^orig\//,"orig/t/")}" alt="${it.cap}" loading="lazy" decoding="async"><figcaption>${it.lab}</figcaption></figure>`).join("")}</div>
   <div class="capline">${items[0].cap}</div>`;
}
function wireGallery(el, s){
  el.querySelectorAll(".gtabs button").forEach(b=>b.onclick=()=>{ el.innerHTML = galleryHTML(s, b.dataset.g); wireGallery(el, s); });
  el.querySelectorAll(".thumbs figure").forEach(f=>f.onclick=()=>{
    const img = el.querySelector(".stage img"); img.src=f.dataset.src; img.alt=f.dataset.cap;
    el.querySelectorAll(".thumbs figure").forEach(x=>x.classList.remove("on")); f.classList.add("on");
    el.querySelector(".capline").textContent = f.dataset.cap;
  });
}

function lecHTML(s, route=true){
  const e = window.LEC && LEC[s.id];
  if(!e) return `<div class="lec soon">${t().lecSoon}</div>`;
  const d = e[L], li = a => a.map(x=>`<li>${x}</li>`).join("");
  return `<section class="lec"><h4>${t().lecT}<small>${e.ts}</small></h4>
    <p class="say"><b>${t().lecSay}:</b> ${d.say}</p>
    ${route&&d.route?`<div><span class="lab">${t().lecRoute}</span><ol>${li(d.route)}</ol></div>`:""}
    ${d.exam?`<div><span class="lab">${t().lecExam}</span><ul>${li(d.exam)}</ul></div>`:""}
    ${d.skip?`<div class="skip"><span class="lab">${t().lecSkip}</span><ul>${li(d.skip)}</ul></div>`:""}
    ${d.trap?`<p class="trap"><b>${t().lecTrap}</b> ${d.trap}</p>`:""}
  </section>`;
}
function mkHTML(s){
  const k = window.MK && MK[s.id]; if(!k) return "";
  const rows = ["i","m","s","u","n"].filter(f=>k[f]).map(f=>`<div><b>${t().mkL[f]}</b><span>${k[f][L]}</span></div>`).join("");
  return `<section class="mk"><h4>${t().mkT}</h4>${rows}</section>`;
}
function examBox(){
  if(!window.EXAM) return "";
  const x = EXAM[L];
  return `<details class="exambox fold" data-fold="exam" ${foldOpen("exam")}><summary><h2>${x.t}</h2></summary><ul>${x.li.map(v=>`<li>${v}</li>`).join("")}</ul><p>${x.src}</p></details>`;
}
function statusButtons(s){
  return `<button class="btn ok" data-st="ok" data-id="${s.id}" aria-pressed="${status[s.id]==="ok"}">${t().okB}</button>
          <button class="btn again" data-st="again" data-id="${s.id}" aria-pressed="${status[s.id]==="again"}">${t().againB}</button>`;
}
const flagBtn = s => `<button class="flag" data-flag="${s.id}" aria-pressed="${!!flags[s.id]}" title="Mark this slide as difficult (saved in this browser)">⚑ Difficult</button>`;
// The lecturer's exact words about the exam for this slide (tips.js), each with a link that plays the lecture
// from that moment in the zoom page's clip player.
function tipLink(s,t){ const c=LECT[s.id]; if(!c || !c.c || !hasDZ(s)) return "";
  return `<a class="tsl" href="${dzUrl(s,true,"a")+"-t"+t}" target="_top" data-nav title="Hear him say it (${c.n} ${fmtT(t)})">▶ ${c.n} ${fmtT(t)}</a>`; }
function tipsHTML(s){
  const a = (window.TIPS||{})[s.id]; if(!a||!a.length) return "";
  const dont = a.filter(x=>x.k==="dont"), ex = a.filter(x=>x.k!=="dont");
  return `<div class="tips">
    ${dont.map(x=>`<p class="dont"><b>Don't say it wrong:</b> <span class="q">${x.q}</span>${tipLink(s,x.t)}</p>`).join("")}
    ${ex.length?`<details open><summary>His words on the exam (${ex.length})</summary><ul>${ex.map(x=>`<li><span class="q">${x.q}</span>${tipLink(s,x.t)}</li>`).join("")}</ul></details>`:""}
  </div>`;
}
function cardHTML(s){
  return `<article class="card ${status[s.id]||""}" id="${s.id}">
   <div class="gallery" data-gal="${s.id}">${galleryHTML(s,"orig")}</div>
   <div class="body">
     <div class="head"><h3>${tx(s.name)}</h3>${flagBtn(s)}</div>
     <div class="tags"><span class="tag">${ORG[s.org][L]}</span></div>
     <div class="meta">${LEC[s.id]?`Lecturer's walkthrough ${LEC[s.id].ts}`:""}</div>
     ${cardTopHTML(s)}
     ${tipsHTML(s)}
     <div class="actions">${hasDZ(s)?`<a class="btn zoom" href="${dzUrl(s,true)}" target="_top" data-nav>${t().zoom}</a>`:""}${lectBtn(s,"a")}</div>
   </div>
   <div class="detail">${stepsHTML(s,{noChips:true})}</div>
   </article>`;
}
let folds = store("pato-folds") || {};
const foldOpen = k => folds[k] ? "open" : "";
function wireFolds(){ main.querySelectorAll("details[data-fold]").forEach(d=>d.ontoggle=()=>{ folds[d.dataset.fold]=d.open; store("pato-folds",folds); }); }
function renderAtlas(){
  const list = filtered();
  let html = `<div class="folds">` + examBox() + `<details class="template fold" data-fold="tpl" ${foldOpen("tpl")}><summary><h2>${t().tplTitle}</h2></summary><ol>${t().tpl.map(x=>`<li>${x}</li>`).join("")}</ol></details>`;
  if(!list.length){ main.innerHTML = html + `</div>` + legendHTML() + `<p class="empty">${flagOnly && !Object.keys(flags).length ? "No slides marked as difficult yet. Tap ⚑ Difficult on a slide to mark it." : t().none}</p>`; wireFolds(); return; }
  html += `<details class="toc fold" data-fold="toc" ${foldOpen("toc")}><summary><h2>${t().toc}</h2></summary><nav class="tocin" aria-label="${t().toc}">` + Object.entries(ORG).map(([k,v])=>{
    const it = list.filter(s=>s.org===k); if(!it.length) return "";
    return `<div class="grp"><b>${v[L]}</b>${it.map(s=>`<a href="#${s.id}" data-goto="${s.id}" class="${status[s.id]||""}${flags[s.id]?" flagged":""}">${tx(s.name)}</a>`).join("")}</div>`;
  }).join("") + `</nav></details></div>` + legendHTML();
  for (const [k,v] of Object.entries(ORG)){
    const items = list.filter(s=>s.org===k);
    if(items.length) html += `<h2 class="section-title">${v[L]}</h2>` + items.map(cardHTML).join("");
  }
  main.innerHTML = html;
  main.querySelectorAll("[data-gal]").forEach(el=>wireGallery(el, byId[el.dataset.gal]));
  wireFolds();
  main.querySelectorAll(".toc [data-goto]").forEach(a=>a.onclick=e=>{ e.preventDefault(); document.getElementById(a.dataset.goto).scrollIntoView({behavior:"smooth"}); });
}

// ----- Blindtest -----
let qCur=null, qShown=false, qImg=0, qSession={ok:0,again:0}, qChecks=[];
// Kortbunke: hvert snit i filteret én gang pr. runde (tilfældig rækkefølge); fejlede snit indsættes én gang ekstra 3 kort senere.
let qDeck=[], qDeckKey="";
function pickQuiz(){
  const pool = filtered(); if(!pool.length) return null;
  const key = pool.map(s=>s.id).join(",");
  if(key!==qDeckKey){ qDeckKey=key; qDeck=[]; }
  qDeck = qDeck.filter(id=>byId[id] && pool.includes(byId[id]));
  if(!qDeck.length){
    qDeck = shuffle(pool.map(s=>s.id));
    const cur = qMode==="mcq" ? (mq&&mq.s) : qCur;
    if(cur && qDeck.length>1 && qDeck[0]===cur.id) qDeck.push(qDeck.shift());
  }
  return byId[qDeck.shift()];
}
// Historik til "Forrige": ← lægger det aktuelle snit tilbage forrest i bunken, så → kommer frem til det igen.
let qHist=[];
const curQ = () => qMode==="mcq" ? (mq&&mq.s) : qCur;
function pushHist(s){ if(!s) return; qHist.push(s.id); if(qHist.length>60) qHist.shift(); }
function qBack(){ let id; while(qHist.length && !(byId[id=qHist.pop()] && filtered().includes(byId[id]))) id=null;
  if(!id) return; const cur=curQ(); if(cur && cur.id!==id) qDeck.unshift(cur.id);
  if(qMode==="mcq"){ mq=buildMCQ(byId[id]); } else { qCur=byId[id]; qShown=false; qChecks=[]; } qImg=0; renderQuiz(false); }
function qNav(){ const n=filtered().length, i=Math.min(n, Math.max(1, n-qDeck.length));
  return `<div class="qnav"><button class="btn sm" id="qback" ${qHist.length?"":"disabled"}><span class="kbd">←</span> ${t().back}</button>
    <span class="ctr">${t().ctr(i,n)}</span>
    ${qMode==="mcq"&&mq&&!mq.finished?`<button class="btn sm" id="qpeek">${t().peek}<span class="kbd">V</span></button>`:""}
    <button class="btn sm" id="qskip">${t().skip}<span class="kbd">→</span></button></div>`; }
function wireNav(){ const b=document.getElementById("qback"); if(b) b.onclick=qBack;
  const k=document.getElementById("qskip"); if(k) k.onclick=()=>renderQuiz(true);
  const p=document.getElementById("qpeek"); if(p) p.onclick=mqPeek; }
function mqPeek(){ if(!mq||mq.finished) return; mq.finished=true; mq.peek=true; renderMCQ(false); }
function requeue(s){ if(!s || !qDeck.length || qDeck.includes(s.id)) return; qDeck.splice(Math.min(3,qDeck.length),0,s.id); }
function renderQuiz(next){
  if(qMode==="mcq") return renderMCQ(next);
  if(next || !qCur || !filtered().includes(qCur)){ if(next) pushHist(qCur); qCur=pickQuiz(); qShown=false; qImg=0; qChecks=[]; }
  if(!qCur){ main.innerHTML = `<p class="empty">${t().none}</p>`; return; }
  const s = qCur, im = origImgs(s);
  main.innerHTML = modeBar() + `<section class="quiz">
    <div class="gallery">
      <div class="stage"><img src="${im[qImg].src}" alt="${t().origCap[im[qImg].k]}" data-lb></div>
      ${hasDZ(s)?`<a class="btn zoom zoomtag" href="${dzUrl(s,qShown,'q')}" target="_top" data-nav>${t().zoomQ}</a>`:""}
      <div class="thumbs">${im.map((o,i)=>`<figure class="${i===qImg?"on":""}" data-i="${i}"><img src="${o.src}" alt="${t()[o.k]}"><figcaption>${t()[o.k]}</figcaption></figure>`).join("")}</div>
    </div>
    <div class="q">
      ${qNav()}
      <h2 style="font-size:20px">${t().qTitle}</h2>
      <p class="prompt">${t().qPrompt}</p>
      <div><b style="font-size:14px">${t().checkT}</b><ul class="check">${t().checks.map((c,i)=>`<li><label><input type="checkbox" id="chk${i}" data-c="${i}" ${qChecks[i]?"checked":""}> ${c}</label></li>`).join("")}</ul></div>
      <details><summary>${t().qHint}</summary>${tx(s.cas)}</details>
      ${qShown?`<div class="answer">
        <div class="head"><h3>${tx(s.name)}</h3><span class="en">${ORG[s.org][L]}</span></div>
        <div class="body">${cardBodyHTML(s)}</div>
        <details><summary>${t().annotCmp}</summary><img class="annot" src="${annImgs(s)[0]}" alt="${tx(s.name)}" data-lb></details>
        <div class="actions"><button class="btn ok" data-q="ok">${t().knew}<span class="kbd">1</span></button><button class="btn again" data-q="again">${t().rep}<span class="kbd">2</span></button>${lectBtn(s,"q")}</div>
      </div>`:`<div class="actions"><button class="btn primary" id="reveal">${t().reveal}<span class="kbd" style="color:inherit">␣</span></button></div>`}
      <p class="stats">${t().qStats(qSession.ok,qSession.again)}</p>
      <p class="stats">${t().keysHelp}</p>
    </div></section>`;
  wireModeBar(); wireNav();
  main.querySelectorAll(".quiz .thumbs figure").forEach(f=>f.onclick=()=>{ qImg=+f.dataset.i; renderQuiz(false); });
  main.querySelectorAll("[data-c]").forEach(c=>c.onchange=()=>{ qChecks[+c.dataset.c]=c.checked; });
  const rv=document.getElementById("reveal"); if(rv) rv.onclick=reveal;
  main.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>rate(b.dataset.q));
}
// ----- OSCE-station (MCQ) -----
let qMode = "mcq"; // self-rating mode removed: the blind test is always the OSCE station
let mq = null, mqSession = {st:0, ok:0, tot:0, miss:[]}, mqTimer = null;
const MQT = { da:{mode:["Selvvurdering","OSCE-station (MCQ)"], st:"OSCE-station", of:(i,n)=>`Spørgsmål ${i} af ${n}`, organ:"Hvilket organ er snittet fra?", diag:"Hvad er diagnosen?", next:"Næste spørgsmål", nextSt:"Næste station", done:(k,n)=>`${k} af ${n} rigtige`, right:"Rigtigt.", wrong:"Forkert. Rigtigt svar:", round:(st,ok,tot)=>`Denne runde: ${st} stationer · ${ok} af ${tot} spørgsmål rigtige`, miss:"Fejl i denne runde", tip:"Eksamen: 7 min, 6–8 spørgsmål om organ, diagnose, IHC, genetik og klinik. Tal 1–6 vælger svar, Enter går videre, V viser svaret, ←/→ går til forrige/næste snit.", over:"Tiden er gået, men svar færdigt", full:"Hele svaret"},
             en:{mode:["Self-rating","OSCE station (MCQ)"], st:"OSCE station", of:(i,n)=>`Question ${i} of ${n}`, organ:"Which organ is the slide from?", diag:"What is the diagnosis?", next:"Next question", nextSt:"Next station", done:(k,n)=>`${k} of ${n} correct`, right:"Correct.", wrong:"Wrong. Correct answer:", round:(st,ok,tot)=>`This round: ${st} stations · ${ok} of ${tot} questions correct`, miss:"Mistakes this round", tip:"Exam: 7 min, 6–8 questions on organ, diagnosis, IHC, genetics and clinical. Keys 1–6 choose, Enter moves on, V shows the answer, ←/→ go to the previous/next slide.", over:"Time is up, but finish answering", full:"Full answer"} };
const mt = () => MQT[L];
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
function modeBar(){ return ""; }
function modeBarOld(){ return `<div class="qmode" role="tablist">${["self","mcq"].map((m,i)=>`<button data-qm="${m}" aria-pressed="${qMode===m}">${mt().mode[i]}</button>`).join("")}</div>`; }
function wireModeBar(){ main.querySelectorAll("[data-qm]").forEach(b=>b.onclick=()=>{ qMode=b.dataset.qm; store("pato-qmode",qMode); renderQuiz(false); }); }
function buildMCQ(s){
  const qs = [];
  // Organ question: only among the organs chosen in the filter; skipped when just one is chosen.
  const os = orgSet(), orgs = Object.keys(ORG).filter(k=>!os||os.has(k)||k===s.org);
  if(orgs.length>1) qs.push({q:mt().organ, opts:shuffle(orgs).map(k=>({t:ORG[k][L], ok:k===s.org})), x:tx(s.organ)});
  const pairIds = PAIRS.filter(p=>p.ids.includes(s.id)).flatMap(p=>p.ids).filter(id=>id!==s.id);
  const same = shuffle(S.filter(o=>o.org===s.org && o.id!==s.id).map(o=>o.id));
  const others = shuffle(S.filter(o=>o.id!==s.id).map(o=>o.id));
  const dis = [...new Set([...shuffle(pairIds), ...same, ...others])].slice(0,3);
  qs.push({q:mt().diag, dx:1, opts:shuffle([s.id,...dis]).map(id=>({t:tx(byId[id].name), ok:id===s.id, id})), x:tx(s.keys).join(" · ")});
  for(const r of shuffle((window.QB&&QB[s.id])||[]).slice(0,6)){
    const o = (L==="da"?r[2]:r[3]).map((t,i)=>({t, ok:i===0}));
    qs.push({q:L==="da"?r[0]:r[1], opts:shuffle(o), x:L==="da"?r[4]:r[5]});
  }
  return {s, qs, i:0, pick:null, score:0, t0:Date.now(), finished:false, L, org};
}
function fmtClock(ms){ const r=Math.max(0,420000-ms), m=Math.floor(r/60000), sec=Math.floor(r%60000/1000); return m+":"+String(sec).padStart(2,"0"); }
function tick(){ const el=document.getElementById("mqclock"); if(!el||!mq){ clearInterval(mqTimer); return; }
  const ms=Date.now()-mq.t0; el.textContent="⏱ "+fmtClock(ms); el.classList.toggle("low", ms>360000); el.classList.toggle("over", ms>=420000);
  if(ms>=420000) el.title=mt().over; }
function renderMCQ(next){
  if(next || !mq || !filtered().includes(mq.s)){ if(next&&mq) pushHist(mq.s); const s=pickQuiz(); mq = s ? buildMCQ(s) : null; qImg=0; }
  if(mq && mq.L!==L && !mq.finished){ const t0=mq.t0; mq=buildMCQ(mq.s); mq.t0=t0; }
  // Organ filter changed before the first answer: rebuild so the organ question matches the filter.
  else if(mq && mq.org!==org && mq.i===0 && mq.pick==null && !mq.finished){ const t0=mq.t0; mq=buildMCQ(mq.s); mq.t0=t0; }
  if(!mq){ main.innerHTML = modeBar()+`<p class="empty">${t().none}</p>`; wireModeBar(); return; }
  const s=mq.s, im=origImgs(s), Q=mq.qs[mq.i], n=mq.qs.length;
  const optHTML = Q.opts.map((o,j)=>{ let cls="";
      if(mq.pick!==null){ if(o.ok) cls="right"; else if(j===mq.pick) cls="wrong"; else cls="dim"; }
      return `<button class="opt ${cls}" data-o="${j}" ${mq.pick!==null?"disabled":""}><span class="kbd">${j+1}</span> ${o.t}</button>`; }).join("");
  const fb = mq.pick===null ? "" : (Q.opts[mq.pick].ok ? `<p class="fb ok"><b>${mt().right}</b> ${Q.x}</p>` : `<p class="fb no"><b>${mt().wrong}</b> ${Q.opts.find(o=>o.ok).t}. ${Q.x}</p>`);
  const last = mq.i===n-1;
  const body = mq.finished ? `
      <div class="mqdone"><h3>${tx(s.name)}</h3><p class="score${mq.peek?" peek":""}">${mq.peek?t().peeked:mt().done(mq.score,n)}</p>
        <ul class="keys">${tx(s.keys).map(k=>`<li>${k}</li>`).join("")}</ul>
        <details open><summary>${mt().full}</summary><div class="body">${stepsHTML(s)}</div></details>
        <div class="actions"><button class="btn primary" id="mqnext">${mt().nextSt}<span class="kbd" style="color:inherit">↵</span></button>${lectBtn(s,"q")}</div></div>`
    : `<p class="mqq"><span class="mql">${mt().of(mq.i+1,n)}</span><span class="mqt">${Q.q}</span></p><div class="opts">${optHTML}</div>${fb}
       ${mq.pick!==null?`<div class="actions"><button class="btn primary" id="mqgo">${last?mt().done(mq.score,n)+" →":mt().next}<span class="kbd" style="color:inherit">↵</span></button></div>`:""}`;
  main.innerHTML = modeBar() + `<section class="quiz mcq">
    <div class="gallery">
      <div class="stage"><img src="${im[qImg].src}" alt="${t().origCap[im[qImg].k]}" data-lb></div>
      ${hasDZ(s)?`<a class="btn zoom zoomtag" href="${dzUrl(s,mq.finished,'q')}" target="_top" data-nav>${t().zoomQ}</a>`:""}
      <div class="thumbs">${im.map((o,i)=>`<figure class="${i===qImg?"on":""}" data-i="${i}"><img src="${o.src}" alt="${t()[o.k]}"><figcaption>${t()[o.k]}</figcaption></figure>`).join("")}</div>
    </div>
    <div class="q">
      ${qNav()}
      <div class="mqhead"><h2 style="font-size:20px">${mt().st}</h2><span class="clock" id="mqclock"></span></div>
      <div class="mqbar"><i style="width:${Math.round(100*(mq.i+(mq.pick!==null||mq.finished?1:0))/n)}%"></i></div>
      ${mq.finished?"":`<details><summary>${t().qHint}</summary>${tx(s.cas)}</details>`}
      ${body}
      <p class="stats">${mt().round(mqSession.st,mqSession.ok,mqSession.tot)}</p>
      ${mqSession.miss.length?`<details class="miss"><summary>${mt().miss} (${mqSession.miss.length})</summary><ul>${mqSession.miss.map(m=>`<li><a href="#${m.id}" data-goto="${m.id}">${tx(byId[m.id].name)}</a>: ${m.q}</li>`).join("")}</ul></details>`:""}
      <p class="stats">${mt().tip}</p>
    </div></section>`;
  wireModeBar(); wireNav();
  main.querySelectorAll(".quiz .thumbs figure").forEach(f=>f.onclick=()=>{ qImg=+f.dataset.i; renderMCQ(false); });
  main.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>mqAnswer(+b.dataset.o));
  const g=document.getElementById("mqgo"); if(g) g.onclick=mqAdvance;
  const nx=document.getElementById("mqnext"); if(nx) nx.onclick=()=>renderMCQ(true);
  main.querySelectorAll(".miss [data-goto]").forEach(a=>a.onclick=e=>{ e.preventDefault(); setView("atlas"); requestAnimationFrame(()=>document.getElementById(a.dataset.goto)?.scrollIntoView()); });
  clearInterval(mqTimer); tick(); mqTimer=setInterval(tick,1000);
}
function mqAnswer(j){ if(!mq||mq.finished||mq.pick!==null) return; const Q=mq.qs[mq.i]; if(j<0||j>=Q.opts.length) return;
  mq.pick=j; mqSession.tot++; if(Q.opts[j].ok){ mq.score++; mqSession.ok++; } else { mqSession.miss.push({id:mq.s.id, q:Q.q}); if(Q.dx) logConf(mq.s.id, Q.opts[j].id); }
  renderMCQ(false); }
function mqAdvance(){ if(!mq) return; if(mq.finished){ renderMCQ(true); return; } if(mq.pick===null) return;
  if(mq.i<mq.qs.length-1){ mq.i++; mq.pick=null; renderMCQ(false); return; }
  mq.finished=true; mqSession.st++; if(window.progLog) progLog.osce(mq.s.id, mq.score, mq.qs.length); status[mq.s.id] = mq.score>=Math.ceil(.8*mq.qs.length) ? "ok" : "again"; if(status[mq.s.id]==="again") requeue(mq.s); saveStatus(); renderMCQ(false); }

function reveal(){ if(!qShown){ qShown=true; renderQuiz(false); } }
function rate(v){ if(!qShown||!qCur) return; status[qCur.id]=v; if(window.progLog) progLog.self(qCur.id, v); qSession[v]++; if(v==="again") requeue(qCur); saveStatus(); renderQuiz(true); }

// ----- Forvekslingspar -----
const PT = {
  da:{browse:"Gennemse", drill:"Øv: Hvilken er hvilken?", which:n=>`Hvilket billede viser <b>${n}</b>?`, right:"Rigtigt.", wrong:l=>`Nej, det var billede ${l}.`,
      next:"Næste par", stats:(n,ok)=>`${n} par øvet · ${ok} helt rigtige`, allOk:"Alle rigtige.", someWrong:"Parret kommer igen om lidt.",
      showCmp:"Vis forskelle", tb:"Placenta og pædiatri bygger på kort og lærebog, indtil Micro4-forelæsningen (2026) er gennemgået.",
      conf:"Dine forvekslinger", confP:"Fra OSCE-testens diagnosespørgsmål og fra øvelsen her: snittet og det, du troede, det var.",
      confRow:(a,b,n)=>`<b>${a}</b> → du svarede <b>${b}</b> · ${n}×`, cmp:"Sammenlign", reset:"Nulstil", close:"Luk",
      adhocQ:"Der er ingen færdig tabel for netop dette par. Sammenlign nøglefund og differentialdiagnose.", or:"eller", enl:"Forstør", feat:"Træk"},
  en:{browse:"Browse", drill:"Drill: Which is which?", which:n=>`Which image shows <b>${n}</b>?`, right:"Correct.", wrong:l=>`No, it was image ${l}.`,
      next:"Next pair", stats:(n,ok)=>`${n} pairs drilled · ${ok} fully correct`, allOk:"All correct.", someWrong:"This pair will come back shortly.",
      showCmp:"Show differences", tb:"Placenta and paediatrics are based on the cards and textbook until the Micro4 lecture (2026) has been reviewed.",
      conf:"Your confusions", confP:"From the OSCE test's diagnosis question and from the drill here: the slide, and what you took it for.",
      confRow:(a,b,n)=>`<b>${a}</b> → you answered <b>${b}</b> · ${n}×`, cmp:"Compare", reset:"Reset", close:"Close",
      adhocQ:"There is no ready-made table for this exact pair. Compare key findings and differential diagnosis.", or:"or", enl:"Enlarge", feat:"Feature"}
};
const pt = () => PT[L];
const LET = "ABC";
let pairMode = "browse", pairMag = {}, pd = null, adhoc = null;
let conf = store("pato-conf") || {};
function logConf(trueId, thoughtId){ if(!trueId||!thoughtId||trueId===thoughtId) return; const k=trueId+">"+thoughtId; conf[k]=(conf[k]||0)+1; store("pato-conf",conf); }
const imgAt = (s,m) => { const k=origKinds(s); return `orig/${s.id}-${k.includes(m)?m:(m==="mid"?"hi":k[k.length-1])}.jpg`; };
const pairList = () => { const vis=new Set(filtered().map(s=>s.id)); return PAIRS.map((p,i)=>({...p,i})).filter(p=>p.ids.some(id=>vis.has(id))); };
const magOf = key => pairMag[key] || (key==="d" ? (pd&&pd.cur&&pd.cur.m) : key==="x" ? "mid" : PAIRS[key]?.m) || "mid";
const magBar = key => `<div class="qmode magbar" data-pm="${key}">${["ov","mid","hi"].map(m=>`<button data-mag="${m}" aria-pressed="${magOf(key)===m}">${t()[m]}</button>`).join("")}</div>`;
const zoomA = (s,named) => hasDZ(s) ? `<a class="btn zoom sm" href="${dzUrl(s,named,'p')}" target="_top" data-nav>${t().zoom}</a>` : "";
function cmpTable(p, heads){
  if(!p.r) return "";
  return `<div class="cmpwrap"><table class="cmp"><thead><tr><th>${pt().feat}</th>${heads.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${
    p.r.map(r=>`<tr><th>${L==="da"?r[0]:r[1]}</th>${r.slice(2).map(v=>`<td>${L==="da"?v[0]:v[1]}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function pairSection(p, key, extra=""){
  const m = magOf(key), names = p.ids.map(id=>tx(byId[id].name));
  const fig = id => { const s=byId[id];
    return `<figure><img src="${imgAt(s,m)}" alt="${hideNames?"":tx(s.name)}" loading="lazy" data-lb>
      <figcaption class="${hideNames?"hide":""}"><b><a href="#${s.id}" data-goto="${s.id}">${tx(s.name)}</a></b>${hideNames?"":tx(s.keys).join(" · ")}${p.adhoc&&!hideNames?`<div class="ddx">${tx(s.ddx)}</div>`:""}</figcaption>
      <div class="figact">${zoomA(s,!hideNames)}</div></figure>`; };
  const tbl = cmpTable(p, hideNames ? p.ids.map((_,j)=>LET[j]) : names);
  return `<section class="pair" id="pair-${key}"><div class="phead"><h3>${hideNames?names.map((_,j)=>LET[j]).join(` ${pt().or} `)+"?":tx(p.t)}</h3>${magBar(key)}${extra}</div>
    <div class="pq">${tx(p.q)}</div><div class="cols">${p.ids.map(fig).join("")}</div>
    ${tbl ? (hideNames ? `<details class="cmpd"><summary>${pt().showCmp}</summary>${tbl}</details>` : tbl) : ""}
    ${p.tb?`<p class="tbnote">${pt().tb}</p>`:""}</section>`;
}
function confHTML(){
  const rows = Object.entries(conf).map(([k,n])=>{ const [a,b]=k.split(">"); return {a,b,n}; }).filter(x=>byId[x.a]&&byId[x.b]).sort((x,y)=>y.n-x.n).slice(0,6);
  if(!rows.length) return "";
  return `<section class="pair conf"><div class="phead"><h3>${pt().conf}</h3><button class="btn" id="confReset">${pt().reset}</button></div><div class="pq">${pt().confP}</div>
    <ul class="conflist">${rows.map(x=>`<li><span>${pt().confRow(tx(byId[x.a].name),tx(byId[x.b].name),x.n)}</span><button class="btn" data-cmp="${x.a},${x.b}">${pt().cmp}</button></li>`).join("")}</ul></section>`;
}
function adhocPair(a,b){
  const pi = PAIRS.findIndex(p=>p.ids.includes(a)&&p.ids.includes(b));
  if(pi>=0) return {...PAIRS[pi], key:"x"};
  return {t:{da:`${byId[a].name.da} ${PT.da.or} ${byId[b].name.da}?`, en:`${byId[a].name.en} ${PT.en.or} ${byId[b].name.en}?`}, q:{da:PT.da.adhocQ,en:PT.en.adhocQ}, ids:[a,b], m:"mid", adhoc:true, key:"x"};
}
// --- øvelse ---
function pdNext(){
  const list = pairList(); if(!list.length){ pd=null; return; }
  const keyNow = list.map(p=>p.i).join(",");
  if(!pd || pd.key!==keyNow) pd = {key:keyNow, deck:[], req:[], sess:{n:0,ok:0}, cur:null};
  pd.deck = pd.deck.filter(i=>list.some(p=>p.i===i));
  if(!pd.deck.length){ pd.req = []; pd.deck = shuffle(list.map(p=>p.i)); if(pd.cur && pd.deck.length>1 && pd.deck[0]===pd.cur.pi) pd.deck.push(pd.deck.shift()); }
  const pi = pd.deck.shift(), p = PAIRS[pi];
  const asks = shuffle(p.ids).slice(0, p.ids.length-1);
  pd.cur = {pi, order:shuffle(p.ids), asks, k:0, picks:[], assigned:{}, done:false, m:p.m, last:null};
  delete pairMag.d;
}
function pdPick(j){
  const c = pd&&pd.cur; if(!c||c.done) return;
  const got = c.order[j], want = c.asks[c.k]; if(got===undefined || c.assigned[got]) return;
  const ok = got===want; if(!ok) logConf(got, want);
  c.picks.push({want, got, ok}); c.assigned[want]=true; c.last={ok, l:LET[c.order.indexOf(want)]};
  c.k++;
  if(c.k>=c.asks.length){ c.order.forEach(id=>c.assigned[id]=true); c.done=true; pd.sess.n++;
    const all = c.picks.every(x=>x.ok); if(all) pd.sess.ok++; else if(!pd.deck.includes(c.pi) && !(pd.req||[]).includes(c.pi)){ (pd.req ||= []).push(c.pi); pd.deck.splice(Math.min(3,pd.deck.length),0,c.pi); } }
  renderPairs();
  if(c.done) requestAnimationFrame(()=>document.getElementById("pddone")?.scrollIntoView({block:"nearest",behavior:"smooth"}));
}
function drillHTML(){
  if(!pd || !pd.cur) pdNext();
  if(!pd || !pd.cur) return `<p class="empty">${t().none}</p>`;
  const c = pd.cur, p = PAIRS[c.pi], m = magOf("d");
  const figs = c.order.map((id,j)=>{ const s=byId[id], shown=c.done||c.assigned[id];
    const pk = c.picks.find(x=>x.want===id), cls = !shown ? "" : c.done && !pk ? "" : pk && pk.ok ? "okc" : pk ? "noc" : "";
    return `<figure class="${cls}"><button class="pick" ${c.done?`data-lbsrc="${imgAt(s,m)}"`:`data-pick="${j}"`} ${shown&&!c.done?"disabled":""} aria-label="${L==="da"?"Billede":"Image"} ${LET[j]}"><img src="${imgAt(s,m)}" alt=""></button>
      <figcaption><span class="let">${LET[j]}</span>${shown?`<b>${tx(s.name)}</b>${c.done?`<span class="pk">${tx(s.keys).join(" · ")}</span>`:""}`:""}</figcaption>
      <div class="figact"><button class="btn" data-lbsrc="${imgAt(s,m)}">${pt().enl}</button>${c.done?zoomA(s,true):""}</div></figure>`; }).join("");
  const fb = c.last ? `<p class="fb ${c.last.ok?"ok":"no"}"><b>${c.last.ok?pt().right:pt().wrong(c.last.l)}</b></p>` : "";
  const prompt = c.done ? "" : `<p class="mqq"><span class="mql">${c.k+1} / ${c.asks.length}</span><span class="pdq">${pt().which(tx(byId[c.asks[c.k]].name))} <i class="kbd">1–${c.order.length}</i></span></p>`;
  const all = c.done && c.picks.every(x=>x.ok);
  const nextBtn = id => `<button class="btn primary" id="${id}">${pt().next}<span class="kbd" style="color:inherit">↵</span></button>`;
  const doneTop = c.done ? `<div class="pddone" id="pddone"><p class="fb ${all?"ok":"no"}"><b>${tx(p.t)}</b> ${all?pt().allOk:pt().someWrong}</p>${nextBtn("pdnext")}</div>` : "";
  const done = c.done ? `${cmpTable(p, p.ids.map(id=>tx(byId[id].name)+` (${LET[c.order.indexOf(id)]})`))}
      ${p.tb?`<p class="tbnote">${pt().tb}</p>`:""}
      <div class="actions">${nextBtn("pdnext2")}</div>` : "";
  return `<section class="pair drill"><div class="phead"><h3>${pt().drill.replace(/^[^:]+:\s*/,"")}</h3>${magBar("d")}</div>
    <p class="stats">${pt().stats(pd.sess.n,pd.sess.ok)}</p>
    <div class="pq">${tx(p.q)}</div>${prompt}${c.done?"":fb}${doneTop}
    <div class="cols">${figs}</div>${c.done?fb:""}${done}</section>`;
}
function renderPairs(){
  const list = pairList();
  const top = `<div class="actions"><div class="qmode">${["browse","drill"].map(mo=>`<button data-pmode="${mo}" aria-pressed="${pairMode===mo}">${pt()[mo]}</button>`).join("")}</div>
    ${pairMode==="browse"?`<button class="btn" id="hideN" aria-pressed="${hideNames}">${hideNames?t().showNames:t().hideNames}</button>`:""}</div>`;
  let body;
  if(pairMode==="drill") body = drillHTML();
  else {
    const ah = adhoc ? adhocPair(adhoc[0],adhoc[1]) : null;
    body = confHTML() + (ah ? pairSection(ah,"x",`<button class="btn" id="ahclose">${pt().close}</button>`) : "") +
      (list.map(p=>pairSection(p,p.i)).join("") || `<p class="empty">${t().none}</p>`);
  }
  main.innerHTML = top + body;
  main.querySelectorAll("[data-pmode]").forEach(b=>b.onclick=()=>{ pairMode=b.dataset.pmode; renderPairs(); window.scrollTo(0,0); });
  const hn=document.getElementById("hideN"); if(hn) hn.onclick=()=>{ hideNames=!hideNames; renderPairs(); };
  main.querySelectorAll(".magbar").forEach(bar=>bar.querySelectorAll("[data-mag]").forEach(b=>b.onclick=()=>{ pairMag[bar.dataset.pm]=b.dataset.mag; const y=scrollY; renderPairs(); window.scrollTo(0,y); }));
  main.querySelectorAll("[data-pick]").forEach(b=>b.onclick=()=>pdPick(+b.dataset.pick));
  main.querySelectorAll("[data-lbsrc]").forEach(b=>b.onclick=()=>{ document.getElementById("lbimg").src=b.dataset.lbsrc; document.getElementById("lb").classList.add("open"); });
  ["pdnext","pdnext2"].forEach(id=>{ const nx=document.getElementById(id); if(nx) nx.onclick=()=>{ pdNext(); renderPairs(); document.querySelector(".pair.drill")?.scrollIntoView({block:"start"}); }; });
  main.querySelectorAll("[data-cmp]").forEach(b=>b.onclick=()=>{ adhoc=b.dataset.cmp.split(","); delete pairMag.x; renderPairs(); document.getElementById("pair-x")?.scrollIntoView({block:"start"}); });
  const ac=document.getElementById("ahclose"); if(ac) ac.onclick=()=>{ adhoc=null; renderPairs(); };
  const cr=document.getElementById("confReset"); if(cr) cr.onclick=()=>{ conf={}; store("pato-conf",conf); renderPairs(); };
  main.querySelectorAll("[data-goto]").forEach(a=>a.onclick=e=>{ e.preventDefault(); setView("atlas"); requestAnimationFrame(()=>document.getElementById(a.dataset.goto)?.scrollIntoView()); });
}

function render(){ document.body.classList.toggle("v-progress", view==="progress"); main.classList.toggle("testing", view==="atlas" && !!window.testing); if(view==="atlas") renderAtlas(); else if(view==="quiz") renderQuiz(false); else if(view==="markers") renderMarkers(); else if(view==="progress") renderProgress(); else renderPairs(); }
function setView(v){ view=v; chrome(); render(); window.scrollTo(0,0); }
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>setView(b.dataset.view));
(() => { // topbar: gem ved scroll ned, vis ved scroll op eller via knappen
  const bar=document.getElementById("bar"), pull=document.getElementById("barpull");
  let lastY=scrollY, anchor=scrollY;
  const set=h=>{ bar.classList.toggle("hid",h); pull.classList.toggle("on",h); pull.textContent=(L==="da"?"☰ Vis menu":"☰ Show menu"); };
  pull.onclick=()=>{ set(false); anchor=scrollY; };
  addEventListener("scroll",()=>{ const y=scrollY;
    if(getComputedStyle(bar).position!=="sticky"){ set(false); lastY=y; return; }
    if(y<140) { set(false); anchor=y; }
    else if(y>lastY){ if(y-anchor>120) set(true); }
    else { anchor=y; if(lastY-y>6) set(false); }
    lastY=y; },{passive:true});
  set(false);
})();
document.getElementById("p1only").onclick = e => { p1only=!p1only; e.currentTarget.setAttribute("aria-pressed",p1only); render(); };
document.getElementById("flagonly").onclick = e => { flagOnly=!flagOnly; e.currentTarget.setAttribute("aria-pressed",flagOnly); render(); };
document.getElementById("search").oninput = e => { q=e.target.value; render(); };

main.addEventListener("click", e=>{
  const b = e.target.closest("[data-st]");
  if(b){ const id=b.dataset.id, st=b.dataset.st; if(status[id]===st) delete status[id]; else status[id]=st; saveStatus();
    const card=document.getElementById(id); card.className="card "+(status[id]||"");
    card.querySelectorAll("[data-st]").forEach(x=>x.setAttribute("aria-pressed", status[id]===x.dataset.st));
    const tl=main.querySelector(`.toc [data-goto="${id}"]`); if(tl) tl.className=(status[id]||"")+(flags[id]?" flagged":""); return; }
  const fb = e.target.closest("[data-flag]");
  if(fb){ const id=fb.dataset.flag; toggleFlag(id); fb.setAttribute("aria-pressed", !!flags[id]);
    const tl=main.querySelector(`.toc [data-goto="${id}"]`); if(tl) tl.classList.toggle("flagged", !!flags[id]); return; }
  const z = e.target.closest("[data-dzopen]");
  if(z){ openDZ(z.dataset.dzopen, !!z.dataset.dzq && !qShown); return; }
  const im = e.target.closest("img[data-lb]");
  if(im){ document.getElementById("lbimg").src=im.src; document.getElementById("lb").classList.add("open"); }
});
const lb=document.getElementById("lb");
lb.onclick = e => { if(e.target.id!=="lbimg") lb.classList.remove("open"); };
document.addEventListener("keydown", e=>{
  if(dzOpen){ if(e.key==="Escape") closeDZ(); return; }
  if(e.key==="Escape"){ lb.classList.remove("open"); return; }
  if(view==="pairs" && pairMode==="drill" && pd && pd.cur){
    if(/^[1-3]$/.test(e.key)) pdPick(+e.key-1);
    else if(e.key==="Enter" && pd.cur.done){ e.preventDefault(); pdNext(); renderPairs(); }
    return; }
  if(view!=="quiz" || /INPUT|TEXTAREA/.test(document.activeElement.tagName) && document.activeElement.type!=="checkbox") return;
  if(e.key==="ArrowLeft"){ qBack(); return; }
  if(qMode==="mcq"){ if(/^[1-6]$/.test(e.key)) mqAnswer(+e.key-1); else if(e.key==="Enter"){ e.preventDefault(); mqAdvance(); } else if(e.key==="ArrowRight") renderMCQ(true); else if(e.key==="v"||e.key==="V") mqPeek(); return; }
  if(e.key===" "||e.key==="Enter"){ if(!qShown){ e.preventDefault(); reveal(); } }
  else if(e.key==="1") rate("ok");
  else if(e.key==="2") rate("again");
  else if(e.key==="ArrowRight") renderQuiz(true);
});

// ----- Deep zoom (fuld opløsning) -----
const DZI = window.DZ || {};
const hasDZ = s => !!DZI[s.id];
const LECT = window.LECT || {};
const fmtT = x => Math.floor(x/60)+":"+String(x%60).padStart(2,"0");
const lectBtn = (s,from) => { const c=LECT[s.id]; if(!c || !c.c || !hasDZ(s)) return "";
  const tip = L==="da"?"Klippet afspilles oven på det zoombare snit":"The clip plays on top of the zoomable slide";
  return `<a class="btn lect" href="${dzUrl(s,true,from)+"-clip"}" target="_top" data-nav title="${tip} (${c.n} ${fmtT(c.t)}–${fmtT(c.e)})">${t().lect} · ${Math.max(1,Math.round((c.e-c.t)/60))} min</a>`; };
const dzUrl = (s,named,from) => DZI[s.id].url + '#' + L + '-v2' + (named?'-navn':'') + '-' + (from||'a') + '_' + s.id;
let dzOpen=false, osdP=null, viewer=null;
function loadOSD(){
  if(window.OpenSeadragon) return Promise.resolve();
  return osdP ||= new Promise((res,rej)=>{ const sc=document.createElement("script");
    sc.src="osd.min.js"; sc.onload=res; sc.onerror=rej; document.head.appendChild(sc); });
}
async function openDZ(id, blind){
  const s=byId[id], d=DZI[id]; if(!d) return;
  dzOpen=true; const dz=document.getElementById("dz"); dz.classList.add("open");
  document.getElementById("dzt").textContent = blind ? t().zUnknown : tx(s.name);
  document.getElementById("dzhome").textContent=t().zHome; document.getElementById("dzfull").textContent=t().zFull; document.getElementById("dzclose").textContent=t().zClose;
  const info=document.getElementById("dzinfo"); info.textContent=t().zLoad;
  try{ await loadOSD(); }catch(e){ info.textContent="OpenSeadragon could not be loaded"; return; }
  if(viewer){ viewer.destroy(); viewer=null; }
  viewer = OpenSeadragon({ element:document.getElementById("dzv"), showNavigationControl:false,
    showNavigator:true, navigatorPosition:"TOP_RIGHT", navigatorBackground:"#fff",
    maxZoomPixelRatio:2, visibilityRatio:0.5, minZoomImageRatio:0.8, animationTime:0.6, springStiffness:9,
    immediateRender:false, blendTime:0.1, imageLoaderLimit:6, timeout:60000,
    gestureSettingsMouse:{clickToZoom:false, dblClickToZoom:true},
    tileSources:{ Image:{ xmlns:"http://schemas.microsoft.com/deepzoom/2008", Url:`dz/${id}_files/`, Format:d.fmt, Overlap:"0", TileSize:String(d.T), Size:{Width:String(d.W), Height:String(d.H)} } } });
  window.dzViewer=viewer; viewer.addHandler("open", ()=>{ info.textContent=t().zInfo; });
  viewer.addHandler("open-failed", ()=>{ info.textContent="The image could not be opened"; });
}
function closeDZ(){ dzOpen=false; document.getElementById("dz").classList.remove("open"); if(document.fullscreenElement) document.exitFullscreen().catch(()=>{}); if(viewer){ viewer.destroy(); viewer=null; } }
document.querySelectorAll("[data-dz]").forEach(b=>b.onclick=()=>{
  const a=b.dataset.dz; if(a==="close") return closeDZ(); if(!viewer) return;
  if(a==="in") viewer.viewport.zoomBy(1.6); else if(a==="out") viewer.viewport.zoomBy(1/1.6); else if(a==="home") viewer.viewport.goHome();
  else if(a==="full"){ const el=document.getElementById("dz"); (document.fullscreenElement?document.exitFullscreen():el.requestFullscreen?.())?.catch?.(()=>{}); }
  viewer.viewport.applyConstraints();
});

// Tilbage fra et zoom-snit: #<id> = kortet i atlasset, #quiz-<id>[-shown] = blindtesten med samme snit
// Zoom-sider åbnes i samme vindue (så en installeret app ikke sender dig ud i browseren). Gem tilstanden først.
const snap = () => ({at:Date.now(), view, org, p1only, flagOnly, q, qMode, qDeck, qDeckKey, qSession, qChecks, qImg, qShown,
    qCur: qCur&&qCur.id, qHist, mqSession, mq: mq ? {...mq, s:mq.s.id} : null,
    pairMode, pairMag, pd, adhoc, hideNames, sy: scrollY});
document.addEventListener("click", e=>{ const a=e.target.closest && e.target.closest("a[data-nav]"); if(!a) return;
  store("pato-resume", snap()); }, true);
// Browser history: every tab switch or internal jump becomes its own history entry holding the whole state
// (tab, filter, quiz state, scroll position), so Back/Forward and refresh return to exactly that place.
// The browser's own scroll restoration is off, because the page is rebuilt by script.
try{ history.scrollRestoration = "manual"; }catch(e){}
function applyState(r){
  view=r.view||"atlas"; org=r.org??org; p1only=!!r.p1only; flagOnly=!!r.flagOnly; q=r.q||""; qMode=r.qMode||qMode; qDeck=r.qDeck||[]; qDeckKey=r.qDeckKey||"";
  qSession=r.qSession||qSession; mqSession=r.mqSession||mqSession; qHist=r.qHist||[]; qChecks=r.qChecks||[]; qImg=r.qImg||0; qShown=!!r.qShown;
  qCur=(r.qCur&&byId[r.qCur])||null; mq=(r.mq&&byId[r.mq.s]) ? {...r.mq, s:byId[r.mq.s]} : null;
  pairMode=r.pairMode||"browse"; pairMag=r.pairMag||{}; pd=r.pd||null; adhoc=r.adhoc||null; hideNames=!!r.hideNames;
  if(window.mxq && r.mxMode) window.mxq.mode=r.mxMode;
  const si=document.getElementById("search"); if(si) si.value=q;
  const pb=document.getElementById("p1only"); if(pb) pb.setAttribute("aria-pressed",p1only);
  const fo=document.getElementById("flagonly"); if(fo) fo.setAttribute("aria-pressed",flagOnly);
}
const hsnap = () => ({...snap(), mxMode: window.mxq ? window.mxq.mode : null});
const keep = () => { try{ history.replaceState(hsnap(), ""); }catch(e){} };
const navKey = () => [view, window.mxq && window.mxq.mode, pairMode, view==="pairs" ? JSON.stringify(pd||null) : ""].join("|");
// Capture on window: runs before every other click handler, so the entry we leave is saved as it was.
addEventListener("click", e=>{
  const jump = e.target.closest && e.target.closest("[data-s],[data-mk],[data-pair],[data-goto]");
  const k0 = navKey(); keep();
  setTimeout(()=>{ if(jump || navKey()!==k0){ try{ history.pushState(hsnap(), ""); }catch(e){} } }, 0);
}, true);
let keepT = 0; addEventListener("scroll", ()=>{ clearTimeout(keepT); keepT = setTimeout(keep, 250); }, {passive:true});
addEventListener("popstate", e=>{ const r=e.state; if(!r || !r.view) return;
  applyState(r); chrome(); render(); requestAnimationFrame(()=>requestAnimationFrame(()=>window.scrollTo(0,r.sy||0))); });
addEventListener("pagehide", ()=>{ keep(); try{ sessionStorage.setItem("pato-reload", JSON.stringify(hsnap())); }catch(e){} });
(()=>{ const hh=decodeURIComponent((location.hash||"").slice(1));
  let rl=null; try{ rl=JSON.parse(sessionStorage.getItem("pato-reload")); sessionStorage.removeItem("pato-reload"); }catch(e){}
  const nt = (()=>{ try{ return performance.getEntriesByType("navigation")[0].type; }catch(e){ return ""; } })();
  const hs = history.state && history.state.view ? history.state : null;
  const hr = (nt==="reload" || nt==="back_forward") ? (hs || (nt==="reload" ? rl : null)) : null;
  if(hr && Date.now()-hr.at < 6*3600e3){ applyState(hr); try{ localStorage.removeItem("pato-resume"); }catch(e){}
    requestAnimationFrame(()=>requestAnimationFrame(()=>window.scrollTo(0,hr.sy||0)));
    return; }
  if(hh==="markers"){ view="markers"; return; }
  if(hh==="progress"){ view="progress"; return; }
  const r=store("pato-resume"); try{ localStorage.removeItem("pato-resume"); }catch(e){}
  const fresh = r && Date.now()-r.at < 6*3600e3;
  if(fresh){ org=r.org??org; p1only=!!r.p1only; flagOnly=!!r.flagOnly; document.getElementById("flagonly").setAttribute("aria-pressed",flagOnly); document.getElementById("p1only").setAttribute("aria-pressed",p1only); q=r.q||""; qDeck=r.qDeck||[]; qDeckKey=r.qDeckKey||""; qSession=r.qSession||qSession; mqSession=r.mqSession||mqSession; qHist=r.qHist||[]; }
  if(!hh){ if(fresh && r.view==="pairs"){ view="pairs"; pairMode=r.pairMode||"browse"; pairMag=r.pairMag||{}; pd=r.pd||null; adhoc=r.adhoc||null; hideNames=!!r.hideNames;
      requestAnimationFrame(()=>requestAnimationFrame(()=>window.scrollTo(0,r.sy||0))); } return; }
  const m=hh.match(/^quiz-([a-z0-9]+)(-shown)?$/);
  if(m && byId[m[1]]){ view="quiz"; qCur=byId[m[1]]; qShown=!!m[2];
    if(fresh){ if(r.qCur===m[1]){ qChecks=r.qChecks||[]; qImg=r.qImg||0; }
      if(r.mq && r.mq.s===m[1]){ mq={...r.mq, s:byId[m[1]]}; qImg=r.qImg||0; } }
    if(!mq || mq.s.id!==m[1]){ mq=buildMCQ(byId[m[1]]); qImg=0; }
    return; }
  if(byId[hh]) requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById(hh)?.scrollIntoView()));
})();
chrome(); render(); keep();
