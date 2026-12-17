// SET P1 HALL + P3 CORRIDOR (expert-nonsense, rough board 2026-12-17). One building, plan metres, Z up, origin = hall floor centre of the south wall.
// HALL: x -7..7, y 0..14, ceiling 4.2. Stage platform x -5.5..5.5, y 9.6..14, top .45. Podium, rolling CHALKBOARD (the signature: the board of nonsense),
//   walnut wall panels, burnt-orange carpet, mustard chairs in 5 rows facing the stage (+Y), banner "PSYCHIATRY CONFERENCE 1970", side door east,
//   the hall clock over the double doors (south wall, facing the stage), overhead projector. Light A: warm amber stage spot #ffc27a on the speaker, teal fill #7fa6b8;
//   state "house" 0..1 brings the house lights up (A2).
// CORRIDOR: y -4..0, cool fluorescent #dff3ff, patterned carpet, the double doors with brass push plates and the sign "ROOM 1  LECTURE 8 PM",
//   a warm bar of stage light under the doors, a fire hose cabinet, a corridor clock. One tube flickers (state "flicker").
// Modes (places.<name>.mode): "hall" | "corridor": the same building; the mode only sets the light balance.
import { makeKit, drawNonsense, PAL } from './kit70.js';
export const HALL = { stage: { y0: 9.6, top: .45 }, podium: [-1.15, 11.25], board: { x: 1.75, y: 12.7, w: 2.7, h: 1.45, zc: 1.78 }, speaker: [.35, 11.65], sideDoor: [7, 8.2], doors: [0, 0], clock: [0, .03, 3.25] };
export const ROWS = [7.5, 6.5, 5.5, 4.5, 3.5], SEATS_X = [-4.6, -3.8, -3.0, -2.2, -1.4, 1.4, 2.2, 3.0, 3.8, 4.6];

