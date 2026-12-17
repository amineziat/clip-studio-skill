// SET P1 HALL + P3 CORRIDOR (expert-nonsense, rough board 2026-12-17). One building, plan metres, Z up, origin = hall floor centre of the south wall.
// HALL: x -7..7, y 0..14, ceiling 4.2. Stage platform x -5.5..5.5, y 9.6..14, top .45. Podium, rolling CHALKBOARD (the signature: the board of nonsense),
//   walnut wall panels, burnt-orange carpet, mustard chairs in 5 rows facing the stage (+Y), banner "PSYCHIATRY CONFERENCE 1970", side door east,
//   the hall clock over the double doors (south wall, facing the stage), overhead projector. Light A: warm amber stage spot #ffc27a on the speaker, teal fill #7fa6b8;
//   state "house" 0..1 brings the house lights up (A2).
// CORRIDOR: y -4..0, cool fluorescent #dff3ff, patterned carpet, the double doors with brass push plates and the sign "ROOM 1  LECTURE 8 PM",
//   a warm bar of stage light under the doors, a fire hose cabinet, a corridor clock. One tube flickers (state "flicker").
// Modes (places.<name>.mode): "hall" | "corridor": the same building; the mode only sets the light balance.
import { makeArt } from './art70.js';
import { makeDetail, mergeGeoms } from './detail70.js';
import { makeKit, drawNonsense, PAL } from './kit70.js';
import { makeProps } from './props70.js';
export const HALL = { stage: { y0: 9.6, top: .45 }, podium: [-1.15, 11.25], board: { x: 1.75, y: 12.7, w: 2.7, h: 1.45, zc: 1.78 }, speaker: [.35, 11.65], sideDoor: [7, 8.2], doors: [0, 0], clock: [0, .03, 3.25] };
export const ROWS = [7.5, 6.5, 5.5, 4.5, 3.5], SEATS_X = [-4.6, -3.8, -3.0, -2.2, -1.4, 1.4, 2.2, 3.0, 3.8, 4.6];

