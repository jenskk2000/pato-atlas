# Fast upload of zoom tiles to R2 through R2's S3-compatible API (no Cloudflare API rate limit).
# Needs an R2 API token (Object Read & Write on the bucket). Its keys are read from ~/.pato-r2.env
# (R2_KEY=..., R2_SECRET=...), which the owner creates; they are never printed or stored here.
# Usage: <venv>/bin/python upload_s3.py [full]   ("full" = every level up to maxL, else levels <= top)
# Shares the upload log with upload_rest.py, so either can resume where the other stopped.
import json, os, sys, threading
from concurrent.futures import ThreadPoolExecutor
import boto3
from botocore.config import Config
from config import SITE_TMP, DZ, UPLOAD_LOG, BUCKET

ACCOUNT = "e3bd7b7c6b004093e5423e1cd52a18e2"
env = dict(l.strip().split("=", 1) for l in open(os.path.expanduser("~/.pato-r2.env")) if "=" in l)
s3 = boto3.client("s3", endpoint_url=f"https://{ACCOUNT}.r2.cloudflarestorage.com",
                  aws_access_key_id=env["R2_KEY"], aws_secret_access_key=env["R2_SECRET"], region_name="auto",
                  config=Config(retries={"max_attempts": 8, "mode": "adaptive"}, max_pool_connections=64))
full = "full" in sys.argv[1:]
done = set(open(UPLOAD_LOG).read().split()) if os.path.exists(UPLOAD_LOG) else set()
Z = json.load(open(f"{SITE_TMP}/zoom_levels.json"))
jobs = [(f"{DZ}/{s}_files/{L}/{f}", f"dz/{s}/{L}/{f}") for s, m in sorted(Z.items())
        for L in range((m["maxL"] if full else m["top"]) + 1) for f in os.listdir(f"{DZ}/{s}_files/{L}")]
jobs = [j for j in jobs if j[1] not in done]
print(len(jobs), "to upload", flush=True)
lock, n = threading.Lock(), 0
logf = open(UPLOAD_LOG, "a")
def put(j):
    global n
    try:
        s3.upload_file(j[0], BUCKET, j[1], ExtraArgs={"ContentType": "image/webp"})
    except Exception as e:
        print("FAIL", j[1], str(e)[:160], flush=True); return
    with lock:
        logf.write(j[1] + "\n"); logf.flush(); n += 1
        if n % 1000 == 0: print(n, flush=True)
with ThreadPoolExecutor(int(os.environ.get("THREADS", "32"))) as ex:
    list(ex.map(put, jobs))
print("DONE", n, flush=True)
