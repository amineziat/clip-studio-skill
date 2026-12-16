# 13 - Images and character assets (reader 13)

Scope: every raster image in the skill root S, the character-views bundle (VG = views_golden, under
RicksClips_V1.1_2_character_views/RicksClips_Skill_V1.1/templates/vector2d_characters/) and the
character-sheets bundle (CS = RicksClips_V1.1_3_character_sheets/RicksClips_Skill_V1.1/templates/vector2d_characters/),
plus the one video bolt_test.mp4. Reading only; inventory made with my own script outside the bundle
(/home/user/rcscripts/inv.py, Python -I + PIL 13.0.0). Nothing in the bundle was run or changed.

## SUMMARY (filled in at the end, see bottom section "Final summary")
Flat 2D vector "egg-head stick figure" characters (thick ink outline, gradient shading, stick limbs, dot hands)
built from a parametric kit (13 body forms, 3 sizes, 74 hair, hats/helmets/masks/beards/accessories, 500 outfits,
long cloth, 4 views, stand + chair-sit) and placed as 2D cards into low-poly toon 3D scenes (Blender / three.js),
output 9:16. Images = design catalogues, golden turnarounds for regression, locked-look stills, textures/cards,
PBR/FX proofs, frame-check failure crops. FLAG: 8 images hold another creator's video frames (README says excluded).
Details per folder below; full summary at the bottom.

## Inventory method and global facts
- 285 raster images total (S 76, VG 175 = 52 loose + 80 _last_run + 43 in subfolders, CS 34) + 1 video. No SVG/GIF/WEBP anywhere in these trees.
- Every one of the 285 images carries a C2PA "Content Credentials" manifest (PNG `caBX` chunk / JPEG JUMBF) whose
  strings read: claim generator "Anthropic Files 1.0.0", action "com.anthropic.claude.provided", description
  "Claude provided this file...", signer "Anthropic Claude Content Signing" (Anthropic Content Credentials Root CA).
  i.e. the files passed through Claude's file-output system (the author made them in Claude sessions). The
  manifest differs per copy, which is why byte-md5 differs between copies that are pixel-identical.
  Consequence: use PIXEL hash, not file md5, to find duplicates.
- Pixel-identical duplicate groups: 51.
  * 44 pairs: each of the 44 loose VG turnaround PNGs (11 characters x 4 views) == its namesake in VG/_last_run/.
  * VG/_last_run/cast_goldrush_shopkeeper_{34,back,front,side} == cast_moonrakers_farmer_{same} (4 pairs; 66 KB files,
    differ from the 170 KB goldrush_shopkeeper/cast_shopkeeper ones).
  * tools/frame_checks/tests/{head_top,in_cowl,side_half}/cast/CAST_SHEET.png: 3 identical copies.
  * FAIL_body_side_chief_f00057.jpg identical in the 3 tests/*/out folders; FAIL_head_cut_chief_f00195.jpg identical in
    proof/s1_body + 3 tests/*/out (4 copies). proof/s1 copies differ slightly from proof/s1_body (re-encoded / redrawn).
- bolt_test.mp4 (S/templates/threejs_film/_pbr_test/v_bolt/bolt_test.mp4, NOT directly in _pbr_test/): ffprobe = h264,
  540x960 (9:16), yuv420p, 30 fps, 60 frames, 2.000 s, 288,461 bytes, ~1.15 Mb/s, no audio stream. md5 501153a2...

## Inventory tables (path | px | bytes | md5 first 10)

### S/references/look_locked  (4 files)
| file | px | bytes | md5 |
|---|---|---|---|
| night_airfield_approved.png | 1440x2560 | 3644185 | 4e311f1336 |
| night_camp_approved.png | 1440x2560 | 3516439 | d61759ff5f |
| stage1_airfield_approved.png | 1440x2560 | 3553248 | 62c70358d6 |
| stage1_camp_approved.png | 1440x2560 | 3107202 | 58a2738c0c |

### S/templates/blender_look/cards  (5 files)
| file | px | bytes | md5 |
|---|---|---|---|
| crew.png | 1200x2000 | 183230 | 2031a8ea17 |
| nav.png | 1200x2000 | 182476 | 2a453c3393 |
| pilot.png | 1200x2000 | 175778 | e4927aa540 |
| sentry.png | 1200x2000 | 240937 | 929d250a1a |
| sentry_up.png | 1200x2000 | 256333 | 266d2fa657 |

### S/templates/blender_look/tex  (19 files)
| file | px | bytes | md5 |
|---|---|---|---|
| brick_tile.png | 2048x2048 | 126339 | 89d8554cb8 |
| burlap.png | 512x512 | 263824 | 8b4d9c5924 |
| canvas.png | 1024x1024 | 39489 | bca67ad9e2 |
| cirrus.png | 2048x512 | 371621 | 08177a5849 |
| cobble_tile.png | 2048x2048 | 669069 | 19dbc873ba |
| deck_tile.png | 2048x2048 | 133193 | e385f1ff90 |
| drum.png | 512x512 | 31256 | 6867d4f794 |
| grass_field.png | 2048x2048 | 908298 | 401cf1702f |
| grass_tile.png | 1024x1024 | 184509 | 6b203093e7 |
| grass_tile2.png | 2048x2048 | 2684777 | 65f9db7aa2 |
| ground_camp.png | 2048x2048 | 2707714 | 52256dc233 |
| moon.png | 1024x1024 | 94240 | 76498fa8c4 |
| mud_tile.png | 1024x1024 | 100390 | 07225a7930 |
| mud_tile2.png | 2048x2048 | 1074721 | daf83faa34 |
| planks.png | 512x512 | 9217 | 075e37b23e |
| plaster_tile.png | 2048x2048 | 635298 | 480acf0eb6 |
| roof_tile.png | 2048x2048 | 316481 | 471fa60339 |
| straw_tile.png | 2048x2048 | 3129320 | c1f860c935 |
| water_tile.png | 2048x2048 | 1246702 | 4d8438bee7 |

### S/templates/threejs_film/_pbr_test  (3 files)
| file | px | bytes | md5 |
|---|---|---|---|
| before_after.jpg | 1600x1422 | 250292 | be8d2b86b2 |
| clouds_fix_before_after.jpg | 1600x4266 | 738176 | 19bfb270bc |
| storm_fix_sheet.jpg | 1600x5688 | 946166 | 05a2e31f32 |

### S/templates/threejs_film/_pbr_test/stills_fix  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1645737 | de4bcfbfab |

### S/templates/threejs_film/_pbr_test/stills_off  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 481867 | cbcbb731d4 |

### S/templates/threejs_film/_pbr_test/stills_on  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1824520 | 964c53c502 |

### S/templates/threejs_film/_pbr_test/v_bolt  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| bolt_sheet.jpg | 1600x1482 | 291172 | 2b7cae3a2d |

### S/templates/threejs_film/_pbr_test/v_clear/stills_after  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1269677 | d85a5ada09 |

### S/templates/threejs_film/_pbr_test/v_clear/stills_before  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1250940 | 1f3f3b8bb4 |

### S/templates/threejs_film/_pbr_test/v_clear/stills_storm  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1261205 | 9c7b04e573 |

### S/templates/threejs_film/_pbr_test/v_dusk_up/stills_before  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1376685 | 352e1fa1dd |

### S/templates/threejs_film/_pbr_test/v_dusk_up/stills_storm  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1564013 | 73b2da878e |

### S/templates/threejs_film/_pbr_test/v_dusk_wide/stills_before  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1453485 | 115f3a3186 |

### S/templates/threejs_film/_pbr_test/v_dusk_wide/stills_storm  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1682340 | 0fafc9e70e |

### S/templates/threejs_film/_pbr_test/v_night/stills_after  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1244389 | 20c14f4b4f |

### S/templates/threejs_film/_pbr_test/v_night/stills_before  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1344427 | 479efb2070 |

### S/templates/threejs_film/_pbr_test/v_night/stills_storm  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| f_00000.png | 1080x1920 | 1445500 | d873b64ac8 |

### S/tools/frame_checks/proof/s1/frame_checks  (3 files)
| file | px | bytes | md5 |
|---|---|---|---|
| FAIL_body_side_chief_f00057.jpg | 400x400 | 31130 | 844df28642 |
| FAIL_body_side_chief_f00184.jpg | 400x400 | 30279 | 8e835decba |
| FAIL_head_cut_chief_f00195.jpg | 400x400 | 32120 | 8d9045b1e6 |

### S/tools/frame_checks/proof/s1_body/frame_checks  (3 files)
| file | px | bytes | md5 |
|---|---|---|---|
| FAIL_body_side_chief_f00057.jpg | 400x400 | 31002 | 333bb60a41 |
| FAIL_body_side_chief_f00184.jpg | 400x400 | 30221 | 3cc4804f9c |
| FAIL_head_cut_chief_f00195.jpg | 400x400 | 32061 | 6d401f2c1b |

### S/tools/frame_checks/tests/head_top/cast  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| CAST_SHEET.png | 2400x3080 | 1480707 | 5764f762e3 |

### S/tools/frame_checks/tests/head_top/out/frame_checks  (5 files)
| file | px | bytes | md5 |
|---|---|---|---|
| FAIL_body_side_chief_f00057.jpg | 400x400 | 31009 | f63af816ef |
| FAIL_body_side_chief_f00184.jpg | 400x400 | 30212 | 16f8e1a6a0 |
| FAIL_body_side_chief_f00331.jpg | 400x400 | 28835 | d28a6d7c54 |
| FAIL_head_cut_chief_f00195.jpg | 400x400 | 32061 | 5462d78fa2 |
| FAIL_head_cut_chief_f00330.jpg | 400x400 | 28595 | 7545355cd6 |

### S/tools/frame_checks/tests/in_cowl/cast  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| CAST_SHEET.png | 2400x3080 | 1480707 | bf9519d0cb |

### S/tools/frame_checks/tests/in_cowl/out/frame_checks  (12 files)
| file | px | bytes | md5 |
|---|---|---|---|
| FAIL_body_in_mesh_mathematician_f00000.jpg | 400x400 | 35106 | b316101e1e |
| FAIL_body_in_mesh_mathematician_f00031.jpg | 400x400 | 33731 | 14f711d6b9 |
| FAIL_body_in_mesh_mathematician_f00081.jpg | 400x400 | 31416 | a19143cfc6 |
| FAIL_body_in_mesh_mathematician_f00097.jpg | 400x400 | 32498 | d7d6da7e64 |
| FAIL_body_in_mesh_mathematician_f00144.jpg | 400x400 | 33398 | 2c09dc8225 |
| FAIL_body_side_chief_f00057.jpg | 400x400 | 31009 | ee35c5a44a |
| FAIL_body_side_chief_f00184.jpg | 400x400 | 30238 | dfa0f17222 |
| FAIL_face_covered_mathematician_f00000.jpg | 400x400 | 25948 | acc609b2d2 |
| FAIL_face_covered_mathematician_f00107.jpg | 400x400 | 25542 | 301b4beaf7 |
| FAIL_feet_mathematician_f00000.jpg | 400x400 | 34039 | ae330ececa |
| FAIL_feet_mathematician_f00111.jpg | 400x400 | 30601 | c47f0d593f |
| FAIL_head_cut_chief_f00195.jpg | 400x400 | 32061 | d41f55a5a7 |

### S/tools/frame_checks/tests/side_half/cast  (1 files)
| file | px | bytes | md5 |
|---|---|---|---|
| CAST_SHEET.png | 2400x3080 | 1480707 | 56694026fd |

