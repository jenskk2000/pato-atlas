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

function parseRange(h, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(h || ""); if (!m) return null;
  let start, end;
  if (m[1] === "") { const n = +m[2]; start = Math.max(0, size - n); end = size - 1; }
  else { start = +m[1]; end = m[2] === "" ? size - 1 : Math.min(+m[2], size - 1); }
  if (start > end || start >= size) return null;
  return { offset: start, length: end - start + 1 };
}

async function media(req, env, key) {
  const head = await env.MEDIA.head(key);
  if (!head) return new Response("Not found", { status: 404 });
  const size = head.size, type = head.httpMetadata?.contentType ||
    (key.endsWith(".mp4") ? "video/mp4" : key.endsWith(".webp") ? "image/webp" : key.endsWith(".json") ? "application/json" : "application/octet-stream");
  const base = { "Content-Type": type, "Accept-Ranges": "bytes", "Cache-Control": "private, max-age=604800", "ETag": head.httpEtag };
  const rng = req.headers.get("Range") ? parseRange(req.headers.get("Range"), size) : null;
  if (req.headers.get("Range") && !rng) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  const obj = await env.MEDIA.get(key, rng ? { range: rng } : {});
  if (!obj) return new Response("Not found", { status: 404 });
  if (rng) return new Response(obj.body, { status: 206, headers: { ...base, "Content-Length": String(rng.length),
    "Content-Range": `bytes ${rng.offset}-${rng.offset + rng.length - 1}/${size}` } });
  return new Response(obj.body, { headers: { ...base, "Content-Length": String(size) } });
}

export default {
  async fetch(req, env) {
    if (env.PUBLIC === "1") {
      // Open site: anyone with the link gets in (owner's choice, 8 Dec 2026). Set PUBLIC to "0" to require login again.
    } else if (env.ACCESS_TEAM && env.ACCESS_AUD) {
      // Personal e-mail login through Cloudflare Access; the shared password is no longer used.
      if (!(await accessOK(req, env))) return new Response("Login required", { status: 403, headers: { "Cache-Control": "no-store" } });
    } else if (!authorised(req, env))
      return new Response("Login required", { status: 401, headers: { "WWW-Authenticate": REALM, "Cache-Control": "no-store" } });
    const url = new URL(req.url), p = decodeURIComponent(url.pathname);
    if (p.startsWith("/dz/") || p.startsWith("/clips/")) {
      if (p.includes("..")) return new Response("Bad path", { status: 400 });
      return media(req, env, p.slice(1));
    }
    const res = await env.ASSETS.fetch(req);
    const r = new Response(res.body, res);
    r.headers.set("X-Robots-Tag", "noindex, nofollow");
    r.headers.set("Cache-Control", "private, no-cache");
    return r;
  },
};
