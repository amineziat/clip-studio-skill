# 08 Blender look, Blender cine, bridge (reader notes)

S = /mnt/project-files/skills/ricksclips/extracted/RicksClips_V1.1_1_skill/RicksClips_Skill_V1.1
Scope: S/templates/blender_look/, S/templates/blender_cine/, S/templates/bridge/. Read only; nothing run.

## TOP SUMMARY (purpose, current vs legacy, engine/GPU)

### Status decision (from a grep of S/SKILL.md and S/CB_RULES.md)
- **blender_look = CURRENT.** SKILL.md L509 "MAIN LOOK (locked: CB-approved 2026-11-08 ...)": "Package: `templates/blender_look/` (`look, materials, lights, cards, scatter, render, grade`). The first approved builder, kept as a worked example, is in the same folder as `build_density_v3.py` + `post_v3.py`." SKILL.md L91-92 pipeline stage 8-9: `from_lock.py refuses a changed plan`; "Blender look pass per place: `from_lock.build()` then ONLY materials, light, air, dressing, effects". SKILL.md L422 Stage A modules `toon_stage.py`, `detail.py`, `paint_stage.py`, `post_toon.py`. L428 new surfaces are added to `materials.py`. L432 `from_lock.card`. L433 `render.setup_eevee(motion_blur=True)`. L501-505 (LESSONS FROM WRONG HELMET sec 6) adds `card_edge_shadow.py`, `face_fix.py`, `gpu_waiter.py`. L371 names `lock2.py` ("Moods do not reach Blender yet: `lock2.py` and the look scripts have no mood keys"). L455-458 "How to start a new episode" uses `episodes/_test_three_scenes/` (`build.py`, `hero_scene.py`, `hero_boat.py`, `r.py`, `render_log.md`) = the files copied here as examples/hero_harbour.
  Not named anywhere in SKILL.md/CB_RULES.md: aircraft.py, make_v3.py, paint_density.py, paint_v2.py, empty_overlay.py, measure_v3.py, pbr_v3.txt (status from content, see per-file).
  NOTE: SKILL.md L359 (supersede table) says "Blender Stage A before the storyboard | Replaced by three.js-first; kept as the 'full Blender world' option." So Stage A modules (toon_stage/detail/paint_stage/post_toon, build_density_v3 Stage-A parts) are an OPTION; the default pipeline is three.js kit -> lock -> `from_lock.build()` Blender look pass (SKILL.md L455 step 3).
- **blender_cine = CURRENT** for action beats. SKILL.md L169 "Action beats (anything that flies, falls, races or crashes) keep the `blender_cine` rigs and CINEMATOGRAPHY.md"; L433, L522 "Rigs: `templates/blender_cine/cine.py`".
- **bridge = LEGACY.** SKILL.md L363 "Older detail that no longer steers production (the bridge pipeline, its look values and targets, the look-match loop, Remotion gotchas) moved to `references/skill_legacy/SKILL_legacy_2026-11-09.md`." L361 "Remotion renders, `rick-shorts` | Legacy." L317 "no Remotion in this pipeline". (framework: see bridge section.)
- CB_RULES.md mentions none of the three package names (only `templates/threejs_film/puppets.mjs` motion-library bridge at L180, a different "bridge").

### Engine / version / GPU assumptions (filled as files are read)
- render.py L1: "EEVEE on the local GPU (never cloud): 1440x2560, 64 samples". Engine string `BLENDER_EEVEE` (render.py L6) = Blender 4.2+ EEVEE Next naming (uses `use_raytracing`, `ray_tracing_method`, `fast_gi_method`, `surface_render_method`, `Coat Weight`/`Sheen Weight` Principled v2 inputs, `set_sharp_from_angle` (Blender 4.1+)). View transform "Khronos PBR Neutral" (Blender 4.2+). card_edge_shadow.py speaks of "Blender 5 layered actions" (SKILL.md L503). __pycache__ files are cpython-313 = Blender 5.x bundles Python 3.13 (Blender 4.2-4.5 bundle 3.11), so the author ran Blender 5.
- CONFIRMED VERSION: examples/hero_harbour/r.py L3 hard-codes `C:\Program Files\Blender Foundation\Blender 5.2\blender.exe`, so the author ran **Blender 5.2 on Windows** with a local GPU (render.py "EEVEE on the local GPU (never cloud)"; gpu_waiter.py and r.py use PowerShell). The cpython-313 .pyc files are only supporting evidence. Nothing uses Cycles, CUDA/OptiX or any GPU API directly: the GPU need comes from EEVEE (OpenGL/Vulkan). Headless Linux would need a working GPU/EGL for EEVEE; the PowerShell busy checks would silently return "not busy" there.
- grade.py runs with system Python + numpy + Pillow (no Blender).

---
## PER FILE

### templates/blender_look/__init__.py (4 lines)
Docstring only: "LOCKED LOOK package (CB-approved 2026-11-08)". Usage: `sys.path.insert(0, r"...\\templates")`; `from blender_look import look, materials, lights, cards, scatter, render`; grade.py runs with system Python on the rendered PNG. Windows-style path in example.

### blender_look/look.py (30 lines) - preset switch
- L7-18 `PRESETS` dict: night, morning, day, golden, interior. Keys: sky (gradient stops pos->linear RGB), stars, world strength, key=(energy, colour), fill=(energy, colour), haze colour, haze_range=(start m, depth m, max mix), cloud=(lit, shade), key_dir, mist colour, air=(colour, factor), dew (morning only).
  - night: key 1.5 (.78,.84,1.0), fill .85, haze (.055,.09,.22), haze_range (12,130,.85), stars True, world 1.0, default key_dir (-.3,.9,.3) (from apply_look).
  - morning: key 3.4 warm (1,.74,.5), fill .5, haze_range (40,260,.42), key_dir (.82,-.5,.24), dew True, world .7.
  - day: key 4.2 (1,.96,.9), fill .5, haze_range (25,220,.7), key_dir (.3,-.2,.93) (high sun), world .75.
  - golden: key 3.8 (1,.7,.42), fill .5, haze_range (25,200,.6), key_dir (-.86,-.38,.2).
  - interior: key 2.2, fill .3, haze_range (6,40,.5), world .35.
  - NOTE: `mist`, `air`, `cloud` values are in the dict but apply_look does not use them; caller must pass them to lights.mist/air/cloud.
- L20-22 `set_materials_state(preset)`: pushes haze/haze_start/haze_depth/haze_max/dew into materials.STATE. Must be called before materials are created.
- L24-30 `apply_look(scene, preset="night", key_dir=None, fill_dir=(-.5,-.72,.5), samples=64, res=100)`: set_materials_state; render.setup_eevee; lights.sky; two suns "Key" and "Fill"; writes scene["look_preset"]; returns preset dict.

### blender_look/materials.py (169 lines) - procedural material library
- L7 `STATE` haze defaults (night) + `tex` = folder `tex/` beside the file. L8 caches.
- L10-12 `lin(c)`: sRGB 0-255 -> linear.
- L15-38 `LIB` (rough, metal, coat, sheen, height=(kind, scale, strength), vary, chips, wet, tip, cull): fabric_doped, canvas, tarp (comment: scale 38 read as wireframe), burlap (noise; weave aliases), cloth, wood_grain, plywood, bark, plaster, brick, roof_tile, painted_metal_chipped (chips .6), metal, brass, rubber, turf (wet .08), wet_mud_puddle (wet .4), cobble (voronoi + voronoi_tint), stone, foliage, blade (tip, cull False), matte.
- L160-169 LIB.update "recipes added by the three-scene test (2026-11-09)": water, straw, wool, rope, tar_wood, boat_paint (chips .67), dirt.
- L40-42 `image(name)` loads tex/<name> once.
- L44-78 helpers `_new`, `_scale` (vector scale), `_range` (MapRange), `_noise`, `_height(kind)`: voronoi DISTANCE_TO_EDGE / grain = Wave bands Y distortion 3 / weave = two Wave X+Y added / default noise. `_finish` L73-78: aerial perspective = Mix shader to Emission of haze colour by Camera Data View Distance mapped haze_start..start+depth -> 0..haze_max.
- L80-126 `get(name, image_name=None, image_scale=1.0, flat=False, gain=1.0, **over)`: cached by key; dew halves turf/blade roughness and coat .6; Principled BSDF on Object coords; optional image texture BOX projection blend .25 multiplied and scaled x2.2*gain; tonal variation noise scale 2.4 -> 1±vary; voronoi tint .72-1.25; blade tip ramp by Generated Z .45-1.5; chips (L100-108): AO inside, 8 samples, distance .04, + noise 18 -> threshold chips..chips+.025, steel colour (.42,.40,.38), metallic up to 1 on chips; wet (L110-113): noise .42 threshold -> roughness to .035, albedo x.22, bump strength to 0; bump distance .03.
- L128-132 `glass()`: Principled alpha .22 rough .04, BLENDED.
- L134-139 `emissive_lamp(color=(255,170,84), strength=2.6)`; L141 `fire()` = lamp (255,130,40) strength 5.0.
- L143-150 `cloud_soft(lit, shade)`: Diffuse -> ShaderToRGB -> BW -> ease ramp (.03 shade, .3 lit) -> Emission (EEVEE-only trick: ShaderToRGB is not supported in Cycles).
- L152-158 `upgrade_principled(m, lib, bright=1.0)`: for imported models: sets roughness/metal/coat/sheen + bump from a LIB recipe, keeps colour.

### blender_look/lights.py (57 lines)
- L9-21 `sky(scene, stops, stars, strength)`: World gradient by Generated Z via colour ramp; stars = Voronoi scale 170, distance < .09 AND cell colour R > .72 added.
- L23-25 `sun(scene, name, energy, color, direction, angle=.006)` hard shadow sun, rotation tracks direction.
- L27-29 `practical(scene, loc, rgb=(1,.62,.3), energy=40, radius=.1)` point light.
- L31-35 `air(scene, center, size, density=.02, col=(.62,.6,.9))` cube with Principled Volume, anisotropy .35. Docstring: start ~9 m from lens.
- L37-42 `mist(scene, center, w, h, cam_loc, k=.35, col)` emission/transparent card with UV-V falloff x noise 4, BLENDED, faced to camera (uses cards.plane).
- L44-49 `cloud(scene, center, w, mat, seed=1, n=16)` icosphere blobs -> voxel REMESH (voxel max(2, w/55)) + SMOOTH 6.
- L51-57 `moon(scene, direction, radius=210, strength=14, dist=6000)` emission disc with tex/moon.png.

### blender_look/cards.py (31 lines)
- Docstring: one character card from a PNG, hand placement for look tests; in a film cards come from `from_lock.card()` reading `out/lock/cards/<who>/` (vector puppets of templates/vector2d_characters drawn by templates/threejs_film). "The old toon.ts / Remotion card stills were removed on 2026-11-09."
- L10 `MPX = .0009` m per pixel for 1200x2000 cards, soles at y=1950.
- L12-19 `plane(scene, name, mat, w, h, loc, face_to=None, z0=0)` quad with UVs, Z-rotation to face a point.
- L21-31 `card(scene, png, loc, cam, self_lit=.5, emit=1.0, mirror=False, px_w=1200, px_h=2000, sole_y=1950)`: image -> Emission(emit) and Principled(rough .8) mixed by self_lit; alpha -> Transparent mix; DITHERED; plane offset so soles sit at loc; LOCKED_TRACK constraint to camera (TRACK_NEGATIVE_Y, LOCK_Z).

