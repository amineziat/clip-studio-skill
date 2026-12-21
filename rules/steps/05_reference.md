# STEP 05: Rick reference board (GENERATED 2026-12-21 by tools/slice_rules.py from rules/steps/STEPS.json, USER_RULES.md and SKILL_BOOK.md; do not edit)

**What this step does:** 2-4 Rick frames per beat from references/sheets/ and references/frames/, one line each on what to take; a per-department index.

**Who does it:**
- rick-researcher: agent `agents/rick-researcher.md`, rules `rules/dept/rick-researcher.md`.

**Gate before you start:** `python tools/gate.py start episodes/<name> 05` must print PASS (it re-checks every earlier step).
**Gate when you are done:** `python tools/gate.py check episodes/<name> 05` must print PASS. It checks:
- file `refs/REFERENCE_BOARD.md`
- file `crew/rick-researcher_check.md`

## THE RULES OF THIS STEP (moved word for word from the two masters; USER_RULES.md wins where they differ, the newest rule wins inside it)
The craft rules of each helper are in its slice `rules/dept/<agent>.md`; hand each helper its slice, never this file.

> from USER_RULES.md, section 6b. RICK REFERENCE LESSONS (2026-11-11, thread "Learn from Rick's Clips referenc

## 6b. RICK REFERENCE LESSONS (2026-11-11, thread "Learn from Rick's Clips reference videos"; all 25 of his videos measured against our roller coaster, magic bell, Wrong Helmet and baboon films; sheets in project files research/rick-ref-2026-11-11; the user can strike any line)
Measured medians, his 24 films vs our 4: hard cuts 0.6 vs 2.5 per 10 s; soft shot changes 3.2 vs 2.1 per 10 s; saturation 0.46 vs 0.61; brightness 0.46 vs 0.35; colours per frame 33 vs 27; darkest 1 % tone 0.12 vs 0.05; picture travel 2.3 vs 1.0 (px per 0.1 s at 270 px wide). Tool: research/rick-ref-2026-11-11/tools (tr.py, measure.py, summ.py).
- [ ] SHOT CHANGES ARE QUICK BLENDS, NOT HARD CUTS: change shot with a 6-14 frame (0.2-0.45 s) cross blend, about 3 per 10 s; at most 1 hard cut per 10 s, kept for a hit, a slap or a whip. The object/zoom transition (section 6) still leads at place changes; the quick blend replaces the plain hard cut between shots. A long slow fade is still wrong.
- [ ] LIGHT FOLLOWS THE STORY CLOCK: when story time passes, the light changes (cart film: day, pink dusk, rain night with lanterns, sunrise, bright day = 5 lights in 67 s). Plan the lights in the shot table; one light for a whole film only if the story really is one moment.
- [ ] COLOUR SOFTER AND BRIGHTER: frame saturation about 0.40-0.50 (ours ran 0.55-0.76), mean brightness about 0.42-0.50 (ours 0.25-0.44), many colours per frame; haze lifts the darkest tones to about 0.08-0.15. This replaces the old "darkest tone 0.01-0.05" number. Night is blue and readable, never black.
- [ ] CAMERA TRAVELS MORE: his picture moves about twice as far per second as ours. Lens down in the grass with big blades in front, push in on the hero object, follow a moving thing (spark down a rope, rockets into the sky).
- [ ] THE HERO OBJECT IS BUILT ON SCREEN: each step of making it is its own picture on its own line (board, holes, on the cart, tubes, strings, rope, fuse, launch), with macro shots and one shot with the camera inside it.
- [ ] EFFECTS CHANGE THE WORLD AND ACT OUT THE WORDS: a slap draws red impact lines and cracks the ground ("the whole fort hears it"), rain falls in sheets, 82 rockets = 82 smoke trails filling the sky, a big fireball for the hit. Small overlays (confetti, tears) alone are not enough for the big beat.
- [ ] CROWDS AND TEAMS: big groups are hundreds of figures; each side has its own colours and an animal banner (blue tiger vs yellow boar), so the viewer knows who is who with no words.
- [ ] ENDING: the last beat is the hero's punchline face (smug, arms crossed) in front of the result.
- [ ] FOUR PASSES ON TOP OF THE PLAIN BUILD (the user's source, checked on the cart film): 1 camera (close, one face can fill the screen; camera-director), 2 environment (real textured sets; Stage 1/2 + real models), 3 POST ON THE WORLD ONLY: render the cast as its own layer, put fog, haze, depth of field, bloom and grade on the world, then lay the cast on top (light grade on the cast only), so characters are never blurred or fogged; 4 SHADING: a pale light streak along the lit edge of face and clothes (inner rim, head and body, not a frame around hats), the existing soft shadow on the far side, and a SHADOW PASS: a hidden copy of each card turned to face the sun casts the shadow, so the shadow is a full figure, never a thin sliver when the sun is to the side.

> from SKILL_BOOK.md, section Follow the reference camera move, not only its stills (the user, 2026-11-11: "di

### Follow the reference camera move, not only its stills (the user, 2026-11-11: "didt you follow the camera movement?")
Matching frames at fixed seconds is not a camera match (roller coaster: his camera moving 87 % of the time, ours 59 %, 30 of 64 seconds a different move, he cuts once and ours jumped about ten times). Track his move per second (push, pull, pan, tilt, speed) and build ours to the same move, start, end and speed; cut only where he cuts; use his transition kind. Always make the side-by-side video (his left, ours right) and watch it before sharing the complete preview. Full text: USER_RULES.md section 6.

> from SKILL_BOOK.md, section Rick reference lessons (2026-11-11; same text as USER_RULES.md section 6b, USER_

### Rick reference lessons (2026-11-11; same text as USER_RULES.md section 6b, USER_RULES wins)
Measured medians, his 24 films vs our 4: hard cuts 0.6 vs 2.5 per 10 s; soft shot changes 3.2 vs 2.1 per 10 s; saturation 0.46 vs 0.61; brightness 0.46 vs 0.35; colours per frame 33 vs 27; darkest 1 % tone 0.12 vs 0.05; picture travel 2.3 vs 1.0 (px per 0.1 s at 270 px wide). Tool: research/rick-ref-2026-11-11/tools (tr.py, measure.py, summ.py).
- SHOT CHANGES ARE QUICK BLENDS, NOT HARD CUTS: change shot with a 6-14 frame (0.2-0.45 s) cross blend, about 3 per 10 s; at most 1 hard cut per 10 s, kept for a hit, a slap or a whip. The object/zoom transition (section 6) still leads at place changes; the quick blend replaces the plain hard cut between shots. A long slow fade is still wrong.
- LIGHT FOLLOWS THE STORY CLOCK: when story time passes, the light changes (cart film: day, pink dusk, rain night with lanterns, sunrise, bright day = 5 lights in 67 s). Plan the lights in the shot table; one light for a whole film only if the story really is one moment.
- COLOUR SOFTER AND BRIGHTER: frame saturation about 0.40-0.50 (ours ran 0.55-0.76), mean brightness about 0.42-0.50 (ours 0.25-0.44), many colours per frame; haze lifts the darkest tones to about 0.08-0.15. This replaces the old "darkest tone 0.01-0.05" number. Night is blue and readable, never black.
- CAMERA TRAVELS MORE: his picture moves about twice as far per second as ours. Lens down in the grass with big blades in front, push in on the hero object, follow a moving thing (spark down a rope, rockets into the sky).
- THE HERO OBJECT IS BUILT ON SCREEN: each step of making it is its own picture on its own line (board, holes, on the cart, tubes, strings, rope, fuse, launch), with macro shots and one shot with the camera inside it.
- EFFECTS CHANGE THE WORLD AND ACT OUT THE WORDS: a slap draws red impact lines and cracks the ground ("the whole fort hears it"), rain falls in sheets, 82 rockets = 82 smoke trails filling the sky, a big fireball for the hit. Small overlays (confetti, tears) alone are not enough for the big beat.
- CROWDS AND TEAMS: big groups are hundreds of figures; each side has its own colours and an animal banner (blue tiger vs yellow boar), so the viewer knows who is who with no words.
- ENDING: the last beat is the hero's punchline face (smug, arms crossed) in front of the result.
- FOUR PASSES ON TOP OF THE PLAIN BUILD (the user's source, checked on the cart film): 1 camera (close, one face can fill the screen; camera-director), 2 environment (real textured sets; Stage 1/2 + real models), 3 POST ON THE WORLD ONLY: render the cast as its own layer, put fog, haze, depth of field, bloom and grade on the world, then lay the cast on top (light grade on the cast only), so characters are never blurred or fogged; 4 SHADING: a pale light streak along the lit edge of face and clothes (inner rim, head and body, not a frame around hats), the existing soft shadow on the far side, and a SHADOW PASS: a hidden copy of each card turned to face the sun casts the shadow, so the shadow is a full figure, never a thin sliver when the sun is to the side.

How, in our stack: blends = ffmpeg xfade (fade, 8-12 frames) between shot clips in the final edit, or an opacity blend in the three.js kit at shot boundaries; lights per beat = film.json moods carried to Blender (open item 1 in HANDOFF 0a); post on the world only = render the cards in their own view layer (holdout in the world layer), run the world post, composite the cast layer on top; shadow pass = per card a duplicate with holdout/shadow-only material and a Track To constraint on the sun, the visible card set to cast no shadow.

> from SKILL_BOOK.md, section Study law (the user): for every reference finding ask HOW he did it, WHY he did 

## Study law (the user): for every reference finding ask HOW he did it, WHY he did it (the story function), and

> from SKILL_BOOK.md, section HOW we do it in our stack — then leave a CREATIVITY GAP: each adoption carries o

## HOW we do it in our stack — then leave a CREATIVITY GAP: each adoption carries one improvement or

> from SKILL_BOOK.md, section invention of our own. Parity is the floor; every episode must contain something 

## invention of our own. Parity is the floor; every episode must contain something the reference has no

> from SKILL_BOOK.md, section equivalent of.

## equivalent of.
