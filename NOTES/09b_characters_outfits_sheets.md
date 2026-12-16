# 09b — Outfits, memes and the 15 character sheets (vector2d_characters/code)

S = /mnt/project-files/skills/ricksclips/extracted/RicksClips_V1.1_1_skill/RicksClips_Skill_V1.1
V = S/templates/vector2d_characters/code
Reader: 09b. Reading only; nothing run. Line numbers are `cat -n` line numbers. Files have very long lines (outfit_lib 72 KB in 259 lines), so one "line" can hold a whole outfit or character.

## What these files are and how they plug into the renderer (overview; filled in as files are read)
- **Outfits** = clothing painted ON the standard "bean" body made by `buildChar(spec, x)` in `char2d.mjs` (documented by another reader). `outfit_lib.mjs` holds the drawing kit (PART recipes, EMB emblems, skirt patterns, cape, wings) and the registry `OUTFITS` + registrar `O(...)` + `dress(S, key, pal)`. `outfits_100..500.mjs` call `O(...)` to register the catalogue.
- `dress()` (outfit_lib L251-259) overwrites `S.coat` (= palette a), `S.details` (front painter) and `S.backDetails` (back painter); sets/deletes `S.skirt`; sets `S.behind` (cape/wings). So an outfit is just body-relative SVG painters attached to a built character; char2d draws them clipped to the body (inferred from naming; see char2d notes for the clip).
- All positions are body-relative: u = -1..1 of half body width, v = 0..1 of body height (v=0 is the visible top; head covers first 11 %), so the same outfit fits thin / standard / fat / extremeFat bodies (header L5-6).

---

## outfit_lib.mjs — V/outfit_lib.mjs, 259 lines, 72,596 bytes. READ IN FULL.
Purpose: outfit drawing library v1. Header quote (L1-2) cites the author's own brief dated "CB 2026-11-12 04:15 Bangkok": 100 different outfits by era/age/culture/job/gender, standard body first but universal, always colour grading + highlight + lines + details.

### Map
- L3-4 usage: `const S = buildChar(spec, x); dress(S, 'samurai', { a, b, c })`, or `spec.outfit = 'samurai'` through `outfitSpec(spec, key, pal)` (outfitSpec is NOT defined in this file — and a grep of the whole bundle finds it nowhere else, so it is a stale name; the working hook is castkit L86-92).
- L5-7 rules: positions relative to body; palette `{ a main, b second, c accent, m metal, l leather }`; FINISH on every outfit (colour grade, light streak on lit LEFT, dark rim on RIGHT, crease lines, stitches, metal shine).
- L8 imports `{ INK, shade, tint }` from './char2d.mjs' (only import).
- L9 `f` = toFixed(1); L10 global counter `ID`, `nid(p)` makes SVG ids `p+'of'+n` (module-global, never reset).
- L11 constants: GOLD #e8b830, STEEL #b9c0cc, LEATHER #7a4a2a, WHITE #f4f2ec, BLACK #2a2630, RED #cf3434, SKIN '#ffffff' (SKIN is white, presumably the body's skin is drawn elsewhere / white = see-through placeholder; not verified).
- L14-18 `mkA(ctx, P, back)` builds the body context A from ctx `{cx, bodyTop, bodyBot, wB (half width), wT, side, dir=1, view, defs}`: H = bodyBot-bodyTop; k = clamp(w/(side?83:104), .75, 1.35) (scale for fixed-size bits); `X(u)=cx+u*w`; `Y(v)=t+H*(.11+.89v)`; x0/x1 = cx ∓ 1.6w; `A.grad(c,x0,x1)` pushes a linearGradient (tint .28 → c → shade .64) for any #rrggbb colour (non-hex returned unchanged).
- L19-29 helpers: `ln(d,w,c,o,extra)` stroked path; `stitch` dashed "5 6"; `shine` white stroke; `rect`; `bandV(A,v0,v1,c)` full-width band; `sh(A,d,c,sw,bev)` filled shape with gradient + inner light rim (tint .6, offset +3.5/+4.5) + dark rim (shade .55, offset -4/-5) clipped inside + ink outline; `circ` with highlight if r>=5; `poly`; `starPts`.
- L32-47 `EMB` emblems (A,x,y,r,c): star, sun, cross, heart, circle, diamond, bolt, moon, crown, leaf, anchor, flower, lion, dragon, skull, num (text, 7th arg t default '7', Arial Black). 16 emblems.
- L50-173 `PART` (A, ...args) → array of SVG strings. Groups and line numbers:
  - patterns/base (L52-77): splitV(c) L52, low(c,v=.62) L53, top(c,v=.4) L54, quarter(c) L55, stripesH(c,n=6,th=.5,v0,v1) L56, stripesV(c,n=7,th=.45) L57, pin(c,n=9,o) L58 pinstripe, plaid(c1,c2,n=4) L59, dots(c,r=6,step=34) L60, checks(c,s=26) L61, diamonds(c,s) L62, camo(c1,c2) L63, tieDye(cs[]) L64, floral(c,c2) L65, stars(c) L66, zig(c,v,n,amp,w) L67, borders(c,vs=[.3,.8],h) L68, scales(c,v0,v1,s) L69, mail(c,...) L70 chainmail, rivets(c,...) L71, plates(c,n=5,...) L72 armour plates, quilt(c) L73, puffer(n) L74, knit(c) L75, fur(c,v0,v1) L76, hiVis(c) L77 reflective bands.
  - neck (L79-100): shirtCollar(c) L79, mandarin(c) L80, vneck(c=SKIN,deep=.42) L81, crew(c) L82, turtle(c) L83, hood(c,sc) L84 (with drawstrings), lapels(c,shirt,tie='tie'|'bow'|'cravat'|other=buttons,tc) L85-89 (suit jacket), wrap(c,c2) L90 (kimono/robe crossover), ruff(c) L91 (Elizabethan), furCollar(c,spots) L92, sailor(c,c2) L93, clerical(A) L94 (priest collar), scarf(c,c2) L95, kerchief(c) L96, necklace(c,pend=emblem name,pc) L97, usekh(cs[]) L98 (Egyptian collar), lei(cs[]) L99, jabot(c) L100.
  - front closures (L102-105): buttons(n=4,c,v0,v1,dbl) L102 (dbl = double-breasted offset), zip(c,v0) L103, lacing(c,v0,v1,n) L104, frogs(c,n,v0,v1) L105 (Chinese frog closures).
  - chest/shoulders (L107-122): pocket(u,v,o{c,st,flap,btn,pens,hankie}) L107, emblem(shape,c,v,r,u,t) L108 (drawn on back only if outfit.backEmb), badge(shape,c,u,v,r) L109, medals(n,u,v) L110, nameTag(u,v,c) L111, sash(c,c2) L112, bandolier(c) L113 (bullets), suspenders(c) L114, bib(c,btn) L115 (overalls), apron(c,full) L116, breastplate(c) L117, muscle(c) L118 (Roman muscle cuirass), pauldrons(c) L119, epaulettes(c) L120, straps(c) L121, stetho(A) L122.
  - waist (L124-130): belt(c,buckle='sq'|'round'|'big'|'none',v=.82,bc) L124-126, rope(c,v) L127, obi(c,c2,v=.56) L128, toolBelt(c,v) L129, cummerbund(c,v) L130.
  - hems/trims (L132-140): hem(c,h) L132, trimV(c,u,wd) L133, yoke(c,v) L134, fringe(c,v) L135, seams L136, logo(t,c,v,r) L137 (front text), backNum(t,c) L138 (back only number), tank(c) L139 (cut-outs in skin colour), bare(v) L140 (bare chest/torso to v).
  - "v2 parts (library of 500, CB 2026-11-12 04:32)" (L142-173): peterPan L142, polo(c,bc) L143, tie(c,kind) L144, bow(c,v,r) L145, chestBand(c,v,h,c2) L146, chevron(c,v,n,w) L147, raglan(c) L148, sideStripes(c,n) L149, stripeDiag(c,n,w) L150, ombre(c,v) L151, scatter(shape,c,r,pts) L152, waves(c,...) L153, triBand(c,v,h,n,c2) L154, argyle(c1,c2) L155, vest(c,gap,top) L156, corset(c,v0,v1,c2) L157, offShoulder(v) L158, midriff(v0,v1) L159, kangaroo(c) L160 (hoodie pocket), lanyard(c,card) L161, chain(c,v,u) L162 (wallet/watch chain), ribs(c) L163 (skeleton costume), belly(c,r,v) L164, sequins(c) L165, feathers(c,v,n,c2) L166, xStraps(c,ring) L167, splat(cs[]) L168 (paint), ruffle(c,v0,v1) L169, panel(c,v,lights[]) L170 (robot chest panel), hex(c,s) L171, circuit(c) L172, raceBib(t,c) L173.
  - Count (grep of keys L52-173): 110 parts in the PART literal + 5 added later (priceTag, tinCup, halfBraces, zipPocket, toteBag) = 115 parts total.
