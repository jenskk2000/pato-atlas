# Writes public/zoommeta.js from the chosen zoom levels and the clip list.
import json, os
from config import SITE_TMP as T
Z = json.load(open(f"{T}/zoom_levels.json"))
C = json.load(open(f"{T}/clips/clips.json")) if os.path.exists(f"{T}/clips/clips.json") else {}
open("public/zoommeta.js", "w").write("window.ZOOM = " + json.dumps(Z) + ";\nwindow.CLIPS = " + json.dumps(C) + ";\n")
print(len(Z), "slides,", len(C), "clips")