### blender_look/scatter.py (63 lines)
- L6-10 `Tally` dict + `TALLY`; `report(types=30, instances=600)` -> types_ok/instances_ok ("DENSITY LAW").
- L12-32 class `MB(name, mats)` mesh builder on bmesh: `box`, `cyl`, `sph`, `ico`, `rod(a,b,r)`, `mesh()` (smooth + `set_sharp_from_angle` 50 deg).
- L34-42 `blades(name, mat, n=11, h=.32, seed=4)` grass tuft of tapered curved strips; keep >=1.2 m from lens.
- L44-48 `place(scene, me, loc, rz, s, kind, rx, ry, bevel)` linked object + optional BEVEL (1 segment, angle 40) and TALLY.add.
- L50-53 `cluster3(...)` big/medium/small trio (sizes 1,.82,.7) "never lines or grids".
- L55-63 `field(scene, me, area, n, rng, exclude, kind, size=(.7,1.3))` random scatter with circular exclusions.

### blender_look/render.py (29 lines)
- L5-14 `setup_eevee(scene, samples=64, res=100, motion_blur=False)`: engine BLENDER_EEVEE, 1440x2560, filter 2.2, view "Khronos PBR Neutral", shadows, shadow_pool 1024, raytracing SCREEN, fast GI, volumetric_end 140, tile 8, samples 48, volumetric shadows; ray resolution_scale "2" (=1/2), trace_max_roughness .45. Each setting in try/except (prints "skipped").
- L16-19 `camera(scene, loc, look_at, lens=20, focus=4.5, fstop=5.6)`: sensor_fit VERTICAL, sensor_height 24, clip .1-20000, DOF on.
- L21-24 `still(scene, path, frame=None)` renders PNG, returns seconds.
- L26-29 `slowest_frame_test(scene, outdir, frames, budget=15.0)` writes slowest_frame.json.

### blender_look/grade.py (59 lines) - system Python post grade
- CLI: `python grade.py raw.png out.png --preset night [--vig 0.5] [--fit-vig]`. Needs numpy, Pillow.
- L11-17 `P` presets: night gain 1.22 sat 1.12 vig .62; morning 1.04/1.27/.45 vig_target .78; day 1.05/1.15/.42 shadow_desat .1 vig_target .78; golden 1.05/1.24/.5 shadow_desat .35; interior 1.05/1.08/.45. Each has pull (shadow subtract) and tint.
- L18 BLACK point (7,4,15).
- L20-25 `bloom(a, thr=.8, k=.6)` quarter-res blur radii 3/10/30.
- L27-29 `_vignette` (centre at .48 height). L31-38 `base`: gain, near-neutral highlight lift, saturation, shadow desat, tint/pull in shadows, black point.
- L40-42 `corner_centre` luminance ratio of 12 % corners vs centre. L44-50 `fit_vig` binary search 14 steps on a 270x480 proxy to hit target (default .67). Docstring: fit once per shot, never per frame (flicker).
- L52-53 `grade(a, preset, vig)`. L55-59 main.

### blender_look/toon_stage.py (56 lines) - Stage A toon look (named SKILL.md L422)
- L6 HERE/TEX = tex/. L8 `PAINT` map library name -> (painted PNG, texture scale, flat projection): cobble->cobble_tile .2 flat; turf->grass_tile2 1/12 flat; plaster .22; brick .3; roof_tile .25; straw .4; water .08 flat; canvas & tarp->canvas.png .35; burlap 2.0; wood_grain->planks.png 1.4; tar_wood->deck_tile .3; rope->burlap 4.0; dirt->mud_tile2 .1 flat.
- L9 RIM colour (190,215,255). L11-16 `_img` (tex/ then materials STATE tex). L17-23 `_mix` multiply, `_scale`.
- L24-47 `get_toon(name, color=None, rim=False, tip=False)` (cached): Emission-only toon: Diffuse -> ShaderToRGB -> BW -> EASE ramp shade (lit x (.3,.34,.5)) / mid / lit at positions 0, .035, .06, .17, .24; multiplied by light hue (ShaderToRGB+.04)/(BW+.04) capped 1.7; optional painted texture x2.0; "warm pools" additive = ShaderToRGB x .22 x lit; AO distance .5 mapped .5-1 (contact shadow); noise 2.2 variation .86-1.12; tip ramp by Generated Z .7-1.35 (no backface culling); rim = LayerWeight Facing > .86 -> RIM colour; distance haze mix from materials.STATE. EEVEE-only (ShaderToRGB).
- L48-53 `ink_mat()` emission near-black (.0035,.003,.004) "HullInk", backface culling.
- L54-56 `hull(o, t)` inverted-hull ink: SOLIDIFY thickness clamp .004-1.0, offset 1, flip normals, no rim, material_offset 50. Docstring: "Inverted-hull ink on every prop". (MAIN LOOK says no ink on the world; this is Stage A only.)

### blender_look/detail.py (87 lines) - model-detail props (Stage A, SKILL.md L422)
- L6-11 `torus(mb, c, R_, a, mat, seg=24, s2=6, sq=1.0)`.
- L12-17 `fruit_pile(b, r, mat, stem, leaf, rad, n, kind)` icospheres with squash per kind (pear/lemon/plum), stems every 2nd, leaves every 5th.
- L18-66 `apply(M, K, r)`: K must hold m (mesh dict), wd, wi, mt, bl, fruit[5], cl, cl2, ca, dark. Builds into K["m"]: crate (planks, posts, nail spheres), barrel (18 bulged staves x8 segments, 4 hoops, lids), basket (22 rods + 6 woven rings + rim), sack (+ rope tie), apples/oranges/pears/lemons/plums trays (counts 34/30/26/34/46), wheelbarrow, bucket (13-segment wire handle), cabbage, melon, stones (6 jittered icospheres).
  - L48 dead line: `t = bmesh.new(); torus(...) if False else None` (does nothing; leaks a bmesh).
- L67-87 `planked_boat(M, n, col, K)` clinker hull: L=8.0 m, 9 strakes x 24 segments, half-beam formula hx(y,lv); deck, cabin, roof, windows, mast 6.5 m, boom, stays, rail stanchions. Returns mesh.

### blender_look/paint_stage.py (58 lines) - system Python + PIL texture painter
- Writes to tex/ (L4 makes the folder). S=2048 px. `base()` soft ellipse patches + blur. Painters: cobble->cobble_tile.png, deck->deck_tile.png, plaster->plaster_tile.png, brick->brick_tile.png, roof->roof_tile.png, straw->straw_tile.png (26000 strokes), water->water_tile.png. `__main__` runs all 7. Overwrites the shipped PNGs of those names if run.

### blender_look/post_toon.py (16 lines) - Stage A grade
- CLI `python post_toon.py raw.png out.png <preset>` (preset positional, required). P: (gain, sat, blue, vig, top) night (1.03,1.16,.08,.3,.25), morning, day, golden (sat .92), interior. bloom thr .78 k .42 radii 3/9/24; shadow blue push; vignette centre .46 H; top darkening band smoothstep over the upper half. Runs at import (no __main__ guard).

### blender_look/paint_v2.py (54 lines) - fine-pass ground paintings (2026-11-07)
- Docstring target: "quality_metrics.py hf_surface <= 0.30" (tools/measure/quality_metrics.py exists in bundle).
- `soft_patches()`, `grass_tile2(size=2048, seed=12)` (52000 blade strokes, 320 flowers, 70 bare patches) -> tex/grass_tile2.png; `mud_tile2(size=2048, seed=21)` (6 tyre-rut pairs with treads, 160 boot prints, 18 puddles with moonlit reflection, 700 straw) -> tex/mud_tile2.png. Not named in SKILL.md/CB_RULES.md; its outputs are used by toon_stage PAINT (turf, dirt). Overwrites those PNGs if run.

### blender_look/post_v3.py (37 lines) - the original approved round-3 night grade
- CLI `python post_v3.py raw.png out.png`. GAIN 1.22, GAMMA 1.0, SAT 1.12, VIG .62, BLACK (7,4,15), SHADOW tint (.004,-.004,.006), pull (.016,.008,.082). bloom thr .72 (grade.py later uses .8), highlight boost x(1+.4) above Y .68 (grade.py later restricts lift to near-neutral pixels). = predecessor of grade.py "night". Named in SKILL.md L509 as part of the worked example.

### blender_look/empty_overlay.py (20 lines)
- CLI `python empty_overlay.py src.png dst.png`. Imports `empty_space` from ../../tools/measure (exists: S/tools/measure/empty_space.py) for E.W, E.H, E.GX, E.GY, E.CAP. Draws 6x10 grid (docstring): red = empty cell (edge mean < .02 and luminance std < .035; edge = Sobel/4 > .08), grey = caption band. Needs scipy. Not named in SKILL.md.

### blender_look/measure_v3.py (40 lines)
- CLI `python measure_v3.py [--json out.json] img...`. Imports `grade_metrics.srgb_to_lab` from S/tools/measure (exists). Docstring: same formulas as `references/remeasure/3d_2026-11-08/scripts/look.py` -- that folder is NOT in the bundle (only cited, not imported). Resizes to 1080x1920, masks caption band .64-.76 H. Metrics: Ymean, litC50 (median chroma where L*>50), shadow_ab, black (1st percentile RGB), vig, textured (16 px block high-pass std > .015) / flat (< .004), spec (top-hat disk 9 > 50), clip_pct (Y>.97), amber/blue/red hue shares. Printed targets L39: "Ymean .46 litC50 21 shadow_ab +6/-8 black 7,4,15 vig .67 textured .39 flat .48 spec .018 clip .9 amber .07 blue .58". Comment says cv2 not installed. Not named in SKILL.md.

### blender_look/card_edge_shadow.py (71 lines) - SKILL.md L503
- Docstring: Rick's soft far-edge shadow on white heads, built in the card shader; from episodes/wrong-helmet/look/look_trench.py edge_shadow() (2026-11-11), "tested on all 1500 final frames". Needs a card material from `lock2.card` with an image node named "seq". White faces note: self-lit mix .8, emission .5-.9 per place -> L* 93-97 graded; finish with face_fix.py.
- L21-29 `fcurves_of(idb)`: Blender 5 layered actions via `bpy_extras.anim_utils.action_get_channelbag_for_slot(ad.action, ad.action_slot)`; fallback `action.fcurves` for older Blender.
- L31-71 `apply(K, key_at, edge_uv=.075, edge_dark=.32, ctint=(1,1,1), head_z=1.4)`: K = lock2.build(...) result (uses K["cards"][who]["material"/"object"], K["frames"]). Adds 3 extra image samples shifted by edge_dx x (.33,.66,1.0), copies image_user frame settings and the seq frame_offset curve (via `lock2._curve`), averages alpha -> "outside" weight x near-white mask (BW mapped .72-.9) -> multiply colour by 1 - edge_dark*w, then x ctint; tightens card alpha via MapRange .45-.9 ("half-transparent PNG rim made a white fringe"); per frame picks side from key_at(f, head) dot card x-axis (yaw from fcurves) and keys `nodes["edge_dx"]` value = -side*edge_uv. Returns {who: {frames, key_plus_x}}.

