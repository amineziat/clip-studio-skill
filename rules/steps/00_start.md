# STEP 00: Read the skill and write the read receipt (GENERATED 2026-12-20 by tools/slice_rules.py from rules/steps/STEPS.json, USER_RULES.md and SKILL_BOOK.md; do not edit)

**What this step does:** Read SKILL.md in full, then rules/steps/00_start.md and USER_RULES.md in full (the lead reads the whole book once per session). Make the film folder episodes/<name>/ (a working name until the story is picked; rename the one folder then). Copy templates/READ_RECEIPT_template.md to episodes/<name>/READ_RECEIPT.md, fill it in, and show it to the user before any other work.

**Who does it:**
- lead (the main session): reads this file; owns film.json and LOOK_BIBLE.md, briefs every helper and checks its work.

**Gate before you start:** `python tools/gate.py start episodes/<name> 00` must print PASS (it re-checks every earlier step).
**Gate when you are done:** `python tools/gate.py check episodes/<name> 00` must print PASS. It checks:
- READ_RECEIPT.md lists every step with its agents and every USER_RULES section

## THE RULES OF THIS STEP (moved word for word from the two masters; USER_RULES.md wins where they differ, the newest rule wins inside it)
The craft rules of each helper are in its slice `rules/dept/<agent>.md`; hand each helper its slice, never this file.

> from USER_RULES.md, the opening lines

# USER RULES: the one list. The LEAD reads ALL of it at the start of a session and checks every shot against it before the user sees anything. HELPERS read only their slice `rules/dept/<department>.md` (section 11, T1).

Owner: the user. Last update 2026-12-20 (section 1: story limits, no names, ElevenLabs v4 audio tags in script block 2; section 5: piercing and bad marks are fixed by the kit). Before: 2026-11-15 (section 11: lean pipeline and token rules). Earlier: 2026-11-11 (Rick reference lessons section 6b; magic bell review; words in the world + Rick finish added from the roller coaster thread). Newest rule wins. Each rule came from a correction the user had to make; the quote is the reason.
This file is the single place for the user's rules. SKILL_BOOK.md keeps the how-to (tools, numbers); if the two differ, this file wins and SKILL_BOOK.md gets fixed.
When the user gives a new rule: add it HERE first, in the same turn, then use it.

> from USER_RULES.md, section RULE NO. 1: MAKE A RICK-QUALITY VIDEO. If this fails, everything is wrong.

## RULE NO. 1: MAKE A RICK-QUALITY VIDEO. If this fails, everything is wrong.
(The user, 2026-11-11: "no1 rule is to make ricks quality video", "if is fails everything is wrong")
- [ ] Every rule below serves this one. Following a workflow step, passing a gate or ticking a box never excuses a result that is below Rick's.
- [ ] THE TEST, on every picture and every clip before the user sees it: put ours next to a Rick frame of the same kind of shot (same shot size, same kind of place). Ask plainly: would this pass as a frame from his channel? Look at story clarity, world detail, light and shadow, reflection, colour, acting, camera.
- [ ] If ours is clearly weaker, it is NOT done. Fix it, or tell the user exactly what is still below Rick and why. Never present it as finished.
- [ ] If a workflow, tool or note leads to a result below Rick, the workflow is wrong: stop, say so, and use the method that reached the quality before (the airfield way).

