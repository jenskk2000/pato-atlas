# Remakes all lecture clips from the local recordings (plan: work/tmp/pato-atlas/clips/plan.json).
# Output: work/tmp/pato-atlas-site/clips/<id>/<n>.mp4 (n from 0), plus clips.json with durations.
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
ROOT = "/Users/jenskristian/University/11-E26"
VID = f"{ROOT}/MED5600/outputs/Video"
SRC = {"micro1": "Micro1-2026-10-08.mp4", "micro2": "Micro2-2026-11-05.mp4",
       "micro3": "Micro3-2026-11-13.mp4", "micro4": "Micro4-2026-12-03.mp4"}
OUT = f"{ROOT}/work/tmp/pato-atlas-site/clips"
P = json.load(open(f"{ROOT}/work/tmp/pato-atlas/clips/plan.json"))
jobs = []
for sid, p in P.items():
    t = p["t0"]
    for n, x in enumerate(p["parts"]):
        jobs.append((sid, n, t, x["d"], p["src"])); t += x["d"]
def run(j):
    sid, n, t, d, src = j
    os.makedirs(f"{OUT}/{sid}", exist_ok=True); f = f"{OUT}/{sid}/{n}.mp4"
    if os.path.exists(f) and os.path.getsize(f) > 0: return f
    r = subprocess.run(["avconvert", "-s", f"{VID}/{SRC[src]}", "-p", "Preset960x540", "-o", f,
                        "--start", str(t), "--duration", str(d), "--replace"], capture_output=True)
    print(("OK " if r.returncode == 0 else "FAIL ") + f, flush=True); return f
with ThreadPoolExecutor(4) as ex: list(ex.map(run, jobs))
meta = {sid: {"src": p["src"].capitalize(), "t0": p["t0"], "skip": p["skip"],
              "parts": [{"u": f"clips/{sid}/{n}.mp4", "d": x["d"]} for n, x in enumerate(p["parts"])]} for sid, p in P.items()}
json.dump(meta, open(f"{OUT}/clips.json", "w"))
tot = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(OUT) for f in fs if f.endswith(".mp4"))
print("DONE", len(jobs), "parts", round(tot / 1e9, 2), "GB")
