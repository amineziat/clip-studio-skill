// SET P6 STUDIO KITCHEN (expert-nonsense): the cooking show "SUPER TASTY TIME". Origin x 400.
// 2026-12-17 rebuild (CB: "the chef set is full of plain boxes, where are the detailed props and sets"): the kitchen set, the hero roast and the
// studio floor are built from real parts in studio_detail.js (buildKitchen); this file keeps the room, the lighting grid, the ON AIR lamp and the
// light. Light F: bright pastel studio light on the set, the studio around it falls off to dark. Anchors unchanged (chef, roast, onair, camera).
import { makeDetail } from './detail70.js';
import { makeKit } from './kit70.js';
import { buildKitchen } from './studio_detail.js';
export const STUDIO = { O: 400, chef: [400, 4.35], roast: [400.45, 4.75, .98], camera: [401.4, 1.6] };

export async function build(THREE, scene, film, ctx) {
  const K = makeKit(THREE, scene, ctx, 61), { box, bar, cyl, F, M, TEX, TM, room, point, spot, sign } = K, O = STUDIO.O;
  K.hideSky();
  makeDetail(K, THREE).gridCeiling({ x0: O - 6, x1: O + 6, y0: -2, y1: 8, h: 5, seed: 71 });   // the ceiling's real parts (density gates: the top third)
  room({ x0: O - 6, x1: O + 6, y0: -2, y1: 8, h: 5, floor: TM(TEX.lino('#3a3438', '#2c282c'), '#ffffff', 1.4), walls: { all: K.toon('#1e1a22') }, ceil: K.toon('#141018') });
  const kitchen = buildKitchen(K, THREE, ctx, film, STUDIO);
  // the ON AIR lamp on the right of the header: a rounded steel housing on a wall bracket, a conduit up to the grid, the lit lens
  { const g = K.grp(O + 2.2, 5.3, 2.9, 0, 'on_air_lamp');
    box(-.42, .42, -.13, .02, -.16, .16, M.black, 'onair_box', 'metal', g); box(-.44, .44, -.14, -.13, -.18, .18, M.chrome, 'onair_bezel', 'metal', g, false);
    for (const s of [-1, 1]) { bar([s * .3, .02, .1], [s * .3, .14, .1], .012, M.steel, 'onair_bracket', 'metal', g); for (const z of [-.12, .12]) cyl(s * .4, -.142, z - .004, z + .004, .008, M.chrome, 'onair_screw', 'metal', g).rotation.x = Math.PI / 2; }
    bar([.3, .0, .16], [.3, .0, 1.6], .014, M.steel, 'onair_conduit', 'metal', g);
    K.decal(0, -.145, 0, .76, .26, sign(['ON AIR'], 512, 176, { bg: '#e8572a', ink: '#fff6e0', px: 112, border: '#fff0d0', bw: 6 }), 0, 'onair_lens', g, false, 'lamp'); }
  // light: bright pastel key + fill on the set, a soft top, the set's practicals (header bulbs, ON AIR, APPLAUSE) glow
  spot([O - 3.2, 1.6, 2.8], [O, 4.6, 1.2], '#fff0e0', 26, .55, .6, 20, true, 'studio_key'); spot([O + 3.4, 2.0, 2.8], [O, 4.6, 1.2], '#e8f6ff', 15, .6, .7, 20, false, 'studio_fill');
  point([O, 3, 3.4], '#ffe6f0', 4, 10, false, 'studio_top'); point([O - 1.5, 4.0, 2.2], '#ffe8d0', 1.6, 4, false, 'set_bounce_left');
  F.glow([O + 2.2, 5.15, 2.9], 1.4, '#ff7a4a', .45);
  K.aimSun([O, 4, 0], [-3, -6, 7], 7, .3, '#fff4e8');
  return { update(f) { kitchen.update(f); }, anchors: { roast: STUDIO.roast, onair: [O + 2.2, 5.17, 2.9], camera: [STUDIO.camera[0], STUDIO.camera[1], 1.4] } };
}
