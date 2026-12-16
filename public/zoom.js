// Viewer script for zoom.html (was inline; moved out so the Content-Security-Policy can forbid inline scripts).
// Hash from the atlas: <lang>-v2[-navn]-<a|q|p>_<id>[-clip]
const h = (location.hash||"").slice(1).split("-");
const ref = h.find(x=>/^[aqp]_/.test(x)) || "";
const ID = ref.slice(2);
const SL = (window.S||[]).find(s=>s.id===ID);
const M = (window.ZOOM||{})[ID];
const CLIP = (window.CLIPS||{})[ID];
const T = {unk:"Unknown slide – describe it yourself", show:"Show diagnosis", hide:"Hide diagnosis", home:"Whole slide", full:"Full screen",
  info: matchMedia("(pointer:coarse)").matches ? "Drag to move · pinch to zoom · double-tap zooms in" : "Drag to move · scroll/pinch to zoom · double-click zooms in", load:"Loading …", fail:"The image could not be loaded"};
let named = h.includes("navn") || h.includes("name");
const nm = SL ? (typeof SL.name==="object" ? SL.name.en : SL.name) : ID;
function title(){ document.getElementById("t").textContent = named ? nm : T.unk;
  document.getElementById("name").textContent = named ? T.hide : T.show;
  document.title = (named ? nm : "Zoom") + " – Pathology atlas"; }
title();
document.getElementById("name").onclick = ()=>{ named=!named; title(); };
document.getElementById("home").textContent = T.home;
document.getElementById("full").textContent = T.full;
// iPhone Safari has no page full screen: hide the button there instead of showing one that does nothing.
if(!(document.fullscreenEnabled || document.webkitFullscreenEnabled)) document.getElementById("full").hidden = true;
{ const bk=document.getElementById("back");
  bk.href = "./" + (ref[0]==="q" ? "#quiz-"+ID+(named?"-shown":"") : ref[0]==="a" ? "#"+ID : "");
  bk.onclick = e=>{ if(ref[0]==="q") bk.href = "./#quiz-"+ID+(named?"-shown":""); };
  bk.title = "Back to the atlas"; }

