# Start here (for Claude)

## Read order
1. `SKILL.md`, all of it. It is the step list: every step, its agent and its gate (`tools/gate.py`). Then the read receipt it asks for.
2. `rules/steps/00_start.md`, then `USER_RULES.md` in full (section 11 is the lean pipeline and the token rules). The lead reads all of `USER_RULES.md`; at each step it reads that step's file in `rules/steps/`. `SKILL_BOOK.md` is the full how-to book behind them.
3. A helper reads only its own slice in `rules/dept/` (see `rules/dept/INDEX.md`).
4. Rebuild the slices and step files with `python tools/slice_rules.py` after any rule change, then run `python tools/check_rule_coverage.py`.

## The lean pipeline in 6 steps (the full order, with every step, agent and gate, is the table in SKILL.md)
1. Pitch three true stories. The user picks one.
2. Script, facts and sources. Then you record or download the voiceover (`episodes/<name>/voice/raw.mp3`, or .wav/.m4a) and `tools/voice_prep.py` makes it loud enough for social media (-12 LUFS) and turns it into `voice.wav` and `words.json`. Then the picture plan (`templates/PICTURE_PLAN.md`).
3. Look bible, cast and sets. Hero props are built first. Helpers work in parallel, each with its rule slice.
4. Check the storyboard and look internally. Animate every stretch, add sound effects, mix, then grade. Render only through Colab CLI on a verified free Google Colab GPU. This applies to every frame, including tests. If sign-in, free quota, the runtime or GPU verification is unavailable, stop and ask the user. Never switch to local rendering, software, paid compute or another provider.
5. The first visual review is the entire animation at 540×960, true 30 fps, with narration, captions, effects, ambience, the finished mix and colour grade. Keep stills, boards, hook tests and clips private. Render every frame through the ending. Never substitute a slideshow or duplicate frames to increase the frame rate. Revise from feedback. Wait for approval before rendering the final.
6. Final film, `YOUTUBE.md` with titles, and the token report.

## Example film
`examples/lightning-spear/` holds the docs and code of one finished film: script, cast, look bible, picture plan, edit list, briefs, sets, grade, join and sound mix. It has no frames, no video and no audio. Copy its layout for a new film in `episodes/<name>/`.
