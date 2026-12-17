// SET P7 LIVING ROOM (expert-nonsense, rough board 2026-12-17): night, the Viewer at home. Origin x 500. Room x 497..503, y 0..5, ceiling 2.6.
// Orange-and-brown 70s wallpaper, a mustard couch, a shag rug, a TV on legs showing the cooking show (drawTV 'roast'), a standard lamp. Light D at home:
// the warm TV picture glows on his face, the room in blue night with one dim amber lamp.
import { makeArt } from './art70.js';
import { makeProps } from './props70.js';
import { makeDetail } from './detail70.js';
import { makeKit, drawTV, PAL } from './kit70.js';
import { dressLiving } from './dress70.js';
export const LIVING = { O: 500, tv: [500.5, 3.9], couch: [499.4, 1.4] };

export async function build(THREE, scene, film, ctx) {
  const pl = ctx.place || {}, K = makeKit(THREE, scene, ctx, 71), { box, bar, cyl, F, M, TEX, TM, V, decal, sign, room, point } = K, O = LIVING.O;
  K.hideSky();
  makeDetail(K, THREE).plasterCeiling({ x0: O - 3, x1: O + 3, y0: 0, y1: 5, h: 2.6, tone: '#e6d6b8', trim: '#f0e2c4', medallion: [O, 2.5], seed: 61 });   // the ceiling's real parts (density gates: the top third)
  { const DT = makeDetail(K, THREE); for (const [ax, at, sd, a0, a1] of [['x', 0, 1, O - 2.95, O + 2.95], ['y', O + 3, -1, .05, 4.95], ['y', O - 3, 1, .05, 4.95]]) DT.wallTrim({ axis: ax, at, side: sd, a0, a1, col: '#9a6a3a', h: .95, pr: 2.15 }); }   // wall trim: wainscot, chair rail, baseboard (density gates: the walls)
  room({ x0: O - 3, x1: O + 3, y0: 0, y1: 5, h: 2.6, floor: TM(TEX.carpet('#6b4429', '#4a2c1a', '#8a5a36'), '#ffffff', 1.2), walls: { all: TM(TEX.wallpaper('#ecd3a0', '#c8622a', '#7a4a26', 'flower'), '#ffffff', 1.3) }, ceil: TM(TEX.plaster('#d8c8a8'), '#ffffff', 2) });
  // shag rug
  { const shag = K.cnv(512, 512, (g, w, h) => { g.fillStyle = '#b8862c'; g.fillRect(0, 0, w, h); const cols = ['#d0a23a', '#a87e22', '#e0b850', '#8a6418', '#c8622a'];   // long-pile shag: thousands of curled strands, mustard with orange flecks
      for (let i = 0; i < 9000; i++) { const x = K.rnd() * w, y = K.rnd() * h, a = K.rnd() * 6.3, L = 4 + K.rnd() * 7; g.strokeStyle = cols[Math.floor(K.rnd() * (i % 37 ? 4 : 5))]; g.globalAlpha = .55; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a + 1) * L, y + Math.sin(a + 1) * L, x + Math.cos(a) * L * 1.4, y + Math.sin(a) * L * 1.4); g.stroke(); } g.globalAlpha = 1; }, true); shag.repeat.set(2, 2);
    const m = K.add(new THREE.CircleGeometry(1.4, 64), K.toon('#ffffff', { map: shag }), 'shag_rug', 'cloth', V(O, 2.6, .012), scene, false); m.rotation.x = -Math.PI / 2;
    const rim = K.add(new THREE.TorusGeometry(1.4, .025, 6, 64), K.toon('#8a6418'), 'shag_rug_edge', 'cloth', V(O, 2.6, .012), scene, false); rim.rotation.x = -Math.PI / 2; }
  // TV on legs (a console TV) facing -Y
  const tv = F.tvCart(LIVING.tv[0], LIVING.tv[1], 0, { scale: 1.2 });
  // standard lamp, side table with an empty plate, a picture, a plant, a dark window
  { const g = K.grp(O - 2.05, 1.3, 0, 0, 'side_table'); cyl(0, 0, 0, .5, .3, M.walnut, 'stable_top', 'wood', g, .3); cyl(.05, .08, .5, .52, .04, K.toon('#f6efd8'), 'empty_plate', 'plaster', g, .14); }   // beside the couch's west arm, never inside it
  /* (the picture over the TV wall is dress70's frameArt at O + 1.9: a second frame here hung on top of it and flickered) */ F.plant(O + 2.5, 4.5, 0, 1.0);
  { const m = K.add(new THREE.PlaneGeometry(1.2, 1.0), K.basic('#18203a'), 'night_window', 'glass', V(O - 2.98, 2.5, 1.5), scene, false); m.rotation.y = Math.PI / 2; F.blinds(O - 2.97, 2.5, 1.0, 90, 1.2, 1.0); }
  dressLiving(K, THREE, ctx, film, LIVING);
  // over the couch (the wall the camera sees behind him): a gallery of frames, a macrame owl, a little shelf with a china poodle, a swag lamp on its chain
  { const P2 = makeProps(K, THREE, ctx).P; [[O - 1.55, 1.75, .62, .46, 81], [O - .85, 1.95, .34, .44, 82], [O - .85, 1.45, .34, .28, 83], [O + .05, 1.8, .8, .56, 84], [O + .85, 1.9, .3, .38, 85], [O + .85, 1.45, .3, .3, 86], [O + 1.5, 1.7, .5, .62, 87]].forEach(([x, z, w, h, sd]) => P2.frameArt(x, .02, z, 180, w, h, sd));
    const owl = K.grp(O - 2.3, .03, 1.4, 180, 'macrame_owl'); K.bar([0, 0, .55], [0, 0, .55], .01, K.M.walnut, 'owl_dowel', 'wood', owl); for (let i = 0; i < 9; i++) K.bar([-.12 + i * .03, 0, .55], [-.1 + i * .025, 0, .05 + (i % 3) * .04], .006, K.toon('#e8d8b0'), 'owl_cord', 'cloth', owl);
    for (const sx of [-1, 1]) { const e = K.cyl(sx * .05, -.01, .36, .37, .035, K.toon('#7a5a30'), 'owl_eye_bead', 'wood', owl); e.rotation.x = Math.PI / 2; } K.cyl(0, 0, .55, .58, .14, K.M.walnut, 'owl_ring', 'wood', owl).rotation.x = Math.PI / 2;
    { const sh = K.grp(O + 2.2, .06, 1.25, 180, 'wall_shelf_small'); K.box(-.3, .3, -.06, .06, 0, .02, K.M.walnut, 'shelf_board', 'wood', sh); for (const sx of [-1, 1]) K.box(sx * .22 - .01, sx * .22 + .01, -.05, .05, -.1, 0, K.M.walnut, 'shelf_bracket', 'wood', sh); P2.knickKnacks(O + 2.2, .06, 1.27, 5); }
    { const g = K.grp(O - 1.0, 1.0, 2.6, 0, 'swag_lamp'); for (let i = 0; i < 14; i++) K.add(new THREE.TorusGeometry(.012, .003, 4, 8), K.M.brass, 'swag_chain_link', 'metal', V(0, 0, -.03 * i), g).rotation.y = i % 2 ? Math.PI / 2 : 0; const sh = K.add(new THREE.SphereGeometry(.18, 20, 12, 0, Math.PI * 2, 0, Math.PI * .6), K.toon('#d86a2a', { emissive: '#ff9a40', emissiveIntensity: .35, side: THREE.DoubleSide }), 'swag_shade', 'plastic', V(0, 0, -.6), g); sh.rotation.x = Math.PI; } }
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