(function(){ if(!(CLIP&&CLIP.parts&&CLIP.parts.length)) return;
  const btn=document.getElementById("clipbtn"), pan=document.getElementById("clip"), v=document.getElementById("clipv");
  const fmt=x=>{x=Math.max(0,Math.round(x));return Math.floor(x/60)+":"+String(x%60).padStart(2,"0")};
  const dur=c=>c.parts.reduce((a,p)=>a+p.d,0);
  let cur=CLIP, P=CLIP.parts, i=0;
  btn.hidden=false; btn.textContent = "▶ Lecture";
  btn.title = `Lecturer's walkthrough (${CLIP.src} ${fmt(CLIP.t0)}, ${Math.round(dur(CLIP)/60)} min)`;
  const sk=document.getElementById("clipskip"); sk.textContent = "⏭ Skip to slide";
  function use(c){ if(c!==cur){ cur=c; P=c.parts; v.removeAttribute("src"); delete v.dataset.k; }
    document.getElementById("clipt").textContent = `Lecture · ${c.src} ${fmt(c.t0)}`;
    sk.hidden = !(c===CLIP && CLIP.skip>20); }
  use(CLIP);
  function load(k,off,play){ i=k; if(!pan.hidden) v.preload="auto"; const go=()=>{ if(off) v.currentTime=off; if(play) v.play().catch(()=>{}); };
    if(v.dataset.k!==String(k)){ v.dataset.k=k; v.src=P[k].u; v.addEventListener("loadedmetadata",go,{once:true}); } else go();
    document.getElementById("clipn").textContent = P.length>1 ? "part "+(k+1)+"/"+P.length : ""; }
  // Play from t seconds into clip c (spread over its parts).
  function seek(c,t,play){ use(c); let k=0; while(k<P.length-1 && t>=P[k].d){ t-=P[k].d; k++; } load(k,Math.max(0,t),play); }
  v.addEventListener("ended",()=>{ if(i+1<P.length) load(i+1,0,true); });
  const RATES=[1,1.25,1.5,1.75,2], spd=document.getElementById("clipspd"); let rate=1;
  try{ const r=+localStorage.getItem("clipRate"); if(RATES.includes(r)) rate=r; }catch(e){}
  const setRate=r=>{ rate=r; v.defaultPlaybackRate=r; v.playbackRate=r; spd.textContent=r+"×";
    spd.title="Playback speed – click to change"; try{ localStorage.setItem("clipRate",r); }catch(e){} };
  setRate(rate); spd.onclick=()=>{ setRate(RATES[(RATES.indexOf(rate)+1)%RATES.length]); speech.sync(); };
  v.addEventListener("loadedmetadata",()=>{ v.playbackRate=rate; });
  const speech = fastSpeech(v, ()=>rate);
  // Smooth playback: once the panel is open the browser may buffer the whole part (a part is ~12 MB),
  // and ~40 s before a part ends the next one is requested once so the server has it ready.
  const warmed=new Set();
  v.addEventListener("timeupdate",()=>{ const n=P[i+1]; if(!n || warmed.has(n.u) || !(v.duration-v.currentTime<40)) return;
    warmed.add(n.u); try{ fetch(n.u,{headers:{Range:"bytes=0-1"},priority:"low"}).catch(()=>{}); }catch(e){}
    speech.ahead(n.u); });
  new MutationObserver(()=>{ if(!pan.hidden) v.preload="auto"; window.dispatchEvent(new Event("clipstate")); }).observe(pan,{attributes:true,attributeFilter:["hidden"]});
  if(!pan.hidden) v.preload="auto";
  ["play","playing","pause","waiting","stalled","canplay","canplaythrough","ended","emptied"].forEach(e=>v.addEventListener(e,()=>window.dispatchEvent(new Event("clipstate"))));
  // Closing the panel lets go of the video's buffered data (memory); reopening resumes at the same second.
  let resume=null;
  function close(){ pan.hidden=true; v.pause();
    if(v.dataset.k){ resume={c:cur,k:i,t:v.currentTime}; v.removeAttribute("src"); delete v.dataset.k; v.load(); } }
  function open(){ pan.hidden=false;
    if(resume){ const r=resume; resume=null; use(r.c); load(r.k,r.t,true); }
    else if(!v.dataset.k) load(0,0,true); else v.play().catch(()=>{}); }
  btn.onclick=()=>{ if(pan.hidden) open(); else close(); };
  document.getElementById("clipx").onclick=close;
  document.getElementById("clipprev").onclick=()=>{ if(i>0) load(i-1,0,true); else v.currentTime=0; };
  document.getElementById("clipnext").onclick=()=>{ if(i+1<P.length) load(i+1,0,true); };
  document.getElementById("clipbig").onclick=()=>pan.classList.toggle("big");
  sk.onclick=()=>seek(CLIP,CLIP.skip,true);
  // "-t<seconds>" from an exam tip in the atlas: jump to that moment of the same lecture. A tip can fall just
  // outside this slide's own clip, so use whichever clip of the lecture covers it.
  const at = h.find(x=>/^t\d+$/.test(x));
  if(at){ const T=+at.slice(1), all=Object.values(window.CLIPS||{}).filter(c=>c.src===CLIP.src);
    const c = [CLIP,...all].find(c=>T>=c.t0 && T<c.t0+dur(c));
    pan.hidden=false;
    if(c) seek(c,T-c.t0,true);
    else seek(CLIP,0,false);
    // Autoplay with sound may be blocked: then the video simply waits at the right second for a tap on play.
  } else if(h.includes("clip")){ pan.hidden=false; load(0,0,false); }
})();

