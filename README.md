# Ricks Clips Animation Skill V1.1

## What it is
A Claude skill. It makes Ricks Clips style 3D cartoon true-story Shorts on your own PC.

How it works:
- Build the world in three.js. Render only through Colab CLI on a verified free Google Colab GPU. This applies to every frame, including tests. If sign-in, free quota, the runtime or GPU verification is unavailable, stop and ask the user. Never switch to local rendering, software, paid compute or another provider.
- The characters are 2D cards that stand inside the 3D world.
- The voice is your own voiceover: you read the script, or download it from a voice site such as ElevenLabs. The skill raises it to -12 LUFS (loud on TikTok and Reels; YouTube turns it down to -14) without clipping or lifting the background noise, trims it and times every word with faster-whisper.
- Captions come word by word.
- No music. Sound effects carry the film: an effect on every action and an ambience bed under every place, picked automatically from free CC0 / public-domain sounds (tools/sfx_pick.py) and downloaded one at a time as needed.
- A colour grade finishes the film.

You ask Claude for a Short. Claude pitches true stories, writes the script, builds the film, and hands you an MP4.

## What is new in V1.1
- The first visual review is the entire animation at 540×960, true 30 fps, with narration, captions, effects, ambience, the finished mix and colour grade. Keep stills, boards, hook tests and clips private. Render every frame through the ending. Never substitute a slideshow or duplicate frames to increase the frame rate.
- Each helper reads only its own slice of the rules (`rules/dept/`).
- Every fix round uses a fresh helper.
- Numbers before pictures: checks are measured first, then looked at.
- A token report for every film.
- The new look kit, kit3d:
  - PBR metal that reflects the sky.
  - Real-size relief on surfaces.
  - Painted storm skies with lightning flash.
  - Kit trees.
  - Real lightning with `fx_bolt`.
  - Hero props are built first.
- Face fixes and long-cloth fixes.
- First film made on V1.1: 716M tokens instead of 1.66B, and 8.9 hours of real work instead of 22.7 hours.

See CHANGELOG.md for the bug fixes.

## Requirements
- Claude Max or Ultra plan, with Claude Code.
- Google Colab CLI and a free GPU allocation. See INSTALL.md and `templates/threejs_film/GPU_RENDER.md`.
- Node.js 18 or newer.
- Python 3.11 or newer.
- ffmpeg on your PATH.
- A voiceover file per film: your own recording, or a download from a voice site such as ElevenLabs.
- Network access to api.openverse.org, cdn.freesound.org, commons.wikimedia.org, upload.wikimedia.org and kenney.nl for sound effects (no account, no key).
- Reference pictures are included: `references/sheets/` (20 contact sheets, one per short) and `references/frames/` (38 stills). The reference board and side-by-side checks use them.
- Optional: your own reference clips in `references/video`, only for tools that need motion numbers (otherwise they use `references/measure/`). They are NOT included.

## What is not included, and why
- Another creator's videos. They are copyrighted. (His frames and contact sheets are in `references/` for private study only; never publish them.)
- BlenderKit assets. They are licensed to the owner's account and cannot be passed on.
- Sound effects. Bring your own.
- Old working files, backups and test renders.

## Start
Read INSTALL.md. Then read START_HERE.md and SKILL.md (the step list; Claude Code also loads CLAUDE.md in this folder by itself).
