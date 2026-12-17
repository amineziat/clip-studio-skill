// SET P2 OFFICE (expert-nonsense, rough board 2026-12-17): the Researcher's university office, late afternoon. Origin x 100.
// Room x 97..103, y 0..5.2, ceiling 2.9. Venetian blinds on the WEST wall: light B, a low gold sun #ffcf86 through the slats (stripes on everyone).
// Steel desk facing the camera side (-Y) with the typewriter, rotary phone, mug, stacked journals; the hero props: the thin magazine "GAME MATH",
// the brass name plate "DR. FOX", the long resume page (state "resume" 0..1 unrolls it over the desk edge to the floor).
// Small chalkboard on the EAST wall (the coaching board): state "circle" 0..1 draws the chalk circle of arrows live, "word" 0..1 writes FLUMMOXIMATION,
// "zero" 0..1 chalks the big 0. Wall clock on the north wall (60 minutes). Avocado filing cabinet, diplomas, a bookshelf, a desk fan.
import { makeKit, PAL } from './kit70.js';
export const OFF = { O: 100, desk: [100, 2.7], board: { x: 102.97, y: 2.4, z: 1.55, w: 1.8, h: 1.05 }, clock: [100.9, 5.17, 2.25], mag: [99.75, 2.45, .765], plate: [100.25, 2.42, .765], resume: [100.55, 2.5, .765] };