### blender_look/face_fix.py (75 lines) - SKILL.md L504; CPU post after the grade
- Docstring: from episodes/wrong-helmet/look/face_fix.py, "used on all 1500 frames ... lit side L* 94.8-97, cast within +-3". Runs after `tools/pc_post.py` (exists in bundle). Reads EP/out/plan/camera_baked.json (frames: f, pos, aim, fov_v) and EP/out/lock/cards/<who>/index.json (images[img,file], metres_per_px, centre_px, ground_px, runs[f0,f1,visible,img,flip,pos]).
- L13 TARGET 241.0 (lit 85th percentile), SHOULDER 250.0.
- L14-72 class `FaceFix(EP)`: `_card_face` (white pixels alpha>250 & min RGB>225 on 1/4-size image, median centre, radius from area, >=50 px), `faces(f, W, H)` projects face centre into the frame with a pinhole model from camera_baked, `fix(arr, f)`: soft disc 1.12 r, near-white weight, remove blue-red cast and green tint, gain to TARGET, tanh soft shoulder, blend; logs cast/lit/gain per card.
- L73-75 CLI `python face_fix.py <graded.png> <frame> <out.png>` with EP = dirname(dirname(this file)). BROKEN in the shared location: from templates/blender_look/ that resolves to S/templates, not an episode (it only worked in episodes/<ep>/look/). Import use `FaceFix(EP)` is fine.

### blender_look/gpu_waiter.py (41 lines) - SKILL.md L505; Windows-only
- CLI `gpu_waiter.py <episode folder> <label> -- <command ...>`. SK = two folders above the episode (skill root). Waits (poll 60 s) while any episodes/*/out/RENDER_RUNNING.txt, another episode's episodes/*/out/*WAIT*.txt, or a background blender.exe (`powershell Get-CimInstance Win32_Process` command lines with --background or " -b ") exists. Then writes EP/out/LOOK_WAITING.txt, runs the command with subprocess (cwd=EP, CREATE_NO_WINDOW on nt), deletes LOOK_WAITING.txt, logs to EP/out/gpu_waiter_<label>.log. Docstring: start detached with PowerShell Start-Process -WindowStyle Hidden.
- Risk: runs an arbitrary command from argv; Windows/PowerShell assumption (on Linux bg_blender() returns 0 silently, so the Blender check is skipped).

### blender_look/from_lock.py (156 lines) - LOCK v1 import (SKILL.md L91-92, L384, L432). CURRENT entry, but lock2.build supersedes build()
- Docstring L1-22: look pass starts from the lock, never a rebuild. `node templates/threejs_film/render.mjs film.json --export-lock` -> <episode>/out/lock/ (sets .glb, card drawings) next to out/plan/ (camera, performance). Usage `K = FL.build(scene, r"<skill>/episodes/<name>", place="platform", preset="morning")`. Guarantees: camera key per frame (pos, aim, roll, fov as vertical angle), focus on subject card at f/5.6; one card plane per character with drawings swapped per frame; set meshes with `mat:<name>` -> library material keeping three.js colour, untagged -> "matte"; keep-clear discs; refusal if the plan changed after lock (sha1 in lock.json). "Blender frame = plan frame (the scene starts at frame 0)."
- Input files: <ep>/out/lock/lock.json (sha1{camera_baked.json, performance_baked.json}, cards [names], fps, lights{place:{dir}}), <ep>/out/plan/camera_baked.json (frames: f, pos, aim, up?, roll?, fov_v, subject?, place?), <ep>/out/lock/sets/<place>.glb, <ep>/out/lock/cards/<who>/index.json (metres_per_px, px[w,h], ground_px, runs[f0,f1,img,pos,visible,flip]) + s0001.png... image sequence.
- L30-35 `read(ep)` -> (L, frames, plan, lock); raises RuntimeError "...changed after the lock was exported. Re-run: node templates/threejs_film/render.mjs film.json --export-lock ...".
- L37 ALIAS gravel->dirt, ink_flat/clock_face/sign_flat->flat. L38-41 `_flat(col)` Principled with emission .35.
- L43-58 `import_set(scene, lock, place)`: `bpy.ops.import_scene.gltf`; per slot tag -> glass / emissive_lamp / flat / M.get(tag, color); colour read back from Principled base (gamma 1/2.2); unknown tags -> matte, reported as `_unknown_as_matte`. Comment L49 records an earlier bug fix (shared slots turned groups matte).
- L60-65 `_rot(pos, aim, up_hint, roll_deg)` look-at quaternion with roll; `ROLL_SIGN = 1.0` ("+roll = horizon drops on the right, same as threejs_film").
- L67-84 `camera(scene, frames, cards=None, fstop=5.6, sensor=24.0)`: "FilmCam", VERTICAL sensor 24, clip .05-20000; per frame keyframes location, quaternion (shortest path), lens from fov_v, focus distance; all keys LINEAR ("the easing is already in the bake").
- L86-89 `_fcurves(action)` legacy fcurves or layered (layers/strips/channelbags, "Blender 4.4+").
- L91-123 `card(scene, lock, who, cam_obj, self_lit=.5, emit=1.0)`: image SEQUENCE node "seq", frame_duration 1000000 (comment: a duration of n gave magenta cards after frame n); emission/principled mix; Transparent alpha; DITHERED (fallback HASHED); LOCKED_TRACK to camera; "flip" Mapping node; per run keys location, hide_render/viewport, flip; frame_offset keyed EVERY frame (keyframe_insert per frame - slow); CONSTANT interpolation. Returns {object, material, pos_at(f), index}.
- L125-133 `keep_clear(frames, cards, cam_r=.7, char_r=.6, step=6)` -> [(x,y,r)].
- L135-147 `build(scene, ep, place, preset="day", samples=64, res=100, motion_blur=True, clear=True)`: clear=True DELETES ALL OBJECTS in the open .blend; filters frames by place (falls back to all frames); apply_look + setup_eevee; import_set; camera; cards; camera_focus; frame range; fps from lock (default 30). Returns camera, cards, set, materials, frames (f0,f1), keep_clear, lock.
- L149-156 `camera_focus(cam, frames, cards)` second pass: focus = depth of subject card along view axis (min .3).

### blender_look/lock2.py (227 lines) - LOCK v2 (2026-11-10), the current lock importer (SKILL.md L371 names it; card_edge_shadow.apply expects lock2.build output)
- Docstring L1-16: one place of a locked film with everything the animatic showed: cards (in-between drawings, eased faces, face tints) placed, turned AND tipped to the lens as threejs_film does ("CB: never squash a character"); motion of set parts from out/lock/motion/<place>.json; highlights (objects glow via hl/hl_col, point lights at bloom points) from out/lock/highlights.json. "The drawn layer (effects, lens glints, transitions, captions) is not rebuilt: render.mjs --overlay writes it and it is laid over the render." Non-contiguous places: render K["ranges"].
- L24-33 `_curve(idb, path, index, frames, values, interp=1)`: writes a whole f-curve with foreach_set (interp 0 constant / 1 linear), drops redundant keys; uses `act.fcurve_ensure_for_datablock` (Blender 4.4+/5 API) with fallback `act.fcurves.find/new`. Comment: keyframe_insert per frame is far too slow.
- L35 `by_id(objs)` via custom prop "lock_id".
- L38-74 `card(scene, lock, who, frames, self_lit=.5, emit=1.0)`: like from_lock.card but NO Locked Track: per camera frame computes yaw = atan2(dx,-dy) to camera and tilt = atan2(cam z - (pos z + hk), horizontal dist), hk = index tip.head_k (default .55) x height_m (default 1.7); unwraps yaw (no 180 deg spins under motion blur); curves for location, rotation X (-tilt) and Z (yaw), hide_render/viewport (constant), seq frame_offset (constant). Node names "seq", "self", "self_mix" (used by card_edge_shadow). backface culling off; extension CLIP.
- L77-97 `motion(lock, place, objs)`: motion/<place>.json {frames, nodes{lock_id:{name, trs[[x,y,z,qx,qy,qz,qw,sx,sy,sz,opacity]...]}}}; converts three.js Y-up to Blender Z-up (loc (x,-z,y), quat (w,x,-z,y), scale (sx,sz,sy)); curves only on channels that vary; opacity -> object colour alpha + o["lock_opacity"] (material must read Object Info Alpha). Returns {moving, missing}.
- L100-122 `merged(scene, name, base, mats, cols, material, color_name="inst_col")` numpy merge of many copies into one mesh with point colour attribute = base vertex colours x per-copy tint.
- L124-135 `with_inst_col(mat)` copy of material whose RGB node is multiplied by the inst_col attribute.
- L137-158 `merge_instances(scene, lock, place, objs)`: reads out/lock/instances.json {place:[{id, name, colors[hex]}]}; comment: glTF importer made 11 000 objects for one junction; joins each group, deletes originals with `bpy.data.batch_remove` (comment: 90 000 one-by-one removals took over 30 min).
- L161-169 `_hook(m, strength)` adds Emission(hl_col) mixed by clamped object attribute "hl" before material output. L171 `_rgb(hex)` -> linear.
- L173-197 `highlights(scene, lock, place, objs, strength=3.2, mix=.85, watts=55.0)`: highlights.json [{place, ids, frames[{f, a, col, pts}], glow, flare, size, bloom, at}]; object hl curves (0 one frame before/after), point lights "HL_<at>_<j>" for glow-but-not-flare points, energy = a x bloom(.8) x size(.6) x watts.
- L200-205 `ranges(frames)` contiguous [f0,f1] runs.
- L207-227 `build(scene, ep, place, preset="day", samples=64, res=100, motion_blur=True, clear=True, key_dir="lock", glow=None)`: FL.read (sha1 refusal); clear=True deletes all objects; key_dir "lock" takes lock.json lights[place].dir converted (x,-z,y); apply_look + setup_eevee; FL.import_set + merge_instances; FL.camera; lock2 cards; FL.camera_focus; camera keys LINEAR again; motion; highlights(glow dict; docstring: office strength 1.1, mix .7, watts 6). Returns camera, cards, set, by_id, materials, motion, highlights, frames (list), ranges, keep_clear, lock, lights.
  - L217 `gone = {...}` computed and never used (leftover).
- No mood keys (SKILL.md L371 open item).

### blender_look/lock2.before_batch_remove_2026-11-12.py (215 lines) - DIFFED against lock2.py (backup copy)
Only differences (old -> current):
1. merged(): old has no base-vertex-colour read; per-copy colour = tint only (`allcol[i,:,:3] = cols[i][:3]`). Current adds L108-114 reading base.color_attributes (POINT or CORNER averaged) and multiplies `vc * tint` (park trees baked green/brown).
2. with_inst_col(): old REPLACED the material colour with the attribute (`nt.links.new(at.outputs["Color"], l.to_socket)`); current MULTIPLIES material RGB x attribute (comment: replacing turned leaves and grass white).
3. merge_instances(): old removed each kid and the parent one by one with `bpy.data.objects.remove(..., do_unlink=True)`; current uses one `bpy.data.batch_remove(list(kids)+[e])`.
Everything else identical. Leftover backup file; not imported by anything (old name is not a valid module name because of the dots).

### blender_look/make_v3.py (96 lines) - generator script, BROKEN in bundle (historical)
- Docstring: "Generates build_density_v3.py from build_density.py (v2 stays untouched). Round 3 = SKILL.md '3D WORLD STYLE' (CB 2026-11-08 ...)".
- L5 chdir to its own folder; L6 reads `build_density.py` -- NOT IN THE BUNDLE (only build_density_v3.py ships; SKILL.md L421 points to episodes/night-witches/density/ for build_density.py). Running it fails with FileNotFoundError. If it ran it would OVERWRITE build_density_v3.py (L96).
- L7-9 `rep(a, b, c=1)` asserts exact occurrence count then replaces.
- Patches it applies (the v2 -> v3 diff, useful as a record of the round-3 look decisions): inserts pbr_v3.txt before `INK = None`; non-TOON_KEEP materials go through `pbr()`; ink hull disabled ("no ink on the world"); outline=True -> False (3x); smooth shading + sharp at 50 deg; 0.01 bevel on BEVEL props within 25 m of camera; Blade -> toon("Blade",(70,118,92)); tents -> sag_pyr; lantern glass; tarp material; lantern glow 14 -> 30; cooler sky ramp/clouds/haze (HAZE (0.055,0.09,0.22), 12/130/.85); MoonKey 5.0 -> 1.5, SkyFill .25 -> .85; sun angle -> .006; practicals energy x0.5 and true radius; fstop -> 5.6 (2x); air volume density .008 -> .02 with taller boxes; EEVEE raytracing SCREEN, res scale "2", max roughness .45; half self-lit cards (Emission 1.0 + Principled rough .8 mixed .5); calls `upgrade_aircraft()` after build; TAG "_v3"; ground wave heights; crate/wood/olive colours; ground gain 1.35; moon strength 5 -> 14.

### blender_look/pbr_v3.txt (133 lines) - Python text fragment spliced by make_v3.py (not a module)
- L2 `TOON_KEEP = {"CloudToon","FlakPuff","Smoke"}` stay cel. L3 `BEVEL` set of prop names (crate, crateL, truck, truckG, gun, bombcart, jerry, table, bench, dugout, chalkboard, searchlight).
- L5-16 `PBR` table name -> (rough, metal, coat, sheen, height kind, height scale, bump strength, chips, wet): Crate, Wood, Trunk, Drum, DrumRed, GunMetal, Olive (chips .605), FieldGrey, Bomb, Brass, Sandbag, Canvas, CanvasGrey, Tarp, RedCloth, BlueCloth, Tyre, Leaf, Leaf2, Pine, Stone(2,3), Blade, Cat, Board, Ground_grass_tile2.png (wet .08), Ground_mud_tile2.png (wet .4). This is the ancestor of materials.LIB.
- L18-32 `_height(nt, kind, sc, img_out)`: weave / grain / img / img+paint / default noise ("paint").
- L34-85 `pbr(name, lit, img, scale, flat, gain)`: same structure as materials.get (variation range .68-1.3 here vs materials' 1±vary; chips are noise-only, no AO edge term); haze uses globals HAZE, HAZE_START, HAZE_DEPTH, HAZE_MAX of the host script.
- L87-90 `glass_mat()`; L92-105 `sag_pyr(mb, r, h, mat, n=9, sag=0.16)` sagging tent pyramid (uses `mb._take`); L107-132 `upgrade_aircraft()` re-tunes materials named NW_* (po2_olive/po2_under doped fabric, metal*/exhaust, wood, bomb, glass, star_red).

