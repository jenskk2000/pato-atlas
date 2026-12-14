// Web worker for zoom.js: speeds up lecture audio without changing the pitch (WSOLA time stretching).
// Safari's own pitch-keeping speed-up makes speech crackle and sound robotic at 1.5-2x (WebKit bug 225868),
// so for speeds above 1x the clip's sound is stretched here and played through Web Audio instead.
// In:  {id, data: Float32Array (mono samples), rate}
// Out: {id, data: Float32Array (stretched, length ≈ input / rate)}
self.onmessage = e => {
  const { id, data, rate } = e.data;
  const out = stretch(data, rate);
  self.postMessage({ id, data: out }, [out.buffer]);
};

function stretch(x, rate) {
  const L = 1536, H = L / 2, S = 512, DEC = 4;   // 35 ms frames, 50 % overlap, ±12 ms search at 44.1 kHz
  const Ha = H * rate, n = x.length;
  const outLen = Math.max(0, Math.floor(n / rate));
  const y = new Float32Array(outLen + L);
  const win = new Float32Array(L);
  for (let i = 0; i < L; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / L);
  let prev = 0;                                  // input position of the previous frame
  for (let k = 0, o = 0; o < outLen; k++, o += H) {
    const nominal = Math.round(k * Ha);
    let best = nominal;
    if (k > 0) {
      // The frame should continue the previous one: compare candidates with what followed it (prev + H).
      const ref = prev + H;
      const lo = Math.max(0, nominal - S), hi = Math.min(n - L, nominal + S);
      let bestC = -Infinity, coarse = nominal;
      for (let p = lo; p <= hi; p += DEC) {
        let c = 0, ea = 0;
        for (let i = 0; i < H; i += DEC) { const a = x[p + i], b = x[ref + i] || 0; c += a * b; ea += a * a; }
        c = c / Math.sqrt(ea + 1e-9);
        if (c > bestC) { bestC = c; coarse = p; }
      }
      bestC = -Infinity;
      for (let p = Math.max(lo, coarse - DEC + 1); p <= Math.min(hi, coarse + DEC - 1); p++) {
        let c = 0, ea = 0;
        for (let i = 0; i < H; i++) { const a = x[p + i], b = x[ref + i] || 0; c += a * b; ea += a * a; }
        c = c / Math.sqrt(ea + 1e-9);
        if (c > bestC) { bestC = c; best = p; }
      }
      if (hi < lo) best = Math.min(Math.max(0, nominal), Math.max(0, n - L));
    }
    for (let i = 0; i < L && best + i < n; i++) y[o + i] += x[best + i] * win[i];
    prev = best;
  }
  return y.subarray(0, outLen).slice();
}
