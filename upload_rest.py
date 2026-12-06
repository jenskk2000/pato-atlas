# Uploads remaining zoom tiles directly to R2 with wrangler (no Worker route needed).
import json, os, subprocess
from concurrent.futures import ThreadPoolExecutor
T = "/Users/jenskristian/University/11-E26/work/tmp/pato-atlas-site"
DZ = "/Users/jenskristian/University/11-E26/work/tmp/pato-atlas/pipeline/zoom/dz"
LOG = f"{T}/uploaded.txt"
done = set(open(LOG).read().split())
Z = json.load(open(f"{T}/zoom_levels.json"))
jobs = [(f"{DZ}/{s}_files/{L}/{f}", f"dz/{s}/{L}/{f}") for s, m in sorted(Z.items())
        for L in range(m["top"] + 1) for f in os.listdir(f"{DZ}/{s}_files/{L}")]
jobs = [j for j in jobs if j[1] not in done]
print(len(jobs), "to upload", flush=True)
logf = open(LOG, "a"); n = 0
def put(j):
    for _ in range(4):
        r = subprocess.run([os.environ["WRANGLER"], "r2", "object", "put", f"pato-atlas-media/{j[1]}", "--file", j[0],
                            "--content-type", "image/webp", "--remote"], capture_output=True, text=True)
        if r.returncode == 0: return j[1]
    print("FAIL", j[1], r.stderr[-200:], flush=True)
with ThreadPoolExecutor(10) as ex:
    for k in ex.map(put, jobs):
        if k: logf.write(k + "\n"); logf.flush(); n += 1
        if n and n % 200 == 0: print(n, flush=True)
print("DONE", n, flush=True)