### blender_look/build_density_v3.py (964 lines) - the first CB-approved MAIN LOOK builder (Night Witches density test, round 3). Worked example, standalone script (SKILL.md L426 "Worked example: `build_density_v3.py` + `post_v3.py`", L509)
- Docstring L1-10 (stale: still says `build_density.py`): "NIGHT WITCHES - DENSITY TEST builder (CB 2026-11-07: 'maximum density, no empty space, maximum details')". One location per run, one 1440x2560 EEVEE still, timed. Usage: `blender -b --factory-startup --python build_density.py -- --loc airfield|camp [--samples 32] [--res 100]` (real file name is build_density_v3.py). "DENSITY LAW B: >= 12 prop types, >= 40 instances in clusters of 3 ...".
- L14-17 HERE = templates/blender_look; TEX=tex/, CARDS=cards/, OUT=HERE/out (writes INSIDE the template folder); `import aircraft` (top-level import from HERE).
- L19-23 CLI: `--loc` (airfield default), `--samples` (32 default, not 64), `--res` (100). Flag `--v1` (anywhere in argv) switches to old v1 look (SOFT=False). R = Random(7).
- L26 deletes ALL objects in the open file. L27-47 EEVEE setup (same values as render.setup_eevee, filter 2.2, volumetrics unless --v1).
- L49-50 `lin(c)` accepts 0-1 or 0-255. L55-56 HAZE (0.055,0.09,0.22), 12/130/.85.
- L67-123 `toon(name, lit, shade, rim, img, scale, flat, gain, haze, emit)`: returns existing material by name; any name NOT in TOON_KEEP is routed to `pbr()` (so in v3 only CloudToon/FlakPuff/Smoke are real toon); toon body = same ramp/hue/AO/noise as toon_stage.get_toon; `emit` param unused (`if emit: pass`).
- L125-129 `glow(name, rgb, k)` emission. L131-146 `beam_mat` additive searchlight shaft (Facing^2 falloff x Generated z), BLENDED.
- L148-280 = pbr_v3.txt verbatim (checked with diff: IDENTICAL): TOON_KEEP, BEVEL, PBR, _height, pbr, glass_mat, sag_pyr, upgrade_aircraft.
- L282-299 `ink_mat`, `hull_ink(o, t)` -> returns immediately (L292 "3D WORLD STYLE: no ink on the world"); rest is dead code.
- L302-331 class `MB` with `_take` (underscore; scatter.MB uses `take`), box/cyl/sph(rot)/ico/rod/mesh (smooth, sharp 50 deg).
- L333-350 collection "SET"; `place(me, loc, rz, s, ink, t, kind, rx, ry)` counts in COUNT, no ink beyond 45 m, 0.01 bevel on BEVEL names within 25 m (L341 uses SC.camera.location without a None check; fine because cameras are made first). `me_dims`.
- L352-354 `point(loc, rgb, energy, radius)` -> energy x0.5.
- L356-362 `cluster3(fn, c, spread)`.
- L365-406 `mats()` palette M: crate (planks.png), drum/drumRed (drum.png), sand (burlap.png), canvas/canvasG (canvas.png), wood, dark, metal, olive, grey, tyre, bomb, leaf, leaf2, pine, trunk, tuft, white, board, red, yellow, blue, flower, flowerR, brass, cat, smoke, cloud, flak, stone x3, blade, glass, tarp, lamp (LanternGlow 30), fire 18, fire2 24, door 6, beam 1.6, wire.
- L408 `lin_inv`. L412-424 `blade_tuft`; L426-439 `stones`; L441-448 `bk_torus`; L450-458 `blade_mat` (returns toon early; dead code after); L460-473 `mist_layer`; L475-481 `volume_box(center, size, density=.012)`; L483-488 `atmosphere(cam, dists=(9,16,26,40,60,85), vol)` mist cards at depths + volume.
- L491-634 `protos()` prop prototypes P: crate, crateL, drum, drumR, drumLying, sandbag, tent, tentG (sag_pyr), lantern (glass globe), bomb (FAB-50-ish), bombcart, tree, pine, tuftOld/tuft, bush, pole, chalkboard (tally marks, "no letters"), windsock, truck/truckG ("no logos"), gun, flak (88-ish silhouette), searchlight, jerry, bucket, shovel, bench, ladder, phone, bike, vase (shell-case with flowers), cat (humour), fire, smoke, laundry, dugout, table, rifles, pebbles, duckboard.
- L637-666 `sky(moon_dir)`: night gradient + stars masked above horizon (z > .035) + brightness variation; moon disc via glow_tex(moon.png, 14) at 6000 m scale 210; MoonKey sun 1.5 and SkyFill .85, angle .006.
- L668-671 `glow_tex`; L673-681 `cloud(center, w, h, n, seed)` voxel remesh + smooth (hull_ink no-op); L683-690 `cirrus_band` (cirrus.png emission .55).
- L693 MPX .0009 ("sentry 1936 px = 1.74 m + helmet"). L694-701 `card_plane`. L703-721 `card(char, loc, cam, light, k, mirror)`: loads cards/<char>.png, half self-lit (0.5 mix, emission 1.0), DITHERED, Locked Track (light and k params unused in v3).
- L723-728 `wire(p0, p1, sag=.6, r=.012)` poly curve with bevel. L730-737 `ground(img, size, tile)` 60x60 grid gentle wave, toon("Ground_<img>") -> pbr with gain 1.35.
- L740-746 `camera(loc, look_at, lens=24, focus=None, fstop=2.8)` (callers pass 20 mm, f/5.6). L748-751 `from_cam(cam, az, el, dist)`.
- L754-852 `build_airfield()`: camera (1.8,-2.0,1.3) -> (-1.2,12,.05), 20 mm, focus 4.2, f/5.6; ground grass_tile2.png 240 m tile 12; hero Po-2 `aircraft.make_po2("Po2", outline=False)` + 2 more + 3 tiny sky Po-2s; cards pilot (at object "Po2_seat_front"), crew, nav (mirrored); foreground bombcart + bombs, crates, vase, cat, lantern+point lights, sandbags, pebbles x30, 380 blade tufts from 1.2 m, atmosphere with air volume ((0,33,3.5),(50,54,12),.02), tarp with wave, rope coil; flare-path lanterns 2 rows x12 (6 lit at 90 W x.5); mid-ground clusters; tents, laundry, windsock, trucks, 8 telegraph poles with wires, 34 bushes, 140 near trees + 60 far pines; 8 clouds, cirrus.
- L855-940 `build_camp()`: camera (-.4,-6.5,1.15) -> (.6,30,1.4); ground mud_tile2.png 320 m tile 10; card sentry_up; sandbag ring 26x3 + wall 20x3; rifles, crate, phone, duckboards, 40 pebbles, bucket on fire (humour), laundry; 50+110 tufts; atmosphere vol ((0,38,5),(60,56,14),.02); tent grid 5x7 with sight line kept clear; trucks, field guns, 2 flak guns in sandbag rings; 7 campfires (5 lit at 400 W x.5) + smoke; 3 searchlights with 420 m beam cones; poles and wires; 40 bushes, 130 trees, 50 pines; 9 clouds, cirrus, 14 flak bursts, gliding Po-2.
- L943-964 run: mats, protos, build, upgrade_aircraft; render to OUT/<loc>_v3_raw.png; triangle count; writes OUT/<loc>_v3_info.json (build_s, render_s, samples, res, objects, triangles_approx, prop_counts, prop_types, instances) and prints "DENSITY_INFO ..."; saves OUT/<loc>_v3.blend. Grade afterwards with post_v3.py.

