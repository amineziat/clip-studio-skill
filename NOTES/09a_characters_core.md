# 09a Character system core (vector2d_characters)

Reader: characters-core reader, 2026-12-15. Paths relative to
`S = /mnt/project-files/skills/ricksclips/extracted/RicksClips_V1.1_1_skill/RicksClips_Skill_V1.1`,
`V = S/templates/vector2d_characters`, `VG = /mnt/project-files/skills/ricksclips/extracted/RicksClips_V1.1_2_character_views/RicksClips_Skill_V1.1/templates/vector2d_characters/views_golden`.
Nothing was run. Overview below; per-file notes after it; "Unsafe / risky / broken" and "Files covered" at the end.

=====================================================================
## OVERVIEW (written after reading every assigned file)

**What it is.** A Node ESM library that draws "Rick-like" 2D cartoon characters as SVG text (no canvas, no images). The core files (char2d, bodies, castkit, cast, hair_lib, head_wear, head_gear, face_gear, faces_*, grips, long_cloth) do no file I/O, no network and run no processes; they only return strings. The *_sheet / board scripts turn those strings into PNG contact sheets with Playwright (headless Chromium screenshot).

**Data model (one character = one spec object).**
- Body: `form` = one of 14 FORMS (standard, chad, bigboi, noodle, kid, dad, lady, elder, baby, toddler, teen, teengirl, brute, ghost; bodies.mjs L30-151). Body = a "bean" torso (bodyTop/bodyBot/wTop/wBot or a custom bodyPts profile), limbs are plain ink sticks (19 px) with round ink fists; skin always white. `size` thin/standard/fat scales width 1/1.56/2.05, adds 20/55/90 px of body length and sets head scale 1.5/1.62/1.74 (bodies L159-173); old names oldThin..oldExtremeFat kept for older films.
- Head: shape rick/potato/bun/egg/round or custom (char2d HEADS), radius 100 "head space", scaled by headK (1.5) and widened by headW 1.1.
- Views: front, '34', side, back + dir 1/-1 (char2d VIEWS L208). 3/4 is the front body with only the face parts slid (x' = 23.1 + .879x); side is a real profile; back hides the face. Caller sets S.view/S.dir after buildChar.
- Face: either the drawn face kit (char2d FACES, 39 presets: standard, open, smirk, happy, angry, sad, surprised, talk, smug, laugh, cheer, excited, shy, love, shocked, scared, worried, nervous, crying, teary, furious, annoyed, frustrated, skeptical, confused, evil, dizzy, sleepy, wink, think, concentrate, aim, lipBite, holdBreath, browUp, frozenTongue, glanceCam, nervousSmile, proud, slyWink; parts from EXT.eye/mouth/fx) or a "meme" face drawing (cx,hy)=>{skin,rot,sx,sy,under,over} from sets meme / female / baby / elder (memes.mjs, memes2.mjs - not mine) and teen / villain / monster (12 each, faces_*.mjs). Mouths/lip sync: char2d has only a generic 'talk' mouth; the viseme set (rest, MBP, AI, E, O, U, FV, L, WQ, CDGK) and blinks live in memes2.mjs (named in board2.mjs; another reader's file).
- Hair: 75 styles (hair_lib HAIR_STYLES) drawn per view as a cap; 10 hair_lib pieces + 18 head_wear pieces; hats: 10 in hair_lib + 38 in head_wear; 18 helmets/hoods + 13 masks (head_gear); 14 beards, 9 moustaches, 25 accessories, 12 tattoos, 16 face paints (face_gear). Outfits: 500 via outfit_lib (another reader's file), long cloth gown/tabard/robe/plain (long_cloth).
- Arms/hands/props: default hanging arms per form/size (castArms), custom arms(B) hook, grips.mjs puts fists on 17 held objects (pole, edge, hang, behind, shoulder kinds). Poses (legPose, chairPose, kneelPose, kneelOne, liePose, live cloth from a motion rig) are read by char2d; the pose library itself is templates/threejs_film/poses.mjs (not mine).
- Hooks every spec may add (drawn at fixed layers): hat, headBack, faceTop, details, backDetails, behind, backOver, props, over, arms, dress, longCloth, outfit.

**API a cast / episode file uses.** `import { buildChar, renderChar } from castkit.mjs`; `S = buildChar(spec, x)` -> char2d spec; set `S.view`, `S.dir` (and pose fields); `drawCharacter(S)` -> {defs, body}; wrap in `<svg>`. Decorators that return a new spec: `withHair(spec, hairKey, {col, pieces, hat})`, `wear(spec, hairKey, {hat, pieces, hatCol, bandCol, pieceCol, pieceAccent, hatScale, hatDrop})`, `withGear(spec, hairKey, {helmet, mask})`, `withFace(spec, {beard, stache, acc, marks, col})` (call withFace last). Cast lists are files exporting `CAST = [spec, ...]` (+ TITLE); sheets/sheet01-15 hold 150 characters; `bibleCast(n)` / `bibleChar(name)` give them in the 3 locked sizes.

**Output.** SVG strings in "puppet space" (ground y 1010 in castkit/forms; 900 is char2d's own default). Sheet scripts screenshot to PNG (castsheet 2600 px wide, 10 characters + silhouette strip). In the film the puppet card is an 800 x 1500 canvas with ground at y 1440 (threejs_film/puppets.mjs L5 CARD; svgFor(entry, {view, dir, pose, face}) builds it; puppet ids look like 'form:dad', 'cast:jack', 'stationmaster').

**How cards are used in the 3D film (from VIEW_RULES L9 and char2d L1-2).** Characters are flat, never-squashed cards standing in a three.js set; the drawn view (front/34/side/back) is chosen from the camera angle by the act key `look` in film.json (tools/film_plan.py apply_looks); faces per act can be named like 'k:<name>'. Turning is faked by swapping views, not by rotating the card.

**How to add a new character.** Write a spec (form + size + coat + face + hair/hat/gear/face gear/outfit + optional hooks) in a sheet or episode cast file; render with castsheet.mjs or a sheet script; check rules 1-33 (one giant silhouette signature readable at 1/8 size, white skin, ink limbs, mouth never covered, hair same in every view); then `node tools/check_views.mjs --add cast:<name> [--sheet ...]`, look at views_golden/_added_sheet.png, add a row to views_golden/rows.json and run `--update` after the owner's OK (VIEW_RULES L43-47).

**What it cannot do (from the code).** No real 3D turn or in-between angles (only 4 drawn views; 3/4 is a face slide); no per-character skin colours for humans (white by rule; only monster faces recolour); limbs are always single ink sticks with dot fists (no hands with fingers except grips realHand close-up), no clothing on limbs/trousers; body is one rigid bean (no bending torso beyond lean/hunch); head items and beards are not to be scaled per episode; facial expressions are a fixed preset list or hand-written meme drawings; lip sync only through memes2 visemes; ids/gradients are generated per render, so several characters in one SVG need id prefixing (sheets do it partly). Everything is tuned to one art style (Rick-like ink outline, light from the left).
=====================================================================

---------------------------------------------------------------------
## PER-FILE NOTES

### V/README.md (16 lines) - READ IN FULL
Purpose: the package index, each line a "lock" by CB (the author) with date.
- L1: "LOCKED NEW CHARACTER STYLE (CB 2026-11-09 22:53 ...)". L2: "Coded 2D vector puppets (SVG in Node), our own designs in a Rick-like cartoon look."
- L3: char2d.mjs = rig (body, head shapes, ink, views); bodies.mjs = "14 body forms"; memes.mjs (28 meme faces), memes2.mjs (female/baby/elder + lip-sync + blinks), memes3.mjs + faces_*.mjs (teen/villain/monster).
- L4: castkit.mjs builds a character from a spec; code/sheets/sheet01-15.mjs = the 150 characters (CAST arrays, find by name).
- L5: render a sheet: `node castsheet.mjs sheets/sheetNN.mjs` (needs playwright). One character: `drawCharacter(buildChar(spec, x))`.
- L6 rules: "limbs always one ink colour, white skin, meme-level expressions, one giant silhouette signature per character, no copyrighted characters."
- L7 VIEWS (locked 2026-11-10): front, 3/4, side, back. Guard `node tools/check_views.mjs` (from skill root) must PASS after any change to this package or `templates/threejs_film/puppets.mjs`.
- L8 LONG CLOTH (2026-11-12): long_cloth.mjs presets gown, tabard, robe; doctor, knight, emperor costumes on char2d S.skirt; castkit spec.longCloth. Rule 24.
- L9 HAIR LIBRARY v2: hair_lib.mjs, 32+ era-labelled styles, withHair. Rule 25.
- L10 HAIR v4 + HELMETS + MASKS: hair_lib 74 styles; head_gear.mjs withGear(spec, hairKey, {helmet, mask}) 18 helmets, 13 masks; gear_sheet.mjs. Rule 26.
- L11 FACE GEAR: face_gear.mjs withFace(spec,{beard,stache,acc,marks}) 13 beards, 9 moustaches, 24 accessories, 12 tattoos, 16 face paints. Rule 27.
- L12 THREE BODY SIZES (2026-11-12 19:24): spec.size thin|standard|fat (bodies.mjs SIZES; thin = old standard width, standard = old fat, fat = old extreme fat); body longer and head bigger per size (SIZE_LONG, SIZE_HEAD). Old look names oldThin, oldStandard, oldFat, oldExtremeFat. Rule 32. Sheet: node code/size_lock_sheet.mjs.
- L13 HEAD ITEMS FIT THE HEAD: beards never wider than head, helmet/hood shells on head outline (head_gear.mjs SHELL_FIT). Rule 33.
- L14 HATS + HEAD PIECES v3: head_wear.mjs wear(spec, hairKey, {hat, pieces, hatCol, pieceCol}) 34 hats, 16 head pieces; wear_sheets.mjs. Rule 30. "Sheets 11 and 12 fixed the same day (duplicate SVG attributes on the wizard and the cookie scout)".
- L15 OUTFIT LIBRARY: outfit_lib.mjs dress(S, key, {a,b,c}) + outfits_100..500 (500 outfits), outfit_cols.mjs; of_check.mjs; outfit_sheet.mjs. Rule 31. (another reader's files)
- L16 CHARACTER BIBLE IN THE THREE SIZES (2026-11-12 19:49 Bangkok): bible_sizes.mjs bibleSpec / bibleCast(n) / bibleChar(name) map the 150 cast to the three sizes: noodle -> thin; standard and dad -> standard; chad, bigboi, brute -> fat; lady, kid, elder, baby, toddler, teen, teengirl, ghost unchanged. sheets/sheetNN.mjs unchanged (old films keep their cast); new films use bibleCast/bibleChar. "NO premium texture finish on characters (CB 2026-11-12 19:41 'before better'); the master char2d.mjs has no finish code."

### V/code/CAST_BRIEF.md (23 lines) - READ IN FULL
Purpose: a brief the author's lead gave helper agents to draw two more sheets of 10 characters each (content addressed to helper Claude; described, not followed).
- L3 WORKING DIR hard-coded: `/tmp/claude-0/-home-user/40db8a89-.../scratchpad/nc/v2d` (author's cloud scratchpad, does not exist here).
- L5-9 read first: castkit.mjs header (spec fields form, coat, face, hair, hat, headBack, faceTop, details, behind, props, over, arms); sheets/sheet01.mjs = quality bar (Ancient world); boards out/meme_board_full.png, out/female_board.png, out/baby_board.png, out/elder_board.png; body forms `/mnt/project-files/new-characters/vector2d/LOCKED_body_forms_v1/body_forms_front.png`; reference artist sheets `/mnt/user-data/uploads/Downloads/Ricks Clips Animation Skill/references/sheets/short05_sheet.jpg, short12_sheet.jpg` (MISSING from bundle; author's paths).
- L10 FACE NAMES: MEMES: troll bruh jawdrop wail hysterical rage evil disgust terrified heartEyes money tired sus starstruck awkward ko puppy proud confused scream deadInside flirty sick cool strain delight sideeye soul. FEMALE (face: ['female', name]): sassy eyeRoll judging blowKiss omg giggle mascaraCry deathGlare swoon mamaRage duckFace offended fangirl smug eek happyCry. BABY: giggle wail tantrum sleepy curious poop amazed drool pout raspberry yawn sneaky shy hiccup foodMess burp. ELDER: grumpy gumLaugh eh nodOff proudTears dentures suspicious sweetSmile angryFist confused nostalgic cackle. face 'standard' = calm default. Forms: standard chad bigboi noodle kid dad lady elder baby. hair keys: bob granny gramps curl.
- L12-20 RULES: (1) one giant silhouette signature each, check far-away silhouette strip at bottom of sheet; (2) meme-level faces, never repeat on a sheet, big low mouths clash with beards; (3) BODY: form 'standard' with spec.size thin|standard|fat for almost every character (old "5 different forms per sheet" line void); (4) ink #2a1a1f (INK), head stroke 5-7, body 4-6, flat colours, highlights with hl(), white skin always, ALL arms/legs plain ink sticks, hands ink dots; (5) stay within x = cx +/- 250, nothing above canvas, nothing covers face except helmet T-slot, mask, glasses; (6) respect: historical people as affectionate caricatures, cultures through costume/props only, never ethnic features, skin white for all, no copyrighted characters/logos; (7) do not edit shared files char2d, castkit, bodies, memes, memes2, castsheet; (8) iterate render -> look -> fix, at least two review passes; (9) "Don't write to /mnt/project-files".
- L22-23 final reply format.

### V/code/CAST_BRIEF2.md (13 lines) - READ IN FULL
- L3 every CAST_BRIEF rule applies. L4 existing cast: zombie, mummy, vampire, witch, wizard, mad scientist, alien, robot butler, fairy, superhero, cyber hacker, ninja, pirate captain, outlaw, gangster, clown, jester, plague doctor.
- L6 NEW BODY FORMS: toddler (overalls), teen (lanky hoodie, hands at pocket), teengirl (cropped jacket + pleated skirt, egg head + bob), brute (tiny head, giant shoulders, knuckles nearly drag), ghost (no legs, floating bell sheet, wavy hem, arms up). Forms bring default details; keepFormDetails: true keeps them.
- L8 face sets faces_teen.mjs (TEEN), faces_villain.mjs (VILLAIN), faces_monster.mjs (MONSTER); spec face: ['teen','name']; board `node board3.mjs teen|villain|monster` -> out/<set>_board.png.
- L9 FACE CONTRACT: each face `(cx, hy) => { skin?, rot?, sx?, sy?, under: [], over: [] }` in head space (centre cx,hy, R = 100; rig scales head x1.5 and thins strokes). skin = gradient id; built-ins sk, skRed, skBlue, skGreen, skShadow, skPale, skPink, skSepia. New gradients go in set's <SET>_DEFS string, ids prefixed by set name (e.g. monster_fur).
- L10 faces EXTRA HUGE, each own drawing, may break head outline, tilt/squash, change skin colour, effect marks (sweat, steam, sparkles, speed lines, text "MWAHAHA"); text inside 470x620 board cell, not over eyes.
- L12 SAFETY: castkit imports memes3.mjs which imports all three face files; a syntax error breaks every render; develop in a draft, check with node -e import, then cp over.

### V/VIEW_RULES.md (140 lines) - READ IN FULL
Purpose: the locked rules for how every character looks in the four views and every later style lock. Numbered rules 1-33.
- L3-5: approved v5 sheet `views_golden/APPROVED_character_views_v5.png`; changing a rule needs CB's OK.
- L7-26 THE FOUR VIEWS. L9: "A character is always shown as a full, unsquashed card in one of four drawn views. The view is picked from the camera angle (act key `look` in film.json, `tools/film_plan.py apply_looks`). A card is never squashed, stretched or foreshortened to fake a turn."
  - Rule 1 Front = locked look.
  - Rule 2 3/4 = front view with only face parts (eyes, brows, mouth, + moustache, muzzle, nose) shifted to the side; head shape, hair, hat, ears, body, arms, legs EXACTLY as front. Women keep front hair.
  - Rule 3 Side = real profile, hair covers back of head following head edge, no gap, same length as front/back; bob hair wraps round back with bun on top; brims and muzzles point the way he looks; raised hands go forward.
  - Rule 4 Back = hair covers head; moustache/beard go under the head (only ends sticking out show); hats/coats from behind.
  - Rule 5 hair agrees in all four views (colour, length, amount).
- L28-33 mistakes made: whole head turned in 3/4; women got turned hair; signalman side-view hair gap; "A `//` comment in the middle of a patched .mjs line swallowed the rest of the line and removed every face."
- L35-41 THE GUARD: `node tools/check_views.mjs` draws reference characters (stationmaster, inspector, lady, dad, Jack) in 4 views and compares tiles with views_golden/. Must PASS after any change to char2d, castkit, cast, memes*, bodies, threejs_film/puppets.mjs or poses.mjs; and before an animatic/film render. If fail, undo; if wanted, show CB `views_golden/_last_sheet.png` and run `--update` after his OK.
- L43-47 NEW CHARACTER: `node tools/check_views.mjs --add cast:<name> [--sheet episodes/<ep>/cast/sheets/<file>.mjs]`; check `views_golden/_added_sheet.png` against rules 2-5; after OK add to `views_golden/rows.json` and `--update`.
- L49-54 where code is: threejs_film/puppets.mjs `turnedHair`, `backHair`, `unslide`; cast.mjs signalman side/back hair; char2d + castkit flag `slideExtras`; a sheet drawing own views sets `views: true` (example episodes/baboon-signalman/cast/sheets/jack.mjs - not in bundle as far as this reader knows).
- L56-66 TEMPLATE UPGRADE 2026-11-11 (sheet APPROVED_character_views_v6.png; OneDrive backup path mentioned): rule 6 legs further apart (hips +16 px each side, feet ~60 px out); 7 feet angles (front toes 45 deg down outward; 3/4 45 deg down toward facing side; side flat L feet; back toes 45 deg outward and UP); 8 side-view elbow bends backward; back view arms drawn BEHIND body card; 9 line weights arm/leg +2 px, fists +2 px radius, body outline even, thicker bottom-left, head outline thicker under chin; 10 drawn face parts 30 % bigger (side 20 %), meme faces not scaled; 11 back of outfit its own design, hook `S.backDetails`; 12 faces plain white (replaced by 15).
- L68-77 STANDARD TEMPLATE v11 (sheet v7): 13 LINE SHADOW FROM LIGHT SOURCE: outline thin on lit side, heavy opposite and along bottom; light side = facing side in 3/4 and side; front/back light from screen-left; code INKL in drawCharacter. 14 legs/feet direction by camera view. 15 FACE 3D SHADOW soft grey inside head away from light (S.faceShadow, on by default). 16 FACE DEPTH: far eye/brow narrower/smaller in turned views. 17 LIMBS ACT LIKE HUMAN LIMBS (bend only at real joints, elbows back/forearm forward, knees forward; hand/foot ends ON what it touches; no rubber hose, no reversed joints, no passing through body).
- L79-87 v12 (sheet v8): 18 hats, hair, animal parts turn with the view (3/4 brims point; side hat in profile, one ear, snouts in profile; back head fully covered). 19 hair colour same every view. 20 back clothing own design (S.backDetails / castkit backDetails). 21 tails: side = out of the back; back view = from lower back, drawn over body (S.backOver / castkit backOver). 22 SITTING/KNEELING/CROUCHING: black leg lines by camera angle, no pants shapes. Front/3/4: thigh hidden, ink leg starts ON lower body, runs out and down; side: hip, level thigh, round knee, shin down, flat L foot; back: legs from under body, toes up 45 deg. Poses sit_chair, sit, kneel, crouch. Code: char2d S.chairPose / S.kneelPose, KNEE() round bend; poses.mjs sit_chair drop .30 off-side, .50 side. 23 ARMS = LEG THICKNESS, SOFT ELBOW, BIG FISTS: upper arm + forearm with round elbow (poses.mjs arm()); fists ~2.5x arm line (handR +9 posed, +11 own arms); cheer pose explicit elbow p.elbow [.74,-.32], hand [.92,-1.08]. 24 LONG CLOTH: body form unchanged, cloth hangs UNDER/BEHIND body and IN FRONT of legs; legs only below hem; A-line; sitting lap cloth, never past 60 % of shin; length knee .32, mid-shin .51, ankle .69 of (ground 1010 - bodyBot). Code char2d S.skirt, long_cloth.mjs CLOTH gown/tabard/robe/plain, COSTUME doctor/knight/emperor, longCloth(style, length, S), castkit spec.longCloth.
- L89-96 Rule 25 HAIR LIBRARY v2: withHair(spec, key, {col, pieces, hat}); front hair in spec.hat (never slides in 3/4); long hair in spec.headBack. Outer hair line 9.5 head-space vs head ~7.8, hairline 7.5; soft gradient; 2-3 light streaks, one near-white shine, 3-4 dark strand lines; curls c-arcs; spikes separate locks. Views: 3/4 = front hair; side = top + back half; back = covered to nape. Head pieces (flower, bow, headband, barrette, tiara, laurel, sticks, pencil, goggles, shades) on outer hair edge; hats (helmet, flatcap, beret, tophat, straw) press hair flat. Every style has era label. Old presets in memes2 (bob, gramps, granny, curl) remain for old cast.
- L98-103 Rule 26 HAIR v4 74 styles (32 + 28 by age/era/culture + 14 modern); turban, hijab (hides all hair), kufi, sombrero are hats. head_gear withGear: 18 helmets (knight, greatHelm, viking, roman, spartan, kabuto, soldier, pilot, moto, bike, hardhat, fire, astronaut, football, diver, ninja, luchador, balaclava), 13 masks (medical, domino, masquerade, bandana, plague, gas, hockey, oni, welding, scuba, eyepatch, groucho, kitsune). Helmet = hat over hair; mask = face piece turning with eyes/mouth, under hair; full-face mask stays on head in 3/4, only eye holes follow; nothing of mask from back.
- L105-113 Rule 27 FACE GEAR (withFace after withHair/withGear): MOUTH IS NEVER COVERED; beard one inked shape hanging BELOW head from jaw; layers paint/tattoos -> beard -> moustache -> accessories, under hair/hats/helmets; 3/4 & side: paint, tattoos, staches, glasses turn; beards & earrings stay; back: only earrings & headset. Paint multiply, clipped to head; "Do not wrap a character in a group with opacity or a filter, or the paint turns opaque." Known weak spots: side-view beards hang a little far forward; horseshoe moustache reads like a doorway.
- L115-118 Rule 28 plain outfit = plain back (no lines unless backDetails).
- L120-125 Rule 29 four sizes (thin .58, standard 1, fat 1.56, extremeFat 2.05) - REPLACED by 32.
- L127 Rule 30 HATS + HEAD PIECES v3 (head_wear.mjs HATS2 34, PIECES2 16; HAT_SIZE scale 1, 2 px lower; TEX finish; HAT_INK outlines x1.25; hood, headscarf, nemes hide hair; hatCol/pieceCol recolour).
- L129-131 Rules 31/31b OUTFIT LIBRARY 500 (outfit_lib parts list; of_check = 8000 renders = 500 x 4 sizes x 4 views, 0 bad). Legs stay one limb colour, trousers read at hip only.
- L133-138 Rule 32 THREE BODY SIZES: thin (old standard width 1), standard (1.56), fat (2.05); extremeFat now = fat; body length +20/+55/+90 px (SIZE_LONG), head 1.5/1.62/1.74 (SIZE_HEAD); feet stay on ground so legs shorter; limbs 19 px (char2d LEG) on every size, "Do not give a film its own limb width"; no spec.size = unchanged; oldThin/oldStandard/oldFat/oldExtremeFat (SIZES_OLD).
- L140 Rule 33 HEAD ITEMS FIT: beard starts on head outline, never wider (face_gear beardShape); closed helmet/hood shell half width 104-108 on head R 100 (head_gear SHELL_FIT); brims/horns/crests/cheek guards may stand out. "Do not scale beards or helmets in an episode."

### V/code/char2d.mjs (658 lines, 85 KB) - READ IN FULL
Purpose: the core 2D vector puppet renderer. Pure string building of SVG; no imports, no file I/O, no network. "One unit = head width D = 200 px. The sheet is drawn in 'puppet space'; in 3D each part group becomes a flat card at depth" (L1-2).
Map:
- L3 `export const INK = '#2a1a1f'`; L4 LINE = 13, THIN = 5.5.
- L7-10 colour helpers; exports `shade(hex, k, cool=0)` (L9), `tint(hex, k)` (L10).
- L12 GID counter for gradient/clip ids (reset to 0 at every drawCharacter, L210 -> ids collide if two characters are concatenated in one SVG? svgDoc L516-520 puts every character's defs into one <defs>; ids g0.. repeat per character, so later defs with the same id are shadowed by the first in most renderers. Risk flagged below).
- L14-19 clothGrad(defs,col,x0,x1): horizontal linear gradient tint .1 -> col -> shade .68 ("light from the left").
- L20-25 skinGrad: radial gradient, all three stops #ffffff (= plain white face, rule 12/15).
- L27-32 hairFill: three hard bands (light/base/dark) vertical gradient.
- L33 path(d, fill, stroke=INK, sw=LINE, extra); L34 clip(defs,d) -> clipPath id.
- L35-60 LIVE CLOTH helpers (2026-11-12, used only when motion rig passes S.legsLive): hull2 convex hull (L36-39), clipHalf (keep side above floor line, L40-41), legPath(l, sMax, step=14) points hip->knee->ankle (L42-46), legAt (L47); SIDE KNEEL morph helpers (2026-11-14): closedPts (parse M/L/Q/C/Z path into points, L49-55), sgn (winding, L56), resampleFrom (L57-60).
- L63-72 `export smooth(pts, closed=true, t=.5)` Catmull-Rom -> cubic bezier path string.
- L77-86 `export sampleSmooth(pts, closed, per=14, t=.5)` dense polyline of the same curve.
- L88-105 `export inkRing(pts, w, {thin=.72, thick=1.32, light=[-.62,-.78], nib=.5, wob=.06, seed=1, extra=null, per=16})`: outline as filled ring, thin on lit side, thick on shade side; brush nib; wobble; `extra=[dx,dy,amount]` more ink facing that way.
- L107-117 `export brush(x0,y0,qx,qy,x1,y1,w,{bias=.5,col=INK,tip=.25})`: tapered stroke along a quadratic curve (used for brows, lids, mouths).
- L120-126 `export HEADS` head shapes (hand-drawn eggs): rick {egg .085, tilt -7, lumps}, potato {egg .06, aspect 1.04, tilt 9}, bun {egg .12, aspect 1.06, tilt -4}, egg {egg -.09, aspect .96, tilt 6}, round {egg 0}. Spec may also pass a custom object.
- L127-138 `export headPts(cx, hy, R, shape='rick', mirror=false)`: 24 points.
- L140-147 `export beanPts(cx, top, bot, wTop, wBot, lean=0)`: the body "bean" silhouette from an 8-point profile.
- L149-162 `export FACES` (standard face kit, initial 8): standard {eyes lid, mouth lens}, open {oval, lens}, smirk {lid, smirk}, happy {happy, grin}, angry {lid, flat, lidTilt 3}, sad {oval, frown}, surprised {wide, o}, talk {lid, talk}. Face entry format: {eyes: type | [left,right], brows: [[raise, tilt, arch, width?],[...]] | null, mouth, fx: [...], lidTilt, side, teethW/teethH, wavyW}.
- L163-204 `export faceKit(face, fx, ey, turn=0, mouthY, view='front', head=null)`: returns SVG strings. Back view -> []. face may be string (FACES key) or object {expr, ...overrides}. dx = 28*(1-.22*|turn|) eye spacing closes when turned; look = turn*3.5 pupil slide; far eye narrower (k = 1-.3|turn|) (L171, rule 16); brows swap so bigger brow is on near side (L184). Built-in eye types: lid (L174-177), happy (L178-179), wide (L180-181), else EXT.eye[type] (L182), default oval (L183). Mouth at mx = fx + turn*7, my = ey + (mouthY ?? 41); sq = 1-.25|turn|. Built-in mouths: lens, smirk, flat, frown, o, talk (L195: open mouth with pink tongue), grin (L196-199); else EXT.mouth[m]. Effects F.fx via EXT.fx (L201-202).
- L208 `export VIEWS = { front: 0, '34': .55, side: 1, back: 0 }` (turn amounts). dir = 1 faces screen-right, -1 screen-left.
- L209-514 `export drawCharacter(S)` -> `{ defs, body }` (SVG strings). Layers: back[], mid[], front[] (+ shadow ellipse first).
  Spec keys read by drawCharacter (S.*), with defaults:
  - view ('front'|'34'|'side'|'back'), dir (1|-1), x (cx, 300), headK (1.5, head scale), turn (override of VIEWS[view]), bodyTop (333), bodyBot (640), wTop (74), wBot (104) (side view x.78/.8), ground (900), legW (17; LEG = legW+2 -> 19 px), hipW (13), stance (0), behind(ctx) (capes etc. drawn in back layer, L229-235), clothLag, noLegs, clothG, clothFloor, liePose {art:'feet'|'head'|'side', lie:'back'|'belly', legs:'kneeUp'|'kick'}, lieDrop, legPose (per leg [foot dx, foot lift, knee bend], L257), kneelPose, kneelOne, chairPose, thighW, thighCol, arms(ctx)->{back, front} each {d, hand:[x,y]} (L303-305, L481), handR (15; fist radius handR+11), legsLive [{H,K,A}], legLen, skirt {mode:'body'|undefined, top, len (130), flare (1.25), curve, col, hem, hemW (34/30), belt, folds, pattern(ctx), lapHang, sideHang, kneelHang, kneelWrap}, bodyPts(ctx) (custom silhouette from bodies.mjs, L347, L449), lean, coat (body colour), details(ctx) / backDetails(ctx) (L457-458), backOver(ctx) (L479), props(ctx) (front layer, not back view, L482), over(ctx) (in front of the head, L483), head (shape key or object, default 'rick'), hairBack(ctx) (L487), meme(cx, hy, {view,dir,turn}) -> {skin, rot, sx, sy, under[], over[], turned} (L488-499), faceShadow (default on, L491-495; grey #c9c9ce under blurred white), extraDefs (L496), eyeY (-14), memeDy, faceK (side 1.2, else 1.3), face (FACES key or object), mouthY, faceExtras(ctx) + slideExtras (L502), hat(ctx) (L503), headW (1.1, L507-508 "CB 2026-11-15 'x1.1 is good, please make as standard'"), headTilt, lieFlat, shadowDy, dy.
  - L221 INKL light vector: 34/side -> [dir*.95, -.3]; front/back -> [-.95, -.3] (rule 13).
  - L222 ctx passed to every hook: { view, dir, turn, defs, path, clothGrad, hairFill, smooth, shade, tint, THIN, brush } (+ cx etc.).
  - L224-228 standing legs: side = two legs one ahead, front/back legs further apart (feet ~60 out).
  - L236 KNEE(a, k, b, r) round knee bend (side r 48, else 34).
  - L239-245 lying seen from feet/head (art 'feet' big soles toward lens; 'head' only far toes).
  - L246-256 lying side view (art 'side'): legs relaxed, kneeUp, kick, belly.
  - L257-265 standing leg with toes by view (front/34 toes 45 deg down T45 = 26; back toes up; side flat L foot).
  - L266-299 bent legs when S.legPose compresses the leg >18 % (rule 22): side chair / kneelOne / kneel / generic squat; front/34/back chair, kneelOne, kneel back, kneel, floor-sit (c > .7), crouch. Pushes to knees[] (for cloth) and thighs[].
  - L300-301 standing legs drawn as INK stroke LEG then a second stroke LEG-7 in the same ink colour (lc = INK; "S.legs ignored", L219).
  - L303 armPath: ink stroke LEG wide + filled ink circle radius handR+11 at the hand.
  - L307-321 LIVE CLOTH decisions: body tipped >= 35 deg -> liveSleeve (cloth wraps legs); thighs bent > 55 deg or hips low -> lap drape.
  - L322-340 SIDE KNEEL ON ONE KNEE (2026-11-14) weight KN (0..1) from smoothstep ramps; only short cloth (len <= 130).
  - L345-441 skirtSvg(lap): long cloth piece. Modes: liveSleeve (L355-365), standing/walking A-line with live leg room, gravity, lag and floor pile (L366-383), bent front/34/back lap over knees, hem never past 60 % of shin (L384-392), bent side along thigh over knee (L393-403), SIDE KNEEL drape and morph (L404-425). Then fill with clothGrad, pattern clip, folds, hem band, shade, ink line LINE*.8, belt (#5a3a24 default).
  - L442-466 body: SKb = skirt.mode 'body' (long body runs down to hem, own lower colour, folds, hem band, belt). Body = S.bodyPts(ctx) or beanPts. Fill clothGrad(S.coat). Details clipped to body: dark collar ellipse under head (not back), white highlight stroke, details/backDetails.
  - L469 body inkRing LINE*1.05.
  - L470-476 thighs (sitting) drawn in outfit colour + ink shin; with skirt -> behind it.
  - L477-478 skirt in back layer (or side lap in mid).
  - L479 back view: backOver (tails).
  - L481 front arms (back view: drawn behind body, rule 8).
  - L486-508 head: HP = headPts(cx, hy, R=100, S.head||'rick', dir<0); hairBack; meme under; head fill (meme skin gradient or white); faceShadow; face = meme group (slid by turn*R*(.42 or .34 side), squashed 1-.22|turn| unless M.turned) or faceKit scaled FK; faceExtras; hat; head inkRing (LINE*1.12/K); all head stroke widths divided by sqrt(K) (L505); whole head group scaled (K*headW, K) about (cx,hy), rotated by meme rot + headTilt.
  - L506 lying head placement (feet view: head behind belly; head view: in front).
  - L511 ground shadow ellipse (none when lying).
  - L513 returns { defs, body } (wrapped in translate(0,dy) if S.dy).
- L516-520 `export svgDoc(chars, W, H, bg='none')`: full SVG document from many specs.
- L525-590 EXPRESSION PARTS `export EXT` = { eye, mouth, fx }:
  - EXT.eye (L531-551): lidHalf, angry, bigOval, dot, wideXL, shock, sparkle, happyXL, squeeze, closed, cry, spiral, x, tearful.
  - EXT.mouth (L552-571): smile, smileXL, smirkXL, flatXL, smileSmall, grinXL, teeth (teethW/teethH), gasp, gaspXL, wavy (wavyW), frownXL, wail, shout, evil, tongue, sideways, tiny, kiss.
  - EXT.fx (L572-589): sweat, sweats, vein, redMarks, steam, blush, tears, joyTears, sparkles, shockLines, gloom, stars, zzz, exclaim, question, heart.
- L592-619 24 more FACES presets (overwrites happy/angry/sad/surprised from L157-160): smug, happy, laugh, cheer, excited, shy, love, surprised, shocked, scared, worried, nervous, sad, crying, teary, angry, furious, annoyed, frustrated, skeptical, confused, evil, dizzy, sleepy, wink. => FACES now has 8 + 24 - 4 overlaps (happy, angry, sad, surprised) = standard, open, smirk, happy, angry, sad, surprised, talk + 20 new = 28 unique at this point.
- L621-644 ACTING HABITS (CB 2026-11-13): EXT.eye += squint, shut, lookSide (L624-628); EXT.mouth += tongueCorner, lipBite, pressed, nervous, proud (L629-640); EXT.fx += puff, held (L641-644).
- L645-658 more FACES presets, "use as face 'k:<name>' in film.json acts": think, concentrate, aim, lipBite, holdBreath, browUp, frozenTongue, glanceCam, nervousSmile, proud, slyWink. => FACES total 39 keys.
- NOTE on mouths / lip sync: char2d itself has only the 'talk' mouth (L195) and per-face mouths; no phoneme/viseme set. README L3 says lip-sync lives in memes2.mjs (another reader's file).
Unsafe / risky / broken (char2d): no I/O at all. Possible id collision: GID reset to 0 per drawCharacter (L210) while svgDoc concatenates all characters' defs; gradient/clip ids repeat across characters in one document (g0, g1, c2...), so the 2nd+ character may take the 1st character's gradients/clips. Whether the callers (castsheet etc.) render one SVG per character or prefix ids is checked in those files below.

### V/code/bodies.mjs (192 lines) - READ IN FULL
Purpose: the 14 body forms and the body size system. Imports INK (char2d), MEMES (memes.mjs), FEMALE, BABY, ELDER, BABY_HEAD, hairFor (memes2.mjs). No I/O.
- L3: forms are settings for drawCharacter in the station-master frame (ground 1010). bodyPts = 8 half-widths at T8 = [0,.03,.12,.32,.6,.82,.95,1] down the torso (L8).
- L10-19 `export prof(rows, {belly, sk=.8, hunch=0})` -> bodyPts(ctx) function; side view: front half = w*sk + belly, back half = w*sk - belly*.3, hunch pushes the top forward.
- L21-25 armsGen(top, sh, hd, bow=22, sideHd) hanging arms (front: two arms; side: one front arm).
- L26 local withHair(fn, key, shape) wraps a meme with memes2 hairFor (NOT the hair_lib withHair).
- L27-28 ln(), btn() helpers.
- L30-151 `export FORMS` (each {label, S:{...}}). 14 forms, with default coat, body numbers, default meme face and details:
  - standard (L32-36) 'standard (locked)': coat #7d8596, wTop 72, wBot 106, bodyTop 333, bodyBot 640, face {expr:'standard'}, arms armsGen(333,[60,52],[120,240]); details centre line + 2 buttons; backDetails => [] (plain back, rule 28).
  - chad (L39-44) 'gigachad (skipped leg day)': coat #2b2d3a, bodyTop 300, bodyBot 650, headK 1.18, legW 14, handR 20, meme MEMES.cool; V-torso prof; pecs/abs lines.
  - bigboi (L47-51): coat #d8473c, bodyTop 330, bodyBot 790, legW 20, hipW 40, stance 26, meme MEMES.hysterical; striped ball with suspenders.
  - noodle (L54-58): coat #5c9a5a, bodyTop 160, bodyBot 560, headK 1.32, meme MEMES.awkward; tall thin hoodie.
  - kid (L61-65): coat #f2c230, bodyTop 650, bodyBot 860, meme MEMES.starstruck; star on shirt, blue shorts.
  - dad (L68-79): coat #4c7fc0, thighCol #b9a47a, bodyTop 330, bodyBot 700, meme MEMES.tired; collar, belt with buckle, belly; own backDetails (yoke, pleat, belt loops, back pockets).
  - lady (L82-93) 'lady (dress)': coat #2f9e96, bodyTop 340, bodyBot 740, head 'egg', meme withHair(FEMALE.sassy,'bob','egg'); hourglass, polka dots, pink belt, wavy hem; backDetails with zip and bow.
  - elder (L96-101) 'grandpa (hunched)': coat #8a6a4c, bodyTop 440, bodyBot 720, head 'potato', headK 1.42, meme withHair(ELDER.grumpy,'gramps','potato'), hunch 40, cane in props (hard-coded y 612-1004).
  - baby (L104-107): coat #9fd0ef, bodyTop 860, bodyBot 975, head BABY_HEAD, headK 1.06, meme withHair(BABY.giggle,'curl',BABY_HEAD); onesie with heart.
  - toddler (L111-116): coat #f28c5a, bodyTop 790, bodyBot 930, head BABY_HEAD, headK 1.2, meme withHair(BABY.curious,'curl',BABY_HEAD); overalls.
  - teen (L119-125) 'teen (hoodie slouch)': coat #8a5cc4, bodyTop 350, bodyBot 650, headK 1.36, meme MEMES.deadInside, hunch 26; own arms (hands in pocket, hard-coded y 340-566).
  - teengirl (L128-133): coat #f0f0f4, bodyTop 360, bodyBot 640, head 'egg', headK 1.36, meme withHair(FEMALE.eyeRoll,'bob','egg'); blue cropped jacket, red pleated skirt.
  - brute (L136-141) 'brute (hunched)': coat #6e7a5a, bodyTop 310, bodyBot 700, headK 1.0, legW 22, hipW 34, stance 34, handR 26, meme MEMES.rage, hunch 60; arms reach y +610 (knuckles drag).
  - ghost (L144-150) 'ghost (floats, no legs)': coat #e9eef6, bodyTop 360, bodyBot 900, noLegs: true, meme MEMES.terrified; custom bodyPts with wavy 9-point hem; arms up.
- L152 `export ORDER` = standard, chad, bigboi, noodle, kid, dad, lady, elder, baby. L153 `export ORDER2` = toddler, teen, teengirl, brute, ghost.
- L159 `export SIZES = { thin: 1, standard: 1.56, fat: 2.05 }` (body width factor). L160 `SIZE_LONG = { thin: 20, standard: 55, fat: 90 }` px added to bodyBot. L161 `SIZE_HEAD = { thin: 1.5, standard: 1.62, fat: 1.74 }` (headK). L163 `SIZES_OLD = { oldThin: .58, oldStandard: 1, oldFat: 1.56, oldExtremeFat: 2.05 }`.
- L164-173 `export sizeChar(S, size)`: 'extremeFat' -> 'fat'; numeric size allowed; unknown name throws "no body size X (use thin, standard, fat)"; scales wTop/wBot, hipW, stance (+ (k-1)*14), and for the new names bodyBot += SIZE_LONG, headK = SIZE_HEAD, sizeName; replaces arms with castArms.
- L174-191 castArms(top, bot, sh, hd, bow, sideX) (CB 2026-11-15): "Same numbers as templates/motion_styles/rig.mjs and threejs_film/puppets.mjs". Front: two arms, hand at bodyBot-22. Side: shoulder 35 lower (SH2), hand at bodyBot-22. 3/4: near arm hangs down the side, fist at -.85 W; far arm in arms.back (drawn behind body). Each arm has len0 (old hanging-arm length) "so the rig and the bridge keep their approved armL (len0 x 1.24)".
- L192 `export formChar(name, x, view='front', dir=1)` -> { x, view, dir, ground: 1010, head: 'rick', ...FORMS[name].S, memeDy: 0 }.
Unsafe/broken: none (pure). Note: bodies FORMS still carry `legs`, `armW` values but char2d ignores S.legs (L219) and never reads armW (arm width = LEG) -> dead settings.

### V/code/cast.mjs (88 lines) - READ IN FULL
Purpose: the original hand-built reference character, the stationmaster (used by check_views as a reference). Imports INK, headPts from char2d.
- L2 GOLD #e2b13c, NAVY #26356a, GREY #b9b6bf.
- L4 `export const stationmaster = (x=300, view='front', dir=1, expr='standard')` -> drawCharacter spec. L5: an old numeric 2nd arg still works as a turn value (>.8 -> side, >0 -> 34).
- L7-8 spec: legs #1f2440 (ignored by char2d), coat NAVY, wTop 72, wBot 106, bodyBot 640, ground 1010, dy 150, head 'rick', face {expr, mouth:'none'} when standard (mouth under the moustache), eyeY 8, mouthY 56, memeDy 18.
- L9-13 arms: side one arm; back two arms; front ONE hanging arm on screen-left (the other arm holds the pocket watch, drawn in props L33-40).
- L14-32 details: red waistcoat, gold buttons, lapels, pockets, hem band, watch chain; back view: centre vent, two waist buttons, hem (L17-21).
- L33-40 props: arm + pocket watch (not in side view).
- L41-66 faceExtras: grey hair tufts front (L54-58), side-view hair following the head rim from under the cap to half way down (L48-53, CB 03:29), back-view hair wrap (L43-47), big grey moustache that squeezes on the far side when turned (L59-64).
- L67-86 hat: navy station cap with gold band, star badge (slides with fx), visor (front: centred under; side: sticks out forward; back: no badge/visor).

### V/code/castkit.mjs (109 lines) - READ IN FULL
Purpose: THE API a cast/sheet/episode file uses: build a character from a short spec on top of the rig. Imports char2d, memes.mjs (MEMES, memeDefs, P, L, ell, f1, star4, star5, heart, drop), memes2.mjs (FEMALE, BABY, ELDER, hairFor, memes2Defs), bodies.mjs (FORMS, formChar, sizeChar), memes3.mjs (TEEN, VILLAIN, MONSTER, memes3Defs), long_cloth.mjs (longCloth), outfit_lib.mjs (dress) and side-effect imports of outfits_100..500 (L32).
- L4-22 SPEC (header comment, the documented contract):
  name, label; form ('standard'|'chad'|'bigboi'|'noodle'|'kid'|'dad'|'lady'|'elder'|'baby'|'toddler'|'teen'|'teengirl'|'brute'|'ghost'); coat '#hex'; face 'standard' | memeName | ['female'|'baby'|'elder'|'meme'|'teen'|'villain'|'monster', name]; hair null|'bob'|'granny'|'gramps'|'curl' (memes2 presets); head 'rick'|'potato'|'bun'|'egg'|object;
  hat(H) head space (centre H.cx,H.hy, R 100; rig scales x1.5, strokes auto-thinned), drawn over face; headBack(H) behind the head; faceTop(H) over face under hat; details(B) clipped to torso, B = {cx, top, bot, w, defs, grad(col,x0,x1)}; behind(B) behind legs+body (capes, wings, quivers, tails); backOver(B) back view only, over body; props(B) in front of body, behind head; over(B) in front of everything; longCloth 'gown'|'tabard'|'robe'|'plain' or {style, length 'knee'|'midshin'|'ankle'|0..1, col, hem, hemW, folds, flare, pattern}; arms(B) -> {front:[{d, hand}]}, B.arm(side, hx, hy, bow).
  Not in the header but read by buildChar: size (L55), faceShadow (L57), keepFormDetails (L79), cane:false (L82), outfit / outfitPal / dress (L86-92), sideFarArm (L93-102).
- L23 frame: ground y = 1010; B.hy / B.K / B.R head centre / scale / radius on screen (100*K); B.shL/B.shR shoulders; B.hdL/B.hdR default hands.
- L24-25 style rules: ink #2a1a1f (6-8 head space, 4-6 body), flat colours with one light-left gradient, white skin, all limbs ink sticks; ONE giant silhouette signature readable as a black shape at 1/8 size.
- L35 exported colours GOLD, GOLDL, SILVER, BRONZE, WOOD, WOODD, STEEL, RED, CREAM, BLACK. L37-44 exported drawing helpers fillPts, poly, rect, circ, hl (white highlight streak), pole (stick in a hand), fist. Re-exports INK, smooth, brush, shade, tint, P, L, ell, f1, star4, star5, heart, drop (L33).
- L46-50 FACE(f): null for 'standard'; string -> MEMES[f]; [set, n] -> {meme, female, baby, elder, teen, villain, monster}[set][n] (unknown set throws TypeError).
- L52-104 `export function buildChar(spec, x)`:
  - L53-54 S = formChar(form, x) (view 'front', dir 1, ground 1010) + coat.
  - L55 spec.size -> sizeChar. L56 head. L57 faceShadow false passes through (V1.1 fix, matches CHANGELOG).
  - L58-61 B (body ctx) with head pos, shoulders parsed from the default front arms' path, B.arm() helper.
  - L65-68 S.meme combines headBack + meme under + hair back, and hair front + meme over + faceTop.
  - L69 S.extraDefs = memes3Defs().
  - L70-75 standard face: no meme; faceKit 'standard'; slideExtras true; hairBack/faceExtras carry headBack, hair, faceTop.
  - L76 hat wrapper passes {cx, hy, R:100, view, dir, turn}.
  - L78-84 body hooks wrapped with bodyB(ctx) (= B + view, dir, turn, defs, grad).
  - L85 longCloth -> S.skirt via long_cloth.longCloth(style, length (default 'midshin'), S, opts).
  - L86-91 OUTFIT hook: outfit: 'key' | ['key',{a,b,c}] | {key, pal} (+ outfitPal) -> outfit_lib dress(S, key, pal). L92 spec.dress(S) runs last.
  - L93-102 sideFarArm (opt-in, CB 2026-11-13/15): side view far arm drawn behind body, fist peeks at the body's FRONT edge a little above the near hand.
  - Returns the char2d spec S. The caller sets S.view / S.dir before drawCharacter (buildChar itself always gives view 'front').
- L105 `export renderChar(spec, x)` = drawCharacter(buildChar(spec, x)).
- L107 `export cloud(cs, col, sw)` bumpy cloud from circles (beards, fur, wigs, smoke). L109 `export bands(x0,x1,y0,y1,cols)` horizontal stripes.
Unsafe/broken: none (pure). Fragility: castkit imports every face file and all 500 outfits at load; one syntax error in any of them breaks every render (CAST_BRIEF2 L12 says so).

### V/code/long_cloth.mjs (50 lines) - READ IN FULL
Purpose: long cloth presets for char2d S.skirt (rule 24). Imports INK.
- L1-9 header restates rule 24; use: `formS = { ...FORMS.standard.S, ...COSTUME.doctor }` or `S.skirt = longCloth('robe', 'ankle', S)` or castkit spec.longCloth = {style, length, col, hem}.
- L13-24 doctor (coat #f2f4f6; lapels, blue shirt, pocket with two pens, stethoscope; backDetails; skirt len 200, flare 1.14, hem #d9dee5, hemW 14, split front with pockets).
- L26-33 knight (coat #b4bdc8 steel breastplate with gorget and rivets; skirt len 150, flare 1.12, red #b8262e, gold hem #e2b13c hemW 22, gold cross pattern).
- L35-43 emperor (coat #e9b93a gold robe, crossed red collar, dragon emblem, jade belt; skirt len 255, flare 1.3, red, gold hem hemW 46, folds 4, gold wave pattern).
- L46 `export COSTUME = { doctor, knight, emperor }`.
- L48 `export CLOTH = { gown: doctor.skirt, tabard: knight.skirt, robe: emperor.skirt, plain: { flare: 1.2, folds: 3 } }`.
- L49 `export LENGTH = { knee: .32, midshin: .51, ankle: .69 }`.
- L50 `export longCloth(style='plain', length='midshin', S={}, over={})` -> {...CLOTH[style], len: round((1010 - S.bodyBot) * LENGTH[length] or numeric length), ...over}. Note: ground 1010 hard-coded. castkit passes the whole spec.longCloth object as `over`, so its own `style`/`length` keys also land in the skirt object (harmless; char2d ignores them).
Unsafe/broken: none.

### V/code/grips.mjs (166 lines) - READ IN FULL
Purpose: hands that hold things (CB 2026-11-12). No imports. Coordinates rig px; angles screen degrees, 0 = +x, -90 = up (L13).
- L3-12 six grip kinds measured on Rick's clips: 1 POLE/HANDLE (object first, fist on top centred on the shaft, shaft out both sides; two hands = same straight line); 2 EDGE (fists on the front face half over the edge: sign, box, scroll); 3 BEHIND (shield/board covers the hand); 4 HANG (load hangs straight down from fist: lantern, bucket, bag); 5 SHOULDER (pole on the shoulder); 6 CLOSE-UP realHand() black glove with fingers. Every fist on an object gets finger-wrap marks (3 creases + thumb lobe).
- L17 colours WOOD, WOODD, WOODL, STEEL, STEELD, GOLD, GOLDD, RED. L20-24 shaft() wooden shaft with grain and highlight. L25 steelGlint.
- L28-84 `export GRIP_OBJECTS` (local frame, grip at (0,0), long axis +x; fields sw (shaft width), kind, angle default, draw(INK, s, o)):
  spear (L29, pole, -78), staff (L34, pole, -84), pointer (L35, pole, -12), broom (L36, pole, 104), shovel (L40, pole, 100), sword (L44, pole, -70), hammer (L49, pole, -60), torch (L51, pole, -80), handles (L54, pole, 20; cart/wheelbarrow handle), pole (L55, kind 'shoulder', 0), lantern (L56, hang), bucket (L60, hang), bag (L63, hang; draws a "$" text), sign (L65, edge, w 230 h 160, optional o.text drawn as SVG <text>), box (L69, edge, w 210 h 150), scroll (L74, pole, 0), shield (L76-83, kind 'behind', hand 'L', back() = inside planks/strap seen from behind, draw() = front with gold rim and rivets, o.r 118, o.col).
- L88-97 `export wrapFist(x, y, r, ax, kn=1, INK)` round fist + thumb lobe + 3 creases + shine.
- L101-114 `export realHand(x, y, ax, w, r, INK, kn=1, arm=null)` -> {under, over}: close-up glove hand (palm/wrist behind handle, four finger capsules over it, knuckle creases, thumb along top).
- L119-152 `export grip(spec, hands, env)` -> {under:[], over:[], back:[]}. spec {obj, kind?, angle?, at?, scale?, flip?, w, h, text, r, col, real?, dx, dy, old}; hands [[x,y]...] 1 or 2 fists; env {INK, r (fist radius, default 24), dir, arm:[[sx,sy] per hand], view}. Unknown obj falls back to staff (L120). hang (L124-127), behind (L128-133; back view shows the shield's inside with the fist on its strap, CB 2026-11-13), edge (L134-140; second hand defaults to +160 px), pole/shoulder (L141-151; two hands -> shaft angle from hand to hand; one hand -> spec.angle or object default, mirrored when dir < 0; back view: object in out.back and no fists drawn; spec.old = legacy "pasted over the hand"; spec.real = realHand close-up).
- L157-164 `export heldSvg(h, H, r, INK)`: MOTION LIBRARY HOOK. h = {hand, svg(x,y), wrap: deg, grip: {...}, hands: [0,1]}; H = the move's arms ({hand, sh?} per hand).
- L166 `grip.objects = GRIP_OBJECTS` ("poses.mjs reads each object's default hand (shield: 'L') and kind").
Unsafe/broken: none (pure). Minor: sign `o.text` is interpolated into SVG unescaped (a '<' or '&' in the text breaks the SVG).

### V/code/face_gear.mjs (180 lines) - READ IN FULL
Purpose: beards, moustaches, face accessories, tattoos, face paint (rule 27). Imports INK, shade, tint, headPts (char2d); HAIR_STYLES (hair_lib) is imported at L11 but NOT used anywhere in the file (dead import; it still forces hair_lib to load).
- L3 use: `withFace(spec, { beard: 'full', stache: 'handlebar', acc: ['roundGlasses','hoop'], marks: ['warStripes'], col: '#6b4423' })`, AFTER withHair/withGear; everything goes into spec.faceTop.
- L8 head space: centre 0,0, radius 100, eyes (+-40,-19), mouth (0,34).
- L13 module-level GID (ids 'fg'/'fc' never reset, so unique). L14 vol(): gradient fill for any #rrggbb.
- L28-46 beardShape(view, col, {y0=38, top=70, len=150, w=70, edge='ragged'|'fork'|'point'|'round'|'square', ticks=15, seed=3, sw=7.5, backShow}): starts ON the head outline (xe(y) = sqrt(100^2-y^2)-3, "FIT v2"), top >= 56 keeps the mouth free; side/back variants.
- BEARDS (export L76 `BEARDS`), each with label and era: full L49 ('any era: soldier, lumberjack, sailor'), short L50 (today), long L51 (prophet, hermit, prospector), wizard L52 (#e9e6df, point), viking L53 (fork, 800-1100 Norse), goatee L54, soulPatch L56, chinstrap L58, muttonChops L60 (1800s), sideWhiskers L65 (added CB 2026-11-14 goldrush Shopkeeper, 1830s-1860s), stubble L69 (70 random dots), pharaoh L71 (blue/gold false beard), santa L73 (#f4f2ee), braided L74 (gold ring ends). = 14 beards (README/VIEW_RULES say 13; sideWhiskers came later).
- MOUSTACHES (export L90 `STACHES`), label + era: chevron L81, handlebar L82, walrus L83, pencil L84, horseshoe L85, fuManchu L86 (label 'Long thin drooping'), dali L87 ('Upturned needle'), imperial L88, bushy L89. = 9.
- ACCESSORIES (export L126 `ACCESSORIES`): roundGlasses L96, squareGlasses L97, catEye L98, aviators L99, shutter3d L100 (3D glasses), monocle L101, eyePatchMed L102, plaster L103, scar L104, eyeScar L105, freckles L106, mole L107, bindi L108, makeup L109, clownNose L110, pipe L111, lollipop L112, wheat L113, wheatOther L114 (moonrakers 2026-11-13), pacifier L115, hoop L116, drops L118, studs L120, earbuds L122, headset L124. = 25 (README says 24; wheatOther added). Earrings/earbuds/headset return {fixed} (stay on the head, not slid) and have .back = true (show from behind).
- MARKS (export L163 `MARKS`), kind 'tattoo' (colour TAT #31465c): tear L133, anchor L134, stars L135, barbed L136, web L137, heart L138, bolt L139, rose L140, barcode L141, tribal L142 (label 'Curved lines (half face)'), cross L143, thirteen L144 (SVG text "13"). = 12. kind 'paint': clown L147, mime L148, sugarSkull L149, tiger L150, fanFlag L151, warStripes L152, woad L153, camo L154, kabuki L155, eyeBlack L156, blush L157, geisha L158, zombie L159, festival L160, holi L161, butterfly L162. = 16.
- L166 SL = { '34': [23.1, .879], side: [34, .78] } "the rig's slide of the face layer: x' = s + k x" (must match char2d L502 slide numbers .42*R*.55 = 23.1, 1-.22*.55 = .879; side .34*100 = 34, 1-.22 = .78).
- L167-180 `export withFace(spec, opts)`: returns new spec with faceTop chained after any existing faceTop. head shape guess: spec.head or lady/teengirl 'egg', elder 'potato', else 'rick'. col = opts.col || spec.hairCol || '#6b4423'. Marks: clip polygon = head outline mapped back through the slide, mix-blend-mode multiply on the same element (L174-175). Beard and fixed accessories wrapped in the inverse slide so they stay on the head; staches/slid accessories slide with the face. Back view: marks and stache skipped; accessories only if fn.back. Facing left: whole group scale(-1,1). opts values may also be functions (custom pieces).
Unsafe/broken: none (pure). Dead import HAIR_STYLES.

### V/code/faces_teen.mjs (164 lines) - READ IN FULL
Purpose: TEEN meme face set (CAST_BRIEF2). Imports INK, brush (char2d); PINK, BLUE, RED, GOLD, f1, ell, P, L, drop, star4, heart, brow, teethRow, steamBurst (memes.mjs).
- Face contract (L1): each face (cx, hy) => { skin?, rot?, sx?, sy?, under?, over: [] } in head space R = 100; eyes ~hy-14 (dx 34), mouth ~hy+40 (L3).
- L7-11 `export TEEN_DEFS` gradients teen_screen, teen_blush, teen_love, teen_grey (static ids).
- L13 T(): Arial Black caption text with light stroke. L14-29 helpers finger (white sausage fingers), freckles, pimple, cheeks (unused in faces below? cheeks is defined L19; not referenced by any face), braces, lidEye, shut, squeeze, shiver.
- L31-164 `export TEEN` faces (name, line, what it shows, text drawn, skin):
  cringe L33 (scrunched sideways, bared teeth, shiver lines, text "CRINGE", skin teen_grey, rot 8);
  whatever L45 (eye-roll, "pfff", "whatever", rot -10);
  phoneZombie L56 (lit blue from below, "1%" battery, "scroll", skin teen_screen);
  bracesGrin L69 (ear-to-ear braces, freckles, sparkles);
  sulk L80 (pout lip, puffed cheeks, pimple, rain cloud, "hmph");
  mortified L91 (red head, "MOM, STOP!", skin teen_blush);
  smugOk L101 (half-lid smirk, OK hand sign, "ok");
  hype L113 (screaming with braces, "LET'S GOOO!");
  crush L125 (heart pupils, blush, floating hearts, "senpai", skin teen_love);
  deadpan L135 (half-lid stare, flat line, pimples, "...");
  ugh L144 (head back, groan, tongue, "UGHHHH", skin teen_grey);
  selfie L153 (wink, tongue, peace sign, freckles, "#nofilter"). = 12 faces.
- No side/back variants: these meme faces are flat drawings that char2d slides/squashes for 3/4 and side (char2d L499) and hides in back view.
Unsafe/broken: none. Unused helpers: cheeks (L19); imports BLUE, GOLD, steamBurst not used here (harmless).

### V/code/faces_villain.mjs (160 lines) - READ (lines cut at ~330 chars; every line seen, the tails of the longest drawing lines are path numbers)
Purpose: VILLAIN meme face set. Imports INK, brush (char2d); PINK, BLUE, RED, GOLD, f1, ell, P, L, drop, star4, brow, teethRow, veins (memes.mjs).
- L7-11 `export VILLAIN_DEFS` gradients villain_purple, villain_noir (dark top half, light bottom), villain_soot, villain_glow.
- L13-21 helpers: VRED, VPURD, SOOT, GOLDD; T() caption text; vbrow (sharp villain brow); hand, fistW (white fist), shake, puff.
- L23-160 `export VILLAIN` (12): laugh L25 ("MWAHAHA!", "HA", fangs, rot -16); scheme L37 (side glance, steepled fingers, "hmm..."); sneer L47 (curled lip, fang, "tch."); maniac L58 (saucer eyes, bloodshot, huge grin, "hee"); coldStare L70 (red glowing slit eyes, skin villain_noir, "..."); fury L80 (purple head, veins, lightning, "GRRRR", skin villain_purple); gloat L95 (heavy lids, closed-teeth grin, "heh."); whisper L105 (hand cupped, shadow, "psst...", "shh"); twitch L115 (one saucer eye, one twitching, "twitch"); curses L127 (soot, smoke, shaking fist, "CURSES!", skin villain_soot); greedy L138 (gold "$" coin eyes, drool, rubbing hands, "hehe"); fakeAngel L151 (halo + horns in `under`, red-glint eye, fang, "who, me?").
Unsafe/broken: none.

### V/code/faces_monster.mjs (179 lines) - READ (lines cut at ~260 chars; every line seen)
Purpose: MONSTER meme face set. Imports INK, brush, headPts, smooth, inkRing, faceKit (char2d; headPts/smooth/inkRing/faceKit unused here); PINK, BLUE, RED, GOLD, GREEN, f1, ell, P, L, drop, star4, star5, heart, brow, teethRow, blush (memes.mjs).
- L7-13 `export MONSTER_DEFS` 12 radial skin gradients: monster_green, _blue, _purple, _patch, _ghost, _grey, _teal, _bone, _swamp, _fur, _red, _lilac (monster faces change skin colour; human faces stay white).
- L15-24 helpers T, q (quadratic point), stitch, merge (stroke-then-fill merged outline), bubble, fly, glossy eye.
- L26-179 `export MONSTER` (12): roar L28 (jaw drops below head in `under`, fangs, spit, "RAWR!", monster_blue); cyclops L41 (one bloodshot eye, horn, monster_purple); patchwork L53 (stitched patches, mismatched eyes, "uhh", monster_patch); booo L65 (hollow eyes, long O mouth, "BOOO!", monster_ghost, sy 1.12); goblin L74 (bat ears in `under`, slit eyes, hook nose, "hehe", monster_green); troll L89 (underbite, tusks, unibrow, warts, flies, monster_grey); blob L104 (three eyes, drips in `under`, bubbles, "glrbl", monster_teal); skull L116 (sockets, heart nose, cracks, "clatter", monster_bone); swamp L130 (slime cap, drips, "blub", monster_swamp); werewolf L144 (fur tufts in `under`, muzzle, fangs, "GRRR", monster_fur); demon L159 (horns, glowing eyes, goatee, "heh", monster_red); shy L171 (glossy violet eyes, horn nubs, blush, "...", monster_lilac).
Unsafe/broken: none.

### V/code/head_gear.mjs (226 lines, 43 KB) - READ (lines cut at ~280 chars; every line seen; cut tails are path data)
Purpose: helmets, hoods, masks (rule 26, fit rule 33). Imports INK, shade, tint, brush (char2d); withHair (hair_lib).
- L2-6: `withGear(spec, hairKey, { helmet: 'knight', mask: 'medical', col, pieces })`. A helmet is a hair_lib hat (over the hair, never slid in 3/4); open helmets press hair flat and hair shows at sides/back; full helmets and hoods (`covers: true`) hide the hair; a mask is drawn in spec.faceTop so it slides with eyes and mouth and sits UNDER the hair. Head space centre 0,0, R 100, facing +x in side view.
- L11-12 module GID 'hg' ids; vol() gradient per fill. L20 palette STEEL, STEELD, STEELL, BRONZE, BRONZED, GOLD, LEATHER, LEATHERD, RED, OLIVE, WHITE, BLACK. L21 rivets, L22 plume.
- HELMETS: each h(PP) -> svg[] with PP from hair_lib (view, crownY, brimY, widthAt(y), onHair, v34); each has front / side / back drawings:
  1 knight L27 (bascinet, nasal bar, rivets, red plume; covers L34);
  2 greatHelm L36 (crusader bucket, eye slit, gold cross, breathing holes; covers L42);
  3 viking L44 (iron cap, bronze band, nasal guard, two horns);
  4 roman L53 (bronze galea, cheek guards, neck guard, red crest);
  5 spartan L65 (Corinthian, T opening, tall crest; covers L70);
  6 kabuto L72 (lacquered ribbed bowl, gold crescent, layered neck guard, red cords);
  7 soldier L84 (1940s olive steel pot, net lines, chin strap);
  8 pilot L93 (leather cap, ear flaps, goggles up; covers L100);
  9 moto L102 (red full-face, visor, chin vents, stripe; covers L108);
  10 bike L110 (vented foam, straps);
  11 hardhat L119 (yellow, ridge, badge);
  12 fire L128 (red, comb, long rear brim, brass shield with number text);
  13 astronaut L139 (glass bubble r 150 round the head, returns {back, front}, collar ring, antenna);
  14 football L146 (shell, stripe, face-mask bars; covers L151);
  15 diver L153 (brass ball, bolted porthole, collar; covers L158);
  16-18 hoods via hood(c, open, deco) L163-167 (covers = true): ninja L168 (#2a2b3a eye slit), luchador L169 (#e23b3b, gold-rimmed eyes), balaclava L171 (#26242c).
  = 18 helmets/hoods. L160-162: SX = 23.1, SK = .879 and shx() move path x coordinates so 3/4 eye holes follow the rig's face slide (x' = 23.1 + .879 x).
- L172-177 FIT v2: fitS(fn, s) scales the whole piece; `export SHELL_FIT = { knight: .94, greatHelm: .97, spartan: .95, pilot: .97, moto: .91, football: .93, astronaut: .86, diver: .88, ninja: .97, luchador: .97, balaclava: .97 }`. L178 `export HELMETS`.
- MASKS m({view, X}) -> svg[] (face layer; side view uses X(trueX) = (v-34)/.78 so the piece lands on the profile after the slide): medical L185, domino L187, masquerade L189 (feathers), bandana L192, plague L194 (beak), gas L197, hockey L199, oni L201 (horns, fangs), welding L204, scuba L206, eyepatch L208, groucho L209 (glasses + nose + moustache), kitsune L211 (fox). = 13. L213 full-face masks (stay on head in 3/4, only holes follow eyes): plague, gas, hockey, oni, welding, kitsune. L214 `export MASKS`. L183-184 module-level mutable flag SLIDE toggled during a mask call (not re-entrant, fine in single-threaded use).
- L217-226 `export withGear(spec, hairKey, opts)`: hat = HELMETS[opts.helmet] (or function, or opts.hat); s = withHair(spec, hairKey, {...opts, hat}); mask added to faceTop after existing faceTop; back view: no mask; facing left: scale(-1,1).
Unsafe/broken: none (pure).


## templates/vector2d_characters/code/head_wear.mjs (271 lines) - READ IN FULL (long lines cut at 230 chars; cut parts are SVG path maths)
Purpose: era/job hats (HATS2) and head pieces (PIECES2) on top of hair_lib's own HATS/PIECES; wear() is the front door (looks here first, then hair_lib).
- L1-7 header: wear(spec, hairKey, {hat, pieces}); hat fn gets PP {view, brimY, crownY, widthAt(y), onHair(angle,push)}.
- L8-10 imports INK, shade, tint, brush (char2d); withHair, HATS, PIECES (hair_lib).
- L11 `export const HAT_INK = 1.25` (ink width multiplier). L12 module GID counters 'hw'/'hc'/'hn'/'nc' (gradient/clip ids; same multi-character id-collision caveat as char2d).
- L14-19 TEX: creases + shine on every hat (opt out with data-flat="1"). L20-27 P(): bevel fill = light rim, dark rim, ink outline. L28-33 helpers L(), ring, dot, star, ell.
- L34 palette GOLD, RED, BLACK, WHITE, FELT, NAVY. L37-42 CROWN shapes dome / cyl / cone / pinch. L43 brimAround (sag, rise). L44 peak (cap peak per view). L45 band. L46 G(PP, frontDrop, sideDrop, height) -> {v,y,w,top} fits crown to head. L48-49 H = {}, hat(key,label,era,fn).
- HATS2 catalogue (key - label - era, line): pirateBandana L51; tricorn L56; kepi L61; bucket L63; cowboy L66; fedora L69; bowler L71; stovepipe L76 (CB 2026-11-14 goldrush; bandCol, wearCol); slouch L84 (uses PP.notch); nightcap L97; boater L106; witch L108; sunHat L110 (bandCol); farmStraw L116 (moonrakers 2026-11-13); conical L127; pith L129; baseball L132; capBack L134; beanie L136; police L138; sailor L140; graduation L142; nurse L144; "tall and special" L146: chef L147; crown L149 (5 points, 3 jewels); jester L152; wizard L155; party L157; santa L159 (pom mirrored in side view); fez L164; ushanka L166; nemes L171 (pharaoh, own back/side/front paths); mitre L175; headscarf L177 (babushka, own paths per view); hood L181 (hoodie up); kippah L185; deerstalker L187; propeller L193. Total 38 hats (counted with grep; README/rule 30 say 34 - stovepipe, slouch, nightcap, farmStraw were added later). L195 `export const HATS2 = H`.
- Colour hooks used by hats: PP.wearCol (main colour), PP.bandCol, PP.dir.
- L197-200 HEAD PIECES: pc(key,label,fn); at(Pp, frontAngle, sideAngle, backAngle, push) -> Pp.onHair point.
- PIECES2 catalogue (line): flowerCrown L201; headphones L203; catEars L206; bunnyEars L208; devilHorns L210; halo L212; antlers L213; unicornHorn L215 (none in back); feather L217 (wearCol, moonrakers 2026-11-13); mallardFeather L221 (wearCol vane, accentCol speculum; clipPath id 'mf'+GID); sweatband L230; bigBow L231; starClips L233; headLamp L234; antenna L237 (alien); arrow L239 (joke arrow through head); sleepMask L240; earPencil L247 (CB 2026-11-14 goldrush; reuses hair_lib PIECES.pencil at .74 by string-replacing colour #f2c230; hidden in side view when dir<0; stays on wearer's right in every view). Total 18 (README/rule 30 say 16; mallardFeather and earPencil are later additions). L252 `export const PIECES2 = Q`.
- L256 nemes, headscarf, hood flagged .wraps = true (never scaled).
- L257 `export const HAT_SIZE = {scale:1, drop:2}` (v2 2026-11-12; v1 was drop 0).
- L258-260 `export const BRIM_SHADOW = 0` (CB rule 2026-11-12: no hat/hair shadow on faces; old .28; "do not turn back on without CB").
- L261-271 `export function wear(spec, hairKey, opts={})`: opts.hat = function or key (HATS2 first, then hair_lib HATS); opts.hatScale/hatDrop override HAT_SIZE (scale about brim line); opts.hatCol, opts.bandCol recolour; opts.pieces = keys/functions (PIECES2 first, then hair_lib PIECES); opts.pieceCol, opts.pieceAccent; returns withHair(spec, hairKey, {...opts, hat, pieces}). Unknown keys silently give undefined hat/piece fn (piece map would then fail when called: fn undefined -> TypeError inside withHair - not checked).

## templates/vector2d_characters/code/hair_lib.mjs (525 lines) - READ IN FULL (lines cut at 200-220 chars; cut parts are path maths / gradient stops)
Purpose: hair as a "cap" that hugs the head per view, plus head pieces and simple hats; feeds castkit spec via withHair().
- L1-16 header (CB 2026-11-12): Rick hair grammar - cap with thick ink, ends at brow line, never covers eyes; 3 tones + dark strands + one light streak; ONE silhouette break; under a helmet the sides/back still show. Views per VIEW_RULES 3-5, 18-19: 3/4 = front hair unchanged; side = hair round back of head; back = head fully covered. Usage example withHair({name:'curie', form:'lady', ...}, 'gibson', {col, pieces:['barrette'], hat:null}). Head space centre (cx,hy) R=100.
- L17 imports INK, shade, tint, sampleSmooth, brush, HEADS (char2d). L21 module counter UID (ids 'hl','hb','hc','lk' + UID -> ids unique within one Node process; fine within one SVG).
- L22-27 P, L, ring, ell, poly, open helpers.
- L30-35 `export function headEdge(a, shape='rick')` (same formula as char2d headPts; shape = HEADS key or object). L36 edge(a, push, shape).
- L39-42 tones(col,y0,y1,lite,dark) linear gradient light crown -> base -> darker. L43 BLUR filter. L44 OUT=9.5 outer hair ink, IN=7.5.
- L47-50 volAt(st,a): volume side->top with power p (default 1.4) and sweep. L51-57 texture: edge types spiky / wavy / shaggy (smooth default; 'curly' and 'locks' handled separately). L58-63 outerPts (flatY cut for flat-top). L65-69 curlRing.
- L72-75 frontInner (fringe fr = y at x 60,30,0,-30,-60; sideIn, sideLow, drop). L77-81 sideInner (sd: nape, front, napeY, hairY, inner). L82-85 backInner (bd, napeY). L88-99 capShape(st, view, shape).
- L105-127 strands/highlights: arcAt, streak, shading() (soft dark band inside hairline, buzz dots, cornrow rows, light streaks unless noShine, top reflection, up to 4 dark strands). L128 curlArcs. L130-143 locks() spiky separate locks with own gradient.
- L148 colours BROWN, DARK, BLACKH, GINGER, BLOND, GREY, AUBURN, CHESTNUT.
- L149-237 `export const HAIR_STYLES` - 75 styles (README said 74). Fields: label, era, age (v3+), col, top, side, p, sweep, edge, fr, sideIn, sideLow, drop, bd, napeY, sd, long{len,w,hem}, extra, lines, shine, flow, buzz, bald, shaved, rows, noShine, flatY, crestCol, split.
  men/anyone: sidePart L151; cowlick L153; spiky L154; curlyCrop L155; slickBack L156; buzz L157; pompadour L158; mohawk L159; baldTufts L160; combOver L161; afro L162; mullet L163; topknot L164 (samurai); romanCurls L165; bowlCut L166; longWild L167; queue L168 (Qing); dreads L169 (locs).
  women/anyone: gibson L171; lowBun L172; longStraight L173; ponytail L174; braids L175; fingerWave L176; beehive L177; perm L178; flowing L179; egyptBob L180; pigtails L181; pixie L182; geisha L183 (shimada); doubleBun L184.
  v3 ages (CB 03:01): babyWisp L188; toddlerCurls L189; centrePart1840 L192 (CB 2026-11-14 goldrush); curtains90 L193; emoFringe L194; wildWhite L195; grannyBun L196; elderGrey L197; tonsure L198.
  v3 eras: victoryRolls L200; ringlets L201; feathered L202; flattop L203; moptop L204; powderWig L205; manBun L206; twoBlock L207.
  v3 cultures: afroPuffs L209; cornrows L210; bantuKnots L211; fade L212; plainsBraids L213; vikingBraids L214; sangtu L215 (Joseon); indianBraid L216; himeCut L217; mongolBraids L218; maoriTopknot L219; mexicanBraids L220.
  v4 modern (CB 03:08): quiffFade L223; texturedCrop L224; slickUnder L225; messyBun L226; wolfCut L227; sleekBob L228; beachWaves L229; halfUp L230; sideShave L231; boxBraids L232; curlyLong L233; curtainLong L234; braidedPony L235; splitDye L236 (two-colour split via split colour).
  Styles with long hair below the head (long:{}): lines 163, 167, 173, 179, 200, 202, 214, 217, 227, 229, 230, 234.
- L240-247 bunAt, braidSeg (chain of lens shapes), tie. L248-407 EXTRA(key, view, T, st) -> {back, front}: cases partLine, centrePart, cowlick, combLines (defined but used by no style), quiff, crest, tufts, combover, chonmage, queue, fringeCurls, locs, topBun, lowBun (hidden in front view), ponytail, braids, waves, hive, egyptBand, pigtails, shimada, twinBuns, wisp, tonsure, rolls, ringlets, flicks, wigRolls, manBun, undercut, puffs, knots, fadeSides, braidsLong, sangtu, jasmineBraid, sideLocks, loopBraids, tikitiki, crownBraid, messyBun, shavedSide, boxBraids, braidPony. Cross-check: every 'extra' used by a style has a case (checked with grep/comm).
- L410-421 longHair(): behind head in front/side, over it in back view; hems straight / wavy / shaggy.
- L425-442 `export const PIECES` (10): flower L426, bow L428, headband L429, barrette L431, tiara L432, laurel L434, sticks L436, pencil L437, goggles L438, shades L440.
- L445-476 `export const HATS` (10): helmet L446 (Rick cart-army kettle helmet), flatcap L450, beret L454, tophat L456, straw L459; culture coverings (v3): turban L464, hijab L468 (covers hair and neck, face open), kufi L472, sombrero L474.
- L480-517 `export function hairLayers(key, H, opts)`: throws 'unknown hair <key>'; opts.over (override style fields), opts.shape, opts.col, opts.underHat (top<=6, side<=14, edge smoothed; tall extras cowlick/quiff/crest/topBun/hive/shimada/twinBuns/chonmage dropped), opts.pieces, opts.hat, opts.brimY (default -48). View '34' is drawn as 'front'. Builds PP = {view, dir, onHair, crownY, brimY, widthAt, col, v34}. A hat fn with .covers, or opts.hat === 'hijab' (string), empties all hair layers. Hat may return {back, front} or array. Output wrapped in translate(H.cx, H.hy) and scale(-1,1) for dir<0. Returns {back, front, anchor:{crownY, brimY}}.
- L521-525 `export function withHair(spec, key, opts)`: head shape = opts.shape || spec.head || lady/teengirl->egg, elder->potato, else rick; underHat true when a hat is given; returns spec with hair: undefined, headBack = old headBack + long hair, hat = front hair + pieces + hat, then old spec.hat on top. Note: hairLayers is run twice per draw (once for headBack, once for hat).
- Possible bug (reasoned from code, not run): through head_wear.wear(), opts.hat becomes a wrapper function, so the string test `opts.hat === 'hijab'` at L513 is false and HATS.hijab has no .covers flag -> hair is NOT cleared under a hijab chosen via wear(); fringe could show inside the face opening. withHair(spec, key, {hat:'hijab'}) directly works as intended.

## Sheet / board scripts in templates/vector2d_characters/code (all READ IN FULL; long lines cut at 400-420 chars, cut parts are HTML/SVG layout)
Common pattern: build SVG strings in Node, then Playwright chromium.launch() -> page.setContent(svg or HTML with base64 <img>) -> page.screenshot(PNG). No network calls; setContent only. Writes: one PNG at the path given (argv) or under ./out/ relative to the current directory (out/ must already exist; none creates it). Playwright is required two ways: plain require('playwright') (bible_sheet, face_sheet, gear_sheet, hairlib_sheet, pieces_sheet, size_lock_sheet, size_sheet, wear_sheet) or hard-coded require('/opt/node-tools/node_modules/playwright') (board2, board3, bodyboard, bodyboard2, castsheet; author's cloud box path - breaks elsewhere).
- bible_sheet.mjs (26): `node bible_sheet.mjs sheets/sheetNN.mjs [out.png]` -> default out/<sheet>_sizes.png. Imports CAST from the sheet file (dynamic import of argv[2] = runs whatever file is passed), maps bibleSpec; 2 rows x 5 at SW 600, ROWH 1420; per-character id prefix k<i>_ for ids matching [gc]\d+; far-away silhouette strip at 1/6 size with ink colour-matrix filter; labels from spec.label/name (unescaped text into SVG).
- bible_sizes.mjs (15): CB lock 2026-11-12 19:24. L6 `export FORM_SIZE` noodle->thin, standard->standard, dad->standard, chad->fat, bigboi->fat, brute->fat (story forms lady/kid/elder/baby/toddler/teen/teengirl/ghost unchanged). L7 `export BIBLE_OVERRIDE = {}`. L8-12 `export bibleSpec(spec)` (keeps spec if size set or form not in map; else form 'standard', size, bibleFrom). L14 `export async bibleCast(n)` imports ./sheets/sheetNN.mjs (sheets 01-15 exist). L15 `export async bibleChar(name)` searches sheets 1-15, throws 'no cast member'. Sheet files are not changed so running films keep old bodies.
- castsheet.mjs (25): `node castsheet.mjs sheets/sheet01.mjs [out.png]` -> out/sheet01.png; same layout as bible_sheet at SW 520, ROWH 1310, DY 210; 10 characters + silhouette strip. Id prefixing covers only ids 'g<n>'/'c<n>'; char2d's 'fs<n>' face-shadow filter ids (char2d L492) are NOT prefixed -> duplicate ids across characters on one sheet (first definition wins in a browser; possible wrong shadow, not fatal).
- board2.mjs (18): face board for a memes2 set: `node board2.mjs <set> [cols]` -> out/<set>_board.png; LABEL map lists the memes2 face names (sassy ... cackle; baby set; elder set) and the lip-sync mouth shapes rest, MBP, AI, E, O, U, FV, L, WQ, CDGK (label 'C D G K S T') and blink open/half/closed, woman open/half/closed (these live in memes2, not mine). Strokes scaled 1/sqrt(K), K=1.5.
- board3.mjs (23): `node board3.mjs teen|villain|monster [cols]` -> out/<set>_board.png from memes3 TEEN/VILLAIN/MONSTER; head shape rick/rick/potato; uses M.skin, rot, sx, sy, under, over (meme contract).
- bodyboard.mjs (18): `node bodyboard.mjs [view] [out]` -> out/bodies_<view>.png; ORDER forms with slot widths; drops meme face for non-front views; per-form id prefix.
- bodyboard2.mjs (18): same for ORDER2 (+kid, standard) -> out/bodies2_<view>.png.
- face_sheet.mjs (17): argv out.png, combos JSON [[title, hairKey, faceOpts, coat, gearOpts]], opts {perRow, views, tw, th, dir}; withFace(withGear(...)); one <svg> per cell (no id clash). dd() strips duplicate attributes inside a tag - sign that the generators can emit duplicate attributes (invalid XML) that the sheets clean up.
- gear_sheet.mjs (17): combos [[hairKey, helmet, mask, title, coat]] via withGear.
- hairlib_sheet.mjs (23): every hair style (or argv[3] comma list) in front/side/back; opts {views, tw, th, perRow, form, coat, pieces, hat}; imports fs (unused).
- of_check.mjs (5): QA loop, no browser: every OUTFIT x sizes [undefined, thin, standard, fat, oldThin, oldExtremeFat] x 4 views; reports 'NaN/undefined' text and duplicate attributes; prints counts. Writes nothing.
- outfit_cols.mjs (8): shared colour constants for outfits_200-500 (NAVY, CREAM, ... ~45 names) and sd (shade), tn (tint), K(len, col, fo) skirt helper using outfit_lib SK. Not a sheet; a module.
- outfit_hook_test.mjs (6): checks five ways to dress give the same md5 (dress(), outfit+outfitPal, ['key',pal], {key,pal}, dress fn, twice) and that outfit 'nope' throws. Writes nothing.
- pieces_sheet.mjs (16): combos [[hairKey, pieces[], hat, title, coat]] via withHair; 3 views.
- size_lock_sheet.mjs (16): 3 sizes x 4 views; opts {coat, lock, outfit[], hair, long, head}; when !O.lock it MUTATES the shared FORMS.standard.S.bodyBot (640 + long) and, with O.head, FORMS.standard.S.headK - global side effect inside that process (tool for choosing the lock, not for production). deviceScaleFactor 1.5.
- size_sheet.mjs (15): sizes thin/standard/fat/extremeFat (bodies.sizeChar maps extremeFat -> fat, bodies L165) x 4 views.
- wear_sheet.mjs (17): combos [[hairKey, hat, pieces[], title, coat, extraOpts]] via head_wear.wear; opts.up shifts view box.
- wear_sheets.mjs (8): runs `node wear_sheet.mjs` twice via child_process.execFileSync (no shell) -> hats_34.png (all HATS2, front+side) and head_pieces_16.png (all PIECES2, 4 views) in the current directory. Only child-process use in my files.

## views_golden small files (folder S2 = extracted/RicksClips_V1.1_2_character_views/RicksClips_Skill_V1.1/templates/vector2d_characters/views_golden/) - READ IN FULL
- _pc_check_log.txt (21): a past run of the view guard on the author's PC: stationmaster, inspector, lady, dad, jack x front/34/side/back all ok (inspector differs 0.065-0.071 % in a small box = font lettering); "RESULT: PASS ... (5 characters x 4 views)". Predates the goldrush rows.
- rows.json (65): approved = CB 2026-11-11 22:28 on sheet v8 ("Perfect. Now lock it."); max_diff_pct 0.05; characters: stationmaster (puppet 'stationmaster'), inspector ('cast:railway', allow_pct 0.12, system-font lettering), lady ('form:lady'), dad ('form:dad'), jack ('cast:jack', sheet episodes/baboon-signalman/cast/sheets/jack.mjs), goldrush_shopkeeper ('cast:shopkeeper', episodes/goldrush/cast/sheets/goldrush.mjs, CHAR_GR_001), goldrush_clerk / goldrush_miner / goldrush_rival ('cast:clerk'/'cast:miner'/'cast:rival', goldrush2.mjs, CHAR_GR_002-004), goldrush_chipseller / goldrush_customer (goldrush_today.mjs, CHAR_GR_005-006). Puppet id forms seen: bare name, 'form:<form>', 'cast:<name>'.
  BROKEN REF: no episodes/ folder anywhere in the extracted bundle (checked with find) -> rows jack and the six goldrush rows point at sheet files that are not shipped; the golden PNGs for them are shipped (views_golden/*.png, _last_run/cast_*), so the pictures exist but those characters cannot be re-rendered from this bundle.
- limbs_v13/README.md (8): template v13 limbs LOCKED CB 2026-11-12 00:10 ("Ok lock"); install note: push to "the PC" after v12, add-only, back up first; char2d/bodies -> templates\vector2d_characters\, threejs_film/poses.mjs (new poses sit_chair, cheer; arm() elbow, elbowDir, elbowAt; arms = leg width; bigger fists), VIEW_RULES rules 22 rewritten / 23 new; then run node tools/check_views.mjs and tools\refresh_installed_skill.py (Windows-style paths).
- limbs_v13/chair_scene_test.mjs (41): imports ./char2d.mjs, ./memes*.mjs, ./bodies.mjs, ./cast.mjs, ./puppets.mjs from its OWN folder - none of those are in limbs_v13/, so it only runs after being copied next to them (README says "tools/"). Playwright hard path /opt/node-tools. Renders svgFor({puppet: who}, {view, dir:1, pose:'sit_chair+cheer', face}) as a card image (800x1500 card scaled 1.25) in a 1080x1920 test room (yellow wall "OUR WINNERS", 4 frames, two chairs, seeded speckle floor) -> scene.png. Shows: poses combine with '+', card is placed as an <image>; this is the Rick cashier comparison.
- limbs_v13/pose_views_sheet.mjs (12): same import caveat; renders poses[0] (default 'stand') for form:standard and form:dad in 4 views (cards 400x750 display) -> out.png. Note: rows built for two puppets, only the first pose in argv is used.
- Card size fact (from threejs_film/puppets.mjs L5, not my file, read only that line): CARD = {W:800, H:1500, CX:400, GY:1440}; svgFor(entry, st) at L240; initPuppets(mods) L7.

=====================================================================
## Unsafe / risky / broken (all my files)
- No network calls, no API keys, no deletes, no installs in any assigned file. Writes: only PNG screenshots by the sheet scripts (path from argv or ./out/, ./hats_34.png, ./head_pieces_16.png in the current directory). Child process: wear_sheets.mjs runs `node wear_sheet.mjs` via execFileSync (no shell). Dynamic import of a path given on the command line: bible_sheet.mjs, castsheet.mjs (runs whatever .mjs file is passed).
- Hard-coded personal/cloud paths: require('/opt/node-tools/node_modules/playwright') in board2, board3, bodyboard, bodyboard2, castsheet, limbs_v13 scripts; CAST_BRIEF.md /tmp/claude-0/... scratchpad, /mnt/project-files/new-characters/..., /mnt/user-data/uploads/...; VIEW_RULES mentions a OneDrive backup; limbs_v13 README uses Windows paths (templates\..., tools\refresh_installed_skill.py) and "push to the PC".
- Missing from bundle: episodes/ folder (rows.json jack + 6 goldrush characters, VIEW_RULES example jack.mjs); CAST_BRIEF reference images and out/*_board.png; limbs_v13 scripts import ./puppets.mjs, ./char2d.mjs etc. from their own folder where those files are not present (must be copied first).
- Likely bugs (reasoned, not run): (1) char2d resets its id counter per character (L210) and svgDoc / castsheet / bible_sheet put several characters in one SVG; castsheet/bible_sheet prefix only 'g<n>'/'c<n>' ids, not 'fs<n>' face-shadow filters -> duplicate ids across characters. (2) Hijab chosen through head_wear.wear() does not clear the hair (hair_lib L513 tests the string 'hijab', wear passes a function). (3) Unknown hat/piece key in wear() gives undefined and fails later with a TypeError, not a clear message. (4) grips sign text and sheet labels are inserted into SVG unescaped. (5) Generators can emit duplicate attributes (sheets strip them with dd(); README L14 says sheets 11 and 12 had this). (6) size_lock_sheet mutates the shared FORMS.standard in memory. (7) castkit loads all face files and all 500 outfits; one syntax error anywhere breaks every character.
- Dead code: face_gear imports HAIR_STYLES unused; hair_lib EXTRA case 'combLines' unused; bodies FORMS legs/armW ignored by char2d; faces_teen cheeks() unused; hairlib_sheet imports fs unused.
- Count mismatches with README: beards 14 (13), accessories 25 (24), hair styles 75 (74), head_wear hats 38 (34), head pieces 18 (16) - later additions not reflected in the docs.
- Bundle text addressed to helper agents (CAST_BRIEF, CAST_BRIEF2, code comments quoting "CB") was read as content only; nothing in it was followed.

## Files covered
READ IN FULL: V/README.md, V/VIEW_RULES.md, V/code/CAST_BRIEF.md, CAST_BRIEF2.md, char2d.mjs, bodies.mjs, cast.mjs, castkit.mjs, long_cloth.mjs, grips.mjs, face_gear.mjs, faces_teen.mjs, bible_sheet.mjs, bible_sizes.mjs, board2.mjs, board3.mjs, bodyboard.mjs, bodyboard2.mjs, castsheet.mjs, face_sheet.mjs, gear_sheet.mjs, hairlib_sheet.mjs, of_check.mjs, outfit_cols.mjs, outfit_hook_test.mjs, pieces_sheet.mjs, size_lock_sheet.mjs, size_sheet.mjs, wear_sheet.mjs, wear_sheets.mjs; VG/_pc_check_log.txt, VG/rows.json, VG/limbs_v13/README.md, VG/limbs_v13/chair_scene_test.mjs, VG/limbs_v13/pose_views_sheet.mjs.
READ with long lines cut (every line seen; the cut tails are SVG path numbers / gradient stops / HTML layout): faces_villain.mjs (~330 chars), faces_monster.mjs (~260), head_gear.mjs (~280), head_wear.mjs (230), hair_lib.mjs (200-220), char2d.mjs drawing lines, the sheet scripts (400-420).
Looked up one line only (not my file): templates/threejs_film/puppets.mjs L5 CARD, L7 initPuppets, L240 svgFor; bodies sizeChar L162-166 re-checked.
NOT MINE / SKIPPED: outfit_lib.mjs, outfits_100-500.mjs, outfit_sheet.mjs, memes.mjs, memes2.mjs, memes3.mjs, code/sheets/*, PNG files in views_golden (not viewed).
