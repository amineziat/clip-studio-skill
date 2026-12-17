// taperoom_detail.js: P4 TAPE ROOM, full rebuild of the dressing (2026-12-17, CB: the tape room had "no details").
// A 1970 university / hospital AV room at night. Everything here is built from real parts (rounded and bevelled boxes, lathes, tubes,
// extrusions with holes), textured, with wear. Plan metres, Z up, front of every local frame = -Y (kit70). Room x 197..203, y 0..6.4, h 2.8.
//   shell      painted concrete block walls in two tones with a walnut chair rail and vinyl cove base; the north (screen) wall in real walnut
//              planks; a suspended tile ceiling with dead troffers; a commercial loop carpet with a worn lane, coffee stains and burns
//   window     west wall: a real opening, casing, stool, apron, steel sash, glass with a glint, venetian blinds (slats tilted open, ladder
//              tapes, cord, wand) and the campus at night outside (lit windows, moon); the moon throws slat stripes into the room
//   hero       the TV (walnut cabinet, bevelled bezel with a rounded screen hole, CRT glass bulge, chrome trim, channel dials, knobs, grille,
//              rabbit ears, carry handle) on a steel AV cart with casters; the vertical video deck with flanged reels that turn, head drum,
//              guides, capstan, tape path, piano keys, lit VU meters with moving needles, a counter
//   rest       16mm projector on a tripod stand, pull-down screen, steel shelving of labelled tape boxes / reels / cans, coffee station
//              (percolator, styrofoam cups, creamer, sugar, stirrers, coffee fund can, donuts, ashtray), cork board with legible notices,
//              door with wired glass to a lit corridor, hanging EXIT sign, wall clock, radiator, coat rack, folded chairs, cables with tape
//   air life   dust motes in the TV light, steam from the percolator and a cup, smoke from the coffee ashtray (far from any face)
// Folding chairs stand exactly on TAPE.rows x TAPE.seats, facing the TV (yaw 180), seat top at SEAT_H. Cameras (x 199.9..202.7, y 3.0..4.6) stay clear.
import { makeProps } from './props70.js';
import { PAL, SEAT_H } from './kit70.js';
import { makeDetail, mergeGroup } from './detail70.js';
import { makeArt } from './art70.js';

