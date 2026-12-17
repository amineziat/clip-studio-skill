// dress70.js: set dressing for the tape room, the classroom, the studio kitchen and the living room (DENSITY_RULES: 30+ kinds, 600+ objects
// per place, clusters of big, medium and small; 3 period details + 1-2 humour touches each). Every function keeps the paths where people stand,
// sit and walk clear, and keeps the camera stations of build_film.py free (listed per place).
import { makeProps } from './props70.js';
import { PAL } from './kit70.js';

const filmCans = (K, D, x, y, z, n, parent) => { const g = K.grp(x, y, z, K.rr(0, 360), 'film_cans', parent); for (let i = 0; i < n; i++) { const r = K.rr(.16, .19); K.cyl(K.rr(-.015, .015), K.rr(-.015, .015), i * .035, i * .035 + .032, r, D.mat(i % 3 ? '#8a9298' : '#c8a050', { metalness: .55, roughness: .35 }), 'film_can', 'metal', g, r, 26); D.TALLY.add('film_can'); }
  K.decal(0, 0, n * .035 + .001, .14, .05, K.sign(['LECTURE 1970'], 256, 90, { bg: '#f4efe2', px: 34 }), 0, 'can_label', g).parent.rotation.x = -Math.PI / 2; return g; };
const tapeBox = (K, D, x, y, z, yaw, label, parent) => { const g = K.grp(x, y, z, yaw, 'tape_box', parent); D.rbox(-.1, .1, -.02, .02, 0, .2, .004, D.mat('#e8e0cc'), 'tape_box', 'plaster', g); K.decal(0, -.021, .1, .17, .16, K.sign(label, 200, 190, { bg: '#f6efd8', ink: '#2a1a1f', px: 26, border: '#c8622a', bw: 6 }), 0, 'tape_label', g); D.TALLY.add('tape_box'); return g; };
const fluoro = (K, D, x, y, z, yaw, on, parent) => { const g = K.grp(x, y, z, yaw, 'fluorescent_fixture', parent); D.rbox(-.62, .62, -.15, .15, -.05, 0, .01, D.mat('#e8e4d8'), 'fixture_body', 'metal', g); for (const s of [-1, 1]) K.bar([-.58, s * .06, -.06], [.58, s * .06, -.06], .016, on ? K.basic('#f4fbff') : D.mat('#c8ccd0'), 'tube', 'lamp', g); D.TALLY.add('fluorescent_fixture'); return g; };
const wallShelf = (K, D, x, y, z, yaw, w, parent) => { const g = K.grp(x, y, z, yaw, 'wall_shelf', parent); D.rbox(-w / 2, w / 2, -.13, .13, 0, .025, .004, K.M.walnut, 'shelf_board', 'wood', g); for (const s of [-1, 1]) K.bar([s * (w / 2 - .1), .1, 0], [s * (w / 2 - .1), .1, -.15], .01, K.M.brass, 'shelf_bracket', 'metal', g); D.TALLY.add('wall_shelf'); return g; };

