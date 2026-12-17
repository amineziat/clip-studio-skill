// SET P2 OFFICE (expert-nonsense, rough board 2026-12-17): the Researcher's university office, late afternoon. Origin x 100.
// Room x 97..103, y 0..5.2, ceiling 2.9. Venetian blinds on the WEST wall: light B, a low gold sun #ffcf86 through the slats (stripes on everyone).
// Steel desk facing the camera side (-Y) with the typewriter, rotary phone, mug, stacked journals; the hero props: the thin magazine "GAME MATH",
// the brass name plate "DR. FOX", the long resume page (state "resume" 0..1 unrolls it over the desk edge to the floor).
// Small chalkboard on the EAST wall (the coaching board): state "circle" 0..1 draws the chalk circle of arrows live, "word" 0..1 writes FLUMMOXIMATION,
// "zero" 0..1 chalks the big 0. Wall clock on the north wall (60 minutes). Avocado filing cabinet, diplomas, a bookshelf, a desk fan.
import { makeDetail } from './detail70.js';
import { makeHeroes } from './hero70.js';
import { makeKit, PAL } from './kit70.js';
import { makeProps } from './props70.js';
export const OFF = { O: 100, desk: [100, 2.7], board: { x: 102.97, y: 2.4, z: 1.55, w: 1.8, h: 1.05 }, clock: [100.9, 5.17, 2.25], mag: [99.75, 2.45, .765], plate: [100.25, 2.42, .765], resume: [100.55, 2.5, .765] };


