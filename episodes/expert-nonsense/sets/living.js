// SET P7 LIVING ROOM (expert-nonsense, rough board 2026-12-17): night, the Viewer at home. Origin x 500. Room x 497..503, y 0..5, ceiling 2.6.
// Orange-and-brown 70s wallpaper, a mustard couch, a shag rug, a TV on legs showing the cooking show (drawTV 'roast'), a standard lamp. Light D at home:
// the warm TV picture glows on his face, the room in blue night with one dim amber lamp.
import { makeKit, drawTV, PAL } from './kit70.js';
export const LIVING = { O: 500, tv: [500.5, 3.9], couch: [499.4, 1.4] };

export async function build(THREE, scene, film, ctx) {
  const pl = ctx.place || {}, K = makeKit(THREE, scene, ctx, 71), { box, bar, cyl, F, M, TEX, TM, V, decal, sign, room, point } = K, O = LIVING.O;
  K.hideSky();
  room({ x0: O - 3, x1: O + 3, y0: 0, y1: 5, h: 2.6, floor: TM(TEX.carpet('#6b4429', '#4a2c1a', '#8a5a36'), '#ffffff', 1.2), walls: { all: TM(TEX.wallpaper(), '#ffffff', 1.2) }, ceil: TM(TEX.plaster('#d8c8a8'), '#ffffff', 2) });
  // shag rug
  { const m = K.add(new THREE.CircleGeometry(1.4, 40), K.toon('#d0a23a', { map: TEX.carpet('#d0a23a', '#a87e22', '#c8622a') }), 'shag_rug', 'cloth', V(O, 2.6, .01), scene, false); m.rotation.x = -Math.PI / 2; m.scale.set(1.2, 1, 1); }
  // couch (mustard) facing the TV (+Y)
  { const C = LIVING.couch, g = K.grp(C[0], C[1], 0, 180, 'couch'); const c = K.toon(PAL.mustard); box(-1.0, 1.0, -.4, .4, .12, .45, c, 'couch_seat', 'cloth', g); box(-1.0, 1.0, .25, .45, .45, .9, c, 'couch_back', 'cloth', g); for (const sx of [-1, 1]) box(sx * 1.0 - .14, sx * 1.0 + .06 * sx, -.4, .45, .12, .65, c, 'couch_arm', 'cloth', g);
    for (const sx of [-.5, .5]) box(sx - .45, sx + .45, -.38, .2, .45, .56, K.toon('#e0b44a'), 'couch_cushion', 'cloth', g); box(-.3, .3, .15, .3, .55, .85, K.toon(PAL.orange), 'couch_pillow', 'cloth', g); }
  // TV on legs (a console TV) facing -Y
  const tv = F.tvCart(LIVING.tv[0], LIVING.tv[1], 0, { scale: 1.2 });
  // standard lamp, side table with an empty plate, a picture, a plant, a dark window
  { const g = K.grp(O - 2.3, 4.2, 0, 0, 'standard_lamp'); bar([0, 0, 0], [0, 0, 1.5], .02, M.brass, 'lamp_pole', 'metal', g); K.add(new THREE.CylinderGeometry(.16, .26, .3, 18, 1, true), K.toon('#f2c888', { side: THREE.DoubleSide }), 'lamp_shade', 'cloth', V(0, 0, 1.55), g, false); K.add(new THREE.SphereGeometry(.06, 10, 8), K.basic('#ffd08a'), 'lamp_globe', 'lamp', V(0, 0, 1.5), g, false); }
  { const g = K.grp(O - 1.3, 1.3, 0, 0, 'side_table'); cyl(0, 0, 0, .5, .2, M.walnut, 'stable_top', 'wood', g, .2); cyl(0, 0, .5, .52, .04, K.toon('#f6efd8'), 'empty_plate', 'plaster', g, .14); }
  F.frame(O + 1.8, 4.98, 1.6, 0, .8, .55, TEX.wallpaper('#2f6a6c', '#d0a23a', '#c8622a')); F.plant(O + 2.5, 4.5, 0, 1.0);
  { const m = K.add(new THREE.PlaneGeometry(1.2, 1.0), K.basic('#18203a'), 'night_window', 'glass', V(O - 2.98, 2.5, 1.5), scene, false); m.rotation.y = Math.PI / 2; F.blinds(O - 2.97, 2.5, 1.0, 90, 1.2, 1.0); }
  // light: warm TV glow on the viewer, dim amber lamp, blue night fill
  const glow = point([LIVING.tv[0] - .1, LIVING.tv[1] - .7, 1.2], '#ffc890', 6, 6, false, 'tv_glow'); point([O - 2.3, 4.1, 1.45], '#ffb35a', 2.5, 5, false, 'lamp_light'); point([O, 1, 2.3], '#5a6aa8', 2.0, 8, false, 'night_fill');
  F.glow([LIVING.tv[0] - .08, LIVING.tv[1] - .3, 1.3], 1.6, '#ffc890', .35);
  K.aimSun([O, 2.5, 0], [-5, -3, 6], 6, .2, '#8aa0e0');
  const update = (f, t) => { tv.draw((g, w, h) => drawTV(g, w, h, 'roast', t)); glow.intensity = 6 + Math.sin(t * 8) * .4; }; update(0, 0);
  return { update, anchors: { tv: tv.centre, screen: [LIVING.tv[0] - .08, LIVING.tv[1] - .3, 1.3] } };
}

// held3d builder: the EMPTY FORK (steel), grip at the handle end, tip at the tines
export function buildFork(THREE, opts = {}) {
  const g = new THREE.Group(); g.name = 'fork'; const mat = new THREE.MeshStandardMaterial({ color: '#d8dee4', metalness: .8, roughness: .25 });
  const handle = new THREE.Mesh(new THREE.BoxGeometry(.018, .16, .006), mat); handle.position.set(0, .08, 0); g.add(handle);
  const neck = new THREE.Mesh(new THREE.BoxGeometry(.03, .03, .005), mat); neck.position.set(0, .175, 0); g.add(neck);
  for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.BoxGeometry(.005, .06, .004), mat); t.position.set(-.0105 + i * .007, .22, 0); g.add(t); }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.name = 'fork_steel'; o.userData.role = 'metal'; } });
  return { group: g, grip: new THREE.Vector3(0, .04, 0), tip: new THREE.Vector3(0, .25, 0) };
}
