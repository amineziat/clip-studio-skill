// SET P6 STUDIO KITCHEN (expert-nonsense, rough board 2026-12-17): the cooking show "SUPER TASTY TIME". Origin x 400.
// A pastel kitchen set (tiled wall, counter, stove with the golden roast in a pan) inside a dark studio: studio lights on stands, a studio camera on a
// tripod, the ON AIR lamp (lit). Light F: bright pastel studio light on the set, the studio around it falls off to dark.
import { makeDetail } from './detail70.js';
import { makeKit, PAL } from './kit70.js';
import { dressStudio } from './dress70.js';
export const STUDIO = { O: 400, chef: [400, 4.35], roast: [400.45, 4.75, .98], camera: [401.4, 1.6] };

export async function build(THREE, scene, film, ctx) {
  const pl = ctx.place || {}, K = makeKit(THREE, scene, ctx, 61), { box, bar, cyl, F, M, TEX, TM, V, decal, sign, room, point, spot } = K, O = STUDIO.O;
  K.hideSky();
  makeDetail(K, THREE).gridCeiling({ x0: O - 6, x1: O + 6, y0: -2, y1: 8, h: 5, seed: 71 });   // the ceiling's real parts (density gates: the top third)
  room({ x0: O - 6, x1: O + 6, y0: -2, y1: 8, h: 5, floor: TM(TEX.lino('#3a3438', '#2c282c'), '#ffffff', 1.4), walls: { all: K.toon('#1e1a22') }, ceil: K.toon('#141018') });
  // kitchen set flat: back wall of pastel tiles, side flats, counter with stove
  box(O - 2.6, O + 2.6, 5.4, 5.55, 0, 2.6, TM(TEX.tiles('#cfe8e0', '#9ab8b0', 8, '#f6c8a8'), '#ffffff', 1.0), 'set_tile_wall', 'tile');
  box(O - 2.6, O + 2.6, 5.35, 5.4, 2.4, 2.6, K.toon(PAL.orange), 'set_wall_trim', 'wood');
  decal(O, 5.33, 2.2, 2.6, .5, sign(['SUPER TASTY TIME'], 1024, 196, { bg: PAL.mustard, border: PAL.orange, bw: 14, px: 104, ink: PAL.walnutD }), 0, 'show_sign');
  for (const sx of [-1, 1]) box(O + sx * 2.6 - .08, O + sx * 2.6 + .08, 3.4, 5.55, 0, 2.6, K.toon('#f6efd8'), 'set_side_flat', 'wood');
  // HERO: the golden roast in a pan on the stove (steam + sparkle come from fx)
  { const R = STUDIO.roast, g = K.grp(R[0], R[1], R[2], 0, 'roast_pan'); cyl(0, 0, 0, .06, .22, M.steel, 'pan', 'metal', g, .2); bar([.2, 0, .05], [.45, -.05, .06], .015, M.black, 'pan_handle', 'metal', g);
    const roast = K.add(new THREE.SphereGeometry(.16, 20, 14), K.toon('#c8742a'), 'roast', 'plaster', V(0, 0, .12), g); roast.scale.set(1.2, .9, .7); K.add(new THREE.SphereGeometry(.13, 16, 10), K.toon('#e09a48'), 'roast_glaze', 'plaster', V(-.03, -.03, .16), g).scale.set(1.1, .8, .5); }
  // studio: camera on a tripod, studio lights on stands, the ON AIR lamp
  const onair = K.grp(O + 2.2, 5.3, 2.9, 0, 'on_air_lamp'); box(-.4, .4, -.12, 0, -.15, .15, M.black, 'onair_box', 'metal', onair); const onairM = K.decal(0, -.125, 0, .74, .24, sign(['ON AIR'], 512, 160, { bg: '#e8572a', ink: '#fff6e0', px: 110 }), 0, 'onair_lens', onair, false, 'lamp');
  bar([O - 3, 3, 3.6], [O + 3, 3, 3.6], .04, M.black, 'light_rail', 'metal');
  dressStudio(K, THREE, ctx, film, STUDIO);
  // light: bright pastel key + fill on the set, the studio falls off
  spot([O - 3.2, 1.6, 2.8], [O, 4.6, 1.2], '#fff0e0', 38, .55, .6, 20, true, 'studio_key'); spot([O + 3.4, 2.0, 2.8], [O, 4.6, 1.2], '#e8f6ff', 22, .6, .7, 20, false, 'studio_fill');
  point([O, 3, 3.4], '#ffe6f0', 6, 10, false, 'studio_top'); F.glow([O - 3.2, 1.75, 2.7], .6, '#fff4e0', .14); F.glow([O + 3.4, 2.15, 2.7], .6, '#e8f6ff', .12); F.glow([O + 2.2, 5.15, 2.9], 1.4, '#ff7a4a', .45);
  K.aimSun([O, 4, 0], [-3, -6, 7], 7, .3, '#fff4e8');
  return { update() {}, anchors: { roast: STUDIO.roast, onair: [O + 2.2, 5.17, 2.9], camera: [STUDIO.camera[0], STUDIO.camera[1], 1.4] } };
}