// ---------------- TAPE ROOM (x 197..203, y 0..6.4): seats rows y 3.7 / 2.6, x 198.3..201.5; cameras x 199.9..202.7, y 3.0..4.6 ----------------
export function dressTape(K, THREE, ctx, film, TAPE) {
  const D = makeProps(K, THREE, ctx), { P } = D, O = TAPE.O, R = TAPE.recorder;
  // seats in use (any act within .35 m): coats and briefcases there, programs, papers and coffee on the empty ones
  const taken = new Set(); for (const a of (film.acts || [])) { const p = a.pos; if (!p || p[0] < 197 || p[0] > 203) continue; for (const y of TAPE.rows) for (const x of TAPE.seats) if (Math.abs(p[0] - x) < .35 && Math.abs(p[1] - y - .2) < .3) taken.add(x + ',' + y); }
  for (const y of TAPE.rows) for (const x of TAPE.seats) { if (taken.has(x + ',' + y)) { if (K.rr() < .5) P.coatOnChair(x, y, 180, ['#5a4a3a', '#3a4a5a', '#6a5a48'][Math.floor(K.rr(0, 3))]); if (K.rr() < .5) P.cupSaucer(x + .3, y - .1, 0); continue; }
    const r = K.rr(); if (r < .35) P.papers(x, y, .442, 4); else if (r < .6) P.hat(x, y, .44, '#4a4038'); else if (r < .8) P.clipboard(x, y, .442); else P.cupSaucer(x, y, .44); }
  P.briefcase(198.0, 4.1, 0, 20); P.briefcase(199.5, 2.35, 0, -10); P.umbrella(197.4, 2.0, 12);
  // the recorder table: film cans, tape boxes (one says DO NOT ERASE), a slide carousel, a lamp; cable to the TV
  filmCans(K, D, R[0] - .3, R[1] + .18, .74, 3); tapeBox(K, D, R[0] + .32, R[1] + .2, .74, -15, ['DR. FOX', 'DO NOT', 'ERASE'], null); tapeBox(K, D, R[0] + .4, R[1] + .02, .74, 10, ['SEMINAR', 'NO. 4'], null);
  P.deskLamp(R[0] - .38, R[1] - .2, .74, 160); P.cable([[R[0] - .1, R[1] + .25, .01], [R[0] - .6, R[1] + .4, .01], [TAPE.tv[0] + .3, TAPE.tv[1] + .3, .01]], null);
  filmCans(K, D, R[0] + .75, R[1] + .35, 0, 5); filmCans(K, D, R[0] + 1.1, R[1] + .5, 0, 3); for (let i = 0; i < 3; i++) tapeBox(K, D, R[0] + .7 + i * .21, 6.25, 0, 0, ['REEL ' + (i + 7)], null);
  // the north wall: a bookcase, a cork board with notes, a framed print, a projector screen rolled up, the exit sign over the door
  P.bookshelf(198.2, 6.24, 0, 1.2, 1.9); P.cabinet(197.35, 6.0, 0, '#6a7480'); P.globe(197.35, 6.0, 1.32);
  { const b = P.bulletin(199.3, 6.37, 1.55, 0, .9, .65); P.pinNotes(b, .85, .6, 7); }
  K.decal(199.3, 6.34, 1.95, .7, .15, K.sign(['QUIET: GENIUS AT WORK'], 512, 110, { bg: '#f6e27a', ink: '#2a1a1f', px: 52 }), 0, 'quiet_sign'); D.TALLY.add('sign');
  P.exitSign(202.4, 6.38, 2.35, 0); P.switchPlate(202.95, 5.6, 1.2, -90); P.vent(200, 6.38, 2.5, 0, .6, .25); P.extinguisher(202.85, 5.9, -90); P.calendar(202.97, 4.9, 1.6, -90);
  // the west window wall: radiator under the blinds, a plant, a coat rack in the corner, an ash stand
  P.radiator(197.12, 3.2, 90, 1.4); P.plant(197.15, 2.6, .9, 'spider', .55); P.mug(197.15, 3.6, .9, '#2f8f95'); P.coatRack(198.3, .4, null, ['#3a3a40', '#6a5a48']); P.bookshelf(197.16, 1.15, 90, 1.0, 1.9, null, { objects: true }); P.ashStand(197.5, 4.8); P.ashStand(202.2, 2.2);
  // the coffee corner (south-east): cups, saucers, sugar, donuts on the table; the urn; a trash can of cups
  P.cupStack(202.05, 1.05, .74, 6); P.saucerStack(202.55, 1.3, .74, 6); P.sugar(202.45, 1.05, .74); P.donuts(202.15, 1.35, .74); P.trashCan(202.75, .5); P.urn(201.4, .3, 0);
  // ceiling: two fluorescent fixtures, switched off (the room is lit by the TV)
  fluoro(K, D, 199, 2.4, 2.8, 0, false); fluoro(K, D, 201, 4.4, 2.8, 0, false);
  // the floor after an evening of tapes: butts, matchbooks, scraps; cups by the chair legs
  P.litter(199.9, 3.2, 1.2, 50); P.litter(199.9, 1.5, 1.2, 30); P.litter(201.0, 5.6, .6, 20); P.litter(197.8, 5.2, .6, 16); for (const x of [198.7, 199.5, 201.1]) P.cupSaucer(x, 3.35, 0);
  for (let i = 0; i < 4; i++) P.bookStack(197.4 + i * .3, 5.65, 0, 3 + i);
  P.knickKnacks(198.2, 6.15, 1.72, 6); P.candyDish(R[0] + .05, R[1] + .25, .74, 10); P.fruitBowl(202.35, 1.45, .74, 7);
  for (const y of TAPE.rows) for (const x of TAPE.seats) P.litter(x, y - .3, .25, 7);
  D.TALLY.report('tape room', K.scene);
}

