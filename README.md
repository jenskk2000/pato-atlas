# Pathology atlas as a private website (Cloudflare)

Address: https://pato-atlas.pato-atlas-site.workers.dev

Login: Cloudflare Access (team `floral-moon-df51`). Approved people type their e-mail and get a one-time code; the session lasts 30 days. Policy "Approved students" (Zero Trust > Access > Applications > "Pathology atlas") lets in any address at uio.no, studmed.uio.no or student.uio.no, plus the owner's own e-mail. The Worker also checks the Access token itself (`ACCESS_TEAM`, `ACCESS_AUD` in `wrangler.jsonc`); if those are removed it falls back to the old shared password (`SITE_PASSWORD`).

A copy of atlas v2 (claude.ai artifact 1fUPnaidXqkaPVU16LPj3V) that works on its own: zoom and lecture clips are served from Cloudflare's private storage, not from claude.ai, UiO or Panopto. The Claude artifacts are unchanged and still work.

## Parts
| Part | Where |
|---|---|
| Site files (atlas, quiz, images, `zoom.html`, `osd.min.js`) | `public/` -> Workers static assets |
| Login check and media serving | `src/worker.js` |
| Zoom tiles `dz/<id>/<level>/<x>_<y>.webp`, clips `clips/<id>/<n>.mp4` | R2 bucket `pato-atlas-media` (private) |
| Zoom levels and clip list | `public/zoommeta.js` (made by `build_meta.py`) |

## Storage (about 47.5 GB in R2, about $0.56 a month above the free 10 GB)
- Zoom tiles about 46 GB: all 40 slides at full scan resolution (every level up to `maxL`). Levels in `zoom_levels.json` under `config.SITE_TMP` (`top` = highest level the viewer asks for, now equal to `maxL`).
- Clips 1.44 GB: remade with `make_clips.py` (avconvert, 960x540) from `MED5600/outputs/Video/Micro1-4`.

## Common tasks
- Change the site: edit `public/`, commit and push to `main` on GitHub (jenskk2000/pato-atlas). Cloudflare Workers Builds then deploys automatically (`npx wrangler deploy`). A manual `npx wrangler@4 deploy` in this folder also works.
- Students with a UiO address need nothing set up. Someone without one: add their e-mail to the "Approved students" policy.
- Local paths: all helper scripts read them from `config.py` (root defaults to the owner's Mac folder; set `PATO_ROOT=<folder>` if it moves).
- Fast tile upload: `<venv>/bin/python upload_s3.py [full]` uses R2's S3 API (needs boto3 and an R2 API token in `~/.pato-r2.env`, made by the owner; delete the token afterwards). Same skip log as below.
- Upload media again: `WRANGLER=<path to wrangler> python3 upload_rest.py tiles|clips [slide ids...]` puts files straight into R2 with wrangler, skipping keys already listed in `uploaded.txt` (`config.UPLOAD_LOG`).

UiO material: private use only. Keep the password lock and keep the bucket private.
