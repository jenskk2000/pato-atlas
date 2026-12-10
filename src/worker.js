// Pathology atlas. Open to anyone with the link when PUBLIC="1"; otherwise Cloudflare Access login (or the old shared password).
// Static files come from ./public (ASSETS); zoom tiles and lecture clips come from R2 (MEDIA).
const REALM = 'Basic realm="Pathology atlas", charset="UTF-8"';

function authorised(req, env) {
  const h = req.headers.get("Authorization") || "";
  if (!env.SITE_PASSWORD || !h.startsWith("Basic ")) return false;
  let pair = "";
  try { pair = atob(h.slice(6)); } catch { return false; }
  const pw = pair.slice(pair.indexOf(":") + 1);
  // constant-time compare
  const a = new TextEncoder().encode(pw), b = new TextEncoder().encode(env.SITE_PASSWORD);
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}

// Cloudflare Access: verify the signed login token Access adds to every request.
let jwks = null, jwksAt = 0;
const b64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
async function accessOK(req, env) {
  const tok = req.headers.get("Cf-Access-Jwt-Assertion"); if (!tok) return false;
  const [h, p, sig] = tok.split("."); if (!sig) return false;
  try {
    const head = JSON.parse(new TextDecoder().decode(b64u(h))), body = JSON.parse(new TextDecoder().decode(b64u(p)));
    const now = Date.now() / 1000;
    if (body.iss !== `https://${env.ACCESS_TEAM}` || !(Array.isArray(body.aud) ? body.aud : [body.aud]).includes(env.ACCESS_AUD)) return false;
    if (!(body.exp > now) || (body.nbf && body.nbf > now + 60)) return false;
    if (!jwks || Date.now() - jwksAt > 3600e3) { jwks = (await (await fetch(`https://${env.ACCESS_TEAM}/cdn-cgi/access/certs`)).json()).keys; jwksAt = Date.now(); }
    const jwk = jwks.find(k => k.kid === head.kid); if (!jwk) return false;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    return await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64u(sig), new TextEncoder().encode(`${h}.${p}`));
  } catch { return false; }
}

// Tiles and clips never change once uploaded, so they are cached hard: in the browser (no re-check for 30 days)
// and in Cloudflare's edge cache, so a tile that anyone near you has already opened comes back in a few ms
// instead of the ~0.5-0.8 s an R2 read takes. Whole clips are cached too; the cache then answers the video
// player's byte-range requests itself. A missing tile (blank background, never uploaded) is cached as 404.
const KEEP = 30 * 86400, KEEP_404 = 86400;
const inflight = new Set();   // clips being copied into the edge cache by this isolate
const typeOf = key => key.endsWith(".mp4") ? "video/mp4" : key.endsWith(".webp") ? "image/webp" :
  key.endsWith(".json") ? "application/json" : "application/octet-stream";

async function media(req, env, ctx, key) {
  const shared = env.PUBLIC === "1" ? "public" : "private";
  const cc = s => `${shared}, max-age=${s}, immutable`;
  const cache = caches.default;
  const cacheUrl = new URL(req.url).origin + "/" + key;   // no query string, no cookies
  const rh = req.headers.get("Range");
  const lookup = new Request(cacheUrl, { headers: rh ? { Range: rh } : {} });
  let hit = null;
  try { hit = await cache.match(lookup); } catch {}
  if (hit) {
    const r = new Response(hit.body, hit);
    r.headers.set("Cache-Control", cc(hit.status === 404 ? KEEP_404 : KEEP));
    r.headers.set("X-Edge-Cache", "HIT");
    return r;
  }
  // One R2 call (no separate head): R2 reads the Range header itself.
  let obj;
  try { obj = await env.MEDIA.get(key, rh ? { range: req.headers } : {}); }
  catch {   // unsatisfiable range
    const h = await env.MEDIA.head(key);
    return new Response(null, { status: 416, headers: h ? { "Content-Range": `bytes */${h.size}` } : {} });
  }
  if (!obj) {
    const nf = (c, edge) => new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain", "Cache-Control": c, "X-Edge-Cache": edge } });
    ctx.waitUntil(cache.put(cacheUrl, nf(`public, max-age=${KEEP_404}`, "MISS")).catch(() => {}));
    return nf(cc(KEEP_404), "MISS");
  }
  const size = obj.size, type = obj.httpMetadata?.contentType || typeOf(key);
  const base = { "Content-Type": type, "Accept-Ranges": "bytes", "ETag": obj.httpEtag, "X-Edge-Cache": "MISS" };
  if (rh && obj.range) {
    const off = obj.range.suffix != null ? size - obj.range.suffix : (obj.range.offset ?? 0);
    const len = obj.range.length ?? size - off;
    // The player asked for part of a clip: answer from R2 now, and copy the whole clip into the edge cache
    // in the background so its later range requests (and other viewers) are served from there.
    if (!inflight.has(key)) {
      inflight.add(key);
      ctx.waitUntil((async () => {
        try {
          const full = await env.MEDIA.get(key);
          if (full) await cache.put(cacheUrl, new Response(full.body, { headers: {
            "Content-Type": type, "Content-Length": String(size), "ETag": full.httpEtag, "Accept-Ranges": "bytes",
            "Cache-Control": `public, max-age=${KEEP}` } }));
        } catch {} finally { inflight.delete(key); }
      })());
    }
    return new Response(obj.body, { status: 206, headers: { ...base, "Cache-Control": cc(KEEP), "Content-Length": String(len),
      "Content-Range": `bytes ${off}-${off + len - 1}/${size}` } });
  }
  const [toClient, toCache] = obj.body.tee();
  ctx.waitUntil(cache.put(cacheUrl, new Response(toCache, { headers: { ...base, "Content-Length": String(size),
    "Cache-Control": `public, max-age=${KEEP}` } })).catch(() => {}));
  return new Response(toClient, { headers: { ...base, "Content-Length": String(size), "Cache-Control": cc(KEEP) } });
}