> from USER_RULES.md, section HARD RULE NO. 2: NOTHING GENERIC PASSES. EVERYTHING IS ULTRA DETAILED. (The user

## HARD RULE NO. 2: NOTHING GENERIC PASSES. EVERYTHING IS ULTRA DETAILED. (The user, 2026-11-11: "Can we add rules hard rule. Nothing generic wont pass. Everything need to be ultra detailed")
This is a gate, not advice. A frame that fails it is not shown to the user and not rendered further.
- **Generic = fail.** A plain box, ball tree, flat one-colour surface, typed font, filler word, star in place of a word, empty prop, standing or floor-sit pose where the story needs a real action, or a set that could belong to any film.
- **Every object in frame is specific to THIS story** and built from real parts, down to the small things: a wallet has pockets, stitching, a photo and flies that fly out; a board carries a real blueprint; a cart carries the ride's name; a loop under construction shows the crane and the missing piece.
- **Scale is checked:** trees about a quarter of the hero structure, a vehicle small around its rider, characters as large in frame as Rick's.
- **Poses are specific:** seated means a chair-sit with knees forward, sleeping means slumped with a tilt; body moves come from the trained motion library.
- **The test before the user sees it:** put the frame beside Rick's and name five specific details in every main object. If you cannot, or if Rick's shows a kind of thing ours lacks, it fails. Fix it first.
Full detail list: section 3, "PREMIUM DETAIL IN EVERYTHING".

> from USER_RULES.md, section 0. How to work (before anything is built)

## 0. How to work (before anything is built)
- [ ] OPTIMIZE FIRST (the user, 2026-11-13 20:5x Bangkok, bomber armor thread: "anything that help us to optimized and make it better is always first rule"). Whenever a film shows a way to make the pipeline faster or the result better, that improvement goes into the rules and the tools FIRST, in the same turn, before the next step of the film. Say plainly what went wrong, why, and what changes.
- [ ] BUILD ORDER: HOOK FRAME, THEN SETS, THEN CAMERA FROM THE BUILT SETS (the user, 2026-11-13 "2. ok", lessons of the bomber armor storyboard, which needed four fix rounds for faults that were knowable before anything was built):
  1. ONE HOOK FRAME FIRST (since 2026-11-15 the gate is section 11a step 2: the whole film as a rough board plus the hook moving). After the script and voice, frame 0 is built and finished alone (hero, hero object, the strange act readable at phone size with the sound off) and shown to the user. Nothing else is staged until the user has seen it.
  2. SETS BEFORE CAMERA. The camera-director plans from the BUILT sets' real anchors (dumped from the set modules), never from the lead's set-map numbers. The set map is a brief, not a contract: the lead checks it for geometry before anyone builds from it (can one lens at character height hold every thing a line names together? do wingspans, doors and lanes clear each other?).
  3. PICTURE SENTENCE CHECK BEFORE ANY RENDER. For every script line the shot table names the doer, the thing and the result, the character's view toward his work (never facing the lens with his back to it), and the hands on the object. A line whose picture sentence is not in the plan is not rendered.
  4. PROPS IN HANDS ON DAY ONE. Before the first storyboard, every held prop of the film is tested in its character's hand in the kit (fist on the grip, three views). A storyboard with placeholder props is not sent.
- [ ] Load this file, SKILL_BOOK.md (THE PIPELINE, movement rule, MAIN LOOK, 3D WORLD STYLE) and HANDOFF.md from the PC skill at the start of every session. Notes and memory are not the skill. ("it install in the skill. and everytime you should check the skill")
- [ ] THE ORDER OF WORK IS SECTION 11a (lean pipeline, 2026-11-15): story and voice, the one gate (whole film rough plus the hook moving), build out and polish, notes in batches, sound, grade. Older order, kept for the reasoning: script, voice, storyboard, movement, camera, look. Staging and story pictures first, look details last. Do not fix look details one at a time while the staging is wrong.
- [ ] Collect the user's notes into one fix list, fix all, then do ONE full self-check of every shot by LOOKING at the frames. Passing the automatic checks is not a review. ("no excuse. you need to follow", "im not happy to correct you everytime")
- [ ] Never send half-fixed work. Never skip a trained tool because it is not connected: connect it first.
- [ ] Reference first: look at Rick's frames for the same kind of shot before building; never copy his story, characters or shots. Reference frames stay private (they are in `references/sheets/` and `references/frames/`).
- [ ] Show the user everything in the chat. No steps for the user at the PC. Only the final film is saved on the PC (and copied to OneDrive).
- [ ] Need the user's OK: any online/RunPod render, changes to the locked cast or MAIN LOOK. One Blender job at a time.

> from USER_RULES.md, section 11. THE LEAN PIPELINE AND THE TOKEN RULES (the user, 2026-11-15 after the armor 

## 11. THE LEAN PIPELINE AND THE TOKEN RULES (the user, 2026-11-15 after the armor film: "how we can optimized that is not burn too much tokes and quicker to make", "or what takes so much time and not worth", then "yes please do."). Wins over every older pipeline line in this file and in SKILL_BOOK.md.
Why: the armor film (63.5 s) cost 1.66 billion tokens, 41 helpers and 22.7 working hours. Measured: about 750 million went into a still-picture storyboard with judge rounds that user rejected when he saw it move; 97 % of all tokens were re-reading (every step a helper takes re-reads everything it has seen so far); builder 1 alone cost 184 million because one conversation ran 13 hours. Target for the next film of the same quality: at most 450 million tokens and 12 working hours.

> from USER_RULES.md, section 11a. The lean pipeline (the order of work)

### 11a. The lean pipeline (the order of work)
1. STORY AND VOICE, THEN THE PICTURE PLAN. One story unless the user asks for a choice; facts checked; voice recorded; `words.json`; then `PICTURE_PLAN.md` (11d): what the viewer sees on each word, written for this story.
2. THE ONE GATE: THE WHOLE FILM ROUGH, PLUS THE HOOK MOVING. As soon as script, voice and the first character are locked, one builder per stretch starts at once (section 10) with a cap of 60-90 minutes and brings 2-3 real three.js key frames for EVERY line of its stretch: no polish, stand-in cast allowed. The hook builder also brings its 10-15 s in motion with voice and captions. The user sees the picture plan, the whole board with its line check and the moving hook together, and says yes or no. Nothing is polished and no judge runs before this gate. Why both: the armor film showed that stills cannot prove motion or camera (the user rejected what the stills had passed); the Moonrakers film showed that polishing one scene for a day before the user has seen the whole film wastes the day (the user, 2026-11-14: "til now i dint see the storybaord", then "Board all 20 lines now"). This replaces the hook-frame gate of section 0.
3. BUILD OUT AND POLISH THE STRETCHES from the approved board, in parallel (section 10), from ONE shared sets folder from the first day (never a copy of the sets per stretch), with the strong colours already in (11c). The user's approved board is the FLOOR: a polished frame keeps every story element its board panel shows (props, characters, the gag, the named thing) and the light of its chapter; the builder checks board beside polish before reporting.
4. THE USER'S NOTES IN BATCHES. The lead collects all notes on a version, runs the automatic checks first, then sends ONE fix round per version. Aim: two rounds.
   - STALL RULE (the user, 2026-12-18: "Add the stall rule"; idea from the dream-loop repo). A shot is STALLED when its judge score rose less than one full point since the last version, or when the judge names the same gap on it two versions in a row. A stalled shot gets no more small tweaks: its next fix round rethinks the whole shot from its picture-plan row (camera position and move, set and what stands behind the subject, staging and poses, light) and rebuilds it. If the rethought shot still does not rise a full point, stop fixing it: show the user the shot with its scores and the judge's gap, and ask which way to go. This works inside the two-round limit below; it never adds a judge round.
5. SOUND, then THE GRADE as the last picture step, then delivery.
ONE FOLDER PER FILM (the user, 2026-11-15: "never create so many subfolder. for one keep same name and create inside subfolder with version"). A film lives in ONE folder, `episodes/<name>/`, named after the film, never after a prompt or a task. Stretches, versions, fixes and tests go INSIDE it: `episodes/<name>/s2/`, `episodes/<name>/v3/`, `episodes/<name>/_tmp/`. Never a sibling folder such as `<name>-s2`, `<name>-s4a-raid`, `_ridefix_tmp_s4a` or `continue-<name>-from-handoff...`. Every helper brief names its subfolder inside the film folder. Temp folders are deleted when their stretch lands. At delivery the film folder keeps the final video, the scripts, the notes and the code; frame folders, old versions and logs are deleted. DELETE DIRECTLY, WITHOUT ASKING, as soon as the final is approved (the user, 2026-11-15: "next time please delete directly after everything final keep only neccessary files and final files"): keep the final video(s), scripts, notes, code, cast, refs, sets and sound; delete every frame folder, old version, old animatic, log and temp folder. Then decode the kept final once to prove it plays.
Not in the pipeline any more, used only when the user asks for them by name:
- Department rounds on still pictures BEFORE the gate (camera, light, props and effects each sending fix rounds on a storyboard) and judge loops. On the armor film three such rounds chased judge scores of 5.5 and 6.8 and none of that work reached the film; on Moonrakers six judge and fix rounds went into 7.5 s while 18 lines were not started. A judge runs at most ONCE per version, AFTER the gate, on the moving clip and its sheets; never judge, fix, judge more than twice without the user seeing the version. The lead still LOOKS at the check sheets before the user sees anything (section 7 stays).
- A Blender layer. It cost about 80 million tokens and 6 hours for a gain that is hard to see on a phone. Use it only when a polished, glass or wet hero object is the star of the story, test it on 2 frames first, and put it only where that object covers at least 1.5 % of the picture.
- A repaint of finished sets. Colour is decided before the sets are built (11c).

> from USER_RULES.md, section 11b. Token rules (every helper and the lead)

### 11b. Token rules (every helper and the lead)
- T1 READ ONLY YOUR SLICE. A helper reads `rules/dept/<its department>.md` (made by `python tools/slice_rules.py`) and the files its brief names. It never reads the whole of USER_RULES.md or SKILL_BOOK.md; when it needs one more rule it greps for the word. Only the lead reads the whole book, once per session.
- T2 A FRESH HELPER FOR EVERY FIX ROUND. A helper does one build or one fix round, then it ends. Before it reports it writes `STATE.md` in its work folder (at most 60 lines): what is built, the files and frame folders, the numbers measured, what is weak, what is open. The next round is a NEW helper that reads STATE.md and the notes. Never resume a helper that already did a round: each resumed step re-reads its whole history. (This replaces "one builder who stays through every fix round" in section 10.)
- T3 NUMBERS BEFORE PICTURES. Anything a script can measure is checked by a script that prints numbers: a figure cut by the frame edge, the named thing in frame on its word, floor share, saturation and brightness, frozen frames, loudness. A helper opens a picture only when a number fails or for the one final look. Pictures are looked at small: one sheet at most 1,600 px wide, at most 4 pictures per check round, never full-size frames one by one.
- T4 ONE COMMAND PER CYCLE. Render, sheets and measurements run from ONE script call. A long run goes in the background and the helper ends its turn; it does not wake up to wait, poll or look at a log. Every wake-up re-reads everything.
- T5 SHORT REPORTS, DETAIL IN FILES. A helper's report is at most 25 lines: done, numbers, weak points, files. Tables and lists go into a file the report names.
- T6 THE SMALL MODEL FOR MECHANICAL WORK. Rendering, joining, measuring, merging, fact checks, sound mix runs and file moves go to a helper on the smaller model (Agent tool `model: sonnet` or `haiku`). The main model is for story, acting, camera and look decisions.
- T7 A FRESH LEAD SESSION PER PHASE. Story, build and finish are three sessions, each started from HANDOFF.md. The lead never reads a helper's transcript and never pastes long tool output into the chat when a file path will do.
- T8 NOTHING BUILT TWICE. Before a helper builds a tool, a set part or a move, it greps `tools/`, `templates/` and the last episode for one that exists. Studies of Rick are done once and live in the rules and `references/`; a film does not study him again unless the user names a new question.
- T9 MEASURE EVERY FILM. At delivery the lead runs `python tools/token_report.py` and writes the totals into HANDOFF.md: tokens per helper, working hours, and the three most expensive helpers with the reason. A helper over 60 million tokens is a fault to explain.

> from SKILL_BOOK.md, the opening lines

> **SKILL_BOOK.md: the full rule book of the skill.** This is the text that was SKILL.md until 2026-12-18, moved here word for word. SKILL.md is now the short step list: read it first, then the rule file of each step in `rules/steps/` and each helper's slice in `rules/dept/`, which hold every section of this book and of USER_RULES.md (map: `rules/steps/MAP.md`). Where an older note says "SKILL.md" and names a section, that section is in this book. After changing this book or USER_RULES.md, run `python tools/slice_rules.py`, then `python tools/check_rule_coverage.py`.

# Ricks Clips animation: the main skill

**READ [USER_RULES.md](USER_RULES.md) FIRST, EVERY TIME (the user, 2026-11-11: "make that is rules. at one place and every new generation need to follow").** It is the single list of the user's rules, in checklist form. Read all of it before any new build, and check every shot against it by looking at the frames before the user sees anything. A new rule from the user is added there first. If it differs from anything below, USER_RULES.md wins. Copy for cloud sessions: project files `rules/USER_RULES.md`. **Since 2026-11-15: the LEAD reads all of it; a HELPER reads only its slice in `rules/dept/` (section 11).**

**This is the main skill for ALL Ricks Clips animation (the user, 2026-11-09).** The workflow and look below apply to every episode, whatever the story, place or time of day. Nothing in FULL WORKFLOW or MAIN LOOK is tied to one episode; Night Witches was only where it was tuned.

**Read WORKING RULES (how to work) and THE PIPELINE (what to do) first; THE PIPELINE wins over everything below it.** Plain-language steps: [WORKFLOW.md](WORKFLOW.md). Density rules: [DENSITY_RULES.md](DENSITY_RULES.md). Camera and action shots: [CINEMATOGRAPHY.md](CINEMATOGRAPHY.md). Agents: `agents/camera-director.md`, `agents/storyboard-judge.md`.

**Updating this file:** the master copy is this folder. After any change to this SKILL_BOOK.md, run `python tools/refresh_installed_skill.py` so the installed skill stays identical (it also installs the agents).

> from SKILL_BOOK.md, section WORKING RULES (the user, 2026-11-09, from Anthropic's prompting guide for the ne

## WORKING RULES (the user, 2026-11-09, from Anthropic's prompting guide for the newest Claude models). They say HOW to work; THE PIPELINE says WHAT to do and in what order, and its gates stay as written.

> from SKILL_BOOK.md, section Finish the whole job

### Finish the whole job
Do not stop while work the user asked for is still owed. A status note is welcome; an offer to wait is not: start the next part. An error, a timeout, a locked file, an empty result or a failing tool is an ordinary obstacle. Find the cause first, then work through it (wait and retry, fix the call, use another tool or source). Stop only when the work cannot move without the user (one of the gates below, or a real choice about the story or the look), or when a blocker is deliberate (a locked file, access that was withheld). Then say plainly what you found, and keep going on every part that does not depend on the answer.

> from SKILL_BOOK.md, section Steps that need NO OK from the user (do them, then say what you did)

### Steps that need NO OK from the user (do them, then say what you did)
- Retry a failed or crashed render, bake, export or tool call. Re-run any check or gate.
- Re-make a storyboard panel, a still or a preview. Fix a set, a prop, a material or a light until its gate passes.
- Search BlenderKit and use an asset the account already has (Royalty Free or CC0).
- Write new files in `episodes/<name>/`, `out/` and `library/`. Fix a bug in `tools/` or `templates/` (not in the locked parts named below).
- Copy backups to OneDrive. Run `tools/refresh_installed_skill.py` after a SKILL_BOOK.md or agent change.
- Start the agents THE PIPELINE names for a stage.

> from SKILL_BOOK.md, section Steps that ALWAYS need the user's OK first

### Steps that ALWAYS need the user's OK first
- THE PIPELINE's own user gates: the story pick, the script, every scene of the storyboard, the full preview, the look.
- Delete or move anything outside the episode's own `out/` folder. Reason: this folder has no version control, and episode files were lost once (2026-11-06).
- Change a LOCKED part: the vector puppet package `templates/vector2d_characters/`, the cast, the faces, MAIN LOOK, the locked voice. Reason: the user approved each one by eye.
- Change a rule in SKILL_BOOK.md, WORKFLOW.md or the agents. Back the file up first.
- Ask the user to re-record a voice line (only they can; say which line and why it failed the voice gates).
- Spend beyond normal use: any RunPod or other online render, any new paid service or asset.
- Publish or send anything outside the project.
Once the user gives the OK for a step, that OK covers the whole step; do not ask again.

> from SKILL_BOOK.md, section When to split work across agents

### When to split work across agents
The user's rule is to split big work across parallel agents. It applies where THE PIPELINE names agents: after stage 5, one agent per place for the sets and the look pass, plus sound, the BlenderKit search and the reference board side by side, and the 16 crew agents of THE CREW (each starts only at its own stage). One session does the rest: a quick check, one file, one fix, one question, anything under about ten minutes. Reason: every agent starts with no context and costs time and tokens, so it only pays on work that truly runs side by side. Brief each agent with the goal, the files to read, the gate it must pass and what is locked. The lead keeps the look and `film.json`. The GPU renders one job at a time.

> from SKILL_BOOK.md, section This pipeline code is ours

### This pipeline code is ours
The tools, templates and agents in this folder are ours: what they are for and how they are built is our call, and we keep building on them. So merge repeated code instead of adding another copy, and fix a nearby bug when you see it. This does NOT cover the locked parts above or Rick's reference material, and it never means changing the look or the behaviour of a finished stage without the user.

> from SKILL_BOOK.md, section Reports to THE USER

### Reports to THE USER
The user reads short, plain messages and has not seen the work behind them. Lead with the result or the decision needed. Use plain words and full sentences, one idea per sentence, the same word for the same thing. Do not use a name or short form that was invented during the work; say what the thing is. Give the link or the file, what was checked, and what is still open. Leave out the steps unless the user asks. During long work, give a one-line update every few steps.

> from SKILL_BOOK.md, section How rules are written here

### How rules are written here
Every "never" and "always" in this file has a scope and, where it is not obvious, a reason. When you add a rule, write both. When a rule's reason is gone, remove the rule (back up first) instead of leaving it to pile up.

> from SKILL_BOOK.md, section THE LEAN PIPELINE AND THE TOKEN RULES (the user, 2026-11-15; same text as USER_R

## THE LEAN PIPELINE AND THE TOKEN RULES (the user, 2026-11-15; same text as USER_RULES.md section 11, USER_RULES wins; wins over THE PIPELINE stages below where they differ)
The armor film cost 1.66 billion tokens and 22.7 working hours; about 750 million of that went into a still-picture storyboard with judge rounds that user rejected once it moved, and 97 % of all tokens were re-reading. Target for the next film: at most 450 million tokens and 12 working hours.
**Order of work:** 1 story and voice, then the PICTURE PLAN (`templates/PICTURE_PLAN.md`: one row per named thing, what we see on its word, close or in scene and why in THIS story, feeling, effect; a format, never copied content; the user approves it with the board). 2 THE ONE GATE: the whole film rough (2-3 real key frames for every line, one builder per stretch, 60-90 min cap, no polish) plus the hook stretch moving for 10-15 s; the user says yes or no; nothing is polished and no judge runs before it. 3 build out and polish the stretches in parallel from ONE shared sets folder, strong colours in from the first day; the approved board is the floor. 4 the user's notes in batches, one fix round per version; a shot whose judge score rises less than a full point, or keeps the same gap, between versions is rethought, not tweaked, and if that fails it goes to the user (STALL RULE, USER_RULES 11a.4). 5 sound, then the grade as the last picture step, then delivery.
**Not done any more:** department fix rounds on still pictures before the gate, and judge loops (a judge runs at most once per version, after the gate, on the moving clip). **Used only when the user asks by name:** a Blender layer (stages 8-10 below; only for a polished, glass or wet hero object, tested on 2 frames, on RunPod); a repaint of finished sets.
**Token rules (T1-T9, full text USER_RULES section 11b):** helpers read only their slice `rules/dept/<department>.md` (`python tools/slice_rules.py`; the refresh tool runs it); a fresh helper for every fix round, handover in `STATE.md`; numbers before pictures, small sheets only; one command per cycle, no waiting wake-ups; reports of at most 25 lines; the small model for mechanical work; a fresh lead session per phase; nothing built twice; `python tools/token_report.py` at delivery. Brief template for a builder: `agents/STRETCH_BUILDER_BRIEF.txt`.

> from SKILL_BOOK.md, section THE PIPELINE (audit 2026-11-09, the user: "check everything and optimize ... mak

## THE PIPELINE (audit 2026-11-09, the user: "check everything and optimize ... make it one of the best animation production pipeline"). This section is the single source of truth; it wins over every section below.
**Why it exists.** The Card Maker film passed every look gate and still failed as a film: first face at 14.5 s, the camera at rest 9 % of the time, only 6 of 19 sentences shown, props floating beside hands. Nothing checked the film as a film, and the camera, the acting and the sound each kept their own timing. Now one file describes the film, one tool bakes it, and a gate runs before every expensive step.

> from SKILL_BOOK.md, section The stages (each gate must pass before the next stage starts)

### The stages (each gate must pass before the next stage starts)
| # | Stage | Made by | Gate |
|---|---|---|---|
| 1 | Topic and facts: pitch 3 stories (UPGRADES 1); each pitch names its 5-8 places and 2-3 kinds of light (CINEMATIC RULES 1) | lead + `writer` | the user picks |
| 2 | Script with seconds per line and a beat list (UPGRADES 2-3) | `writer` (lead approves) | `tools/measure/script_stats.py`; the user approves, then "just do it" |
| 3 | Voice: the user's own voiceover (recorded or downloaded) through `tools/voice_prep.py` (loudness to -12 LUFS, silence trim), `words.json` (UPGRADES 4-5; about 1.2x pace, a little less dramatic) | user + lead | voice gates; pace 3.5-4.5 words/s |
| 4 | Rick reference board: 2-4 of his frames per beat (from `references/sheets/` and `references/frames/`), one line on what to take | `rick-researcher` | hard gate: no storyboard without it |
| 5 | Shot blueprint and camera: `film.json` | `camera-director` (with `character-artist`, `animator`) | `film_plan.py check`: 0 FAIL, at most 2 WARN; a cinematic gate (places, light, world-led, medium, rests, long travel) may stay on WARN only with the scene's reason in CAMERA_NOTE.md |
| 6 | three.js sets (simple toon, real sizes) and storyboard: START and END frame of every camera move, captions on, one page | `props-hero` first, then per place `set-builder` + `background-painter`; `character-artist`, `animator`, `vfx-artist`, `lighting-director`; lead keeps the look | `storyboard-judge` agent 8.5+ per panel, then the user sees EVERY scene |
| 7 | Look on 3 sample shots, then the whole three.js film with voice, captions, rough sound | lead with `animator`, `vfx-artist`, `lighting-director`; `editor-compositor` cuts the preview | `check_film.py` 0 FAIL; sound-off test; three-point shot check; the user watches a full preview |
| 8 | LOCK: `render.mjs --export-lock` freezes sets (.glb), card drawings, camera, performance into `out/lock/` | lead | no layout, camera or timing change after this; `from_lock.py` refuses a changed plan |
| 9 | Blender look pass per place: `from_lock.build()` then ONLY materials, light, air, dressing, effects (MAIN LOOK; BlenderKit first for hero props; dressing stays out of `keep_clear`) | per place `3d-designer` (models, materials, textures) then `look-finisher` (render, passes), `lighting-director`; the GPU renders one job at a time | `tools/check_episode.py` (density + 3D look); `tools/measure/cine_look.py` on the look frames: 0 FAIL; one still per place + one short clip; the user approves the look |
| 10 | Final render: slowest frame per place first, then frames | `look-finisher` | `check_film.py` on the final: plan vs picture, scan; `cine_look.py` on the final mp4: 0 FAIL |
| 11 | Sound from `sound_events.json` (runs beside stages 9-10) | `sound-designer` | mix gates (FULL WORKFLOW step 10) |
| 12 | Captions, QA, delivery | `editor-compositor`, then `studio-director` PASS before the user | `short_qa`, hold contact sheet, OneDrive backup, lessons into `library/` |
Kit commands (`templates/threejs_film/`): `node render.mjs film.json --storyboard | --animatic | --frames 0,45 | --visibility | --export-lock`. Renders in minutes on any machine; no Remotion, no GPU.
Parallel work (the user: split big work across agents; scope in WORKING RULES): after stage 5 the sets (one agent per place), the sound, the BlenderKit search and the reference board run side by side; the lead owns `film.json` and the look. Only one job renders on the GPU at a time.
Blender order: the default is this three.js-first order. FULL WORKFLOW steps 5-7 (Stage A toon build, Stage B materials, both in Blender) are the named option "full Blender world", and their density, material and light rules are the rules of stage 9.

> from SKILL_BOOK.md, section THE CREW: one agent per department (the user, 2026-11-11: "yes a full animation 

### THE CREW: one agent per department (the user, 2026-11-11: "yes a full animation studio crew")
Every department is an agent in `agents/` (installed to `~/.claude/agents/` by `tools/refresh_installed_skill.py`). Each one owns its part of USER_RULES.md, reads its slice `rules/dept/<department>.md` first (never the whole book; USER_RULES section 11, T1), works from the Rick reference board and the episode's `LOOK_BIBLE.md`, and before handing on puts its own work beside Rick frames of the same shot kind, names five specific details per main object and writes `episodes/<name>/crew/<agent>_check.md`. Below Rick = not done.
| Dept | Agent | Owns (USER_RULES) | Stage | Gate |
|---|---|---|---|---|
| Script and voice | `writer` | 1, hook line, 6b build steps / light clock / ending, traits | 1-3 | script_stats, reading direction on every quote and energy change, the user OK |
| Reference | `rick-researcher` | 0 reference first, 6 follow his move, 6b bands | 4 | 2+ Rick frames per beat, department index |
| Camera | `camera-director` | Rick camera, 6, 6b travel + quick blends, body angle vs camera | 5 | film_plan 0 FAIL |
| Sets and world | `set-builder` | 3 world, density, premium detail + close-up DETAIL NUMBER (90 % of Rick), lettering, haze; 5 micro motion, air life, weather | 6 (one per place) | density + detail numbers, five details |
| Sky and far background | `background-painter` | 3 depth layers, haze, deep-blue night, far landmarks; 5 far air life | 6 (after set-builder, per place) | 3+ depth layers, haze steps vs Rick, five details per layer |
| Props and hero object | `props-hero` | 3 hero object, real parts, held props 3D, 6b built on screen | 6 (first) | close-up DETAIL NUMBER: edges, colours, parts at 90 % of Rick |
| Characters | `character-artist` | 4 in full, colour from the scene, traits, costume detail, crowds | 5-6 | check_views, line-up vs Rick, silhouette |
| Animation | `animator` | 5 in full, STUDIO_MOTION, no teleport, physics | 5-7 | check_motion, motion gates, stop at every change |
| VFX | `vfx-artist` | satisfying + cartoon power VFX, 6b world-changing effects, kicks | 6-7, 9 | effect on the word, build/pop/settle frame by frame |
| Lighting and colour | `lighting-director` | key light, hard shadows, CONTACT SHADOW, light on characters, light clock, 6b colour, coded light kept | 6-7, 9 | cine_look 0 FAIL, feet zoom, coded vs Blender pair |
| Blender 3D design | `3d-designer` | 3 real models, real materials and textures on world and props, BLENDER NEVER WEAKER, section 8 material fixes | 9 (one per place, before look-finisher) | close-up DETAIL NUMBER vs storyboard and Rick, every 0.5 s vs storyboard |
| Blender look | `look-finisher` | Stage 2, real models, four passes, section 8 | 9-10 | check_episode + cine_look 0 FAIL |
| Edit and final composite | `editor-compositor` | 6 joins, no teleport, pacing on the word, captions, final grade over the film, loop | 8, 11-12 | check_film 0 FAIL, tracker vs Rick, grade match shot to shot, captions at 360 px |
| Sound | `sound-designer` | SFX on every action, ambience, mix, loop | 11 | mix gates, cue per action |
| Panel judge | `storyboard-judge` | panel scores vs Rick, crew checks | 6 | 8.5+ per panel |
| Final judge | `studio-director` | Rule No. 1, Hard Rule No. 2, section 7, proof page | before every user gate | PASS from every department |
**The lead keeps the look one.** The lead (main session) owns `film.json` and writes `episodes/<name>/LOOK_BIBLE.md` before stage 5 (template `templates/LOOK_BIBLE_template.md`): palette, the light per chapter, contact-shadow numbers, grade numbers, lens, the chosen Rick frames. Every agent reads it and none changes it; requests go through the lead. Fix lists from the judges come back to the lead, who hands each fix to its department. Agents start only at their own stage (never the whole crew at once); places run in parallel, the GPU renders one job at a time. Small jobs stay in one session (WORKING RULES).

**First run of the crew (the user, 2026-11-12 "yes add all 4"):** before the crew is trusted on a full episode, one real shot goes through every department and both judges, and the finished shot is shown to the user beside Rick's frame of the same kind. Plan: `crew/TEST_SHOT_PLAN.md`.

> from SKILL_BOOK.md, section HARD RULE: nothing generic passes, everything is ultra detailed (the user, 2026-

### HARD RULE: nothing generic passes, everything is ultra detailed (the user, 2026-11-11: "Can we add rules hard rule. Nothing generic wont pass. Everything need to be ultra detailed")
A gate at every stage (set build, storyboard, Blender). Generic = a plain box, ball tree, flat one-colour surface, typed font, filler word, empty prop, a default pose, or a set that could belong to any film. Every object in frame is specific to THIS story and built from real parts down to the small things (wallet with pockets, photo and flies; board with a real blueprint; cart with the ride's name). Scale is checked (trees about a quarter of the hero structure, a vehicle small around its rider, characters as large in frame as Rick's). Poses are specific and come from the trained motion library. Test before the user sees a frame: beside Rick's, name five specific details in every main object; if you cannot, it fails and is fixed first. Text of the gate: USER_RULES.md, "HARD RULE NO. 2".

> from SKILL_BOOK.md, section Rulings on the old contradictions

### Rulings on the old contradictions
| Was written | Ruling |
|---|---|
| "every hold creeps, no static hold" vs "dead still" | Both: the CHARACTER is dead still once it lands; the CAMERA creeps slowly while it rests (under 2 px/f). |
| "moving about 68 %" vs "at rest at least 30 %" | The same thing: Rick moves on 67.5 % of frames and is under 2 px/f on 32 %. Dead-frozen camera (under 0.3 px/f) is only about 9 %. |
| "every shot rolls 3 degrees or more" | Retracted (that reading included parallax). Level while resting; 4-6 degrees only inside a travel, back to zero on landing. |
| "every move peaks on a word" | Not used. Rick's moves land at chance. The user's rule stays: named nouns land with the camera at rest. |
| Blender Stage A before the storyboard | Replaced by three.js-first; kept as the "full Blender world" option. |
| toon.ts cards, bean heads, 3.5 heads tall, eye spacing, ink fixes | Removed with the old characters; the vector puppets carry their own proportions. |
| lens 26 degrees (another studio) | Wrong for this style: Rick measures about 73 degrees tall. |
| Remotion renders, `rick-shorts` | Legacy. Its compositions all needed toon.ts, so it renders nothing now (Onoda would need the OneDrive copy put back). New films use `templates/threejs_film/` and Blender. |
| typed frame numbers, separate camera / acting / sound tables | One `film.json`, word anchors only. |
Older detail that no longer steers production (the bridge pipeline, its look values and targets, the look-match loop, Remotion gotchas) moved to `references/skill_legacy/SKILL_legacy_2026-11-09.md`.

> from SKILL_BOOK.md, section Open, known, not yet proven

### Open, known, not yet proven
- Fine surface detail on the look stills is about half of Rick's (edge 0.069-0.128 against 0.141). Next gain at stage 9.
- The golden and interior light presets are written but have not been rendered on a real set.
- The plan's speed model and the rest motion were fitted on one 15 s example film, and with close cameras the plan reads moving speeds low. Re-fit `SEEN` and `REST_PX` in `tools/film_plan.py` after the first real episode (compare `plan_report.json` with `film_check.json`).
- The plan tool trusts the `shows` and `subject` labels: it does not test whether a caption, hat or figure covers a noun. The storyboard judge and the user's look at every scene are the check.
- `rigs` in `film.json` is free text for the Blender stage; no tool builds a rig from it yet.
- Moods do not reach Blender yet: `lock2.py` and the look scripts have no mood keys, so the baboon film's planned mood changes (15.5 per minute in the plan) never reached the final picture. Build it at the next look pass (light strength and colour keys per mood, or a per-frame grade), and prove it with `cine_look.py` (spread of L >= 10).
- The day grade used on the baboon film (`karoo_day`, pc_post vignette 0.3) measured vignette 0.87, shadow b* -0.8 and haze -0.6 against MAIN LOOK's 0.67 and -8. Tune the day preset and the grade against `cine_look.py` on a few frames before the next look gate.
- The cinematic bands come from five of his films and one of ours. Re-cut them in `gates_cine.json` when more films are measured.
- Dissolves: another studio counted about 12 per minute in Rick's clips; our cut detector cannot see them. Re-measure before changing the transition rule.

> from SKILL_BOOK.md, section 5. Working with the user

## 5. Working with the user
- A face or look rule the user states in one episode's thread applies to all running episodes. Apply it at once and say so in one line, do not wait to be told per episode.
- Look frames go to the user only after a full self-check by looking at every sheet. State plainly what is still weak. Measured numbers (L*, cast, clipping) back the check but do not replace it.
- If the PC is offline when the user approves, say so in one line; the instruction is kept and runs when the PC wakes.

> from SKILL_BOOK.md, section USER WORKFLOW (2026-11-04): NOTHING GENERIC, AUTONOMOUS BETWEEN GATES

## USER WORKFLOW (2026-11-04): NOTHING GENERIC, AUTONOMOUS BETWEEN GATES
> Older process notes. FULL WORKFLOW above wins wherever this differs.
1. **Autonomous pre-production:** topic (checked against all reference titles + fact-checked with sources)
   → script (scripts_v2 positions below) → cast (view grammar, shared builds, mute-readable costumes)
   → look plan (colour script per set: field colour / accent / light source — committed, sat 0.45-0.55)
   → hero prop (+3 states) → **STORYBOARD**: one rendered still per beat + the narration line + camera
   arrows + the transition into the next beat, on one board.
2. **The user's gates are the ones in THE PIPELINE** (story, script, every storyboard scene, full preview, look). The older "one gate only" rule is replaced.
3. **Between gates, work on your own to the finish:** problems are fixed, not asked about (WORKING RULES lists the steps that need no OK and the ones that do).
4. **The anti-generic law (every beat, every set, every frame):** the GENERIC TEST — "could this frame be
   ANY town / ANY office / ANY prison?" If yes, it fails and is redone. Every set carries 3 details only
   this place+time would have, 1-2 in-world humour signs, and era-true props. Every adoption from the
   reference carries a CREATIVITY GAP (study law below). Every episode has one signature moment the
   reference has no equivalent of.
5. **The learning loop (library/):** read library/INDEX.md before every episode and before any risky
   step; write every pitfall THE MOMENT it is fixed; harvest solutions/modules/recipes after delivery.
   A fix seen twice becomes code or a QA check. This is how each episode beats the last.
6. **THE PERFORMANCE LAWS (studied 2026-11-05, references/reports/gravebell_lessons.md — verified
   frame-by-frame on our own copy of that episode):**
   a. **Faces change ON THE WORD.** Every episode ships an EXPRESSION TRACK: a word→(character,
      expression) map built from words.json, swaps landing 0-3 f before onset. Beat-level acting is
      not enough — the face is the second narrator.
   b. **Mouths move with the voice** wherever the narration quotes a character, across the whole
      quoted span (syllable timing from words.json).
   c. **Sound lands on its word and carries a pattern** the audience can learn (his bell: three
      short, one long). The signature sound is information, not texture.
   d. **Shots, not panels:** the camera travels between framings inside one shot; CUT only when the
      story jumps location (his 11 shots = 33 framings; our measured bar: 11.4 dissolves/min vs 0.6
      cuts/min). Group the board's beats into shots before animating.
   e. **Colour tells you where you are:** every location owns a colour family; consecutive cuts never
      land in the same one. (Time-of-day/heat states ride on top of place identity.)
   f. **Four named characters is the ceiling;** each gets one detail readable from across the room.
   g. **THE SOUND-OFF TEST** (gate, before any user review): watch the cut muted — if a face does not
      tell the story, that shot is the first fix. Plus: nothing may block the face a shot is about.
   h. **EVERY ADOPTED DEVICE CARRIES A TRIGGER CONDITION** (the user, 2026-11-05): write beside it the
      story situation that earns it, and use it only when an episode has that beat. A device used
      because the reference used it is decoration — the same generic failure the anti-generic law
      exists to stop. "No beat meets the trigger, so we did not use it" is a pass, not a gap.
      (First application: the cutaway composition — rejected for EP01, kept for an episode whose
      mechanism is genuinely hidden behind a surface.)
7. **THE REFERENCE-FIRST LAW (the user, 2026-11-04 — earned the hard way on EP01's cast):** every EP01 cast
   mistake (invented nape strip, invented shoulder stubs, stylized kneel, bleached heat palette, beige
   heads) was something the reference never shows, added without checking. Therefore, structural rule:
   **NOTHING NEW RENDERS WITHOUT A REFERENCE CHECK.** Before any new visual element (piece, pose,
   palette state, framing habit) goes into code: (a) find 2+ reference frames showing how HE handles it
   and copy the grammar, or (b) if the reference has no equivalent, it is a CREATIVITY-GAP experiment —
   labelled as such on the board for the user, never silently shipped as style. And before ANY board/still
   reaches the user: measure it — sat_mean ≥0.30 / sat_p75 ≥0.45 on day exteriors, key head ≥22 % of frame
   width on character beats, every character consistent across all four views. Taste is not a check;
   numbers and frames are.

The style reference is a channel studied privately (`references/`: STYLE_BIBLE.md, reports/*.md, sheets/ (20 contact sheets), frames/ (38 stills)).
- Those videos are study material. Copying frames or clips to the cloud for analysis is allowed (the user removed the no-upload rule, 2026-11-09). Don't put them in published pages or in our videos.
- Never copy their scripts, characters or shots; story, characters and voice are always our own. Reason: we learn his craft (staging, framing, timing, look), we do not reuse his work.
- Never say the channel's name in a voice-over or a video description (project notes and messages to the user may name it).

User rules that apply:
- Character views (the user, 2026-11-04): exactly four, all with the SAME silhouette — front; 3/4 = the front drawing with
  only the face features shifted to the facing side (ref: eyes +0.08 W); side = same head silhouette, side body; and
  the standard back view (no face, hair/hat from behind). The view picker switches per key end, never mid-glide.
- **Captions ON (the user, 2026-11-05, after ONODA: "you forgot to put captions on it").** Replaces "no captions or labels".
  One white bold word at a time with a black outline, centred at about 60-74 % of frame height (the measured reference
  style, references/reports/CONTEXT.md), timed to words.json (on the word onset). Keep faces clear of the band.
  Words IN the world are allowed (the user, 2026-11-11: "remove the no text rule"): banners, signs and labels like Rick's; see
  "Rick finish" in THE PIPELINE. Mask the caption band before running any measurement tool.
- **Fewer cuts (the user, 2026-11-05, after ONODA: "i wish it had less cuts").** The user counts every dissolve as a cut. ONODA had
  8 shots / 18 framings / 7 dissolves in 32.8 s - too many. Travel the camera between framings INSIDE a shot (glides,
  `film.json` stations); hard-cut or dissolve only on a real location/time jump. Target fewer shots
  with more travel: about 3-4 shots per 30 s.
- English only.
- Voice: one steady tone.
- Jokes are researched real facts.
- Mix: no music; effects and beds under the voice, see FULL WORKFLOW step 10.
- Final export 2K vertical: 1440x2560.
- A fresh agent that did not do the build verifies the gates where THE PIPELINE names one (the storyboard judge); the tools verify the rest.
- Save after every step (no version control here; finished episodes also go to OneDrive).
- "Just do it" once the script is approved: work on between the user's gates without asking (WORKING RULES).

> from SKILL_BOOK.md, section USER EPISODE RULES (2026-11-04, binding; they override older defaults below)

## USER EPISODE RULES (2026-11-04, binding; they override older defaults below)
1. Topics: true stories AND tales / lore / fiction / moral stories — creative, but none built on magic, mythology, deities or
   religious figures, and no proper names (USER_RULES 1, STORY LIMITS AND NO NAMES, 2026-12-20). Tales name their tradition,
   never sold as documented fact; the moral lands as the button.
2. The hook is ACTION: someone DOING something unexpected/weird in the very first line — never a location
   or date first; the opening scene IS the hook. Prefer a LOOP ENDING (last beat echoes the opening image).
3. Voice: the user's own voiceover (recorded or downloaded), ALWAYS raise it to -12 LUFS and trim silence (tools/voice_prep.py does both).
4. Characters: unique, MEMORABLE, era/culture-matched, mute-test costumes, one wearable prop each.
5. Density: story-matched assets everywhere, NEVER empty space, **> 10 distinct compositions per episode**,
   cinematic detail.
6. Hero prop only when it earns it (story-central, or material/effect value: metal, shine, glass, fog);
   supporting props ALWAYS for 3D depth. Textures and effects outrank prop count.
