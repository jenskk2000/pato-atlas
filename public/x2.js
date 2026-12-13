// Atlas v2: merged cards (CARDS), marker overview (MXG/MXC), diagrams and internal links.
// Loaded after the atlas's own script; uses its globals (S, byId, LEC, PAIRS, view, setView, main ...).
(()=>{
const Q = ["What is the specimen, and where are you?","What do you see at low power?","What do you see at high power?",
           "What is the diagnosis, and what must you tell it from?","Which markers and which genetics?","Clinical features and treatment?"];
const PCLS = {"+":"p-plus","-":"p-minus","tab":"p-abn","abr":"p-abn","blok":"p-plus","vt":"p-minus","høj":"p-plus","lav":"p-minus","mut":"p-gen","s":"p-ser","u":"p-ser"};
const PTXT = {"+":"+","-":"−","tab":"lost","abr":"aberrant","blok":"block","vt":"wild-type","høj":"high","lav":"low","mut":"","s":"serum","u":"urine"};
const slug = k => k.toLowerCase().replace(/[^a-z0-9]+/g,"-");
const BY = {};
for(const g of MXG) for(const sg of g.sub) for(const m of sg.m) for(const u of m.u) (BY[u[0]] ||= []).push({k:m.k, p:u[1], n:u[2]||""});

// ---------- diagrams ----------
const box = (x,y,w,h,txt,hot,sub) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${hot?'var(--abn-bg)':'var(--sunk)'}" stroke="${hot?'var(--abn)':'var(--line)'}"/>
  <text x="${x+w/2}" y="${y+(sub?h/2-3:h/2+5)}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)">${txt}</text>${sub?`<text x="${x+w/2}" y="${y+h/2+13}" text-anchor="middle" font-size="11" fill="var(--muted)">${sub}</text>`:""}`;
const arrow = (x1,y1,x2,y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ah)"/>`;
const DEFS = `<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="var(--muted)"/></marker></defs>`;
const svg = (w,h,title,body,cap) => `<div class="diag"><svg viewBox="0 0 ${w} ${h}" role="img"><title>${title}</title>${DEFS}${body}</svg>${cap?`<p class="cap">${cap}</p>`:""}</div>`;
const DIAG = {
 cin: id => svg(560,150,"How high atypia reaches: CIN1 lower third, CIN2 two thirds, CIN3 full thickness, carcinoma through the basement membrane",
  ["CIN1","CIN2","CIN3","Carcinoma"].map((t,i)=>{ const x=10+i*138, h=[1,2,3,3][i], me={c2:0,c1:2,c3:3}[id]===i;
   let r=`<text x="${x+60}" y="14" text-anchor="middle" font-size="13" font-weight="${me?700:600}" fill="var(--ink)">${t}${me?" (this slide)":""}</text>`;
   for(let j=0;j<3;j++){ const y=24+j*28, bad=(2-j)<h; r+=`<rect x="${x}" y="${y}" width="120" height="26" rx="3" fill="${bad?'var(--abn-bg)':'var(--sunk)'}" stroke="${bad?'var(--abn)':'var(--line)'}"/>`; }
   r+= i<3 ? `<line x1="${x}" y1="110" x2="${x+120}" y2="110" stroke="var(--ink)" stroke-width="2"/>` : `<path d="M${x} 110 H${x+45} M${x+75} 110 H${x+120}" stroke="var(--ink)" stroke-width="2"/><path d="M${x+52} 104 l8 26 l8 -18 l6 22" fill="none" stroke="var(--abn)" stroke-width="2.5"/>`;
   return r+`<text x="${x+60}" y="${i<3?128:144}" text-anchor="middle" font-size="11.5" fill="var(--muted)">${["lower ⅓","⅔","full thickness","through the membrane"][i]}</text>`; }).join(""),
  "Red = atypical cells without maturation. Black line = basement membrane."),
 lms: id => svg(560,150,"Leiomyosarcoma needs two of three criteria: marked atypia, tumour-cell necrosis, more than 10 mitoses per 10 high-power fields",
  [["Marked atypia",""],["Tumour-cell necrosis","with nuclear debris"],["Mitoses","&gt;10 per 10 HPF"]].map((c,i)=>box(10+i*184,10,170,48,c[0],id==="c8b"&&i<2,c[1])).join("")+
  `<path d="M95 60 V78 H463 V60 M279 60 V78" fill="none" stroke="var(--muted)"/>${arrow(279,78,279,96)}`+box(160,98,240,44,"2 of 3 = leiomyosarcoma",id==="c8b","0 of 3 = leiomyoma"),
  id==="c8b"?"This slide: atypia + necrosis. Few mitoses, so don't hunt for them.":"This slide: none of the three. Mitoses alone don't make it malignant."),
 bl: id => { const row=(y,lab,items,hot)=>`<text x="10" y="${y+27}" font-size="12.5" font-weight="600" fill="var(--muted)">${lab}</text>`+items.map((c,i)=>box(96+i*158,y,140,46,c[0],hot===i,c[1])).join("")+arrow(237,y+23,252,y+23)+arrow(395,y+23,410,y+23);
  const m = {c13:0,c14:1,c17:2}[id], s = {c12:0,c15:1}[id];
  return svg(560,170,"Ovarian epithelial tumours in three steps: cystadenoma, borderline, carcinoma, for mucinous and serous tumours",
   row(8,"Mucinous",[["Cystadenoma","single layer"],["Borderline","≥10% stratified"],["Carcinoma","≥5 mm confluent"]],m)+
   row(70,"Serous",[["Cystadenoma","single ciliated layer"],["Borderline","papillae, no invasion"],["LGSC","invasion"]],s)+
   `<text x="96" y="146" font-size="12" fill="var(--muted)">HGSC is a separate disease: it mostly starts in the tube (STIC), not from a borderline tumour.</text>`,
   "Red = this slide. Mucinous carcinoma can be expansile (as c17) or destructive; it is not graded."); },
 mole: id => { const rows=[["Origin","empty ovum, paternal DNA only","normal ovum + two sperm"],["Karyotype","diploid (46)","triploid (69)"],["Fetus","none","may be present"],["Villi","none normal","some normal"],["p57","lost","retained"],["Risk of GTN","2–3%","small"]];
  return `<div class="diag"><table class="dtab"><thead><tr><th></th><th class="hot">Complete mole (this slide)</th><th>Partial mole</th></tr></thead><tbody>${rows.map(r=>`<tr><th>${r[0]}</th><td class="hot">${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table><p class="cap">Hydropic abortion: p57 retained, no atypical trophoblast. STR settles it.</p></div>`; },
 gtd: id => svg(560,150,"Choriocarcinoma can follow a complete mole, a partial mole, an abortion or a normal pregnancy; the risk is highest after a complete mole",
  [["Complete mole","2–3% (formerly about 5%)",1],["Partial mole","small risk",0],["Abortion","rare",0],["Normal pregnancy","rare",0]].map((a,i)=>{const y=6+i*36; return `<rect x="4" y="${y}" width="190" height="30" rx="6" fill="${a[2]?'var(--abn-bg)':'var(--sunk)'}" stroke="${a[2]?'var(--abn)':'var(--line)'}"/><text x="14" y="${y+19}" font-size="13" font-weight="600" fill="var(--ink)">${a[0]}</text><path d="M196 ${y+15} C 270 ${y+15}, 300 75, 362 75" fill="none" stroke="${a[2]?'var(--abn)':'var(--muted)'}" stroke-width="${a[2]?2.5:1.2}"/><text x="214" y="${y+12}" font-size="11.5" fill="var(--muted)">${a[1]}</text>`;}).join("")+
  `<rect x="364" y="56" width="190" height="40" rx="6" fill="var(--strong)"/><text x="459" y="81" text-anchor="middle" font-size="14" font-weight="600" fill="var(--on-strong)">Choriocarcinoma (GTN)</text>`,
  "That is why hCG is followed to normal after a mole, before a new pregnancy."),
 nb: id => `<div class="diag cols"><div class="good"><h5>Favourable</h5><ul><li>Young age (the youngest)</li><li>MS group in young children</li><li>Maturation (ganglion cells)</li><li>Loss/gain of whole chromosomes</li></ul></div><div class="bad"><h5>Unfavourable</h5><ul><li>Older child</li><li>Metastases</li><li>No maturation (as here)</li><li>NMYC amplification, loss of chromosome parts (e.g. 11)</li></ul></div></div>`,
 wilms: id => svg(560,128,"Wilms tumour has three components: epithelial, blastemal and stromal, and the stroma is neoplastic",
  box(10,8,170,52,"Epithelial",1,"primitive tubules")+box(195,8,170,52,"Blastemal",1,"dark, undifferentiated")+box(380,8,170,52,"Stromal",1,"neoplastic, atypical")+
  `<text x="280" y="88" text-anchor="middle" font-size="12" fill="var(--muted)">Reactive stroma instead: seminoma, dysgerminoma, Brenner tumour.</text><text x="280" y="108" text-anchor="middle" font-size="12" fill="var(--muted)">No stains needed: the triphasic pattern is the diagnosis.</text>`)
};

// ---------- card body ----------
const pairsOf = id => PAIRS.map((p,i)=>({p,i})).filter(x=>x.p.ids.includes(id));
window.mkChips = id => (BY[id]||[]).length ? `<div class="mkchips">${BY[id].map(x=>`<button class="mkc ${PCLS[x.p]}" data-mk="${slug(x.k)}" title="${x.n?x.n+' · ':''}See ${x.k} in Markers">${x.k}${PTXT[x.p]?` <small>${PTXT[x.p]}</small>`:""}</button>`).join("")}</div>` : "";
// The clinical / public-health tail (ph.js): one line with Norwegian sources, last in step 6.
const esc = t => t.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
window.phHTML = id => { const p = (window.PH||{})[id]; if(!p) return "";
  return `<p class="ph"><b>Public health (Norway):</b> ${p.x} <span class="phsrc">Source: ${p.s.map(([t,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`).join("; ")}</span></p>`; };
window.stepsHTML = (s, o={}) => {
  const c = CARDS[s.id]; if(!c) return "";
  return `<ol class="steps">${c.steps.map((st,i)=>`<li class="step"><span class="num">${i+1}</span><div>
     <p class="stepq">${Q[i]}</p><div class="reveal">
     ${st.t?`<p class="trap">${st.t.x}</p>`:""}
     ${i===4&&!o.noChips?mkChips(s.id):""}
     <ul class="items">${st.i.map(it=>`<li class="${it.l?"l":""}">${it.x}</li>`).join("")}</ul>
     ${i===3&&pairsOf(s.id).length?`<p class="pairs">Look-alikes: ${pairsOf(s.id).map(x=>`<a data-pair="${x.i}">${tx(x.p.t)}</a>`).join(" · ")}</p>`:""}
     ${st.d&&DIAG[st.d]?DIAG[st.d](s.id):""}
     ${(st.k||[]).map(k=>`<p class="skip"><b>Don't waste time on:</b> ${k.x}</p>`).join("")}
     ${i===5?phHTML(s.id):""}
     </div></div></li>`).join("")}</ol>`;
};
window.cardTopHTML = s => {
  const L2 = LEC[s.id];
  return `<p class="say"><b>The answer:</b> ${L2?L2.en.say:tx(s.name)}</p>
    <ul class="keys">${tx(s.keys).map(k=>`<li>${k}</li>`).join("")}</ul>
    ${mkChips(s.id)}
    <details><summary>UiO case</summary><p>${tx(s.cas)}</p></details>`;
};
window.cardBodyHTML = s => {
  const L2 = LEC[s.id];
  return `<p class="say"><b>The answer:</b> ${L2?L2.en.say:tx(s.name)}</p>
    <ul class="keys">${tx(s.keys).map(k=>`<li>${k}</li>`).join("")}</ul>
    ${stepsHTML(s)}
    <details><summary>UiO case</summary><p>${tx(s.cas)}</p></details>`;
};
window.legendHTML = () => `<div class="legend"><span><i class="dot"></i>The lecturer's own emphasis</span>
  <span><span class="mkc p-plus">+</span>positive</span><span><span class="mkc p-minus">−</span>negative</span>
  <span><span class="mkc p-abn">lost / aberrant</span>abnormal finding</span><span><span class="mkc p-gen">gene</span>genetics</span><span><span class="mkc p-ser">serum</span>blood/urine</span>
  <button class="btn sm" id="testme" aria-pressed="${!!window.testing}">${window.testing?"Show all answers":"Test me: hide the answers"}</button></div>`;

// ---------- markers view ----------
const slideLink = (id, inner, cls) => `<a class="${cls}" data-s="${id}">${inner}</a>`;
window.MXU = {PCLS, PTXT, slug};
window.renderMarkers = (focus) => {
  if(focus && window.mxq) window.mxq.mode = "overview";
  if(window.mxq && window.mxq.mode==="quiz"){ renderMxQuiz(); return; }
  // Organ / priority / search filter from the top bar: show only markers (and slide chips) for the filtered slides.
  const ids = new Set(filtered().map(s=>s.id)), on = ids.size < S.length;
  const uOf = m => on ? m.u.filter(u=>ids.has(u[0])) : m.u;
  const subM = sg => sg.m.filter(m=>uOf(m).length), nMk = MXG.reduce((a,g)=>a+g.sub.reduce((b,sg)=>b+subM(sg).length,0),0);
  const row = m => `<div class="mrow" id="mk-${slug(m.k)}" data-txt="${(m.k+" "+uOf(m).map(u=>tx(byId[u[0]].name)).join(" ")).toLowerCase()}"><div class="k">${m.k}</div><div><p class="h">${m.hvad}</p>
    <div class="mslides">${uOf(m).map(u=>slideLink(u[0], `${tx(byId[u[0]].name)}${PTXT[u[1]]?` <small>${PTXT[u[1]]}</small>`:""}`, "mkc "+PCLS[u[1]]) + (u[2]?`<span class="note">${u[2]}</span>`:"")).join("")}</div></div></div>`;
  main.innerHTML = `<div class="mx">${window.mxBar?mxBar():""}
    <section class="mxs"><h2>Three questions markers answer</h2>
      <p class="lead">At the station they ask about IHC and genetics. It is easier to remember if each marker belongs to one of three questions.</p>
      <div class="three">${MXG.map((g,i)=>`<a data-grp="${g.id}"><b>${i+1}. ${g.t}</b><span>${g.d.replace(/<[^>]+>/g,"")}</span></a>`).join("")}</div></section>
    <section class="mxs"><h2>Where the mix-ups happen</h2><div class="contr">${MXC.map(c=>`<div><b>${c.t}</b>${c.x}</div>`).join("")}</div></section>
    <div class="msearch"><input id="mq" type="search" placeholder="Search a marker or slide, e.g. p53 or mole" autocomplete="off"><span class="note" id="mcount"></span></div>
    ${on ? `<p class="note">Filter on: ${nMk} markers for the ${ids.size} slides chosen above. Choose “All” to see every marker.</p>` : ""}
    ${on && !nMk ? `<p class="empty">No markers for these slides.</p>` : ""}
    ${MXG.filter(g=>g.sub.some(sg=>subM(sg).length)).map((g,i)=>`<section class="grp" id="g-${g.id}"><h2>${MXG.indexOf(g)+1}. ${g.t}</h2><p>${g.d}</p>
      ${g.sub.filter(sg=>subM(sg).length).map(sg=>`<div class="sub"><h4>${sg.t}</h4>${subM(sg).map(row).join("")}</div>`).join("")}</section>`).join("")}
    <p class="note">Which slides and results: the lecturer's marker list 2026 and the lectures. The explanations of what each marker is come from textbook knowledge.</p></div>`;
  const inp = document.getElementById("mq");
  inp.oninput = () => { const v=inp.value.trim().toLowerCase(); let n=0;
    main.querySelectorAll(".mrow").forEach(r=>{ const ok=!v||r.dataset.txt.includes(v); r.hidden=!ok; if(ok) n++; });
    main.querySelectorAll(".sub").forEach(s=>s.hidden=![...s.querySelectorAll(".mrow")].some(r=>!r.hidden));
    document.getElementById("mcount").textContent = v?`${n} markers`:""; };
  main.querySelectorAll("[data-grp]").forEach(a=>a.onclick=()=>document.getElementById("g-"+a.dataset.grp)?.scrollIntoView({behavior:"smooth"}));
  if(window.mxWire) mxWire();
  if(focus){ const r=document.getElementById("mk-"+focus); if(r){ r.classList.add("hl"); requestAnimationFrame(()=>r.scrollIntoView({block:"center"})); } }
};

// ---------- internal links (delegated) ----------
document.addEventListener("click", e => {
  const el = e.target.closest && e.target.closest("[data-s],[data-mk],[data-pair],#testme,.testing .stepq,.testing .say,.testing .keys");
  if(!el || !(main.contains(el) || el.closest("#glpop"))) return;
  if(el.id==="testme"){ window.testing=!window.testing; main.classList.toggle("testing",window.testing); el.setAttribute("aria-pressed",window.testing); el.textContent=window.testing?"Show all answers":"Test me: hide the answers"; return; }
  if(el.classList.contains("stepq")){ el.closest(".step").classList.add("open"); return; }
  if(el.classList.contains("say")||el.classList.contains("keys")){ el.closest(".body").classList.add("shown"); return; }
  e.preventDefault();
  if(el.dataset.s){ const id=el.dataset.s; if(view!=="atlas"||!document.getElementById(id)){ org="alle"; p1only=false; q=""; const si=document.getElementById("search"); if(si) si.value=""; setView("atlas"); }
    requestAnimationFrame(()=>{ const c=document.getElementById(id); if(c){ c.scrollIntoView({behavior:"smooth"}); c.classList.add("flash"); setTimeout(()=>c.classList.remove("flash"),1400); } }); return; }
  if(el.dataset.mk){ view="markers"; chrome(); renderMarkers(el.dataset.mk); return; }
  if(el.dataset.pair){ org="alle"; p1only=false; pairMode="browse"; setView("pairs"); requestAnimationFrame(()=>document.getElementById("pair-"+el.dataset.pair)?.scrollIntoView({behavior:"smooth"})); }
}, true);
})();

// Load the large card images in the background, one at a time from the top, so they are ready before you scroll to them.
// (A lazy image's own preload margin is ignored inside the claude.ai frame.)
document.addEventListener("DOMContentLoaded", ()=>{
  const main = document.getElementById("main"); let busy = false, queue = [];
  const next = () => {
    if(busy) return; let im;
    while((im = queue.shift()) && (!im.isConnected || im.complete && im.naturalWidth));
    if(!im) return; busy = true;
    const done = () => { busy = false; setTimeout(next, 30); };
    im.addEventListener("load", done, {once:true}); im.addEventListener("error", done, {once:true});
    im.loading = "eager"; if(im.complete) done();
  };
  const scan = () => { queue = [...main.querySelectorAll('.card .stage img, .quiz .stage img')]; setTimeout(next, 300); };
  new MutationObserver(m => { if(m.some(r => r.target === main)) scan(); }).observe(main, {childList: true}); scan();
});

// ---------- glossary: hover (or tap) a term for a short explanation ----------
document.addEventListener("DOMContentLoaded", ()=>{
  const G = window.GLOSS || []; if(!G.length) return;
  const main = document.getElementById("main");
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const alias = []; G.forEach((g,i)=>g.a.forEach(a=>alias.push([a,i])));
  alias.sort((x,y)=>y[0].length-x[0].length);
  const byLow = new Map(alias.map(([a,i])=>[a.toLowerCase(), {a,i}]));
  const RE = new RegExp("(?<![\\w-])(" + alias.map(x=>esc(x[0])).join("|") + ")(?![\\w-])", "gi");
  const isAcr = a => a.length <= 6 && a === a.toUpperCase();
  const hit = m => { const e = byLow.get(m.toLowerCase()); if(!e) return -1; if(isAcr(e.a) && m !== e.a) return -1; return e.i; };
  // which slides mention each term (merged cards, answer and key findings)
  const seen = G.map(()=>new Set());
  for(const s of S){ const c = CARDS[s.id]; let txt = (LEC[s.id]?LEC[s.id].en.say:"") + " " + tx(s.keys).join(" ");
    if(c) for(const st of c.steps) for(const it of [...(st.i||[]),...(st.k||[]),...(st.t?[st.t]:[])]) txt += " " + it.x;
    txt = txt.replace(/<[^>]+>/g," "); let m; RE.lastIndex = 0;
    while((m = RE.exec(txt))){ const i = hit(m[1]); if(i>=0) seen[i].add(s.id); } }
  const mkSlugs = new Set(); for(const g of MXG) for(const sg of g.sub) for(const m of sg.m) mkSlugs.add(m.k.toLowerCase().replace(/[^a-z0-9]+/g,"-"));
  // mark the first occurrence of each term per card/answer
  const SKIP = "a,button,.mkc,.gl,h1,h2,h3,h4,summary,.stepq,.keys,.say,.tags,.meta,.legend,.thumbs,figcaption,svg,.diag,.gtabs,.capline,.qmode,input,textarea,#glpop,.mxqq,.mxfilt,.mxtop,.dash .tiles";
  const BOX = "article.card,.answer,.mqdone,.pair,.mrow,.contr>div,.three a";
  const mark = root => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: n =>
      !n.nodeValue.trim() || !n.parentElement || n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
    const nodes = []; while(w.nextNode()) nodes.push(w.currentNode);
    const done = new WeakMap();
    for(const n of nodes){
      const box = n.parentElement.closest(BOX) || main; let used = done.get(box); if(!used){ used = new Set(); done.set(box, used); }
      const t = n.nodeValue; let m, last = 0, frag = null; RE.lastIndex = 0;
      while((m = RE.exec(t))){ const i = hit(m[1]); if(i<0 || used.has(i)) continue; used.add(i);
        frag ||= document.createDocumentFragment(); frag.append(t.slice(last, m.index));
        const sp = document.createElement("span"); sp.className = "gl"; sp.dataset.g = i; sp.tabIndex = 0; sp.textContent = m[1]; frag.append(sp); last = m.index + m[1].length; }
      if(frag){ frag.append(t.slice(last)); n.replaceWith(frag); }
    }
  };
  let pend = false; const run = () => { if(pend) return; pend = true; requestAnimationFrame(()=>{ pend = false; mo.disconnect(); mark(main); mo.observe(main,{childList:true,subtree:true}); }); };
  const mo = new MutationObserver(run); mo.observe(main,{childList:true,subtree:true}); run();
  // the explanation card
  const pop = document.createElement("div"); pop.id = "glpop"; pop.setAttribute("role","tooltip"); pop.hidden = true; document.body.append(pop);
  let cur = null, hideT = null;
  const show = el => { clearTimeout(hideT); const g = G[+el.dataset.g]; if(!g) return; cur = el;
    const here = el.closest("article.card")?.id; const sl = [...seen[+el.dataset.g]].filter(id=>id!==here);
    const mk = g.mk && mkSlugs.has(g.mk) ? `<a data-mk="${g.mk}">Markers page →</a>` : "";
    pop.innerHTML = `<b>${g.t}</b><p>${g.d}</p>${g.w?`<p class="glw${g.l?" gll":""}">${g.l?'<span class="gllab">Lecturer:</span> ':""}${g.w}</p>`:""}
      ${sl.length?`<p class="in">Also in: ${sl.slice(0,8).map(id=>`<a data-s="${id}">${tx(byId[id].name)}</a>`).join(", ")}${sl.length>8?` +${sl.length-8}`:""}</p>`:""}${mk?`<p class="in">${mk}</p>`:""}`;
    pop.hidden = false; const r = el.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
    let x = Math.min(Math.max(8, r.left + r.width/2 - pw/2), innerWidth - pw - 8), y = r.bottom + 8;
    if(y + ph > innerHeight - 8 && r.top - ph - 8 > 0) y = r.top - ph - 8;
    pop.style.left = (x + scrollX) + "px"; pop.style.top = (y + scrollY) + "px"; };
  const hide = () => { pop.hidden = true; cur = null; };
  const later = () => { clearTimeout(hideT); hideT = setTimeout(hide, 220); };
  const fine = matchMedia("(hover: hover)").matches;
  document.addEventListener("mouseover", e => { if(!fine) return; const el = e.target.closest?.(".gl"); if(el) show(el); else if(e.target.closest?.("#glpop")) clearTimeout(hideT); });
  document.addEventListener("mouseout", e => { if(!fine) return; if(e.target.closest?.(".gl,#glpop")) later(); });
  document.addEventListener("focusin", e => { const el = e.target.closest?.(".gl"); if(el) show(el); });
  document.addEventListener("click", e => { const el = e.target.closest?.(".gl");
    if(el){ e.preventDefault(); e.stopPropagation(); cur === el && !pop.hidden ? hide() : show(el); return; }
    if(!e.target.closest?.("#glpop")) hide(); else if(e.target.closest("a")) setTimeout(hide, 50); }, true);
  document.addEventListener("keydown", e => { if(e.key === "Escape" && !pop.hidden) hide(); });
  addEventListener("scroll", () => { if(!pop.hidden && !fine) hide(); }, {passive:true});
});