// ---- Abuse protection (site is public since 8 Dec 2026) ----
// Hotlinking: tiles and clips may only be loaded by this site's own pages (and Claude artifacts / local testing).
// Browsers say where a request comes from (Sec-Fetch-Site, Referer). A request with neither (typed URL, curl)
// is let through; bulk downloading is what the rate limit below is for.
const OK_REFERRERS = [/^https:\/\/([a-z0-9-]+\.)*claude\.ai$/, /^https:\/\/([a-z0-9-]+\.)*claudeusercontent\.com$/,
  /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/];
function hotlinked(req, url) {
  const site = req.headers.get("Sec-Fetch-Site");
  if (site === "same-origin" || site === "none") return false;
  const ref = req.headers.get("Referer");
  if (ref) {
    let o; try { o = new URL(ref).origin; } catch { return true; }
    return !(o === url.origin || OK_REFERRERS.some(re => re.test(o)));
  }
  return site === "cross-site" || site === "same-site";   // a foreign page that hides its address
}

// Rate limit per visitor IP for tiles and clips (Workers rate limiting binding MEDIA_LIMIT, see wrangler.jsonc).
// Normal zooming stays far below it; it slows down anyone trying to copy the whole 47 GB collection.
// If the binding is missing (local dev, preview) nothing is limited.
async function limited(req, env) {
  if (!env.MEDIA_LIMIT) return false;
  const ip = req.headers.get("CF-Connecting-IP") || "unknown";
  try { return !(await env.MEDIA_LIMIT.limit({ key: ip })).success; } catch { return false; }
}

// ---- Security headers on every page and script ----
const CSP = [
  "default-src 'self'",
  "script-src 'self' https://static.cloudflareinsights.com",   // no inline scripts; Web Analytics beacon
  "style-src 'self' 'unsafe-inline'",                           // inline style attributes are used throughout
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "font-src 'self'",
  "connect-src 'self' https://cloudflareinsights.com https://static.cloudflareinsights.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");
const SECURITY = {
  "Content-Security-Policy": CSP,
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
};
const deny = (status, msg, extra = {}) => new Response(msg, { status,
  headers: { "Content-Type": "text/plain", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...extra } });

export default {
  async fetch(req, env, ctx) {
    if (env.PUBLIC === "1") {
      // Open site: anyone with the link gets in (owner's choice, 8 Dec 2026). Set PUBLIC to "0" to require login again.
    } else if (env.ACCESS_TEAM && env.ACCESS_AUD) {
      // Personal e-mail login through Cloudflare Access; the shared password is no longer used.
      if (!(await accessOK(req, env))) return new Response("Login required", { status: 403, headers: { "Cache-Control": "no-store" } });
    } else if (!authorised(req, env))
      return new Response("Login required", { status: 401, headers: { "WWW-Authenticate": REALM, "Cache-Control": "no-store" } });
    const url = new URL(req.url), p = decodeURIComponent(url.pathname);
    if (p.startsWith("/dz/") || p.startsWith("/clips/")) {
      if (p.includes("..")) return deny(400, "Bad path");
      if (hotlinked(req, url)) return deny(403, "Images and clips from this atlas can only be viewed on the atlas itself.");
      if (await limited(req, env)) return deny(429, "Too many requests, please slow down.", { "Retry-After": "60" });
      const r = await media(req, env, ctx, p.slice(1));
      r.headers.set("X-Content-Type-Options", "nosniff");
      return r;
    }
    const res = await env.ASSETS.fetch(req);
    const r = new Response(res.body, res);
    r.headers.set("X-Robots-Tag", "noindex, nofollow");
    r.headers.set("Cache-Control", "private, no-cache");
    for (const [k, v] of Object.entries(SECURITY)) r.headers.set(k, v);
    return r;
  },
};
