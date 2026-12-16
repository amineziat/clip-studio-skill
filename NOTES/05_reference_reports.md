# 05 Reference reports: S/references/reports/ (35 files)

S = /mnt/project-files/skills/ricksclips/extracted/RicksClips_V1.1_1_skill/RicksClips_Skill_V1.1
All paths below are relative to S/references/reports/ unless they start with S/.
Reader: subagent, 2026-12-15. Reading only; nothing run.

## RICK'S STYLE SUMMARY (from the measurements in these reports; authority order: REMEASURE_2026-11-05 > TEXTURE_3D_2026-11-08 > older topic reports)
**Format.** Vertical 1080x1920 (older refs 720x1280) at 30 fps, ~60 s (31-78 s). Narrated fable, ~220 words at 3.62 words/s,
hook sentence ~14 words naming a strange act with an exact number, "You see" pivot early (4-11 %) or late (65-94 %), last line
loops into the first frame. One bold white word-caption with black outline at ~60-74 % of frame height. Mix -14 LUFS, LRA ~2 LU,
true peak ~-2 dBFS, bed 5-10 dB under voice, <1 s dead air per video. (script_stats, RICK_SCRIPT_PATTERN, sound, CONTEXT)
**Architecture (hybrid).** 2D vector characters drawn as flat cut-out cards (billboards) placed at real depth inside a 3D world;
heads never rotate (face features slide toward the facing side). (TEXTURE_3D L183-209, characters.md)
**Characters.** Adults ~3.45 heads tall (torso 0.94 W, legs 1.22 W, torso 0.70 W wide, 0.55 under chin); bean head slightly wider
than tall; near-white head fill (~#fffaf7, luma ~0.955) on 160/165 humans, tinted by scene light, never darker than V .86, never
glowing; ink near-black plum-brown #231218, thicker on the shadow/ground side, ~5-7 % W; stick limbs ~0.04 W, ink-dot hands
~0.11 W, bare stroke feet, no shoes, no neck; soft (not cel) crescent shading; one flat colour block costume + one role mark;
default face = low, wide flat lid-bar eyes (0.265 W apart), often no mouth, lid doubles as brow; no blush, no catchlights; only
mark is a sweat bead. (CENSUS, characters, expressions, REMEASURE, character_style)
**Animation.** On ones; no squash/stretch, smears, line boil or idle loops; static figures pixel-frozen. Expressions swap in one
frame 0-3 f before the word (under a 4-frame blink half/shut/shut/half every 0.5-2.3 s); feelings build over 15-20 f; the face
acts, body stays still. Walks: step 9-12 f, bob 3-7 %, lean 1->7 deg, planted feet; no runs found. (motion, acting, railway_notes)
**Camera.** Almost always moving: hold 9.3 %, drift 22.5 %, move 67.5 %; median 4.1 px/f, p90 ~24 px/f at 720p; 6.8 moves/10 s,
each a symmetric ~23 f ease-in-out glide (~10 in/10 out, peak ~14 px/f, size ~101 px, <4 deg) between neighbouring framings;
slow push-ins ~0.2 %/f on quiet frames (zoom active 84 %), 35 f +22 % push-ins on punch words; rolls ~3.6 deg over 18 f; impact
kicks flip sign every frame for 6-8 f; rare whips (0.45/min) with heavy blur; no hand-held float; ~2.1 s uncut stretches;
almost no hard cuts - object-carry dissolves 4-6 f, scene dissolves ~15 f. Shot mix MS 27 / FS 28 / WS 12 / EWS 8 / inserts 22 /
CU 3 %; camera at ~0.79x character height, 82 % eye level; horizon y 0.45; DOF only on chosen beats (~7 % of frames).
(REMEASURE, motion, camera_census sec 6, gravebell_lessons, depth)
**Look.** Older videos: flat painted colour fields, thin painted lines subordinate to ~3 px ink outlines on ~74 % of world edges,
bright saturated lit values (Y' p50 .45, day .57; lit C* ~32), coloured lifted darks (black point ~(28,13,20), no pure black),
blue-violet/coloured shadows (violet backlit sunsets), saturated elevation-graded skies (#5b96d3 top), three-tone soft clouds,
glow only on emissive sources, specular only on metal, blob contact shadows, no SSAO, no grain, vignette ~.70. Newer 3D videos:
same characters in a stylised-PBR game-engine world, no world outlines, darker/cooler grade (Y' .46, black (7,4,15), blue/cyan 58 %
of saturated pixels + one loud accent), vignette ~.67, bloom, god rays, hard shadows, POV/vehicle/aerial shots. Effects: one per
beat on the word, as world objects; 80 % of frames have none. (grade, lighting, outlines, textures, depth, TEXTURE_3D, railway_notes)
**Biggest cautions:** lost data folders, retracted camera census, two divergent CB_RULES copies (rules/ is stale), Windows paths.

Terminology used throughout the reports: "Rick" / "the reference channel" = the reference creator whose 20 shorts
(+1 later, "Why Perfect Railroads Don't Work") were measured; "CB" = the skill owner/user the author works for;
"ours" = the author's own films (first "The Bridge That Fell for a Song", later "Card Maker", "Gravebell", a railway film,
the example film "The Station Master Who Stopped Every Clock").

---

## CONTEXT.md (55 lines) - shared brief for the look-match study agents
- L1-10 Goal: their 67 s vertical short "The Bridge That Fell for a Song" (1831 Broughton bridge, 74 soldiers), rendered
  in three.js, looked "flat, pastel and cheap" vs reference. Target qualities: colourful, high contrast, "targeted" colours,
  black ink outlines on 3D world, painted textures, real shading on characters and world, deep blurred backgrounds, lively
  movement, better heads (not perfect circles). "Story, script, characters and voice stay OURS: derive general rules and
  numbers, never trace or copy his specific characters, props or shots."
- L12-19 Reference material: "private study only: never upload, publish or send". 20 shorts **720x1280, 30 fps**,
  `references/vids/NN_<id>.mp4` (01 = newest); contact sheets 2 s = 60 frames `references/measure/NN_<id>_sheets/sNN.jpg`;
  `references/STYLE_BIBLE.md`; `references/refs_sheet.jpg`. Example ffmpeg frame-extract command (L16).
  Captions: "one white bold word with a black outline, centred, roughly 60-74 % of frame height" - mask that band before stats.
- L21-26 Their stills: `your Remotion project/out/bridge/test/` 540x960; shot list 1-15.
- L28-44 Their stack: Remotion 4.0.290 + three 0.175 + @react-three/fiber 9.1.2 + @react-three/postprocessing 3.0.4 +
  postprocessing 6.37.2; composition `BridgeShort` **1080x1920 30 fps**. Files story.ts, world.ts (gradient sky sphere,
  Hemisphere + Directional sun 4096 shadow map + fill, Fog(90,560)), build.ts (Kenney CC0 GLB props), paint.ts (Canvas2D
  textures), toon.ts (Canvas2D characters on 600x1000 canvas, soles y=975), cast.ts (camera-facing billboard planes,
  MeshLambert, emissive ~0.36, alphaTest 0.5), ink.ts (Laplacian of 1/viewZ, threshold 0.06 -> almost no lines),
  Bridge.tsx chain Ink -> DOF -> Bloom(0.3, thr 0.86) -> ToneMapping NEUTRAL, MSAA 4. Tools: python numpy/PIL/scipy, no OpenCV,
  ffmpeg. "Do not pip-install anything, do not download code".
- L46-55 Deliverable per agent: work in `references/<topic>/`, write `references/reports/<topic>.md` with measured tables,
  crops paths, implementation recipe, top-5 changes; final message <=200 words.
- Conclusion: this is the brief that produced acting/character_style/depth/expressions/grade/lighting/locomotion/motion/
  outlines/textures/... reports. Note: "billboard" 2D characters in a 3D world is the original architecture.

## CREATORIZE_GUIDE_LESSONS_2026-11-13.md (68 lines) - lessons from another tool's (Creatorize) member guide PDF
- L3 Source: `<HOME>\Downloads\The Town Built Around a Button - Creatorize Guide.pdf` (19 pp; Windows path placeholder;
  PDF NOT in bundle). One 65.5 s vertical short made in 200 min over 3 runs (160.9 min first, fixes 21.7 + 17.7 min).
- L6-10 (1) Acting first, detail last: their 5 passes: Build 38 min (cast acting on every word on basic lit set), Camera 24,
  Environment 40+13, Post 8, Shading 9. Ours: sets first, acting last -> "100 of 103 poses static", world scores 8.2-8.7.
  Change: stage 6 = "acting pass on block sets", shown to CB as animatic BEFORE detailed set build.
- L12-16 (2) Beat sheet: 18 beats with start/end seconds, exact words, picture, action on a named word -> 34-shot plan.
  Ours: first storyboard showed 1 of 17 lines. PICTURE SENTENCE CHECK already in CB_RULES section 0.
- L18-22 (3) LINE CHECK: one frame per second per voice line, "do I see what it says?" (found 4 lines said not shown).
- L24-27 (4) whole-film sheet after every pass. L29-32 (5) time budgets (3 h 20 min total; per-pass limits; ours: agents
  60-150 min each, four fix rounds). L34-37 (6) fix message form: praise, "keep all of that", numbered fixes <=5,
  "nothing else changes", time limit. L39-42 (7) one builder, one conversation (ours: fresh agent per round re-reading
  40,000 tokens of rules).
- L44-47 (8) Motion rules quoted: "Every character acts on the words: faces that snap, one clear body move per line, then a
  hold. No one just stands there." / "No shot where nothing moves except the planned stillness."
- L49-52 (9) twist close-ups weakest -> build and check them first. L54-62 (10) one colour per hero, others muted; "Open on a
  face"; bright high-key test; depth in every shot (near/characters/far); foreground blur must be a real object; story
  numbers spelled and counted on frame; their voice used as-is with pauses (ours: voice_prep trims pauses).
- L64-65 Where "we" are ahead: locked 2D cast with views/outfits/props in fists, real hero model (bomber), measured library.
- L67-68 Their numbers: 127.8 M tokens (123.3 M cached, 370,898 output), 33 generated pictures for textures.

## PIPELINE_AUDIT_2026-11-09.md (42 lines) - what was tested in the pipeline, what is not proven
- L3 CB's ask quoted; rules went to SKILL.md "THE PIPELINE"; old files in `references/reports/_backup_2026-11-09_pipeline_audit/`
  (that folder is NOT in this bundle's reports dir - missing reference).
- L5-12 Findings ranked: nothing checked film as film (Card Maker: first face 14.5 s, camera at rest 9 %, 6 of 19 sentences
  shown, props floating beside hands); separate frame numbers per department; camera froze 35 % in one film (Rick 9 %),
  rested only 9 % in the next (Rick 32 %); four contradicting workflows; vector puppets not wired; measuring scripts in an
  episode folder.
- L14-31 Test table on `templates/film_example/` ("The Station Master Who Stopped Every Clock", 15.3 s, 460 frames):
  film_motion.py identical to stored numbers; `tools/film_plan.py check` 37 gates ~1 s; `templates/threejs_film`
  storyboard 20 panels ~5 s, 460 frames 540x960 ~75 s, lock 16 MB ~30 s (cloud session only; needs node, playwright,
  ffmpeg); plan vs picture rest share 58/49 %, p90 15.9/13.8 px/f, median 1.55/2.34 px/f, dead still 4/7 %;
  Rest creep: dead still (<0.3 px/f) 37 % before vs **Rick 9.3 % (range 1-29)**, rests now drift `REST_PX` 0.6-1.8 px/f -> 7 %;
  Blender 5.2.2 `templates/blender_look/from_lock.py`: 235 objects, lens 16 mm on 24 mm sensor = 24 mm on 36; bug: cards
  magenta after frame 27 (`image_user.frame_duration` must cover every frame) fixed; cast by name (`cast:pharaoh`,
  `cast:cowboy`, `cast:sheet03/queen`); camera-director first run 51 min, 15 plan checks, 6 storyboards, winner
  "The mainspring", `"loop": true`; final example: 0 FAIL 0 WARN of 21: **at rest 41 % (Rick 32), median 4.6 px/f (Rick 4.1),
  p90 24 (Rick 23), dead still 7 % (Rick 9)**, heads in caption band 2.2 %, first face 0.0 s.
- L33-42 Not proven: no real episode through all 12 stages; `SEEN` (0.70) and `REST_PX` fitted on one 15 s film (plan reads
  speeds ~40 % low median, 25 % p90); plan trusts `shows`/`subject` labels; Blender transfer proven only on first camera;
  "The kit has not run on the PC"; Blender test bare; "Blinks do not show on meme faces; walk cycles have no leg poses;
  cast characters are front view only; a held item does not follow a gesture"; `blender_cine` rigs not driven from film.json;
  surface detail about half of Rick's.

## VIDEO_MAP.md (42 lines) - vNN to title map
- L7-28 v01 Why Sailors Carried Storm Oil; v02 How a Mirror Rigged a Horse Race; v03 The Town Built Around a Button;
  v04 Why the Second Draw Always Wins; v05 Every Memory Has a Price; v06 He Could Spot Winning Tickets Just by Looking;
  v07 What the Grave Bell Really Meant; v08 Why Cashiers Keep Winning The Lottery; v09 The Job Nobody Wants in Japan;
  v10 The Burglar Who Only Moved Furniture; v11 The Ancient Jar That Warned an Empire; v12 Levels of Pirate Cannonballs;
  v13 This Knight Found the Ultimate Loophole; v14 An Unstoppable Spear vs an Unbreakable Shield; v15 How Painkillers
  Actually Work; v16 The Window That Breaks Japan's Gambling Law; v17 The Science Behind Slot Machines; v18 The Scientist's
  Insane Time Test; v19 Why Humans Can't Pick Random Numbers; v20 Your Brain's Secret Idea Zone. (01 = newest at
  2026-10-30). 21st reference added later: Why Perfect Railroads Don't Work.
- L41-42 Full contact sheets: `references/measure/sheets/<Title_slug>/sNNN.jpg`, 582 sheets, every 2 s.

## script_stats.md (40 lines) - per-episode script statistics (tools/measure/script_stats.py)
- Table L7-32: 24 scripts (incl. The Pink Prison Cell Experiment, What If Humans Invented Teleportation, Would You Upload
  Your Brain - not in the v01-v20 map; two without duration). Words 112-287; durations 31.0-77.9 s.
- L34-37 Aggregates: **words/s median 3.62 (range 3.12-3.97)**; hook median **14 words (5-25)**; "You see" pivot present in
  16/24, median position **69.35 % of words**.
- L39-40 Use: hook in band, pivot at median position, w/s 3.5-4.1.

## REMEASURE_2026-11-05.md (260 lines) - re-derivation of 8 specs from surviving material (HIGH AUTHORITY: it overrides older reports)
- L3-15 The 8 reports (characters, depth, outlines, lighting, grade, textures, motion, camera_census) cited working folders
  that no longer exist. Re-measured from `references/frames/` (21 episode folders, **3,864 frames**) and
  `references/video references/` (22 videos, 1,247 s) + their `rick-shorts/out/ep01/ep01_mixed.mp4`. Everything in
  `references/remeasure/` (scripts/, data/, out/). Old reports in `references/reports/_backup_2026-11-05_pre-remeasure/`
  (NOT in this bundle). L17-18 rule: "verify the instrument before trusting the reading" (synthetic ground truth first).
- L22-44 **Answer table** (key verdicts):
  - Camera bands (motion.md 2.1): **hold 9.3 %, drift 22.5 %, move 67.5 %** (22 videos) -> CONFIRMED.
  - camera_census.md 3 (hold 39 %, move 26 %) -> **WRONG, retracted** (estimator locked by burned-in caption).
  - Moves per 10 s 6.0 -> 6.8. Our film vs his: **hold 35 vs 9, move 26 vs 68, p90 3.9 vs 24 px/f ~6x too slow**.
  - Quiet-frame push-in: 0.14 %/f read; true ~**0.2 %/f**.
  - **Ink colour #231218** (IQR (24,9,13)-(54,36,40), 651 heads); toon.ts #322228 too light.
  - **Eye spacing 0.265 W** (IQR 0.235-0.281, n 296); code 0.286 too wide.
  - Face fill luma 0.955 (IQR 0.895-0.976). Head side gradient |lr| 0.055 (spec 0.14 over-states ~2.5x); top brighter tb -0.05.
  - Head H/W: visible face fill 0.76 (hair/hats included); 0.93 bare-head "unconfirmed, not refuted".
  - **Outline width 6.9 % of head W** (IQR 5.1-8.2) vs spec 5.0 %.
  - Grade all frames: Y'p50 .451, sat .463, lit C* p50 31.9 - confirmed to third decimal. Day sky upper **#5b96d3**, low/upper 1.24.
  - Black point (28,13,20). Vignette corner/centre 0.702. Edge-ink coverage 40.6 % all / 44.3 % day.
  - DOF above-head blur median 0.59; share of frames blurred >1.0: **7 %** (old 27 % NOT reproduced) -> DOF "on ~1/3 of shots" unconfirmed.
  - Not re-derived: torso width, body HH, shadow ratios, texture patches, step/blink timing.
- L48-114 Camera section. Scripts `cam_raw.py`, `cam_bands.py`, `census_recon.py`. Instrument check L55-67: translation
  exact, **zoom under-read to ~2/3**. Result table L71-78 (median over 22 videos):
  - Def A (translation + zoom x734, 720 px, 30 fps): hold **9.3** (1.2-25.3), drift 22.5, move **67.5** (42-95),
    median **4.1 px/f**, p90 **24.1**, **6.8 moves/10 s**, peak median 20.4.
  - Def B translation only: 18.0/32.0/51.2, median 2.1, p90 12.5, 5.0 moves/10 s, peak 13.3.
  - Def C translation only at 1080 px, 15 fps step: 7.7/19.4/73.2, median 6.3, p90 38.4.
  - census as written 39.1/30.6/26.4 - rebuilt estimator reproduces exactly (39.2/30.7/26.4).
  - Faults: caption not masked (masking: Slot Machines hold 31->14 %, Second Draw 51->16 %, Winning Tickets 34->17 %);
    no zoom term - **zoom active (>=0.05 %/f) in 84 % of his frames**.
  - L95-101 ours (ep01_mixed): hold 35.4 %, move 25.9 %, p90 3.9 px/f, 2.5 moves/10 s, zoom active 55 %.
  - L106-114 motion.md 2.1: peak 13.7 px/f = translation-only; p90 under def A is 24 (range 12-34), not 16.9; use 24 for A,
    12.5 for translation only. Character-animation rows (step 9-12 f, bob 3-7 %, blinks, reaction lead) not re-measured.
- L118-148 Heads. 2,458 detections -> 1,523 clean -> **651 tracks from 20 episodes**. Ray detector: 72 rays, thin dark run
  (Y<0.40, <=0.20 W). Calibrated on synthetic heads (exact). Table L135-146: ink core #231218 = (35,18,24); bright-lit
  heads #221318; big heads #24131a; eye height **-0.10 W (above centre)**; eye-pair shift to facing side +0.008 (report's +0.08
  not found); outline 6.9 % (5.1-8.2); p90/p10 thick/thin 5.0 (untrustworthy); fill (252,242,241). L148: ink "less blue";
  "near-black plum-brown".
- L152-176 Grade: labels by sky colour only (D/G/O); first auto rule 5/10 wrong. Table L163-173 (all 3,863 frames):
  Y' p1/p5/p50/p95/p99 **.101/.152/.451/.858/.948**, mean .475; HSV S mean/p50 .463/.467; lit C* p50/p90 31.9/54.8;
  black point (28,13,20); corner/centre .702; shadows a*/b* +15.3/-4.1; ink fraction .023. Day (692 frames): Y' p50 .554,
  mean .542, S .452, C* 33.0/50.7, black (29,17,25), vignette .806. L175: per-video Y' mean 0.23-0.63, saturation 0.38-0.61.
- L180-190 Sky (D frames): upper #5b96d3; just above skyline #85b7e7; low/upper luminance 1.24 (1.11-1.37). Haze not re-run.
- L194-212 DOF: `dof.py` (edge-spread fit; multi-scale version failed and unused). Above-head median 0.59 (IQR 0.37-0.79,
  p90 1.04, n 334); share >1.0 **7 %**; "build DOF as a chosen-beat effect".
- L216-224 Outlines: strong edges with ink 40.6 % all / 44.3 % day; dark-stroke pixels 2.76 %. Per-edge scans (EW 3.09/3.04/
  2.17 px) hand-placed, not re-derived.
- L228-249 Lighting/textures partly re-derived; table of NOT re-derived items (torso 0.80 W, body 3.5 HH, shot types, camera
  height 0.79, shadow ratios, material patches, step timing, per-edge scans) = "carried, not re-derived".
- L253-260 Build changes: ink #231218; eyes 0.265 W; camera to motion.md 2.1 (move ~2 of 3 frames, p90 ~24 px/f at 720);
  quiet push-ins ~0.2 %/f; head |lr| ~0.05, fill ~0.95; DOF as chosen-beat effect.

## RICK_SCRIPT_PATTERN_2026-11-13.md (57 lines) - all 23 scripts read and counted
- L3 Source `references/video/<title>/*.txt` (Drivers and Night Witches folders have no script).
- L7-20 Measured: words/script **median 220 (112-287)**; sentences median 15, **12.4 words each**; first sentence median 14
  (5-25); opens on a person doing an act 14/23; on "you" 5/23; on a contradiction 4/23; present tense after first sentence
  16/23; "You see" 16/23 - **6 times at 4-11 %, 10 times at 65-94 %, never 12-64 %**; "Wait, what?" 4/23 at 17-61 %; named people:
  Jerry, Gary, Eddie (invented), Edison (real); no dates except "the 1700s".
- L22-27 Three families: (1) laughed-at hero (7: cart, storm oil, railroads, jar, mirror, pink cell, tickets); (2) trick with
  last-line twist (7: knight, grave bell, burglar, cashiers, spear and shield, memory shop, button town); (3) "you"
  explainer (9: slots, second draw, Japan job, pachinko, painkillers, random numbers, idea zone, time test, cannonballs).
  3 pure fiction + 1 paradox tale.
- L29-39 Ten findings: first sentence = whole strange act (doer+verb+object+odd exact number); past tense one sentence then
  present; thing described not named until payoff; a mocker with a 4-12 word joke; a rule with a number makes the clock;
  escalation in dated steps (three steps, PROP_STATES.md); "You see" two jobs (early=world, late=trick); one household
  analogy; last line is the answer then nothing (five stop mid-sentence for the loop; last frame = first frame); true
  stories told as fables (no names/years/places).
- L41-42 Never done: animal hero, woman/child hero, food, medicine, building that must not fall, music, space. "Every hero is 'he'".
- L44-57 Eight story ideas in his pattern (facts from memory, need fact check), incl. "The Bridge That Charged One Secret";
  "In production: Project Pigeon".

## RULES_GAP_AUDIT_2026-11-13.md (253 lines) - which lessons in side notes are missing from CB_RULES.md (self-declared INCOMPLETE)
- L3-7 Question: lessons in `cloud_rules/`, `memory/`, `HANDOFF.md` but not in `CB_RULES.md`. "This audit is NOT complete."
  Read: CB_RULES.md (all 262 lines at that time), cloud_rules (except TEXTURE_3D; fireworks SHOT_SPEC ~60 %), 67 of ~107
  memory notes, HANDOFF 0c-1a; SKILL.md headings + greps.
- L9-18 Summary counts: A (already in) ~70; **B missing, CB-approved: 14 rules + 1 block of 12 build fixes**; C drafts not
  approved: 9; D contradicted: 9 outdated side notes + 6 contradictions inside CB_RULES/tools; tools named but not on PC: 19;
  dead references: 16.
- L20-27 Class A locations (line numbers refer to CB_RULES at that time): CAMERA MOVEMENT, ALWAYS (211; cart army: 100 %
  moving, 6 cuts, 1 pull back in 8, half speed); HANDS ON OBJECTS... (196); MECHANICS, BANNERS, EFFECTS (261); ALWAYS GRADE (83);
  STUDIO_MOTION principles (on ones, snap 70 % in 5 frames, head leads/lags, arcs, counter-move, prop settle, dead still,
  smears, head pop) in section 5 (170-191); grips/kneel/lying/cloth/three sizes etc. section 4 (146-164). Files checked on PC:
  `grips.mjs`, `cloth_live.mjs`, `lie_cam.mjs`, `test_faces.mjs`, `costume_shade` in `film.js`, face presets in `char2d.mjs`.
- L31-149 **Class B (ready-to-paste rule text)**:
  - B10 (L35-38) ONE VOICE also for quoted lines (tone tags [angry], [soft]; no cloned real-person voices).
  - B11 (L40-43) Caption detail: lowercase as spoken, punctuation kept, soft dark drop shadow; one word, or two only when first
    has <=3 letters ("a ball"); film.js default caption style.
  - B3 (L47-51) NO SHADE ON FACES: hat_shadow 0, card_shade amount 0, costume_shade skips skin; pale rim stays. Conflicts with
    CB_RULES lines 132, 140, 141, 166.
  - B12 (L53-57) Footwear: "no shoes; if a story ever needs footwear it covers the whole foot."
  - B13 (L59-62) ONE CHARACTER FIRST (four views on one standard character before rollout).
  - B14 (L64-67) Personality profile lives per film in CAST_PERSONALITY.md.
  - B1 (L71-74) FACES CHANGE AS A STEP: one-frame face change, no in-betweens (`"tween": {"face_frames": 0}`); measured on the
    reference button film (f1194-1195). Replaces the 8-frame face blend pick.
  - B2 (L76-79) CUT AND CHANGE ON THE WORD: every cut/blend/place change within **2 frames of a narration word**.
  - B4 (L81-85) EVERY NARRATED VERB IS SEEN (14 misses on cart army); NO TELEPORT for props; FEET AND EYES ZOOM SHEET.
  - B8 (L87-90) ONE ACTION OR ONE FEELING PER BEAT; ~one face change per line; side-by-side samples for CB.
  - B6 (L94-97) A HOLD IS STILL A CREEP: never parked; creep **~0.3-2 px/f**; same direction into next move; "whip up the
    wall at 2.1 s is ONE move". "measured, the reference camera moves 100 % of the time".
  - B5 (L99-102) animatics at full size `render.mjs --animatic --scale 1` (1080x1920).
  - B7 (L104-108) Highlight = light on the named object: flat saturated glow + soft bloom ~1 s; metal one thin horizontal lens
    streak, never a cross; film.json "highlights" (emissive tint + bloom, "flare": true). Conflict: line 195 "stars after a hit"
    vs line 191 "never stars".
  - B9 (L110-114) PLACES, LIGHT AND SCALE: film >=55 s uses **5-8 places and 2-3 kinds of light**; 1/3-1/2 world-led, >=3
    towering shots; medium size ~20 %; gates places >=4, most used light <=75 %, world-led 25-40 %, medium <=28 %.
  - B15 (L116-119) Crowd faces vary (8 face x beard cards as 64 instanced meshes); crowd walks on own step phases, never glides.
  - B16 (L121-124) Music from <YOUR_MUSIC_FOLDER>; `rick-shorts\audio\library.py`, `library_index.csv`; music in `Downloads\BACKGROUND MUSIC`.
  - B17 (L128-131) every thread links the PC first.
  - Section 8 build fixes (L135-149), 12 traps: run `tools/film_plan.py check film.json` after `plan/gen_film.py`; never regenerate
    film.json mid-render; delete out/.puppet_cache after cast change; no mid-line `//`/`#` comments when patching; check hit
    frame at END of a push; dense strips; two characters same angle read as morph; library walk dir -1 slides (draw dir 1 and
    flip); Blender mask pass world holdout; camera looking south: plan +X = screen LEFT; card light colour must be THREE.Color
    (Vector3 gives NaN/black); Blender subprocess.Popen not run; frame_duration; episode-patched plan tool.
- L153-169 Class C (not approved): C1 STUDIO_MOTION numbers - per-beat table (notice 4-5 f + settle 6-8 f; read hold 8-18 f;
  anticipate 6 f at 25-35 % of strike distance; hold 4-10 f; strike 7 f; impact dip 6-10 px; settle 8-12 f); walk 12/17/7 f
  per step; run 3-6 f per step, 2 f crouch, 6-10 f skid; eyes lead head 2-3 f; blink 4 f every 0.5-2.3 s never mid-line;
  take: freeze 6-10 f then hold 18-30 f; squash on props only; key pose lean 8-15 deg; hands arc 15-25 % bend. Proof clip
  `studio-motion/press_old_vs_studio_v1.mp4` not on PC. C2 char ID registry; C3 clean plate 40-50 % of frame plain; C4 night
  sat 0.50-0.60 (his snow nights 0.59-0.73); C5 card light by three rays; C6 honest time estimates; C7 single writer of rule
  files; C8 look-pass numbers (sun 25-40 deg, blue shadows b* -4 to -12, vignette 0.65-0.75, haze lift 6-14); C9 night light
  conflict. Proposed hard gates (L165-169): static pose gate; drawings-per-second gate; camera gate retune (rests/10 s PASS
  0.5-2.0, dead still FAIL >10 %); read gate (`RULES_READ.md`).
- L173-196 Class D: outdated side notes table (tween 7 f/face_frames 8 replaced; caption_scale 0.5 replaced by 3.9 % of frame
  height; "no haze" replaced; etc.). Contradictions inside CB_RULES: D-I1 faces (self-lit lock vs edge shadow vs B3), D-I2 grain
  ("no grain" lines 75/77/80 vs "fine film grain" 112), D-I3 stars, D-I4 held props (drawn at hand vs real 3D; kit has `held3d`).
  Tools vs rules: D-T1 `tools/film_plan.py` line 497 rewards rest >=30 %, line 499 rests/10 s 2.2-4.5 "aim 3", line 583 rest
  while face >=40 %, line 534 - vs CB_RULES 96 (~1 rest per 10 s) and 211 (moves 100 %). D-T2 static-pose gate claimed by
  CB_RULES 169 does not exist.
- L200-222 Section 5: 19 tools/paths named but missing, e.g. `templates/motion_styles/studio.mjs`, `check_motion.mjs`,
  `compare.mjs`, motion gates in film_plan.py, down-angle check, per-station `dof`, `aim_via`, episode move hook (`puppets.mjs`
  line 110 master library only), fireworks-test sources, `tools/char_id.mjs`, `ep_dissolves`/`renderCoast`, `ep_arms`/
  `ep_card_light`/..., `episodes/cart-army/`, `research/rick-ref-2026-11-11/tools`, `proj.py`/`hall_head.py`/`post6b.py`,
  `edge_shadow.py`, `<HOME>\Documents\claude-animated-shorts\library\`.
- L224-242 16 dead references (listed; incl. `tools/measure/script_stats.py` reads missing `references/scripts/*.txt`).
  START_HERE.md line 14 vs CB_RULES section 0 line 30 disagreement.
- L244-253 NOT READ list (SKILL bodies, ~40 memory notes, library/, references/reports/, rules/, agents/, etc.).
- Conclusion: CB_RULES.md as of 2026-11-13 was internally contradictory and pointed at many missing tools; the reader of
  CB_RULES should check whether these were fixed in the shipped version (other notes files cover CB_RULES itself).

## TEXTURE_3D_2026-11-08.md (216 lines) - Rick's NEWER 3D look (3 new references) - IMPORTANT: supersedes older world specs
- L3-7 Videos: This Shape Saved Roller Coasters (63.2 s), Why Drivers Started Filming The Road (62.2 s), The Pink Prison Cell
  Experiment (65.3 s). **All 1080x1920, 30 fps** (note: older 20 refs were 720x1280). CB's frames at 5 fps (316/311/326).
  Drivers `frame_297.png`-`frame_311.png` are 0-byte files.
- L9-12 Baseline 40 frames from 4 older eps; scripts in `references/.../scripts/` (L213-216: look.py, summ.py, cam.py, camsum.py,
  cuts.py (failed), sheet.py). "No contact sheets or crops are saved: they would be copies of his frames."
- L16-30 Bottom line: **He changed the world, not the characters.** Characters: same flat 2D toon (white head, dark plum ink,
  noodle limbs, flat fills) + stitched seams, heads take scene light colour. World: **game-engine 3D look** - glossy car paint,
  chrome, wet asphalt, galvanised steel, glazed tile, grass blades, hard sun shadows, god rays, bloom, rain, **no ink outlines
  on the world**; foliage stays stylised (painted tree cards, cel clouds). Camera unchanged. Grade darker, cooler, deeper blacks.
  One line: "flat toon characters standing in a stylised-PBR game world, lit like a real-time engine."
- L34-56 Measured table (caption band rows 64-76 % masked), new 477 frames vs old 40:
  fine-detail share 0.39 vs 0.31; flat-field share 0.48 vs 0.56; fine-detail sigma 0.0048 vs 0.0026; Canny edge density 0.031
  vs 0.023; specular sparkle 0.018 vs 0.011; clipped (Y>0.97) 0.90 % vs 0.27 %; **film grain 0.14 vs 0.13 grey levels = no grain
  overlay**; Y' mean 0.46 vs 0.54; Y' p1/p5 0.050/0.133; **black point (7,4,15)** vs (25,13,24) (Pink (24,14,30)); sat 0.45;
  lit C* 21.2 vs 27.8; shadow a*/b* +6/-8 vs +12.5/-4.5; **vignette 0.67** vs 0.80; strong edges with stroke 0.58 (Pink 0.38,
  the honest number); background sharpness top/middle 0.40 vs 0.18 (less blur than before).
- L58-70 Hue shares of saturated pixels: old red 0.16 / orange 0.27 / green 0.08 / cyan-blue 0.43 / violet 0.06; new 0.19 /
  **0.07** / 0.12 / **0.58** / 0.04. "one dominant cool base ... plus one loud accent" (coaster red/orange, car red/teal,
  Baker-Miller pink).
- L72-75 Instrument checks: this camera estimator reads 0.20 %/f push-in as 0.199 (unlike old tile estimator ~68 %).
- L79-108 Materials by eye: car paint clear-coat + reflections, emissive headlights + bloom; asphalt with lane decals, wet
  reflections; coaster lattice girders; glazed concrete block + mortar; grass terrain + blades + dirt decals; gravel roof
  **aliases/shimmers (a weakness, not to copy)**. Stylised: trees cards, cel clouds, smooth gradient sky, clean signage.
  Grain: none ("Do not add grain"). Ink: characters keep ink (#231218, 6.9 % W); **world has no outlines**; line contrast =
  character vs world.
- L112-122 Lighting: strong key + hard cast shadows, ambient fill, AO; god rays, sun shafts, rain/mist; bloom; aerial
  perspective blue-grey haze; characters cast shadows and tint to key colour, own shading flat (one soft gradient); night deep
  navy, blacks (0-7, 0-6, 6-15).
- L124-129 Palette: Y' 0.46, blue/cyan 58 %, warm 7 %, shadows b* -8 / a* +6; one accent per episode (Pink 34 % of saturated px);
  lit C* 21.
- L131-151 Camera table (cam.py, 720x1280, 30 fps, |translation|+|zoom|x734, caption masked, cuts dropped):
  Every Memory 6.2/39.5/54.3, median 2.7, p90 18.9, zoom active 83 %; Pirate 7.6/17.9/74.5, 6.4, 25.5; Spear 9.5/25.2/65.3,
  3.4, 18.5; **Coaster 8.2/15.0/76.7, 6.3, 24.6**; **Drivers 21.2/23.5/55.3, 3.0, 17.8** (dash-cam POV holds); **Pink 5.9/30.1/64.1,
  3.1, 23.0**; zoom active 65-87 %, of which push-in 57-81 %. New 3D habits: POV and vehicle-mounted shots, aerial top-downs,
  **dissolve / double exposure transitions rather than hard cuts** (cut counter failed, no cut rate).
- L155-173 Recommendations: (1) drop Freestyle ink on environment, keep on characters; (2) PBR on hero props, metal roughness
  0.25-0.4; (3) engine lighting, characters receive scene light colour and cast shadows; (4) grade cooler: black point (7,4,15),
  b* ~-8, a* ~+6, one accent, vignette ~0.67; (5) keep foliage/clouds/sky stylised; (6) avoid aliasing; (7) camera unchanged,
  add POV/aerial. Supersedes textures.md "few flat colour fields" and outlines.md 40-45 % inked edges **for environments**.
- L175-181 Caveats: old baseline small (40 frames); materials by eye.
- L183-209 **How characters are made: HYBRID** - world 3D, characters = **2D vector drawings as flat cut-out cards inside the 3D
  scene**. Evidence: heads stay perfect circles/beans from any angle (Pink f235, Drivers f1); 3D objects pass in front (benches
  Pink f170/183; car seat/steering wheel Drivers f1, f261); cards parented to vehicles (coaster rider upside down f287); poses
  drawn per shot. Face fill RGB: day (255,248,250)/(253,249,243); **night coaster (251,245,233) still white**; blue prison shade
  (151,152,168); rain (215,220,225); pink cell (232,191,214). => mostly self-lit, tinted by strong coloured light, darken in
  shade. Screen overlays (CCTV scan-lines, dash-cam). Build recipe: draw characters (toon.ts Pen, 4 views, bean head h/w 0.93,
  ink #231218), export transparent cards, place in Blender as camera-facing cards at real depth, parent to vehicles, **shade
  ~half emission + half lit**.

## acting.md (46 lines) - REACTIONS composition, 12 acting beats timed to the word
- L3-4 Built 2026-11-05; composition `src/videos/bridge/Reacts.tsx` (Remotion id `Reacts`) - NOT in bundle (it lives in "your Remotion project").
- L6-7 "A reaction is a shape in time"; 12 beats, 2.4 s each.
- L9-17 Law (from motion.md 3): (1) **change lands 0-3 frames BEFORE the word onset** (measured -1, -3, 0, 0 across four
  episodes); (2) swap is instant, one frame, never cross-fades; (3) a blink covers the swap; (4) body takes hit first, rise
  over 3 f, monotonic decay ~26 f (CB: short settle = hiccup; damped cosine = wobble).
- L19-34 Twelve beats with lead: DOUBLE TAKE 3 f, FLINCH 1, REALISATION 2, STARTLE 0, SLOW BURN 3 (no hit), DEFLATE 1,
  PERK UP 0, BRACE 2, EYE ROLL 1, RECOIL 3, RELIEF 0, TOLD YOU SO 2.
- L36-39 Leads spread across 0-3 deliberately ("all at 2 f reads as machine timing").
- L41-42 "Two beats carry no impact at all (SLOW BURN, RELIEF, EYE ROLL)" - text says two but lists three (minor inconsistency).
- L44-46 timing ribbon printed under each beat.

## character_census_2026-11-09/CENSUS.md (36 lines) - Rick's character census
- L3-6 All **24** reference episodes, every 6th frame (~830 frames, 4 parallel agents), **169 cast entries, 63 full-body
  measurements**; units W = outer head width; ruler reading +-5 %; ink/eyes/outline from the 651-head pass.
- L8-21 Bodies (Rick median, IQR | ours | proposal):
  - total height **3.45 heads (3.28-3.60)** | 3.13 | legLen 1.18->1.32
  - torso length **0.94 W** (0.90-1.07) | 1.03 | H 1.02->0.95
  - legs (torso bottom to sole) **1.22 W** (1.13-1.31) | 1.09
  - torso width **0.70 W** (0.66-0.83); **0.55 just under the chin** | 0.82 | medium .72, slim .66, stout .85, tall .64
  - hand dot **0.11 W** (0.09-0.12) | 0.15 | handR .075->.055
  - leg stroke / arm stroke **0.045 / 0.039 W** | 0.058 | width .06->.045
  - foot **0.16 W** (0.09-0.20), bare stroke, **no shoes (70 of 80 cast)** | 0.30 | footLen .30->.17
  - hands hang at ~0.5 of torso length (0.42-0.70) | ~0.8 | armLen 1.0->0.9
  - eye spacing **0.246 outer W (= 0.265 inner)** | 0.22 outer
  - head: visible head 0.90 W tall (hair/hats cut top) | keep circle
  - ink **#231218**, side outline thicker, lit side can drop to a white edge | ours #3a2a33
- L23-30 Cast: builds medium 77, slim 34, kid 11, old 8, stout 7 (stout torso up to 1.2 W). **Skin white on 160 of 165
  humans**; scene light tints it (lavender night, peach lamps). Feet bare stick almost always. Costume: shirt 61, suit/blazer/
  jacket 30, robe/tunic 16, coat 15, vest/tank 11, uniform 11, tee 9, dress 7. Role marks: tie 11, buttons 11, belt 8,
  badge 6, bow tie 5, pocket 5, apron 3, neckerchief 3, lanyard 2, name tag 1, patch 1, star 1; 41 no chest mark. Hats: hat
  23, cap 18, bandana 6, helmet 5, beanie 5, crown 2; bald 11, bun 7. Patterns none 122, stripes 23, dots 9, plaid 4, print 2;
  one pattern max.
- L32-36 Meaning: ours too short/wide/chunky; add badge/star, name tag, lanyard; rest matches. Sheet `now_vs_rick_matched.png` (not in reports dir).

## character_style.md (95 lines) - reference character style law (studied 2026-11-04)
- L5-20 Six laws: head same warm white **~#fffaf7** for everyone; one ROLE ICON worn high (cop star cap, balaclava band,
  bucket hat with lures, curly mop) - their leads Eli (card in hat band), Royce, Bigelow, Pip; hair as identity shape,
  consistent across views; one vibrant signature colour block + role details >=5; shade = two-tone CRESCENT, cloth shade ratio
  ~[0.80,0.78,0.88]; all four limbs same dark tone, leg+foot one bending line, no shoes; faces vary by lids/brows/specs/
  stubble/freckles (FaceDNA).
- L22-23 Full-atlas study: 152 face crops, 19 episodes; sheets at `C:\remotion-tmp\face_atlas\faces_1-4.jpg` (Windows path, not in bundle).
- L25-42 Face taxonomy: eyes change size with emotion (deadpan heavy-lid bars or small dots; excited big circles + dot pupils;
  worried round + tiny pupil; happy closed arcs; pain X-scrunch); brows thick bars close to eyes, angle acts (fix 5u->6.5u
  weight, 20u->16u height); mouths: deadpan tiny line, talk soft grey oval, big emotion white teeth + red/pink interior; blush
  exists on kids/grandmas/embarrassment (contradicted by expressions.md which says no adult blush); facial hair big shapes;
  hair = flat filled shape hugging skull; features cluster centre-low; bold ink.
- L44-66 Outfit taxonomy: torso = one flat colour block, simple neckline; plackets (line + button dots); role icon on chest or
  head; patterns one max; hats always carry a BAND line; arms bare dark sticks, all detail on torso/head; arm length hands at
  hip (adults) / mid-torso (kids) (fix armK = (torso+0.08)/1.12, kid ~0.83); hair under hat = edge slivers, never a mark inside
  face; no shoulder stubs; specs thick rings centred on eyes; talk-mouth interior grey; default eye heavy-lidded almond.
- L68-70 Creativity gap: hat-band as story pocket (theirs).
- L72-95 ROUND 3 geometry CB signed off (2026-11-05). Source `<HOME>\Documents\claude-animated-shorts` -
  `references/reports/characters_v3.md` (NOT in bundle; "hair or hat covers top 25-30 %", bare head H/W 0.95),
  `lab/chars_v2/heads_manual.json` (315 heads), `lab/characters/toon_v3.ts`. Rules: **hat seat 0.28-0.30 of head height, never
  lower** (eyes ~0.5, brows ~0.35); hat body clears skull ~7 %; hairline straight; hair under hat = temple wedges outer ~18 %
  of head width down to eye height; no nose tick on side/3-4; side view legs spread (far -17u, near +19u) with filleted knee;
  **limb lines 5.5u strokes, 6u hand dots**; arms anchor to torso width at shoulder height (`halfWAt()`); role icon needs a mark;
  **leg = one smooth shallow bow**, hip ~0.975 of leg length, knee ~7u forward of hip-ankle midline (no dog-leg IK zig-zag).

## expressions.md (116 lines) - expression census (face vocabulary)
- L3-10 `face_harvest.py` 2 fps from 22 eps, 190x190 crops, dedupe >0.80 correlation -> **1,445 distinct faces, 19 sheets**;
  author read 6 sheets (~420 faces); counts by eye (dominant/common/rare).
- L19-32 Headline: (1) **the lid IS the brow** - most faces have no separate brow; floating brow only on anger/raised surprise
  (~1 in 6); (2) **~a third of faces have NO MOUTH** (most common mouth state); (3) features sit **low and wide: eyes 55-62 % down
  the head**, mouth ~1/5 head width close under eyes, everything in bottom 40 %.
  (Note: REMEASURE measured eye height -0.10 W ABOVE centre, and character_style says eyes ~0.5 - these disagree.)
- L36-54 Ten eye shapes: E1 flat lid bar (dominant), E2 half-lidded disc (dominant), E3 ring eye, E4 solid dot, E5 wide ring
  shrunk pupil (shock), E6 up-arc closed (joy), E7 down-arc closed, E8 angry wedge (lid+brow merged), E9 scrunch, E10 side
  glance. Not in set: spiral, heart, star, X eyes.
- L56-70 Mouths M0 none (dominant), M1 short dash, M2 shallow up-arc, M3 down-arc, M4 squiggle, M5 grit rectangle with **5-6
  vertical tooth divisions** (signature), M6 open D-grin with top tooth row, M7 small open oval, M8 smirk. No tongue.
- L72-84 Marks: only the **sweat bead** (single blue teardrop at upper temple, half outside outline); steam as prop; no anger
  cross, tears, adult blush, shiver lines, sick blob.
- L86-94 Geometry: eye height 0.55-0.62 from top; mouth 0.72-0.78 down, width 0.18-0.25 W closed, up to 0.45 W open; glasses
  ride over unchanged eyes; 3/4 view: feature cluster slides to near side, far eye compresses (not rotated).
- L96-107 Fix list for their engine (brow optional, MouthK "none", eye+mouth pairs instead of 48 brow-angle expressions,
  delete invented marks, drop spiral/lick, add `wedge`, teeth 5-6 dividers, separate calm vs smile_closed).
- L109-116 **Default face: "flat lid bar eyes, slightly slanted, set low and wide - and no mouth at all."**

## sound.md (63 lines) - loudness measured on 21 videos (ffmpeg ebur128)
- L9-31 Per-episode table: integrated -14.0 to -15.6 LUFS; LRA 1.6-3.5 LU; true peak -1.3 to -3.6 dBFS.
- L33-35 **Aggregates: integrated median -14.1 LUFS; LRA median 2.1 LU; true peak median -2.1 dBFS.**
- L37-43 Targets: -14.0 +-0.5 LUFS; LRA 1.6-2.6 LU; true peak <= -1.5 dBFS, limiter ceiling -2.0; music+SFX only **5-10 dB under
  speech** (bed loud, from STYLE_BIBLE); **dead air: word gaps >0.25 s total under 1 s per video**.
- L45-58 Phase B cue alignment NOT measured (SFX hit within +-2 f expected, duck 5-10 dB with <150 ms recovery, music grammar).
- L60-63 Bridge template: mix.py targets -14 LUFS with ducking; user rule music +3 dB, SFX -6 dB relative.

## gravebell_lessons.md (94 lines) - "What the Grave Bell Really Meant" deconstruction (2026-11-05)
- L3-5 Source: a walkthrough of how that episode was built + their 119 frames `references/frames/What the Grave Bell Really Meant*`.
- L7-17 (1) FACES CHANGE ON THE WORD: **~49 expressions** in that episode; swap exactly on the earning word (verified against
  captions). Their plan: EXPRESSION TRACK word->(character, expression) from words.json; reaction 0-3 f before onset; their
  "two-speed law" (1-frame swaps for reactions, 15-25 f arcs for feelings).
- L19-25 (2) MOUTHS MOVE WITH THE VOICE when narration quotes a character (mouth channel driven by syllable timing).
- L27-35 (3) SOUND LANDS ON ITS WORD + signature rhythm (bell: three short, one long).
- L37-44 (4) **SHOTS, NOT PANELS: 11 shots -> 33 framings**; camera flies set to set inside a shot, CUTS only on a place jump;
  "matches our measured **11.4 dissolves/min vs 0.6 cuts/min**". Plan: regroup 15 beats into ~5-6 continuous shots.
- L46-54 (5) COLOUR TELLS WHERE YOU ARE: each location owns a colour (amber-earth underground, blue-violet night street,
  candle-amber bedroom, dark violet room with hot window, green daylight flashback, teal-pink sunrise); each cut lands in a
  different colour family.
- L56-61 (6) one spot-from-across-the-room detail per character; **four named characters, no more**.
- L63-75 (7) CUTAWAY (cross-section) conditional: only when the mechanism is hidden behind a surface (CB: "adapt the cutaway only
  if it makes sense"). L77-81 (7b) every adopted device needs a trigger condition.
- L83-87 (8) SOUND-OFF TEST gate; "is anything blocking the face?".
- L89-94 (9) Script shape: setup in one line, turn, twist just before end, ~60 s no idle second, strangest picture in first
  2 s, every line names a picture, twist not guessable at halfway. EP01 (railway) twist at 83 %, 63.9 s.

## camera_census.md (166 lines) - camera census of 22 episodes; **SECTIONS 3-5 RETRACTED** (see REMEASURE)
- L3-4 Retraction box: estimator unmasked caption + no zoom term; motion.md 2.1 stands; ours 35 vs 9 % hold, p90 3.9 vs 24 px/f.
  Section 6 (stations/parks) method unaffected but reference counts used the same estimator -> should be re-run.
  Cited folders (`references/motion/`, `cam_census2.py`) no longer exist.
- L12-22 v1 bug: scale clause made every episode "100 % moving, 1 segment"; 128-px thumbnail -> 1 px = 0.78 % width.
- L24-42 v2: phase correlation on 256-wide thumbnail, parabolic sub-pixel fit, 15 fps, reported at 1080 wide; cuts = frame
  difference >0.085 excluded. Synthetic check exact above 0.5 px (0.25 px reads 0.143).
- L44-58 RETRACTED table: median hold 39.1 / drift 30.6 / move 26.4, median 0.46 px/f, p90 12.1, 5.3 moves/10 s; bands
  hold <0.3 px/f, drift 0.3-2, move >=2. Ours 56.2/25.7/18.1, p90 4.1.
- L60-99 Disagreement discussion (resolved in 2.1's favour); section 5 superseded.
- L103-130 **Section 6 (still valid in method)**: continuous moves A->B. Parks = runs <0.5 px/f >=0.4 s; travels >=2 px/f.
  Reference (8 eps, 122 stretches): **median uncut stretch 2.1 s**, 2+ parks 22 %, a real travel between parks 17 %, longest
  chain 9. Ours: 4.7 s, 57 %, 43 %, 6. "His travels arrive on something and stop"; "a short uncut piece, usually about one
  thing, then a transition". Cut detector can't tell cut from whip.
- L132-166 6.1 Built `src/videos/bridge/aim.ts` (stations `{pos, look, dwell}` + travel; `stationAt` holds exactly 0.00 px/f;
  smootherstep arrival). Speed passes: v1 ~140 deg in 18 f -> peak 206 px/f; v2 ~45 deg/40 f -> 51; v3 ~22 deg/40 f -> 32
  and 26. **At fov 42 on 1080-wide frame, 1 degree of rotation ~ 26 px; his measured move size ~101 px = under 4 degrees of
  swing**; travels mostly translation, ~40 frames a leg. **His move peaks: median 13.7, p75 24.6, p90 36 px/f.** "He reframes
  between NEIGHBOURS. He does not sweep the room." Three-station travel ~5 s; only 17 % of his takes contain one.
  (Note: L148-153 the later rule B6 in RULES_GAP_AUDIT says rests must never be exactly parked; this 0.00 px/f park was the
  2026-11-05 approach, later replaced by REST_PX creep in PIPELINE_AUDIT.)

## camera_census.json (265 lines) - data behind the RETRACTED census section 3
- Structure: one dict keyed by **22 episode titles truncated to 26 characters** (e.g. "An Unstoppable Spear vs an"); each value
  has 10 fields: `frames`, `cuts`, `hold_pct`, `drift_pct`, `move_pct`, `median_speed`, `p90_speed`, `moves_per_10s`,
  `move_peak_median`, `segments`.
- Totals (computed by reader with python -I): 22 episodes, 18,140 frames (at 15 fps), 3,694 "cuts"; hold median 39.15
  (29.2-60.6), move median 26.35 (14.4-39.1), frames per ep 465-1168.
- The "cuts" values (19-304 per episode) are frame-difference events at 15 fps (>0.085), which also catch fast moves/whips
  (camera_census.md L123-126) - NOT real cut counts. Records are uniform and repetitive; read head and tail, computed
  aggregates, did not read every record. Whole file is from the retracted estimator: do not build to it.

## creatorize_comparison.md (256 lines) - Creatorize engine vs this skill (2026-11-08) + ports
- L3-6 Read from `Documents\Creatorize Suite\projects\the-saddle-makers-two-needles` (another product, local Windows path; not
  in bundle): ~10,200 lines, 35 modules, 4 API docs; it studies the SAME reference channel, cites frames ("his f420-431").
- L8-10 Summary: "ours is a drawing engine plus a reference study. Theirs is an animation system."
- L14-28 (1) Animation as data: `evalPose(timeline, t, rest) -> Pose`, pure, seekable, ~0.01 ms/frame; tracks base/clips(in/out
  blend, hold, weight, mask, additive, '@')/walk/face/say/blink/look/plants/sit_on; layer order rest -> base -> face -> walk root
  -> clips -> walk legs/bob/arms -> planted feet -> plants -> look. Theirs vs ours (`Faces.tsx`, `Moves.tsx`, `Reacts.tsx` each
  hand-coded).
- L30-40 (2) world constraints/IK: `plants`, `armX.reach`, `reachBend` (shoulder within .85 armLen; COMPOSE WARNING at 40 deg),
  `grab_collar` tracking. L42-49 (3) props change hands on contact frame (`props.<id>` world/hand:R).
- L51-58 (4) **Lip sync: nine visemes** (`v_rest v_M v_E v_A v_O v_F v_L` listed - only 7 names shown), **2-frame lead, ~2.3 f per
  shape, vowel holds <=5 f, consonants <=3 f**, longest O promoted to big `o`, every second short closing drawn as slanted line;
  `stress` word drives one brow raise. Ours: `talkMouthK(open)` 3 shapes from amplitude.
- L60-70 (5) **face-rhythm limiter** `compose.js faceLimiter`: **eyes hold >=8 f, brows >=8 f, mouth >=6 f outside speech**;
  blinks and <=2 f squints pass; brows locked during own line except one raise on stressed word; closed-eye smile accent decays
  after 8 f; switch `faceLimit: false`. Ours: hard-coded `HOLD = 34`.
- L72-79 (6) height/gravity: `fall` g = 20 D/s^2, legs modes float/tread/hang/climb/stand, `place` keys. L81-89 (7) regression:
  `lab/eng10/same.mjs`, test suites, `tools/checks.py` (same, calm, flicker, face); "Ours is not under version control".
  L91-98 (8) typed wardrobe (layered garments, `validate_specs.mjs`).
- L102-112 Where "we" are ahead: **1,445 harvested faces, 2,275 harvested bodies**, camera census, verified instruments.
- L114-123 Take first: timeline/clip model; face limiter; same.mjs regression; visemes; world props + reach/plants.
- L127-194 PORTED `anim.ts` (CB: "Port it"): files `rick-shorts/src/videos/bridge/anim.ts`, `timelines.ts`, `TimelineDemo.tsx`,
  `animcheck.ts` (not in this bundle's reports; they are in the user's Remotion project). Architecture port, not rig. Layer
  order rest -> base -> face keys -> clips -> blink -> face limiter; numbers blend, strings snap; channel ending `+` additive.
  Checks via `node C:/remotion-tmp/animcheck.cjs` (8 OK: pure, seek, limiter min run 9 f, speed 0.0040 ms/frame, flicker 11->3
  swaps). Mistakes fixed: O(n^2) limiter; timeline inside React component. `Anim.tsx` renamed (Windows case-insensitive clash).
  Not done: clip library starter (`react`, `burn`, `drift`, `gesture`, `travel`, `sit`, `blink`); no IK/props/visemes/gravity;
  `src/videos/onoda/Bridge.tsx` 6 TS errors.
- L198-256 CATALOGUES PORTED: `faces_data.ts` **49 expressions**; `reacts_beats.ts` 12 beats; `moves_data.ts` **44 items**
  (checks say 50 items - minor inconsistency, L210 vs L230). New clips `idle` (hold -> drift 26 f -> hold), `gaze`, `weight`,
  `breathe`, `bodypose`. RIDES (`ridePose`) not ported. catcheck: head dead still 57 % of frames in Faces; SNAP throws head
  3.03 deg; DOUBLE TAKE 7.00 deg; all 12 beats 0-3 f before the word. Regression table: Faces mid-hold still 58->53 %, Reacts
  first port 11 frozen frames caught (breath peak at smootherstep zero-derivative) and fixed by `breathe` t0 = -index x HOLD.
  Pixel-identical after port: Faces 0 %, Reacts 0 %, Moves 34.5 %.

## railway_notes.md (246 lines) - texture + VFX study notes (railway, lottery, slots, random numbers, jar, pink, burglar eps; 2026-11-04/05)
- L3-22 **VFX trigger table**: one effect per beat, landing on word onset 0-3 f early. REVEAL -> light-sweep reveal (repaint
  not brighten) or spotlight/halo (yacht v08 s010); REWARD -> object carries its own light (string bulbs, glow-from-within);
  COUNT -> emissive number device ticks per word (LED counter, tally slots, drum digits + SFX tick) (v17, v19, button ep 0047);
  OBJECT OF DESIRE -> emissive device lights the face; IMPACT -> impact flash + **4-5 f ring/burst + camera kick (flip-sign, 7 f)**;
  SPEED -> speed lines + whip blur **only with real motion >=45 px/f**; MAGIC -> **4-6 four-point stars, 4-5 f life** at object
  edge; MOOD/TIME -> whole-scene palette change; DANGER far away -> dust plume 3-tone flipbook + debris + birds; nothing ->
  **NO effect (80 % of all reference frames)**; push-in is the only emphasis. Rules: never two effects per beat; effect light
  obeys palette; every effect is a WORLD object or NOINK sprite card, never a screen overlay.
  (Note: the stars here conflict with B7 in RULES_GAP_AUDIT where CB rejected stars as too cartoonish.)
- L24 railway sheets `references/measure/sheets/Why_Perfect_Railroads_Don_t_Work/` (33).
- L26-40 Railway textures (frame_030, "the texture bar"): **ballast every stone drawn**: 5-hue set (terracotta/peach/slate-blue/
  cream/brown), 2-tone form shade (lit top, dark bottom), thin dark contour, dark gap, sizes vary ~2x; in shadow cool blue-grey
  keeping 2 tones; rail = dark iron with near-white WORN BAND on running surface; sleepers pale grey-brown grain streaks, ink
  edges; purple viaduct band striped, hazing; big soft SUN GLOW in day sky; measuring tab prop. Camera at knee height -> floor
  is biggest surface. Implementation paint.ts `stoneField()` or Blender bake.
- L42-58 Bar set: ground density (no two neighbours same tone); soft sun glow by day ~1/4 frame wide upper centre; rail-level
  insert (extreme low angle, diagonal convergence, heavy dutch, foreground ballast in DOF); acting micro-changes on ones (brow
  angles shift near every frame while silhouette locked); costume as prop language (bowler + yellow waistcoat + watch chain).
- L60-74 Lottery v08: light-sweep reveal travels bow->stern **~15 f**, repaints warm; string-light bulbs HDR dots (bloom threshold
  1.0); glow-from-within (cyan pool); moon/sun halo (glow e-fold 14-21 px @720, +0.23-0.50 near edge); night reward palette
  purple->pink horizon, teal water, lit object only warm thing; mouth sync (Kyle's mouth changes shape nearly every frame:
  line / small-o / wide-o / tongue - note: conflicts with expressions.md "no tongue-out mouths").
- L76-82 Highlight kit: number pop (scale-up 2-3 f + settle + glint), shine sweep, sparkle burst (4-6 stars, 4-5 f), radial glow
  pulse, gold glint dots; flat sprite cards on NOINK; "no-captions rule stands" (props/numbers are world objects).
- L84-115 **Two acting speeds**: REACTIONS instant (1-frame swap under blink, 0-3 f before word, no in-betweens); FEELINGS gradual:
  Memory s020 smile builds **~15-20 f** through lid in-betweens + head tip; Japan-job s014 dead still ~3 s while eyes narrow
  over ~20 f, contrast staging ("the sad one is the still one"); Memory s036 chain of small steps each held **8-15 f, ~2.5 s
  total**, face only, warm->cold-blue dissolve carries emotion; railway s008 brow micro-shift. Rules: the FACE acts, the body
  stays still (body joins only big beats); eye darts = nervous; tiny pupils = shock; half-lids = deadpan/smug; closed+smile =
  warmth; head loll **12 deg in 9 f, hold, return**; reversals as two-expression cuts (lottery s008); one emotion prop at a
  time (sweat drop, music note, "!"). Build: `emote(from, to, dur 12-20f)` in cast.ts, quantised ~6 steps; brow micro-angle +-3 deg.
- L117-124 ENTER-THE-PHOTO transition (memory ep): push into a Polaroid, border slides off, still comes alive; flashback dreamy grade.
- L126-146 **Smart transitions** (painkillers s003): object-carry dissolve **~4-6 f** around a moving object (pill swallow ->
  stomach); fly-through (push into opening, dissolve hidden in push); POV dive (push into container, white ring flash);
  follow-the-stream (storm oil). "**the channel almost never hard-cuts (0-1 per video) - travel IS the edit**". TRANSIT spec
  { fMid, dur 6-8, objPath(f) } in story.ts. In-world humour signage ("ACID SPA 98.6 F / NO PILLS AFTER 9", "TO BLOOD ->").
- L148-161 One-accent interior (Pink Prison s010): teal/grey-blue block walls, pale floor, overhead strips, soft top light, long
  soft contact shadows; pink door only saturated thing, window slits glowing; yellow floor leading line; pocket-watch insert.
- L163-180 Night (burglar v10 s001): ONE elliptical pool of cool blue-white moonlight on the action, diagonal light slash on the
  wall, deep navy outside; vignette is DIEGETIC ("our post vig must stay at the measured 0.86 corner and no more"); burglar
  near-silhouette with white eye-band; scene changes **LONG (~15 f) dissolves** with matched softness on both layers;
  time-passage dissolves sweep a sun-pool.
- L182-194 Ticket glow (v06 frame_080): dark navy panels of dot-matrix digits, cool pastel hues at low brightness; winners warm
  gold **#ffd27a** HDR + radial halo; tickets tiled 3 in frame; coins/vault emblem with ray burst.
- L196-208 Number VFX: "a number is always an EMISSIVE DEVICE in the world, never a flat overlay": 7-segment LED red digits, roll
  digit-by-digit **2-3 f per step**, ease-out; tally board slots light per counted word; mechanical drum counter "0047";
  device light on face; glass sweep; emissive SPIN button. Count lands on number words.
- L210-224 Landscape wide (jar s024 ~46-48 s): three depth bands (foreground saturated hill + figure + 2-3 props / mid patchwork
  fields 4-5 greens/ochres / far city washed to sky luminance); framing tree in top corner blurred; big sky with soft sun glow;
  birds 2-3 px; event in far band (dust plume); night->morning 2 s cross-dissolve.
- L226-230 Status: railway video has no per-topic measurements; "pink paint in prison" episode not then in folder.
- L232-246 Trains: across 119 frames the locomotive appears only as dark silhouette in tunnel with one hot headlamp, tiny far
  shape, or off-screen. Rules: stage trains as backlit silhouette + emissive headlamp + steam or small with atmosphere; a prop
  shown big and lit must carry real geometry (smokebox door, lamp, number plate, buffer beam, cowcatcher slats).

## locomotion.md (211 lines) - walk/run engine report (2026-11-05), composition `src/videos/bridge/Moves.tsx` (Remotion id `Moves`, not in bundle)
- L8-21 `bodySide` walk already built to motion.md 3: stance/swing, cycloid swing path (foot leaves/lands at zero ground speed),
  hip height solved from planted foot (bob from mechanics, not a sine), **lean 1 deg at passing, 7 deg at contact**. Gaps: no
  run; `bodyFront` walk = simple alternating foot lift; arm swing gated on `mode === "march"`.
- L23-41 Run (engine design, NOT measured on Rick): duty factor walk 0.50 / **run 0.36**; stride walk **1.07 head widths** / run
  1.68; swing lift 34 u / 64 u; support compression 3.5 % / 8 %; lean 4 +-3 deg / 10 +-3; arm swing +-30 / +-44 deg; run has a
  ballistic flight. bodyFront run: bob 9 % p-p (walk 5 %, stroll 3 %), foot lift x2.1, sway x1.6, arm swing x1.9.
- L43-60 Verified by render: stroll 26 f cycle 6 px lift; walk 22 f 6 px; march 18 f 0 px; run 14 f 76 px; sprint 11 f 79 px.
  "43 % airborne" figure is inflated and not quoted (design 28 %).
- L62-76 **Rick's run never found**: harvested **2,275 full figures across 22 episodes** (`body_harvest.py`, 3 fps; sheets at
  `C:\remotion-tmp\bodies_out` - not in bundle) - no running figure. From him: legs two very thin near-straight lines, **no visible
  knee joint even mid-stride**, standing feet under hips never splayed, arms thin curves ending in a small dark dot, torso capsule
  far narrower than head.
- L78-82 **Gait rate (measured on him, motion.md 3): 9-12 frames per step = 2.5-3.3 steps/s**; theirs was 15 f. Catalogue: walk 11 f,
  march 9 f, run 7 f, sprint 5.5 f per step. **Drawing on ones** (moving character changes every frame).
- L87-105 CB corrections ("small steps, running don't spread legs"): walk stride 1.57 -> **1.07 HW**; run 2.37 -> 1.68 HW; stand 0.36 HW;
  run knee pitch 58->40 deg, lean 13->10, compression 10.5->8 %, lift 96->64, arms +-56->+-44. Canvas head width ~236 units.
  His measured 1.76 HW stride is censored/unreliable; strides set to CB's correction.
- L107-127 `poseAt(name, t)` 12 named poses as actions; kick/throw wind-up **3 f to load, ~6 f held, 1-frame strike** (motion.md 3);
  `gesture` on FrontOpts (bug: ArmPose branch `arms.length = 0`); `phase` on `ridePose` (crank/oar IK); `breath` on SideOpts,
  hold-then-shift sway. Per-frame change for 38 items: knockout 0.10, lie 0.13, sleep 0.17 (x10^-3), arm poses 0.26-0.32,
  gestures 0.55-0.85, walks 8-11, runs ~20.
- L130-155 Knee fillet radius 14 -> 70 (`smoothPath` clamps to 0.45 x shorter segment), arc segments 6->10, ankle radius 13; elbow
  moved 1.12x -> **1.30x torso half-width + 7u** (arm bows outside body with daylight); front swing knee rise 0.08 -> 0.34 of lift,
  sideways bow 0.16 -> 0.10. Measurement error: ground line row must be excluded (`gaitcheck.py`).
- L157-185 Elbow fillet radius 60, 10 segments in `bodyPose`. Six seated poses (`sit_nervous` knee bounce, `sit_afraid`,
  `sit_rub`, `sit_ready`, `sit_slump`, `sit_wait`). Geometry: horizontal thigh + vertical shin needs **hipY = 0.50 exactly**.
  Open issues: sit_rub torso slices head; sit_slump legs merge; panic vs cheer similar; car ride head in windscreen.
- L187-211 Front-on sit: `SitPose` and `tap`; torso half-width ~39u; knee/foot spreads afraid 10/10u, nervous 14/15, wait 40/44,
  ready 46/34, rub 52/54, slump 68/80. **Foot tap: 11-frame beat, snaps up 2 f, drops 2 f, waits** (toe lifts, heel planted).

## motion.md (441 lines) - camera grammar + character animation, reference vs ours (KEY REPORT; section 2.1 confirmed by REMEASURE; section 3 "carried, not re-derived")
- L3-4 Re-measure box: 2.1 CONFIRMED (hold 9.3, drift 22.5, move 67.5, 6.8 moves/10 s); quiet push-in true ~0.2 %/f; p90 with zoom 24 px/f;
  13.7 peak = translation-only. Script folders `references/motion/` lost.
- L7-11 Units: **px at 720x1280 (x1.5 for 1080x1920), f at 30 fps**; reference 20 shorts, **32,337 frames**, caption band excluded.
  Ours computed from code (ourcam.py runs CAMS/run()/camAt() via node).
- L13-29 Verdict: (1) **reference camera glides: symmetric ease-in-out ~10 f in, ~10 f out, ~23 f total, median peak 14-16 px/f**;
  their moves were 3-frame snaps peaking at median 115 px/f (up to 488); STYLE_BIBLE's "ease-out burst" grammar is wrong.
  (2) camera almost never dead still; quiet frames keep pushing in; **no hand-held float**; impacts = 6-7 frame kicks flipping sign
  every frame. (3) **characters on ones; no line boil, no squash/stretch, no smears, no idle loops**; acting beats land 0-3 f before
  the word. (4) Walks bouncy and planted: **bob 3-7 % of height**, lean 1->7 deg every step, **step 9-12 f**, stance foot sticks.
  (5) **Blinks every 0.5-2.3 s, 4 frames (half / shut / shut / half)**, plus one on every expression swap.
- L31-50 Method: 9-tile sub-pixel phase-correlation similarity fit (translation, zoom, roll) at 360x640; tile bands 3-29 %, 29-56 %,
  80-97 % of height (caption excluded); path smoothed Gaussian sigma 1.2 f; speed = translation + zoom x 734 px; classes hold <0.3,
  drift <2, move >=2 px/f; bursts = peaks >=6 px/f. Characters: NCC tracking, frame-diff hold detection, eye-strip blink counts,
  mouth blob vs voice RMS at lags -4..+4.
- L54-80 **Table 2.1 (reference median, range over 20 videos)**:
  - hold 10 % (1-27), drift 24 % (4-38), move 65 % (34-94) [re-measured 9.3/22.5/67.5]; median speed 3.6 px/f (1.3-12.9) [4.1];
    p90 16.9 (9.7-29.4) [24.1]; moves/10 s 6.0 (2.9-8) [6.8].
  - **move peak 13.7 px/f (p25 5.9, p75 24.6, p90 36)**; **burst attack 10 f (p25 6, p75 18), release 10 f (p25 6, p75 19)**;
    attack/release 1.0: **62 % symmetric, 18 % ease-out, 20 % ease-in**; speed at +-10 f from peak = 0.6 of peak (FWHM >20 f).
  - **size of one move 101 px, zoom 23 %** (ours 331 px, 46 %).
  - strong moves (peak >=25 px/f): attack 8 f, release 7 f; e.g. v14 160-240: 1->38 px/f in 16 f, 12 f plateau, 13 f release.
  - zoom in quiet frames active 70 % of frames, 83 % of those push in; rate median 0.14 %/f (true ~0.2), p75 0.34, p90 0.70.
  - **push-in runs (>=12 f): 336 push-ins vs 180 pull-outs; median 35 f, +22 %, 0.61 %/f**; slow ones (<0.3 %/f) 25 f, +3.7 %.
  - snap zoom v08 0.4->5.9 %/f (+38 % in 14 f); crane pull-back v03 up to -4.6 %/f, ~45 f speeding up, ~60 f slowing down.
  - **roll moves 3.2 per 10 s, median 3.6 deg over 18 f (p75 8.1, p90 17.5)**.
  - hand-held float: none (residual 0.08 px).
  - **impact shake (v14 spear): offset flips sign every frame (15 Hz), ~3 px (~5 px/f), roll +-0.1-0.35 deg, gone in 6-8 f; push-in
    stops at the hit**.
  - **whip pans 0.45 per minute (5 in 18 min), 45-93 px/f for 7-25 f, 2-3 f ramp, strong directional motion blur** (v13 175-183
    30->93->25; v07 58-90 ~47 vertical; v09 1334-1343 peak 56).
  - crowd beats: formations stand still while crane/truck move supplies motion (v03 51 s, v14 0 s and 125 s).
- L82-114 Table 2.2: their 26 key moves in story.ts with peak now vs glide length needed (peak <=25 px/f using smootherstep peak =
  1.875 x distance / duration): moves <=360 px and <=40 % zoom -> glide 18-40 f; bigger -> cut; crane pull-out 90 f.
- L116-134 **Table 3 character animation (reference measured)**:
  - drawing rate **on ones**; static characters pixel-identical (0.15 grey levels).
  - **step 9-12 f (2.5-3.3 steps/s): v04 cowboy 10.6 f, v13 carriers ~9 f, v03 kid ~12 f**.
  - **bob 3-7 % of height, lowest at contact: cowboy 47 px on 617 px figure = 7.6 % (0.32 head heights); carriers ~4 %; kid ~3 %**.
  - lean 1 deg at passing -> 5-7 deg forward at contact, in phase with bob.
  - leg action: big stride, thigh +-35-45 deg, knee rises until thigh nearly level at passing (high-knee strut, visual estimate).
  - **feet planted: stance foot <=1.1 px/f while ground moves 7.2 px/f; soft blue-grey contact shadow under foot**.
  - arms: noodle arms hang or hold props; swing not measurable.
  - **idle in holds: none (frozen 0.01-0.8 px over 32 f, v20 sitting)**; only acting idles: v20 sleeper head lolls 10-15 deg in 8-10 f,
    holds ~20 f, returns.
  - **blinks 3-4 f: half, shut x1-2, half; gaps 0.2-2.3 s, typically 0.5-1.5 s (v19 7 blinks in 4 s, v06 6 in 4 s); cover swaps**.
  - mouth talking: shapes change on ones (line, rect with teeth, open with tongue, wide), r ~0.47 with voice RMS, mouth leads 0-1 f
    (v10 officer).
  - **reaction timing: lands 0-3 f before word onset (v03 -1/-3, v10 0, v14 0); swaps instant (1 frame)**.
  - squash/stretch, smears: none. line boil: none.
  - **anticipation/impact: jump 2-3 f crouch (v10); spear (v14) 3 f to lower, ~6 f held back, 1-frame thrust, impact flash + 4-5 f ring,
    contact on word onset; no overshoot**.
  - **turns: "real 3D bodies (capsule + sphere); turns take 1-4 f with the face decal sliding round the head (v10); front->back ~2 f
    (v16 759->761); back->front can be 1-frame swap"** (note: contradicts TEXTURE_3D section 8 "2D cards"; both say heads don't rotate).
- L136-158 Files: all lost (plots, `cam/camstats.json`, `*_rob.npy`, sheet names e.g. `v04_640_cowboywalk.jpg`).
- L160-388 Implementation recipe with TS/GLSL snippets:
  - 5.1a `glide` = smootherstep x^3(x(6x-15)+10); `Key {f, dur?, cut?, s}`; `run()`; default dur 24. Header comment to use:
    "continuous slow push-ins; symmetric ease-in-out moves ~23 f (10 in / 10 out), peak ~15 px/f at 720p; big reframes are cuts".
  - 5.1b `push(pos, look, f, f0, rate=0.0025)` exponential dolly; rates **0.0015-0.0035 on every hold; 0.006 for ~35 f on punch words**;
    push stops at impact; emphasis roll +-0.06-0.14 rad (3.6-8 deg) with dur >=18.
  - 5.1c `KICKS`/`kickAt`: sign flips every frame, 7 f, `(1 - n/7)^1.5` decay, ~3 px at 720p per unit, roll 0.004 x a rad.
  - 5.1d march cadence Option A `MARCH_HZ = 1.3` (2.6 steps/s = 11.5 f per step) or B 2 steps/s.
  - 5.1e `keyEnd` stable billboard views per key.
  - 5.2 toon.ts: bodyFront bob march 5 % (20 x cos), stroll 3 % (12 x cos), sit 170; bodySide `lean = 4 + 3cos(...)`; half-lid blink.
  - 5.3 cast.ts: `LID = [0.5, 1, 1, 0.5]`, `lidAt` gaps 0.5 + 1.8 x hash s; `LEAD = 2 / FPS`; tourists 2.4 steps/s on ones;
    extras frozen except cue windows (`CHEER`); `loll` 12 deg in 9 f, hold 20 f, back 9 f; `hammerK` wind-up 4 f, held 7 f, hit,
    burst 5 f.
  - Leave: line boil 0, no squash/stretch/smears, no idle loops on standing figures, march on ones.
  - 5.4 `WhipBlur` postprocessing Effect, 12-tap GLSL directional blur (`vel` uniform), only with a whip.
- L397-412 Top 5: fly-snaps -> cuts, rest -> glides (peak 14-16 px/f, ~23 f); push in on every hold (0.15-0.35 %/f; 0.6 %/f ~35 f on
  punch words; rolls 4-8 deg over >=18 f); walk mechanics; blinks + 2 f reaction lead; impact kicks 7 f flipping sign, hammer 1-frame
  strike + 5-frame burst.
- L428-441 Limits: ours computed not rendered; walk numbers rest on few walkers (v04 cowboy, v13 carriers, v03 kid); arm swing not
  measurable; judgment calls listed.

## grade.md (384 lines) - colour and tone, reference vs ours (confirmed by REMEASURE; describes the OLDER 2D-painted look; TEXTURE_3D shows newer videos darker/cooler)
- L3-4 Re-measure box: Y'p50 .451, sat .463, lit C* 31.9, black (28,13,20), corner/centre .702 confirmed. Folder `references/grade/` lost.
- L11-29 Gap (their day vs ref day): median Y' 0.436 vs **0.571**; p99 0.783 vs **0.967** (ref has near-whites); non-ink p5 0.026 vs
  **0.234** ("the reference has no black areas; its darks are coloured and lifted"); lit C* p50 23 vs 34, p90 37 vs 55; vignette ours
  1.46 vs ref **0.86 darkening**; black point ref **warm-lifted (35,19,20)** vs ours (2,0,13); golden ours over-saturated orange,
  ref golden shadows violet (b* -6) and ~25 % violet/blue/magenta/rose.
- L31-64 Method: every 15th frame of 20 videos = **2164 frames**, ffmpeg bt709 tv->pc accurate decode, area-scaled 540x960. Luma =
  Rec.709 weights on encoded values. **Caption at rows 662-694 (of 960) in 99.5 % of frames**; rows 650-706 removed. Ink mask:
  black top-hat 7x7 > 0.12 AND Y' < 0.30. Labels D day 552, G golden 162, N night 352, I interior 835, X excluded 263.
- L66-109 **Main table (per-frame medians)** - ref day / golden / night / interior / all:
  - Y' p1 .134/.124/.068/.084/.095; p5 .205/.180/.087/.121/.137; p25 .417/.356/.150/.257/.278; **p50 .571/.516/.243/.448/.449**;
    p75 .706/.668/.366/.607/.618; p95 .895/.828/.669/.870/.857; p99 .967/.912/.817/.942/.943; mean .558/.508/.295/.460/.474;
    std ~.18-.22.
  - non-ink p5 .234/.211/.088/.129/.151. HSV S mean .439/.459/**.586 night**/.436/.465; S p50 .429/.448/.611/.422/.467; S p90 ~.67-.84.
  - colourfulness (Hasler-Susstrunk) 82.8/71.2/66.6/68.0/71.7. **Lit C*ab p50 33.8/36.8/36.7/28.4/31.9**, p90 54.9/53.0/64.4/54.9/56.6.
  - local contrast .072/.051/.048/.066/.062. Ink fraction **.026/.019/.018/.025/.023**.
  - **Vignette corner/centre .856/.754/.461/.671/.719**; mid-edge/centre .975/.952/.753/.866/.904.
  - Zones: shadow share .17/.20/.61/.36/.34; shadows a*/b* day +12.5/-2.5, golden +19.1/-5.8, night +19.7/-33.1, interior +14.8/-2.5;
    shadow hue day 331 deg (rose), night 239 deg (blue). Mids day a*/b* +4.0/+8.1, hue 56 deg; highlights day hue 58 deg.
  - **Black point (darkest 0.5 %): day 35,19,20; golden 48,16,22; night 9,10,38; interior 23,12,20; all 25,13,22.**
  - White point: day 254,251,246; golden 254,240,220; night 242,230,236; all 253,247,240.
- L111-133 Hue histograms (S-weighted %). Ref day mids: orange 40 %, azure 28 %; highlights orange 50 %, azure 29 %; shadows red 25,
  orange 26, azure 13, blue 17. Ref golden: shadows red 29, orange 14, blue 12, violet 14, magenta 9, rose 12; mids orange 49, red 21;
  highlights orange 77.
- L135-143 **Radial vignette profile** r 0..1: day 1.00 ... 0.97 (0.6-0.7), 0.95, 0.90, **0.86**; golden -> 0.75; **night -> 0.46**;
  interior -> 0.67; all -> 0.72.
- L145-181 Per-video day table (13 videos with day frames): day Y' p50 0.38-0.68; non-ink p5 0.09-0.38; p99 >=0.94; lit C* p50
  17.7-52.8; colourfulness 58-99.5; corner/centre 0.65-0.99; dark-zone a* positive in all 13 (warm-rose shadows). Per-video
  D/G/N/I/X counts (e.g. v06, v08, v09, v15, v16, v17, v20 have no day frames).
- L183-215 **Per-hue lit colour (day, ref share, hex)**: red 9 % **#e85648**; orange 38 % **#e3b684**; yellow 3 % #d3c677; chartreuse
  7 % #7cbb48; green 3 % #58af47; spring 1 % #93cdb6; cyan 5 % #6dc7ce; **azure 27 % #8fc4fa**; blue 5 % #6d76aa; violet 1 % #5d4c72;
  magenta 1 % #713e74; rose 1 % #733d56. Golden: red 20 % #f09a93; orange 47 % #ffc590; yellow 5 % #fee792; azure 4 % #668cbe;
  blue 7 % #717be8; violet 5 % #8967b1; magenta 5 % #a065a0; rose 6 % #d588a5.
- L217-230 **Lit vs shadow on same material**: ref day sand #d2ac81 / #6a6d92 (ratio 2.8); pavement #edd8bf / #7481b8 (b* -30, 3.1);
  deck #e1c38d / #5e6474 (4.4); golden sand #d28d4a / #514d74 (4.0). Ours deck ratio 7.5 brown shadow. "Their B channel is often
  higher than the lit side's ... a painted shadow colour" (blue-violet shadows).
- L232-240 **Sky rows**: ref day top 10 % **#5997e2** (S .61), 10-20 % #70adf1, 20-30 % #82b8f5. Ref golden top violet #937b80 (IQR
  #61426f-#da97a1), rows 20-40 % peach #d99d83.
- L242-255 Side-by-sides (out/ paths, lost). Golden grade turns lilac/washed.
- L257-293 **Fitted grade** (`scripts/fit2.py`): 7-knot monotone cubic Hermite tone curve (knots 0,.1,.25,.5,.75,.9,1; slope >=0.35;
  black ~0.035); saturation by zone (bounded 0.6-1.6); three-way Cb/Cr tint (cap 28/255); vignette x(1 - k smoothstep(r0,1,r)),
  measured D k 0.06 r0 0.50; G k 0.11 r0 0.39.
  DAY preset: curve y 0.0345, 0.1828, 0.3812, 0.6605, 0.8814, 0.9631, 1; tangents 1.483, 1.404, 1.220, 0.987, 0.661, 0.435, 0.369;
  sat sh/mid/hi 0.983/1.273/1.457; shadow tint (-0.0291, +0.0411) warm red; mid tint (+0.0376, -0.0104) cool; hi tint
  (+0.0144, -0.0047); vignette 0.10, 0.45. GOLDEN preset: curve 0.0311, 0.1877, 0.4017, 0.6754, 0.8750, 0.9582, 1; tangents 1.567,
  1.498, 1.253, 0.924, 0.645, 0.472, 0.418; sat 0.832/0.880/1.706; shadow tint (+0.0528, +0.0004) blue-violet; mid (+0.0583, -0.0003);
  hi 0; vignette 0.16, 0.40; use amount 0.8.
- L295-347 Recipe: `src/videos/bridge/grade.ts` copying `references/grade/GradeEffect.ts` (LOST); GLSL mainImage given (L303-318);
  place after ToneMapping NEUTRAL; per-shot preset. Re-fit scripts (run_ours.py, samples.py, fit2.py, emit_ts.py, validate.py - lost).
  Source tweaks: day sky hor "#c4e0f7" -> "#8fc0f2"; sky shader pow(h, 0.55) -> pow(h, 0.4); golden sky top "#6a4f8c", hor "#f7a27e".
- L349-374 What a grade cannot fix: cast shadows lit/shadow linear ratio **2.8-4.4:1 (median ~3.5 day, 4 golden)**, shadow L* 42-55
  day, ~35 golden, **blue-violet b* -20 to -30**; GLSL hint `outgoingLight = mix(outgoingLight, outgoingLight*0.55 + vec3(0.20,0.21,0.36)*0.35, 1.0 - sunVis)`;
  paint targets red #e85648, wood #e3b684, yellow #d3c677, green #7fbc4e/#5ab04c, azure #93c6f9, blue #7980b0; lit C* p50 >=32,
  p90 >=55; **dark materials = coloured darks L* 16-22, not black: navy #262c51, aubergine #2e2439, plum #3d2530, oxblood #4d2725**;
  **ink ~2-2.6 % of pixels**, warm near-black cores ~(35,19,20); golden needs violet sky/shadow and red/rose accents; characters'
  emissive 0.36 -> <=0.12.
- L376-384 Top 5: GradeEffect after tone mapping; blue-violet cast shadows ratio ~3.5:1; coloured darks + thin ink; albedo chroma;
  golden-specific violet sky.

## depth.md (560 lines) - depth of field, atmosphere, glow, composition (DOF frequency NOT reproduced by REMEASURE; shot labels carried)
- L3-4 Re-measure box: above-head blur 0.59 confirmed; sky #5b96d3, 1.24 confirmed; **blurred share 7 % vs 27 % NOT reproduced**;
  shot labels, camera height, boxes, haze bands carried. Folder `references/depth/` lost.
- L9-10 Units: blur = Gaussian sigma in 720p px; **disc radius at 1080p R ~ 3 x sigma720**.
- L12-25 Gap table (539 reference frames, every 2 s):
  - Background DOF "on in about 1/3 of shots"; when on bg **sigma720 CU 4.2, MS 4.0, FS 2.7, WS 1.9**.
  - **Foreground blur: 20 % of frames have a near foreground object, blurred sigma720 3.7-7.8**.
  - Rack focus: none inside shots; whole-frame blur pulses sigma 3.6-5 of 0.3-1 s at some cuts (transitions).
  - **Aerial perspective: skyline things 40 % closer to horizon colour (dA 0.41 vs 0.69); darkest far pixels lifted to 15 %**.
  - **Sky day: horizon/upper luminance 1.28; upper #5e93d9 (S 0.54), horizon #9fb6e6 (S 0.32)**. Golden (n 3) 1.55, upper #9a7e7f
    mauve, horizon #ffd18a.
  - **Glow only from emissive sources (moon, lamp, fire, sun): e-fold 14-21 px @720, +0.23-0.50 of (source-bg) at edge; white faces
    never glow** (hot edges sharper 0.38 than normal 0.52).
  - **Camera height median 0.79 x character height; 82 % eye level, 11 % high, 3 % low, 3 % top-down.**
  - **Headroom: head top y = 0.28 (CU), 0.35 (MS), 0.38 (FS), 0.50 (WS); horizon at 0.45.** FOV not measurable.
- L38-124 DOF method (ESF fit, LM; caption band masked at 55-86 % of frame height; 40 px tiles; hand labels for 539 frames;
  boxes on 47 ref frames). Table 1.2 (530 frames): CU n 12, 42 % with DOF on, bg 4.2 (2.8-4.4), R ~12.5 px @1080; MS n 121, 21 %,
  4.0, ~12 px; FS n 131, 18 %, 2.7, ~8 px; WS n 55, 24 %, 1.9, ~5.7 px; inserts n 117, 46 %, 2.8; all: above-head median 0.57 (IQR
  0.38-1.07, p90 2.75), 27 % >1.0. **Sharp baseline p10 0.33 - line work crisp.** Per video above-head 0.38 (v09, v10) to 2.12 (v04).
  "DOF is switched on for chosen beats, mostly intimate CU/MS moments, inserts and foreground-framed shots, and switched off for
  establishing and most full shots." Examples table L68-83 (e.g. 05_f2010 MS bg 6.97; 17_f0270 fg slot machines 7.79; 16_f0990 fg
  cat 5.52). Thin-lens CoC(d) = C_inf |1 - F/d|, C_inf ~2.4 sigma on crowd; blur saturates within ~3x focus distance (western street
  buildings 1.85-2.0). Rack focus none (04 f100-220 whole frame sigma 3.6 for 0.8 s, then 1.8 for 1.1 s, then whip; 10 f1600-1700
  push-in blurs to 4-5 for 0.8 s then cut). Their DepthOfFieldEffect caps at `bokehScale` px.
- L128-159 Atmosphere (40 exteriors): table 2.2 ref day upper #5e93d9 L .53 S .54; above skyline #9fb6e6 L .72 S .32; low/upper 1.28
  (1.18-1.40); dark floor just below skyline 0.15 (0-0.24); dA far->near 0.41->0.69; band colour just below skyline #b2b0a1 (pale
  grey-beige). Golden: #9a7e7f, #ffd18a, 1.55 (1.49-1.87), dark floor 0.12, #be755f. Meaning: skyline objects blended ~40 % toward
  horizon colour, ink/shadows lift ~15 %; deep saturated blue reached within ~20 deg elevation.
- L163-207 Bloom: hot/normal edge sigma per frame 0.80 (only 2 % of frames >1.5): **white surfaces (heads, eyes, walls, clouds) do not
  bloom**. Emissive glow table (moon r0 38-40 px e-fold 18-19.6; ceiling lamp 42, 20.9; fireball 36, 14.4; sun 58, 19.7). Target:
  excess 0.25-0.5 at edge, 0.15-0.4 at +20 px, **e-fold 14-21 px @720 = 21-31 px @1080 (~1.5 % of frame height)**; sun washes 7 % of
  frame to L >= 0.93. **Peak white: ref p99.9 luminance 0.99, max 1.0 in nearly every frame.** Mipmap bloom calibration: **levels 6,
  radius 0.6** matches (e-fold ~30 px @1080); sparks need higher HDR.
- L211-260 **Composition (530 labelled frames)**:
  | type | share | head-top y | visible char height | feet y | foreground object |
  CU 3 % / 0.28 / 0.65 / cut / 39 %; **MS 27 %** / 0.35 / 0.50 / cut ~0.80 / 38 %; **FS 28 %** / 0.38 / 0.35 / 0.75 / 16 %;
  **WS 12 %** / 0.50 / 0.15 / 0.64 / 16 %; EWS 8 % / 0.51 / 0.10 / 0.59 / 5 %; **Inserts 22 %** / - / 9 %.
  Horizon y 0.45 (IQR 0.39-0.50); background distance near wall 58 %, mid 23 %, far 20 %; **dutch tilt 2 % (11 of 530)**; characters
  in the middle of the vertical frame with the caption over their lower body. Camera height 0.79 x (IQR 0.67-1.00); 10 % below 0.5x;
  high shots 1.5-1.9x. FOV: vanishing-point attempt failed (25 deg vs true 42); keep fov 34-46.
- L264-285 Top 5: DOF on chosen shots (C_inf 12-14 px CU/MS/inserts, 8 FS, 5 WS; foreground 15-24 px; focus on eyes); aerial
  perspective (fog colour = horizon colour, linear fog 25->420 m day, 20->360 m golden); sky gradient; foreground framing objects in
  ~1/3 of MS/CU at 0.3-0.5 x focus distance covering 10-25 % of a frame edge; glow only on emissive (bloom threshold 1.0, levels 6,
  radius 0.6, intensity 0.5; emissive HDR x3, sparks x8).
- L289-527 Recipe: `src/videos/bridge/lensblur.ts` `LensBlurEffect` GLSL thin-lens gather (64 + 32 taps, golden angle, maxCoC 24,
  nearScale 1.2; ~96 taps x 2 fetches per pixel at 1080x1920); Bridge.tsx wiring (BloomEffect intensity 0.5, threshold 1.0,
  smoothing 0.2, mipmapBlur, levels 6, radius 0.6; ToneMapping NEUTRAL); `DOF` table per key in story.ts (on ~35 % screen time;
  reference "on" never below sigma 1.2 ~4 px radius); emissive `MeshBasicMaterial(color 3.0, 2.6, 2.0)`, sparks (8,6,3); halo sprite
  radius 2.2 x source, alpha 0.35 exp(-(r/(1.1 r_src))^2), additive; LIGHTS day top "#4284d3" hor "#c9cdee" skyCurve [0,0.5,0.6] fog
  "#b0c0e8" 25-420; golden top "#443876" hor "#ffd08a" skyCurve [0.05,0.6,1.0] fog "#f4c68c" 20-360; sky shader; fog amounts by
  distance (0 at <=15 m ... 0.57 at 250 m); fog-tinted ink `mix(ink, fogColor, fogK*0.6)`, farFade ~600. Composition rules: camera
  height default 0.7-1.0 x character height (1.4-2.0 m); dutch <=0.05 rad on <=2-3 shots; no focus pulls inside shots.
- L531-560 Files (all lost) + caveats (half-res JPEG stills; golden n=3).

## lighting.md (607 lines) - lighting reference vs ours (heads re-derived; shadow ratios/key directions carried)
- L3-4 Re-measure box: heads V .955 (report .97), **|lr| 0.055 (report .14 ~2.5x too strong)**, tb -0.05. Folder `references/lighting/` lost.
- L7-11 Data: 67 reference study frames (720x1280, captions masked), 539 frames for grade stats, 36 of their stills.
- L13-25 Gap table (reference measured):
  - **Day shadow on same surface: shade/lit Y 0.49-0.52 on wood (0.37-0.65 overall); per channel R .54-.56, G .46-.50, B .47-.50:
    slightly redder, MORE saturated** (keeps surface hue).
  - **Sunset shadow: Y 0.15-0.27; B ratio 1.35-3.04: violet-blue shadow on orange ground (#db9044 -> #5b5173)** = stylised shadow colour.
  - **Key direction: day 6/20 frames side-back from screen right (az ~50-70 deg), 7 frontal-soft (facades), 2 top; sunset 10/15 BACKLIT
    (sun ahead az 0-40, el ~3-15), long shadows toward camera.**
  - In-focus shadow edges 3-12 px @720 (soft ones only from DOF).
  - **Contact/AO: no SSAO look; contact = ink line + cast/blob shadow**; small props short ramp (bowl 25 % darker gone in 8 px).
  - **Character ground shadow: day soft BLOB offset away from sun, Y ratio .52-.74, edge 3-12 px; sunset long soft figure shadows.**
  - **Heads: V .97 (.86-1.0) in every light; sat .03 day -> .23 sunset -> .21 night (tinted); side gradient |lr| .14 toward key (re-measured
    .055); top brighter; no rim.**
  - Sky day top samples #238bf4 / #0a6beb / #377ff1 / #5ca3e0 (sat .59-.96) over pale horizon (#b5d9fb-#f1e3d4).
  - Grade day L* p2 15.5, p98 95.3, vivid .28, dark hue 39 deg C 12 (warm darks).
  - **Specular only on metal** (copper pot d01, cannon d12, armour d15, iron ball d20).
- L27-49 Method (same-surface pairs in linear light; logistic edge fits 10-90 % = 4.394 sigma; head plane-fit; model.py of their
  three r175 Lambert + PBR-Neutral path).
- L51-112 Key light table (67 frames dNN/sNN/nNN/iNN with az/el/evidence), e.g. d01 ship deck az ~60 el ~45; s01 western riders sun in
  frame az ~5 el ~8; s09 road sun at horizon glow core 90 px, r50 188 px; n08 head tinted lavender #b1ace7; n09 violet fog #877aea;
  i08 window light pattern crosses the face; i10 sun patch on green wall = colour replacement (B x4.85). Theirs: 29 of 41 keys
  front-lit; sun on screen right 38/41.
- L114-147 Shadow colour table per channel (R02 deck #e8b471/#9f6f39 Y .37; R03 #c08e5d/#936240 .49; R04 blob #cb9563/#9c6c46 .52;
  R06 grass #6ca937/#518c27 .65; M02 steel B .81; M06 mast form shadow Y .07; M01/R07/R08 sunset sand B x2.8-3.0; R09 x1.35; M04 x4.85;
  R11 night (.47,.51,.91)). **Rule: Day shadow ~0.5 x lit keeping hue with a little more saturation (warm on wood, green on grass,
  bluish only on grey metal); Sunset: violet-blue replacement colour (blue up to 3x lit); Interiors: light patches are colour
  replacements.** Needs a shader mixing lit and shadow colour.
  (Conflict note: grade.md 2d measured day shadows as blue-violet (#6a6d92, #7481b8, b* -20 to -30) with lit/shadow 2.8-4.4; lighting.md
  says day shadows keep the warm surface hue at ~0.5 Y. Different sampled surfaces; both "carried, not re-derived".)
- L149-190 Penumbra widths (in focus 2.8-12.5 px @720 = 0.4-1.7 % of frame width); contact table; **"Do not add SSAO"**; day blobs,
  sunset long silhouettes, interiors often no shadow.
- L192-226 **Heads table**: ref all n 30 V .97 [.86-1.0], sat .08, |lr| .142, tb -.109, rim 1.03 (no rim); day V .97 sat .03; sunset
  sat .23; night V .98 sat .21; interior sat .14. Head colours = light colour: day #f8f1ef/#f7f1f0; sunset #fddeb6/#fde7d0; warm lamp
  #fcdfbd/#fbdeb5; moonlight #b1ace7/#edd9f7; window #d9b5e7. Heads never below V .86; tinted; soft side gradient; receive light
  patterns; no rim line; characters.md crescent 0.88-0.89x lavender x(0.92,0.90,0.96), torso gradient 1.0 -> 0.55-0.66.
- L228-260 Glows table (street lamps core 4-8 r50 12; lit window r50 34 r10 114; lantern 24/42/46; moon r50 30-38; sconce r50 68 r10 204;
  setting sun core 90 r50 188; candle r50 42 r10 174) with core/glow hex colours. Specular only metal; **no rim/back light lines**;
  haze day blue (hills #94cefe, cliffs #a7a3af), sunset pink/peach (#db9594, #d1a57c), night fog violet #877aea.
- L262-274 Grade-from-lighting table: ref day L* p2/p50/p98 15.5/63.7/95.3, vivid .28; sunset split_b +26; night L* p50 32.2, dark hue
  300 violet C 33; interior L* p50 33.5; all 539: 10.2/48.7/92.2, vivid .23.
- L276-289 Crops list (lost).
- L291-587 Recipe: `lights.ts` LightPreset (camera-relative sun frozen per shot). **DAY az 75, el 48, lit [1.54,1.47,1.35], shade
  [0.80,0.71,0.83], charTint [1.0,0.94,0.92], charShade 0.86, charGrad 0.07, bodyGrad 0.2, sideTint [0.92,0.90,0.96], blob
  [0.62,0.58,0.58], actorShadow false, sunCol #fff3e0, sunI 2.3, sky #dcecff, ground #b49a78**. **GOLDEN az 15, el 9, lit
  [1.42,0.79,0.48], shade [0.176,0.206,0.72], lift [0.035,0.03,0.075], charTint [1.0,0.78,0.56], blob [0.75,0.74,0.9], actorShadow true,
  sunDisc #ffd9a0, sunCol #ffab5e, sunI 5.5, sky #b9a4e0, ground #7a5a6a**. Predicted materials table (wood/sand/stone/grass).
  `shade.ts` (`twoTone()` patching three's `lights_fragment_begin` to capture `sunVis`; `cardShade()` card shader: bright floor, scene
  tint, side gradient, lavender far side, no emissive); build.ts/world.ts wiring; metal Phong (iron #2c2f36 shininess 60, steel #9aa3b3
  shininess 45); contact blobs = instanced multiply decal ellipse 0.7 x 1.1 m offset 0.25 m away from sun; shadow map PCFSoft 4096,
  bias day -0.00025 / golden -0.0006; "Do not add SSAOEffect". Calibration targets table L578-585: day shade/lit Y .45-.55; golden
  shade B ratio >=1.3 (aim 2-3) hue 240-260; heads V >=.86, |lr| .10-.17 (pre-remeasure), tb -.05 to -.13; day dark-band chroma >=10
  hue 20-60; sunset split_b >=+15.
- L589-599 Top 5: two-tone shadow colours; golden as backlight; card shading; day key from the side frozen per shot; blob ground shadows.

## outlines.md (628 lines) - ink outlines on the 3D world, reference vs ours (describes the OLDER look; TEXTURE_3D says newer videos have NO world outlines)
- L3-4 Re-measure box: edge-ink 40.6 % all / 44.3 % day; character outline core #231218; 66 per-edge scans carried (re-run with
  `tools/measure/ink_scan.py --scan`). Folder `references/outlines/` lost.
- L10-19 Gap: **74 % of scanned geometry edges carry a black line (36 of 49)**: silhouettes vs sky, depth jumps, convex creases, contacts;
  **~3 px wide at 1080p**, near-black, crisp (AA only), **stay about the same width on screen** as objects shrink; DOF blurs them with
  the background. Theirs: 0 of 20 scans had a line.
- L21-29 Method: perpendicular luma scans; EW = equivalent full-ink width; line present if >=35 % darker and FWHM <=5 px @720; caption
  band 60-74 % masked.
- L31-61 **Per edge type table (EW @1080 px median)**: depth jump 26 scans 19 with line, **3.09** (2.38-4.46), FWHM 3.4, core luma 19;
  silhouette vs sky 8/6, **3.04**, core 51; convex crease 10/8, **2.17**; contact 5/3, **2.42**; painted texture line 7/1, 3.66 soft
  (core luma 68, RGB (111,60,17)); expected but absent (wall/floor, baseboard, sea horizon) 3/0; **character outline (drawn) 5/4,
  4.57 (3.57-5.17), FWHM 5.4, core (42,40,33)**; caption outline 5.87, core (0,0,0). Ink colour near-black (in-focus near lines luma 0-10);
  recommended **#0b0a0c**. Rise 10-90 % 1.45 px @720 (captions 1.58). Distance: near/mid/far EW 3.09/2.82/3.04; v15 arches 3.36 -> 2.82 ->
  2.15 px with core 7 -> 16 -> 50 while geometry shrinks 4x. **No doubles; world ink never boxes the character cards.** Concave room
  junctions and sea horizon get no lines. **Texture lines are painted** (plank seams, grout) - soft tinted bands that scale with
  perspective.
- L63-80 Ours 0/20 scans. Whole frames (357 ref frames, every 3 s): dark-stroke pixels 1.70 % line / 0.81 % black; **share of strong
  edges with ink 45.1 %** (ours 33.4 %, world-only 6-23 %).
- L82-108 Technique: lines on geometry edges, nearly constant screen width (3.4 -> 2.2 px), before DOF, not on character cards -> "looks
  like Blender Freestyle or Grease Pencil Line Art output". Not an inverted hull. Theirs: screen-space depth+normal edge pass. Why old
  ink.ts fails: DOF in merged EffectPass erases ink; Laplacian of 1/z blind to creases (45 deg corner 7.6e-4, 79x below 0.06 threshold);
  two-sided Laplacian; farFade 130-260 m; #221f2e at 0.92 in linear light -> grey.
- L110-235 Recipe: `InkPass extends Pass` (own world-only normal+depth target, NOINK layer 3 for cards/sky/clouds/smoke, near-side depth
  edges via 2nd difference of 1/z with depthLo 0.02 / depthHi 0.05, crease normal angle 50-65 deg, creaseScale 0.64, concaveGain 0.7
  (0 indoors), widthNear 3.4 px @6 m -> widthFar 2.2 px @90 m log distance, farOpacity 0.75, fade 150-450 m, 3x3 tent AA, blended in
  display gamma, colour #0b0a0c strength 1.0). Measured toy EW 3.7/3.2/2.6/1.5/1.1 px at 3/12/25/90/200 m. **Composer order bloom -> ink
  -> DOF + tone** (bloom after ink lifts cores 0 -> 53 and thins lines 22-28 %); keep multisampling 4. Cost ~30-60 ms/frame. Painted
  texture lines: local colour x 0.35-0.45, alpha 0.8-0.9, **1.2-2 px at 1080p**, never duplicating a geometry edge.
- L237-251 Comparison images (lost): 76 crops from 14 videos; side-by-sides; test harness `test/main.ts`.
- L253-267 Top 5: InkPass + order; normal-based creases/contacts; widths/colour; NOINK layer; painted texture lines.
- L269-628 Appendix: full `recipe/ink.ts` source (TS + GLSL: NORMAL_VERT/FRAG, MASK_FRAG, COMP_FRAG, COPY_FRAG, `InkPass` with `set()`,
  `setDepthTexture`, `setSize`, `render`, `dispose`). Read in full; pure WebGL code, no network/file access. Ink colour in this file
  (#0b0a0c neutral) differs from the CHARACTER ink #231218 (plum) - two different inks by design (world vs character).

## characters.md (732 lines) - how the reference builds its 2D cast vs "our bridge cast" (2026-11-04; partly re-measured 2026-11-05)
Purpose: measured construction of Rick's 2D character cards (heads, outline, faces, bodies) + a drawing spec and TypeScript recipe (`toon.ts`/`cast.ts` in the author's Remotion project, NOT in the bundle) for the author's own "bridge" episode cast (1831 riflemen, officer, kid, parent, townsfolk).
- L1-5 RE-MEASURED banner: ink core is **#231218** (not #241726 used in this report; toon.ts #322228 too light); eye spacing 0.265 W confirmed; fill luma 0.955 confirmed. Working folder `references/characters/` is **lost**; numbers re-derived in `references/remeasure/` (not in reports dir).
- L7-10 private study; no characters copied, only construction rules.
- L11-27 short answer: reference heads are ROUNDER than theirs (H/W 0.93 vs ours 1.17); hand-drawn feel = pointed crown + fuller jaw narrowing to chin, ~10 % L/R asymmetry, few deg tilt, plum outline ~3x thicker on bottom/shadow side, features shifted toward facing side, no blush, no catchlights. Bodies ~3.5 head-heights (HH): bean torso, long single-ink-stroke legs, ink-dot hands; theirs were 2.7 HH with limbs ~5x too thick. Coverage: 96 frames from 20 refs; 38 head fits (23 front + 8 3/4 usable); 15 full-body crops from 9 videos; 3 own stills.
- L29-94 sections 1.1-1.4 measurements (720x1280 ref px): head H/W 0.93 (bare), egg -0.125 (narrower chin), crown exponent n_top 1.70, jaw n_bot 2.26, asym +0.10 toward facing side; outline ~5.0 % W, thick/thin ratio 2.9-3.5, thickest at ~64 deg (bottom-right for upper-left light); ink core #201628-#2f1d28 (superseded #231218); white head fill #fef9f6 luma 0.93; soft crescent shading to 0.88-0.89x, lavender tint x(0.92,0.90,0.96) for white heads; no blush and no catchlights (0 of ~40); eye spacing 0.26 W on centre line; brows 0.17-0.18 W long x 0.045-0.055 W thick at y -0.20 W; mouth y +0.19 W; neutral mouth dash 0.09-0.14 W; mouth interior #54212a.
- L95-158 sec 1.5 bodies (table of 10 adult figures + kids): **adult median 3.5 HH (3.3-3.7), chin->torso bottom 1.1 HH (0.9-1.23), torso bottom->sole 1.4 HH (1.2-1.54), torso width 0.80 W (0.58-0.97); kids 2.7-3.0 HH**. Limbs: legs one ink stroke 0.05-0.08 W (median 0.055), no knees, A-stance (feet ~0.45 W apart, hips ~0.3 W); arms ink stroke ~0.05 W, no shoulders/elbows; hands filled ink dots 0.08-0.15 W (median ~0.11), no fingers, props held by the dot; feet round-capped strokes 0.15-0.25 W long ~0.07 W thick, outward (front) / forward (side); no neck (head overlaps torso). Torso = vertical bean, top hidden under head, widest at 60-70 % height, fully round bottom, same thick-thin outline. Torso shading strong: lit->shadow 1.0 -> 0.55-0.66 smooth gradient; ~half have a light rim (0.8-0.97) inside the shadow edge. Clothing <=5 elements (buttons 0.04-0.06 W, pocket, belt, tie, collar, stripes), flat fills, inner lines ~0.4x outline. Hats sit low covering top 25-40 % of head, base follows skull (sag ~0.05 W), tilt with head, brim out on facing side; props outlined 0.6-1.0x. Poses: torso lean 3-8 deg, head tilt +-5 deg (3/4 views up to 19), one arm active while other hangs, feet outward, rarely symmetric. Ground: real 3D cast shadows of the cards (long at sunset) + soft contact blobs (proposed 0.5 W x 0.06 W, alpha 0.3, blurred). Side/3/4: features slide 0.1-0.15 W toward facing side, small nose tick, torso narrows to ~0.6 W, far leg darker.
- L160-169 sec 1.6 gap list (theirs): kid proportions, limbs 5x thick, symmetric 25 %-too-tall ellipse heads, uniform pure-black outline, eyes 45 % too far apart + blush + catchlights + cute dot default eye, faces luma 0.62-0.81 vs ref 0.93, no crescent/gradient.
- L171-262 sec 2 drawing spec (600x1000 design units, soles y=975): builds adult head 236x222, 1.10 HH torso, 1.40 HH legs, total 3.5 HH, torso 0.80 W; stout (officer) 3.47 HH torso 0.92 W; kid head 224x216, 2.85 HH, torso 0.72 W (kid heads nearly adult size). Head contour params front b/a 0.94+-0.04, egg -0.12+-0.03, nTop 1.75, nBot 2.30, asym +0.08 x facing, rot +-4, noise 0.8 % (side view asym +0.12; 3/4 b/a 1.02, rot +-12). Line weights (u = 1 % W): outline w0 5u with w(theta)=w0(1+0.45 cos(theta-theta_thick)) (thin 6.5 / thick 17.1 units), theta_thick=atan2(-sin(light)+0.8,-cos(light)) ~65 deg; hats/props 0.85 w0; legs 5.8u colour mix(pants,INK,.55); feet 7.5u x 16u; arms 5.2u mix(jacket,INK,.5); hand dot r 5.5u; brows taper 5u->2.5u, 17u long; eye lines 3.8u; mouth 4u; clothing lines 1.5-1.8u; min line >=4 units for mipmaps. Colours: INK #241726; skins #ffe2c2/#f5c9a0/#ecd0b6/#c99067 (NOTE: this spec uses skin tones whereas the census CENSUS.md says Rick's heads are almost all WHITE; "townsfolk white" #fbf8f4 offered only as option); mouth #5a1e28, tongue #e86e78, sweat #9fd4ff, drop blush CHEEK #f3aa98; cast-specific colours (rifle green #357650, shako #3a3d47, etc.). Face library L236-262: 14 expressions (neutral lidded deadpan, stern, grin, laugh, whistle, nervous, shock, relief, relief_open, dazed, pained, smile, smile_closed, lick).
- L264-309 sec 2.6-2.8: draw order legs -> arms (behind torso unless holding prop) -> torso (fill, clothing clipped, ink ring) -> head -> hat -> face last. Arms hang OUTSIDE the bean (first preview had them inside and they vanished). Body lean 3-6 deg (marchers +-2 with step). Side view spec (one eye, nose tick, thigh=shin 0.72 HH, arm swing +-30). Shading: heads soft crescent (shadow fill, base copy shifted 0.30R toward light, blur 0.09R, clipped) -> full shadow only outer ~30 %; torsos shift 0.55R blur 0.18R SH_CLOTH [0.64,0.66,0.74]; optional rim 2u; light angle per shot quantised to 45 deg; **grain not measurable, default off (<=2 %)**; NOT a hard cel step - edge is soft.
- L310-355 sec 2.9 per-character fitting for the author's 1831 cast (riflemen shako/cross belts/rifle, officer sash/sword/handlebar moustache, kid cap, parent hair, townsfolk top hat/bonnet/dress). Project-specific, not Rick style.
- L357-674 sec 3 implementation recipe (TypeScript, Canvas2D for textures on 3D billboard cards): edit table for toon.ts/cast.ts; code for mul/mix/rnd/rotPts, superellipse `blobPts` (96 points), `headBlob`, `thickAngle`, `taper`; Pen methods clip/shadedFill (ctx.filter blur)/inkRing (thick-thin evenodd ring)/band/rimLight; `FACE` table + `faceV2` (eyes 26u apart, brows 20u up, 17 under brim, mouth 20u down, features slide 7-8u toward facing; nervous adds #9fd4ff sweat drop); `BUILD` + `bodyFrontV2` (bob 5 march / 3 stroll, legs single strokes, arms outside bean, clothing clipped, rimLight, inkRing, head tilt around chin, hat, face last); `hatV2` (shako, cap, hair scallops); `light2D` in cast.ts (sun direction projected onto the card, quantised 45 deg). L372: cast.ts material made faces render luma 0.62-0.81 (MeshLambert + emissive 0.36); target >=0.85 lit / ~0.75 shade e.g. emissiveIntensity 0.75 color 0x808080. Notes: ctx.filter blur works in Chromium (Remotion renderer); textures cached per pose/light/expression. Code is illustrative text only; refers to types/functions (Pen, P2, Expr, WHITE, MOUTH, TONGUE, shade, rad, FrontOpts) defined in the absent toon.ts.
- L678-700 sec 4 top-5 changes: (1) build/limbs 3.5 HH, legs 0.058 W, arms 0.052 W, hands 0.055 W dots (note: inconsistent with L120 measured hand median ~0.11 W and spec r 5.5u = 0.11 W diameter; "0.055" is a radius), feet 0.16 W, bean torso; (2) head bean contour H/W 0.94 etc.; (3) thick-thin plum outline, lift on-screen ink from #0a0014 to #2a1b28; (4) face library; (5) faces luma >=0.85, crescent x0.89, torso gradient ->0.6, grain off.
- L704-732 sec 5 files: all under `references/characters/` (**lost**): crops, data jsons, scripts (extract.py, heads2.py, torso_profile.py...). None in bundle reports dir.
Conclusion: Rick's characters = flat 2D vector cards: rounded bean head slightly wider than tall, warm plum thick-thin outline heavier on the shadow/ground side, soft (not cel) crescent shading, deadpan lidded eyes, no blush/catchlights, 3.5-head adults with stick limbs and dot hands.

## textures.md (982 lines) - reference surface painting vs ours + procedural Canvas2D painters (describes the OLDER painted look; TEXTURE_3D_2026-11-08 says newer videos use a PBR world)
Purpose: measure how Rick's world surfaces are painted (planks, stone, roofs, grass, water, sky, clouds, metal) and give procedural texture painters for the author's "bridge" short (three.js 0.175 Lambert + CanvasTexture `ctex`).
- L3-4 RE-MEASURED: only the day sky stops re-derived (upper #5b96d3 confirmed); every material patch, water and clouds are "carried, not re-derived (hand boxes)". `references/textures/` folder **lost** (all crops, data json, scripts, side-by-sides, proto missing).
- L10-23 bottom line: reference paints every surface as **a few flat colour fields**, painted lines thin (3-5 px @1080), light narrow/bright/saturated, only big shapes vary. Theirs: too dark (deck L* 50 vs ref 72-80; iron/beams L* 3-7 vs ref never below L* 19), too dull sky (C* 22-29 vs 40-89; golden sky grey-mauve C* 16-19), lines 1.5-2.5x too wide with 4-6 px ramps, water marks wrong, clouds one flat tone (ref three tones, lavender underside).
- L25-46 method: 91 frames from 14 refs, 99 crops, 79+14 patches, 40 line profiles, 11 water regions, 17 sky spans, 11 clouds; ours 61 stills 540x960; all px given at 1080x1920 (720p x1.5); **captions at rows 874-934 of 1280** (masked); k-means Lab clusters; FWHM/edge definitions; scripts list (all lost).
- L48-60 files table (all lost paths).
- L64-82 planks: ref sunlit #f8bb60/#dea04b, #e28c29, #ffab49, ship deck #cd9a66; median L* 61-74, C* 35-68; golden dock L* 51; board-to-board L* std 1.2-4.2; within-board 1.3-2.6 soft grain; **gap ~3.3 % core, FWHM 4.6-5.5 % of pitch; gap FWHM 3.6-4.8 px near, 3.3-3.5 mid/far (fade not thin), 7.7 extreme close; gap colour #571e00-#6b2903, dL* 40-48 in sun**; sunlit lip +4..7 L*, shaded lip -3..-6; nails, rare knots; edge ramp 3.2-3.3 px; fine noise 0.5-0.8. Style "hand-painted but flat... no photographic grain".
- L84-93 wood walls: painted clapboard aqua #a0c5c5 lines 3.0-3.1 px every 23-28 px; purple #7a3c70; red hull #d33414 C* 77 almost no lines; shaded timber L* 27-30 (#692c1a/#883b1c).
- L95-104 stone: blocks #c2b2a5/#9a8c7f + #f4e2c6 highlights, C* 5-16, L* 60-73; mortar FWHM 2.8-4.5 px, depth 14-21, edge 2.1-2.9; top bevel +5 L*, bottom -3; speckles 2-4 px, hairline cracks; brick #cf5e30 with light mortar #f6d9b1; **no cobbles in reference**.
- L106-115 facades: cream #f3e6d2, salmon #e58e6e, red #df585d, aqua clapboard L* 81; white/cream window trim + thin dark outline; **glass mid-tone blue-violet #7b7ea0/#6670b0 with two diagonal glints** (never near-black); louvred violet-blue shutters; pink curtains; trim lines ~3 px.
- L117-126 roofs: terracotta #dc8872/#c87563/#ec9c87 L* 64, joints 3.3 px dL* 10, **no outline per tile**; slate #bdbfc6/#dbe0e9; thatch #d49934/#f0bd59; ours ~20 L* too dark with ink per tile 3x too wide.
- L128-135 grass: #71b038/#7dbf3f/#588646 L* 66 C* 64 (theirs matched hue/level); ref variation broad (autocorrelation 16-40 px), teal shadow #305c54; sparse flowers/tufts.
- L137-147 sand/dirt: flat, very low noise (#b0937f std 3.7; road #c58b43; golden road #e3b46b); ground shadows blue-violet #4b3c5a or warm mauve #806154; sparse cream pebble dabs.
- L149-157 rocks: two flat planes, warm lit + cool shade, almost no lines (cliffs #caae98/#60737c; sunset mountain #feb682/#a67f99).
- L159-169 metal: painted like a **matcap**: blue-grey mids, broad bright band on 25-30 % area (#e8e7df), darks stop at L* 19 (#282f41); riveted hull #596474 with highlight #f1ddb2.
- L171-182 painted lines vs ink: plank gaps 3.6-4.8 px, mortar 2.8-4.5, tile 3.3, clapboard 3.0-4.1; geometry ink outlines 4.1-5.8 px, #32221f/#4c3234. **Rule: texture lines ~0.7-0.9x ink width and half its contrast; surfaces never compete with silhouettes.**
- L184-220 water (11 regions): **flat saturated vertical gradient, lighter/cyan at horizon, darker near camera, drop 10-35 L*** (teal sea #1194b6->#035077; azure #81acf1/#4bbbff; dusk #262246->#040a2d; night #1c6ec8->#083a7c); marks sparse and horizontal (aspect 2-7, angle within +-9 deg), thinning toward camera (far 1.5-5 %, mid 0-1.6 %, near 0-0.9 %); crest +8..+13 L* with dark trough right under (-8..-9); few long thin glints 1-3 x 30-100 px; **no mirrored reflections** (sunset lake only sky colour + warm light blobs).
- L222-234 sky: day C* 35-76 e.g. #59abff/#208cfb/#3e9bff/#66baff, #0b6ced..#1881fd, haze #d7e0e6 at horizon; golden through coral #d27472->#ffca83, lilac->pink #c18dde/#eb9ede/#feb0c6, magenta #312384/#70339f/#ec5080, blue->cream->peach; dusk #365296->#a59ba9. Their bug: vfov 36 deg level camera only sees 0-18 deg elevation so the saturated top never shows; golden blue+orange mix passes through grey (ref turns hue through coral/pink/lilac).
- L236-252 clouds: three tones (lit crown L* ~97 / mid / lavender-blue underside, bottom third), edge ramp 8-20 px (soft), **no dark rim in 9 of 11** (small far crisp clouds sometimes -13 L* ink rim); dusk #daa07e/#9e96ab/#7b88af; sunset #f99a84/#ea827c/#cf727c; shape = chain of round lobes biggest in middle, cauliflower crown, flat bottom, 100-640 px wide @1080.
- L254-293 texel density: px/m = 2954/D at vfov 36 on 1080x1920; reference magnification 2-6 px per texel never more -> **target M<=6 closest, <=3 working**; per-surface table (planksHD 1024 texels/m, stone 512, cobble/grass/roof 256, facade 96 px/m, water 2 bands 8 m/40 m, cloud 1024x512); memory ~22 MB planks, ~75 MB for 1024^2 set.
- L295-455 implementation recipe: parameters table (L302-316); world.ts edits by line number (deck uv, beamHD, materials, **M.iron #2c2f36 -> #4b5468**); water ShaderMaterial via onBeforeCompile (depression-angle gradient, near/far mark textures, 0.35 m/s drift) with day/golden colour presets (day near #0c5a8c mid #1679ad far #2a9cc8 crest #5fcfe6 trough #0a4774 glint #e8fbff; golden #23306a/#3e5594/#b98a9e/#d9a088/#1a2350/#ffe2b0); 4-stop sky shader by elevation (day #d8ecf7 0 deg, #8ccbf8 3, #4aa3f2 12, #2a7fe6 30+; golden #ffd08a, #ffad7e 4, #e9849a 14, #8c78c4 32+); clouds two palettes not a tint; build.ts edits (facadeHD, roofHD, lighter roof palette); shot rules (sunlit deck L* 72-80, albedo->screen transfer ~-8 L* +7 C*, lighter fills #fdd3a0..., shade timber L* 27-35, iron >=19, painted lines 3-5 px at <=half ink contrast); acceptance checks table; CPU prototype check (river/deck numbers inside reference ranges).
- L457-481 top changes: (1) sky gradient, (2) river water, (3) deck planks, (4) stone, (5) iron/timber out of black; then facades, roofs (no ink per tile), clouds (3 tones), grass.
- L483-492 caveats: their stills are 540p JPEG (+~2 px blur); albedos tuned to current day light; cobble/chain recipes are inferred (no reference counterpart); CPU previews without mipmaps/lighting.
- L494-982 appendix `proto/paint_recipe.ts` (read in full): helpers pick/U/wrapX/wrap2/rr/blotch/grain/nail, painters planksHD, beamHD, stoneHD, cobbleHD, roofHD, grassHD, facadeHD, waterMarks (RGB data texture: R crest, G trough, B glint; random-rotated arcs so foreshortening makes horizontal dashes from any heading), waterNear/Far, CLOUD_DAY {#fbf8f1,#e1e5f3,#c3cbe9}, CLOUD_GOLD {#ffd2a8,#f2a08f,#a98fc4}, cloudHD (3 blurred lobe layers, flat soft bottom via destination-in), chainHD, SKY, skyAt (CPU sRGB-linear interpolation). Pure Canvas2D drawing; **imports `ctex, rng` from "./shim" which is not in the bundle**; no network/file IO. Project-specific (bridge scene, reel-kit paths `src/videos/bridge/paint.ts`, `world.ts`, `build.ts` - none in bundle).
Conclusion (older look): flat painted colour fields, thin light painted lines subordinate to ink silhouettes, bright saturated lit values, coloured (never black) darks, matcap metal, gradient water with sparse horizontal marks and no reflections, saturated elevation-graded skies, three-tone soft clouds without outlines.

## character_census_2026-11-09/*.json (5 data files behind CENSUS.md) - STRUCTURE + TOTALS (repeated records skimmed, by design)
Read with a helper outside the bundle (`python3 -I`, json.load only).
- **combined.json** (31,642 bytes; 1,227 lines): `{summary, rows}`. `summary` = 13 metrics each `{n, med, p25, p75}`: HH/W med 0.895 (n 63, IQR .847-.993); height_HH **3.449** (n 57, 3.28-3.60); torso_len/W 0.94 (.898-1.068); leg/W 1.22 (1.13-1.31); torso_w/W 0.697 (.655-.826); torso_top_w/W 0.552; hand_dot_px/W 0.109 (n 32); leg_stroke_px/W 0.045; arm_stroke_px/W 0.039; foot_len_px/W 0.159 (.085-.20); **outline_px/W 0.030 (.024-.037)**; eyes/W 0.246 (.21-.261); hand_at 0.534. `rows` = 63 figure records from 23 episodes, 18 fields (ep [title cut to 28 chars], who, view [front 35, 3/4 26, front-slight 1, back 1], pose [standing ~56, sitting 3, walking 2, sneaking 1], the 13 metrics, W px). Some rows are robe/costume outliers (e.g. row 0 red king torso_len/W 1.89, leg/W 0.22).
- **groupA-D.json** (33,914 / 31,559 / 29,841 / 29,465 bytes): `{group, episodes{title: {frames_looked_at, cast[], measures[], notes}}, [summary_notes|group_notes]}`; 6 episodes per group = 24 episodes. Totals: **828 frames looked at, 169 cast entries, 64 measure records**. cast entry fields: role, build, costume, main_hex/second_hex (key names vary per group: main_colour, costume as object in B), hat_or_hair, facial_hair_glasses, chest_icon(_or_role_mark), pattern, shoes_or_feet/feet. measure record fields: frame, who, view, pose, head_top_y(+note), chin_y, head_left/right_x, outline_px(+note), torso_bottom_y, torso_left/right_x, torso_top_w, sole_y, foot_len_px, hand_dot_px, leg_stroke_px, arm_stroke_px, hand_y, eye x's... (absolute 1080-wide px).
- Group conclusions (verbatim gist): A: "every human has white skin and bare stick legs with tiny L feet - no shoes seen"; heads wide ovals (h/w ~0.75-0.9); torsos bean/egg usually NARROWER than head (0.4-0.85x); ink dark brown/grey ~7-13 px at 1080w, **vanishes on the rim-lit side of heads**; role carried by headwear/neckwear, few chest icons. B: robes hide legs; chest chevron role marks; many non-character 3D shots. C: white-skinned stick figures, head width ~1.3-1.5x torso, night/sunset light tints white skin orange/blue. D: "All characters share one rig: circle head (w~h), rounded-tube torso ~0.65-0.75x head width, black stick limbs, dot/blob hands, L-stroke bare feet (no shoes anywhere)"; identity from hats/hair, garment colour, one chest detail; warm-lit episodes read cream/peach; 3D-rendered backgrounds/cars with 2D outlined characters.
- Inconsistency: outline width here 3.0 % W (ruler reading, includes lit-side dropouts) vs REMEASURE 6.9 % W (IQR 5.1-8.2) vs characters.md 5.0 %; eye spacing 0.246 here vs 0.265 REMEASURE. Treat REMEASURE as authority, census as cast-level proportions.

## _backup_* files (DIFFED only, not read in full, per assignment)
Compared with `diff --strip-trailing-cr` (current agents/lighting-director.md uses CRLF line endings; a plain diff marks every line as changed).
- **_backup_CB_RULES_2026-11-15_legs_arms.md (340 lines) vs S/rules/CB_RULES.md (343)**: current file ADDS only (a) after backup L168: rule "LEGS AND ARMS IN SIDE AND 3/4" (near leg drawn OVER the body starting ~10 % above hem, far leg behind and one tone lighter #544656 only when the scene has a light source [P.lit / film.json act "lit": true]; far arm behind body in 3/4/side; toes point where the character faces; arms attach toward middle with small elbow bend; exact-point pose fields feet[i].pts/kneeAt/over/far/ink/behind, P.arms, P.legW; slider editor `references/rick_pose_traces/mk_editor.py` after two misses; front/3/4/back legs 2.4x old hip width apart, feet out and down ~25 deg, arms x1.24, rest hand at bodyBot-22; no tipping body toward lens), and (b) after L205: rule "NO FLICKERING FLOOR, NO SLIDING WALK, NO BODY INSIDE FURNITURE" (stable floor shadows/textures, walk with planted feet and stride matching travel, bodies beside/behind furniture, faces clean of shade). Nothing removed.
- **_backup_CB_RULES_2026-11-15_sheet_arms.md (348 lines) vs S/rules/CB_RULES.md**: the BACKUP has 4 rules the current rules/ copy LACKS (backup L130-133, L135): "THE CODED FRAME HAS REAL METAL, REAL SURFACE RELIEF AND A REAL SKY" (flat 3-step toon material could not shine), "THE STORY'S BIG EFFECT IS A HERO OBJECT TOO" (lightning designed alone: fractal channel, leader, return stroke, restrikes, afterglow), "THE LAST FRAME LANDS AND RESTS" (>=0.7 s clear held picture before loop blend), "FACE SHADOW: THE DRAWN ONE STAYS, THE GENERATED ONE NEVER"; and its LEGS AND ARMS rule (L174) carries extra text (3/4 facing right: screen-right arm behind, screen-left arm from the MIDDLE of the body 35 u below shoulder; side/3/4 screen-left leg is front leg; heads 1.1x wider than tall, char2d S.headW default 1.1).
- Extra finding: the bundle has a SECOND, NEWER rule book at **S/CB_RULES.md (349 lines)**. Order of versions: legs_arms backup -> rules/CB_RULES.md (adds legs/arms + no-flicker) -> sheet_arms backup (adds the 4 rules + arm text) -> S/CB_RULES.md (arms moved "on the side not on the middle ... think like is a human", fist at -0.85 of body half-width; CAST SHEETS USE THE SAME ARMS (castArms/castkit sideFarArm); new rule L258 "YOUTUBE METADATA IS PART OF DELIVERY" (YOUTUBE.md: 5 titles, description, hashtags, tags, pinned comment, Skool post)). So **S/rules/CB_RULES.md is a stale copy** missing 5 rules and the corrected arm placement; anything reading `rules/CB_RULES.md` gets the older rule set.
- **_backup_lighting-director_2026-11-15.md (70 lines, LF) vs S/agents/lighting-director.md (71 lines, CRLF)**: the only content change is one added line after backup L52 in the Light checklist: "FAR LEG TONE (CB 2026-11-15...): mark every film.json act whose scene has a visible light source (sun, lamp, fire) with "lit": true; only then is the far leg in side and 3/4 drawn one tone lighter. No light source or night: leave it out (or "dark": true), and both legs stay the same ink."

---

## Unsafe / risky / broken (reports folder)
- No executable content ran or was found that does anything unsafe: the reports are prose + illustrative TypeScript/GLSL snippets
  (toon.ts face/body painters, paint_recipe.ts Canvas2D painters, grade/lens-blur/water/sky shaders, anim.ts port, outlines ink.ts).
  No network calls, API keys, downloads, deletes or installs inside the reports. Snippets import modules not in the bundle
  (`./shim`, toon.ts types Pen/P2/Expr, `ctex`, `rng`, reel-kit files).
- **Missing / lost data**: every topic working folder cited is lost (references/characters, textures, motion, grade, depth, outlines,
  lighting; crops, data json, scripts, side-by-sides). Backup folders `_backup_2026-11-09_pipeline_audit/` and
  `_backup_2026-11-05_pre-remeasure/` missing. `references/remeasure/` (the authority's scripts and data) is not in this folder.
  Remotion compositions (Reacts.tsx, Moves.tsx, aim.ts, anim.ts, timelines.ts, toon.ts, cast.ts, world.ts, build.ts, paint.ts)
  live in the author's own project, not in the bundle. Drivers frames 297-311 are 0-byte.
- **Hard-coded personal / Windows paths**: `<HOME>\Downloads\...Creatorize Guide.pdf`, `Documents\Creatorize Suite\projects\...`
  (another product's private project), `C:\remotion-tmp\...` (face atlas, animcheck.cjs), `<HOME>\Documents\claude-animated-shorts`,
  `Downloads\BACKGROUND MUSIC`, `rick-shorts\audio\library.py`. The pipeline assumes a Windows PC plus a cloud session (node,
  playwright, ffmpeg, Blender 5.2.2); PIPELINE_AUDIT says "The kit has not run on the PC".
- **Stale duplicate rule book**: S/rules/CB_RULES.md (343 lines) is older than S/CB_RULES.md (349) and the sheet_arms backup;
  it lacks 5 rules (real metal/sky, hero effect, last frame lands, face shadow, YouTube metadata) and has the superseded
  arm placement. Agents told to read `rules/...` may follow outdated rules.
- **Retracted / unconfirmed numbers still present**: camera_census.md sections 3-5 and camera_census.json (hold 39 %/move 26 %)
  are WRONG per REMEASURE; DOF "1/3 of shots" not reproduced (7 %); lighting |lr| .14 over-stated (0.055); characters.md ink
  #241726 superseded by #231218; outline width differs between reports (5.0 % / 6.9 % / 3.0 % W).
- **Contradictions between reports**: older painted look (outlines on 74 % of world edges, flat colour textures, warm lifted
  blacks (28,13,20)) vs newer TEXTURE_3D look (no world outlines, PBR world, black point (7,4,15)); motion.md "real 3D bodies"
  vs TEXTURE_3D "2D cards"; expressions.md "no tongue / no blush, eyes 55-62 % down" vs railway_notes (tongue mouths) /
  character_style (blush on kids) / REMEASURE (eyes 0.10 W above centre); lighting.md warm day shadows vs grade.md blue-violet
  day shadows; railway_notes stars vs CB rejecting stars; characters.md skin-tone palette vs census (white heads 160/165);
  acting.md "two beats" lists three; creatorize "nine visemes" lists seven; moves_data 44 vs 50.
- RULES_GAP_AUDIT documents 19 missing tools, 16 dead references, film_plan.py camera gates that reward parked rests
  (contrary to the measured reference camera) and a claimed static-pose gate that does not exist.
- Privacy: CONTEXT/TEXTURE_3D/character_style say reference frames are private study only; never publish or upload them.

## Files covered (35)
READ IN FULL (26 .md): CONTEXT.md, CREATORIZE_GUIDE_LESSONS_2026-11-13.md, PIPELINE_AUDIT_2026-11-09.md, REMEASURE_2026-11-05.md,
RICK_SCRIPT_PATTERN_2026-11-13.md, RULES_GAP_AUDIT_2026-11-13.md, TEXTURE_3D_2026-11-08.md, VIDEO_MAP.md, acting.md,
camera_census.md, character_census_2026-11-09/CENSUS.md, character_style.md, characters.md, creatorize_comparison.md, depth.md,
expressions.md, grade.md, gravebell_lessons.md, lighting.md, locomotion.md, motion.md, outlines.md, railway_notes.md,
script_stats.md, sound.md, textures.md (incl. appendix code).
SKIMMED with structure + totals computed (python -I, json only; repeated uniform records not read one by one, as assigned):
camera_census.json, character_census_2026-11-09/combined.json, groupA.json, groupB.json, groupC.json, groupD.json.
DIFFED only (as assigned): _backup_CB_RULES_2026-11-15_legs_arms.md, _backup_CB_RULES_2026-11-15_sheet_arms.md
(vs S/rules/CB_RULES.md, plus S/CB_RULES.md), _backup_lighting-director_2026-11-15.md (vs S/agents/lighting-director.md).
SKIPPED: none.
