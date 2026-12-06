// Private pathology atlas: everything sits behind one password (HTTP Basic Auth).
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
    // Temporary upload route for the initial media upload; only active while UPLOAD_TOKEN is set.
    const u0 = new URL(req.url);
    if (u0.pathname.startsWith("/_upload/") && env.UPLOAD_TOKEN) {
      if (req.method !== "PUT" || req.headers.get("X-Upload-Token") !== env.UPLOAD_TOKEN) return new Response("Forbidden", { status: 403 });
      const key = decodeURIComponent(u0.pathname.slice(9));
      if (!/^(dz|clips)\//.test(key) || key.includes("..")) return new Response("Bad key", { status: 400 });
      const type = key.endsWith(".mp4") ? "video/mp4" : key.endsWith(".webp") ? "image/webp" : "application/octet-stream";
      await env.MEDIA.put(key, req.body, { httpMetadata: { contentType: type } });
      return new Response("ok");
    }
    // Media requests proxied by the Vercel site carry a shared token instead of the password.
    const viaVercel = env.MEDIA_TOKEN && req.headers.get("X-Media-Token") === env.MEDIA_TOKEN &&
      (u0.pathname.startsWith("/dz/") || u0.pathname.startsWith("/clips/"));
    if (!viaVercel && !authorised(req, env))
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
