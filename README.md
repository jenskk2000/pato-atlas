<div align="center">

# 🔬 Pathology Atlas · MED5600

**All 40 slides from UiO's module 6 pathology course, in one fast study site for the OSCE.**
Zoom the whole slide like a virtual microscope, hear the lecturer explain it, and test yourself like at the exam.

[**Open the atlas →**](https://pato-atlas.pato-atlas-site.workers.dev)

![Desktop zoom viewer and phone OSCE test](docs/screenshots/hero.webp)

`40 slides` · `6 organ groups` · `full-resolution zoom` · `lecture clips` · `works on phones` · `no account, no tracking cookies`

</div>

---

## What's inside

| | |
|---|---|
| 📚 **Atlas** | One card per slide, grouped by organ. Course images (overview, low and high power) next to annotated study-note images, plus the six questions to answer out loud at the station. |
| 🔎 **Full-resolution zoom** | Every slide as a deep-zoom image (OpenSeadragon), with minimap, full screen and pinch-to-zoom on phones. |
| 🎙️ **Lecturer walkthrough** | The part of the lecture about each slide, and his exact sentences about the exam, each with a ▶ that jumps to that second. |
| 🧪 **OSCE test** | An unlabelled slide, a 7-minute timer and 6–8 questions on organ, diagnosis, IHC, genetics and clinical features. Slides you miss come back more often. |
| 👯 **Look-alikes** | Slides that are easy to mix up, side by side, with a feature table and a "which is which?" drill. |
| 🧬 **Markers & genetics** | IHC, molecular, serum and urine markers for every slide, sorted by the question they answer, with a spaced-repetition quiz. |
| 📈 **My progress** | Known / review per slide, ⚑ Difficult flags, best OSCE scores. Saved only in your browser. |

## A closer look

### Every slide, one card
The diagnosis, the three key findings, markers, the lecturer's own words on the exam, and a step-by-step description in the order you say it out loud.

![Atlas card for HSIL / CIN3](docs/screenshots/card.webp)

<table>
<tr>
<td width="50%"><b>OSCE test</b><br>Describe the unknown slide, then answer question by question.<br><br><img src="docs/screenshots/quiz.webp" alt="OSCE test"></td>
<td width="50%"><b>Look-alikes</b><br>CIN1 or CIN3? Compare at overview, low or high power.<br><br><img src="docs/screenshots/pairs.webp" alt="Look-alikes"></td>
</tr>
<tr>
<td><b>Markers & genetics</b><br>Each marker belongs to one of three questions.<br><br><img src="docs/screenshots/markers.webp" alt="Markers and genetics"></td>
<td><b>My progress</b><br>What you know, what to review, and your flagged slides.<br><br><img src="docs/screenshots/progress.webp" alt="My progress"></td>
</tr>
<tr>
<td><b>Filter and search</b><br>By organ, priority, ⚑ Difficult, or free text. The tests follow the same filter.<br><br><img src="docs/screenshots/atlas.webp" alt="Atlas start page with filters"></td>
<td><b>Guided tour</b><br>Shown on the first visit, and any time from the <b>?</b> button.<br><br><img src="docs/screenshots/tour.webp" alt="Guided tour"></td>
</tr>
</table>

### Zoom like the virtual microscope
![Zoomed in on a cervical cone biopsy](docs/screenshots/zoom-in.webp)

### Made for phones too
<p align="center">
<img src="docs/screenshots/mobile.webp" width="280" alt="Atlas on a phone">
&nbsp;&nbsp;
<img src="docs/screenshots/mobile-quiz.webp" width="280" alt="OSCE test on a phone">
</p>

## How it's built

```
public/          static site: index.html (atlas, tests, progress), zoom.html (viewer), slide data and scripts
src/worker.js    Cloudflare Worker: serves the site, zoom tiles and clips, rate limit, security headers
R2 bucket        Deep Zoom tiles dz/<id>/<level>/<x>_<y>.webp and lecture clips clips/<id>/<n>.mp4
*.py             helper scripts: build zoom metadata, cut clips, upload media
```

Plain HTML, CSS and JavaScript with no build step or framework. Self-hosted fonts, cookieless Cloudflare Web Analytics, and progress kept in `localStorage`. A push to `main` deploys automatically through Cloudflare Workers Builds.

---

## Maintainer notes

Address: https://pato-atlas.pato-atlas-site.workers.dev

Access: open. Since 8 Dec 2026 anyone with the link can open the site, without logging in (owner's choice). `PUBLIC: "1"` in `wrangler.jsonc` makes the Worker skip the login check, and the Cloudflare Access application was deleted. Pages still send `noindex`, so search engines should not list the site.
To require login again: recreate the Access application (settings saved in `config.SITE_TMP/access-app-backup.json`), put its new `aud` in `ACCESS_AUD`, set `PUBLIC` to `"0"`, and push.

A copy of atlas v2 (claude.ai artifact 1fUPnaidXqkaPVU16LPj3V) that works on its own: zoom and lecture clips are served from Cloudflare's private storage, not from claude.ai, UiO or Panopto. The Claude artifacts are unchanged and still work.

### Parts
| Part | Where |
|---|---|
| Site files (atlas, quiz, images, `zoom.html`, `osd.min.js`) | `public/` -> Workers static assets |
| Login check and media serving | `src/worker.js` |
| Zoom tiles `dz/<id>/<level>/<x>_<y>.webp`, clips `clips/<id>/<n>.mp4` | R2 bucket `pato-atlas-media` (private) |
| Zoom levels and clip list | `public/zoommeta.js` (made by `build_meta.py`) |

### Storage (about 7 GB in R2, inside the free 10 GB)
- Zoom tiles: since PR #24 (16 Dec 2026) the viewer stops two levels below full scan resolution (`top` = `maxL` - 2 in `zoommeta.js`), and the two deepest tile levels are removed from R2 by a lifecycle rule. That keeps the bucket inside the free tier. The full-resolution originals are still on the owner's Mac.
- Clips 1.44 GB: remade with `make_clips.py` (avconvert, 960x540) from `MED5600/outputs/Video/Micro1-4`.

### Common tasks
- Change the site: edit `public/`, commit and push to `main` on GitHub (jenskk2000/pato-atlas). Cloudflare Workers Builds then deploys automatically (`npx wrangler deploy`). A manual `npx wrangler@4 deploy` in this folder also works.
- Local paths: all helper scripts read them from `config.py` (root defaults to the owner's Mac folder; set `PATO_ROOT=<folder>` if it moves).
- Fast tile upload: `<venv>/bin/python upload_s3.py [full]` uses R2's S3 API (needs boto3 and an R2 API token in `~/.pato-r2.env`, made by the owner; delete the token afterwards). Same skip log as below.
- Upload media again: `WRANGLER=<path to wrangler> python3 upload_rest.py tiles|clips [slide ids...]` puts files straight into R2 with wrangler, skipping keys already listed in `uploaded.txt` (`config.UPLOAD_LOG`).

UiO material: the site is now open to anyone with the link. Keep the bucket itself private (it is only served through the Worker).
