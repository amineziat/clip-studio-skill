# 11_tools.md — S/tools/ (reader 11)

> **Changed 2026-12-16:** Fish Audio and music were removed from the skill at Amine's request (own voiceover, no music, SFX carry the film). Line numbers and lines below about Fish, voice tags, music, ducking or the deleted files describe the bundle as shipped. What changed: `CHANGES_2026-12-16.md`.

S = /mnt/project-files/skills/ricksclips/extracted/RicksClips_V1.1_1_skill/RicksClips_Skill_V1.1
"CB" in the bundle = the bundle author's user (the person who approves sheets/films). "Rick" = the reference creator whose 24 Shorts were measured.

## TOP SUMMARY: which tool runs where, what it checks, every pass/fail threshold
Pipeline order as the tools themselves describe it (stage names are the tools' own words; SKILL.md/WORKFLOW are another reader's):

| Step | Tool | Checks / does | PASS / WARN / FAIL thresholds |
|---|---|---|---|
| Voice | `tools/voice_prep.py episodes/<name>/voice/raw.mp3 1.0 episodes/<name>/voice` (the user's own voiceover, recorded or ElevenLabs; refuses an input named voice.wav, 2026-12-16) | 70 Hz high-pass; loudness to -14 LUFS, true peak < -1 dBTP (speech-only gain, 4x-oversampled look-ahead limiter at -1.5 dBFS), 24-bit; ffmpeg silence trim (pauses > 0.28 s → 0.18 s at -42 dB) + atempo; faster-whisper small.en CPU int8 word times → voice.wav, words.json {w,s,e}, voice_gates.json | numbers only, no gates (w/s, pauses, gaps > 0.5 s, sentence-gap median) |
| Plan (before any render) | `tools/film_plan.py check episodes/<n>/film.json` | bakes camera (per frame), performance (run-length per character: faces, mouths, blinks, poses, positions), sound_events; 42 gates (camera, framing, world, story, acting) | full list in the film_plan section below; key ones: rest share >= 30 % (WARN >= 21); rests/10 s 2.2-4.5; rest median >= 0.6 s; longest travel 3-7 s; speed median 2.0-6.1 px/f; p90 15-27.4; peak <= 60; cuts/10 s <= 0.9; first face <= 1.5 s; head width median 0.20-0.40 of frame; head centres in caption band (0.58-0.76) <= 3 %; whole body fits >= 65 %; pose/face changes >= 4 per 10 s; frozen figure <= 3 s; held prop without hand = FAIL; solid through a character = FAIL; effects 1-2.5 per 10 s; moods >= 10/min. Exit 1 on any FAIL |
| Plan (bake only) | `tools/film_plan.py bake ...` | writes the same out/plan files, no gates | — |
| Character drawing change | `node tools/check_views.mjs` | renders each reference character in front/34/side/back and pixel-compares with approved PNGs | pixel differs if the summed absolute RGB difference > 120; tile FAIL if > 0.05 % of 800x1500 (or rows.json max_diff_pct / per-character allow_pct). **views_golden/ is not in part 1 but IS shipped in the second zip (RicksClips_V1.1_2_character_views, incl. rows.json); runs once the three zips are merged into one folder** [lead correction] |
| Three.js scene, before CB sees a version | `node tools/frame_checks/check.mjs <film.json>` | per camera rest (>= 8 f, < 1 %/f move): head_cut, body_side, face_covered, feet; body_in_mesh also on every 2nd moving frame | head_cut FAIL < 97 % of head+hat in frame; body_side FAIL if left/right edge leaves 15-85 % of width; face_covered FAIL head centre ray hit or >= 2 of 3 rays or head inside closed mesh, 1 ray = WARN; feet > 4 cm one foot WARN, both FAIL (25 cm sideways reach); body_in_mesh FAIL >= 10 % of torso-hips-thighs inside, or a part cutting >= 15 % of body width with >= 8 cm behind; WARN >= 3 % inside or >= 8 % cut; a FAIL on < 4 frames of a rest = WARN; moving characters exempt (except body_in_mesh). Exit 1 on FAIL, 2 if it cannot run. "A version with a FAIL is not sent to CB." |
| Rendered frames (floor flicker) | `python tools/frame_checks/flicker.py <frames dir>` | block-matched floor brightness pops and A-B-A flips | FAIL frame: pop > 1.0 grey level AND pop > 0.25 × shim; range FAILS with >= 2 FAIL frames; WARN frame: aba > 1.5 with shim < 8 |
| Rendered video (preview and final) | `python tools/check_film.py <video> [--film film.json]` | pixel camera instrument (film_motion.py) vs references/measure/gates_film.json bands; frame scan; plan-vs-picture; faces/caption band from visibility.json | camera bands in gates_film.json (another reader); frozen spans 12+ f: 0 PASS, <= 2 WARN; travels > 7 s: 0 PASS, 1 WARN; one-frame flashes (hd > .18 two frames, neighbours < .05): 0 PASS, <= 2 WARN; unexplained jumps 0 PASS, 1 WARN; plan vs picture rest share within 12 points (WARN 20); plan gates failing 0; first face <= 1.5 s; no-face stretch <= 6 s (WARN 9); head centres in band 0.58-0.76 <= 3 % (WARN 8). Exit 1 on FAIL. Manual: sound-off test, three-point shot check, judge agent 8.5+ per panel |
| Look pass (3D/Blender) post | `tools/pc_post.py <look_dir>` | grade raw frames with templates/blender_look/grade.py, composite out/overlay/o_#####.png | none |
| Look frames / film (cinematic) | `tools/measure/cine_look.py` | vignette, shadow b*, Ymean, haze, top/bottom, fine detail, glints, lit C*, clipping, sharpness, L spread, dark p90 | bands in references/measure/gates_cine.json (another reader); exit 1 on FAIL |
| 3D stills (episode folder) | `tools/check_episode.py <folder> [--preset night/day/golden/interior] [--style 3d or ink]` | density_check G1-G7 + look_3d numbers + short_qa.py on final.mp4 | 3d night: edge >= .141, shapes >= 783, empty <= 18.8 %, lit C* p90 26.3-61.7, layers 3/3, hf <= .569 & lc >= 1.508, haze_masked >= 6.22; 3d day: .14, 702, 14.6 %, 24.7-72.1, 3, .614/1.364, 12.08; ink: .086, 736, 0 % (aerial <= 3.7 %), night 52-68 / day 45-65, 3, hf <= .343 & lc >= 1.10, haze_lift >= 3.2. look_3d: textured >= .30; black point (7,4,15) ±8; shadow a* -2..14 and b* <= 0 (night <= -5); vignette .55-.80; amber <= .14; glints >= .007; clipped <= 2.5 %. short_qa exit 0. (Exit code always 0.) |
| Assets | `tools/blenderkit_tool.py` (inside Blender) | search/download BlenderKit models with the user's add-on API key | licence must be royalty_free or cc_zero |
| Review sheets | `tools/pc_sheet.py` | labelled JPEG contact sheet | — |
| Skill upkeep | `tools/slice_rules.py`, `tools/refresh_installed_skill.py` | cut CB_RULES.md into rules/dept/*.md; copy SKILL.md to ~/.claude/skills/cartoon-3d-short/ and agents/*.md to ~/.claude/agents/ | — |
| Cost report | `tools/token_report.py` | reads ~/.claude/projects/<slug>/*.jsonl | helper > 60 M tokens flagged; film > 450 M tokens flagged |
| Reference measuring (research, not per film) | `tools/measure/cam_track.py, blur_fit.py, grade_metrics.py, ink_scan.py, head_fit.py, cluster_stats.py, script_stats.py, detail_density.py, empty_space.py, quality_metrics.py, look_3d.py` | instruments used to derive the gate numbers from Rick's videos | calibration in measure/GATE0_RESULTS.md |

Two style families coexist in tools/: (a) the vector-2D-cards-in-three.js film pipeline (film_plan, check_film, frame_checks, check_views, cine_look) and (b) the older/parallel 3D-or-ink still "look" pipeline (check_episode, density_check, look_3d, cluster_stats, pc_post for Blender).

---

## tools/blenderkit_tool.py (30 lines)
Purpose: search/download BlenderKit 3D models from inside Blender, using the BlenderKit add-on's stored login.
- L1-5 docstring. Usage: `blender -b --python tools/blenderkit_tool.py -- search "fishing boat" ["crate" ...]` and `... -- get <assetBaseId> <assetId> <name> <episode_folder>`. "Only Royalty Free / CC0 assets." Cached in `library/blenderkit/<name>/`, logged in `library/blenderkit_assets.md` and `<episode>/assets_log.md`. Says do not run downloaded .blend scripts (Blender keeps auto-run off in background mode).
- L6 imports bpy (must run inside Blender), urllib, uuid.
- L7 ROOT = skill root (parent of tools/). L8 A = args after `--`.
- L9 TOK = `bpy.context.preferences.addons["bl_ext.user_default.blenderkit"].preferences.api_key` (reads the user's BlenderKit API key from the add-on prefs; never printed). Requires the BlenderKit extension installed as `bl_ext.user_default.blenderkit` (Blender 4.2+ extension naming).
- L10 headers: User-Agent "BlenderKit-client", Authorization "Bearer <key>".
- L11 OK licences = ("royalty_free", "cc_zero").
- L12-13 api(url): GET `https://www.blenderkit.com/api/v1/<url>` (or full URL), timeout 60 s, JSON.
- L14-15 row(): flattens asset: q, name, assetBaseId, id, license, isFree, canDownload, author fullName, faceCount, modelStyle, score.
- L16-22 search: for each query, `search/?query=<q> asset_type:model order:-score&dict_parameters=1&page_size=25`; keeps licence in OK and canDownload not False; sorts stylized first (style in anime, 2d_vector, stylized, low_poly, toon), then by -score; prints `BKQ <q> <count>` and up to 7 `BKR {json}` lines.
- L23-30 get: query `asset_base_id:<base> asset_type:model`, takes results[0]; asserts licence in OK; picks file with fileType "blend"; calls its downloadUrl with `?scene_uuid=<random uuid4>` to get `filePath`; downloads (timeout 300 s) to `ROOT/library/blenderkit/<name>/<name>.blend`; appends a log line (name, title, author, licence, faces, gallery URL `https://www.blenderkit.com/asset-gallery-detail/<id>/`, file path) to both `ROOT/library/blenderkit_assets.md` and `<episode>/assets_log.md`; prints `BKGOT name KB lic faces`. Note: `aid` arg (assetId) is parsed but unused.
Risky: network calls to blenderkit.com with the user's API key; writes downloaded .blend files into the skill folder (library/); no checksum. Downloaded .blend files may contain Python scripts (relies on Blender's auto-run-off default).

## tools/check_episode.py (40 lines)
Purpose: still-image gate runner for an episode folder (3D/ink style "look" gates). Prints PASS/FAIL per gate.
- L2 usage: `python tools/check_episode.py <episode_folder> [--preset night|day|golden|interior] [--style 3d|ink] [--aerial]` (also undocumented `--only <substring>` L17).
- L3 inputs: `<folder>/out/*.png` and `<folder>/stills/*.png`, skips names starting `_` and containing `_raw`, `_grid`, `_v1`, `_v2` (L16). Video `<folder>/final.mp4`.
- L7 adds tools/measure to sys.path; imports density_check as D, look_3d as L, grade_metrics.frame_metrics.
- L15 defaults preset night, style 3d; night = preset=="night".
- L19-20 line(): prints PASS/FAIL, counts fails.
- L23 for each still: D.check(f, night, aerial, style) → each gate value list + ok; target text from D.target_text.
- L24-31 look_3d gates (thresholds):
  - texture share `textured >= 0.30` ("his middle half .30-.48, median .39")
  - black point: each RGB channel within ±8 of (7,4,15)
  - shadow a*/b*: -2 <= a* <= 14 and b* <= 0 (night: b* <= -5)
  - vignette 0.55 <= vig <= 0.80 (target 0.67; "fit once per shot with grade.py --fit-vig")
  - amber share <= 0.14 (his 0.07)
  - small glints spec >= 0.007 (his Pink .007, median .018)
  - clipped highlights % <= 2.5 (his median 0.9)
- L32-33 INFO line from grade_metrics.frame_metrics: Y' p50, sat mean, lit C* p90 (no gate).
- L34-38 if final.mp4 exists: runs `templates/scripts/short_qa.py <video> <folder>/qa` as subprocess; PASS if exit 0. (short_qa.py is outside my assignment.)
- L39 MANUAL line: puddles reflect lamps/sky, lamps warm, tarps read as cloth, paint chips on edges, fresh verifier + sound-off test (references/SCORECARD.md).
- L40 `RESULT: N still(s), M FAIL`. Note: exit code is always 0 (no sys.exit on fails).
This is for the 3D/ink look pipeline (night/day/golden presets), not the vector-2D/three.js film checks.

## tools/check_film.py (92 lines)
Purpose: automatic film gate for a RENDERED video (three.js animatic, Blender preview, or final). "Run it on every preview before CB sees it, and again on the final."
- Usage L5: `python tools/check_film.py <video.mp4> [--film episodes/<name>/film.json] [--words voice/words.json] [--out <folder>]`. Default out = `<video dir>/film_check` (L24).
- L19-21 imports tools/measure/film_motion as FM; film_plan as FP (if --film).
- L26-30 words: from FP.load(film)["_words"] (w, s, e), overridden by --words JSON.
- L31 gates file: `references/measure/gates_film.json` (G["gate"][k] = {pass:[lo,hi], warn:[lo,hi], text, target, fix}; G["metrics"][k] = {min,max} Rick's range). Thresholds for the camera group live in that JSON (not in this file) — another reader covers references/.
- L33 add(group,name,val,status,target,fix). L34 band(v,[lo,hi]) with None = open.
- L36 S = FM.series(FM.raw(video, <out>/motion_raw.npz)).
- L37-47 (with --film) sorts every detected cut: k = film fps / video fps; real cuts from `out/plan/camera_baked.json` frames where cut true; planned events = frames of moods, fx, kicks `at` + transitions (at - frames//2 (default 16) and at). Detected cut within ±2 film frames of a real cut = kept cut; within -3..+0.7*fps after a planned event = "flash" (not a cut); else kept as cut AND logged as an unexplained jump. S["cutm"] masks flash frames ±1 from speed numbers.
- L48 M = FM.analyse(S, words).
- L49-52 camera gates: for each k in G["gate"] present in M: PASS if in pass band, WARN if in warn band, else FAIL; target text appends "[Rick min-max]".
- Frame scan (L54-60):
  - frozen spans (camera and picture still 12+ f) = M["frozen_over_12f"]: 0 PASS, <=2 WARN, else FAIL.
  - travels longer than 7 s (from M["travels_over_3s"] with length > 7.0): 0 PASS, 1 WARN, >1 FAIL. ("a flowing move of 3-7 s is wanted since 2026-11-10; Rick's long travels reach 4.8-9.5 s")
  - one-frame flashes / A-B-A flickers: frame i where hd[i] > .18 and hd[i+1] > .18, neither is a cut, |hd[i]-hd[i+1]| < .5*hd[i], hd[i-1] < .05 and hd[i+2] < .05, and not near a planned event. 0 PASS, <=2 WARN, else FAIL.
  - picture jumps not explained by plan (with --film): 0 PASS, 1 WARN, else FAIL.
- Plan vs picture (L62-68, with --film): reads `out/plan/plan_report.json`; plan rest share = % of P["speed"] < 2; |plan - picture pct_settled| <= 12 PASS, <= 20 WARN, else FAIL. Plan gates with status FAIL count: 0 PASS else FAIL. Missing plan_report → FAIL "run tools/film_plan.py check first".
- Faces (L69-82, needs `out/plan/visibility.json` from the three.js kit render `node render.mjs film.json --visibility`): per frame, cast members with 0<=x<=1 and head_y<1 count as a face. Head centre hc = head_y + h/(2*heads_tall) (heads_tall default 2.9). 
  - first face <= 1.5 s → PASS else FAIL ("open on the hero")
  - longest stretch without a face <= 6 s PASS, <= 9 s WARN, else FAIL
  - head centres inside caption band 0.58 <= hc <= 0.76: % <= 3 PASS, <= 8 WARN, else FAIL ("Rick 2.7"; "captions sit at 60-74 % of the height")
  - missing visibility.json → WARN, face gates skipped.
- L83-92 writes `<out>/film_check.md` (table) and `film_check.json` (gates + numbers); prints MANUAL: sound-off test, three-point shot check, judge agent 8.5+ per panel; exit 1 on any FAIL.
Depends on film_motion.py, which reads frames through measure/vidio.py (ffmpeg pipe) and ffprobe.

## tools/check_views.mjs (70 lines)
Purpose: regression guard for the vector-2D CHARACTER VIEW RULES — renders reference characters in 4 views (front, 34, side, back) and pixel-compares with approved PNGs ("CB approved sheet v5 on 2026-11-10 03:32").
- Usage L6-9: `node tools/check_views.mjs` (compare, exit 1 on diff; writes `views_golden/_last_run/` + `_last_sheet.png`); `--update` re-makes approved pictures ("ONLY after CB has approved"); `--add cast:name [--sheet path/to/sheet.mjs]` draws a new character's 4 views into _last_run/ + `_added_sheet.png` for eye check.
- Run after any change to char2d.mjs, castkit.mjs, cast.mjs, memes*.mjs, bodies.mjs, puppets.mjs, poses.mjs.
- L13 paths: PKG = templates/vector2d_characters/code; KIT = templates/threejs_film; GOLD = templates/vector2d_characters/views_golden (rows.json lists characters {puppet, name, sheet?}, optional max_diff_pct, per-char allow_pct).
- L22-26 copies PKG *.mjs, PKG/sheets/*.mjs, KIT puppets.mjs + poses.mjs into an OS temp dir (mkdtemp `views_`), plus any per-character sheet; missing sheet → SKIP.
- L27-31 imports char2d, memes, memes2, memes3, bodies, cast, castkit, puppets; builds castIndex from every sheet's CAST export; P.initPuppets(...).
- L33 Playwright chromium: import 'playwright', else KIT/node_modules/playwright, else env PLAYWRIGHT_DIR or hard-coded `/opt/node-tools/node_modules/playwright`.
- L34 viewport 800x1500. L42 svg = P.svgFor({puppet},{view, dir:1, pose:'stand', face:'standard', ...}); background #cfd8e6; screenshot.
- L50-54 diff: pixel differs if the summed absolute RGB difference > 120; pct = diffs/(800*1500)*100 and bounding box.
- L55 PASS if pct <= c.allow_pct ?? cfg.max_diff_pct ?? 0.05 (%). (allow_pct for characters with lettering whose system font differs Windows/Linux.)
- L62-65 contact sheet 4 columns x 400x750 tiles + header row 60 px.
- L66 deletes temp dir. L69-70 RESULT PASS/FAIL, exit 1 if any bad.
Notes: writes into the skill's templates folder (_last_run/, _last_sheet.png); --update overwrites approved goldens.

## tools/film_plan.py (696 lines, 58 KB) — READ IN FULL
Purpose: "ONE film file, baked once, checked before anything renders." Turns `episodes/<name>/film.json` (shot blueprint + camera + acting + sound cues) into per-frame data that BOTH the three.js film and the Blender look pass read, and gates the plan against numbers measured on 24 of Rick's Shorts. Pure Python (math, json, hashlib, os, sys only) so Blender's Python can `import film_plan as FP`.

### CLI (L689-696)
- `python tools/film_plan.py check episodes/<name>/film.json` → bake + all gates + writes out/plan/*; prints each gate line + FIX; `RESULT: N FAIL, M WARN of K gates`; exit 1 if any FAIL.
- `python tools/film_plan.py bake episodes/<name>/film.json` → only writes baked files (plan_report with gates = []); prints `baked N frames -> out`; exit 0.
### Outputs (write(), L674-687) into `<film dir>/out/plan/`
- camera_baked.json = {fps, size (film.json "size", default [1080,1920]), stations (stations_table rows), frames (per-frame camera dicts)}.
- performance_baked.json = {who: [ {f0, f1, state{view, dir, pose, face, mouth, blink, prop, hand, pos, visible, [look, look_full, cling]}} run-length ] }.
- sound_events.json = sorted [{t (s, 3 dp), name, gain (default 0)}] from film.json "sound" [{at, name, gain}]. indent=1.
- plan_report.json = {gates: [...], speed: [px/f per frame, 2 dp]}.
- plan_report.md: "# Plan check: <title>", "Camera idea: **<camera_idea.name>**. <why>", "N gates: p pass, w warn, f fail. frames, s, takes", table | status | group: name | value | target | fix |.

### Constants (L22-28, L193-195)
- FPS 30; PXW,PXH = 720,1280 ("measuring size used by every motion number"); CORNER = 734.0 (zoom fraction/f → px/f at frame corner, "motion.md def A"); SETTLED = 2.0 px/f (under = camera "at rest"); CAPTION_BAND = (0.58, 0.76) of frame height.
- D = lead 5 (frames before a word station's word to arrive), hold 0.7 s, min_hold 0.45 s, travel_max 3.0 s, travel_min 0.35 s, lens 24.0 mm, sensor 36.0 mm, peak 26.0 px/f.
- REST_PX (rest drift px/f by framing) C 0.6, M 1.3, W 1.6, P 1.8, O 1.6 (default 1.4) — "under the 2 px/f rest line, above the 0.7 line that reads as frozen (Rick is dead still on only 9 % of frames)".
- TILES = 9 tiles: x centres (cx+0.5)/3, y in (0.16, 0.425, 0.885) — mirrors the pixel instrument (which masks the caption band).
- PUSH = 0.0015 (default creep: share of distance to aim per frame, ~3 % over 0.7 s). SEEN = 0.70 (instrument reads ~70 % of geometric background motion; "fitted on three renders of the example film, 2026-11-09").
- Coordinates: metres, Z up, Y forward (Blender). three.js converts (x,y,z) → (x,z,-y) (L16).
- Time values in film.json (L17, fr() L64-67): int/float = frame; ["word", n, offset_frames] = T(word, n) + offset; {"s": 1.5} = seconds.

### Functions in file order
- L31-39 vector helpers vsub/vadd/vmul/vdot/vlen/vnorm (zero → [0,1,0])/vcross/vlerp.
- L40-41 smoother(u): smootherstep 6u^5-15u^4+10u^3 (zero speed+accel at ends) — used for camera travels.
- L42-44 fast_in(u,k=3.2) = 1-(1-u)^3.2: character moves "60-70 % of the way in the first third, then a slow settle, no overshoot (Rick, measured)".
- L45-47 pct(v,q) linear-interpolated percentile.
- L48 fov_v(lens, sensor=36) = 2*atan(18/lens) deg ("Blender fits the sensor to the long (vertical) side"). 24 mm → ~73.7 deg.
- L49-50 rnd(key, lo, hi): deterministic pseudo-random from md5(str(key)) — so timing jitter is repeatable.
- L53-59 load(path): reads film.json; F["_dir"]; fps default 30; words file = F["words"] or "voice/words.json" relative to film dir (missing → []); each word gets `_k` = lowercased, punctuation-stripped; F["_end"] = fr(end) if "end" else round((last word e + 0.6)*fps), else 300.
- L60-63 T(F, word, n=1): frame of the n-th occurrence of word (start time s); KeyError if missing.
- L64-67 fr(F, t): time resolver (see above).
- L70-72 _basis(pos, aim, up_hint): forward/right/up; if |f.z| > 0.97 (top-down) up = world Y.
- L73-78 _catmull(pts, u): Catmull-Rom through points (via points) for travel paths.
- L80-106 camera_segments(F, tv_fix): for each take in F["takes"], each station s: _at = fr(s.at); lead = s.lead or D.lead (5 f) if station has "word" or a non-numeric at, else 0; _arrive = max(0, at - lead); _far = places[take.place].backdrop (default 12.0 m). Takes sorted by first arrival; first take starts at 0; take _f1 = next take's first arrive - 1 (or _end - 1). Travel frames into next station: want = nx.travel (default travel_max 3 s)*fps; hold = s.hold (default 0.7 s)*fps; tv = clamp(want, gap-hold) if gap-hold >= travel_min (0.35 s)*fps else min(want, gap//2) ("too tight: split the gap, the gate will flag it"); if nx has no "travel", capped at 3 s; tv_fix override. s._depart = next arrive - tv. Then _rest_motion per station. (d_aim at L88 computed but unused.)
- L108-130 _rest_motion(s, prev, first): rest is never parked. "loop": true copies first station's pos/aim/lens and sets ends=true (film ends on its first frame). Default: creep = PUSH, plus a sideways slide sized so backdrop drifts REST_PX[framing] px/f: fpx = 0.5/tan(fov/2)*1280; if far > 1.5*d (distance to aim) slide m = want*d*far/(SEEN*fpx*(far-d)) as arc round the aim (_slide_aim 0) else m = want*far/(SEEN*fpx) as a truck (_slide_aim 1). Slide direction = camera right, flipped to continue the way the camera came from (except loop). Station keys "creep" (overrides PUSH) and "drift" ([x,y,z] m/s; "drift_aim" 0..1) replace the default; "creep"/"drift" present → no automatic slide. "ends": true → pos/aim are where the rest ENDS (walked backwards).
- L132-137 _rest_pose(s, k): pos pushed toward aim by 1-(1-c)^k, plus slide*k (aim moves by slide*_slide_aim).
- L139-154 bake_camera(F): up to 3 passes of _bake; any travel whose peak screen speed > D.peak*1.08 (26*1.08 = 28.08 px/f) and whose next station has no explicit "travel" gets more frames: want = ceil(tv*pk/26), capped by room = gap - min_hold(0.45 s)*fps and travel_max (3 s). Then apply_clings, apply_looks. Returns (cam, takes).
- L156-182 _bake(F, tv_fix): performance baked first (F["_perf"]) so stations with "follow": <cast> truck with that character (offset × follow_k, default 1). Kicks: film "kicks" [{at, amp default 1.5}] → for 7 frames roll += amp*(1-k/7) alternating sign every frame, aim z += 0.012*amp*(…) alternating; frame marked kick for 8 f. Rest frames use _rest_pose; travel frames: u = smoother(...), pos = Catmull-Rom through [p0] + nx.via + [nx.pos], aim lerp, lens interpolated in log focal length, roll = lerp(s.roll, nx.roll) + nx.travel_roll*sin(pi u)^2 ("dutch only inside the move, back to level on landing"). Frame dict: f, kick, take (id or "t<i>"), place, backdrop, station index, state rest/travel, cut (first frame of each take after f 0), pos, aim (4 dp), up, roll (3 dp), lens (2 dp), fov_v, subject, framing (default "W"), shows (list).
- L184-191 project(c, P): world point → (x, y) fractions of frame (0,0 top-left) + depth z; None if z <= 0.02; applies roll.
- L196-206 _solve: Gaussian elimination with pivoting (4x4). L208-210 _smooth: Gaussian smoothing sigma 1.2, radius 4*sigma.
- L212-243 screen_speed(cam): emulates tools/measure/film_motion.py: projects backdrop points (at "backdrop" metres, default 12) through the 9 TILES between consecutive cameras, least-squares fits shift (tx, ty) + zoom (+ rotation term) per frame, smooths within each take, speed = SEEN * hypot(hypot(tx,ty), zoom*CORNER). Cut frames are zero. Docstring: "Checked against five measured renders of the example film: rest share within 10 points on all five; with close cameras ... the plan reads moving speeds low (median 2.6 against 4.6 measured, p90 18 against 24). Re-fit SEEN after a real episode. Under about 0.7 px/f here the instrument reads the camera as dead still (< 0.3 px/f measured)."
- L246-254 VIS / visemes(word): letter→viseme groups: mbp→MBP, fv→FV, l→L, wq→WQ, cdgkstnxzjryh→CDGK, ai→AI, e→E, o→O, u→U; consecutive duplicates merged; none → ["rest"].
- L256-331 bake_performance(F): per cast member with acts (F["acts"] sorted by at; each act has "who"). Docstring rules: "face swaps 0-3 f BEFORE the word (lead varies so it never reads as machine timing), the body pose follows the face by 1 f, a blink covers every face swap, blinks every 0.5-2.3 s for 4 f (half, shut, shut, half), never while that character talks, never inside a punch hold; mouths change every 2 f across quoted words; a landed pose is dead still (no idle motion); position changes are fast-in / slow-settle with no overshoot; walks move at a steady pace with a step cycle."
  - Initial state: view front, dir 1, pose stand, face standard, prop/hand None, pos = first act pos or [0,0,0], visible; figure visible only from first act frame if first act has "enter".
  - Act keys: at, lead (word-timed acts get rnd 0-3 f lead unless given), face, view, dir, pose, prop, hand, visible, look, look_full, walk_pose, cling, pos (+ walk bool, move_s default 0.5 s, linear), exit, say [i0, i1] (word indices in words.json), punch (+ punch_s default 1.0 s).
  - Mouths: for each word in say range, frames s..e talk; visemes spread across the word, 2 f per viseme unless more visemes than slots.
  - Moves: walk duration >= distance / walk_speed (cast "walk_speed" default 1.1 m/s); walk is linear with steps: pose "<walk_pose or 'walk'><0|1>" alternating every fps*0.27 ≈ 8 f ("Rick stride 1.07 head widths"); non-walk uses fast_in unless linear. New move starting mid-move starts from current position (fix 2026-11-10).
  - auto_view (film key) + walking → look = walk target, look_full.
  - Blinks (L318-325): marks at each face swap - 1, then every rnd 0.5-2.3 s; skipped if < 8 f after last blink, past end, any talk in the 4 f, or punch hold (unless covering a swap). Sequence half, closed, closed, half.
  - Run-length packed per character.
- L333-338 _pack(frames) run-length helper.
- L340-366 apply_looks(F, cam): "CB 2026-11-10: never squash a character; show the full silhouette from front, 3/4, side or back." For characters with "look" (world point, cast name, or "cam"): angle between facing direction and direction to the lens (XY plane). look_full/walking limits (28, 68, 125) deg → front/34/side/back; otherwise standing "cheated open" limits (28, 110, 150). 6 deg hysteresis between neighbour views only. dir = screen side faced for 34/side; front keeps dir; back dir 1.
- L368-399 apply_clings(F, cam): "a body cannot pass through a lever". Act "cling": "<solid name>" hangs the character on the rod's top end as seen on screen, on the lens side of the rod. Cast keys height (1.7), grip_h (default 1.3*height), heads_tall (2.9), grip_side (side hang "hang_s*" poses: hands beside head). Card tilts to face high/low lens (3 iterations). Grab eases in over 5 f; let-go eases back over 5 f.
- L401-407 perf_at(runs, f): binary search run-length state.
- L410-412 head_box: head centre = pos z + H - hh/2; hh = H/heads_tall; hw = hh*head_aspect (0.95).
- L414-426 _ev_val: place event value at frame (smootherstep between f0,f1; from/to scalar or list).
- L428-434 solid_seg: solid {"seg":[A,B]} fixed, or {"pivot","len","lean_deg":[d0,d1],"obj","place"} lever leaning toward -Y driven by place event obj (0..1).
- L436-466 pierced(F, cam, perf): PHYSICAL gate (quote: CB 2026-11-10 "the monkey body go through the lever many times ... a physical person can not do that"). Character = flat card facing lens; body half-width = cast body_halfwidth or 0.2*H (heads_tall > 2.4) else 0.34*H; top = 1.25*H for hang/reach/hold_up poses. A rod segment that crosses the card plane (within r, default 0.03) at a point with |u| < 0.8*hw and 0.02H < v < 0.97*top and in front of lens → hit. Returns {(who, solid): [frames]}. (inside_head L463 computed, unused.) Solids filtered by "place".
- L468-651 check(F, cam=None, perf=None): all gates. ok → PASS, else warn → WARN, else FAIL. Spans: rest = speed < 2 px/f, gaps <= 2 f merged, holds counted if >= 6 f; spans break at cuts. Live frames = non-cut. See gate table below.
- L653-672 stations_table(F, cam): one row per (take, station) read back from bake: take, station, place, word, at, arrive, depart, travel_out (frames), passes (true if never rests, "hold 0"), framing, lens, subject, shows. "the storyboard, the judge and Blender all use these frame numbers".
- L674-687 write(): see Outputs.

### film_plan.py check — EVERY GATE (value; PASS condition; WARN condition; else FAIL; target text)
camera:
1. at rest (< 2 px/f) % of live frames: PASS >= 30; WARN >= 21. "Rick median 32, range 6-58".
2. rests per 10 s (holds >= 6 f): PASS 2.2-4.5 (or > 4.5 if film < 30 s); WARN >= 0.9 (so > 4.5 in a long film = WARN). Target "aim 3 (Rick 3.1, range 0.9-4.7; the plan reads about 1 higher than the picture)". Fix for high: "station hopping: merge neighbouring stations and let ONE move flow through them".
3. rest length median s: PASS >= 0.6; WARN >= 0.45. "(Rick 0.62); one in ten >= 1.8".
4. longest travel s: PASS 3.0-7.0 or film < 30 s; WARN <= 9.5. (Rick long travels median 3.0, upper quarter 4.8-9.5.)
5. speed median px/f: PASS 2.0-6.1; WARN 1.55-8.1. "about 4 (Rick 4.1, middle half 2.5-6.1)".
6. speed p90 px/f: PASS 15-27.4; WARN 9.8-33.8. "about 23".
7. dead still (speed < 0.7 plan px/f) %: PASS <= 21; WARN <= 29. "aim 9 (Rick 9.3, range 1-29)".
8. speed peak px/f: PASS <= 60; WARN <= 90. "only passes and whips may exceed 40, for <= 10 f with motion blur".
9. cuts per 10 s: PASS <= 0.9; WARN <= 1.66. "aim 0.4 (Rick 0.4; CB: fewer cuts)".
10. tilt while resting deg (max |roll| on settled rest non-kick frames): PASS <= 0.5; WARN <= 1.8.
11. roll rate peak deg/f: PASS <= 1.1; WARN <= 2.4 ("Rick p99 1.08").
12. lens outside 16-55 mm on non-"O" frames %: PASS none; WARN < 5 % of frames. "about 24 mm = 73 deg tall".
13. travels that swing the view over 120 deg (horizontal heading dot < -0.5 between consecutive stations): PASS 0; WARN <= 1.
14. word stations not at rest on their word (any frame in at-1..at+2 not settled): PASS 0; WARN <= 1. "key nouns land with the camera at rest, 0-6 f before the word (CB's rule)".
framing (per frame the largest visible non-back head; head width w from projected head box; skipped if w < 0.04 or off frame):
15. first face s: PASS <= 1.5; WARN <= 4.5. "Rick median 0.0".
16-17. face on screen first 5 s / first 15 s %: PASS >= 50; WARN >= 34. "Rick 55-63".
18. longest stretch without a face s: PASS <= 6; WARN <= 9.
19. frames with a face %: PASS 45-68 (or > 68 if film < 30 s); WARN >= 23. "Rick 55, range 23-66".
20. head width / frame width median: PASS 0.20-0.40; WARN 0.16-0.52. "about 0.25". Fix: "a whole-body rest sits about 2.4 m from a standing adult at 24 mm".
21. head width p90: PASS <= 0.55; WARN <= 0.67.
22. whole-body rests (framing W, settled): figure height / frame height median: PASS 0.36-0.62; WARN 0.28-0.70. "about 0.45".
23. feet height (0 = top) median: PASS 0.78-0.97; WARN 0.70-1.0.
24. head centre height median: PASS 0.39-0.51; WARN 0.36-0.55. "0.45".
25. head centres inside caption band (0.58-0.76), % of ALL heads on screen: PASS <= 3; WARN <= 8. "Rick 2.7".
26. face frames with head cut by edge %: PASS <= 13; WARN <= 31.
27. face frames where whole body fits %: PASS >= 65; WARN >= 39. "Rick 68".
28. (group camera) at rest while a face is on screen %: PASS >= 40; WARN >= 25. "rest on faces, move on places and objects".
29. shot mix W/M/C/P/O % of time: PASS O <= 15 and C <= 10 and W >= 35; WARN O <= 25 and C <= 15. Target "whole body 45, medium 20, close <= 7, place 15, object insert <= 15 (Rick)". Framing codes: W whole body, M medium, C close, P place, O object insert.
30. world-led frames (P+O) %: PASS 22-45 or film < 30 s; otherwise WARN (never FAIL). "25-40".
31. medium shots %: PASS <= 28 or film < 30 s; else WARN (never FAIL). "about 20 ... the middle size is the dull one".
world:
32. places in the film: PASS >= 4 or film < 30 s; else WARN. "aim 5-8 at 55 s or more"; "an analogy or cutaway is a small 3D place, never a flat card".
33. share in most used light % (places[...].light default "day"): PASS <= 75 or film < 30 s; else WARN. "2-3 kinds of light per film (day, golden, morning, night, interior); the light changes at the turn of the story".
framing:
34. same framing on the same subject in a row (stations): PASS <= 3; WARN <= 4.
story (needs film.json "sentences" [{words:[first,last], subject, show[], nouns:[{word, n, at, show}], text}]):
35. sentences whose subject or show is on screen (cam subject/shows during the sentence) %: PASS >= 90; WARN >= 75. "Rick 91".
36. named nouns not on screen within ±0.5 s of their word: PASS 0; WARN <= 1.
   - if no sentences: gate "sentences table" = "missing" → WARN.
acting:
37. pose or face changes per 10 s on screen (all figures; key = pose (walk collapsed), face, view, dir): PASS >= 4; WARN >= 3. "Rick 4.5 on one figure, range 3-7".
38. longest fully frozen figure with a resting camera s (face on screen and camera settled the whole span): PASS <= 3; WARN <= 4.5.
39. held props without a hand (acts with prop and no hand): PASS 0; else FAIL (no WARN).
40. (only if film has "solids") frames where a solid passes THROUGH a character: PASS 0; else FAIL.
41. effects per 10 s (film "fx" count): PASS 1-2.5; WARN 0.5-3.5. "1-2, on the action noun or verb (Rick)".
42. mood (light/colour) changes per minute (film "moods" count): PASS >= 10; WARN >= 4. Target text says ">= 12 ... (Rick 13.7, range 3.9-15.5)" — NOTE mismatch: code passes at 10 while target text says 12.

### film.json keys read by film_plan.py (complete list from code)
top level: fps, end, words (path), title, camera_idea{name, why}, size, takes[{id, place, stations[...]}], places{<name>: {backdrop (m), light, events[{obj, f0, f1, from, to}]}}, cast{<who>: {height, heads_tall, head_aspect, body_halfwidth, walk_speed, grip_h, grip_side}}, acts[...], kicks[{at, amp}], fx[], moods[], transitions[{at, frames}] (check_film), sound[{at, name, gain}], sentences[...], solids[...], auto_view.
station: at, word, lead, hold, min_hold, travel, via[[x,y,z]...], pos, aim, up, lens, roll, travel_roll, creep, drift, drift_aim, ends, loop, follow, follow_k, framing (W/M/C/P/O), subject, shows[].

### Notes / possible bugs (film_plan.py)
- Gate 42 pass threshold (10/min) differs from its target text (">= 12").
- check() with an explicit cam uses camera_segments(F) without the travel fixes (only affects takes used for gates 13/14 via _at, which do not depend on travel).
- Unused variables: d_aim (L88), inside_head (L463).
- rnd() jitter is deterministic (md5), so re-bakes are reproducible.
- screen_speed is a model of the pixel instrument, calibrated (SEEN = 0.70) on the author's example film; docstring admits close cameras read low.
- Writes only inside `<film dir>/out/plan/`. No network, no subprocess.

## tools/fish_tts.py (48 lines) — DELETED 2026-12-16 (the user records the voice; notes kept for history)
Purpose: Fish Audio text-to-speech over the plain HTTP API ("no connector").
- L3 key: env FISH_API_KEY, else first line of `~/.fish_api_key` (docstring says %USERPROFILE%; code uses pathlib.Path.home()). Missing → exit with message.
- L4 usage: `python tools/fish_tts.py <text.txt> <out.mp3> [--voice ID] [--model s2.1-pro] [--speed 1.0]`.
- L5/L9 default voice RICK = "bf223ba8059343d6b32bc1cbe0b4a586" ("rick", CB 2026-11-14, goldrush) — a Fish Audio reference voice model id.
- L31-32 request body: text, reference_id=voice, format "mp3", mp3_bitrate 192, normalize True, latency "normal", prosody {speed, volume 0}.
- L33-35 POST `https://api.fish.audio/v1/tts`, headers Authorization "Bearer <key>", Content-Type application/json, **"model": <model>** header (default "s2.1-pro"). Timeout 600 s.
- L39-40 HTTPError → exit "Fish API <code>: <first 500 bytes>".
- L41-44 writes MP3 bytes to out (creates parent dirs); prints bytes, voice, model, speed.
Risky: paid network API with the user's key. The default voice id is labelled "rick" — if that is a clone of a real creator's voice, using it is an impersonation/consent concern (the bundle does not say how it was made).

## tools/pc_post.py (23 lines)
Purpose: post step of the Blender "look pass" on the PC: grade raw Blender frames with the locked grade, then lay the animatic's drawn overlay on top.
- Usage L1: `pc_post.py <look_dir> [--preset day] [--vig v] [--no-overlay] [--only f,f]`.
- L8 imports `templates/blender_look/grade.py` as G (outside my assignment).
- L10-13 post_one(raw, dst, preset="day", vig=None, ov=None): RGB float → G.grade(a, preset, vig) → RGBA; if overlay PNG exists, LANCZOS-resized to frame and alpha-composited; saved as RGB. "used by the film render driver".
- L16-23 main: inputs `<look_dir>/raw/f_#####.png` (frame number = name chars 2-7); overlay dir = `<look_dir>/../../overlay/o_#####.png` (i.e. episode out/overlay: "effects, lens glints, transitions, captions"); outputs `<look_dir>/graded/f_#####.png`. --only = comma list of frame ints.

## tools/pc_sheet.py (10 lines)
Purpose: labelled JPEG contact sheet for an eye check.
- Usage: `pc_sheet.py <out.jpg> <cols> <tile_w> <files...>` (args may be globs). Tile height keeps first image aspect. Label = file stem drawn yellow (255,255,0) at (6,6) with PIL default font. JPEG quality env SHEET_Q (default 84).

## tools/refresh_installed_skill.py (23 lines)
Purpose: copy the master SKILL.md into the user's installed Claude Code skill and install the agents. "Run after EVERY change to SKILL.md or agents/".
- L7 DST = `~/.claude/skills/cartoon-3d-short/SKILL.md` (the installed skill name is "cartoon-3d-short"). Must already exist (L11 reads it; frontmatter is kept from the installed file).
- L9 first runs tools/slice_rules.py via subprocess (check=True) ("CB_RULES section 11, T1").
- L12-15 body = master after frontmatter; rewrites relative paths `templates|tools|references|library|episodes|rick-shorts|agents|rules/` to absolute ROOT paths; links `](WORKFLOW|DENSITY_RULES|HANDOFF|FILE_GUIDE|CINEMATOGRAPHY|CB_RULES.md)` to absolute (spaces as %20).
- L16-17 prepends note "This is an installed copy ... Do not edit this file" and writes DST.
- L19-23 copies every `agents/*.md` to `~/.claude/agents/` with paths made absolute (and `CINEMATOGRAPHY.md`, `SKILL.md` backtick refs absolutised) — "so the camera-director and storyboard-judge agents can be called from any folder".
Risky: WRITES OUTSIDE THE SKILL FOLDER into the user's Claude config (~/.claude/skills and ~/.claude/agents), overwriting same-named agent files. Crashes if the installed SKILL.md does not exist (no first-install path).

## tools/slice_rules.py (72 lines)
Purpose: cut CB_RULES.md into one short rule file per department ("a helper reads 5-15 k tokens instead of the whole book (32 k) plus SKILL.md (43 k)"). Rule from CB 2026-11-15.
- Usage: `python tools/slice_rules.py` → writes `rules/dept/<department>.md` and `rules/dept/INDEX.md` (GENERATED; never edit).
- L11-17 splits CB_RULES.md at `## ` headings; keys: "RULE NO. 1"→R1, "HARD RULE NO. 2"→R2, numeric sections (e.g. 6b) by number, else first 20 chars of title.
- L18 CORE = R1, R2, 11 (lean pipeline and token rules) in every slice.
- L20-39 DEPT map (whole sections owned; regex that pulls single rules from other sections by their first 140 chars):
  writer [1,2] script|voice|narrat|hook|word count|caption; rick-researcher [6b] reference|rick's frame|study; set-builder [2,3,8] set|world|place|prop; props-hero [2,3,8] prop|hero object|held|grip; background-painter [3] sky|cloud|backdrop|background|haze|horizon; 3d-designer [3,8] blender|material|model|texture; character-artist [4] character|costume|cast|view|hat|hair; animator [2,5,10] pose|move|motion|acting|face|feet|hand; camera-director [2,6,6b,10] camera|lens|shot|frame edge|close-up|take|transition; lighting-director [3] light|shadow|colour|color|grade|saturation|night|dusk|dawn; vfx-artist [6] effect|vfx|dust|spark|glow|smoke|highlight|impact; sound-designer [] sound|sfx|music|mix|loud|ambien|voice; look-finisher [8] blender|runpod|render|material|lock; editor-compositor [7] caption|grade|join|cut|blend|loop|export|final; storyboard-judge [7] judge|score|proof; studio-director [7] judge|proof|gate|before cb; stretch-builder [2,6,10] pose|move|motion|camera|close-up|frame edge|render|sheet|prop|hit; lead = all sections.
- L40-49 rules_of(): a rule = a top-level line starting "- ", "N. ", "**" or a capital letter, plus indented sub-lines.
- L50-67 writes each slice with header "GENERATED <date> ... do not edit" + core + owned sections + "## RULES FROM OTHER SECTIONS THAT NAME YOUR SUBJECT".
- L68-72 INDEX.md table: department, bytes, ~tokens (bytes/4), % of master; also printed.
Writes only inside the skill folder (rules/dept/).

## tools/token_report.py (75 lines)
Purpose: tokens and working time of a film per helper (CB_RULES section 11, T9). "Reads Claude Code's own session files; nothing is sent anywhere."
- Usage: `python tools/token_report.py [<session id>] [--until 2026-11-14T19:26+07:00]`.
- L9-11 PROJ = `~/.claude/projects/<skill ROOT path with : \ / space → ->`; newest *.jsonl if no id.
- L17 sums input_tokens, cache_creation_input_tokens, cache_read_input_tokens, output_tokens per unique assistant message id.
- L19-26 human(): a typed user message (not meta, not tool_result, not starting "<" or "[SYSTEM", no task-notification/hand-back).
- L44-47 working time: lead-session gaps that end with a human message are excluded (waiting for the user).
- L48-60 subagents from `<PROJ>/<sid>/subagents/*.jsonl` (+ .meta.json description); helper active spans broken at gaps >= 2700 s (45 min).
- L61-66 union of spans = working hours; wall = first-last timestamp.
- L68-73 prints TOTAL M tokens, re-read %, new reading, written; lead steps; helpers; wall h; working h; helper-hours; per-helper rows. Thresholds: helper > 60 M tokens → "<-- over 60 M: explain"; film > 450 M → "FILM OVER THE 450 M TARGET (CB_RULES section 11)".
- L74-75 writes `<PROJ>/<sid>.token_report.json` (inside ~/.claude/projects — outside the skill folder, but local only).

## tools/audio_level.py (141 lines) — NEW 2026-12-16, the one shared loudness module
- loudness(x) -> (integrated LUFS, max momentary) with BS.1770 K-weighting in numpy; measure(x)/measure_file(path) via ffmpeg ebur128 peak=true -> (I, TP); true_peaks (4x oversampled); limit(x, ceil -1.5 dB, 5 ms look-ahead, 80 ms release); master(x) -> -14 LUFS, true peak < -1 dBTP. Constants SR 48000, TARGET_I -14, CEIL_TP -1, LIMIT_AT -1.5.
- Imported by tools/voice_prep.py and tools/sfx_pick.py (and sfx_library.py for clip loudness). Nothing else in the skill has its own meter or limiter.

## tools/sfx_library.py (607 lines) — NEW 2026-12-16, free SFX cache and online fetch
- Cache /mnt/project-files/sfx_library (env RC_SFX_LIBRARY), cap 300 MB, index.json with per-clip analysis (length, loudness, hit or bed region).
- Sources, no key or account, CC0/public domain only: Openverse API (source freesound, files from cdn.freesound.org), Wikimedia Commons API (files from upload.wikimedia.org; licence must read CC0 or public domain; music and speech files dropped), optional Kenney CC0 packs (`python tools/sfx_library.py kenney`, preview montages skipped). On HTTP 429 a source pauses (Openverse 1 h, Commons 15 min). Downloads only https on the source's own file host.
- Commands: status, search, prune, kenney.

## tools/sfx_pick.py (362 lines) — NEW 2026-12-16, the picker and THE mixer
- `plan <episode>`: reads out/plan/sound_events.json + voice/words.json, ranks cached clips by name match (sound words weigh 2x), fetches online only when nothing good is cached, writes sfx_plan.json + sfx_plan.md (cue sheet with what and why). Score >= 0.67 good, < 0.34 left missing rather than a wrong sound. Beds skip short hit clips.
- `render <episode>`: one-shots 3.5 LU under the voice's speaking loudness (clip max momentary), beds 13 LU under (integrated), 4 dB dip under every word (30 ms ramp from 15 ms early), gate -45 dB under each clip's peak (raised clips don't raise hiss), bed layers per place with 0.45 s blends, equal-power pan, master via audio_level -> stem_sfx.wav, mix.wav (24-bit), levels logged.
- `search <words>`: try a query by hand.
- 2026-12-16 Part 5 (now 544 lines): `--via colab` on plan/search runs the online part on the user's Colab (`fetch` command there, results merged into the same cache, quota in quota_colab.json); a place keeps its bed, one-shots repeat only when nothing else fits. sfx_library.py (621 lines): Openverse search no longer limited to category sound_effect (ambiences now found).

## tools/voice_prep.py (31 lines)
[2026-12-16 Part 3: now 108 lines; its own loudness/limiter code moved to tools/audio_level.py, which it imports.] [2026-12-16: rewritten (about 190 lines). It now also raises the voice to -14 LUFS with true peak under -1 dBTP before the trim, writes 24-bit, and adds a "loudness" block to voice_gates.json. Line refs below are for the old file; see CHANGES_2026-12-16.md.]
Purpose: voice prep (copied from the baboon-signalman episode 2026-11-13): trim silence, speed up, word times, voice numbers.
- Usage: `python tools/voice_prep.py <raw.mp3> <tempo> <out_dir>` → `voice.wav`, `words.json` [{w, s, e}], `voice_gates.json`.
- L9-10 ffmpeg filter chain: silenceremove start (threshold -42 dB, start_silence 0.05); every pause > 0.28 s shortened to 0.18 s (stop_threshold -42 dB); `atempo=<tempo>`; reverse/trim trailing silence keeping 0.25 s; output 48 kHz mono WAV. "Never time-stretches beyond atempo; keeps breaths."
- L11-16 faster-whisper `WhisperModel("small.en", device="cpu", compute_type="int8")`; audio decoded by ffmpeg to 16 kHz s16le ("the PC's PyAV does not match faster-whisper 1.2.1"); transcribe word_timestamps=True, beam_size=5, vad_filter=False. (First run downloads the small.en model from the internet.)
- L17-18 words.json: w stripped, s/e rounded 3 dp.
- L19 duration via ffprobe.
- L20-29 voice_gates.json numbers (NO pass/fail thresholds in this file): duration_s, words, words_per_s_overall, words_per_s_talking (talk = sum word durations + gaps < 0.12 s), sentence_gap_median (gaps after words ending . , ? ! "), longest_gap, gaps_over_0_5 (count), pause_share_pct (gaps >= 0.12 s / dur), tempo, transcript.
- External: ffmpeg, ffprobe, faster_whisper, numpy. Note: ffmpeg atempo per-filter range is limited (0.5-2.0 on older ffmpeg; 0.5-100 on newer).

### Bundle completeness checks done for the tools above (ls from S)
- [Lead correction: views_golden/ incl. rows.json is shipped in the second zip, RicksClips_V1.1_2_character_views; it only looks missing when part 1 is read alone.] Formerly noted as missing: `templates/vector2d_characters/views_golden/` → tools/check_views.mjs would fail (L17 reads rows.json and throws). Present: templates/vector2d_characters/{README.md, VIEW_RULES.md, code/ (+ code/sheets/sheet01-10.mjs ...)}, templates/threejs_film/{puppets.mjs, poses.mjs, render.mjs ...}.
- MISSING: `episodes/` (no example episode folder), `references/video references`, `references/scripts`, `references/frames`, `references/remeasure/data/frames_pass.json`, `references/remeasure/cine_2026-11-09/scripts/cine_raw.py` (film_motion.py says it was copied from there, so not needed).
- PRESENT: references/measure/{gates_film.json, gates_cine.json, gates_3d.json, gate0_cam.json, quality_night.json}, references/reports/motion.md, templates/scripts/short_qa.py, templates/blender_look/grade.py, CB_RULES.md, SKILL.md, agents/, rules/dept/, library/.

---

## tools/measure/ (17 files) — the pixel instruments
Common: all read images/videos with PIL/numpy/scipy; vidio.py shells out to ffmpeg. No network. Each file is a CLI that prints JSON; most write only a --json file the user names.

### measure/GATE0_RESULTS.md (44 lines)
"Gate 0: toolkit calibration against the reference reports (2026-11-04). Rule: a tool may judge our frames only after reproducing the reports' numbers on reference material."
- cam_track.py PASS on 3 videos (Slot Machines, Painkillers, Brain Zone) vs motion.md §2.1 ranges (20 videos): hold % 1-27 (9.2/1.2/11.0); move % 34-94 (74.6/94.8/53.1); speed median px/f 1.3-12.9 (5.4/14.1/2.4); p90 9.7-29.4 (23.0/33.7/19.9); move peak median 13.7 (5.9-24.6) (20.2/22.8/11.2); attack/release ~10/~10 (12/15, 6/7, 6/8); quiet-zoom active ~70 % (72.4/87.6/61.5); push-in share ~83 % (85.3/95.4/86.5); HF residual 0.05-0.29 px (0.21/1.02/0.14). "2 of 3 videos inside every range"; Painkillers is the extreme fly-through. Saved references/measure/gate0_cam.json.
- grade_metrics.py PASS: day-heavy video "Why the Second Draw Always Wins": lit C* p90 54.8 (ref ~55), black point (33,16,25) vs (35,19,20), sat mean 0.468 (0.465), Y'p50 0.438 (all 0.449; day 0.571), corner/centre 0.81 (0.86), dark b* -6.1 violet shadows. Night videos Y'p50 0.15-0.35. Saved gate0_grade.json.
- ink_scan.py PASS: edge-ink coverage 26 frames/14 videos mean 43.2 % vs report 45.1 %.
- blur_fit.py PASS with bias: synthetic sigma 3.0→3.43, 6.0→6.35, 1.5→2.16; accurate in DOF band 2-8; overestimates ~0.3-0.5 at tiny sigmas; sharp baseline p10 0.25 vs report 0.33. "Use it for DOF on/off and magnitude class, not sub-pixel claims."
- head_fit.py FUNCTIONAL with caveat: needs hat-free crops (hatted 0.72-0.73 H/W vs report 0.93 bare median). "For our own cast, measure the toon.ts design canvas directly".

### measure/vidio.py (39 lines)
Shared I/O. CAPTION_BAND = (0.635, 0.755) of height ("grade.md: rows 650-706/960 + margin"). frames(path, w=360, h=640, fps=None, gray=True, start, dur): ffmpeg `-vf [fps=..,]scale=w:h -f rawvideo -pix_fmt gray|rgb24` piped, yields float32 0..1. caption_mask(h): row mask False in the band. luma(rgb): Rec.709 0.2126/0.7152/0.0722.

### measure/film_motion.py (98 lines) — THE camera instrument used by check_film.py (and modelled by film_plan.screen_speed)
"the same instrument that measured Rick's 24 Shorts". Raw pass copied from references/remeasure/cine_2026-11-09/scripts/cine_raw.py; statistics from episodes/card-maker-ban/analysis/motion.py (neither in bundle; copied here).
- Usage: `python tools/measure/film_motion.py <video.mp4> [words.json]` → prints analyse() JSON.
- L11-12 FPS 30, SET 2.0 px/f, CORNER 734.0; KEEP rows mask H rows 406:484 (of 640) = 0.634-0.756 caption band.
- L14-16 gs(): Gaussian smoothing sigma 1.2.
- L18-37 raw(video, cache): per frame at 360x640 gray: 32-bin luma histogram (caption masked), mean |dx|, |dy| gradients; per frame pair: cam_track tiles + phasecorr per tile + fit_similarity → (tx, ty, zoom a, roll b, median peak, residual). ffprobe reads r_frame_rate; k = round(30/fps) (a 15 or 10 fps animatic is scaled to 30 fps units). Cached npz if newer than video.
- L39-52 series(z): motion divided by k; hd = sum |Δhist|; cut where (hd >= .5 and hd >= 3*local median + .05) OR (hd >= .22 and hd >= 4*med + .05 and peak < .06); bad = cut or peak < .04 → motion zeroed; path cumsum ×2 (→720 px) smoothed; speed = hypot(hypot(vx, vy), vz*734). whip0 = not cut and (speed >= 40 or (peak < .04 and gradient anisotropy > 2.2)). Returns n, sp, vz, vr, cut, cutm (cut ±1), whip0, hd, fps.
- L54-71 spans(m, merge).
- L73-94 analyse(S, words): dur, cuts_10s, p50, p90, peak, pct_hold03 (sp < .3), pct_settled (sp < 2); holds = spans sp < 2 merged over 2 f, length >= 6 f → holds_10s, hold_p50/p90/max; travels = spans sp >= 2 → travel_p50/p90/max; travels_over_3s [[start s, len s]] (len > 3 s); frozen_over_12f = spans where sp < .05 AND hd < .002 AND not cut, >= 12 f ("camera AND picture fully still: reads as a freeze"); with words: words_per_s, settled_at_longword (% of word onsets of words with >= 5 letters where sp < 2); roll_rate_p99 (deg/f), roll_drift_deg (ptp of integrated roll); whips_min (whip spans >= max(2, 3/k) f per minute); zoom_peak_p90 (zoom events: |vz|*100 >= .3 %/f merged 3 f, total >= 15 %). Gate bands for these names are in references/measure/gates_film.json (another reader).

### measure/cam_track.py (169 lines)
Camera grammar measurement (references/reports/motion.md §1). W,H = 360,640; tile ROWS (0.03-0.29), (0.29-0.56), (0.80-0.97) × 3 columns (captions excluded); CORNER_720 = 734 (= hypot(360,640) at 720p).
- tiles(img) L23-31; phasecorr(a,b) L34-52: Hann-windowed FFT phase correlation, parabolic sub-pixel, returns motion of b vs a + peak; fit_similarity(d, cts) L55-73: robust LS of d = t + a*(p-c) + b*perp(p-c), 2 iterations rejecting tiles with residual >= max(2.5*median, 0.75), fallback if < 5 tiles kept; gauss_smooth sigma 1.2.
- analyze(path) L83-156: cut = peak < .04 or shift > 120 px; speed classes hold < 0.3, drift < 2, move >= 2 px/f; bursts = local maxima >= 6 px/f in ±4 f, min separation 8 f; attack/release walk to 10 % of peak, stops when speed rises 2 frames in a row, cap 60 f; quiet-frame zoom (translation < 2): active if |zoom| >= 0.05 %/f, push-in share; HF residual = |raw path - smoothed| median. Stats keys: frames, cut_frames, hold_pct, drift_pct, move_pct, speed_median, speed_p90, moves_per_10s, move_peak_median, move_peak_p25_p75, attack_median_f, release_median_f, quiet_zoom_active_pct, quiet_zoom_pushin_pct, quiet_zoom_rate_median, hf_residual_median_px.
- Docstring targets per video (20 shorts): hold 1-27 %, median speed 1.3-12.9, p90 9.7-29.4, move peak median 13.7 (p25 5.9, p75 24.6), attack ~10 f, release ~10 f, quiet-zoom ~70 % (83 % push-in, median 0.14 %/f), HF residual 0.05-0.29 px.
- CLI `python cam_track.py <video...> [--json out.json]`. L15 sys.path hack uses "." when not on Windows (so importing vidio depends on cwd unless imported via film_motion which sets sys.path).

### measure/blur_fit.py (105 lines)
Depth-of-field (references/reports/depth.md §1.1). Resize to 720 wide; Sobel edges above max(0.25, p98); up to 4000 edges (seeded rng 0); profile ±12 px across edge fitted with a + b*ESF(sigma) over 28 sigmas exp-spaced 0.25-16; keep if rel RMS <= 0.07 and range >= 0.08; per 40 px tile p30 of sigmas (>= 3 fits). Output: edges_fit, sharp_baseline_p10, sigma_median, tile30_median, tile30_p90, pct_tiles_blurred (tile30 > 1.2), note "R@1080p ~ 3 x sigma720". Reference: sharp baseline p10 0.33 (IQR 0.30-0.37); DOF backgrounds CU 4.2, MS 4.0, FS 2.7, WS 1.9; foregrounds 3.7-7.8. CLI `blur_fit.py frame.png ... [--nocaptions] [--json out]`.

### measure/cine_look.py (62 lines) — CINEMATIC LOOK gate (CB 2026-11-10)
Measures a rendered film or stage-9 look frames against five of Rick's films (Railroads, Roller Coasters, Drivers, Pink Prison, Storm Oil; references/remeasure/compare_2026-11-10). Checks vignette, shadow tint, haze, sky vs ground, fine surface detail, glints, lit colour strength, sharpness, light change across film.
- Usage: `python tools/measure/cine_look.py <video.mp4 | folder | frames...> [--interior] [--out <folder>]`. Video sampled 1 fps at 540x960 JPEG q2 into `<out>/frames/` (old *.jpg there DELETED first, L46). --interior skips gates with "exterior": true (haze, sky vs ground).
- L18-24 extra(rgb): caption band 0.62-0.78 masked; dark = share Y < .2; top_bot = mean Y top third / mean Y bottom 20 %; sharp = median over 24 px blocks of std(Y - gauss1.5)/std(gauss3 - gauss8) where coarse > .012; L mean (Lab).
- L26-38 measure(): skips frames with mean < .02 (black); per frame vignette (corner_over_centre), shadow_b (dark_bstar_mean), Ymean, haze (quality_metrics haze_masked), hf (hf_surface), spec/litC/clip (look_3d), + extra; medians; with >= 10 frames also L_spread (std of L across film) and dark_p90.
- Gates and bands from `references/measure/gates_cine.json` (gate{k:{pass, warn, text, target, fix, exterior}}) — another reader covers that file. PASS/WARN/FAIL as in check_film. Writes `<out>/cine_look.md` + `cine_look.json`; exit 1 on any FAIL.

### measure/cluster_stats.py (71 lines)
Per-light cluster medians of "OUR film" stills vs reference clusters (grade.md, every 15th frame). Usage `cluster_stats.py <stills_dir> <prefix>` (files `<prefix><frame>.jpg`). HARD-CODED to one old film: GOLDEN = frames 1303-1735; SKIP windows around frames 130±4, 1134±8, 1303/1411/1620/1735/1863 ±10. REF day: Yp50 0.571, Yp5 0.205, noink_p5 0.234, noink_p50 0.583, Ymean 0.558, sat_mean 0.439, litC_p90 55, corner 0.86, edge_ink 45.1; golden: Yp50 0.516, Yp5 0.180, noink_p5 0.211, noink_p50 0.526, Ymean 0.508, sat 0.459, rest same. Writes `<dir>/<prefix>cluster.json`. (One-off leftover; not general.)

### measure/density_check.py (63 lines, CRLF) — DENSITY + QUALITY gates G1-G7 per still (used by check_episode.py)
Docstring: CB 2026-11-07 "maximum density, no empty space, maximum details for the whole world". Usage `python density_check.py [--style 3d|ink] [--night|--day] [--aerial] img... [--json out.json]`. Default style 3d ("the LOCKED LOOK, no world ink"; thresholds from 193 frames of his 3 newest videos, references/measure/gates_3d.json: medians, G4 = p10-p90 band, G6 noise = p75). Default night unless --day.
- style 3d thresholds T3D (L25): night: G1 edge >= .141, G2 shapes >= 783, G3 empty <= 18.8 %, G4 lit C* p90 26.3-61.7, G6 hf <= .569 and lc >= 1.508, G7 haze_masked >= 6.22; day/other: edge >= .14, shapes >= 702, empty <= 14.6 %, C* 24.7-72.1, hf <= .614, lc >= 1.364, haze_masked >= 12.08. G5 layers == 3 (both).
- style ink thresholds: G1 >= 0.086, G2 >= 736, G3 empty == 0 % (aerial <= 2 of 54 cells = 3.7 %), G4 C* p90 night 52-68 / day 45-65, G5 == 3, G6 hf <= 0.343 and lc >= 1.10, G7 haze_lift >= 3.2.
- check() L30-51 returns {gate: (values..., bool)}; target_text() L26-28.
- **Diff vs density_check.pre-quality.py (43 lines, LF):** the pre-quality version had only G1-G5 with the ink thresholds (no --style, no T3D, no quality_metrics import, no G6/G7, no target_text), printed "n/5 PASS"; G3 docstring said "== 0 (wide aerial: <= 2)". The current version adds: G3 3d text, QUALITY GATES docstring (G6, G7), STYLES docstring, `from quality_metrics import metrics as qm`, T3D dict, target_text(), style param and 3d branch, G6/G7 in the ink branch, --style CLI parsing (and excludes the style word from files), "n/len(g) PASS". Line endings differ (CRLF vs LF). Nothing else changed.

### measure/detail_density.py (50 lines)
At 540x960, caption band 0.62-0.78 masked: edge_density = share of pixels with Sobel(luma)/4 > 0.08; regions = flat-colour regions >= 30 px after 32-colour median-cut quantise; fine_regions = 30-600 px. --validate: flat frame and 40 px checkerboard.

### measure/empty_space.py (48 lines)
540x960, 6x10 grid (90x96 cells), caption rows masked (rows whose span lies within 0.60-0.80). Cell EMPTY if edge density (Sobel/4 > 0.08) < 0.02 AND luma std < 0.035. Outputs empty_pct, max_empty_run (largest 4-connected block), layers = number of frame thirds with edge density >= 0.03, thirds_edge. --validate: flat + noise.

### measure/grade_metrics.py (112 lines)
Colour/tone (references/reports/grade.md §1). srgb_to_lab() L21-29 (D65). frame_metrics(rgb, mask_captions=True) L32-71: caption rows removed; ink mask = 7x7 grey closing - Y > 0.12 and Y < 0.30; HSV-style sat where V > 0.15; lit = L* 40-85 non-ink; black point = mean RGB of darkest 0.5 % (×255); vignette corner (r >= 0.9) / centre (r < 0.3); dark b* mean (Y < 0.3 non-ink). Keys: Yp{1,5,25,50,75,95,99}, Ymean, noink_p5, noink_p50, sat_mean, sat_p50, litC_p50, litC_p90, black_point, corner_over_centre, dark_bstar_mean, ink_pct. agg() medians. CLI: `grade_metrics.py video.mp4 --every 15` (540x960 RGB) or stills (downscaled to 960 high), --nocaptions, --json. Reference day targets: Y'p50 0.571, non-ink p5 0.234, p99 0.967, lit C* p90 ~55, black point ~(35,19,20), corner/centre 0.86; per-video lum mean 0.43-0.54, HSV sat 0.38-0.65.

### measure/head_fit.py (51 lines)
Head shape from a crop of ONE pale cartoon head: resize to 400 wide; bright = Y > 0.62 and sat < 0.45; largest blob, closed, holes filled. Outputs H_over_W (ref front median 0.93; "ours was 1.17"), chin_taper (width at 80 % down / max width), crown_point (width at 10 % / at 30 %), asym (|centroid - bbox centre| / W, ref ~+0.10), blob_px.

### measure/ink_scan.py (101 lines)
Ink lines (references/reports/outlines.md §2). Load at 960 high. frame_mode: dark thin strokes (7x7 closing - Y > 0.12 and Y < 0.35); strong edges on closed image > max(0.35, p97); edge_ink_coverage_pct = share of strong edges within 2 px of a dark stroke (ref 45.1 %, "ours was 33.4 %"); dark_stroke_pct; stroke_core_luma_median. scan_mode(--scan x0 y0 x1 y1): 5 px perpendicular average, 0.25 px steps; present if depth > 35 % of bg; FWHM and EW (dip area / (bg - 12/255)) scaled ×2 to 1080. Targets @1080: world lines EW ~3 px (depth jumps 3.1, silhouettes 3.0, creases 2.2), core near-black; character ink plum ~4.6 px. Note L95 computes scale_to_1080 but L99 passes 2.0 literally.

### measure/look_3d.py (40 lines)
3D world-style look numbers (same formulas as references/remeasure/3d_2026-11-08/scripts/look.py, rewritten without cv2). Docstring usage says "measure_v3.py" (wrong name). m(f): resize to 1080x1920 (BOX), caption band 0.64-0.76 masked; Y = Rec.601 weights; Ymean; litC50 (median C* where L > 50); shadow_ab (median a*, b* where .06 < Y < .3); black = mean RGB of darkest 1 %; vig = mean of four 12 %-wide corner squares / centre box (35-65 % H, 30-70 % W); textured = share of 16 px blocks with std(Y - gauss3) > .015, flat = < .004; spec = share of pixels whose white top-hat (disk 9) > 50/255; clip_pct = % y > .97; amber (hue 20-70 deg), blue (165-255), red (<20 or >=320) shares among S > .25, Y > .12. Printed targets: Ymean .46, litC50 21, shadow_ab +6/-8, black 7,4,15, vig .67, textured .39, flat .48, spec .018, clip .9, amber .07, blue .58.

### measure/quality_metrics.py (74 lines)
"full is not fine". 540x960 luma, caption 0.62-0.78 masked. surface pixels = not ink (no pixel < 0.07 within 2 px) and Sobel/4 <= 0.08. hf_surface = mean |Y - gauss1.0| ×100; lc_surface = mean 7x7 local std ×100; haze_lift = (p10 far band rows 28-50 % - p10 near band rows 80-100 %) ×100; haze_masked = same with big dark blobs (>= 0.4 % of frame, darker than max(.04, .65×far median)) removed from far band ("an aircraft, a wall in shade are not distance"); far_contrast; surface_share. Percentiles need > 200 px else NaN. `--reference` mode rebuilds references/measure/quality_night.json from references/remeasure/data/frames_pass.json + references/frames/ (both MISSING from bundle → that mode cannot run; would overwrite quality_night.json).

### measure/script_stats.py (67 lines)
Per-episode transcript stats → writes `references/reports/script_stats.md` (overwrites). Reads references/scripts/*.txt + durations of mp4s in "references/video references" via ffprobe (both MISSING from bundle → crashes/empty; min() on empty list would raise). Measures words, duration, w/s, hook words (first sentence), "You see" position %, median sentence length, question count. Claims compared: w/s 3.5-4.1 median 3.7; hook 10-16 words; "You see" in 14/20.

---

## tools/frame_checks/ — automatic per-frame geometry checks on the live three.js scene (CB_RULES 11d)

### frame_checks/README.md (51 lines)
- L3: tests what CB had to write by eye on the armor film: figure cut by side of picture, head/hat cut by edge, head behind/inside the set, feet not on the step; since 2026-11-15 (goldrush final v2) BODY INSIDE FURNITURE (CB_RULES 5). Reads the live three.js scene (camera, every character card, every set mesh). "**A version with a FAIL is not sent to CB.**"
- L8 run: `node tools/frame_checks/check.mjs <film.json> [--frames a-b] [--puppets dir,dir] [--body-step 2] [--no-body] [--seat regex] [--debug]`.
- L11 needs `out/plan/camera_baked.json` (from film_plan.py check|bake).
- L12 writes `out/frame_checks.json`, `out/frame_checks.md`, `out/frame_checks/FAIL_<check>_<who>_f#####.jpg` (crop <= 400 px; red box = failed part; magenta = outside picture). `--out <dir>`.
- L13 console <= 40 lines worst first; exit 1 on FAIL, 0 otherwise, 2 if it could not run.
- L14 --puppets passed to kit; else film's `puppet_pkg`, missing vector2d_characters path replaced by kit's locked package.
- L15 time ~30-55 s for 260-360 frames (S1 whole with body checks 55 s; `--body-step 0` = rests only). ONE `render_gpu.mjs` process at quarter size; draw call off during scan.
- L19 frames checked: every frame of a CAMERA REST + frame 0 + last frame. Rest = >= 8 frames (`--rest-min`) in one place, plan state `rest`, camera moves < 1 % of subject distance per frame (`--rest-thr 0.01`). `--all-frames`, `--ignore-state`.
- L21 body_in_mesh also between rests every 2nd frame (`--body-step 2`), rows labelled `f10-60 move`; "walking is NOT an excuse".
- L23 one row per character, rest and check; number = WORST frame of the rest.
- L25-31 TABLE (thresholds):
  - head_cut: % of head WITH hat inside picture; FAIL under 97 % (and over 2 %; fully outside = no row); PASS 97-100.
  - body_side: % of figure width inside; FAIL when LEFT or RIGHT edge cuts and 15-85 % is left; bottom-edge cuts never reported; PASS under 15 (sliver) or over 85.
  - face_covered: of 3 rays (lens→head centre, lens→each eye) hitting set geometry first; FAIL head centre hit, or 2-3 rays, or head centre INSIDE a closed mesh; one eye only = WARN; PASS 0.
  - feet: cm between foot and nearest surface (+ floats, - inside); > 4 cm on one foot = WARN, both feet = FAIL; PASS within 4 cm.
  - body_in_mesh: % of body (neck to sole, drawn pixels) inside a solid set part; FAIL if >= 10 % of torso-hips-thighs inside (`--body-fail 0.10`) OR one part cuts >= 15 % of body width on a torso-hips-thighs row with >= 8 cm running on BEHIND the card (`--body-band 0.15`, `--body-behind 0.08`); under 4 bad frames = WARN; WARN also at 3 % inside or an 8 % cut.
- L33-38 method: head/hat/silhouette/feet from the drawing's alpha on the card that frame, through card world matrix + camera. face_covered ignores character cards, held3d props, props with held_by, see-through/additive materials, effect shaders, sky shells, names matching sky|dome|cone|beam|haze|fog|dust|glow|halo|smoke|spark|cloud|backdrop (`--skip "a|b"` replaces; code default also mote|rain|snow). body_in_mesh: every 3rd pixel neck→sole (~300-400 pts), boxes then oriented box then 2 rays along card normal (odd walls both ways = inside; counted if part reaches >= 1 cm both sides); torso-hips-thighs = upper 75 % neck→sole, legs lower 25 % counted separately; not counted: seat parts (`seat|stool|bench|saddle|sofa|couch`, `--seat`), parts only in bottom 6 % of figure, room shell/hill around whole figure. feet: card ground line under left/right foot; a surface at foot height within 25 cm sideways (`--foot-reach`) counts ("17 cm to the side"). MOVING IS NOT A FAULT (except body_in_mesh). FAIL lasting < 4 frames of a longer rest (`--min-bad`) shown as WARN.
- L40-49 Known limits: three.js stage only (Blender look pass changes unseen); character-covers-character not reported; drawn hop/tiptoe not a foot fault; lying pose → no head/feet rows; head found as kit head circle (best-covered within 1.6 radii); long thing over head within 1.2 radii counts as hat; held things known by held3d/held_by/name; inside-a-mesh only for single closed non-instanced meshes, skips a mesh containing the camera; slow move called rest is checked as rest; rest < 8 f not checked; seat by name only; 1 cm tolerance.
- L50-51 proofs: tests/ (three broken S1 copies; `node tests/make_tests.mjs` then `node tests/run_tests.mjs`); body_in_mesh proof copies in `episodes/continue-goldrush-from-handoff-md-section-0f-bui/out/checker_test/` (NOT in bundle); clean proofs `proof/s1_body/`, `proof/s5_dawn_body/`.

### frame_checks/STATE.md (46 lines)
Build state 2026-11-15, two rounds (round 2 = body_in_mesh).
- Built (L3-7): check.mjs, page_check.js, README.md, tests (make/run, head_top/side_half/in_cowl with sets, cast, baked plan, out/), last_run.txt; proof/s1/, proof/s5_dawn_108-262/. "Nothing was written into the film folders; no kit file was edited."
- Proven (L9-22): S5 dawn `final/armor-s5-payoff_dawn/film_dawn.json --frames 108-262`: 0 FAIL, 0 WARN, 21 PASS, 69 rest frames (man on ladder feet 0 cm on step_ladder_step_03 17-25 cm to the side; chief on briefcase -3.5 cm). S5 dawn 0-107 (unused): 3 FAIL. S1 `final/armor-s1-hook/film.json`: 3 FAIL, 2 WARN, 37 PASS, 168 of 356 frames — chief f184-205 head 30 % / body 50 % right edge (REAL by the rule; "lead decides"); chief f47-62 body 80 % right edge 12/16 frames (real but mild); WARN chief f298-331 head 92 %, body 75 %. False alarms fixed: slow travel counted as rest (plan state now used); hop/walk-ins (moving exempt); ladder "floating 60-90 cm" (25 cm reach).
- Broken copies all CAUGHT exit 1: head_top chief head_cut 23 % top+right f298-331 34/34; side_half chief body_side 49 % right f222-283 62/62; in_cowl mathematician face_covered 3/3, head INSIDE engine_push_rod_21 / engine_cylinder_21, front cowl_polished_band_03, f0 and f96-127; feet 46 cm inside cowl_rear_03.
- Time (L22): S1 whole 36-39 s (168 frames, scan 22-24 s); S5 dawn 108-262 22 s; whole 28-45 s; broken copies 45-55 s. ~6,300 set meshes, 34,000 instanced copies tested.
- Round 2 (L24-31): body_in_mesh from CB on goldrush final v2 ("his body is in the table", "the miner is in the table", "the woman ... is in the table"). Faults (read-only copies in E/out/checker_test/sN/, E = episodes/continue-goldrush-from-handoff-md-section-0f-bui): s2 frames 0-70 clerk in counter_top (f30-38 9/9, move runs 5/8 and 7/7; cuts 24-27 % width with 13-18 cm behind; worst f51 15 % inside); s5 frames 550-610 miner 11 % in counter_body, cut 18 % with 8 cm behind, 5/23 frames (f588); WARN 8 % f594-627; ALSO shopkeeper 77 % inside counter_body (card 85 cm into a 3.8 m counter) f550-627 40/40; s7 frames 100-140 seated customer in rst_date_table_top f136-145 5/5 (cuts 38 % with 24 cm behind); f100-135 move 3/17 WARN; seats exempt. Clean: S1 armor 28 body rows 0/0, old 42 rows identical, 55.5 s; S5 dawn 11 body rows 0 FAIL. in_cowl now also FAILs body inside cowl_rear_03 (59-100 %).
- Weak (L33-40): body thresholds tuned on 3 goldrush faults + 2 armor stretches (miner just over line 11 %, 5 frames); seat by name; other thresholds (head 97 %, body 15-85 %, feet 4 cm, reach 25 cm, 4-frame minimum) tuned on two stretches of ONE film; 25 cm reach can hide a foot 20 cm beside a step; inside-mesh proof from engine parts not cowl skin; walking behind a strut for a whole rest not reported; crops small (270x480); not run on S2/S3/S4/S5 night, lying characters, the cat.
- Open (L42-46): run body_in_mesh on all goldrush stretches; lead decides s5 shopkeeper 77 %; decide S1 flags; put command into builder's one-command cycle (CB_RULES 11d "owed tool"); possible next: character-covers-character, `--allow who:check:frames`, GPU slot lock `gpu_slot_1`.

### frame_checks/check.mjs (73 lines) — node driver
- L3 full CLI: `<film.json> [--frames a-b] [--puppets dir,dir] [--out dir] [--crops 12] [--scale 0.25] [--all-frames] [--rest-thr 0.01] [--rest-min 8] [--body-step 2] [--no-body] [--seat regex] [--debug]`; also used in code: --ignore-state, --no-crops, --skip, --head-full (.97), --foot-tol (.04), --foot-reach (.25), --min-bad (4), --body-fail (.10), --body-band (.15), --body-behind (.08), --software.
- L14 KIT = templates/threejs_film. L16 no film → usage, exit 2. L18 missing camera_baked.json → exit 2 with "Run: python tools/film_plan.py check ...".
- L22-24 rests: step(f) = 9 if place changes or cut; 8 if either frame's plan state not "rest" (unless --ignore-state); else (|Δpos| + |Δaim|)/max(.2, |pos-aim|) + |Δfov|/fov. Rest = run where step < THR (0.01) of length >= MIN (8).
- L25 --frames a-b (clamped). L26-28 rest frames + frame 0 "(first)" + last "(last)".
- L30-31 body-only moving frames every BSTEP (2) between rests, plus each run's last frame; flag 1 = body only.
- L36 heldNames from film.held3d[].obj and film.props{k: {held_by}} (regex-escaped).
- L37-40 cfg (passed to page as window.__FC): crops 12; skipName default `sky|dome|cone|beam|haze|fog|dust|glow|halo|smoke|spark|cloud|backdrop|mote|rain|snow`; headOut .02; headFull .97; bodyLo .15; bodyHi .85; faceEps .03 m; footTol .04 m; footReach .25 m; footUp .5 m; footDown 3 m; moveEps .002 m; minBad 4; bodyUpper .75; bodyLowSkip .06; bodyFail .10; bodyWarn .03; bodyBand .15; bodyBandWarn .08; bodyIn .01 m; bodyBehind .08 m; seatName `seat|stool|bench|saddle|sofa|couch`.
- L43-44 puppet package: film.puppet_pkg resolved from film dir; missing path containing vector2d_characters → LOCKED = templates/vector2d_characters/code.
- L45-48 writes temp `eval.js` = "window.__FC = cfg;" + page_check.js; spawns `node render_gpu.mjs <film> --frames <first> --scale 0.25 --seed 7 --no-captions --stills-dir <tmp>/still --eval <eval.js> [--puppets ..] [--software]` with cwd KIT (maxBuffer 512 MB).
- L49-52 result = stdout line starting `eval {` (JSON); none → exit 2 with tail of output; page errors (`[page error]`) kept (<= 5); temp dir removed.
- L55-57 rows sorted FAIL, WARN, PASS then bad frames; DELETES and recreates `<out>/frame_checks/` crop folder each run; crop names `FAIL_<check>_<who>_f#####.jpg`.
- L59-60 frame_checks.json = {summary{film, frames_in_film, frames_checked, rests, cast, fail, warn, pass, seconds, scan_seconds, pose_seconds, moving_exempt, ms, settings, set_meshes, notes, page_errors}, rows[]}.
- L61-66 frame_checks.md: title, counts, numbers legend, table | result | who | rest | check | number | worst at | bad frames | what | crop |, Notes.
- L67-72 console table (<= 32 bad rows). L73 exit 1 if any FAIL.
- External: Node, templates/threejs_film/render_gpu.mjs (headless browser/GPU page, outside my assignment).

### frame_checks/page_check.js (191 lines) — runs inside the film page via render_gpu.mjs --eval
- L5-8 imports `/kit/vendor/three.module.js` and `CARD` from `/kit/puppets.mjs`; R = window.__R() (renderer, camera, W, H, cards, places, placeNow, h3o); replaces rd.render with a no-op during the scan.
- L11-38 art(card, tex): draws the card's texture to a 160x300 canvas; alpha > 60 = drawn; rows [y, left, right]; head = kit head circle (card.m.headPx/2, CARD.CX, card.m.hy); if coverage < .9, searches ±1.6 radii (penalty .04/radius) for best-covered circle; head accepted if coverage >= .6; headPts = drawn pixels inside circle (×1.02) or above it up to 1.95 r (hat), within ±1.2 r wide, every 3rd point; hatTop. Feet = lowest 5 px rows split at largest x gap (> 3) into left/right means; soleY. Body points = every 3rd pixel from head bottom (or 18 % down) to just above the sole, with height share 0 (neck)..1 (sole). Cached by texture uuid.
- L39-40 toWorld (card local (qx-CX)/W, (GY-qy)/H) via mesh.matrixWorld; toScreen via camera → [x px, y px, depth].
- L42-61 solids(place): scene meshes excluding cards/blob shadows, skinned meshes, held3d roots, userData.inHand/held, see-through (invisible, colorWrite false, depthWrite false, additive, transparent opacity < .5), transparent ShaderMaterial, names matching skipName or heldNames, BackSide shells with radius > 30, instanced scatter with count > 400 and radius < .08 ("rivets, grass"). Counts why skipped per place.
- L62-69 vis(), wbox() cached world boxes, inst() per-instance boxes/matrices, cast() raycast with box culling incl. instances.
- L70 RING: foot search offsets: centre + 8 directions × (0.33, 0.66, 1.0) × footReach.
- L72-78 insideOf(S, p): candidates = non-instanced visible meshes whose world box holds p but not the camera; materials temporarily DoubleSide; inside if odd wall count in all 3 fixed directions.
- L82-115 bodyCheck(): body points on screen (>= 12 needed); body box; card normal toward camera; candidates = parts whose box meets body box, not containing camera, not seat-named (recorded as seats), above lowest 6 %, not a "room" (box contains body box and > 2.5 m in >= 2 axes); inPart = inside world + local bbox and odd walls both directions along normal; deep if >= bodyIn (1 cm) both sides. Band: on each torso row with a deep hit, every drawn pixel across the row tested; score doubled if median behind >= bodyBehind. Returns n, inside, up/upN (torso-hips-thighs), legs/legsN, band, bandDb, bandPart, per-part stats, seats, screen box, graze.
- L124-174 scan loop over cfg.frames: window.renderFrame(f, {captions:false}); for each visible card in current place:
  - silhouette screen box (row ends) → skip if not in shot; visW = visible width share; sideCut if box beyond left/right by > 1 px; lying = |rot.z| > .01 or |rot.x| > 1.2.
  - body_in_mesh (every tested frame): bad 2 if up >= bodyFail (.10) or (band >= .15 and bandDb >= .08); bad 1 if anything inside and (share >= .03 or band >= .08). Detail text "inside <part>: torso-hips-thighs N %, legs N %, N cm in front of the card, N cm behind; cuts N % of the body width with N cm of <part> running on behind the body (+n more parts); sits on <seat>".
  - body-only frames stop here.
  - body_side: bad 2 if sideCut and .15 <= visW <= .85.
  - no head found → note "head not found in the drawing (lying or a special pose), head checks skipped".
  - head_cut: share of headPts on screen; row only if share > .02; bad 2 if share < .97; detail "cut by the <left+right+top+bottom> edge".
  - face_covered: 3 points (head centre; eyes at ±.36 r, -.04 r); ray from camera to point stopping .03 m short; insideOf(head centre); bad 2 if inside or centre blocked or >= 2 blocked; 1 if one blocked.
  - feet (not lying): per foot on screen, ground-line point; cached per place+cm position; downward rays from 0.5 m above over 3.5 m at RING offsets until |gap| <= 4 cm; status float (> .04), sunk (< -.04), none, ok; bad 2 only if both of 2 feet bad, else 1.
- L177-179 moving exemption: if character position differs by > .002 m from previous or next frame, non-body bad flags cleared ("moving: ..."). Aggregation per who|rest|check: worst value; status FAIL if worst severity 2, but WARN if bad frames < minBad (4) and rest has >= 4 frames; severity 1 → WARN.
- L181-189 crops: re-enables rendering, renders each FAIL frame (<= crops), composes visible stage canvases into a square crop (zoom <= 4, out <= ~400 px), magenta outside frame, red rect = mark, JPEG q .85 base64.
- L190 returns {W, H, frames, scan_ms, pose_ms, tm, moving_exempt, rows, crops, skipped, notes (<= 40), cast}.

### frame_checks/flicker.py (146 lines) — FLICKER CHECK (CB_RULES 5 NO FLICKERING FLOOR; built 2026-11-15 on goldrush final v2)
- Usage L7: `python tools/frame_checks/flicker.py <frames dir> [--from a --to b] [--region floor|all] [--json out.json] [--top 8]` (frames *.png/*.jpg, numbered by digits in name; needs >= 3, else returns 2).
- Constants L29-34: POP_T 1.0 grey level, POP_K 0.25 (FAIL frame: pop > 1.0 AND pop > 0.25×shim); ABA_T 1.5, SHIM_GATE 8.0 (WARN frame: aba > 1.5 with shim < 8); FAIL_FRAMES = 1 (range FAILS with 2 or more FAIL frames); block B 16 px (quarter size), coarse search S 8; caption band (0.62, 0.79) masked; floor region from 0.50 of height.
- load(): quarter size (BOX), Gaussian blur 0.8, luma 0-255. phase_shift() integer global shift. _block_search() exhaustive block SAD search. align(): global phase shift (ignored if > 1/4 frame), then 1/8 size ±8 px search, then 1/4 size ±2 px; returns warped frame + per-block residual.
- Per frame t (L117-130): pop = |median floor block signed change (t→t+1) - (t-1→t)| / 2 (second difference); shim = p75 of block residuals; aba = p75 of block means of min(|e1|,|e2|) where signs flip; score = min(pop/POP_T, pop/max(POP_K*shim, 1e-6)); warn = shim < 8 and aba > 1.5.
- Prints medians/p95/max of pop, shim, aba, score; FAIL frames (score > 1); WARN frames; worst N; optional JSON rows {f, pop, shim, aba, score, warn}. Exit 0 PASS if FAIL frames <= 1, else 1.
- Docstring: thresholds set from stretches CB did not flag (s3 harbour, s7 restaurant), checked against flagged ones; see episodes/continue-goldrush-.../FLICKER_FIX.md (NOT in bundle). "aba ... also counts acting, so look before acting on a WARN."

### frame_checks/tests/make_tests.mjs (24 lines)
Builds three BROKEN copies of S1 from SRC = `episodes/armor-no-holes/final/armor-s1-hook` (**NOT in bundle**). Each: `fs.rmSync(<tests>/<name>, recursive, force)` (DELETES the existing test folder first), copies sets/, cast/, voice/words.json, edits film.json, sets puppet_pkg = ['cast', '../../../../templates/vector2d_characters/code'], runs `python tools/film_plan.py bake`, then copies the ORIGINAL camera_baked.json back over ("only the character moved").
- head_top: inserts chief act at 290: pos [9.709, 5.309, 0], move_s 0.1, linear (0.9 m in front of the lens of rest f298-331; head above frame top).
- side_half: chief act at 206 pos → [8.50, 9.46, 0] (2.2 m to screen right of rest f222-283).
- in_cowl: mathematician act at 0 pos → [5.98, 5.3, 1.2] (head inside engine cowl meshes cowl_*_03, plan x 5.1-6.9, y 4.4-6.2, height 1.6-3.15).
RISK: as shipped (no episodes/), running it deletes tests/head_top, side_half, in_cowl and then throws on the missing source.

### frame_checks/tests/run_tests.mjs (8 lines)
Runs check.mjs on each copy; WANT: head_top → chief head_cut detail /top/; side_half → chief body_side /right/; in_cowl → mathematician face_covered /cowl|nacelle|engine/i. CAUGHT if such a FAIL row exists and exit status 1; prints other FAIL rows; exit 0 only if all 3 caught. Needs the kit and a browser/GPU via render_gpu.mjs.

### frame_checks/tests/last_run.txt (20 lines)
Paths shown as `<SKILL_ROOT>\tools\...` (Windows backslashes; author path was anonymised). Bake: each copy "baked 356 frames". Results: CAUGHT head_top exit 1, 55 s, chief head_cut 23 at f330 in f298-331, 34/34, "cut by the right+top edge" (also FAIL: chief f298-331 body_side 59; chief f184-205 body_side 50; chief f184-205 head_cut 30; chief f47-62 body_side 80). CAUGHT side_half exit 1, 45 s, chief body_side 49 at f244 in f222-283, 62/62 (also FAIL f222-283 head_cut 13 + the three base S1 FAILs). CAUGHT in_cowl exit 1, 47 s, mathematician face_covered 3 at f107 in f96-127 32/32, head centre INSIDE bomber_old_faithful/bomber_airframe/engine_push_rod_21, in front engine_ignition_ring_03 (also FAIL feet -46.2 "2 of 2 feet sunk" nearest cowl_rear_03; base S1 FAILs; f0 (first) face_covered 3 INSIDE engine_cylinder_21, front cowl_polished_band_03; f0 feet -46.3). Note: STATE.md says in_cowl "now also FAILs the mathematician's body inside cowl_rear_03" (round 2) but last_run.txt shows no body_in_mesh rows → last_run.txt is from round 1 (pre body_in_mesh).

### frame_checks/proof/*/frame_checks.md + .json (outputs of check.mjs on the author's real films; films themselves NOT in bundle)
JSON structure (all 4 proofs and all 3 tests): top {summary, rows}. summary keys: film (path `<HOME>\Downloads\Ricks Clips Animation Skill\episodes\armor-no-holes\final\...` — Windows path, home anonymised), frames_in_film, frames_checked, rests [labels], cast [names], fail, warn, pass, seconds, scan_seconds, pose_seconds, moving_exempt, ms {render, art, face, inside, feet, [body]}, settings (= cfg minus frames, + rest_thr, rest_min), set_meshes {<place>: {solid, instances, see-through, "small scatter (rivets, grass)", name}}, notes [], page_errors []. Row keys: who, rest, check, status, value, unit, frame, bad_frames, frames, detail, mark [x0,y0,x1,y1 px at quarter-size frame 270x480], crop (only on FAIL rows with a crop).
- proof/s1 (49-line md, 822-line json): armor-s1-hook/film.json, round-1 settings (no body keys). 3 FAIL, 2 WARN, 37 PASS; 168 of 356 frames; rests f47-62, f96-127, f184-205, f222-283, f298-331; cast mathematician, chief, rivets; 36 s (scan 22.5, pose 11.8); set "apron": 6255 solid meshes, 34360 instances, 279 see-through, 2 small scatter, 85 by name. FAILs: chief f184-205 body_side 50 % (22/22, right edge, crop f00184); chief f184-205 head_cut 30 % (f195, 22/22); chief f47-62 body_side 80 % (f57, 12/16). WARNs: chief f298-331 body_side 75 % (3/34), head_cut 92 % (2/34) "(only N frames: WARN)". PASS rows incl. feet 0 cm "on briefcase_body/..." and "on apron_concrete"; rivets f47-62 body_side 2 % PASS (a sliver). Crops present: FAIL_body_side_chief_f00057.jpg, FAIL_body_side_chief_f00184.jpg, FAIL_head_cut_chief_f00195.jpg.
- proof/s1_body (77-line md, 1338-line json): same film with body_in_mesh (round 2 settings incl. body keys). 3 FAIL, 2 WARN, 65 PASS; 267 of 356 frames; 55.5 s (scan 39.7, pose 23.6). Same 5 non-PASS rows; all body_in_mesh rows 0 % PASS incl. move runs f1-46, f63-95, f128-183, f206-221, f284-297, f332-354. Same 3 crops.
- proof/s5_dawn_108-262 (28-line md, 440-line json): armor-s5-payoff_dawn/film_dawn.json --frames 108-262; 0 FAIL 0 WARN 21 PASS; 69 of 263 frames; rests f22-36, f56-102, f146-170, f181-199, f238-262 (only the last three inside the range); cast mathematician, chief; 22.2 s; moving_exempt 3; place apron_dawn 6366 solid, 34360 instances. Notable PASS: mathematician feet 0 cm on step_ladder_step_03 "(25 cm to the side)" and "(17 cm to the side)"; chief feet -3.5 cm on briefcase; mathematician f181-199 body_side 4 % (sliver).
- proof/s5_dawn_body (39-line md, 650-line json): same with body; 0 FAIL 0 WARN 32 PASS; 115 of 263 frames; 29.1 s. Chief f171-180 move and f181-199 body_in_mesh PASS 0 % with detail "inside step_ladder/step_ladder_back_leg: torso-hips-thighs 0 %, legs 5 %, 3 cm of it in front of the card, 1 cm behind" (below WARN thresholds).

### frame_checks/tests/head_top (assigned parts; sets/*.js, cast/*, camera_baked.json, performance_baked.json left to another reader)
- film.json (structure only): the S1 film ("S1 THE HOOK: lines 1-3 (the apron, under the wing) [frame check test: head_top]"), with an extra chief act at 290 (pos [9.709, 5.309, 0], move_s 0.1, linear, note "FRAME CHECK TEST: too close, head above the frame top"). Another reader explains the film.json format.
- out/frame_checks.md (76 lines): 5 FAIL, 0 WARN, 64 PASS; 267 of 356 frames; 76.7 s. FAILs: chief f298-331 head_cut 23 % (f330, 34/34, "cut by the right+top edge", crop f00330); chief f298-331 body_side 59 % (f331, 34/34, crop f00331); plus the 3 base S1 FAILs (f184-205 body_side 50 %, head_cut 30 %; f47-62 body_side 80 %). The base WARNs at f298-331 became FAILs. All body_in_mesh 0 %.
- out/frame_checks.json: structure as above; summary 5/0/64, seconds 76.7, scan 58.1, pose 35.8; round-2 settings.
- out/frame_checks/: 5 crops FAIL_body_side_chief_f00057/f00184/f00331, FAIL_head_cut_chief_f00195/f00330.jpg.
- out/plan/plan_report.md (8 lines): "# Plan check: S1 THE HOOK ... [frame check test: head_top]"; "Camera idea: **One take that flies and rests**. CB: longer camera fly and stop then move; no cut inside the stretch"; "0 gates: 0 pass, 0 warn, 0 fail. 356 frames, 11.9 s, 1 takes." (0 gates because it came from `film_plan.py bake`, not `check`).
- out/plan/plan_report.json: {gates: [], speed: [356 values]}; speed peaks ~68, 79, 84.28 (max), 82 px/f in the travels; rests ~0.3-0.8 px/f. (Peak 84 would be a WARN on film_plan gate 8, >60 <=90.)
- out/plan/sound_events.json (61 lines, 12 events, all gain 0): t 0.0 airfield_wind_engines_ticking; 3.6 slide_rule_ting_on_metal; 3.9 slide_rule_ting_on_metal_2; 4.367 sheet_metal_clang; 4.633 sheet_metal_second_bounce; 5.133 chalk_squeak_round; 7.167 fists_on_hips_slap; 8.6 belly_laugh; 9.067 rivets_late_laugh; 9.133 knee_slap; 11.167 rubber_slap; 11.233 tire_thrum.

### tests/in_cowl and tests/side_half vs head_top (md5sum of every file under cast/, sets/, voice/, out/plan/ — 22 files each)
- IDENTICAL md5: all sets/*.js (9 files), cast/{CASTING.md, FACES_POSES.md, PRESETS.md, cast.json, ep_s1.mjs, sheets/armor.mjs}, voice/words.json, out/plan/{camera_baked.json (copied back by make_tests), plan_report.json, sound_events.json}.
- DIFFERENT md5: cast/CAST_SHEET.png — same size 1,480,707 bytes, 2400x3080 RGB, and PIXEL-IDENTICAL (PIL ImageChops difference bbox None); only PNG metadata/bytes differ (359 bytes differ). out/performance_baked.json differs (expected: the edited act). out/plan/plan_report.md differs only in the title line ("[frame check test: <name>]").
- film.json diffs vs head_top (json.tool): title suffix; head_top has the extra chief act at 290 that the other two lack. in_cowl: mathematician's first act pos [6.52, 4.81, 0.42] → [5.98, 5.3, 1.2], note "FRAME 0: on the upended briefcase, on tiptoe, the rule tip ON the one clean cowl" → "FRAME CHECK TEST: head inside the bomber cowl". side_half: chief act pos [7.566, 7.435, ...] → [8.5, 9.46, ...], note "two steps back, fist onto his hip, chin up at his hundred rings" → "FRAME CHECK TEST: half out of the right edge". (So the original S1 positions are recoverable from the diffs.)
- out/frame_checks.md diffs:
  - in_cowl: 12 FAIL, 2 WARN, 57 PASS; 60.9 s. New FAILs (mathematician): f96-127 body_in_mesh 16 % (f97, 32/32, inside engine_cylinder_23: torso-hips-thighs 18 %, 9 cm in front, 7 cm behind; cuts 70 % of width with 9 cm of engine_cylinder_22 behind; +3 more parts); f96-127 face_covered 3 rays (f107, head centre INSIDE engine_push_rod_21; in front engine_ignition_ring_03); f96-127 feet -46.2 cm (2 of 2 sunk, nearest cowl_rear_03); f1-46 move body_in_mesh 59 % (f31, 16/16, cowl_rear_03, torso 66 %, 43 cm front, 109 cm behind, cuts 100 % width with 102 cm behind); f128-183 move 82 % (f144, 11/19); f63-95 move 100 % (f81, 8/8); f0 (first) body_in_mesh 33 %, face_covered 3 rays (INSIDE engine_cylinder_21; front cowl_polished_band_03), feet -46.3 cm. Plus base S1 3 FAILs and the 2 base WARNs. 12 crops present in in_cowl/out/frame_checks/.
  - side_half: 5 FAIL, 0 WARN, 59 PASS; 56.7 s. New FAILs: chief f222-283 body_side 49 % (f244, 62/62), head_cut 13 % (f269, 62/62); plus base S1 3 FAILs; base f298-331 WARNs gone (chief no longer at that mark). 5 crops present.

### frame_checks/backup_2026-11-15/ (round-1 versions) — DIFFED against current (whitespace/CR ignored); only differences recorded
- README.md: round 1 lacked everything about body_in_mesh: L3 "and (since 2026-11-15 ...) a BODY INSIDE FURNITURE" clause; L8 run line without `--body-step/--no-body/--seat/--debug`; L15 time note "(S1 whole with body_in_mesh ...: 55 s; --body-step 0 = rests only)"; L21 paragraph on moving-frame body tests; table row body_in_mesh; method paragraph for body_in_mesh; "(body_in_mesh excepted ...)" in MOVING IS NOT A FAULT; limit bullet on seat-by-name / 1 cm tolerance; proof bullet for goldrush copies and s1_body/s5_dawn_body.
- STATE.md: title "one build round" (now "two build rounds: round 2 = body_in_mesh"); lacked section d (round 2 faults/clean results), the Weak bullet on body thresholds, the Open bullet on running body_in_mesh on all goldrush stretches / s5 shopkeeper.
- check.mjs: round 1 lacked body flags in the usage comment and the body_in_mesh comment lines; **round-1 bug fixed**: first/last frame push did not `seen.add(f)` (L26 old); no BSTEP moving-frame loop; cfg lacked body, debug, bodyUpper, bodyLowSkip, bodyFail, bodyWarn, bodyBand, bodyBandWarn, bodyIn, bodyBehind, seatName; md legend lacked the body_in_mesh sentence.
- page_check.js: round 1 lacked `a` (alpha array) in the art object, the body point sampling, the whole bodyCheck block (wallsAlong, med, SEAT, bodyCheck), TM.body timer, the `bodyOnly` frame flag and the body_in_mesh test inside the loop, and the `r[2] !== 'body_in_mesh'` exception in the moving exemption. (`inv4` declared in the new block is unused.)

---

## Unsafe / risky / broken (all of S/tools/)
Network / keys / paid APIs
- fish_tts.py (DELETED 2026-12-16): POSTed text to https://api.fish.audio/v1/tts with the user's FISH_API_KEY (or ~/.fish_api_key); paid service. Default voice id is labelled "rick" (the reference creator) — if it is a clone of a real person's voice, using it raises consent/impersonation questions; the bundle does not say how that voice model was made.
- blenderkit_tool.py: uses the BlenderKit API key stored in the user's Blender add-on prefs; downloads .blend files (can contain scripts; relies on Blender's background-mode auto-run being off) into the skill's library/ folder; no checksum.
- voice_prep.py: faster-whisper downloads the small.en model on first use.
Writes outside the skill folder
- refresh_installed_skill.py writes ~/.claude/skills/cartoon-3d-short/SKILL.md and ~/.claude/agents/*.md (overwrites same-named agents in the user's global Claude config); crashes if the installed SKILL.md does not already exist.
- token_report.py reads all Claude Code session transcripts of the project and writes <sid>.token_report.json into ~/.claude/projects/<slug>/ (local only).
- check_views.mjs / check.mjs use OS temp dirs (cleaned).
Deletes / overwrites
- tests/make_tests.mjs: rmSync of tests/head_top, side_half, in_cowl BEFORE copying from episodes/armor-no-holes/... which is NOT in the bundle → running it destroys the shipped test copies and then throws.
- check.mjs deletes and recreates <out>/frame_checks/ (crop folder) on every run.
- cine_look.py deletes <out>/frames/*.jpg before extracting.
- check_views.mjs --update overwrites the approved golden PNGs.
- quality_metrics.py --reference overwrites references/measure/quality_night.json; script_stats.py overwrites references/reports/script_stats.md.
Broken as shipped (missing inputs)
- check_views.mjs: views_golden/ is in the second zip (lead correction), so it is only missing if the three zips are not merged; 7 rows.json entries still need the missing episodes/ folder (see 09a).
- make_tests.mjs: episodes/ missing (see above). run_tests.mjs needs the kit + render_gpu.mjs + browser/GPU; the shipped test folders (with baked plans) let it run in principle.
- quality_metrics.py --reference (references/frames, references/remeasure/data/frames_pass.json missing); script_stats.py (references/scripts, "references/video references" missing; min() of empty list raises).
- cluster_stats.py is hard-wired to one old film's frame numbers (GOLDEN 1303-1735, SKIP windows) — leftover, not general.
- No example episode (episodes/) ships, so film_plan.py / check_film.py / frame_checks have no film to run on except the three test copies.
Inconsistencies / small bugs
- film_plan.py gate "mood changes per minute": PASS at >= 10 while its target text says ">= 12".
- check_episode.py always exits 0 even with FAILs.
- look_3d.py docstring names "measure_v3.py"; ink_scan.py computes scale_to_1080 but passes 2.0; blenderkit_tool.py `aid` arg unused; film_plan.py unused vars (d_aim, inside_head); page_check.js unused inv4.
- cam_track.py / blur_fit.py / grade_metrics.py / ink_scan.py put "." on sys.path on non-Windows (import of vidio depends on cwd when run directly).
- tests/last_run.txt is from round 1 (no body_in_mesh rows), while STATE.md describes round 2 results.
- frame_checks thresholds admitted (STATE.md "Weak") to be tuned on two stretches of one film + 3 goldrush faults.
Platform assumptions
- Author worked on Windows (`%USERPROFILE%`, `<HOME>\Downloads\Ricks Clips Animation Skill\...` paths in proofs, backslashes in last_run.txt, CRLF in some files, "the PC's PyAV" note). check_views.mjs falls back to hard-coded `/opt/node-tools/node_modules/playwright`. frame_checks uses `render_gpu.mjs` (GPU page; `--software` option exists). blenderkit_tool needs Blender 4.2+ extension name `bl_ext.user_default.blenderkit`.
- External programs used: ffmpeg/ffprobe (vidio, film_motion, voice_prep, cine_look, script_stats), Python numpy/scipy/PIL, faster_whisper, Node + Playwright Chromium (check_views; render_gpu via check.mjs), Blender (blenderkit_tool), Fish Audio API, BlenderKit API.
- Nothing in tools/ was run by this reader.

## Files covered (S/tools/)
READ IN FULL: blenderkit_tool.py, check_episode.py, check_film.py, check_views.mjs, film_plan.py, fish_tts.py, pc_post.py, pc_sheet.py, refresh_installed_skill.py, slice_rules.py, token_report.py, voice_prep.py; measure/{GATE0_RESULTS.md, vidio.py, film_motion.py, cam_track.py, blur_fit.py, cine_look.py, cluster_stats.py, density_check.py, detail_density.py, empty_space.py, grade_metrics.py, head_fit.py, ink_scan.py, look_3d.py, quality_metrics.py, script_stats.py}; frame_checks/{README.md, STATE.md, check.mjs, page_check.js, flicker.py, tests/make_tests.mjs, tests/run_tests.mjs, tests/last_run.txt}; proof/*/frame_checks.md (4); tests/head_top/out/frame_checks.md; tests/head_top/out/plan/{plan_report.md, sound_events.json}.
DIFFED: measure/density_check.pre-quality.py vs density_check.py; backup_2026-11-15/{README.md, STATE.md, check.mjs, page_check.js} vs current; tests/in_cowl and tests/side_half film.json + out/frame_checks.md + out/plan/plan_report.md vs head_top; md5sum of all cast/sets/voice/out/plan files of the three test copies.
STRUCTURE ONLY (summary + row keys + totals via json load): proof/*/frame_checks.json (4), tests/*/out/frame_checks.json (3), tests/head_top/out/plan/plan_report.json (gates [] + 356 speeds), tests/head_top/film.json (only its diffs; format explained by another reader).
NOT VIEWED: crop JPGs under proof/*/frame_checks/ and tests/*/out/frame_checks/ (existence and names confirmed only).
SKIPPED (assigned to another reader): tests/*/sets/*.js, tests/*/cast/*, tests/*/out/plan/camera_baked.json and performance_baked.json (md5-compared only).
