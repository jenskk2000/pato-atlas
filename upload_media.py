# Uploads zoom tiles (levels <= top) and lecture clips to R2 through the Worker's temporary /_upload/ route.
# Usage: python3 upload_media.py tiles|clips [slide ids...]   Re-running skips keys listed in the done-log.
import json, os, sys, urllib.request, urllib.error, time
from concurrent.futures import ThreadPoolExecutor
SITE = "https://pato-atlas.pato-atlas-site.workers.dev"
T = "/Users/jenskristian/University/11-E26/work/tmp/pato-atlas-site"
DZ = "/Users/jenskristian/University/11-E26/work/tmp/pato-atlas/pipeline/zoom/dz"
TOK = open(f"{T}/.upload_token").read().strip()
LOG = f"{T}/uploaded.txt"
done = set(open(LOG).read().split()) if os.path.exists(LOG) else set()
what, ids = sys.argv[1], sys.argv[2:]
jobs = []
if what == "tiles":
    Z = json.load(open(f"{T}/zoom_levels.json"))
    for sid, m in sorted(Z.items()):
        if ids and sid not in ids: continue
        for L in range(0, m["top"] + 1):
            d = f"{DZ}/{sid}_files/{L}"
            for f in os.listdir(d):
                jobs.append((f"{d}/{f}", f"dz/{sid}/{L}/{f}"))
else:
    for sid in sorted(os.listdir(f"{T}/clips")):
        if not os.path.isdir(f"{T}/clips/{sid}") or (ids and sid not in ids): continue
        for f in os.listdir(f"{T}/clips/{sid}"):
            if f.endswith(".mp4"): jobs.append((f"{T}/clips/{sid}/{f}", f"clips/{sid}/{f}"))
jobs = [j for j in jobs if j[1] not in done]
print(len(jobs), "to upload", flush=True)
logf = open(LOG, "a")
def put(j):
    path, key = j
    data = open(path, "rb").read()
    for attempt in range(5):
        try:
            req = urllib.request.Request(f"{SITE}/_upload/{key}", data=data, method="PUT",
                                         headers={"X-Upload-Token": TOK, "User-Agent": "atlas-upload"})
            with urllib.request.urlopen(req, timeout=300) as r:
                if r.status == 200: return key, len(data)
        except Exception as e:
            err = e; time.sleep(2 * (attempt + 1))
    print("FAIL", key, err, flush=True); return None, 0
n = b = 0
with ThreadPoolExecutor(12) as ex:
    for key, sz in ex.map(put, jobs):
        if key:
            logf.write(key + "\n"); logf.flush(); n += 1; b += sz
            if n % 500 == 0: logf.flush(); print(n, "files", round(b / 1e9, 2), "GB", flush=True)
logf.close()
print("DONE", n, "files", round(b / 1e9, 2), "GB", flush=True)