### S/tools/frame_checks/tests/side_half/out/frame_checks  (5 files)
| file | px | bytes | md5 |
|---|---|---|---|
| FAIL_body_side_chief_f00057.jpg | 400x400 | 31009 | f5cbdb679e |
| FAIL_body_side_chief_f00184.jpg | 400x400 | 30238 | fd03d2c7d4 |
| FAIL_body_side_chief_f00244.jpg | 400x400 | 34458 | a80ab76b8f |
| FAIL_head_cut_chief_f00195.jpg | 400x400 | 32061 | ad88a9ce28 |
| FAIL_head_cut_chief_f00269.jpg | 400x400 | 33453 | 17467f8415 |

### VG:views_golden  (52 files)
| file | px | bytes | md5 |
|---|---|---|---|
| APPROVED_character_views_v5.png | 1600x3510 | 648217 | db53e7dff5 |
| APPROVED_character_views_v6.png | 1600x3810 | 463485 | abbaeaaf07 |
| APPROVED_character_views_v7.png | 1600x3810 | 522491 | cc4f151ef1 |
| APPROVED_character_views_v8.png | 1600x3810 | 543137 | 5b11e95fa6 |
| APPROVED_character_views_v9.png | 1600x3810 | 546454 | cc01ba2bb3 |
| _added_sheet.png | 1600x810 | 152959 | 7e5c8ecc14 |
| _last_sheet.png | 1600x8310 | 1496854 | e281282d6b |
| dad_34.png | 800x1500 | 72422 | 74f3c006c6 |
| dad_back.png | 800x1500 | 70435 | 4018adfb8d |
| dad_front.png | 800x1500 | 71690 | 3651477fa3 |
| dad_side.png | 800x1500 | 71792 | 8842a673c5 |
| goldrush_chipseller_34.png | 800x1500 | 117070 | 33474ab19e |
| goldrush_chipseller_back.png | 800x1500 | 94101 | 533f5cfc89 |
| goldrush_chipseller_front.png | 800x1500 | 116946 | e3af8ab8e4 |
| goldrush_chipseller_side.png | 800x1500 | 109208 | 21d4b2d3bd |
| goldrush_clerk_34.png | 800x1500 | 107369 | a6db039704 |
| goldrush_clerk_back.png | 800x1500 | 100030 | 769ff8b10d |
| goldrush_clerk_front.png | 800x1500 | 105825 | 7ac7aae8a6 |
| goldrush_clerk_side.png | 800x1500 | 97564 | a343440fc1 |
| goldrush_customer_34.png | 800x1500 | 133858 | 6ab1006cf8 |
| goldrush_customer_back.png | 800x1500 | 109200 | 91852acbaa |
| goldrush_customer_front.png | 800x1500 | 133945 | fc70c8cd8d |
| goldrush_customer_side.png | 800x1500 | 112733 | c49691d0e7 |
| goldrush_miner_34.png | 800x1500 | 167477 | 120a683d11 |
| goldrush_miner_back.png | 800x1500 | 155768 | 6c6b11c518 |
| goldrush_miner_front.png | 800x1500 | 167788 | 462edcd2b0 |
| goldrush_miner_side.png | 800x1500 | 153834 | 795ddcf093 |
| goldrush_rival_34.png | 800x1500 | 188834 | e3392057f0 |
| goldrush_rival_back.png | 800x1500 | 184294 | 9d006a74a4 |
| goldrush_rival_front.png | 800x1500 | 188726 | 78f4a2c173 |
| goldrush_rival_side.png | 800x1500 | 179824 | 2abe27ced3 |
| goldrush_shopkeeper_34.png | 800x1500 | 173438 | d39177b148 |
| goldrush_shopkeeper_back.png | 800x1500 | 151875 | 68aad9b17c |
| goldrush_shopkeeper_front.png | 800x1500 | 171968 | 95c2421406 |
| goldrush_shopkeeper_side.png | 800x1500 | 156710 | a5079727e0 |
| head_fit_before_after.png | 3273x586 | 662637 | 7acc618ac0 |
| inspector_34.png | 800x1500 | 131582 | ef9c2a7036 |
| inspector_back.png | 800x1500 | 76870 | cfc1fa671a |
| inspector_front.png | 800x1500 | 131572 | 040f467d2f |
| inspector_side.png | 800x1500 | 132218 | 10f5163398 |
| jack_34.png | 800x1500 | 73027 | 9e45666c50 |
| jack_back.png | 800x1500 | 68122 | eb1ee31d6b |
| jack_front.png | 800x1500 | 71696 | 9d484ff4b9 |
| jack_side.png | 800x1500 | 68304 | 1f20c95946 |
| lady_34.png | 800x1500 | 97147 | ca5cf9fa9a |
| lady_back.png | 800x1500 | 87772 | afb6304e75 |
| lady_front.png | 800x1500 | 95994 | d8a58f61b2 |
| lady_side.png | 800x1500 | 89092 | e4ebae048b |
| stationmaster_34.png | 800x1500 | 108316 | 4eb0d300ff |
| stationmaster_back.png | 800x1500 | 85153 | 0a2fc93cbd |
| stationmaster_front.png | 800x1500 | 107161 | 9c30f64282 |
| stationmaster_side.png | 800x1500 | 98788 | f95df9b1de |

### VG:views_golden/_last_run  (80 files)
| file | px | bytes | md5 |
|---|---|---|---|
| cast_chipseller_34.png | 800x1500 | 119680 | 01aabf2184 |
| cast_chipseller_back.png | 800x1500 | 95209 | b8994652a3 |
| cast_chipseller_front.png | 800x1500 | 119237 | d53f9344ef |
| cast_chipseller_side.png | 800x1500 | 107453 | 947a7d93d0 |
| cast_clerk_34.png | 800x1500 | 108248 | 43c6a21c1e |
| cast_clerk_back.png | 800x1500 | 99933 | 271a816e83 |
| cast_clerk_front.png | 800x1500 | 105687 | 1f13c31f7c |
| cast_clerk_side.png | 800x1500 | 95941 | 5d7b85130e |
| cast_customer_34.png | 800x1500 | 132204 | 40059046b3 |
| cast_customer_back.png | 800x1500 | 107734 | 6d662aaa22 |
| cast_customer_front.png | 800x1500 | 132092 | a3a7768294 |
| cast_customer_side.png | 800x1500 | 111568 | 6d8a24ea19 |
| cast_farmer_34.png | 800x1500 | 166213 | 285e758717 |
| cast_farmer_back.png | 800x1500 | 143193 | 1bffa6dee7 |
| cast_farmer_front.png | 800x1500 | 164568 | e0cb5c6b2c |
| cast_farmer_side.png | 800x1500 | 153775 | b8961d9e15 |
| cast_goldrush_shopkeeper_34.png | 800x1500 | 66410 | 770a0d5df7 |
| cast_goldrush_shopkeeper_back.png | 800x1500 | 60402 | f218deaa17 |
| cast_goldrush_shopkeeper_front.png | 800x1500 | 65675 | ebf60cb9e3 |
| cast_goldrush_shopkeeper_side.png | 800x1500 | 63696 | 7a0f446704 |
| cast_miner_34.png | 800x1500 | 168720 | 465b689dd3 |
| cast_miner_back.png | 800x1500 | 156688 | 856ce94db0 |
| cast_miner_front.png | 800x1500 | 166110 | b39bf4a352 |
| cast_miner_side.png | 800x1500 | 150057 | a66ba0e32c |
| cast_moonrakers_farmer_34.png | 800x1500 | 66410 | bea47e8cef |
| cast_moonrakers_farmer_back.png | 800x1500 | 60402 | fba36db83f |
| cast_moonrakers_farmer_front.png | 800x1500 | 65675 | 4bfcc44766 |
| cast_moonrakers_farmer_side.png | 800x1500 | 63696 | 528effa0dc |
| cast_rival_34.png | 800x1500 | 187772 | f44aee288d |
| cast_rival_back.png | 800x1500 | 181587 | 0b794c8fe3 |
| cast_rival_front.png | 800x1500 | 186051 | 4e120ce827 |
| cast_rival_side.png | 800x1500 | 176124 | 89d034611e |
| cast_shopkeeper_34.png | 800x1500 | 174014 | 01c37cd0af |
| cast_shopkeeper_back.png | 800x1500 | 151015 | ccd68ec978 |
| cast_shopkeeper_front.png | 800x1500 | 171146 | be3fc0a676 |
| cast_shopkeeper_side.png | 800x1500 | 153306 | deec1114ef |
| dad_34.png | 800x1500 | 72422 | 6a53bda4cd |
| dad_back.png | 800x1500 | 70435 | 7c76461c04 |
| dad_front.png | 800x1500 | 71690 | 3542d07e9e |
| dad_side.png | 800x1500 | 71792 | 1bacc9920e |
| goldrush_chipseller_34.png | 800x1500 | 117070 | 4e3243ed0d |
| goldrush_chipseller_back.png | 800x1500 | 94101 | 9384ffd3ec |
| goldrush_chipseller_front.png | 800x1500 | 116946 | e9bf000f69 |
| goldrush_chipseller_side.png | 800x1500 | 109208 | 50c6079f13 |
| goldrush_clerk_34.png | 800x1500 | 107369 | e362cf7928 |
| goldrush_clerk_back.png | 800x1500 | 100030 | 3fa2ae05ad |
| goldrush_clerk_front.png | 800x1500 | 105825 | 2d1352d737 |
| goldrush_clerk_side.png | 800x1500 | 97564 | d0ce50790a |
| goldrush_customer_34.png | 800x1500 | 133858 | 4f84cedd8c |
| goldrush_customer_back.png | 800x1500 | 109200 | 849a623a9a |
| goldrush_customer_front.png | 800x1500 | 133945 | c0c7357d92 |
| goldrush_customer_side.png | 800x1500 | 112733 | 37f70b3fcc |
| goldrush_miner_34.png | 800x1500 | 167477 | 80cce86328 |
| goldrush_miner_back.png | 800x1500 | 155768 | 590874165d |
| goldrush_miner_front.png | 800x1500 | 167788 | b3b07442ac |
| goldrush_miner_side.png | 800x1500 | 153834 | 8bf3c1e5a3 |
| goldrush_rival_34.png | 800x1500 | 188834 | 8dab8ca0fd |
| goldrush_rival_back.png | 800x1500 | 184294 | e2e59ce448 |
| goldrush_rival_front.png | 800x1500 | 188726 | c73167e98d |
| goldrush_rival_side.png | 800x1500 | 179824 | 9bac096404 |
| goldrush_shopkeeper_34.png | 800x1500 | 173438 | 29ae2c78a2 |
| goldrush_shopkeeper_back.png | 800x1500 | 151875 | 74190a8f36 |
| goldrush_shopkeeper_front.png | 800x1500 | 171968 | df2ce3d252 |
| goldrush_shopkeeper_side.png | 800x1500 | 156710 | d3ba625f2b |
| inspector_34.png | 800x1500 | 131582 | 7cc6f18d08 |
| inspector_back.png | 800x1500 | 76870 | 0afe1921fa |
| inspector_front.png | 800x1500 | 131572 | 4070d54040 |
| inspector_side.png | 800x1500 | 132218 | 7cd7bf966d |
| jack_34.png | 800x1500 | 73027 | 024db49a26 |
| jack_back.png | 800x1500 | 68122 | 24c6a35ffc |
| jack_front.png | 800x1500 | 71696 | 1df07af899 |
| jack_side.png | 800x1500 | 68304 | 319c8360c1 |
| lady_34.png | 800x1500 | 97147 | bd850d3eb3 |
| lady_back.png | 800x1500 | 87772 | 8748cdf81e |
| lady_front.png | 800x1500 | 95994 | 84256e4453 |
| lady_side.png | 800x1500 | 89092 | ad90dfd067 |
| stationmaster_34.png | 800x1500 | 108316 | 098fbc26a6 |
| stationmaster_back.png | 800x1500 | 85153 | 5847289424 |
| stationmaster_front.png | 800x1500 | 107161 | ead3d77f5a |
| stationmaster_side.png | 800x1500 | 98788 | 9252d9324a |

