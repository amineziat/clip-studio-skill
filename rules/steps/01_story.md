# STEP 01: Story and facts (GENERATED 2026-12-20 by tools/slice_rules.py from rules/steps/STEPS.json, USER_RULES.md and SKILL_BOOK.md; do not edit)

**What this step does:** One true story, or three pitches when the user asks for a choice; facts checked with sources.

**Who does it:**
- lead (the main session): reads this file; owns film.json and LOOK_BIBLE.md, briefs every helper and checks its work.
- writer: agent `agents/writer.md`, rules `rules/dept/writer.md`.

**Gate before you start:** `python tools/gate.py start episodes/<name> 01` must print PASS (it re-checks every earlier step).
**Gate when you are done:** `python tools/gate.py check episodes/<name> 01` must print PASS. It checks:
- file `FACTS.md`
- file `sources.md`
- APPROVALS.md line `- story:` (the user picked or approved the story, in the user's own words)

## THE RULES OF THIS STEP (moved word for word from the two masters; USER_RULES.md wins where they differ, the newest rule wins inside it)
The craft rules of each helper are in its slice `rules/dept/<agent>.md`; hand each helper its slice, never this file.

> from SKILL_BOOK.md, section STORY, VOICE, TIMING AND CAMERA UPGRADES (the user, 2026-11-09: "i think all ok.

## STORY, VOICE, TIMING AND CAMERA UPGRADES (the user, 2026-11-09: "i think all ok. but color stick to ricks style")
Taken from another creator's Shorts prompt (compared in the doc https://claude.ai/artifact/1nSTU1i1jGPihvrREGC8ka). They apply to every episode. **Colour is NOT taken from it:** palette, grade, black point and accent stay exactly as in MAIN LOOK (Rick's newest 3D style). No world ink, no lifted blacks, no grain, no 2-word captions.
1. **Pitch first.** Pitch 3 stories, each with its first line, the mocker, the twist and a title that hides the ending. Then show the script with its word count and seconds per line, plus a beat list with seconds, before any voice or build.
2. **Mocker formula** (Rick uses a quoted mocker line in 9 of his 24 scripts). Line 1 is the strange act with the reason hidden (9-14 words). Then the setup in present tense with one exact number. The mocker's quoted joke goes to the hero's face (4-12 words, a big close-up). The hero stays calm and cryptic, and never explains. Escalation in threes: each step weirder, the mocker getting cockier, one comic aside. "You see," once at 60-85 %, told through an everyday thing the viewer has done (3-5 short lines). The payoff is shown, not explained, and lands on the mocker. The biggest reveal is the last line, with no moral and no trivia after it, and it loops to the first frame. 16-20 lines in all.
3. **Writing rules.** Told the way a 10-year-old tells a friend: plain spoken words, flowing sentences joined with "and" and "so". "A captain", "the boss", never titles or dates. 0-1 names the viewer has to remember (this is separate from the 4-character limit). No context lines, no jargon, one funny comparison. Join related sentences with commas, because every full stop makes the voice reset with a gap. Check the script line by line against 3 of Rick's scripts in `references/scripts/` (words per line, where the mocker speaks, where "You see," lands).
4. **Voice gates on every take**, before anything is built on it. Words a second while talking 3.5-4.5. Gaps between sentences: median 0.12-0.25 s, longest 0.35 s, none over 0.5 s, and pauses under 13 % of runtime. Dead air: 1-4 s a minute of breaths is natural, 9+ s a minute sounds robotic. Whispered word: a word with pitch found in under 20 % of its frames. The user re-records only the failing line; drop it into the pause before the next sentence, never mid-line. Never time-stretch, and keep the breaths. Pitch range is measured and reported, but the user's "one steady tone" rule stays.
5. **Word anchors.** Word times come from faster-whisper on the finished track (no script as a prompt), aligned to the clean script, then saved as words.json. A helper `T('word', n)` returns the start of the nth time that word is said. Every beat, camera hold, expression swap, pose, effect and sound event is placed at a `T()` plus an offset, never at a typed time. The build writes a sound-event list `{t, name}` for the mix from the same anchors. A new voice then means: re-run whisper, re-render, re-mix, nothing else.
6. **Camera grammar** (adds to CINEMATOGRAPHY.md). Each beat holds with a slow eased push (never parked), then travels to the next beat with smootherstep easing on a slight arc. **Motion blur only on travels and fast passes, never on holds**, because blur on holds ghosts the captions. Lens low, at knee to chest height, wide and close. Leading lines (roads, rails, decks) aim at the subject. The mocker gets a big close-up leaning in. The proof gets a macro insert held 3-5 s while the change happens in frame. The payoff is a wide, centred event coming at the lens. Safety: no Bezier key overshoot (use eased travels or centripetal Catmull-Rom), and no camera key inside geometry. A move that must pass through a wall or pole becomes a hidden cut.
7. **Change controls.** Every transformation in the story (paint spreading, water rising, a pile growing) gets one 0-to-1 custom property that builds it in visible steps, keyed to a `T()` anchor. Use a clipping or mask sweep for paint and water.
8. **Acting on cards.** Each pose lands with no overshoot and no wobble (Rick measured). Once it lands the card is dead still: no breathing bob, no idle loop (Rick: 0.01-0.8 px over 32 f). Blinks every 0.5-2.3 s, 4 frames (half, shut, shut, half), one covering every expression swap, never while that character is talking and never in a punchline hold. (Corrected 2026-11-09 after the Creatorize Ricksclips video; the earlier overshoot, breathing and 2-4 s blink rule went against Rick's measurements.) The card texture resolution is picked by the card's size on screen, so close-ups stay sharp. A rim tint per place comes from that place's MAIN LOOK light.
9. **Frame QA.** A contact sheet of the first and last frame of every hold. Check for cut-off faces, characters inside geometry, empty corners, captions over faces, and a camera inside a wall. Then a glitch scan of the silent render: whole-frame jumps that are not planned cuts, one-frame A-B-A flickers, and single blocks that change while their neighbours stay calm (pop-ins). A first cut usually has 10-20 flags, and each gets fixed at its cause.
10. **Captions timing.** The one-word caption pops from 108 % to 100 % in 0.09 s and shows 0.1 s before its word. No full stops on screen.
11. **Title and cover.** The title is "The [thing] That [strange act]" or "Why [something odd]", hiding the ending, with no emoji. The cover is a clean frame of the payoff with no text.

> from SKILL_BOOK.md, section How to start a new episode

### How to start a new episode
1. Make `episodes/<name>/`. Use `episodes/_test_three_scenes/` as the working example: `build.py` and `hero_scene.py` (scene), `hero_boat.py` (hero object), `r.py` (render, grade, gates, log), `render_log.md`.
2. Set the light per location: `night`, `morning`, `day` (midday), `golden` or `interior`.
3. List the locations. Default: the Blender look pass comes after the lock (THE PIPELINE stage 9). Only in the "full Blender world" option: do Stage A first (the full Python build finished in the toon look, polished until the gates pass), then Stage B (main look on the same scene). Character cards come from the lock (`out/lock/cards/`).
4. Blender: `blender -b --factory-startup --python build.py`. Grade: `python templates/blender_look/grade.py out/x_raw.png out/x.png --preset day --fit-vig`.
5. Run `python tools/check_episode.py episodes/<name> --preset day`. Fix, then show the storyboard.

> from SKILL_BOOK.md, section USER EPISODE RULES (2026-11-04, binding; they override older defaults below)

## USER EPISODE RULES (2026-11-04, binding; they override older defaults below)
1. Topics: true stories AND tales / lore / fiction / moral stories — creative. Tales name their tradition,
   never sold as documented fact; the moral lands as the button.
2. The hook is ACTION: someone DOING something unexpected/weird in the very first line — never a location
   or date first; the opening scene IS the hook. Prefer a LOOP ENDING (last beat echoes the opening image).
3. Voice: the user's own voiceover (recorded or downloaded), ALWAYS raise it to -12 LUFS and trim silence (tools/voice_prep.py does both).
4. Characters: unique, MEMORABLE, era/culture-matched, mute-test costumes, one wearable prop each.
5. Density: story-matched assets everywhere, NEVER empty space, **> 10 distinct compositions per episode**,
   cinematic detail.
6. Hero prop only when it earns it (story-central, or material/effect value: metal, shine, glass, fog);
   supporting props ALWAYS for 3D depth. Textures and effects outrank prop count.