export function dressTapeRoom(K, THREE, ctx, film, TAPE) {
  const D = makeProps(K, THREE, ctx), { P, mat, rbox, lathe, tube, sphere, TALLY } = D;
  const { box, bar, cyl, grp, add, decal, sign, cnv, V, M, TEX, TM, F, rr, jit, basic, toon, scene } = K;
  const PI = Math.PI, O = TAPE.O, H = 2.8, X0 = O - 3, X1 = O + 3, YN = 6.4, R1 = K.rnd, T = (k, n = 1) => TALLY.add(k, n);
  const ROOT = grp(0, 0, 0, 0, 'tape_static');   // static dressing: merged per material at the end (DENSITY_RULES speed rule)
  const anim = [], GC = {};
  const shade = (hex, dl, ds = 0) => '#' + new THREE.Color(hex).offsetHSL(0, ds, dl).getHexString();
  const unlit = (c, o = {}) => basic(c, { toneMapped: false, ...o });
  const decalMat = (tex, o = {}) => { const m = toon('#ffffff', { map: tex, transparent: true, ...o }); m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -4; return m; };
  // a label wrapped on a round body (open cylinder segment facing faceDeg: 0 = front -Y, 180 = back), never a flat card floating off a curve
  const wrapL = (parent, x, y, z, r, h, tex, faceDeg, span, name = 'wrap_label') => add(new THREE.CylinderGeometry(r, r, h, 18, 1, true, faceDeg * PI / 180 - span / 2, span), decalMat(tex), name, 'plaster', V(x, y, z), parent, false);
  // a flat decal lying on a horizontal surface (floor, shelf, lid), rotated rot (rad) about Z
  const flat = (parent, x, y, z, w, d, tex, rot, name, op = 1) => { const m = add(new THREE.PlaneGeometry(w, d), decalMat(tex, { opacity: op, depthWrite: false }), name, 'plaster', V(x, y, z), parent, false); m.rotation.set(-PI / 2, 0, rot); return m; };
  const txt = (lines, w, h, o) => sign(lines, w, h, o);
  const rrPts = (cx, cy, w, h, r, n = 6) => { const pts = [], corner = (x, y, a0) => { for (let i = 0; i <= n; i++) { const a = a0 + i / n * PI / 2; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } };
    corner(cx + w / 2 - r, cy - h / 2 + r, -PI / 2); corner(cx + w / 2 - r, cy + h / 2 - r, 0); corner(cx - w / 2 + r, cy + h / 2 - r, PI / 2); corner(cx - w / 2 + r, cy - h / 2 + r, PI); return pts; };
  const rrPath = (cx, cy, w, h, r) => { const p = new THREE.Path(); rrPts(cx, cy, w, h, r).forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); return p; };
  // a reel flange: a disc with a hub hole and n windows (extruded along local three-Z = plan -Y)
  const reelGeo = (r, t, nh = 3) => GC['reel' + r + t + nh] ||= (() => { const s = new THREE.Shape(); s.absarc(0, 0, r, 0, PI * 2, false); const hub = new THREE.Path(); hub.absarc(0, 0, r * .1, 0, PI * 2, true); s.holes.push(hub);
    for (let i = 0; i < nh; i++) { const a = i / nh * PI * 2 + .3, hp = new THREE.Path(); hp.absarc(Math.cos(a) * r * .58, Math.sin(a) * r * .58, r * .25, 0, PI * 2, true); s.holes.push(hp); }
    return new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 22 }); })();
  const glowTex = () => GC.gt ||= cnv(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.4, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }, false);
  const puff = (col, op, additive = true) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: col, transparent: true, opacity: op, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false })); s.userData.noExport = true; scene.add(s); return s; };

  // ================================================================ painted surfaces
  const blockTex = base => cnv(512, 512, (g, w, h) => { g.fillStyle = shade(base, -.17); g.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) for (let c = -1; c < 5; c++) { const x = c * 128 + (r % 2 ? 64 : 0), y = r * 64; g.fillStyle = jit(base, .45); g.fillRect(x + 3, y + 3, 122, 58);
      g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(x + 3, y + 3, 122, 3); g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(x + 3, y + 58, 122, 3); }
    for (let i = 0; i < 2600; i++) { g.globalAlpha = rr(.15, .5); g.fillStyle = R1() < .6 ? shade(base, -.22) : '#ffffff'; const s = rr(1, 2.6); g.fillRect(rr(0, w), rr(0, h), s, s); }   // pores in the painted block
    for (let i = 0; i < 5; i++) { g.globalAlpha = .14; g.fillStyle = shade(base, .1); g.fillRect(rr(0, w), rr(0, h), 3, rr(20, 70)); }   // paint runs
    g.globalAlpha = 1; });
  const carpetTex = cnv(512, 512, (g, w, h) => { g.fillStyle = '#3d3556'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { g.globalAlpha = rr(.3, .8); g.fillStyle = ['#4c4268', '#2c2642', '#33586a', '#5a4e74'][i % 4]; g.fillRect(rr(0, w), rr(0, h), 2, 2); }   // the loop-pile tweed
    g.globalAlpha = 1; for (let y = 32; y < h; y += 64) for (let x = 32; x < w; x += 64) { g.strokeStyle = 'rgba(80,150,160,.42)'; g.lineWidth = 3; g.beginPath(); for (let k = 0; k <= 8; k++) { const a = k * PI / 4 + PI / 8; g.lineTo(x + Math.cos(a) * 18, y + Math.sin(a) * 18); } g.stroke(); g.fillStyle = 'rgba(208,162,58,.5)'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } });
  const woodV = base => cnv(256, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(30,14,6,.3)';
    for (let k = 0; k < 22; k++) { g.lineWidth = rr(.6, 1.8); g.beginPath(); let x = rr(0, w); g.moveTo(x, 0); for (let y = 0; y <= h; y += 24) { x += rr(-1.5, 1.5); g.lineTo(x, y); } g.stroke(); }
    for (let k = 0; k < 2; k++) { const cx = rr(40, w - 40), cy = rr(60, h - 60); g.strokeStyle = 'rgba(30,14,6,.2)'; for (let r = 8; r < 64; r += 7) { g.beginPath(); g.ellipse(cx, cy, r * .4, r * 1.7, 0, 0, 7); g.stroke(); } } });
  const aluTex = cnv(128, 128, (g, w, h) => { g.fillStyle = '#c4c8cc'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y++) { g.fillStyle = `rgba(${R1() < .5 ? '255,255,255' : '40,44,50'},${rr(.03, .12)})`; g.fillRect(0, y, w, 1); } });
  const hammerTex = col => cnv(128, 128, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.globalAlpha = rr(.1, .3); g.fillStyle = R1() < .5 ? '#ffffff' : '#000000'; g.beginPath(); g.arc(rr(0, w), rr(0, h), rr(1, 4), 0, 7); g.fill(); } g.globalAlpha = 1; });
  const alu = TM(aluTex, '#ffffff', .25), EN = mat('#3a3f48'), RUB = mat('#1c1b20'), WAL = M.walnut;

  // ================================================================ shell
  box(X0 - .25, X1 + .25, -.25, YN + .25, -.12, 0, TM(carpetTex, '#ffffff', 1), 'floor', 'ground', ROOT, false);
  const upM = TM(blockTex('#c6d8d2'), '#ffffff', 1.6), loM = TM(blockTex('#5f8e8a'), '#ffffff', 1.6);
  const wp = (x0, x1, y0, y1, z0, z1) => box(x0, x1, y0, y1, z0, z1, z1 <= 1.0001 ? loM : upM, 'block_wall', 'plaster', ROOT, true);
  // west wall: window opening y 2.4..4.0, z 1.0..2.3
  wp(196.8, 197, -.2, 6.6, 0, 1); wp(196.8, 197, -.2, 2.4, 1, H); wp(196.8, 197, 4.0, 6.6, 1, H); wp(196.8, 197, 2.4, 4.0, 2.3, H);
  // south wall: door opening x 198.12..199.08, z 0..2.17
  wp(196.8, 198.12, -.2, 0, 0, 1); wp(199.08, 203.2, -.2, 0, 0, 1); wp(196.8, 198.12, -.2, 0, 1, H); wp(199.08, 203.2, -.2, 0, 1, H); wp(198.12, 199.08, -.2, 0, 2.17, H);
  wp(203, 203.2, 0, YN, 0, 1); wp(203, 203.2, 0, YN, 1, H);
  // north wall: walnut planks (each its own board, a 6 mm shadow groove between) on a dark backing; baseboard and crown
  box(196.8, 203.2, YN, YN + .2, 0, H, mat('#1a120c'), 'wall_backing', 'wood', ROOT, true);
  { const pm = ['#6b4429', '#5e3a22', '#74492c', '#654026'].map(c => TM(woodV(c), '#ffffff', 1.2)); for (let i = 0; i < 30; i++) { const x = X0 + i * .2; box(x + .003, x + .197, YN - .02, YN, .12, 2.7, pm[(i * 7 + (i % 3)) % 4], 'wall_plank', 'wood', ROOT); } T('wall_plank', 30);
    box(X0, X1, YN - .045, YN - .02, 0, .12, WAL, 'baseboard', 'wood', ROOT); box(X0, X1, YN - .05, YN - .02, .12, .14, M.walnutL, 'baseboard_cap', 'wood', ROOT);
    box(X0, X1, YN - .04, YN - .02, 2.68, H, WAL, 'crown_moulding', 'wood', ROOT); box(X0, X1, YN - .065, YN - .04, 2.73, H, M.walnutL, 'crown_moulding', 'wood', ROOT); T('moulding', 4); }
  // chair rail over the two-tone seam and vinyl cove base on the block walls (stopping at the door casing and the window)
  { const cove = mat('#2a2220'); const runX = (x0, x1, y, s) => { box(x0, x1, y, y + s * .03, .975, 1.03, WAL, 'chair_rail', 'wood', ROOT); box(x0, x1, y, y + s * .038, 1.012, 1.03, M.walnutL, 'chair_rail_nosing', 'wood', ROOT); box(x0, x1, y, y + s * .008, 0, .1, cove, 'cove_base', 'plastic', ROOT); T('chair_rail'); T('cove_base'); };
    const runY = (y0, y1, x, s) => { box(x, x + s * .03, y0, y1, .975, 1.03, WAL, 'chair_rail', 'wood', ROOT); box(x, x + s * .038, y0, y1, 1.012, 1.03, M.walnutL, 'chair_rail_nosing', 'wood', ROOT); box(x, x + s * .008, y0, y1, 0, .1, cove, 'cove_base', 'plastic', ROOT); T('chair_rail'); T('cove_base'); };
    runY(0, 2.28, 197, 1); runY(4.12, YN - .05, 197, 1); runY(0, YN - .05, 203, -1); runX(197.04, 197.92, 0, 1); runX(199.28, 202.97, 0, 1);
    box(197, 197.008, 2.28, 4.12, 0, .1, cove, 'cove_base', 'plastic', ROOT); }
  // ceiling: suspended tile, all troffers dark (the room is lit by the TV), and a shadow slab above it so the moon only comes in by the window
  makeDetail(K, THREE).tileCeiling({ name: 'tape', x0: X0, x1: X1, y0: 0, y1: YN, h: H, tone: '#c9cfd9', troffers: [[198.8, 2.1, 0], [201.2, 2.1, 0], [198.8, 4.5, 0], [201.2, 4.5, 0]], light: '#262c3a', deadTube: 2, seed: 41 });
  box(X0 - .25, X1 + .25, -.25, YN + .25, 2.84, 2.96, mat('#1c2028'), 'ceiling_slab', 'plaster', ROOT, true);
  // wear: a trodden lane from the door to the rows, coffee stains, cigarette burns; scuffs where chair backs hit the dado
  { const lane = cnv(256, 64, (g, w, h) => { for (let i = 0; i < 160; i++) { g.globalAlpha = rr(.03, .09); g.fillStyle = '#b8b0d0'; g.beginPath(); g.ellipse(rr(10, w - 10), rr(18, h - 18), rr(8, 30), rr(4, 12), 0, 0, 7); g.fill(); } }, false);
    flat(ROOT, 200.3, 1.95, .002, 4.2, .75, lane, 0, 'carpet_wear_lane'); flat(ROOT, 198.6, .9, .0022, 1.6, .7, lane, PI / 2, 'carpet_wear_door'); flat(ROOT, 202.25, 3.6, .0024, 3.2, .6, lane, PI / 2, 'carpet_wear_aisle'); T('carpet_wear', 3);
    const stain = cnv(64, 64, (g) => { g.strokeStyle = 'rgba(40,22,10,.55)'; g.lineWidth = 3; g.beginPath(); g.arc(32, 32, 24, 0, 7); g.stroke(); g.fillStyle = 'rgba(40,22,10,.22)'; g.beginPath(); g.ellipse(30, 34, 22, 18, .3, 0, 7); g.fill(); }, false);
    for (const [x, y, s] of [[197.75, 1.4, .22], [197.9, 2.0, .14], [199.5, 3.25, .12], [200.95, 2.25, .16], [201.6, 5.0, .12], [198.75, 3.35, .1]]) flat(ROOT, x, y, .0026, s, s * .8, stain, rr(0, 3), 'coffee_stain'); T('coffee_stain', 6);
    const burn = cnv(32, 32, (g) => { g.fillStyle = 'rgba(10,6,4,.8)'; g.beginPath(); g.ellipse(16, 16, 6, 4, .4, 0, 7); g.fill(); g.fillStyle = 'rgba(10,6,4,.3)'; g.beginPath(); g.ellipse(16, 16, 11, 8, .4, 0, 7); g.fill(); }, false);
    for (let i = 0; i < 7; i++) flat(ROOT, rr(198, 201.8), rr(2.2, 4.3), .0028, .035, .035, burn, rr(0, 3), 'cigarette_burn'); T('cigarette_burn', 7);
    const scuff = cnv(128, 32, (g, w, h) => { for (let i = 0; i < 26; i++) { g.globalAlpha = rr(.08, .25); g.strokeStyle = '#1e2224'; g.lineWidth = rr(1, 3); g.beginPath(); const y = rr(6, h - 6); g.moveTo(rr(0, 40), y); g.lineTo(rr(70, w), y + rr(-4, 4)); g.stroke(); } }, false);
    for (const y of [.6, 1.0, 4.4, 5.0]) decal(197.002, y, rr(.7, .85), .3, .07, scuff, 90, 'wall_scuff', ROOT); for (const x of [200.2, 201.4, 202.3]) decal(x, .002, rr(.7, .85), .3, .07, scuff, 180, 'wall_scuff', ROOT); T('wall_scuff', 7); }

  // ================================================================ window, blinds, the campus at night
  { const wg = grp(197, 3.2, 1.0, 90, 'window', ROOT), cream = mat('#e8e2cc'), fm = mat('#d4d0c2');
    // local: x along the wall (plan +y), -y into the room, +y into the wall, z up from the stool line (plan 1.0)
    box(-.8, -.78, 0, .2, 0, 1.3, cream, 'window_jamb', 'wood', wg); box(.78, .8, 0, .2, 0, 1.3, cream, 'window_jamb', 'wood', wg); box(-.8, .8, 0, .2, 1.28, 1.3, cream, 'window_head', 'wood', wg);
    rbox(-.92, .92, -.16, .2, -.035, 0, .012, WAL, 'window_stool', 'wood', wg, .006); box(-.84, .84, -.022, 0, -.14, -.035, WAL, 'window_apron', 'wood', wg);
    box(-.92, -.8, -.022, 0, 0, 1.38, WAL, 'window_casing', 'wood', wg); box(.8, .92, -.022, 0, 0, 1.38, WAL, 'window_casing', 'wood', wg); box(-.94, .94, -.026, 0, 1.3, 1.4, WAL, 'window_casing_head', 'wood', wg); box(-.96, .96, -.034, 0, 1.4, 1.425, M.walnutL, 'window_casing_cap', 'wood', wg);
    box(-.78, .78, .08, .13, 0, .05, fm, 'window_sash', 'metal', wg); box(-.78, .78, .08, .13, 1.23, 1.28, fm, 'window_sash', 'metal', wg); box(-.78, -.73, .08, .13, 0, 1.28, fm, 'window_sash', 'metal', wg); box(.73, .78, .08, .13, 0, 1.28, fm, 'window_sash', 'metal', wg);
    box(-.73, .73, .07, .14, .62, .67, fm, 'window_meeting_rail', 'metal', wg); box(-.02, .02, .085, .125, .05, 1.23, fm, 'window_mullion', 'metal', wg); for (const sx of [-.4, .4]) cyl(sx, .065, .67, .69, .016, M.brass, 'sash_lock', 'metal', wg); T('window'); T('sash_lock', 2);
    add(new THREE.PlaneGeometry(1.46, 1.18), basic('#a8c8ff', { transparent: true, opacity: .1, depthWrite: false }), 'window_glass', 'glass', V(0, .105, .64), wg, false);
    const gl = cnv(256, 256, (g, w, h) => { g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(30, 256); g.lineTo(80, 256); g.lineTo(210, 0); g.lineTo(170, 0); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(100, 256); g.lineTo(115, 256); g.lineTo(240, 0); g.lineTo(228, 0); g.fill(); }, false);
    add(new THREE.PlaneGeometry(1.46, 1.18), basic('#ffffff', { map: gl, transparent: true, opacity: .22, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), 'window_glint', 'glass', V(0, .1, .64), wg, false);
    // the campus at night (painted, unlit): navy sky, a moon, the hospital block and wards with a few lit windows, trees, a lamp
    const night = cnv(1536, 920, (g, w, h) => { const sk = g.createLinearGradient(0, 0, 0, h * .62); sk.addColorStop(0, '#081028'); sk.addColorStop(1, '#2c4070'); g.fillStyle = sk; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(220,230,255,${rr(.3, .9)})`; g.fillRect(rr(0, w), rr(0, h * .5), 2, 2); }
      const mx = 520, my = 300, mg = g.createRadialGradient(mx, my, 10, mx, my, 150); mg.addColorStop(0, 'rgba(200,220,255,.45)'); mg.addColorStop(1, 'rgba(200,220,255,0)'); g.fillStyle = mg; g.fillRect(mx - 150, my - 150, 300, 300); g.fillStyle = '#e8f0ff'; g.beginPath(); g.arc(mx, my, 34, 0, 7); g.fill(); g.fillStyle = 'rgba(150,170,210,.5)'; g.beginPath(); g.arc(mx - 9, my + 6, 9, 0, 7); g.arc(mx + 10, my - 9, 6, 0, 7); g.fill();
      g.fillStyle = 'rgba(70,90,140,.35)'; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(rr(200, 1300), rr(120, 330), rr(120, 260), rr(10, 22), 0, 0, 7); g.fill(); }
      g.fillStyle = '#18234a'; g.beginPath(); g.moveTo(0, 560); for (let x = 0; x <= w; x += 40) g.lineTo(x, 520 + Math.sin(x / 180) * 22 + Math.sin(x / 63) * 6); g.lineTo(w, h); g.lineTo(0, h); g.fill();   // far hills
      const block = (x0, y0, bw, bh, col, rows, cols, lit) => { g.fillStyle = col; g.fillRect(x0, y0, bw, bh); const cw = bw / cols, rh = bh / rows;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const k = R1(); g.fillStyle = k < lit ? (R1() < .7 ? '#ffd68a' : '#bfe0ff') : '#1e2a48'; g.fillRect(x0 + c * cw + cw * .25, y0 + r * rh + rh * .25, cw * .5, rh * .5); } };
      block(300, 360, 360, 300, '#141c36', 9, 12, .16); block(700, 430, 420, 230, '#18213e', 6, 14, .12); block(1150, 470, 260, 190, '#1a2442', 5, 8, .2); block(80, 470, 200, 190, '#1a2442', 5, 6, .1);
      g.fillStyle = '#10182e'; g.fillRect(420, 320, 60, 40); g.fillRect(590, 300, 16, 60); g.fillStyle = '#9fc8ff'; g.beginPath(); g.arc(598, 296, 4, 0, 7); g.fill();   // rooftop tank and a mast light
      g.fillStyle = '#0a1022'; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(i * 62 + rr(-20, 20), 690 + rr(-15, 15), rr(50, 80), rr(40, 70), 0, 0, 7); g.fill(); } g.fillRect(0, 700, w, h - 700);
      g.fillStyle = '#0e1428'; g.fillRect(1000, 560, 6, 160); const lg = g.createRadialGradient(1003, 560, 2, 1003, 560, 60); lg.addColorStop(0, 'rgba(220,235,255,.9)'); lg.addColorStop(1, 'rgba(220,235,255,0)'); g.fillStyle = lg; g.fillRect(940, 500, 130, 120); }, false);
    add(new THREE.PlaneGeometry(6, 3.6), unlit('#ffffff', { map: night, fog: false }), 'night_view', 'sky', V(0, 1.4, .65), wg, false); T('night_view');
    // venetian blinds inside the reveal: head rail, slats tilted open, ladder tapes, a bottom rail, lift cord with a tassel, a tilt wand
    box(-.77, .77, .012, .072, 1.2, 1.27, mat('#d8d0b8'), 'blind_headrail', 'metal', wg); const slat = mat('#ece4cc');
    for (let i = 0; i < 15; i++) { const z = 1.17 - i * .045; const s = box(-.76, .76, .02, .064, z - .0018, z + .0018, slat, 'blind_slat', 'plaster', wg); s.rotation.x = .62; } T('blind_slat', 15);
    rbox(-.765, .765, .018, .066, .49, .515, .006, mat('#d8d0b8'), 'blind_bottom_rail', 'metal', wg); const tp = mat('#e0d8c0');
    for (const xx of [-.55, 0, .55]) { for (const yy of [.012, .07]) box(xx - .011, xx + .011, yy - .001, yy + .001, .5, 1.2, tp, 'blind_ladder_tape', 'cloth', wg, false); bar([xx + .02, .041, .5], [xx + .02, .041, 1.2], .0012, tp, 'blind_lift_cord', 'cloth', wg); } T('blind_ladder_tape', 6);
    bar([.71, .005, 1.2], [.71, .002, .3], .0018, tp, 'blind_pull_cord', 'cloth', wg); lathe([[0, 0], [.008, .005], [.011, .03], [.004, .045], [0, .05]], mat('#c8b890'), 'blind_tassel', 'cloth', [.71, .002, .25], wg, 10); bar([-.71, .005, 1.19], [-.71, -.004, .62], .004, mat('#c8dcd8', { transparent: true, opacity: .7 }), 'blind_tilt_wand', 'plastic', wg); T('blinds');
    // on the stool: a spider plant, a forgotten mug, two tape boxes
    P.plant(197.08, 2.68, 1.0, 'spider', .5, ROOT); P.mug(197.07, 3.85, 1.0, PAL.mustard, ROOT); rbox(-.1, .1, -.095, .095, 0, .03, .004, mat('#efe8d8'), 'tape_box', 'plaster', grp(197.07, 3.45, 1.0, 12, 'tape_box_g', ROOT)); rbox(-.1, .1, -.095, .095, 0, .03, .004, mat('#2c2c30'), 'tape_box', 'plaster', grp(197.07, 3.47, 1.03, -8, 'tape_box_g', ROOT)); T('tape_box', 2); }

  // radiator under the window: cast sections on two feet, headers, a wheel valve, a bleeder, the supply pipe into the floor
  { const g = grp(197.13, 3.2, 0, 90, 'radiator', ROOT), rm = mat('#d6d0bc'), n = 20, w = 1.3;
    for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * w / n; rbox(x - .022, x + .022, -.065, .065, .14, .74, .02, rm, 'radiator_section', 'metal', g, .012); }
    for (const z of [.18, .7]) bar([-w / 2 + .01, 0, z], [w / 2 - .01, 0, z], .018, rm, 'radiator_header', 'metal', g);
    for (const sx of [-1, 1]) rbox(sx * (w / 2 - .1) - .035, sx * (w / 2 - .1) + .035, -.07, .07, 0, .145, .01, rm, 'radiator_foot', 'metal', g);
    bar([w / 2 - .02, 0, .62], [w / 2 + .1, 0, .62], .016, rm, 'radiator_pipe', 'metal', g); bar([w / 2 + .1, 0, .63], [w / 2 + .1, 0, 0], .016, rm, 'radiator_pipe', 'metal', g); cyl(w / 2 + .1, 0, 0, .008, .035, M.chrome, 'pipe_escutcheon', 'metal', g);
    add(new THREE.TorusGeometry(.03, .006, 6, 18), mat('#2a2a2e'), 'radiator_valve_wheel', 'metal', V(w / 2 + .1, -.045, .5), g); bar([w / 2 + .1, -.016, .5], [w / 2 + .1, -.045, .5], .006, M.brass, 'radiator_valve_stem', 'metal', g);
    bar([-w / 2 + .01, 0, .7], [-w / 2 - .02, 0, .7], .006, M.brass, 'radiator_bleeder', 'metal', g); T('radiator'); T('radiator_section', n); T('valve'); }
  P.hat(197.13, 3.7, .74, '#4a4038', ROOT); P.papers(197.13, 2.85, .74, 4, ROOT, 80);

  // ================================================================ door to the lit corridor, EXIT sign, coat rack, switch, thermostat
  { const dg = F.door(198.6, 0, 0, 180, .92, 2.15, PAL.walnutL, ROOT, { glass: true }), gap = []; dg.traverse(o => { if (o.name === 'door_shadow_gap') gap.push(o); }); gap.forEach(o => o.parent.remove(o));
    for (const x of [198.12, 199.06]) box(x, x + .02, -.2, 0, 0, 2.17, WAL, 'door_jamb', 'wood', ROOT); box(198.12, 199.08, -.2, 0, 2.15, 2.17, WAL, 'door_head_jamb', 'wood', ROOT);
    const corr = cnv(512, 640, (g, w, h) => { const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#e8f2ff'); bg.addColorStop(.2, '#a8bccc'); bg.addColorStop(.75, '#8a9cac'); bg.addColorStop(.76, '#6a6458'); bg.addColorStop(1, '#4a463e'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
      g.fillStyle = '#f8fcff'; g.fillRect(60, 18, 390, 22); g.fillStyle = '#5a4630'; g.fillRect(300, 180, 150, 300); g.fillStyle = '#c8a050'; g.fillRect(315, 320, 10, 26); g.fillStyle = '#b8875a'; g.fillRect(40, 220, 190, 130); g.fillStyle = '#fbf8ef'; for (let i = 0; i < 5; i++) g.fillRect(50 + i * 34, 232 + (i % 2) * 40, 26, 34); }, false);
    add(new THREE.PlaneGeometry(1.6, 2.4), unlit('#c8d4e0', { map: corr, fog: false }), 'corridor_view', 'plaster', V(198.6, -.85, 1.2), ROOT, false).rotation.y = PI;
    box(197.8, 199.4, -.9, -.2, -.12, 0, TM(TEX.lino('#9a9488', '#7a766a'), '#9aa2b0', .6), 'corridor_floor', 'ground', ROOT, false); T('door'); T('corridor');
    const eg = grp(198.6, .38, 0, 180, 'exit_sign', scene); bar([0, 0, 2.62], [0, 0, H], .008, M.chrome, 'exit_stem', 'metal', eg); rbox(-.17, .17, -.035, .035, 2.44, 2.62, .01, mat('#efe8d4'), 'exit_box', 'metal', eg, .005);
    const ex = txt(['EXIT'], 256, 100, { bg: '#1a2420', ink: '#7dffa0', px: 78 }); for (const s of [1, -1]) { const p = add(new THREE.PlaneGeometry(.3, .13), unlit('#ffffff', { map: ex }), 'exit_face', 'lamp', V(0, s * -.037, 2.53), eg, false); if (s < 0) p.rotation.y = PI; }
    const eglow = puff('#7dffa0', .22); eglow.position.copy(V(198.6, .45, 2.53)); eglow.scale.setScalar(.45); T('exit_sign');
    P.coatRack(197.45, .45, ROOT, ['#5a4a3a', '#3a4a5a', '#6a5a48']); P.umbrella(199.45, .14, 10, '#2a2228', ROOT);
    P.switchPlate(199.42, 0, 1.2, 180, ROOT); { const tg = grp(199.75, 0, 1.5, 180, 'thermostat', ROOT); lathe([[0, 0], [.055, 0], [.055, .012], [.045, .025], [0, .028]], mat('#e8e2cc'), 'thermostat_body', 'plastic', [0, 0, 0], tg, 24).rotation.x = PI / 2; cyl(0, -.03, -.004, .004, .02, M.chrome, 'thermostat_dial', 'metal', tg).rotation.x = PI / 2; T('thermostat'); } }

  // ================================================================ coffee station (west wall, y 0.95..2.25)
  { const g = grp(197.27, 1.6, 0, 90, 'coffee_credenza', ROOT), wl = M.walnutL;
    rbox(-.65, .65, -.25, .25, .745, .775, .008, WAL, 'credenza_top', 'wood', g, .006); rbox(-.63, .63, -.23, .23, .2, .745, .006, wl, 'credenza_carcass', 'wood', g, .004);
    for (const sx of [-1, 1]) { rbox(sx * .31 - .3, sx * .31 + .3, -.245, -.228, .23, .68, .006, WAL, 'credenza_sliding_door', 'wood', g, .004); box(sx * .07 - .012, sx * .07 + .012, -.252, -.244, .36, .56, M.brass, 'credenza_pull', 'metal', g); }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { bar([sx * .58, sy * .18, .2], [sx * .6, sy * .2, 0], .022, WAL, 'credenza_leg', 'wood', g, .014); cyl(sx * .6, sy * .2, 0, .03, .016, M.brass, 'leg_ferrule', 'metal', g, .015); }
    box(-.6, .6, -.235, -.225, .185, .2, wl, 'credenza_apron', 'wood', g); T('credenza');
    const Z = .775, sty = mat('#f7f5ee'), cup = [[0, 0], [.026, 0], [.028, .005], [.04, .092], [.043, .095], [.041, .097], [.037, .094], [.025, .006], [0, .006]];
    // percolator: chrome body, glass knob, bakelite handle, spout, cord to the outlet
    { const pg = grp(197.2, 1.12, Z, 0, 'percolator', ROOT); lathe([[0, 0], [.07, 0], [.075, .012], [.066, .03], [.064, .24], [.069, .26], [.06, .29], [.034, .305], [0, .305]], M.chrome, 'percolator_body', 'metal', [0, 0, 0], pg, 28);
      lathe([[0, 0], [.02, 0], [.022, .012], [0, .014]], mat('#2a2228'), 'percolator_knob_seat', 'plastic', [0, 0, .302], pg, 16); sphere([0, 0, .33], .022, mat('#d8a060', { transparent: true, opacity: .75 }), 'percolator_glass_knob', 'glass', pg);
      tube([[.06, 0, .25], [.11, 0, .245], [.125, 0, .16], [.1, 0, .07], [.06, 0, .05]], .011, mat('#1e1a1c'), 'percolator_handle', 'plastic', pg, 8); tube([[-.06, 0, .2], [-.09, 0, .225], [-.115, 0, .262]], .011, M.chrome, 'percolator_spout', 'metal', pg, 8);
      lathe([[0, 0], [.078, 0], [.078, .014], [0, .014]], mat('#1e1a1c'), 'percolator_base', 'plastic', [0, 0, -.001], pg, 24); T('percolator');
      tube([[197.25, 1.08, Z + .03], [197.12, 1.02, Z + .005], [197.03, 1.0, Z + .005], [197.025, 1.0, .9]], .004, mat('#1e1a1c'), 'appliance_cord', 'plastic', ROOT, 5);
      const og = grp(197, 1.0, .92, 90, 'wall_outlet', ROOT); rbox(-.035, .035, -.006, 0, -.06, .06, .005, mat('#e8e2cc'), 'outlet_plate', 'plastic', og); rbox(-.012, .012, -.03, -.006, -.025, .005, .004, mat('#1e1a1c'), 'plug', 'plastic', og); T('outlet');
      const st = []; for (let i = 0; i < 6; i++) { const s = puff('#d8e4ff', 0); st.push(s); } anim.push(t => st.forEach((s, i) => { const u = (t * .45 + i / 6) % 1; s.position.copy(V(197.085 - u * .03, 1.12 + Math.sin(t * 2 + i) * .02, Z + .27 + u * .35)); s.scale.setScalar(.05 + u * .12); s.material.opacity = .09 * Math.sin(u * PI); })); }
    // styrofoam cups: a nested sleeve and used ones with coffee left in them
    for (let i = 0; i < 9; i++) lathe(cup, sty, 'styrofoam_cup', 'plastic', [197.13, 1.36, Z + i * .011], ROOT, 18); T('styrofoam_cup', 9);
    const coffee = mat('#2a160c'); for (const [x, y, z] of [[197.38, 1.3, Z], [197.4, 1.85, Z], [197.18, 2.12, Z]]) { const cg = grp(x, y, z, 0, 'used_cup', ROOT); lathe(cup, sty, 'styrofoam_cup', 'plastic', [0, 0, 0], cg, 18); cyl(0, 0, .055, .058, .034, coffee, 'cold_coffee', 'plastic', cg); bar([.0, .0, .06], [.03, .01, .13], .002, mat('#d8c090'), 'stirrer', 'wood', cg); } T('styrofoam_cup', 3); T('stirrer', 3);
    // non-dairy creamer jar (white powder, orange lid, wrapped label), sugar bowl, a cup of wooden stirrers
    { const cg = grp(197.13, 1.6, Z, 0, 'creamer_jar', ROOT); lathe([[0, 0], [.04, 0], [.042, .01], [.042, .11], [.034, .125], [0, .125]], mat('#f4f1e8'), 'creamer_jar', 'glass', [0, 0, 0], cg, 22); cyl(0, 0, .124, .15, .036, mat(PAL.orange), 'creamer_lid', 'plastic', cg, .036, 22);
      wrapL(cg, 0, 0, .065, .0425, .06, txt(['CREAMER'], 256, 64, { bg: '#f6efd8', ink: PAL.orangeD, px: 40 }), 90, 2.2); T('creamer_jar'); }
    P.sugar(197.15, 1.82, Z, ROOT);
    { const sg = grp(197.33, 1.62, Z, 0, 'stirrer_cup', ROOT); lathe(cup, sty, 'styrofoam_cup', 'plastic', [0, 0, 0], sg, 18); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; bar([Math.cos(a) * .012, Math.sin(a) * .012, .01], [Math.cos(a) * .035, Math.sin(a) * .035, .16], .0022, mat('#d8c090'), 'wood_stirrer', 'wood', sg, .0022, 4); } T('wood_stirrer', 14); }
    // the coffee fund can (wrapped label, coin slot) and coins
    { const fg = grp(197.36, 2.05, Z, 0, 'coffee_fund_can', ROOT); lathe([[0, 0], [.05, 0], [.052, .008], [.05, .012], [.05, .13], [.052, .134], [.05, .14], [0, .14]], mat('#b8bcc0'), 'tin_can', 'metal', [0, 0, 0], fg, 24); box(-.02, .02, -.003, .003, .14, .142, mat('#141414'), 'coin_slot', 'metal', fg, false);
      wrapL(fg, 0, 0, .07, .0515, .08, txt(['COFFEE', 'FUND'], 256, 96, { bg: '#f6efd8', ink: '#2a1a1f', px: 34, hand: true }), 90, 2.4); for (let i = 0; i < 4; i++) cyl(197.28 + rr(-.03, .03), 1.98 + rr(-.03, .03), Z, Z + .002, .011, i % 2 ? M.brass : M.chrome, 'coin', 'metal', ROOT); T('coffee_fund_can'); T('coin', 4); }
    // napkins, sugar packets, a spoon, the donuts, an ashtray full of butts (its smoke rises by the wall, far from every face)
    { const ng = grp(197.15, 2.08, Z, 8, 'napkins', ROOT); for (let i = 0; i < 12; i++) box(-.06, .06, -.06, .06, i * .003, i * .003 + .0026, mat(i % 2 ? '#fbf8ef' : '#f2ead8'), 'napkin', 'plaster', ng, false); T('napkin', 12); }
    for (let i = 0; i < 6; i++) { const pk = grp(197.25 + rr(-.05, .05), 1.72 + rr(-.08, .08), Z, rr(0, 360), 'sugar_packet', ROOT); box(-.025, .025, -.017, .017, 0, .004, mat(i % 2 ? '#fbf8ef' : '#e8c8a0'), 'sugar_packet', 'plaster', pk, false); } T('sugar_packet', 6);
    bar([197.3, 1.45, Z + .004], [197.38, 1.5, Z + .004], .003, M.chrome, 'spoon', 'metal', ROOT); T('spoon');
    P.donuts(197.3, 1.15, Z, ROOT); P.ashtray(197.38, 1.68, Z, false, ROOT);
    { const sm = []; for (let i = 0; i < 5; i++) sm.push(puff('#c8d0e0', 0, false)); anim.push(t => sm.forEach((s, i) => { const u = (t * .28 + i / 5) % 1; s.position.copy(V(197.36 - u * .08 + Math.sin(t * 1.3 + i) * .02, 1.68 + Math.sin(t + i * 2) * .03, Z + .04 + u * .55)); s.scale.setScalar(.04 + u * .16); s.material.opacity = .14 * Math.sin(u * PI); })); T('smoke_wisp'); }
    // wall: the hand-lettered price card with tape, the NO SMOKING sign over the full ashtray, the wall clock
    decal(197.003, 1.42, 1.33, .3, .2, txt(['COFFEE 10¢', 'PLEASE PAY'], 300, 200, { bg: '#fbf6e4', ink: '#2a1a1f', px: 40, hand: true }), 90, 'coffee_price_card', ROOT);
    for (const [dy, dz] of [[-.13, .09], [.13, .09], [-.13, -.09], [.13, -.09]]) decal(197.0045, 1.42 + dy, 1.33 + dz, .05, .018, txt([''], 32, 12, { bg: 'rgba(240,236,210,.7)' }), 90, 'tape_strip', ROOT);
    { const sg = grp(197, 1.98, 1.58, 90, 'no_smoking_sign', ROOT); rbox(-.14, .14, -.008, 0, -.065, .065, .01, mat('#f4efe2'), 'enamel_sign', 'metal', sg); decal(0, -.009, 0, .26, .11, txt(['NO SMOKING'], 512, 210, { bg: '#f4efe2', ink: '#1f4a4c', px: 74, border: '#1f4a4c', bw: 12 }), 0, 'sign_face', sg); for (const sx of [-1, 1]) cyl(sx * .12, -.009, .045, .047, .006, M.chrome, 'sign_screw', 'metal', sg).rotation.x = PI / 2; T('sign'); }
    P.trashCan(197.62, 2.45, ROOT, true); }
  const clock = F.clock(197, 1.6, 2.22, 90, .19, scene, { style: 'school' }); clock.g.userData.live = true;

  // ================================================================ steel shelving of tapes, reels and cans (west wall, y 4.96..6.28)
  const SPN = ['LECTURE 3', 'SEMINAR 7', 'GRAND ROUNDS', 'INTERVIEW 2', 'CASE 12', 'LECTURE 9', 'PANEL 1969', 'SEMINAR 4', 'TEST REEL', 'LECTURE 1'];
  const spineTex = SPN.map((t, i) => cnv(64, 256, (g, w, h) => { g.fillStyle = '#f6efd8'; g.fillRect(0, 0, w, h); g.fillStyle = [PAL.orange, PAL.teal, PAL.mustard, PAL.avocado][i % 4]; g.fillRect(0, 0, w, 40);
    g.save(); g.translate(w / 2 + 2, h / 2 + 22); g.rotate(-PI / 2); g.font = 'bold 24px "DejaVu Sans", sans-serif'; g.fillStyle = '#2a1a1f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 0, 0); g.restore(); }, false));
  const boxCols = ['#efe8d8', '#2c2c30', '#e8e2d0', '#3a4a6a', '#c8b48a', '#efe8d8'];
  const tapeRow = (g, x0, x1, yF, z) => { let x = x0; while (x < x1 - .035) { if (R1() < .08) { x += rr(.03, .07); continue; } const t = rr(.026, .034), m = mat(boxCols[Math.floor(rr(0, boxCols.length))]);
      rbox(x, x + t, yF, yF + .19, z, z + .195, .003, m, 'tape_box', 'plaster', g, .002); if (R1() < .8) decal(x + t / 2, yF - .0015, z + .11, t * .72, .085, spineTex[Math.floor(rr(0, spineTex.length))], 0, 'tape_spine_label', g); T('tape_box'); x += t + rr(.001, .004); } };
  const filmCans = (g, x, y, z, n, label) => { const cg = grp(x, y, z, rr(0, 360), 'film_cans', g); for (let i = 0; i < n; i++) { const r = rr(.12, .17); cyl(rr(-.01, .01), rr(-.01, .01), i * .034, i * .034 + .031, r, mat(i % 3 ? '#8a9298' : '#b89048'), 'film_can', 'metal', cg, r, 28); cyl(0, 0, i * .034 + .031, i * .034 + .033, r * .97, mat('#7a8288'), 'film_can_lid_rim', 'metal', cg, r * .97, 28); }
      if (label) flat(cg, 0, 0, n * .034 + .0005, .12, .04, txt([label], 256, 84, { bg: '#f4efe2', px: 34, hand: true }), 0, 'can_label'); T('film_can', n); return cg; };
  const filmReel = (g, x, y, z, r, yawDeg) => { const rg = grp(x, y, z, yawDeg, 'film_reel', g), m = add(reelGeo(r, .003, 4), mat('#a8b0b8'), 'film_reel_flange', 'metal', V(0, .006, r), rg); const m2 = add(reelGeo(r, .003, 4), mat('#a8b0b8'), 'film_reel_flange', 'metal', V(0, -.01, r), rg);
      const pk = add(GC['fp' + r] ||= new THREE.CylinderGeometry(r * .7, r * .7, .013, 30), mat('#2e221c'), 'film_pack', 'plastic', V(0, -.0025, r), rg); pk.rotation.x = PI / 2; T('film_reel'); return rg; };
  { const g = grp(197.23, 5.62, 0, 90, 'steel_shelving', ROOT), w = 1.3, d = .4, h = 2.1, sm = mat('#6f7f74'), dk = mat('#4a564e'), lv = [.08, .5, .92, 1.34, 1.76, 2.1];
    const holes = TM(cnv(64, 64, (c, W, Hh) => { c.fillStyle = '#6f7f74'; c.fillRect(0, 0, W, Hh); c.fillStyle = '#1e2420'; c.fillRect(W * .35, Hh * .2, W * .3, Hh * .5); }), '#ffffff', .04);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const px = sx * w / 2, py = sy * d / 2; box(px, px - sx * .035, py - sy * .003, py, 0, h, holes, 'shelf_angle_post', 'metal', g); box(px - sx * .003, px, py, py - sy * .035, 0, h, holes, 'shelf_angle_post', 'metal', g); cyl(px - sx * .015, py - sy * .015, -.0, .01, .018, RUB, 'shelf_foot', 'plastic', g); } T('shelf_post', 4);
    const labels = ['LECTURES', 'SEMINARS', 'FILMS', 'BLANK TAPE', 'RETURNS'];
    lv.forEach((z, i) => { rbox(-w / 2 + .004, w / 2 - .004, -d / 2 + .004, d / 2 - .004, z, z + .006, .004, sm, 'shelf_deck', 'metal', g, .002); box(-w / 2 + .036, w / 2 - .036, -d / 2, -d / 2 + .004, z - .035, z + .006, sm, 'shelf_lip', 'metal', g); box(-w / 2 + .036, w / 2 - .036, d / 2 - .004, d / 2, z - .035, z + .006, sm, 'shelf_lip', 'metal', g);
      if (i < 5) decal(-.4, -d / 2 - .002, z - .015, .16, .024, txt([labels[i]], 256, 40, { bg: '#f6efd8', px: 26 }), 0, 'shelf_label', g); T('shelf'); });
    for (const [z0, z1] of [[.08, 1.06], [1.06, 2.1]]) { bar([-w / 2 + .03, d / 2 - .01, z0 + .03], [w / 2 - .03, d / 2 - .01, z1 - .03], .004, dk, 'shelf_x_brace', 'metal', g); bar([w / 2 - .03, d / 2 - .01, z0 + .03], [-w / 2 + .03, d / 2 - .01, z1 - .03], .004, dk, 'shelf_x_brace', 'metal', g); } T('x_brace', 4);
    // contents: rows of labelled tape boxes, standing film reels, stacks of cans, cartons, binders
    tapeRow(g, -w / 2 + .05, .25, -.17, .506); filmCans(g, .45, 0, .506, 4, 'FILMS 1969'); tapeRow(g, -w / 2 + .05, w / 2 - .05, -.17, .926); tapeRow(g, -w / 2 + .05, .1, -.17, 1.346);
    for (let i = 0; i < 4; i++) filmReel(g, .18 + i * .035, -.02, 1.346, rr(.09, .12), 90 + rr(-8, 8)); filmCans(g, .5, .02, 1.346, 3, null);
    tapeRow(g, -.1, w / 2 - .05, -.17, 1.766); filmCans(g, -.4, 0, 1.766, 5, 'LECTURE 1970');
    { const cart = (x, ww, z, lab) => { const c = rbox(x - ww / 2, x + ww / 2, -.17, .17, z, z + .26, .01, mat('#a8865a'), 'carton', 'plaster', g, .006); box(x - .02, x + .02, -.172, .172, z + .259, z + .262, mat('#c8b890'), 'carton_tape', 'plaster', g, false); decal(x, -.171, z + .14, ww * .7, .07, txt([lab], 256, 70, { bg: '#b08e62', ink: '#2a1a1f', px: 40 }), 0, 'carton_stencil', g); T('carton'); };
      cart(-.38, .42, .086, 'TAPES'); cart(.08, .36, .086, 'CABLES'); cart(-.25, .5, 2.106, 'OLD REELS'); }
    for (let i = 0; i < 5; i++) { const x = .32 + i * .055; rbox(x, x + .05, -.16, .1, .086, .386, .006, mat(['#2f6a6c', '#6a3a2a', '#2c2c30', PAL.mustardD, '#3a4a6a'][i]), 'binder', 'plaster', g, .004); cyl(x + .025, -.161, .25, .27, .012, M.chrome, 'binder_ring_hole', 'metal', g).rotation.x = PI / 2; } T('binder', 5);
    { const sc = grp(.4, 0, 2.106, 0, 'slide_carousel', g); lathe([[0, 0], [.13, 0], [.13, .06], [.04, .07], [0, .07]], mat('#3a3438'), 'carousel_tray', 'plastic', [0, 0, 0], sc, 32); for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2; box(Math.cos(a) * .1 - .003, Math.cos(a) * .1 + .003, Math.sin(a) * .1 - .02, Math.sin(a) * .1 + .02, .06, .075, mat('#e8e2d0'), 'slide', 'plaster', sc, false).rotation.y = -a; } T('slide_carousel'); T('slide', 20); } }

  // ================================================================ north wall: pull-down screen, cork board, outlets, signs, NW corner
  { const g = grp(200, YN - .02, 2.6, 0, 'pull_down_screen', ROOT), W2 = 1.9, cs = TM(hammerTex('#2c2e34'), '#ffffff', .3);
    for (const sx of [-1, 1]) { box(sx * (W2 / 2 + .02) - .02, sx * (W2 / 2 + .02) + .02, -.11, 0, -.03, .1, M.steel, 'screen_bracket', 'metal', g); }
    bar([-W2 / 2 - .05, -.06, 0], [W2 / 2 + .05, -.06, 0], .055, cs, 'screen_case', 'metal', g, .055, 24); for (const sx of [-1, 1]) bar([sx * (W2 / 2 + .05), -.06, 0], [sx * (W2 / 2 + .075), -.06, 0], .06, M.chrome, 'screen_end_cap', 'metal', g, .058, 24);
    const fab = cnv(256, 128, (c, w, hh) => { c.fillStyle = '#eef0f2'; c.fillRect(0, 0, w, hh); for (let i = 0; i < 2500; i++) { c.fillStyle = R1() < .5 ? 'rgba(255,255,255,.6)' : 'rgba(150,160,170,.25)'; c.fillRect(rr(0, w), rr(0, hh), 1, 1); } c.fillStyle = '#1a1a1e'; c.fillRect(0, 0, 8, hh); c.fillRect(w - 8, 0, 8, hh); c.fillStyle = 'rgba(120,130,140,.25)'; for (let y = 10; y < hh; y += 22) c.fillRect(0, y, w, 2); }, false);
    add(new THREE.PlaneGeometry(W2 - .06, .6), toon('#ffffff', { map: fab, side: THREE.DoubleSide }), 'screen_fabric', 'cloth', V(0, -.064, -.33), g, false);
    box(-W2 / 2 + .02, W2 / 2 - .02, -.078, -.05, -.66, -.625, WAL, 'screen_slat', 'wood', g); for (const sx of [-1, 1]) cyl(sx * (W2 / 2 - .01), -.064, -.66, -.625, .016, M.chrome, 'slat_end_cap', 'metal', g);
    box(-.012, .012, -.068, -.06, -.73, -.66, mat('#2a2228'), 'pull_tab', 'cloth', g, false); add(new THREE.TorusGeometry(.024, .004, 8, 20), M.chrome, 'pull_ring', 'metal', V(0, -.064, -.755), g); T('projection_screen'); }
  { const b = P.bulletin(198.7, YN - .02, 1.55, 0, 1.0, .7, ROOT);   // cork board: notices you can read, over the scribbled ones
    const note = (x, z, w, h, tex, rot, i) => { const n = decal(x, -.034 - i * .0012, z, w, h, tex, 0, 'notice', b); n.rotation.z = rot; sphere([x, -.04 - i * .0012, z + h / 2 - .02], .007, mat(['#2f6a8a', '#e8b830', PAL.avocado, PAL.orange][i % 4]), 'push_pin', 'plastic', b); T('notice'); T('push_pin'); };
    note(-.3, .08, .24, .3, cnv(240, 300, (c, w, hh) => { c.fillStyle = '#fbf8ef'; c.fillRect(0, 0, w, hh); c.fillStyle = '#2a1a1f'; c.font = 'bold 24px "DejaVu Sans"'; c.textAlign = 'center'; c.fillText('A.V. SIGN-OUT', w / 2, 34); c.strokeStyle = 'rgba(42,26,31,.6)'; for (let y = 52; y < hh - 10; y += 22) { c.beginPath(); c.moveTo(10, y); c.lineTo(w - 10, y); c.stroke(); } c.beginPath(); c.moveTo(130, 44); c.lineTo(130, hh - 10); c.stroke(); c.strokeStyle = '#2a3a8a'; for (let y = 66; y < 200; y += 22) { c.beginPath(); c.moveTo(16, y); for (let x = 16; x < 120; x += 8) c.lineTo(x, y - rr(0, 7)); c.stroke(); } }, false), .03, 0);
    note(.05, .14, .26, .18, txt(['SEMINAR', 'TONIGHT 8 PM'], 260, 180, { bg: '#e6d8f4', ink: '#5a2a8a', px: 34 }), -.04, 1);
    note(.33, .1, .2, .14, txt(['RETURN ALL', 'REELS'], 200, 140, { bg: '#ece2b8', px: 30, hand: true }), .05, 2);
    note(.08, -.17, .2, .12, txt(['LOST:', 'SLIDE RULE'], 200, 120, { bg: '#fbf8ef', ink: '#2a3a8a', px: 28, hand: true }), .06, 3);
    note(.34, -.18, .17, .12, D.paint(77, ['#3a6a8a', '#e8c070', '#8aa060', '#f2e6c8']), -.08, 4); }
  { const outlet = (x, z) => { const og = grp(x, YN - .02, z, 0, 'wall_outlet', ROOT); rbox(-.035, .035, -.006, 0, -.06, .06, .005, mat('#e8e2cc'), 'outlet_plate', 'plastic', og); for (const dz of [-.025, .025]) rbox(-.012, .012, -.03, -.006, dz - .016, dz + .008, .004, mat('#1e1a1c'), 'plug', 'plastic', og); T('outlet'); T('plug', 2); };
    outlet(200.45, .32); outlet(201.78, .32); outlet(198.9, .32);
    F.frame(201.4, YN - .02, 1.66, 0, .3, .18, txt(['PLEASE', 'REWIND'], 320, 192, { bg: '#efe6cc', ink: '#1f4a4c', px: 54 }), ROOT); T('sign');
    const cert = cnv(320, 240, (c, w, h) => { c.fillStyle = '#f6efd8'; c.fillRect(0, 0, w, h); c.strokeStyle = PAL.mustardD; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20); c.lineWidth = 2; c.strokeRect(20, 20, w - 40, h - 40); c.fillStyle = '#2a1a1f'; c.font = 'bold 26px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText('CERTIFICATE', w / 2, 62); c.fillStyle = 'rgba(42,26,31,.5)'; for (let y = 90; y < 170; y += 16) c.fillRect(60, y, w - 120, 3); c.fillStyle = '#d8a84a'; c.beginPath(); c.arc(w - 70, h - 55, 22, 0, 7); c.fill(); }, false);
    F.frame(202.3, YN - .02, 1.65, 0, .42, .32, cert, ROOT); }
  P.cabinet(197.76, YN - .33, 0, '#7f8f4a', ROOT, 4);
  { const sp = grp(197.74, 6.04, 1.32, 0, 'slide_projector', ROOT); rbox(-.15, .15, -.14, .14, 0, .12, .02, mat('#5a5048'), 'slide_proj_body', 'metal', sp); bar([0, -.14, .06], [0, -.21, .06], .03, mat('#1e1a1c'), 'slide_proj_lens', 'metal', sp); lathe([[0, 0], [.13, 0], [.13, .055], [.035, .065], [0, .065]], mat('#3a3438'), 'carousel_tray', 'plastic', [0, .0, .12], sp, 32); T('slide_projector'); }
  filmCans(ROOT, 198.22, 6.05, 0, 4, 'SEMINAR 4'); P.trashCan(198.64, 6.12, ROOT, true);
  { const cg = grp(199.15, 6.12, 0, 4, 'carton_floor', ROOT); rbox(-.2, .2, -.15, .15, 0, .3, .01, mat('#a8865a'), 'carton', 'plaster', cg, .006); decal(0, -.151, .17, .26, .08, txt(['TAPES'], 256, 80, { bg: '#b08e62', px: 48 }), 0, 'carton_stencil', cg); box(-.2, .2, -.02, .02, .3, .304, mat('#c8b890'), 'carton_tape', 'plaster', cg, false); T('carton'); }

  // ================================================================ east wall (behind the cameras): folded chairs, coat hooks, an ash stand
  { for (let i = 0; i < 3; i++) { const fo = grp(202.86 - i * .036, 1.25 + i * .04, 0, -90, 'folded_chair', ROOT), fg = grp(0, 0, 0, 0, 'folded_chair_lean', fo); fg.rotation.x = -.1; const fc = mat('#2f7a82');
      for (const sx of [-1, 1]) bar([sx * .19, 0, .01], [sx * .19, 0, .84], .011, fc, 'folded_chair_tube', 'metal', fg); rbox(-.18, .18, -.02, .0, .3, .72, .02, mat('#3f8f96'), 'folded_chair_seat', 'cloth', fg); rbox(-.19, .19, .0, .015, .66, .82, .01, fc, 'folded_chair_back', 'metal', fg); for (const sx of [-1, 1]) cyl(sx * .19, 0, 0, .015, .014, RUB, 'chair_foot', 'plastic', fg); T('folded_chair'); }
    const hg = grp(202.99, 5.45, 1.72, -90, 'coat_hooks', ROOT); rbox(-.4, .4, -.02, 0, -.05, .05, .006, WAL, 'hook_board', 'wood', hg); for (let i = 0; i < 5; i++) tube([[-.32 + i * .16, -.02, 0], [-.32 + i * .16, -.07, .01], [-.32 + i * .16, -.08, .05]], .006, M.brass, 'coat_hook', 'metal', hg, 5); T('coat_hook', 5);
    rbox(-.19, .05, -.12, -.02, -.95, .02, .04, mat('#5a4a3a'), 'coat_hanging', 'cloth', hg, .02); rbox(.12, .2, -.1, -.03, -.7, .02, .02, mat(PAL.mustardD), 'scarf', 'cloth', hg, .01); T('coat'); T('scarf');
    P.ashStand(202.55, .95, ROOT); P.switchPlate(203, .5, 1.2, -90, ROOT); }


  // ================================================================ more wall life (CB: the north wall round the TV and the side walls show): framed prints,
  // an engraved brass plaque, a PA speaker, a wall phone with a coiled cord
  { const ART = (K.ART ||= makeArt(K, THREE));
    F.frame(200.82, YN - .02, 1.62, 0, .3, .4, ART.painting('botanical', 63), ROOT); T('framed_print');
    { const pg = grp(199.36, YN - .02, 1.86, 0, 'brass_plaque', ROOT); rbox(-.13, .13, -.016, 0, -.045, .045, .006, WAL, 'plaque_board', 'wood', pg, .004); rbox(-.105, .105, -.022, -.016, -.03, .03, .003, M.brass, 'plaque_plate', 'metal', pg, .002);
      decal(0, -.0225, 0, .19, .05, txt(['SEMINAR ROOM B', 'DEPT. OF PSYCHIATRY'], 380, 100, { bg: '#c8a050', ink: '#3a2410', px: 30 }), 0, 'plaque_engraving', pg); for (const sx of [-1, 1]) cyl(sx * .095, -.023, -.002, .002, .005, M.brass, 'plaque_screw', 'metal', pg).rotation.x = PI / 2; T('plaque'); }
    { const sg = grp(198.05, YN - .02, 2.38, 0, 'pa_speaker', ROOT); sg.rotation.x = -.18; rbox(-.17, .17, -.14, 0, -.12, .12, .015, WAL, 'speaker_box', 'wood', sg, .008); decal(0, -.1415, 0, .28, .19, txt([''], 32, 32, { bg: '#3a3a2e' }), 0, 'speaker_cloth', sg); for (let i = 0; i < 6; i++) box(-.14, .14, -.146, -.141, -.085 + i * .034, -.078 + i * .034, M.walnutL, 'speaker_louvre', 'wood', sg, false); T('pa_speaker'); }
    F.frame(200.45, 0, 1.72, 180, .5, .36, ART.painting('landscape', 52), ROOT); T('framed_print'); F.frame(197.5, 0, 2.17, 180, .4, .28, ART.painting('seascape', 54), ROOT); T('framed_print');
    F.frame(197, .5, 1.78, 90, .34, .26, (() => cnv(320, 240, (c, w, h) => { c.fillStyle = '#f6efd8'; c.fillRect(0, 0, w, h); c.strokeStyle = PAL.tealD; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20); c.fillStyle = '#2a1a1f'; c.font = 'bold 24px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText('DIPLOMA', w / 2, 60); c.fillStyle = 'rgba(42,26,31,.5)'; for (let y = 88; y < 170; y += 16) c.fillRect(60, y, w - 120, 3); c.fillStyle = '#c8a050'; c.beginPath(); c.arc(70, h - 55, 22, 0, 7); c.fill(); }, false))(), ROOT); T('framed_print');
    { const wg = grp(201.2, 0, 1.38, 180, 'wall_phone', ROOT), ph = mat('#d8ccb0'); rbox(-.07, .07, -.07, 0, -.11, .11, .02, ph, 'phone_body', 'plastic', wg, .012); lathe([[0, 0], [.045, 0], [.045, .008], [0, .01]], mat('#efe8d8'), 'phone_dial', 'plastic', [0, -.07, .01], wg, 24).rotation.x = PI / 2;
      rbox(-.022, .022, -.1, -.065, -.15, .15, .018, ph, 'phone_handset', 'plastic', wg, .01); const pts = []; for (let i = 0; i <= 60; i++) { const a = i * .9; pts.push([.06 + Math.cos(a) * .012, -.08 + Math.sin(a) * .012, -.15 - i * .006]); } tube(pts, .003, ph, 'phone_coil_cord', 'plastic', wg, 4); T('wall_phone'); } }
  // ================================================================ AV carts, the TV, the video deck
  const avCart = (x, y, yaw, w, d, top, levels, name, hz = .1) => { const g = grp(x, y, 0, yaw, name, ROOT);
    for (const z of [top, ...levels]) { rbox(-w / 2, w / 2, -d / 2, d / 2, z - .022, z, .012, EN, 'cart_shelf', 'metal', g, .005); box(-w / 2, w / 2, d / 2 - .012, d / 2, z, z + .028, EN, 'cart_shelf_lip', 'metal', g);
      for (const sx of [-1, 1]) box(sx > 0 ? w / 2 - .012 : -w / 2, sx > 0 ? w / 2 : -w / 2 + .012, -d / 2 + .01, d / 2 - .012, z, z + .028, EN, 'cart_shelf_lip', 'metal', g); bar([-w / 2 + .01, -d / 2, z - .011], [w / 2 - .01, -d / 2, z - .011], .011, EN, 'cart_rolled_edge', 'metal', g); T('cart_shelf'); }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const px = sx * (w / 2 - .03), py = sy * (d / 2 - .03);
      bar([px, py, .11], [px, py, top], .012, M.chrome, 'cart_post', 'metal', g); box(px - .03, px + .03, py - .03, py + .03, .1, .11, EN, 'caster_plate', 'metal', g, false); cyl(px, py, .085, .1, .018, M.steel, 'caster_swivel', 'metal', g);
      for (const fx of [-1, 1]) box(px + fx * .02 - .0025, px + fx * .02 + .0025, py - .012, py + .03, .04, .087, M.steel, 'caster_fork', 'metal', g, false);
      bar([px - .016, py + .012, .042], [px + .016, py + .012, .042], .042, RUB, 'caster_wheel', 'plastic', g, .042, 16); bar([px - .019, py + .012, .042], [px + .019, py + .012, .042], .008, M.chrome, 'caster_axle', 'metal', g); T('caster'); }
    tube([[-w / 2 + .07, d / 2 - .005, top + .005], [-w / 2 + .07, d / 2 + .05, top + hz], [0, d / 2 + .06, top + hz * 1.2], [w / 2 - .07, d / 2 + .05, top + hz], [w / 2 - .07, d / 2 - .005, top + .005]], .011, M.chrome, 'cart_handle', 'metal', g, 8);
    decal(-w / 2 + .14, -d / 2 - .012, top - .011, .2, .016, txt(['PROPERTY OF A.V. DEPT.'], 320, 26, { bg: '#d8d0b8', px: 18 }), 0, 'cart_tag', g); T('av_cart'); return g; };

  // ---- the TV cart and the TV (screen exactly where the old one was: centre [199.93, 5.031, 1.2305], 0.47 x 0.4255)
  const tvG = avCart(TAPE.tv[0], TAPE.tv[1], 0, .83, .62, .943, [.58, .24], 'tv_cart', .035);
  const tv = (() => { const g = tvG, tz = .943, tw = .713, th = .575, td = .506, sx0 = -tw * .1, sz0 = tz + th / 2, sw = tw * .66, sh = th * .74;
    rbox(-tw / 2, tw / 2, -td / 2, td / 2, tz + .014, tz + th, .03, TM(TEX.wood(PAL.walnut), '#ffffff', .6), 'tv_cabinet', 'wood', g, .012);
    for (const fx of [-1, 1]) for (const fy of [-1, 1]) cyl(fx * .3, fy * .2, tz, tz + .014, .018, RUB, 'tv_foot', 'plastic', g);
    rbox(-.24, .24, td / 2 - .03, td / 2 + .11, tz + .07, tz + th - .07, .05, mat('#3a2c24'), 'tv_back_housing', 'wood', g, .02);
    decal(0, td / 2 + .1115, sz0, .36, .2, cnv(128, 80, (c, w, h) => { c.fillStyle = 'rgba(0,0,0,0)'; c.fillRect(0, 0, w, h); c.fillStyle = '#120c08'; for (let y = 8; y < h - 6; y += 9) for (let x = 8; x < w - 8; x += 24) c.fillRect(x, y, 18, 4); }, false), 180, 'tv_back_vents', g);
    // bezel: a bevelled mask with a rounded screen hole, and a chrome trim around it
    const s2 = new THREE.Shape(), ox0 = -tw / 2 + .022, ox1 = .19, oz0 = tz + .04, oz1 = tz + th - .03; s2.moveTo(ox0, oz0); s2.lineTo(ox1, oz0); s2.lineTo(ox1, oz1); s2.lineTo(ox0, oz1); s2.closePath(); s2.holes.push(rrPath(sx0, sz0, sw - .02, sh - .02, .055));
    add(new THREE.ExtrudeGeometry(s2, { depth: .02, bevelEnabled: true, bevelThickness: .003, bevelSize: .003, bevelSegments: 2, curveSegments: 10 }), mat('#2b2a30'), 'tv_bezel', 'plastic', V(0, -td / 2 - .006, 0), g);
    const tp = rrPts(sx0, sz0, sw - .014, sh - .014, .058, 4).map(([x, z]) => [x, -td / 2 - .03, z]); tube([...tp, tp[0]], .0035, M.chrome, 'tv_screen_trim', 'metal', g, 6);
    const tex = cnv(640, 480, () => { }, false); const screen = add(new THREE.PlaneGeometry(sw, sh), unlit('#ffffff', { map: tex }), 'tv_screen_lens', 'lamp', V(sx0, -td / 2 - .016, sz0), g, false);
    const cap = GC.cap ||= (() => { const s = new THREE.SphereGeometry(1, 28, 10, 0, PI * 2, 0, .5); s.translate(0, -Math.cos(.5), 0); s.rotateX(PI / 2); return s; })();
    const cm = add(cap, basic('#d8ecff', { transparent: true, opacity: .035, depthWrite: false }), 'tv_crt_glass', 'glass', V(sx0, -td / 2 - .0165, sz0), g, false); cm.scale.set(sw / 2 / .479, sh / 2 / .479, .013 / .1224);
    const gl = cnv(128, 96, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.45, 'rgba(255,255,255,.55)'); gr.addColorStop(.6, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.beginPath(); c.ellipse(w / 2, h / 2, w / 2, h / 2.4, -.5, 0, 7); c.fill(); }, false);
    add(new THREE.PlaneGeometry(.2, .13), basic('#ffffff', { map: gl, transparent: true, opacity: .14, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), 'tv_glass_glint', 'glass', V(sx0 - .12, -td / 2 - .031, sz0 + .12), g, false);
    // control column: brushed plate, channel dials with number rings, three small knobs, a speaker grille, a pilot lamp, the SOLID STATE badge
    rbox(.198, .332, -td / 2 - .008, -td / 2 + .002, tz + .045, tz + th - .04, .008, alu, 'tv_control_panel', 'metal', g, .003); const fy = -td / 2 - .008;
    const knob = (x, z, r, m, name) => { const k = lathe([[0, 0], [r, 0], [r, r * .3], [r * .85, r * .45], [r * .8, r * 1.1], [r * .6, r * 1.25], [0, r * 1.25]], m, name, 'plastic', [x, fy, z], g, 20); k.rotation.x = PI / 2; T('tv_knob'); return k; };
    const ring = nums => cnv(128, 128, (c, w, h) => { c.fillStyle = '#26262c'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.fillStyle = '#e8e2cc'; c.font = 'bold 13px "DejaVu Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle'; nums.forEach((n, i) => { const a = i / nums.length * PI * 2 - PI / 2; c.fillText(n, 64 + Math.cos(a) * 50, 64 + Math.sin(a) * 50); }); }, false);
    decal(.265, fy - .0005, tz + th - .13, .1, .1, ring(['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13']), 0, 'vhf_dial_ring', g); knob(.265, tz + th - .13, .03, mat('#c8ccd0'), 'vhf_knob');
    decal(.265, fy - .0005, tz + th - .245, .07, .07, ring(['14', '30', '50', '70', '83']), 0, 'uhf_dial_ring', g); knob(.265, tz + th - .245, .019, mat('#c8ccd0'), 'uhf_knob');
    for (const x of [.225, .265, .305]) knob(x, tz + .2, .011, mat('#1e1c20'), 'small_knob');
    decal(.265, fy - .0005, tz + .105, .118, .095, txt([''], 32, 32, { bg: '#1a1816' }), 0, 'speaker_cloth', g); for (let i = 0; i < 7; i++) bar([.21, fy - .004, tz + .064 + i * .013], [.32, fy - .004, tz + .064 + i * .013], .0022, M.chrome, 'speaker_slat', 'metal', g); T('speaker_grille');
    sphere([.214, fy - .002, tz + th - .062], .005, unlit('#ffb35a'), 'pilot_lamp', 'lamp', g); decal(.272, fy - .0005, tz + th - .062, .095, .02, txt(['SOLID STATE'], 256, 54, { bg: '#2a2a30', ink: '#d8dce0', px: 30 }), 0, 'tv_badge', g);
    // rabbit ears (three telescoping sections a side, collars, ball tips), the carry handle, twin-lead down the back
    const ab = [.06, .1, tz + th]; lathe([[0, 0], [.065, 0], [.066, .01], [.05, .035], [.022, .05], [0, .052]], mat('#2a2a30'), 'antenna_base', 'plastic', ab, g, 24); cyl(ab[0], ab[1], ab[2] + .01, ab[2] + .016, .058, M.chrome, 'antenna_ring', 'metal', g);
    for (const s of [-1, 1]) { const dv = new THREE.Vector3(s * .55, .08, .83).normalize(); let p0 = [ab[0] + s * .012, ab[1], ab[2] + .046];
      [[.17, .0055], [.16, .0042], [.15, .003]].forEach(([L, r]) => { const p1 = [p0[0] + dv.x * L, p0[1] + dv.y * L, p0[2] + dv.z * L]; bar(p0, p1, r, M.chrome, 'antenna_rod', 'metal', g); sphere(p0, r * 1.5, M.chrome, 'antenna_collar', 'metal', g); p0 = p1; }); sphere(p0, .007, M.chrome, 'antenna_tip', 'metal', g); } T('rabbit_ears');
    tube([[-.16, -.1, tz + th - .002], [-.155, -.1, tz + th + .02], [0, -.1, tz + th + .024], [.155, -.1, tz + th + .02], [.16, -.1, tz + th - .002]], .007, M.chrome, 'tv_carry_handle', 'metal', g, 8); for (const sx of [-1, 1]) cyl(sx * .16, -.1, tz + th - .003, tz + th + .006, .014, M.chrome, 'handle_pivot', 'metal', g); T('tv_handle');
    tube([[ab[0], ab[1] + .05, ab[2] + .012], [.06, .28, tz + th - .01], [.09, .37, tz + th - .2], [.1, .372, tz + .25]], .003, mat('#c8b890'), 'twin_lead', 'plastic', g, 4);
    const draw = fn => { const c = tex.userData.canvas, x2 = c.getContext('2d'); fn(x2, c.width, c.height); tex.needsUpdate = true; }; T('tv'); return { g, screen, tex, draw, centre: [TAPE.tv[0], TAPE.tv[1], sz0] }; })();
  // TV cart shelves: tape boxes (one is THE tape), an RF modulator, a coiled cable, the power strip, the deck manual
  { const g = tvG; [['DR. FOX', '#efe8d8'], ['SEMINAR 4', '#2c2c30'], ['LECTURE 9', '#3a4a6a']].forEach(([lab, c], i) => { const bg = grp(-.2 + i * .006, .02, .58 + i * .031, rr(-6, 6), 'tape_box', g); rbox(-.1, .1, -.095, .095, 0, .03, .004, mat(c), 'tape_box', 'plaster', bg, .003); if (i === 2) flat(bg, 0, 0, .0305, .14, .06, txt([lab], 256, 100, { bg: '#f6efd8', px: 40, hand: true }), 0, 'tape_box_label'); T('tape_box'); });
    rbox(.06, .27, -.08, .1, .58, .65, .008, mat('#8a8e94'), 'rf_modulator', 'metal', g, .004); for (const x of [.1, .16]) bar([x, -.08, .615], [x, -.1, .615], .008, M.chrome, 'rf_jack', 'metal', g); sphere([.23, -.082, .63], .005, unlit('#ffb35a'), 'rf_lamp', 'lamp', g); T('rf_modulator');
    for (let i = 0; i < 3; i++) { const c = add(GC.coil ||= new THREE.TorusGeometry(.1, .008, 6, 28), RUB, 'cable_coil', 'plastic', V(-.16 + i * .01, .04, .248 + i * .014), g); c.rotation.x = PI / 2; } T('cable_coil', 3);
    rbox(.06, .3, -.04, .02, .24, .28, .006, mat('#d8d0b8'), 'power_strip', 'plastic', g, .004); for (let i = 0; i < 4; i++) box(.09 + i * .05, .11 + i * .05, -.041, -.039, .25, .27, mat('#2a2228'), 'strip_socket', 'plastic', g, false); sphere([.285, -.041, .26], .006, unlit('#ffb35a'), 'strip_lamp', 'lamp', g); T('power_strip');
    rbox(.12, .32, .06, .25, .24, .255, .004, mat('#2f6a6c'), 'manual', 'plaster', g, .002); flat(g, .22, .155, .2555, .16, .14, txt(['OPERATING', 'MANUAL'], 200, 170, { bg: '#2f6a6c', ink: '#f2e6c8', px: 28 }), 0, 'manual_cover'); T('manual'); }

  // ---- the deck cart and the vertical video tape recorder (reels turn, VU needles move)
  const R = TAPE.recorder, dk = avCart(R[0], R[1], -10, .92, .58, .74, [.26], 'deck_cart'), reels = [], needles = [];
  { rbox(-.42, .42, -.1, .14, .74, 1.36, .02, WAL, 'deck_cabinet', 'wood', dk, .01); rbox(-.405, .405, -.108, -.098, .755, 1.345, .006, alu, 'deck_faceplate', 'metal', dk, .003); rbox(-.4, .4, -.112, -.106, .76, .9, .004, mat('#26262c'), 'deck_control_strip', 'metal', dk, .002);
    for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) box(sx * .3 - .08 + i * .03, sx * .3 - .065 + i * .03, -.05, .1, 1.3605, 1.362, mat('#1a1410'), 'deck_vent', 'wood', dk, false); T('deck_vent', 12);
    for (const [sx, pack] of [[-1, .135], [1, .075]]) { const piv = new THREE.Group(); piv.position.copy(V(sx * .2, -.15, 1.12)); piv.userData.live = true; dk.add(piv); const fl = mat('#b4c0c8');
      for (const dz of [-.018, .015]) add(reelGeo(.155, .003), fl, 'video_reel_flange', 'metal', new THREE.Vector3(0, 0, dz), piv);
      add(GC['pk' + pack] ||= new THREE.CylinderGeometry(pack, pack, .03, 40), mat('#3a2a22'), 'reel_tape_pack', 'plastic', null, piv).rotation.x = PI / 2; add(GC.hub ||= new THREE.CylinderGeometry(.03, .03, .045, 20), mat('#d8dce0'), 'reel_hub', 'metal', null, piv).rotation.x = PI / 2;
      for (let k = 0; k < 3; k++) { const sp = add(GC.hs ||= new THREE.BoxGeometry(.008, .028, .04), mat('#8a949e'), 'hub_key', 'metal', null, piv); sp.rotation.z = k * 2.094; sp.position.set(Math.sin(k * 2.094) * .022, Math.cos(k * 2.094) * .022, 0); }
      bar([sx * .2, -.108, 1.12], [sx * .2, -.18, 1.12], .006, M.chrome, 'reel_spindle', 'metal', dk); sphere([sx * .2, -.182, 1.12], .01, M.chrome, 'reel_retainer', 'metal', dk); reels.push(piv); T('video_reel'); }
    rbox(-.09, .09, -.135, -.106, .9, .97, .01, mat('#2e2e34'), 'deck_head_cover', 'metal', dk, .004);
    for (const sx of [-1, 1]) bar([sx * .13, -.108, .93], [sx * .13, -.15, .93], .012, M.chrome, 'tape_guide', 'metal', dk); T('tape_guide', 2);
    bar([0, -.135, .985], [0, -.162, .985], .045, M.chrome, 'video_head_drum', 'metal', dk, .045, 28); bar([0, -.147, .985], [0, -.149, .985], .0465, mat('#2a2a30'), 'drum_seam', 'metal', dk, .0465, 28); T('head_drum');
    bar([.16, -.108, .89], [.16, -.15, .89], .004, M.chrome, 'capstan', 'metal', dk); bar([.185, -.11, .89], [.185, -.148, .89], .014, RUB, 'pinch_roller', 'plastic', dk); bar([-.2, -.11, .95], [-.15, -.14, .93], .004, M.chrome, 'tension_arm', 'metal', dk); T('capstan'); T('pinch_roller');
    tube([[-.19, -.142, .995], [-.15, -.142, .945], [-.1, -.142, .99], [-.045, -.142, 1.03], [0, -.142, 1.035], [.045, -.142, 1.03], [.1, -.142, .985], [.148, -.142, .935], [.172, -.142, .903], [.19, -.142, 1.0], [.196, -.142, 1.046]], .0022, mat('#3a2a22'), 'tape_path', 'plastic', dk, 4); T('tape_path');
    ['REW', 'PLAY', 'F.FWD', 'STOP', 'REC', 'PAUSE'].forEach((L, i) => { const x = -.1375 + i * .055, y0 = i === 1 ? -.128 : -.14; rbox(x - .024, x + .024, y0, -.112, .8, .84, .004, mat(i === 4 ? PAL.orange : '#d8dce0'), 'piano_key', 'plastic', dk, .002); decal(x, y0 - .0012, .82, .044, .014, txt([L], 128, 40, { bg: i === 4 ? PAL.orange : '#d8dce0', ink: '#1a1a1e', px: 26 }), 0, 'key_legend', dk); T('piano_key'); });
    const vu = cnv(160, 100, (c, w, h) => { c.fillStyle = '#ffe2a8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a1a1f'; c.lineWidth = 2; c.beginPath(); c.arc(w / 2, h + 20, 90, -2.4, -.74); c.stroke(); c.strokeStyle = '#c8622a'; c.lineWidth = 4; c.beginPath(); c.arc(w / 2, h + 20, 90, -1.05, -.74); c.stroke(); c.fillStyle = '#2a1a1f'; c.font = 'bold 18px "DejaVu Sans"'; c.textAlign = 'center'; c.fillText('VU', w / 2, h - 18); for (let i = 0; i <= 8; i++) { const a = -2.4 + i / 8 * 1.66; c.fillRect(w / 2 + Math.cos(a) * 86 - 1, h + 20 + Math.sin(a) * 86 - 1, 3, 3); } }, false);
    for (const sx of [-1, 1]) { const x = sx * .3; rbox(x - .065, x + .065, -.12, -.11, .79, .88, .006, M.chrome, 'vu_frame', 'metal', dk, .003); add(new THREE.PlaneGeometry(.11, .07), unlit('#ffffff', { map: vu }), 'vu_face', 'lamp', V(x, -.1205, .835), dk, false);
      const np = new THREE.Group(); np.position.copy(V(x, -.123, .8)); np.userData.live = true; dk.add(np); box(-.0012, .0012, -.001, .001, 0, .066, mat('#1a1a1a'), 'vu_needle', 'metal', np, false); needles.push(np); T('vu_meter'); }
    decal(0, -.1135, .87, .07, .022, txt(['0 4 7 2'], 160, 50, { bg: '#1a1a1e', ink: '#f2e6c8', px: 34 }), 0, 'tape_counter', dk); decal(0, -.1095, 1.315, .3, .024, txt(['VIDEO TAPE RECORDER'], 512, 42, { bg: '#c4c8cc', ink: '#2a2228', px: 28 }), 0, 'deck_nameplate', dk);
    box(-.395, -.375, -.118, -.112, .85, .87, mat('#1e1c20'), 'deck_power_switch', 'plastic', dk); sphere([-.385, -.113, .82], .005, unlit('#ffb35a'), 'deck_power_lamp', 'lamp', dk); T('video_deck');
    // on the deck: THE tape box standing up (DR. FOX), and somebody's coffee on the machine
    { const bg = grp(.21, -.02, 1.36, 0, 'tape_box', dk); rbox(-.095, .095, -.016, .016, 0, .19, .004, mat('#efe8d8'), 'tape_box', 'plaster', bg, .003); decal(0, -.0175, .1, .16, .15, txt(['DR. FOX', 'LECTURE', '1970'], 200, 190, { bg: '#f6efd8', ink: '#2a1a1f', px: 30, border: PAL.orange, bw: 6, hand: true }), 0, 'tape_label', bg); T('tape_box'); }
    P.cupSaucer(-.22, .03, 1.36, dk);
    { const cg = grp(-.26, .02, .26, 0, 'tape_stack', dk); for (let i = 0; i < 4; i++) rbox(-.1, .1, -.095, .095, i * .031, i * .031 + .03, .004, mat(boxCols[i]), 'tape_box', 'plaster', cg, .003); T('tape_box', 4); }
    filmCans(dk, .18, .02, .26, 3, 'TEST REEL'); }

  // ---- cables: coax deck to TV, power cords to the outlets, the orange extension cord to the projector; gaffer tape over the floor runs
  { const cab = mat('#161418'), ora = mat('#c8622a'), gaff = mat('#7a7c80');
    tube([[201.03, 5.4, .95], [200.98, 5.47, .5], [200.9, 5.62, .008], [200.45, 5.74, .008], [200.15, 5.64, .3], [200.1, 5.63, .9], [200.06, 5.62, 1.06]], .005, cab, 'coax_cable', 'plastic', ROOT, 6);
    tube([[200.3, 5.33, .252], [200.3, 5.45, .25], [200.3, 5.64, .2], [200.35, 5.9, .008], [200.43, 6.25, .008], [200.44, 6.34, .15], [200.44, 6.345, .3]], .004, cab, 'power_cord', 'plastic', ROOT, 5);
    tube([[201.4, 5.45, .8], [201.5, 5.6, .3], [201.62, 5.95, .008], [201.76, 6.28, .008], [201.77, 6.345, .2], [201.77, 6.345, .3]], .004, cab, 'power_cord', 'plastic', ROOT, 5);
    tube([[199.75, 1.52, 1.03], [199.9, 1.5, .6], [199.95, 1.42, .008], [200.6, 1.0, .008], [201.6, .5, .008], [201.9, .15, .008], [201.92, .012, .2], [201.92, .012, .31]], .0045, ora, 'extension_cord', 'plastic', ROOT, 5); T('cable', 4);
    { const og = grp(201.92, 0, .32, 180, 'wall_outlet', ROOT); rbox(-.035, .035, -.006, 0, -.06, .06, .005, mat('#e8e2cc'), 'outlet_plate', 'plastic', og); rbox(-.012, .012, -.03, -.006, -.025, .005, .004, ora, 'plug', 'plastic', og); T('outlet'); }
    for (const [x, y, r] of [[200.7, 5.71, .3], [201.65, 6.05, 1.2], [200.38, 6.05, 1.3], [200.9, .95, -.5], [201.4, .62, -.6]]) { const tg = grp(x, y, 0, r * 57.3, 'gaffer_tape', ROOT); box(-.1, .1, -.025, .025, .0, .0125, gaff, 'gaffer_tape', 'cloth', tg, false); } T('gaffer_tape', 5); }

  // ================================================================ 16mm projector on a tripod stand at the back (aimed at the screen)
  { const g = grp(199.65, 1.45, 0, 180, 'projector_stand', ROOT), ham = TM(hammerTex('#55625c'), '#ffffff', .3);
    for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2 + .4; bar([Math.cos(a) * .32, Math.sin(a) * .32, .02], [Math.cos(a) * .045, Math.sin(a) * .045, .72], .012, M.chrome, 'stand_leg', 'metal', g); sphere([Math.cos(a) * .32, Math.sin(a) * .32, .02], .02, RUB, 'stand_foot', 'plastic', g); bar([Math.cos(a) * .2, Math.sin(a) * .2, .45], [0, 0, .38], .006, M.chrome, 'stand_brace', 'metal', g); }
    cyl(0, 0, .36, .4, .03, EN, 'stand_spider', 'metal', g); cyl(0, 0, .7, .79, .045, EN, 'stand_collar', 'metal', g); cyl(0, 0, .79, 1.0, .024, M.chrome, 'stand_column', 'metal', g); bar([.045, 0, .75], [.09, 0, .75], .006, EN, 'stand_lock_knob', 'metal', g);
    rbox(-.2, .2, -.22, .22, 1.0, 1.02, .01, EN, 'stand_platform', 'metal', g, .005); for (const sx of [-1, 1]) box(sx * .2 - .006, sx * .2 + .006, -.22, .22, 1.02, 1.035, EN, 'platform_lip', 'metal', g); T('projector_stand');
    // projector (front -Y = toward the screen): body, lamp house with vents, lens with rings, reel arms, reels with film, sprockets, cord
    rbox(-.1, .1, -.17, .15, 1.02, 1.26, .03, ham, 'projector_body', 'metal', g, .012); rbox(-.075, .075, .0, .14, 1.26, 1.33, .02, ham, 'lamp_house', 'metal', g, .01); for (let i = 0; i < 5; i++) box(.075, .079, .02 + i * .024, .034 + i * .024, 1.27, 1.32, mat('#1e2220'), 'lamp_vent', 'metal', g, false);
    bar([.02, -.17, 1.17], [.02, -.27, 1.17], .032, mat('#1e1c20'), 'projector_lens', 'metal', g, .032, 20); for (const y of [-.2, -.24]) add(new THREE.TorusGeometry(.033, .003, 6, 24), M.chrome, 'lens_ring', 'metal', V(.02, y, 1.17), g); add(new THREE.CircleGeometry(.026, 24), basic('#2a3a5a'), 'lens_glass', 'glass', V(.02, -.271, 1.17), g, false);
    bar([-.08, -.05, 1.26], [-.11, -.13, 1.5], .012, mat('#2a2e2c'), 'reel_arm', 'metal', g); bar([-.08, .08, 1.33], [-.11, .17, 1.45], .012, mat('#2a2e2c'), 'reel_arm', 'metal', g);
    for (const [y, z, r] of [[-.14, 1.53, .16], [.18, 1.47, .14]]) { const rg = grp(-.125, y, z, 0, 'proj_reel', g); for (const dx of [-.012, .009]) { const f = add(reelGeo(r, .003, 4), mat('#a8b0b8'), 'film_reel_flange', 'metal', V(dx, 0, 0), rg); f.rotation.y = PI / 2; } const pk = add(GC['pp' + r] ||= new THREE.CylinderGeometry(r * .75, r * .75, .018, 30), mat('#2e221c'), 'film_pack', 'plastic', null, rg); pk.rotation.z = PI / 2; T('film_reel'); }
    for (const [y, z] of [[-.07, 1.2], [.07, 1.12]]) { bar([-.1, y, z], [-.118, y, z], .022, M.chrome, 'sprocket', 'metal', g); } box(-.106, -.1, -.03, .03, 1.1, 1.22, mat('#2a2e2c'), 'film_gate', 'metal', g); T('sprocket', 2);
    tube([[-.125, -.14, 1.37], [-.12, -.1, 1.28], [-.12, -.07, 1.222], [-.118, -.02, 1.24], [-.118, .03, 1.15], [-.12, .07, 1.098], [-.122, .12, 1.25], [-.125, .18, 1.33]], .003, mat('#2e221c'), 'film_strand', 'plastic', g, 4);
    for (const x of [-.04, .03]) lathe([[0, 0], [.012, 0], [.012, .015], [0, .02]], mat('#1e1c20'), 'projector_knob', 'plastic', [x, -.171, 1.06], g, 12).rotation.x = PI / 2; T('projector'); T('projector_knob', 2);
    const lid = grp(199.1, 1.15, 0, 25, 'projector_case_lid', ROOT); rbox(-.22, .22, -.16, .16, 0, .14, .03, ham, 'case_lid', 'metal', lid, .012); for (const sx of [-1, 1]) box(sx * .12 - .02, sx * .12 + .02, -.165, -.16, .06, .1, M.chrome, 'case_latch', 'metal', lid); T('projector_case'); }

  // ================================================================ folding chairs (exact old positions, yaw 180, seat top SEAT_H) and what lies on them
  const stencil = txt(['A.V. DEPT.', 'NO. 12'], 256, 128, { ink: '#f2f0e6', px: 40 });
  const foldingChair = (x, y, yaw) => { const g = grp(x, y, 0, yaw, 'chair', ROOT), fc = mat('#2f7a82'), pad = mat('#3f8f96'), pip = mat('#2a646a');
    rbox(-.19, .19, -.2, .17, .405, .425, .025, fc, 'chair_seat_pan', 'metal', g, .008); rbox(-.185, .185, -.195, .165, .42, SEAT_H, .03, pad, 'chair_seat_pad', 'cloth', g, .01); bar([-.18, -.197, .43], [.18, -.197, .43], .004, pip, 'chair_seat_welt', 'cloth', g);
    for (const sx of [-1, 1]) { bar([sx * .205, .2, .01], [sx * .2, .255, .86], .011, fc, 'chair_back_post', 'metal', g); bar([sx * .216, -.21, .01], [sx * .214, .222, .42], .011, fc, 'chair_front_leg', 'metal', g); cyl(sx * .21, .222, .4, .44, .006, M.chrome, 'chair_rivet', 'metal', g).rotation.z = PI / 2;
      bar([sx * .195, -.17, .405], [sx * .214, -.03, .14], .006, fc, 'chair_seat_link', 'metal', g); for (const [yy, xx] of [[.2, .205], [-.21, .216]]) cyl(sx * xx, yy, 0, .016, .014, RUB, 'chair_foot', 'plastic', g); }
    bar([-.214, -.16, .06], [.214, -.16, .06], .007, fc, 'chair_front_brace', 'metal', g); bar([-.205, .205, .14], [.205, .205, .14], .007, fc, 'chair_back_brace', 'metal', g);
    const back = add(GC.cb ||= (() => { const s = new THREE.Shape(), R0 = .5, t = .012, cy = -.25, a0 = PI / 2 - .4, a1 = PI / 2 + .4; s.absarc(0, cy, R0 + t, a0, a1, false); s.absarc(0, cy, R0, a1, a0, true); s.closePath(); const g2 = new THREE.ExtrudeGeometry(s, { depth: .16, bevelEnabled: true, bevelThickness: .004, bevelSize: .003, bevelSegments: 2, curveSegments: 16 }); g2.rotateX(-PI / 2); return g2; })(), fc, 'chair_back_panel', 'metal', V(0, 0, .67), g);
    wrapL(g, 0, -.25, .75, .5 + .012 + .0025, .12, stencil, 180, .34, 'chair_stencil'); T('folding_chair'); return g; };
  for (const y of TAPE.rows) for (const x of TAPE.seats) foldingChair(x, y, 180);
  { const taken = new Set(); for (const a of (film.acts || [])) { const p = a.pos; if (!p || p[0] < 197 || p[0] > 203) continue; for (const y of TAPE.rows) for (const x of TAPE.seats) if (Math.abs(p[0] - x) < .35 && Math.abs(p[1] - y - .05) < .3) taken.add(x + ',' + y); }
    const coats = ['#5a4a3a', '#3a4a5a', '#6a5a48', '#4a4a3a'];
    for (const y of TAPE.rows) for (const x of TAPE.seats) { if (taken.has(x + ',' + y)) { if (R1() < .5) P.coatOnChair(x, y, 180, coats[Math.floor(rr(0, 4))], ROOT); continue; }
      if (x === TAPE.seats[4] && y === TAPE.rows[0]) continue; const r = R1(); if (r < .3) P.papers(x, y, SEAT_H + .002, 4, ROOT); else if (r < .5) P.hat(x, y, SEAT_H, '#4a4038', ROOT); else if (r < .75) P.clipboard(x, y, SEAT_H + .002, ROOT); else P.cupSaucer(x, y, SEAT_H, ROOT); }
    // the empty seat at the front right holds a cup that still steams
    const sx = TAPE.seats[4], sy = TAPE.rows[0]; if (!taken.has(sx + ',' + sy) ) { const st = []; for (let i = 0; i < 4; i++) st.push(puff('#d8e4ff', 0)); anim.push(t => st.forEach((s, i) => { const u = (t * .5 + i / 4) % 1; s.position.copy(V(sx + Math.sin(t + i) * .015 + .1, sy + .05, SEAT_H + .08 + u * .25)); s.scale.setScalar(.03 + u * .08); s.material.opacity = .08 * Math.sin(u * PI); })); P.cupSaucer(sx + .1, sy + .05, SEAT_H, ROOT); } }
  P.briefcase(198.0, 4.15, 0, 20, '#5a3418', ROOT); P.briefcase(199.55, 2.32, 0, -10, '#3a2a20', ROOT); P.briefcase(201.15, 2.32, 0, 6, '#6a4a2a', ROOT);
  for (const [x, y] of [[198.7, 3.36], [199.5, 3.38], [201.1, 3.34], [198.7, 2.28]]) P.cupSaucer(x, y, 0, ROOT);
  { const cg = grp(200.35, 2.95, 0, 0, 'tipped_cup', ROOT); const c = lathe([[0, 0], [.026, 0], [.028, .005], [.04, .092], [.043, .095], [.041, .097], [.037, .094], [.025, .006], [0, .006]], mat('#f7f5ee'), 'styrofoam_cup', 'plastic', [0, 0, .042], cg, 18); c.rotation.z = PI / 2; c.rotation.y = .6; T('styrofoam_cup'); }
  for (const [x, y] of [[198.1, 3.2], [201.9, 2.1], [200.25, 1.0]]) P.ashtray(x, y, 0, false, ROOT); P.ashStand(197.55, 4.7, ROOT); P.ashStand(202.2, 2.25, ROOT);
  for (const [x, y] of [[199.0, 2.0], [201.7, 3.05], [197.8, 5.3], [200.9, 1.4]]) P.paperBall(x, y, ROOT);
  P.litter(199.9, 3.15, 1.2, 26, ROOT); P.litter(199.9, 1.6, 1.1, 18, ROOT); P.litter(201.0, 5.55, .5, 14, ROOT); P.litter(197.8, 5.1, .5, 14, ROOT); P.litter(197.9, 1.5, .5, 16, ROOT);
  for (const y of TAPE.rows) for (const x of TAPE.seats) P.litter(x, y - .32, .2, 3, ROOT);
  for (let i = 0; i < 3; i++) P.papers(198.2 + i * 1.3 + rr(-.2, .2), 1.95 + rr(-.2, .2), 0, 2, ROOT); P.bookStack(197.45, 4.55, 0, 4, ROOT);

  // ================================================================ dust motes in the TV light (kept off the lens: y >= 4.55)
  { const motes = []; for (let i = 0; i < 46; i++) { const s = puff('#cfe0ff', 0); motes.push({ s, x: rr(199.3, 200.7), y: rr(4.55, 5.0), z: rr(.95, 1.75), ph: rr(0, 6), sp: rr(.2, .5) }); }
    anim.push(t => motes.forEach(m => { m.s.position.copy(V(m.x + Math.sin(t * m.sp + m.ph) * .05, m.y + Math.cos(t * m.sp * .7 + m.ph) * .03, m.z + ((t * .02 * m.sp + m.ph) % .3) - .15)); m.s.scale.setScalar(.012); m.s.material.opacity = .35 + .25 * Math.sin(t * 2 + m.ph); })); T('dust_mote', 46); }

  TALLY.report('tape room', scene);
  const live = o => { for (let p = o; p; p = p.parent) if (p.userData && p.userData.live) return true; return false; };
  mergeGroup(THREE, ROOT, live);
  const update = (f, t) => { reels.forEach((r, i) => r.rotation.z = -t * (i ? 3.1 : 2.2)); needles.forEach((n, i) => n.rotation.z = .55 - .35 * (.5 + .5 * Math.sin(t * 7.3 + i * 1.7)) * (.6 + .4 * Math.sin(t * 2.1 + i))); clock.set(21 * 60 + 42 + t / 60, t % 60); anim.forEach(fn => fn(t)); };
  return { tv, update, reels };
}