- L175-186 "v3 parts (CB 2026-11-14, goldrush Clerk and Miner, additions only)": priceTag(c,u=.55,v=.58,sc,len=.14) L178-181, tinCup(c,u=-.62,v=.8) L182-185. On back both are mirrored (x uses -u) so "his left stays his left".
- L187 `BACKOK` Set: parts that are also drawn on the back view (front-only parts are skipped on the back by dress()). NOT in BACKOK (front only): vneck, necklace, usekh, lei, jabot, buttons, zip, lacing, frogs, pocket, badge, medals, nameTag, logo, tie, bow, kangaroo, chain, belly, panel, raceBib, ruffle, zipPocket. Note usekh and lei are wrap-around collars yet front-only (they vanish in back view — possible oversight).
- L188-191 "v3b part (2026-11-14, goldrush Rival Seller)": halfBraces(c,bc) — one brace strap on, the other slipped off hanging at the hip; mirrored on back.
- L192-199 "v3c parts (goldrush line 17)": zipPocket(c,u,v) L194-195 front-only; toteBag(c,u=-.75,v=.62) L196-199 crossbody bag, strap from the other shoulder.
- L200-202 BACKOK adds toteBag, halfBraces, priceTag, tinCup.
- L205-206 `finish(A,o)`: on every outfit, front and back: purple-black rect opacity .10 over the right part (x from X(.45), width 1.2w) = shadow side; a white shine stroke on the left edge (opacity .6 if metal else .38); if not metal, three crease lines (ink, opacity .3).
- L208-224 long-cloth (skirt) helpers: `LEN = { knee:118, midshin:190, ankle:255, mini:70 }` (px). `skPat` skirt patterns, each `(args) => ({cx,y0,side,dir,view,defs}) => svg[]`: plain, pleats, band(c,at,h), stripes(c,n), plaid(c1,c2), front(c,w,c2) (front panel), split(c) (slit), waves(c), dots(c), tiers(c), grass(c) (grass skirt), mail(c), strips(c,c2) (Roman pteruges strips). Later added L238-244: zig, checks, floral, vstripes, lace, stars, ombre. Total 20 skirt patterns.
- L224 `SK(len, col, o)` → char2d skirt spec `{ len: LEN[len] ?? len, flare: o.flare ?? 1.14, col, hem: o.hem ?? shade(col,.7), hemW: 16, folds: 3, pattern }` where pattern stacks o.pat, o.pat2 and a shine stroke. (The skirt itself is drawn by char2d's `S.skirt` support.)
- L226-228 `cape(col, len=520, lining)` → painter for `S.behind`; side view: one swept shape; front: lining colour (default shade .7); back view: gradient + shine; fold lines.
- L231-237 `wings(col, kind='feather'|'bat'|'fairy', len=1)` → painter for `S.behind`; side view draws one wing (-dir), front/back both; fairy wings fill-opacity .8.
- L245 exports `{ PART, EMB, SK, skPat, cape, wings, LEN, GOLD, STEEL, LEATHER, WHITE, BLACK, RED, SKIN }`.
- L246 `export const OUTFITS = {}` registry.
- L248 `export const O = (key, label, group, g, pal, parts, extra = {})` registers `OUTFITS[key] = { key, label, group, g (gender tag), pal (array [a,b,c]), parts (array of ['partName', ...args]), ...extra }`. extra keys (L247): `skirt: (P) => SK(...)`, `behind: (P) => cape(...)|wings(...)`, `metal` (finish uses metal shine, no creases), `backEmb` (emblem also on back).
- L249 `resolve(v,P)`: any string arg of length ≤ 2 that is a palette key (a,b,c,m,l) becomes that colour; arrays resolved recursively. So recipes write 'a','b','c','m','l' for palette colours.
- L251-259 `export function dress(S, key, pal = {})`: key may be a string or an outfit object; throws 'no outfit '+key / 'no part '+name. P = { a: pal[0], b: pal[1]||WHITE, c: pal[2]||GOLD, m: STEEL, l: LEATHER, ...overrides }. draw(back) builds A, iterates parts (skips non-BACKOK on back), appends finish. Sets `S.coat = P.a; S.details = draw(false); S.backDetails = draw(true)`; `S.skirt = of.skirt(P)` or `delete S.skirt`; `S.behind = of.behind(P)` if present (note: does NOT delete an old S.behind when the new outfit has none — a cape/wings from a previous dress() call would stay).

### Unsafe / risky / broken (outfit_lib)
- No I/O, no network, no file writes; pure SVG string builders.
- `dress()` replaces S.details/S.backDetails entirely (anything the character had there is lost) and leaves a stale S.behind (L258) — minor bug.
- usekh/lei not in BACKOK, so they disappear on back view (L187).
- `resolve` turns ANY ≤2-char string equal to a palette key into a colour, e.g. a logo text 'a' or 'b' would become a hex code (L249) — edge-case bug.
- `outfitSpec` named in the header (L4) is not defined anywhere in the bundle (grep of all .mjs and .md files finds it only in outfit_lib.mjs). The working hook is castkit L86-92 (`spec.outfit`/`outfitPal`/`dress`).
- Module-global id counter `ID` (L10) never resets; fine within one process.

---

## outfits_100.mjs — V/outfits_100.mjs, 128 lines, 29,111 bytes. READ IN FULL. 100 outfits.
Purpose: first 100 outfit recipes. L1: "g: m = male, f = female, u = anyone. Palette [a main, b second, c accent]; 'a' 'b' 'c' 'm' 'l' in a recipe mean the palette colour."
- L2 imports `{ O, SK, skPat, cape, GOLD, STEEL, LEATHER, WHITE, BLACK, RED, SKIN }` from './outfit_lib.mjs'. L3 local colour constants (NAVY #27365e, CREAM, BROWN, TAN, GREEN, OLIVE, GREY, PINK, PURPLE, SKY, ORANGE, TEAL, MAROON, MAIL #8e96a4, BRONZE #c98a3c, DENIM, KHAKI). It uses `shade(...)` nowhere; uses its own helpers.
- L125-128 local helpers (function declarations, hoisted so usable above): `INKc()` → '#2a1a1f'; `shade2(c)` = ×0.7 darker; `tintc()` → '#f6e7a8'; `tintc2(c)` = 35 % toward white.
- Sections (comment headers): Ancient L5 (10), Medieval L17 (10), Asia historical L29 (10), 1500-1800 L41 (10), 1800s L53 (10), 1900-1960 L65 (10), 1970-today L77 (10), Jobs L89 (15), World cultures L106 (10), Sport/stage/fantasy L118 (5).
- Oddities: `maharaja` L38 has `'drop' in {} ? 'circle' : 'circle'` (dead expression, always 'circle'); `nurse40s` L75 lists shirtCollar twice; the 'footballer' L121 uses logo '9' front + backNum '9'.
- Capes: king (L22, cape(P.c,600,P.a)), musketeer (L45, cape(P.a,420,RED)), superhero (L120, cape(P.b,470,P.c)). metal:1 = legionary, samurai, conquistador, greaser, punk, astronaut. backEmb:1 = knight, crusader, emperor, qing, musketeer.

### Catalogue (generated mechanically from each O(...) call by a helper script outside the bundle; columns: line | key | label | group | g | palette [a,b,c] | parts in order | extras). "skirt:LEN" = SK length (knee/midshin/ankle/mini); "behind:cape|wings(kind)".
| line | key | label | group | g | palette | parts | extras |
|---|---|---|---|---|---|---|---|
| L6 | pharaoh | Pharaoh | Ancient | m | [WHITE, GOLD, '#2f7fb8'] | stripesV bare usekh belt | skirt:knee |
| L7 | egyptWorker | Egyptian builder | Ancient | m | [CREAM, TAN, RED] | bare necklace belt pin | skirt:mini |
| L8 | greek | Greek chiton | Ancient | u | [WHITE, '#2f6fb8', GOLD] | vneck zig rope pin badge badge | skirt:midshin |
| L9 | toga | Roman senator | Ancient | m | [WHITE, '#7a2a6a', GOLD] | crew sash pin badge | skirt:ankle |
| L10 | legionary | Roman legionary | Ancient | m | [RED, STEEL, GOLD] | plates pauldrons kerchief belt | skirt:mini metal |
| L11 | gladiator | Gladiator | Ancient | m | [BROWN, BRONZE, RED] | bare bandolier pauldrons belt | skirt:mini |
| L12 | viking | Viking raider | Ancient | m | ['#5a6e8a', BROWN, GOLD] | mail fur bandolier belt hem | skirt:mini |
| L13 | caveman | Stone age hunter | Ancient | u | ['#b9823f', '#6e4527', '#e8dcc0'] | fur tank dots necklace rope | skirt:mini |
| L14 | persian | Persian noble | Ancient | m | [PURPLE, GOLD, TEAL] | diamonds mandarin trimV buttons obi hem | skirt:midshin |
| L15 | hanRobe | Han dynasty scholar | Ancient | u | ['#3a5a7a', CREAM, RED] | wrap obi borders | skirt:ankle |
| L18 | knight | Knight | Medieval | m | ['#2f55a8', GOLD, RED] | quarter mail pauldrons emblem bandolier belt seams | skirt:knee backEmb |
| L19 | crusader | Crusader | Medieval | m | [WHITE, RED, MAIL] | mail emblem belt seams | skirt:midshin backEmb |
| L20 | peasant | Peasant farmer | Medieval | u | ['#8a7a4a', CREAM, BROWN] | vneck lacing pocket rope hem | skirt:mini |
| L21 | monk | Monk | Medieval | m | ['#6e5136', '#c9b28a', GOLD] | hood rope necklace | skirt:ankle |
| L22 | king | King | Medieval | m | ['#b8262e', GOLD, PURPLE] | trimV dots trimV trimV furCollar necklace belt | skirt:ankle behind:cape |
| L23 | queen | Queen | Medieval | f | ['#2f8f8a', GOLD, '#b8262e'] | vneck trimV lacing necklace belt floral | skirt:ankle |
| L24 | jester | Court jester | Medieval | u | [RED, '#3fb66a', GOLD] | splitV diamonds ruff buttons zig | skirt:mini |
| L25 | archer | Forest archer | Medieval | u | ['#3f7a4a', BROWN, TAN] | hood lacing bandolier belt zig | skirt:mini |
| L26 | blacksmith | Blacksmith | Medieval | m | [CREAM, '#5a3a24', '#3a3f48'] | vneck apron toolBelt | skirt:knee |
| L27 | plagueDoctor | Plague doctor | Medieval | u | ['#2a2630', '#5a3a24', STEEL] | mandarin buttons straps belt pocket | skirt:ankle |
| L30 | samurai | Samurai | Asia | m | ['#8a1f24', '#2a2630', GOLD] | scales stripesH pauldrons wrap obi emblem | skirt:knee metal |
| L31 | kimono | Kimono lady | Asia | f | ['#e58aa6', '#b8262e', GOLD] | floral wrap obi | skirt:ankle |
| L32 | ninja | Ninja | Asia | u | ['#2a2c3a', '#8a1f24', STEEL] | wrap obi straps badge quilt |  |
| L33 | hanbok | Hanbok | Asia | f | ['#f4f2ec', '#d8324a', '#2f6fb8'] | wrap low kerchief borders | skirt:ankle |
| L34 | mongol | Mongol rider | Asia | m | ['#2f5f8a', GOLD, '#b8262e'] | wrap diamonds obi fur hem | skirt:knee |
| L35 | emperor | Chinese emperor | Asia | m | ['#e9b93a', '#b8262e', '#2f8f6a'] | wrap emblem belt borders | skirt:ankle backEmb |
| L36 | chutThai | Thai traditional | Asia | f | ['#c9a23a', '#7a2a6a', GOLD] | bare sash diamonds belt necklace | skirt:ankle |
| L37 | sari | Sari | Asia | f | ['#d8324a', GOLD, '#2f8f8a'] | top bare sash borders necklace | skirt:ankle |
| L38 | maharaja | Maharaja | Asia | m | ['#f4f2ec', GOLD, '#b8262e'] | mandarin trimV buttons floral sash necklace | skirt:knee |
| L39 | qing | Qing official | Asia | m | ['#27365e', GOLD, '#b8262e'] | mandarin emblem frogs borders zig | skirt:ankle backEmb |
| L42 | doublet | Renaissance noble | 1500-1800 | m | ['#5a2a6a', GOLD, WHITE] | stripesV ruff buttons pauldrons belt | skirt:mini |
| L43 | pirateCaptain | Pirate captain | 1500-1800 | u | ['#8a1f24', GOLD, WHITE] | lapels buttons trimV trimV bandolier belt | skirt:midshin |
| L44 | pirateSailor | Pirate deckhand | 1500-1800 | u | [WHITE, RED, BROWN] | stripesH vneck sash belt |  |
| L45 | musketeer | Musketeer | 1500-1800 | m | ['#2f55a8', WHITE, GOLD] | emblem shirtCollar trimV trimV bandolier hem | skirt:mini behind:cape backEmb |
| L46 | colonial | Colonial gentleman | 1500-1800 | m | ['#3f5f4a', CREAM, GOLD] | lapels top buttons pocket pocket | skirt:knee |
| L47 | redcoat | Redcoat soldier | 1500-1800 | m | ['#c8322c', WHITE, GOLD] | straps mandarin buttons epaulettes belt badge | skirt:mini |
| L48 | aristocrat | French aristocrat | 1500-1800 | u | ['#8ab8d8', GOLD, PINK] | floral jabot trimV trimV buttons hem | skirt:knee |
| L49 | conquistador | Conquistador | 1500-1800 | m | ['#7a2434', STEEL, GOLD] | breastplate ruff pauldrons belt | skirt:mini metal |
| L50 | pilgrim | Pilgrim | 1500-1800 | u | ['#2a2630', WHITE, GOLD] | sailor buttons belt | skirt:midshin |
| L51 | ottoman | Ottoman pasha | 1500-1800 | m | ['#2f8f6a', GOLD, '#b8262e'] | floral vneck frogs furCollar obi | skirt:ankle |
| L54 | cowboy | Cowboy | 1800s | m | ['#b8483a', BROWN, GOLD] | plaid trimV trimV kerchief fringe belt |  |
| L55 | sheriff | Sheriff | 1800s | m | ['#f4f2ec', '#3a3f48', GOLD] | shirtCollar trimV trimV buttons badge pin belt bandolier |  |
| L56 | victorianGent | Victorian gentleman | 1800s | m | ['#2a2630', '#7a2434', GOLD] | lapels buttons necklace pocket | skirt:knee |
| L57 | victorianLady | Victorian lady | 1800s | f | ['#6b3fa0', BLACK, WHITE] | yoke ruff buttons necklace belt pin | skirt:ankle |
| L58 | unionSoldier | Civil war soldier | 1800s | m | ['#27365e', GOLD, SKY] | mandarin buttons epaulettes bandolier belt | skirt:mini |
| L59 | conductor | Railway conductor | 1800s | m | ['#27365e', GOLD, RED] | lapels buttons necklace pocket trimV trimV | skirt:mini |
| L60 | goldMiner | Gold miner | 1800s | m | ['#b8483a', DENIM, GOLD] | checks vneck bib suspenders |  |
| L61 | saloonGirl | Saloon dancer | 1800s | f | ['#b8262e', BLACK, GOLD] | bare lacing zig necklace hem | skirt:knee |
| L62 | newsboy | Newsboy | 1800s | m | [CREAM, '#6e5f48', RED] | shirtCollar trimV trimV pin buttons kerchief pocket |  |
| L63 | napoleonic | Napoleonic officer | 1800s | m | ['#27365e', GOLD, WHITE] | trimV frogs mandarin epaulettes sash medals | skirt:mini |
| L66 | ww1 | WW1 soldier | 1900-1960 | m | ['#7a7a4a', BROWN, '#5a5a36'] | mandarin buttons pocket pocket straps belt | skirt:mini |
| L67 | bomberPilot | WW2 pilot | 1900-1960 | u | ['#6e4527', '#e8dcc0', GOLD] | furCollar zip pocket pocket badge hem |  |
| L68 | flapper | Flapper | 1900-1960 | f | ['#2a2630', GOLD, '#e8dcc0'] | bare tank zig zig zig necklace fringe | skirt:mini |
| L69 | gangster | Gangster | 1900-1960 | m | ['#2f3240', WHITE, '#b8262e'] | pin lapels buttons pocket | skirt:mini |
| L70 | sailor | Navy sailor | 1900-1960 | u | [WHITE, NAVY, RED] | sailor borders | skirt:mini |
| L71 | greaser | Greaser | 1900-1960 | m | ['#2a2630', WHITE, STEEL] | lapels zip pocket epaulettes belt | metal |
| L72 | waitress | Diner waitress | 1900-1960 | f | ['#f2a0b4', WHITE, RED] | shirtCollar buttons apron nameTag pocket | skirt:knee |
| L73 | factory | Factory worker | 1900-1960 | u | ['#8a8f9a', DENIM, RED] | shirtCollar bib kerchief |  |
| L74 | detective | Detective | 1900-1960 | u | ['#b9a878', '#7a6a48', WHITE] | lapels buttons epaulettes belt | skirt:midshin |
| L75 | nurse40s | Nurse | 1900-1960 | f | [WHITE, '#5aa0d8', RED] | shirtCollar apron emblem top shirtCollar | skirt:knee |
| L78 | hippie | Hippie | 1970-today | u | ['#e07a2a', '#6b3fa0', '#3fb66a'] | tieDye vneck trimV trimV fringe necklace |  |
| L79 | disco | Disco dancer | 1970-today | u | [WHITE, GOLD, '#e8466a'] | vneck lapels stars necklace belt |  |
| L80 | tracksuit | 80s tracksuit | 1970-today | u | ['#2f6fd0', WHITE, RED] | zip mandarin stripesV yoke hem |  |
| L81 | punk | Punk | 1970-today | u | ['#2a2630', '#e8466a', STEEL] | lapels rivets zip badge belt necklace | metal |
| L82 | grunge | Grunge | 1970-today | u | ['#8a2f2a', BLACK, '#e8dcc0'] | plaid trimV logo shirtCollar |  |
| L83 | hoodie | Hoodie | 1970-today | u | ['#5a6470', WHITE, ORANGE] | hood pocket logo hem |  |
| L84 | tshirt | T-shirt | 1970-today | u | ['#3aa0d8', WHITE, '#f2c230'] | crew emblem hem |  |
| L85 | hawaiian | Hawaiian shirt | 1970-today | u | ['#e8466a', '#f2c230', '#3fb66a'] | floral camo floral shirtCollar vneck buttons pocket |  |
| L86 | puffer | Puffer jacket | 1970-today | u | ['#e07a2a', BLACK, STEEL] | puffer turtle zip pocket hem |  |
| L87 | suit | Business suit | 1970-today | u | ['#3a4458', WHITE, '#b8262e'] | lapels buttons pocket pocket pin |  |
| L90 | doctor | Doctor | Jobs | u | ['#f2f4f6', '#7fb8d8', RED] | lapels pocket nameTag stetho buttons | skirt:knee |
| L91 | surgeon | Surgeon | Jobs | u | ['#3fa59a', WHITE, '#2f7f78'] | vneck pocket nameTag rope hem |  |
| L92 | chef | Chef | Jobs | u | [WHITE, '#3a3f48', RED] | mandarin buttons kerchief apron pocket | skirt:knee |
| L93 | firefighter | Firefighter | Jobs | u | ['#3a3526', '#e8e23a', RED] | hiVis mandarin frogs badge hem | skirt:mini |
| L94 | police | Police officer | Jobs | u | ['#27365e', GOLD, STEEL] | shirtCollar buttons pocket pocket badge epaulettes toolBelt |  |
| L95 | builder | Construction worker | Jobs | u | ['#f08a2a', '#e8e23a', STEEL] | hiVis vneck zip toolBelt pocket |  |
| L96 | mechanic | Mechanic | Jobs | u | ['#3f5f96', '#b8262e', STEEL] | shirtCollar zip nameTag pocket belt |  |
| L97 | farmer | Farmer | Jobs | u | ['#b8483a', DENIM, '#e8c040'] | plaid shirtCollar bib |  |
| L98 | astronaut | Astronaut | Jobs | u | ['#f2f4f6', '#e07a2a', '#3a6fd0'] | puffer turtle emblem pocket buttons belt straps | metal |
| L99 | scientist | Scientist | Jobs | u | ['#f2f4f6', '#3fa05a', '#6b3fa0'] | lapels pocket buttons badge | skirt:knee |
| L100 | pilot | Airline pilot | Jobs | u | ['#1f2a4a', GOLD, WHITE] | lapels buttons epaulettes badge borders |  |
| L101 | judge | Judge | Jobs | u | ['#2a2630', WHITE, '#b8262e'] | yoke jabot pin trimV trimV | skirt:ankle |
| L102 | priest | Priest | Jobs | m | ['#2a2630', WHITE, GOLD] | clerical buttons necklace | skirt:ankle |
| L103 | courier | Delivery courier | Jobs | u | ['#8a5a2a', '#f2c230', WHITE] | shirtCollar buttons pocket badge belt bandolier |  |
| L104 | barista | Barista | Jobs | u | [WHITE, '#3f7a4a', BROWN] | shirtCollar stripesV apron badge | skirt:mini |
| L107 | kilt | Scottish piper | World | m | ['#27365e', '#3f7a4a', GOLD] | lapels buttons sash belt | skirt:knee |
| L108 | charro | Mariachi | World | m | ['#2a2630', GOLD, RED] | lapels rivets trimV trimV belt |  |
| L109 | poncho | Andean poncho | World | u | ['#c8322c', '#f2c230', '#2f8f8a'] | stripesH stripesH zig zig vneck fringe | skirt:mini |
| L110 | lederhosen | Bavarian lederhosen | World | m | [WHITE, '#6e4527', '#3f7a4a'] | checks shirtCollar buttons suspenders low emblem borders buttons |  |
| L111 | dirndl | Dirndl | World | f | ['#3f7a4a', WHITE, '#d8324a'] | top vneck lacing floral | skirt:knee |
| L112 | agbada | West African agbada | World | u | ['#2f6fd0', GOLD, WHITE] | diamonds vneck zig emblem borders | skirt:midshin |
| L113 | maasai | Maasai shuka | World | u | ['#c8322c', '#27365e', WHITE] | plaid bare sash usekh | skirt:midshin |
| L114 | thobe | Arab thobe | World | m | [WHITE, GOLD, '#2a2630'] | mandarin trimV buttons pocket | skirt:ankle |
| L115 | parka | Arctic parka | World | u | ['#8a5a36', '#e8dcc0', '#d8324a'] | furCollar zig zig pocket pocket fur | skirt:mini |
| L116 | aoDai | Ao dai | World | f | ['#e8466a', WHITE, GOLD] | mandarin floral frogs | skirt:ankle |
| L119 | wizardRobe | Wizard | Stage | u | ['#2c3f8f', GOLD, PURPLE] | stars hood rope emblem | skirt:ankle |
| L120 | superhero | Superhero | Stage | u | ['#2f6fd0', RED, '#f2c230'] | emblem emblem belt low | behind:cape |
| L121 | footballer | Football player | Stage | u | ['#c8322c', WHITE, '#27365e'] | stripesV crew logo backNum badge low |  |
| L122 | clown | Clown | Stage | u | ['#f2c230', '#e8466a', '#3aa0d8'] | dots dots ruff buttons suspenders | skirt:mini |
| L123 | karate | Karate fighter | Stage | u | [WHITE, '#2a2630', RED] | wrap obi badge | skirt:mini |

---

## outfit_cols.mjs (context only, not in my assignment; 8 lines, read in full because outfits_200-500 import it)
- L2 imports SK. L3-4 export colour constants: NAVY, CREAM, BROWN, TAN, GREEN, OLIVE, GREY, PINK, PURPLE, SKY, ORANGE, TEAL, MAROON, MAIL, BRONZE, DENIM, KHAKI, YELLOW #f2c230, LIME, MINT, LILAC, CORAL, MUSTARD, SAGE, CHARCOAL #3a3f48, BLUE #2f6fd0, ROSE, PEACH, WINE, FOREST, SAND, ICE, HOT, CYAN, INDIGO, RUST, SILVER #c9ced6, INKC #2a1a1f, BEIGE, LEAF #3fb66a.
- L5-6 `sd(c,k=.7)` darken (multiply), `tn(c,k=.35)` tint toward white.
- L8 `K(len, c, fo) => P => SK(len, P[c] || c, fo ? fo(P) : {})` skirt shorthand; c may be a palette letter.

---

## outfits_200.mjs — V/outfits_200.mjs, 109 lines, 24,176 bytes. READ IN FULL. 100 outfits (101-200).
Purpose: "OUTFITS 101-200: PLAIN EVERYDAY" (L1 quotes the author's brief "CB 2026-11-12 04:32: some plain, some modern era ... make a full libary of 500 different one").
- L2 imports from outfit_lib (O, SK, skPat, cape, colour consts); L3 imports colours + sd, tn, K from outfit_cols (BRONZE and MAIL are NOT imported here).
- L109 `function BRONZE() { return '#c98a3c'; }` — used as `BRONZE()` at L47 (denimJacket buttons). Works.
- Groups via a mutable `G`: 'Tees and tops' L4 (20 outfits, L5-24), 'Shirts and knits' L25 (20, L26-45), 'Jackets and coats' L46 (20, L47-66), 'Dresses and skirts' L67 (20, L68-87), 'Home and ages' L88 (20, L89-108).
- Oddities (harmless): `pinafore` L74 lists a dummy part 'bandV0' then `.filter()` removes it; `apronHome` L106 uses `.sort()` to move 'checks' first; `schoolBoy` L96 has `stripeDiag` with fully transparent colour '#ffffff00' (draws nothing visible); 8-digit hex colours with alpha ('#ffffff55', '#cf343455', '#ffffff40') pass through `A.grad` unchanged (no gradient) — fine.
- Text/lettering on clothes: teeBand 'LOUD' + back 'TOUR', teeBaseball '23', muscleTee 'GYM', sweatshirt 'STATE' '86', hoodieTeen 'SK8', varsity 'R', kidDino 'ROAR', birthdayKid '7', teenLayer 'NOPE', sportTee back '8', rugby back '4'.
- Kids/ages outfits: onesie (baby), babyBib (toddler), kidDungarees, kidDino, schoolBoy, schoolGirl, scoutKid, birthdayKid, teenLayer; adults: momJeans, dadCasual, grandpa, grandma.

### Catalogue (generated mechanically, same columns as above)
| line | key | label | group | g | palette | parts | extras |
|---|---|---|---|---|---|---|---|
| L5 | teeRinger | Ringer tee | Tees and tops | u | [WHITE, RED, NAVY] | crew hem emblem pin |  |
| L6 | teeBreton | Breton stripe tee | Tees and tops | u | [WHITE, NAVY, RED] | stripesH crew badge |  |
| L7 | teePocket | Pocket tee | Tees and tops | u | [SAGE, CREAM, BROWN] | crew pocket hem |  |
| L8 | teeBand | Band tee | Tees and tops | u | [BLACK, YELLOW, RED] | crew emblem emblem logo backNum |  |
| L9 | teeBaseball | Baseball tee | Tees and tops | u | [WHITE, NAVY, RED] | raglan crew logo backNum hem |  |
| L10 | teeHeart | Heart tee | Tees and tops | f | [PINK, RED, WHITE] | crew emblem scatter hem |  |
| L11 | teeSunset | Sunset fade tee | Tees and tops | u | [ORANGE, PURPLE, YELLOW] | ombre emblem waves crew |  |
| L12 | tankStripe | Striped tank top | Tees and tops | u | [SKY, WHITE, NAVY] | chestBand chestBand tank hem |  |
| L13 | poloClassic | Polo shirt | Tees and tops | u | [GREEN, WHITE, GOLD] | polo badge hem pin |  |
| L14 | poloStripe | Striped polo | Tees and tops | m | [NAVY, YELLOW, WHITE] | stripesH polo badge |  |
| L15 | henley | Henley shirt | Tees and tops | m | [CREAM, BROWN, RUST] | pin crew buttons raglan hem |  |
| L16 | teeBlock | Colour block tee | Tees and tops | u | [TEAL, CORAL, CREAM] | top chestBand crew badge |  |
| L17 | teeVneck | V-neck tee | Tees and tops | u | [CHARCOAL, SILVER, RED] | vneck pocket hem pin |  |
| L18 | cropTop | Crop top | Tees and tops | f | [LILAC, WHITE, YELLOW] | midriff crew scatter low belt |  |
| L19 | camisole | Camisole | Tees and tops | f | [PEACH, WHITE, ROSE] | tank zig bow hem pin |  |
| L20 | tunicTop | Tunic top | Tees and tops | u | [MUSTARD, WINE, CREAM] | mandarin trimV buttons borders | skirt:mini |
| L21 | sportTee | Sport tee | Tees and tops | u | [CYAN, NAVY, LIME] | hex sideStripes crew badge backNum |  |
| L22 | muscleTee | Gym vest | Tees and tops | m | [GREY, BLACK, RED] | tank logo chestBand hem |  |
| L23 | peplumTop | Peplum top | Tees and tops | f | [ROSE, WHITE, GOLD] | vneck necklace belt bow | skirt:mini |
| L24 | mockNeck | Mock neck top | Tees and tops | u | [WINE, GOLD, CREAM] | pin turtle necklace hem |  |
| L26 | oxford | Oxford shirt | Shirts and knits | u | [SKY, WHITE, NAVY] | pin buttons shirtCollar pocket |  |
| L27 | flannel | Flannel shirt | Shirts and knits | u | [RED, BLACK, WHITE] | plaid buttons shirtCollar pocket pocket |  |
| L28 | denimShirt | Denim shirt | Shirts and knits | u | [DENIM, GOLD, WHITE] | yoke buttons shirtCollar pocket pocket |  |
| L29 | workShirt | Short-sleeve work shirt | Shirts and knits | m | [KHAKI, BROWN, WHITE] | buttons shirtCollar pocket nameTag |  |
| L30 | blouseBow | Bow blouse | Shirts and knits | f | [CREAM, ROSE, GOLD] | buttons bow pin hem |  |
| L31 | blouseRuffle | Ruffle blouse | Shirts and knits | f | [WHITE, LILAC, PURPLE] | peterPan ruffle buttons pin |  |
| L32 | linenShirt | Linen camp shirt | Shirts and knits | u | [SAND, TEAL, BROWN] | trimV trimV vneck buttons shirtCollar |  |
| L33 | gingham | Gingham shirt | Shirts and knits | u | [WHITE, BLUE, RED] | checks buttons shirtCollar pocket |  |
| L34 | grandad | Grandad collar shirt | Shirts and knits | m | [CREAM, NAVY, BROWN] | stripesV mandarin buttons suspenders |  |
| L35 | sweaterCable | Cable knit sweater | Shirts and knits | u | [CREAM, TAN, BROWN] | knit crew hem pin |  |
| L36 | sweaterStripe | Striped jumper | Shirts and knits | u | [MUSTARD, NAVY, CREAM] | stripesH knit crew hem |  |
| L37 | sweaterArgyle | Argyle sweater vest | Shirts and knits | m | [FOREST, MUSTARD, WHITE] | argyle vneck tie shirtCollar hem |  |
| L38 | sweaterFair | Fair Isle sweater | Shirts and knits | u | [NAVY, WHITE, RED] | triBand zig scatter triBand crew hem |  |
| L39 | cardigan | Button cardigan | Shirts and knits | u | [OLIVE, CREAM, BROWN] | vneck knit buttons pocket pocket hem |  |
| L40 | turtleneck | Roll neck jumper | Shirts and knits | u | [BLACK, SILVER, GOLD] | pin turtle chain hem |  |
| L41 | sweatshirt | College sweatshirt | Shirts and knits | u | [GREY, MAROON, WHITE] | crew logo logo hem backNum |  |
| L42 | hoodieZip | Zip hoodie | Shirts and knits | u | [TEAL, WHITE, CHARCOAL] | zip hood kangaroo hem |  |
| L43 | hoodieTeen | Skater hoodie | Shirts and knits | u | [PURPLE, LIME, WHITE] | hood logo kangaroo hem |  |
| L44 | vestKnit | Knit tank over shirt | Shirts and knits | u | [RUST, WHITE, NAVY] | knit vneck shirtCollar chestBand hem |  |
| L45 | rugby | Rugby shirt | Shirts and knits | u | [FOREST, YELLOW, WHITE] | stripesH polo badge backNum |  |
| L47 | denimJacket | Denim jacket | Jackets and coats | u | [DENIM, GOLD, WHITE] | vneck yoke buttons shirtCollar pocket pocket hem seams |  |
| L48 | bikerJacket | Leather biker jacket | Jackets and coats | u | [BLACK, SILVER, RED] | lapels zip pocket belt rivets seams | metal |
| L49 | bomber | Bomber jacket | Jackets and coats | u | [OLIVE, ORANGE, BLACK] | zip crew pocket badge hem pin |  |
| L50 | varsity | Varsity jacket | Jackets and coats | u | [MAROON, CREAM, GOLD] | raglan buttons crew logo hem stripesH backNum |  |
| L51 | blazer | Casual blazer | Jackets and coats | u | [NAVY, WHITE, GOLD] | lapels buttons pocket pocket seams |  |
| L52 | trench | Trench coat | Jackets and coats | u | [BEIGE, BROWN, WHITE] | lapels buttons epaulettes belt seams | skirt:knee |
| L53 | peacoat | Pea coat | Jackets and coats | u | [NAVY, GOLD, RED] | lapels scarf buttons pocket seams | skirt:mini |
| L54 | raincoat | Yellow raincoat | Jackets and coats | u | [YELLOW, NAVY, SILVER] | hood frogs pocket pocket | skirt:mini metal |
| L55 | windbreaker | Windbreaker | Jackets and coats | u | [CYAN, HOT, WHITE] | top chevron zip mandarin pocket hem |  |
| L56 | fleece | Fleece jacket | Jackets and coats | u | [FOREST, CHARCOAL, ORANGE] | yoke zip mandarin pocket dots hem |  |
| L57 | parkaCity | City parka | Jackets and coats | u | [OLIVE, TAN, ORANGE] | furCollar zip frogs pocket pocket | skirt:mini |
| L58 | gilet | Quilted gilet | Jackets and coats | u | [RUST, CREAM, NAVY] | puffer tank zip mandarin pocket |  |
| L59 | duffle | Duffle coat | Jackets and coats | u | [TAN, BROWN, CREAM] | hood frogs pocket pocket | skirt:mini |
| L60 | overcoat | Wool overcoat | Jackets and coats | m | [CHARCOAL, GREY, WINE] | lapels scarf buttons pocket seams | skirt:knee |
| L61 | corduroy | Corduroy jacket | Jackets and coats | u | [MUSTARD, BROWN, CREAM] | pin vneck shirtCollar buttons pocket pocket |  |
| L62 | trackTop | Track jacket | Jackets and coats | u | [RED, WHITE, NAVY] | sideStripes zip mandarin badge hem |  |
| L63 | shacket | Checked overshirt | Jackets and coats | u | [CREAM, RUST, BROWN] | plaid vneck shirtCollar buttons pocket |  |
| L64 | capeCoat | Cape coat | Jackets and coats | f | [WINE, GOLD, BLACK] | mandarin buttons chain hem | skirt:mini behind:cape |
| L65 | suedeFringe | Suede fringe jacket | Jackets and coats | u | [TAN, BROWN, CYAN] | vneck yoke fringe necklace fringe |  |
| L66 | puffLong | Long puffer coat | Jackets and coats | u | [ICE, NAVY, SILVER] | puffer zip hood pocket | skirt:knee |
| L68 | sundress | Sundress | Dresses and skirts | f | [YELLOW, WHITE, ORANGE] | tank floral belt bow | skirt:knee |
| L69 | polkaDress | Polka dot dress | Dresses and skirts | f | [RED, WHITE, BLACK] | dots peterPan belt buttons | skirt:knee |
| L70 | shirtDress | Shirt dress | Dresses and skirts | f | [SKY, WHITE, BROWN] | pin shirtCollar buttons belt pocket | skirt:knee |
| L71 | wrapDress | Wrap dress | Dresses and skirts | f | [TEAL, GOLD, CREAM] | wrap obi scatter | skirt:midshin |
| L72 | maxiDress | Boho maxi dress | Dresses and skirts | f | [RUST, CREAM, TEAL] | vneck triBand necklace fringe | skirt:ankle |
| L73 | littleBlack | Little black dress | Dresses and skirts | f | [BLACK, SILVER, RED] | offShoulder necklace belt seams | skirt:knee |
| L74 | pinafore | Pinafore dress | Dresses and skirts | f | [DENIM, WHITE, RED] | bandV0 bib crew (.filter(p =...) | skirt:knee |
| L75 | teaDress | Tea dress | Dresses and skirts | f | [MINT, ROSE, WHITE] | scatter peterPan buttons belt | skirt:midshin |
| L76 | pencilSkirt | Blouse and pencil skirt | Dresses and skirts | f | [WHITE, CHARCOAL, ROSE] | bow buttons low belt | skirt:knee |
| L77 | pleatSkirt | Jumper and pleated skirt | Dresses and skirts | f | [CREAM, NAVY, RED] | knit crew emblem low | skirt:knee |
| L78 | tartanSkirt | Tartan skirt set | Dresses and skirts | f | [BLACK, RED, YELLOW] | turtle chain low belt | skirt:mini |
| L79 | denimSkirt | Tee and denim skirt | Dresses and skirts | f | [WHITE, DENIM, CORAL] | stripesH crew low buttons | skirt:mini |
| L80 | tutuSkirt | Tulle skirt outfit | Dresses and skirts | f | [BLACK, PINK, WHITE] | crew emblem belt | skirt:knee |
| L81 | slipDress | Satin slip dress | Dresses and skirts | f | ['#3f8a7a', GOLD, WHITE] | tank zig necklace | skirt:midshin metal |
| L82 | aLine | Sixties A-line dress | Dresses and skirts | f | [ORANGE, WHITE, BROWN] | trimV buttons peterPan borders | skirt:mini |
| L83 | smockDress | Smock dress | Dresses and skirts | f | [LILAC, WHITE, PURPLE] | yoke zig zig crew | skirt:knee |
| L84 | halterDress | Halter dress | Dresses and skirts | f | [CORAL, WHITE, TEAL] | offShoulder bow stripeDiag belt | skirt:knee |
| L85 | knitDress | Sweater dress | Dresses and skirts | f | [BEIGE, BROWN, GOLD] | knit turtle belt pin | skirt:knee |
| L86 | dungareeDress | Corduroy pinafore | Dresses and skirts | f | [RUST, MUSTARD, CREAM] | stripesH bib pin | skirt:mini |
| L87 | skaterDress | Skater dress | Dresses and skirts | f | [INDIGO, YELLOW, WHITE] | scatter scatter crew belt | skirt:mini |
| L89 | pyjamas | Striped pyjamas | Home and ages | u | [ICE, BLUE, WHITE] | stripesV lapels buttons pocket trimV |  |
| L90 | bathrobe | Bathrobe | Home and ages | u | [WHITE, SKY, GOLD] | fur wrap rope pocket | skirt:midshin |
| L91 | nightgown | Nightgown | Home and ages | f | [tn(LILAC, .4), WHITE, PURPLE] | yoke zig bow dots | skirt:ankle |
| L92 | onesie | Baby onesie | Home and ages | u | [MINT, WHITE, YELLOW] | scatter peterPan buttons emblem hem buttons |  |
| L93 | babyBib | Toddler with bib | Home and ages | u | [SKY, WHITE, RED] | stripesH kerchief emblem low buttons |  |
| L94 | kidDungarees | Kid dungarees | Home and ages | u | [RED, DENIM, YELLOW] | stripesH bib emblem |  |
| L95 | kidDino | Dinosaur kid tee | Home and ages | u | [LIME, FOREST, WHITE] | crew zig logo scatter low |  |
| L96 | schoolBoy | School uniform | Home and ages | m | [NAVY, WHITE, RED] | lapels stripeDiag badge buttons low |  |
| L97 | schoolGirl | School pinafore | Home and ages | f | [WHITE, MAROON, GOLD] | shirtCollar tie vest badge buttons | skirt:knee |
| L98 | scoutKid | Scout | Home and ages | u | [KHAKI, FOREST, YELLOW] | shirtCollar kerchief pocket pocket sash belt |  |
| L99 | birthdayKid | Party kid | Home and ages | u | [HOT, YELLOW, CYAN] | scatter scatter bow logo |  |
| L100 | teenLayer | Teen layered look | Home and ages | u | [CHARCOAL, LIME, WHITE] | plaid vest logo chain low |  |
| L101 | momJeans | Tucked tee and jeans | Home and ages | f | [WHITE, DENIM, BROWN] | stripesH crew low belt buttons pocket pocket |  |
| L102 | dadCasual | Dad polo and shorts | Home and ages | m | [tn(TEAL, .2), KHAKI, WHITE] | polo pocket low belt pocket |  |
| L103 | grandpa | Grandpa cardigan | Home and ages | m | [tn(BROWN, .25), CREAM, MAROON] | lapels knit buttons pocket pocket |  |
| L104 | grandma | Grandma shawl | Home and ages | f | [tn(PURPLE, .45), CREAM, GOLD] | scatter peterPan scarf badge fringe | skirt:midshin |
| L105 | gardener | Weekend gardener | Home and ages | u | [tn(GREEN, .2), DENIM, YELLOW] | plaid shirtCollar bib scatter |  |
| L106 | apronHome | Home cook apron | Home and ages | u | [CORAL, CREAM, RED] | crew apron checks emblem (.sort((x, y...) |  |
| L107 | loungewear | Lounge set | Home and ages | u | [tn(GREY, .3), WHITE, PINK] | hood kangaroo emblem hem sideStripes |  |
| L108 | beachWear | Beach shirt and shorts | Home and ages | u | [CYAN, YELLOW, WHITE] | scatter scatter vneck shirtCollar low waves |  |

---

## outfits_300.mjs — V/outfits_300.mjs, 114 lines, 26,816 bytes. READ IN FULL. 102 outfits (201-300 + 2 goldrush additions).
Purpose: "OUTFITS 201-300: MODERN ERA AND JOBS" (L1).
- L2-3 imports (adds `wings`; imports MAIL, BRONZE from outfit_cols). L4 helpers `pk(c, st=WHITE, x={})` → pocket options; `fp(c, st=WHITE, btn=SILVER)` → flapped pocket options.
- Groups: 'Street and youth' L5 (20, L6-25), 'Office and formal' L26 (15, L27-41), 'Service jobs' L42 (25, L43-67), 'Trade and outdoor jobs' L68 (20, L69-88), 'Uniform and rescue' L89 (20, L90-109), then 2 additions L110-114.
- L110-114 "LINE 17 OF GOLDRUSH, TODAY (2026-11-14, additions): two everyday 2020s outfits, no logo, no lettering":
  - `leatherTee` L112 'Black leather jacket over a black tee (2020s)', u, [BLACK, CHARCOAL, SILVER]: lapels, zip (v0 .5), zipPocket on his LEFT (u .5), a pocket with an rgba fill, hem, seams; metal:1.
  - `cardiganTote` L114 'Cardigan, tee, denim skirt and a canvas tote (2020s)', f, [CREAM, DENIM, MUSTARD]: vneck in 'm' (tee), knit, 4 buttons, low band 'b' from v .76 (denim skirt), toteBag 'm' at u -.5 (his RIGHT). Uses palette slot `m` for the tee and the tote; `m` defaults to STEEL (#b9c0cc) unless the caller passes `m`.
  - BUG (classification): `G` is not reset before these two, so both are registered in group 'Uniform and rescue'.
- Part-list tricks (the mechanical catalogue below shows the list BEFORE these run): `threePiece` L27 and `groom` L40 `.sort()` vest first; `engineer` L84 sorts hiVis last; `trafficWarden` L98 lists 'checks' then `.filter()` removes it (never drawn); `raceMarshal` L108 lists mandarin twice + checks, sorts checks first then `.slice(1)` removes it → final parts mandarin, mandarin, chestBand, logo (checks never drawn, mandarin drawn twice); `skiPatrol` L109 `.filter((p,i)=>i!==3)` drops the first cross emblem (keeps the 34-size one). Dead code but harmless.
- Lettering: SUPR, OLLIE, 32, ANGEL, XL, GG/P1, io, HI!/STAFF, GUARD, CUT, HOT, CITY, MEDIC, UNIT, 4071, BORDER, MARSHAL.
- Capes: bride (white cape L39), groom (L40 cape as tails). No wings used despite import.

### Catalogue (mechanical)
| line | key | label | group | g | palette | parts | extras |
|---|---|---|---|---|---|---|---|
| L6 | streetwear | Streetwear | Street and youth | u | [WHITE, BLACK, RED] | crew chestBand logo necklace hem low |  |
| L7 | techwear | Techwear | Street and youth | u | [CHARCOAL, BLACK, LIME] | hex mandarin zip xStraps pocket pocket chestBand |  |
| L8 | skater | Skater | Street and youth | u | [WHITE, BLACK, YELLOW] | checks vest logo chain low |  |
| L9 | hipHop | Nineties hip hop | Street and youth | u | [PURPLE, YELLOW, WHITE] | tank sideStripes logo necklace backNum |  |
| L10 | raver | Raver | Street and youth | u | [BLACK, LIME, HOT] | circuit tank scatter xStraps hem |  |
| L11 | goth | Goth | Street and youth | u | [BLACK, PURPLE, SILVER] | corset lacing offShoulder necklace ruff | skirt:knee |
| L12 | emo | Emo | Street and youth | u | [BLACK, RED, WHITE] | stripesH vest emblem belt rivets scatter |  |
| L13 | kpop | K-pop idol | Street and youth | u | [WHITE, HOT, SILVER] | sequins lapels xStraps epaulettes chain belt | metal |
| L14 | eGirl | E-girl | Street and youth | f | [BLACK, WHITE, PINK] | stripesH raglan stripesH crew emblem necklace | skirt:mini |
| L15 | cottagecore | Cottagecore | Street and youth | f | [CREAM, SAGE, ROSE] | scatter offShoulder ruffle corset lacing | skirt:midshin |
| L16 | y2k | Y2K velour | Street and youth | f | [PINK, WHITE, SILVER] | midriff zip hood logo sequins | metal |
| L17 | preppy | Preppy | Street and youth | u | [WHITE, NAVY, YELLOW] | pin shirtCollar scarf badge low belt stripesH |  |
| L18 | hypeVest | Hype puffer vest | Street and youth | u | [ORANGE, BLACK, WHITE] | puffer tank zip mandarin logo pocket |  |
| L19 | bikerVest | Motorcycle club vest | Street and youth | u | [BLACK, WHITE, RED] | tank lapels badge badge rivets emblem seams | backEmb |
| L20 | gamer | Gamer | Street and youth | u | [INDIGO, CYAN, HOT] | circuit crew emblem logo hem backNum |  |
| L21 | athleisure | Athleisure | Street and youth | f | [SAGE, WHITE, CORAL] | midriff chevron crew sideStripes chestBand |  |
| L22 | festival | Festival outfit | Street and youth | f | [TAN, CYAN, HOT] | midriff fringe necklace triBand scatter | skirt:mini |
| L23 | vaporwave | Vaporwave shirt | Street and youth | u | [HOT, CYAN, PURPLE] | ombre waves emblem scatter vneck shirtCollar |  |
| L24 | harajuku | Harajuku decora | Street and youth | f | [PINK, YELLOW, CYAN] | scatter scatter peterPan bow necklace | skirt:mini |
| L25 | normcore | Normcore | Street and youth | u | [tn(GREY, .4), DENIM, WHITE] | zip vneck mandarin pocket low belt |  |
| L27 | threePiece | Three-piece suit | Office and formal | m | [GREY, WHITE, WINE] | lapels vest buttons chain pocket seams (.sort((x, y...) |  |
| L28 | pinstripe | Pinstripe suit | Office and formal | u | [NAVY, WHITE, GOLD] | pin lapels buttons pocket pocket seams |  |
| L29 | tuxedo | Tuxedo | Office and formal | m | [BLACK, WHITE, RED] | lapels cummerbund pocket badge seams | metal |
| L30 | dinnerJacket | White dinner jacket | Office and formal | m | [WHITE, BLACK, RED] | lapels buttons badge low seams |  |
| L31 | powerSuit | Power suit | Office and formal | f | [ROSE, WHITE, GOLD] | lapels necklace buttons epaulettes seams | skirt:knee |
| L32 | officeShirt | Office worker | Office and formal | u | [SKY, NAVY, WHITE] | pin shirtCollar tie lanyard pocket low belt |  |
| L33 | startup | Startup founder | Office and formal | u | [CHARCOAL, CYAN, WHITE] | hood zip logo lanyard kangaroo |  |
| L34 | receptionist | Receptionist | Office and formal | f | [WHITE, TEAL, GOLD] | kerchief vest buttons nameTag seams | skirt:knee |
| L35 | banker | Banker in braces | Office and formal | m | [WHITE, RED, NAVY] | stripesV shirtCollar tie suspenders low pin |  |
| L36 | lawyerF | Lawyer | Office and formal | f | [CHARCOAL, WHITE, MAROON] | lapels jabot buttons pocket seams | skirt:knee |
| L37 | eveningGown | Evening gown | Office and formal | f | [WINE, GOLD, WHITE] | sequins offShoulder necklace sash | skirt:ankle metal |
| L38 | cocktail | Cocktail dress | Office and formal | f | [TEAL, SILVER, BLACK] | sequins tank belt bow necklace | skirt:mini metal |
| L39 | bride | Wedding dress | Office and formal | f | [WHITE, tn(GOLD, .5), ICE] | offShoulder corset scatter necklace belt | skirt:ankle behind:cape |
| L40 | groom | Morning suit | Office and formal | m | [CHARCOAL, tn(GOLD, .5), GREY] | lapels vest buttons badge low pin seams (.sort((x, y...) | behind:cape |
| L41 | prom | Prom dress | Office and formal | f | [LILAC, SILVER, WHITE] | sequins offShoulder badge belt | skirt:ankle metal |
| L43 | nurse | Nurse scrubs | Service jobs | u | [tn(TEAL, .25), WHITE, ROSE] | vneck pocket pocket pocket stetho nameTag hem |  |
| L44 | dentist | Dentist | Service jobs | u | [tn(SKY, .5), WHITE, BLUE] | mandarin buttons trimV pocket badge kerchief |  |
| L45 | vet | Vet | Service jobs | u | [tn(GREEN, .3), WHITE, BROWN] | vneck stetho scatter pocket nameTag hem |  |
| L46 | pharmacist | Pharmacist | Service jobs | u | [WHITE, GREEN, BLUE] | lapels buttons badge pocket seams | skirt:mini |
| L47 | teacher | Teacher | Service jobs | u | [MUSTARD, CREAM, BROWN] | knit vneck shirtCollar tie buttons lanyard pocket |  |
| L48 | librarian | Librarian | Service jobs | f | [WINE, CREAM, GOLD] | peterPan necklace knit buttons chain | skirt:midshin |
| L49 | waiter | Waiter | Service jobs | u | [WHITE, BLACK, RED] | shirtCollar tie vest buttons apron seams |  |
| L50 | bartender | Bartender | Service jobs | u | [WHITE, CHARCOAL, GOLD] | stripesV shirtCollar tie suspenders apron pocket |  |
| L51 | baker | Baker | Service jobs | u | [WHITE, TAN, BROWN] | checks mandarin apron emblem splat |  |
| L52 | butcher | Butcher | Service jobs | m | [WHITE, NAVY, RED] | shirtCollar tie apron stripesV belt |  |
| L53 | fishmonger | Fishmonger | Service jobs | u | [tn(BLUE, .2), YELLOW, WHITE] | stripesH crew apron waves | metal |
| L54 | hairdresser | Hairdresser | Service jobs | u | [BLACK, HOT, SILVER] | vneck necklace toolBelt logo hem |  |
| L55 | florist | Florist | Service jobs | u | [tn(ROSE, .5), GREEN, WHITE] | pin shirtCollar apron scatter scatter |  |
| L56 | cashier | Supermarket cashier | Service jobs | u | [RED, WHITE, YELLOW] | polo chestBand nameTag badge vest |  |
| L57 | bellhop | Hotel bellhop | Service jobs | u | [MAROON, GOLD, BLACK] | mandarin buttons trimV epaulettes borders seams | metal |
| L58 | flightAttendant | Flight attendant | Service jobs | f | [NAVY, RED, GOLD] | lapels kerchief badge buttons nameTag seams | skirt:knee |
| L59 | housekeeper | Housekeeper | Service jobs | f | [BLACK, WHITE, SKY] | peterPan buttons apron zig | skirt:knee |
| L60 | janitor | Janitor | Service jobs | u | [tn(NAVY, .25), GREY, YELLOW] | zip shirtCollar nameTag pocket toolBelt splat |  |
| L61 | pizzaDelivery | Pizza delivery | Service jobs | u | [RED, WHITE, GREEN] | top chestBand polo emblem scatter backNum |  |
| L62 | taxiDriver | Taxi driver | Service jobs | m | [tn(BROWN, .3), YELLOW, BLACK] | plaid shirtCollar vest badge pocket seams |  |
| L63 | busDriver | Bus driver | Service jobs | u | [tn(BLUE, .45), NAVY, GOLD] | shirtCollar tie epaulettes pocket badge low belt |  |
| L64 | postman | Postal worker | Service jobs | u | [tn(BLUE, .3), NAVY, RED] | polo sideStripes bandolier badge low chestBand |  |
| L65 | shopAssistant | Shop assistant | Service jobs | u | [BLACK, ORANGE, WHITE] | crew logo lanyard hem backNum |  |
| L66 | zookeeper | Zookeeper | Service jobs | u | [KHAKI, FOREST, BROWN] | shirtCollar buttons pocket pocket badge belt low |  |
| L67 | lifeguard | Lifeguard | Service jobs | u | [RED, WHITE, YELLOW] | tank emblem logo necklace low backNum |  |
| L69 | electrician | Electrician | Trade and outdoor jobs | u | [tn(NAVY, .2), YELLOW, ORANGE] | shirtCollar hiVis badge toolBelt pocket |  |
| L70 | plumber | Plumber | Trade and outdoor jobs | m | [RED, DENIM, GOLD] | crew bib toolBelt splat |  |
| L71 | carpenter | Carpenter | Trade and outdoor jobs | u | [CREAM, TAN, BROWN] | plaid shirtCollar apron toolBelt pocket |  |
| L72 | painter | House painter | Trade and outdoor jobs | u | [WHITE, tn(GREY, .5), BLUE] | crew bib splat pocket |  |
| L73 | welder | Welder | Trade and outdoor jobs | u | [sd(DENIM, .8), BROWN, ORANGE] | mandarin apron rivets straps splat belt |  |
| L74 | miner | Coal miner | Trade and outdoor jobs | m | [sd(GREY, .8), ORANGE, YELLOW] | shirtCollar hiVis straps belt splat badge |  |
| L75 | lumberjack | Lumberjack | Trade and outdoor jobs | m | [RED, BLACK, BROWN] | checks vneck shirtCollar suspenders belt low |  |
| L76 | fisherman | Deep sea fisherman | Trade and outdoor jobs | u | [NAVY, YELLOW, ORANGE] | knit turtle bib hem | metal |
| L77 | beekeeper | Beekeeper | Trade and outdoor jobs | u | [WHITE, YELLOW, BLACK] | zip mandarin pocket pocket scatter hem quilt |  |
| L78 | roadWorker | Road worker | Trade and outdoor jobs | u | [ORANGE, YELLOW, SILVER] | zip hiVis trimV trimV pocket low |  |
| L79 | binCollector | Refuse collector | Trade and outdoor jobs | u | [LIME, tn(GREY, .5), NAVY] | hiVis shirtCollar logo backNum low |  |
| L80 | landscaper | Landscaper | Trade and outdoor jobs | u | [FOREST, KHAKI, YELLOW] | polo badge toolBelt low splat |  |
| L81 | trucker | Truck driver | Trade and outdoor jobs | m | [tn(RED, .1), BLACK, WHITE] | plaid vneck vest badge belt |  |
| L82 | docker | Dock worker | Trade and outdoor jobs | m | [NAVY, ORANGE, GREY] | knit turtle hiVis xStraps belt |  |
| L83 | oilRig | Oil rig worker | Trade and outdoor jobs | u | [ORANGE, tn(GREY, .5), BLACK] | zip mandarin hiVis pocket pocket splat seams |  |
| L84 | engineer | Site engineer | Trade and outdoor jobs | u | [WHITE, YELLOW, NAVY] | pin shirtCollar tie vest hiVis lanyard (.sort((x, y...) |  |
| L85 | architect | Architect | Trade and outdoor jobs | u | [BLACK, WHITE, CYAN] | pin turtle pocket chain hem badge |  |
| L86 | photographer | Photographer | Trade and outdoor jobs | u | [KHAKI, BLACK, RED] | tank zip pocket pocket pocket pocket necklace |  |
| L87 | parkRanger | Park ranger | Trade and outdoor jobs | u | [sd(KHAKI, .95), FOREST, GOLD] | shirtCollar tie pocket pocket badge low belt |  |
| L88 | rancher | Rancher | Trade and outdoor jobs | u | [DENIM, TAN, RED] | yoke zig shirtCollar buttons kerchief belt low |  |
| L90 | paramedic | Paramedic | Uniform and rescue | u | [FOREST, YELLOW, WHITE] | shirtCollar zip hiVis badge pocket epaulettes backNum |  |
| L91 | soldier | Modern soldier | Uniform and rescue | u | [OLIVE, sd(OLIVE, .7), TAN] | camo mandarin straps pocket pocket nameTag belt |  |
| L92 | armyOfficer | Army officer | Uniform and rescue | u | [sd(OLIVE, .85), GOLD, RED] | lapels medals buttons epaulettes belt seams | metal |
| L93 | navyOfficer | Navy officer | Uniform and rescue | u | [WHITE, GOLD, NAVY] | mandarin buttons epaulettes medals badge seams | metal |
| L94 | airForce | Air force officer | Uniform and rescue | u | [tn(NAVY, .3), SILVER, SKY] | lapels badge medals buttons belt seams | metal |
| L95 | marine | Marine dress blues | Uniform and rescue | m | [sd(NAVY, .8), RED, GOLD] | mandarin trimV buttons belt medals low sideStripes | metal |
| L96 | swat | Tactical officer | Uniform and rescue | u | [BLACK, CHARCOAL, WHITE] | turtle plates straps logo toolBelt backNum |  |
| L97 | securityGuard | Security guard | Uniform and rescue | u | [WHITE, BLACK, GOLD] | shirtCollar tie epaulettes badge pocket low toolBelt |  |
| L98 | trafficWarden | Traffic warden | Uniform and rescue | u | [YELLOW, NAVY, SILVER] | top hiVis zip mandarin pocket checks chestBand (.filter(p =...) |  |
| L99 | coastGuard | Coast guard | Uniform and rescue | u | [ORANGE, NAVY, WHITE] | top chestBand zip mandarin badge straps hiVis |  |
| L100 | mountainRescue | Mountain rescue | Uniform and rescue | u | [RED, BLACK, WHITE] | yoke zip hood badge xStraps rope |  |
| L101 | forensic | Forensic examiner | Uniform and rescue | u | [WHITE, tn(BLUE, .5), BLUE] | hood zip lanyard quilt hem |  |
| L102 | hazmat | Hazmat suit | Uniform and rescue | u | [YELLOW, BLACK, SILVER] | hood zip emblem straps chestBand | metal |
| L103 | bombSquad | Bomb disposal | Uniform and rescue | u | [sd(OLIVE, .75), sd(OLIVE, .55), ORANGE] | plates furCollar pauldrons panel belt |  |
| L104 | fighterPilot | Fighter pilot | Uniform and rescue | u | [sd(SAGE, .8), sd(OLIVE, .6), ORANGE] | zip mandarin straps chestBand badge badge pocket |  |
| L105 | prisonGuard | Prison officer | Uniform and rescue | u | [tn(GREY, .3), CHARCOAL, GOLD] | shirtCollar tie epaulettes badge chain low belt |  |
| L106 | prisoner | Prisoner | Uniform and rescue | u | [ORANGE, BLACK, WHITE] | vneck nameTag logo pocket backNum hem |  |
| L107 | customs | Border officer | Uniform and rescue | u | [NAVY, WHITE, GOLD] | shirtCollar vest logo zip epaulettes toolBelt |  |
| L108 | raceMarshal | Race marshal | Uniform and rescue | u | [ORANGE, WHITE, BLACK] | mandarin mandarin chestBand checks logo (.sort((x, y...) |  |
| L109 | skiPatrol | Ski patrol | Uniform and rescue | u | [RED, WHITE, BLACK] | puffer zip mandarin emblem emblem pocket hem (.filter((p,...) | backEmb |
| L112 | leatherTee | Black leather jacket over a black tee (2020s) | Uniform and rescue | u | [BLACK, CHARCOAL, SILVER] | lapels zip zipPocket pocket hem seams | metal |
| L114 | cardiganTote | Cardigan, tee, denim skirt and a canvas tote (2020s) | Uniform and rescue | f | [CREAM, DENIM, MUSTARD] | vneck knit buttons low toteBag |  |

---

## outfits_400.mjs — V/outfits_400.mjs, 137 lines, 40,163 bytes. READ IN FULL. 107 outfits (301-400 + 7 project additions).
Purpose: "OUTFITS 301-400: WORLD CULTURES AND HISTORY ... Traditional dress, named by its own name; use it where the story is set." (L1)
- Imports as outfits_300 (L2-3). Groups: 'Africa' L4 (14, L5-18), 'Middle East and Central Asia' L19 (12, L20-31), 'South Asia' L32 (10, L33-42), 'East and Southeast Asia' L43 (16, L44-59), 'Europe' L60 (15, L61-75), 'Americas and Pacific' L76 (13, L77-89), 'History' L90 (20 + additions, L91-126), plus 2 outfits with literal group 'Europe history' (L131, L137).
- Period-accurate additions written for other projects (comment blocks name projects "goldrush" and "moonrakers"):
  - L109-111 `clerk1840` 'Store clerk: striped band-collar shirt, braces, canvas apron (1840s)' m, ['#e3ded0','#7a5a3a','#b8262e']: stripesV in 'm', mandarin, 3 buttons, suspenders 'l', apron (waist only), priceTag 'c' at u .55 v .58 (his LEFT). Palette: a shirt, b apron, c tag, m stripes, l braces.
  - L112-114 `miner1849` 'Forty-niner: red flannel bib-front shirt, braces, belt, tin cup (1849)' m, ['#a5574a','#6a4a32',STEEL]: low 'b' .78 (trousers), shirtCollar, 4 bone buttons, suspenders, belt brass buckle, tinCup at u -.62 (his RIGHT hip), seams. Comment: "Bib overalls are 1890s: not used."
  - L115-117 `nightshirt1840` 'Nightshirt tucked into trousers, braces half on (1840s)' m: low, mandarin, vneck placket, 2 buttons, halfBraces 'c', seams.
  - L105-108 + L118 `stockVest1840` 'Waistcoat, high collar and black stock (1840s)' m, [CREAM, sd(GREEN,.75), GOLD]: vest 'b', black mandarin (stock band), shirtCollar 'a', black bow, 4 buttons 'm', two welt pockets with rgba see-through fill, watch chain 'c', low (trousers), seams. Usage quoted L108: `dress(S, 'stockVest1840', { a: shirt, b: waistcoat, c: chain, m: buttons })`.
  - L119-120 `seaman1848` 'Merchant seaman: short wool jacket, plain frock shirt, black kerchief, duck trousers (1840s)' m, ['#2a3348','#c9cfd6','#1c1a1e']: lapels + cravat 'c', 4 brass buttons double-row, pocket rgba, low white duck trousers, seams.
  - L127-131 `smockFrock` 'English smock-frock (farm labourer, 1700s-1800s)', group 'Europe history', m, ['#6e8c55', CREAM, '#b5562e']: five zig smocking rows v .18-.40 (zig is BACKOK so smocking also on the back), kerchief, pocket, seams; skirt SK('mini', a, hem sd .72, folds 4). Comment L129: "the vector cast has ink arms (no sleeves), so the cuff smocking cannot show in any view" — i.e. the character rig has plain ink-line arms with no sleeves.
  - L132-137 `exciseCoat1780` 'Georgian exciseman: skirted coat, waistcoat, cravat, pewter buttons (1770s-1790s)', group 'Europe history', m, ['#4b5866','#e8e0cc','#3a4350']: vest 'c', lapels 'a' + cravat 'b', double-row buttons 'm', watch chain 'm', two flapped pockets, seams; skirt K('knee', a, split). Comment explains rule "MIX AND MATCH: every item must take a colour option" (the older 'colonial' had fixed greens). Mentions "CAST_TRAITS" (a doc/file not in my files; see grep result below).
- Part-list tricks: chokha L30 filters out a dummy `medals 0`; dutch L65 sort+slice(1) drops stripesV (never drawn); baiana L86 filter drops index 3 (second necklace); inca L94 filters out emblem; rococo L103 filters out ruffle; nehru L38 and regencyGent L104 sort vest first. `gho` L42 has `top` with '#00000000' (invisible). `happi` L50 backNum '祭' (CJK glyph — needs a font with CJK; Arial Black fallback may show tofu).
- Capes: bisht, irishDance, maori (cape with no P), celt, aztec, hoplite, byzantine, cavalier, regencyGent.

### Catalogue (mechanical)
| line | key | label | group | g | palette | parts | extras |
|---|---|---|---|---|---|---|---|
| L5 | dashiki | Dashiki | Africa | u | [ORANGE, FOREST, YELLOW] | diamonds trimV vneck zig scatter borders zig |  |
| L6 | kente | Kente cloth wrap | Africa | u | [YELLOW, GREEN, RED] | stripesV stripesH checks bare sash necklace | skirt:ankle |
| L7 | boubou | Grand boubou | Africa | u | [tn(BLUE, .2), GOLD, WHITE] | vneck trimV waves emblem scatter pin | skirt:ankle |
| L8 | zuluBeads | Zulu beadwork dress | Africa | f | [BLACK, RED, WHITE] | bare usekh triBand triBand belt | skirt:knee |
| L9 | herero | Herero dress | Africa | f | [ROSE, YELLOW, GREEN] | plaid mandarin buttons yoke belt | skirt:ankle |
| L10 | kanga | Kanga wrap | Africa | f | [TEAL, YELLOW, RED] | bare borders scatter dots necklace | skirt:midshin |
| L11 | habesha | Habesha kemis | Africa | f | [WHITE, GREEN, GOLD] | pin trimV scatter vneck scarf | skirt:ankle |
| L12 | tuareg | Tuareg robe | Africa | m | [INDIGO, tn(INDIGO, .4), SILVER] | scarf wrap necklace bandolier pin | skirt:ankle |
| L13 | ndebele | Ndebele blanket | Africa | f | [RED, BLUE, YELLOW] | stripesH stripesH stripesH usekh pin | skirt:knee metal |
| L14 | amazigh | Amazigh dress | Africa | f | [WINE, SILVER, ORANGE] | vneck necklace badge badge triBand belt fringe | skirt:ankle |
| L15 | kaftanMorocco | Moroccan kaftan | Africa | f | ['#2f8f6a', GOLD, WHITE] | vneck trimV frogs belt scatter | skirt:ankle metal |
| L16 | djellaba | Djellaba | Africa | m | [SAND, BROWN, WHITE] | stripesV hood trimV frogs pocket | skirt:ankle |
| L17 | ankara | Ankara print dress | Africa | f | [BLUE, ORANGE, YELLOW] | scatter scatter crew necklace belt | skirt:knee |
| L18 | madiba | Madiba shirt | Africa | m | [sd(GOLD, .85), BROWN, BLACK] | scatter waves mandarin buttons pocket | metal |
| L20 | abaya | Abaya | Middle East and Central Asia | f | [BLACK, GOLD, PURPLE] | mandarin trimV scatter pin scarf | skirt:ankle |
| L21 | bisht | Bisht cloak | Middle East and Central Asia | m | [WHITE, sd(BROWN, .7), GOLD] | mandarin buttons vest trimV trimV chain | skirt:ankle behind:cape |
| L22 | tatreez | Palestinian thobe | Middle East and Central Asia | f | [BLACK, RED, GOLD] | vneck scatter trimV trimV diamonds belt scarf | skirt:ankle |
| L23 | kurdish | Kurdish outfit | Middle East and Central Asia | m | [KHAKI, sd(KHAKI, .75), RED] | pin vneck shirtCollar obi scatter seams |  |
| L24 | turkishFolk | Turkish folk dress | Middle East and Central Asia | f | [RED, GOLD, WHITE] | peterPan vest frogs scatter obi | skirt:midshin metal |
| L25 | chapan | Uzbek chapan | Middle East and Central Asia | m | [TEAL, HOT, YELLOW] | zig zig zig zig lapels obi | skirt:knee |
| L26 | kazakh | Kazakh shapan | Middle East and Central Asia | u | [WINE, GOLD, CREAM] | furCollar trimV scatter belt hem | skirt:knee metal |
| L27 | afghan | Perahan tunban and waistcoat | Middle East and Central Asia | m | [tn(GREY, .5), CHARCOAL, GOLD] | mandarin buttons vest pocket pin | skirt:knee |
| L28 | bedouin | Bedouin robe | Middle East and Central Asia | m | [CREAM, BROWN, RED] | stripesV vneck xStraps belt scarf | skirt:ankle |
| L29 | yemeni | Yemeni thobe and jambiya belt | Middle East and Central Asia | m | [WHITE, GREEN, GOLD] | mandarin buttons lapels belt rivets scarf | skirt:midshin metal |
| L30 | chokha | Georgian chokha | Middle East and Central Asia | m | [BLACK, SILVER, RED] | vneck mandarin medals rivets chestBand belt chain seams (.filter(p =...) | skirt:knee metal |
| L31 | taraz | Armenian taraz | Middle East and Central Asia | f | [MAROON, GOLD, CREAM] | vneck trimV trimV necklace rivets apron belt | skirt:ankle metal |
| L33 | kurta | Kurta | South Asia | m | [tn(YELLOW, .3), ORANGE, GOLD] | mandarin trimV buttons scatter pin | skirt:knee |
| L34 | sherwani | Sherwani | South Asia | m | [CREAM, GOLD, MAROON] | diamonds mandarin buttons sash necklace pocket | skirt:knee metal |
| L35 | lehenga | Lehenga choli | South Asia | f | [HOT, GOLD, TEAL] | midriff vneck borders sash necklace sequins | skirt:ankle metal |
| L36 | salwar | Salwar kameez | South Asia | f | [TEAL, PINK, GOLD] | vneck zig scatter scarf | skirt:knee |
| L37 | bhangra | Bhangra dancer | South Asia | m | [YELLOW, RED, GREEN] | mandarin vest scatter buttons zig | skirt:knee metal |
| L38 | nehru | Nehru jacket | South Asia | m | [WHITE, sd(TEAL, .7), ROSE] | mandarin vest buttons pocket seams (.sort((x, y...) | skirt:knee |
| L39 | dhoti | Dhoti and angavastram | South Asia | m | [WHITE, GOLD, MAROON] | bare sash necklace belt | skirt:midshin |
| L40 | kandyan | Kandyan sari | South Asia | f | [tn(GOLD, .5), RED, GOLD] | midriff vneck ruffle sash necklace belt | skirt:ankle metal |
| L41 | daura | Daura suruwal | South Asia | m | [tn(GREY, .55), BLACK, RED] | wrap scatter vest pocket pin | skirt:mini |
| L42 | gho | Bhutanese gho | South Asia | m | [RUST, YELLOW, WHITE] | plaid wrap top obi chestBand | skirt:knee |
| L44 | qipao | Qipao | East and Southeast Asia | f | [RED, GOLD, BLACK] | scatter mandarin frogs trimV zig | skirt:midshin metal |
| L45 | tangSuit | Tang suit | East and Southeast Asia | m | [sd(BLUE, .7), GOLD, RED] | scatter mandarin frogs hem | metal |
| L46 | hanfu | Hanfu ruqun | East and Southeast Asia | f | [tn(PINK, .4), tn(TEAL, .3), RED] | wrap top chestBand bow scatter | skirt:ankle |
| L47 | yukata | Summer yukata | East and Southeast Asia | u | [INDIGO, WHITE, RED] | scatter waves wrap obi | skirt:ankle |
| L48 | hakama | Kendo hakama | East and Southeast Asia | u | [WHITE, sd(INDIGO, .6), RED] | wrap quilt low obi badge | skirt:ankle |
| L49 | miko | Shrine maiden | East and Southeast Asia | f | [WHITE, RED, GOLD] | wrap low bow pin | skirt:ankle |
| L50 | happi | Festival happi coat | East and Southeast Asia | u | [BLUE, WHITE, RED] | vneck trimV trimV emblem waves obi backNum |  |
| L51 | barong | Barong Tagalog | East and Southeast Asia | m | [tn(CREAM, .5), tn(TAN, .3), GOLD] | pin trimV scatter shirtCollar buttons |  |
| L52 | kebaya | Kebaya and sarong | East and Southeast Asia | f | [tn(ROSE, .3), GOLD, BROWN] | vneck scatter trimV trimV badge badge low | skirt:ankle |
| L53 | batik | Batik shirt | East and Southeast Asia | m | [BROWN, tn(GOLD, .3), CREAM] | scatter waves scatter shirtCollar buttons |  |
| L54 | longyi | Myanmar longyi | East and Southeast Asia | u | [WHITE, sd(GREEN, .8), GOLD] | mandarin frogs pocket low plaid | skirt:ankle |
| L55 | sampot | Khmer sampot | East and Southeast Asia | u | [sd(PURPLE, .8), GOLD, RED] | bare usekh sash diamonds belt | skirt:midshin metal |
| L56 | laoSinh | Lao sinh | East and Southeast Asia | f | [tn(BLUE, .3), sd(MAROON, .9), GOLD] | mandarin buttons sash low belt | skirt:midshin metal |
| L57 | morHom | Thai mor hom farmer shirt | East and Southeast Asia | u | [sd(INDIGO, .75), WHITE, RED] | vneck trimV lacing pocket pocket obi |  |
| L58 | hmong | Hmong festival dress | East and Southeast Asia | f | [BLACK, HOT, LIME] | wrap triBand usekh apron scatter fringe | skirt:knee metal |
| L59 | chuba | Tibetan chuba | East and Southeast Asia | u | [sd(MAROON, .9), tn(BLUE, .2), GOLD] | wrap furCollar necklace obi stripesH | skirt:midshin |
| L61 | flamenco | Flamenco dancer | Europe | f | [RED, BLACK, WHITE] | dots offShoulder ruffle badge fringe | skirt:ankle |
| L62 | matador | Matador | Europe | m | [sd(PINK, .9), GOLD, BLACK] | sequins lapels epaulettes scatter cummerbund | metal |
| L63 | bunad | Norwegian bunad | Europe | f | [sd(GREEN, .7), RED, WHITE] | top shirtCollar corset scatter badge belt | skirt:ankle metal |
| L64 | sami | Sami gakti | Europe | u | [BLUE, RED, YELLOW] | mandarin trimV trimV yoke zig belt borders stripesH | skirt:mini |
| L65 | dutch | Dutch Volendam dress | Europe | f | [BLACK, WHITE, RED] | top scatter necklace apron stripesV (.sort((x, y...) | skirt:midshin |
| L66 | evzone | Greek evzone | Europe | m | [WHITE, sd(NAVY, .9), GOLD] | pin vest scatter buttons belt | skirt:mini metal |
| L67 | hungarian | Hungarian folk dress | Europe | f | [WHITE, RED, GREEN] | peterPan vest scatter scatter lacing | skirt:knee |
| L68 | krakow | Polish Krakow costume | Europe | m | [sd(BLUE, .8), RED, GOLD] | vneck shirtCollar tie trimV trimV rivets belt fringe | metal |
| L69 | vyshyvanka | Ukrainian vyshyvanka | Europe | u | [WHITE, RED, BLACK] | trimV scatter scatter mandarin triBand obi |  |
| L70 | sarafan | Russian sarafan | Europe | f | [RED, GOLD, WHITE] | top zig straps trimV buttons chestBand | skirt:ankle metal |
| L71 | cossack | Cossack | Europe | m | [sd(BLUE, .65), RED, SILVER] | mandarin rivets chestBand belt sideStripes seams | skirt:knee metal |
| L72 | irishDance | Irish dance dress | Europe | f | [GREEN, GOLD, WHITE] | peterPan emblem waves scatter hem | skirt:mini behind:cape metal |
| L73 | gondolier | Venetian gondolier | Europe | m | [WHITE, sd(BLUE, .8), RED] | stripesH crew kerchief obi |  |
| L74 | beefeater | Yeoman warder | Europe | m | [sd(NAVY, .7), RED, GOLD] | ruff trimV emblem logo borders belt | skirt:knee |
| L75 | swissGuard | Swiss guard | Europe | m | [sd(BLUE, .8), YELLOW, RED] | stripesV stripesV ruff belt pauldrons | skirt:mini metal |
| L77 | huipil | Maya huipil | Americas and Pacific | f | [WHITE, HOT, PURPLE] | yoke scatter triBand scatter zig | skirt:midshin |
| L78 | andean | Andean pollera | Americas and Pacific | f | [HOT, tn(BLUE, .1), YELLOW] | wrap vest scatter scarf zig | skirt:knee |
| L79 | gaucho | Gaucho | Americas and Pacific | m | [WHITE, sd(BROWN, .8), RED] | shirtCollar kerchief vest belt rivets low | metal |
| L80 | buckskin | Plains buckskin shirt | Americas and Pacific | u | [TAN, BROWN, CYAN] | yoke fringe triBand necklace fringe pin |  |
| L81 | hula | Hula dancer | Americas and Pacific | u | [LEAF, YELLOW, HOT] | bare lei feathers | skirt:knee |
| L82 | maori | Maori piupiu and korowai | Americas and Pacific | u | [BLACK, RED, WHITE] | bare triBand stripesH necklace belt triBand | skirt:knee behind:cape |
| L83 | puletasi | Samoan puletasi | Americas and Pacific | f | [TEAL, WHITE, YELLOW] | scatter scatter vneck lei hem | skirt:ankle |
| L84 | taovala | Tongan ta\'ovala | Americas and Pacific | m | [WHITE, sd(NAVY, .9), TAN] | shirtCollar tie low chestBand diamonds rope | skirt:midshin |
| L85 | guayabera | Guayabera shirt | Americas and Pacific | m | [WHITE, tn(SKY, .5), TAN] | pin trimV trimV shirtCollar buttons pocket pocket pocket pocket |  |
| L86 | baiana | Baiana dress | Americas and Pacific | f | [WHITE, YELLOW, BLUE] | offShoulder ruff necklace necklace zig sash (.filter((p,...) | skirt:ankle |
| L87 | quadrille | Jamaican quadrille dress | Americas and Pacific | f | [RED, WHITE, YELLOW] | plaid offShoulder ruff belt | skirt:midshin |
| L88 | mountie | Canadian mountie | Americas and Pacific | u | [RED, sd(NAVY, .8), GOLD] | mandarin buttons epaulettes bandolier belt low sideStripes seams | metal |
| L89 | cowgirl | Rodeo cowgirl | Americas and Pacific | f | [HOT, WHITE, CYAN] | yoke zig fringe shirtCollar buttons scatter belt | skirt:mini metal |
| L91 | stola | Roman matron | History | f | [tn(CORAL, .2), GOLD, PURPLE] | vneck badge badge pin rope sash | skirt:ankle |
| L92 | celt | Celtic warrior | History | u | [sd(GREEN, .8), BLUE, BRONZE] | plaid bare necklace waves xStraps belt | skirt:mini behind:cape metal |
| L93 | aztec | Aztec noble | History | m | [WHITE, TEAL, GOLD] | bare usekh emblem belt feathers | skirt:mini behind:cape metal |
| L94 | inca | Inca noble | History | m | [RED, YELLOW, BLACK] | checks top vneck chestBand emblem triBand (.filter(p =...) | skirt:mini metal |
| L95 | hoplite | Spartan hoplite | History | m | [RED, BRONZE, GOLD] | muscle pauldrons belt | skirt:mini behind:cape metal |
| L96 | byzantine | Byzantine empress | History | f | [PURPLE, GOLD, WHITE] | diamonds usekh trimV scatter scatter | skirt:ankle behind:cape metal |
| L97 | nun | Nun | History | f | [BLACK, WHITE, GOLD] | usekh necklace rope pin | skirt:ankle |
| L98 | merchant | Medieval merchant | History | m | [sd(TEAL, .8), BROWN, GOLD] | furCollar trimV buttons belt chain pocket | skirt:knee |
| L99 | landsknecht | Landsknecht | History | m | [YELLOW, RED, BLUE] | splitV stripeDiag scatter vneck belt pauldrons | skirt:mini |
| L100 | tudorKing | Tudor king | History | m | [sd(RED, .85), GOLD, WHITE] | diamonds furCollar trimV scatter necklace belt pauldrons | skirt:mini metal |
| L101 | elizabethan | Elizabethan lady | History | f | [sd(GREEN, .75), GOLD, WHITE] | diamonds ruff corset trimV scatter necklace | skirt:ankle metal |
| L102 | cavalier | Cavalier | History | m | [sd(BLUE, .7), WHITE, GOLD] | usekh zig sash buttons belt | skirt:mini behind:cape metal |
| L103 | rococo | Rococo court gown | History | f | [tn(SKY, .4), PINK, WHITE] | offShoulder trimV bow bow bow ruffle scatter (.filter(p =...) | skirt:ankle |
| L104 | regencyGent | Regency gentleman | History | m | [sd(GREEN, .65), CREAM, GOLD] | lapels vest buttons low chain seams (.sort((x, y...) | behind:cape |
| L111 | clerk1840 | Store clerk: striped band-collar shirt, braces, canvas apron (1840s) | History | m | ['#e3ded0', '#7a5a3a', '#b8262e'] | stripesV mandarin buttons suspenders apron priceTag |  |
| L114 | miner1849 | Forty-niner: red flannel bib-front shirt, braces, belt, tin cup (1849) | History | m | ['#a5574a', '#6a4a32', STEEL] | low shirtCollar buttons suspenders belt tinCup seams |  |
| L117 | nightshirt1840 | Nightshirt tucked into trousers, braces half on (1840s) | History | m | ['#ece6d6', '#5a4a3e', '#4a3a2e'] | low mandarin vneck buttons halfBraces seams |  |
| L118 | stockVest1840 | Waistcoat, high collar and black stock (1840s) | History | m | [CREAM, sd(GREEN, .75), GOLD] | vest mandarin shirtCollar bow buttons pocket pocket chain low seams |  |
| L120 | seaman1848 | Merchant seaman: short wool jacket, plain frock shirt, black kerchief, duck trousers (1840s) | History | m | ['#2a3348', '#c9cfd6', '#1c1a1e'] | lapels buttons pocket low seams |  |
| L121 | regencyLady | Regency lady | History | f | [tn(MINT, .5), WHITE, ROSE] | offShoulder chestBand bow zig dots | skirt:ankle |
| L122 | prairie | Pioneer woman | History | f | [tn(BLUE, .35), WHITE, BROWN] | dots mandarin buttons yoke apron | skirt:ankle |
| L123 | suffragette | Suffragette | History | f | [WHITE, PURPLE, GREEN] | mandarin ruffle sash badge belt pin | skirt:ankle |
| L124 | ww2Soldier | World War Two soldier | History | m | [sd(OLIVE, .9), sd(KHAKI, .8), BROWN] | shirtCollar buttons pocket pocket straps toolBelt |  |
| L125 | zootSuit | Zoot suit | History | m | [PURPLE, YELLOW, WHITE] | pin lapels pauldrons chain buttons pocket | skirt:mini |
| L126 | mod | Sixties mod | History | f | [WHITE, BLACK, RED] | splitV emblem emblem emblem peterPan hem | skirt:mini |
| L131 | smockFrock | English smock-frock (farm labourer, 1700s-1800s) | Europe history | m | ['#6e8c55', CREAM, '#b5562e'] | zig zig zig zig zig kerchief pocket seams | skirt:mini |
| L137 | exciseCoat1780 | Georgian exciseman: skirted coat, waistcoat, cravat, pewter buttons (1770s-1790s) | Europe history | m | ['#4b5866', '#e8e0cc', '#3a4350'] | vest lapels buttons chain pocket pocket seams | skirt:knee |

(CAST_TRAITS, named in outfits_400 L136, is mentioned in agents/animator.md, agents/character-artist.md, agents/writer.md and tools/frame_checks/tests/*/cast/CASTING.md + FACES_POSES.md — other readers' files; it is a cast-traits section/convention, not a file in my set.)

---

## outfits_500.mjs — V/outfits_500.mjs, 108 lines, 28,972 bytes. READ IN FULL. 100 outfits (401-500).
Purpose: "OUTFITS 401-500: COSTUMES, SPORT, STAGE, FANTASY, SCI-FI" (L1). Imports as outfits_300.
- Groups: 'Sport' L4 (25, L5-29), 'Fantasy' L30 (25, L31-55), 'Sci-fi' L56 (12, L57-68), 'Party and Halloween' L69 (20, L70-89), 'Stage and show' L90 (18, L91-108).
- Wings (S.behind): fairy (fairy wings, L43), angel (white feather, L44), demon (bat '#3a1420', L45), dragonKnight (bat, L49), valkyrie (feather, L55), bee (fairy, L85), ladybug (fairy, L86), showgirl (feather pink, L99), samba (feather green, L100). Capes: boxer, luchador, elfRanger, elfQueen, darkKnight, paladin, rogue, vampire, iceQueen, devil, ringmaster, magician, vegas.
- `ballerina` L93 uses a numeric skirt length `K(50, ...)` (50 px, shorter than 'mini' 70) with flare 2.6 (tutu).
- Many part lists are post-processed; the mechanical catalogue shows the list BEFORE processing. Effective changes: baseball L6 `.map` swaps logo 'CUBS'→'ACES' (avoids a real team name); golfer L10 slice(0,5) drops plaid; swimmer L22 drops stripeDiag; muayThai L29 drops sideStripes; orc L34 drops bare; bard L40 slice drops feathers; rogue L41 drops bandolier; werewolf L47 drops 'buttons 0'; genie L54 `.map` replaces vest args with (c,.34,.46); valkyrie L55 drops scales+feathers; cyberpunk L60 drops logo 'NEO'; steampunk L63 drops xStraps; mechPilot L64 slice drops logo '07'; spaceMiner L67 drops hiVis; madScientist L68 drops straps; mummy L73 drops splat; snowman L79 → scarf, buttons, dots, belt; bunny L81 drops zip; bearSuit L82 drops pocket; dinoSuit L84 drops zig; bee L85 keeps only stripesH + furCollar; shark L88 drops waves; ballerina L93 drops bow; mime L94 drops crew; vegas L97 filter + concat furCollar + slice(0,4) → vneck, sequins, scatter, belt (the concatenated furCollar is cut off again — dead code); operaSinger L98 drops furCollar; breakdancer L102 drops zip; countrySinger L103 drops sequins; drumMajor L104 drops xStraps; strongman L106 drops bare; fortuneTeller L107 drops obi. (Leftover edit history; harmless but messy.)
- Lettering: 24, ACES/7, 55, 99, VELO/1, race bib 1024, KO, JPN, FRA, TURBO, race bib 12, WAVE, 3, GO, MUAY, BREAK, BASS.
- Halloween/animal costume outfits (skeleton, pumpkin, ghost, mummy, zombie, devil, scarecrow, santa, xmasElf, snowman, xmasJumper, bunny, bearSuit, penguin, dinoSuit, bee, ladybug, unicorn, shark, cactus) paint costume details on the body only; ears/heads are NOT part of outfits (head wear lives in head_wear.mjs / head_gear.mjs — other reader).

### Catalogue (mechanical)
| line | key | label | group | g | palette | parts | extras |
|---|---|---|---|---|---|---|---|
| L5 | basketball | Basketball player | Sport | u | [YELLOW, PURPLE, WHITE] | tank sideStripes logo chestBand backNum |  |
| L6 | baseball | Baseball player | Sport | u | [WHITE, NAVY, RED] | pin buttons crew logo belt backNum (.map(p => p...) |  |
| L7 | gridiron | American football player | Sport | m | [sd(GREEN, .85), WHITE, YELLOW] | pauldrons crew logo stripesH low belt backNum |  |
| L8 | iceHockey | Ice hockey player | Sport | u | [RED, WHITE, BLACK] | chestBand vneck lacing emblem pauldrons backNum |  |
| L9 | tennis | Tennis player | Sport | f | [WHITE, LIME, NAVY] | polo sideStripes badge belt | skirt:mini |
| L10 | golfer | Golfer | Sport | u | [tn(PINK, .3), WHITE, GREEN] | argyle vneck shirtCollar low belt plaid (.slice(0, 5...) |  |
| L11 | cyclist | Road cyclist | Sport | u | [YELLOW, BLACK, RED] | stripeDiag chestBand logo zip mandarin low backNum |  |
| L12 | runner | Marathon runner | Sport | u | [CORAL, NAVY, WHITE] | tank raceBib sideStripes low chestBand |  |
| L13 | boxer | Boxing champion | Sport | m | [RED, GOLD, WHITE] | bare belt sideStripes logo | behind:cape metal |
| L14 | luchador | Lucha wrestler | Sport | m | [CYAN, YELLOW, RED] | bare xStraps belt scatter low | behind:cape metal |
| L15 | judoka | Judoka | Sport | u | [tn(BLUE, .15), WHITE, BLACK] | quilt wrap obi badge backNum | skirt:mini |
| L16 | fencer | Fencer | Sport | u | [WHITE, SILVER, RED] | quilt yoke turtle trimV emblem logo xStraps belt backNum | metal |
| L17 | jockey | Jockey | Sport | u | [HOT, YELLOW, WHITE] | quarter scatter mandarin buttons low | metal |
| L18 | racingDriver | Racing driver | Sport | u | [RED, WHITE, YELLOW] | mandarin zip chestBand logo sideStripes badge badge belt |  |
| L19 | skier | Downhill skier | Sport | u | [CYAN, HOT, WHITE] | chevron raceBib mandarin hex hem |  |
| L20 | snowboarder | Snowboarder | Sport | u | [LIME, PURPLE, BLACK] | splat hood zip pocket low |  |
| L21 | surfer | Surfer wetsuit | Sport | u | [BLACK, CYAN, YELLOW] | raglan mandarin chevron waves logo seams | metal |
| L22 | swimmer | Competitive swimmer | Sport | u | [NAVY, CYAN, WHITE] | bare necklace chestBand waves logo stripeDiag (.filter(p =...) |  |
| L23 | gymnast | Gymnast leotard | Sport | f | [PURPLE, HOT, SILVER] | sequins stripeDiag vneck scatter ombre | metal |
| L24 | figureSkater | Figure skater | Sport | f | [tn(CYAN, .3), WHITE, SILVER] | sequins offShoulder ombre necklace scatter | skirt:mini metal |
| L25 | cheerleader | Cheerleader | Sport | f | [RED, WHITE, GOLD] | tank chevron logo chestBand | skirt:mini |
| L26 | referee | Referee | Sport | u | [WHITE, BLACK, YELLOW] | stripesV polo pocket badge necklace low |  |
| L27 | aerobics | Eighties aerobics | Sport | f | [HOT, CYAN, YELLOW] | tank stripeDiag belt chevron low zig |  |
| L28 | cricketer | Cricketer | Sport | m | [CREAM, NAVY, sd(GREEN, .8)] | knit vneck chevron chevron shirtCollar hem stripesH |  |
| L29 | muayThai | Muay Thai fighter | Sport | m | [RED, GOLD, BLUE] | bare necklace belt logo sideStripes zig (.filter(p =...) | metal |
| L31 | elfRanger | Elf ranger | Fantasy | u | [sd(GREEN, .85), BROWN, GOLD] | scatter vneck lacing bandolier belt feathers | behind:cape |
| L32 | elfQueen | Elf queen | Fantasy | f | [tn(MINT, .4), SILVER, WHITE] | sequins offShoulder necklace waves belt | skirt:ankle behind:cape metal |
| L33 | dwarf | Dwarf warrior | Fantasy | m | [sd(RUST, .9), STEEL, GOLD] | scales furCollar pauldrons belt rivets | skirt:mini metal |
| L34 | orc | Orc raider | Fantasy | m | [sd(BROWN, .8), sd(STEEL, .7), RED] | fur bare xStraps emblem belt zig pauldrons (.filter(p =...) | skirt:mini |
| L35 | darkKnight | Dark knight | Fantasy | m | [CHARCOAL, sd(STEEL, .55), RED] | breastplate pauldrons emblem rivets belt | skirt:knee behind:cape metal |
| L36 | paladin | Paladin | Fantasy | u | [WHITE, GOLD, tn(BLUE, .2)] | breastplate pauldrons emblem belt | skirt:knee behind:cape metal |
| L37 | sorceress | Sorceress | Fantasy | f | [sd(PURPLE, .8), GOLD, CYAN] | scatter scatter vneck necklace corset | skirt:ankle metal |
| L38 | necromancer | Necromancer | Fantasy | u | [sd(CHARCOAL, .8), LIME, WHITE] | hood ribs rope zig | skirt:ankle |
| L39 | druid | Druid | Fantasy | u | [sd(SAGE, .8), BROWN, LEAF] | hood scatter rope necklace fur | skirt:ankle |
| L40 | bard | Bard | Fantasy | u | [TEAL, MUSTARD, RED] | splitV ruff buttons sash zig feathers (.slice(0, 5...) | skirt:mini |
| L41 | rogue | Rogue thief | Fantasy | u | [sd(CHARCOAL, .9), sd(MAROON, .8), SILVER] | hood bandolier xStraps toolBelt scarf (.filter(p =...) | behind:cape |
| L42 | barbarian | Barbarian | Fantasy | u | [sd(BROWN, .9), TAN, STEEL] | bare xStraps fur necklace belt | skirt:mini |
| L43 | fairy | Fairy | Fantasy | f | [tn(HOT, .3), LIME, YELLOW] | offShoulder feathers scatter sequins | skirt:mini behind:wings(.5) metal |
| L44 | angel | Angel | Fantasy | u | [WHITE, GOLD, tn(SKY, .5)] | vneck pin rope necklace | skirt:ankle behind:wings('feather') |
| L45 | demon | Demon | Fantasy | u | [sd(RED, .8), BLACK, YELLOW] | muscle xStraps emblem belt zig | behind:wings('bat') |
| L46 | vampire | Vampire | Fantasy | u | [BLACK, RED, WHITE] | lapels vest buttons necklace seams (.sort((x, y...) | behind:cape |
| L47 | werewolf | Werewolf | Fantasy | u | [sd(BROWN, .75), sd(RED, .8), BLUE] | fur vest zig buttons low zig necklace (.filter(p =...) |  |
| L48 | mermaid | Mermaid | Fantasy | f | [TEAL, tn(PURPLE, .3), GOLD] | bare scatter scales necklace belt | skirt:ankle metal |
| L49 | dragonKnight | Dragon knight | Fantasy | u | [sd(GREEN, .7), GOLD, RED] | scales belly pauldrons emblem belt | behind:wings('bat') metal |
| L50 | iceQueen | Ice queen | Fantasy | f | [tn(CYAN, .5), WHITE, SILVER] | sequins offShoulder furCollar scatter ombre | skirt:ankle behind:cape metal |
| L51 | witch | Witch | Fantasy | f | [sd(PURPLE, .6), LIME, ORANGE] | vneck lacing belt scatter zig | skirt:ankle |
| L52 | alchemist | Alchemist | Fantasy | u | [sd(MUSTARD, .8), BROWN, LIME] | vneck apron bandolier splat toolBelt | skirt:knee |
| L53 | fireMage | Fire mage | Fantasy | u | [RED, YELLOW, BLACK] | ombre zig zig hood necklace obi | skirt:ankle |
| L54 | genie | Genie | Fantasy | u | [tn(BLUE, .2), GOLD, PURPLE] | bare vest necklace obi scatter (.map(p => p...) | skirt:knee metal |
| L55 | valkyrie | Valkyrie | Fantasy | f | [tn(STEEL, .2), GOLD, tn(BLUE, .1)] | scales breastplate pauldrons feathers belt (.filter(p =...) | skirt:knee behind:wings('feather') metal |
| L57 | starOfficer | Starship officer | Sci-fi | u | [sd(BLUE, .85), BLACK, GOLD] | top chevron mandarin badge chestBand hex | metal |
| L58 | robot | Robot | Sci-fi | u | [tn(STEEL, .1), CYAN, RED] | plates panel rivets chestBand pauldrons | metal |
| L59 | android | Android | Sci-fi | u | [WHITE, CYAN, CHARCOAL] | circuit mandarin emblem emblem chestBand sideStripes seams | metal |
| L60 | cyberpunk | Cyberpunk runner | Sci-fi | u | [BLACK, HOT, CYAN] | circuit lapels zip logo xStraps chestBand (.filter(p =...) | metal |
| L61 | alien | Alien ambassador | Sci-fi | u | [sd(PURPLE, .8), LIME, SILVER] | waves usekh emblem emblem obi | skirt:ankle metal |
| L62 | spaceMarine | Power armour trooper | Sci-fi | u | [sd(BLUE, .7), GOLD, RED] | breastplate pauldrons panel emblem belt rivets | metal |
| L63 | steampunk | Steampunk inventor | Sci-fi | u | [sd(BROWN, .85), BRONZE, CREAM] | pin lapels corset buttons chain badge xStraps (.filter(p =...) | metal |
| L64 | mechPilot | Mech pilot | Sci-fi | u | [WHITE, ORANGE, CHARCOAL] | hex raglan mandarin zip straps panel logo (.slice(0, 6...) | metal |
| L65 | wastelander | Wasteland survivor | Sci-fi | u | [sd(KHAKI, .8), BROWN, RUST] | splat scarf pauldrons bandolier toolBelt zig |  |
| L66 | neonRunner | Light suit | Sci-fi | u | [BLACK, CYAN, WHITE] | hex mandarin emblem emblem emblem sideStripes chevron chestBand | metal |
| L67 | spaceMiner | Asteroid miner | Sci-fi | u | [ORANGE, CHARCOAL, YELLOW] | puffer mandarin straps panel hiVis toolBelt (.filter(p =...) | metal |
| L68 | madScientist | Mad scientist | Sci-fi | u | [WHITE, LIME, PURPLE] | mandarin buttons pocket splat straps chestBand (.filter(p =...) | skirt:knee |
| L70 | skeleton | Skeleton costume | Party and Halloween | u | [BLACK, WHITE, LIME] | ribs seams |  |
| L71 | pumpkin | Pumpkin costume | Party and Halloween | u | [ORANGE, BLACK, LEAF] | pin feathers scatter zig emblem |  |
| L72 | ghost | Bedsheet ghost | Party and Halloween | u | [WHITE, BLACK, tn(SKY, .6)] | scatter emblem pin ombre | skirt:ankle |
| L73 | mummy | Mummy | Party and Halloween | u | [CREAM, sd(CREAM, .7), LIME] | stripeDiag waves stripesH splat fringe necklace scatter (.filter(p =...) |  |
| L74 | zombie | Zombie | Party and Halloween | u | [sd(SAGE, .75), sd(MAROON, .8), GREY] | plaid vneck shirtCollar splat zig tie |  |
| L75 | devil | Devil costume | Party and Halloween | u | [RED, BLACK, YELLOW] | lapels emblem zig | behind:cape |
| L76 | scarecrow | Scarecrow | Party and Halloween | u | [sd(MUSTARD, .9), BROWN, RED] | plaid fringe pocket pocket rope fringe |  |
| L77 | santa | Santa Claus | Party and Halloween | m | [RED, WHITE, BLACK] | fur trimV belt buttons fur |  |
| L78 | xmasElf | Christmas elf | Party and Halloween | u | [LEAF, RED, YELLOW] | zig scatter buttons belt zig | skirt:mini |
| L79 | snowman | Snowman costume | Party and Halloween | u | [WHITE, ORANGE, BLACK] | scarf buttons belly buttons (.slice(0, 2...) |  |
| L80 | xmasJumper | Christmas jumper | Party and Halloween | u | [sd(GREEN, .8), RED, WHITE] | triBand scatter emblem emblem triBand crew hem |  |
| L81 | bunny | Bunny costume | Party and Halloween | u | [tn(PINK, .5), WHITE, HOT] | fur belly bow zip (.slice(0, 3...) |  |
| L82 | bearSuit | Bear onesie | Party and Halloween | u | [sd(TAN, .85), CREAM, BROWN] | fur belly hood pocket (.slice(0, 3...) |  |
| L83 | penguin | Penguin costume | Party and Halloween | u | [BLACK, WHITE, ORANGE] | belly tie seams zig |  |
| L84 | dinoSuit | Dinosaur onesie | Party and Halloween | u | [LEAF, YELLOW, sd(GREEN, .7)] | scatter belly stripesH hood zig (.slice(0, 4...) |  |
| L85 | bee | Bee costume | Party and Halloween | u | [YELLOW, BLACK, WHITE] | stripesH furCollar emblem (.slice(0, 2...) | behind:wings('fairy') |
| L86 | ladybug | Ladybird costume | Party and Halloween | u | [RED, BLACK, WHITE] | top scatter trimV bow | behind:wings('fairy') |
| L87 | unicorn | Unicorn onesie | Party and Halloween | u | [WHITE, HOT, CYAN] | stripeDiag belly scatter hood |  |
| L88 | shark | Shark costume | Party and Halloween | u | [tn(NAVY, .35), WHITE, RED] | belly zig waves scatter (.filter(p =...) |  |
| L89 | cactus | Cactus costume | Party and Halloween | u | [sd(LEAF, .8), sd(GREEN, .7), HOT] | pin scatter badge |  |
| L91 | ringmaster | Circus ringmaster | Stage and show | u | [RED, GOLD, BLACK] | lapels frogs epaulettes seams | behind:cape metal |
| L92 | magician | Stage magician | Stage and show | u | [BLACK, WHITE, RED] | lapels vest buttons pocket scatter (.sort((x, y...) | behind:cape metal |
| L93 | ballerina | Ballerina | Stage and show | f | [tn(PINK, .45), WHITE, SILVER] | tank sequins corset bow (.filter(p =...) | skirt:50 metal |
| L94 | mime | Mime | Stage and show | u | [WHITE, BLACK, RED] | stripesH crew suspenders kerchief low (.filter(p =...) |  |
| L95 | rockStar | Rock star | Stage and show | u | [BLACK, SILVER, RED] | bare vest necklace rivets belt low scatter | metal |
| L96 | popDiva | Pop diva | Stage and show | f | [GOLD, WHITE, HOT] | sequins offShoulder corset necklace fringe | skirt:mini metal |
| L97 | vegas | Vegas showman | Stage and show | m | [WHITE, GOLD, RED] | vneck sequins scatter belt lapels scarf (.filter(p =...) | behind:cape metal |
| L98 | operaSinger | Opera singer | Stage and show | f | [sd(MAROON, .9), GOLD, WHITE] | offShoulder furCollar necklace corset scatter (.filter(p =...) | skirt:ankle metal |
| L99 | showgirl | Showgirl | Stage and show | f | [HOT, GOLD, WHITE] | sequins offShoulder feathers necklace corset | behind:wings('feather') metal |
| L100 | samba | Carnival samba dancer | Stage and show | f | [LEAF, YELLOW, BLUE] | bare chestBand sequins necklace feathers belt | behind:wings('feather') metal |
| L101 | bellyDancer | Raqs sharqi dancer | Stage and show | f | [TEAL, GOLD, PURPLE] | midriff sequins vneck fringe belt fringe | skirt:ankle metal |
| L102 | breakdancer | B-boy | Stage and show | u | [BLUE, YELLOW, RED] | top chestBand zip mandarin sideStripes logo hem (.filter(p =...) |  |
| L103 | countrySinger | Country singer | Stage and show | u | [sd(TEAL, .8), WHITE, RED] | yoke zig scatter shirtCollar buttons sequins belt (.filter(p =...) | metal |
| L104 | drumMajor | Marching band major | Stage and show | u | [sd(BLUE, .8), WHITE, GOLD] | mandarin frogs epaulettes xStraps belt sideStripes (.filter(p =...) | metal |
| L105 | acrobat | Trapeze acrobat | Stage and show | u | [tn(PURPLE, .15), GOLD, WHITE] | stripeDiag sequins vneck scatter belt | metal |
| L106 | strongman | Circus strongman | Stage and show | m | [RED, WHITE, BLACK] | stripesH tank bare belt (.filter(p =...) |  |
| L107 | fortuneTeller | Fortune teller | Stage and show | f | [sd(PURPLE, .85), GOLD, TEAL] | scatter scatter vneck necklace scarf fringe obi (.filter(p =...) | skirt:ankle metal |
| L108 | deejay | DJ | Stage and show | u | [BLACK, CYAN, HOT] | ombre crew waves zig necklace logo |  |

---

## memes.mjs — V/memes.mjs, 277 lines, 30,658 bytes. READ IN FULL. 28 meme faces.
Purpose (L1-3): "MEME-LEVEL EXPRESSIONS (CB 20:47: 'more unique, more bigger, almost every expression is like a meme'). Each face is its own drawing: features can break the head outline, the head can tilt / squash / change colour. Head space: centre (cx, hy), R = 100 (the whole head group is scaled 1.5 by the character code)."
- L4 imports `{ INK, brush, headPts, smooth, inkRing }` from './char2d.mjs'.
- L6 exported colours PINK #c94a5f (mouth/tongue), BLUE #8fd3f4 (tears), RED #e0453a, GOLD #ffd23f, GREEN #3fae5a.
- L7-16 exported drawing helpers: `f1`, `ell(x,y,rx,ry,fill,stroke,sw)`, `P(d,fill=INK,stroke=INK,sw=3)` filled path, `L(d,w=5,c=INK)` line, `drop(x,y,sz,col)` tear/sweat drop with highlight, `star4`, `star5`, `heart`, `brow(x0,y0,qx,qy,x1,y1,w=9)` = char2d `brush` with {bias .4, tip .3}, `teethRow(x0,x1,y0,y1,n)`.
- L19-25 `memeDefs()` returns SVG gradient defs with FIXED ids: `sk` (default white-lilac radial skin), `skRed`, `skBlue`, `skGreen`, `skShadow` (dark top half, for "evil"), `skPale`. (Fixed ids: must be emitted once per SVG; duplicates would collide but are identical.)
- L29-261 `MEMES` object: each `(cx, hy) => { skin?, rot?, sx?, sy?, under?: [], over: [] }`; under = drawn before the head shape (e.g. dropped jaw), over = the face.
- L264-270 exported effects: `veins(x,y,k)` (red anger cross), `steamBurst(cx,hy,k)` (8 puffs), `blush(cx,hy,k)`, `bird(x,y)` (yellow dizzy bird).
- L273-277 `export function memeHead(name, cx, hy, shape = 'rick')`: calls MEMES[name], builds head outline `headPts(cx,hy,100,shape)` from char2d, wraps in `<g transform="translate rotate(rot) scale(sx,sy) translate">`, draws under[], the head path filled `url(#skin||'sk')`, `inkRing(HP, 13*1.12/1.5, {seed:5})` outline, then over[]. Head shape default 'rick' (shape names come from char2d).

### Catalogue of the 28 MEMES (line, key, comment description, skin, rot/sx/sy)
| # | line | key | description (author's comment) | skin | transform |
|---|---|---|---|---|---|
| 1 | L31 | troll | TROLL SMUG: grin wider than the face, wrinkles, heavy lids | sk | rot -8 |
| 2 | L40 | bruh | BRUH / DEADPAN: tiny far-apart dots, long flat mouth, eye bags | sk | sx 1.04 sy .97 |
| 3 | L47 | jawdrop | JAW DROP: chin falls below the head (under[] jaw to hy+176), eyes pop, 5 shock lines | sk | sy 1.04 |
| 4 | L56 | wail | WAIL: waterfall tears, giant wobbling mouth | sk | sy .97 |
| 5 | L64 | hysterical | HYSTERICAL LAUGH: head thrown back, mouth half the face, tears flying, 4 "HA" texts | sk | rot -14 |
| 6 | L72 | rage | RAGE: red skin, top+bottom teeth shout, steam, veins | skRed | sx 1.06 sy .96 |
| 7 | L80 | evil | EVIL PLAN: shadow over the eyes, glowing slits (#fff6b0), shark grin | skShadow | rot 6 |
| 8 | L88 | disgust | DISGUST: green tint, one eye crushed one wide, tongue out sideways, stink lines | skGreen | sx .96 sy 1.02 |
| 9 | L97 | terrified | TERRIFIED: blue face, shrunk pupils, chattering teeth, gloom lines, sweat rain | skBlue | sx .94 sy 1.04 |
| 10 | L107 | heartEyes | HEART EYES: huge hearts, drooling grin, hearts floating | sk | rot -6 |
| 11 | L115 | money | MONEY: dollar eyes ($ text), giant grin, coins | sk | — |
| 12 | L123 | tired | DEAD TIRED: droopy lids, deep bags, snot bubble, drool, Zzz | skPale | rot 12 sy .96 |
| 13 | L132 | sus | SUS: one eye slit, other huge, brow in orbit, side mouth | sk | rot 10 |
| 14 | L140 | starstruck | STAR STRUCK: star eyes, open smile, sparkle storm | sk | sy 1.03 |
| 15 | L148 | awkward | AWKWARD: huge forced grin, eyes sliding sideways, sweat everywhere | sk | rot -4 |
| 16 | L156 | ko | KNOCKED OUT: spiral + X eyes, tongue flop, bump, birdies (orbit ellipse, stars, bird) | sk | rot 18 |
| 17 | L165 | puppy | PUPPY EYES: giant glossy eyes, quivering mouth, blush | sk | sx .95 sy 1.05 |
| 18 | L172 | proud | PROUD CHAD: chin up, eyes closed, mega smirk, sparkle | sk | rot -12 sx 1.03 |
| 19 | L180 | confused | CONFUSED: mismatched eyes, zigzag mouth, question storm (3 "?") | sk | rot 14 |
| 20 | L189 | scream | SCREAM: stretched head, tall black mouth, hollow eyes | skPale | sx .86 sy 1.16 |
| 21 | L197 | deadInside | DEAD INSIDE: empty white eyes, flat line, gloom | skPale | — |
| 22 | L205 | flirty | FLIRTY: wink, big lips, hearts | sk | rot -10 |
| 23 | L214 | sick | SICK: green, puffed cheeks, hand-over-mouth bulge | skGreen | sx 1.04 |
| 24 | L223 | cool | DEAL WITH IT: pixel shades, smug smirk | sk | rot -6 |
| 25 | L231 | strain | STRAIN: everything squeezed to the centre, veins, sweat | skRed | sx 1.08 sy .92 |
| 26 | L239 | delight | DELIGHT GASP: sparkling eyes, tiny O, cheeks glow | sk | sy 1.04 |
| 27 | L246 | sideeye | GUILTY SIDE-EYE: pupils jammed into the corners, tight mouth, one bead of sweat | sk | — |
| 28 | L253 | soul | SOUL LEAVING: X eyes, gaping mouth, little ghost floating out | skPale | rot 8 |

Unsafe/broken (memes.mjs): none found; pure SVG. Note `sick` declares `under = []` (unused). Texts use font "Arial Black,Arial".

---

## memes3.mjs — V/memes3.mjs, 7 lines, 480 bytes. READ IN FULL.
- L1 "v2 face sets hub (CB 22:28): TEEN, VILLAIN, MONSTER. Use in a cast spec as face: ['teen', name] / ['villain', name] / ['monster', name]."
- L2-5 imports TEEN/TEEN_DEFS (faces_teen.mjs), VILLAIN/VILLAIN_DEFS (faces_villain.mjs), MONSTER/MONSTER_DEFS (faces_monster.mjs), memes2Defs (memes2.mjs). (The three face files belong to another reader.)
- L6 re-exports TEEN, VILLAIN, MONSTER. L7 `memes3Defs = () => memes2Defs() + TEEN_DEFS + VILLAIN_DEFS + MONSTER_DEFS` (all gradient defs in one string).

---

## memes2.mjs — V/memes2.mjs, 348 lines, 49,093 bytes. READ IN FULL. 16 female + 16 baby + 12 elder faces, 10 visemes, 6 blink states, 4 hair layers.
Purpose (L1-4): "EXTRA EXPRESSION SETS (CB 20:54): female, baby, elder + lip-sync mouths + blink states. Same contract as memes.mjs: each face returns { skin, rot, sx, sy, under: [], over: [], hair? }. Rick refs: his women = same face kit + a hair helmet (side part, bun/ponytail); his elders = bald dome with white cloud tufts at the sides. No babies in his clips, so the baby set is our own design in the same ink style." ("Rick" = the creator whose style the skill imitates.)
- L5 imports `{ INK, brush, headPts, smooth, inkRing, faceKit }` from char2d; L6 imports helpers/colours/effects/memeDefs from memes.mjs.
- L8 exports LIP #d9576b, LIPD #a8344a, CHEEK #f6a8b8, MASC #2b2433 (mascara).
- L9-48 local helpers: `T(x,y,s,size,rot,fill)` text (Arial Black); `flick` lash stroke; `lashes(x,y,s,k)`; `lashOval`; `lidEye(ex,ey,s,{pr,ph,lw,w,look,tilt,lash,open})` L16-22 (standard lid eye: dark half-disc pupil under a brushed lid line); `shut(ex,ey,s,{up,w,h,lw,lash})` L24-28 (closed ^ or u arc); `squeeze`; `wEye` white eye + pupil; `glossy` big dark eye with highlights; `shockLines`; `zzz`; `snot`; `hand` (open hand), `fist`, `shake` (motion lines); `kissMark`; `pucker` lips; `bushy` eyebrow (elder); `glasses(cx,ey,dx,r,rot,k)`; `wrinkles`; `crow` (crow's feet); `jowls`; `bEye` baby eye; `cheeks`; `stink`.
- L52-62 `bob(cx,hy,shape,col='#7a4a2e',lite,dark,tie='#e8668a')` woman hair: side-part bob to the cheeks built from `headPts` points 11..23,0,1 scaled 1.06, plus a top bun (back layer) and a hair tie; returns {back, front}.
- L64 `cloud(cs,col,sw)` bumpy outline; L65-71 `granny(cx,hy)` grey curl perm + pearl clip; L72 `curl` (baby single curl); L73-76 `gramps` (bald with two white cloud side tufts).
- L78-80 `memes2Defs()` = memeDefs() + `skPink`, `skSepia` gradients.
- L83-160 `FEMALE` (16): sassy L84 ('mhm.'), eyeRoll L90 ('ugh'), judging L94 ('...'), blowKiss L99 (kiss marks, hearts), omg L103 ('OMG', lipstick O mouth), giggle L107 (hand over mouth, 'tee hee'), mascaraCry L111 (skPale, mascara streaks), deathGlare L116 (skShadow, aura lines, red pupils), swoon L121 (hearts orbit, rot 16), mamaRage L127 (skRed, steam, veins, '!!!'), duckFace L132 (peace-sign hand), offended L137 ('!?'), fangirl L141 ('EEEE!'), smug L146 ('hmhm~'), eek L150 (skewed teeth grimace), happyCry L156 (tear fountains).
- L163 `BABY_HEAD = { egg: -.13, aspect: 1.06, tilt: -3, lumps: [[2,.014,1.0],[3,.018,2.2]] }` — a head-shape spec object passed to headPts (big round cranium; features low: eyes ~hy+8, mouth ~hy+52).
- L164-236 `BABY` (16): giggle L165 ('he he he!'), wail L170 (skPink, 'WAAAH'), tantrum L174 (skRed, ghost heads under[], fists, 'NO!'), sleepy L179 (pacifier, snot, zzz), curious L183 ('?'), poop L187 (skPink, 'nnngh', stink lines), amazed L192, drool L196 ('ahh'), pout L200 ('hmph!'), raspberry L205 ('PFFFT'), yawn L210 ('yaaawn'), sneaky L214 ('hehe' '♪'), shy L218, hiccup L222 ('HIC!'), foodMess L226 ('nom', orange mush splats), burp L232 ('BURP').
- L239-297 `ELDER` (12), each sets `hair` 'gramps' or 'granny': grumpy L240 (gramps, 'hmph'), gumLaugh L244 (gramps, 'HE HE HE!'), eh L249 (gramps, monocle magnified eye, 'EH?!'), nodOff L255 (skPale, glasses, zzz, gramps), proudTears L259 (granny), dentures L263 (flying dentures, gramps), suspicious L269 (monocle, 'hmmm', gramps), sweetSmile L274 (glasses, hearts, granny), angryFist L278 (skRed, 'YOU KIDS!', gramps), confused L282 (tilted glasses, 'huh?', gramps), nostalgic L287 (skSepia, thought bubble with heart, granny), cackle L292 ('KE' x4, wart, granny).
- L300-303 lip-sync helpers: `stdFace` = char2d `faceKit({ expr:'standard', mouth:'none' }, cx, hy-14)`; `stdBrows`; `darkMouth`; `big()` scales the mouth ×1.6 about (cx, hy+28).
- L304-315 `VISEMES` (mouth shapes on the standard face): rest, MBP, AI, E, O, U, FV, L, WQ, CDGK — that is 10 keys (rest + 9 phoneme groups). (Correction to the heading: 10 visemes.)
- L317-321 `blinkEyes(cx,hy,st,lash)`; L322-329 `BLINKS` (6): open, half, closed, womanOpen, womanHalf, womanClosed (woman ones set hair 'bob').
- L332-337 `SETS`: female {faces FEMALE, shape 'egg', hair 'bob'}; baby {BABY, shape BABY_HEAD, hair 'curl'}; elder {ELDER, shape 'potato', hair 'gramps'}; talk {VISEMES+BLINKS, shape 'rick', hair null}.
- L338 `HAIR` map {bob, granny, gramps, curl}.
- L339-345 `export function setHead(set, name, cx, hy)`: picks face; hair = face.hair if defined else set default; head shape = 'bun' if granny, 'egg' if bob in talk set, else set shape; draws under[], hair back, head path fill url(#skin||'sk'), inkRing outline, hair front, face over[] in one transformed group.
- L348 `export const hairFor = (key, cx, hy, shape) => HAIR[key](...)` — "hair layers for use on full characters (bodies.mjs)".
- Head shape names used here: 'rick', 'egg', 'potato', 'bun', plus the BABY_HEAD object (defined in memes2 L163; consumed by char2d's headPts, which accepts a string key or such an object, char2d L127-128).

Unsafe/broken (memes2): none; pure SVG strings. The '♪' glyph and Arial Black font assumptions as in memes.mjs.

---

## CAST SHEETS — how they plug in (context from castkit.mjs L1-32, L45-104; documented in full by another reader)
- Each `sheets/sheetNN.mjs` exports `TITLE` (string) and `CAST` (array of exactly 10 spec objects). All 15 sheets: 10 each = **150 characters** (README.md L4 says "the 150 characters (CAST arrays, find by name)").
- Render path: `node castsheet.mjs sheets/sheetNN.mjs [out.png]` (castsheet.mjs L1, L5 dynamic-imports the sheet; needs playwright per README L5). One character: `drawCharacter(buildChar(spec, x))` / `renderChar` (castkit L52, L105).
- Spec fields (castkit header L4-21; consumed in buildChar L52-104):
  - `name`, `label`; `form` = body form from bodies.mjs: standard, chad, bigboi, noodle, kid, dad, lady, elder, baby, + v2 toddler, teen, teengirl, brute, ghost (no legs). This is the "body size/shape". Sheets never use `size` (thin/standard/fat) — none of the 150 specs sets it.
  - `coat` = main clothing colour. `face` = MEMES key string, or [set, name] with set female/baby/elder/meme/teen/villain/monster (castkit `FACE` L45-49). `hair` = memes2 hair layer (bob/granny/gramps/curl). `head` = head shape override ('egg', or a shape object).
  - Painter functions: `hat(H)`, `headBack(H)`, `faceTop(H)` in head space (centre cx,hy, R 100, rig scales ×1.5); `details(B)` clipped to torso; `behind(B)` (capes, wings, quivers); `props(B)` (held items, in front of body, behind head); `over(B)` (in front of everything); `arms(B)` → {front:[{d, hand}]} with `B.arm(side, hx, hy, bow)`; `backOver` (none of the sheets use it).
  - Flags: `cane: false` deletes the elder form's default cane prop (castkit L82); `keepFormDetails: true` keeps the body form's own details under the spec details (L79).
  - Not used by any sheet but supported: `outfit`/`outfitPal`/`dress` (hooks outfit_lib → this is how the 509 outfits attach to a cast spec, castkit L86-92), `longCloth`, `size`, `faceShadow`, `sideFarArm`, `views`.
- Key usage counts over the 150 specs (mechanical, /tmp/r09b/cast2.py): hat 136, details 146, arms 134, props 130, over 76, headBack 48, behind 47, faceTop 46, hair 14, cane 9, keepFormDetails 5, head 4.
- Every `face` reference on all 15 sheets was checked against the face tables (MEMES 28, FEMALE 16, BABY 16, ELDER 12, TEEN 12, VILLAIN 12, MONSTER 12): **all 150 resolve**.
- castkit's own STYLE RULES (L22-23): ink #2a1a1f outlines, flat colours with one light-left gradient, white skin, all limbs ink sticks; "Every character needs ONE giant silhouette signature (hat / hair / prop) readable as a black shape at 1/8 size."
- Sheets import only from `../castkit.mjs` (which re-exports char2d/memes helpers + colour constants GOLD, GOLDL, SILVER, BRONZE, WOOD, WOODD, STEEL, RED, CREAM, BLACK and shape helpers fillPts, poly, rect, circ, hl, pole, fist, cloud, bands), except sheet13 which also imports `headPts, inkRing` from char2d and `BABY, BABY_HEAD` from memes2.
- Method note: per-character field tables below were produced mechanically by /tmp/r09b/cast2.py (outside the bundle, python3 -I), and the look/props descriptions come from reading the painter code. Geometry-heavy lines in sheets 02-15 were read with each line cut at ~260-420 characters (see Files covered).

### sheet01.mjs — 111 lines, 19,760 B. "SHEET 01 — ANCIENT WORLD (quality bar sheet, built by the lead)". READ IN FULL (L1-59 untruncated; L60-111 lines cut at 420 chars — only point lists cut).
- L2 imports from castkit; L3 TITLE 'Cast sheet 01: Ancient world'; L4 local BLUE/PURPLE/GREEN; L6 CAST.
| Line | name / label | form | face | hair/head | Look (hat, face extras, body) | Props / arms |
|---|---|---|---|---|---|---|
| L7-19 | pharaoh / Pharaoh | standard | proud | — | gold-blue striped nemes headdress with cobra; gold false beard (faceTop); gold/blue/red broad collar, gold belt, pleated kilt lines | arms posed; gold crook staff with blue bands held up right |
| L21-29 | queen / Nile Queen | lady | female/smug | black bob wig (headBack) | black wig cap with gold band, uraeus, teal gem, gold earrings; gold/teal collar, blue belt + sash | gold ankh in right hand |
| L31-38 | emperor / Roman Emperor | dad | troll | — | laurel wreath of 13 green leaves; purple diagonal sash with gold edge over white toga | right arm out, fist holding a small dark item (thumbs gesture) |
| L40-50 | centurion / Centurion | chad | rage | — | steel helmet with red transverse crest + cheek guards; banded lorica segmentata + shoulder plates | big red scutum shield with gold boss/lightning on left hand |
| L52-56 | philosopher / Philosopher | elder | elder/confused | gramps; cane:false | big white cloud beard (faceTop); blue diagonal toga band | holds scroll (cream with end rolls), both arms forward |
| L58-70 | spartan / Spartan | chad | rage | — | bronze Corinthian helmet with tall red crest; red cape (behind); muscle-cuirass lines | big bronze round shield with lambda (Λ) on left; spear tall in right (over) |
| L72-81 | viking / Viking | bigboi | delight | — | steel helmet with cream horns; orange braided beard + moustache (faceTop); grey fur collar, belt with gold buckle | axe on pole in right hand |
| L83-92 | gladiator / Gladiator | standard | terrified | — | bronze crested helmet with wide brim + white plumes; leather strap, gold belt with studs, cream loincloth | small round bronze shield left (props), short sword raised right (over) with motion ticks |
| L94-100 | mummy / Mummy | noodle | soul | — | head bandage strips at angles + loose trailing end; body wrapped in 12 tilted strips | arms stretched forward (zombie pose); loose bandage ends dangling |
| L102-110 | eagle / Eagle Warrior | standard | sus | — | fan of 9 coloured feathers (headBack); eagle-head helmet with gold beak and eyes; feather-scale body | round feather-edged shield left; spear/club pole right (line cut) |

### sheet02.mjs — 221 lines, 31,764 B. "SHEET 02 — OLD ASIA (built on the lead's castkit, same techniques as sheet01)". READ (lines cut at 260 chars).
- L2 imports (adds star4, drop); L3 TITLE 'Cast sheet 02: Old Asia'; L5 colours LAQ, HAIR, BLUE, JADE, PINK, ORANGE, CLAY/CLAYD/CLAYL; local helpers L6 `rot`, L8 `cord` (ink-edged stroke), L10 `beads` (beads on quadratic), L12 `blossom` (sakura), L14 `sleeve` (wide hanging sleeve behind body). Each entry has a numbered "// N NAME: ..." design comment.
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L18-42 | samurai / Samurai | chad | rage | lacquered kabuto with giant gold kuwagata crescent horns, shikoro neck guard, red peak ball; laced red armour rows with blue lacing, shoulder sode plates | katana raised up-right (over) with gold tsuba, both fists on grip |
| L45-63 | ninja / Ninja | noodle | sideeye | full black hood with eye slot (evenodd), long knot tails (headBack), sweat drop; dark wrap, red belt | sword on back (behind, gold guard); 8-point steel shuriken in raised right hand with motion lines |
| L66-91 | geisha / Geisha | lady | female/blowKiss | tall black shimada hair with kanzashi pins, red/jade balls, gold comb, sakura pins with dangles; blue kimono with white collar, gold obi, blossoms | giant red parasol overhead (behind), held on wooden pole in right hand; wide sleeves |
| L94-118 | emperor / Chinese Emperor | dad | evil | mianguan flat board crown with bead curtains (red/jade/gold), red cords with tassels; yellow dragon robe: green dragon + flaming pearl, red jade belt, lishui wave hem | wide yellow sleeves; both fists together at chest |
| L121-140 | archer / Mongol Archer | chad | sus | tall pointed red hat with fur brim and red tail; blue robe, gold sash, orange belt | quiver with 3 arrows (behind); big recurve bow at full draw with arrow (props), arms spread |
| L143-152 | monk / Shaolin Monk | kid | proud | shiny bald head (highlight only); orange robe with darker sash | big prayer beads + red bead; long staff held across with both fists |
| L155-165 | sumo / Sumo | bigboi | strain | black top-knot (chonmage) with white tie; white body = skin; purple mawashi belt with hanging cords | right arm up throwing salt (white dots) |
| L168-183 | maharaja / Maharaja | standard | delight | huge saffron wrapped turban with pink band, white plume, gold sarpech jewel; curled moustache (faceTop); teal coat with gold buttons, red sash | pearl ropes + jade pendant; curved sword/scabbard cord on right (line cut) |
| L186-201 | terracotta / Terracotta Warrior | standard | deadInside | clay statue: side top-knot with red tie, crack lines (faceTop); studded scale armour | clay shoulder pads; tall dagger-axe (ge) pole in right hand |
| L204-220 | scholar / Joseon Scholar | elder | elder/grumpy | tall translucent black gat hat (fill-opacity .45), beaded chin cord; thin white beard (faceTop); white robe with black collar bands, red cord | white sleeves; folding fan with mountain painting in right hand |
- Note: scholar is `form: 'elder'` without `cane: false`, but it has its own `props`, so castkit L82 replaces the cane anyway (cane:false only matters when there is no props).

### sheet03.mjs — 187 lines, 31,909 B. "SHEET 03 — MEDIEVAL & RENAISSANCE". READ (lines cut at 240 chars).
- L2 imports; L3 TITLE 'Cast sheet 03: Medieval & Renaissance'; L5 colours BLUE, PURPLE, GREEN, LEATHER, IRON, PINK, HAIR; helpers L6 rot, L7 cord, L8 beads, L9 `bell` (jester bell), L11 `ermine` (white fur cloud + black flecks), L12 `kite` (kite-shield shape). Numbered "// N NAME:" comments.
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L16-37 | knight / Knight | standard | terrified | steel helmet with raised pig-face visor, huge red plume, cheek guards; chainmail collar + skirt rings, gold chevron on blue tabard, leather belt | steel pauldrons; blue kite shield with gold chevron (left); trembling sword raised (over) with shake marks |
| L40-57 | king / King | dad | troll | towering 5-point gold crown with gems on a red cap; red cape with ermine hem (behind); purple robe, gold belt | ermine collar, gold chain + medallion; gold sceptre (right); turkey leg (left) |
| L60-75 | queen / Renaissance Queen | lady | female/judging | giant white lace fan collar (headBack), red curls, tall gold crown, pearl string; green gown with gold stomacher, red jewels | puffed green sleeves; pearl necklace; red rose on a stem (right) |
| L78-89 | princess / Princess | lady | female/swoon | long golden hair (headBack); tall pink hennin cone with streaming veil, gold bands, circlet with gems; pink gown, gold neckline | hanging sleeves (behind); hands clasped at chest |
| L92-109 | jester / Jester | kid | hysterical | three-point bell hat (yellow/green/red) with bells, green band; harlequin diamond body | zig-zag collar points with bells; marotte (stick with mini jester head) in right hand |
| L112-125 | monk / Friar | bigboi | tired | tonsure ring of brown hair (cloud) with shiny crown; brown habit | hood/cowl collar; white rope belt with knotted tails; big red book held at chest |
| L128-141 | witch / Witch | elder | elder/cackle | stringy grey hair (headBack); giant crooked pointy hat with purple band, gold buckle, patch; purple habit, black belt | broom (pole + straw head) in right hand; bubbling potion flask in left |
| L144-155 | blacksmith / Blacksmith | chad | cool | red bandana with knot tails; leather apron | anvil on the ground (ay = 880, absolute frame y) with glowing horseshoe held by tongs, sparks (star4); raised hammer (over) |
| L158-170 | plague / Plague Doctor | noodle | evil | dark hood (headBack); bone-coloured long-beak mask with brass glass eyes (faceTop); wide-brim black hat; long black coat flaring to the ground (behind), brass buttons | tall black cane with brass knob (right) |
| L173-186 | outlaw / Outlaw Archer | standard | flirty | green peaked cap with long red feather; green tunic, white laced collar, zig-zag hem | quiver of arrows on back (behind); giant longbow (left) with string; green hood collar |
- Note: blacksmith anvil uses an absolute y (`ay = 880`) rather than `top`-relative — it is pinned to the frame (ground 1010), which only holds while the body form keeps its default height.

### sheet04.mjs — 153 lines, 27,503 B. "SHEET 04 — FAMOUS FIGURES (affectionate caricatures of real historical people)". READ (lines cut at 230 chars).
- L2 imports (adds star4, BLACK); L3 TITLE 'Cast sheet 04: Famous figures'; L4 colours SILVERISH, NAVY, WHITE, BRASS, COPPER; L6 `note(x,y,s,col)` eighth note; L8 `bolt(pts)` zig-zag lightning (ink + #7fd8ff glow + white core).
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L12-25 | napoleon / Napoleon | kid | evil | GIANT black bicorne worn side to side with gold edge + tricolour cockade; forelock curl (faceTop); navy coat, white waistcoat with gold buttons, red sash, white breeches | gold epaulettes with fringe; right hand tucked into the coat |
| L28-42 | einstein / Albert Einstein | standard | delight | white hair explosion (cloud ring + stray strands, headBack); bushy white moustache (faceTop); grey jacket, white shirt, pocket with pencils, chalk dust smudges | blackboard behind him reading "E=mc²" (SVG `<text>`, font "Comic Sans MS, Chalkboard, cursive"); chalk in raised left hand |
| L45-58 | lincoln / Abraham Lincoln | noodle | bruh | towering black stovepipe hat with band; chin-strap beard + sideburns (faceTop); black frock coat, white shirt, gold watch chain | black bow tie; tilted paper/speech in left hand (line cut) |
| L61-72 | leonardo / Leonardo da Vinci | elder | elder/proudTears | long white hair (headBack) and long beard down the chest + moustache (faceTop); floppy red beret tilted; red robe, dark belt | painter's palette with 5 paint dabs (left); brush with red tip (right) |
| L75-88 | shakespeare / William Shakespeare | dad | puppy | receding hair with side locks (headBack), brown side hair, gold earring, moustache + goatee (faceTop); dark doublet with gold buttons | huge white ruff collar (cloud ring); skull held in left hand ("Alas" pose); white quill raised in right hand |
| L91-100 | victoria / Queen Victoria | lady | female/judging | wide white widow's veil (headBack), centre-parted dark hair (faceTop), pearl earrings, small gold crown with gems; black mourning dress, white collar, sash | black folded fan in right hand |
| L103-113 | beethoven / Ludwig van Beethoven | chad | strain | wild grey storm-cloud mane (headBack), spiky fringe (faceTop); dark tailcoat with lapels, white cravat | sheet music in left hand; conductor's baton raised (over); flying music notes ×3 + motion lines |
| L116-125 | curie / Marie Curie | lady | female/fangirl | hair: 'bob' (memes2); dark dress, white collar, buttons, belt, skirt folds | GLOWING green flask held out right (translucent circles, sparkles); red notebook in left hand |
| L128-137 | tesla / Nikola Tesla | standard | cool | slick centre-parted black hair; pencil moustache (faceTop); dark suit, white shirt, bow tie | Tesla coil beside him (behind: copper coil on wood base + steel torus) with 3 lightning bolts (over) |
| L140-151 | columbus / Christopher Columbus | bigboi | jawdrop | plumed wide hat (white + red plumes, maroon crown, scaled .9); blue coat, white collar, brown belt with gold buckle | rolled map (left); brass spyglass raised (over) |
- Notes: these are caricatures of real (long-dead) historical people. Tesla's coil uses absolute frame y values (470, 950, 402…) not `top`-relative, so it is pinned to the default frame/ground. Einstein's chalk text and other `<text>` elements depend on installed fonts (Comic Sans / Arial Black).

### sheet05.mjs — 156 lines, 30,769 B. "SHEET 05 — PIRATES & WILD WEST". READ (lines cut at 220 chars; WANTED-poster text line checked in full).
- L2 imports (adds star5, SILVER); L3 TITLE 'Cast sheet 05: Pirates & Wild West'; L4 WHITE, NAVY, TAN, LEATHER; L6-8 `ringArc` lifebuoy arc (red with white dash bands); L10 `revolver(x,y)` six-shooter pointing up.
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L14-32 | captain / Pirate Captain | bigboi | hysterical | big black tricorn with gold trim + skull-and-crossbones; eyepatch strap + patch (faceTop); red coat with open lapels, white shirt, gold buttons, black belt with gold buckle | parrot (green/blue/red, scaled 1.25) on left shoulder; hook hand on right (over) |
| L35-51 | lass / Pirate Lass | lady | female/sassy | long dark hair (headBack + side locks); red polka-dot bandana with flying knot tails; white blouse, black laced bodice, red sash | cutlass raised (over; drawn mirrored with scale(-1,1)) with gold guard |
| L54-61 | sailor / Sailor | kid | sick | white sailor cap; navy sailor collar (behind); navy-striped shirt | stuck in a red/white lifebuoy around the waist (ringArc front + back halves), hands on it; queasy squiggles (over) |
| L64-77 | musketeer / Musketeer | noodle | flirty | long wavy hair (headBack), goatee (faceTop); VAST wide-brim hat with white + red plumes; blue tabard with white cross, white collar | rapier en garde raised (over), left hand back |
| L80-86 | redcoat / Redcoat | chad | bruh | towering black bearskin (40-point furry outline); red coat, navy collar, white cross belts, white belt | gold epaulettes with fringe; musket with bayonet shouldered (over) |
| L89-101 | cowboy / Cowboy | standard | troll | GIANT brown stetson with band; red plaid shirt, leather vest, red neckerchief with white dots | lasso loop spinning over his head (over; loop centre at absolute y -150); coiled rope at hip (props) |
| L104-116 | sheriff / Sheriff | dad | sus | walrus moustache (faceTop); dark stetson; dark coat, cream shirt, red bow tie, belt | huge gold tin star badge on chest; holster; six-shooter held up (over, revolver helper) |
| L119-128 | outlaw / Outlaw | standard | sideeye | red bandana mask with white dots over the lower face (faceTop); black flat hat; long duster coat tails (behind); belt with bullets + silver buckle | holds his own WANTED poster with "WANTED" / "$500" SVG text (Rockwell/Georgia font) |
| L131-138 | prospector / Gold Prospector | elder | money (MEMES) | hair: gramps; cane:false; scraggly beard (faceTop); battered brown hat; red shirt with dark suspenders | pickaxe on the shoulder (right); gold pan with nuggets (left) |
| L141-155 | singer / Saloon Singer | lady | female/blowKiss | big blonde curls (headBack cloud) + fringe (faceTop), earring; pink feather headdress with gold jewel; magenta dress with black lace bands, ruffle hem | pink feather boa (behind + across shoulders); big black lace fan (right) |
- Note: prospector uses the elder form with a MEMES face ('money'), not an ELDER face. Cowboy's lasso sits at absolute y -150 (above the character frame's 0 line); castsheet.mjs gives each row 210 px headroom (DY), but in a film frame it may be cut off.

### sheet06.mjs — 199 lines, 31,043 B. "SHEET 06 — JOBS I (doctor, nurse, chef, firefighter, police, construction, scientist, teacher, mail carrier, farmer)". READ (helper lines L6-15 cut at 400, cast lines at 200).
- L2 imports (adds drop, heart); L3 TITLE 'Cast sheet 06: Jobs I'; local helpers: L6 rot, L7 `txt` (Arial Black text), L9 `ribbon` (ink-edged stroke path), L10 `bez` cubic point, L11 `envelope`, L12 `ibrush` (char2d `brush` re-stroked in ink by string-replacing `stroke="${col}" stroke-width="1.2"` — verified that char2d brush L107-116 emits exactly that, so it works), L13 `shake` marks; L15 WHITE, DENIM, STRAW, STRAWD, HIVIS.
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L19-32 | doctor / Doctor | standard | money | head-mirror disc on a headband; white coat with lapels, blue scrubs V, pocket with pens | stethoscope; endless paper medical bill ribbon down to the ground with text "BILL" and "$999,999" |
| L35-50 | nurse / Nurse | lady | female/giggle | hair: bob; white winged nurse cap with red heart; pink dress, white collar + apron, heart badge | giant green syringe raised (over) with drip + sparkle |
| L53-69 | chef / Chef | bigboi | proud | towering white toque (cloud top); handlebar moustache (faceTop); double-breasted white jacket, red neckerchief, blue-striped apron | ladle with orange soup + steam (over) |
| L72-89 | firefighter / Firefighter | chad | cool | red helmet with tall cream front shield numbered "7", gold top; tan turnout coat with hi-vis bands, black clasps | red hose running from the ground (absolute y 1000) to a brass nozzle; big water arc blasting up with splash + drops (over) |
| L92-105 | police / Police Officer | dad | sus | navy peaked cap with checker band and gold badge; whistle on a cord (faceTop) with "toot" lines; navy uniform, tie, gold star badge, duty belt with holster | donut with sprinkles (left); walkie-talkie (right) |
| L108-122 | construction / Construction Worker | standard | strain | yellow hard hat; shake marks around the head; orange shirt, hi-vis vest stripes | jackhammer held at waist (over) with dust cloud at ground and flying debris |
| L125-141 | scientist / Scientist | noodle | hysterical | exploding white hair (headBack); brass goggles on the forehead; white lab coat, purple bow tie, pocket pens | bubbling green flask (right, green cloud + bubbles); test tube (left) |
| L144-156 | teacher / Teacher | lady | female/judging | hair: bob; glasses low on the nose with gold chain (faceTop); maroon cardigan dress, white collar | chalkboard easel behind (absolute y 400-1004) with "2+2=" and "?"; chalk (left); long pointer with red tip (over) |
| L159-176 | mail / Mail Carrier | standard | scream | khaki pith helmet with navy band; light-blue shirt, satchel strap | leather mail satchel with envelopes; arms thrown up; letters flying everywhere (over); a dog biting his leg near the ground (ly = 830) with "GRR" |
| L179-198 | farmer / Farmer | elder | elder/gumLaugh | hair: gramps; cane:false; giant straw hat with straw ends + feather; red plaid shirt, denim overalls with gold buttons | tall pitchfork from the ground (right); chicken at his feet (absolute y 930) with "bawk!" |
- Note: several props are anchored to absolute frame y (hose at 1000, easel 400-1004, dog 830, chicken 930, dust 950-980). The ground is fixed at y 1010 in castkit (L60 `ground: 1010`), so they sit on the ground on purpose.

### sheet07.mjs — 157 lines, 28,061 B. "SHEET 07 — JOBS II (astronaut, pilot, judge, businessman, programmer, barista, mechanic, plumber, dentist, lifeguard)". READ (lines cut at 190 chars).
- L2 imports (adds star5, drop, heart); L3 TITLE 'Cast sheet 07: Jobs II'; helpers L6 rot, L7 txt, L8 ribbon, L9 `ring` (inked circle outline), L10 `swish` motion marks; L12 NAVY, HAIR.
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L16-28 | astronaut / Astronaut | dad | starstruck | giant glass bubble helmet (fill-opacity .2) with highlights, silver neck ring; white suit with control panel (coloured buttons), NASA-style blue/star patch, ribbed belly lines | life-support backpack with antenna (behind); planted flag on a pole reaching absolute y -150, wavy flag with orange planet + stars |
| L31-47 | pilot / Airline Pilot | standard | troll | white captain cap with navy band, gold winged badge + star; aviator sunglasses (faceTop); navy jacket with gold sleeve/chest wings, white shirt, tie | rolling suitcase with handle (left); right fist raised with sparkles |
| L50-60 | judge / Judge | elder | elder/grumpy | cane:false; enormous curly white wig (headBack curl clouds + top curls); black robe with white bands, gold collar | only ONE front arm defined (L57 `[B.arm(-1,…), ]`); wooden gavel block (left); gavel swung by an ink line from the shoulder (over) + "ORDER!" text in red with white stroke at top-400 |
| L63-73 | business / Businessman | standard | rage | slicked hair; grey suit, white shirt, buttons, pocket square | red tie blown over the shoulder (ribbon) with speed lines; briefcase (left); phone held up yelling (over) |
| L76-86 | programmer / Programmer | noodle | tired | grey hood (headBack + band), giant headphones with teal glow; hoodie strings, "{ }" text on chest, pouch pocket | laptop (left) with teal logo and "01"; oversized pink "MORE" coffee mug with steam (over) |
| L89-101 | barista / Barista | lady | female/sassy | hair: bob; mustard knit beanie with ribbing + cream pompom; dark shirt, brown apron with straps, pocket | latte cup held high on a saucer with heart latte art, steam, sparkle (over) |
| L104-116 | mechanic / Mechanic | bigboi | sideeye | green backwards cap with long bill; grease smudges + cigarette-like line (faceTop); blue-grey coverall with zip, pockets, red rag, grease stains | giant "24" open-end wrench on the shoulder (over) |
| L119-131 | plumber / Plumber | standard | disgust | teal cap with white water-drop badge; orange shirt, collar, pocket, stain; green stink lines (behind, absolute y) | tool belt with hammer, wrench etc.; giant red plunger raised with drips (over). Comment L118 says deliberately "no moustache, no overalls". |
| L134-143 | dentist / Dentist | lady | female/smug | hair: bob; blue surgical mask on the chin with ear loops (faceTop); teal scrubs with pocket + pen | giant sparkly tooth (left) with stars; buzzing drill (over) with "BZZZ" |
| L146-156 | lifeguard / Lifeguard | chad | cool | blond spiky hair; white zinc nose patch (faceTop); red top with "GUARD" text | whistle on blue lanyard; red/white ring buoy (8 segments) held on the left |
- Notes: lifeguard props end with a dead `...[[-1, 0]].map(() => '')` (L156, adds an empty string). Lifeguard comment mentions "deal-with-it shades" but the shades come from the 'cool' MEMES face, not from the spec. Judge's "ORDER!" text and astronaut flag sit above the character frame's y 0 (visible on the sheet because castsheet adds 210 px headroom).

### sheet08.mjs — 211 lines, 32,669 B. "SHEET 08 — 20TH CENTURY". READ (helpers cut at 300, cast lines at 180 chars).
- L2 imports; L3 TITLE 'Cast sheet 08: 20th century'; helpers L6 rot, L7 `armQ(B, side, hx, hy, qx, qy)` (arm with explicit control point), L8 `daisy`, L9 `peace` sign, L10 `stud` (silver spike), L11 `spin` (safety pin), L12-16 `ribbon(pts, w, col)` (tapering wavy band for scarves).
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L20-49 | flapper / 1920s Flapper | lady | female/blowKiss | sleek black bob with kiss curl; silver jewelled headband with giant white plume and gold/red brooch; red dress with fringe rows | long pearl rope; gold fringe hem; black-and-gold fan in raised left hand |
| L52-71 | gangster / 1920s Gangster | dad | evil | tilted grey fedora with black band (rot -8); pinstripe suit, cream shirt, red tie, lapels, white pocket square, red carnation | violin case (left hand) |
| L74-90 | aviator / WWII Aviator | chad | proud | brown leather flying cap with ear flaps + chin straps, bronze goggles on the forehead; brown bomber jacket, gold wings badge, sheepskin collar (cloud) | long white scarf streaming in the wind (props + over); only the right arm is redefined |
| L93-107 | greaser / 1950s Greaser | noodle | flirty | giant glossy black pompadour with curl; sideburns (faceTop); black leather jacket with popped collar, silver zips, white tee, belt | red comb held to the hair (over) |
| L110-126 | hippie / 1960s Hippie | standard | heartEyes | long centre-parted brown hair (headBack); orange headband with zig-zag + 3 daisies; round orange rose-tinted shades (faceTop); tie-dye rainbow shirt with fringe vest | peace pendant on a cord; daisy held up (over) |
| L129-141 | disco / 1970s Disco | bigboi | starstruck | enormous brown afro (cloud ring) with curls; purple satin shirt with giant white collar points, sparkles, white flares at the hem | disco ball raised overhead (clipPath id "disco08", mirror tiles); only left arm redefined via armQ |
| L144-156 | aerobics / 1980s Aerobics | lady | female/fangirl | crimped blonde hair + giant side ponytail with teal scrunchie; teal neon headband; diagonal yellow/teal striped leotard; purple leg warmers | dumbbell raised (over); only one arm entry (L156 trailing comma) |
| L159-172 | punk / 1980s Punk | kid | scream | towering green 5-spike mohawk; safety pin earring (faceTop); black studded leather jacket, red tartan panel, yellow badge, safety pins | spiked collar (props) |
| L175-192 | hiphop / 1990s Hip-Hop | standard | cool | oversized blue backwards cap with white panel; colour-block teal/purple windbreaker | gold rope chain with mic medallion; silver boombox on the shoulder (over) |
| L195-210 | influencer / 2010s Influencer | lady | female/duckFace | long sleek hair (headBack), sunglasses pushed up on the head; pink top with white band + hearts | ring light glowing behind on a tripod (behind; tripod feet at absolute y 880-1004); phone on a selfie stick (over) with a pink "99+" likes bubble |
- Notes: L165 is an empty line left inside punk's hat function. disco's clip-path id "disco08" is fixed: castsheet.mjs only renames ids matching `[gc]\d+`, so two discos in one SVG would share the id (harmless if identical). The 2010s influencer stops at "2010s" — no later decades. Aviator (L90, only the right arm, at the default hand `B.hdR`) and aerobics (L156) each define only one front arm; whether the other arm is then drawn by the form default or omitted is decided in castkit (other reader).

### sheet09.mjs — 149 lines, 27,922 B. "SHEET 09 — SPORTS & SHOWBIZ". READ (lines cut at 180 chars).
- L2 imports; L3 TITLE 'Cast sheet 09: Sports & showbiz'; helpers L6 rot, L7 armQ, L8 `txt`, L9 `note`, L11 `glove` (boxing glove at a hand), L12 `ribbonPts`, L13 `braid`; L148-149 `function daisy(...)` declared after CAST (hoisted; works because it is only called at render time).
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L17-23 | boxer / Boxer | chad | rage | keepFormDetails:true (keeps chad's own muscle details); satin robe open behind (purple); red trunks with white stripes | gold championship belt with red studs + plate; robe lapels; giant red gloves, one raised in victory, stars (over) |
| L26-36 | soccer / Soccer Player | kid | awkward | football balanced on his head (hat: ball with pentagons), sweat marks; green shirt with white stripes, collar | both arms out wide balancing |
| L39-48 | basketball / Basketball Player | noodle | cool | white headband; purple jersey with white trim, baggy shorts with gold stripes | sneakers (props at bot); orange ball spinning on one raised finger with motion arcs (over) |
| L51-63 | ballerina / Ballerina | lady | female/swoon | sleek brown bun with tiara; pink bodice with ribbon lines | 3-layer pancake tutu (props); arms in a circle over her head (fists meet at top-334); sparkles |
| L66-77 | magician / Magician | elder | elder/cackle | hair: gramps; cane:false; towering black top hat with a white rabbit popping out, red band; cape with high pointed collar (behind); white shirt front, black buttons | red bow tie; wand with white tip + sparkles raised right (over) |
| L80-88 | clown / Clown | bigboi | hysterical | rainbow puff hair (headBack clouds in 6 colours); tiny tilted green hat; red nose (faceTop); yellow suit with multicolour polka dots | giant blue polka bow tie; squirting daisy (water drops) |
| L91-101 | rockstar / Rock Star | dad | scream | wild long black hair (headBack + fringe hat); pink star shades (faceTop); black shirt with lightning bolt | red electric guitar slung on a strap, strumming (over); sound/motion lines |
| L104-116 | dj / DJ | standard | proud | snapback cap with green accents; giant green-glow headphones; dark hoodie with green strings, pouch | turntable deck with two platters, knobs, sliders (props); one hand in the air, music notes (over) |
| L119-129 | opera / Opera Singer | lady | female/omg | Valkyrie winged-horn helmet; long blonde braids with ties; gold breastplate discs | enormous red gown spreading to the floor with gold hem (props); music notes; left arm raised |
| L132-146 | luchador / Luchador | chad | troll | keepFormDetails:true; full blue mask with eye/mouth holes (evenodd), flame trim round the eyes, red centre stripe, red side laces; gold sparkly cape (behind); blue trunks with flame hem | title belt with red jewel + star; double-biceps flex (both fists up at top-60) |

### sheet10.mjs — 271 lines, 43,788 B (largest sheet). "SHEET 10 — WORLD CULTURES (costume + props only; everyone keeps the same white skin and locked faces)". READ (helpers L5-41 cut at 200, cast lines at 170 chars).
- L2 imports; L3 TITLE 'Cast sheet 10: World cultures'. Helpers: L6 `clipG(id, d, inner)` (clipPath with a FIXED id + clipped group), L8-15 `tartan(x0,y0,w,h,base,band,line,step)`, L17-21 `checks` (keffiyeh grid), L22-24 `flower5`, L25-26 `hibiscus`, L27 `tulip`, L29-32 `pretzel(x,y,k)`, L34-40 `doll(x, yb, h, col)` matryoshka.
- Design rule stated in L1: costume and props only; skin stays white and faces stay the locked meme faces for every culture.
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L44-74 | piper / Highland Piper | standard | strain | tilted tam with red-and-white dice band, red toorie pompom, black feather + silver badge; dark green jacket with silver buttons, white jabot | tartan kilt (clipG 'kiltT') + sporran; tartan bag under the left arm (clipG 'bagT'); 3 drones fanning over the shoulder to absolute y -130…10; chanter down the front; blowpipe to the mouth (over, to absolute y 258) |
| L77-99 | mariachi / Mariachi | chad | cool | giant embroidered maroon sombrero with gold dashed rings + scroll trim; big moustache (faceTop); black charro jacket with gold trim, white shirt, red sash | big acoustic guitar (rotated 24°) held across the body |
| L102-119 | bavarian / Bavarian | bigboi | heartEyes | green alpine hat with giant gamsbart tuft + pheasant feather, white band; blue-check shirt, brown lederhosen with braces + edelweiss chest panel | giant pretzel raised (over) |
| L122-146 | dutch / Dutch Girl | lady | female/giggle | blonde braids (headBack beads), winged white lace cap with lace holes, gold ear pins; red flower bodice, black band, white apron | tulip bouquet (5 tulips) in right hand; pair of wooden clogs on the ground (absolute y 1004-1006) |
| L149-162 | babushka / Babushka | elder | elder/sweetSmile | cane:false; blue rose-print headscarf (clipG 'scarfB') knotted under the chin; red flower dress, white apron, pink band | family of nesting dolls on the ground (doll() at y 1006, three sizes) + one in the left hand |
| L165-186 | bedouin / Desert Traveller | noodle | proud | red-checked keffiyeh (clipG 'kefF' + back 'kefB') with black double agal; long white thobe + dark bisht cloak (behind); uses `B.grad` for the robe skirt | brass dallah coffee pot (scaled 1.25) with steam; small cup in left hand |
| L189-207 | hawaiian / Hawaiian | kid | delight | flower crown (leaves + 9 flowers) + big hibiscus; orange aloha shirt with hibiscus prints | grass skirt (18 green strands) with tan waistband; flower lei; ukulele (rotated 30°) |
| L210-227 | inuit / Arctic Hunter | standard | sus | giant white fur-ruff parka hood (cloud ring) over a brown hood disc; tan parka with dark yoke, white trim band with pattern | fur hem; arctic char fish hanging from the left hand; harpoon from absolute y 970 up to -40 with a coiled line (over) |
| L230-251 | bride / Indian Bride | lady | female/swoon | red veil with gold border (headBack + hat), maang tikka on the forehead, jhumka earrings; red sari with gold star pattern, pallu across the body, gold bands | gold necklaces; hands together at the chest with bangles (red/gold ellipses) |
| L254-270 | fisherman / Greek Fisherman | dad | starstruck | black fisherman cap with peak + gold buttons; blue-white striped shirt | a fish bigger than he is held diagonally (rotate -33°, clipG 'fishB' for the white belly) |
- Notes: clipPath ids are fixed strings ('kiltT', 'bagT', 'scarfB', 'kefB', 'kefF', 'fishB'); castsheet.mjs renames only ids matching `[gc]\d+`, so drawing the same character twice in one SVG (e.g. front + back views or two copies in a scene) produces duplicate ids. Labels 'Desert Traveller' and 'Arctic Hunter' keep the internal names 'bedouin' and 'inuit'.

### sheet11.mjs — 167 lines, 33,181 B. "SHEET 11 — FANTASY & WEIRD". READ (helpers cut at 200, cast lines at 165 chars).
- L2 imports (no shade/tint import); L3 TITLE 'Cast sheet 11: Fantasy & weird'; helpers L6-9 `gear(x,y,r,col,n,sw)` cog, L10 local `tint` (lookup table BRONZE/GOLD/STEEL → light), L11 `bolt` lightning, L12 `glow` (two translucent circles), L13-15 `flower5`.
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L19-36 | wizard / Wizard | elder | elder/suspicious | cane:false; white side hair (headBack); giant bent purple star hat with gold band, stars, moon; long white beard to the belt + moustache (faceTop); blue robe with stars | robe skirt via `B.grad`; sparkle stars from the left hand; tall staff from the ground (absolute y 990) to a glowing cyan orb at absolute y 64 (over) |
| L39-51 | vampire / Vampire | noodle | evil | towering red-lined collar (headBack); slick black hair with widow's peak; bat-spread black cape with scalloped hem (behind, absolute y 160-920); white shirt, red vest, black bow tie | arms spread holding the cape (fists at sides); two bats flying |
| L54-62 | zombie / Zombie | bigboi | disgust | messy hair tufts + stitches; ragged blue shirt, torn brown trousers with zig-zag edge, bone patches | both arms reaching out; flies buzzing round (over) |
| L65-81 | robot / Robot Butler | standard | deadInside | TV-screen head: grey frame with circular window (evenodd) so the face shows on the "screen", scanlines, antenna with red bulb + signal arcs, side ear-bolts, status lights; tux panels, white shirt, bow tie, chest panel | silver tray with cloche held up right (over); towel over the left arm |
| L84-90 | alien / Alien Tourist | kid | starstruck | springy green antennae with glowing bulbs; aloha shirt with palm/flower prints | big camera on a strap held at chest; parked flying saucer behind (absolute y 290) |
| L93-109 | scientist / Mad Scientist | dad | hysterical | exploding white hair (headBack); brass goggles with green lenses up top, smoke puffs; white lab coat, purple bow tie, pocket with test tubes, stains | glowing green round flask held up (over) with bubbles and 3 lightning bolts |
| L112-120 | fairy / Fairy | lady | female/blowKiss | hair: bob; flower crown (7 flowers); big translucent blue wings (behind, absolute y ~180-446); green waist band, petal dress | star wand with sparkle trail |
| L123-132 | hero / Superhero | chad | proud | ORIGINAL hero "Captain Upbeat" (L122 comment): dark quiff; orange domino mask (evenodd eye holes) (faceTop); teal suit, gold disc chest badge with double chevron, gold belt, trunks | billowing cape (behind); hands on hips (bow 90 arms) |
| L135-149 | hacker / Cyber Hacker | noodle | troll | neon pink mohawk, shaved-side lines; glowing cyan visor (faceTop); dark hoodie with neon cyan/pink trim | glowing keyboard held at waist (3 rows of keys); 3 neon cables snaking up (over) |
| L152-166 | timetraveller / Time Traveller | standard | confused | towering brown top hat with brass goggles + gold gear; Victorian brown coat, mustard waistcoat with buttons | floating clock gears (behind); giant pocket watch on a chain held up right |
- Note: the superhero is explicitly an original design (no existing IP); same for sheet14 villains ("original archetypes") and sheet15 monsters ("original creatures").

### sheet12.mjs — 184 lines, 30,029 B. "SHEET 12 — BABIES, TODDLERS AND KIDS". READ (helpers cut at 260, cast lines at 165 chars).
- L2 imports from castkit only; L3 TITLE 'Cast sheet 12: Babies, toddlers and kids'.
- Helpers: L6 `T` text (Arial Black, weight 900); L7 `rot`; L8-9 `band` = crescent band hugging the head, open at the bottom so no stroke crosses the face (bonnets/hoods); L10 `scoop` ice-cream scoop; L11 `cookieBox` (rect with `.replace` to swap the inner rect's stroke for white 50% — checked against castkit L39 `rect`, which emits `stroke="${INK}" stroke-width="${sw}"`, so both replaces match); L12 `badge`; L13 `motion` speed lines. L15 colours PINK, SKYB, BLUEB, MINT, CHOC, CONE.
- Text drawn: 'whoosh', 'shake shake!', '1' (ribbon), 'V' and 'RAWR!' (all via `T`, Arial Black).
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L19-32 | towelhero / Towel Hero | kid | proud | swim goggles (teal) on a strap over the head, spiky hair; yellow chest emblem with a duck-like shape; red shorts band | yellow bath-towel cape billowing (behind, with stripes); right arm raised holding a toilet plunger "sword" (over); left hand on hip |
| L35-50 | newborn / Newborn | baby | baby/yawn | frilly bonnet (`band` + cloud frill), ribbon bow at chin | stork-delivery scene (behind, fixed y 440-940): a cloth sling hanging from a knot with feathers and a tag; arms: none (`front: []`); swaddle bundle drawn from absolute y 846-1004 with blue/pink stripes (props) |
| L53-66 | backpack / First Day of School | kid | strain | neat hair cap; white shirt, blue collar/tie, blue shorts band | backpack three times his size (behind, fixed y 300-930) with ruler and pencil sticking out, gold trim; both fists gripping straps; sweat drops |
| L69-86 | princess / Toddler Princess | toddler | baby/pout | keepFormDetails:false; pink puff hair clouds (headBack); giant plastic tiara with 5 peaks and gems, heart on top; star-dotted bodice; puff sleeves (behind) | puffy pink tutu with stars (props); star wand raised right (over) |
| L89-101 | scout / Cookie Scout | kid | female/smug | head: 'egg'; dark hair (headBack); green beret; yellow neckerchief; badge sash with 5 coloured badges; green skirt band | teetering tower of 10 cookie boxes (props, `cookieBox`, alternate tilts); wobble lines |
| L104-112 | tantrum / Meltdown Toddler | toddler | baby/tantrum | keepFormDetails:true; no hat/details | fists flung up overhead; dropped ice-cream on the floor (mint + choc scoops, puddle) with an upside-down cone (props, absolute ground y 1004); red ball, tear drops; floor scuff lines (over) |
| L115-131 | jumprope / Jump Rope Girl | kid | female/fangirl | head: 'egg'; ginger pigtails flying up (headBack clouds), ginger hair, bows, freckles; white collar, polka dots | giant whirling rope loop over the head (over, pink rope with yellow handles); dashed motion ellipse (behind) |
| L134-144 | rattle / Rattle Baby | baby | baby/giggle | hair: curl; pink bow on the curl; white bib with heart | giant pacifier as big as her head held left (ring, pink); giant blue rattle shaken overhead (over) with shake lines and 'shake shake!' |
| L147-165 | volcano / Science Fair Kid | kid | jawdrop | neat hair; white collar, blue bow tie, purple zig-zag sweater, grey shorts band | blue first-place ribbon '1' (props); table (absolute legs to y 1004) with baking-soda volcano and tower of foam/lava blobs (over); held-up card at top-left |
| L168-183 | dino / Dino Toddler | toddler | baby/sneaky | green dinosaur onesie hood (headBack + `band`) with orange crest spikes, hood eyes and nostrils; belly patch | swinging spiked tail (behind); claws up with 3 nails each hand (over); 'RAWR!' |

### sheet13.mjs — 186 lines, 30,774 B. "SHEET 13 — TEENS, PARENTS & GRANDPARENTS". READ (helpers cut at 260, cast lines at 165 chars).
- Imports: L2 castkit; **L3 `headPts`, `inkRing` from ../char2d.mjs** (char2d L127 and L88); **L4 `BABY`, `BABY_HEAD` from ../memes2.mjs** (memes2 L164, L163). Only sheet that reaches past castkit. L5 TITLE 'Cast sheet 13: Teens, parents & grandparents'.
- Helpers: L8 colours NEON, BRASS, BRASSD, ORANGE; L10 `tubeD` thick tube with ink edge; L11 `txt` (Arial Black); **L13-14 `miniHead(face, x, y, k, shape=BABY_HEAD)`** draws a whole scaled meme head (face painter's `under`, skin path filled `url(#${M.skin||'sk'})`, `inkRing`, face `over`) — used once, for the baby in the New Dad carrier (`BABY.giggle`, scale .56). It relies on the skin gradient id `sk` already being in the SVG defs (char2d's job); L16 `wedge` orange slice; L18-20 `pom` pom-pom of 22 ribbon strips.
- Text drawn: 'MOM' (soccermom visor), 'GO!' (sign), and an **empty `txt(cx, top+108, '', 10)` at L82 (cheer) — dead output**.
- Uses `B.hdR` (castkit L60: the form's default right hand) for the skater's right arm.
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L24-40 | gamer / Gamer | teen | teen/hype | big over-ear headset (dark band, neon-lit ear cups) with mic boom; dark hoodie with neon stripes and a pixel-heart chest grid; dark trousers band | game controller held in both fists at chest with a long cable snaking to the floor (props) |
| L42-58 | skater / Skater | teen | teen/smugOk | side-swept hair (headBack); blue backwards cap with flat brim and white tag, hair tufts; orange tee with collar, skull print, mustard shorts band | right hand at the default hand position (`B.hdR`); upright skateboard beside him from absolute y 1004 with lightning graphic and two trucks with wheels (props) |
| L60-71 | goth / Goth Teen | teengirl | teen/deadpan | long black hair with purple streaks (headBack + hat); black top with white collar point, studded belt, dark purple ruffled skirt with stripes; purple gem | no arms field (form defaults); bat wings behind (behind); spiked choker at neck (props) |
| L73-86 | cheer / Cheerleader | teengirl | teen/bracesGrin | high blonde ponytail with big white bow (headBack + hat); red uniform with white V chevrons, gold star, white band, pleated skirt with stripes | left arm thrown high, right low; two pom-poms (red/white) with fists (over) |
| L88-101 | band / Band Kid | teen | teen/mortified | brown hair; blue band uniform with gold buttons and braid, white belt band | sousaphone: brass loop rotated around the body (props), valves at the right hand, giant bell up over the left shoulder (behind, absolute y top-390) |
| L104-119 | bbqdad / BBQ Dad | dad | cool | dark hair under a red backwards-ish cap with side brim; blue shirt, red-white checked apron with a flame logo, belt line | tongs gripping a sausage (props, steel); spatula raised right holding a burger patty with smoke (over) |
| L121-131 | soccermom / Soccer Mom | lady | female/mamaRage | hair: bob; pink visor with 'MOM'; teal track jacket with white stripes and zipper, soccer-ball emblem | tray of orange slices (props, `wedge`); wooden sign 'GO!' on a pole raised right (over) |
| L133-147 | newdad / New Dad | standard | tired | messy hair spikes; dark baby-carrier straps over grey shirt, burp cloth on the shoulder | baby carrier on the chest with a mini baby head (`miniHead(BABY.giggle,…)`), baby arms and fists (props); baby bottle; nappy bag (behind); steaming coffee mug in right hand (over) |
| L149-166 | knitgran / Knitting Grandma | elder | elder/sweetSmile | hair: granny; pink cardigan with buttons, pockets, pearl necklace, cream blouse V | knitting needles crossed, blue scarf hanging down and pooling on the floor to absolute y 1008 (props; striped through **clipPath id "s13scarf"**, L158); giant pink yarn ball at absolute y 920 with thread to the needles |
| L168-185 | fishgramps / Fishing Grandpa | elder | elder/proudTears | hair: gramps; khaki bucket hat with fishing flies (red, gold), hat shifted up 30 px; red plaid shirt under olive fishing vest with 4 pockets | green tackle box at the feet (absolute y 960) (props); fishing rod arcing up to absolute y -20 (above the frame top) with a line down to a big fish at absolute y 540 and water drops (over) |
- Note: the knitgran has no cane and no `cane:false` — her `props` replace the elder cane (castkit L82), same as sheet02's scholar.

### sheet14.mjs — 190 lines, 33,556 B. "SHEET 14 — VILLAINS (original archetypes; faces mostly from the VILLAIN set in faces_villain.mjs)". READ (helpers cut at 300, cast lines at 165 chars).
- L2 imports from castkit only (incl. `bands`, used by the burglar's stripes); L3 TITLE 'Cast sheet 14: Villains'. Header claim checked: 8 of 10 faces are `['villain', …]`; evilqueen and catburglar use the female set.
- **L6 `hp(B, f, dx, dy)`** converts a head-space point to a screen point using the face's rot/sx/sy and the head scale `B.K`, so stick arms can reach hands that a face painter draws (e.g. hands at the chin).
- L7 `rot`; L9 `rope` (ink edge + colour core); L10 colours PURPLE, DARK, ARMOR, ARMOR2, CRIMSON, GLOW.
- **L11 `F` = hand-copied face transforms**: laugh {rot -16, sy 1.03}, scheme {rot 6}, greedy {rot -6}, whisper {rot -10}, gloat {rot -14, sx 1.03}. Checked against faces_villain.mjs (laugh L25, scheme L37, gloat L95, whisper L105, greedy L138): all five values match today, but they are duplicated, so they will drift if a face is retuned. `F.laugh` is defined but never used (the Robot Overlord's arms don't use `hp`).
- Text drawn: one '$' on the swag sack (L102, Arial Black 96px, green).
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L15-41 | darklord / Dark Lord | chad | villain/coldStare | giant horned helm (bone horns with ridges, crown of 5 spikes, cheek guards, nose guard); armour plates in 5 bands, red V emblem | tattered crimson cape with zig-zag hem (behind); both fists resting on a two-hand sword planted point-down (props); spiked pauldrons with 3 spikes each side |
| L44-60 | evilqueen / Evil Queen | lady | female/smug | giant ribbed stand-up collar fanning behind the head (behind, 12 ribs, black + crimson); black widow's-peak hair; tall gold spiked crown with purple gem; purple gown with black V neckline, gold hem band | left fist at waist; dark-orb sceptre raised right (over) with glow |
| L63-75 | railway / Railway Villain | noodle | villain/gloat | towering black top hat with band; curled handlebar moustache (faceTop); swirling black cape (behind); cream shirt, red tie | right hand twirling the moustache, reached with `hp(B, F.gloat, 128, -6)` (over: fist + twirl lines); coil of rope in left hand (props, 3 ellipse loops + hanging end) |
| L78-91 | mobboss / Mob Boss | bigboi | villain/scheme | white fedora tilted -12° with black band; fat cigar with smoke (faceTop); purple pinstripe suit, black shirt, white tie, lapels, pocket square | steepled fingers: both hands placed with `hp(B, F.scheme, ±26, 136)`; white fur stole round the shoulders (props, cloud) |
| L94-105 | burglar / Burglar | standard | villain/greedy | black beanie with turn-up; black domino mask (faceTop, evenodd eye holes) with tied tails; black/white striped shirt (`bands`, 10 stripes) | giant swag sack over the shoulder with patch and '$' (behind); hands rubbing at the chin via `hp(B, F.greedy, ±18, 132/134)`; no props field |
| L108-126 | catburglar / Cat Burglar | lady | female/sassy | long ponytail (headBack); black cat-ear cap; black eye mask (faceTop); black catsuit with zip, purple belt | grappling hook swung up-left on a rope (over, hook at absolute top-262) with motion lines; stolen diamond in the right hand with sparkles (props) |
| L129-135 | henchman / Henchman | brute | villain/sneer | bald with shine and a scar (hat); tiny sunglasses and earpiece with coiled wire (faceTop); black suit, white shirt, tie | left arm at the default hand (`B.hdL`); briefcase handcuffed to the right wrist near the ground (`B.ground - 120`) |
| L138-153 | sorcerer / Evil Sorcerer | elder | villain/maniac | cane:false; tall pointed purple hood curling over (headBack + hat); dark robe (behind) with purple rune stripe (rune glyph paths) and rope belt | green fireball floating over the left hand (props, glow); horned-skull staff from the ground with green fire and glowing eyes (over) |
| L156-174 | swindler / Snake-Oil Swindler | dad | villain/whisper | bowler hat tilted (shifted -22,-10); pencil moustache (faceTop); mustard check suit, red bow tie, buttons | coat flung open on the left (props) showing 9 coloured tonic bottles on 3 shelves; right hand cupped at the mouth via `hp(B, F.whisper, 74, 66)`; coat back panel (behind) |
| L177-189 | robot / Robot Overlord | kid | villain/laugh | steel skull-cap with rivets, ear bolts with red lights, antennae; grey body with control panel (red/yellow/green lights) | red cape (behind); giant mech claw arm out of the back (behind, jointed poles) holding a blue-green world globe at absolute top-486; remote with big red button in the left hand (props) |
- Name clash: `robot` is used in both sheet11 (Robot Butler) and sheet14 (Robot Overlord); `scientist` in sheet06 and sheet11; `monk` in sheet02 and sheet03; `princess` in sheet03 and sheet12; `outlaw` in sheet03 and sheet05; `emperor` in sheet01 and sheet02; `queen` in sheet01 and sheet03; `fisherman` in sheet10 and sheet15. Names are only unique per sheet.

### sheet15.mjs — 149 lines, 24,045 B. "SHEET 15 — MONSTERS (original creatures; MONSTER face set from faces_monster.mjs)". READ (helpers cut at 300, cast lines at 165 chars).
- L2 imports from castkit only; `shade` and `tint` are imported but never used. L3 TITLE 'Cast sheet 15: Monsters'. All 10 faces are `['monster', …]`, as the header says.
- L5 colours FUR, FURL, EARP, BONE, SLIME, WEED, TEAL, TEALL. Helpers: L6 `T` text (optional ink outline via paint-order); L7 `q` quadratic Bezier point; L8 `rib` inked ribbon; L10 `slash` three claw tears with fur showing; L11 `RIPR` + **`rip` — defined but never called (dead)**; L12 `flake` snowflake; L13 `coin`; L14 `ring` points on an ellipse; L16-18 `shag` shaggy fur polygon with tufts pushed outward and down.
- **L19-20 custom head shapes passed as `head:` objects**: `SKULL` {egg -.1, aspect .98, tilt -3, 2 lumps} and `LUMPY` {egg .03, aspect .97, tilt 14, 3 lumps}. Checked: castkit L56 copies `spec.head` to the rig, and char2d `headPts` (L127-128) accepts either a HEADS key string or such an object (`typeof shape === 'string' ? HEADS[shape] : shape`). So a new head shape needs no change to char2d — just an object with egg/aspect/tilt/lumps.
- Text drawn: 'DOOT' (skeleton's trumpet, white with ink outline).
| Line | name / label | form | face | Look | Props / arms |
|---|---|---|---|---|---|
| L24-37 | werewolf / Werewolf | chad | monster/werewolf | tall furry ears with pink insides (hat); red plaid flannel (translucent rects) torn by two claw `slash`es with fur showing, fur at the collar, ragged torn hem | bushy tail (behind); both arms up with clawed hands (props claws, over claw lines) |
| L40-48 | ghost / Chained Ghost | ghost | monster/booo | keepFormDetails:true; floating-sheet form, no hat/details | iron ball (absolute y 830) on a 16-link chain from a wrist shackle at absolute y 354 (chain follows a Bezier via `q`); old lantern with glow and flame on the other side (props); no arms field |
| L51-60 | cyclops / Cyclops | bigboi | monster/cyclops | leopard pelt over one shoulder with spots; rope belt, loincloth flap, pouch | left arm at default hand (`B.hdL`); giant wooden club with steel nail spikes raised right (over) |
| L63-73 | skeleton / Skeleton | noodle | monster/skull | head: SKULL; black suit with ink-bone ribcage (5 rib pairs, spine, vertebrae), red bow tie at the pelvis-ish area | trumpet raised to the mouth at absolute y ~70-124 (over) with 'DOOT' at absolute y 196 and music notes at absolute y -12 to -74 (above the frame top) |
| L76-86 | swamp / Swamp Creature | standard | monster/swamp | weeds hanging from the head (headBack, faceTop); lily-pad hat with pink flower and a little frog; body covered in hanging weed ribbons and mud blobs | cattail on a stalk (props, absolute y 100-640); slime drips (over, absolute y ~590-634) |
| L89-96 | yeti / Yeti | brute | monster/roar | shaggy white fur cloud round the head (headBack, `shag(ring(…))`); little horns, fur tuft (hat) | shaggy white fur body (props, `shag` of a mirrored outline) with fur strokes; 6+ snowflakes around (over); no arms field |
| L99-109 | goblin / Goblin | kid | monster/goblin | crooked stolen gold crown tilted 22° (hat); rope belt sash, ragged zig-zag tunic hem | sack of loot bigger than him (behind, absolute y 500-800) with coins, gold cup and crate; left hand holding the sack mouth (absolute 578), right holding a big coin (absolute 724); coins spilling to the floor (over, absolute y 900-996) |
| L112-123 | patchwork / Patchwork Creature | dad | monster/patchwork | head: LUMPY; one huge sewn-on ear on the left plus a small one on the right (headBack); stitched hair tufts and bolt (hat); quilt body of 7×6 offset coloured patches with inner stitch lines, centre seam with stitches | mismatched arms (right hand reaches to absolute y 800); giant sewing needle held left with thread loop (props) |
| L126-132 | imp / Imp | toddler | monster/demon | belly patch and gold flame emblem | bat wings and arrow-tipped tail (behind, absolute y 770-960); left arm at default hand; pitchfork twice his height from the ground (absolute y 1004 to ~336) (props) |
| L135-148 | fisherman / Sea-Monster Fisherman | elder | monster/blob | cane:false; yellow sou'wester hat (hat); tentacle beard of 5 teal tentacles with suckers (faceTop); yellow slicker with V collar, black toggle clasps, pockets | bent fishing rod (absolute y 70-640) with a catch (fish rotated and scaled 1.7); bucket with a fish poking out at absolute y ~634-704 (props) |

---

## Quick reference for "can I adapt this to my own characters?" (from the files above; no new facts)
- A new character = one spec object `{ name, label, form, coat, face, hair?, head?, hat, headBack, faceTop, details, behind, props, over, arms }` passed to `buildChar(spec, x)` / `renderChar` (castkit L52, L105). Model it on any of the 150 entries above (e.g. sheet11 L123-132 superhero is short and typical).
- Body = pick one of the 14 forms (no free body sizes; `size` is supported by castkit but unused by every sheet). Skin is always white by design (castkit L22-23; sheet10 L1).
- Face = pick one of 108 fixed faces (28 MEMES + 16 female + 16 baby + 12 elder + 12 teen + 12 villain + 12 monster) or add a new painter to a face file; lip-sync shapes = 10 VISEMES and 6 BLINKS in memes2.
- Head shape = 'egg' or any object `{egg, aspect, tilt, lumps}` (sheet15 L19-20 SKULL/LUMPY; char2d headPts L127-128).
- Clothes = either hand-drawn painters (all 150 sheet characters) or one of the 509 catalogue outfits via `outfit`/`outfitPal`/`dress` (castkit L86-92; outfit_lib `dress`). No sheet character uses the catalogue path, so that hook is untested by the sheets.
- Hands that reach face-drawn points: copy sheet14's `hp()` (L6) and a face-transform table like `F` (L11).
- Props anchored to absolute frame y (ground 1010) only line up for the default form height; top-relative coordinates are safer when reusing.

---

## Unsafe / risky / broken (all assigned files)
**Network / keys / installs / file writes / deletes:** none in any assigned file. outfit_lib, outfits_100-500, outfit_cols, memes, memes2, memes3 and sheet01-15 are pure ES modules that build SVG strings; no `fs`, no `fetch`, no `child_process`, no env vars, no API keys, no personal paths.
**Context files (not mine, flagged for the readers who own them):** castsheet.mjs L4 hard-codes `require('/opt/node-tools/node_modules/playwright')` (machine-specific absolute path) and launches headless Chromium to render PNGs; README L5 says playwright is needed.
**Platform / environment assumptions:** fonts by name only — "Arial Black,Arial" (most text), Comic Sans (sheet04 Einstein's E=mc²), Rockwell/Georgia (sheet05 WANTED poster); the '祭' glyph in outfits_400 needs a CJK font; '♪' glyph in memes. Missing fonts fall back silently and change the look. No GPU or Windows assumptions in these files.
**Bugs / dead code:**
- outfit_lib: `dress()` replaces the character's own details/backDetails and leaves a stale `S.behind` (L258); `usekh` and `lei` missing from BACKOK so they vanish in back view (L187); `resolve` turns any ≤2-char string equal to a palette key into a colour (L249); `outfitSpec` named in the header (L4) but defined nowhere in the bundle; global id counter never resets.
- outfits_300: leatherTee (L112) and cardiganTote (L114) misgrouped into 'Uniform and rescue' (G not reset).
- outfit files: many part lists are post-processed with sort/filter/slice/map, so some listed parts are never drawn (details in each outfit section).
- memes: `sick` declares an unused `under`.
- sheet07: judge defines only one front arm; lifeguard ends with dead `[[-1,0]].map(() => '')` (L156). sheet08: aviator and aerobics define only one arm; empty line L165 inside punk's hat. sheet09: `daisy` declared after CAST (hoisted, works). sheet13: empty `txt(…, '', 10)` at L82 (cheer). sheet14: `F.laugh` unused; `F` duplicates face rot/sx/sy by hand (matches today; drifts if faces change). sheet15: `rip`/`RIPR` unused; `shade`, `tint` imported but unused. sheet11: defines its own local `tint` (L10, a colour lookup) with the same name as castkit's `tint` helper (not imported there, so no clash, but easy to confuse).
- Fixed SVG ids that collide if the same character is drawn twice in one SVG (castsheet renames only ids matching `[gc]\d+`): `disco08` (sheet08 L137), `kiltT`, `bagT`, `scarfB`, `kefB`, `kefF`, `fishB` (sheet10), `s13scarf` (sheet13 L158).
- sheet13 `miniHead` fills with `url(#sk)` (or the face's skin id); it relies on that gradient already being in the SVG defs.
- Many props use absolute frame y (ground 1010) and some sit above y 0 (cowboy lasso -150, skeleton notes, fishing rod tips -20, sheet14 claw/globe); castsheet's 210 px row headroom (DY) is what keeps them visible.
- Character `name`s are unique only within a sheet: emperor, fisherman, monk, outlaw, princess, queen, robot and scientist each appear on two sheets.
**Content notes (not bugs):** sheet04 caricatures real historical people (all long dead); sheet10 draws cultural costumes on the same white skin by design; sheets 11, 14 and 15 say their hero/villains/monsters are original designs; outfits_500 swaps a 'CUBS' logo to 'ACES' to avoid a real team name.

---

## Files covered
| File | Status | Note |
|---|---|---|
| V/outfit_lib.mjs (259 lines) | READ IN FULL | |
| V/outfits_100.mjs (128) | READ IN FULL | catalogue extracted mechanically, then checked by reading |
| V/outfits_200.mjs (109) | READ IN FULL | same |
| V/outfits_300.mjs (114) | READ IN FULL | same |
| V/outfits_400.mjs (137) | READ IN FULL | same; rows from L84 on appended after an extractor fix |
| V/outfits_500.mjs (108) | READ IN FULL | same |
| V/memes.mjs (277) | READ IN FULL | |
| V/memes2.mjs (348) | READ IN FULL | |
| V/memes3.mjs (7) | READ IN FULL | |
| V/sheets/sheet01-15.mjs (2,691 lines total) | READ | every line read, but long geometry lines cut at 165-420 characters (width stated in each sheet's heading); what was cut is coordinate/point lists. Text strings, fixed ids and special calls were checked in full with grep. |
| V/outfit_cols.mjs (8) | VIEWED (context) | read in full because outfits_200-500 import it |
| V/castkit.mjs | VIEWED (context) | L1-32, L39, L45-104 only; owned by another reader |
| V/char2d.mjs | VIEWED (context) | brush L107-116, inkRing L88, headPts L127-134 only; owned by another reader |
| V/faces_teen.mjs, faces_villain.mjs, faces_monster.mjs | VIEWED (context) | key lists, plus villain rot/sx/sy for laugh/scheme/greedy/whisper/gloat |
| V/castsheet.mjs | VIEWED (context) | for the render path, id renaming and the playwright path; owned by another reader |
| Everything else in the bundle | SKIPPED | not assigned |
Helper scripts (outside the bundle, run with `python3 -I`): /tmp/r09b/cat.py, /tmp/r09b/cast.py, /tmp/r09b/cast2.py; output /tmp/r09b/cast_all.txt. Nothing in the bundle was run or modified.
