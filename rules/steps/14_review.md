# STEP 14: Complete preview and user review (GENERATED 2026-12-21 by tools/slice_rules.py from rules/steps/STEPS.json, USER_RULES.md and SKILL_BOOK.md; do not edit)

**What this step does:** Produce preview.mp4 from all frames at 540×960, true 30 fps, with captions, finished mix and colour grade. Run tools/check_film.py on this exact file with --out <episode>/out/check_preview. Judge once, verify the complete moving film with and without sound and record the proof. Run gate.py ready before sharing. Send only the complete film. Collect notes and repeat 11–14 until approved.

**Who does it:**
- editor-compositor: agent `agents/editor-compositor.md`, rules `rules/dept/editor-compositor.md`.
- storyboard-judge: agent `agents/storyboard-judge.md`, rules `rules/dept/storyboard-judge.md`.
- studio-director: agent `agents/studio-director.md`, rules `rules/dept/studio-director.md`.
- lead (the main session): reads this file; owns film.json and LOOK_BIBLE.md, briefs every helper and checks its work.

**Gate before you start:** `python tools/gate.py start episodes/<name> 14` must print PASS (it re-checks every earlier step).
**Gate when you are done:** `python tools/gate.py check episodes/<name> 14` must print PASS. It checks:
- check preview.mp4 for complete GPU frame coverage, dimensions, true 30 fps and full audio
- `out/check_preview/film_check.json` from tools/check_film.py at 0 FAIL
- CHECKS.md line `- finished_preview: PASS ...` (reviewed the full graded export with captions, voice, effects and ambience, written by the lead after looking)
- file `crew/storyboard-judge_check.md`
- `crew/PROOF_preview.md` with the line `VERDICT: PASS`
- CHECKS.md line `- sound_off: PASS ...` (the sound-off test, written by the lead after looking)
- CHECKS.md line `- three_point: PASS ...` (the three-point shot check, written by the lead after looking)
- APPROVALS.md line `- preview:` (the user approved this entire finished 540×960 preview, in the user's own words)

## THE RULES OF THIS STEP (moved word for word from the two masters; USER_RULES.md wins where they differ, the newest rule wins inside it)
The craft rules of each helper are in its slice `rules/dept/<agent>.md`; hand each helper its slice, never this file.

> from USER_RULES.md, section 7. Before sending to the user (sign every line by looking, not by the gate repor

## 7. Before sending to the user (sign every line by looking, not by the gate report)
- [ ] FIRST VIDEO REVIEW. Keep boards, line checks, sample shots, look tests, stills, clips and contact sheets internal. Never send them or ask the user to approve them. Only share a progress image if the user explicitly requests one. The first video the user receives is the entire animated film at 540×960, true constant 30 fps, with synchronized narration, captions, sound effects, ambience, final mix and colour grade. Render every frame of every scene, including the ending. No slideshows, reduced-rate motion, skipped frames, repeated frames to inflate the rate, or interpolated substitutes. Intentional story holds are allowed.
- [ ] UNIVERSAL CINEMATIC ANIMATION DIRECTOR, 15 PERMANENT STANDARDS (the user, 2026-11-13 02:23 Bangkok: "about 80% of that master prompt is universal... Keep this as Claude's permanent master instruction"; full texts kept in project files rules/USER_cinematic_master_2026-11-13.md). For every new script the crew works as a professional stylized 3D/2.5D studio and decides the visual direction, camera, environments, acting, materials, lighting, physics, VFX and transitions from the story itself: 1 character personality, 2 natural animation (anatomy, IK, balance, weight, contact), 3 facial acting, 4 dialogue and lip sync, 5 original context-aware gags, 6 narrative world building, 7 modeling and mechanics (primitives only for blocking, never as finished visible assets), 8 materials, 9 cinematic lighting (motivated key, soft fill so shadows are never black, controlled rim, contact shadows, atmosphere, a grade for the story and time of day; no flat even brightness, no over-saturated grass, no flat skies), 10 VFX, 11 cinematography, 12 physical consistency (no floating, sinking, clipping or foot sliding), 13 continuity, 14 stylized art direction (cartoon cast stays simple and clean, the world around it is rich and art-directed), 15 quality validation. Each standard already has its full rule in sections 2-6 (PERSONALITY, BODY MECHANICS, CHARACTER ACTING, DIALOGUE AND LIP SYNC, GAG SYSTEM, STORY-DRIVEN WORLD, PRODUCTION-READY MATERIALS, LIGHT, HIGH-QUALITY VFX, CAMERA); this line ties them together. Never force objects, effects, characters or gags into a scene that does not need them. Tools: three.js kit for set building, previs and the storyboard; Blender for detailed assets, materials, simulations and rendered passes; our own edit for sequencing (no Remotion in this pipeline). Never say an effect is built when the code only has a placeholder.
- [ ] INTERNAL LOOK TEST. Before the full build, the camera-director writes a SHOT SPEC from the reference frame (camera position, height, angle, lens, subject size and place, foreground/midground/background, key, fill and rim direction, depth and haze, story action and focal point, key props and mechanical details, VFX and its purpose, character poses and expressions), the crew renders ONE finished still, and it is put beside the reference. It passes only when all 9 are true: 1 the camera matches the intended subject and shot type; 2 the main action reads at once; 3 models and machinery have enough detail; 4 materials look right for the objects; 5 lighting and depth match the scene; 6 characters are framed and posed right; 7 no floating, clipping or broken geometry; 8 VFX have coherent shape, direction and depth; 9 the shot fits the shots around it. Right objects but the wrong visual story = fail (the loaded projectiles, not the wheels).
- [ ] SHOT-BY-SHOT VISUAL QA LOOP, 12 SCORES (the user, 2026-11-13: "create the scene, render a preview, inspect the actual image, identify visible errors, and revise"): every shot is rendered and looked at, never judged from code. The storyboard-judge scores it 1-10 from visible evidence beside the reference in 12 categories: story accuracy, camera and framing, depth, environment richness, modeling detail, materials, lighting, character acting, physical grounding, VFX structure, colour grade, continuity. Any important category under 8 = revise before the next step. Never claim an improvement without rendering and inspecting it, and say plainly what is still below the reference. These scores go on the PROOF PAGE.
- HARD RULE NO. 2 gate: nothing generic in frame; five specific details named for every main object.
- Premium detail: hero object, vehicle, structure, land and costume each checked at full size beside Rick's; lettering uses this story's words.
- [ ] RANDOM-FRAME STILL CHECK (the user, 2026-11-13 11:42 Bangkok: "add to the rules", lessons from the "boy astronaut balloon" feature-film prompt; full prompt in project files rules/USER_feature_film_prompt_2026-11-13.md): besides the chosen frames, render at least 8 RANDOM frames of the film as full-size stills and inspect each; if any one would not pass as a still from a theatrical animated film, keep improving and draw new random frames until all pass. Animation is a pure function of time (any frame renders exactly the same on its own).
- [ ] 16-FRAME CHECK ON EVERY FINAL VIDEO (the user, 2026-11-13 11:53 Bangkok "ok then add them", from a character-consistency course): pull 16 evenly spaced frames from the finished MP4 (and the animatic) into one contact sheet and look at each for melting or duplicated props, a colour or shape change on a character or prop, a background that jumps inside a shot, a character sunk into the ground or floating, and a missing signature detail. Any hit = fix and re-check before the user sees it. It sits beside the RANDOM-FRAME STILL CHECK.
- [ ] IT MUST NOT LOOK LIKE (the user, 2026-11-13 11:42 Bangkok: "add to the rules", lessons from the "boy astronaut balloon" feature-film prompt; full prompt in project files rules/USER_feature_film_prompt_2026-11-13.md) (the storyboard-judge fails a frame for any of these): a TECH DEMO (empty scene, default lighting, visible primitives, flat untextured surfaces); LOW-POLY or BLOCKY art (faceted rocks, cone trees, toy boxes); a VIDEO GAME (HUD feel, tiling textures, pop-in, hard-edged sprites); FLAT CARDS for clouds, smoke or mist; WEB ANIMATION (constant bobbing, sliding layers, the same smooth easing on everything); AI VIDEO (warped shapes, flicker, melting details, a character whose design changes between shots); AMATEUR work (blown-out highlights, muddy colours, objects cut by the frame edge, things clipping through the camera).
- [ ] OPTIONAL WEB PAGE DELIVERABLE (the user, 2026-11-13 11:42 Bangkok: "add to the rules", lessons from the "boy astronaut balloon" feature-film prompt; full prompt in project files rules/USER_feature_film_prompt_2026-11-13.md): because the film is code, it can also ship as a web page that plays it in real time from the same film.json (render.mjs --serve); offer it to the user with the MP4, never instead of the MP4.
- [ ] THE MEASURED STEPS ARE THE GUARANTEE, none skipped (the user, 2026-11-11: "we measure everything and why you not follow it?"): shot table (one row per sentence); Rick reference board (2-4 of his frames per beat); the INDEPENDENT storyboard-judge agent scores every panel against those frames and only 8.5/10 or more counts as finished (use the independent judge on the complete moving version and its sheets); the measured story/camera/acting checks from his 24 videos (SKILL_BOOK.md THREE.JS-FIRST "Checks before anything renders"); Stage 1 and Stage 2 look gates against references/look_locked; SCORECARD and tools/check_episode.py.
- [ ] PROOF PAGE with every delivery: each panel beside its Rick frame, the judge's score, the measured numbers, and what is still below Rick. No proof page = unchecked work, do not send.
- [ ] Every shot passes sections 2-6.
- [ ] Frame 0, the last frame, every hand-on-object moment and every walk checked as stills.
- [ ] Voice, captions and faces line up on the words.
- [ ] YOUTUBE METADATA IS PART OF DELIVERY (the user, 2026-11-15 after approving lightning spear: "where is the yt metadata"). Every final goes to the user together with `episodes/<film>/YOUTUBE.md` in the moonrakers format: 5 titles (recommended first), description with a history note that separates fact from our fable and the Skool link placeholder, hashtags, tags, a pinned comment, the Skool post.
- [ ] Tell the user plainly what is not finished yet.

> from USER_RULES.md, section 11a. The lean pipeline (the order of work)

### 11a. The lean pipeline (the order of work)
- RENDERING RULE. Render only through Colab CLI on a verified free Google Colab GPU. Before any frame, verify free allocation, the connected Colab runtime and hardware acceleration. If the CLI, login, free quota, runtime, GPU or verification is unavailable, stop and ask the user before proceeding. Never render on a local CPU, software renderer, local GPU, paid runtime or alternate provider. This includes tests, checks that draw frames, previews, optional Blender layers and finals. Local planning, file checks, audio processing and encoding existing frames are allowed.
- FIRST VIDEO. The first video the user receives is the entire animated film at 540×960, true constant 30 fps, with synchronized narration, captions, sound effects, ambience, final mix and colour grade. Render every frame of every scene, including the ending. No slideshows, reduced-rate motion, skipped frames, repeated frames to inflate the rate, or interpolated substitutes. Intentional story holds are allowed. Keep boards, line checks, sample shots, look tests, stills, clips and contact sheets internal. Never send them or ask the user to approve them. Only share a progress image if the user explicitly requests one.
1. STORY AND VOICE, THEN THE PICTURE PLAN. One story unless the user asks for a choice; facts checked; voice recorded; `words.json`; then `PICTURE_PLAN.md` (11d): what the viewer sees on each word, written for this story.
2. INTERNAL CHECKS. In 09, each builder checks the key poses for every line against the picture plan, including the opening and ending. Reuse the shot plan and existing frames. No separate moving hook export. In 10, compare representative stills with the references. The lead records board_internal and look_internal in CHECKS.md and continues without user approval.
3. BUILD OUT AND POLISH THE STRETCHES from the internally checked board, in parallel (section 10), from ONE shared sets folder from the first day (never a copy of the sets per stretch), with the strong colours already in (11c). The internally checked board is the FLOOR: a polished frame keeps every story element its board panel shows (props, characters, the gag, the named thing) and the light of its chapter; the builder checks board beside polish before reporting. Finish every stretch at 30 fps in step 11. If explicitly requested, complete the Blender layer before sound.
4. SOUND, GRADE AND FIRST REVIEW. Finish effects, ambience and mix at 12 and colour grade at 13. At 14, check the full video with sound on and off, then present it. Collect notes in one batch per version and repeat 11–14 as needed. Aim for two rounds.
   - STALL RULE (the user, 2026-12-18: "Add the stall rule"; idea from the dream-loop repo). A shot is STALLED when its judge score rose less than one full point since the last version, or when the judge names the same gap on it two versions in a row. A stalled shot gets no more small tweaks: its next fix round rethinks the whole shot from its picture-plan row (camera position and move, set and what stands behind the subject, staging and poses, light) and rebuilds it. If the rethought shot still does not rise a full point, stop fixing it: describe the gap in text and ask for direction without sending a partial video. This works inside the two-round limit below; it never adds a judge round.
5. After explicit preview approval, render the same film at full size in 15, check it and get final approval, then deliver in 16.
ONE FOLDER PER FILM (the user, 2026-11-15: "never create so many subfolder. for one keep same name and create inside subfolder with version"). A film lives in ONE folder, `episodes/<name>/`, named after the film, never after a prompt or a task. Stretches, versions, fixes and tests go INSIDE it: `episodes/<name>/s2/`, `episodes/<name>/v3/`, `episodes/<name>/_tmp/`. Never a sibling folder such as `<name>-s2`, `<name>-s4a-raid`, `_ridefix_tmp_s4a` or `continue-<name>-from-handoff...`. Every helper brief names its subfolder inside the film folder. Temp folders are deleted when their stretch lands. At delivery the film folder keeps the final video, the scripts, the notes and the code; frame folders, old versions and logs are deleted. DELETE DIRECTLY, WITHOUT ASKING, as soon as the final is approved (the user, 2026-11-15: "next time please delete directly after everything final keep only neccessary files and final files"): keep the final video(s), scripts, notes, code, cast, refs, sets and sound; delete every frame folder, old version, old animatic, log and temp folder. Then decode the kept final once to prove it plays.
Avoid rounds of judging stills. The lead checks them internally. The independent judge runs once per complete moving version before user review.
Only when the user asks by name:
- A Blender layer. It cost about 80 million tokens and 6 hours for a gain that is hard to see on a phone. Use it only when a polished, glass or wet hero object is the star of the story, test it on 2 frames first, and put it only where that object covers at least 1.5 % of the picture.
- A repaint of finished sets. Colour is decided before the sets are built (11c).

> from SKILL_BOOK.md, section FIRST COMPLETE VIDEO REVIEW

## FIRST COMPLETE VIDEO REVIEW
The first visual review is the entire animation at 540×960, true 30 fps, with narration, captions, effects, ambience, the finished mix and colour grade. Keep stills, boards, hook tests and clips private. Render every frame through the ending. Never substitute a slideshow or duplicate frames to increase the frame rate. Render only through Colab CLI on a verified free Google Colab GPU. This applies to every frame, including tests. If sign-in, free quota, the runtime or GPU verification is unavailable, stop and ask the user. Never switch to local rendering, software, paid compute or another provider.

> from SKILL_BOOK.md, section Universal cinematic director, internal look test, QA loop, VFX, lip sync (the us

### Universal cinematic director, internal look test, QA loop, VFX, lip sync (the user, 2026-11-13; same text as USER_RULES.md sections 5, 6 and 7)
DIALOGUE AND LIP SYNC (the user, 2026-11-13 02:23 Bangkok, universal master instruction point 8): the writer finds every line of direct character speech inside the narration and marks the speaker in the shot table; narrator-only lines are marked narrator. A speaking character's mouth follows the real voice audio with phoneme-to-viseme timing (our 10 lip-sync mouths), with face, eye direction, emotion and head gestures from their personality. Characters who are not speaking never move their mouths; they listen and react (eye line to the speaker, reaction delay, then still). The narrator voice never moves a character's mouth.

HIGH-QUALITY VFX AND CAMERA WITH A PURPOSE (the user, 2026-11-13 02:23 Bangkok, universal master instruction points 6 and 9; the cart army 36-shot review found white spaghetti trails, flat orange circles and wheels shown instead of the loaded launcher). Effects are layered and follow the motion, never placeholders: PROJECTILES are real meshes on separate, believable flight paths with depth and perspective, trails aligned to velocity; SMOKE has plume shape, turbulence, soft see-through edges, density changes, a direction and fades out naturally, trails taper; EXPLOSIONS and IMPACTS = bright first flash, then expanding smoke, dust, sparks and debris, light thrown on the surroundings, and a fading trail; PARTICLES have a real emission point, speed, lifetime, drag and size variation; LIGHT EFFECTS are emissive with controlled glow and real reflected light. Camera response (small shake, focus change, impact framing) only when the action earns it. Motion blur on world, props and projectiles only, never on characters. Never random white curves, big flat circles or disconnected glowing shapes. CAMERA: CAMERA MOVEMENT, ALWAYS still holds (the camera never stops), and every move also has a story purpose: the framing shows what the sentence is about (a close-up when an object or action must be understood, never a wide instead; the event dominates the frame, e.g. the blast, not the wall). Keep screen direction, object positions and character relationships across cuts; no accidental cropping, repeated identical moves or wide empty space.

UNIVERSAL CINEMATIC ANIMATION DIRECTOR, 15 PERMANENT STANDARDS (the user, 2026-11-13 02:23 Bangkok: "about 80% of that master prompt is universal... Keep this as Claude's permanent master instruction"; full texts kept in project files rules/USER_cinematic_master_2026-11-13.md). For every new script the crew works as a professional stylized 3D/2.5D studio and decides the visual direction, camera, environments, acting, materials, lighting, physics, VFX and transitions from the story itself: 1 character personality, 2 natural animation (anatomy, IK, balance, weight, contact), 3 facial acting, 4 dialogue and lip sync, 5 original context-aware gags, 6 narrative world building, 7 modeling and mechanics (primitives only for blocking, never as finished visible assets), 8 materials, 9 cinematic lighting (motivated key, soft fill so shadows are never black, controlled rim, contact shadows, atmosphere, a grade for the story and time of day; no flat even brightness, no over-saturated grass, no flat skies), 10 VFX, 11 cinematography, 12 physical consistency (no floating, sinking, clipping or foot sliding), 13 continuity, 14 stylized art direction (cartoon cast stays simple and clean, the world around it is rich and art-directed), 15 quality validation. Each standard already has its full rule in sections 2-6 (PERSONALITY, BODY MECHANICS, CHARACTER ACTING, DIALOGUE AND LIP SYNC, GAG SYSTEM, STORY-DRIVEN WORLD, PRODUCTION-READY MATERIALS, LIGHT, HIGH-QUALITY VFX, CAMERA); this line ties them together. Never force objects, effects, characters or gags into a scene that does not need them. Tools: three.js kit for set building, previs and the storyboard; Blender for detailed assets, materials, simulations and rendered passes; our own edit for sequencing (no Remotion in this pipeline). Never say an effect is built when the code only has a placeholder.
INTERNAL LOOK TEST. Before animation, the camera-director writes a SHOT SPEC from the reference frame (camera position, height, angle, lens, subject size and place, foreground/midground/background, key, fill and rim direction, depth and haze, story action and focal point, key props and mechanical details, VFX and its purpose, character poses and expressions), the crew renders ONE finished still, and it is put beside the reference. It passes only when all 9 are true: 1 the camera matches the intended subject and shot type; 2 the main action reads at once; 3 models and machinery have enough detail; 4 materials look right for the objects; 5 lighting and depth match the scene; 6 characters are framed and posed right; 7 no floating, clipping or broken geometry; 8 VFX have coherent shape, direction and depth; 9 the shot fits the shots around it. Right objects but the wrong visual story = fail (the loaded projectiles, not the wheels).
SHOT-BY-SHOT VISUAL QA LOOP, 12 SCORES (the user, 2026-11-13: "create the scene, render a preview, inspect the actual image, identify visible errors, and revise"): every shot is rendered and looked at, never judged from code. The storyboard-judge scores it 1-10 from visible evidence beside the reference in 12 categories: story accuracy, camera and framing, depth, environment richness, modeling detail, materials, lighting, character acting, physical grounding, VFX structure, colour grade, continuity. Any important category under 8 = revise before the next step. Never claim an improvement without rendering and inspecting it, and say plainly what is still below the reference. These scores go on the PROOF PAGE.

> from SKILL_BOOK.md, section THREE.JS-FIRST WORKFLOW (the user, 2026-11-09 evening, after the Card Maker film

## THREE.JS-FIRST WORKFLOW (the user, 2026-11-09 evening, after the Card Maker film; wins over FULL WORKFLOW wherever they differ; the tools for each step are in THE PIPELINE)
Build the entire world in three.js, starting with the hero object and dense toon sets. Optional Blender work requires an explicit request and preserves staging, camera, acting and timing. See USER_RULES.md section 3.
1. **Shot blueprint (was: beat sheet).** One row per sentence: who is on screen, what they do, the word it lands on, plus framing (whole / medium / close / place / object), lens, the foreground object, camera START -> PATH -> END, who or what must be framed on which word, and the sound. One table (`film.json`, word anchors) that camera, acting, props and sound all read. Details: STORYBOARD AND CAMERA LANDING below.
2. **Rick reference board, then storyboard.** First 2-4 of Rick's frames per beat that solve the same story problem, one line each on what to TAKE (staging, framing, timing), never the shot. Then the storyboard: rendered from the real three.js scene with the template characters, captions ON, a START and an END frame for every camera move, all scenes on ONE page grouped by scene. Check the board internally.
3. **Look on 3 sample shots, then the three.js film.** First one wide with 2+ characters, one close face and one object insert, so the look is right before everything is built; then the whole film in batches of 8-12 shots, each batch checked on a contact sheet. Whole film: simple toon sets, characters, acting, props in hands, camera, captions, voice, finished sound and grade.
4. **Check every scene internally.** Run the automatic and three-point shot checks.
5. **Optional Blender transfer.** Lock camera, positions and timing only for this transfer.
6. **Blender look pass.** Same layout and camera. Only textures, materials, lighting, effects. No layout changes. The transfer is `render.mjs --export-lock` then `from_lock.build()` (optional step B): test it on one place first.
7. **Complete preview.** The first visual review is the entire animation at 540×960, true 30 fps, with narration, captions, effects, ambience, the finished mix and colour grade. Keep stills, boards, hook tests and clips private. Render every frame through the ending. Never substitute a slideshow or duplicate frames to increase the frame rate.
8. **Final render after approval.** Keep captions, sound and grade unchanged.
**Voice:** same voice as chosen for the episode; quicker pace about 1.2x, slightly less dramatic direction tags, and a gentle trim that cuts only true silence (the user's taste overrides the gap and words-per-second gates).
**Checks before anything renders** (from 24 reference videos; `episodes/card-maker-ban/analysis/`):
- Story: first face within 1.5 s; frame by 1 s shows the first sentence's subject or action; character on screen at least half of the first 15 s; no faceless gap over 6 s; each named noun visible within 0.5 s of its word; at least 90 % of sentences clearly shown; "No X" shows X, then removes it on the word.
- Camera: at rest (< 2 px/f) at least 30 % overall and 40 % while a face is on screen; rest at least 0.6 s after each move; travel at most 3 s; head about 0.25 of frame width (p90 <= 0.55); head cut on at most 13 % of face frames; whole body on at least 65 %; object inserts at most 15 %; key nouns land with the camera at rest (the user's rule, not measured in the reference); level by default, tilt only during a move; card pushes peak <= 3 %/f, no spinning top-down.
- Acting and props: held props attached to the hand on every frame; passes and throws have reach, contact, release, catch; lists are a locked shot, one item per word, in a hand, one highlight each; a held figure is dead still (Rick: no breathing, no idle loop), and if it holds over 3 s the camera or something else in frame moves; 4-5 pose changes per 10 s; overlays at least 12 % of frame height with a plate; analogies get their own place and light.
- Density scores judge richness only, never story. Never start a long render from a contact sheet: a full preview is watched first.
**Characters:** the 2D vector puppets (THE PIPELINE, Characters). A new character is a body form, a head, hair or hat, a costume and colours on the same rig, each element taken from Rick's references first. Show labelled option sheets and let the user point; do not guess from short notes.

> from SKILL_BOOK.md, section USER WORKFLOW (2026-11-04): NOTHING GENERIC, AUTONOMOUS BETWEEN GATES

## USER WORKFLOW (2026-11-04): NOTHING GENERIC, AUTONOMOUS BETWEEN GATES
> Older process notes. FULL WORKFLOW above wins wherever this differs.
1. **Autonomous pre-production:** topic (checked against all reference titles + fact-checked with sources)
   → script (scripts_v2 positions below) → cast (view grammar, shared builds, mute-readable costumes)
   → look plan (colour script per set: field colour / accent / light source — committed, sat 0.45-0.55)
   → hero prop (+3 states) → **STORYBOARD**: one rendered still per beat + the narration line + camera
   arrows + the transition into the next beat, on one board.
2. **User decisions** cover story, script, complete preview and final.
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
   labelled on the internal board and fixed before delivery. Before the complete preview
   reaches the user, measure it — sat_mean ≥0.30 / sat_p75 ≥0.45 on day exteriors, key head ≥22 % of frame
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
- Final export at 1080×1920, 30 fps after preview approval.
- A fresh agent that did not do the build verifies the gates where THE PIPELINE names one (the storyboard judge); the tools verify the rest.
- Save after every step (no version control here; finished episodes also go to OneDrive).
- "Just do it" once the script is approved: work on between the user's gates without asking (WORKING RULES).

> from SKILL_BOOK.md, section Readability traps the verifier caught (check every new prop/shot for these)

## Readability traps the verifier caught (check every new prop/shot for these)
- **A swing drawn as one rope that disappears behind the kid reads as a HANGING.** Always two ropes to a wide plank
  with the kid between them, and a frame whose legs clear the arc (A-frame at each end).
- Props or flotsam closer than ~2 m to a lens become huge cut-off blobs at the frame edge. When a camera moves, re-check
  every prop near its new position (the river cameras moved into the floating hats).
- A foreground bush cut by the frame edge reads as a "green ball"; a foreground prop must be recognisable or gone.
- Flags: red + yellow star/diamond reads as Vietnam's. Use a period-correct flag (St George's cross for England 1831).
- Painted signs lit by a side sun go grey-blue and unreadable: give the sign face an unlit material.
- Golden rim light done as an offset outer copy turns every hat into a picture frame: inner rim only, head/torso only.
- Balcony/railing rails at chest height through characters: put the lens ~2.5 m up so rails cross legs, not torsos.
- Flat holds read as freezes in QA (frozen span ≥12 f): every hold needs a creeping push-in.
