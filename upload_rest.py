# Uploads zoom tiles (levels <= top) or lecture clips straight to R2 with wrangler.
# Usage: WRANGLER=<path to wrangler> python3 upload_rest.py tiles|clips [slide ids...]
# Re-running skips keys listed in the upload log (config.UPLOAD_LOG).
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from config import SITE_TMP, DZ, CLIPS, UPLOAD_LOG, BUCKET
what, ids = (sys.argv[1] if len(sys.argv) > 1 else ""), sys.argv[2:]
if what not in ("tiles", "clips"): sys.exit("usage: python3 upload_rest.py tiles|clips [slide ids...]")
done = set(open(UPLOAD_LOG).read().split()) if os.path.exists(UPLOAD_LOG) else set()
if what == "tiles":
    Z = json.load(open(f"{SITE_TMP}/zoom_levels.json"))
    jobs = [(f"{DZ}/{s}_files/{L}/{f}", f"dz/{s}/{L}/{f}") for s, m in sorted(Z.items()) if not ids or s in ids
            for L in range(m["top"] + 1) for f in os.listdir(f"{DZ}/{s}_files/{L}")]
    ctype = "image/webp"
else:
    jobs = [(f"{CLIPS}/{s}/{f}", f"clips/{s}/{f}") for s in sorted(os.listdir(CLIPS))
            if os.path.isdir(f"{CLIPS}/{s}") and (not ids or s in ids)
            for f in sorted(os.listdir(f"{CLIPS}/{s}")) if f.endswith(".mp4")]
    ctype = "video/mp4"
jobs = [j for j in jobs if j[1] not in done]
print(len(jobs), "to upload", flush=True)
logf = open(UPLOAD_LOG, "a"); n = 0
def put(j):
    for _ in range(4):
        r = subprocess.run([os.environ["WRANGLER"], "r2", "object", "put", f"{BUCKET}/{j[1]}", "--file", j[0],
                            "--content-type", ctype, "--remote"], capture_output=True, text=True)
        if r.returncode == 0: return j[1]
    print("FAIL", j[1], r.stderr[-200:], flush=True)
with ThreadPoolExecutor(10) as ex:
    for k in ex.map(put, jobs):
        if k:
            logf.write(k + "\n"); logf.flush(); n += 1
            if n % 200 == 0: print(n, flush=True)
logf.close()
print("DONE", n, flush=True)