### VG:views_golden/face_gear  (5 files)
| file | px | bytes | md5 |
|---|---|---|---|
| APPROVED_beards_moustaches.png | 2472x1816 | 1182311 | 872cb4d6ea |
| APPROVED_combined_characters.png | 2472x616 | 571598 | df1fc0244d |
| APPROVED_face_accessories.png | 2472x1816 | 1002721 | 9e424ad8c7 |
| APPROVED_tattoos_face_paint.png | 2472x2116 | 1317375 | 156f689c43 |
| REF_beards_beside_rick.jpg | 1793x926 | 253945 | cd7880717f |

### VG:views_golden/hair_v2  (4 files)
| file | px | bytes | md5 |
|---|---|---|---|
| APPROVED_hair_closeup_v2.png | 1360x1366 | 461058 | 7888cc96b8 |
| APPROVED_hair_head_pieces_hats_v2.png | 2352x1136 | 743303 | abbf28e630 |
| APPROVED_hair_library_32_styles_v2.png | 2352x2256 | 1427441 | 69defa2891 |
| REF_rick_hair_closeups.jpg | 2100x900 | 183805 | d59f033bb1 |

### VG:views_golden/hair_v4_gear  (5 files)
| file | px | bytes | md5 |
|---|---|---|---|
| APPROVED_hair_v3_28_ages_eras_cultures.png | 2352x1976 | 1192243 | eee380fd08 |
| APPROVED_hair_v4_14_modern.png | 2352x1136 | 701102 | 2739834478 |
| APPROVED_helmets_18.png | 2336x1696 | 1115592 | f47cd0c62e |
| APPROVED_masks_13.png | 2336x1416 | 997078 | c79f99b502 |
| REF_helmets_beside_rick.jpg | 1517x746 | 253911 | 8018aa3d52 |

### VG:views_golden/head_wear  (6 files)
| file | px | bytes | md5 |
|---|---|---|---|
| APPROVED_hats_34.png | 2024x1606 | 961604 | 73fa71c501 |
| APPROVED_hats_closeup.jpg | 2036x1561 | 411658 | 172f9c6011 |
| APPROVED_head_pieces_16.png | 2472x936 | 619348 | 47ef9238e7 |
| REF_hats_beside_rick.jpg | 2358x836 | 278560 | 5208fe88ae |
| hat_colours_mix_match.png | 1432x516 | 192049 | 562b683df6 |
| hats_v4_no_brim_shadow.jpg | 3032x1076 | 660140 | 89c4ed3417 |

### VG:views_golden/limbs_v13  (3 files)
| file | px | bytes | md5 |
|---|---|---|---|
| APPROVED_chair_sit_4_views.png | 1600x1540 | 219053 | b5872bd5e8 |
| APPROVED_rick_vs_ours_chair_cheer.png | 1633x1440 | 1387021 | 390043a9e3 |
| REF_rick_cashier_seated.jpg | 1080x2316 | 987957 | d54f32d69c |

### VG:views_golden/long_cloth  (4 files)
| file | px | bytes | md5 |
|---|---|---|---|
| APPROVED_long_cloth_all_forms.png | 2780x2980 | 1094545 | eca7d539a3 |
| APPROVED_long_cloth_doctor_knight_emperor.png | 2160x2020 | 492309 | 56f11f4e11 |
| APPROVED_long_cloth_standard_lengths.png | 2298x1500 | 315755 | 4dbb3ce87e |
| REF_rick_cart_general_robe.jpg | 540x960 | 66696 | 9be299524e |

### VG:views_golden/outfits  (8 files)
| file | px | bytes | md5 |
|---|---|---|---|
| APPROVED_outfits_001_050.jpg | 2606x1778 | 1046633 | 4c33cd4099 |
| APPROVED_outfits_051_100.jpg | 2606x1778 | 986649 | 7963f20fff |
| APPROVED_views_sizes_vs_rick.jpg | 3020x1857 | 902006 | 90b3482d34 |
| outfits_101_200_plain.jpg | 2606x3548 | 1831220 | 239a2febeb |
| outfits_201_300_modern_jobs.jpg | 2606x3548 | 1816073 | 5efaea603d |
| outfits_301_400_cultures_history.jpg | 2606x3548 | 2055433 | 545ed0dec0 |
| outfits_401_500_costumes.jpg | 2606x3548 | 1905106 | 23864d90da |
| outfits_500_views_sizes.jpg | 3636x1004 | 859611 | 834b8c4158 |

### VG:views_golden/outfits/three_sizes  (5 files)
| file | px | bytes | md5 |
|---|---|---|---|
| outfits_001_100_three_sizes.jpg | 4906x2748 | 2947981 | cb3993f694 |
| outfits_101_200_three_sizes.jpg | 4906x2748 | 2883760 | 0ffd0949ea |
| outfits_201_300_three_sizes.jpg | 4906x2748 | 2870334 | 554eaad91d |
| outfits_301_400_three_sizes.jpg | 4906x2748 | 3184392 | 0db8cafed5 |
| outfits_401_500_three_sizes.jpg | 4906x2748 | 2960227 | 284836d8de |

### VG:views_golden/standard_body  (3 files)
| file | px | bytes | md5 |
|---|---|---|---|
| APPROVED_four_body_sizes.png | 2304x3723 | 849457 | b9a3cfbd97 |
| APPROVED_standard_body_plain_back.png | 2708x2608 | 690954 | b6331617a6 |
| APPROVED_three_body_sizes.png | 1755x3723 | 889156 | cd5e876143 |

### CS:faces_png  (4 files)
| file | px | bytes | md5 |
|---|---|---|---|
| faces_monster.png | 2820x1260 | 875312 | ac2d0cd654 |
| faces_teen.png | 2820x1260 | 803282 | f5a43f6f2e |
| faces_villain.png | 2820x1260 | 792977 | 1f2f975f2b |
| new_body_forms_toddler_teen_brute_ghost.png | 2960x1380 | 656624 | e9922f3a49 |

### CS:sheets_png  (15 files)
| file | px | bytes | md5 |
|---|---|---|---|
| sheet01_ancient_world.png | 2600x3000 | 1365991 | 109837ed43 |
| sheet02_old_asia.png | 2600x3000 | 1434826 | d6e316e6f3 |
| sheet03_medieval_renaissance.png | 2600x3000 | 1576616 | ca9174f85c |
| sheet04_famous_figures.png | 2600x3000 | 1378944 | 6e566e5325 |
| sheet05_pirates_wild_west.png | 2600x3000 | 1434434 | ba86b97af7 |
| sheet06_jobs_1.png | 2600x3000 | 1448773 | ae85ea7c8b |
| sheet07_jobs_2.png | 2600x3000 | 1457981 | f33b183e10 |
| sheet08_20th_century.png | 2600x3000 | 1472795 | 39b239668c |
| sheet09_sports_showbiz.png | 2600x3000 | 1467996 | 11a519ab2c |
| sheet10_world_cultures.png | 2600x3000 | 1660121 | 63dbf2059d |
| sheet11_fantasy_weird.png | 2600x3000 | 1448162 | 2fa3acd2a2 |
| sheet12_babies_toddlers_kids.png | 2600x3000 | 1306965 | 70dfff5ec5 |
| sheet13_teens_parents_grandparents.png | 2600x3000 | 1319147 | fb8a8b9b77 |
| sheet14_villains.png | 2600x3000 | 1551713 | 98222aca68 |
| sheet15_monsters.png | 2600x3000 | 1492956 | 6538d59bd6 |

### CS:sheets_png/three_sizes  (15 files)
| file | px | bytes | md5 |
|---|---|---|---|
| sheet01_ancient_world_sizes.jpg | 3140x3220 | 950445 | 61c1e4ea06 |
| sheet02_old_asia_sizes.jpg | 3140x3220 | 926861 | 3e50a235ab |
| sheet03_medieval_renaissance_sizes.jpg | 3140x3220 | 959561 | e408e405ea |
| sheet04_famous_figures_sizes.jpg | 3140x3220 | 816931 | 638b337a56 |
| sheet05_pirates_wild_west_sizes.jpg | 3140x3220 | 873426 | 4fb38f5686 |
| sheet06_jobs_1_sizes.jpg | 3140x3220 | 965809 | 518905ab2d |
| sheet07_jobs_2_sizes.jpg | 3140x3220 | 896612 | 9fa9729e4a |
| sheet08_20th_century_sizes.jpg | 3140x3220 | 912523 | 69856a2aa5 |
| sheet09_sports_showbiz_sizes.jpg | 3140x3220 | 934672 | ba911f28ee |
| sheet10_world_cultures_sizes.jpg | 3140x3220 | 1056109 | 46a04981e9 |
| sheet11_fantasy_weird_sizes.jpg | 3140x3220 | 933633 | da5c230b27 |
| sheet12_babies_toddlers_kids_sizes.jpg | 3140x3220 | 858395 | acdf75e0ed |
| sheet13_teens_parents_grandparents_sizes.jpg | 3140x3220 | 891515 | 004c1afbeb |
| sheet14_villains_sizes.jpg | 3140x3220 | 902140 | a7ffacad17 |
| sheet15_monsters_sizes.jpg | 3140x3220 | 947847 | dc920e5a0a |