export async function build(THREE, scene, film, ctx) {
  const pl = ctx.place || {}, K = makeKit(THREE, scene, ctx, 31), { box, bar, cyl, F, M, TEX, TM, V, decal, sign, room, point } = K, O = OFF.O;
  K.hideSky();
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
  const D = OFF.desk; F.desk(D[0], D[1], 180, 1.6, .8);   // front toward the room's north side? the researcher sits north of it, so the drawers face him: yaw 180
  F.typewriter(D[0] - .45, D[1] + .12, .76, 180); F.phone(D[0] + .62, D[1] + .2, .76, 200, PAL.mustard); F.mug(D[0] + .35, D[1] + .28, .76, PAL.orange); F.books(D[0] - .7, D[1] + .3, .76, 90, 5);
  for (let i = 0; i < 4; i++) box(D[0] + .55, D[0] + .78, D[1] - .3, D[1] - .02, .76 + i * .025, .78 + i * .025, ctx.toon([PAL.cream, '#e8d8b0', PAL.mustard, '#d9c9a4'][i]), 'journal_stack', 'plaster');
  // HERO: the thin magazine GAME MATH (one sheet thick)
  const mag = K.grp(OFF.mag[0], OFF.mag[1], OFF.mag[2], 8, 'magazine_game_math'); box(-.105, .105, -.14, .14, 0, .004, K.toon('#ffffff', { map: sign(['GAME', 'MATH'], 256, 340, { bg: PAL.teal, ink: '#f6f3ea', px: 64, after: (g, w, h) => { g.fillStyle = PAL.mustard; g.beginPath(); g.arc(w / 2, h * .78, 34, 0, 7); g.fill(); g.fillStyle = PAL.ink; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.fillText('VOL. 1', w / 2, h * .95); } }) }), 'magazine_cover', 'plaster', mag);
  // HERO: the brass desk name plate DR. FOX
  const plate = K.grp(OFF.plate[0], OFF.plate[1], OFF.plate[2], 180, 'name_plate'); box(-.16, .16, -.03, .03, 0, .02, M.walnut, 'plate_base', 'wood', plate); const pm = box(-.15, .15, -.012, .012, .02, .09, M.brass, 'plate_brass', 'metal', plate); pm.rotation.x = -.35;
  K.decal(0, -.03, .056, .28, .06, sign(['DR. FOX'], 512, 110, { ink: PAL.walnutD, px: 84 }), 0, 'plate_text', plate); plate.children[plate.children.length - 1].rotation.x = -.35;
  // HERO: the resume page, unrolls over the front edge of the desk to the floor (state resume 0..1)
  const resTex = K.cnv(256, 1600, (g, w, h) => { g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.fillStyle = PAL.ink; g.font = 'bold 34px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.fillText('DR. FOX', w / 2, 50); g.font = 'bold 22px "DejaVu Sans", sans-serif'; g.fillText('M.D.  Ph.D.', w / 2, 84); g.font = '15px "DejaVu Sans", sans-serif'; g.textAlign = 'left'; for (let y = 120; y < h - 20; y += 22) { g.fillStyle = 'rgba(42,26,31,.75)'; g.fillRect(24, y, (y * 37) % 120 + 80, 7); g.fillRect(24 + ((y * 37) % 120) + 92, y, 60, 7); } }, false);
  const resG = K.grp(OFF.resume[0], OFF.resume[1], OFF.resume[2], 0, 'resume_page'); const resTop = K.add(new THREE.PlaneGeometry(.21, .3), K.toon('#ffffff', { map: resTex, side: THREE.DoubleSide }), 'resume_top', 'plaster', V(0, 0, .003), resG, false); resTop.rotation.x = -Math.PI / 2;
  const resHang = K.add(new THREE.PlaneGeometry(.21, 1), K.toon('#ffffff', { map: resTex, side: THREE.DoubleSide }), 'resume_hang', 'plaster', null, resG, false); resHang.geometry.translate(0, -.5, 0);
  // filing cabinet, bookshelf with journals, diplomas, desk lamp, fan, coat stand
  F.cabinet(O + 2.55, 4.75, 0, PAL.avocado); F.cabinet(O + 2.05, 4.75, 0, PAL.avocado);
  { const g = K.grp(O - 1.6, 5.0, 0, 0, 'bookshelf'); box(-.6, .6, -.15, .15, 0, 2.0, M.walnut, 'shelf_body', 'wood', g); for (let i = 0; i < 4; i++) { box(-.56, .56, -.16, .14, .2 + i * .45, .23 + i * .45, M.walnutL, 'shelf_board', 'wood', g); F.books(0, 0, .23 + i * .45, 0, 12, g); } }
  const dip = K.cnv(256, 200, (g, w, h) => { g.fillStyle = '#f6efd8'; g.fillRect(0, 0, w, h); g.strokeStyle = PAL.brass; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = PAL.ink; g.font = 'bold 22px serif'; g.textAlign = 'center'; g.fillText('DIPLOMA', w / 2, 60); g.fillRect(50, 90, w - 100, 5); g.fillRect(70, 112, w - 140, 5); g.fillStyle = '#c8622a'; g.beginPath(); g.arc(w - 60, h - 50, 18, 0, 7); g.fill(); }, false);
  for (const [x, z] of [[O + .2, 1.95], [O + .85, 1.95], [O + .52, 1.45]]) F.frame(x, 5.18, z, 0, .48, .37, dip);
  F.plant(O - 2.5, 4.7, 0, 1);
  { const g = K.grp(D[0] + .7, D[1] - .3, .76, 210, 'desk_fan'); cyl(0, 0, 0, .03, .08, M.black, 'fan_base', 'metal', g); bar([0, 0, .03], [0, 0, .22], .01, M.chrome, 'fan_stem', 'metal', g); const cage = K.add(new THREE.TorusGeometry(.12, .008, 6, 24), M.chrome, 'fan_cage', 'metal', V(0, -.02, .28), g); }
  // the coaching chalkboard on the EAST wall (faces west, -X): redrawn live
  const B = OFF.board; const wb = F.wallBoard(B.x, B.y, B.z, -90, B.w, B.h, null);
  const drawBoard = (circle, word, zero) => { const c = wb.tex.userData.canvas, g = c.getContext('2d'), W = c.width, H = c.height; const fresh = K.boardTex(null); g.drawImage(fresh.userData.canvas, 0, 0); const C = K.chalk;
    if (circle > 0) { const N = Math.round(circle * 64), pts = []; for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + i / 64 * 6.1; pts.push([W * .3 + Math.cos(a) * 240, H * .48 + Math.sin(a) * 240]); } C.line(g, pts, 10); if (circle >= 1) { for (const a of [0, 2.1, 4.2]) C.arrowHead(g, W * .3 + Math.cos(a) * 240, H * .48 + Math.sin(a) * 240, a + Math.PI / 2, 34, 10); } }
    if (word > 0) { const t = 'FLUMMOXIMATION', n = Math.round(word * t.length); C.text(g, t.slice(0, n), W * .58, H * .3, 86, -.03); }
    if (zero > 0) { const N = Math.round(zero * 60), pts = []; for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + i / 60 * 6.283; pts.push([W * .76 + Math.cos(a) * 110, H * .66 + Math.sin(a) * 160]); } C.line(g, pts, 14); if (zero >= 1) C.line(g, [[W * .62, H * .92], [W * .9, H * .92]], 10); }
    wb.tex.needsUpdate = true; };
  const clock = F.clock(OFF.clock[0], OFF.clock[1], OFF.clock[2], 0, .2);
  // ceiling lamp (warm, low) + the sun through the blinds
  F.lampShade(O, 2.6, 2.4); point([O, 2.6, 2.2], '#ffd9a0', 3, 8, false, 'office_lamp');
  point([O + 1.5, 1, 2.2], '#ffe7c4', 4, 9, false, 'office_fill');
  K.aimSun([O, 2.6, .8], [-8, .6, 2.6], 6, 2.6, '#ffcf86');
  const stateAt = K.states(pl, { circle: 0, word: 0, zero: 0, resume: 0, plate: 0, mag: 0 }); let last = '';
  const update = (f, t) => { const s = stateAt(f), key = [s.circle, s.word, s.zero].map(v => v.toFixed(3)).join('|'); if (key !== last) { last = key; drawBoard(s.circle, s.word, s.zero); }
    const L = .02 + s.resume * .75; resHang.scale.set(1, L, 1); resHang.position.copy(V(0, -.22, 0)); resHang.rotation.set(0, 0, 0); resHang.visible = s.resume > 0;   // hangs down the desk's front edge (camera side)
    plate.position.copy(V(OFF.plate[0], OFF.plate[1] - .35 * s.plate, OFF.plate[2])); clock.set(4 * 60 + 15 + (s.clockspin || 0), (t * 60) % 60); };
  update(0, 0);
  return { update, anchors: { board: [B.x - .05, B.y, B.z], clock: [OFF.clock[0], OFF.clock[1] - .05, OFF.clock[2]], magazine: OFF.mag, plate: OFF.plate, resume: [OFF.resume[0], OFF.resume[1] - .3, .5] } };
}