// ---- set dressing (DENSITY_RULES): a professor's office that is lived in. Clusters: the desk, the north wall of books, the filing corner,
// the window wall, the board wall. Period: rotary phone, typewriter, desk fan, smoking ashtray, avocado filing cabinets, a wall calendar for 1970.
// Humour: a sticky note on the cork board "BIG WORDS = BIG APPLAUSE", a trophy "MOST CITED 1969" on the shelf. Paths kept clear: the researcher's
// walk from behind the desk (100.35, 3.4) to the board (102.4, 2.05), the actor south of the desk (99.0..102, y 1.8..3.1), the cameras y < 1.6.
function dressOffice(K, D, THREE) {
  const { P, mat, rbox, lathe } = D, O = OFF.O, DK = OFF.desk, Z = .76;
  // the desk top
  P.deskLamp(DK[0] - .62, DK[1] + .3, Z, 200); P.penCup(DK[0] - .08, DK[1] + .3, Z); P.ashtray(DK[0] + .12, DK[1] + .3, Z, true); P.tray(DK[0] + .08, DK[1] + .04, Z, null, 5);
  P.bookStack(DK[0] + .74, DK[1] + .02, Z, 4); P.stapler(DK[0] + .2, DK[1] - .12, Z); P.pencil(DK[0] - .02, DK[1] - .22, Z); P.pen(DK[0] + .02, DK[1] - .19, Z);
  P.rolodex(DK[0] - .3, DK[1] - .2, Z); P.papers(DK[0] - .5, DK[1] + .32, Z + .12, 3); P.clipboard(DK[0] + .42, DK[1] + .06, Z);
  K.F.chair(99.45, 3.55, 15, '#4a3a30', null, {});                       // his chair, pushed back to the left (he stands to coach)
  P.trashCan(98.95, 2.95); P.paperBall(98.75, 2.75); P.paperBall(99.15, 3.25); P.paperBall(98.7, 3.15); P.briefcase(98.9, 3.95, 0, 30);
  // the north wall: two bookshelves, the trophy, the journals on the floor, a framed print
  P.bookshelf(O - 1.55, 4.98, 0, 1.2, 2.1); P.bookshelf(O - 2.55, 4.98, 0, .7, 1.7);
  { const g = K.grp(O - 1.3, 4.9, 2.1, 0, 'trophy'); lathe([[0, 0], [.05, 0], [.05, .03], [.015, .05], [.015, .1], [.06, .16], [.065, .2], [0, .19]], mat('#d8a84a', { metalness: .6, roughness: .3 }), 'trophy_cup', 'metal', [0, 0, 0], g, 18);
    K.decal(0, -.06, .015, .09, .025, K.sign(['MOST CITED 1969'], 256, 70, { bg: '#2a1a1f', ink: '#d8a84a', px: 34 }), 0, 'trophy_plate', g); D.TALLY.add('trophy'); }
  P.bookStack(97.75, 4.55, 0, 7); P.bookStack(98.05, 4.6, 0, 5); P.papers(98.3, 4.4, 0, 5); P.frameArt(O - .55, 5.18, 1.75, 0, .42, .55, 11);
  // the filing corner: two avocado cabinets with a globe, a spider plant and a tray of files on top
  P.cabinet(O + 2.55, 4.78, 0); P.cabinet(O + 2.05, 4.78, 0, PAL.avocado, null, 3); P.globe(O + 2.55, 4.78, 1.32); P.plant(O + 2.02, 4.8, 1.32, 'spider', .6); P.folder(O + 2.1, 4.7, 1.32);
  P.plant(O + 1.45, 4.85, 0, 'rubber', 1.1); P.umbrella(O + 2.85, 4.2, 14); P.coatRack(97.4, 4.75, null, ['#6a5a48', '#4a3a30']); P.hat(97.4, 4.75, 1.62, '#4a4038');   /* in the far corner: the cameras look in from the south */
  // the window wall: radiator under the blinds, plants on the sill
  P.radiator(O - 2.9, 2.6, 90, 1.6); P.plant(O - 2.9, 1.55, .9, 'spider', .55); P.plant(O - 2.9, 3.7, .9, 'fern', .55); P.mug(O - 2.9, 3.3, .9, '#c8622a');
  // the board wall: cork board with notes, the calendar, a switch; the north wall vent; a sconce
  P.bulletin(O + 2.97, 4.35, 1.55, -90, .9, .7); K.decal(O + 2.94, 4.25, 1.52, .2, .2, K.sign(['BIG WORDS', '= BIG', 'APPLAUSE'], 200, 200, { bg: '#f6e27a', ink: '#2a1a1f', px: 30 }), -90, 'sticky_note');
  P.calendar(O + 2.97, 1.0, 1.55, -90); P.switchPlate(O + 2.98, .5, 1.2, -90); P.vent(O + 1.5, 5.18, 2.6, 0); P.sconce(O - 2.98, .7, 1.9, 90);
  // more of the room: a wall shelf of journals over the calendar, file boxes stacked under the cork board, a woven rug under the desk,
  // a side table by the window with a percolator and cups, a second framed print, a pennant, journals piled on the radiator end
  { const g = K.grp(O + 2.84, .95, 1.95, -90, 'wall_shelf'); rbox(-.5, .5, -.13, .13, 0, .025, .004, K.M.walnut, 'shelf_board', 'wood', g); for (const s2 of [-1, 1]) K.bar([s2 * .4, .1, 0], [s2 * .4, .1, -.15], .01, K.M.brass, 'shelf_bracket', 'metal', g); P.bookRow(-.48, .3, 0, .025, g, { h: .24 }); P.bookStack(.4, 0, .025, 3, g); D.TALLY.add('wall_shelf'); }
  for (const [x, y, n] of [[O + 2.62, 3.95, 3], [O + 2.6, 3.4, 2]]) for (let i = 0; i < n; i++) { const g = K.grp(x + K.rr(-.03, .03), y, i * .3, K.rr(-6, 6), 'file_box'); rbox(-.22, .22, -.17, .17, 0, .29, .01, mat('#b8935e'), 'file_box', 'plaster', g); K.decal(0, -.172, .17, .2, .08, K.sign(['FILES ' + (1966 + i + n)], 256, 100, { bg: '#f4efe2', px: 40 }), 0, 'box_label', g); if (i === n - 1) P.papers(0, 0, .29, 4, g); D.TALLY.add('file_box'); }
  { const rug = K.cnv(256, 256, (g, w, h) => { g.fillStyle = '#8a4a2a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d0a23a'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28); g.strokeStyle = '#2f6a6c'; g.lineWidth = 5; g.strokeRect(30, 30, w - 60, h - 60); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#d0a23a' : '#c8622a'; g.beginPath(); g.moveTo(w / 2, 50 + i * 28); g.lineTo(w / 2 + 30, 64 + i * 28); g.lineTo(w / 2, 78 + i * 28); g.lineTo(w / 2 - 30, 64 + i * 28); g.fill(); } for (let i = 0; i < 2000; i++) { g.fillStyle = `rgba(${K.rr() > .5 ? '255,220,160' : '40,20,10'},.08)`; g.fillRect(K.rr(0, w), K.rr(0, h), 2, 2); } }, false);
    const m = K.add(new THREE.PlaneGeometry(2.6, 2.0), K.toon('#ffffff', { map: rug }), 'woven_rug', 'cloth', K.V(O, 2.9, .006), K.scene, false); m.rotation.x = -Math.PI / 2; D.TALLY.add('rug'); }
  { const g = K.grp(O - 2.65, 4.3, 0, 90, 'side_table'); rbox(-.25, .25, -.2, .2, .62, .66, .01, K.M.walnut, 'side_table_top', 'wood', g); for (const a of [-1, 1]) for (const b of [-1, 1]) K.bar([a * .2, b * .15, 0], [a * .2, b * .15, .62], .014, K.M.walnut, 'side_table_leg', 'wood', g);
    K.cyl(-.08, 0, .66, .92, .06, K.M.chrome, 'percolator', 'metal', g, .05); P.mug(.08, -.05, .66, '#d0a23a', g); P.mug(.14, .08, .66, '#2f8f95', g); P.sugar(.0, .12, .66, g); D.TALLY.add('side_table'); D.TALLY.add('percolator'); }
  P.frameArt(O + 1.05, 5.18, 1.15, 0, .32, .26, 21); P.frameArt(O + 2.98, 2.4, 2.55, -90, .56, .34, 6);   // seed 6: landscape over the board
  K.decal(O - 2.98, 4.6, 1.9, .5, .2, K.sign(['GO STATE'], 300, 110, { bg: '#2f6a6c', ink: '#f2e6c8', px: 54 }), 90, 'pennant'); D.TALLY.add('pennant');
  P.bookStack(O - 2.85, 1.0, 0, 6); P.bookStack(O - 2.8, 1.25, 0, 4); P.ashStand(O - 2.6, .45);
  P.litter(98.9, 3.1, .45, 22); P.litter(97.6, 2.4, .5, 14); P.litter(102.4, 4.4, .4, 12); P.litter(O - 2.6, .5, .25, 10);
  { const g = K.scene.getObjectByName('bulletin_board'); if (g) P.pinNotes(g, .85, .65, 8); }
  for (let i = 0; i < 6; i++) P.book(O - 2.9, 2.0 + i * .16, .93, .04, .22, .16, ['#8a3a2a', '#2f6a6c', '#d0a23a', '#4a3a30', '#c8622a', '#66742e'][i], 90, true);   // journals left on the radiator
  P.bookshelf(O + .5, 4.98, 0, 1.1, .95); P.bookshelf(O + 2.84, 3.2, -90, .9, .5, null, { shelves: 1 }); P.bookStack(O + .2, 4.9, .95, 4); P.vase(O + .85, 4.95, .95); P.litter(O + 1.6, 4.6, .4, 16);
  P.litter(O, 1.4, .9, 26);
  D.TALLY.report('office', K.scene);
}

export async function build(THREE, scene, film, ctx) {
  const pl = ctx.place || {}, K = makeKit(THREE, scene, ctx, 31), { box, bar, cyl, F, M, TEX, TM, V, decal, sign, room, point } = K, O = OFF.O;
  K.hideSky();
  makeDetail(K, THREE).tileCeiling({ name: 'office', x0: O - 3, x1: O + 3, y0: 0, y1: 5.2, h: 2.9, tone: '#ece3cc', troffers: [[O - 1.8, 1.2], [O + 1.8, 3.9]], deadTube: 9, missing: 0, seed: 31 });   // the ceiling's real parts (density gates: the top third)
  { const DT = makeDetail(K, THREE); DT.wallTrim({ axis: 'y', at: O + 3, side: -1, a0: .05, a1: 5.15, col: '#e2d2b0' }); DT.wallTrim({ axis: 'y', at: O - 3, side: 1, a0: .05, a1: 5.15, col: '#e2d2b0' }); }   // wall trim: wainscot, chair rail, baseboard (density gates: the walls)
  room({ x0: O - 3, x1: O + 3, y0: 0, y1: 5.2, h: 2.9, floor: TM(TEX.lino('#b9a77a', '#8f7d52'), '#ffffff', 1.2), walls: { all: TM(TEX.plaster('#e9dcc0'), '#ffffff', 2), n: TM(TEX.panels(PAL.walnutL), '#ffffff', 1.4) }, ceil: TM(TEX.plaster('#f2ead8'), '#ffffff', 2) });
  box(O - 3, O + 3, 5.16, 5.2, 0, .12, ctx.toon(PAL.walnutD), 'skirting', 'wood', scene, false);
  // the west window with venetian blinds (the sun comes through it)
  const ww = scene.getObjectByName('wall_w'); if (ww) scene.remove(ww);
  const wp = TM(TEX.plaster('#e9dcc0'), '#ffffff', 2); box(O - 3.12, O - 3, 0, 1.2, 0, 2.9, wp, 'wall_w_a', 'plaster', scene, false); box(O - 3.12, O - 3, 4.0, 5.2, 0, 2.9, wp, 'wall_w_b', 'plaster', scene, false); box(O - 3.12, O - 3, 1.2, 4.0, 0, .9, wp, 'wall_w_sill', 'plaster', scene, false); box(O - 3.12, O - 3, 1.2, 4.0, 2.5, 2.9, wp, 'wall_w_head', 'plaster', scene, false);
  F.blinds(O - 3.02, 2.6, .9, 90, 2.8, 1.6);
  // outside: a warm sky card beyond the window
  { const sky = K.cnv(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f6b46a'); gr.addColorStop(1, '#ffe2a8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#6a7a4a'; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(i * 36 + 10, h * .85, 30, 0, 7); g.fill(); } }, false);
    const m = K.add(new THREE.PlaneGeometry(4, 2.4), K.basic('#ffffff', { map: sky, toneMapped: false }), 'window_sky', 'lamp', V(O - 3.6, 2.6, 1.7), scene, false); m.rotation.y = Math.PI / 2; }
  // desk + desk things
  const D = OFF.desk, HERO = makeHeroes(K, THREE); HERO.tankerDesk(D[0], D[1], 180, 1.6, .8);   // front toward the room's north side? the researcher sits north of it, so the drawers face him: yaw 180
  F.typewriter(D[0] - .45, D[1] + .12, .76, 180); F.phone(D[0] + .62, D[1] + .2, .76, 200, PAL.mustard); F.mug(D[0] + .35, D[1] + .28, .76, PAL.orange); F.books(D[0] - .7, D[1] + .3, .76, 90, 5);
  // HERO: the thin magazine GAME MATH (one sheet thick)
  const mag = K.grp(OFF.mag[0], OFF.mag[1], OFF.mag[2], 8, 'magazine_game_math'); box(-.105, .105, -.14, .14, 0, .004, K.toon('#ffffff', { map: sign(['GAME', 'MATH'], 256, 340, { bg: PAL.teal, ink: '#f6f3ea', px: 64, after: (g, w, h) => { g.fillStyle = PAL.mustard; g.beginPath(); g.arc(w / 2, h * .78, 34, 0, 7); g.fill(); g.fillStyle = PAL.ink; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.fillText('VOL. 1', w / 2, h * .95); } }) }), 'magazine_cover', 'plaster', mag);
  // HERO: the brass desk name plate DR. FOX
  const plate = HERO.namePlate(OFF.plate[0], OFF.plate[1], OFF.plate[2], 0);   // faces the visitor's side (-Y, the camera)
  // HERO: the resume page, unrolls over the front edge of the desk to the floor (state resume 0..1)
  const resume = HERO.fanfoldResume(OFF.resume[0], OFF.resume[1], OFF.resume[2], { edge: OFF.resume[1] - 2.3, drop: OFF.resume[2] });   // fanfold computer paper: the stack, over the desk edge, piling on the floor
  // filing cabinet, bookshelf with journals, diplomas, desk lamp, fan, coat stand
  const dip = K.cnv(256, 200, (g, w, h) => { g.fillStyle = '#f6efd8'; g.fillRect(0, 0, w, h); g.strokeStyle = PAL.brass; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = PAL.ink; g.font = 'bold 22px serif'; g.textAlign = 'center'; g.fillText('DIPLOMA', w / 2, 60); g.fillRect(50, 90, w - 100, 5); g.fillRect(70, 112, w - 140, 5); g.fillStyle = '#c8622a'; g.beginPath(); g.arc(w - 60, h - 50, 18, 0, 7); g.fill(); }, false);
  for (const [x, z] of [[O + .2, 1.95], [O + .85, 1.95], [O + .52, 1.45]]) F.frame(x, 5.18, z, 0, .48, .37, dip);
  { const g = K.grp(D[0] - .74, D[1] - .26, .76, 150, 'desk_fan'); cyl(0, 0, 0, .03, .08, M.black, 'fan_base', 'metal', g); bar([0, 0, .03], [0, 0, .22], .01, M.chrome, 'fan_stem', 'metal', g); const cage = K.add(new THREE.TorusGeometry(.12, .008, 6, 24), M.chrome, 'fan_cage', 'metal', V(0, -.02, .28), g); }
  // the coaching chalkboard on the EAST wall (faces west, -X): redrawn live
  const B = OFF.board; const wb = F.wallBoard(B.x, B.y, B.z, -90, B.w, B.h, null);
  const drawBoard = (circle, word, zero) => { const c0 = wb.tex.userData.canvas, g0 = c0.getContext('2d'); const fresh = K.boardTex((g, W, H, C) => {   // seeded slate + grained chalk layer: a redraw changes only the new strokes
    if (circle > 0) { const N = Math.round(circle * 64), pts = []; for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + i / 64 * 6.1; pts.push([W * .2 + Math.cos(a) * 200, H * .56 + Math.sin(a) * 200]); } C.line(g, pts, 10); if (circle >= 1) { for (const a of [0, 2.1, 4.2]) C.arrowHead(g, W * .2 + Math.cos(a) * 200, H * .56 + Math.sin(a) * 200, a + Math.PI / 2, 34, 10); } }
    if (word > 0) { const t = 'FLUMMOXIMATION', n = Math.round(word * t.length); g.font = `bold 86px "DejaVu Sans", "Liberation Sans", Arial, sans-serif`; const px = Math.min(86, 86 * W * .52 / g.measureText(t).width), w1 = g.measureText(t).width * px / 86;   // fitted to the board: the whole word sits inside the frame (CB: text cut off)
      C.text(g, t.slice(0, n), W * .67 - w1 / 2, H * .2, px, -.02); if (word >= 1) C.line(g, [[W * .67 - w1 / 2, H * .3], [W * .67 + w1 / 2, H * .29]], 7); }
    if (zero > 0) { const N = Math.round(zero * 60), pts = []; for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + i / 60 * 6.283; pts.push([W * .67 + Math.cos(a) * 100, H * .6 + Math.sin(a) * 145]); } C.line(g, pts, 14); if (zero >= 1) C.line(g, [[W * .57, H * .86], [W * .77, H * .86]], 10); }
    }); g0.drawImage(fresh.userData.canvas, 0, 0); fresh.dispose(); wb.tex.needsUpdate = true; };
  dressOffice(K, makeProps(K, THREE, ctx), THREE);
  const clock = F.clock(OFF.clock[0], OFF.clock[1], OFF.clock[2], 0, .2);
  // ceiling lamp (warm, low) + the sun through the blinds
  F.lampShade(O, 2.6, 2.4); point([O, 2.6, 2.2], '#ffd9a0', 3, 8, false, 'office_lamp');
  point([O + 1.5, 1, 2.2], '#ffe7c4', 4, 9, false, 'office_fill');
  K.aimSun([O, 2.6, .8], [-8, .6, 2.6], 6, 2.6, '#ffcf86');
  const stateAt = K.states(pl, { circle: 0, word: 0, zero: 0, resume: 0, plate: 0, mag: 0 }); let last = '', lastRes = -1;
  const update = (f, t) => { const s = stateAt(f), key = [s.circle, s.word, s.zero].map(v => v.toFixed(3)).join('|'); if (key !== last) { last = key; drawBoard(s.circle, s.word, s.zero); }
    if (s.resume !== lastRes) { lastRes = s.resume; resume.set(s.resume); }   // unrolls over the desk's front edge (camera side) and piles on the floor
    plate.position.copy(V(OFF.plate[0], OFF.plate[1] - .07 * s.plate, OFF.plate[2])); clock.set(4 * 60 + 15 + (s.clockspin || 0), (t * 60) % 60); };   // the plate slides to the desk edge, never off it
  update(0, 0);
  return { update, anchors: { board: [B.x - .05, B.y, B.z], clock: [OFF.clock[0], OFF.clock[1] - .05, OFF.clock[2]], magazine: OFF.mag, plate: OFF.plate, resume: [OFF.resume[0], OFF.resume[1] - .3, .5] } };
}