---------------------------------------------------------------------------------------------------
## CS/faces_png (4 files, all VIEWED)
Common style for the whole character system (confirmed on every sheet below): flat 2D vector "stick-figure" cartoon on a
warm off-white/beige background (~#E8E4DA); thick dark-brown/black hand-drawn-looking outline (slightly wobbly ink line);
soft radial/linear gradient shading inside fills (not cel-flat: heads go white->light grey/lilac toward an edge, clothes
have a darker side); big round/egg-shaped head, no neck; thin black single-stroke stick legs and arms ending in small
round dot "hands"/flat foot ovals; clothes are a rounded torso "sack" shape. Comic lettering (onomatopoeia) and
emoji-style accents (sweat drops, sparkles, steam puffs, hearts, motion lines) float around heads. Label under each
item in plain bold sans-serif.

- faces_monster.png 2820x1260 - expression/face library, 12 heads in 2 rows x 6, labelled: roar (blue, fangs, "RAWR!"),
  cyclops (purple, horn, one green eye), patchwork (green zombie with stitches, "uhh"), booo (white ghost, "BOOO!"),
  goblin (green, pointed ears, "hehe"), troll (grey, tusks, flies), blob (teal, 3 eyes, tentacles, "glrbl"),
  skull ("clatter"), swamp (green slime, "blub"), werewolf (brown spiky fur, "GRRR"), demon (red, horns, "heh"),
  shy (lilac, little horns, blush, "..."). Heads only, no bodies. Each monster has its own skin colour/shape add-ons.
- faces_teen.png 2820x1260 - 12 teen expressions on the standard white head: cringe ("CRINGE"), whatever (eye-roll arrow,
  "whatever", "pfff"), phoneZombie (blue-lit face, "scroll scroll", battery "1%"), bracesGrin, sulk (rain cloud, "hmph"),
  mortified (red face, "MOM, STOP!"), smugOk (OK hand, "ok"), hype ("LET'S GOOO!"), crush (heart eyes, "senpai"),
  deadpan ("..."), ugh ("UGHHHH", tongue out), selfie (peace sign, "#nofilter"). Some include a floating white glove hand.
- faces_villain.png 2820x1260 - 12 villain expressions: laugh ("MWAHAHA! HA HA", fangs), scheme (steepled hands, "hmm..."),
  sneer ("tch."), maniac (bloodshot eyes, "hee hee"), coldStare (shadowed top half, red glowing eyes, "..."),
  fury (purple, lightning, "GRRRR"), gloat ("heh."), whisper (half-shadow, hand to mouth, "psst...", "shh"),
  twitch ("twitch", anger mark), curses ("CURSES!", shaking fist, storm puffs), greedy ($ coin eyes, drooling, "hehe"),
  fakeAngel (halo + devil horns, "who, me?").
- new_body_forms_toddler_teen_brute_ghost.png 2960x1380 - BODY-FORM line-up, 7 full-body figures on one ground line
  with soft floor shadows, labelled: toddler (tiny, overalls, "?"), teen (hoodie slouch) (purple hoodie, flat stare),
  teen girl (hair bun, school skirt, eye-roll arrow, "ugh"), brute (hunched) (huge green torso, long arms with
  ball fists, red angry head, steam), ghost (floats, no legs) (sheet body, wavy hem, arms up), kid (yellow star
  shirt, star eyes), standard (locked) (grey buttoned tunic, neutral face - the locked base body all others vary from).
  Shows height/proportion differences: toddler ~1/3 of standard height; kid ~2/3; brute widest.

---------------------------------------------------------------------------------------------------
## CS/sheets_png (15 cast sheets, 2600x3000 each)
Shared layout of every sheet: title top-left "Cast sheet NN: <Theme>"; 10 full-body characters in 2 rows of 5, all
front-facing (one view only), standing on a thin grey ground line with soft oval floor shadow, name label under each;
characters carry an expression + props + floating lettering; bottom strip (lighter background) = 10 small dark
mauve-grey silhouettes of the same 10 characters in order, captioned "far-away silhouette check" (bottom-right) - a
readability test that each character is recognisable from its outline at small size. Body forms vary per character
(standard tall stick body, wide round "barrel" body, short kid body, long robe/cape to floor). Same ink-outline +
gradient vector style as faces_png.

- sheet01_ancient_world.png - VIEWED. Pharaoh (nemes headdress, crook), Nile Queen (black bob, ankh, "hm~"), Roman Emperor
  (laurel, toga, purple sash, huge grin), Centurion (red crest helmet, scutum shield, red angry face, steam), Philosopher
  (white beard, scroll, "huh?" + ??), Spartan (crested bronze helmet, round shield with lambda, spear, long red cape),
  Viking (horned helmet, orange braided beard, axe, round wide body), Gladiator (wide-brim bronze helmet w/ horns, sword,
  nervous blue face), Mummy (bandage-wrapped, X eyes, little ghost on head), Eagle Warrior (eagle-head helmet with feathers,
  round shield, macuahuitl club).
- sheet02_old_asia.png - VIEWED. Samurai (kabuto with horns, red lamellar armour, katana), Ninja (all black, shuriken, sweat
  drop), Geisha (blue kimono, umbrella, flowers, wink), Chinese Emperor (mianguan bead-curtain hat, yellow dragon robe,
  shark-tooth grin, dark-purple face), Mongol Archer (red/fur hat, bow, quiver), Shaolin Monk (bald, staff, short kid-size
  body), Sumo (topknot, huge white body, mawashi), Maharaja (orange turban with jewel+feather, moustache, sword), Terracotta
  Warrior (stone grey face, spear, tile armour), Joseon Scholar (gat hat, white hanbok, fan, "hmph").
- sheet03_medieval_renaissance.png - VIEWED. Knight (plumed helmet, shield, sword, scared face), King (crown, ermine cape,
  sceptre, turkey leg), Renaissance Queen (red curls, ruff collar, rose), Princess (pink hennin cone hat with veil),
  Jester (3-point hat with bells, harlequin diamonds, "HA HA"), Friar (tonsure, brown habit, book, asleep "zZ"),
  Witch (pointed hat, broom, potion, "KE KE"), Blacksmith (bandana, pixel sunglasses, hammer, anvil), Plague Doctor (beak
  mask, top hat, long black coat to the floor, cane), Outlaw Archer (green Robin-Hood hat, longbow, wink, hearts).
- sheet04_famous_figures.png - VIEWED. Real historical people as caricatures: Napoleon (bicorne, short body, dark face with
  shark grin), Albert Einstein (white hair, moustache, chalkboard "E=mc2"), Abraham Lincoln (very tall stovepipe hat,
  beard, black coat), Leonardo da Vinci (beret, long white beard, palette, crying), William Shakespeare (ruff, skull,
  quill), Queen Victoria (crown, veil, black dress), Ludwig van Beethoven (spiky grey hair, red angry face, baton, music
  notes), Marie Curie (bun, glowing green flask, "EEEE!"), Nikola Tesla (pixel sunglasses, tesla coil with lightning),
  Christopher Columbus (feathered hat, telescope, map, wide blue body).
- sheet05_pirates_wild_west.png - VIEWED. Pirate Captain (tricorn skull hat, eyepatch, parrot, hook hand, wide body, "HA"),
  Pirate Lass (bandana, cutlass, long hair), Sailor (short body, green seasick face, life ring), Musketeer (feathered hat,
  blue tabard with cross, rapier, very tall thin body), Redcoat (bearskin hat, red coat, musket), Cowboy (lasso, plaid
  shirt, big grin), Sheriff (star badge, moustache, revolver), Outlaw (red bandana mask, "WANTED $500" poster, long
  coat), Gold Prospector ($ eyes, pickaxe, gold pan), Saloon Singer (yellow curls, feathers, pink dress, fan).
- sheet06_jobs_1.png - VIEWED. Doctor (head mirror, $ eyes, "BILL $999,999"), Nurse (cap, giant syringe, "tee hee"), Chef
  (tall toque, moustache, ladle, wide body), Firefighter ("7" helmet, hose, pixel sunglasses), Police Officer (cap, whistle,
  donut), Construction Worker (hard hat, hi-vis, jackhammer, dust), Scientist (goggles, wild hair, flasks, "HA"),
  Teacher (bun, glasses, pointer, chalkboard "2+2="), Mail Carrier (pith helmet, letters flying, dog "GRR" biting),
  Farmer (straw hat, overalls, pitchfork, chicken "bawk!").
- sheet07_jobs_2.png - VIEWED. Astronaut (glass helmet, flag with planet, star eyes), Airline Pilot (winged cap, aviators,
  suitcase), Judge (huge white wig, gavel "ORDER!", "hmph"), Businessman (red angry face, phone "SELL!!", briefcase),
  Programmer (hoodie, headphones, laptop, "{ }", mug "MORE", asleep "zZ"), Barista (beanie, apron, latte, "mhm."),
  Mechanic (green cap, giant wrench, name tag "GUS", wide body), Plumber (green sick face, plunger, tool belt),
  Dentist (mask, drill "BZZZ", giant tooth, "hmhm~"), Lifeguard ("GUARD" red top, life ring, whistle, pixel shades).
- sheet08_20th_century.png - VIEWED. 1920s Flapper, 1920s Gangster (fedora, pinstripe, violin case, dark face shark grin),
  WWII Aviator (leather cap, goggles, scarf), 1950s Greaser (tall pompadour, comb), 1960s Hippie (flower crown, heart
  glasses, tie-dye, peace sign), 1970s Disco (afro, disco ball, purple shirt, wide body), 1980s Aerobics (headband,
  dumbbell, "EEEE!"), 1980s Punk (green mohawk, short body, leather jacket), 1990s Hip-Hop (backwards cap, boombox,
  gold chain), 2010s Influencer (selfie stick, ring light, "99+" likes bubble).
- sheet09_sports_showbiz.png - VIEWED. Boxer (gloves, champion belt, purple robe), Soccer Player ("10", ball on head, short
  body), Basketball Player ("7", ball spinning on finger, very tall), Ballerina (tutu, tiara), Magician (tall top hat with
  rabbit, wand, cape, "KE KE"), Clown (rainbow afro, red nose, polka dots, wide body), Rock Star (KISS-like star face paint,
  long black hair, flying-V guitar), DJ (headphones, turntable deck), Opera Singer (horned Valkyrie helmet, braids, long
  red gown), Luchador (blue mask, champion belt, cape, flexing).
- sheet10_world_cultures.png - VIEWED. Highland Piper (tam, kilt, bagpipes, red face), Mariachi (sombrero, guitar, pixel
  shades, moustache), Bavarian (feathered hat, lederhosen, pretzel, heart eyes, wide body), Dutch Girl (winged cap, braids,
  tulips, clogs on ground), Babushka (headscarf, matryoshka dolls), Desert Traveller (red-check keffiyeh, long robe to
  floor, coffee dallah pot), Hawaiian (flower crown, grass skirt, ukulele, short body), Arctic Hunter (fur parka hood,
  harpoon, fish), Indian Bride (red veil/dupatta, tikka), Greek Fisherman (fisherman cap, striped shirt, big fish).
- sheet11_fantasy_weird.png - VIEWED. Wizard (star hat, white beard, orb staff, monocle), Vampire (high-collar red cape,
  dark face, fangs), Zombie (green, torn clothes, flies), Robot Butler (square TV-monitor head with antenna, tux, cloche
  tray), Alien Tourist (antennae, star eyes, camera, UFO), Mad Scientist (goggles, flask, lightning, "HA"), Fairy (wings,
  flower crown, wand), Superhero (orange mask, chevron emblem, purple cape), Cyber Hacker (pink mohawk, neon visor,
  keyboard with cables), Time Traveller (steampunk top hat with goggles, gears, pocket watch, "??").
- sheet12_babies_toddlers_kids.png - VIEWED. Note: characters are small (kid/toddler bodies), with lots of empty space above
  row 1. Towel Hero (towel cape, goggles, plunger), Newborn (in stork bundle, crying, "waah"), First Day of School (red
  face behind giant backpack), Toddler Princess (crown, wand, tutu, "hmph!"), Cookie Scout (beret, stack of cookie boxes,
  sash), Meltdown Toddler (red, "NO!", dropped ice cream), Jump Rope Girl (orange braids, jump rope arc "whoosh",
  "EEEE!"), Rattle Baby (giant rattle "shake shake!", bow), Science Fair Kid (erupting volcano, glue), Dino Toddler (dinosaur
  onesie, "RAWR!").
- sheet13_teens_parents_grandparents.png - VIEWED. Gamer (headset, controller, braces, "LET'S GOOO!"), Skater (beanie,
  skateboard, OK hand "ok"), Goth Teen (purple streak, bat wings, "..."), Cheerleader (pompoms, ponytail, braces), Band Kid
  (sousaphone, red face "MOM, STOP!"), BBQ Dad (cap, pixel shades, spatula, flipping steak, checkered apron), Soccer Mom
  (visor "MOM", "GO!" pennant, orange slices, "!!!"), New Dad (baby carrier, coffee, exhausted "zZ"), Knitting Grandma
  (curls, knitting very long scarf, yarn ball), Fishing Grandpa (bucket hat, fishing rod, fish, crying tears).
  Re-uses teen expressions from faces_teen.png (hype, smugOk, deadpan, bracesGrin, mortified).
- sheet14_villains.png - VIEWED. Dark Lord (horned helm, red glowing eyes in shadow, spiked armour, cape, sword), Evil Queen
  (crown, high collar, orb sceptre, "mhm~"), Railway Villain (top hat, twirled moustache, rope, cape, "heh."), Mob Boss
  (fedora, cigar, pinstripe, wide body, steepled hands "hmm..."), Burglar (beanie, mask, $ eyes, loot bag, striped shirt),
  Cat Burglar (cat-ear mask, grappling hook, diamond), Henchman (huge black-suit torso, tiny head, briefcase, "tch."),
  Evil Sorcerer (hood, skull staff, green fire, maniac face "hee hee"), Snake-Oil Swindler (bowler, coat lined with
  bottles, whisper "psst...", "shh"), Robot Overlord (robot claw arm holding globe, "MWAHAHA! HA HA"). Re-uses villain
  expressions from faces_villain.png.
- sheet15_monsters.png - VIEWED. Werewolf (plaid shirt torn, tail, "GRRR"), Chained Ghost (floating sheet, lantern,
  ball-and-chain, "BOOO!", no legs), Cyclops (club, wide body), Skeleton (bone ribcage body, trumpet "DOOT", "clatter"),
  Swamp Creature (lily pad hat with frog, "blub"), Yeti (huge white fur body, long arms, "RAWR!"), Goblin (crown, loot sack,
  coins, "hehe"), Patchwork Creature (patchwork quilt body, giant needle, "uhh"), Imp (small red devil, trident, bat
  wings, tail, "heh"), Sea-Monster Fisherman (3-eyed teal tentacle face, rain hat, rod, "glrb"). Heads match faces_monster.png.

## CS/sheets_png/three_sizes (15 files, 3140x3220 JPG)
Same 15 sheets, same titles, same 10 characters each in the same order, same props/lettering and same "far-away
silhouette check" strip - redrawn on a NEWER body system ("three sizes"). Differences seen vs sheets_png (compared
side by side for 01, 04, 06, 12, 14):
- Heads are bigger relative to bodies; bodies are rounder/chunkier "bean/sack" torsos; legs are shorter.
- Feet are drawn as small splayed angled feet ("/ \" toes-out) instead of flat horizontal ovals.
- Body height is snapped to a few size classes (short e.g. Napoleon/Philosopher/kids; medium most; large e.g. Spartan,
  Dark Lord, Beethoven, Columbus wide) instead of the very tall/thin variety of the old sheets (e.g. Lincoln, Musketeer,
  Basketball Player were extra tall before).
- Tinted mood skins are mostly gone: Centurion and Beethoven red angry faces became white faces with the same
  expression; Napoleon keeps a white face (old version had a dark purple shaded face). Skin is the standard white.
- Robes/capes still reach the floor; arms still thin strokes with round dot hands.
VIEWED: sheet01_ancient_world_sizes, sheet04_famous_figures_sizes, sheet06_jobs_1_sizes,
sheet12_babies_toddlers_kids_sizes, sheet14_villains_sizes. INVENTORIED ONLY: the other 10 (02,03,05,07,08,09,10,11,13,15).
Interpretation (from the images only): sheets_png = earlier design pass; three_sizes = the same cast conformed to the
later standard body with three body sizes (see VG standard_body/APPROVED_three_body_sizes.png below).

---------------------------------------------------------------------------------------------------
## VG views_golden - loose files (52) and _last_run (80)
WHAT THEY ARE: 4-view TURNAROUNDS of the in-film 2D character rig: every character rendered at Front, 3/4, Side,
Back, each view a separate 800x1500 PNG (portrait ~1:1.875) on a flat light blue-grey background (~#CED8E6), character
standing centred near the bottom, idle pose, arms down with round dot hands, neutral/"bored" face. Naming
<character>_<front|34|side|back>.png. Style = the same ink-outline vector style as the cast sheets, but on the LATER
body system (chunky bean torso, big head, short legs, angled feet in front/3-4/back, both feet pointing one way in Side).
Side view = head shifted to profile (face features moved to one side, hair covers the back of head, cap peak points
sideways); Back view = no face, hair/hat back, coat back details (seams, suspender Y, bow at waist). No nose except
on "jack". Because the folder is called views_golden and the composite sheets are "APPROVED_..._vN", these act as
approved GOLDEN REFERENCES for a regression check of the character-view renderer (_last_run = the latest automatic run
to compare against goldens; 44 of its files are pixel-identical to the loose goldens, see duplicates above).

Characters in the loose set (11 x 4 views = 44 PNG):
- stationmaster - navy peaked cap with gold band+star badge, grey hair, grey moustache, navy uniform with red waistcoat
  and gold buttons. (VIEWED stationmaster_side)
- inspector - the top-hat "Railway Villain" (black top hat red band, twirled moustache, toothy grin, sparkles, "heh."
  lettering kept in every view, coil of rope, black cape with red lining; back view shows cape). (VIEWED inspector_34)
- lady - brown hair with bun, teal polka-dot dress with pink belt/bow. (VIEWED lady_back)
- dad - plain standard man: big white head, blue shirt, brown belt, khaki trousers band. (VIEWED dad_front)
- jack - small (child-height) creature/character in fur-trimmed parka hood with blue cap, pink snout/muzzle, tail with
  ball end (monkey-like). (VIEWED jack_side)
- goldrush_chipseller (black hair, glasses, black zip jacket), goldrush_clerk (dark hair, pencil behind ear, striped
  shirt, brown apron/satchel), goldrush_customer (black bob with green clip, cream cable-knit cardigan, satchel, navy
  skirt), goldrush_miner (wide brown hat, curly hair, big brown beard, red shirt with suspenders, tin cup at belt),
  goldrush_rival (striped nightcap, orange curls, cream shirt, suspenders), goldrush_shopkeeper (black top hat with pencil,
  dark hair, green waistcoat, bow tie). All 24 VIEWED via my own contact sheet (/home/user/rcscripts/cs_goldrush.png,
  made outside the bundle); goldrush_miner_back also opened directly.

Composite sheets (loose):
- APPROVED_character_views_v5.png 1600x3510 - grid: column headers "Front | 3/4 | Side | Back", rows = jack, stationmaster,
  inspector, lady, dad (5 rows). Older body: flat oval feet. VIEWED.
- APPROVED_character_views_v6/v7/v8.png 1600x3810 - same 5 characters, order stationmaster, inspector, lady, dad, jack;
  feet now angled; in v6/v7 jack's side/back views are wrong (side still shows face frontal, back shows the face), fixed in
  v8 (proper profile with snout, back of hood). VIEWED (montage /home/user/rcscripts/views_v5_8.png).
- APPROVED_character_views_v9.png 1600x3810 - final approved 5-character turnaround (same as v8 visually). VIEWED.
- _last_sheet.png 1600x8310 - 11 rows x 4 views: stationmaster, inspector, lady, dad, jack, then the 6 goldrush characters
  (shopkeeper, clerk, miner, rival, chipseller, customer). VIEWED (downscaled).
- _added_sheet.png 1600x810 - one row "Front 3/4 Side Back" of goldrush_customer (newest addition). VIEWED.
- head_fit_before_after.png 3273x586 - QA comparison, rows "BEFORE" / "AFTER", 9 cells each with front+side mini views:
  Full beard (beard: full), Long beard (beard: long), Mutton chops (beard: muttonChops), Santa beard (beard: santa),
  knight / moto / astronaut / football / diver (each labelled "hair: Buzz cut + helmet: <name>"). Shows head-gear/beard fit
  corrections (beard edges, helmet size around head). The labels reveal parameter names: beard ids full, long,
  muttonChops, santa; helmet ids knight, moto, astronaut, football, diver; hair id "Buzz cut". VIEWED.

_last_run (80 PNG, 800x1500): the 44 loose-golden names again (pixel-identical) + 9 "cast_*" names x 4 views = 36:
cast_chipseller, cast_clerk, cast_customer, cast_miner, cast_rival, cast_shopkeeper (same looks as the goldrush ones but
re-rendered: byte sizes differ slightly, NOT pixel-identical to goldrush_*), cast_farmer (NEW: straw hat with blue feather,
brown curls, stubble, beige laced smock, pocket), and cast_goldrush_shopkeeper == cast_moonrakers_farmer (pixel-identical):
the bare DEFAULT standard character (plain grey buttoned tunic, no hair/hat) - looks like a cast name that did not resolve
to a design and fell back to the default body. VIEWED: contact sheet of all 36 cast_* (/home/user/rcscripts/cs_lastrun.png),
plus direct opens of cast_moonrakers_farmer_34, cast_farmer_side. The 44 duplicates: INVENTORIED (pixel hash) - not
re-opened since identical to viewed goldens.

## VG REF_* files = frames from the OTHER creator's videos (flag) - all 5 VIEWED
These are reference comparisons "theirs vs ours". The top/left parts are screen grabs of another creator's published
Shorts (channel handle visible in one: "@RicksClips3000"). They show what the skill imitates: 2D white-egg-head
stick characters (thick dark outline, gradient-shaded clothes, stick limbs, dot hands) composited INTO fully 3D-rendered,
lit environments (stone castle walls, grass, wooden cart, tiled floors, ship deck, office with ceiling lamps) with
big white bold burned-in captions (single words like "So", "something,", "a door", "Are we").
- face_gear/REF_beards_beside_rick.jpg 1793x926 - top: 2 grabs (helmeted soldier with brown beard in front of grey stone
  wall; group of 4 medieval characters by a cart). Bottom: "Our full beard" (beard: full, front/34 with green soldier
  helmet) and "Our short beard + glasses" (beard: short, acc: roundGlasses).
- hair_v2/REF_rick_hair_closeups.jpg 2100x900 - 5 cropped grabs of hair close-ups (brown swoosh-quiff hair; side-part
  brown hair on pink wall; blue-lit character with caption "So"; brown helmet/bowl edge; orange curly hair + glasses on a
  light-blue face). No "ours" part.
- hair_v4_gear/REF_helmets_beside_rick.jpg 1517x746 - top: 3 grabs (full knight armour character by a shop with
  parchment sign; plumed helmet soldier; group scene with caption "something,"). Bottom: "Our knight helmet" (hair: Side
  part + helmet: knight), "Our soldier helmet" (hair: Buzz cut + helmet: soldier), "Our Roman helmet" (hair: Roman curls
  + helmet: roman) - front + side each.
- head_wear/REF_hats_beside_rick.jpg 2358x836 - left: grab of 2 pirates (red polka-dot bandana + striped shirt; tricorn
  with skull) on a ship at sunset with a glowing orb; right: "Ours: pirate bandana" (hair: Side part + hat:
  pirateBandana) and "Ours: tricorn" (hair: Long straight, middle part + hat: tricorn), front/34/side.
- limbs_v13/REF_rick_cashier_seated.jpg 1080x2316 - a PHONE SCREENSHOT of the YouTube Shorts app (status bar 10:19,
  "Shorts", Subscriptions/Live/Trends chips, like count 242K, 518 comments, channel "@RicksClips3000", title "Why
  Cashiers Keep Winning The Lottery", caption "a door"): brown-suited character seated on a red waiting-room chair,
  arms up cheering, 3D lottery-office set with "OUR WINNERS" wall and framed winner photos. Used as the pose reference
  for the seated pose.
- long_cloth/REF_rick_cart_general_robe.jpg 540x960 (9:16) - full video frame: soldier general in long blue studded
  robe/armour to the knees with red skirt, plumed helmet, beard, plus a second character with headband; 3D castle gate,
  tiger banners, grass, a wooden crate; caption "Are we".

## VG/face_gear (5 files, all VIEWED)
Library-catalogue grids: each cell = title (bold navy) + parameter line (small grey, e.g. "beard: full", "acc: monocle",
"marks: tear") + 3 white panels labelled "front", "34", "side" showing a bust of the standard character (blue-grey
shirt) wearing that item. Light grey-blue page background. These document the PARAMETER IDS of the face-gear system.
- APPROVED_beards_moustaches.png 2472x1816 - 24 cells. beard ids: full, short ("Short boxed"), long, wizard, viking
  ("Viking forked"), braided, santa, goatee, soulPatch, chinstrap, muttonChops, stubble, pharaoh ("Pharaoh false beard").
  stache ids: chevron, handlebar, walrus, pencil, horseshoe, fuManchu ("Long thin drooping"), dali ("Upturned needle"),
  imperial, bushy. Combos: "Goatee + handlebar" (beard: goatee, stache: handlebar), "Full beard + bushy".
- APPROVED_face_accessories.png 2472x1816 - 24 cells, acc ids: roundGlasses, squareGlasses, catEye, aviators, shutter3d
  ("3D glasses"), monocle, eyePatchMed ("Medical eye pad"), plaster, scar ("Cheek scar"), eyeScar, freckles, mole
  ("Beauty spot"), bindi, makeup, clownNose, pipe, lollipop, wheat ("Wheat straw"), pacifier, hoop ("Hoop earrings"),
  drops ("Drop earrings"), studs, earbuds, headset ("Headset mic").
- APPROVED_tattoos_face_paint.png 2472x2116 - 28 cells, marks ids. Tattoos: tear, anchor, stars, barbed, web, heart
  ("heart + arrow"), bolt, rose, barcode, tribal ("curved lines"), cross, thirteen ("13"). Paint: clown (+acc clownNose),
  mime, sugarSkull, tiger, fanFlag (Dutch-style flag stripes), warStripes, woad (blue half face), camo, kabuki, eyeBlack,
  blush ("rosy cheeks"), geisha, zombie (green skin), festival (glitter), holi, butterfly.
- APPROVED_combined_characters.png 2472x616 - 8 combined looks with front/34/side: Viking raider (beard viking, acc
  eyeScar, marks woad, horned helmet), Pirate captain (beard braided, stache handlebar, acc hoop+scar, marks anchor),
  Old professor (stache walrus, acc monocle, beard muttonChops), Punk drummer (acc studs+plaster, marks bolt+stars, beard
  soulPatch, pink mohawk), Jungle soldier (beard stubble, marks camo, acc wheat, helmet), Festival girl (acc hoop+makeup,
  marks festival), Samurai actor (marks kabuki, stache fuManchu), Football fan (marks fanFlag, beard short, acc
  squareGlasses). Shows several layers combine on one head and stay aligned in 3 views.
- REF_beards_beside_rick.jpg - see REF section (contains another creator's video frames).

## VG/limbs_v13 (3 files, all VIEWED)
- APPROVED_chair_sit_4_views.png 1600x1540 - pose test "sit_chair - front | 3/4 | side | back", 2 rows: the default grey
  tunic character and the blue-shirt "dad". Seated pose WITHOUT a chair drawn: front/3-4/back legs splay down at knees,
  side view shows thighs horizontal and shins vertical (L shape), hands on knees/thighs. Proves a pose system working in
  all 4 views.
- APPROVED_rick_vs_ours_chair_cheer.png 1633x1440 - side-by-side: LEFT = crop of the other creator's Short (same
  "@RicksClips3000 / Why Cashiers Keep Winning The Lottery / a door" frame, 3D lottery office); RIGHT = "ours": flat 2D
  recreation - yellow wall "OUR WINNERS", 4 framed placeholder portraits "$5,000 $25,000 $10,000 $50,000", teal stripe,
  speckled tile floor in perspective, red and teal chairs, blue-shirt character seated cheering both arms up, sparkles,
  blush, "o" mouth. Shows the skill reproduces the scene as flat vector, not 3D. Left half = another creator's frame (flag).
- REF_rick_cashier_seated.jpg - see REF section (phone screenshot of the other creator's Short).

## VG/hair_v2 (4 files, all VIEWED)
Same catalogue layout but panels are front / side / back (no 3/4) for the library; each cell titled with number + name
and a grey line of era/use hints.
- APPROVED_hair_library_32_styles_v2.png 2352x2256 - 32 hair styles: 1 Side part (1940s-today: office, police, dad),
  2 Bowl + cowlick (shop clerk, kid, nerd), 3 Swept spikes (teen, rebel, hero), 4 Short curls (soldier, farmer, ancient),
  5 Slicked back (1920s-50s gangster, banker, film star), 6 Buzz cut, 7 Pompadour (1950s greaser), 8 Mohawk (1980s punk),
  9 Bald + side tufts (grandpa, professor, king), 10 Comb-over, 11 Afro (1970s), 12 Mullet (1980s), 13 Samurai topknot,
  14 Roman curls, 15 Bowl cut (medieval page/monk), 16 Long wild hair (barbarian, castaway), 17 Shaved front + long braid
  (Qing China 1644-1912), 18 Locs, 19 Pinned-up 1900s updo (Marie Curie), 20 Neat low bun (nurse, teacher), 21 Long
  straight, middle part, 22 High ponytail, 23 Two braids, 24 Finger-wave bob (1920s), 25 Beehive (1960s), 26 Curly perm
  (1980s), 27 Long flowing waves (fairy, princess), 28 Blunt bob with bangs (ancient Egypt), 29 Pigtails, 30 Pixie cut,
  31 Shimada updo (geisha), 32 Double buns (old China). Every style has a proper back view (hair covers back of head, a
  white crescent of neck/chin shows at the bottom).
- APPROVED_hair_closeup_v2.png 1360x1366 - 6 enlarged front+side close-ups (Bowl + cowlick, Side part, Swept spikes, Curly
  perm, Pinned-up 1900s updo, Finger-wave bob) showing hair shading: gradient fill, lighter strand highlight strokes,
  thick outline, hair wraps around the head silhouette in side view.
- APPROVED_hair_head_pieces_hats_v2.png 2352x1136 - 16 combined looks (front/side/back) with "hair: X + Y" labels:
  Marie Curie 1900s (Pinned-up updo + barrette), Fairy (+ flower), 1970s hippie (+ headband), 1950s girl (High ponytail +
  bow), Greek philosopher (Roman curls + laurel), Geisha (Shimada updo + sticks), Shop clerk (Bowl + cowlick + pencil), WWII
  aviator kid (Swept spikes + goggles), Influencer (Pixie cut + shades), Egyptian queen (Blunt bob + tiara), Cart army
  soldier (Short curls + hat: helmet; "hair under helmet"), 1920s newsboy (Side part + hat: flatcap), 1920s painter
  (Finger-wave bob + hat: beret), Victorian gentleman (Slicked back + hat: tophat), Castaway (Long wild hair + hat: straw),
  Farm girl (Two braids + flower).
- REF_rick_hair_closeups.jpg - see REF section.

## VG/hair_v4_gear (5 files, all VIEWED)
- APPROVED_hair_v3_28_ages_eras_cultures.png 2352x1976 - 28 more hair styles (front/side/back): 1 Baby wisp, 2 Toddler
  curls, 3 Curtain bangs (1990s), 4 Side-swept long fringe (2000s emo), 5 Wild white hair (professor, wizard), 6 Grey curls
  + bun (grandma), 7 Thin grey side part (grandpa, judge), 8 Monk tonsure, 9 Victory rolls (1940s), 10 Long ringlets
  (1800s), 11 Feathered flicks (1970s), 12 Flat-top, 13 Mop-top (1960s), 14 Powdered wig (1700s), 15 Man bun, 16 Two-block
  cut (K-pop), 17 Afro puffs, 18 Cornrows, 19 Bantu knots, 20 Curly top + fade, 21 Long braids middle part (Native American
  Plains, Andes), 22 Viking side braids, 23 Joseon topknot, 24 Long braid with jasmine (India, Sri Lanka), 25 Hime cut,
  26 Loop braids (Mongolia), 27 Warrior topknot (Maori), 28 Crown braids (Mexico Frida-style, Ukraine, Alps).
- APPROVED_hair_v4_14_modern.png 2352x1136 - 14 modern styles: Quiff + fade, Textured crop, Slick-back undercut, Messy
  bun, Wolf cut, Sleek bob, Beach waves, Half-up top knot, Side shave + long sweep (teal), Box braids, Long natural curls,
  Long hair curtain bangs, Braided high ponytail, Split-dye bob. => hair library totals 32 + 28 + 14 = 74 styles.
- APPROVED_helmets_18.png 2336x1696 - 18 helmets, 4 views (front/34/side/back), label "hair: X + helmet: <id>": knight,
  greatHelm (Crusader great helm), viking, roman, spartan, kabuto, soldier, pilot (old-time, goggles), moto, bike, hardhat,
  fire ("7"), astronaut, football, diver, ninja, luchador, balaclava. Hair tucks under/peeks out correctly per view.
- APPROVED_masks_13.png 2336x1416 - 15 cells (13 masks + 2 combos), "hair: X + mask: <id>": medical, domino, masquerade,
  bandana, plague, gas, hockey, oni, welding, scuba (+snorkel), eyepatch, groucho (joke glasses), kitsune; combos
  "Soldier + gas mask" (helmet soldier + mask gas) and "Bicycle + medical" (helmet bike + mask medical). Extra hair ids
  revealed: Sleek bob, Beach waves, Textured crop, Quiff + fade, Messy bun, Hime cut, Mullet.
- REF_helmets_beside_rick.jpg - see REF section.

## VG/head_wear (6 files, all VIEWED)
- APPROVED_hats_34.png 2024x1606 - 34 hats (front + side), "hair: X + hat: <id>": pirateBandana, tricorn, kepi, bucket,
  cowboy, fedora, bowler, boater (straw boater), witch, sunHat, conical (straw), pith, baseball, capBack (cap worn
  backwards), beanie, police, sailor, graduation, nurse, chef, crown, jester, wizard, party, santa, fez, ushanka, nemes
  (Pharaoh), mitre (Bishop), headscarf (babushka), hood (hoodie hood up), kippah, deerstalker, propeller.
- hats_v4_no_brim_shadow.jpg 3032x1076 - the same 34 hats in one wide grid (front + side). Not prefixed APPROVED; filename
  says brim shadow on the face was removed in this pass (faces under brims are clean white). Earlier/intermediate QA sheet.
- APPROVED_hats_closeup.jpg 2036x1561 - 12 enlarged front+side close-ups: bandana, cowboy, bowler, kepi, crown, witch,
  Bucket hat, Fedora, Baseball cap ("R" logo), Chef toque, Tricorn, Police cap - showing gradient shading, highlight
  strokes, outline, hair under brim.
- APPROVED_head_pieces_16.png 2472x936 - 16 head pieces (front/34/side/back): flowerCrown, headphones, catEars, bunnyEars,
  devilHorns, halo, antlers (reindeer), unicornHorn, feather, sweatband, bigBow, starClips, headLamp, antenna (alien),
  arrow ("Arrow through the head (joke)"), sleepMask (pushed up).
- hat_colours_mix_match.png 1432x516 - 8 recolour variants (front+side): Fedora navy, Fedora cream, Cowboy black, Cowboy
  white, Beanie red, Bucket yellow, Witch green, Cap orange - shows hats take arbitrary colour while keeping shading.
- REF_hats_beside_rick.jpg - see REF section.

## VG/long_cloth (4 files, all VIEWED)
- APPROVED_long_cloth_all_forms.png 2780x2980 - BODY FORMS x long garments, columns "stand front | stand 3/4 | stand side |
  stand back | sit front | sit side", two panels. Rows (body form + garment): standard (locked) + robe, gigachad (skipped
  leg day) + gown, big boi + tabard, noodle + robe, kid + gown, dad bod + tabard, lady (dress) + robe, grandpa (hunched) +
  gown (with cane, white side tufts), baby + tabard, toddler + robe, teen (hoodie slouch) + gown, teen girl + tabard,
  brute (hunched) + robe (huge torso, long arms). => 13 BODY FORM ids: standard, gigachad, bigBoi/big boi, noodle, kid,
  dad bod, lady, grandpa, baby, toddler, teen, teen girl, brute. Garment ids: robe, gown, tabard. Long cloth drapes over the
  thighs in sit poses (sit side: robe hangs from knee down to the seat line).
- APPROVED_long_cloth_doctor_knight_emperor.png 2160x2020 - columns "standing - front/3/4/side/back, sitting - front/side",
  rows DOCTOR GOWN (white coat, stethoscope, pockets), KNIGHT (plate cuirass + red tabard with gold cross), EMPEROR (yellow
  tunic with red sash and emblem, long red pleated skirt with zigzag hem).
- APPROVED_long_cloth_standard_lengths.png 2298x1500 - the same 3 outfits at 3 lengths: KNEE LENGTH, MID-SHIN LENGTH, ANKLE
  LENGTH, each "standing front | standing side | sitting front".
- REF_rick_cart_general_robe.jpg - see REF section.

## VG/outfits (8 files) and outfits/three_sizes (5 files)
Outfit catalogue: 500 numbered outfits, each shown as a torso crop (head cut off at the top, legs at the bottom) on the
standard body, title "N. Name <Category>".
- APPROVED_outfits_001_050.jpg 2606x1778 - VIEWED. 1-10 Ancient (Pharaoh, Egyptian builder, Greek chiton, Roman senator,
  Roman legionary, Gladiator, Viking raider, Stone age hunter, Persian noble, Han dynasty scholar); 11-20 Medieval (Knight,
  Crusader, Peasant farmer, Monk, King, Queen, Court jester, Forest archer, Blacksmith, Plague doctor); 21-30 Asia
  (Samurai, Kimono lady, Ninja, Hanbok, Mongol rider, Chinese emperor, Thai traditional, Sari, Maharaja, Qing official);
  31-40 1500-1800 (Renaissance noble, Pirate captain, Pirate deckhand, Musketeer, Colonial gentleman, Redcoat soldier,
  French aristocrat, Conquistador, Pilgrim, Ottoman pasha); 41-50 1800s (Cowboy, Sheriff, Victorian gentleman, Victorian
  lady, Civil war soldier, Railway conductor, Gold miner, Saloon dancer, Newsboy, Napoleonic officer). Capes/long skirts
  extend below the torso.
- APPROVED_outfits_051_100.jpg 2606x1778 - INVENTORIED ONLY as a file; its 51-100 names are visible in the three_sizes
  sheet below (WW1 soldier ... Karate fighter).
- outfits_101_200_plain.jpg, outfits_301_400_cultures_history.jpg, outfits_401_500_costumes.jpg (2606x3548) - INVENTORIED
  ONLY (not opened; same grid format, 100 per sheet, category per filename). Not prefixed APPROVED.
- outfits_201_300_modern_jobs.jpg 2606x3548 - VIEWED. 201-220 "Street and youth" (Streetwear "SUPR", Techwear, Skater,
  Nineties hip hop "32", Raver, Goth, Emo, K-pop idol, E-girl, Cottagecore, Y2K velour, Preppy, Hype puffer vest "XL",
  Motorcycle club vest, Gamer "GG", Athleisure, Festival outfit, Vaporwave shirt, Harajuku decora, Normcore); 221-235
  "Office and formal" (Three-piece suit ... Prom dress, incl. Wedding dress, Evening gown); 236-260 "Service jobs" (Nurse
  scrubs, Dentist, Vet, Pharmacist, Teacher, Librarian, Waiter, Bartender, Baker, Butcher, Fishmonger, Hairdresser "CUT",
  Florist, Supermarket cashier, Hotel bellhop, Flight attendant, Housekeeper, Janitor, Pizza delivery, Taxi driver, Bus
  driver, Postal worker, Shop assistant, Zookeeper, Lifeguard "GUARD"); 261-280 "Trade and outdoor jobs" (Electrician ...
  Rancher, incl. Refuse collector "CITY"); 281-300 "Uniform and rescue" (Paramedic, Modern soldier, Army/Navy/Air force
  officer, Marine dress blues, Tactical officer "UNIT", Security guard, Traffic warden, Coast guard, Mountain rescue,
  Forensic examiner, Hazmat suit, Bomb disposal, Fighter pilot, Prison officer, Prisoner "4071", Border officer "BORDER",
  Race marshal "MARSHAL", Ski patrol).
- APPROVED_views_sizes_vs_rick.jpg 3020x1857 - VIEWED. LEFT: labelled "Rick's commander" = another creator's video frame
  (plumed helmet general in blue studded armour, beard, second character with headband, castle, grass, caption "Are we")
  - FLAG. RIGHT: outfits in 4 views (front/34/side/back): Knight, Samurai, King, Pirate captain, Doctor, Kimono lady; then
  4 body sizes "thin front | standard front | fat front | extremeFat front" for Knight, Cowboy, Chef, Queen.
- outfits_500_views_sizes.jpg 3636x1004 - VIEWED. 12 outfits from across the 500 (Zip hoodie "Shirts and knits", School
  pinafore "Home and ages", Three-piece suit "Office and formal", Nurse scrubs "Service jobs", Hmong festival dress "East and
  Southeast Asia", Maori piupiu and korowai "Americas and Pacific", Grand boubou "Africa", Fairy/Werewolf/Dragon knight
  "Fantasy", Robot "Sci-fi", Showgirl "Stage and show") each in 8 panels: standard front/34/side/back + fat
  front/34/side/back. => outfit categories also include: Shirts and knits, Home and ages, regional cultures, Fantasy,
  Sci-fi, Stage and show.
- three_sizes/outfits_001_100_three_sizes.jpg 4906x2748 - VIEWED (downscaled). Outfits 1-100 each on 3 bodies "thin front |
  standard front | fat front" with heads now included. 51-100: WW1 soldier, WW2 pilot, Flapper, Gangster, Navy sailor,
  Greaser, Diner waitress, Factory worker, Detective, Nurse (1900-1960); Hippie, Disco dancer, 80s tracksuit, Punk, Grunge,
  Hoodie, T-shirt, Hawaiian shirt, Puffer jacket, Business suit (1970-today); Doctor, Surgeon, Chef, Firefighter, Police
  officer, Construction worker, Mechanic, Farmer, Astronaut, Scientist, Airline pilot, Judge, Priest, Delivery courier,
  Barista (Jobs); Scottish piper, Mariachi, Andean poncho, Bavarian lederhosen, Dirndl, West African agbada, Maasai shuka,
  Arab thobe, Arctic parka, Ao dai (World); Wizard, Superhero, Football player, Clown, Karate fighter (Stage).
- three_sizes/outfits_{101_200,201_300,301_400,401_500}_three_sizes.jpg 4906x2748 - INVENTORIED ONLY (same format).

## VG/standard_body (3 files, all VIEWED)
- APPROVED_standard_body_plain_back.png 2708x2608 - "Standard body template, plain: back is plain too" (blue tunic,
  front/3-4/side/back) and "With hair (side part)" (red tunic, same 4 views). Defines the LOCKED base body: egg head
  wider at top, thick outline with darker lower-right rim (fake shadow), tunic torso with glossy left highlight stroke,
  2 thin stroke arms ending in dot hands, 2 stroke legs, feet angled out (front/3-4), both pointing forward in side, toes
  turned in at the back, soft grey floor shadow ellipse.
- APPROVED_four_body_sizes.png 2304x3723 - columns 1 thin, 2 standard, 3 fat, 4 extreme fat; rows front, 3/4, side, back.
  Head size is constant; only torso width/height changes; legs same length.
- APPROVED_three_body_sizes.png 1755x3723 - REDUCED to 3 sizes, columns "1. thin (old standard)", "2. standard (old fat)",
  "3. fat (old extreme fat)", rows front/3-4/side/back, with dark side-part hair. i.e. the size scale was shifted up one
  step: the old "fat" became the new standard (chunkier default body), matching the three_sizes cast sheets.

---------------------------------------------------------------------------------------------------
## S/references/look_locked (4 files, all VIEWED; 1440x2560 RGB, 9:16 portrait)
APPROVED FINAL-LOOK reference stills of the skill's own 3D pipeline (the "look" that is locked). Each is a full film frame:
a low-poly 3D night scene rendered with toon/outline shading (dark ink outline on 3D objects, flat-ish shading, soft
bloom, light fog), into which a FLAT 2D character card (the vector character on a plane/billboard) is placed standing.
- night_airfield_approved.png - WW1-style airfield at night, deep blue: biplane with pilot in cockpit, wooden cart loaded
  with green bombs, big bomb in foreground, ammo crate, lanterns, grass tufts, stylised puffy clouds, full moon, stars,
  3 tiny biplanes in sky. Character: woman with bun in green overalls and yellow neckerchief, bored face ("crew" card).
- night_camp_approved.png - army camp at night: searchlight beam cones in sky, telegraph pole with wires, moon, flak puffs,
  tents with lit windows, plank boardwalk, sandbag wall, crate, lamp posts, puddles. Character: scared sentry in helmet,
  gritted teeth, glasses-like wide eyes, sweat drop, rifle with bayonet ("sentry_up" card).
- stage1_airfield_approved.png - same airfield framing, purple/violet grade (moonlit lilac clouds), brighter, more
  outline visible; character is the crew woman. (opened full size)
- stage1_camp_approved.png - same camp framing in the violet "stage1" grade, sentry character.
Naming suggests two grading "stages" (stage1 = violet; night = deep blue) both approved. These are the skill's own
renders, not the other creator's frames (no channel handle, no burned caption).

## S/templates/blender_look/cards (5 files, all VIEWED; 1200x2000 RGBA, transparent background)
2D CHARACTER CARDS used as textures on planes in the Blender scenes (transparent PNG cut-outs):
crew (woman with bun, green overalls, yellow kerchief), nav (aviator: leather flying helmet + goggles, red scarf,
brown jacket, satchel, crouched wide-leg stance, side-eye), pilot (same aviator, white scarf, smiling, crouched stance),
sentry (soldier helmet, stubble, crossed webbing straps, rifle, bored), sentry_up (same, scared face, sweat drop).
Style matches the vector2d characters (egg head, outline, stick limbs) but darker, desaturated palette and greyish
limbs; shading is soft gradient.

## S/templates/blender_look/tex (19 files, all VIEWED via my contact sheet /home/user/rcscripts/tex.png)
Hand-painted-looking flat/stylised tileable textures (no photos) for the 3D sets: brick_tile (red brick), burlap (woven
sacking with seams, 512), canvas (khaki tent canvas with patches and stains), cirrus (2048x512 RGBA: wispy white streak
clouds on transparency, sky layer), cobble_tile (grey-blue cobbles), deck_tile (brown planks with nails, dark spots), drum
(olive oil-drum metal with rust spots and drips, 512), grass_field (dark teal field with a faint plank path strip),
grass_tile / grass_tile2 (teal-green grass with dots, dark holes, small flowers), ground_camp (teal/blue voronoi stone
ground with a gravel patch and wheel ruts), moon (pale cream disc with lilac craters - moon face), mud_tile / mud_tile2
(purple-grey mud with tyre tracks, footprints, blue puddles), planks (512, crate plank texture with the same 4-slot
stencil as the ammo crates in look_locked), plaster_tile (beige plaster with exposed brick bits and cracks), roof_tile
(terracotta fish-scale tiles), straw_tile (straw/thatch), water_tile (blue-teal water with white ripple dashes).
These are what the look_locked scenes use (ground_camp/mud puddles, crate stencil, moon).

---------------------------------------------------------------------------------------------------
## S/templates/threejs_film/_pbr_test (17 images + 1 video; all images VIEWED)
Proof/QA material for the three.js film template's "kit3d" PBR look and the lightning FX. Test scene in every image:
a small low-poly plaza = wooden bell gallows (bronze bell, cart wheel on the post), golden angel statue on a stone
plinth, tall iron spear-lamp post with a wire running to the gallows, round leafy trees, tall cypresses, brick back wall.
No 2D characters appear in any _pbr_test image.
- before_after.jpg 1600x1422 - two panels. "BEFORE: kit3d off": flat-shaded plaza, plain beige ground, flat green
  ball trees, dusk purple sky. "AFTER: kit3d on": textured stone paving + cobble path, leafy instanced trees, puffy
  pink clouds, metallic/PBR shading on bell, angel and lamp, bloom.
- clouds_fix_before_after.jpg 1600x4266 - 3 BEFORE/AFTER pairs, labels "dusk-storm, ground (relief)", "clear-day, low
  cam up", "night-storm, low cam up". BEFORE clouds are small speckled/ringed puff clusters (looking like soap bubbles
  in the night version); AFTER = big soft rounded cartoon clouds.
- storm_fix_sheet.jpg 1600x5688 - "BEFORE (last fix) / AFTER storm fix" for night-storm low cam up (+flash),
  dusk-storm low cam up (+flash), dusk-storm level wide (+far flash), clear-day low cam up. AFTER = dark, volumetric-looking
  storm clouds with lit edges; clear-day stays clear.
- stills_off / stills_on / stills_fix / v_*/stills_* : 13 frames f_00000.png, each 1080x1920 RGBA (9:16). VIEWED via my
  montage /home/user/rcscripts/pbr_stills.png. stills_off = kit3d off (flat); stills_on = kit3d on with speckled clouds;
  stills_fix = soft clouds. v_clear before/storm/after (blue day sky, low camera, sun glow behind angel; "storm"
  variant of clear-day only adds one wispy cloud); v_dusk_up before/storm (soft pink clouds -> violet storm clouds);
  v_dusk_wide before/storm (wide level view down the cobble path); v_night before/storm/after (bubble clouds -> grey
  storm -> soft blue clouds). These are the source frames of the two fix sheets above.
- v_bolt/bolt_sheet.jpg 1600x1482 - 8 panels. "NOW: film v2 bolt (s5 f1440)" = a frame from a real film of the skill
  (rainy night, blue tower, flat cartoon zig-zag yellow bolt, burned-in caption word "takes"); then the new bolt FX on a
  test set (stone tower, red tiled roof, iron spear, wire with staples, cypresses, night storm): "far bolt f8",
  "stepped leader f24", "return stroke f26", "current down the wire f29", "restrike f30", "afterglow f43", "strike close
  f26 (crop)". New bolt = branching realistic white-violet lightning with glow travelling down the wire.
- v_bolt/bolt_test.mp4 (ffprobe): h264, 540x960 (9:16), yuv420p, 30 fps, 60 frames, 2.000 s, 288,461 bytes (~1.15
  Mb/s), no audio stream. Note: it is in v_bolt/, not directly in _pbr_test/. Its STATE.md (owned by another reader;
  I only read the head for context) says prove_bolt.sh makes frames/ (60 PNG 1080x1920, 66 MB), the mp4,
  numbers.json and the sheet, and that frames/ "can be deleted after review" - frames/ is NOT in the bundle.

## S/tools/frame_checks (31 images: 3 CAST_SHEET + 28 FAIL crops; VIEWED: 1 CAST_SHEET + 8 FAIL crops)
Output of an automatic frame QA tool: when a rendered frame breaks a rule, it saves a 400x400 crop named
FAIL_<rule>_<character>_f<frame>.jpg with a RED RECTANGLE around the problem; magenta fill marks area outside the
9:16 frame. Rule names seen: body_side, head_cut, body_in_mesh, face_covered, feet.
- tests/{head_top,in_cowl,side_half}/cast/CAST_SHEET.png 2400x3080 - pixel-identical in all 3 tests; VIEWED (head_top
  copy). Title "ARMOR WHERE NOBODY SHOT - the cast (locked kit: three body sizes, library outfits, hair, hats, face gear)
  - early 1940s airfield". 6 named characters with role, size, height and a "signature" detail: THE MATHEMATICIAN (hero,
  thin, 1.50 m, three red pins LEFT lapel; slate-grey suit, fedora, round glasses), THE CREW CHIEF (the mocker, fat,
  1.85 m, chalk handprint RIGHT hip; olive cap, ginger moustache), RIVETS (ground crew, thin, 1.68 m, freckles; bucket
  hat), LADDER (ground crew, standard, 1.80 m, straw in the mouth; bald, grey side hair, overalls), THE COLONEL
  (officer, standard, 1.82 m, beauty spot LEFT cheek; peaked cap, grey moustache), THE ADJUTANT (officer's clerk, thin,
  1.72 m, pencil cord LEFT pocket; quiff). Height ruler lines 1.50 m / 1.85 m. "FOUR VIEWS" of the Mathematician
  (front, 3/4, side, back, + "hat off (hangar)") and the Crew Chief; "SILHOUETTE TEST (black fill)"; "THE FLYERS
  (background, 8)" in brown flight jackets/goggles. Footer text: palette notes, "Costume variants (for CB to approve
  with this sheet): mathematician_bare, colonel_bare", "Every character is invented; no likeness of a real person, no
  real rank, badge or unit mark." Same 2D egg-head style as the sheets; ~4:5 portrait.
- FAIL crops (8 VIEWED via /home/user/rcscripts/fails.png): crew chief at an aircraft (rivet-panelled wing above, gun
  turret) with the box over the character's body at the frame's right edge (body_side, f00057/f00184/f00244) or the head cut by the
  frame top (head_cut f00195, f00330 - head_top test shows the head cropped at top); mathematician tests in_cowl show the
  character's legs hidden inside a 3D engine cowling (body_in_mesh), the cowling covering the face (face_covered), and
  only dangling stick legs under a wing with the box at the feet (feet). Background = 3D airfield set, consistent with
  the look_locked airfield.
- proof/s1 vs proof/s1_body: same 3 failures (body_side f00057/f00184, head_cut f00195); visually the same frame, tiny
  byte differences (JPEG re-encode). INVENTORIED: the other 20 FAIL crops (byte/pixel duplicates or same rule on
  another frame; see inventory tables and the 51 duplicate groups).

---------------------------------------------------------------------------------------------------
## Unsafe / risky / broken
- FRAMES FROM ANOTHER CREATOR'S VIDEOS ARE IN THE BUNDLE (contradicts the README's claim that such frames were
  excluded): VG face_gear/REF_beards_beside_rick.jpg, hair_v2/REF_rick_hair_closeups.jpg,
  hair_v4_gear/REF_helmets_beside_rick.jpg, head_wear/REF_hats_beside_rick.jpg, limbs_v13/REF_rick_cashier_seated.jpg
  (full phone screenshot of a YouTube Short with channel handle, title, like/comment counts),
  long_cloth/REF_rick_cart_general_robe.jpg; plus the LEFT half of limbs_v13/APPROVED_rick_vs_ours_chair_cheer.png and
  the LEFT half of outfits/APPROVED_views_sizes_vs_rick.jpg ("Rick's commander"). These are third-party copyrighted
  frames; the whole skill's look is explicitly modelled on that creator ("beside rick", "rick vs ours"). Anyone reusing
  the bundle should drop them.
