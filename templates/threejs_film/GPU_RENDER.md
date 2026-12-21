# Free Colab GPU rendering

Follow [INSTALL.md](../../INSTALL.md) first. Use the CLI for every render, including diagnostics. If any check fails, stop and ask the user. No software fallback or local GPU. Both film entry points use the same checks.

## Prepare the runtime

Upload only the kit, dependencies and needed episode inputs with `colab upload -s film <bundle> /content/film.zip`. Run the setup and render commands inside that session using `colab exec -s film -f <driver.py>`. Use Python subprocess calls with `check=True` so the driver stops at the first error.

After unpacking, run `bash tools/colab_setup.sh` from the project root once per runtime. Check `nvidia-smi -L`. Only after confirming free allocation through the CLI, set `CLIP_COLAB_FREE_CONFIRMED=1` for the render process. This records the operator’s confirmation. It cannot check billing. Recheck after a reconnect.

Run these commands inside that runtime with EP set to the episode directory.

```sh
python tools/film_plan.py check "$EP/film.json"
node templates/threejs_film/render_gpu.mjs "$EP/film.json" --gpu-info
```

Check that the film WebGL renderer identifies the assigned NVIDIA GPU. The kit probes a blank context before loading the scene and checks the film context again. SwiftShader, llvmpipe, unverified hardware, `--software`, `--allow-cpu`, `--serve` and frame skipping are blocked.

## Render the complete film

Use the same seed across all batches. Keep the frame checks, storyboard, look tests and intermediate exports internal.

```sh
node tools/frame_checks/check.mjs "$EP/film.json"
node templates/threejs_film/render_gpu.mjs "$EP/film.json" --animatic --scale 0.5 --step 1 --seed 7
```

For resumable batches, add `--range a-b` with inclusive frame numbers. The parts are silent. Every successful contiguous range writes a receipt under `out/render_receipts/<width>x<height>/`. Invalidate old ranges if sets, cast, performance or other dependencies change. Preserve the exact film.json bytes across transfers. Keep all receipts with the output files.

Use the finished step 12 mix and step 13 grade for the entire captioned preview. Assemble every frame in order, from zero through the last planned frame. Download the outputs and receipts with `colab download -s film <remote> <local>`. Verify the files, then release the runtime using `colab stop -s film`.

Run `python tools/check_delivery.py "$EP" preview`, the visual and sound checks in step 14 and `python tools/gate.py ready "$EP"`. Share only the complete 540×960, 30 fps preview. Receipts and timestamps prove range coverage and cadence. Watch the actual export for frozen or repeated motion, contacts, captions, grade and synchronized sound.

After the user approves that preview and step 15 can start, set `CLIP_PREVIEW_APPROVED=1` for the final job and use `--scale 1`. Check the final at 1080×1920, 30 fps.

## Historical shader diagnostics

These findings explain the shader fixes in the kit. All current work follows the Colab rule above.

1. `_gpu_test/diag_nan.js` read the look pass's scene buffer: **175 not-a-number pixels** on the GPU (a thin line), 0 in software.
2. `_gpu_test/diag_bisect.js` hid materials by halves: all of them come from one material, **`fx_light_cones`** in the episode's `sets/fx_armor.js`. Its shader has `pow(1. - vY, vK.a)`. At a cone's far rim `vY` is a hair over 1 on edge pixels (multisampling), so the base is below zero. GLSL leaves that undefined: SwiftShader returns a number, Direct3D returns not-a-number.
3. The look pass in `film.js` keeps its picture in a half-float buffer. Its bloom blur (two rounds of 25 taps at quarter size) and its soft-focus loop average neighbours, and one not-a-number in an average makes the whole average not-a-number, which is drawn as black. A 1-pixel line became a black block about 500 pixels wide.

## The two fixes (both applied by `render_gpu.mjs` only, no file on disk is changed)

**Fix 1, look pass (served copy of `film.js` is edited in memory, `FILM_PATCHES`):** read the scene buffer through `clamp()`, so a bad pixel stays one pixel and can never spread.

**Fix 2, pow guard (init script, wraps `shaderSource`):** every shader gets `#define pow(a, b) pow(abs(a), b)`. This is what SwiftShader does in effect, so the light cones look as they do in software. With this the scene buffer has 0 bad pixels.
Tried and dropped: `pow(max(a, 0.), b)`. It changed a shadow under the scale in the hangar (`_gpu_test/note_pow_guard_max_changes_picture_f228.png`: software, GPU with abs, GPU with max), so some other shader relies on a negative base. `abs` gave pixel-identical hangar frames to no guard at all.
