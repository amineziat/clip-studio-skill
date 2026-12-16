# RicksClips Skill V1.1: setup, dependencies and safety review

> **Changed 2026-12-16:** Fish Audio and music were removed from the skill at Amine's request (own voiceover, no music, SFX carry the film). Line numbers and lines below about Fish, voice tags, music, ducking or the deleted files describe the bundle as shipped. What changed: `CHANGES_2026-12-16.md`.

Written by the lead reader, 2026-12-15. Paths are relative to
`S = /mnt/project-files/skills/ricksclips/extracted/RicksClips_V1.1_1_skill/RicksClips_Skill_V1.1`
unless they start with `/`. Nothing from the bundle was run or installed.

## Bundle layout
- Downloaded zip: `/mnt/project-files/skills/ricksclips/ricksclipsskill.zip` (156 MB) holding three zips:
  - `RicksClips_V1.1_1_skill.zip` (56 MB) -> S: the skill itself (docs, rules, agents, templates, tools, example, ~80 images, 1 mp4).
  - `RicksClips_V1.1_2_character_views.zip` (60 MB) -> `templates/vector2d_characters/views_golden/` (~180 PNG/JPG + 5 small text/code files).
  - `RicksClips_V1.1_3_character_sheets.zip` (35 MB) -> `templates/vector2d_characters/{faces_png,sheets_png}` (34 PNG).
- 854 files in total. File types: 217 png, 173 md, 146 mjs, 81 py, 68 jpg, 60 json, 53 js, 15 pyc, 13 log, 11 ts, 9 txt, 2 tsx, 1 sh, 1 mp4, 1 html.
- Text total about 10.9 MB; 0.76 MB of that is the vendored three.js library (`templates/threejs_film/vendor/`), about 2 MB is byte-identical copies (see below).

## Byte-identical duplicates (checked with md5sum)
- `tools/frame_checks/tests/{head_top,in_cowl,side_half}/`: cast/{CASTING.md, FACES_POSES.md, PRESETS.md, cast.json, ep_s1.mjs, sheets/armor.mjs}, sets/{airfield, bomber, extras, fx_armor, fx_s4, hangar, light_armor, props, props_s4}.js, voice/words.json, out/plan/{camera_baked.json, plan_report.json, sound_events.json} are identical in all three. Only head_top is read.
- `templates/threejs_film/_pbr_test/{v_clear,v_dusk_up,v_dusk_wide,v_night}/sets/pbrtest.js` are identical.