- The skill's own frames are clearly an imitation of that creator's style (2D egg-head characters in 3D lit sets,
  big single-word captions) - a style/likeness question for the owner, not a technical one.
- VG/_last_run/cast_goldrush_shopkeeper_* == cast_moonrakers_farmer_* = bare default body: a cast name that did not
  resolve to a design silently fell back to the default character (a silent-fallback bug in the views tool).
- jack in APPROVED_character_views v6/v7 had wrong side/back views, fixed by v8/v9 - historical, not a current problem.
- v_bolt/frames/ referenced by STATE.md is absent (by design: "can be deleted").
- No image contains a key, password, personal path or personal data. Every image carries an Anthropic C2PA manifest
  ("Claude provided this file") - i.e. the images passed through Claude's file system; they are not signed by the author.

## Files covered
VIEWED (opened as image, directly or via my own contact sheet/montage outside the bundle):
- CS faces_png: all 4. CS sheets_png: all 15. CS three_sizes: 01, 04, 06, 12, 14.
- VG loose: all 44 turnaround PNGs (11 characters; goldrush via cs_goldrush.png, the other 5 one view direct, all their views also
  inside APPROVED_character_views_v9 and _last_sheet), APPROVED_character_views_v5..v9, _last_sheet, _added_sheet, head_fit_before_after.