### blender_look/aircraft.py (1763 lines) - Night Witches hero aircraft builders (episode asset kept in the package; not named in SKILL.md; used by build_density_v3.py L17, L760-763, L851, L939). SKILL.md L417 cites "the airfield Po-2, about 38,000 triangles" as the hero-object-first example.
- Docstring L1-30: "stylized, historically based aircraft for 'The Night Witches'". Usage path `...\\night-witches\\blender` (Windows-style). `make_po2("Po2")` Polikarpov Po-2 (U-2) night bomber; `make_bf109("Bf109")` Messerschmitt Bf 109E. Conventions: metres, forward +Y, up +Z, right wing +X; level attitude, main wheels on z=0; returns ROOT EMPTY named `name`; all objects in collection `name`, meshes `f"{name}_<part>"`; calling again with the same name deletes the old plane; flat matte Principled materials "NW_*" (rough .8); optional inverted-hull ink (outline=True default).
- Animatable children (docstring): `{name}_prop` spins about local Y; Po-2 `{name}_bombL/R`, `{name}_wheelL/R` (spin local X), `{name}_rudder` (hinge, local Z), `{name}_wing_upper_aileronL/R`, `{name}_wing_lower_aileronL/R`, `{name}_tailplane_elevator`; empties Po-2 `{name}_seat_front`, `_seat_rear`, `_engine`; Bf 109 `_seat`, `_engine`, gear one object `{name}_gear`.
- L39 `__all__ = ["make_po2", "make_bf109", "remove_aircraft"]`.
- L46-72 `_lin`, `COLORS` (po2_olive (66,82,40), po2_under, star_red, wood, metal_*, exhaust, interior, leather, tyre, wire, glass, bomb, ink, rlm74/75/76/04/70). L707-716 more: po2_tape, po2_tape_under, po2_seam, po2_patch, po2_walk, mud, dial, bungee.
- L75-121 `_rgba`, `_new_mat`, `_mat(key, rough=.8, alpha=1)` (cached via m["nw_ok"]; alpha<1 -> BLENDED, no backface culling). L124-141 `_ink_mat`. L144-220 `_camo_mat()` Bf 109 RLM 74/75/76 splinter/mottle by object-space normal, constant ramp.
- L228-274 class `_Part` (bmesh + material slots: slot, mark, faces_from, paint, fix_normals, paint_by_normal, paint_where, bvh).
- Geometry helpers: L277 `_loft` (rings -> faces, apex, caps, loop), L310 `_basis`, L323 `_lathe`, L339 `_rod` (streamlined fore ratio), L349 `_box`, L358 `_rrect_xz`, L375 `_rrect_xy`, L388 `_airfoil` (NACA-4-like thickness + camber), L408 `_surface` (lofted lifting surface, horizontal or vertical), L423 `_span_stations` (rounded/square tips, centre cut-out), L457 `_hit` (BVH ray cast), L462 `_star_outline`, L477 `_decal_star` (projected red star).
- L515-538 `remove_aircraft(name)` deletes collection, objects named name/name_*, orphan meshes.
- L541-660 class `_Builder(name, outline)`: `empty`, `obj(part_name, part, origin, smooth=35, outline, parent)` (recentre origin, smooth + sharp by angle, outline), `shade`, `add_outline` (SOLIDIFY ink, material_offset clamps to ink slot), `boolean_pockets` (EXACT boolean DIFFERENCE with cutter parts, applied via new_from_object, cutters deleted).
- L668-700 `_wheel`, `_prop_blade` (airfoil sections with chord/pitch/thickness functions).
- L720-741 `_PO2_FUSE` station table; `_station(table, y)` interpolation.
- L747-930 Po-2 detail helpers: `_interp_st`, `_slice_st`, `_cut_loop` (airfoil section between chord fractions, for ailerons), `_rib_band` (raised rib tape), `_torus`, `_tube` (polyline tube), `_proj_frame`, `_orient`, `_decal_poly`, `_decal_grid`, `_blob`, `_patch` (raised fabric patch), `_band_xz` (panel line).
- L935-1529 `make_po2(name="Po2", outline=True)`: THRUST_Z 1.50, HALF 5.70 (11.4 m span), CHORD 1.65, stagger .3, upper z 2.62 dihedral 1 deg, lower z 1.02 dihedral 3 deg, ailerons 2.40-4.85 hinge 74 % chord. Builds: upper/lower wings with rib tapes and separate ailerons (L973-1036), patches, red stars under lower wing, worn wing walk, mud decals; struts N + cabane with fittings (L1051-1080); doubled flying/landing wires with turnbuckles, tail bracing, control cables (L1084-1117); fuselage loft with two cockpit pockets by boolean (L1120-1140); panel lines, stringers, patches, mud (L1143-1169); leather coamings, instrument panels with dials, windscreens (L1172-1222); step + handhold (L1225-1244); tailplane + elevator, fin, rudder with stars (L1247-1317); M-11 five-cylinder radial with pushrods, exhaust ring and pipe (L1320-1374); two-blade wooden prop (L1377-1413); main gear with bungee cords and fabric-covered wheels (L1416-1455); tail skid with spring (L1458-1481); two bombs with racks (L1484-1522); seat empties `seat_front`/`seat_rear` at cockpit top + .24 (L1525-1527).
- L1536-1548 `_BF_FUSE`; L1551-1763 `make_bf109(name="Bf109", outline=True, gear=True)` "No national insignia": camo fuselage with yellow cowling, cockpit pocket, canopy + frames, seat empty, low wing 9.86 m span dihedral 6.5 deg square tips, radiators, tailplane + struts, fin, rudder, exhausts, supercharger intake, oil cooler, spinner + 3-blade prop, gear as one object (optional).
- No external programs, no file I/O. Pure geometry; generic enough to reuse as a "hero object" pattern but content is WWII-specific.

### blender_look/paint_density.py (177 lines) - v1 texture painter for the density test (system Python + numpy + PIL). Not named in SKILL.md
- Writes to tex/ (makes the folder). Functions and outputs: `ground_camp(2048, seed 43)` Voronoi field patches with furrow sine stripes, hedges, central trampled square with ruts/puddles, 3 paths -> ground_camp.png; `grass_field(2048, 11)` 26000 strokes + central track -> grass_field.png; `canvas(1024, 5)` seams, stains, patches -> canvas.png; `planks(512, 6)` planks with nail heads + stencil block -> planks.png; `drum(512, 7)` bands + rust -> drum.png; `burlap(512, 8)` sine weave + noise -> burlap.png; `moon(1024, 7)` maria + craters, blur 6 -> moon.png; `cirrus(2048x512, 3)` RGBA streaks -> cirrus.png; `grass_tile(1024, 12)` (tile = 12 m) -> grass_tile.png; `mud_tile(1024, 21)` (tile = 10 m; "a lost glove" in docstring, not drawn) -> mud_tile.png.
- `__main__` runs all 10 and OVERWRITES the shipped PNGs of those names. Several of these (canvas, planks, drum, burlap, moon, cirrus) are still used by build_density_v3 and toon_stage/lights.moon.

### examples/hero_harbour/ - copy of episodes/_test_three_scenes (SKILL.md L455-458 "How to start a new episode"). INCOMPLETE in the bundle
- hero_boat.py (89 lines): "Hero object: a wooden inshore fishing boat, built alone at model detail. Forward = +Y, waterline z = 0, about 12.5 m long." Imports `from blender_look import scatter as S` and `import detail as D` (top-level `detail`, so blender_look itself must be on sys.path too). L8-13 `beam(t)`, `sheer(t)`, `section(t, v)` hull shape. L14-89 `build(M, K, name="hero_boat", paint=(36,92,128), trim=(232,226,208), accent=(206,56,46))`: K needs wd, dark, mt, gl, ca, brs. 15 material slots; 15 clinker strakes x 56 segments (bottom 5 in accent), gunwale rail, rub strake, stem, keel; deck planks inside hull curve, transom, bulwark ribs, hatch; wheelhouse (panelled walls, framed windows, door + brass knob, roof with canvas, stack, lamp, horn mast); mast 9 m, boom, stays, ratlines, winch, net on boom with floats; cleats, bollards, tyre fenders with ropes, life ring (hand-built torus), anchor, ladder, floats, side lamps (red/green), registration board "stripes only, no letters". Leftover no-op lines L73-77 (`... if False else None`, `for a in range(8): pass`, unused MB "ring" and bmesh).
- hero_scene.py (83 lines): "Harbour staged like the approved airfield: one hero (boat) + the fisher as focal point, 3-5 big readable foreground props, breathing room in the midground, density in the background ... Called from build.py." L5 LIB = ../../library/blenderkit relative to this file (in the bundle that resolves to templates/blender_look/library/blenderkit, which does not exist; S/library/blenderkit does not exist either). L6-16 `mean_color(mat)`. L17-29 `asset(g, name, loc, rz, s, ink=.004)` appends a cached BlenderKit .blend (Stage A: all mesh materials replaced by boat_paint blue + hull ink; Stage B keeps its PBR). L30-83 `build(g)` expects a dict g from the missing build.py with keys M K m MB P fr spread cl3s char ground clouds hills setcam r S sc rp TUNE ZF INK_T TOON TS lights (and m entries crate, basket, barrel, stones, bird, bird2, stool, broom, cart, lamp_post, tree..., K["facade"], K["br"], K["pl"], K["st"]): camera, water ground at -1.1, quay of 4 plank tints, hero boat at TUNE hero (-1.2,10) rot 90+24 deg, bollards, mooring lines, BlenderKit "rowboat_tosh", crates, 3 quay lamps with practicals 70 W, net, basket, fish, stones, barrels, traps, 14 floats, gulls, 8 background planked_boats (detail.planked_boat), harbour house facades, mole, 330 far props, 70 gulls, lighthouse, hills, cards "fisher" and "fishwife", clouds; returns air volume ((0,56,3),(160,90,8),.012). L62 no-op loop.
- r.py (20 lines): CLI `python r.py <pass1|toon|final> <round label> "<what changed>"`. HARD-CODED Windows path `C:\Program Files\Blender Foundation\Blender 5.2\blender.exe` (=> author ran Blender 5.2). Waits while any background blender.exe runs (PowerShell Get-CimInstance, polls 8 s). Runs `blender -b --factory-startup --python build.py -- --scene hero --stage <stage> --round <rnd>` (build.py MISSING from the example). Grades with `post_b.py` (MISSING everywhere in the bundle) for final, else `post_toon.py` from the example folder (not there; it lives in blender_look/) with preset "morning". Runs `<R>/tools/measure/density_check.py --day out` where R = two folders up (in the bundle that is templates/blender_look, wrong; S/tools/measure/density_check.py exists and accepts --day). Appends to render_log.md; writes out/_v.png 450x800 preview.
- render_log.md (24 lines): 12 rounds (2 lines each) with gate results G1_edge, G2_shapes, G3_empty, G4_chroma, G5_layers, G6_fine, G7_haze. Stage 1 pass1 p1r1-p1r4 (7.1-12.3 s; p1r1 6/7 G2 fail 630, then 7/7), toon p2r1-p2r5 (13.1-17.1 s; p2r2 4/7 after removing deck ink, fixed in p2r3), Stage 2 final b1-b3 (11.3-11.8 s) all 6/7 failing G1_edge (0.128-0.132 vs 0.14).

