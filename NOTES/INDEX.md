# INDEX: every file in the RicksClips Skill V1.1 bundle, and where it is described

> **Changed 2026-12-16:** Fish Audio and music were removed from the skill at Amine's request (own voiceover, no music, SFX carry the film). Line numbers and lines below about Fish, voice tags, music, ducking or the deleted files describe the bundle as shipped. What changed: `CHANGES_2026-12-16.md`.

Bundle: `/mnt/project-files/skills/ricksclips/extracted/`, three parts, each with its own `RicksClips_Skill_V1.1/` root:
`1_skill` (the skill), `2_character_views` (views_golden/), `3_character_sheets` (faces_png/, sheets_png/). Merged, they form one skill folder. Paths below are relative to that root.

Status words: READ = read line by line by a reader; DIFFED = compared with its current version, only differences recorded; DATA = large data file, structure and totals summarised; IMAGE = see 13 (which images were opened is listed there); SKIPPED = not read, reason given.

Known partial reads: about a third of `tools/frame_checks/tests/head_top/sets/hangar.js` (static dressing meshes, long lines cut, see 12); long number tails in `examples/lightning-spear/sets/*.js` were not read digit by digit (see 06); about 20 % of images inventoried without being opened (see 13).

## Notes files
| file | covers |
|---|---|
| 00_OVERVIEW.md | start here: what the skill makes, pipeline, dependencies, what is missing, safety summary |
| 00_safety_and_setup.md | bundle layout, README/START_HERE/INSTALL/FILE_GUIDE/CHANGELOG/LICENSE, install.py, code safety grep |
| 01_core_rules.md | SKILL.md, CB_RULES.md (+ stale rules/ copy), WORKFLOW, CINEMATOGRAPHY, DENSITY_RULES, rules/CB_* |
| 02_dept_rules.md | rules/dept/ slices |
| 03_agents.md | agents/ (16 agent definitions + builder brief) |
| 04_library_and_references.md | library/ pitfalls and solutions; references/ SCORECARD, STYLE_BIBLE, measure gates, look_locked |
| 05_reference_reports.md | references/reports/ (measurements of the reference creator's videos, audits) |
| 06_example_lightning_spear.md | examples/lightning-spear/ (one finished film's docs and code) |
| 07_threejs_film_kit.md | templates/threejs_film (render kit), film_example (film.json schema), small templates, scripts |
| 08_blender_and_bridge.md | templates/blender_look, blender_cine, bridge (legacy Remotion) |
| 09a_characters_core.md | templates/vector2d_characters core renderer, faces, hair, gear, views_golden text files |
| 09b_characters_outfits_sheets.md | outfits (509), memes, the 15 cast sheets (150 characters) |
| 10_motion_pieces_audio.md | templates/motion_styles, templates/pieces, templates/audio (deleted 2026-12-16) |
| 11_tools.md | tools/ (film_plan, checks, TTS, measures, frame_checks code) |
| 12_fixture_episode_head_top.md | tools/frame_checks/tests/head_top (a real episode stretch kept as a test) |
| 13_images_and_character_assets.md | all 285 images and the one mp4 |
| _READER_RULES.md | the reading rules every reader followed |

## Every file
| part | path | bytes | status | described in |
|---|---|---|---|---|
| 1_skill | `CB_RULES.md` | 151,741 | READ | 01_core_rules.md |
| 1_skill | `CHANGELOG.md` | 942 | READ | 00_safety_and_setup.md |
| 1_skill | `CINEMATOGRAPHY.md` | 15,850 | READ | 01_core_rules.md |
| 1_skill | `DENSITY_RULES.md` | 5,565 | READ | 01_core_rules.md |
| 1_skill | `FILE_GUIDE.md` | 4,154 | READ | 00_safety_and_setup.md |
| 1_skill | `INSTALL.md` | 1,556 | READ | 00_safety_and_setup.md |
| 1_skill | `LICENSE.txt` | 192 | READ | 00_safety_and_setup.md |
| 1_skill | `README.md` | 2,135 | READ | 00_safety_and_setup.md |
| 1_skill | `RELEASE_TREE.txt` | 298 | READ | 00_safety_and_setup.md |
| 1_skill | `SKILL.md` | 172,689 | READ | 01_core_rules.md |
| 1_skill | `START_HERE.md` | 1,348 | READ | 00_safety_and_setup.md |
| 1_skill | `WORKFLOW.md` | 13,075 | READ | 01_core_rules.md |
| 1_skill | `install.py` | 3,210 | READ | 00_safety_and_setup.md |
| 1_skill | `agents/3d-designer.md` | 8,381 | READ | 03_agents.md |
| 1_skill | `agents/STRETCH_BUILDER_BRIEF.txt` | 1,582 | READ | 03_agents.md |
| 1_skill | `agents/animator.md` | 10,863 | READ | 03_agents.md |
| 1_skill | `agents/background-painter.md` | 6,035 | READ | 03_agents.md |
| 1_skill | `agents/camera-director.md` | 21,068 | READ | 03_agents.md |
| 1_skill | `agents/character-artist.md` | 12,674 | READ | 03_agents.md |
| 1_skill | `agents/editor-compositor.md` | 6,593 | READ | 03_agents.md |
| 1_skill | `agents/lighting-director.md` | 9,878 | READ | 03_agents.md |
| 1_skill | `agents/look-finisher.md` | 10,124 | READ | 03_agents.md |
| 1_skill | `agents/props-hero.md` | 6,999 | READ | 03_agents.md |
| 1_skill | `agents/rick-researcher.md` | 5,647 | READ | 03_agents.md |
| 1_skill | `agents/set-builder.md` | 7,824 | READ | 03_agents.md |
| 1_skill | `agents/sound-designer.md` | 5,578 | READ | 03_agents.md |
| 1_skill | `agents/storyboard-judge.md` | 10,385 | READ | 03_agents.md |
| 1_skill | `agents/studio-director.md` | 6,053 | READ | 03_agents.md |
| 1_skill | `agents/vfx-artist.md` | 8,791 | READ | 03_agents.md |
| 1_skill | `agents/writer.md` | 7,999 | READ | 03_agents.md |
| 1_skill | `examples/lightning-spear/BOARD_BRIEF.md` | 4,922 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/BUILD_BRIEF.md` | 5,328 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/CAST_PERSONALITY.md` | 9,245 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/EDIT_LIST.json` | 2,431 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/FACTS.md` | 16,223 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/FINAL_PASS_BRIEF.md` | 4,572 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/LOOK_BIBLE.md` | 6,763 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/PICTURE_PLAN.md` | 17,456 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/SCRIPT.md` | 34,170 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/UPGRADE_BRIEF.md` | 4,091 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/YOUTUBE.md` | 3,187 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sources.md` | 5,199 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/cast/CAST_KEYS.json` | 3,184 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/cast/sheets/spear.mjs` | 22,435 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/grade/GRADE.md` | 3,949 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/grade/compare.py` | 690 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/grade/grade.py` | 8,909 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/grade/lights.json` | 2,377 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/grade/measure.py` | 4,995 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/grade/measure_after.json` | 73,727 | DATA: structure and totals summarised, repeated records skimmed | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/grade/measure_before.json` | 73,500 | DATA: structure and totals summarised, repeated records skimmed | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/grade/mkparams.py` | 2,551 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/grade/params.json` | 4,587 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/grade/tune.py` | 3,128 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/join/join.py` | 8,765 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sets/church.js` | 82,903 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sets/hero_props.js` | 63,244 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sets/marble.js` | 55,635 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sets/marble_dress.js` | 39,058 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sets/night.js` | 86,826 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sets/square.js` | 79,977 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sets/tower_props.js` | 1,404 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sets/tower_top.js` | 87,838 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sets/vineyard.js` | 21,441 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sets/yard.js` | 86,115 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sound/CUE_SHEET.md` (regenerated 2026-12-16) | 25,287 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sound/sound_events.json` (NEW 2026-12-16) | 21,378 | WRITTEN | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sound/clipdefs.py` (DELETED 2026-12-16) | 11,146 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/sound/mix.py` (DELETED 2026-12-16) | 35,852 | READ | 06_example_lightning_spear.md |
| 1_skill | `examples/lightning-spear/voice/voice_text_v2.txt` | 2,239 | READ | 06_example_lightning_spear.md |
| 1_skill | `library/INDEX.md` | 5,749 | READ | 04_library_and_references.md |
| 1_skill | `library/README.md` | 1,276 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/backlight-kills-rim-gate.md` | 970 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/blender-night-pipeline-gotchas.md` | 1,704 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/body-inside-furniture.md` | 1,285 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/camera-fix-rounds-add-hops.md` | 1,214 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/camera-key-arrive-vs-depart.md` | 791 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/captions-required.md` | 741 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/code-colour-is-not-screen-colour.md` | 1,131 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/costume-breaks-story-rule.md` | 912 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/density-below-reference.md` | 1,011 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/dispose-null-breaks-video-renders.md` | 842 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/drawn-face-shading-bands.md` | 1,034 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/floor-zfight-coplanar-surfaces.md` | 1,879 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/headwear-eats-brow-acting.md` | 1,195 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/light-pops-in-one-frame.md` | 1,535 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/materials-before-dense-scene.md` | 555 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/old-gates-punish-no-ink.md` | 392 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/pale-heat-palette-breaks-sat-bar.md` | 1,385 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/parallel-chrome-renders-kill-batches.md` | 754 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/shared-plan-folder-serialises-parallel-renders.md` | 1,376 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/sibling-stretch-folders-copied-sets.md` | 987 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/sliding-walk-linear-glide.md` | 860 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/stale-camera-nearfar-blurs-subject-in-video-only.md` | 1,456 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/sun-elevation-gates-ground-pools.md` | 825 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/too-many-shots-reads-choppy.md` | 740 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/unloaded-schema-generation-call-wastes-credits.md` (DELETED 2026-12-16) | 1,063 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/vertical-frame-narrow-hfov.md` | 1,128 | READ | 04_library_and_references.md |
| 1_skill | `library/pitfall/voice-laugh-cut-by-envelope.md` | 929 | READ | 04_library_and_references.md |
| 1_skill | `library/solution/diegetic-vignette-light-pool.md` | 652 | READ | 04_library_and_references.md |
| 1_skill | `library/solution/far-ink-fades-with-haze.md` | 632 | READ | 04_library_and_references.md |
| 1_skill | `library/solution/flicker-scan-flicker-py.md` | 1,818 | READ | 04_library_and_references.md |
| 1_skill | `library/solution/locked-look-package.md` | 309 | READ | 04_library_and_references.md |
| 1_skill | `library/solution/one-episode-folder-seeded-merge-proof.md` | 1,224 | READ | 04_library_and_references.md |
| 1_skill | `library/solution/private-render-folder-per-stretch.md` | 1,072 | READ | 04_library_and_references.md |
| 1_skill | `library/solution/render-lock-file-for-parallel-builders.md` | 1,575 | READ | 04_library_and_references.md |
| 1_skill | `references/SCORECARD.md` | 4,740 | READ | 04_library_and_references.md |
| 1_skill | `references/STYLE_BIBLE.md` | 4,880 | READ | 04_library_and_references.md |
| 1_skill | `references/look_locked/night_airfield_approved.png` | 3,644,185 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `references/look_locked/night_camp_approved.png` | 3,516,439 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `references/look_locked/stage1_airfield_approved.png` | 3,553,248 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `references/look_locked/stage1_camp_approved.png` | 3,107,202 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `references/measure/gate0_cam.json` | 1,574 | READ | 04_library_and_references.md |
| 1_skill | `references/measure/gate0_grade.json` | 1,534 | READ | 04_library_and_references.md |
| 1_skill | `references/measure/gates_3d.json` | 1,605 | READ | 04_library_and_references.md |
| 1_skill | `references/measure/gates_cine.json` | 5,118 | READ | 04_library_and_references.md |
| 1_skill | `references/measure/gates_film.json` | 4,899 | READ | 04_library_and_references.md |
| 1_skill | `references/measure/quality_night.json` | 532 | READ | 04_library_and_references.md |
| 1_skill | `references/reports/CONTEXT.md` | 4,788 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/CREATORIZE_GUIDE_LESSONS_2026-11-13.md` | 6,465 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/PIPELINE_AUDIT_2026-11-09.md` | 6,613 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/REMEASURE_2026-11-05.md` | 16,493 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/RICK_SCRIPT_PATTERN_2026-11-13.md` | 7,617 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/RULES_GAP_AUDIT_2026-11-13.md` | 33,188 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/TEXTURE_3D_2026-11-08.md` | 15,518 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/VIDEO_MAP.md` | 2,974 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/_backup_CB_RULES_2026-11-15_legs_arms.md` | 143,029 | DIFFED against the current file; only differences recorded | 05_reference_reports.md |
| 1_skill | `references/reports/_backup_CB_RULES_2026-11-15_sheet_arms.md` | 150,427 | DIFFED against the current file; only differences recorded | 05_reference_reports.md |
| 1_skill | `references/reports/_backup_lighting-director_2026-11-15.md` | 9,481 | DIFFED against the current file; only differences recorded | 05_reference_reports.md |
| 1_skill | `references/reports/acting.md` | 2,475 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/camera_census.json` | 5,614 | DATA: structure and totals summarised, repeated records skimmed | 05_reference_reports.md |
| 1_skill | `references/reports/camera_census.md` | 10,744 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/character_style.md` | 7,567 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/characters.md` | 49,757 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/creatorize_comparison.md` | 13,872 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/depth.md` | 33,696 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/expressions.md` | 7,832 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/grade.md` | 28,307 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/gravebell_lessons.md` | 6,707 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/lighting.md` | 43,752 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/locomotion.md` | 12,736 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/motion.md` | 29,969 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/outlines.md` | 37,606 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/railway_notes.md` | 21,494 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/script_stats.md` | 2,898 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/sound.md` | 3,897 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/textures.md` | 68,635 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/character_census_2026-11-09/CENSUS.md` | 2,944 | READ | 05_reference_reports.md |
| 1_skill | `references/reports/character_census_2026-11-09/combined.json` | 31,642 | DATA: structure and totals summarised, repeated records skimmed | 05_reference_reports.md |
| 1_skill | `references/reports/character_census_2026-11-09/groupA.json` | 33,914 | DATA: structure and totals summarised, repeated records skimmed | 05_reference_reports.md |
| 1_skill | `references/reports/character_census_2026-11-09/groupB.json` | 31,559 | DATA: structure and totals summarised, repeated records skimmed | 05_reference_reports.md |
| 1_skill | `references/reports/character_census_2026-11-09/groupC.json` | 29,841 | DATA: structure and totals summarised, repeated records skimmed | 05_reference_reports.md |
| 1_skill | `references/reports/character_census_2026-11-09/groupD.json` | 29,465 | DATA: structure and totals summarised, repeated records skimmed | 05_reference_reports.md |
| 1_skill | `rules/CB_RULES.md` | 146,221 | READ | 01_core_rules.md |
| 1_skill | `rules/CB_cinematic_master_2026-11-13.md` | 27,785 | READ | 01_core_rules.md |
| 1_skill | `rules/CB_feature_film_prompt_2026-11-13.md` | 7,103 | READ | 01_core_rules.md |
| 1_skill | `rules/dept/3d-designer.md` | 51,216 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/INDEX.md` | 940 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/animator.md` | 82,737 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/background-painter.md` | 47,180 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/camera-director.md` | 44,813 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/character-artist.md` | 73,328 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/editor-compositor.md` | 46,490 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/lead.md` | 150,950 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/lighting-director.md` | 59,926 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/look-finisher.md` | 44,118 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/props-hero.md` | 54,169 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/rick-researcher.md` | 25,505 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/set-builder.md` | 60,928 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/sound-designer.md` | 21,207 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/storyboard-judge.md` | 26,951 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/stretch-builder.md` | 53,776 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/studio-director.md` | 27,738 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/vfx-artist.md` | 31,061 | READ | 02_dept_rules.md |
| 1_skill | `rules/dept/writer.md` | 26,081 | READ | 02_dept_rules.md |
| 1_skill | `templates/LOOK_BIBLE_template.md` | 1,047 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/PICTURE_PLAN.md` | 5,247 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/SCRIPT_example.md` | 1,849 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/sandbox_index_example.tsx` | 450 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/audio/cues.md` (DELETED 2026-12-16) | 50,339 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/audio/dsp.py` (DELETED 2026-12-16) | 11,468 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/audio/instruments.py` (DELETED 2026-12-16) | 13,122 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/audio/mix.py` (DELETED 2026-12-16) | 15,925 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/audio/music.py` (DELETED 2026-12-16) | 20,211 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/audio/sfx.py` (DELETED 2026-12-16) | 19,826 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/audio/sfx_gen.py` (DELETED 2026-12-16) | 25,699 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/audio/timeline.py` (DELETED 2026-12-16) | 5,473 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/blender_cine/__init__.py` | 275 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_cine/cine.py` | 16,554 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_cine/__pycache__/__init__.cpython-313.pyc` | 472 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_cine/__pycache__/cine.cpython-313.pyc` | 30,249 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__init__.py` | 303 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/aircraft.py` | 72,430 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/build_density_v3.py` | 80,419 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/card_edge_shadow.py` | 6,380 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/cards.py` | 2,774 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/detail.py` | 8,337 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/empty_overlay.py` | 1,285 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/face_fix.py` | 5,829 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/from_lock.py` | 13,085 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/gpu_waiter.py` | 3,080 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/grade.py` | 4,299 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/lights.py` | 6,600 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/lock2.before_batch_remove_2026-11-12.py` | 17,093 | DIFFED against the current file; only differences recorded | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/lock2.py` | 18,273 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/look.py` | 2,963 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/make_v3.py` | 7,727 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/materials.py` | 14,012 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/measure_v3.py` | 3,021 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/paint_density.py` | 11,326 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/paint_stage.py` | 4,929 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/paint_v2.py` | 3,901 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/pbr_v3.txt` | 12,548 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/post_toon.py` | 1,646 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/post_v3.py` | 2,154 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/render.py` | 2,676 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/scatter.py` | 4,901 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/toon_stage.py` | 7,212 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/__init__.cpython-313.pyc` | 500 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/aircraft.cpython-313.pyc` | 113,451 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/cards.cpython-313.pyc` | 6,212 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/detail.cpython-313.pyc` | 20,701 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/from_lock.cpython-313.pyc` | 24,478 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/grade.cpython-313.pyc` | 9,434 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/lights.cpython-313.pyc` | 18,297 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/lock2.cpython-313.pyc` | 38,298 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/look.cpython-313.pyc` | 4,367 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/materials.cpython-313.pyc` | 27,320 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/render.cpython-313.pyc` | 5,631 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/scatter.cpython-313.pyc` | 13,502 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/__pycache__/toon_stage.cpython-313.pyc` | 19,428 | SKIPPED: compiled copy of the .py beside it | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/cards/crew.png` | 183,230 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/cards/nav.png` | 182,476 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/cards/pilot.png` | 175,778 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/cards/sentry.png` | 240,937 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/cards/sentry_up.png` | 256,333 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/examples/hero_harbour/hero_boat.py` | 8,302 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/examples/hero_harbour/hero_scene.py` | 8,862 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/examples/hero_harbour/r.py` | 1,874 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/examples/hero_harbour/render_log.md` | 3,867 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/blender_look/tex/brick_tile.png` | 126,339 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/burlap.png` | 263,824 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/canvas.png` | 39,489 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/cirrus.png` | 371,621 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/cobble_tile.png` | 669,069 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/deck_tile.png` | 133,193 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/drum.png` | 31,256 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/grass_field.png` | 908,298 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/grass_tile.png` | 184,509 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/grass_tile2.png` | 2,684,777 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/ground_camp.png` | 2,707,714 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/moon.png` | 94,240 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/mud_tile.png` | 100,390 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/mud_tile2.png` | 1,074,721 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/planks.png` | 9,217 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/plaster_tile.png` | 635,298 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/roof_tile.png` | 316,481 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/straw_tile.png` | 3,129,320 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/blender_look/tex/water_tile.png` | 1,246,702 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/bridge/Bridge.tsx` | 6,417 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/bridge/aim.ts` | 3,756 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/bridge/build.ts` | 45,312 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/bridge/cardshade.ts` | 6,380 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/bridge/grade.ts` | 10,019 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/bridge/ink.ts` | 20,875 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/bridge/lensblur.ts` | 7,962 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/bridge/lights.ts` | 4,247 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/bridge/paint.ts` | 43,718 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/bridge/shade.ts` | 5,385 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/bridge/story.ts` | 23,869 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/bridge/world.ts` | 38,820 | READ | 08_blender_and_bridge.md |
| 1_skill | `templates/film_example/CAMERA_NOTE.md` | 2,684 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/film_example/SCRIPT.md` | 693 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/film_example/film.json` | 9,895 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/film_example/voice/words.json` | 2,204 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/motion_styles/README.md` | 1,229 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/cloth_live.mjs` | 2,506 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/library.mjs` | 25,795 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/render.mjs` | 1,610 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/rig.mjs` | 17,317 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/rig_cast.mjs` | 14,175 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/stage.mjs` | 4,722 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_bigfall.mjs` | 7,301 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_bike.mjs` | 6,059 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_bin.mjs` | 2,237 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_button.mjs` | 5,739 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_carry.mjs` | 5,094 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_cheer.mjs` | 2,537 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_desk.mjs` | 5,302 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_drink.mjs` | 5,535 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_eat.mjs` | 3,570 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_fight.mjs` | 11,723 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_hammer.mjs` | 8,739 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_inspect.mjs` | 5,535 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_ladder.mjs` | 5,680 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_lean.mjs` | 4,421 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_lie.mjs` | 1,843 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_misc.mjs` | 10,045 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_peek.mjs` | 2,407 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_phone.mjs` | 3,041 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_push.mjs` | 5,945 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_ride.mjs` | 15,174 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_sleep.mjs` | 6,564 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_sneak.mjs` | 4,328 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_tool.mjs` | 6,995 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_tools2.mjs` | 8,747 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/act_write.mjs` | 5,794 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/crawl.mjs` | 2,526 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/emo_angry.mjs` | 2,533 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/emo_happy.mjs` | 2,483 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/emo_helpers.mjs` | 1,619 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/emo_sad.mjs` | 1,933 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/emo_scared.mjs` | 2,613 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/emo_think.mjs` | 2,467 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/emo_wait.mjs` | 4,309 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/fall.mjs` | 4,651 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/front_helpers.mjs` | 579 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/gest_a.mjs` | 7,537 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/gest_b.mjs` | 9,132 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/gest_helpers.mjs` | 916 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/idle.mjs` | 1,723 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/jump.mjs` | 4,203 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/kneel.mjs` | 6,661 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/run.mjs` | 2,711 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/run_front.mjs` | 2,394 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/sit.mjs` | 5,159 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/sit_front.mjs` | 3,596 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/turn.mjs` | 2,996 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/walk.mjs` | 3,036 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/motion_styles/moves/walk_front.mjs` | 2,276 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/INDEX.md` | 25,222 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/STATE.md` | 5,184 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/motion_core.mjs` | 6,401 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/prove.mjs` | 8,332 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/prove_fx.mjs` | 8,098 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/camera/camera_pieces.json` | 11,599 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/fx/burst_of_living_things.js` | 5,091 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/fx/fly_and_hit.js` | 7,139 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/fx/highlight_part.js` | 5,269 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/fx/time_pass.py` | 3,497 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/moves/double_tap_tool.mjs` | 4,465 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/moves/got_it.mjs` | 2,849 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/moves/hit_on_object.mjs` | 5,474 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/moves/hop_onto_box.mjs` | 5,603 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/moves/laugh_whole_body.mjs` | 4,385 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/moves/stroke_drawn_live.mjs` | 5,589 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/pieces/moves/told_you_so.mjs` | 3,735 | READ | 10_motion_pieces_audio.md |
| 1_skill | `templates/props/PIPELINE.md` | 4,324 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/scripts/bridge-stills.mjs` | 1,694 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/scripts/bridge_merge.py` | 1,585 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/scripts/bridge_shots.py` | 1,430 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/scripts/sbs_sheet.py` | 1,108 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/scripts/short_qa.py` | 4,727 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/GPU_RENDER.md` | 11,371 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/PBR_FEATURES.md` | 16,479 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/README.md` | 12,854 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/dump_decals.mjs` | 4,125 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/film.js` | 129,459 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/film_page.html` | 351 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/fx_bolt.mjs` | 25,845 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/lie_cam.mjs` | 5,056 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/look3d.mjs` | 54,540 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/package-lock.json` | 1,596 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/package.json` | 56 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/poses.mjs` | 36,217 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/puppets.mjs` | 36,527 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/render.mjs` | 20,927 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/render_gpu.mjs` | 28,959 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/test_faces.mjs` | 2,284 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/test_grips.mjs` | 5,669 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/test_lie3d.mjs` | 7,937 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/STATE.md` | 2,124 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/before_after.jpg` | 250,292 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/clouds_fix_before_after.jpg` | 738,176 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/film.json` | 450 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/film_off.json` | 451 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/run_fix.log` | 725 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/run_on2.log` | 723 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/run_on3.log` | 723 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/storm_fix_sheet.jpg` | 946,166 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/sets/pbrtest.js` | 7,536 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/stills_fix/f_00000.png` | 1,645,737 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/stills_off/f_00000.png` | 481,867 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/stills_on/f_00000.png` | 1,824,520 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_bolt/STATE.md` | 2,239 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_bolt/bolt_sheet.jpg` | 291,172 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_bolt/bolt_test.mp4` | 288,461 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_bolt/film.json` | 319 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_bolt/numbers.json` | 1,513 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_bolt/prove_bolt.py` | 1,881 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_bolt/prove_bolt.sh` | 468 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_bolt/sets/bolttest.js` | 4,284 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_clear/film.json` | 261 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_clear/run_after.log` | 745 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_clear/run_before.log` | 747 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_clear/run_storm.log` | 744 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_clear/sets/pbrtest.js` | 7,822 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_clear/stills_after/f_00000.png` | 1,269,677 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_clear/stills_before/f_00000.png` | 1,250,940 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_clear/stills_storm/f_00000.png` | 1,261,205 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_up/film.json` | 592 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_up/run_before.log` | 750 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_up/run_storm.log` | 749 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_up/sets/pbrtest.js` | 7,822 | SKIPPED: byte-identical copy of templates/threejs_film/_pbr_test/v_clear/sets/pbrtest.js | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_up/stills_before/f_00000.png` | 1,376,685 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_up/stills_storm/f_00000.png` | 1,564,013 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_wide/film.json` | 592 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_wide/run_before.log` | 754 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_wide/run_storm.log` | 753 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_wide/sets/pbrtest.js` | 7,822 | SKIPPED: byte-identical copy of templates/threejs_film/_pbr_test/v_clear/sets/pbrtest.js | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_wide/stills_before/f_00000.png` | 1,453,485 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_dusk_wide/stills_storm/f_00000.png` | 1,682,340 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_night/film.json` | 383 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_night/run_after.log` | 745 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_night/run_before.log` | 746 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_night/run_storm.log` | 745 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_night/sets/pbrtest.js` | 7,822 | SKIPPED: byte-identical copy of templates/threejs_film/_pbr_test/v_clear/sets/pbrtest.js | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_night/stills_after/f_00000.png` | 1,244,389 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_night/stills_before/f_00000.png` | 1,344,427 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/_pbr_test/v_night/stills_storm/f_00000.png` | 1,445,500 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `templates/threejs_film/sets/platform.js` | 7,711 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/vendor/GLTFExporter.js` | 79,534 | SKIPPED: vendored three.js library (r165) | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/vendor/LICENSE_three.txt` | 1,081 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/vendor/README.txt` | 157 | READ | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/vendor/TextureUtils.js` | 2,378 | SKIPPED: vendored three.js library (r165) | 07_threejs_film_kit.md |
| 1_skill | `templates/threejs_film/vendor/three.module.js` | 677,935 | SKIPPED: vendored three.js library (r165) | 07_threejs_film_kit.md |
| 1_skill | `templates/vector2d_characters/README.md` | 4,600 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/VIEW_RULES.md` | 24,652 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/CAST_BRIEF.md` | 4,269 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/CAST_BRIEF2.md` | 2,820 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/bible_sheet.mjs` | 2,821 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/bible_sizes.mjs` | 1,557 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/board2.mjs` | 2,663 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/board3.mjs` | 2,135 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/bodies.mjs` | 24,475 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/bodyboard.mjs` | 1,678 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/bodyboard2.mjs` | 1,781 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/cast.mjs` | 10,075 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/castkit.mjs` | 12,029 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/castsheet.mjs` | 2,635 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/char2d.mjs` | 85,128 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/face_gear.mjs` | 30,532 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/face_sheet.mjs` | 2,719 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/faces_monster.mjs` | 24,172 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/faces_teen.mjs` | 19,086 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/faces_villain.mjs` | 20,700 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/gear_sheet.mjs` | 2,590 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/grips.mjs` | 23,565 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/hair_lib.mjs` | 69,219 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/hairlib_sheet.mjs` | 2,805 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/head_gear.mjs` | 43,287 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/head_wear.mjs` | 53,466 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/long_cloth.mjs` | 8,593 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/memes.mjs` | 30,658 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/memes2.mjs` | 49,093 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/memes3.mjs` | 480 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/of_check.mjs` | 1,265 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/outfit_cols.mjs` | 1,358 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/outfit_hook_test.mjs` | 1,087 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/outfit_lib.mjs` | 72,596 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/outfit_sheet.mjs` | 2,950 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/outfits_100.mjs` | 29,111 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/outfits_200.mjs` | 24,176 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/outfits_300.mjs` | 26,816 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/outfits_400.mjs` | 40,163 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/outfits_500.mjs` | 28,972 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/pieces_sheet.mjs` | 2,308 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/size_lock_sheet.mjs` | 2,492 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/size_sheet.mjs` | 2,132 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/wear_sheet.mjs` | 2,652 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/wear_sheets.mjs` | 908 | READ | 09a_characters_core.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet01.mjs` | 19,760 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet02.mjs` | 31,764 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet03.mjs` | 31,909 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet04.mjs` | 27,503 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet05.mjs` | 30,769 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet06.mjs` | 31,043 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet07.mjs` | 28,061 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet08.mjs` | 32,669 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet09.mjs` | 27,922 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet10.mjs` | 43,788 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet11.mjs` | 33,181 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet12.mjs` | 30,029 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet13.mjs` | 30,774 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet14.mjs` | 33,556 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `templates/vector2d_characters/code/sheets/sheet15.mjs` | 24,045 | READ | 09b_characters_outfits_sheets.md |
| 1_skill | `tools/blenderkit_tool.py` | 3,222 | READ | 11_tools.md |
| 1_skill | `tools/check_episode.py` | 3,343 | READ | 11_tools.md |
| 1_skill | `tools/check_film.py` | 9,510 | READ | 11_tools.md |
| 1_skill | `tools/check_views.mjs` | 7,750 | READ | 11_tools.md |
| 1_skill | `tools/film_plan.py` | 58,544 | READ | 11_tools.md |
| 1_skill | `tools/fish_tts.py` (DELETED 2026-12-16) | 2,074 | READ | 11_tools.md |
| 1_skill | `tools/pc_post.py` | 1,887 | READ | 11_tools.md |
| 1_skill | `tools/pc_sheet.py` | 923 | READ | 11_tools.md |
| 1_skill | `tools/refresh_installed_skill.py` | 2,448 | READ | 11_tools.md |
| 1_skill | `tools/slice_rules.py` | 5,079 | READ | 11_tools.md |
| 1_skill | `tools/token_report.py` | 5,132 | READ | 11_tools.md |
| 1_skill | `tools/audio_level.py` (NEW 2026-12-16) | 6,722 | WRITTEN | 11_tools.md |
| 1_skill | `tools/sfx_library.py` (NEW 2026-12-16) | 34,901 | WRITTEN | 11_tools.md |
| 1_skill | `tools/sfx_pick.py` (NEW 2026-12-16) | 29,075 | WRITTEN | 11_tools.md |
| 1_skill | `tools/voice_prep.py` (rewritten 2026-12-16) | 2,733 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/README.md` | 8,315 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/STATE.md` | 6,329 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/check.mjs` | 10,940 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/flicker.py` | 9,568 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/page_check.js` | 28,404 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/backup_2026-11-15/README.md` | 5,275 | DIFFED against the current file; only differences recorded | 11_tools.md |
| 1_skill | `tools/frame_checks/backup_2026-11-15/STATE.md` | 4,099 | DIFFED against the current file; only differences recorded | 11_tools.md |
| 1_skill | `tools/frame_checks/backup_2026-11-15/check.mjs` | 9,597 | DIFFED against the current file; only differences recorded | 11_tools.md |
| 1_skill | `tools/frame_checks/backup_2026-11-15/page_check.js` | 20,330 | DIFFED against the current file; only differences recorded | 11_tools.md |
| 1_skill | `tools/frame_checks/proof/s1/frame_checks.json` | 13,488 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/proof/s1/frame_checks.md` | 4,025 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/proof/s1/frame_checks/FAIL_body_side_chief_f00057.jpg` | 31,130 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/proof/s1/frame_checks/FAIL_body_side_chief_f00184.jpg` | 30,279 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/proof/s1/frame_checks/FAIL_head_cut_chief_f00195.jpg` | 32,120 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/proof/s1_body/frame_checks.json` | 21,932 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/proof/s1_body/frame_checks.md` | 6,196 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/proof/s1_body/frame_checks/FAIL_body_side_chief_f00057.jpg` | 31,002 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/proof/s1_body/frame_checks/FAIL_body_side_chief_f00184.jpg` | 30,221 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/proof/s1_body/frame_checks/FAIL_head_cut_chief_f00195.jpg` | 32,061 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/proof/s5_dawn_108-262/frame_checks.json` | 7,380 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/proof/s5_dawn_108-262/frame_checks.md` | 2,300 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/proof/s5_dawn_body/frame_checks.json` | 11,184 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/proof/s5_dawn_body/frame_checks.md` | 3,522 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/last_run.txt` | 1,953 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/make_tests.mjs` | 2,941 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/run_tests.mjs` | 1,441 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/head_top/film.json` | 27,039 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/cast/CASTING.md` | 7,586 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/cast/CAST_SHEET.png` | 1,480,707 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/head_top/cast/FACES_POSES.md` | 9,281 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/cast/PRESETS.md` | 11,446 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/cast/cast.json` | 3,960 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/cast/ep_s1.mjs` | 29,719 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/cast/sheets/armor.mjs` | 13,126 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/frame_checks.json` | 21,701 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/frame_checks.md` | 6,177 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/frame_checks/FAIL_body_side_chief_f00057.jpg` | 31,009 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/frame_checks/FAIL_body_side_chief_f00184.jpg` | 30,212 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/frame_checks/FAIL_body_side_chief_f00331.jpg` | 28,835 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/frame_checks/FAIL_head_cut_chief_f00195.jpg` | 32,061 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/frame_checks/FAIL_head_cut_chief_f00330.jpg` | 28,595 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/plan/camera_baked.json` | 118,572 | DATA: structure and totals summarised, repeated records skimmed | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/plan/performance_baked.json` | 44,529 | DATA: structure and totals summarised, repeated records skimmed | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/plan/plan_report.json` | 2,236 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/plan/plan_report.md` | 329 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/head_top/out/plan/sound_events.json` | 836 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/head_top/sets/airfield.js` | 165,170 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/sets/bomber.js` | 148,350 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/sets/extras.js` | 37,752 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/sets/fx_armor.js` | 94,488 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/sets/fx_s4.js` | 22,134 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/sets/hangar.js` | 194,573 | READ (about a third of static dressing meshes skimmed with long lines cut; see 12) | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/sets/light_armor.js` | 41,851 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/sets/props.js` | 69,452 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/sets/props_s4.js` | 3,547 | READ | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/head_top/voice/words.json` | 1,853 | READ | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/film.json` | 26,809 | DIFFED against head_top | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/cast/CASTING.md` | 7,586 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/CASTING.md | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/cast/CAST_SHEET.png` | 1,480,707 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/cast/FACES_POSES.md` | 9,281 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/FACES_POSES.md | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/cast/PRESETS.md` | 11,446 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/PRESETS.md | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/cast/cast.json` | 3,960 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/cast.json | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/cast/ep_s1.mjs` | 29,719 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/ep_s1.mjs | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/cast/sheets/armor.mjs` | 13,126 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/sheets/armor.mjs | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks.json` | 24,371 | DIFFED against head_top | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks.md` | 8,367 | DIFFED against head_top | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_body_in_mesh_mathematician_f00000.jpg` | 35,106 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_body_in_mesh_mathematician_f00031.jpg` | 33,731 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_body_in_mesh_mathematician_f00081.jpg` | 31,416 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_body_in_mesh_mathematician_f00097.jpg` | 32,498 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_body_in_mesh_mathematician_f00144.jpg` | 33,398 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_body_side_chief_f00057.jpg` | 31,009 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_body_side_chief_f00184.jpg` | 30,238 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_face_covered_mathematician_f00000.jpg` | 25,948 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_face_covered_mathematician_f00107.jpg` | 25,542 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_feet_mathematician_f00000.jpg` | 34,039 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_feet_mathematician_f00111.jpg` | 30,601 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/frame_checks/FAIL_head_cut_chief_f00195.jpg` | 32,061 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/plan/camera_baked.json` | 118,572 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/out/plan/camera_baked.json | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/plan/performance_baked.json` | 44,252 | DIFFED against head_top | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/plan/plan_report.json` | 2,236 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/out/plan/plan_report.json | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/plan/plan_report.md` | 328 | DIFFED against head_top | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/out/plan/sound_events.json` | 836 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/out/plan/sound_events.json | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/sets/airfield.js` | 165,170 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/airfield.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/sets/bomber.js` | 148,350 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/bomber.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/sets/extras.js` | 37,752 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/extras.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/sets/fx_armor.js` | 94,488 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/fx_armor.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/sets/fx_s4.js` | 22,134 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/fx_s4.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/sets/hangar.js` | 194,573 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/hangar.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/sets/light_armor.js` | 41,851 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/light_armor.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/sets/props.js` | 69,452 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/props.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/sets/props_s4.js` | 3,547 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/props_s4.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/in_cowl/voice/words.json` | 1,853 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/voice/words.json | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/side_half/film.json` | 26,826 | DIFFED against head_top | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/side_half/cast/CASTING.md` | 7,586 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/CASTING.md | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/cast/CAST_SHEET.png` | 1,480,707 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/side_half/cast/FACES_POSES.md` | 9,281 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/FACES_POSES.md | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/cast/PRESETS.md` | 11,446 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/PRESETS.md | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/cast/cast.json` | 3,960 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/cast.json | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/cast/ep_s1.mjs` | 29,719 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/ep_s1.mjs | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/cast/sheets/armor.mjs` | 13,126 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/cast/sheets/armor.mjs | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/frame_checks.json` | 20,278 | DIFFED against head_top | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/frame_checks.md` | 5,819 | DIFFED against head_top | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/frame_checks/FAIL_body_side_chief_f00057.jpg` | 31,009 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/frame_checks/FAIL_body_side_chief_f00184.jpg` | 30,238 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/frame_checks/FAIL_body_side_chief_f00244.jpg` | 34,458 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/frame_checks/FAIL_head_cut_chief_f00195.jpg` | 32,061 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/frame_checks/FAIL_head_cut_chief_f00269.jpg` | 33,453 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/plan/camera_baked.json` | 118,572 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/out/plan/camera_baked.json | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/plan/performance_baked.json` | 44,204 | DIFFED against head_top | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/plan/plan_report.json` | 2,236 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/out/plan/plan_report.json | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/plan/plan_report.md` | 330 | DIFFED against head_top | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/side_half/out/plan/sound_events.json` | 836 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/out/plan/sound_events.json | 11_tools.md |
| 1_skill | `tools/frame_checks/tests/side_half/sets/airfield.js` | 165,170 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/airfield.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/sets/bomber.js` | 148,350 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/bomber.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/sets/extras.js` | 37,752 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/extras.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/sets/fx_armor.js` | 94,488 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/fx_armor.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/sets/fx_s4.js` | 22,134 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/fx_s4.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/sets/hangar.js` | 194,573 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/hangar.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/sets/light_armor.js` | 41,851 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/light_armor.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/sets/props.js` | 69,452 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/props.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/sets/props_s4.js` | 3,547 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/sets/props_s4.js | 12_fixture_episode_head_top.md |
| 1_skill | `tools/frame_checks/tests/side_half/voice/words.json` | 1,853 | SKIPPED: byte-identical copy of tools/frame_checks/tests/head_top/voice/words.json | 11_tools.md |
| 1_skill | `tools/measure/GATE0_RESULTS.md` | 2,638 | READ | 11_tools.md |
| 1_skill | `tools/measure/blur_fit.py` | 4,170 | READ | 11_tools.md |
| 1_skill | `tools/measure/cam_track.py` | 7,418 | READ | 11_tools.md |
| 1_skill | `tools/measure/cine_look.py` | 5,334 | READ | 11_tools.md |
| 1_skill | `tools/measure/cluster_stats.py` | 3,490 | READ | 11_tools.md |
| 1_skill | `tools/measure/density_check.pre-quality.py` | 2,266 | DIFFED against the current file; only differences recorded | 11_tools.md |
| 1_skill | `tools/measure/density_check.py` | 4,720 | READ | 11_tools.md |
| 1_skill | `tools/measure/detail_density.py` | 2,475 | READ | 11_tools.md |
| 1_skill | `tools/measure/empty_space.py` | 2,582 | READ | 11_tools.md |
| 1_skill | `tools/measure/film_motion.py` | 6,848 | READ | 11_tools.md |
| 1_skill | `tools/measure/grade_metrics.py` | 5,095 | READ | 11_tools.md |
| 1_skill | `tools/measure/head_fit.py` | 2,187 | READ | 11_tools.md |
| 1_skill | `tools/measure/ink_scan.py` | 3,890 | READ | 11_tools.md |
| 1_skill | `tools/measure/look_3d.py` | 3,029 | READ | 11_tools.md |
| 1_skill | `tools/measure/quality_metrics.py` | 4,275 | READ | 11_tools.md |
| 1_skill | `tools/measure/script_stats.py` | 3,337 | READ | 11_tools.md |
| 1_skill | `tools/measure/vidio.py` | 1,518 | READ | 11_tools.md |
| 2_character_views | `templates/vector2d_characters/views_golden/APPROVED_character_views_v5.png` | 648,217 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/APPROVED_character_views_v6.png` | 463,485 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/APPROVED_character_views_v7.png` | 522,491 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/APPROVED_character_views_v8.png` | 543,137 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/APPROVED_character_views_v9.png` | 546,454 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_added_sheet.png` | 152,959 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_sheet.png` | 1,496,854 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_pc_check_log.txt` | 1,211 | READ | 09a_characters_core.md |
| 2_character_views | `templates/vector2d_characters/views_golden/dad_34.png` | 72,422 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/dad_back.png` | 70,435 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/dad_front.png` | 71,690 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/dad_side.png` | 71,792 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_chipseller_34.png` | 117,070 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_chipseller_back.png` | 94,101 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_chipseller_front.png` | 116,946 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_chipseller_side.png` | 109,208 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_clerk_34.png` | 107,369 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_clerk_back.png` | 100,030 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_clerk_front.png` | 105,825 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_clerk_side.png` | 97,564 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_customer_34.png` | 133,858 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_customer_back.png` | 109,200 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_customer_front.png` | 133,945 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_customer_side.png` | 112,733 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_miner_34.png` | 167,477 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_miner_back.png` | 155,768 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_miner_front.png` | 167,788 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_miner_side.png` | 153,834 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_rival_34.png` | 188,834 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_rival_back.png` | 184,294 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_rival_front.png` | 188,726 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_rival_side.png` | 179,824 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_shopkeeper_34.png` | 173,438 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_shopkeeper_back.png` | 151,875 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_shopkeeper_front.png` | 171,968 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/goldrush_shopkeeper_side.png` | 156,710 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/head_fit_before_after.png` | 662,637 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/inspector_34.png` | 131,582 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/inspector_back.png` | 76,870 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/inspector_front.png` | 131,572 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/inspector_side.png` | 132,218 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/jack_34.png` | 73,027 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/jack_back.png` | 68,122 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/jack_front.png` | 71,696 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/jack_side.png` | 68,304 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/lady_34.png` | 97,147 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/lady_back.png` | 87,772 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/lady_front.png` | 95,994 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/lady_side.png` | 89,092 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/rows.json` | 2,655 | READ | 09a_characters_core.md |
| 2_character_views | `templates/vector2d_characters/views_golden/stationmaster_34.png` | 108,316 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/stationmaster_back.png` | 85,153 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/stationmaster_front.png` | 107,161 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/stationmaster_side.png` | 98,788 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_chipseller_34.png` | 119,680 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_chipseller_back.png` | 95,209 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_chipseller_front.png` | 119,237 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_chipseller_side.png` | 107,453 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_clerk_34.png` | 108,248 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_clerk_back.png` | 99,933 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_clerk_front.png` | 105,687 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_clerk_side.png` | 95,941 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_customer_34.png` | 132,204 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_customer_back.png` | 107,734 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_customer_front.png` | 132,092 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_customer_side.png` | 111,568 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_farmer_34.png` | 166,213 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_farmer_back.png` | 143,193 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_farmer_front.png` | 164,568 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_farmer_side.png` | 153,775 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_goldrush_shopkeeper_34.png` | 66,410 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_goldrush_shopkeeper_back.png` | 60,402 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_goldrush_shopkeeper_front.png` | 65,675 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_goldrush_shopkeeper_side.png` | 63,696 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_miner_34.png` | 168,720 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_miner_back.png` | 156,688 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_miner_front.png` | 166,110 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_miner_side.png` | 150,057 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_moonrakers_farmer_34.png` | 66,410 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_moonrakers_farmer_back.png` | 60,402 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_moonrakers_farmer_front.png` | 65,675 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_moonrakers_farmer_side.png` | 63,696 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_rival_34.png` | 187,772 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_rival_back.png` | 181,587 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_rival_front.png` | 186,051 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_rival_side.png` | 176,124 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_shopkeeper_34.png` | 174,014 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_shopkeeper_back.png` | 151,015 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_shopkeeper_front.png` | 171,146 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/cast_shopkeeper_side.png` | 153,306 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/dad_34.png` | 72,422 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/dad_back.png` | 70,435 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/dad_front.png` | 71,690 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/dad_side.png` | 71,792 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_chipseller_34.png` | 117,070 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_chipseller_back.png` | 94,101 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_chipseller_front.png` | 116,946 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_chipseller_side.png` | 109,208 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_clerk_34.png` | 107,369 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_clerk_back.png` | 100,030 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_clerk_front.png` | 105,825 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_clerk_side.png` | 97,564 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_customer_34.png` | 133,858 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_customer_back.png` | 109,200 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_customer_front.png` | 133,945 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_customer_side.png` | 112,733 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_miner_34.png` | 167,477 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_miner_back.png` | 155,768 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_miner_front.png` | 167,788 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_miner_side.png` | 153,834 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_rival_34.png` | 188,834 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_rival_back.png` | 184,294 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_rival_front.png` | 188,726 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_rival_side.png` | 179,824 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_shopkeeper_34.png` | 173,438 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_shopkeeper_back.png` | 151,875 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_shopkeeper_front.png` | 171,968 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/goldrush_shopkeeper_side.png` | 156,710 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/inspector_34.png` | 131,582 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/inspector_back.png` | 76,870 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/inspector_front.png` | 131,572 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/inspector_side.png` | 132,218 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/jack_34.png` | 73,027 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/jack_back.png` | 68,122 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/jack_front.png` | 71,696 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/jack_side.png` | 68,304 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/lady_34.png` | 97,147 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/lady_back.png` | 87,772 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/lady_front.png` | 95,994 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/lady_side.png` | 89,092 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/stationmaster_34.png` | 108,316 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/stationmaster_back.png` | 85,153 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/stationmaster_front.png` | 107,161 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/_last_run/stationmaster_side.png` | 98,788 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/face_gear/APPROVED_beards_moustaches.png` | 1,182,311 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/face_gear/APPROVED_combined_characters.png` | 571,598 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/face_gear/APPROVED_face_accessories.png` | 1,002,721 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/face_gear/APPROVED_tattoos_face_paint.png` | 1,317,375 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/face_gear/REF_beards_beside_rick.jpg` | 253,945 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/hair_v2/APPROVED_hair_closeup_v2.png` | 461,058 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/hair_v2/APPROVED_hair_head_pieces_hats_v2.png` | 743,303 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/hair_v2/APPROVED_hair_library_32_styles_v2.png` | 1,427,441 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/hair_v2/REF_rick_hair_closeups.jpg` | 183,805 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/hair_v4_gear/APPROVED_hair_v3_28_ages_eras_cultures.png` | 1,192,243 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/hair_v4_gear/APPROVED_hair_v4_14_modern.png` | 701,102 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/hair_v4_gear/APPROVED_helmets_18.png` | 1,115,592 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/hair_v4_gear/APPROVED_masks_13.png` | 997,078 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/hair_v4_gear/REF_helmets_beside_rick.jpg` | 253,911 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/head_wear/APPROVED_hats_34.png` | 961,604 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/head_wear/APPROVED_hats_closeup.jpg` | 411,658 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/head_wear/APPROVED_head_pieces_16.png` | 619,348 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/head_wear/REF_hats_beside_rick.jpg` | 278,560 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/head_wear/hat_colours_mix_match.png` | 192,049 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/head_wear/hats_v4_no_brim_shadow.jpg` | 660,140 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/limbs_v13/APPROVED_chair_sit_4_views.png` | 219,053 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/limbs_v13/APPROVED_rick_vs_ours_chair_cheer.png` | 1,387,021 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/limbs_v13/README.md` | 987 | READ | 09a_characters_core.md |
| 2_character_views | `templates/vector2d_characters/views_golden/limbs_v13/REF_rick_cashier_seated.jpg` | 987,957 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/limbs_v13/chair_scene_test.mjs` | 5,263 | READ | 09a_characters_core.md |
| 2_character_views | `templates/vector2d_characters/views_golden/limbs_v13/pose_views_sheet.mjs` | 1,631 | READ | 09a_characters_core.md |
| 2_character_views | `templates/vector2d_characters/views_golden/long_cloth/APPROVED_long_cloth_all_forms.png` | 1,094,545 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/long_cloth/APPROVED_long_cloth_doctor_knight_emperor.png` | 492,309 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/long_cloth/APPROVED_long_cloth_standard_lengths.png` | 315,755 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/long_cloth/REF_rick_cart_general_robe.jpg` | 66,696 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/APPROVED_outfits_001_050.jpg` | 1,046,633 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/APPROVED_outfits_051_100.jpg` | 986,649 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/APPROVED_views_sizes_vs_rick.jpg` | 902,006 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/outfits_101_200_plain.jpg` | 1,831,220 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/outfits_201_300_modern_jobs.jpg` | 1,816,073 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/outfits_301_400_cultures_history.jpg` | 2,055,433 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/outfits_401_500_costumes.jpg` | 1,905,106 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/outfits_500_views_sizes.jpg` | 859,611 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/three_sizes/outfits_001_100_three_sizes.jpg` | 2,947,981 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/three_sizes/outfits_101_200_three_sizes.jpg` | 2,883,760 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/three_sizes/outfits_201_300_three_sizes.jpg` | 2,870,334 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/three_sizes/outfits_301_400_three_sizes.jpg` | 3,184,392 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/outfits/three_sizes/outfits_401_500_three_sizes.jpg` | 2,960,227 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/standard_body/APPROVED_four_body_sizes.png` | 849,457 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/standard_body/APPROVED_standard_body_plain_back.png` | 690,954 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 2_character_views | `templates/vector2d_characters/views_golden/standard_body/APPROVED_three_body_sizes.png` | 889,156 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/faces_png/faces_monster.png` | 875,312 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/faces_png/faces_teen.png` | 803,282 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/faces_png/faces_villain.png` | 792,977 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/faces_png/new_body_forms_toddler_teen_brute_ghost.png` | 656,624 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet01_ancient_world.png` | 1,365,991 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet02_old_asia.png` | 1,434,826 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet03_medieval_renaissance.png` | 1,576,616 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet04_famous_figures.png` | 1,378,944 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet05_pirates_wild_west.png` | 1,434,434 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet06_jobs_1.png` | 1,448,773 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet07_jobs_2.png` | 1,457,981 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet08_20th_century.png` | 1,472,795 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet09_sports_showbiz.png` | 1,467,996 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet10_world_cultures.png` | 1,660,121 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet11_fantasy_weird.png` | 1,448,162 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet12_babies_toddlers_kids.png` | 1,306,965 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet13_teens_parents_grandparents.png` | 1,319,147 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet14_villains.png` | 1,551,713 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/sheet15_monsters.png` | 1,492,956 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet01_ancient_world_sizes.jpg` | 950,445 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet02_old_asia_sizes.jpg` | 926,861 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet03_medieval_renaissance_sizes.jpg` | 959,561 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet04_famous_figures_sizes.jpg` | 816,931 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet05_pirates_wild_west_sizes.jpg` | 873,426 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet06_jobs_1_sizes.jpg` | 965,809 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet07_jobs_2_sizes.jpg` | 896,612 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet08_20th_century_sizes.jpg` | 912,523 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet09_sports_showbiz_sizes.jpg` | 934,672 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet10_world_cultures_sizes.jpg` | 1,056,109 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet11_fantasy_weird_sizes.jpg` | 933,633 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet12_babies_toddlers_kids_sizes.jpg` | 858,395 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet13_teens_parents_grandparents_sizes.jpg` | 891,515 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet14_villains_sizes.jpg` | 902,140 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
| 3_character_sheets | `templates/vector2d_characters/sheets_png/three_sizes/sheet15_monsters_sizes.jpg` | 947,847 | IMAGE: inventoried; viewed or inventoried as listed in 13 | 13_images_and_character_assets.md |
