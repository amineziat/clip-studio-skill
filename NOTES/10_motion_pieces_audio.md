# 10 — motion_styles, pieces, audio (reader notes)

> **Changed 2026-12-16:** Fish Audio and music were removed from the skill at Amine's request (own voiceover, no music, SFX carry the film). Line numbers and lines below about Fish, voice tags, music, ducking or the deleted files describe the bundle as shipped. What changed: `CHANGES_2026-12-16.md`.
S = /mnt/project-files/skills/ricksclips/extracted/RicksClips_V1.1_1_skill/RicksClips_Skill_V1.1
All paths below are relative to S/templates/ unless written otherwise. "CB" in the code = the author's initials in dated comments.

## OVERVIEW (filled in at the end, see bottom section "SUMMARY")

---
## motion_styles/README.md (10 lines)
- L1 title "Motion styles: funny movement library for the vector puppets (CB 2026-11-10)". L3 rule lives in SKILL.md "Character movement: always funny, matched to the scene".
- L5 library.mjs: `LIB` (style list: action, feelings, energy 1-3, views, module, style key), `pick({ action, feeling, energy, view, persona, avoid })`, `actionFromText(line)`.
- L6 moves/*.mjs: one file per action, three styles A/B/C; each style `pose(t, ch)` returns a pose for rig.mjs; a second export `front` = front-view version where it exists.
- L7 rig.mjs draws the locked puppet from `../vector2d_characters/code/` (unchanged) with its own planted bending legs.
- L8 test commands: `node render.mjs moves/walk.mjs out/walk.mp4`, `node render.mjs moves/act_sleep.mjs#front out/sleep_front.mp4`, `--still 0.5,1.2`. Needs Node + `playwright` + `ffmpeg` on PATH.
- L10 puppet limits: arm ≈209 units long (hands cannot reach above head or down to a low object; place objects where the hand ends, `grip()` in moves/act_push.mjs); head radius ≈150 units.

## motion_styles/cloth_live.mjs (26 lines) — live long-cloth (skirt/robe) follow-through
- L1-5 (dated 2026-11-12): rig draws its own legs (S.noLegs) so char2d never saw them; this passes rig legs to char2d as S.legsLive (body coords), S.clothG (world-down), S.clothFloor, S.clothLag. clothLag is stateless: looks back 14 frames at hip world motion through a damped spring; settles 8-12 frames; "DEAD STILL in a hold (CB_RULES 5: cloth moves only during a move and its settle)".
- L7 `hipWorld(P, ch)` = hip point rotated by P.rot about P.pivot.
- L8-16 `clothLag(poseAt, t, ch, {fps=30, n=14, damp=.3, freq=.45, gain=1, max=34, dc=.25, gainY=.35})` → [dx,dy] clamped ±34. Kernel K[i]=exp(-damp i)cos(freq i), high-pass (mean subtracted, dc share kept).
- L18-26 `applyLive(S, legsW, toLocal, rot, G, lagW=[0,0], ox=0)`: no-op unless S.skirt or S.behind; sets legsLive {H,K,A}, clothG=[sin r, cos r], clothFloor at mean hip x on ground G, clothLag rotated back, legLen.

## motion_styles/render.mjs (21 lines) — test renderer for one move file
- L1 usage `node render.mjs <move.mjs> <out.mp4> [--still t1,t2,...]`. Module spec may be `file.mjs#exportName` (L7).
- L2 imports `playwright` chromium; L3 child_process spawn. L9 one char per style: `makeChar(s.form || move.form || 'standard', {coat})`.
- L10 headless Chromium page 1920x1080; L12 sets body innerHTML to the SVG from frameSvg and screenshots.
- L14 stills: `out` with `.png` replaced by `_<i>.png`.
- L16-19 video: fps 30, N = round(move.dur*30), repeats `move.reps||1`; ffmpeg `-f image2pipe -framerate 30 -i - -c:v libx264 -pix_fmt yuv420p -crf 20 -preset fast` fed JPEG q92 screenshots. External: Chromium via Playwright, ffmpeg.

## motion_styles/stage.mjs (48 lines) — 3-panel comparison sheet (A/B/C)
- L3 W 1920, H 1080, panel PW 610 x PH 900, TOP 120, GAP=(W-3PW)/4.
- L4-8 PAL: 3 palettes (teal wall/coral floor; purple/orange; pink/green) with trim colours.
- L10 world window height WH0 1500 world px. L11-28 `world(cx, pal, props, camY=-260, toward=null, WW)`: wall, wall stripes every 260, trim band 60 tall at G-60, ceiling lamps every 900 with radial "bloom" (light top-left), floor 600 tall, slanted floor lines every 150; `toward` (walking toward camera) = perspective floor bands + converging rails (L21-25).
- L29-48 `frameSvg(move, t, chars)`: for each style st: `out = st.pose(t, ch)`; out may be `{poses:[...]}` (multi-body). Camera = `st.cam(t,out)` or `out.cam`, camY `out.camY ?? -260`, zoom `out.camH`. Extras drawn: `out.back` (behind body), `out.front` (in front). Per-panel label: st.key (A/B/C), st.name, st.blurb; title = move.title. gradient ids prefixed per panel to avoid clashes (L34-35).

## motion_styles/rig.mjs (187 lines) — THE motion rig (how characters move)
- L1-4 (2026-11-10): draws the LOCKED vector2d puppets unchanged but takes over legs (S.noLegs) so feet plant and knees bend. "Body = rigid card (never squashed); it only moves, leans and turns between the four locked views."
- Imports L5-9 from ../vector2d_characters/code/: char2d.mjs (as C), grips.mjs heldSvg, bodies.mjs formChar, memes.mjs MEMES, memes2.mjs BLINKS/memes2Defs.
- L11 `export const G = 1010` world ground line.
- L13-14 `lerp`, `clamp`. L15-20 `ease` = lin, in, out, io, in3, out3, back (overshoot s=1.9), elastic.
- L22-29 `track(keys, t)`: KEYFRAME TRACK `[[t, value, easeName?], ...]`; value number or array; default ease 'io'; holds first/last value outside the range. This is the keyframe system used by every move.
- L33-41 `makeChar(form='standard', opt)`: reads formChar(form,0,'front',1); bodyTop ?? 333, bodyBot ?? 640, ground ?? 900, K=headK ?? 1.5; hipY = bodyBot-30; legL = hypot(23, ground-7-hipY); shoulder `sh` parsed from front arm path; armL = (a.len0 ?? dist shoulder-hand) * 1.24 (L38-39: "CB 2026-11-15 (gold mine clip): arms a little LONGER ... (was x1.06)"); handX; hy = bodyTop - 100*K*.78; coat.
- L44-50 `armCurve(sh, hand, L, bias, bow=.5)`: one quadratic elbow curve; hand clamped to reach L.
- L52-60 POSE KEYS (comment): view front|34|side|back, dir 1|-1, x, y (+down), rot (deg cw), pivot (world, default hips); feet [{x, lift, toe, knee ±1, pts, kneeAt, behind, far, over, ink, curve, len, kneeK, thigh, mix}]; hands [{f,d} arm-length units from shoulder | {lx,ly} local | {wx,wy} world | null; over, bias, bow]; head tilt; face 'k:<kit face>' or meme name; blink half|closed; lit (far leg lighter only with a light source), dark, legsBehind, farArmFront, arms [{s,c,h,behind,over}] editor arms in world coords; legW; held [{hand, svg(x,y)|wrap|grip}]; noShadow, shadowW.
- L61-153 `drawPose(ch, P)` → {defs, svg, hips}:
  - L63 S = formChar(form,0,view,dir), S.noLegs=true. L66-71 face: kit expression via S.face.expr, meme via S.meme, blink via BLINKS. L71 headTilt.
  - L76-81 arm shoulders/rest hands per view; 3/4 near arm hangs from body middle (dated 2026-11-15 comments quoting the client).
  - L82-90 hands resolved (wx/wy, lx/ly, or f/d * armL).
  - L91 armW = S.armW ?? legW+2 (17+2), handR = S.handR ?? 15 + 11.
  - L96-103 far arm (side: hands[0]; 3/4 facing right: screen-right) goes BEHIND the body; `over` arms draw over head.
  - L104-106 held props drawn AT the hand every frame via grips.mjs heldSvg ("never float").
  - L107 `C.drawCharacter(S)`; L108-110 recolour skin stops #f9f4f2→#ffffff, #d9d2e3→#e2e0ec ("white faces ... pure white"), strips an opacity .18 ellipse.
  - L113 HIPW = (S.hipW ?? 13)*2.4 (front/3/4/back hips 2.4x wider, "Rick, gold mine: legs leave the body 30-39 % of its width apart").
  - L120 legFarIdx: side → feet[1] far; 3/4 dir1 → 1 else 0. L121 LEG width P.legW ?? S.legW ?? 17; FAR colour '#544656'.
  - L122-145 legs: ankle at G-7-lift; clamped to leg length L=legL*(ft.len||1); knee offset by triangle height * kneeK; `thigh` (seated legs) angle mode L132-136; foot length side 44 / 3/4 near 40 / else 28; toe default side 0, front -25 deg (L138). With S.skirt every leg goes behind body+cloth (L142). Far leg colour FAR only when P.lit && !P.dark (L143).
  - L147-149 floor shadow ellipse rx side 90/front 110 * shrink(sk = clamp(1-up/700,.35,1)), opacity .28*sk.
  - L150 body transform `rotate(rot,piv) translate(x,y)`.
- L158-173 `cycle(t, {T, S, duty=.6, x0=0, dir=1, swing, lift=50, toeUp=20, toeOff=-25, speed})`: walk/run cycle with PLANTED feet ("a foot on the floor never moves"); returns {bx, feet[{x,lift,toe,phase,down}], p, side, stride}.
- L175-186 `reachDrop(ch, P, slack=6)`: lowest body drop so every planted foot reaches the floor.
- L187 `blinkAt(t, every=2.6, off=.9)`: half/closed/closed/half over frames 0-3 of each 2.6 s at 30 fps.

## motion_styles/library.mjs (237 lines) — move catalogue + automatic picker
- L1-4 (2026-11-10, quoting client "make in code that movement is funny meme matching scene and emotion feeling action"): a film names action + feeling per act, never a style by hand (still can: act `"move": "walk/B"`).
- L5-202 `export const LIB` — 195 entries `[id, action, feelings(first=strongest), energy 1-3, views, module(#export), style]` mapped to objects. Full list (id: module#export, energy, views, top feelings):
  - L7-12 walk: A walk e2 side/front happy,eager; B walk e1 proud,smug,cool; C walk e2 34/front nervous,shy,silly; walk/sad emo_sad A e1 side; walk/skip emo_happy C e3 side; walk/pace emo_think B e1 side.
  - L13-15 run: A determined/angry e3 side/front; B scared/panic e3 side/front; C sneaky/cool e3 side/34 (module run).
  - L16-18 sit A/B/C (sit): A happy/tired e3; B nervous/old e1; C cool/smug e2; side/front.
  - L19-21 wait A/B/C (emo_wait): impatient e2; nervous e3; bored e1.
  - L22-24 kneel A/B/C (kneel): sad/despair e3; heroic e3; tired e1.
  - L25-27 crawl A/B/C (crawl, side only): happy e2; sneaky e1; scared e3.
  - L28-31 jump: A (jump) happy e2 side; B scared e3 front; C happy/in love e2 front; jump/joy emo_happy B e3 front.
  - L32-34 fall A/B/C (fall, side): surprised e3; surprised/scared e3; dead inside e1.
  - L35-37 turn A/B/C (turn): surprised e3 side/front; silly/confused e3 front; suspicious e1 front/34/side.
  - L38-40 idle: A calm e1 34; B impatient e2 front; C bored e1 side.
  - L41-51 react: dance (emo_happy A) e3 front; sob (emo_sad B) e2 side; sigh (emo_sad C) e1 34; stomp (emo_angry A) e3 front; huff (emo_angry B) e1 front/back; fury (emo_angry C) e3 side; knees (emo_scared A) e2 front; backaway (emo_scared B) e2 side; hide (emo_scared C) e1 side; idea (emo_think A) e2 34; confused (emo_think C) e2 front.
  - L52-54 bike A/B/C (act_bike): happy e2, scared/late e3, tired e1; side/front.
  - L55-57 ladder A/B/C (act_ladder): happy e3, scared e1, tired/old e1; side/back.
  - L58-60 hammer A/B/C (act_hammer): proud e1, angry e3, silly/unlucky e2.
  - L61-63 push A/B/C (act_push): determined e2, smug e1, tired/panic e3.
  - L64-66 inspect A/B/C (act_inspect): smug e1, curious e2, scared e3.
  - L67-69 button A/B/C (act_button): smug e1, panic e3, nervous e2.
  - L70-72 drink A/B/C (act_drink): smug e1, tired/thirsty e3, surprised e3.
  - L73-75 write A/B/C (act_write): smug e2, angry e3, confused e1.
  - L76-78 phone A/B/C (act_phone): smug e1, scared e2, angry e3.
  - L79-81 eat A/B/C (act_eat): calm e1, hungry e3, disgusted e2.
  - L82-84 desk A/B/C (act_desk): bored e2, cool/lazy e1, tired e1.
  - L85-87 lean A/B/C (act_lean): cool e1, tired e1, nervous e2.
  - L88-90 cheer A/B/C (act_cheer): happy e3, smug e2, bored e1.
  - L91-93 sneak A/B/C (act_sneak): smug e1, scared e2, panic e3.
  - L94-96 wave A/B/C (gest_a default): happy e2, shy e1, panic e3.
  - L97-99 thumbs (gest_a#thumbsSide): cool e1, happy e3, bored/sarcastic e1.
  - L100-102 shrug (gest_a#shrugSide): confused e2, smug e1, confused/sad e1.
  - L103-105 facepalm (gest_a#palmSide): annoyed e2, angry e3, tired e1.
  - L106-108 phew (gest_a#sweatSide): relieved e2, hot e3, tired e1.
  - L109-111 whisper (gest_b default): sneaky e1, nervous e2, silly e3.
  - L112-114 ears (gest_b#earsSide): annoyed e2, silly e2, scared e3.
  - L115-117 laugh (gest_b#laughSide): happy e2, smug/mean e2, excited e3.
  - L118-120 smoke (gest_b#smokeSide): smug e1, nervous e3, angry e1.
  - L121-123 board (gest_b#boardSide): smug e2, confused e1, angry e3.
  - L124-126 peek A/B/C (act_peek): sneaky e1, nervous e3, scared e2.
  - L127-129 lie A/B/C (act_lie, side only): calm e1, tired e1, panic e3.
  - L130-132 bin A/B/C (act_bin): panic e3, defeated e1, calm e1.
  - L133-135 freefall (act_bigfall default): panic e3, calm e1, determined e2.
  - L136-138 thrown (act_bigfall#thrown, side): defeated e3, panic e3, smug e2.
  - L139-141 dragged (act_bigfall#dragged, side): panic e3, calm e1, happy e2.
  - L142-144 wheel (act_ride default, side/back): proud e1, scared e3, tired e1.
  - L145-147 drive (act_ride#drive): calm e1, angry e3, scared e2.
  - L148-150 horse (act_ride#horseSide): proud e2, scared e3, confused e1.
  - L151-153 fish (act_tools2 default, side): calm e1, surprised e3, tired e1.
  - L154-156 lantern (act_tools2#lantern): nervous e1, determined e3, scared e2.
  - L157-159 pour (act_tools2#pour): happy e3, nervous e1, strain e2.
  - L160-162 revolver (act_fight default): cool e3, scared e2, awkward e2.
  - L163-165 sword (act_fight#swordSide): proud/heroic e3, scared e3, tired e1.
  - L166-168 spear (act_fight#spearSide): determined e1, scared e2, angry e3.
  - L169-171 rope (act_fight#ropeSide): strain e2, scared e3, happy e2.
  - L172-174 jail (act_fight#jailSide): angry e3, sad e1, smug e1.
  - L175-177 window (act_misc default, side): strain e3, sneaky e1, panic e3.
  - L178-180 handshake (act_misc#shake, side): happy e2, smug e3, awkward e1.
  - L181-183 counter (act_misc#counterSide): happy e1, nervous e1, angry e3.
  - L184-186 queue (act_misc#queueSide, side): calm e1, angry e2, tired e1.
  - L187-189 sunset (act_misc#sunsetBack, back only): calm e1, happy e2, calm/silly e1.
  - L190-192 sleep A/B/C (act_sleep): calm e1, restless e2, scared e3.
  - L193-195 carry A/B/C (act_carry): happy e2, tired e2, nervous e1.
  - L196-198 dig (act_tool#dig): happy e3, tired e1, angry e3.
  - L199-201 sweep (act_tool#sweep): happy e2, bored e1, angry e3.
  - Actions (65): walk run sit wait kneel crawl jump fall turn idle react bike ladder hammer push inspect button drink write phone eat desk lean cheer sneak wave thumbs shrug facepalm phew whisper ears laugh smoke board peek lie bin freefall thrown dragged wheel drive horse fish lantern pour revolver sword spear rope jail window handshake counter queue sunset sleep carry dig sweep.
- L205-208 `NEAR` synonym map (joyful→happy, afraid→scared, mad→angry, rage→furious, annoyed→impatient, exhausted→tired, shocked→surprised, confident→proud, anxious→nervous, stealth→sneaky, hurry/rushed→late, ''→neutral ...); `norm()`.
- L210-212 `ACTION_WORDS`: keyword lists per action for narration text (e.g. run: run,rush,sprint,chase,flee,escape,dash; inspect: inspect,magnif,examine,clue,...; idle: stand,watch,stare). Note "kneel: on his knees", "lie: on his back" — male-pronoun phrases baked into the matcher.
- L213 `actionFromText(text)` → first action (object insertion order) whose keyword is a substring of the lowercased text, else null. Substring matching: e.g. "car" matches inside "scared"/"card" → 'drive' only if no earlier action matched (order matters; "fall" checked before "drive").
- L222-237 `pick({action, feeling, energy, view, persona={}, avoid=[]})`: pool = LIB with that action (null if none). Score: feeling index i → +10-2i, else +3 if style lists 'neutral'; neutral feeling + persona[action] style → +8; energy → +2-|Δ|; view present +2 else -6; avoid → -5. Returns best entry + score + `why` string.

## motion_styles/rig_cast.mjs (175 lines) — rig.mjs variant for CAST costumes (ch.spec)
- L12: "rig_cast.mjs = rig.mjs + cast costumes (ch.spec from a cast sheet). Draft wiring 2026-11-11 for stills; rig.mjs itself is unchanged." Extra imports: castkit.mjs `buildChar` (L10), cloth_live.mjs `applyLive, clothLag` (L11, re-exports clothLag).
- L14-33 same G=1010, lerp, clamp, ease, track, rotP as rig.mjs (duplicated code).
- L36-44 `makeChar(form, opt)`: if opt.spec, numbers come from buildChar(spec) (try/catch swallow errors); hipY = bodyBot-20 (rig.mjs: -30); armL = dist*1.06 (rig.mjs: 1.24 / len0); returns spec. No handX.
- L47-57 `armCurve`: "v13 LOCKED (CB 2026-11-12): upper arm + forearm with a small SOFT round elbow" — line + small quadratic at elbow E (radius ≤16).
- L64-141 `drawPose(ch, P)`: with ch.spec → buildChar({...spec, face}) (kit face or meme); hat shifted -dir*16 in side view (L69); else same as rig.mjs. Shoulders not lowered (rig.mjs lowers side +35). Rest hands at bodyTop+240. armW = legW ?? 17, handR = handR+9 ("arms exactly as thick as the legs, big fists ~2.5x the arm line", L93). Only side far arm behind (no 3/4 logic, no P.arms editor arms, no lit/far-leg rules). Hip width S.hipW ?? 13 (no 2.4x). Toes default side 0, back +45, front/34 -45 ("v11 rule 14", L124). Legs drawn as ink outline + inner line LEG-7 wide; far side leg inner colour C.shade(INK,.8) (L127-128). L130 `applyLive(S, legsW, toLocal, rot, G, P._lag)` = live cloth hook. All legs drawn behind body (L140).
- L146-175 cycle, reachDrop, blinkAt identical to rig.mjs.
- So TWO rigs exist with diverging rules: rig.mjs (used by render.mjs/stage.mjs, newer 2026-11-15 rules) vs rig_cast.mjs (cast costumes + live cloth, older arm/leg look).

## motion_styles/moves/ — common shape
Every move file `export default { title, dur (seconds; rendered loop), reps?, form?, styles: [{ key:'A'|'B'|'C', name, blurb, pose(t, ch) [, cam] }] }`. pose returns a rig pose (see rig.mjs keys) plus `cam` (x), `camY`, `camH` (zoom), `back`/`front` SVG strings (props), `toward` (front-walk floor scroll), or `{poses:[...]}` for 2+ bodies. Faces: 'k:<kit expr>' (standard, happy, angry, smirk, open, ...) or meme names (sideeye, scream, jawdrop, terrified, confused, sus, deadInside, tired ...). All motion is procedural: keyframe `track()` + sin/cos oscillators + `cycle()` planted-foot gait; views switch by swapping drawn cards (no squash).

### moves/idle.mjs (25 lines) — dur 6
- A `still` L5-8 "Still hold" 34 view, breathing y=2.5 sin(t/3.2), head tilt 0→5° at 2.4-4.8 s, blinkAt(2.8,.6). B `impatient` L10-14 front, foot tap 2.6 Hz, face alternates k:angry/sideeye. C `bored` L16-20 side, heel-toe rock 1.6 s, hands behind back, face 'tired'. Export L21-25.
### moves/walk.mjs (38) — dur 6
- A `bouncy` L5-13 cycle T .4 S 150 duty .55, lift 95, rot 5, bob 70, face k:happy. B `swagger` L15-22 T .56 S 165 duty .62, rot -7 (lean back), head nod, k:smirk. C `waddle` L24-33 34 view, T .24 S 62 duty .5, rock ±9°, k:open. Export L34-38.
### moves/walk_front.mjs (35) — dur 6, front view walking toward camera (`toward`)
- A bouncy L5-13 (T .4, toward t*380); B swagger L14-22 (T .56, toward t*300); C waddle L23-30 (T .24, toward t*200). Feet x FX=[-36,34]. Uses front_helpers.steps.
### moves/run.mjs (35) — dur 6
- A `dash` L5-12 T .17 S 210 duty .36 rot 17 k:angry; B `panic` L14-21 T .2 S 150 lift 210 face 'scream' flailing arms; C `armsback` L23-30 T .11 S 170 rot 30 arms straight back k:smirk.
### moves/run_front.mjs (36) — dur 6
- A dash L5-12 (toward t*900); B panic L13-21 (arms `over`, toward 600); C armsback L23-31 shown in 34 view ("a front card cannot lean toward us"), toward 1000.
### moves/turn.mjs (38) — dur 4, reps 2
- FEET per view L5 (front/back [-36,34], 34 [-30,42], side [-18,18]); helper `pose(view,dir,o)` L6.
- A `double` L8-15 double take: side→front(0.8-1.15)→side→front hop -70 + 'jawdrop'. B `spin` L17-24: view sequence front/side/back/side(-1) every 0.1 s from 0.6-1.6 s with hop, then dizzy sway, 'confused'. C `sus` L26-33: front sideeye → 34 → side 'sus' lean 8°.
### moves/jump.mjs (53) — dur 3.2, reps 3; camY -800, camH 1950
- `airFeet` L5. A `boing` L7-20 crouch 120 → up -470 → land, tuck 190, side view. B `startled` L22-34 front, up -455 in ~0.13 s, splayed, shiver, face 'terrified'. C `heel` L36-48 front heel click, fist up (over).
### moves/fall.mjs (54) — dur 4, reps 2
- HB=20 L4, LIE=918 (hip height lying, rot 80) L6. A `trip` L8-23 walk 0.8 s then pitch forward rot→80, legs flip; faces jawdrop→deadInside; cam 220 camH 1800 camY -500. B `slip` L25-36 rot→-80 on back, legs up. C `timber` L38-49 wobble, rigid topple 90° about toes pivot [40,1003], 'in3' then bounce.
### moves/crawl.mjs (30) — dur 6
- HL=191 L3; `fours(t,{T,S,rot,hipY,shoulderX,lift,hlift,bounce,wig,head,face,shake,surge})` L5-17 hands-and-knees gait (two cycles, hands in world coords, thighs by angle). A `baby` L18 (T .36, rot 95, k:happy); B `army` L19-24 belly crawl (rot 80, hipY 905, frog-push legs, surge 2.2); C `scramble` L25 (T .14, terrified, shake 2).
### moves/front_helpers.mjs (8) — `steps(t,{T,duty=.55,lift=60})` L3-8 in-place stepping (feet lift only; floor moves).
### moves/emo_helpers.mjs (19) — SEAT_TOP 822, SEAT_Y=190, SEAT_X -50 (L3); F0 112, F1 152 seated feet (L4); `chair(x0=-175,x1=60)` side-view chair SVG (blue wood #3f7fd6) L6-12; `seatedFeet` L13; `seated(o)` L14 (camY -200); standFront/standSide L15-16; `stand(ch,P)` L18; re-exports cycle.
### moves/gest_helpers.mjs (9) — INK '#2a1a1f'; `S(v, ch, o)` builder L6-7 (feet front [-40,38] / side [-22,22], o.dy extra crouch, o.hop); `mk(title, defs)` L8 → function of view returning a move (dur 6, keys A/B/C); `talk(t)` L9 mouth flap k:open/k:happy at 7 Hz/2.
### moves/sit.mjs (63) — dur 5, reps 2, side view, crate prop
- CR crate x -185..70 top 822 L4-8 (drawn as `back`); SEAT_Y = 190, SEAT_X -50 L9; SX 135 stand spot, F0 112/F1 152 feet L10; `legs(m,...)` seated-leg blend L13.
- A `plop` L16-29 hop, drop at 0.95 s, bounce, feet kick; B `careful` L31-43 slow lower 1.0-3.25 s, shaky knees (3 sin 70t), face 'strain' then happy; C `sprawl` L45-58 lean back -16°, leg over knee, hand behind head, k:smirk.
### moves/sit_front.mjs (42) — dur 5, reps 2, front view; crate -150..150; SEAT=192; FX [-60,58]. A plop L11-19, B careful L20-28, C sprawl L29-37.
### moves/kneel.mjs (77) — default dur 4.5 reps 2 (side) + `export const front` L73-77 (front, dur 4.5 reps 2)
- HL 191 (thigh=shin), `hipFor(a)` L4, `kneeLeg` L7. A `thud` L10-20 both knees, arms up, face 'wail'. B `hero` L22-36 drops from y -900 into one-knee landing, smirk. C `collapse` L38-48 slow buckle, 'deadInside'.
- Front: KY, kneeF (leg len .5, no foot) L55; thudF L57-61, heroF L63-67, collapseF L68-72.
### moves/emo_angry.mjs (31) — dur 5
- A `stomp` L4-9 front, alternating stomps every 0.5 s lift 110, face 'rage'. B `huff` L11-18 front→side→back turn-away with hop, arms crossed, sideeye. C `fury` L20-26 side, tremble builds 0-2.5 s then point.
### moves/emo_happy.mjs (30) — dur 6
- A `dance` L4-11 front, side-to-side beat 0.5 s. B `joy` L13-18 hops every 0.7 s, h -230, face 'starstruck', camY -500 camH 1700. C `skip` L20-25 side, cycle T .32 S 120.
### moves/emo_sad.mjs (26) — dur 6
- A `shuffle` L5-9 side T .75 S 60, rot 10, head 22, k:sad. B `sob` L11-14 seated (chair), hands over face, 'wail'. C `sigh` L16-21 34 view breath track.
### moves/emo_scared.mjs (32) — dur 5
- A `knees` L4-9 front knocking knees 40 rad/s, 'terrified'. B `backaway` L11-19 tiptoe backwards 3.4 s then bolts dir -1 'scream'. C `peek` L21-27 hides behind crate (`front` SVG), peeks.
### moves/emo_think.mjs (29) — dur 6
- A `chin` L4-9 34 view, chin scratch, idea at 3.35 s finger up, face sus→k:happy, camY -320. B `pace` L11-17 back and forth 3 s each way, turns to front at ends. C `confused` L19-24 head scratch, tilt ±12, shrug. Export L25-29.
### moves/emo_wait.mjs (43) — default dur 6 seated side (chair) + `front` L39-43 (seated on blue crate)
- A `tap` L5-10 foot taps 3 Hz, fingers drum 6 Hz, looks at "clock" 2.4-3.9 s. B `jitter` L12-16 knee bounce 7 Hz, wrist checks, 'awkward'. C `melt` L18-22 slides down chair over 1-4 s, 'tired'.
- L29 a second `import { G }` mid-file (legal in ES modules, hoisted). Front: CTOP 822, SEATF 192, FXF [-60,58], crateW L31, sitF L32, tapF/jitterF/meltF L33-38.
### moves/gest_a.mjs (36) — GESTURES 1 ("seen in Rick's clips"); every set built with `mk()` → dur 6, side + front variants
- WAVE L5-9: A 'Big hello', B 'Shy' (face awkward), C 'Over here!' (both arms, hops, scream). Exports default = wave('side'), `front` L35.
- THUMBS UP L11-16: `thumb(x,y)` SVG thumb drawn at fist via `held` L11; A 'Cool' (3 s loop), B 'Double', C 'Sarcastic' (6 s slow, blink half). Exports thumbsSide/thumbsFront L36.
- SHRUG L18-22: A 'No idea', B 'Not my problem', C 'Lost'. shrugSide/shrugFront.
- FACEPALM L24-28: A 'Classic', B 'Double', C 'The slow drag'. palmSide/palmFront.
- PHEW L30-34: A 'Phew' brow wipe, B 'Too hot' fanning, C 'Melting' sag. sweatSide/sweatFront.
### moves/gest_b.mjs (41) — GESTURES 2
- WHISPER L5-9: A 'Secret', B 'Checks first', C 'Worst whisper ever' (shouts, scream). default/front L40.
- COVER THE EARS L11-16: `earH` L11; A 'Too loud' (strain), B 'La la la' (talk), C 'Duck and cover' (terrified). earsSide/earsFront.
- LAUGH L18-22: A 'Belly laugh', B 'Point and laugh', C 'Wheeze' (bent 42°). laughSide/laughFront.
- SMOKE A CIGAR L24-30 ("no smoke puffs: only the cigar with a glowing tip"): `cigar(a)` SVG L24, `cigH` L25; A 'The boss', B 'First time' (coughs), C 'Tough guy'. smokeSide/smokeFront.
- POINT AT A BOARD L32-39: `stick(a)` pointer L32, `boardF` green board front L33, `boardS` side L34; A 'The professor', B 'Lost the thread', C 'Are you listening'. boardSide/boardFront L41.
### moves/act_bigfall.mjs (41) — "BIG FALLS (seen in Rick's clips)", bodies rigid
- FREE FALL L5-16: `clouds(t)` sky #6fb6f2 + 7 rushing clouds L5; `air()` camY -820, noShadow L6. A `flail` (scream) L8, B `fate` 'Accepted it' L9, C `swim` 'Swim back up' (strain) L10. `mkA(v)` dur 6 L11-15; default = side, `front` L16.
- THROWN OUT OF A DOOR L18-30 (`thrown`, dur 4, side): LIE 918; `house()` brick wall+doorway L19; A `plank` L20, B `roll` (720° tumble, ends sitting) L22-23, C `landed` (lands on feet, smug) L24-25.
- DRAGGED BY THE FEET L32-41 (`dragged`, dur 6): `rope()` L32, `drag(t,o,face)` body rot -80 moving 220 px/s L33; A `claw` L34, B `calm` L35, C `bye` (waves) L36.
### moves/act_bike.mjs (51) — dur 6, side default + `front` L47-51
- R 112 wheel radius, WB 190 half wheelbase L3; `bike(bx,by,ang,col='#e8443a')` ink bike with turning spokes L5-13; `ride(t,{speed,lean,bob,wob,face,head,stand,surge,blink})` L15-23 feet follow pedal crank (pr 58), hands on bar in world coords, shadowW 3.
- A `cruise` speed 420 L25; B `panic` speed 900 wob 5 'terrified' L27; C `tired` speed 130 stand on pedals 'strain' L29.
- Front: `bikeF` L36, `rideF` L37-43 (toward speed*t*.8), cruiseF/panicF/tiredF L44-46.
### moves/act_bin.mjs (16) — "HEADFIRST IN A BIN (seen in Rick's clips)"; BT 520 bin top, HIP 350; body rot 180 upside down, bin drawn as `front`
- A `kick` L8 'Panic kick'; B `gaveUp` L9; C `pedal` L10 'Slow pedal'. mk(v) dur 6; default side, `front` L16.
### moves/act_button.mjs (42) — "PRESS A BUTTON (seen in Rick's clips: big red button, elevator, slot machine). The finger ENDS ON the button."
- Side: BX 215 BY 500; `post(p)` yellow box + red button + lamp L6; `tip(p)` L7. A `moment` L9-11 (6 s), B `mash` L13-15 (7 presses/s, scream), C `scared` L17-19. Default dur 6 L20-24.
- Front: BT 560, `stand(p)` L27, `top(p)` L28; momentF/mashF/scaredF L29-37; `front` L38-42.
### moves/act_carry.mjs (46) — dur 6, side + front
- `box(w,h,tilt,col)` held prop drawn AT the near hand L4. A `easy` L6-10 (T .42 S 140, box 170x150), B `heavy` L12-16 (T .62 S 55, box 260x230, strain), C `fragile` L18-22 (T .2 S 26, blue box 120x110, awkward).
- L29 mid-file import of front_helpers.steps. `boxF` spans both hands L31; `both()` L32; easyF/heavyF/fragileF L33-41; `front` L42-46.
### moves/act_cheer.mjs (23) — "CHEER (seen in Rick's clips: crowd with both arms up ...)"
- `feet(f,l0,l1)` L4. A `stadium` L6-8 arms V, bounce; B `pump` L10-12 fist pump knee up; C `clap` L14-16 polite clap. mk(v,label) dur 6; default side, `front` L23.
### moves/act_desk.mjs (37) — "SIT AT A DESK (seen in Rick's clips ...). Hands END ON the desk." DT 690 desk top
- Props: `desk()` L6, `paper(x,n)` L7, `stamp` L8, `phone(a)` L9. A `clerk` L11-12 stamp 2.4/s, half-closed eyes; B `feetUp` L14-15 feet on desk, phone; C `asleep` L17-18 face down then jolt at 3.75 s. Default dur 6 L19-23.
- Front: `deskF` hides legs L25, `sitF` L26; clerkF L27-28, slouchF 'Slouch and scroll' L29-30, asleepF L31-32; `front` L33-37.
### moves/act_drink.mjs (38) — "DRINK (seen in Rick's clips: cup, mug, wine, straw). The mug is drawn AT the hand and tips toward the mouth." dur 6
- `mug(a,s,col)` L5. A `sip` L7-9 'Fancy sip'; B `chug` L11-13 mug tips -112°; C `hot` L15-17 'Too hot' fans tongue, scream. Front `up(u)` L24, sipF/chugF/hotF L25-33, `front` L34-38.
### moves/act_eat.mjs (29) — "EAT from a bowl with a spoon (seen in Rick's clips)"
- `bowl` L4, `spoon(a)` L5, `bowlH`/`spoonH` L8-9, `base` L10. A `dainty` L12-14 (3 s loop), B `shovel` L16-18, C `regret` L20-22 (terrified, pushes bowl away). mk dur 6; default side, `front` L29.
### moves/act_fight.mjs (47) — "WEAPONS AND TROUBLE (seen in Rick's clips) ... Cartoon only, nobody is hurt."
- REVOLVER L6-11: `gun(a,s)` L6; A 'Quick draw' (blows barrel), B 'Shaky' (terrified), C 'Stuck in the holster'. default/`front` L46.
- SWORD L13-18: `sword(a)` L13; A 'Hero slash', B 'Wild flailing', C 'Too heavy'. swordSide/swordFront.
- SPEAR AND SHIELD L20-27: `spear(a)`, `shield` (round red/yellow), `shieldS` side ellipse; A 'Guard', B 'Poke poke', C 'Charge!'. spearSide/spearFront.
- HANG FROM A ROPE L29-37: RH 150 hip height, `ropeUp` from y -1200, `hang()` camY -760; A 'Holding on', B 'Slipping' (slides 46 px per 1.2 s), C 'Having a nice time' (swing ±190). ropeSide/ropeFront.
- BEHIND BARS L39-45: `bars()` front grid every 120, `barS()` single side bar; A 'Let me out', B 'Doing time', C 'Innocent, honest'. jailSide/jailFront L47.
### moves/act_hammer.mjs (64) — dur 6, side + front
- PX 292, PT 478 post L3; `post(sunk,jolt,bent)` with nail L5-6; `hammer(a)` drawn at hand L8; `swing(w)` L10 (0 wound up behind head → 1 on nail); `base` L11.
- A `proud` L13-21 three hits at 1.4 s intervals, nail sinks 1/3 each, nod, face 'proud'. B `frenzy` L23-27 six hits/s, 'rage'. C `thumb` L29-37 hits thumb at ~1.6 s, jawdrop, then hops in FRONT view wailing (view swap mid-move). Held hammer uses `wrap` (grip angle).
- Front: PTF 548 `postF` L44, `swingF` L46, `hamF` L47, proudF/frenzyF/thumbF L48-59, `front` L60-64.
### moves/act_inspect.mjs (41) — "INSPECT WITH A MAGNIFIER (seen in Rick's clips ...). The lens is drawn AT the hand." dur 6
- `lens(ox,oy,r=58)` L6-7; `prints(cx)` world-locked floor clues L9. A `creep` L11-13 'Detective creep' (T .55 S 46, rot 20); B `nose` L15-17 'Nose to the floor' (rot 50); C `paranoid` L19-21 flips dir every 0.8 s.
- Front: eyeF 'Lens to the eye' L28-30, floorF 'Searching the floor' L31-33, paranoidF L34-36; `front` L37-41.
### moves/act_ladder.mjs (53) — dur 6; side default + BACK view exported under the name `front` (L49-53, title "CLIMB A LADDER · from behind")
- RS 110 rung spacing, LX 128 L3; `ladder(y0,y1,phase)` L4-8; `climb(t,{T,face,head,lean,hug,shake,sag,pause,blink})` L10-19 hands/feet planted on rungs via two upward cycle()s; camera follows camY.
- A `eager` T .2 L21; B `scared` T .55, hug, pause [2.4,.9], terrified L23; C `heavy` T .8 sag 46 L25.
- Back: RW 130, R0 L32; `ladderB` L33-35; `rungIn` L36 (unused helper, odd `? 0 : 0`); `climbB(t,{speed,...})` L37-45; eagerB speed 520, scaredB 190, heavyB 130 L46-48.
### moves/act_lean.mjs (39) — "LEAN ON A WALL (seen in Rick's clips ...). The back RESTS ON the wall, never in it." WX -150 wall L4-5
- A `cool` L8-9 arms+ankles crossed, rot -15; B `slide` L11-13 slides down to sitting (y up to 330); C `casual` L15-17 feet slip at 1.5 s. Default dur 6 L18-22.
- Front: post PX -150 `postF` L25, crossF L26, coolF/slideF/casualF L27-34, `front` L35-39.
### moves/act_lie.mjs (15) — "LIE ON THE BACK ... rot -80, hip 918"; `lying(o)` L4 (cam -130 camY -420); side only
- A `chill` L6 hands behind head, leg crossed; B `star` L8 'Starfish'; C `turtle` L10 rocks, paddles. dur 6 L11-15.
### moves/act_misc.mjs (58) — "LAST ONES (seen in Rick's clips)"
- CLIMB IN A WINDOW L5-18 (default export, side, dur 6): SILL 640, `wallW` L6, HS 585 L7; A `flop` 'Belly flop' L8-9, B `straddle` 'One leg at a time' L10-11, C `stuck` L12-13.
- HANDSHAKE L20-29 (`shake`, dur 6): `pair(ch,t,A,B)` returns `{poses:[two bodies at x -165 dir 1 and x 165 dir -1]}` L20 — the only two-character move; HX 0, HYs 500; A `firm` L22, B `crush` L23 ('The crusher', other sinks), C `missed` L24 'Bad timing'.
- PAY AT A COUNTER L31-40: CT 600, `counterS`/`counterF`/`coin` L32-34; A 'Here you go', B 'Does not want to pay', C 'Slam'. counterSide/counterFront L40.
- STAND IN A QUEUE L42-50 (`queueSide`): `queue(kind)` steps 70 px forward every 3 s (step 2.3-2.9 s); A 'Patient', B 'How much longer', C 'Asleep on its feet'.
- WATCH THE SUNSET L52-58 (`sunsetBack`, back view): `sun(t)` orange sky, setting sun L52; A 'Still', B 'Arms wide', C 'Sways'.
### moves/act_peek.mjs (18) — "PEEK ROUND A CORNER (seen in Rick's clips: peeking round a door)". EX 0 wall edge, `wall(grip,gy)` drawn as `front` (fingers on edge when out>.25) L5; `P0(v,ch,out,o)` L7-9
- A `slow` L10, B `pop` L11 (3 s loop, awkward), C `caught` L12 (terrified, slides back). mk dur 6; default side, `front` L18.
### moves/act_phone.mjs (25) — "ON THE PHONE ... phone is drawn AT the hand"
- `phone(a)` L4, `talk(t)` L5. A `smooth` L8-10 'Smooth talker'; B `yelled` L12-14 'Getting yelled at' (flinch 2.2/s); C `shout` L16-18 walkie-talkie, scream. mk dur 6; default side, `front` L25.
### moves/act_push.mjs (51) — dur 6; side + front
- L3-10 `grip(ch, P, x, {reach=.97, ys=[25,50], only})` "HANDS ON THE BOX, NO GAP (CB 2026-11-10)": computes the real hand end (shoulder + armL*reach) and returns the box face x (hand radius 15 + 2). L11 BH 560 big crate ("arms cannot reach down to a low box"). `box(x,w=320,h,jolt)` L12.
- A `heave` L14-18 (T .45 S 70, rot 19, strain); B `finger` L20-24 one hand, smug; C `stuck` L26-30 feet slip on the spot (period .14 s), crate never moves.
- L37-38 mid-file imports (track, steps). Front: CT 505 `crateF` L39, `onEdge` L40; heaveF/smugF/stuckF L41-46; `front` L47-51.
### moves/act_ride.mjs (77) — "RIDES (seen in Rick's clips): steer a ship's wheel, drive a car, ride a horse. Hands END ON the wheel or the reins."
- SHIP'S WHEEL L5-20: WY 500, WR 150; `wheelB(a)` back view, `wheelS(x,a)` side edge-on, `sea(t)` (defined L10 but not used in helm), `helm(v,t,a,o)` L11. A `captain`, B `storm` (±55°, terrified), C `dozy` 'Nodding off'. default = mkW('side'); `front` = mkW('back') (back view exported as `front`) L20.
- DRIVE A CAR L22-35 (`drive`, side): `tyre` L22, DL 650 door line L23, `carBack`/`carFront`/`swh` L24-26, `car(t,{speed,bump,o})` body y 170 L27. A `sunday` speed 260, B `rage` 620 horn + scream/angry alternating, C `learner` jerky 150±60.
- Drive front L37-48 (`driveFront`): `carF` bonnet, `roofF` windscreen, `swF` steering wheel; sundayF/rageF/learnerF.
- RIDE A HORSE L50-66 (`horseSide`): HB 600 horse back; `horse(bx,by,ph,col)` 4 animated legs, tail, neck, head L51-57; `rideH(t,{speed,T,bob,o})` L58. A `trot` 260 T .5, B `gallop` 760 T .3 rot 44 terrified, C `backwards` dir -1.
- Horse front L68-77 (`horseFront`): `horseF` L68, `rideHF` L69, trotF/gallopF/backF (backF uses view 'back').
- NOTE: library.mjs lists drive module as 'act_ride#drive' but also views ['side','front']; the front variant is exported as `driveFront` and horse front as `horseFront` — the picker's `module#export` names only the side export; which export a film uses for front is not encoded in LIB.
### moves/act_sleep.mjs (46) — dur 6, side + front; MT 800 mattress top
- `bedBack()` L5-7, `blanket({x0,breath,kick,col,foot})` L9-12 drawn as `front` over the body, `lying(o)` rot -80 L13. A `peace` L15 (breath 3.6 s), B `restless` L17-19 (foot pokes out, arm flops), C `scared` L21-22 blanket up to eyes, terrified.
- Front (looking down the bed): `bedF` L29, `blanketF({top,breath,lump,col,fists,feet})` L30-35, `lyingF` L36; peaceF/restlessF/scaredF L37-41; `front` L42-46.
### moves/act_sneak.mjs (40) — "SNEAK (seen in Rick's clips: burglar on tiptoe, peeking). Feet plant and stay put, nothing glides." dur 6
- `paws(w)` L5. A `tiptoe` L7-9 (T .7 S 80 lift 170); B `freeze` L11-14 (time-warped: freezes 1.6-3.6 s with foot in the air); C `scuttle` L16-18 (T .15, rot 38). Front: pawsF L25, tiptoeF/freezeF/scuttleF L26-35, `front` L36-40.
### moves/act_tool.mjs (54) — long tools drawn AT the near hand
- `shovel(a)` L4, `broom(a)` L5, `st` L6.
- DIG L9-19 (`dig`, dur 6): `digPose(d,extra)` L9; A `digEager` (0.55 s scoop), B `digTired` (1.6 s scoop then leans, wipes brow), C `digAngry` (0.32 s, rage). Blurb "stabs the ground like it owes him money" (male pronoun in UI text).
- SWEEP L21-29 (`sweep`): `sweepPose` L21; A `sweepHappy` 'Dancing sweep', B `sweepBored`, C `sweepAngry` (0.22 s strokes).
- Fronts: `fr` L31, `digF` L33, digEagerF/digTiredF/digAngryF L34-38; L39 `dig.front = {...}` (mutates export object) + `export const digFront` L44; `sweepF` L45, sweepHappyF/BoredF/AngryF L46-48, `sweepFront` L49-53. `export default dig` L54.
### moves/act_tools2.mjs (48) — "MORE ACTIONS (seen in Rick's clips): fishing from a dock, walking with a lantern, pouring out a pot."
- FISHING L6-19 (default, side, dur 6): DK 822 dock; `dock`, scrolling `water(t)`, `rod(bend,bob)` with line + red bobber L7-10; `fisher` L11. A `patient`, B `bite` (rod bends, strain), C `dozing`.
- LANTERN WALK L21-36: `lamp` with glow L21, `night(cx)` dark overlay opacity .62 L22; `lanternS(kind)` L23-26 / `lanternF(kind)` L27-30; T [.75,.36,.3], S [70,130,40]; A 'Careful', B 'Brave march', C 'Spooked' (stops dead). Exports `lantern`, `lanternFront` L36.
- POUR OUT A POT L38-48: `pot(a,s)` with water stream when tilted >35° L38; `pourP` L39; A `heave` 'Heave-ho', B `dribble`, C `heavy` 'Too heavy'. Exports `pour`, `pourFront` L48.
### moves/act_write.mjs (39) — "WRITE / SIGN at a standing desk (seen in Rick's clips: sign, stamp, chalk). The pen tip ENDS ON the paper."
- `pen(a)` L4; DX 150, DT 545 lectern L6-7; `py(x)` paper height L8. A `fancy` L9-11 loops 0-3.6 s then flick; B `scribble` L12-14 angry; C `stuck` L15-17 taps chin, one dot. Default dur 6 L18-22.
- Front: FT 560 `deskF` L25; fancyF/scribbleF/stuckF L26-34; `front` L35-39.

### motion_styles cross-checks
- Every `module#export` named in library.mjs LIB exists in the move files (checked: gest_a thumbsSide/shrugSide/palmSide/sweatSide; gest_b earsSide/laughSide/smokeSide/boardSide; act_bigfall thrown/dragged; act_ride drive/horseSide; act_tools2 lantern/pour; act_fight swordSide/spearSide/ropeSide/jailSide; act_misc shake/counterSide/queueSide/sunsetBack; act_tool dig/sweep).
- Front/back variants exist under other export names (front, *Front, driveFront, horseFront, digFront, sweepFront, lanternFront, pourFront, counterFront ...); LIB `views` lists 'front'/'back' but does not encode which export holds it. Back views are exported as `front` in act_ladder.mjs (L49) and act_ride.mjs (L20).
- walk_front.mjs, run_front.mjs, sit_front.mjs are separate files (front versions of walk/run/sit) not referenced by LIB's module field.
- Two-body scenes: only act_misc `shake` (handshake) returns `{poses:[...]}`.
- No network, no file writes, no installs in any move file (pure functions returning SVG/pose data). Only render.mjs spawns ffmpeg and launches Chromium, writing the output path given on the command line.

---
## pieces/INDEX.md (176 lines) — "LIBRARY OF PROVEN PIECES (from 'Armor Where Nobody Shot', built 2026-11-15)"
WHAT A PIECE IS: a reusable TECHNIQUE (timing, curve, order of events) extracted from one finished film ("Armor Where Nobody Shot", episode folder `episodes/armor-no-holes/...`), never content. Each piece is a factory (motion), per-frame number generator (fx), or camera timing recipe; every use must be re-dressed for the new story.
- L3-13 "How to use": L4 client quote "every story is different. it need to match to the story."; L5 a piece used unchanged "fails Hard Rule No. 2 (CB_RULES section 11d)"; L6 PICTURE_PLAN.md row names piece + what changes; L7 no quota; L8 motion: episode moves file imports factory e.g. `import { makeHit } from '<path>/templates/pieces/moves/hit_on_object.mjs'; const c_bell = makeHit({...})` — the `ARMOR` values exist only to prove equality with the film; L9 effects in fx/ are "numbers per frame (no three.js)", the new film's set module drives its own meshes; L10 camera: camera_pieces.json gives station ORDER and travel/hold/creep, every pos/aim/lens is the armor film's and must be replaced; L12 proof: `node templates/pieces/prove.mjs` and `node templates/pieces/prove_fx.mjs` must print PASS; L13 all frames 30 fps; "move frames" from move start, "film frames" of the stretch's film.json.
- IMPORTANT CONTEXT: the pieces belong to a different render path than motion_styles' flat SVG test stage: they refer to a 3D set (three.js meshes, metres, lens mm, "card" = the 2D character drawn on a card in a 3D scene, `hand_at`, `act(...)` in `build_film.py`, `film.json`, `stretches`). Referenced files checked at the end (see Unsafe section): `episodes/` folder absent from the bundle; tools/frame_checks/check.mjs, tools/film_plan.py, templates/PICTURE_PLAN.md, CB_RULES.md exist; CLOSEUP_STUDY.md, build_film.py, patch_cam.py, dump_ring.mjs, render_dawn.sh absent.
MOTION pieces:
1. L18-26 Hop onto a box — `moves/hop_onto_box.mjs` `makeHop`. Fits small/eager character climbing; not heavy/old, box higher than hip, <1.5 s. Timing: crouch 0-5, jump 5-12, squash 12-15 (96 px), rebound 15-20 (-16 px), wobble 16-27 (7°), look up f22, second hop 27-46 with tap at f37 (400 px). Params L22. Film lifts the card: `act(m, at + 5, pos=BOX, move_s=7/30, linear=True)`. Lesson: client "it looks stiff" → round 7 rewrite.
2. L28-36 Helpless laugh — `moves/laugh_whole_body.mjs` `makeLaugh`. Timing: shoulders 7-14, head back 14-19, belly bounce every 4 f (12 px), hand up 22-25, doubles over 25-29 (32°, 84 px down, hips 200 back), SLAP f30, dip 30-34, shakes die over 16 f, still by f60. Lesson: at 36° head was cut by the card edge → hipsBack 200 and 32°.
3. L38-46 Slap/hit on object — `moves/hit_on_object.mjs` `makeHit`. Timing: show f6, lower f22, business 36-40, COUNTER 43-47, hold 47-48, STRIKE 48-51 (u², 70 px arc), CONTACT f51, dip 51-55 (12 px), ring 8 f. Contact point `ch.tgt` (film `hand_at`). Set: object quivers 14 f, dust, camera kick 0.8, sound same frame. Lesson: fix contact word before baking camera (`patch_cam.py`).
4. L48-56 Exact double tap with held tool — `moves/double_tap_tool.mjs` `makeDoubleTap`. Timing: COUNTER 60-66, HOLD 66-103, STRIKE 104-108 TAP f108, lift 109-112, STRIKE 114-117 TAP f117, dips 7 & 9 px, quivers 5 & 9 f. Glint 3 f before taps, kicks 0.3/0.4. Lesson: solve the fist from the tap point (two circles), never eyeball.
5. L58-66 Stroke drawn live — `moves/stroke_drawn_live.mjs` `makeStroke`. Timing: tip ON 10-14, STROKE 14-55 (41 f), flourish 55-62, rest 62-71. Set, film `hand_at` per frame (from `dump_ring.mjs` → `out/last_ring_line.json`, within 0.05 m), and dust (`chalk_head`) must read the SAME points.
6. L68-76 "I got it" — `moves/got_it.mjs` `makeGotIt`. Timing: head lifts 0-4, hold 4-10, tilt+tool 10-18, taps 21-23, 26-28, nod 30-37. Camera push travel 1.0 s landing 45 f after start.
7. L78-86 "I told you so" — `moves/told_you_so.mjs` `makeToldYou`. Timing: chin down 0-2, up + grow 6 px 2-7, blink f6, smug f10, hand up 8-12, finger on brim f12, nod 8° 13-17, arms cross 17-24, settle 24-27, dead still; loser answers 16 f after start. Camera last station lands 18 f after (travel 0.63 s, hold 0.8 s, creep 0).
8. L88-94 Shared helpers — `motion_core.mjs`: `snap` table 5,16,31,48,66,79,88,93,96,98,99,100 %; `tr`, `dip` (3-4 f, 7-12 px), `ring` (5-10 f), `arcUp`, `fistFor`, `shoulderAt`, `walker(t, v, Tstep)` (stride = v×Tstep; film moves card at v linear), `H`, `mix2`, `F`, `barProp`, `sty`. Strike 3-6 f; counter 4-6 f; default snap 12 f with 66 % after 5. L94 lesson: six copied versions had drifted.
CAMERA pieces (camera/camera_pieces.json):
9. L99-105 Push-in on a named thing inside one take: in 0.33-0.5 s, thing acts 2 f after landing, rest 0.5-1.05 s, creep 0.0015-0.003, out 0.27-0.47 s. "Reference channel, measured: 96 % of named things on their word, about 40 % close". L105: 14 of client's 23 notes were "named thing not shown...", but also "It's not primary, it's secondary."
10. L107-113 Low-angle close-up on a mark being made: low 0.12 m, 19 mm, travel 0.73 s; close 0.55 m, 68 mm, travel 1.1 s hold 0.7; pull back 14 mm, 0.53 s, hold 2.0. Lesson: "above about 205 px the kit cuts the drawing".
11. L115-121 Fly through an object to change place: bullet hole travel 0.9 s, stop 0.62 m before hole r 0.12 m; lantern travel 0.2 s, blend 10 f. Lesson: shaders must guard pow/sqrt/divisions or GPU draws black.
12. L123-129 Fly, land, rest: travel 0.17-1.37 s, rest 0.5-1.05 s, pass-through 0.03-0.07, creep 0.0006-0.004, drift 0.03-0.1 m, lens 24 default / 14-19 low wide / 40-68 close, kicks 0.3-1.0; 8 stations in 11.9 s (S1), 15 in ~21 s (pins). Check: `node tools/frame_checks/check.mjs`.
EFFECTS:
13. L134-141 Highlight a named part — `fx/highlight_part.js` (`lightBand`, `markGlow`, `strongBlink`): band sweep 11-14 f, opacity .42-.6, fade 5 f; glow 23 f; blink 3×9 f decaying (1-q)², glow swells 30 %. Measured quirk: `blinks: 3` gives TWO visible pulses; for n pulses pass 2n-1.
14. L143-150 Many small things that fly and hit — `fx/fly_and_hit.js` (`timetable`, `thingAt`, `boardShake`, `countIn`): flight 5 f, arc 0.06 m, streak 1.7 f, quiver 16° then 14·exp(-d/5.5)·cos(πd/3), flash 8 f, dust 9 f, shake 12 f; bursts (13, 9, 14), volley 90 in 30 f, storm ~300 in 53 f in 3 waves. "nothing just appears" (CB_RULES §10).
15. L152-158 "Hundreds" count close-up: camera key 15 + storm + band; in 0.5 s to 0.78 m, rest 0.95 s, out 0.8 s; head size ×1.8. Admits "WEAK STILL" (no hand placing newest).
16. L160-167 Burst of small living things — `fx/burst_of_living_things.js` (`posOf`, `stateOf`): 14 creatures, out 0.25-0.75 m, up 0.55-1.15 m, loops 0.05-0.16 m, crossers 4-34 f, lander by 26 f, sits 28 f, life 66-110 f, wing beat 2.9 rad/f. Sound `flies_buzz_burst`.
17. L169-176 Time passing in one shot — `fx/time_pass.py`: two renders crossfaded over 24 f with travelling soft edge 0.6 (sky first); pass f108-132 of 263. CLI `dir P0 P1 T --soft 0.6 --from top|bottom|left|right --a n --b d`. Lesson: keep the two halves in separate folders (`render_dawn.sh`).

## pieces/STATE.md (38 lines) — status of the pieces library (2026-11-15)
- L3-10 contents: INDEX.md (17 entries); motion_core.mjs; 7 move factories each with `ARMOR` block; fx/ 4 files; camera_pieces.json (pieces 9, 10, 11, 12, 15); prove.mjs/prove_fx.mjs "Run both from the skill root". L10 "Nothing outside templates/pieces/ was written. No render, no graphics card."
- L12-15 count: 12 captured as code (1-8, 13, 14, 16, 17), 5 as documentation numbers only (camera 9-12, 15).
- L17-21 proven: prove.mjs compares each move with ARMOR values against the stretch's own `cast/ep_*.mjs` every half frame (121-321 samples): largest difference 0; walker foot slide 0.0000 px over 4 s; prove_fx: posOf vs original fx_s4.js 0 difference over 14×131 samples; timetable 430 hit frames vs hangar.js 603-611; time_pass.py vs original 0 of 255.
- L23-30 WEAK: effects 13/14 transcribed, not run against set code (needs three.js + browser canvas); effects are numbers only, no meshes (each use costs set-builder work); lean/arm/head amounts in move bodies are the armor characters' and need an animator to retune for a different body; piece 3 hard-codes the Chief's business (takeOut/show/business) and starts from the laugh's end pose; piece 15 lacks a hand; camera pieces unchecked by a tool; drawn props not captured (`barProp` stand-in).
- L32-38 OPEN: "NOT TESTED IN THE KIT: an episode moves file that imports from templates/pieces/." Kit plays a copy in `out/.puppet_cache/` importing `./motion/rig.mjs`; relative import "should resolve (four folders up) but no film has run it"; fallback: copy motion_core + move into episode `cast/`. L34 motion_core imports `cycle` from motion_styles/rig.mjs. L35 found: armor pins and S5 `.puppet_cache` copies differ from `cast/` (missing m_realise, m_told). L36 `blinks: 3` → two pulses. L37 PICTURE_PLAN.md still says "when it exists". L38 likely future pieces: walk-in, scurry, flinch, duck-and-peek, 3D prop put down, lantern-light move.

## pieces/motion_core.mjs (53 lines) — piece 8, shared helpers
- L1-8 header: a move is `pose(t, ch)` drawing the body NEW every frame (film.json `"tween": { "ones": true }, "face_frames": 0`); STUDIO MOTION sequence "NOTICE, READ, counter-move, HOLD, STRIKE (snap), IMPACT dip, SETTLE (ring), then DEAD STILL"; moves face +x, film mirrors the card. Import example L7 `import { snap, tr, dip, ring } from '../../../../templates/pieces/motion_core.mjs';   // from out/.puppet_cache/`.
- L9 imports `cycle` from '../motion_styles/rig.mjs'.
- L11 `INK '#2a1a1f'`, PI, D2R; L13 G = 1010; L14 `F(t)` seconds→frames (30 fps, 2 decimals).
- L18-19 `SN` snap table [0,.05,.16,.31,.48,.66,.79,.88,.93,.96,.98,.99,1]; `snap(f, n=12)`.
- L23 `tr(keys, f)` keys [[f0, value, n]] — snaps to value over n frames from f0, then holds; arrays allowed.
- L26 `dip(f, f0, amp=8, n=4)`; L28 `arcUp(f, f0, n, amp)`; L30 `ring(f, f0, amp, n=10)` = amp·exp(-(f-f0)/3)·sin(2.1(f-f0)).
- L32 `H(a)` → {f,d,bow ?? .45}; L33 `mix2`.
- L36 `shoulderAt(ch, rotDeg, yOff)`; L39 `fistFor(sh, tip, R1, R2)` two-circle intersection, lower solution; out of reach → straight arm.
- L45-46 `walker(t, v, Tstep, o={duty .58, lift 46})` → {c, feet (relative to body, x - bx - S/2), bob, sw}. L44 armor values: mathematician 0.2 s/step lift 34; scurry 1/6 s; Rivets' run 4/30 s; crate man 8/30 s; Chief 0.2 s lift 60.
- L50 `barProp(len=156, w=16, fill)` stand-in tool. L52-53 `sty(key, pose)`; film.json pose id format `"m:../../<file>/<style>"`.

## pieces/moves/*.mjs — 7 move factories. Common: each exports `ARMOR` (default values from the armor film), `makeX(over={})` returning `pose(t, ch)` (frames f = F(t) at 30 fps), and `export default makeX`. All side view except told_you_so (front). Contact points come from `ch.tgt` (the film's `hand_at`). Props are `held: [{hand, svg, wrap}]` (`barProp` stand-in). Two moves return a `shrug` pose key, which motion_styles/rig.mjs does NOT read (grep: `shrug` appears as a pose key only in templates/threejs_film/poses.mjs and puppets.mjs) — i.e. these pieces target the film kit's puppet (threejs_film), not the 3-panel motion_styles stage.
### pieces/moves/hop_onto_box.mjs (46) — PIECE 1
- L2 source: ep_pins.mjs lines 41-62 (m_hop_tap), act at f18. L3-6 order of events (see INDEX). L7-8 must change.
- L12-24 `ARMOR`: startY 12, startRot 3, crouchEnd 5, land 12, crouch 100, rise 150, tuck [215,235], squash 96, rebound -16, wobble 7, lookUp 22, tapHop {takeoff 31, top 37, land 43, height 400, crouch 86, squash 84, rebound -8, wobble 4} or null, feet [-24,26], tool barProp(156).
- L26-45 `makeHop(over)`: jump arc L30, landing squash/rebound L31, tap hop up/down L33-35, wobble exp(-f/5) L36; L37 "These key values are the armor mathematician's; keep the ORDER and the frame anchors, retune the amounts for another body." Returns side pose with hands via H(), held tool with wrap.
### pieces/moves/laugh_whole_body.mjs (44) — PIECE 2
- L2 source: ep_s1.mjs lines 131-146 (c_laugh); slap on "laughing" f273; faces k:holdBreath f251, k:bellyLaugh f258.
- L13-30 `ARMOR`: shakeStart 7, throwBack 14, handUp 22, doubleOver 25, slap 30, dipN 4, dipAmp 10, beatPeriod 4, beatAmp [5,12,9], dieOut 16, beatEnd 60, drop 84, overDeg 32, hipsBack 200, backDeg 15, kneeX 74, feet [-52,58], farAngle -118, farTool barProp(460).
- L32-43 `makeLaugh`: hand-to-knee bounce L36; returns pose with x = -hipsBack*over, feet compensated, `shrug` key L41.
### pieces/moves/hit_on_object.mjs (46) — PIECE 3
- L2-3 source ep_s1.mjs lines 150-170 (c_patch); contact on "flat" f335; camera kick 0.8; set answer `tire_hit` f335-349 and dust `tire_dust`.
- L14-30 `ARMOR`: from {y 84, rot 32, x -200, head 20, farAngleOff 122} (laugh end pose), takeOut 1, show 6, lower 22, lowerEnd 34, business 36, counter 43, strike 48, strikeN 3, dipAmp 12, dipN 4, ringAmp 5, ringN 8, arc 70, tiptoe 26, feet [-52,60], points(S) {show, low, lick, back, pocket}, farAngle -118, farTool barProp(460), payload (red ellipse patch) or null, defaultTarget [210,560].
- L32-45 `makeHit`: hand path pocket→show (shake)→low→lick→back→STRIKE (u² + arc) → ON target with ring L35-37; tiptoe in wind-up L40.
### pieces/moves/double_tap_tool.mjs (42) — PIECE 4
- L2-3 source ep_s1.mjs lines 36-56 (m_hook); taps f108 "clean", f117 "spot"; glint event `cowl_glint`.
- L14-28 `ARMOR`: tiptoe 1, toolLen 156, armShare .93, read 8, counter 60, strike1 104 n1 4, liftAt 109 liftK .45, strike2 114 n2 3, dips [7,9], rings [[7,5],[10,9]], back [70,46], backDeg 30, restAngle -40, feet [-24,26], tool barProp(156).
- L30-41 `makeDoubleTap`: shoulder in world after lean L34; `fistFor(shW, T, armL*armShare, toolLen)` L36; tool angle given minus body lean L41 ("the kit turns a drawn prop with the body's lean").
### pieces/moves/stroke_drawn_live.mjs (46) — PIECE 5
- L1-11 header: three parts must agree (set line mesh, film per-frame hand_at from `dump_ring.mjs` → `out/last_ring_line.json`, move + dust `chalk_head`).
- L15-28 `ARMOR`: toolLen 460 ("chalk bound to a pointer stick, 0.95 m; 0.82 m left the far side ... out of reach"), armShare .9, raise 3, on 10, shortBy 70, strokeEnd 55, landAt 62, startAngle -52, restAngle -118, spin 360, leanMax 0, riseMax 45, feet [-44,50], defaultTarget [292,-63], tool barProp(460).
- L30-45 `makeStroke`: body-driven reach (lean/tiptoe only as far as needed) L36-38; two-circle fist solve inline L40-41; flourish spin L43.
### pieces/moves/got_it.mjs (28) — PIECE 6
- L2-4 source ep_pins.mjs lines 208-213 (m_realise); faces k:browUp f594, k:think f604, k:halfSmile f612. L7 "It works because of what is NOT there: no jump, no finger in the air, no light bulb."
- L13-21 `ARMOR`: headFrom -20, headLift -24, headDown -11, toolUp 10, toolUpN 9, taps [21,26], tapN 3, nod [30,37], nodDeg 7, toolFrom 78, toolTo -96, feet [-22,26], tool barProp(156). L23-27 `makeGotIt`.
### pieces/moves/told_you_so.mjs (33) — PIECE 7 (front view)
- L2-3 source ep_s5.mjs lines 77-97 (mBase, m_told; client 2026-11-14); faces k:slowBlink f226, k:smug f230; loser shrug c_defeat lines 98-100.
- L12-25 `ARMOR`: base {feet [-30,30], hands [[50,474],[-44,496]], bow .7}, chinDown 2, grow 6, handUp 8 handUpN 5, brim [112,182], arc 46, tip [13,17.5], tipDeg 8, handDown 17 handDownN 7, land 24, headKeys [7,10,-9,-7], tuckAngle -52, tuck barProp(100).
- L27-32 `makeToldYou`: returns front pose with `shrug: [0, 14*up]`.

### pieces/prove.mjs (54) — numeric proof of motion pieces (not run by reader)
- L1 run `node templates/pieces/prove.mjs` from skill root; L2-4 compares each piece with the ORIGINAL episode move frame by frame at 30/s (body x,y,lean,head,shrug,feet,hands,flags, prop angle/scale parsed from svg); prints largest difference; then changed values must change the pose.
- L8-13 `orig()`: reads `episodes/<ep>/cast/<file>`, rewrites the import `'./motion/rig.mjs'` to templates/motion_styles/rig.mjs, writes copy into OS temp dir (`fs.mkdtempSync(os.tmpdir()/pieces_prove_)`), imports it. L53 deletes that temp dir (`fs.rmSync(TMP,{recursive,force})`) — only its own temp dir.
- L15 `CH` character measures: m (mathematician) {bodyTop 333, bodyBot 660, ground 1010, K 1.5, hipY 640, legL 363.7, sh [60,385], armL 209.2, hy 216, hipW 13}; c (Chief) {bodyBot 730, K 1.74, hipY 710, legL 293.9, sh [123,385], armL 230, hy 197.3, hipW 26.6}.
- L23 originals: episodes/armor-s1-hook/cast/ep_s1.mjs, episodes/armor-pins-test/cast/ep_pins.mjs, episodes/armor-s5-payoff/cast/ep_s5.mjs. **All three MISSING from the bundle (no `episodes/` folder at all)** → prove.mjs cannot run as shipped (throws on readFileSync).
- L26-37 TESTS (10 cases, 60-160 frames, half-frame steps); L25 ringTgt radius 60 around [292,-63] over f14-55.
- L46-48 walker planted-foot test: v 300 px/s, T .2, lift 34, 4 s; fail if slide > 0.5 px.
- L50-51 live-parameter checks (5 cases). L52 prints PASS/FAIL; L54 exit code.
### pieces/prove_fx.mjs (68) — numeric checks of effect pieces (not run)
- A L11-17: cuts text of `posOf` out of episodes/armor-no-holes/sets_merged/fx_s4.js and evaluates it with `new Function(...)` (dynamic code eval of file text) → compare 14 creatures × 131 frames. Source file MISSING.
- B L20-26: fly_and_hit.timetable vs rules of hangar.js 603-611 written out (hand f90, bursts 183/13,196/9,205/14, singles 219/222/226, volley 90 over 30 f last 338, storm 300 over 353-406 waves 3; FLY 5); countIn 40 at f231.
- C L28-41: thingAt muzzle/arc .06/hit values (x1.7, mark 2.6, flash 1.25, quiver 16), still after 16 f, boardShake cap; highlight_part lightBand ±1.43 m in 13 f peak .55; markGlow blinks 3 → 2 pulses; strongBlink 3 × 9 f off at f547.
- D L44-67: writes two temp Python scripts into OS temp dir, runs **`python`** via `execFileSync` (external program; needs numpy + Pillow; not run with -I) on episodes/armor-no-holes/stretches/armor-s5-payoff/time_pass.py (MISSING) and fx/time_pass.py; removes temp dir.
### pieces/camera/camera_pieces.json (80) — camera pieces as film.json station snippets
- L2 `_about`: take = list of STATIONS in one place (fly, land, rest, no cut). Keys read by tools/film_plan.py (exists): at (landing frame, on the word or 2-6 f before), travel s, hold s, creep per frame, drift [x,y,z] m, via points, lens mm, lead 0. "Positions are metres in that film's world and are NOT reusable ... What is reusable is the order of stations and the travel / hold / creep numbers." Run tools/film_plan.py check and node tools/frame_checks/check.mjs (exists) after.
- **09_push_in_on_named_thing** L4-18: push in 0.3-0.5 s, the thing acts ~1 s, pull back/tilt to a face. Stations f518 (lens 24, travel .45, hold 1.0, creep .002; oval blinks 3×9 f from f520) and f562 (travel .47, hold .9, creep .0015). Other uses: S4 barrel (wide hold .17, travel .33, hold .75, creep .003), S1 cowl (travel 1.1 via 1 point, lens 40, hold 1.05, kicks .3/.4), S4 shelf (lens 50, travel .33, hold .5). Rules L16: thing must DO something during rest; rest >1.5 s needs event about every second; creep .0015-.003; after rest go to a FACE.
- **10_low_angle_closeup_on_a_mark_being_made** L20-30: f148 low (0.12 m, lens 19, via 1, travel .73, hold .07, creep 0); f184 (0.55 m, lens 68, travel 1.1, hold .7, creep .002; closeness from LENS 19→68 mm); f222 pull back (lens 14, travel .53, hold 2.0, creep .0012). Rule: above ~205 px the kit cuts the drawing; use with stroke_drawn_live (one hand_at per frame).
- **11_fly_through_an_object_to_change_place** L32-45: A bullet hole (out of S1 f355: pos = hole centre + 0.62 m along normal, aim 1.2 m inside, travel .9, hold .05; hole r .12 m; into S2 at f0 hold 1.25, drift [-.05,-.1,0]); B lantern (into f169 travel .2 hold 0, 0.24 m behind; out f170; blend 10 frames). Rules: object part of story; same colour/brightness on join frame; join frames frozen; shaders entered must guard pow/sqrt/div (CB_RULES §10). Only other join: 8-12 f blend.
- **12_fly_land_rest** L47-61: one take 6-17 stations; S1 8 in 11.8 s, pins 15 in 21 s; travel .17-1.37 (push-in .33-.5, pull back .5-.8, across set .9-1.4); hold 0.9-2.5 with acting, .5-1.05 on a thing, .03-.07 pass-through; creep .0006-.004 (0 on pass-through and last); drift .03-.1 m; lens 24 default, 14-19 low wide, 40-68 close, 55-60 far door; kicks .3-.5 tap/burst, .8 slap, 1.0 heavy clang. Rules: `at` from words.json never shifted; frame 0 hold 0.2 s; floor ≤ a third of a wide.
- **15_the_hundreds_count_closeup** L63-79: f350 (0.78 m from paper, lens 24, travel .5, hold .95, creep 0, drift [-.05,0,0]); f404 pull back (travel .8, hold .4). With: storm fly_and_hit {storm f0 335 f1 388 waves 3} ~300 in 1.8 s; flash .075 m over 8 f; light_band pinsCloseUp; counter plate = countIn; head_k 1.8 (~20 px). L77 references CLOSEUP_STUDY.md section 6 — **not found anywhere in the bundle**.
- So camera pieces = 9, 10, 11, 12, 15 (5 entries). No 13/14 camera keys.
### pieces/fx/burst_of_living_things.js (40) — PIECE 16 (flies from trash barrel), numbers only, no three.js
- L1-10 header: source fx_s4.js lines 85-100 (missing); why it reads alive (burst 1-exp(-a/5), own orbits, jobs: 2 crossers, 1 lander, 1 visitor; leave at 60-100% of life).
- L12 `hs(a,b)` sine hash (deterministic). L15-23 `ARMOR`: f0 306, n 14, at/land/lens/chief points (m), life 110, out [.25,.5], up [.55,.6], burstTau 5, loop {w [.32,.25], r [.05,.11], grow 8}, driftFrom 55, drift .012, crossers [1,2], crossIn [4,10], crossOut [20,14], lander 0, landIn [16,10], sitFrom 28, visitor 3, visitIn [14,16], body [.011,.008,.016], wing [.016,.009], wingBeat 2.9.
- L26-35 `posOf(i, a, FL)` → [x,y,z]; L38-40 `stateOf(i, f, FL)` → {on, a, sit, wingAngle, wingScale, wingOpacity (.5 sitting / .34)}.
### pieces/fx/fly_and_hit.js (62) — PIECE 14 (+ timetable of 15)
- L1-9 header: source hangar.js 597-636 (missing); rule "things ... FLY there and HIT ... Nothing just appears."
- L11-22 `ARMOR`: fly 5 f, arc .06 m, streak 1.7, flyScale 1.25, hitScale [1.7,1.2], quiver {first 16, amp 14, decay 5.5, swing 3, frames 16}, mark [2.6,1.8,1.3], flash {frames 8, hit 1.25, k .8, colour [1,.8,.42]}, dust {frames 9, motes 3, ...}, shake {frames 12, decay 3.5, gain .45, max 1.6, amp [.0045,.0035], freq [2.4,3.1]}.
- L31-38 `timetable(groups, fly)` kinds hand/burst/single/volley/storm (storm waves fill 86% of each third). L42-51 `thingAt(d, from, to, lean, P)` → flight {head, tail, scale} or hit/quiver/still {quiverDeg, scale, mark, flash, shake, dust[]}. L54 `boardShake(f, shakeSum)`. L57 `countIn(f, table)`. L61-62 `ARMOR_GROUPS`.
### pieces/fx/highlight_part.js (39) — PIECE 13
- L1-8: highlight with the part itself, additive light, nothing outlined/dimmed; sources airfield.js 550-570, hangar.js 661-667 (missing); colours band 255,244,210, glow #ffb24a, core #fff6d8, flash #ffc866; daylight washes additive glow out.
- L13-16 `lightBand(f, sp)` (ramp 5 f, sweep smoothstep ±1.1 rx, opacity band·sin; iris dim default .45). L22-24 `markGlow(f, sp)` (pulse max(0,sin(π·blinks·u))^1.5; L20-21 "blinks 3 gives TWO visible pulses ... For n visible pulses pass blinks = 2n - 1"). L28-29 `strongBlink(f, ob)` (p=(1-q)², glow +30%, flash, ring; scales for 0.3×0.6 m oval).
- L32-39 `ARMOR`: wingsOfPlaneOne {108-131, blinks 3, size .8}, paperWings {184-203, rx 1.3, ry .36, band .55, sweeps [[186,199]]}, tailOfPlaneTwo {250-277, rx 4.2, ry 3.4, band .6}, paperTail {300-322}, pinsCloseUp {350-382, band .42, sweeps [[352,363],[366,377]]}, bareEngineOvals {f0 520, n 3, len 9}.
### pieces/fx/time_pass.py (43) — PIECE 17 (night→dawn in one shot)
- L1-12 header: render same take twice (`<dir>/n` first light, `<dir>/d` second light), blend over P0..P1 with travelling soft edge; armor: 25 of 263 frames twice, pass 0.8 s during a camera flight. CLI L7: `python time_pass.py <dir> P0 P1 T [--soft 0.6] [--from top|bottom|left|right] [--a n] [--b d]`.
- Imports numpy, PIL (L14-15). L17-18 smoothstep; L20-28 `mask(u,h,w,soft,origin)` = ss(u(1+soft) - soft·y). L30-41 main: frames `f_%05d.png`; f ≤ P0 copy n, f ≥ P1 copy d, else linear blend by mask; writes `<dir>/f_%05d.png` (overwrites existing outputs of the same name inside the given dir; no deletes).

> 2026-12-16 (CHANGES Part 3): the whole templates/audio/ folder is DELETED (synthetic SFX, -15 LUFS). Sound is now tools/sfx_pick.py + tools/audio_level.py (see 11_tools). The notes below are history.

## templates/audio/ — the sound kit (8 files, 2913 lines). It is the soundtrack code of ONE finished film, "The Bridge That Fell for a Song" (67.5 s, 2025 frames at 30 fps), kept as a template. Not the armor film.
> 2026-12-16: `music.py` and `instruments.py` deleted; `mix.py` rewritten to voice (gain only) + synthesized SFX stem with ambience beds, no music, writes `mix.wav`, `stem_voice.wav`, `stem_sfx.wav` and a loudness report in cues.md (per-section table: voice, sfx, margin LU, speech median and p10). Still -15 LUFS, true peak -1.2 dBTP. The line notes on mix.py below describe the old file.
### audio/cues.md (442; 2026-12-16: music map and loudness tables replaced by a short "Loudness report" note, SFX table kept) — the cue sheet of that film (a worked example / report, not code)
- L3 "All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`." L4 "Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch)." → voice is the ONLY loaded audio file (from the episode's own voice/ folder); music and SFX are synthesised in code.
- L7-10 outputs: `mix.wav` 48 kHz, stereo, 24-bit, 3,240,000 samples = 67.500 s; `stem_voice.wav`, `stem_music.wav`, `stem_sfx.wav` (sum to mix before master limiter).
- L12-15 master loudness (own BS.1770-4 meter): **Integrated -15.0 LUFS, true peak -1.2 dBTP**, LRA 2.6 LU, max momentary -9.0, max short-term -12.5. Stems voice -15.4, music -25.8, sfx -29.1 LUFS (voice gain +1.20 dB). Limiter 4x oversampled look-ahead, ceiling -1.2 dBTP, max GR 1.45 dB, active on 3.53 % of samples.
- L17-30 ffmpeg ebur128 cross-check printout (I -15.0, threshold -25.0, LRA 2.6, true peak -1.2 dBFS) → ffmpeg used as a checker.
- L32-49 per-section table (13 sections: hook, town, march, bounce, whistle, groan, snap+fall, water, sway, swing, march2, rule, tourists): voice ≈ -14.0..-16.0, music -24.6..-29.0 (water -59.7 = silent), margin voice-bed 8.2-18.1 LU; speech p10 margins 0.7-12.1.
- L51-78 music map: original march, Bb major, 120 bpm (quarter = footfall). Music targets LU under voice after a -3 dB speech duck keyed from words.json: hook -9.5 ... sway -12.0 ... tourists -11.0; applied section gains (dB) -3.2..-7.6. Rides L54 (music only: -2..-4 dB under quiet sentence-final words). Time table L56-78: 0.00 hook tutti with 7 whistlers; 4.33 button on the white flash; 9.00 full band; 21.00 vamp bar for a line; 22.25 solo whistler; 29.22 whistlers falter; 29.50 tension F7 pedal; 31.00 chromatic climb; 33.00 DEAD STOP on 'Then,'; 43.43 warm pad; 47.24 music-box waltz 116 bpm 3/4; 54.00 march returns; 59.79 brass stab + timpani on hammer blows; 62.00 swung tourist version; 67.00 final Bb chord, faded to silence at 67.5.
- L80-81 SFX level convention: each EVENT has a naive level (LU vs voice stem, as max momentary loudness); "applied = naive - 6 dB (standard mix rule) + distance/intensity offsets"; BEDS integrated, not reduced; column sounds get camera-distance low-pass and more valley reverb.
- L83-442 event table: 358 rows (#, time s, frame, cue, what, naive LU, applied LU, mix LUFS, pan). Cue names used: amb_day / amb_water / amb_golden / amb_bank / amb_town (beds, -19..-30), chain_groan_hook, deck_flex (every 0.5 s with bounce amp), stomp (74 boots, every 0.5 s, gain by camera distance 4-80 m and stomp ×1.00-1.50), whoosh_cam (camera moves, -11/-12 naive), crowd_murmur, flash_whoosh, crowd_cheer, bounce_first, chain_groan, chain_groan_swell, bolt_strain ×4, bolt_tick ×3, bolt_snap (naive +0, applied -6), chain_whip, column_halt, bolt_land ×2, timber_tear, fall_air, splash_big, wood_crack, oofs, debris, groans ×3, whoosh_xfade, sway_creak ×5 (0.7 Hz, pan ±0.20), swing_squeak, swing_push ×4, hammer_swish ×3, hammer ×3, town_murmur, stroll_step (~146 rows L293-442, "24 strollers, own pace each", pans 0.01-0.60). Pans range -0.50..+0.60.
### audio/dsp.py (350) — own DSP kit (numpy + scipy only; imports `wave`, numpy, scipy.signal L5-7)
- L9 **`SR = 48000`** (fixed sample rate for everything). L13-26 ns(t) samples, tt(dur), dbg(db) dB→gain, rng(seed) (numpy default_rng: deterministic).
- Filters L30-92: _sos Butterworth; lp(x,f,order=2) (cap 0.45·SR), hp, bp; biquad(kind peak/bpf/lowshelf/highshelf, f0, q, gain) RBJ cookbook L46-68; peq L71, shelf L76, reson L81, resbank(modes [(f,q,g)]) L86.
- Noise L96-112: colored(n, r, slope 0 white/1 pink/2 brown, lo 20) FFT-shaped, unit std; smooth_noise(n, r, rate_hz, ctrl 200) slow random curve.
- Envelopes L116-179: ramp (cos), fades(x, fin .003, fout .01), curve(n, pts, t0) piecewise-linear automation, shape(x, gain(t,f), nper 1024, hop 256) STFT spectral gain, phase(f), modal(dur, modes [(f, amp, tau)], r, glide, glide_tau .02) decaying sines, impulse_train(times, dur, amps).
- Stereo L183-212: pan(x, p) constant-power, centre L=R=x (×√2 normalisation); st() mono→stereo; place(buf, x, t, gain) adds into (2,N) buffer at t s; widen(x, r, ms 11, amount .5) complementary delays.
- Reverb L216-245: make_ir(rt60, seed, length, pre .012, hf 1.0, early [(t,g,pan)], density_lp) synthetic stereo noise IR, highs decay faster, normalised; convolve_st (fftconvolve, tail cropped).
- Loudness L249-314 (ITU-R BS.1770-4 / EBU R128): K-filter coefficients hard-coded L249-252 (these are the published 48 kHz coefficients — valid only at SR 48000); _blocks; integrated (400 ms/100 ms, abs gate -70, rel gate -10) L272; momentary L282; momentary_max L286; short_term (3 s) L290; lra (rel -20, p95-p10) L294; true_peak = 4× resample_poly L304; norm_to(x, target, mode momentary|integrated) L309.
- WAV L318-350: read_wav(path) supports 16/24/32-bit int, returns (ch, n) and file sr (NO resampling); write_wav(path, x, bits 24|16) always writes SR 48000.
### audio/instruments.py (291) — DELETED 2026-12-16 with music.py (no music) — synthesised instruments (additive / modal; numpy, scipy; imports helpers from dsp L7)
- L1-4 list: brass (tuba, after-beat horns, stabs), glockenspiel, vibraphone, music box, fife, human whistle, field snare (strokes, flams, buzz rolls), clash cymbal, triangle, timpani, warm pad, plucked strings, brushes. No samples loaded.
- L10 m2f(midi) A4=440. L14 _env(n, att, dur_n, rel, curve 1.5).
- L24-47 `brass(f, dur, vel .8, r, kind tuba|horn|stab|soft, scoop -22 cents, rel .07, fall)`: attack 35/25/12/90 ms; formants tuba (420,260) horn (900,450) stab (1100,700) soft (380,220); top 2400/5000/7000/1500 Hz; ≤48 partials; brightness grows with vel.
- L51 `glock(f, vel .7, r, dur 1.8)` partials 1, 2.756, 5.404, 8.933. L60 `vibes(f, vel .6, r, dur 1.6, damp, trem 5.2 Hz, depth .25)` partials 1:3.98:9.9. L73 `musicbox(f, vel .6, r, dur 1.6)` 1:6.27:17.55. L82 `triangle(vel .5, r, dur 1.6, f 1320)`.
- L92 `fife(f, dur, vel .7, r, rel .05)` vibrato 5.6 Hz 11 cents after .18 s, breath + chiff.
- L108-176 `whistle(notes [(t,dur,midi,vel)], r, detune, jit .010, lag, vib_rate 5.7, vib_depth 16, breath .05, bright .035, falter (time, semitones), gate .93, scoop -70, ctrl 1000)` → (start_time, mono); legato glides (gap <0.06 s), portamento 16 ms, amp attack 12 / release 35 ms, falter droops pitch over .38 s and fades.
- L180 `snare(vel .8, r, dur .34, tune 1.0, snappy 1.0, buzz)` head 196 Hz modes + wires 1.7-10.5 kHz + click; L199 `snare_roll(t_start, t_end, v0, v1, r, rate 28/s)` → [(t, vel)]; L213 `cymbal(vel .7, r, dur 2.4, bright)` 150 random partials 380-12500 Hz; L229 `timpani(f, vel .8, r, dur 2.2)` modes 1, 1.504, 1.742, 2.0, 2.245, 2.494; L238 `brush(vel .5, r, dur .35, swish)`.
- L251 `pluck(f, vel .7, r, dur .9, bright .5, pos .17)` ≤28 partials; L267 `pad(freqs, dur, vel .5, r, att .6, rel .9, warm 900, detune 7 cents, trem)` 3 detuned saw voices per note panned -0.6/0/+0.6, stereo.
### audio/timeline.py (169) — picture timeline of the bridge film, hard-coded
- L1-3: "Picture timeline mirrored (read-only) from your Remotion project/src/videos/bridge/story.ts + cast.ts so every sound lands on the frame" → refers to a **Remotion** (React video) project. A `story.ts` exists at S/templates/bridge/story.ts (bridge = that Remotion film's template folder, not read by me); `cast.ts` is **not in the bundle**. Every number here is that one film's content.
- L7-10 **FPS 30, TOTAL 2025 frames, DUR 67.5 s**, fr(f). L12-17 SNAP 34.62, DROP0 36.35, DROP1 36.95, FLASH = frame 130, HITS [59.79, 60.33, 61.69], SWING_T 1.55, PUSH0 48.79, PUSHES ×4, TOURIST_T0 62.08.
- L20-27 SHOTS 1-15 {id: (first frame, end frame, light day|golden, crowd march|fall|water|none|bank|tourists)}; XFADE {9:6, 11:8, 12:8, 13:8, 14:8, 15:8} frames.
- L30-44 shot_t, shot_at, tau_of (story time: shot 1 = 29.5 + t, shot 13 = t - 31). L51-60 AMP bounce curve and STOMP multiplier curve. L63 hh(i,s) same sine hash as cast.ts. L69 easeout quartic.
- L75-99 COLUMN_CAM per-shot camera→column distances (m) from story.ts keys; column_distance(t) log-interpolated, default 60 m.
- L102-108 **dist_fx(d)** → (gain dB = -14·log10(d/3.5), low-pass 17000·(3.5/d)^0.55 clipped 1800-17000 Hz, reverb send 0.06 + 0.45·clip(ln(d/3.5)/ln 25)). Min distance 3.5 m.
- L111-123 footfalls() every 0.5 s during march/fall shots (column stops at SNAP + 0.25). L126-146 tourist_steps() 24 strollers, speed 0.55-1.05, phase from hash. L149-159 tourist_cam(t). L162 swing_amp_deg(t) = 6 + 11 per push.
- L167-169 words(path): `json.load(open(path))` → words.json [{s, e, ...}] (file handle not closed; harmless).
### audio/mix.py (354) — final mix + loudness report (entry point `python mix.py`)
- L1-5 header: voice (gain only) + score (ducked under speech, per-section level relative to voice) + SFX stem; master to **-15 LUFS integrated**, own 4× oversampled look-ahead limiter "<= -1 dBTP", exactly 67.500 s / 48 kHz / stereo / 24-bit. Writes mix.wav + stem_voice/music/sfx.wav, cues.md; stems cached in `_cache/`.
- Imports L6-14: os, sys, time, json, **subprocess**, numpy, scipy (ndimage, signal), dsp, timeline. L16-18 HERE = this folder, **ROOT = parent folder**, CACHE = HERE/_cache.
- L19-22 constants: N = 3,240,000 samples; **TARGET_LUFS -15.0; CEIL_DBTP -1.2** ("spec: true peak <= -1 dBTP"); **DUCK_DB -3.0** (key = words.json, not audio).
- L24-28 MUSIC_TARGET (LU vs voice): hook -9.5, town -10.5, march -10.0, bounce -10.0, whistle -9.5, tension -10.0, sway -12.0, swing -11.5, march2 -10.5, rule -11.5, tourists -11.0. L25 comment "(user standard: bed -10 instead of the old -13 ...)". L31-34 DIPS rides (3 s ranges, -2..-4 dB). L37-41 REPORT sections = shots.
- L48-56 `cached(name, fn)`: saves/loads `_cache/<name>.npy` (float32). **Cache is keyed by name only — never invalidated when music/SFX code or timing changes; a stale cache is silently reused.**
- L60-66 `load_voice()`: reads **ROOT/voice/voice.wav**, `assert sr == SR` (voice must already be 48 kHz; no resampling), mono-mixes, pads/crops to N.
- L69-93 speech_spans (merge gaps < 0.3 s) and duck_db (pre .08, post .12, attack .07, release .45 s).
- L97-127 section_db: per music.SECTIONS gain = Lv + target - Lm; dropout uses tension gain; steps smoothed 0.4 s except hard switches at FLASH and 43.1 s; DIPS added (60 ms smoothing).
- L131-160 `limiter(x, ceil -1.2, look .003, rel .08)` 4× resample_poly peak detect, min filter, one-pole release, centred smoothing.
- L164-184 lufs, section_table (speech windows, median/p10 margins).
- L187-202 `ffmpeg_ebur(path)`: **runs external `ffmpeg` via subprocess** (`-af ebur128=peak=true`, timeout 300 s); only a cross-check, failures caught.
- L206-281 main: words from **ROOT/voice/words.json**; music.build() + music.render(ref -20.0) cached; duck; section curve; 30 ms tail fade; sfx.render(v_ref) cached (on cache hit, sfx.cues() rebuilt); master gain iterated ≤5 times to within 0.02 LU of -15; writes **mix.wav, stem_voice.wav, stem_music.wav, stem_sfx.wav into HERE**; measures; write_cues.
- L284-350 write_cues: regenerates **cues.md in HERE, overwriting the shipped cues.md** (L350 `open(...,"w").write(...)`, file not explicitly closed). Text of L288-348 = the cues.md layout above (title hard-coded to the bridge film).
- So the folder is meant to sit at `<episode>/audio/` with `<episode>/voice/voice.wav` + `words.json` beside it (ROOT = parent); run inside templates/ it would look for templates/voice/voice.wav, which is not in the bundle.
### audio/music.py (389) — DELETED 2026-12-16 (no music) — the score, composed AND synthesised in code (no music files loaded)
- L1-6: "Original light comedic military march ... composed and synthesized here (Bb major, 120 bpm: one quarter note = one footfall ...)". Sections follow the picture (hook | story march | whistler solo → chorus → falter | tension, dead stop on "Then," | silence | sway 84 bpm = 0.7 Hz | music-box waltz on swing pushes | golden march | rule stabs | swung tourist version).
- L7-10 imports dsp, instruments as I, timeline as T. L12-13 N, Q = 0.5 s.
- L16-25 THEME: 8 bars of (bar, beat, quarters, midi) in whistle/fife register; L26 PICKUP3; L27-28 CHB chord per beat per bar; L29-38 CH voicings (Bb, F, F7, Cm, Eb, Gm, F#o7, G#o7: oom bass pair, pah, hi).
- L42-46 SECTIONS (name, start s, end s): hook 0-FLASH(4.33), town -9.0, march 9-15, bounce 15-21, whistle 21-27.43, tension 27.43-33, dropout 33-43.43, sway 43.43-47.24, swing 47.24-54, march2 54-57.83, rule 57.83-62, tourists 62-67.5 (used by mix.section_db).
- L49 swingb (swing 8ths/16ths); L55 theme(t_bar1, bars, transpose, pickup, swing, late) → [(t, dur, midi)].
- L67-81 class Band: per-instrument stereo tracks (2, N), reverb send per track, cues list; add(name, x, t, p, g).
- L84 `R = rng(1831)` master seed; L87 _r() child seeds → deterministic render.
- L91 oompah (tuba root/fifth + after-beat horns; bounce = octave eighths); L112-116 SN snare patterns light / march / drive (16 steps); L119 snare_bar; L131 roll; L140 melody(fn glock|fife|vibes|musicbox); L154-169 chorus(b, name, notes, voices, seed, joins, falters, spread .75, vel, solo_gain) = many whistlers each own detune ±11 cents, lag ≤22 ms, vibrato 5.0-6.6 Hz, distance low-pass 5-9 kHz.
- L172-358 `build()`: everything placed at hard-coded seconds of the bridge film: hook (7 whistlers, cut to silence at FLASH, button stab chord on FLASH) L179-202; story march from 5.0 s (bars on odd seconds so "Then," = 33.0 is a downbeat) L204-229; whistle solo + 8 joiners + falters at 29.22-29.5 L231-244; tension F7 pedal + climb + roll, hard DEAD STOP at 32.985 s (all tracks except whistle) L246-270; sway pad + vibes on 0.7 Hz extremes L273-283; music-box waltz bars locked to T.PUSHES L285-308; march 2 (6 whistlers) L310-320; rule stabs + timpani on T.HITS L322-332; swung tourist version with walking pizz bass and brushes, final chord 67.0, fade from 67.3 L334-357.
- L361-364 TARGET relative balance (LU): whistle 0, fife -3, glock -6, tuba -2.5, pah -7.5, snare -5.5, cymbal -11, stab -3, timpani -5, pad -3.5, vibes -2, musicbox -1.5, pluck -4, brush -13, triangle -15.
- L367-389 `render(b, ref -20.0)`: each track normalised to ref + TARGET (integrated); reverbs: hall make_ir(rt60 1.5, seed 7, pre .018, hf 1.4) ×0.7 for sends, yard make_ir(0.9, 8, early reflections) ×0.8 for whistles (send .16); high-pass 30 Hz. Returns (stereo out, levels).
### audio/sfx.py (348) — every SFX + ambience bed of the bridge film as a timed cue list → one stereo SFX stem (all synthesised via sfx_gen; no sound files loaded)
- L1-4 header: "Levels follow the user's standard mix: each EVENT has a 'naive' level (LU relative to the voice stem, measured as the event's max momentary loudness) and is placed SFX_DB = -6 dB under it; ambience BEDS (integrated loudness) are not reduced. Distance to the camera adds gain, a low-pass and more valley reverb."
- L5-10 imports math, numpy, dsp helpers, sfx_gen as G, timeline as T. L12 N; **L13 SFX_DB = -6.0**.
- L16-22 class `Cue(t, name, desc, gen, naive, kind event|bed, p pan, extra dB, lpf, send .12, group, cut)`; applied = naive + (-6 if event) + extra.
- L25-187 `cues()` (master seed rng(1831)): all hard-coded to the bridge film's timeline: beds amb_day 0-37.2 s (-30), amb_water from DROP1 (-19), amb_golden 43.3 s (-29), amb_bank 57.7 (-26), amb_town 61.95 (-29) L32-54; stomp per footfall (-8, extra = dist gain ≥ -13 dB + 20·log10(stomp), shot-1 events cut at FLASH +0.02, -3 dB after 3.5 s) and deck_flex (-10, 6·log10(amp)) L57-76; bounce_first 16.0 L77; chain_groan_hook L82; two whoosh_cam in hook L85; flash_whoosh L87; crowd_murmur 22 voices (-10, lpf 3600) L91; crowd_cheer 7.6 s (-6) L93; 12 whoosh_cam at listed frames (-11) L97-102; 5 whoosh_xfade (-12) L103-105; chain_groan 28.9 (-6) and swell 29.95 (-4) L109-112; bolt_strain ×4 (-12..-9), bolt_tick ×3 (-14), bolt_snap (0), chain_whip (-4), bolt_land ×2 (-16), column_halt (-16) L113-125; timber_tear, fall_air, wood_crack, splash_big (-2), oofs (-4), debris (-12), groans (-12/-18) L128-144; sway_creak ×5 at 0.7 Hz extremes L147-151; swing_squeak (extra 8·log10(arc/50)) and swing_push ×4 L154-164; hammer_swish (-20) + hammer (-5/-4) ×3 L167-172; stroll_step per tourist footstep with distance from tourist_cam, pan from x offset ±0.8, random -2..+1 dB L175-184; town_murmur 14 voices (-11) L185.
- L191-312 composite helpers: _cut/_env (fades), _golden (breeze, river, 2 blackbirds, crickets), _flash (whoosh + 62 Hz boom), _murmur (babble voices 95-330 Hz + hurrahs), _cheer (26 hurrah voices incl. kids + applause, envelope), _bounces (4 clinks), _scuffle (18 steps), **_whoas (L270, defined but never called)**, _splashes (6 sources), _oofs (12 vocalisations), _groans, _debris (7 knocks + bubbles).
- L316-348 `render(v_ref, on_event=None)`: per cue: generate, pan, cut, normalise to v_ref + applied (momentary max for events, integrated for beds), optional low-pass, record measured, place at c.t - anchor, add mono send; valley reverb make_ir(1.1, 77, pre .01, hf 1.6, 3 early reflections) ×0.55; high-pass 25 Hz; squared fade over last 0.12 s.
### audio/sfx_gen.py (570) — procedural sound-effect generators (own numpy/scipy synthesis; imports dsp only L5-8)
- L1-4 list: marching boots on planks, deck flex + plank creaks, chain rattle and groan, bolt strain, metal snap/ping, chain whip, timber tearing, wood crack, big splash, droplets, river water, formant-synthesised crowd voices (oofs, whoa, murmur, hurrah) + applause, birds, crickets, breeze, swing squeaks, pushes, hammer on a sign, strolling footsteps, whooshes.
- L11 `_place_mono(buf, x, t)` (also used by sfx.render for the reverb send).
- Creak engine L19-52: stick_slip(dur, rate, r, jitter .12, amp) friction impulse train; mode banks WOOD (230-2800 Hz), TIMBER (95-1500), CHAIN (190-3400), SMALLMETAL (1850-6900) L35-38 as (freq, Q, gain); `creak(dur, r, rate0 110, rate1 180, modes WOOD, shape_pts, rough .12, noise .05, scale)`.
- L55 clink(r, f0 1800-5200, dur .12, bright); L65 rattle(dur, r, density 30/s, env, heavy).
- Boots L82-116: boot(r, hard) heel thump 78-118 Hz + plank modes + slap + click; `column_stomp(r, intensity, foot, boots 30, spread .007, width .6, boom_gain)` → (stereo, pre .03 s): 30 audible boots for "74 men", deck boom 47-56 Hz, kit jingle.
- L119 deck_flex(r, a) whump 38-48 Hz + creak + hanger rattle; L133 chain_groan(dur, r, i0, i1, rate0 22, rate1 40, beats, t0) swells on footfalls + 48-72 Hz moan.
- Metal L155-207: bolt_strain(r, a, dur .32); bolt_snap(r) 1.6 s crack + two rings 1760/2090 Hz with Doppler drop + 105 Hz thunk + rattle; `whoosh(dur, r, peak .3, f_lo 350, f_hi 2200, width .8, tail .25, air .15)` band-moving noise (used for camera-move whooshes, transitions, falls, hammer swish); chain_whip(r).
- Timber/water L211-306: timber_tear(r, dur .8); wood_crack(r) 9 splinters + 52 Hz boom; bubbles(dur, r, rate, f_lo, f_hi, tau, env, rise) Minnaert plinks; splash_big(r) 2.6 s (thump 58 Hz, slap, body, bubbles, spray); water_bed(dur, r, close, slosh_rate .8) stereo flow/babble/rumble/sloshes/drips.
- Formant voices L310-466: VOW table of 11 vowels (4 formants each) L310-312; BWS bandwidths [85,110,160,220]; `vox(f0, forms, amp, r, scale, tilt 1.15, breath .12, fmax 5500, jitter .012)` additive source-filter voice; vowel_track; oof(r, kind oof|ugh|oh|ow, base 95-150 Hz); whoa(r) (only used by sfx._whoas, which is unused); babble(dur, r, base, scale, rate 4.2, active .75, fmax 3600) distant talk of random vowels (no words); hurrah(r, base, scale, kid) hur-RAH / hoo-RAY / HEY; applause(dur, r, people 36, env).
- Nature L470-526: bird_chirps(dur, r, density, kind sparrow|blackbird); crickets(dur, r, voices 3) 4.2-4.9 kHz; breeze(dur, r, level, gust .18, bright 900) stereo; flag_flutter(dur, r).
- Park/sign/tourists L530-570: swing_squeak(r, a, fwd); push_thump(r); hammer_hit(r, big) tink 3150/5070/7900 + sign modes 165-1520 + 82 Hz post; stroll_step(r, scuff .5).

---
## SUMMARY / OVERVIEW (written last)
**How character motion works (motion_styles).** Characters are flat 2D vector puppets from templates/vector2d_characters/code (char2d.mjs etc., all present). rig.mjs draws the locked puppet unchanged and adds its own legs (S.noLegs) so feet plant and knees bend. The body is a rigid "card": never squashed, it only moves (x, y), leans (rot about the hips) and swaps between four drawn views (front | 34 | side | back) and two directions. A move is plain code: `pose(t, ch)` returns a pose object each frame (feet, hands in arm-length/local/world coords, head tilt, face = kit expression `k:...` or meme name, blink, held props drawn at the hand, camera x/y/zoom, back/front SVG props). Timing comes from `track([[t, value, ease], ...], t)` keyframes (eases lin/in/out/io/in3/out3/back/elastic), sin/cos oscillators, `cycle()` (planted-foot walk/run), `reachDrop()`, `blinkAt()`. "Card swaps" = changing `view` mid-move (e.g. turn.mjs, act_hammer C). library.mjs holds 195 styles (65 actions × A/B/C) and picks one from action + feeling + energy + view (`pick`), with `actionFromText` keyword matching. render.mjs renders a 3-panel A/B/C test MP4 via headless Chromium + ffmpeg. rig_cast.mjs is a second, diverging rig for cast costumes with live cloth (cloth_live.mjs).
**What a "piece" is (pieces/).** A reusable TECHNIQUE (order of events, frame timing, curves) lifted from one finished 3D-set film, "Armor Where Nobody Shot": 7 motion factories (`makeHop`, `makeLaugh`, `makeHit`, `makeDoubleTap`, `makeStroke`, `makeGotIt`, `makeToldYou`) each with an `ARMOR` default block to override; shared helpers in motion_core.mjs (snap table, dip, ring, fistFor, walker); 4 effect files that output per-frame numbers (no three.js) for a set module to apply to its own meshes; 5 camera recipes as film.json "station" snippets (travel/hold/creep/lens). Every position, lens and amount is that film's content; the author's own rule is that a piece must be re-dressed for the new story. They target the threejs_film kit (3D set, character cards, `hand_at`, film.json, `shrug` pose key), not the motion_styles SVG stage, although motion_core imports `cycle` from motion_styles/rig.mjs.
**How audio is made (audio/).** Everything except the voice is synthesised in Python (numpy + scipy) — no music or SFX files are loaded from any user folder. instruments.py (brass, glock, vibes, music box, fife, human whistle, snare, cymbal, timpani, pluck, pad, brush) + music.py compose a march score in code; sfx_gen.py (stick-slip creaks, boots, chains, metal, splash, water, formant-synth crowd voices, birds, breeze, whooshes) + sfx.py place ~358 SFX events; mix.py loads only `<parent>/voice/voice.wav` (+ words.json for ducking), mixes, and writes mix.wav + 3 stems + cues.md. **Sample rate 48 kHz fixed (dsp.SR = 48000), stereo, 24-bit WAV. Loudness target: -15.0 LUFS integrated, true peak ceiling -1.2 dBTP** (own BS.1770-4 meter, cross-checked with ffmpeg ebur128). Music sits 9.5-12 LU under the voice after a -3 dB speech duck; SFX events = naive level - 6 dB (+ distance offsets); beds by integrated loudness. All cue times, sections and the score are hard-coded to one 67.5-s film ("The Bridge That Fell for a Song", 30 fps, 2025 frames, timeline.py), so reuse means rewriting timeline.py, music.build() and sfx.cues().

## Unsafe / risky / broken
- No network calls, API keys, installs or personal paths anywhere in motion_styles, pieces or audio. Nothing run by me.
- External programs: render.mjs → Playwright headless Chromium + `ffmpeg` (needs `playwright` npm + ffmpeg on PATH); prove_fx.mjs → `python` via execFileSync (needs numpy + Pillow; plain `python` command, not `python3`, Windows-style assumption on Linux/macOS where `python` may not exist); mix.py → `ffmpeg` subprocess (cross-check only, failure caught).
- Writes: render.mjs writes only its output path; prove.mjs / prove_fx.mjs write and delete their own OS temp dirs; time_pass.py writes `<dir>/f_%05d.png` (overwrites same-named frames); **mix.py writes mix.wav, stems, `_cache/*.npy` and overwrites cues.md in its own folder** — run in place, it would replace the shipped template cues.md.
- Dynamic code: prove_fx.mjs evaluates text cut from another file with `new Function(...)`; prove.mjs rewrites an import line in a copied file and imports it.
- **Broken as shipped:** prove.mjs and prove_fx.mjs (parts A and D) read `episodes/armor-*/...` files, and the bundle has **no `episodes/` folder** → both proofs cannot run/pass; STATE.md's "PASS" claims cannot be re-checked. Also missing: CLOSEUP_STUDY.md, build_film.py, patch_cam.py, dump_ring.mjs, render_dawn.sh, Remotion cast.ts. Present: tools/film_plan.py, tools/frame_checks/check.mjs, templates/PICTURE_PLAN.md, CB_RULES.md, templates/bridge/story.ts, all vector2d_characters imports of rig.mjs.
- mix.py needs `<parent>/voice/voice.wav` at exactly 48 kHz (`assert sr == SR`, no resampling) — a 44.1 kHz voice crashes it; K-weighting coefficients in dsp.py are the 48 kHz set only. Run from templates/audio it looks for templates/voice/voice.wav (absent). `_cache` is keyed by name only → stale music/SFX reused silently after edits.
- STATE.md itself says importing templates/pieces from an episode is untested in the kit; effects 13/14 never run against set code; camera pieces unchecked.
- Code smells: two divergent rigs (rig.mjs vs rig_cast.mjs) with different arm length (×1.24 vs ×1.06), hip width, toes; `actionFromText` substring matching ("car" inside other words), male-pronoun keyword phrases/blurbs; LIB doesn't name front/back exports and back views are exported as `front` (act_ladder, act_ride); unused helpers (act_ladder rungIn, act_ride sea, sfx._whoas → sfx_gen.whoa); pieces' `shrug` key not read by motion_styles/rig.mjs.

## Files covered
- READ IN FULL: motion_styles/README.md, cloth_live.mjs, library.mjs, render.mjs, rig.mjs, rig_cast.mjs, stage.mjs; all 48 files in motion_styles/moves/ (the brief said 44; the folder holds 48) (idle, walk, walk_front, run, run_front, turn, jump, fall, crawl, front_helpers, emo_helpers, gest_helpers, sit, sit_front, kneel, emo_angry, emo_happy, emo_sad, emo_scared, emo_think, emo_wait, gest_a, gest_b, act_bigfall, act_bike, act_bin, act_button, act_carry, act_cheer, act_desk, act_drink, act_eat, act_fight, act_hammer, act_inspect, act_ladder, act_lean, act_lie, act_misc, act_peek, act_phone, act_push, act_ride, act_sleep, act_sneak, act_tool, act_tools2, act_write); pieces/INDEX.md, STATE.md, motion_core.mjs, prove.mjs, prove_fx.mjs, camera/camera_pieces.json, fx/burst_of_living_things.js, fx/fly_and_hit.js, fx/highlight_part.js, fx/time_pass.py, all 7 pieces/moves/*.mjs; audio/dsp.py, instruments.py, mix.py, music.py, sfx.py, sfx_gen.py, timeline.py.
- audio/cues.md: lines 1-300 READ IN FULL; lines 301-442 READ with the 140 repetitive `stroll_step` rows filtered out (all same cue text, only time/level/pan differ; counted and pan range checked) — the 2 other rows there (whoosh_cam 63.5 s, 65.4 s) and the last rows were read.
- Existence checks only (not read): episodes/, tools/film_plan.py, tools/frame_checks/check.mjs, PICTURE_PLAN.md, CB_RULES.md, CLOSEUP_STUDY.md, templates/bridge/story.ts, vector2d_characters/code imports.