// ---------------- CLASSROOM (x 296..304, y 0..8): desks rows y 4.9/3.7/2.5 at x 297.6/298.9/301.1/302.4; aisle x 299.6..300.6; front y 5.8..7 ----------------
export function dressClass(K, THREE, ctx, film, CLASS) {
  const D = makeProps(K, THREE, ctx), { P, mat, rbox } = D, O = CLASS.O;
  for (const y of CLASS.rows) for (const x of CLASS.seats) { const g = P.schoolDesk(x, y + .68, 0); if (y > 3) { P.mug(.18, .05, .735, ['#c8622a', '#2f8f95', '#d0a23a', '#8a9a44'][Math.floor(K.rr(0, 4))], g); P.papers(-.08, 0, .735, 3, g); P.pencil(.0, .14, .736, g); } else { P.book(0, 0, .735, .03, .24, .18, '#8a3a2a', 10, true, g); } }
  // the front: the teacher's desk (more on it), a pull-down map over the board, an alphabet strip, the flag, a pencil sharpener
  const T = [O - 2.2, 6.6, .76]; P.papers(T[0] - .2, T[1] - .05, T[2], 6); P.penCup(T[0] + .55, T[1] + .2, T[2]); P.bookStack(T[0] - .55, T[1] - .15, T[2], 3); P.stapler(T[0] + .1, T[1] - .2, T[2]); P.nameTent(T[0], T[1] - .28, T[2], 'MRS. GRANT', 0); P.trashCan(T[0] + .95, 6.9);
  { const g = K.grp(O - .9, 7.96, 2.55, 0, 'pull_down_map'); K.cyl(-.8, 0, 0, .05, .035, K.M.brass, 'map_roller', 'metal', g); g.children[0].rotation.set(0, 0, Math.PI / 2); g.children[0].position.copy(K.V(0, 0, .02));
    K.decal(0, -.06, -.32, 1.5, .62, K.cnv(512, 220, (c, w, h) => { c.fillStyle = '#9ad0e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#d0b86a'; for (const [x, y, r] of [[120, 90, 70], [180, 150, 40], [300, 80, 55], [360, 130, 60], [430, 90, 35]]) { c.beginPath(); c.ellipse(x, y, r, r * .7, .4, 0, 7); c.fill(); } c.strokeStyle = 'rgba(40,60,80,.4)'; for (let x = 0; x < w; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } }, false), 0, 'map_sheet', g); D.TALLY.add('pull_down_map'); }
  K.decal(O, 7.97, 2.95, 7.4, .2, K.cnv(1024, 28, (c, w, h) => { const L = 'AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz'; for (let i = 0; i < 26; i++) { c.fillStyle = i % 2 ? '#f6efd8' : '#f4e2b0'; c.fillRect(i * w / 26, 0, w / 26 - 2, h); c.fillStyle = '#2a1a1f'; c.font = 'bold 20px serif'; c.fillText(L.slice(i * 2, i * 2 + 2), i * w / 26 + 8, 21); } }, false), 0, 'alphabet_strip'); D.TALLY.add('alphabet_strip');
  P.flag(O + 3.55, 7.6, 200, 'us'); P.bookshelf(O - 3.3, 7.82, 0, .9, 1.9, null, { objects: true }); P.knickKnacks(O + 3.7, 6.3, 1.62, 6); { const g = K.grp(O - 3.97, 6.9, 1.2, 90, 'pencil_sharpener'); rbox(-.04, .04, -.08, 0, -.05, .05, .01, K.M.chrome, 'sharpener_body', 'metal', g); K.bar([.04, -.05, 0], [.1, -.06, -.04], .006, K.M.chrome, 'sharpener_crank', 'metal', g); D.TALLY.add('pencil_sharpener'); }
  // the east wall: a bookcase, the cork board of kids' drawings (one says MY TEACHER IS A GENIUS), the clock already there
  P.bookshelf(O + 3.82, 6.3, -90, 1.4, 1.6, null, { objects: true }); P.cabinet(O + 3.65, 5.2, -90, '#8a9a44', null, 3); P.globe(O + 3.65, 5.2, 1.32);
  { const b = P.bulletin(O + 3.97, 2.9, 1.6, -90, 1.6, .9); P.pinNotes(b, 1.5, .85, 6); const art = K.cnv(160, 128, (c, w, h) => { c.fillStyle = '#fbf8ef'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a6ac8'; c.lineWidth = 4; c.beginPath(); c.arc(80, 50, 22, 0, 7); c.stroke(); c.beginPath(); c.moveTo(80, 72); c.lineTo(80, 105); c.moveTo(55, 85); c.lineTo(105, 85); c.stroke(); c.fillStyle = '#c8322c'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.fillText('MY TEACHER IS', 80, 14); c.fillText('A GENIUS', 80, 124); }, false);
    K.decal(.35, -.032, .05, .3, .24, art, 0, 'kid_drawing', b); for (const [x, z, s] of [[-.5, .15, 3], [-.15, -.2, 8], [.62, -.18, 14]]) K.decal(x, -.032, z, .24, .19, D.paint(s, [PAL.cream, PAL.orange, PAL.mustard, PAL.teal]), 0, 'kid_drawing', b); D.TALLY.add('kid_drawing', 4); }
  P.chalkLedge(O - 1.6, O + 1.6, 7.86, 1.12, 26);
  for (const y of CLASS.rows) for (const x of CLASS.seats) P.litter(x, y + .62, .16, 6, null, .736);
  // the window wall: radiators under the three windows, plants and a fish tank on the sills
  for (const y of [1.5, 3.8, 6.1]) { P.radiator(O - 3.88, y, 90, 1.2); P.plant(O - 3.92, y - .45, .9, K.rr() > .5 ? 'spider' : 'fern', .5); }
  { const g = K.grp(O - 3.85, 3.4, .9, 90, 'fish_tank'); K.box(-.22, .22, -.12, .12, 0, .28, mat('#9fd8e8', { transparent: true, opacity: .45 }), 'tank_glass', 'glass', g); K.box(-.21, .21, -.11, .11, 0, .03, mat('#d0b86a'), 'tank_gravel', 'stone', g); for (let i = 0; i < 3; i++) D.sphere([K.rr(-.15, .15), 0, K.rr(.1, .22)], .018, mat('#f08a2a'), 'goldfish', 'plaster', g, [1.6, .6, 1]); D.TALLY.add('fish_tank'); D.TALLY.add('goldfish', 3); }
  // the back (south) wall behind the rows: coat hooks with the teachers' coats, cubbies with lunch boxes, a second cork board
  { const g = K.grp(O - 1.5, .04, 1.55, 180, 'coat_hooks'); rbox(-1.2, 1.2, -.03, 0, -.05, .05, .01, K.M.walnut, 'hook_rail', 'wood', g); for (let i = 0; i < 8; i++) { K.bar([-1.05 + i * .3, 0, 0], [-1.05 + i * .3, -.08, .04], .008, K.M.brass, 'coat_hook', 'metal', g); if (i % 3 !== 1) D.rbox(-1.05 + i * .3 - .14, -1.05 + i * .3 + .14, -.12, -.03, -.75, .02, .05, mat(['#6a5a48', '#3a4a5a', '#8a3a2a', '#4a5a3a'][i % 4]), 'hung_coat', 'cloth', g); } D.TALLY.add('coat_hook', 8); D.TALLY.add('hung_coat', 5); }
  { const g = K.grp(O + 1.6, .2, 0, 180, 'cubbies'); rbox(-.9, .9, -.18, .18, 0, .9, .01, K.M.walnutL, 'cubby_frame', 'wood', g); for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { const x = -.75 + i * .3, z = .08 + j * .42; if (K.rr() < .7) { rbox(x - .1, x + .1, -.12, .08, z, z + .16, .02, mat(['#c8322c', '#2f6a9a', '#d0a23a', '#5a9a4a'][(i + j) % 4], { metalness: .3 }), 'lunch_box', 'metal', g); D.TALLY.add('lunch_box'); } } D.TALLY.add('cubbies'); }
  // ceiling: four fluorescent fixtures; floor: chalk scraps, paper, pencils
  for (const [x, y] of [[O - 1.8, 2.5], [O + 1.8, 2.5], [O - 1.8, 5.5], [O + 1.8, 5.5]]) fluoro(K, D, x, y, 3.2, 0, true);
  P.litter(O, 1.4, 1.5, 40); P.litter(O - 2.5, 3.2, .8, 20); P.litter(O + 2.6, 3.2, .8, 20); P.litter(O - 2.2, 7.2, .5, 12); P.paperBall(O + 1.0, 6.9); P.paperBall(O - .9, 1.0); P.paperBall(O + 2.0, 1.4);
  for (const x of [O - 3.2, O - 2.7]) P.bookStack(x, 7.6, 0, 5); P.bookStack(O + 3.5, 1.4, 0, 6); P.umbrella(O - 3.6, .4, 14); P.extinguisher(O + 3.85, .6, -90); P.switchPlate(O + 3.98, .9, 1.2, -90); P.vent(O + 2, 7.98, 2.8, 0);
  P.litter(O + 1.2, 7.3, .6, 16);
  D.TALLY.report('classroom', K.scene);
}

// ---------------- STUDIO KITCHEN (x 394..406, y -2..8): chef at (400, 4.12); cameras x 400.2..403.3, y .9..1.8 ----------------
export function dressStudio(K, THREE, ctx, film, STUDIO) {
  const D = makeProps(K, THREE, ctx), { P, mat, rbox } = D, O = STUDIO.O;
  // the kitchen set: counters, the stove under the hero roast, the fridge, pot rack, spice rack, veg, jars, a cuckoo-orange kettle
  P.counter(O - .95, 4.95, 1.9, 0, '#f2c8a0'); P.stove(O + .5, 4.95, 0); P.counter(O + 1.35, 4.95, .9, 0, '#f2c8a0'); P.fridge(O + 2.2, 5.0, 0, PAL.mustard);
  P.potRack(O + .1, 4.95, 2.05, 1.5); P.spiceRack(O - 1.4, 5.38, 1.35, 0); P.spiceRack(O - .6, 5.38, 1.35, 0);
  P.veg(O - 1.55, 4.9, .92); P.veg(O + 1.4, 5.0, .92); P.mug(O - 1.75, 5.1, .92, PAL.teal); P.mug(O - 1.62, 5.15, .92, PAL.mustard); P.pitcher(O - .35, 5.05, .92); P.glass(O - .2, 4.85, .92, .5);
  for (const [x, c] of [[O - 1.1, '#f6efd8'], [O - .95, '#f6efd8'], [O - .8, '#e8d8b0']]) { K.cyl(x, 5.15, .92, 1.12, .055, mat(c), 'canister', 'plaster', null, .05); D.TALLY.add('canister'); }
  { const g = K.grp(O - .7, 4.85, .92, 20, 'cutting_board'); rbox(-.2, .2, -.13, .13, 0, .025, .01, K.TM(K.TEX.wood('#c8995c'), '#ffffff', .4), 'board', 'wood', g); D.TALLY.add('cutting_board'); }
  { const g = K.grp(O + 1.2, 4.85, .92, -10, 'kettle'); D.lathe([[0, 0], [.1, 0], [.11, .05], [.09, .14], [.03, .17], [0, .18]], mat('#e8572a'), 'kettle_body', 'metal', [0, 0, 0], g, 20); K.bar([-.09, 0, .1], [-.16, 0, .14], .012, mat('#e8572a'), 'kettle_spout', 'metal', g); D.TALLY.add('kettle'); }
  P.fruitBowl(O - 1.3, 4.95, .92, 11); P.eggCarton(O + 1.55, 4.8, .92); P.utensilCrock(O + .95, 5.15, .92, 9); P.utensilCrock(O - 1.9, 4.95, .92, 7); P.candyDish(O - .1, 5.1, .92, 12);
  { const g = K.grp(O + 2.2, 5.0, 1.75, 0, 'fridge_top'); P.bookRow(-.3, .3, 0, 0, g, { h: .24 }); D.TALLY.add('cookbooks'); }
  // the set walls: a window flat with gingham curtains (painted sky), a wall clock, a framed sampler (HOME IS WHERE THE ROAST IS), plates on a rail
  { const g = K.grp(O - 1.6, 5.33, 1.65, 0, 'set_window'); K.decal(0, -.005, 0, .8, .6, K.cnv(128, 96, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9ad0f0'); gr.addColorStop(1, '#e8f6ff'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#7ab05a'; c.beginPath(); c.arc(30, 96, 40, 0, 7); c.arc(100, 100, 36, 0, 7); c.fill(); }, false), 0, 'window_view', g); rbox(-.42, .42, -.04, 0, -.32, .32, .01, mat('#f6efd8'), 'window_frame', 'wood', g); D.TALLY.add('set_window'); }
  P.curtain(O - 2.1, O - 1.75, 5.28, 1.25, 2.05, '#e8909a', null, 5); P.curtain(O - 1.45, O - 1.1, 5.28, 1.25, 2.05, '#e8909a', null, 5);
  K.decal(O + .9, 5.33, 1.65, .42, .34, K.sign(['HOME IS', 'WHERE THE', 'ROAST IS'], 256, 200, { bg: '#f6efd8', ink: '#c8622a', px: 38, border: '#8a9a44', bw: 10 }), 0, 'sampler'); D.TALLY.add('sampler');
  { const g = K.grp(O, 5.33, 1.95, 0, 'plate_rail'); rbox(-.9, .9, -.1, 0, 0, .02, .004, K.M.walnutL, 'rail_board', 'wood', g); for (let i = 0; i < 6; i++) { const p = K.cyl(-.75 + i * .3, -.05, .02, .03, .12, mat(i % 2 ? '#f6efd8' : '#bfe0d8'), 'plate', 'plaster', g, .12, 24); p.rotation.x = Math.PI / 2 - .2; p.position.copy(K.V(-.75 + i * .3, -.05, .13)); } D.TALLY.add('plate', 6); }
  // the studio floor: the studio cameras, lights on stands, the boom, a monitor, cue cards (APPLAUSE), a director's chair, cables, tape marks
  P.studioCam(O - 2.3, 1.9, 200); P.studioCam(O + 4.6, 2.4, 150); P.studioLight(O - 3.6, 3.2, [O, 4.4, 1.2]); P.studioLight(O + 3.9, 3.6, [O, 4.4, 1.2]); P.boom(O - 1.6, 3.0);
  { const g = K.grp(O - 3.4, 1.0, 0, 30, 'cue_card_stand'); for (const s of [-1, 1]) K.bar([s * .3, 0, 0], [s * .1, 0, 1.6], .015, K.M.walnut, 'stand_leg', 'wood', g); K.decal(0, -.03, 1.35, .7, .45, K.sign(['APPLAUSE!'], 400, 260, { bg: '#fbf8ef', ink: '#c8322c', px: 92 }), 0, 'cue_card', g); D.TALLY.add('cue_card'); }
  { const g = K.grp(O + 4.5, .4, 0, 200, 'directors_chair'); for (const s of [-1, 1]) { K.bar([s * .25, -.2, 0], [s * .25, .2, .45], .02, K.M.walnut, 'dchair_x', 'wood', g); K.bar([s * .25, .2, 0], [s * .25, -.2, .45], .02, K.M.walnut, 'dchair_x', 'wood', g); K.bar([s * .25, .2, .45], [s * .25, .2, .9], .02, K.M.walnut, 'dchair_post', 'wood', g); }
    K.box(-.25, .25, -.2, .2, .45, .47, mat('#2a2228'), 'dchair_seat', 'cloth', g); K.box(-.25, .25, .19, .21, .7, .88, mat('#2a2228'), 'dchair_back', 'cloth', g); K.decal(0, .22, .79, .4, .1, K.sign(['DIRECTOR'], 256, 64, { bg: '#2a2228', ink: '#f6efd8', px: 40 }), 180, 'dchair_label', g); D.TALLY.add('directors_chair'); }
  P.cupSaucer(O + 4.3, .2, 0); P.clipboard(O + 4.5, .4, .47); P.trashCan(O - 4.4, .6); P.ashStand(O - 4.0, 1.6); P.ashStand(O + 4.8, 3.6);
  for (const [x, y] of [[O - .3, 3.9], [O + .3, 3.9], [O, 2.6]]) { K.decal(x, y, .004, .18, .18, K.cnv(64, 64, (c, w, h) => { c.strokeStyle = '#f4f1e6'; c.lineWidth = 10; c.beginPath(); c.moveTo(6, 6); c.lineTo(58, 58); c.moveTo(58, 6); c.lineTo(6, 58); c.stroke(); }, false), 0, 'tape_mark').parent.rotation.x = -Math.PI / 2; D.TALLY.add('tape_mark'); }
  P.cable([[O - 2.3, 1.9, .01], [O - 1.2, 1.0, .01], [O + 2.2, .2, .01], [O + 4.6, 2.4, .01]], null); P.cable([[O - 3.6, 3.2, .01], [O - 4.6, 2.0, .01], [O - 5.4, 1.0, .01]], null); P.cable([[O + 3.9, 3.6, .01], [O + 5.2, 2.8, .01]], null); P.cable([[O - 1.6, 3.0, .01], [O - 2.8, 2.5, .01], [O - 4.0, 1.8, .01]], null);
  for (const [x, y] of [[O - 5.2, 3.6], [O + 5.2, 4.2], [O - 5.0, 6.8], [O + 5.0, 6.8]]) { const g = K.grp(x, y, 0, K.rr(0, 360), 'sandbag'); D.sphere([0, 0, .07], .12, mat('#8a7a5a'), 'sandbag', 'cloth', g, [1.6, 1, .6]); D.TALLY.add('sandbag'); }
  for (let i = 0; i < 4; i++) { const g = K.grp(O - 5.3 + i * .25, 7.6, 0, 0, 'flat_stack'); K.box(-.02, .02, -.6, .6, 0, 2.4, mat(['#f6efd8', '#cfe8e0', '#f2c8a0', '#e8909a'][i]), 'scenery_flat', 'wood', g); D.TALLY.add('scenery_flat'); }
  for (let i = 0; i < 6; i++) { const g = K.grp(O + 3.6 + (i % 3) * .5, 7.2 + Math.floor(i / 3) * .5, 0, K.rr(-10, 10), 'equipment_case'); rbox(-.22, .22, -.16, .16, 0, .3, .02, mat('#3a3a40'), 'equipment_case', 'metal', g); D.TALLY.add('equipment_case'); }
  P.litter(O + 1.5, 1.4, 1.6, 40); P.litter(O - 2.5, 2.2, 1.2, 30); P.litter(O + 3.8, 4.0, 1.0, 26); P.litter(O - 4.4, 5.6, 1.0, 20); P.litter(O + 4.6, 6.4, 1.0, 20);
  for (const [x, y] of [[O - 4.6, 4.6], [O + 4.9, 5.2], [O - 2.0, .6]]) P.litter(x, y, .9, 30);
  // craft services (coffee for the crew) and the prop table with the next segment's food, off the set in the dark
  { const g = K.grp(O - 4.4, 3.0, 0, 90, 'craft_table'); D.rbox(-.7, .7, -.3, .3, .72, .76, .01, mat('#d8d0c0'), 'craft_top', 'wood', g); for (const a of [-1, 1]) for (const b of [-1, 1]) K.bar([a * .65, b * .25, 0], [a * .65, b * .25, .72], .015, K.M.chrome, 'craft_leg', 'metal', g); D.TALLY.add('craft_table');
    P.urn(-.45, 0, .76, g); P.cupStack(-.15, .1, .76, 8, g); P.cupStack(-.05, -.1, .76, 6, g); P.donuts(.2, 0, .76, g); P.sugar(.45, .12, .76, g); P.saucerStack(.5, -.12, .76, 8, g); P.ashtray(.1, .2, .76, true, g); }
  { const g = K.grp(O + 4.3, 5.6, 0, -90, 'prop_table'); D.rbox(-.7, .7, -.3, .3, .72, .76, .01, mat('#d8d0c0'), 'prop_top', 'wood', g); for (const a of [-1, 1]) for (const b of [-1, 1]) K.bar([a * .65, b * .25, 0], [a * .65, b * .25, .72], .015, K.M.chrome, 'prop_leg', 'metal', g); D.TALLY.add('prop_table');
    P.fruitBowl(-.45, 0, .76, 11, g); P.eggCarton(-.05, .1, .76, g); P.eggCarton(-.05, -.1, .8, g); P.utensilCrock(.3, .1, .76, 9, g); P.pitcher(.55, -.1, .76, g); P.veg(.25, -.12, .76, g); }
  { const g = K.grp(O - 4.9, 6.2, 0, 90, 'wardrobe_rack'); K.bar([-.6, 0, 1.5], [.6, 0, 1.5], .012, K.M.chrome, 'rack_rail', 'metal', g); for (const s2 of [-1, 1]) { K.bar([s2 * .6, 0, 0], [s2 * .6, 0, 1.5], .012, K.M.chrome, 'rack_post', 'metal', g); K.bar([s2 * .6, -.25, 0], [s2 * .6, .25, 0], .012, K.M.chrome, 'rack_foot', 'metal', g); }
    for (let i = 0; i < 7; i++) { D.rbox(-.55 + i * .17 - .07, -.55 + i * .17 + .07, -.12, .12, .75, 1.45, .04, mat(i % 2 ? '#f6f3ea' : ['#c8622a', '#2f8f95', '#d0a23a'][i % 3]), 'apron', 'cloth', g); D.TALLY.add('apron'); } D.TALLY.add('wardrobe_rack'); }
  P.litter(O, -1.0, 1.6, 40);
  P.litter(O + 4.2, 2.6, .8, 26); P.litter(O - 3.6, 6.8, .8, 26);
  D.TALLY.report('studio', K.scene);
}

// ---------------- LIVING ROOM (x 497..503, y 0..5): viewer at (499.8, 3.1) leaning at the TV (500.5, 3.9); cameras x 498.4..499.3, y 1.9..2.2 ----------------
export function dressLiving(K, THREE, ctx, film, LIVING) {
  const D = makeProps(K, THREE, ctx), { P, mat, rbox } = D, O = LIVING.O;
  P.sofa(LIVING.couch[0], LIVING.couch[1], 180, PAL.mustard, null, 2.0); P.armchair(O + 1.7, 1.3, -150, '#8a4a2a'); P.bookshelf(O + 2.84, 2.2, -90, 1.0, 1.9, null, { objects: true }); P.floorLamp(O - 2.35, 4.35);
  // the stereo console against the north wall with the record player and LPs, the sunburst clock above, the bookcase, the phone table
  P.consoleTV(O + 1.9, 4.68, 0); P.recordPlayer(O + 1.55, 4.68, .95); P.lpStack(O + 2.25, 4.7, .95); P.lpStack(O + 2.6, 4.75, 0); P.vase(O + 2.3, 4.78, .95);
  P.wallClockSun(O + .45, 4.97, 2.0, 0); P.bookshelf(O - 1.55, 4.82, 0, .9, 1.8, null, { objects: true }); P.frameArt(O + 1.9, 4.98, 1.65, 0, .7, .5, 31); P.frameArt(O - .2, 4.98, 1.5, 0, .3, .4, 33); P.frameArt(O - .2, 4.98, 1.0, 0, .3, .22, 34);
  P.frameArt(O + 2.98, 3.7, 1.6, -90, .55, .42, 35); P.frameArt(O + 2.98, 4.35, 1.75, -90, .3, .3, 36); P.frameArt(O + 2.98, 4.35, 1.3, -90, .3, .3, 37); P.knickKnacks(O + 1.9, 4.66, .95 + .002, 0, null); P.candyDish(O + 1.4, 4.7, .95); P.knickKnacks(O + 1.95, 4.75, .95, 4);
  { const g = K.grp(O + 1.0, 3.3, 2.6, 0, 'ceiling_dome'); D.sphere([0, 0, -.01], .22, K.basic('#ffe2b0'), 'dome_glass', 'lamp', g, [1, 1, .35], 24); K.cyl(0, 0, -.015, 0, .24, K.M.brass, 'dome_rim', 'metal', g); D.TALLY.add('ceiling_dome'); }
  P.floorLamp(O + 2.6, 3.05); { const g = K.grp(O + 1.8, 2.9, 0, 0, 'pouf'); D.lathe([[0, 0], [.25, 0], [.28, .15], [.25, .36], [0, .38]], mat('#c8622a'), 'pouf', 'cloth', [0, 0, 0], g, 20); D.TALLY.add('pouf'); P.bookStack(0, 0, .38, 2, g); }
  { const g = K.grp(O + 2.2, 3.9, 0, 0, 'yarn_basket'); D.lathe([[0, 0], [.16, 0], [.19, .2], [0, .2]], mat('#b8935e'), 'basket', 'wood', [0, 0, 0], g, 18); for (let i = 0; i < 5; i++) { D.sphere([K.rr(-.08, .08), K.rr(-.08, .08), .2 + K.rr(0, .05)], .055, mat(['#c8322c', '#d0a23a', '#2f8f95', '#8a9a44', '#e8909a'][i]), 'yarn_ball', 'cloth', g); D.TALLY.add('yarn_ball'); } D.TALLY.add('yarn_basket'); }
  { const g = K.grp(O - 2.55, 3.2, 0, 90, 'phone_table'); rbox(-.22, .22, -.18, .18, .6, .64, .01, K.M.walnut, 'ptable_top', 'wood', g); for (const a of [-1, 1]) for (const b of [-1, 1]) K.bar([a * .18, b * .14, 0], [a * .16, b * .12, .6], .012, K.M.walnut, 'ptable_leg', 'wood', g); D.TALLY.add('phone_table'); }
  P.phone(O - 2.55, 3.2, .64, 90, '#e8572a'); P.bookStack(O - 2.55, 3.35, 0, 4);
  // the TV tray beside the viewer: an empty TV dinner, a glass; the TV GUIDE on the rug with the chef on the cover (humour), a cat bowl
  { const g = K.grp(O - .9, 3.55, 0, 10, 'tv_tray'); rbox(-.24, .24, -.17, .17, .62, .65, .01, mat('#c8622a'), 'tray_top', 'metal', g); for (const s of [-1, 1]) { K.bar([s * .2, -.15, 0], [-s * .2, .15, .62], .01, K.M.chrome, 'tray_leg', 'metal', g); } P.tvDinner(0, -.02, .65, g); P.glass(.17, .1, .65, .3, g); D.TALLY.add('tv_tray'); }
  { const g = K.grp(O - .4, 2.45, .02, 25, 'tv_guide'); K.decal(0, 0, 0, .17, .23, K.sign(['TV GUIDE', 'SUPER', 'TASTY', 'TIME'], 170, 230, { bg: '#fbf8ef', ink: '#c8322c', px: 30, border: '#c8322c', bw: 8 }), 0, 'tv_guide', g).parent.rotation.x = -Math.PI / 2; D.TALLY.add('tv_guide'); }
  // curtains at the west window, a macrame plant hanger, plants, a magazine rack, slippers
  { const g = K.grp(O - 2.95, 2.5, 0, 90, 'curtain_g'); P.curtain(-.95, -.55, 0, .9, 2.25, '#c8622a', g, 6); P.curtain(.55, .95, 0, .9, 2.25, '#c8622a', g, 6); }
  { const g = K.grp(O - 2.6, 1.6, 1.3, 0, 'macrame_hanger'); for (let i = 0; i < 4; i++) { const a = i / 4 * 6.28; K.bar([Math.cos(a) * .12, Math.sin(a) * .12, 0], [0, 0, 1.2], .004, mat('#e8d8b0'), 'macrame_cord', 'cloth', g); } D.TALLY.add('macrame_hanger'); P.plant(0, 0, 0, 'spider', .6, g); }
  P.plant(O + 2.6, 1.0, 0, 'rubber', 1.1); P.plant(O - 2.6, .5, 0, 'fern', .9);
  { const g = K.grp(O + 2.7, 3.4, 0, -90, 'magazine_rack'); rbox(-.2, .2, -.1, .1, .05, .35, .01, K.M.walnutL, 'rack_body', 'wood', g); for (let i = 0; i < 4; i++) K.decal(-.12 + i * .08, -.02, .32, .07, .2, D.paint(40 + i, [PAL.cream, PAL.orange, PAL.teal]), 0, 'magazine', g); D.TALLY.add('magazine_rack'); D.TALLY.add('magazine', 4); }
  for (const s of [-1, 1]) { const g = K.grp(O - .55 + s * .09, 1.9, 0, 15, 'slipper'); D.sphere([0, 0, .03], .06, mat('#6a3a5a'), 'slipper', 'cloth', g, [1, 2, .5]); D.TALLY.add('slipper'); }
  { const g = K.grp(O + 1.0, .6, 0, 0, 'pet_bowl'); D.lathe([[0, 0], [.08, 0], [.1, .05], [.06, .05], [0, .02]], mat('#2f8f95'), 'pet_bowl', 'plaster', [0, 0, 0], g, 18); D.TALLY.add('pet_bowl'); }
  // the side table: the ashtray, a lighter, the empty plate (already there), a remote? no, 1970: a glass of milk and a candy dish
  P.ashtray(LIVING.couch[0] - 1.62, 1.12, .52, true); P.glass(LIVING.couch[0] - 1.25, 1.12, .52, .7); P.switchPlate(O + 2.98, .6, 1.2, -90); P.vent(O, 4.98, 2.35, 0, .5, .2); P.sconce(O + 2.98, 2.2, 1.8, -90);
  P.litter(O, 1.6, 1.2, 40); P.litter(O + 1.6, 3.2, .8, 24); P.litter(O - 2.2, 2.4, .7, 18); for (let i = 0; i < 5; i++) P.paperBall(O + K.rr(-1.5, 1.5), K.rr(.5, 2));
  for (let i = 0; i < 3; i++) P.lpStack(O + 2.65, 4.45 - i * .28, 0);
  P.fruitBowl(O + 1.8, 2.75, .38, 8);
  { const g = K.grp(O + 2.35, 4.25, 0, -90, 'record_crate'); D.rbox(-.18, .18, -.17, .17, 0, .3, .01, mat('#b8935e'), 'crate', 'wood', g); for (let i = 0; i < 18; i++) { const b = K.box(-.155, .155, -.15 + i * .017, -.147 + i * .017, .02, .33, K.toon('#ffffff', { map: D.paint(60 + i, [D.SPINES[i % 12], '#f4efe2', '#2a2228']) }), 'lp_sleeve', 'plaster', g, false); b.rotation.x = .1; D.TALLY.add('lp'); } D.TALLY.add('record_crate'); }
  P.knickKnacks(O + 2.84, 2.2, 1.9, 5); P.candyDish(O - 1.4, 1.2, .52, 12); for (let i = 0; i < 3; i++) P.lpStack(O + 2.1 + i * .02, 4.68, .95 + .02 * i + .03);
  // the corner plant cluster, a collection of plates on the east wall, a knick-knack shelf over the console, magazines and the newspaper
  P.plant(O + 2.65, 4.65, 0, 'rubber', 1.3); P.plant(O + 2.35, 4.75, 0, 'fern', .7); P.plant(O + 2.75, 4.3, 0, 'spider', .5);
  for (let i = 0; i < 8; i++) { const yy = 3.35 + (i % 4) * .28, zz = 2.05 + Math.floor(i / 4) * .26, g = K.grp(O + 2.97, yy, zz, -90, 'wall_plate'); const p = K.cyl(0, 0, 0, .012, .11, mat(['#f6efd8', '#bfe0d8', '#f4c8a8', '#e8d8b0'][i % 4]), 'wall_plate', 'plaster', g, .11, 24); p.rotation.x = Math.PI / 2; p.position.copy(K.V(0, -.008, 0)); K.cyl(0, -.015, -.002, .002, .07, mat(['#2f8f95', '#c8622a', '#d0a23a'][i % 3]), 'plate_motif', 'plaster', g, .07, 18).rotation.x = Math.PI / 2; D.TALLY.add('wall_plate'); }
  { const g = wallShelf(K, D, O + 1.4, 4.85, 1.45, 0, .9); P.knickKnacks(0, 0, .025, 9, g); }
  for (let i = 0; i < 6; i++) { const g = K.grp(O + 1.2 + K.rr(-.4, .4), 2.0 + K.rr(-.3, .3), .004 + i * .003, K.rr(0, 360), 'magazine_floor'); K.decal(0, 0, 0, .2, .27, D.paint(80 + i, [PAL.cream, PAL.orange, PAL.teal, PAL.mustard]), 0, 'magazine', g).parent.rotation.x = -Math.PI / 2; D.TALLY.add('magazine'); }
  for (let i = 0; i < 3; i++) { const g = K.grp(O - 1.8 + i * .12, 1.0, .01 + i * .004, 20 + i * 15, 'newspaper'); K.decal(0, 0, 0, .3, .4, K.cnv(96, 128, (c, w, h) => { c.fillStyle = '#e8e2d0'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2228'; c.fillRect(6, 6, w - 12, 12); for (let y = 26; y < h - 4; y += 5) c.fillRect(6 + (y % 3) * 30, y, 26, 2); }, false), 0, 'newspaper', g).parent.rotation.x = -Math.PI / 2; D.TALLY.add('newspaper'); }
  for (const [x, y, c] of [[O - 2.6, .3, '#4a3a30'], [O - 2.35, .3, '#4a3a30'], [O - 2.0, .35, '#8a3a2a'], [O - 1.8, .35, '#8a3a2a']]) { const g = K.grp(x, y, 0, 80, 'shoe'); D.sphere([0, 0, .04], .055, mat(c), 'shoe', 'cloth', g, [1, 2, .6]); D.TALLY.add('shoe'); }
  for (let i = 0; i < 4; i++) { const g = K.grp(LIVING.couch[0] + [-.97, .05, .5, .85][i], LIVING.couch[1] - .1, .55,   /* against the back, clear of his seat (couch x - .5) */ 180 + K.rr(-15, 15), 'throw_pillow'); D.rbox(-.18, .18, -.06, .06, 0, .32, .08, mat(['#c8622a', '#2f8f95', '#d0a23a', '#8a3a2a'][i]), 'throw_pillow', 'cloth', g, .05); D.TALLY.add('throw_pillow'); }
  P.litter(O + .9, 3.9, .7, 26); P.litter(O - 1.6, 3.8, .7, 20); P.ashtray(O + 1.8, 2.9, .38, false);
  { const g = K.grp(O - 2.45, 4.45, 0, 0, 'bar_cart'); for (const z of [.25, .7]) D.rbox(-.35, .35, -.2, .2, z, z + .02, .01, K.M.brass, 'cart_tray', 'metal', g); for (const a of [-1, 1]) for (const b of [-1, 1]) K.bar([a * .33, b * .18, .05], [a * .33, b * .18, .72], .01, K.M.brass, 'cart_post', 'metal', g); for (const a of [-1, 1]) K.cyl(a * .33, -.18, 0, .05, .05, K.M.black, 'cart_wheel', 'plastic', g); D.TALLY.add('bar_cart');
    for (let i = 0; i < 3; i++) { D.lathe([[0, 0], [.05, 0], [.055, .14], [.02, .2], [.022, .24], [0, .24]], mat(['#c8902a', '#8a3a2a', '#d8e8e0'][i], { transparent: true, opacity: .75 }), 'decanter', 'glass', [-.22 + i * .14, .05, .72], g, 16); D.TALLY.add('decanter'); }
    for (let i = 0; i < 6; i++) P.glass(-.25 + i * .1, -.1, .27, i % 2 ? .3 : 0, g); K.cyl(.22, .08, .72, .86, .07, K.M.chrome, 'ice_bucket', 'metal', g, .06); D.TALLY.add('ice_bucket'); P.candyDish(.15, .08, .27, 10, g); }
  { const g = K.grp(O + 2.6, 4.0, 0, -90, 'record_crate'); D.rbox(-.18, .18, -.17, .17, 0, .3, .01, mat('#a8834e'), 'crate', 'wood', g); for (let i = 0; i < 18; i++) { const b = K.box(-.155, .155, -.15 + i * .017, -.147 + i * .017, .02, .33, K.toon('#ffffff', { map: D.paint(90 + i, [D.SPINES[(i + 4) % 12], '#f4efe2', '#2a2228']) }), 'lp_sleeve', 'plaster', g, false); b.rotation.x = -.1; D.TALLY.add('lp'); } D.TALLY.add('record_crate'); }
  P.litter(O - 2.3, 4.0, .5, 16); P.litter(O + 2.2, 1.6, .5, 16);
  D.TALLY.report('living room', K.scene);
}