- VG _last_run: all 36 cast_* (cs_lastrun.png).
- VG face_gear 5/5, limbs_v13 3/3, hair_v2 4/4, hair_v4_gear 5/5, head_wear 6/6, long_cloth 4/4, standard_body 3/3.
- VG outfits: APPROVED_outfits_001_050, outfits_201_300_modern_jobs, APPROVED_views_sizes_vs_rick,
  outfits_500_views_sizes, three_sizes/outfits_001_100_three_sizes.
- S look_locked 4/4, blender_look cards 5/5, blender_look tex 19/19, threejs_film/_pbr_test 17/17 + bolt_test.mp4 (ffprobe).
- S frame_checks: 1 CAST_SHEET (other 2 pixel-identical), 8 FAIL crops.
INVENTORIED ONLY (size/bytes/md5/pixel hash, not opened):
- CS three_sizes 02, 03, 05, 07, 08, 09, 10, 11, 13, 15.
- VG outfits: APPROVED_outfits_051_100, outfits_101_200_plain, outfits_301_400_cultures_history,
  outfits_401_500_costumes, three_sizes 101_200 / 201_300 / 301_400 / 401_500.
- VG _last_run: the 44 non-cast files (pixel-identical to the viewed loose goldens).
- S frame_checks: 20 remaining FAIL crops, 2 duplicate CAST_SHEETs.

## Final summary
285 images + 1 video, all made by the skill's own pipeline (Anthropic C2PA manifest on every image) except the REF
frames and the two "vs rick" left halves. Kinds: (1) CS design catalogues - 15 themed cast sheets x 10 characters, in an old and a "three sizes" version,
plus face/body-form sheets (13 body forms); (2) VG golden 4-view turnarounds (front/34/side/back, 800x1500) of 11+9
characters used as regression goldens, with _last_run as latest render; (3) VG parameter-library catalogues (74 hair, hats,
helmets, masks, head pieces, beards, face accessories, marks, 500 outfits, long cloth, sit pose, standard body in 3 sizes)
whose labels expose the parameter ids; (4) look_locked approved 9:16 film stills (2D card characters in low-poly toon 3D
sets) and Blender look textures + cards; (5) three.js kit3d PBR / clouds / storm / lightning proof sheets; (6)
frame_checks QA crops with a real cast sheet. Risk: 8 images contain another creator's video frames despite the README.
