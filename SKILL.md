---
name: ricks-clips-v1-1
description: "Ricks Clips Animation Skill V1.1: makes Ricks Clips style 3D cartoon true-story Shorts with the lean pipeline and the kit3d look."
---

# The skill in steps: read ALL of this page before you do anything

This page is the whole plan. Every film goes through the steps below, in this order, each step done by the agent named, and no step starts until its gate passes. Never skip a step, never merge two steps, never do a helper's step yourself in place of its agent.

Where the rules are:
- `USER_RULES.md`: the user's rules. It wins over everything.
- `SKILL_BOOK.md`: the how-to book (tools, numbers, the craft of every department). Until 2026-12-18 this text was SKILL.md.
- `rules/steps/NN_<step>.md`: the rules of one step, cut word for word from the two books. The lead reads the file of the step it is on.
- `rules/dept/<agent>.md`: the rules of one helper, cut from the two books. Each helper reads only its own file.
- `rules/steps/MAP.md`: where every section of the two books went. `rules/steps/STEPS.json`: this step list as data, read by the gates.

## Before any work: the read receipt
1. Read this page to the end, then `rules/steps/00_start.md`, then `USER_RULES.md` in full (the lead reads the whole book once per session; USER_RULES 11b, T1).
2. Make the film folder `episodes/<name>/` (a working name until the story is picked, then rename that one folder; USER_RULES 11a, ONE FOLDER PER FILM).
3. Copy `templates/READ_RECEIPT_template.md` to `episodes/<name>/READ_RECEIPT.md` and fill it in: every step with its agents, and every USER_RULES section heading.
4. Run `python tools/gate.py receipt episodes/<name>` until it prints PASS.
5. Show the receipt to the user in the chat before step 01.

A new session on a film already under way (USER_RULES 11b, T7) does the same: read this page and `00_start.md`, write the receipt again with today's date, run `python tools/gate.py status episodes/<name>`, and carry on at the first step that does not pass.

## How every step runs
1. `python tools/gate.py start episodes/<name> NN` re-checks every earlier step. FAIL means stop: finish the step it names. Never edit or fake a gate's inputs to get past it.
2. Read `rules/steps/NN_<step>.md`.
3. Start the agent(s) the step names. Brief each with `agents/<agent>.md`, its slice `rules/dept/<agent>.md`, the episode files it needs and the gate it must pass. A stretch builder gets `agents/STRETCH_BUILDER_BRIEF.txt` filled in.
4. `python tools/gate.py check episodes/<name> NN` must print PASS before the next step.
5. Every OK the user gives goes into `episodes/<name>/APPROVALS.md` as `- <key>: <the user's own words> (date)`. Every check the lead does by looking goes into `episodes/<name>/CHECKS.md` as `- <key>: PASS <what you saw>`. Write only what the user really said and what you really looked at.

## The steps
The order is USER_RULES 11a (the lean pipeline), which wins over the older stage table in SKILL_BOOK.md "THE PIPELINE". The steps keep every quality step 11a did not remove: the reference board, the look test and still approval, one judge pass per version after the gate, the sound-off test, the three-point shot check and the 16-frame check.

| # | Step | Who | Done when (`gate.py check`) |
|---|---|---|---|
| 00 | Read the skill and write the read receipt | lead | READ_RECEIPT.md passes, shown to the user |
| 01 | Story and facts | lead, writer | FACTS.md, sources.md, FRESHNESS.md (social media check); APPROVALS `story` |
| 02 | Script and beat list | writer | SCRIPT.md (block 1 clean, block 2 ElevenLabs tags), voice/elevenlabs_script.txt passing `tools/script_tags.py`, crew/writer_check.md; APPROVALS `script` |
| 03 | Voice | lead | voice/voice.wav, words.json, voice_gates.json from `tools/voice_prep.py` |
| 04 | Picture plan | writer, lead | PICTURE_PLAN.md table with a HOOK row |
| 05 | Rick reference board | rick-researcher | refs/REFERENCE_BOARD.md, crew/rick-researcher_check.md |
| 06 | Look bible and cast | lead, character-artist | LOOK_BIBLE.md, CAST_PERSONALITY.md, crew/character-artist_check.md |
| 07 | Film plan and camera (film.json) | camera-director, character-artist, animator | film.json; `tools/film_plan.py check` 0 FAIL |
| 08 | Hero props first, then the sets | props-hero, set-builder, background-painter, lighting-director | sets/; a crew check from each of the four |
| 09 | THE ONE GATE: the whole film rough plus the hook moving | lead, stretch-builder | STATE.md per stretch; frame checks 0 FAIL; APPROVALS `board` |
| 10 | Look test and still approval | lead, lighting-director, animator, vfx-artist | APPROVALS `look` |
| 11 | Build out and polish every stretch | stretch-builder, animator, vfx-artist, lighting-director, character-artist, editor-compositor | frame checks 0 FAIL; `check_film.py` on the preview 0 FAIL; crew checks |
| 12 | Judge and checks before the user sees the version | storyboard-judge, studio-director, lead | judge check; PROOF_preview.md VERDICT: PASS; CHECKS `sound_off`, `three_point`; APPROVALS `preview` |
| 13 | Sound | sound-designer | sound/sfx_plan.json; sound/mix.wav at -12 LUFS, true peak under -1 dBTP |
| 14 | The grade, the last picture step | lighting-director, editor-compositor | grade/GRADE.md |
| 15 | Final render, join, captions and final checks | editor-compositor, studio-director, lead | final.mp4 (full size, only after APPROVALS `preview`); `check_film.py` on it 0 FAIL; CHECKS `sixteen_frame`; PROOF_final.md VERDICT: PASS; APPROVALS `final` |
| 16 | Delivery and clean-up | lead | YOUTUBE.md, HANDOFF.md with the token report; CHECKS `cleanup` |
| B | Blender layer, only when the user asks for it by name | 3d-designer, look-finisher | runs after step 12 and before step 13, only with APPROVALS `blender` |

Notes on the order:
- Every board, animatic and preview the user sees is rendered at half size, 540x960; the full-size 1080x1920 render is made only in step 15, after the user approved the half-size version with no problems left (USER_RULES 9, PREVIEWS AT HALF SIZE).
- Step 12 loops: the user's notes on a version come in one batch, one fix round goes back through step 11, then step 12 again (USER_RULES 11a.4, stall rule). Aim for two rounds.
- Previews go to the user as soon as there is something to see (USER_RULES 7, storyboard as early as possible); the gates decide what may start, not when the user may look.
- "lead" is the main session. A stretch builder is a general helper briefed with `agents/STRETCH_BUILDER_BRIEF.txt` and `rules/dept/stretch-builder.md`.
- The agents are installed to `~/.claude/agents/` by `python install.py` (or `python tools/refresh_installed_skill.py`). If one is missing, run that first.

## After a change to the skill
- A new rule from the user goes into `USER_RULES.md` first (USER_RULES opening lines), then `python tools/slice_rules.py` and `python tools/check_rule_coverage.py` (must print PASS).
- A change to the step list goes into `rules/steps/STEPS.json` and this page together; `python tools/gate.py selftest` must print PASS.
- Then `python tools/refresh_installed_skill.py` (or `python install.py`) so the installed copy matches.