## Top-level docs (read in full by the lead)
- `README.md` (53 lines). L3-14: makes "Ricks Clips style 3D cartoon true-story Shorts on your own PC": world built in a three.js kit rendered on the graphics card; characters are 2D cards standing inside the 3D world; voice from Fish Audio; word-by-word captions; sound mixed from the user's own music and SFX folders; colour grade. "You ask Claude for a Short. Claude pitches true stories, writes the script, builds the film, and hands you an MP4." L16-30 V1.1 news (lean pipeline with one user gate, per-helper rule slices, fresh helper per fix round, numbers before pictures, token report, kit3d look: PBR metal, relief, painted storm skies, kit trees, `fx_bolt` lightning, hero props first; first V1.1 film used 716M tokens vs 1.66B and 8.9 h vs 22.7 h). L34-42 requirements: Claude Max or Ultra plan with Claude Code; **Windows PC with an NVIDIA graphics card**; Node.js 18+; Python 3.11+; ffmpeg on PATH; **Fish Audio API key in `%USERPROFILE%\.fish_api_key`**; own music folder and own SFX folder; optional own reference clips in `references/video` (not included). L44-48 not included: other creator's videos/frames/sheets (copyright), BlenderKit assets (licensed to the owner's account), music and SFX, old working files.
- `START_HERE.md` (18 lines). Read order: `CB_RULES.md` section 11 first (lean pipeline + token rules), then SKILL.md headings; lead reads all of CB_RULES, helpers read only their slice in `rules/dept/`; rebuild slices with `python tools/slice_rules.py`. Lean pipeline (L9-15): 1 pitch three true stories, user picks; 2 script, facts, sources, voice lines with a style tag on every clause, then picture plan (`templates/PICTURE_PLAN.md`); 3 look bible, cast, sets, hero props first, helpers in parallel; 4 the one gate: whole film as rough board plus the hook moving, user approves; 5 after the gate Claude works alone: build, GPU render (`render_gpu.mjs`), sound, grade, join, numbers before pictures, fresh helper per fix round; 6 final film, `YOUTUBE.md` with titles, token report. L17-18: `examples/lightning-spear/` is one finished film's docs and code with no frames/video/audio; copy its layout to `episodes/<name>/`.
- `INSTALL.md` (30 lines). Steps: unzip to a path with no special characters (e.g. `C:\RicksClips_Skill_V1.1`); `cd templates/threejs_film && npm install` (installs Playwright 1.49.1, see package.json); `pip install pillow numpy faster-whisper`; ffmpeg on PATH; Fish key file; replace placeholders `<YOUR_SFX_FOLDER>` and `<YOUR_MUSIC_FOLDER>` in CB_RULES.md (both copies), SKILL.md, agents/sound-designer.md, rules/dept/{lead, sound-designer, camera-director, stretch-builder, vfx-artist, background-painter}.md, examples/lightning-spear/sound/clipdefs.py; run `python install.py`; open Claude Code in the folder with the first prompt "Read START_HERE.md, then make me a new Ricks Clips style short. Pitch me three true stories first."
- `FILE_GUIDE.md` (48 lines): the author's own keep/delete list from 2026-11-09. Mentions many things NOT in the bundle: `HANDOFF.md`, `UPGRADE_PLAN.md`, `WHAT_IT_TAKES.md`, `NEXT_PROMPT.txt`, `references\remeasure\`, `references\frames\`, `references\video\`, `rick-shorts\src\` (legacy Remotion code, "renders nothing since the toon.ts characters were removed on 2026-11-09"), `episodes\` (`_test_market_day`, `_test_film_lock`), `references/skill_legacy/`, `Downloads\FINAL\`, OneDrive backups. L40: "SKILL.md is the main skill for ALL Ricks Clips animation". L38 density rule for empty cells (night 18.8 %, day/golden/interior 14.6 %, `density_check.py --style 3d`). L43-46 film gates: `tools/film_plan.py`, `tools/check_film.py`, `tools/measure/film_motion.py`, `references/measure/gates_film.json`; `templates/threejs_film/` = storyboard and animatic kit; `templates/blender_look/from_lock.py` = bridge to Blender.
- `CHANGELOG.md` (28 lines): V1.1 dated 2026-11-15. Bug fixes: castkit ignored faceShadow; costume_shade darkened white drawn pixels (fixed with `keep_drawn_light`); legs drawn over long cloth in moves; GPU render default (`render_gpu.mjs`). **Known issue: "The storm sky goes black at a long lens."**
- `LICENSE.txt`: personal use licence; own videos including commercial allowed; "You may not share, resell or publish the skill files." (c) 2026 Viral Shorts by CB.
- `RELEASE_TREE.txt`: the top-level tree.

## Required software (as far as read so far)
- Windows + NVIDIA GPU (GPU render path, PowerShell calls in some scripts).
- Node 18+, `npm install` in `templates/threejs_film` -> Playwright 1.49.1 (headless Chromium drives the three.js page and grabs frames).
- Python 3.11+ with pillow, numpy, faster-whisper (word timings for captions).
- ffmpeg/ffprobe on PATH (encoding, audio, measures).
- Fish Audio account + API key (TTS voice).
- Optional: Blender (Python `bpy` scripts in `templates/blender_look`, `templates/blender_cine`, `tools/blenderkit_tool.py`); BlenderKit add-on with its API key.
- Own music + SFX library.

## install.py (62 lines, read in full; NOT run)
- L15-32: walks the whole skill folder (skipping node_modules/.git) and **rewrites in place every text file** (.md .txt .py .mjs .js .json .sh .html .csv .css .tsx .ts) replacing `<SKILL_ROOT>` (and an old root path stored in `.install_root`) with the folder's real path. Writes `.install_root`.
- L39-50: writes `~/.claude/skills/ricks-clips-v1-1/SKILL.md` (front matter + note + SKILL.md body with relative paths made absolute).
- L52-61: copies every `agents/*.md` into `~/.claude/agents/`, **overwriting any existing agent file with the same name** (3d-designer, animator, background-painter, camera-director, character-artist, editor-compositor, lighting-director, look-finisher, props-hero, rick-researcher, set-builder, sound-designer, storyboard-judge, studio-director, vfx-artist, writer).
- No network, no deletes. Risk: global changes to Claude Code config (skills + agents) and in-place edits.

## Safety review of the code (grep over all non-vendor code)
Network:
- `tools/fish_tts.py` L12-39: reads key from env `FISH_API_KEY` or `~/.fish_api_key`; POSTs to `https://api.fish.audio/v1/tts` with `Authorization: Bearer <key>`. Costs money on the user's Fish account.
- `tools/blenderkit_tool.py` L6-28: runs inside Blender; reads the BlenderKit add-on's API key from Blender preferences (L9); calls `https://www.blenderkit.com/api/v1/...` and downloads .blend files into `library/blenderkit/`.
- `templates/threejs_film/render.mjs`, `render_gpu.mjs`, `dump_decals.mjs`, `test_lie3d.mjs`: start a local HTTP server on 127.0.0.1 and point Playwright at it (local only). `film.js` L297/L334 and test set files fetch local JSON from that server.
- `npm install` pulls Playwright from registry.npmjs.org (package-lock.json); Playwright then downloads Chromium.
Reads outside its folder:
- `tools/token_report.py` reads Claude Code's own session logs under `~/.claude/projects/<slug>/*.jsonl` and writes `<session>.token_report.json` there; docstring says "nothing is sent anywhere".
Deletes (all inside its own output/temp folders):
- `fs.rmSync(..., {recursive, force})` of cache/lock/temp/storyboard folders in `templates/threejs_film/render.mjs` L21/76/100/117, `render_gpu.mjs` L27/69/120/144/161, `templates/pieces/prove.mjs` L53, `prove_fx.mjs` L67, `tools/check_views.mjs` L66, `tools/frame_checks/check.mjs` L52/56, `tests/make_tests.mjs` L16. `examples/.../sound/mix.py` L338 and `tools/measure/cine_look.py` L46 remove temp files. Blender scripts clear scene objects (in-memory, normal).
- `templates/threejs_film/_pbr_test/v_bolt/prove_bolt.sh` L4: `rm -rf frames` then calls `../../../../episodes/moonrakers/tools_lead/gpu_render.sh` (**missing from the bundle**).
Other processes:
- `templates/blender_look/gpu_waiter.py` L20 and `examples/hero_harbour/r.py` L6: PowerShell `Get-CimInstance Win32_Process` to see whether blender.exe is running (Windows only). Many scripts call ffmpeg/ffprobe via subprocess; `templates/motion_styles/render.mjs` spawns ffmpeg.
- No eval of downloaded code, no base64-encoded payloads, no curl/wget, no credential harvesting found. `pip install`/`npm install` appear only in docs.

## Prompt-injection check
To be completed from the area notes (each reader flags text addressed to Claude). The docs are written as instructions for Claude by design (it is a skill); none of it is followed here.