### Assets (VIEWED as contact sheets made outside the bundle)
- cards/*.png (all 1200x2000 RGBA, soles at y=1950 per MPX comment): pilot.png (seated pilot, leather helmet + goggles, white scarf, smirk), crew.png (standing woman, hair bun, olive overalls, yellow kerchief, flat look), nav.png (seated navigator, goggles, red scarf, map case, side-eye), sentry.png (German-style helmet, rifle, stubble, bored), sentry_up.png (same sentry startled: wide eyes, gritted teeth, sweat drop). Style: big white round head, bean torso, thin stick limbs with ball hands, thick dark outline, flat colours with soft shading = the older card characters (cards.py says the toon.ts/Remotion card stills were removed 2026-11-09; these remain only for build_density_v3).
- tex/*.png: brick_tile, cobble_tile, deck_tile, plaster_tile, roof_tile, straw_tile, water_tile (2048, from paint_stage.py); grass_tile2, mud_tile2 (2048, paint_v2.py); ground_camp, grass_field (2048), grass_tile, mud_tile, canvas, moon (1024), cirrus (2048x512 RGBA), burlap, drum, planks (512) (paint_density.py). Viewed: grass_tile2 (teal-green blade strokes with dark bare patches), mud_tile2 (grey-brown with vertical ruts and blue moonlit puddles), cobble_tile (rounded grey/beige setts), straw_tile (golden strokes), moon (cream disc with soft grey maria), planks (brown planks, nail heads, stencil block). Painterly, flat-colour, no photo textures.

### __pycache__ (SKIPPED, compiled bytecode): blender_look has cpython-313 .pyc for __init__, aircraft, cards, detail, from_lock, grade, lights, lock2, look, materials, render, scatter, toon_stage -- each has its .py. blender_cine has __init__ and cine .pyc, both with .py. Python 3.13 bytecode, consistent with Blender 5.x.

---
## templates/blender_cine/ (CURRENT; SKILL.md L169, L433, L522 "Rigs: templates/blender_cine/cine.py")

### blender_cine/__init__.py (4 lines) - docstring only. "CINEMATOGRAPHER package (2026-11-09): camera rigs for moving subjects, baked per frame. Works next to blender_look." Usage: sys.path.insert(0, r"...\templates") (Windows-style placeholder); `from blender_cine import cine`. Points to CINEMATOGRAPHY.md in skill root for rules and measured numbers.

### blender_cine/cine.py (257 lines) - camera rigs baked to keyframes (bpy + mathutils). Units metres/degrees/frames, forward +Y, up +Z (same as aircraft.py). No file I/O, no subprocess, no network.
Map:
- L1-18 docstring: workflow `P = cine.object_path(...)` / line/spline/loop/ballistic/mix paths -> `bake_subject` -> `shot = Shot(scene, cam, f0, f1, fps=30)`; `shot.add(f_start, rig, blend=24)`; `shot.shake(f_hit, amp)`; `info = shot.bake(aim_lag=0.0)`.
- L23-24 `smooth(u)` smootherstep (clamped). L26 `V(x)` Vector copy.
- L29-33 `_frame(fwd, up_hint)` -> quaternion with local X right, Y forward, Z up.
- PATHS (each is `f -> (pos Vector, quat)`):
  - L35-39 `line_path(p0, vel, bank=0)` vel in m/frame.
  - L41-60 `loop_path(entry, heading_deg, speed, radius, f_loop, f_end=None, climb_out=0)` level -> full vertical loop (upside down at top, head to loop centre) -> level/climb. f_end unused. Attaches n_loop, f_loop, radius.
  - L62-83 `spline_path(points, speed, bank_k=0)` Catmull-Rom, 40 samples/segment, arc-length lookup by binary search, banks by yaw rate; attaches .length.
  - L85-96 `object_path(obj, f0, f1, scene=None)` samples obj.matrix_world each frame with scene.frame_set (restores frame), lerp/slerp between, clamps outside range. "ANY animated thing ... the universal entry" (car, horse, card, boat, crate, Follow Path empty).
  - L98-105 `ballistic_path(p0, v0, g=9.81/900, f0=0, heading=None)` (9.81/900 = real gravity at 30 fps, m/frame^2).
  - L107-111 `mix_path(P1, P2, t=.5)` point between two subjects.
  - L113-119 `bake_subject(obj, P, f0, f1, step=1)` keys location + rotation_quaternion (hemisphere-fixed).
- RIGS (each `rig(f) -> dict(pos, aim, up, roll, lens, focus)`; any numeric arg may be a function of f via `_num`):
  - L122-123 `_rig`, L125 `_num`.
  - L127-138 `chase(P, offset=(-3,-9,1.6), look_ahead=6, lens=28, bank_follow=0, aim_offset=(0,0,0))` offset (right, forward, up) in heading frame, horizon level.
  - L140-145 `mount(P, offset=(1.8,-1,.6), look=(0,12,0), lens=18)` rigid to body, world rolls (POV/wing cam).
  - L147-159 `orbit(P, radius, az, el, f0, f1, lens=28, heading_relative=True, aim_offset)` az 0 = behind, 90 = right, 180 = front; radius may be (r0, r1); eased.
  - L161-172 `catch(cam_pos, P, lead=.25, headroom=0, lens=35, roll_with=0)` operator shot; lead in seconds (velocity *30 hard-coded fps), sideways component only, capped at .35*distance.
  - L174-175 `static(pos, aim, lens=24, roll=0)`.
  - L177-180 `push(pos, aim, f0, rate=.0025)` returns a POSITION function (use as static's pos), "0.15-0.35 %/f on holds, 0.6 %/f on punch words".
- L183-249 `class Shot(scene, cam, f0, f1, fps=30)`:
  - `add(f_start, rig, blend=24)` sorted segments, smootherstep cross-blend (blend 0 = hard cut, "avoid: CB wants fewer cuts").
  - `shake(f_hit, amp=1, frames=7)` kick ~3 px at 720p per unit, sign flips every frame.
  - `roll(f_a, f_b, deg)` eased dutch roll ("4-8 deg over >= 18 f; action up to ~17").
  - `eval(f)` blends rigs.
  - `bake(aim_lag=0, fstop=5.6)`: enables DOF, critically-damped spring on aim (4 substeps) if aim_lag>0, builds camera quaternion, adds roll + kicks (vfov from 24 mm sensor height: atan(12/lens)), keys location, rotation_quaternion, lens, dof.focus_distance every frame; sets LINEAR interpolation only if `action.fcurves` exists (L244 - on Blender 5 layered actions this attribute may be absent, so interpolation silently stays Bezier; harmless with per-frame keys). Returns speed report dict: peaks, frames, rot_speed_p50/p90/max (px/f at 720x1280), turning_pct (>=2 px/f), note "Measure the render with cine_stats.py" (S/tools? - see other notes for cine_stats.py existence).
- L251-257 `motion_blur(scene, shutter=.5)` EEVEE motion blur, steps 2 (try/except for version differences).
Risk notes: no destructive operations, no file I/O. Shot.eval always evaluates the first segment, so frames before its f_start still get a camera. `fps` is used only for aim_lag; catch() hard-codes 30 fps. loop_path's f_end is unused.

---
## templates/bridge/ (LEGACY - SKILL.md L363 moved "the bridge pipeline, its look values and targets, the look-match loop, Remotion gotchas" to references/skill_legacy/SKILL_legacy_2026-11-09.md; L317 "no Remotion in this pipeline"; L361 Remotion/rick-shorts legacy)
FRAMEWORK: **Remotion** (`remotion`: AbsoluteFill, delayRender/continueRender, getInputProps, useCurrentFrame, staticFile) + **@remotion/three** (ThreeCanvas) + **@react-three/fiber** (useThree) + **@react-three/postprocessing** (EffectComposer) + **postprocessing** (Effect/Pass, "postprocessing 6.37" per grade.ts L6) + **three** (GLTFLoader, BufferGeometryUtils). TypeScript/React, renders in a browser (WebGL). No package.json in this folder.
What it is: the full source of an earlier original 67 s short "The Bridge That Fell for a Song" (Bridge.tsx L1): marching soldiers break a suspension bridge by marching in step; flat 2D card characters in a 3D toon world. TOTAL 2025 frames at 30 fps (story.ts L5-6).
IT CANNOT BUILD AS SHIPPED: world.ts L9 imports `./toon` (Pen, fxSign) and L13 imports `./cast` (Pool, Actor, Fx, stage, snapFx, splashFx, creakFx, SIGN_AT, SU_SWING); neither toon.ts nor cast.ts is anywhere in the bundle. Also needs a Remotion project, the GLB "kit" (Kenney CC0 models) loaded by world.ts loadKit via staticFile, and voice timings (~/bridge-short/voice/words.json, comment only story.ts L1). Many comments cite references/reports/*.md (depth.md, motion.md, outlines.md, grade.md, camera_census.md, lighting.md) and scripts/grade.py / fit2.py / emit_ts.py.
Reusable ideas inside it: per-frame deterministic camera keys with smootherstep glides + cuts + 7-frame impact kicks (story.ts), multi-target park-travel-park camera (aim.ts), screen-space ink outline pass (ink.ts), thin-lens DOF gather (lensblur.ts), fitted colour grade as a shader (grade.ts), two-tone toon lighting patch for three.js Lambert materials (shade.ts), lit character-card shader (cardshade.ts).

### bridge/Bridge.tsx (116 lines) - Remotion composition root
- L1-8 header: post chain InkPass -> lens blur pre + main (thin-lens DOF per shot) -> [bloom (emissive only) + NEUTRAL tone mapping + grade] MSAA 4. All pixel sizes specified at 1080x1920 and scaled with output size ("stills at --scale 0.5 and the 1440x2560 final match"). Crossfades by stacking a second canvas; hook ends on a 4-frame white flash.
- L23 `export const BRIDGE_FRAMES = TOTAL`.
- L26-27 PostToggles from Remotion inputProps `{ post: { ink, lens, pre, bloom, grade, grain } }` (grain off by default).
- L32-38 `makeBloom()` BloomEffect ADD, intensity .5, threshold 1.0, smoothing .2, mipmapBlur, levels 6, radius .6; mip chain size forced to 1920-high basis.
- L42-47 `useKit()` delayRender("bridge kit") until world.loadKit() resolves.
- L49-92 `Inner({id, kit})`: World(kit), fx = InkPass, LensBlur(maxCoC 24, nearScale 1.2), bloom, ToneMapping NEUTRAL, GradeEffect(GRADES.day), Grain(.025, 1.5 px); per frame `world.update(id, f, cam, scene)` returns look target; noInkFallback; DOF focus = distance along view axis to dofAt(f).focus or the target; gradeFor(shot light); grain seed = f.
- L95 dpr override via inputProps post.dpr (test stills).
- L96-103 `ShotView` ThreeCanvas 1080x1920, shadows, antialias false, powerPreference high-performance, camera fov 40 near .2 far 1500.
- L105-116 `export BridgeShort` background #cfe3f2, layersAt(f) crossfade layers, white flash [1,.75,.45,.2] at FLASH_AT.

### bridge/aim.ts (67 lines) - multi-target camera moves (pure TS, no imports)
- L1-18 rationale: CB 2026-11-05 asked "how you handle continious camera movement to different objects"; reference: 17 % of uncut takes travel between two parks, takes 2.1 s median; PARK must be dead still, arrival uses smootherstep (zero vel + accel).
- L19 `V3`; L22 `Station {pos, look, dwell, fov?}`; L25 `sm` smootherstep; L26 `mix3`.
- L29-30 `stationFrames(st, travel)` total length.
- L37-59 `stationAt(st, travel, f)` -> {pos, look, fov}: exact hold during dwell, smootherstep travel; throws on empty list.
- L66-67 `aimAt(from, targets[{at, dwell}], travel, f)` aim-only version (body fixed).
- Not imported by any other bridge file (standalone helper).

### bridge/cardshade.ts (85 lines) - lit character card material (three onBeforeCompile patch)
- Constants L12-15: GRAD_K 5.5 (head gradient), GRAD_KB 1.6 (torso), TINT_K .55. Card UV zones assume a 600x1000 design card: chin v .58, head centre v .69.
- L19-59 GLSL CARD: scene tint (luma-normalised), bright floor uCharShade where shadowed (sunVis from LFB), side gradient toward the sun (head vs torso), lavender far side, slight top lift; golden-only inner warm rim ~2 px (skin/torso detection by colour tests, rgb .95,.52,.16).
- L61-64 DECL uniforms; L64 `CARD_K` (uGain 1.03, uNorm .7, uPx .5 "set per draw in cast.ts" - cast.ts missing).
- L67-78 `cardShade(m: MeshLambertMaterial)`: kills emissive, replaces lights_fragment_begin with LFB and the outgoingLight line; cache key "card9".
- L81-85 `blobMaterial(map)` multiply-blend ground contact shadow.
- Fragile: string-replaces three.js shader chunk text (breaks if three changes; shade.ts L25 throws on mismatch for LFB only).

### bridge/lights.ts (63 lines) - light/look presets (data only)
- L6-14 type LightPreset: az/el (CAMERA-RELATIVE sun, frozen per shot: az 0 = backlight, +90 screen right), lit/shade/lift linear multipliers, lambert, sideK, term, charTint, charShade, charGrad, bodyGrad, sideTint, blob, actorShadow, sky top/hor/skyCurve, fog/fogNear/fogFar, sunDisc, sunCol/sunI, hemisphere sky/ground/hemiI, shadow bias/normalBias.
- L15-34 LIGHTS.day (az 75, el 48, sunI 2.8, fog 25-300) and LIGHTS.golden (az 6, el 7, sunI 5.5, fog 50-380, actorShadow true).
- L38-63 WorldLook / LOOK: 5-stop sky gradients by elevation, water near/mid/far/crest/trough/glint/shade, cloud lit/mid/shade, bounce, sat (day 1.08, golden 1.1). Colours are on-screen targets pre-inverted through shade.untone.

### bridge/shade.ts (77 lines) - two-tone world lighting + tone-map inversion
- L7-12 `TONE` uniforms (uLitCol 1.5/1.44/1.32, uShadeCol .6/.58/.86, uShadeLift, uLambert .35, uSideK .84, uTerm .2, uBounce, uSat 1).
- L14-17 `CHAR` card uniforms.
- L21-25 `LFB` = three's lights_fragment_begin patched so the directional light 0 shadow visibility is captured as `sunVis`; L25 throws Error("shade.ts: three lights_fragment_begin changed") if the patch fails (three version lock).
- L27-43 GLSL TWO_TONE: albedo x mix(shadeCol, litCol, sunVis * smoothstep(0, uTerm, N.L)) x sky factor, + bounce, + lift; indirect diffuse zeroed.
- L47-57 `twoTone(m, liftK=1)` Lambert/Phong -> two-tone (cache key "twoTone5_<liftK>").
- L63-77 `neutral()` reimplements three's PBR-Neutral curve; `untone(target)` 60-iteration fixed-point inverse so self-lit sky/fog/river hit an on-screen colour.

### bridge/grade.ts (179 lines) - colour grade Effect (postprocessing)
- L1-14 header: "references/grade/GradeEffect.ts (reports/grade.md) verbatim" + presets; mirrors scripts/grade.py (not in this folder). Steps: 7-knot monotone cubic Hermite RGB curve at x = 0,.1,.25,.5,.75,.9,1; saturation per shadows/mids/highlights; 3-way split-tone (Cb, Cr offsets); vignette k*(smoothstep(r0,1,r)); `amount` blend. Works in display-referred sRGB after tone mapping.
- L18-65 GLSL; L68-71 `tintRGB(cb, cr)` BT.709 basis; L74-85 `KX`, `monoTangents` (Fritsch-Carlson).
- L87-92 GradeParams. L95-112 GRADE_DAY / GRADE_GOLDEN (fitted "by scripts/fit2.py, written by scripts/emit_ts.py" to the OLD unlit stills). L157-168 GRADE_DAY2 / GRADE_GOLDEN2 (round-2 gentle S-curves, WORLD agent 2026-10-31) - these are the ones used: L169 GRADES = {day: DAY2, golden: GOLDEN2}.
- L114-150 `class GradeEffect(p, amount=1)` with `set(p, q?, t)` blend and `amount` getter/setter.
- L173 GRADE_STRENGTH day 1, golden 1 (comment L170-172 says .65/.45 were the measured fit - comment and value disagree).
- L175-179 `gradeFor(fx, light)`.

### bridge/lensblur.ts (139 lines) - thin-lens DOF + film grain Effects
- L1-12 header: CoC px at 1080x1920 = cInf * |1 - focus/depth|, x nearScale in front, clamp maxCoC; two gather passes (pre 16 taps over .29 CoC, main 64-tap Vogel disc + 32 near-field taps); no noise, no flicker.
- L16-68 GLSL (uses getViewZ/readDepth: needs EffectAttribute.DEPTH). L70-72 PRE/MAIN stage constants.
- L74-91 `LensBlurEffect({maxCoC 24, nearScale 1.2, stage})` with focus/cInf accessors. L94-104 `class LensBlur` holds pre + main.
- L112-128 grain GLSL (PCG hash with frame seed, deterministic, less in blacks/whites, 2.2 gamma approx). L130-139 `GrainEffect({amount .025, cellPx 1.5})`. Uses `uint` ops: needs WebGL2.

### bridge/ink.ts (393 lines) - screen-space ink outline Pass
- L1-24 header: re-render WORLD only (layer 0) into a normal+coverage+depth target; edge mask from signed 2nd difference of 1/z (silhouettes, near side only) + creases (normal angle 35->50 deg, concave .7); widths 5.1 px at 6 m -> 3.3 px at 90 m (at 1080x1920, scaled by height/1920), opacity to .95, fade 150-450 m, fog-tinted ink x.3; 3x3 tent AA composite in display gamma; measured EW figures in a toy scene.
- L29 `NOINK = 3` layer for cards/sky/clouds/smoke. L31-47 InkOptions; L49-56 DEF (color #030303).
- L58-91 FS_VERT, NORMAL_VERT/FRAG (alpha-test cut-out copied per object). L93-183 MASK_FRAG (RMAX 9 px loop, 4 directions). L185-211 COMP_FRAG (debug 1 = mask, 2 = normals). L213-219 COPY_FRAG.
- L221-376 `class InkPass extends Pass(scene, camera, options)`: enables NOINK on camera, needsSwap false, needsDepthTexture; render targets rt (HalfFloat + DepthTexture), maskRT, tmpRT; `set(options)` live tuning; `setDepthTexture`; `setSize` (pxScale = height/1920); `render()` saves/restores autoClear, layers, overrideMaterial, background, shadowMap.autoUpdate, clear colour; `dispose()`.
- L382-393 `noInkFallback(root)` puts sprites/points/lines, meshes with customDepthMaterial, depthWrite-false or alpha-tested Basic materials on NOINK. Safe every frame.

### bridge/story.ts (348 lines) - timeline, story physics, camera, DOF, foreground props
- Constants L5-13: FPS 30, TOTAL 2025, D0 6.0 (deck height), HALF 27 (towers +-27 m), FILES 4 x-positions, ROW_GAP 1.3, COUNT 74 soldiers, PARK [70, D0, -75].
- L15-25 clamp01, smooth (smoothstep), easeOut, lin (piecewise-linear).
- Story physics L28-40: front(tau) z of front row (1.6 m/s), marchPhase 1 Hz, SNAP 34.62 s, DROP0 36.35, DROP1 36.95, amp(tau) bounce envelope, stomp, shapeZ (cosine deck mode), dropW, dropU, DROP_H 6.6, BridgeState, deckY.
- L43-62 Light "day"|"golden"; Crowd kinds; SHOTS 1-15 with frame ranges a..b, light, crowd, tau mapping, towns flag.
- L64 XFADE crossfade lengths {9:6, 11:8, 12:8, 13:8, 14:8, 15:8}; L65 FLASH_AT 130. L67 shotAt; L69-75 layersAt.
- L77-86 bridgeState(id, t).
- Camera L89-130 (grammar: symmetric smootherstep glides 18-40 f, reframes > half frame or 40 % zoom are cuts, push-ins .15-.35 %/f, .6 %/f punch for ~35 f, rolls 4-8 deg over >= 18 f): Cam/Key types, glide, mix, run(keys, f), pushK(f, f0, rate, punch, n), dolly, zoom, rolled.
- L133-137 ANCHOR, snapEnd(snap). L141-196 per-shot framings S1a..S15c (S15c crane = quadratic Bezier CRANE). L198-262 CAMS keys per shot (comments tie keys to spoken words), CAMS[10] = CAMS[9].
- L266-274 KICKS at SNAP, DROP1, 59.79, 60.33, 61.69 s; kickAt(t) 7-frame alternating sign decay. L275-282 camAt(id, f) applies kick as look offset (~3 px at 720p per unit) + roll .004. L284-288 keyEnd.
- L296-327 Dof table (cInf px per shot, focus = eyes/boots of front row or fixed point); dofAt; L329-332 focusAt.
- L338-348 FOREGROUND framing props (cart 1735-1770, plant_bushDetailed 1411-1620).

### bridge/build.ts (703 lines) - static scenery builders (three)
- L10 `Kit = Record<string, Object3D>`; L11 `V`.
- L14-30 `lam(key, make)` cached two-tone Lambert; key "chainHD" becomes a Phong slate-iron material flagged in CHAIN_MATS. L33-46 GREENS/RECOLOR, `toLambert` converts Kenney GLB materials to two-tone Lambert.
- L49-85 `f32`, `quad`, `tri`, `boxGeo(min, max, tile, bottom)`.
- L88-116 `class Batch` (add geometry per material, addObject, build -> one merged static mesh per material).
- L121-138 chain link template (LNS 16 x LNR 6). L140-236 `class Strand(n, w, h, mat, tile, cast)`: box-section tube rebuilt along a polyline each frame, or up to 440 interlocking links for chain materials; `set(pts)`.
- L240-255 sight-line `Ray` list and `inTheWay` box test (props that would block a shot are skipped).
- L261-366 cartoon vegetation: VEG map (Kenney names -> round/fat/tall/cone/bush/hedge), leafTex canvas textures, lobe spheres, tapered trunk, rounded-box hedge, `addVeg`.
- L372-422 painted cloth banner (bannerTex canvas, folded swallow-tail geometry, `bannerProp`).
- L425-445 `prop(b, kit, name, x, y, z, h, yaw)` (banner/veg/Kenney with sight test). L449-471 `kitClone(kit, name, h)` (no sight test, used for FOREGROUND).
- L474-513 house STYLES (8 palettes), `roofMat`, `house(b, x, z, yaw, w, d, h, si, y=D0)`. L517-555 `houseDetail` (plinth, cornices, sills, lintels, door step/hood, chimney cap/pot).
- L558-581 canvas textures chapelTex, clockTex, `flagTex` (St George's cross, "England, 1831").
- L584-586 zones inPark/inMill/inChurch. L588-703 `buildTown(root, kit, rays)`: riverfront rows, main street, back rows, church + tower + spire + clock, mill + chimneys, hills, trees, lanterns, banners, stalls, carts, windmill, canoes, lilies, park with hedges/bushes/flowers/bench/lantern. Seeded rng(11): deterministic.
- Kenney kit names it expects: tree_oak, tree_default, tree_detailed, tree_fat, tree-high-round, tree, tree_cone, plant_bush*, hedge, lantern, banner-red/green, stall-red/green/bench, cart, windmill, canoe, lily_large, flower_redA/yellowA/purpleA.

### bridge/paint.ts (720 lines) - procedural canvas textures (browser Canvas2D; `document.createElement("canvas")` L13)
- L5-8 `rng(seed)` Park-Miller. L9-23 `ctex(key, w, h, draw)` cached CanvasTexture (sRGB, anisotropy 8, repeat wrap; seed from key length + first char). L25-27 `rep(t, x, y)`. L28 pick, L29 INKL ink colour. L33-38 `jit()` per-tile HSL jitter.
- Old 512 px painters L40-205: grass, cobble, stone(key, cols), planks, beam, water, bed, roof(col), brickCol/dim L126-135, brick, chainTex, facade(key, wm, hm, opts) at 48 px/m.
- HD painters L207-720 ("textures.md 5.1, from compare/textures/proto/paint_recipe.ts"): helpers wrapX, wrap2, rr, blotch, grain, nail (L214-261); `planksHD` 2048 = 2x2 m, 8 boards, nails, knots, seams (L269-316); `beamHD` 1024x512 (L320-340); STONE_PAL + `stoneHD(key)` ashlar 1024/2048 with bevels, speckles, cracks, grime (L349-415); `cobbleHD` 2048 shown at repeat .5 (L420-464); `roofHD(col, slate)` (L469-493); `grassHD` 1024 = 4 m (L498-520); `facadeHD(key, wm, hm, opts)` <=72 px/m, brick or plaster, timber, louvred shutters, blue-violet glass, curtains, glints, sills, arched door (L525-620); `waterMarks` DATA texture R crest / G trough / B glint, `waterNear` (28,5) / `waterFar` (220,30) (L630-658); CLOUD_DAY/CLOUD_GOLD + `cloudHD(seed, pal)` three-tone cloud sprite with blur filter (L665-692); `chainHD` fallback (L697-719).
- Comments carry many measured reference targets (L* / C* / px at 1080p) from the reference study.
- Browser-only (Canvas2D, `g.filter = blur(...)`); deterministic per key.

### bridge/world.ts (578 lines) - the whole scene, posed per frame
- Imports L4-14 incl. MISSING ./toon (Pen, fxSign) and ./cast (Pool, Actor, Fx, stage, snapFx, splashFx, creakFx, SIGN_AT, SU_SWING).
- L17-28 KENNEY list (26 names) + `loadKit()` GLTFLoader on `staticFile("bridge/kenney/<name>.glb")` (Remotion public/ folder; not in bundle); failures are swallowed (`.catch(() => [n, null])`), so missing GLBs silently vanish from the town.
- Bridge constants L31-43: NZ 121 deck samples (z -30..30 every .5 m), POSTS 41, HANG 35, CZ 73 chain samples, FLAGS 47, catY catenary, `chainY(z, b)`, BOLT, TOP 16.6.
- L45-50 beamBetween; L52-64 sun disc / halo textures; L67 SUN_SHOT per-shot sun overrides; L68-71 smokeTex (uses Pen from missing toon.ts).
- L74-86 `sightLines()` samples every camera of the film (every 2 frames, 5 rays) so buildTown skips houses/props that would block any shot.
- L90-326 `class World(kit)` constructor: sky sphere shader (5 stops by elevation), sun disc/halo sprites, hemi + sun (shadow map 4096) + fill lights, 9 cloud planes, static batch (grass, cobbled quays, embankment walls, copes, river bed, twin stone towers, anchorages with bolts, park swing frame + sand), `buildTown`, river mesh with patched Lambert water shader, dynamic deck top/side geometry, instanced posts/ribs/hangers/bunting, rail Strands (4), chain Strands (2), backstay Strands (4), bolt halves + eye, St George flags, chimney smoke planes, sign (fxSign from toon.ts), swing Actor (cast.ts), FOREGROUND kitClones.
- L329-344 `shotSun(id, s, L)` camera-relative sun frozen per shot (mean view direction, az/el).
- L346-347 actor/fx pools.
- L349-459 `update(id, f, cam, scene)`: camera from camAt (pos/look/roll/fov, near .2 far 1500); light rig (sun fit radius Rr = clamp(dist*1.15+7, 12, 95), golden >= 30), TONE/CHAR uniforms from LIGHTS; sky/fog untone; golden sun disc + halo; clouds face camera; river colours; foreground visibility; poseBridge; sign visible id >= 14; smoke drift; cast via stage() (cast.ts) with frustum culling, Pool textures, card yaw toward camera, legacy emissive tint; effect sprites (snap, splash, creak); returns focus point.
- L461-540 `poseBridge(b, t, tau, id)`: deck heights from deckY, normals from slope; posts/ribs/hangers/bunting instance matrices; rails and chains along chainY; backstays sag/drape/blend, snapped near-left stay whips, bolt halves fly ballistically (g 9.8) and land; flags wave.
- L543-559 WATER_DECL / WATER_COL GLSL (depression-angle colour gradient, near/far marks, drift .35 m/s along +x).
- L561 swingGeo (SU_SWING from cast.ts); L563-578 quadUp, wallQuad helpers.

---
## Unsafe / risky / broken (all three packages)
Nothing in any of these files makes a network call, reads an API key, installs anything, or shells out to the internet. bridge/world.ts loads local GLBs through Remotion staticFile only.
Destructive / overwrite:
- blender_look/from_lock.build(clear=True), lock2.build, build_density_v3.py: delete ALL objects in the open .blend first (intended for a fresh `blender -b --factory-startup` run; dangerous if run inside a scene someone is editing).
- paint_stage.py, paint_v2.py, paint_density.py: `__main__` rewrites tex/*.png in the template folder (overwrites the shipped textures).
- build_density_v3.py writes out/*.png, *_info.json and a saved .blend INTO templates/blender_look/out (writes inside the skill folder).
- make_v3.py: BROKEN (reads build_density.py, which is not in the bundle) and, if it ran, would overwrite build_density_v3.py.
Platform / hard-coded paths:
- examples/hero_harbour/r.py: hard-coded `C:\Program Files\Blender Foundation\Blender 5.2\blender.exe`; PowerShell busy check; Windows only.
- gpu_waiter.py: Windows only (PowerShell Get-CimInstance); runs an arbitrary command given on its own command line when the GPU is free; writes LOOK_WAITING.txt and a log into the episode folder.
- blender_cine/__init__.py docstring uses a Windows-style `r"...\\templates"` placeholder path (docstring only).
- EEVEE-only tricks (ShaderToRGB in materials.cloud_soft, toon_stage.get_toon): render wrong/flat in Cycles.
Missing referenced files:
- hero_harbour example: build.py (driver, defines the g dict), post_b.py, the BlenderKit library folder (../../library/blenderkit, "rowboat_tosh" asset) are all absent; post_toon.py expected beside r.py is in blender_look/ instead; R = ../.. points to the wrong folder from the bundle location. The example cannot run as shipped; it is a reading reference.
- measure_v3.py cites references/remeasure/3d_2026-11-08/scripts/look.py (absent; cited only).
- face_fix.py CLI derives the episode path from its own template location (wrong when run from templates/).
- blender_cine/cine.py `bake()` note says "Measure the render with cine_stats.py": cine_stats.py is not anywhere in the bundle. CINEMATOGRAPHY.md (skill root) does exist.
- bridge: toon.ts and cast.ts (imported by world.ts) are absent, Kenney GLBs (public/bridge/kenney/*.glb) are absent, no package.json; references/skill_legacy/SKILL_legacy_2026-11-09.md (named by SKILL.md L363 as the home of the bridge docs) is absent from the bundle. The bridge folder cannot compile or render as shipped.
Smaller issues / dead code:
- detail.py L48 dead line; hero_boat.py L73-77 no-op lines; hero_scene.py L62 no-op loop; lock2.py L217 `gone` unused; toon_stage hull_ink and scatter blade_mat bodies after early returns; post_toon.py has no `__main__` guard (runs on import).
- cine.py: `loop_path` takes f_end but never uses it; `catch()` hard-codes 30 fps for lead; `Shot.bake` sets LINEAR interpolation only when `action.fcurves` exists (on Blender 5 layered actions the camera keys may stay Bezier; harmless because every frame is keyed).
- bridge/grade.ts: comment says day .65 / golden .45 strengths but GRADE_STRENGTH is 1/1; GRADE_DAY/GRADE_GOLDEN are unused (GRADES uses the *2 presets).
- bridge/shade.ts and cardshade.ts patch three.js shader chunk text by string replace (tied to one three.js version; shade.ts throws if the chunk changed).
- bridge/lensblur.ts grain uses uint GLSL ops: WebGL2 required.

## Files covered
templates/blender_look/: __init__.py, look.py, materials.py, lights.py, cards.py, scatter.py, render.py, grade.py, toon_stage.py, detail.py, paint_stage.py, paint_v2.py, paint_density.py, post_toon.py, post_v3.py, empty_overlay.py, measure_v3.py, card_edge_shadow.py, face_fix.py, gpu_waiter.py, from_lock.py, lock2.py, make_v3.py, pbr_v3.txt, build_density_v3.py, aircraft.py - READ IN FULL.
- lock2.before_batch_remove_2026-11-12.py - DIFFED against lock2.py (3 hunks, recorded above).
- build_density_v3.py L148-280 vs pbr_v3.txt - DIFFED (identical).
- examples/hero_harbour/hero_boat.py, hero_scene.py, r.py, render_log.md - READ IN FULL.
- cards/*.png (5) - LISTED + VIEWED all 5 (contact sheet). tex/*.png (19) - LISTED (sizes) + VIEWED 6 (grass_tile2, mud_tile2, cobble_tile, straw_tile, moon, planks).
- __pycache__/*.pyc (13 + 2) - SKIPPED (bytecode); each has a matching .py.
templates/blender_cine/: __init__.py, cine.py - READ IN FULL.
templates/bridge/: Bridge.tsx, aim.ts, build.ts, cardshade.ts, grade.ts, ink.ts, lensblur.ts, lights.ts, paint.ts, shade.ts, story.ts, world.ts - READ IN FULL (output was read in width-limited chunks; a few very long lines were cut at 150-260 characters, only trailing parameters of draw calls, noted where it matters: none of the cut parts holds I/O or paths).
