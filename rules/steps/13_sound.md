# STEP 13: Sound (GENERATED 2026-12-19 by tools/slice_rules.py from rules/steps/STEPS.json, USER_RULES.md and SKILL_BOOK.md; do not edit)

**What this step does:** python tools/sfx_pick.py plan out/plan/sound_events.json --words voice/words.json --voice voice/voice.wav --out sound/sfx_plan.json, then render with --mix sound/mix.wav: -12 LUFS, true peak under -1 dBTP.

**Who does it:**
- sound-designer: agent `agents/sound-designer.md`, rules `rules/dept/sound-designer.md`.

**Gate before you start:** `python tools/gate.py start episodes/<name> 13` must print PASS (it re-checks every earlier step).
**Gate when you are done:** `python tools/gate.py check episodes/<name> 13` must print PASS. It checks:
- file `sound/sfx_plan.json`
- `sound/mix.wav` at -12.0 LUFS +-1.0, true peak under -1.0 dBTP
- file `crew/sound-designer_check.md`

## THE RULES OF THIS STEP (moved word for word from the two masters; USER_RULES.md wins where they differ, the newest rule wins inside it)
The craft rules of each helper are in its slice `rules/dept/<agent>.md`; hand each helper its slice, never this file.

> from SKILL_BOOK.md, section Full body form and real sound effects (the user, 2026-11-12; same text as USER_R

### Full body form and real sound effects (the user, 2026-11-12; same text as USER_RULES.md sections 5 and 6)
- FULL BODY FORM, NEVER SQUASH: THE CAMERA COMES DOWN TO THE CHARACTER (the user, 2026-11-12 10:44Z: "always show charcter the full form. neverr sqash. The full bodyform. need follow camera angle"; 11:05Z, rejecting the card-tilt method: "We study so many ricks clips. Please take the rules from there. Camera never stands at that angle need to pan down to the form of character"; measured on Rick's cart army, pink prison, grave bell, knight, drivers). Whenever a character is in frame, the camera stands at the character's height: between chest and eye level for talk and acts, or low near the ground looking up for power. Down-angle from camera to the character's chest at most 10 degrees. Characters always stand upright (card turns only around the vertical axis, Blender LOCKED_TRACK lock Z); never tip the card toward the lens. High or top-down views are only for objects and places with no character in frame. If a shot starts high on the set, the camera cranes/pans DOWN to the character's height before or as the character enters. Check: compute the down-angle to every character per shot before rendering. (Magic bell: anim_hook AN "crane" {cam, aim, end}. The TRACK_TO card tilt is withdrawn.)
- SOUND EFFECTS COME FROM THE FREE SFX LIBRARY, PICKED AUTOMATICALLY (the user, 2026-11-12; user 2026-12-16: "it should be automatic or agent pick the right sfx not manual"): real recordings only, never synthetic stand-ins. Write what is heard and when; `tools/sfx_pick.py plan` picks the sample from the small cache in /mnt/project-files/sfx_library and fetches only what is missing (CC0 / public domain: free on monetized YouTube, no credit).
