# STEP 04: Picture plan (GENERATED 2026-12-20 by tools/slice_rules.py from rules/steps/STEPS.json, USER_RULES.md and SKILL_BOOK.md; do not edit)

**What this step does:** episodes/<name>/PICTURE_PLAN.md in the format of templates/PICTURE_PLAN.md: one row per thing or action the voice names, HOOK and LAST FRAME rows marked.

**Who does it:**
- writer: agent `agents/writer.md`, rules `rules/dept/writer.md`.
- lead (the main session): reads this file; owns film.json and LOOK_BIBLE.md, briefs every helper and checks its work.

**Gate before you start:** `python tools/gate.py start episodes/<name> 04` must print PASS (it re-checks every earlier step).
**Gate when you are done:** `python tools/gate.py check episodes/<name> 04` must print PASS. It checks:
- PICTURE_PLAN.md table with a HOOK row

## THE RULES OF THIS STEP (moved word for word from the two masters; USER_RULES.md wins where they differ, the newest rule wins inside it)
The craft rules of each helper are in its slice `rules/dept/<agent>.md`; hand each helper its slice, never this file.

> from USER_RULES.md, section 2. Every picture (the mechanism)

## 2. Every picture (the mechanism)
- [ ] FRAME 0 IS THE HOOK: a character doing the strange act with the hero object readable. Never an object close-up, at the start or as the loop frame. ("start frame should be something noticeable, a hook")
- [ ] One idea per picture = the words being spoken. Doer + thing + result in the same frame. New phrase = new picture or a clear move.
- [ ] SILENT TEST: the action is acted out, so the story reads with the sound off. ("you understand the work without having the narration tell anything")
- [ ] 2-4 elements, subject big, nothing in front of the subject or the hero object. No empty frames.
- [ ] Literal sense: the picture must make sense for the line and the place. ("why standing sleeping that not make sense")
- [ ] Stay in the story's world: analogy scenes use the same period, place and cast. No modern set in a period story.
- [ ] Exaggerate the idea as a funny prop or scale, not as random effects.

> from USER_RULES.md, section 11d. Solve it before it is built (the user, 2026-11-15: "i want it have the prob

### 11d. Solve it before it is built (the user, 2026-11-15: "i want it have the problem solve in first place not to much fine tune", then "every story is different. it need to match to the story")
Why: of the user's 23 notes on the armor film about 14 were "the thing the voice names is not shown, not close enough or not highlighted", about 5 were "someone is cut off or stands wrong", about 4 were acting or a gag. Almost all were knowable before a frame was built.
- THE PICTURE PLAN, BEFORE ANY BUILD. After the script and voice the writer and the lead write `episodes/<name>/PICTURE_PLAN.md` in the format of `templates/PICTURE_PLAN.md`: one row for every thing or action the voice names, with the word it lands on, what we see, CLOSE / IN SCENE / NOT SHOWN and WHY in this story, the character's feeling on that word, an effect or gag only if this story's world gives one. The user approves it with the rough board (the one gate). Every row is a must for the builder; the line-check sheet is ordered by its rows.
- THE STORY DECIDES, NEVER A TEMPLATE. The plan is a format, not content: it is written fresh from each script and no row is copied from another film. A close-up goes in only where it fits the scene (section 10: secondary, must match the scene). "The voice says it" is not a reason; the reason is what the thing does in the story. Rick's numbers (96 % shown on the word, about 40 % close) check the total at the end and are never a quota per line.
- A LIBRARY OF PIECES IS TECHNIQUE, NOT CONTENT. Proven pieces live in `templates/pieces/` (built 2026-11-15 from the armor film: 17 pieces; 12 as code = hop, laugh, hit, double tap, live stroke, "got it", "told you so", the motion helpers, highlight of a part, fly-and-hit, burst of living things, time pass; 5 as numbers only = push-in, low-angle close-up, fly through an object, fly-land-rest, the "hundreds" count). Read `templates/pieces/INDEX.md`: each entry says WHEN IT FITS and when not, and what must change. `node templates/pieces/prove.mjs` and `prove_fx.mjs` must print PASS after any edit there. Known limits: the amounts of lean, arm and head inside a move are still the armor characters' and need an animator for another body; effect files give numbers per frame, the look is built new in the film's set module; the first film that imports a piece tests ONE move through the kit first (`templates/pieces/STATE.md`). A plan row names the piece AND what changes for this story (object, light, character). A piece used unchanged is generic and fails Hard Rule No. 2.
- AUTOMATIC FRAME CHECKS BEFORE THE USER SEES A VERSION: `node tools/frame_checks/check.mjs <film.json>` (built and proven 2026-11-15; about 40 s per stretch, quarter size, one process). On every camera rest it tests, per character: head with hat cut by the frame edge; the figure cut through by a side edge; set geometry between the camera and the face, or the head inside a mesh; feet floating or sunk. It prints numbers, saves one small crop per FAIL and exits 1 on a FAIL. Every builder runs it before reporting, and the lead before the user sees a version. A version with a FAIL is not sent, unless the picture-plan row says in words that the figure at the edge is meant (a CLOSE on a thing with a face at the edge); such a waiver is named in the report. Proof: it caught three planted faults (head cut 23 %, body cut 49 %, head inside the engine) and found the Chief's face cut in half at the edge of the chalk close-up in the approved armor film (S1 frames 184-205), which nobody had seen. Limits: three.js stage only, not a Blender pass; one character covering another is not reported; a moving character is exempt on that frame; tuned on two stretches of one film.
- A NOTE FROM THE USER IS CHECKED AGAINST THE PLAN. Was the row there? If not, the row is added to the film's plan, and if the kind of thing was missing from the format, `templates/PICTURE_PLAN.md` gets the line, so the next film's plan catches it.