const info = document.getElementById("info"); info.textContent = T.load;
// Memory: every cached 2048 px tile is a 16 MB canvas plus a 16 MB WebGL texture. OpenSeadragon's default
// cache of 200 tiles meant several GB after some panning, and Safari reloaded the page ("used a lot of memory").
// The cache is sized for 2048 px tiles instead (~0.5 GB on computers, ~0.3 GB on phones). Tiles on screen are
// never evicted, and evicted tiles come back from the browser's HTTP cache.
// Keep the WebGL drawer: the canvas drawer redraws every tile on the main thread while panning, which made the
// lecture clip's sound crackle in Safari.
const PHONE = matchMedia("(pointer:coarse)").matches && Math.min(screen.width, screen.height) < 820;
const viewer = OpenSeadragon({
  element: document.getElementById("osd"), showNavigationControl:false,
  maxImageCacheCount: PHONE ? 10 : 16,
  showNavigator:true, navigatorPosition:"TOP_RIGHT", navigatorBackground:"#fff",
  // Only levels up to M.top are stored, so the deepest zoom is capped there (2 screen pixels per stored pixel).
  maxZoomPixelRatio: M ? 2 / Math.pow(2, M.maxL - M.top) : 2, visibilityRatio:0.5, minZoomImageRatio:0.8, animationTime:0.6,
  imageLoaderLimit:8, maxTilesPerFrame:3, timeout:120000, blendTime:0.15,
  gestureSettingsMouse:{clickToZoom:false, dblClickToZoom:true}
});
window.dzViewer = viewer;

// Tile loading, tuned for smooth panning and for the lecture video:
// - OpenSeadragon queues tile requests first-come-first-served, so after a long pan or zoom the browser was
//   still fetching tiles for places you had already left. Queued tiles that are no longer on screen are dropped
//   (they are requested again if you come back), so the tiles you are looking at come first.
// - While a lecture clip plays, fewer tiles load at once, and while the video is buffering almost none,
//   so the video gets the bandwidth it needs instead of stuttering.
(function(){
  const il = viewer.imageLoader, FULL = 8, VIDEO = 3, STARVED = 1;
  const clip = document.getElementById("clipv"), pan = document.getElementById("clip");
  function drain(){ while(il.jobQueue.length && il.jobsInProgress < il.jobLimit){ il.jobQueue.shift().start(); il.jobsInProgress++; } }
  function setLimit(n){ if(il.jobLimit===n) return; il.jobLimit=n; drain(); }
  function prune(){
    if(il.jobQueue.length < 4) return;
    const old = Date.now() - 300, keep = [];
    for(const j of il.jobQueue){ if(j.tile && j.tile.lastTouchTime && j.tile.lastTouchTime < old){ try{ j.abort && j.abort(); }catch(e){} } else keep.push(j); }
    if(keep.length !== il.jobQueue.length){ il.jobQueue = keep; viewer.forceRedraw(); }
  }
  let last = 0;
  viewer.addHandler("animation", ()=>{ const t=Date.now(); if(t-last>250){ last=t; prune(); } });
  viewer.addHandler("animation-finish", prune);
  let starved = false;
  function update(){
    if(!clip || pan.hidden || clip.paused || clip.ended){ starved=false; return setLimit(FULL); }
    let ahead = 0; const b = clip.buffered, t = clip.currentTime;
    for(let k=0;k<b.length;k++) if(b.start(k)<=t+0.25 && b.end(k)>t) ahead = b.end(k)-t;
    if(clip.readyState < 3 || ahead < 4) starved = true; else if(ahead > 12) starved = false;
    setLimit(starved ? STARVED : VIDEO);
  }
  window.addEventListener("clipstate", update);
  if(clip){ clip.addEventListener("progress", update); clip.addEventListener("timeupdate", update); }
  update();
})();
viewer.addHandler("open", ()=>{ info.textContent = T.info; });
viewer.addHandler("open-failed", ()=>{ info.textContent = T.fail; });
if(!M){ info.textContent = T.fail; }
else {
  // Levels above M.top are not stored (deleted in Dec 2026 to keep R2 storage inside the free 10 GB).
  const ts = new OpenSeadragon.DziTileSource(M.W, M.H, M.T, 0, `dz/${ID}/`, "webp");
  ts.getTileUrl = (L,x,y) => `dz/${ID}/${L}/${x}_${y}.webp`;
  const ex = ts.tileExists.bind(ts); ts.tileExists = (L,x,y) => L <= M.top && ex(L,x,y);
  maskTiles(ts);
  viewer.open(ts);
}
// Scan defects painted white as tiles arrive, so they vanish at every zoom level and in the navigator
// without re-uploading tiles (browsers cache tiles for 30 days). Boxes are [x0,y0,x1,y1] in full-resolution pixels.
// c3: a stray high-power patch was stitched into the blank area above the tissue (full-res tiles 18-19 x 0-1).
function maskTiles(ts){
  const boxes = ({ c3: [[36864, 0, 40960, 4096]] })[ID];
  if(!boxes) return;
  const dl = ts.downloadTileStart.bind(ts);
  ts.downloadTileStart = ctx => {
    const m = /\/(\d+)\/(\d+)_(\d+)\.webp/.exec(ctx.src || "");
    if(!m) return dl(ctx);
    const L = +m[1], x = +m[2], y = +m[3], s = Math.pow(2, M.maxL - L), T = M.T;
    const hit = boxes.map(([a,b,c,d]) => [Math.floor(a/s)-x*T, Math.floor(b/s)-y*T, Math.ceil(c/s)-x*T, Math.ceil(d/s)-y*T])
                     .filter(([a,b,c,d]) => c > 0 && d > 0 && a < T && b < T);
    if(!hit.length) return dl(ctx);
    const fin = ctx.finish, finish = (...a) => fin.apply(ctx, a);
    ctx.finish = (img, req, err) => {
      if(!img) return finish(img, req, err);
      try{
        const cv = document.createElement("canvas"); cv.width = img.naturalWidth; cv.height = img.naturalHeight;
        const g = cv.getContext("2d"); g.drawImage(img, 0, 0); g.fillStyle = "#fff";
        hit.forEach(([a,b,c,d]) => g.fillRect(a, b, c-a, d-b));
        cv.toBlob(bl => {
          cv.width = cv.height = 0; // free the 16 MB scratch canvas now rather than at the next GC
          if(!bl) return finish(img, req, err);
          const out = new Image();
          out.onload = () => { URL.revokeObjectURL(out.src); finish(out, req); };
          out.onerror = () => finish(img, req, err);
          out.src = URL.createObjectURL(bl);
        });
      }catch(e){ finish(img, req, err); }
    };
    dl(ctx);
  };
}
document.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{
  const a=b.dataset.a;
  if(a==="in") viewer.viewport.zoomBy(1.6); else if(a==="out") viewer.viewport.zoomBy(1/1.6);
  else if(a==="home") viewer.viewport.goHome();
  else if(a==="full"){ try{ const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); p && p.catch(()=>{}); }catch(e){} }
  viewer.viewport.applyConstraints();
});