export async function build(THREE, scene, film, ctx) {
  const pl = ctx.place || {}, mode = pl.mode || 'hall', K = makeKit(THREE, scene, ctx, 23), { box, bar, cyl, F, M, TEX, TM, V, decal, sign, room, point, spot } = K;
  K.hideSky();
  const DT = makeDetail(K, THREE); DT.tileCeiling({ name: 'hall', x0: -7, x1: 7, y0: 0, y1: 14, h: 4.2, tone: '#e4d9c0', troffers: [[-5.4, 1.5], [5.4, 1.5], [-5.4, 5.1], [5.4, 5.1], [-5.4, 8.7], [5.4, 8.7]], stains: 4, seed: 21 }); DT.tileCeiling({ name: 'corridor', x0: -7, x1: 7, y0: -4, y1: 0, h: 3, tone: '#ebe7dc', troffers: [[-4.8, -2.1], [-1.2, -2.1], [2.4, -2.1], [6, -2.1]], deadTube: 1, conduit: false, seed: 23 });   // the ceiling's real parts (density gates: the top third)
  // ---------- shells ----------
  const panels = TM(TEX.panels(PAL.walnut), '#ffffff', 1.6), carpet = TM(TEX.carpet(), '#ffffff', 1.4), ceil = TM(TEX.plaster('#e8dcc2'), '#ffffff', 2);
  room({ x0: -7, x1: 7, y0: 0, y1: 14, h: 4.2, floor: carpet, walls: { all: panels }, ceil });
  const cor = TM(TEX.carpet('#2f6a6c', '#1f4a4c', PAL.mustard), '#ffffff', 1.2), paper = TM(TEX.wallpaper('#efe2c4', '#a8742e', '#6a4a2a', 'ogee'), '#ffffff', 2.0);
  box(-7.12, 7.12, -4.12, 0, -.12, 0, cor, 'corridor_floor', 'ground', scene, false); box(-7.12, 7.12, -4.12, -4, 0, 3, paper, 'corridor_wall_s', 'plaster', scene, false); box(-7.12, -7, -4, 0, 0, 3, paper, 'corridor_wall_w', 'plaster', scene, false); box(7, 7.12, -4, 0, 0, 3, paper, 'corridor_wall_e', 'plaster', scene, false);
  box(-7.12, 7.12, -4.12, -.06, 3, 3.1, TM(TEX.plaster('#eef0ea'), '#ffffff', 2), 'corridor_ceiling', 'plaster', scene, false);
  // the south hall wall has the door hole: rebuild it in pieces (the room() wall_s was full) -> remove and rebuild
  const ws = scene.getObjectByName('wall_s'); if (ws) scene.remove(ws);
  box(-7.12, -.92, -.12, 0, 0, 4.2, panels, 'wall_s_left', 'plaster', scene, false); box(.92, 7.12, -.12, 0, 0, 4.2, panels, 'wall_s_right', 'plaster', scene, false); box(-.92, .92, -.12, 0, 2.42, 4.2, panels, 'wall_s_top', 'plaster', scene, false);
  box(-7, -.92, -.13, -.12, 0, 3, paper, 'corridor_face_l', 'plaster', scene, false); box(.92, 7, -.13, -.12, 0, 3, paper, 'corridor_face_r', 'plaster', scene, false);
  // dado rail + skirting in the hall (walnut, darker)
  for (const [x0, x1, y0, y1] of [[-7, 7, 13.96, 14], [-7, -6.96, 0, 14], [6.96, 7, 0, 14]]) { box(x0, x1, y0, y1, 0, .14, toonD(), 'skirting', 'wood', scene, false); box(x0, x1, y0, y1, 1.05, 1.1, toonD(), 'dado_rail', 'wood', scene, false); }
  function toonD() { return ctx.toon(PAL.walnutD); }
  // ---------- stage ----------
  const st = HALL.stage; box(-5.5, 5.5, st.y0, 14, 0, st.top, TM(TEX.wood(PAL.walnutL), '#ffffff', .7), 'stage_platform', 'wood'); box(-5.5, 5.5, st.y0 - .02, st.y0, .04, st.top - .04, ctx.toon(PAL.walnutD), 'stage_apron', 'wood');
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) box(sx * 4.2 - .5, sx * 4.2 + .5, st.y0 - .3 * (i + 1), st.y0 - .3 * i, 0, st.top - i * .15, TM(TEX.wood(PAL.walnutL), '#ffffff', .7), 'stage_step', 'wood');
  // curtains at the stage sides (avocado velvet folds)
  box(-7, 7, 13.4, 14, 3.75, 4.2, K.toon(PAL.avocadoD), 'curtain_valance', 'cloth', scene, false);
  // banner
  // the banner: mustard felt on two walnut battens, hung on cords 30 cm in front of the back wall (clear of the valance), a soft sag and ripples,
  // a stitched border, the society's psi emblem at both ends, the subtitle line
  { const bt = K.cnv(2048, 256, (g, w, h) => { g.fillStyle = PAL.mustard; g.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${K.rnd() < .5 ? '255,240,200' : '120,80,20'},.08)`; g.fillRect(K.rnd() * w, K.rnd() * h, 2, 2); }
      g.strokeStyle = PAL.walnutD; g.lineWidth = 6; g.setLineDash([14, 8]); g.strokeRect(16, 16, w - 32, h - 32); g.setLineDash([]); g.lineWidth = 3; g.strokeRect(28, 28, w - 56, h - 56);
      g.fillStyle = PAL.walnutD; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 118px "DejaVu Serif", Georgia, serif'; g.fillText('PSYCHIATRY CONFERENCE 1970', w / 2, h * .44);
      g.font = 'bold 38px "DejaVu Sans", sans-serif'; g.fillText('ANNUAL MEETING  ·  POSTGRADUATE MEDICAL EDUCATION  ·  BALLROOM B', w / 2, h * .8);
      for (const cx of [110, w - 110]) { g.lineWidth = 9; g.beginPath(); g.arc(cx, h / 2, 62, 0, 7); g.stroke(); g.font = 'bold 92px "DejaVu Serif", serif'; g.fillText('Ψ', cx, h / 2 + 4); } }, false);
    const bw = 6.4, bh = .8, geo = new THREE.PlaneGeometry(bw, bh, 64, 6), pa = geo.attributes.position;
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, .025 * Math.sin(x * 2.3) * (.5 - y / bh) + .012 * Math.sin(x * 7.1)); pa.setY(i, y - .05 * (1 - Math.pow(2 * x / bw, 2)) * (.5 - y / bh)); }
    geo.computeVertexNormals(); const ban = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: bt, roughness: .95, side: THREE.DoubleSide })); ban.position.copy(V(0, 13.62 - .3, 3.08)); ban.name = 'banner_conference'; ban.userData.role = 'cloth'; ban.castShadow = true; scene.add(ban);
    for (const z of [3.08 + bh / 2 + .01, 3.08 - bh / 2 - .06]) bar([-bw / 2 - .08, 13.32, z], [bw / 2 + .08, 13.32, z], .018, M.walnut, 'banner_batten', 'wood');
    for (const sx of [-1, 1]) { bar([sx * (bw / 2 - .1), 13.32, 3.08 + bh / 2 + .02], [sx * (bw / 2 - .4), 13.6, 4.2], .004, K.toon('#e8dcc0'), 'banner_cord', 'cloth'); for (const z of [3.08 + bh / 2 + .01, 3.08 - bh / 2 - .06]) cyl(sx * (bw / 2 + .08), 13.32, z - .03, z + .03, .028, M.brass, 'batten_finial', 'metal'); } }
  // the podium and the board of nonsense
  F.podium(HALL.podium[0], HALL.podium[1], st.top, 0);
  const B = HALL.board, stage = pl.state && pl.state.board != null ? pl.state.board : 1;
  const board = F.rollingBoard(B.x, B.y, st.top, 0, B.w, B.h, B.zc, (g, w, h, C) => drawNonsense(g, w, h, C, stage));
  // overhead projector on a cart at the stage edge + its square of light on the back wall
  { const g = K.grp(3.9, 10.3, st.top, -20, 'overhead_projector'); box(-.25, .25, -.2, .2, 0, .7, M.black, 'ohp_cart', 'metal', g); box(-.2, .2, -.2, .2, .7, .86, ctx.toon('#d8d2c4'), 'ohp_body', 'metal', g); bar([0, .12, .86], [0, .12, 1.25], .02, M.steel, 'ohp_arm', 'metal', g); box(-.08, .08, .02, .2, 1.22, 1.3, M.black, 'ohp_head', 'metal', g); }
  // water jug table, flags of nothing: a plant either side of the stage
  // side door (east wall) where the Researcher stands
  { const g = K.grp(6.99, HALL.sideDoor[1], 0, -90, 'side_door'); F.door(0, 0, 0, 0, .96, 2.15, PAL.walnutL, g, { exit: true, glass: true });   // real door: casing, glazed leaf, panic bar (CB: doors not detailed)
    box(-.24, .24, -.16, 0, 2.62, 2.84, ctx.toon('#2a2a2e'), 'exit_sign_box', 'metal', g); decal(0, -.165, 2.73, .44, .18, sign(['EXIT'], 256, 104, { bg: '#2f8f5a', ink: '#f4f1e6', px: 72 }), 0, 'exit_sign', g, false, 'lamp'); }
  // ---------- audience: 5 rows of mustard chairs facing the stage ----------
  for (const y of HALL_ROWS()) for (const x of SEATS_X) F.chair(x + K.rr(-.03, .03), y, 180 + K.rr(-3, 3));
  function HALL_ROWS() { return ROWS; }
  const DP = makeProps(K, THREE, ctx); dressHall(K, DP, THREE, film, st); dressCorridor(K, DP, THREE);
  if (mode === 'hall') DP.TALLY.report('hall + corridor', scene);
  // the double doors (hall side) and the clock above them, facing the stage
  const doors = F.doubleDoor(0, 0, 0, 180, 1.8, 2.3);
  const clock = F.clock(HALL.clock[0], HALL.clock[1] + .02, HALL.clock[2], 180, .34);
  // wall sconces (amber) along the side walls
  // ceiling: recessed lamps grid (lit by "house")
  const house = []; for (const y of [2.5, 5.5, 8.5]) for (const x of [-4.5, -1.5, 1.5, 4.5]) { const m = K.add(new THREE.CircleGeometry(.16, 20), K.basic('#fff3d8'), 'ceiling_lamp_lens', 'lamp', V(x, y, 4.19), scene, false); m.rotation.x = Math.PI / 2; house.push(m); }
  // ---------- corridor dressing ----------
  { const g = K.grp(1.42, -.13, 1.62, 0, 'door_plaque'); box(-.2, .2, -.022, 0, -.12, .12, M.brass, 'plaque_frame', 'metal', g, false); decal(0, -.024, 0, .37, .21, sign(['ROOM 1', 'LECTURE 8 PM'], 512, 290, { bg: '#3a2418', border: '#c89a4a', bw: 10, px: 78, ink: '#e8c27a' }), 0, 'door_sign', g); }   // CB 2026-12-17 'stupid white sign': a small walnut plaque with brass letters, flat on the wall
  { const g = K.grp(-3.6, -.13, 1.1, 0, 'fire_hose_cabinet'); box(-.35, .35, -.14, 0, 0, .8, ctx.toon('#c8622a'), 'hose_cabinet', 'metal', g); box(-.3, .3, -.15, -.14, .05, .75, M.glass, 'hose_glass', 'glass', g); K.add(new THREE.TorusGeometry(.18, .05, 8, 20), ctx.toon('#d9c9a4'), 'hose_coil', 'cloth', V(0, -.08, .42), g); }
  const cClock = F.clock(-1.8, -3.99, 2.3, 180, .2);   // corridor south wall: front toward +Y (into the corridor; yaw 0 had it facing the wall)
  [[-4.2, 'landscape', 31], [3.2, 'seascape', 32]].forEach(([x, k, sd]) => F.frame(x, -3.99, 1.65, 180, .9, .65, (K.ART ||= makeArt(K, THREE)).painting(k, sd)));
  // warm bar of stage light under the closed doors (corridor side), and the fluorescent tubes
  const under = K.add(new THREE.PlaneGeometry(1.7, .5), new THREE.MeshBasicMaterial({ color: '#ffb35a', transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), 'door_light_bar', 'lamp', V(0, -.25, .006), scene, false); under.rotation.x = -Math.PI / 2; under.userData.noExport = true;
  const tubes = [];   // the corridor's lights are the ceiling troffers (detail70 tileCeiling); the old bare tube boxes doubled them and blew the ceiling out (CB 2026-12-17 'lights too shiny')
  // ---------- lights ----------
  const hall = mode === 'hall', S = HALL.speaker;
  const spotL = spot([S[0] - .4, 5.2, 4.05], [S[0], S[1], 1.4], '#ffc27a', hall ? 70 : 40, .2, .55, 30, true, 'stage_spot');
  F.cone([S[0] - .4, 5.2, 4.0], [S[0], S[1], .45], .8, '#ffc27a', .028, 'stage_spot_cone');
  { const g = K.grp(S[0] - .4, 5.15, 4.05, 0, 'stage_spot_lamp'); cyl(0, 0, -.2, .15, .16, M.black, 'spot_can', 'metal', g, .2); }
  const fill = point([-3.5, 9, 3.2], '#7fa6b8', hall ? 10 : 3, 16, false, 'teal_fill'); point([3.5, 4, 3.4], '#ffcf96', hall ? 7 : 2, 14, false, 'warm_house_fill');
  const sconceL = []; for (const y of [3, 6.5, 10]) for (const sx of [-1, 1]) sconceL.push(point([sx * 6.5, y, 2.4], '#ffb86a', 1.4, 6, false, 'sconce_light'));
  const houseL = [point([-3, 4, 3.9], '#fff0d0', 0, 16), point([3, 4, 3.9], '#fff0d0', 0, 16), point([0, 8.5, 3.9], '#fff0d0', 0, 16)];
  const corL = [-4.5, -1.5, 1.5, 4.5].map(x => point([x, -2, 2.7], '#eef4f4', hall ? 1.2 : 2.6, 7, false, 'corridor_fluo'));
  const spill = point([0, -.4, .3], '#ffb35a', hall ? 0 : 1.2, 3, false, 'door_spill');
  let hemi = null; scene.traverse(o => { if (o.isHemisphereLight) hemi = o; }); const hemi0 = hemi ? hemi.intensity : 1;
  K.aimSun(hall ? [0, 7, 0] : [0, -2, 0], [-2, -3, 8], 10, hall ? .45 : .35, hall ? '#ffd9a8' : '#e8f4ff');
  // smoke curl in the spot cone (sprites drifting slowly)
  const smoke = []; for (let i = 0; i < 5; i++) { const sp = F.glow([S[0] - .2 + K.rr(-.3, .3), 8 + K.rr(0, 3), 2.4 + K.rr(0, 1.2)], K.rr(.9, 1.6), '#ffd9a0', .06); smoke.push({ sp, p0: sp.position.clone(), ph: K.rr(0, 6.28) }); }
  const stateAt = K.states(pl, { house: 0, doors: 0, flicker: 0, minutes: 0, board: stage, spot: 1, tick: 0 });
  let lastBoard = stage;
  const update = (f, t) => { const s = stateAt(f); const h = s.house; houseL.forEach(l => l.intensity = h * 9); house.forEach(m => m.material.color.set(h > .1 ? '#fff6e0' : '#9a8a70')); if (hemi) hemi.intensity = hemi0 * (.55 + .6 * h); spotL.intensity = (hall ? 70 : 40) * s.spot * (1 - .5 * h);
    doors.open(s.doors); setFormTick(s.tick); spill.intensity = (hall ? 0 : 3) * (1 + 3 * s.doors); clock.set(8 * 60 + 2 + s.minutes, (t * 60) % 60); cClock.set(7 * 60 + 58, (t * 60) % 60);
    const fl = s.flicker > 0 && (Math.sin(t * 23) + Math.sin(t * 7.3)) > 1.1 ? .25 : 1; if (tubes[2]) tubes[2].material.color.set(fl < 1 ? '#7c8a90' : '#eefaff'); corL[2].intensity = (hall ? 1.2 : 2.6) * fl;
    for (const k of smoke) { k.sp.position.set(k.p0.x + Math.sin(t * .4 + k.ph) * .25, k.p0.y + ((t * .08 + k.ph) % 1) * .4, k.p0.z); }
    { const q = Math.round(s.board * 30) / 30; if (q !== lastBoard) { lastBoard = q; const old = board.mesh.material.map; board.mesh.material.map = K.boardTex((g2, w, h2, C) => drawNonsense(g2, w, h2, C, q)); board.mesh.material.needsUpdate = true; if (old && old !== board.tex) old.dispose(); } } };   // seeded redraw: only the new strokes change
  update(0, 0);
  const anchors = { board: [B.x, B.y - .06, st.top + B.zc], podium: [HALL.podium[0], HALL.podium[1] - .3, st.top + 1.05], clock: [0, .05, HALL.clock[2]], doors: [0, 0, 1.2], sign: [1.45, -.14, 1.65], spot: [S[0], S[1], 1.4] };
  return { update, anchors };
}

// held3d builder: the SURVEY FORM ("HAVE YOU READ HIS PUBLISHED WORK?  YES / NO"); every copy is redrawn when the hall state "tick" turns on (the one YES)
const FORMS = []; let TICK = 0;
const drawForm = (g, w, h, tick) => { g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1a1f'; g.textAlign = 'left'; g.font = 'bold 30px "Liberation Sans", "DejaVu Sans", Arial, sans-serif'; g.fillText('LECTURE SURVEY', 28, 50); g.fillRect(28, 64, w - 56, 4);
  g.font = 'bold 34px "Liberation Sans", "DejaVu Sans", Arial, sans-serif'; ['HAVE YOU READ', 'HIS PUBLISHED', 'WORK?'].forEach((t, i) => g.fillText(t, 28, 130 + i * 44));
  for (const [i, t] of [[0, 'YES'], [1, 'NO']]) { const x = 40 + i * 190, y = 300; g.lineWidth = 5; g.strokeStyle = '#2a1a1f'; g.strokeRect(x, y - 34, 44, 44); g.fillText(t, x + 60, y); }
  if (tick > 0) { const u = Math.min(1, tick), s1 = 31.6 / 94.8; g.strokeStyle = '#1f3f8a'; g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(44, 274);   // drawn as far as the pen has got (0..1)
    if (u <= s1) g.lineTo(44 + 18 * u / s1, 274 + 26 * u / s1); else { const v = (u - s1) / (1 - s1); g.lineTo(62, 300); g.lineTo(62 + 36 * v, 300 - 52 * v); } g.stroke(); } g.fillStyle = 'rgba(42,26,31,.4)'; for (let y = 350; y < h - 20; y += 26) g.fillRect(28, y, w - 56 - (y % 3) * 40, 6); };
export function buildForm(THREE, opts = {}) {
  const c = document.createElement('canvas'); c.width = 384; c.height = 500; const g = c.getContext('2d'); drawForm(g, c.width, c.height, TICK);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const grp = new THREE.Group(); grp.name = 'survey_form';
  const m = new THREE.Mesh(new THREE.PlaneGeometry(.21, .28), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false })); m.position.set(0, .14, 0); m.name = 'form_paper'; m.userData.role = 'plaster'; grp.add(m);
  FORMS.push({ g, c, tex }); return { group: grp, grip: new THREE.Vector3(0, .02, 0), tip: new THREE.Vector3(0, .28, 0), grip_left: new THREE.Vector3(-.1, .09, 0), grip_right: new THREE.Vector3(.1, .09, 0) };   // side edges, low: both fists hold it at the chest
}
// held3d builder: the YES expert's ballpoint (teal barrel, chrome clip and nib, ink outline). Grip at the origin, the nib 7 cm down -y: tip = the nib.
export function buildPen(THREE) {
  const g = new THREE.Group(); g.name = 'ballpoint'; const ink = new THREE.MeshBasicMaterial({ color: '#2a1a1f', toneMapped: false }), teal = new THREE.MeshToonMaterial({ color: '#2f8f95' }), chrome = new THREE.MeshToonMaterial({ color: '#d8dcdc', emissive: '#404448' });
  const cyl = (r0, r1, h, y, m, name) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, 16), m); c.position.y = y; c.name = name; c.userData.role = 'plastic'; g.add(c); return c; };
  cyl(.0062, .0062, .15, .005, ink, 'pen_outline'); cyl(.0048, .0048, .14, .005, teal, 'pen_barrel');                       // barrel -0.065 .. 0.075, outlined
  cyl(.0062, .0018, .012, -.064, ink, 'pen_cone_outline'); cyl(.0048, .0012, .011, -.064, chrome, 'pen_cone');              // the cone to the nib
  const nib = new THREE.Mesh(new THREE.SphereGeometry(.0018, 8, 6), ink); nib.position.y = -.071; nib.name = 'pen_nib'; g.add(nib);
  cyl(.0052, .0052, .012, .072, chrome, 'pen_cap_band'); const clip = new THREE.Mesh(new THREE.BoxGeometry(.0025, .045, .003), chrome); clip.position.set(0, .05, .0058); clip.name = 'pen_clip'; g.add(clip);
  return { group: g, grip: new THREE.Vector3(0, 0, 0), tip: new THREE.Vector3(0, -.071, 0) };
}
export function setFormTick(on) { const t = Math.round(Math.min(1, Math.max(0, +on || 0)) * 40) / 40; if (t === TICK) return; TICK = t; for (const F of FORMS) { drawForm(F.g, F.c.width, F.c.height, TICK); F.tex.needsUpdate = true; } }

// ---------- DETAIL PASS (CB 2026-12-17: "everything should be high details, no plain boxes"; DENSITY_RULES 30+ kinds, 600+ objects) ----------
// The hall of a 1970 hotel psychiatry conference: what only this place and time would have (ash stands between the rows, a coffee urn and donuts at the
// back, name tents on the panel table, the slide projector, the flip chart of more nonsense, flags, programs on the empty seats, coats over chair backs),
// plus humour touches (a program folded into a paper hat on one seat, a donut with one bite on the registration table, the "ego" flip chart).
function dressHall(K, D, THREE, film, st) {
  const { P, cluster, mat, rbox } = D, rr = K.rr;
  // seats someone sits in (any act of the film in the hall within 0.35 m of a chair): props go on the EMPTY seats only
  const taken = new Set(); for (const a of (film.acts || [])) { const p = a.pos; if (!p || p[0] < -7 || p[0] > 7 || p[1] < 3 || p[1] > 8.2) continue; for (const y of ROWS) for (const x of SEATS_X) if (Math.abs(p[0] - x) < .35 && Math.abs(p[1] - y) < .45) taken.add(x + ',' + y); }
  const progTex = K.sign(['PSYCHIATRY', 'CONFERENCE', '1970'], 256, 340, { bg: PAL.cream, ink: PAL.walnutD, px: 40, border: PAL.orange, bw: 10 });
  // ---- the stage floor (the hook's whole bottom third): worn planks, then the working clutter of a lecture stage
  { const sp = K.scene.getObjectByName('stage_platform'); if (sp) { const pt = K.cnv(1024, 1024, (g, w, h) => { const bw2 = w / 9; for (let i = 0; i < 9; i++) { let y = 0; while (y < h) { const L = K.rr(180, 520); g.fillStyle = K.jit('#8a5a36', 1.4); g.fillRect(i * bw2, y, bw2, L);
          g.strokeStyle = 'rgba(40,20,8,.25)'; g.lineWidth = 1.2; for (let k = 0; k < 6; k++) { g.beginPath(); let xx = i * bw2 + K.rr(4, bw2 - 4); g.moveTo(xx, y); for (let yy = y; yy < y + L; yy += 20) { xx += K.rr(-1.5, 1.5); g.lineTo(xx, yy); } g.stroke(); }
          g.fillStyle = 'rgba(20,10,4,.85)'; g.fillRect(i * bw2, y + L - 3, bw2, 3); for (const nx of [.2, .8]) { g.beginPath(); g.arc(i * bw2 + bw2 * nx, y + 10, 2.4, 0, 7); g.fill(); g.beginPath(); g.arc(i * bw2 + bw2 * nx, y + L - 12, 2.4, 0, 7); g.fill(); } y += L; }
          g.fillStyle = 'rgba(15,6,2,.9)'; g.fillRect(i * bw2, 0, 3, h); g.fillStyle = 'rgba(255,220,170,.12)'; g.fillRect(i * bw2 + 3, 0, 2, h); }
        for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(20,10,4,${K.rr(.12, .3)})`; g.lineWidth = K.rr(2, 6); g.beginPath(); const x = K.rr(0, w), y = K.rr(0, h); g.moveTo(x, y); g.quadraticCurveTo(x + K.rr(-40, 40), y + K.rr(-20, 20), x + K.rr(-90, 90), y + K.rr(-30, 30)); g.stroke(); }   // shoe scuffs
        for (let k = 0; k < 14; k++) { g.fillStyle = `rgba(230,220,190,${K.rr(.15, .3)})`; g.fillRect(K.rr(0, w), K.rr(0, h), K.rr(20, 60), K.rr(5, 10)); } });   // old tape residue
      pt.repeat.set(3, 1.2); sp.material = sp.material.clone(); sp.material.map = pt; sp.material.needsUpdate = true; } }
  { const T = st.top + .002, tapeCol = ['#e8d040', '#f2f2ee', '#3a9ad8', '#e04848'];
    for (let i = 0; i < 16; i++) { const x = rr(-5, 5), y = rr(9.75, 13), c = mat(tapeCol[i % 4]), g = K.grp(x, y, T, rr(0, 90), 'spike_mark'); for (const a of [45, -45]) { const t = K.box(-.06, .06, -.012, .012, 0, .002, c, 'spike_tape', 'cloth', g, false); t.rotation.y = a * Math.PI / 180; } }
    for (let i = 0; i < 6; i++) { const x = rr(-4.5, 4.5); K.box(x - .5, x + .5, 9.72, 9.77, T, T + .002, mat('#2a2a2e'), 'gaffer_strip', 'cloth', K.scene, false); }
    P.cable([[-1.15, 11.2, T], [-1.6, 10.6, T], [-2.4, 10.1, T], [-3.6, 9.9, T], [-5.3, 10.2, T]]); P.cable([[.35, 11.5, T], [.9, 10.7, T], [1.9, 10.2, T], [3.2, 10.05, T], [4.4, 9.9, T], [5.4, 10.3, T]]); P.cable([[-5.3, 13.4, T], [-4, 12.9, T], [-2.2, 13.2, T], [-.6, 12.8, T]], null, '#3a2a1a');
    for (const [x, yaw] of [[-2.3, 195], [2.7, 168]]) { const g = K.grp(x, 9.85, T, yaw, 'wedge_monitor');   // a floor wedge: base, the sloped baffle facing the speaker (local -Y), grille, corner caps
      rbox(-.26, .26, -.2, .2, 0, .08, .015, mat('#1e1d22'), 'wedge_base', 'plastic', g); const face = rbox(-.26, .26, -.02, .02, 0, .36, .012, mat('#2a2a30'), 'wedge_baffle', 'plastic', g); face.position.copy(K.V(0, -.1, .06)); face.rotation.x = -.95;
      const back = rbox(-.26, .26, -.02, .02, 0, .3, .012, mat('#1e1d22'), 'wedge_back', 'plastic', g); back.position.copy(K.V(0, .16, .06)); back.rotation.x = .35;
      for (let k = 0; k < 7; k++) { const bar2 = K.box(-.23, .23, -.004, .004, 0, .008, mat('#6a6a72'), 'wedge_grille_bar', 'metal', face, false); bar2.position.copy(K.V(0, -.025, .03 + k * .045)); }
      for (const sx of [-1, 1]) K.cyl(sx * .25, -.18, 0, .03, .02, mat('#3a3a40'), 'wedge_foot', 'plastic', g); D.TALLY.add('wedge_monitor'); }
    { const g = K.grp(-3.6, 11.9, T, 0, 'cable_coil'); for (let k = 0; k < 7; k++) { const t = K.add(new THREE.TorusGeometry(.17 + k * .006, .007, 5, 28), mat('#1a1a1e'), 'coil_loop', 'plastic', K.V(k * .004, 0, .008 + k * .004), g); t.rotation.x = Math.PI / 2 + K.rr(-.08, .08); } D.TALLY.add('cable_coil'); }
    for (let i = 0; i < 9; i++) { const g = K.grp(rr(-2.4, 1.2), rr(10.3, 11.9), T + i * .0003, rr(0, 360), 'note_card'); K.box(-.064, .064, -.038, .038, 0, .0012, mat(i % 3 ? '#fbf8ef' : '#f6e7b8'), 'note_card', 'plaster', g, false); D.TALLY.add('note_card'); }
    P.pencil(-1.9, 10.6, T); P.pencil(.8, 11.0, T); P.cupSaucer(4.6, 10.35, T); P.papers(-4.4, 10.4, T, 4); }
  let hatDone = false;
  for (const y of ROWS) for (const x of SEATS_X) { const k = x + ',' + y, sh = .44; if (taken.has(k)) { if (rr() < .35) P.coatOnChair(x, y, 180, ['#5a4a3a', '#3a4a5a', '#6a5a48', '#4a5a3a'][Math.floor(rr(0, 4))]); if (rr() < .5) P.briefcase(x + (rr() > .5 ? .28 : -.28), y - .05, 0, rr(-20, 20)); continue; }
    const r = rr(); if (r < .45) { const g = K.grp(x + rr(-.06, .06), y + rr(-.05, .05), sh + .002, rr(-30, 30), 'program'); K.decal(0, 0, .002, .16, .22, progTex, 0, 'program_cover', g); g.children[g.children.length - 1].rotation.x = -Math.PI / 2; D.TALLY.add('program'); }
    else if (r < .55) P.hat(x, y, sh, ['#4a4038', '#6a5a48', '#2a2a30'][Math.floor(rr(0, 3))]); else if (r < .62) P.papers(x, y, sh + .002, 3); else if (r < .66 && !hatDone) { hatDone = true; const g = K.grp(x, y, sh, rr(0, 360), 'paper_hat'); for (const s of [-1, 1]) { const m = K.add(new THREE.PlaneGeometry(.22, .14), K.toon('#ffffff', { map: progTex, side: THREE.DoubleSide }), 'paper_hat', 'plaster', K.V(0, s * .03, .07), g, false); m.rotation.x = s * .4; } D.TALLY.add('paper_hat'); }
    if (rr() < .25) P.umbrella(x + .26, y + .1, rr(8, 16), ['#2a2228', '#3a2a20', '#4a3a5a'][Math.floor(rr(0, 3))]); }
  // ash stands at the aisle end of every second row, ashtrays on the floor by a few feet
  for (const y of [7.0, 5.0, 3.0]) for (const sx of [-1, 1]) P.ashStand(sx * .95, y);
  // the floor after a long lecture: butts and matchbooks round the ash stands, scraps and wrappers under the rows
  for (const y of [7.0, 5.0, 3.0]) for (const sx of [-1, 1]) D.P.litter(sx * .95, y, .45, 14);
  for (const y of ROWS) for (let i = 0; i < 3; i++) D.P.litter(SEATS_X[Math.floor(rr(0, SEATS_X.length))], y - .35, .3, 8);
  D.P.litter(0, 1.2, 1.0, 30); D.P.litter(-6.2, 6.0, .6, 18); D.P.litter(6.2, 7.0, .6, 18); D.P.litter(0, 8.6, .8, 20); D.P.litter(0, -2.0, .8, 20); D.P.litter(-5.6, 1.4, .8, 16); D.P.litter(5.6, 1.6, .8, 16);
  // ---- the stage ----
  P.curtain(-7, -5.55, 13.75, st.top, 4.2, PAL.avocadoD, null, 9); P.curtain(5.55, 7, 13.75, st.top, 4.2, PAL.avocadoD, null, 9); P.curtain(-5.5, 5.5, 13.62, 3.62, 4.2, PAL.avocadoD, null, 40); { const fr = []; for (let x = -5.45; x <= 5.45; x += .055) { const t = new THREE.CylinderGeometry(.008, .014, .09, 6); t.translate(x, 3.58, -13.58); fr.push(t); } const fm = new THREE.Mesh(mergeGeoms(THREE, fr), new THREE.MeshStandardMaterial({ color: '#c9a03c', metalness: .5, roughness: .45 })); fm.name = 'valance_fringe'; fm.userData.role = 'cloth'; K.scene.add(fm); D.TALLY.add('valance_fringe', fr.length); }   // the pleated valance (clear of the banner) and its gold bullion fringe
  for (let i = 0; i < 18; i++) { const x = -5.2 + i * .61, g = K.grp(x, 9.62, st.top - .02, 0, 'footlight'); rbox(-.12, .12, -.08, .02, 0, .07, .02, mat('#2c2a30'), 'footlight_hood', 'metal', g); K.F.glow([x, 9.55, st.top + .05], .18, '#ffd9a0', .18); D.TALLY.add('footlight'); }
  for (const sx of [1]) { K.bar([sx * 3.7, st.y0 - .9, .9], [sx * 3.7, st.y0, st.top + .9], .02, K.M.brass, 'step_handrail', 'metal'); for (const yy of [st.y0 - .9, st.y0]) K.bar([sx * 3.7, yy, yy < st.y0 ? 0 : st.top], [sx * 3.7, yy, (yy < st.y0 ? .9 : st.top + .9)], .018, K.M.brass, 'handrail_post', 'metal'); }
  // the panel table stage left, front: cloth, pitcher, glasses, name tents, an ashtray, papers, a mic
  P.tableCloth(4.3, 11.0, 1.8, .6, 0, '#e8dcc0'); const T = [4.3, 11.0, .76 + st.top];
  P.pitcher(T[0] - .7, T[1] + .05, T[2]); P.glass(T[0] - .45, T[1] - .1, T[2], .5); P.glass(T[0] + .15, T[1] - .12, T[2], .8); P.glass(T[0] + .6, T[1] - .1, T[2], .2); P.ashtray(T[0] + .35, T[1] + .1, T[2], true);
  P.nameTent(T[0] - .45, T[1] - .22, T[2], 'DR. HUME', 180); P.nameTent(T[0] + .2, T[1] - .22, T[2], 'DR. LANE', 180); P.nameTent(T[0] + .75, T[1] - .22, T[2], 'CHAIR', 180); P.papers(T[0] - .2, T[1] + .05, T[2], 5); P.folder(T[0] + .55, T[1] + .12, T[2]); P.pencil(T[0] - .1, T[1] - .05, T[2] + .008);
  for (const x of [3.6, 4.3, 5.0]) K.F.chair(x, 11.5, 0, '#8a3a2a', null, {});   // panel chairs behind the table, facing the hall
  // flags at the back corners, PA speakers on stands, the flip chart, the projection screen and the slide projector on its cart
  P.flag(-5.0, 13.5, 0, 'us', null).position.y += st.top; P.flag(5.0, 13.5, 180, 'ca', null).position.y += st.top;
  for (const sx of [-1, 1]) { const g = K.grp(sx * 5.25, 10.0, st.top, 0, 'pa_stand'); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.28; K.bar([Math.cos(a) * .3, Math.sin(a) * .3, 0], [0, 0, .5], .014, K.M.black, 'pa_leg', 'metal', g); } K.cyl(0, 0, .5, 1.5, .02, K.M.chrome, 'pa_pole', 'metal', g); P.speaker(sx * 5.25, 10.0, st.top + 1.5, 0); }
  const fc = K.cnv(512, 680, (g, w, h) => { g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2f4a8a'; g.lineWidth = 9; g.lineCap = 'round'; g.font = 'bold 54px "DejaVu Sans", sans-serif'; g.fillStyle = '#2f4a8a';
    g.fillText('EGO', 60, 120); g.fillText('ERGO', 300, 240); g.fillText('EGO?', 80, 420); g.beginPath(); g.moveTo(180, 110); g.quadraticCurveTo(320, 60, 330, 190); g.stroke(); g.beginPath(); g.moveTo(330, 260); g.quadraticCurveTo(260, 420, 220, 400); g.stroke();
    g.strokeStyle = '#c8322c'; g.beginPath(); g.arc(256, 560, 70, 0, 6); g.stroke(); g.fillStyle = '#c8322c'; g.fillText('= ?', 340, 580); });
  P.easel(-5.9, 13.0, 25, fc).position.y += st.top; P.screen(4.7, 13.2, -10).position.y += st.top; P.projectorCart(6.2, 4.4, -60);
  P.micStand(5.6, 12.0, st.top, -30); P.cable([[HALL.podium[0], HALL.podium[1], st.top + .01], [-1.6, 12.4, st.top + .01], [-3.6, 13.3, st.top + .01], [-5.2, 13.5, st.top + .01]], null);
  P.plant(-6.5, 12.0, st.top, 'rubber', 1.3); P.plant(5.3, 12.4, st.top, 'fern', 1.2); // (the water glass now stands on the lectern's own side shelf)
  // ---- the back of the hall: coffee service and registration ----
  P.tableCloth(-4.6, .75, 2.0, .6, 0, '#f4ecd8'); const C = [-4.6, .75, .76];
  P.urn(C[0] - .7, C[1] + .05, C[2]); P.cupStack(C[0] - .3, C[1] + .1, C[2], 6); P.cupStack(C[0] - .15, C[1] - .05, C[2], 4); P.saucerStack(C[0] + .05, C[1] + .1, C[2], 9); P.sugar(C[0] + .25, C[1] - .08, C[2]); P.donuts(C[0] + .55, C[1], C[2]);
  for (let i = 0; i < 4; i++) P.cupSaucer(C[0] - .1 + i * .18, C[1] - .18, C[2]); P.pitcher(C[0] + .85, C[1] + .1, C[2]);
  P.tableCloth(4.6, .75, 1.8, .6, 0, '#e8dcc0'); const R = [4.6, .75, .76];
  { const badge = K.sign(['HELLO', 'my name is'], 128, 90, { bg: '#fbf8ef', ink: '#c8322c', px: 26 }); for (let i = 0; i < 14; i++) { const g = K.grp(R[0] - .7 + (i % 7) * .2, R[1] - .15 + Math.floor(i / 7) * .14, R[2] + .002, rr(-8, 8), 'name_badge'); K.decal(0, 0, .001, .09, .065, badge, 0, 'badge', g); g.children[g.children.length - 1].rotation.x = -Math.PI / 2; } D.TALLY.add('name_badge', 14); }
  P.clipboard(R[0] + .5, R[1] + .12, R[2]); P.penCup(R[0] + .75, R[1] + .15, R[2]); P.papers(R[0] + .2, R[1] + .1, R[2], 8); { const d = P.donuts(R[0] - .1, R[1] + .18, R[2]); d.scale.setScalar(.6); }
  P.coatRack(-6.3, 1.4); P.coatRack(6.3, 1.5, null, ['#3a3a40', '#7a5a3a', '#4a5a6a']); P.trashCan(-6.4, .5); P.plant(-1.5, .4, 0, 'fern', 1.1); P.plant(1.5, .4, 0, 'fern', 1.1);
  // ---- walls ----
  for (const y of [3, 6.5, 10]) for (const sx of [-1, 1]) P.sconce(sx * 6.98, y, 2.4, sx > 0 ? -90 : 90);
  [[-6.98, 4.7, 90, 11], [-6.98, 8.3, 90, 12], [6.98, 4.7, -90, 13], [6.98, 11.6, -90, 14], [-6.98, 11.6, 90, 15]].forEach(([x, y, yaw, sd]) => P.frameArt(x, y, 1.9, yaw, .9, .62, sd));
  P.exitSign(0, .005, 2.77, 180);   // above the door cornice (top 2.625), below the clock
  P.extinguisher(-6.96, 2.2, 90); P.extinguisher(6.96, 12.8, -90); P.switchPlate(-1.15, .02, 1.25, 180); P.switchPlate(6.97, 7.3, 1.25, -90); P.switchPlate(1.15, .02, 1.25, 180);
  for (const y of [2, 5.5, 9]) for (const sx of [-1, 1]) P.vent(sx * 6.98, y, 3.7, sx > 0 ? -90 : 90, .55, .22); for (const sx of [-1, 1]) P.speaker(sx * 6.75, 1.2, 3.2, sx > 0 ? -125 : 125);
  { const g = K.grp(6.97, 9.6, 1.5, -90, 'thermostat'); rbox(-.06, .06, -.03, 0, -.06, .06, .03, mat('#e8dcc0'), 'thermostat', 'plastic', g); D.TALLY.add('thermostat'); }
  // ceiling: acoustic tiles grid, crown moulding, drum pendants
  { const t = K.cnv(256, 256, (g, w, h) => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = rr() > .5 ? '#d8ceb8' : '#fbf6ea'; g.fillRect(rr(0, w), rr(0, h), 1.5, 1.5); } g.fillStyle = '#b8ae98'; g.fillRect(0, 0, w, 4); g.fillRect(0, 0, 4, h); });
    t.repeat.set(14, 14); const m = K.add(new THREE.PlaneGeometry(14, 14), K.toon('#ffffff', { map: t }), 'ceiling_tiles', 'plaster', K.V(0, 7, 4.17), null, false); m.rotation.x = Math.PI / 2; }
  for (const [x0, x1, y0, y1] of [[-7, 7, 13.85, 14], [-7, -6.85, 0, 14], [6.85, 7, 0, 14], [-7, 7, 0, .15]]) rbox(x0, x1, y0, y1, 4.05, 4.18, .01, mat(PAL.walnutD), 'crown_moulding', 'wood', null);
  for (const y of [3.5, 7]) for (const x of [-3, 3]) { const g = K.grp(x, y, 3.5, 0, 'drum_pendant'); K.bar([0, 0, .2], [0, 0, .7], .006, K.M.brass, 'pendant_rod', 'metal', g); D.lathe([[0, 0], [.3, 0], [.3, .22], [0, .22]], mat('#d0a23a', { side: THREE.DoubleSide }), 'drum_shade', 'cloth', [0, 0, 0], g, 28); K.F.glow([x, y, 3.45], .7, '#ffe2b0', .3); D.TALLY.add('pendant'); }
  // the floor: a dropped program, a crumpled ball, a lost pen
  for (let i = 0; i < 5; i++) P.paperBall(rr(-6, 6), rr(1.5, 2.8)); P.pen(-.6, 6.0, 0); P.pencil(2.4, 3.1, 0);
}
function dressCorridor(K, D, THREE) {
  const { P, mat, rbox } = D, rr = K.rr;
  for (const x of [-5.6, 5.6]) P.sconce(x, -3.98, 2.1, 180); P.exitSign(-6.2, -.15, 2.7, 0);
  { const g = K.grp(-5.3, -3.6, 0, 0, 'corridor_bench'); rbox(-.7, .7, -.2, .2, .42, .47, .02, K.M.walnut, 'bench_seat', 'wood', g); for (const s of [-1, 1]) K.bar([s * .62, 0, 0], [s * .62, 0, .42], .03, K.M.black, 'bench_leg', 'metal', g); P.papers(-.3, 0, .47, 3, g); P.hat(.3, 0, .47, '#4a4038', g); D.TALLY.add('bench'); }
  P.ashStand(-3.9, -3.7); P.ashStand(3.6, -3.7); P.plant(5.9, -3.55, 0, 'rubber', 1.2); P.plant(-6.4, -3.5, 0, 'fern', 1.0);
  { const g = K.grp(2.6, -3.85, 0, 0, 'water_fountain'); rbox(-.22, .22, -.18, .1, 0, .95, .04, mat('#c9d2da'), 'fountain_body', 'metal', g); D.lathe([[0, 0], [.18, 0], [.2, .06], [.18, .07], [0, .02]], K.M.chrome, 'fountain_basin', 'metal', [0, -.05, .95], g, 22); K.bar([0, -.05, .97], [.03, -.1, 1.02], .008, K.M.chrome, 'fountain_spout', 'metal', g); D.TALLY.add('water_fountain'); }
  P.frameArt(-1.8, -3.99, 1.6, 180, .7, .5, 21); P.frameArt(4.3, -3.99, 1.6, 180, .9, .6, 22); P.switchPlate(-1.1, -.14, 1.25, 0); P.vent(-.2, -3.98, 2.7, 180, .5, .2);
  { const map = K.sign(['HOTEL', 'ROOM 1  ROOM 2  ->', 'LOBBY <-'], 512, 300, { bg: '#2f6a6c', ink: '#f4efe2', px: 50 }); K.decal(-2.95, -3.985, 1.55, .8, .48, map, 180, 'hotel_directory'); D.TALLY.add('directory'); }
  { const g = K.grp(6.2, -1.5, 0, -90, 'chair_stack'); for (let i = 0; i < 5; i++) K.F.chair(0, 0, 0, PAL.mustard, g).position.y = i * .07; D.TALLY.add('stacked_chair', 5); }
  { const g = K.grp(-6.0, -1.0, 0, 30, 'luggage_cart'); for (const sx of [-1, 1]) for (const sy of [-1, 1]) D.sphere([sx * .4, sy * .25, .07], .07, K.M.black, 'cart_wheel', 'plastic', g); rbox(-.5, .5, -.3, .3, .1, .14, .02, mat('#a8a090'), 'cart_deck', 'metal', g);
    for (const sx of [-1, 1]) { K.bar([sx * .45, 0, .14], [sx * .45, 0, 1.6], .02, K.M.brass, 'cart_post', 'metal', g); } D.tube([[-.45, 0, 1.6], [0, 0, 1.75], [.45, 0, 1.6]], .02, K.M.brass, 'cart_arch', 'metal', g); P.briefcase(-.2, 0, .14, 90, '#3a2a20', g); P.briefcase(.2, .05, .14, 90, '#6a4a2a', g); D.TALLY.add('luggage_cart'); }
}
