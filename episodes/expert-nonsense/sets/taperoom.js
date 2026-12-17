// SET P4 TAPE ROOM (expert-nonsense, rough board 2026-12-17): a dark seminar room at night. Origin x 200. Room x 197..203, y 0..6.4, ceiling 2.8.
// A 1970 TV on a rolling cart at the front (faces -Y, the rows), playing the tape of the lecture (drawTV 'lecture'); beside it a reel-to-reel video recorder
// on a table, reels turning. Folding chairs in two rows facing the TV, coffee cups, a dark window with blinds. Light D: blue TV glow #9fc8ff on faces,
// the rest deep readable blue night.
import { makeArt } from './art70.js';
import { makeDetail } from './detail70.js';
import { makeKit, drawTV, PAL } from './kit70.js';
import { dressTape } from './dress70.js';
export const TAPE = { O: 200, tv: [200, 5.3], recorder: [201.15, 5.25], rows: [3.7, 2.6], seats: [198.3, 199.1, 199.9, 200.7, 201.5] };

export async function build(THREE, scene, film, ctx) {
  const pl = ctx.place || {}, K = makeKit(THREE, scene, ctx, 41), { box, bar, cyl, F, M, TEX, TM, V, decal, sign, room, point } = K, O = TAPE.O;
  K.hideSky();
  makeDetail(K, THREE).tileCeiling({ name: 'tape', x0: O - 3, x1: O + 3, y0: 0, y1: 6.4, h: 2.8, tone: '#c9cfd9', troffers: [], seed: 41 });   // the ceiling's real parts (density gates: the top third)
  { const DT = makeDetail(K, THREE); DT.wallTrim({ axis: 'y', at: O + 3, side: -1, a0: .05, a1: 6.35, col: '#8a96aa', pr: 2.2 }); DT.wallTrim({ axis: 'y', at: O - 3, side: 1, a0: .05, a1: 6.35, col: '#8a96aa', pr: 2.2 }); DT.wallTrim({ axis: 'x', at: 0, side: 1, a0: O - 2.95, a1: O + 2.95, col: '#8a96aa', pr: 2.2 }); }   // wall trim: wainscot, chair rail, baseboard (density gates: the walls)
  room({ x0: O - 3, x1: O + 3, y0: 0, y1: 6.4, h: 2.8, floor: TM(TEX.carpet('#4a3a5a', '#2e2440', '#6a5a7a'), '#ffffff', 1.4), walls: { all: TM(TEX.plaster('#a8b4c8'), '#ffffff', 2), n: TM(TEX.panels('#5a4a40'), '#ffffff', 1.4) }, ceil: TM(TEX.plaster('#9aa6b8'), '#ffffff', 2) });
  // TV on the cart + the reel-to-reel
  const tv = F.tvCart(TAPE.tv[0], TAPE.tv[1], 0, { scale: 1.15 }); tv.screen.material.color.set('#b4bcc8');
  const R = TAPE.recorder; const rg = K.grp(R[0], R[1], 0, -10, 'recorder_table'); box(-.45, .45, -.3, .3, .7, .74, M.walnut, 'table_top', 'wood', rg); for (const sx of [-1, 1]) for (const sy of [-1, 1]) bar([sx * .4, sy * .25, 0], [sx * .4, sy * .25, .7], .02, M.chrome, 'table_leg', 'metal', rg);
  box(-.38, .38, -.22, .2, .74, .92, ctx.toon('#6f7378'), 'recorder_body', 'metal', rg); box(-.36, .36, -.23, -.21, .76, .9, ctx.toon('#3a3f48'), 'recorder_panel', 'metal', rg);
  const reels = []; for (const sx of [-1, 1]) { const piv = new THREE.Group(); piv.position.copy(V(sx * .19, -.05, 1.12)); rg.add(piv); const disc = K.add(new THREE.CylinderGeometry(.17, .17, .015, 28), ctx.toon('#c9d2da'), 'reel', 'metal', null, piv); disc.rotation.x = Math.PI / 2; const hub = K.add(new THREE.CylinderGeometry(.08, .08, .02, 18), ctx.toon('#3a2a20'), 'reel_tape', 'plastic', null, piv); hub.rotation.x = Math.PI / 2;
    for (let i = 0; i < 3; i++) { const sp = box(-.012, .012, -.012, .012, .03, .15, ctx.toon('#8a949e'), 'reel_spoke', 'metal', piv); sp.position.set(0, 0, 0); sp.geometry.translate(0, .09, 0); sp.rotation.z = i * 2.094; } reels.push(piv); bar([sx * .19, -.03, .92], [sx * .19, -.03, 1.0], .015, M.chrome, 'reel_post', 'metal', rg); }
  bar([-.19, -.06, .97], [.19, -.06, .97], .004, ctx.toon('#2a1a14'), 'tape_path', 'plastic', rg);
  // folding chairs (teal, steel) in two rows facing +Y
  for (const y of TAPE.rows) for (const x of TAPE.seats) F.chair(x, y, 180, '#3f7f86');
  // a dark window with blinds (west), a door, a coffee table with cups
  F.blinds(O - 2.98, 3.2, 1.0, 90, 1.8, 1.4); { const m = K.add(new THREE.PlaneGeometry(2, 1.6), K.basic('#1a2440'), 'night_window', 'glass', V(O - 3.1, 3.2, 1.7), scene, false); m.rotation.y = Math.PI / 2; }
  { const g = K.grp(O + 2.3, 1.2, 0, 0, 'coffee_table'); box(-.4, .4, -.25, .25, .7, .74, M.walnut, 'table_top', 'wood', g); for (const sx of [-1, 1]) for (const sy of [-1, 1]) bar([sx * .35, sy * .2, 0], [sx * .35, sy * .2, .7], .02, M.chrome, 'table_leg', 'metal', g); F.mug(-.2, 0, .74, PAL.mustard, g); F.mug(.05, .08, .74, PAL.orange, g); F.mug(.25, -.05, .74, PAL.teal, g);
    cyl(-.05, -.1, .74, .98, .09, M.chrome, 'coffee_pot', 'metal', g, .07); }
  F.frame(O + 1.5, 6.38, 1.7, 0, 1.0, .7, (K.ART ||= makeArt(K, THREE)).painting('landscape', 51));
  dressTape(K, THREE, ctx, film, TAPE);
  // light: the TV glow (blue), a dim cool moon fill
  const glow = point([TAPE.tv[0], TAPE.tv[1] - .6, 1.25], '#9fc8ff', 7, 7, false, 'tv_glow');
  point([O, 1.0, 2.4], '#6a7ab8', 2.2, 9, false, 'night_fill'); point([O + 1.5, 5.6, 1.8], '#ffb35a', .8, 3, false, 'recorder_lamp');
  F.glow([TAPE.tv[0] - .07, TAPE.tv[1] - .3, 1.24], .9, '#9fc8ff', .14);
  K.aimSun([O, 3, 0], [-6, -2, 6], 6, .25, '#8aa0e0');
  const stateAt = K.states(pl, { big: 0 });
  const update = (f, t) => { const s = stateAt(f); tv.draw((g, w, h) => drawTV(g, w, h, 'lecture', t, { big: s.big > .5 })); reels.forEach((r, i) => r.rotation.z = -t * (i ? 3.1 : 2.2)); glow.intensity = 7 + Math.sin(t * 9) * .6 + Math.sin(t * 23) * .3; };
  update(0, 0);
  return { update, anchors: { tv: tv.centre.map((v, i) => i === 1 ? v - .26 : v), screen: [TAPE.tv[0] - .07, TAPE.tv[1] - .27, 1.24], recorder: [R[0], R[1] - .1, 1.1] } };
}