export async function build(THREE, scene, film, ctx) {
  const pl = ctx.place || {}, mode = pl.mode || 'hall', K = makeKit(THREE, scene, ctx, 23), { box, bar, cyl, F, M, TEX, TM, V, decal, sign, room, point, spot } = K;
  K.hideSky();
  // ---------- shells ----------
  const panels = TM(TEX.panels(PAL.walnut), '#ffffff', 1.6), carpet = TM(TEX.carpet(), '#ffffff', 1.4), ceil = TM(TEX.plaster('#e8dcc2'), '#ffffff', 2);
  room({ x0: -7, x1: 7, y0: 0, y1: 14, h: 4.2, floor: carpet, walls: { all: panels }, ceil });
  const cor = TM(TEX.carpet('#2f6a6c', '#1f4a4c', PAL.mustard), '#ffffff', 1.2), paper = TM(TEX.wallpaper(), '#ffffff', 1.4);
  box(-7.12, 7.12, -4.12, 0, -.12, 0, cor, 'corridor_floor', 'ground', scene, false); box(-7.12, 7.12, -4.12, -4, 0, 3, paper, 'corridor_wall_s', 'plaster', scene, false); box(-7.12, -7, -4, 0, 0, 3, paper, 'corridor_wall_w', 'plaster', scene, false); box(7, 7.12, -4, 0, 0, 3, paper, 'corridor_wall_e', 'plaster', scene, false);
  box(-7.12, 7.12, -4.12, 0, 3, 3.1, TM(TEX.plaster('#eef0ea'), '#ffffff', 2), 'corridor_ceiling', 'plaster', scene, false);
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
  for (const sx of [-1, 1]) for (let i = 0; i < 7; i++) { const x = sx * (5.6 + i * .2); cyl(x, 13.7 - i * .02, st.top, 4.2, .13, K.toon(K.jit(PAL.avocadoD, .6)), 'curtain_fold', 'cloth'); }
  box(-7, 7, 13.4, 14, 3.75, 4.2, K.toon(PAL.avocadoD), 'curtain_valance', 'cloth', scene, false);
  // banner
  decal(0, 13.95, 3.35, 6.2, .62, sign(['PSYCHIATRY CONFERENCE 1970'], 2048, 205, { bg: PAL.mustard, border: PAL.walnutD, bw: 14, px: 120, ink: PAL.walnutD, spacing: 6 }), 0, 'banner_conference');
  // the podium and the board of nonsense
  F.podium(HALL.podium[0], HALL.podium[1], st.top, 0);
  const B = HALL.board, stage = pl.state && pl.state.board != null ? pl.state.board : 1;
  const board = F.rollingBoard(B.x, B.y, st.top, 0, B.w, B.h, B.zc, (g, w, h, C) => drawNonsense(g, w, h, C, stage));
  // overhead projector on a cart at the stage edge + its square of light on the back wall
  { const g = K.grp(3.9, 10.3, st.top, -20, 'overhead_projector'); box(-.25, .25, -.2, .2, 0, .7, M.black, 'ohp_cart', 'metal', g); box(-.2, .2, -.2, .2, .7, .86, ctx.toon('#d8d2c4'), 'ohp_body', 'metal', g); bar([0, .12, .86], [0, .12, 1.25], .02, M.steel, 'ohp_arm', 'metal', g); box(-.08, .08, .02, .2, 1.22, 1.3, M.black, 'ohp_head', 'metal', g); }
  // water jug table, flags of nothing: a plant either side of the stage
  F.plant(-4.6, 12.8, st.top, 1.2); F.plant(5.0, 12.8, st.top, 1.1);
  // side door (east wall) where the Researcher stands
  { const g = K.grp(6.99, HALL.sideDoor[1], 0, -90, 'side_door'); box(-.55, .55, -.06, .06, 0, 2.25, ctx.toon(PAL.walnutD), 'side_door_frame', 'wood', g); box(-.48, .48, -.07, -.04, 0, 2.18, TM(TEX.wood(PAL.walnutL), '#ffffff', .8), 'side_door_leaf', 'wood', g); box(.3, .4, -.1, -.07, 1.0, 1.05, M.brass, 'side_door_handle', 'metal', g);
    decal(0, -.08, 2.4, .7, .2, sign(['EXIT'], 256, 72, { bg: '#2f8f5a', ink: '#f4f1e6', px: 56 }), 0, 'exit_sign', g, false, 'lamp'); }
  // ---------- audience: 5 rows of mustard chairs facing the stage ----------
  for (const y of HALL_ROWS()) for (const x of SEATS_X) F.chair(x + K.rr(-.03, .03), y, 180 + K.rr(-3, 3));
  function HALL_ROWS() { return ROWS; }
  // the double doors (hall side) and the clock above them, facing the stage
  const doors = F.doubleDoor(0, 0, 0, 180, 1.8, 2.3);
  const clock = F.clock(HALL.clock[0], HALL.clock[1] + .02, HALL.clock[2], 180, .34);
  // wall sconces (amber) along the side walls
  for (const y of [3, 6.5, 10]) for (const sx of [-1, 1]) { const x = sx * 6.9; const g = K.grp(x, y, 2.4, sx > 0 ? -90 : 90, 'sconce'); box(-.12, .12, -.1, 0, -.1, .1, M.brass, 'sconce_plate', 'metal', g); K.add(new THREE.SphereGeometry(.09, 12, 8), K.basic('#ffd08a'), 'sconce_globe', 'lamp', V(0, -.14, 0), g, false); }
  // ceiling: recessed lamps grid (lit by "house")
  const house = []; for (const y of [2.5, 5.5, 8.5]) for (const x of [-4.5, -1.5, 1.5, 4.5]) { const m = K.add(new THREE.CircleGeometry(.16, 20), K.basic('#fff3d8'), 'ceiling_lamp_lens', 'lamp', V(x, y, 4.19), scene, false); m.rotation.x = Math.PI / 2; house.push(m); }
  // ---------- corridor dressing ----------
  decal(1.45, -.135, 1.65, .7, .42, sign(['ROOM 1', 'LECTURE 8 PM'], 512, 300, { bg: '#f4efe2', border: PAL.brass, bw: 16, px: 84, ink: PAL.walnutD }), 0, 'door_sign');
  { const g = K.grp(-3.6, -.13, 1.1, 0, 'fire_hose_cabinet'); box(-.35, .35, -.14, 0, 0, .8, ctx.toon('#c8622a'), 'hose_cabinet', 'metal', g); box(-.3, .3, -.15, -.14, .05, .75, M.glass, 'hose_glass', 'glass', g); K.add(new THREE.TorusGeometry(.18, .05, 8, 20), ctx.toon('#d9c9a4'), 'hose_coil', 'cloth', V(0, -.08, .42), g); }
  const cClock = F.clock(-1.8, -3.98, 2.3, 0, .2);
  F.plant(5.6, -3.5, 0, 1.1); F.plant(-6.3, -3.5, 0, 1.0);
  for (const x of [-4.2, 3.2]) F.frame(x, -3.99, 1.65, 0, .9, .65, TEX.wallpaper('#c8622a', '#d0a23a', '#2f6a6c'));
  // warm bar of stage light under the closed doors (corridor side), and the fluorescent tubes
  const under = K.add(new THREE.PlaneGeometry(1.7, .5), new THREE.MeshBasicMaterial({ color: '#ffb35a', transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), 'door_light_bar', 'lamp', V(0, -.25, .006), scene, false); under.rotation.x = -Math.PI / 2; under.userData.noExport = true;
  const tubes = []; for (const x of [-4.5, -1.5, 1.5, 4.5]) { box(x - .7, x + .7, -2.2, -1.8, 2.94, 3, ctx.toon('#d8dcd8'), 'tube_housing', 'metal', scene, false); const t = box(x - .62, x + .62, -2.12, -1.88, 2.92, 2.94, K.basic('#eefaff'), 'fluorescent_tube_lens', 'lamp', scene, false); tubes.push(t); }
  // ---------- lights ----------
  const hall = mode === 'hall', S = HALL.speaker;
  const spotL = spot([S[0] - .4, 5.2, 4.05], [S[0], S[1], 1.4], '#ffc27a', hall ? 70 : 40, .2, .55, 30, true, 'stage_spot');
  F.cone([S[0] - .4, 5.2, 4.0], [S[0], S[1], .45], .8, '#ffc27a', .028, 'stage_spot_cone');
  { const g = K.grp(S[0] - .4, 5.15, 4.05, 0, 'stage_spot_lamp'); cyl(0, 0, -.2, .15, .16, M.black, 'spot_can', 'metal', g, .2); }
  const fill = point([-3.5, 9, 3.2], '#7fa6b8', hall ? 10 : 3, 16, false, 'teal_fill'); point([3.5, 4, 3.4], '#ffcf96', hall ? 7 : 2, 14, false, 'warm_house_fill');
  const sconceL = []; for (const y of [3, 6.5, 10]) for (const sx of [-1, 1]) sconceL.push(point([sx * 6.5, y, 2.4], '#ffb86a', 1.4, 6, false, 'sconce_light'));
  const houseL = [point([-3, 4, 3.9], '#fff0d0', 0, 16), point([3, 4, 3.9], '#fff0d0', 0, 16), point([0, 8.5, 3.9], '#fff0d0', 0, 16)];
  const corL = [-4.5, -1.5, 1.5, 4.5].map(x => point([x, -2, 2.7], '#dff3ff', hall ? 1.5 : 5, 7, false, 'corridor_fluo'));
  const spill = point([0, -.4, .3], '#ffb35a', hall ? 0 : 3, 3, false, 'door_spill');
  let hemi = null; scene.traverse(o => { if (o.isHemisphereLight) hemi = o; }); const hemi0 = hemi ? hemi.intensity : 1;
  K.aimSun(hall ? [0, 7, 0] : [0, -2, 0], [-2, -3, 8], 10, hall ? .45 : .35, hall ? '#ffd9a8' : '#e8f4ff');
  // smoke curl in the spot cone (sprites drifting slowly)
  const smoke = []; for (let i = 0; i < 5; i++) { const sp = F.glow([S[0] - .2 + K.rr(-.3, .3), 8 + K.rr(0, 3), 2.4 + K.rr(0, 1.2)], K.rr(.9, 1.6), '#ffd9a0', .06); smoke.push({ sp, p0: sp.position.clone(), ph: K.rr(0, 6.28) }); }
  const stateAt = K.states(pl, { house: 0, doors: 0, flicker: 0, minutes: 0, board: stage, spot: 1, tick: 0 });
  let lastBoard = stage;
  const update = (f, t) => { const s = stateAt(f); const h = s.house; houseL.forEach(l => l.intensity = h * 9); house.forEach(m => m.material.color.set(h > .1 ? '#fff6e0' : '#9a8a70')); if (hemi) hemi.intensity = hemi0 * (.55 + .6 * h); spotL.intensity = (hall ? 70 : 40) * s.spot * (1 - .5 * h);
    doors.open(s.doors); setFormTick(s.tick > .5); spill.intensity = (hall ? 0 : 3) * (1 + 3 * s.doors); clock.set(8 * 60 + 2 + s.minutes, (t * 60) % 60); cClock.set(7 * 60 + 58, (t * 60) % 60);
    const fl = s.flicker > 0 && (Math.sin(t * 23) + Math.sin(t * 7.3)) > 1.1 ? .25 : 1; tubes[2].material.color.set(fl < 1 ? '#7c8a90' : '#eefaff'); corL[2].intensity = (hall ? 1.5 : 5) * fl;
    for (const k of smoke) { k.sp.position.set(k.p0.x + Math.sin(t * .4 + k.ph) * .25, k.p0.y + ((t * .08 + k.ph) % 1) * .4, k.p0.z); }
    if (s.board !== lastBoard) { lastBoard = s.board; const c = board.tex.userData.canvas, g = c.getContext('2d'); const nb = K.boardTex((g2, w, h2, C) => drawNonsense(g2, w, h2, C, s.board)); board.mesh.material.map = nb; board.mesh.material.needsUpdate = true; } };
  update(0, 0);
  const anchors = { board: [B.x, B.y - .06, st.top + B.zc], podium: [HALL.podium[0], HALL.podium[1] - .3, st.top + 1.05], clock: [0, .05, HALL.clock[2]], doors: [0, 0, 1.2], sign: [1.45, -.14, 1.65], spot: [S[0], S[1], 1.4] };
  return { update, anchors };
}

// held3d builder: the SURVEY FORM ("HAVE YOU READ HIS PUBLISHED WORK?  YES / NO"); every copy is redrawn when the hall state "tick" turns on (the one YES)
const FORMS = []; let TICK = 0;
const drawForm = (g, w, h, tick) => { g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1a1f'; g.textAlign = 'left'; g.font = 'bold 30px "Liberation Sans", "DejaVu Sans", Arial, sans-serif'; g.fillText('LECTURE SURVEY', 28, 50); g.fillRect(28, 64, w - 56, 4);
  g.font = 'bold 34px "Liberation Sans", "DejaVu Sans", Arial, sans-serif'; ['HAVE YOU READ', 'HIS PUBLISHED', 'WORK?'].forEach((t, i) => g.fillText(t, 28, 130 + i * 44));
  for (const [i, t] of [[0, 'YES'], [1, 'NO']]) { const x = 40 + i * 190, y = 300; g.lineWidth = 5; g.strokeStyle = '#2a1a1f'; g.strokeRect(x, y - 34, 44, 44); g.fillText(t, x + 60, y); }
  if (tick) { g.strokeStyle = '#1f3f8a'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(44, 274); g.lineTo(62, 300); g.lineTo(98, 248); g.stroke(); } g.fillStyle = 'rgba(42,26,31,.4)'; for (let y = 350; y < h - 20; y += 26) g.fillRect(28, y, w - 56 - (y % 3) * 40, 6); };
export function buildForm(THREE, opts = {}) {
  const c = document.createElement('canvas'); c.width = 384; c.height = 500; const g = c.getContext('2d'); drawForm(g, c.width, c.height, TICK);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const grp = new THREE.Group(); grp.name = 'survey_form';
  const m = new THREE.Mesh(new THREE.PlaneGeometry(.21, .28), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false })); m.position.set(0, .14, 0); m.name = 'form_paper'; m.userData.role = 'plaster'; grp.add(m);
  FORMS.push({ g, c, tex }); return { group: grp, grip: new THREE.Vector3(0, .02, 0), tip: new THREE.Vector3(0, .28, 0) };
}
export function setFormTick(on) { const t = on ? 1 : 0; if (t === TICK) return; TICK = t; for (const F of FORMS) { drawForm(F.g, F.c.width, F.c.height, TICK); F.tex.needsUpdate = true; } }
