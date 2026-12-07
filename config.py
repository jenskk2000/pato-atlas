# Local paths used by the helper scripts. Override the root with PATO_ROOT=/some/folder if the files move.
import os
ROOT = os.environ.get("PATO_ROOT", "/Users/jenskristian/University/11-E26")
SITE_TMP = f"{ROOT}/work/tmp/pato-atlas-site"         # zoom_levels.json, clips/, uploaded.txt
PIPELINE = f"{ROOT}/work/tmp/pato-atlas"              # clips/plan.json, pipeline/zoom/dz
DZ = f"{PIPELINE}/pipeline/zoom/dz"                   # Deep Zoom tiles: <id>_files/<level>/<x>_<y>.webp
VIDEO = f"{ROOT}/MED5600/outputs/Video"               # lecture recordings
CLIPS = f"{SITE_TMP}/clips"                           # made by make_clips.py
UPLOAD_LOG = f"{SITE_TMP}/uploaded.txt"               # R2 keys already uploaded
BUCKET = "pato-atlas-media"
