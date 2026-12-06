# Pathology atlas as a private website (Cloudflare)

Address: https://pato-atlas.pato-atlas-site.workers.dev (password protected, HTTP Basic Auth; the username can be anything).

A copy of atlas v2 (claude.ai artifact 1fUPnaidXqkaPVU16LPj3V) that works on its own: zoom and lecture clips are served from Cloudflare's private storage, not from claude.ai, UiO or Panopto. The Claude artifacts are unchanged and still work.

## Parts
| Part | Where |
|---|---|
| Site files (atlas, quiz, images, `zoom.html`, `osd.min.js`) | `public/` -> Workers static assets |
| Password lock and media serving | `src/worker.js` (secret `SITE_PASSWORD`) |
| Zoom tiles `dz/<id>/<level>/<x>_<y>.webp`, clips `clips/<id>/<n>.mp4` | R2 bucket `pato-atlas-media` (private) |
| Zoom levels and clip list | `public/zoommeta.js` (made by `build_meta.py`) |

## Storage (stays under R2's free 10 GB)
- Zoom tiles 6.81 GB: c1, c2, c3, c4, c5, c7b, c12, c14, c17, c31 and c34 keep one level below full resolution (as in the artifacts); the other 29 slides stop one level earlier. Levels in `work/tmp/pato-atlas-site/zoom_levels.json` (`top`).
- Clips 1.44 GB: remade with `make_clips.py` (avconvert, 960x540) from `MED5600/outputs/Video/Micro1-4`.
- Total about 8.3 GB. Do not add more without checking the total.

## Common tasks
- Change the site: edit `public/`, then `npx wrangler@4 deploy` in this folder.
- Change password: `npx wrangler@4 secret put SITE_PASSWORD` (typed by the user).
- Upload media again: deploy with the `/_upload/` route and set the secret `UPLOAD_TOKEN`, then run `python3 upload_media.py clips|tiles [ids]` (skips keys in `work/tmp/pato-atlas-site/uploaded.txt`). The route only works while `UPLOAD_TOKEN` is set; delete it afterwards with `npx wrangler@4 secret delete UPLOAD_TOKEN`.

UiO material: private use only. Keep the password lock and keep the bucket private.
