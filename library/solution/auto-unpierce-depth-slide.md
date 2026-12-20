# solution: piercing is fixed by the kit on every frame (AUTO UNPIERCE) — HIGH (the user, 2026-12-20)

**Problem:** flat character cards stand in a 3D set, so a solid that crosses a card's plane cuts the drawing (head inside an engine cowl,
body inside a counter, legs in a sofa). Until now the frame checker found it and someone moved the mark or set `lens_pull` by hand.
**Fix:** `templates/threejs_film/film.js` `unpierce()`, called for every standing card on every frame, after the lean clearance and `lens_pull`.
- Samples the drawing on the card (alpha, about 300-450 points, neck to just above the soles) and casts one lens ray per point through every solid
  part (leanList minus seats, held props, small scatter), both faces.
- A point is CUT when:
  1. it lies INSIDE a part (odd walls before it and odd walls after it on its lens ray), or
  2. one part runs within 30 cm in front of some points and within 30 cm behind others (it crosses the card plane: a table top behind the body), or
  3. pieces of ONE object lie within 1 m in front of it AND within 1 m behind it (inside an engine: the front ring wholly in front of the face,
     the cowl skin wholly behind; no single piece cuts the card, and the user still saw it as piercing). An object = touching set pieces joined
     up to 4 m across (`unpClusters`, once per place; the bomber's 6,000 pieces sit flat under one node, so the hierarchy cannot say what an
     engine is). Hits lower than the mark's floor + 5 cm do not count (the deck or step he stands on runs on behind his legs).
  Hits within 2 mm of the card count (the first version ignored 1 cm and stopped a card ON a 3 cm ring band). Under 2 % of the points cut = clean.
- If cut: tries slides of 2 cm, 4 cm ... up to 1.5 m, toward the lens and away from it in turn, takes the first clean one and goes 8 cm further
  (`pad`) when that is clean too, so a card never stops touching a surface (a depth with less clear space is used only when none has it).
- The slide is a scale about the camera (same as `lens_pull`), so the picture on screen does not change; only what covers what changes. Held 3D
  props and fists follow it (`lensK` = lens_pull times the slide). `pullK` carries it: frame_checks measures the feet, and decides "moving", at
  the MARK (a slide that changes with the camera is not a walk; without that the feet of a mark in the air were excused).
- A slide that would carry the card past another character on the same lens rays is refused (their order stays as staged).
- A slide that hides him is refused: a slide away from the lens may cover at most 1 % more of the drawing than the mark does, and no depth may
  leave more than 10 % of the head and hat points behind set geometry (2026-12-20: pushed back behind the cowl, the chief's head was hidden instead
  of cut, which looks the same; with 5 % allowed it still happened). A character wholly outside the shot is still slid; that changes nothing seen.
- No clean slide: the card stays, the render prints `film.js unpierce: <who> at frame <f> ... move the mark` (naming the character in the way, if
  that is the reason), and frame_checks still FAILS it.
- Cost: three.js raycasts first added ~550 ms per frame on the armor airfield (hull meshes of 7-15 k triangles with boxes that cover everyone).
  Now a quick test at the mark against only the parts near the card, with an own ray-triangle test on only the triangles between the lens and
  the card: ~60 ms per frame for 3 cards (software WebGL machine); a card that is cut pays more for its search.
**Proof (2026-12-20):** each test's `film.json` = off (it proves the checker), `film_unpierce.json` = on. `tests/in_cowl` (mathematician's mark inside
the cowl, frames 0-45): body_in_mesh FAIL -> PASS, face_covered FAIL -> PASS, feet still FAIL (the mark is 1.2 m up: right). `tests/head_up_cowl`
(chief made 2.2 m, under the cowl, head ~50 cm in it): face_covered FAIL -> PASS. Whole clean S1 copy (`tests/head_top`): all 74 rows identical with
and without it. Pictures: `tests/unpierce_before_after.png`, judged by eye at full size: no piece of the engine crosses a face or a hat.
**Lesson from the first round:** version 1 turned the checker green while the user still saw the ring over the face ("character still peaces").
Judge a piercing fix by eye on the full-size frame; a PASS from a test of the same kind the fix was built on proves little.
**Limits:** it does not move marks: a mark in the air is drawn whole in front of the engine (no longer cut) but still floats, and `feet` reports
it. Seats are known by name only (as body_in_mesh). Lying cards are skipped. Another character is taken as an upright rectangle at its mark
(head width x 1.2, its height). The old `held3d` lighter path (H3_ANCH) does not follow a slide yet. Objects are joined by touching boxes: two
crates side by side are one object, so a character squeezed between them counts as inside.
**Off:** film.json `"unpierce": false`, or `{ "<who>": false }`. **Permanent rule:** USER_RULES 5, PIERCING IS FIXED BY THE KIT, NOT BY HAND.
