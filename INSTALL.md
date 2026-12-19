# Install

1. Unzip the release to a folder with no special characters in the path. Example: `C:\RicksClips_Skill_V1.1`.
2. Install the three.js kit packages:
   ```
   cd templates/threejs_film
   npm install
   ```
3. Install the Python packages:
   ```
   pip install pillow numpy faster-whisper
   ```
4. Check ffmpeg: type `ffmpeg -version`. If it fails, install ffmpeg and add it to PATH.
5. Sound effects need no folder of your own. `tools/sfx_pick.py` keeps a small cache (default `/mnt/project-files/sfx_library`; set the environment variable `SFX_LIBRARY` to put it elsewhere, `SFX_CACHE_MB` to change its 300 MB cap) and downloads only the sounds each episode needs, all CC0 or public domain. Allow these hosts in the network settings: `api.openverse.org`, `cdn.freesound.org`, `commons.wikimedia.org`, `upload.wikimedia.org`, `kenney.nl`. Openverse and Commons count free searches per network address; where they refuse (a shared cloud network), `--via colab` on `sfx_pick.py plan` or `search` runs the search on your own Colab runtime through the Colab CLI (`colab`, signed in; a free CPU session named `sfx`, or `RC_COLAB_SESSION`), and the sounds come back into the same cache. Optional starter set (Kenney's CC0 packs, about 12 MB):
   ```
   python tools/sfx_library.py kenney
   ```
6. Run the installer from the skill folder:
   ```
   python install.py
   ```
   It fills in the real path of this folder (`<SKILL_ROOT>`) in every text file. It installs the skill (the short SKILL.md step list) to `~/.claude/skills/ricks-clips-v1-1/` and the agents to `~/.claude/agents/`. It prints what it did. You can run it again any time. It also works after you move the folder.
7. Open Claude Code in the skill folder. Paste this first prompt:

   > Read all of SKILL.md and write the read receipt, then make me a new Ricks Clips style short. Pitch me three true stories first.

## Rendering on Google Colab (no PC or no NVIDIA card)

The GPU render (`templates/threejs_film/render_gpu.mjs`) also runs on a free Colab T4 GPU runtime. Copy the skill folder (with your episode) to the runtime, then:

```
bash tools/colab_setup.sh
node templates/threejs_film/render_gpu.mjs <episode>/film.json --gpu-info
```

`colab_setup.sh` installs the Node and Python packages and Playwright's Chromium, and adds the NVIDIA driver files Chromium needs. Run it once per fresh runtime. `--gpu-info` must print `NVIDIA Tesla T4`; if it prints SwiftShader, the setup step was skipped and the render stops instead of running slowly on the CPU.