// Speech above 1x. Safari's own pitch-keeping speed-up makes the lecturer's voice crackle and sound robotic
// at 1.5-2x (WebKit bug 225868). So above 1x the sound of the current part is decoded, sped up in a worker
// (stretch.js, WSOLA) and played through Web Audio in step with the video, while the video's own sound is
// turned down. Until the sped-up sound is ready (about a second; the next part is prepared ahead), or if
// anything fails, the video's own sound plays as before. At 1x nothing changes.
function fastSpeech(v, getRate){
  const AC = window.AudioContext || window.webkitAudioContext;
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const off = { sync(){}, ahead(){} };
  if(!AC || !OAC || !window.Worker) return off;
  let ctx=null, elemGain=null, outGain=null, worker=null, jobs=0;
  const done = new Map(), busy = new Map();   // "url@rate" -> AudioBuffer / promise
  let node=null, fade=null, t0=0, pos0=0, r0=1;
  const keyOf = (url, rate)=> url+"@"+rate;
  const live = ()=> ctx && ctx.state==="running";
  // An AudioContext may only start inside a tap or click.
  function unlock(){
    try{
      if(!ctx){ ctx = new AC();
        try{ if(navigator.audioSession) navigator.audioSession.type = "playback"; }catch(e){}   // iPhone: play despite the silent switch, like the video does
        outGain = ctx.createGain(); outGain.connect(ctx.destination); }
      if(ctx.state !== "running") ctx.resume().then(sync, ()=>{});
    }catch(e){}
  }
  ["pointerdown","keydown","touchend"].forEach(e=>document.addEventListener(e, unlock, {capture:true, passive:true}));
  function route(){   // the video's own sound also goes through Web Audio, so it can be turned down
    if(elemGain) return true;
    if(!live()) return false;
    try{ const src = ctx.createMediaElementSource(v); elemGain = ctx.createGain(); src.connect(elemGain); elemGain.connect(ctx.destination); return true; }
    catch(e){ return false; }
  }
  function stop(){
    if(node){ const n = node, g = fade, t = ctx.currentTime; node = null;
      try{ g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t+0.02); n.stop(t+0.025); }catch(e){ try{ n.stop(); }catch(e2){} } }
    if(elemGain) elemGain.gain.value = 1;
  }
  function prepare(url, rate){
    const k = keyOf(url, rate);
    if(!url || rate<=1 || done.has(k) || busy.has(k) || !live()) return;
    const p = fetch(url).then(r=>{ if(!r.ok) throw 0; return r.arrayBuffer(); })
      .then(ab=>new Promise((ok,no)=>{ const dc = new OAC(1, 1, 44100), q = dc.decodeAudioData(ab, ok, no); if(q && q.then) q.then(ok, no); }))
      .then(buf=>{
        const n = buf.length, ch = buf.numberOfChannels, mono = new Float32Array(n);
        for(let c=0;c<ch;c++){ const d = buf.getChannelData(c); for(let j=0;j<n;j++) mono[j] += d[j] / ch; }
        if(!worker) worker = new Worker("stretch.js");
        const id = ++jobs, sr = buf.sampleRate;
        return new Promise((ok,no)=>{
          const on = e=>{ if(e.data.id!==id) return; worker.removeEventListener("message", on); ok({data:e.data.data, sr}); };
          worker.addEventListener("message", on); worker.onerror = no;
          worker.postMessage({id, data:mono, rate}, [mono.buffer]); }); })
      .then(({data, sr})=>{
        const b = ctx.createBuffer(1, data.length, sr); b.getChannelData(0).set(data);
        done.set(k, b); busy.delete(k);
        while(done.size > 2) done.delete(done.keys().next().value);   // ~13 MB each: keep this part and the next
        sync(); })
      .catch(()=>{ busy.delete(k); });
    busy.set(k, p);
  }
  function sync(){
    const rate = getRate(), url = v.currentSrc;
    if(rate<=1 || !url || document.getElementById("clip").hidden){ stop(); return; }
    prepare(url, rate);
    const buf = done.get(keyOf(url, rate));
    if(!(buf && live() && !v.paused && !v.seeking && !v.ended && v.readyState>=3) || !route()){ stop(); return; }
    // Already playing and in step with the video? Leave it (restarting too often would itself click).
    if(node && r0===rate && Math.abs(pos0 + (ctx.currentTime-t0)*rate - v.currentTime) < 0.15) return;
    stop();
    const offset = v.currentTime / rate;
    if(offset >= buf.duration - 0.05) return;
    const t = ctx.currentTime;
    node = ctx.createBufferSource(); node.buffer = buf;
    fade = ctx.createGain(); fade.gain.setValueAtTime(0, t); fade.gain.linearRampToValueAtTime(1, t+0.02);
    node.connect(fade); fade.connect(outGain);
    outGain.gain.value = v.muted ? 0 : v.volume;
    t0 = t; pos0 = v.currentTime; r0 = rate;
    node.start(t, offset);
    elemGain.gain.value = 0;
  }
  ["play","playing","pause","seeking","seeked","waiting","stalled","ended","emptied","ratechange","canplay","loadedmetadata","timeupdate"].forEach(e=>v.addEventListener(e, sync));
  v.addEventListener("volumechange", ()=>{ if(outGain) outGain.gain.value = v.muted ? 0 : v.volume; });
  // Next part: sped up in advance so the switch has no unprocessed second.
  return { sync, ahead(url){ try{ prepare(new URL(url, location.href).href, getRate()); }catch(e){} } };
}
