// studio_detail.js: P6 STUDIO KITCHEN of "SUPER TASTY TIME", rebuilt 2026-12-17 after CB: "the chef set is full of plain boxes, where are the
// detailed props and sets". Replaces dressStudio (dress70.js) and the old block set of studio.js. Every piece is built from its real parts:
//   walls     a set flat with a real window opening (double-hung sashes, muntins, casing, sill, apron, painted garden backdrop behind the glass),
//             period tiles (harvest gold / orange / avocado four-petal tiles with corner rounds) on the backsplash, daisy wallpaper above,
//             a moulded cornice, the show's marquee header with 52 bulbs on brackets on top of the flat.
//   counters  face-frame cabinets (stiles, rails, overlay doors with raised fields and grooves, drawers, brass bail pulls, knobs, hinge knuckles,
//             toe kick) under a butcher-block top (glued maple strips, finger joints, knife marks); a stainless sink with faucet and cross handles.
//   stove     a 1970 harvest-gold range: cooktop with drip bowls, burner caps and cast grates, front knobs with skirts, oven door with a lit window
//             (rack and a pie inside), chrome handle with a tea towel, warming drawer, levelling feet, backguard with timer clock, lamp and nameplate;
//             a hood with chrome trim, lamp lens, filter grille and duct.
//   walls+    a glass-door upper cabinet with dishes, a pegboard with outlined pans (each tool has its marker outline), labelled spice rack,
//             shelf with cookbooks and jars, knife strip, the electric clock, an avocado fridge with magnets and the roast note.
//   counter   bread box, FLOUR / SUGAR / COFFEE / TEA canisters, chrome toaster with toast, stand mixer, nested mixing bowls, cutting board with
//             chopped vegetables, utensil crock, salt / pepper, oil bottle, butter dish, rolling pin with flour dust, recipe box, cookbook stand.
//   HERO      the roast chicken in an oval speckled roaster (drumsticks with paper frills, crisp skin, potatoes, carrots, parsley, pan juice).
//   studio    kitchen vinyl set floor with a chrome nosing, braided rug, spike-tape marks, floor monitor on a rolling stand, apple boxes, sandbags,
//             taped cables, APPLAUSE light box and scoop lights hung from the grid, a velour drape, cue cards, the studio cameras and lights.
// Plan metres, Z up, front = local -Y (kit70). The kitchen is built in a root group at (O, 0, 0): local x = world x - O, y and z are world.
import { makeProps } from './props70.js';
import { PAL } from './kit70.js';

export const KITCHEN = { wallY: 5.4, top: .93, stoveX: .5, stoveY: 4.96 };

export function buildKitchen(K, THREE, ctx, film, S) {
  const D = makeProps(K, THREE, ctx), { P, mat, rbox, lathe, tube, sphere, TALLY } = D;
  const { box, bar, cyl, grp, add, decal, sign, cnv, TM, M, F, V, rr, jit, basic } = K, PI = Math.PI, O = S.O, W = KITCHEN.wallY, TOP = KITCHEN.top;
  const T = (k, n = 1) => TALLY.add(k, n);
  const root = grp(O, 0, 0, 0, 'studio_kitchen');
  const GL = {}; const gloss = (c, o = {}) => GL[c + JSON.stringify(o)] ||= new THREE.MeshPhysicalMaterial({ color: c, roughness: .3, clearcoat: .9, clearcoatRoughness: .12, ...o });
  const REL = (kind, c, o) => K.REL(kind, c, o);
  const chrome = M.chrome, brass = M.brass, steel = M.steel, black = M.black, glassM = M.glass;
  const R6 = PI / 2;
  // ------------------------------------------------------------------ painted surfaces
  // period wall tiles: 4 x 4 tiles of 15 cm per repeat (texture tile .6 m); four-petal flowers and corner quarter rounds that make circles
  // where four tiles meet, two designs in a checker, glaze highlight and a hair of crazing on each tile, grout lines between.
  const tileTex = cnv(512, 512, (g, w, h) => { g.fillStyle = '#cdbf9e'; g.fillRect(0, 0, w, h); const s = 128;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * s, y = j * s, A = (i + j) % 2 === 0; g.fillStyle = jit('#f7ecd0', .35); g.fillRect(x + 3, y + 3, s - 6, s - 6);
      g.save(); g.beginPath(); g.rect(x + 3, y + 3, s - 6, s - 6); g.clip();
      g.fillStyle = A ? '#7f9238' : '#d9a12e'; for (const [cx, cy] of [[x, y], [x + s, y], [x, y + s], [x + s, y + s]]) { g.beginPath(); g.arc(cx, cy, 30, 0, 7); g.fill(); }
      g.fillStyle = '#f7ecd0'; for (const [cx, cy] of [[x, y], [x + s, y], [x, y + s], [x + s, y + s]]) { g.beginPath(); g.arc(cx, cy, 18, 0, 7); g.fill(); }
      const mx = x + s / 2, my = y + s / 2; g.fillStyle = A ? '#d4662a' : '#7f9238';
      for (let k = 0; k < 4; k++) { const a = k * PI / 2 + (A ? 0 : PI / 4); g.beginPath(); g.ellipse(mx + Math.cos(a) * 22, my + Math.sin(a) * 22, 22, 11, a, 0, 7); g.fill(); }
      g.fillStyle = A ? '#e0a830' : '#d4662a'; g.beginPath(); g.arc(mx, my, 11, 0, 7); g.fill(); g.fillStyle = '#5a3a18'; g.beginPath(); g.arc(mx, my, 4, 0, 7); g.fill();
      const gr = g.createLinearGradient(x, y, x + s, y + s); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(.35, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(90,60,20,.12)'); g.fillStyle = gr; g.fillRect(x, y, s, s);
      g.strokeStyle = 'rgba(90,70,40,.12)'; g.lineWidth = 1; for (let c = 0; c < 3; c++) { g.beginPath(); let px = x + rr(10, s - 10), py = y + rr(10, s - 10); g.moveTo(px, py); for (let q = 0; q < 4; q++) { px += rr(-14, 14); py += rr(-14, 14); g.lineTo(px, py); } g.stroke(); }
      g.restore(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 6, y + 5, s - 14, 2); } });
  const TILE = TM(tileTex, '#ffffff', .6);
  const WALLP = TM(K.TEX.wallpaper('#f5d98a', '#e9788e', '#8a9a44', 'flower'), '#ffffff', .9);
  // butcher block: glued maple strips (4 cm) with finger joints, grain, knife marks and an oiled sheen; one repeat = .5 m
  const butcher = cnv(512, 512, (g, w, h) => { const n = 12, sh = h / n; for (let i = 0; i < n; i++) { const y = i * sh; g.fillStyle = jit(i % 3 ? '#d8a868' : '#c28c52', 1.4); g.fillRect(0, y, w, sh);
      g.strokeStyle = 'rgba(90,50,20,.28)'; for (let k = 0; k < 6; k++) { g.lineWidth = rr(.5, 1.4); g.beginPath(); let yy = y + rr(2, sh - 2); g.moveTo(0, yy); for (let x = 0; x <= w; x += 24) { yy += rr(-.8, .8); yy = Math.max(y + 1, Math.min(y + sh - 1, yy)); g.lineTo(x, yy); } g.stroke(); }
      g.fillStyle = 'rgba(60,30,10,.55)'; g.fillRect(0, y, w, 1.5); const jx = rr(40, w - 40); for (let k = 0; k < 6; k++) g.fillRect(jx + (k % 2) * 6, y + k * sh / 6, 2, sh / 6); }
    g.strokeStyle = 'rgba(70,40,15,.22)'; g.lineWidth = 1; for (let k = 0; k < 90; k++) { const x = rr(0, w), y = rr(0, h), a = rr(-.5, .5), L = rr(10, 50); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
    const gr = g.createRadialGradient(w * .6, h * .4, 10, w * .6, h * .4, 220); gr.addColorStop(0, 'rgba(255,240,210,.18)'); gr.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const BUTCHER = TM(butcher, '#ffffff', .5);
  // kitchen sheet vinyl: a harvest-gold and rust brick pattern, speckled, with a waxed scuff path where the chef walks
  const vinyl = cnv(512, 512, (g, w, h) => { g.fillStyle = '#b89a62'; g.fillRect(0, 0, w, h); const bw = 128, bh = 64;
    for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { const x = i * bw + (j % 2) * bw / 2, y = j * bh; g.fillStyle = jit(['#d9a83a', '#c8702e', '#e2b860', '#b8582a'][(i * 3 + j * 5 + 8) % 4], .8); g.fillRect(x + 3, y + 3, bw - 6, bh - 6);
      for (let k = 0; k < 40; k++) { g.fillStyle = K.rnd() < .5 ? 'rgba(255,240,200,.35)' : 'rgba(80,40,10,.3)'; g.fillRect(x + rr(4, bw - 6), y + rr(4, bh - 6), 2, 2); }
      g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x + 4, y + 4, bw - 10, 2); }
    g.globalAlpha = .08; g.fillStyle = '#2a1a0a'; for (let k = 0; k < 30; k++) { g.beginPath(); g.ellipse(rr(0, w), rr(0, h), rr(20, 60), rr(8, 20), rr(0, 3), 0, 7); g.fill(); } g.globalAlpha = 1; });
  const VINYL = TM(vinyl, '#ffffff', .7);
  const OAK = REL('wood', '#9a6a3c', { seed: 61 }), WAL = M.walnut, WALL_D = mat(PAL.walnutD);
  const DOOR = gloss('#d2692c', { roughness: .35, clearcoat: .6 }), DOOR_F = gloss('#dc7a38', { roughness: .35, clearcoat: .6 }), GROOVE = mat('#7a3416');
  const GOLD = gloss('#d8a336', { roughness: .25 }), GOLD_D = gloss('#b8852a', { roughness: .3 }), AVO = gloss('#8a9a44', { roughness: .25 }), CREAM = mat('#f6eed8'), PORC = gloss('#f7f1e2', { roughness: .2 });

  // ------------------------------------------------------------------ the set walls (back flat with a window opening, side flats)
  const wx0 = -2.6, wx1 = 2.6, Y0 = W, Y1 = W + .15;
  const winX0 = -2.0, winX1 = -1.1, winZ0 = 1.3, winZ1 = 2.3;   // window opening (tiles align: x0 = -2.6 + 4 tiles)
  { const g = grp(0, 0, 0, 0, 'set_back_flat', root);
    box(wx0, wx1, Y0, Y1, 0, TOP, TILE, 'flat_low', 'plaster', g);
    box(wx0, winX0, Y0, Y1, TOP, 1.45, TILE, 'tile_backsplash', 'plaster', g); box(winX1, wx1, Y0, Y1, TOP, 1.45, TILE, 'tile_backsplash', 'plaster', g); box(winX0, winX1, Y0, Y1, TOP, winZ0, TILE, 'tile_backsplash', 'plaster', g);
    box(wx0, winX0, Y0, Y1, 1.45, 2.45, WALLP, 'wallpaper', 'plaster', g); box(winX1, wx1, Y0, Y1, 1.45, 2.45, WALLP, 'wallpaper', 'plaster', g); box(winX0, winX1, Y0, Y1, winZ1, 2.45, WALLP, 'wallpaper', 'plaster', g);
    // bullnose tile cap where the tiles end, a chair-rail moulding, the cornice (cove, fascia, cap) and the flat's top edge
    bar([wx0, Y0 - .008, 1.45], [winX0, Y0 - .008, 1.45], .012, mat('#e0a830'), 'tile_bullnose', 'plaster', g); bar([winX1, Y0 - .008, 1.45], [wx1, Y0 - .008, 1.45], .012, mat('#e0a830'), 'tile_bullnose', 'plaster', g);
    box(wx0, wx1, Y0 - .03, Y0, 2.45, 2.5, mat(PAL.orange), 'cornice_cove', 'wood', g); box(wx0, wx1, Y0 - .05, Y0, 2.5, 2.58, mat('#e07a3a'), 'cornice_fascia', 'wood', g); box(wx0 - .02, wx1 + .02, Y0 - .07, Y1, 2.58, 2.62, mat(PAL.orangeD), 'cornice_cap', 'wood', g);
    for (let i = 0; i < 52; i++) box(wx0 + .05 + i * .1, wx0 + .08 + i * .1, Y0 - .06, Y0 - .05, 2.52, 2.56, mat('#f2c070'), 'cornice_dentil', 'wood', g, false);
    T('set_flat'); T('cornice'); T('cornice_dentil', 52); T('tile_wall');
    // side flats (wallpaper inside, plywood edge, a 1x3 frame you can see on the front edge)
    for (const sx of [-1, 1]) { const x = sx * 2.6; box(x - .08, x + .08, 3.4, Y1, 0, 2.62, WALLP, 'side_flat', 'plaster', g); box(x - .08, x + .08, 3.38, 3.4, 0, 2.62, mat('#c8a878'), 'flat_edge_ply', 'wood', g);
      box(x - .08, x + .08, 3.4, Y1, 0, .12, mat('#6a4a2a'), 'flat_baseboard', 'wood', g); box(x - sx * .081, x - sx * .1, 3.4, Y0, 0, .1, mat('#6a4a2a'), 'baseboard', 'wood', g);
      box(x - .1, x + .1, 3.35, Y1, 2.62, 2.66, mat(PAL.orangeD), 'flat_cap', 'wood', g); T('side_flat'); } }
  // the window: casing, sill (stool) and apron, two sashes with muntins and glass, a painted garden behind (lit as daylight)
  { const g = grp((winX0 + winX1) / 2, Y0, 0, 0, 'set_window', root), hw = (winX1 - winX0) / 2, tr = mat('#f8f2e2');
    for (const sx of [-1, 1]) { box(sx * hw, sx * (hw + .08), -.025, 0, winZ0, winZ1 + .08, tr, 'window_casing', 'wood', g); box(sx * hw, sx * (hw - .02), 0, .15, winZ0, winZ1, tr, 'window_jamb', 'wood', g); }
    box(-hw - .08, hw + .08, -.025, 0, winZ1, winZ1 + .09, tr, 'window_head', 'wood', g); box(-hw - .1, hw + .1, -.035, 0, winZ1 + .09, winZ1 + .11, tr, 'window_head_cap', 'wood', g); box(-hw, hw, 0, .15, winZ1 - .02, winZ1, tr, 'window_jamb', 'wood', g);
    box(-hw - .1, hw + .1, -.08, .15, winZ0 - .03, winZ0, tr, 'window_stool', 'wood', g); box(-hw - .06, hw + .06, -.02, 0, winZ0 - .12, winZ0 - .03, tr, 'window_apron', 'wood', g);
    const sash = (z0, z1, y) => { for (const sx of [-1, 1]) box(sx * (hw - .02), sx * (hw - .065), y - .02, y + .02, z0, z1, tr, 'sash_stile', 'wood', g); box(-hw + .02, hw - .02, y - .02, y + .02, z0, z0 + .05, tr, 'sash_rail', 'wood', g); box(-hw + .02, hw - .02, y - .02, y + .02, z1 - .04, z1, tr, 'sash_rail', 'wood', g);
      box(-.012, .012, y - .012, y + .012, z0 + .04, z1 - .04, tr, 'sash_muntin', 'wood', g); box(-hw + .06, hw - .06, y - .012, y + .012, (z0 + z1) / 2 - .012, (z0 + z1) / 2 + .012, tr, 'sash_muntin', 'wood', g);
      const gp = add(new THREE.PlaneGeometry(2 * hw - .13, z1 - z0 - .09), new THREE.MeshPhysicalMaterial({ color: '#e8f4ff', roughness: .05, transparent: true, opacity: .16, depthWrite: false }), 'window_glass', 'glass', V(0, y, (z0 + z1) / 2), g, false); };
    sash(winZ0, (winZ0 + winZ1) / 2 + .02, .05); sash((winZ0 + winZ1) / 2 - .02, winZ1 - .02, .09);
    box(-.06, .06, .02, .03, (winZ0 + winZ1) / 2 + .01, (winZ0 + winZ1) / 2 + .03, brass, 'sash_lock', 'metal', g); T('window'); T('sash', 2); T('sash_lock');
    const garden = cnv(768, 640, (c, w, h) => { const sk = c.createLinearGradient(0, 0, 0, h * .6); sk.addColorStop(0, '#6cb4e8'); sk.addColorStop(1, '#d8f0ff'); c.fillStyle = sk; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,.9)'; for (const [x, y, r] of [[150, 110, 50], [210, 95, 60], [270, 115, 44], [560, 170, 40], [610, 155, 52], [660, 172, 36]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
      c.fillStyle = '#8ab866'; c.beginPath(); c.moveTo(0, 380); c.quadraticCurveTo(250, 300, 470, 360); c.quadraticCurveTo(640, 320, w, 350); c.lineTo(w, h); c.lineTo(0, h); c.fill();
      c.fillStyle = '#6a9a4a'; c.fillRect(0, 430, w, h); c.fillStyle = '#5a7a3a'; for (let k = 0; k < 18; k++) { c.beginPath(); c.arc(560 + Math.cos(k) * 70, 250 + Math.sin(k * 1.7) * 60, 50, 0, 7); c.fill(); } c.fillStyle = '#6a4a2a'; c.fillRect(548, 290, 24, 160);
      c.fillStyle = '#7aa84e'; for (let k = 0; k < 10; k++) { c.beginPath(); c.arc(560 + Math.cos(k * 2.3) * 55, 235 + Math.sin(k * 1.3) * 45, 34, 0, 7); c.fill(); }
      c.fillStyle = '#fbf8ef'; for (let x = 10; x < w; x += 42) { c.beginPath(); c.moveTo(x, 470); c.lineTo(x + 13, 455); c.lineTo(x + 26, 470); c.lineTo(x + 26, 560); c.lineTo(x, 560); c.fill(); } c.fillRect(0, 490, w, 12); c.fillRect(0, 535, w, 12);
      for (let k = 0; k < 40; k++) { c.fillStyle = ['#f2d040', '#e9788e', '#f08a2a', '#ffffff'][k % 4]; c.beginPath(); c.arc(rr(0, w), rr(570, 630), rr(6, 11), 0, 7); c.fill(); } }, false);
    add(new THREE.PlaneGeometry(2.4, 2.0), basic('#ffffff', { map: garden }), 'window_backdrop', 'plaster', V(0, .7, 1.75), g, false); T('painted_backdrop');
    // gingham cafe curtains on a brass rod (panels tied back), a ruffled valance
    const ging = cnv(128, 128, (c, w, h) => { c.fillStyle = '#fbf3e0'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(214,110,42,.55)'; for (let i = 0; i < 8; i++) { c.fillRect(i * 16, 0, 8, h); c.fillRect(0, i * 16, w, 8); } }); ging.repeat.set(3, 4);
    const GM = toonD('#ffffff', ging), rodZ = winZ1 + .06;
    bar([-hw - .14, -.07, rodZ], [hw + .14, -.07, rodZ], .009, brass, 'curtain_rod', 'metal', g); for (const sx of [-1, 1]) { sphere([sx * (hw + .15), -.07, rodZ], .018, brass, 'rod_finial', 'metal', g); bar([sx * (hw + .1), -.07, rodZ], [sx * (hw + .1), -.005, rodZ], .006, brass, 'rod_bracket', 'metal', g); }
    for (const sx of [-1, 1]) { const pg = drape(.26, winZ1 - winZ0 - .05, 5, .025, GM, 'curtain_panel', g); pg.position.copy(V(sx * (hw - .02), -.085, winZ0 + .02 + (winZ1 - winZ0 - .05) / 2));
      const tie = add(new THREE.TorusGeometry(.07, .012, 6, 16), mat('#d4662a'), 'curtain_tieback', 'cloth', V(sx * (hw - .02), -.085, winZ0 + .45), g); tie.scale.set(1.2, 1, .5); for (let r = 0; r < 4; r++) add(new THREE.TorusGeometry(.012, .003, 4, 10), brass, 'curtain_ring', 'metal', V(sx * (hw - .12 + r * .06), -.07, rodZ - .012), g); }
    const val = drape(2 * hw + .26, .13, 14, .018, GM, 'curtain_valance', g); val.position.copy(V(0, -.1, rodZ - .07)); T('curtain', 3); T('curtain_ring', 8); T('curtain_rod');
    // on the sill: an herb pot trio, a small fern, a ceramic rooster
    for (let i = 0; i < 3; i++) { const pg = grp(-.32 + i * .13, -.02, winZ0, 0, 'herb_pot', g); lathe([[0, 0], [.035, 0], [.045, .07], [.05, .075], [0, .07]], mat('#c87848'), 'terracotta', 'plaster', [0, 0, 0], pg, 14); for (let k = 0; k < 7; k++) sphere([rr(-.025, .025), rr(-.025, .025), .085 + rr(0, .04)], .018, mat(jit('#5f8a34', 1)), 'herb_leaf', 'foliage', pg, [1, .6, 1.4], 6); T('herb_pot'); T('herb_leaf', 7); }
    P.plant(.22, -.02, winZ0, 'fern', .35, g);
    { const rg = grp(.36, -.02, winZ0, -20, 'ceramic_rooster', g); sphere([0, 0, .05], .04, mat('#f6efd8'), 'rooster_body', 'plaster', rg, [1.4, .8, 1]); sphere([.04, 0, .1], .022, mat('#f6efd8'), 'rooster_head', 'plaster', rg); sphere([.045, 0, .125], .012, mat('#d4662a'), 'rooster_comb', 'plaster', rg, [1, .5, 1.3]);
      sphere([-.05, 0, .085], .03, mat('#3a6a8a'), 'rooster_tail', 'plaster', rg, [.6, .5, 1.3]); cyl(0, 0, 0, .012, .035, mat('#e0a830'), 'rooster_base', 'plaster', rg); T('ceramic_rooster'); } }

  // ------------------------------------------------------------------ cabinet joinery helpers (front face at local y = yf, -Y is out)
  function toonD(c, map) { return K.toon(c, { map, side: THREE.DoubleSide }); }
  // a hanging fabric panel with folds (vertical pleats), centred at its group origin
  function drape(w, h, folds, depth, m, name, parent) { const geo = new THREE.PlaneGeometry(w, h, folds * 6, 3), pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, Math.sin((x + w / 2) / w * folds * 2 * PI) * depth * (1 + (h / 2 - y) / h * .3)); } geo.computeVertexNormals();
    const pv = new THREE.Group(); pv.name = name + '_g'; parent.add(pv); add(geo, m, name, 'cloth', null, pv, false); return pv; }
  const pullBail = (g, x, y, z) => { box(x - .045, x + .045, y - .004, y, z - .012, z + .012, brass, 'pull_backplate', 'metal', g, false); for (const s of [-1, 1]) cyl(x + s * .032, y - .004, z - .004, z + .004, .006, brass, 'pull_post', 'metal', g).rotation.x = R6;
    const b = add(new THREE.TorusGeometry(.032, .004, 6, 16, PI), brass, 'pull_bail', 'metal', V(x, y - .016, z + .002), g, false); b.rotation.z = PI; b.rotation.x = -.5; T('drawer_pull'); };
  const knob = (g, x, y, z, m = brass) => { const k = lathe([[0, 0], [.01, 0], [.008, .012], [.017, .02], [.016, .028], [0, .03]], m, 'door_knob', 'metal', [x, y, z], g, 14); k.rotation.x = R6; T('door_knob'); };
  const hinge = (g, x, y, z0, z1) => { for (const z of [z0 + .05, z1 - .08]) { cyl(x, y - .006, z, z + .05, .006, brass, 'hinge_knuckle', 'metal', g); } T('hinge', 2); };
  // overlay door: slab, raised field, groove ring, knob, hinge knuckles. hingeSide -1 = left edge.
  const cabDoor = (g, x0, x1, z0, z1, yf, hingeSide = -1, o = {}) => { const sm = o.slab || DOOR, fm = o.field || DOOR_F; rbox(x0, x1, yf - .02, yf, z0, z1, .006, sm, 'cabinet_door', 'wood', g, .004);
    const m = .05; rbox(x0 + m, x1 - m, yf - .028, yf - .02, z0 + m, z1 - m, .006, fm, 'cabinet_door_field', 'wood', g, .004);
    for (const [a, b, c, d] of [[x0 + m - .008, x1 - m + .008, z0 + m - .008, z0 + m], [x0 + m - .008, x1 - m + .008, z1 - m, z1 - m + .008], [x0 + m - .008, x0 + m, z0 + m, z1 - m], [x1 - m, x1 - m + .008, z0 + m, z1 - m]]) box(a, b, yf - .022, yf - .019, c, d, GROOVE, 'door_groove', 'wood', g, false);
    if (!o.noKnob) knob(g, hingeSide < 0 ? x1 - .045 : x0 + .045, yf - .02, o.knobZ ?? (z1 - .07)); hinge(g, hingeSide < 0 ? x0 + .004 : x1 - .004, yf, z0, z1); T('cabinet_door'); };
  const drawer = (g, x0, x1, z0, z1, yf) => { rbox(x0, x1, yf - .02, yf, z0, z1, .006, DOOR, 'drawer_front', 'wood', g, .004); box(x0 + .02, x1 - .02, yf - .022, yf - .019, z0 + .018, z0 + .024, GROOVE, 'drawer_groove', 'wood', g, false); pullBail(g, (x0 + x1) / 2, yf - .02, (z0 + z1) / 2 + .004); T('drawer'); };
  // a base-cabinet run: carcass (oak), face frame, toe kick, butcher-block top; units = [{ w, kind: 'dd' (drawer + door) | 'bank' | 'pair' | 'sink' }]
  const baseRun = (x0, x1, units, o = {}) => { const g = grp(0, 0, 0, 0, 'base_cabinets', root), yb = 4.7, yf = 4.68, by1 = W - .02;
    box(x0, x1, yb, by1, .1, o.sink ? .68 : .88, OAK, 'carcass', 'wood', g); if (o.sink) for (const x of [x0, x1 - .02]) box(x, x + .02, yb, by1, .68, .88, OAK, 'carcass_side', 'wood', g); box(x0 + .03, x1 - .03, yb + .07, by1, 0, .1, mat('#2e2016'), 'toe_kick', 'wood', g); box(x0 + .03, x1 - .03, yb + .068, yb + .07, .005, .06, mat('#5a4030'), 'toe_kick_vinyl', 'plastic', g, false);
    box(x0, x1, yf, yb, .84, .88, OAK, 'face_frame_rail', 'wood', g); box(x0, x1, yf, yb, .1, .14, OAK, 'face_frame_rail', 'wood', g);
    let x = x0; for (const u of units) { const a = x, b = x + u.w; box(a, a + .035, yf, yb, .1, .88, OAK, 'face_frame_stile', 'wood', g); const ia = a + .03, ib = b - .03;
      if (u.kind === 'bank') { drawer(g, ia, ib, .72, .86, yf); drawer(g, ia, ib, .5, .7, yf); drawer(g, ia, ib, .3, .48, yf); drawer(g, ia, ib, .13, .28, yf); }
      else if (u.kind === 'pair') { box(a, b, yf, yb, .7, .73, OAK, 'face_frame_rail', 'wood', g); drawer(g, ia, ib, .74, .86, yf); const m = (ia + ib) / 2; cabDoor(g, ia, m - .004, .13, .69, yf, -1, { knobZ: .62 }); cabDoor(g, m + .004, ib, .13, .69, yf, 1, { knobZ: .62 }); }
      else if (u.kind === 'sink') { box(ia, ib, yf - .02, yf, .74, .86, DOOR, 'false_front', 'wood', g); box(ia + .03, ib - .03, yf - .022, yf - .019, .79, .81, GROOVE, 'false_front_groove', 'wood', g); const m = (ia + ib) / 2; cabDoor(g, ia, m - .004, .13, .72, yf, -1, { knobZ: .65 }); cabDoor(g, m + .004, ib, .13, .72, yf, 1, { knobZ: .65 }); }
      else { box(a, b, yf, yb, .7, .73, OAK, 'face_frame_rail', 'wood', g); drawer(g, ia, ib, .74, .86, yf); cabDoor(g, ia, ib, .13, .69, yf, u.hinge ?? -1, { knobZ: .62 }); }
      x = b; } box(x1 - .035, x1, yf, yb, .1, .88, OAK, 'face_frame_stile', 'wood', g);
    // butcher block (or a laminate top with a sink cut-out) with a front edge band
    if (!o.sink) { box(x0 - .015, x1 + .005, 4.62, W - .005, .88, TOP, BUTCHER, 'butcher_block', 'wood', g); box(x0 - .015, x1 + .005, 4.615, 4.62, .885, TOP - .003, mat('#b07a44'), 'block_edge_band', 'wood', g, false); T('butcher_block'); }
    T('base_cabinet', units.length); return g; };

  // ------------------------------------------------------------------ the counters (left run with butcher block, right run with the sink)
  baseRun(-2.5, .1, [{ w: .5, kind: 'bank' }, { w: .55 }, { w: .55, hinge: 1 }, { w: .5, kind: 'pair' }, { w: .5 }]);
  const sinkX0 = .9, sinkX1 = 1.82;
  { const g = baseRun(sinkX0, sinkX1, [{ w: .92, kind: 'sink' }], { sink: true }), sx0 = 1.08, sx1 = 1.64, sy0 = 4.76, sy1 = 5.16, LAM = mat('#e9d08c'), z0 = .88;
    // a harvest-gold laminate top around the sink opening, a chrome edge, the stainless basin (bottom, walls, rim, drain), faucet with cross handles
    box(sinkX0 - .005, sinkX1 + .005, 4.62, sy0, z0, TOP, LAM, 'laminate_top', 'stone', g); box(sinkX0 - .005, sinkX1 + .005, sy1, W - .005, z0, TOP, LAM, 'laminate_top', 'stone', g); box(sinkX0 - .005, sx0, sy0, sy1, z0, TOP, LAM, 'laminate_top', 'stone', g); box(sx1, sinkX1 + .005, sy0, sy1, z0, TOP, LAM, 'laminate_top', 'stone', g);
    box(sinkX0 - .008, sinkX1 + .008, 4.612, 4.62, z0 - .005, TOP + .003, chrome, 'counter_edge_chrome', 'metal', g); box(sinkX0 - .005, sinkX1 + .005, W - .04, W - .005, TOP, TOP + .1, LAM, 'laminate_backsplash_lip', 'stone', g);
    box(sx0, sx1, sy0, sy1, z0 - .18, z0 - .17, steel, 'sink_bottom', 'metal', g); for (const [a, b, c, d] of [[sx0, sx1, sy0, sy0 + .008], [sx0, sx1, sy1 - .008, sy1], [sx0, sx0 + .008, sy0, sy1], [sx1 - .008, sx1, sy0, sy1]]) box(a, b, c, d, z0 - .18, z0, steel, 'sink_wall', 'metal', g);
    for (const [a, b] of [[[sx0, sy0, TOP + .003], [sx1, sy0, TOP + .003]], [[sx0, sy1, TOP + .003], [sx1, sy1, TOP + .003]], [[sx0, sy0, TOP + .003], [sx0, sy1, TOP + .003]], [[sx1, sy0, TOP + .003], [sx1, sy1, TOP + .003]]]) bar(a, b, .006, chrome, 'sink_rim', 'metal', g);
    cyl((sx0 + sx1) / 2, (sy0 + sy1) / 2, z0 - .172, z0 - .165, .035, chrome, 'sink_drain', 'metal', g); cyl((sx0 + sx1) / 2, (sy0 + sy1) / 2, z0 - .168, z0 - .163, .02, black, 'drain_hole', 'metal', g);
    const fx = (sx0 + sx1) / 2, fy = 5.25; box(fx - .12, fx + .12, fy - .03, fy + .03, TOP, TOP + .02, chrome, 'faucet_deck', 'metal', g); cyl(fx, fy, TOP + .02, TOP + .12, .016, chrome, 'faucet_column', 'metal', g);
    tube([[fx, fy, TOP + .11], [fx, fy - .05, TOP + .16], [fx, fy - .14, TOP + .15], [fx, fy - .18, TOP + .1]], .011, chrome, 'faucet_spout', 'metal', g); cyl(fx, fy - .18, TOP + .085, TOP + .1, .013, chrome, 'faucet_aerator', 'metal', g);
    for (const s of [-1, 1]) { cyl(fx + s * .09, fy, TOP + .02, TOP + .06, .012, chrome, 'faucet_valve', 'metal', g); bar([fx + s * .09 - .03, fy, TOP + .065], [fx + s * .09 + .03, fy, TOP + .065], .007, chrome, 'faucet_handle', 'metal', g); bar([fx + s * .09, fy - .03, TOP + .065], [fx + s * .09, fy + .03, TOP + .065], .007, chrome, 'faucet_handle', 'metal', g);
      sphere([fx + s * .09, fy, TOP + .075], .009, mat(s < 0 ? '#3a7ab8' : '#e8a040'), 'handle_cap', 'plastic', g); }
    T('sink'); T('faucet'); T('faucet_handle', 2);
    // in and around the sink: a stack of washed plates, a sponge, a dish-soap bottle, a scrub brush, a dish rack with two plates
    for (let i = 0; i < 3; i++) cyl(fx + .1, 4.96, z0 - .17 + i * .012, z0 - .16 + i * .012, .09, PORC, 'washed_plate', 'plaster', g, .1, 24); T('plate', 3);
    rbox(sinkX1 - .2, sinkX1 - .14, 4.7, 4.78, TOP, TOP + .025, .01, mat('#f0d040'), 'sponge', 'cloth', g); box(sinkX1 - .2, sinkX1 - .14, 4.7, 4.78, TOP + .025, TOP + .033, mat('#4a8a4a'), 'sponge_scrub', 'cloth', g); T('sponge');
    { const bg = grp(sinkX1 - .1, 5.22, TOP, 0, 'soap_bottle', g); lathe([[0, 0], [.03, 0], [.032, .12], [.02, .15], [.01, .17], [0, .17]], gloss('#7ac0a8', { transparent: true, opacity: .85 }), 'soap_bottle', 'plastic', [0, 0, 0], bg, 14); cyl(0, 0, .17, .19, .008, mat('#f6efd8'), 'soap_cap', 'plastic', bg); K.decal(0, -.033, .07, .045, .05, sign(['SUDS'], 96, 96, { bg: '#fbf8ef', ink: '#2f6a6a', px: 34 }), 0, 'soap_label', bg); T('soap_bottle'); }
    { const bg = grp(sinkX0 + .09, 5.2, TOP, 15, 'scrub_brush', g); rbox(-.05, .05, -.02, .02, 0, .02, .01, M.walnutL, 'brush_back', 'wood', bg); for (let i = 0; i < 10; i++) bar([-.04 + (i % 5) * .02, -.01 + Math.floor(i / 5) * .02, 0], [-.04 + (i % 5) * .02, -.01 + Math.floor(i / 5) * .02, -.01], .004, mat('#e8d8b0'), 'bristle', 'cloth', bg); bg.position.copy(V(sinkX0 + .09, 5.2, TOP + .012)); T('scrub_brush'); } }

  // ------------------------------------------------------------------ the 1970 range (harvest gold) at the roast
  const sx = KITCHEN.stoveX, sy = KITCHEN.stoveY;
  { const g = grp(sx, sy, 0, 0, 'range_1970', root), hw = .38, y0 = -.32, y1 = .32;
    rbox(-hw, hw, y0, y1, .06, .34, .015, GOLD, 'range_body', 'metal', g, .01); rbox(-hw, hw, y0, y1, .6, .9, .015, GOLD, 'range_body', 'metal', g, .01); for (const s of [-1, 1]) box(s * (hw - .03), s * hw, y0 + .01, y1 - .01, .33, .61, GOLD, 'range_side', 'metal', g); box(-hw + .03, hw - .03, y1 - .03, y1 - .005, .33, .61, GOLD, 'range_back', 'metal', g); box(-hw + .03, hw - .03, y0 + .005, y1 - .03, .585, .6, mat('#2a2224'), 'oven_ceiling', 'metal', g); for (const s of [-1, 1]) bar([s * (hw - .002), y0 - .002, .07], [s * (hw - .002), y0 - .002, .9], .006, chrome, 'range_side_trim', 'metal', g);
    for (const s of [-1, 1]) for (const t of [-1, 1]) { cyl(s * (hw - .05), t * .25, 0, .045, .018, black, 'leveling_foot', 'metal', g); cyl(s * (hw - .05), t * .25, .045, .06, .024, chrome, 'foot_nut', 'metal', g, .024, 6); }
    box(-hw + .02, hw - .02, y0 + .02, y1 - .02, .02, .06, mat('#2a2622'), 'range_kick', 'metal', g);
    // warming drawer
    rbox(-hw + .03, hw - .03, y0 - .015, y0, .08, .2, .006, GOLD_D, 'warming_drawer', 'metal', g, .004); bar([-.12, y0 - .03, .155], [.12, y0 - .03, .155], .008, chrome, 'drawer_handle', 'metal', g); for (const s of [-1, 1]) bar([s * .12, y0 - .03, .155], [s * .12, y0 - .012, .155], .005, chrome, 'handle_post', 'metal', g);
    // the oven door: frame around a real window (dark glass in front of a lit oven: a rack and a lattice pie inside), chrome handle, tea towel
    const dz0 = .23, dz1 = .68, wz0 = .36, wz1 = .58, wx = .22;
    box(-hw + .03, hw - .03, y0 - .03, y0, dz0, wz0, GOLD, 'oven_door', 'metal', g); box(-hw + .03, hw - .03, y0 - .03, y0, wz1, dz1, GOLD, 'oven_door', 'metal', g); box(-hw + .03, -wx, y0 - .03, y0, wz0, wz1, GOLD, 'oven_door', 'metal', g); box(wx, hw - .03, y0 - .03, y0, wz0, wz1, GOLD, 'oven_door', 'metal', g);
    for (const [a, b, c, d] of [[-wx - .015, wx + .015, wz0 - .015, wz0], [-wx - .015, wx + .015, wz1, wz1 + .015], [-wx - .015, -wx, wz0, wz1], [wx, wx + .015, wz0, wz1]]) box(a, b, y0 - .034, y0 - .028, c, d, chrome, 'window_trim', 'metal', g);
    add(new THREE.PlaneGeometry(2 * wx, wz1 - wz0), new THREE.MeshPhysicalMaterial({ color: '#30241c', roughness: .08, transparent: true, opacity: .45, depthWrite: false }), 'oven_glass', 'glass', V(0, y0 - .02, (wz0 + wz1) / 2), g, false);
    box(-wx, wx, y0 + .02, y1 - .05, wz0 - .02, wz0, mat('#3a3030'), 'oven_floor', 'metal', g); box(-wx, wx, y1 - .06, y1 - .05, wz0, wz1, basic('#ffb860', { toneMapped: false }), 'oven_back_glow', 'lamp', g, false);
    for (let i = 0; i < 7; i++) bar([-wx + .02 + i * .07, y0 + .03, .44], [-wx + .02 + i * .07, y1 - .08, .44], .003, chrome, 'oven_rack', 'metal', g); bar([-wx, y0 + .03, .44], [wx, y0 + .03, .44], .004, chrome, 'oven_rack', 'metal', g);
    { const pie = grp(0, .02, .444, 0, 'pie_in_oven', g); lathe([[0, 0], [.09, 0], [.11, .03], [.115, .035], [0, .03]], mat('#e8b860'), 'pie_crust', 'plaster', [0, 0, 0], pie, 20); for (let k = -2; k <= 2; k++) { bar([k * .035, -.09, .035], [k * .035, .09, .035], .007, mat('#f0c878'), 'pie_lattice', 'plaster', pie); bar([-.09, k * .035, .037], [.09, k * .035, .037], .007, mat('#f0c878'), 'pie_lattice', 'plaster', pie); } T('pie'); }
    K.point([O + sx, sy, .5], '#ffb060', .6, 1.2, false, 'oven_light');
    bar([-.26, y0 - .065, dz1 - .03], [.26, y0 - .065, dz1 - .03], .012, chrome, 'oven_handle', 'metal', g); for (const s of [-1, 1]) bar([s * .24, y0 - .065, dz1 - .03], [s * .24, y0 - .03, dz1 - .03], .008, chrome, 'oven_handle_post', 'metal', g);
    { const tw = cnv(128, 256, (c, w, h) => { c.fillStyle = '#fbf3e0'; c.fillRect(0, 0, w, h); c.fillStyle = '#8a9a44'; c.fillRect(0, 30, w, 14); c.fillRect(0, h - 44, w, 14); c.fillStyle = '#d4662a'; c.fillRect(0, 50, w, 6); c.fillRect(0, h - 56, w, 6); c.strokeStyle = 'rgba(120,90,50,.25)'; for (let y = 0; y < h; y += 3) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } }, false);
      const towel = drape(.2, .34, 3, .012, toonD('#ffffff', tw), 'tea_towel', g); towel.position.copy(V(-.12, y0 - .078, dz1 - .2)); const fold = drape(.2, .07, 3, .01, toonD('#ffffff', tw), 'tea_towel_fold', g); fold.position.copy(V(-.12, y0 - .052, dz1 - .04)); fold.rotation.x = -.35; T('tea_towel'); }
    // brand plate (invented) and the control strip: five knobs with skirts and dial marks
    rbox(-hw + .03, hw - .03, y0 - .012, y0, .71, .87, .006, mat('#2c2a2e'), 'control_panel', 'metal', g, .004); box(-hw + .03, hw - .03, y0 - .014, y0 - .012, .865, .87, chrome, 'panel_trim', 'metal', g, false);
    for (let i = 0; i < 5; i++) { const kx = -.28 + i * .14; const sk = lathe([[0, 0], [.03, 0], [.03, .006], [0, .006]], chrome, 'knob_skirt', 'metal', [kx, y0 - .012, .79], g, 20); sk.rotation.x = R6; const kb = lathe([[0, 0], [.022, 0], [.02, .02], [.016, .028], [0, .03]], mat('#f0e6cc'), 'range_knob', 'plastic', [kx, y0 - .018, .79], g, 16); kb.rotation.x = R6;
      box(kx - .002, kx + .002, y0 - .05, y0 - .046, .8, .812, mat('#3a2a20'), 'knob_pointer', 'plastic', g, false); } T('range_knob', 5);
    decal(-.02, y0 - .015, .738, .2, .04, sign(['TASTY-MATIC'], 256, 52, { bg: '#2c2a2e', ink: '#e0c080', px: 34 }), 0, 'range_nameplate', g);
    // cooktop: black enamel with a chrome frame, four drip bowls, burner caps, cast grates (bars and fingers); grate tops at .978 (the roast pan sits on them)
    rbox(-hw, hw, y0, y1 - .06, .9, .93, .008, gloss('#1e1c20', { roughness: .2 }), 'cooktop', 'metal', g, .005); for (const [a, b] of [[[-hw, y0, .93], [hw, y0, .93]], [[-hw, y0, .93], [-hw, y1 - .06, .93]], [[hw, y0, .93], [hw, y1 - .06, .93]]]) bar(a, b, .006, chrome, 'cooktop_trim', 'metal', g);
    for (const [bx, by] of [[-.18, -.14], [.18, -.14], [-.18, .12], [.18, .12]]) { lathe([[0, 0], [.03, 0], [.11, .012], [.115, .016]], chrome, 'drip_bowl', 'metal', [bx, by, .93], g, 24); cyl(bx, by, .93, .95, .045, mat('#3a3436'), 'burner_head', 'metal', g, .05, 18); cyl(bx, by, .95, .956, .038, black, 'burner_cap', 'metal', g, .03, 18);
      for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; bar([bx + Math.cos(a) * .03, by + Math.sin(a) * .03, .972], [bx + Math.cos(a) * .12, by + Math.sin(a) * .12, .972], .006, mat('#26242a'), 'grate_finger', 'metal', g); }
      add(new THREE.TorusGeometry(.12, .006, 5, 24), mat('#26242a'), 'grate_ring', 'metal', V(bx, by, .972), g).rotation.x = R6; T('burner'); T('grate'); }
    { const kg = grp(.18, .12, .978, -30, 'kettle', g), KC = gloss('#d4662a'); lathe([[0, 0], [.09, 0], [.1, .03], [.095, .11], [.06, .15], [.03, .16], [0, .16]], KC, 'kettle_body', 'metal', [0, 0, 0], kg, 24); sphere([0, 0, .17], .018, black, 'kettle_knob', 'plastic', kg);
      tube([[.08, 0, .06], [.13, 0, .1], [.16, 0, .15]], .012, KC, 'kettle_spout', 'metal', kg, 8); tube([[-.06, 0, .13], [-.03, 0, .24], [.04, 0, .24], [.06, 0, .14]], .008, black, 'kettle_handle', 'plastic', kg, 6); T('kettle'); }
    { const sg = grp(-.18, .12, .978, 20, 'saucepan', g); lathe([[0, 0], [.085, 0], [.088, .1], [.092, .104], [.086, .104], [0, .004]], chrome, 'saucepan_body', 'metal', [0, 0, 0], sg, 24); lathe([[0, 0], [.094, 0], [.08, .02], [.02, .03], [0, .03]], chrome, 'saucepan_lid', 'metal', [0, 0, .104], sg, 24); sphere([0, 0, .14], .016, black, 'lid_knob', 'plastic', sg);
      bar([-.09, 0, .085], [-.25, 0, .1], .01, black, 'saucepan_handle', 'plastic', sg); T('saucepan'); }
    // backguard with a chrome cap, an analog timer clock, a lit indicator and the oven-temperature card
    rbox(-hw, hw, y1 - .06, y1, .93, 1.2, .008, GOLD, 'backguard', 'metal', g, .005); bar([-hw, y1 - .03, 1.2], [hw, y1 - .03, 1.2], .015, chrome, 'backguard_cap', 'metal', g);
    rbox(-.24, .24, y1 - .062, y1 - .058, .97, 1.16, .01, mat('#2c2a2e'), 'backguard_panel', 'metal', g, .002);
    const tclk = cnv(256, 256, (c, w, h) => { c.fillStyle = '#f6efd8'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.fillStyle = '#2a1a1f'; c.font = 'bold 26px "DejaVu Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const a = i / 12 * 6.283 - 1.571; c.fillText(String(i), 128 + Math.cos(a) * 96, 128 + Math.sin(a) * 96); }
      c.lineCap = 'round'; c.lineWidth = 8; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + 40, 128 - 30); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 - 10, 128 - 78); c.stroke(); c.fillStyle = '#d4662a'; c.font = 'bold 18px "DejaVu Sans"'; c.fillText('MINUTE MINDER', 128, 175); }, false);
    { const cr = cyl(0, y1 - .066, 1.065, 1.072, .07, chrome, 'timer_bezel', 'metal', g, .07, 28); cr.rotation.x = R6; cr.position.copy(V(0, y1 - .066, 1.065)); decal(0, y1 - .072, 1.065, .12, .12, tclk, 0, 'timer_dial', g); }
    for (const s of [-1, 1]) { const tk = lathe([[0, 0], [.016, 0], [.014, .016], [0, .018]], chrome, 'timer_knob', 'metal', [s * .17, y1 - .062, 1.065], g, 14); tk.rotation.x = R6; }
    sphere([.12, y1 - .062, 1.13], .008, basic('#ffb040', { toneMapped: false }), 'oven_on_light', 'lamp', g); decal(-.17, y1 - .063, 1.12, .07, .025, sign(['OVEN'], 96, 34, { bg: '#2c2a2e', ink: '#e0c080', px: 22 }), 0, 'oven_label', g);
    T('range'); T('oven_door'); T('timer_clock'); }

  // ------------------------------------------------------------------ the range hood (harvest gold canopy, chrome lip, lamp, filter, duct)
  { const g = grp(sx, W, 0, 0, 'range_hood', root), z0 = 1.66, z1 = 1.92, d = .5;
    const can = add(new THREE.CylinderGeometry(.33 * Math.SQRT2, .41 * Math.SQRT2, z1 - z0, 4, 1).rotateY(PI / 4), GOLD, 'hood_canopy', 'metal', V(0, -d / 2 - .02, (z0 + z1) / 2), g); can.scale.set(1, 1, d / .82);
    box(-.41, .41, -d - .03, -.02, z0 - .03, z0, gloss('#c8922c'), 'hood_skirt', 'metal', g); bar([-.41, -d - .032, z0 - .015], [.41, -d - .032, z0 - .015], .008, chrome, 'hood_lip', 'metal', g);
    box(-.3, .3, -d + .02, -.04, z0 - .033, z0 - .03, mat('#8a8a86'), 'hood_filter', 'metal', g, false); for (let i = 0; i < 12; i++) box(-.28 + i * .05, -.27 + i * .05, -d + .03, -.05, z0 - .036, z0 - .033, mat('#5a5a58'), 'filter_slot', 'metal', g, false);
    box(.12, .26, -.2, -.1, z0 - .036, z0 - .033, basic('#fff4d8', { toneMapped: false }), 'hood_lamp_lens', 'lamp', g, false); K.point([O + sx, W - .3, z0 - .1], '#fff0d0', .5, 1.4, false, 'hood_light');
    box(-.2, .2, -.25, -.02, z1, 2.45, GOLD, 'hood_duct', 'metal', g); for (const z of [1.97, 2.17, 2.37]) for (const x of [-.17, -.06, .06, .17]) { const rv = sphere([x, -.255, z], .006, chrome, 'duct_rivet', 'metal', g, [1, .5, 1], 6); } T('duct_rivet', 12); box(-.14, .14, -.256, -.252, 2.05, 2.13, mat('#7a5a20'), 'duct_vent', 'metal', g, false); for (let i = 0; i < 5; i++) box(-.13, .13, -.262, -.256, 2.058 + i * .015, 2.066 + i * .015, chrome, 'duct_louvre', 'metal', g, false); T('duct_louvre', 5); for (const z of [2.0, 2.2, 2.4]) box(-.205, .205, -.255, -.02, z, z + .012, GOLD_D, 'duct_seam', 'metal', g, false);
    for (let i = 0; i < 2; i++) { const sw = lathe([[0, 0], [.012, 0], [.01, .02], [0, .022]], chrome, 'hood_switch', 'metal', [-.3 + i * .06, -d - .03, z0 - .015], g, 10); sw.rotation.x = R6; }
    // S hooks on the lip with a ladle, a slotted spoon and an oven mitt
    { const items = [['ladle', -.36], ['slotted_spoon', -.26], ['oven_mitt', .32]]; for (const [k, x] of items) { add(new THREE.TorusGeometry(.012, .003, 4, 10, PI * 1.5), steel, 's_hook', 'metal', V(x, -d - .04, z0 - .04), g);
        if (k === 'oven_mitt') { const mg = grp(x, -d - .05, z0 - .07, 0, 'oven_mitt', g); rbox(-.05, .05, -.015, .015, -.24, -.02, .03, mat('#8a9a44'), 'mitt_body', 'cloth', mg, .01); sphere([-.065, 0, -.12], .028, mat('#8a9a44'), 'mitt_thumb', 'cloth', mg, [1, .5, 1.8]); box(-.05, .05, -.017, .017, -.25, -.22, mat('#f6efd8'), 'mitt_cuff', 'cloth', mg); add(new THREE.TorusGeometry(.012, .003, 4, 10), mat('#f6efd8'), 'mitt_loop', 'cloth', V(0, 0, -.015), mg); }
        else { bar([x, -d - .04, z0 - .055], [x, -d - .04, z0 - .3], .005, chrome, k + '_handle', 'metal', g); if (k === 'ladle') sphere([x, -d - .05, z0 - .32], .035, chrome, 'ladle_bowl', 'metal', g, [1, .7, .6]); else { const sp = sphere([x, -d - .045, z0 - .33], .03, chrome, 'spoon_bowl', 'metal', g, [.9, .3, 1.4]); for (let q = 0; q < 3; q++) box(x - .004, x + .004, -d - .057, -d - .055, z0 - .35 + q * .018, z0 - .342 + q * .018, black, 'spoon_slot', 'metal', g, false); } }
        T(k); } T('s_hook', 3); }
    T('range_hood'); }

  // ------------------------------------------------------------------ the upper glass cabinet with dishes (x -1.0..0.05)
  { const x0 = -1.0, x1 = .05, z0 = 1.62, z1 = 2.39, yb = W - .005, yf = W - .32, g = grp(0, 0, 0, 0, 'upper_cabinet', root);
    box(x0, x1, yf + .02, yb, z0, z0 + .02, OAK, 'cab_bottom', 'wood', g); box(x0, x1, yf + .02, yb, z1 - .02, z1, OAK, 'cab_top', 'wood', g); for (const x of [x0, x1 - .02]) box(x, x + .02, yf + .02, yb, z0, z1, OAK, 'cab_side', 'wood', g);
    box(x0 + .02, x1 - .02, yb - .01, yb, z0 + .02, z1 - .02, mat('#f4d8c8'), 'cab_back', 'wood', g); for (const z of [1.88, 2.14]) { box(x0 + .02, x1 - .02, yf + .04, yb - .01, z - .012, z, OAK, 'cab_shelf', 'wood', g); bar([x0 + .02, yb - .07, z + .05], [x1 - .02, yb - .07, z + .05], .004, brass, 'plate_rail', 'metal', g); }
    box(x0 - .02, x1 + .02, yf - .02, yb, z1, z1 + .03, WAL, 'cab_crown', 'wood', g); box(x0 - .035, x1 + .035, yf - .035, yb, z1 + .03, z1 + .055, OAK, 'cab_crown_cap', 'wood', g); box(x0, x1, yf - .02, yf + .02, z0 - .03, z0, WAL, 'cab_light_rail', 'wood', g);
    // dishes: plates on the rails, cups, stacked bowls, glasses, a gravy boat
    for (let sh = 0; sh < 3; sh++) { const zs = [z0 + .02, 1.88, 2.14][sh];
      if (sh !== 1) for (let i = 0; i < 6; i++) { const p = lathe([[0, 0], [.06, 0], [.09, .01], [.095, .014]], mat(i % 2 ? '#f7f1e2' : '#cfe0c8'), 'plate', 'plaster', [x0 + .1 + i * .16, yb - .05, zs + .1], g, 24); p.rotation.x = R6 + .25; T('plate'); }
      else for (let i = 0; i < 5; i++) { const cx = x0 + .1 + i * .2; if (i % 2) { for (let k = 0; k < 3; k++) lathe([[0, 0], [.03, 0], [.07, .04], [.072, .045]], mat(['#d4662a', '#e0a830', '#8a9a44'][k]), 'bowl', 'plaster', [cx, yb - .14, zs + k * .022], g, 18); T('bowl', 3); }
        else { lathe([[0, 0], [.022, 0], [.035, .07], [.034, .072], [0, .01]], glassM, 'drinking_glass', 'glass', [cx - .04, yb - .12, zs], g, 14); lathe([[0, 0], [.022, 0], [.035, .07], [.034, .072], [0, .01]], glassM, 'drinking_glass', 'glass', [cx + .04, yb - .16, zs], g, 14); T('drinking_glass', 2);
          const cup = lathe([[0, 0], [.025, 0], [.036, .05], [.034, .052], [0, .008]], mat('#f7f1e2'), 'tea_cup', 'plaster', [cx, yb - .23, zs], g, 16); T('tea_cup'); } } }
    // two glazed doors: stiles, rails, a glass pane with a muntin cross, a knob, hinge knuckles
    const dw = (x1 - x0) / 2; for (let k = 0; k < 2; k++) { const a = x0 + k * dw + .005, b = a + dw - .01, yd = yf; const hs = k ? 1 : -1;
      box(a, a + .055, yd - .022, yd, z0, z1, AVO, 'glass_door_stile', 'wood', g); box(b - .055, b, yd - .022, yd, z0, z1, AVO, 'glass_door_stile', 'wood', g); box(a, b, yd - .022, yd, z0, z0 + .07, AVO, 'glass_door_rail', 'wood', g); box(a, b, yd - .022, yd, z1 - .06, z1, AVO, 'glass_door_rail', 'wood', g);
      box((a + b) / 2 - .008, (a + b) / 2 + .008, yd - .018, yd - .004, z0 + .07, z1 - .06, AVO, 'glass_door_muntin', 'wood', g); box(a + .055, b - .055, yd - .018, yd - .004, (z0 + z1) / 2 - .008, (z0 + z1) / 2 + .008, AVO, 'glass_door_muntin', 'wood', g);
      add(new THREE.PlaneGeometry(b - a - .11, z1 - z0 - .13), new THREE.MeshPhysicalMaterial({ color: '#eef6ff', roughness: .05, transparent: true, opacity: .14, depthWrite: false }), 'door_glass', 'glass', V((a + b) / 2, yd - .011, z0 + .07 + (z1 - z0 - .13) / 2), g, false);
      knob(g, hs < 0 ? b - .03 : a + .03, yd - .022, z0 + .1); hinge(g, hs < 0 ? a + .004 : b - .004, yd, z0, z1); T('glass_cabinet_door'); }
    T('upper_cabinet'); }

  // ------------------------------------------------------------------ the pegboard (x -2.48..-2.1) with every tool's marker outline
  { const g = grp(-2.29, W - .004, 1.0, 0, 'pegboard', root), w = .33, h = 1.38, peg = cnv(256, 512, (c, cw, ch) => { c.fillStyle = '#9a7a52'; c.fillRect(0, 0, cw, ch); for (let k = 0; k < 200; k++) { c.fillStyle = 'rgba(60,40,20,.08)'; c.fillRect(rr(0, cw), rr(0, ch), rr(2, 20), 1); } c.fillStyle = '#2a1e14'; for (let y = 9; y < ch; y += 18) for (let x = 9; x < cw; x += 18) { c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); } });
    box(-w / 2 - .03, w / 2 + .03, -.02, 0, -.03, h + .03, WAL, 'pegboard_frame', 'wood', g); add(new THREE.PlaneGeometry(w, h), K.toon('#ffffff', { map: peg }), 'pegboard_panel', 'wood', V(0, -.021, h / 2), g, false);
    const outline = (x, z, ww, hh, kind) => decal(x, -.023, z, ww, hh, cnv(128, 256, (c, cw, ch) => { c.strokeStyle = '#1a1010'; c.lineWidth = 5; c.beginPath(); if (kind === 'round') { c.arc(64, 70, 56, 0, 7); c.moveTo(64, 126); c.lineTo(64, 250); } else if (kind === 'whisk') { c.ellipse(64, 80, 34, 70, 0, 0, 7); c.moveTo(64, 150); c.lineTo(64, 250); } else { c.rect(34, 8, 60, 100); c.moveTo(64, 108); c.lineTo(64, 250); } c.stroke(); }, false), 0, 'tool_outline', g);
    const hook = (x, z) => { bar([x, -.022, z], [x, -.06, z + .015], .0035, steel, 'peg_hook', 'metal', g); T('peg_hook'); };
    // skillet (cast iron), saucepan (copper), whisk, spatula, sieve
    outline(-.06, 1.06, .26, .5, 'round'); hook(-.06, 1.3); { const sk = lathe([[0, 0], [.1, 0], [.115, .035], [.11, .036], [0, .006]], gloss('#2a2624', { roughness: .5 }), 'skillet', 'metal', [-.06, -.03, 1.12], g, 24); sk.rotation.x = R6; bar([-.06, -.04, 1.22], [-.06, -.04, 1.33], .012, gloss('#2a2624', { roughness: .5 }), 'skillet_handle', 'metal', g); T('skillet'); }
    outline(.1, .72, .2, .44, 'round'); hook(.1, .93); { const sp = lathe([[0, 0], [.075, 0], [.078, .09], [.083, .095], [0, .006]], K.MET('bronze', { color: '#d08048', seed: 21, toon: '#c87840' }), 'copper_saucepan', 'metal', [.1, -.03, .78], g, 22); sp.rotation.x = R6; bar([.1, -.04, .86], [.1, -.04, .96], .009, brass, 'saucepan_handle', 'metal', g); T('saucepan'); }
    outline(-.1, .55, .12, .4, 'whisk'); hook(-.1, .74); { const wg = grp(-.1, -.035, .45, 0, 'whisk', g); cyl(0, 0, .17, .29, .009, M.walnutL, 'whisk_handle', 'wood', wg); for (let k = 0; k < 6; k++) { const a = k / 6 * PI; tube([[0, 0, .17], [Math.cos(a) * .035, Math.sin(a) * .015, .1], [0, 0, .02], [-Math.cos(a) * .035, -Math.sin(a) * .015, .1], [0, 0, .17]], .0018, chrome, 'whisk_wire', 'metal', wg, 4); } T('whisk'); }
    outline(.11, .3, .12, .36, 'flat'); hook(.11, .46); { box(.085, .135, -.03, -.025, .16, .29, chrome, 'spatula_blade', 'metal', g); bar([.11, -.028, .29], [.11, -.028, .44], .006, black, 'spatula_handle', 'plastic', g); T('spatula'); }
    { const sv = grp(-.06, -.04, .2, 0, 'sieve', g); const b = lathe([[0, 0], [.05, .02], [.065, .05], [.066, .055]], mat('#c8ccd0', { side: THREE.DoubleSide }), 'sieve_mesh', 'metal', [0, .01, 0], sv, 18); b.rotation.x = R6; bar([0, 0, .065], [0, 0, .2], .005, chrome, 'sieve_handle', 'metal', sv); hook(-.06, .41); T('sieve'); }
    T('pegboard'); }

  // ------------------------------------------------------------------ the spice rack under the cabinet, labelled jars
  { const g = grp(-.48, W - .005, 1.06, 0, 'spice_rack', root), w = .76, names = ['SALT', 'PEPPER', 'SAGE', 'THYME', 'PAPRIKA', 'NUTMEG', 'CLOVES', 'OREGANO', 'BASIL', 'GINGER', 'CUMIN', 'ROSEMARY', 'DILL', 'MACE'], fill = ['#f2ede0', '#3a2a20', '#8a9a6a', '#7a8a50', '#c8502a', '#a06a3a', '#4a2a1a', '#6a7a3a', '#5a7a3a', '#d8b060', '#a8782a', '#6a8a5a', '#8aa860', '#c89a50'];
    for (let r = 0; r < 2; r++) { const z = r * .17; box(-w / 2, w / 2, -.07, 0, z, z + .015, WAL, 'rack_shelf', 'wood', g); bar([-w / 2, -.068, z + .06], [w / 2, -.068, z + .06], .004, brass, 'rack_rail', 'metal', g);
      for (let i = 0; i < 7; i++) { const n = r * 7 + i, x = -w / 2 + .055 + i * .108, jg = grp(x, -.035, z + .015, 0, 'spice_jar', g);
        lathe([[0, 0], [.024, 0], [.025, .085], [.018, .094], [0, .094]], mat('#e8f4f6', { transparent: true, opacity: .55 }), 'jar_glass', 'glass', [0, 0, 0], jg, 12); cyl(0, 0, .004, .07, .021, mat(fill[n]), 'spice', 'plaster', jg, .021, 12); cyl(0, 0, .092, .112, .019, mat(['#d4662a', '#8a9a44', '#e0a830'][n % 3]), 'jar_lid', 'plastic', jg, .019, 12);
        decal(0, -.0265, .045, .04, .028, sign([names[n]], 128, 90, { bg: '#fbf6e6', ink: '#3a2414', px: names[n].length > 6 ? 21 : 26, border: '#c8622a', bw: 4 }), 0, 'spice_label', jg); } }
    for (const s of [-1, 1]) box(s * w / 2 - .01, s * w / 2 + .01, -.07, 0, 0, .3, WAL, 'rack_side', 'wood', g); T('spice_rack'); T('spice_jar', 14); T('spice_label', 14); }

  // ------------------------------------------------------------------ over the sink: knife strip, the clock, a shelf of cookbooks and jars
  { const g = grp(0, W - .004, 0, 0, 'sink_wall', root);
    box(.97, 1.27, -.025, 0, 1.26, 1.3, WAL, 'knife_strip', 'wood', g); for (let i = 0; i < 5; i++) { const x = 1.0 + i * .06, L = [.16, .12, .17, .09, .14][i]; box(x - .012, x + .012, -.03, -.026, 1.23, 1.295, black, 'knife_handle', 'plastic', g); for (const z of [1.25, 1.275]) cyl(x, -.031, z, z + .004, .003, brass, 'rivet', 'metal', g).rotation.x = R6;
      const bl = new THREE.Shape(); bl.moveTo(-.012, 0); bl.lineTo(.012, 0); bl.lineTo(.008, -L); bl.lineTo(-.012, -L * .85); bl.closePath(); add(new THREE.ShapeGeometry(bl), K.toon('#dfe6ea', { side: THREE.DoubleSide }), 'knife_blade', 'metal', V(x, -.028, 1.23), g, false); } T('knife', 5); T('knife_strip');
    F.clock(O + 1.42, W - .004, 1.6, 0, .13, null, { style: 'brass', maker: 'TASTY TIME' }); T('wall_clock');
    box(.95, 1.8, -.24, 0, 1.86, 1.885, WAL, 'shelf_board', 'wood', g); for (const x of [1.05, 1.7]) { box(x - .01, x + .01, -.2, 0, 1.76, 1.86, brass, 'shelf_bracket', 'metal', g); bar([x, -.18, 1.86], [x, -.005, 1.77], .006, brass, 'bracket_brace', 'metal', g); }
    const books = [['JOY OF ROASTS', '#d4662a'], ['FRENCH COOKING', '#2f6a6a'], ['GRAVY', '#e0a830'], ['SOUPS', '#8a9a44'], ['BAKING', '#6a3a2a'], ['PIES', '#e9788e']]; let bx = 1.0;
    for (const [t, c] of books) { const bw = rr(.035, .055), bh = rr(.2, .25); box(bx, bx + bw, -.2, -.04, 1.885, 1.885 + bh, mat(c), 'cookbook', 'plaster', g); decal(bx + bw / 2, -.202, 1.885 + bh / 2, bh * .85, bw * .7, sign([t], 256, 48, { bg: c, ink: '#fbf6e6', px: 30 }), 0, 'cookbook_spine', g).rotation.z = R6; bx += bw + .004; T('cookbook'); }
    { const jg = grp(1.52, -.12, 1.885, 0, 'cookie_jar', g); lathe([[0, 0], [.07, 0], [.085, .08], [.075, .15], [.05, .16], [0, .16]], mat('#f6efd8'), 'jar_body', 'plaster', [0, 0, 0], jg, 20); lathe([[0, 0], [.05, 0], [.045, .02], [.015, .03], [.02, .05], [0, .055]], mat('#d4662a'), 'jar_lid', 'plaster', [0, 0, .16], jg, 18);
      decal(0, -.085, .08, .1, .05, sign(['COOKIES'], 160, 70, { bg: '#f6efd8', ink: '#d4662a', px: 34 }), 0, 'jar_label', jg); T('cookie_jar'); }
    { const tg = grp(1.7, -.12, 1.885, 30, 'teapot', g); sphere([0, 0, .07], .07, mat('#8a9a44'), 'teapot_body', 'plaster', tg, [1, 1, .85]); bar([.06, 0, .06], [.12, 0, .12], .012, mat('#8a9a44'), 'teapot_spout', 'plaster', tg, .007); add(new THREE.TorusGeometry(.04, .009, 6, 12, PI * 1.3), mat('#8a9a44'), 'teapot_handle', 'plaster', V(-.07, 0, .08), tg).rotation.z = PI * .35; sphere([0, 0, .135], .015, mat('#e0a830'), 'teapot_finial', 'plaster', tg); T('teapot'); } }

  // ------------------------------------------------------------------ the avocado fridge (x 1.86..2.58), only its left edge reads in the wides
  { const g = grp(2.18, 5.03, 0, 0, 'fridge_1970', root), hw = .33;
    rbox(-hw, hw, -.33, .33, .08, 1.72, .05, AVO, 'fridge_cabinet', 'metal', g, .03); rbox(-hw + .005, hw - .005, -.345, -.33, .1, 1.15, .02, AVO, 'fridge_door', 'metal', g, .01); rbox(-hw + .005, hw - .005, -.345, -.33, 1.17, 1.7, .02, AVO, 'freezer_door', 'metal', g, .01);
    for (const [z0, z1] of [[.55, 1.05], [1.22, 1.5]]) { bar([-hw + .05, -.37, z0], [-hw + .05, -.37, z1], .012, chrome, 'fridge_handle', 'metal', g); for (const z of [z0, z1]) bar([-hw + .05, -.37, z], [-hw + .05, -.345, z], .008, chrome, 'handle_post', 'metal', g); }
    box(-hw + .02, hw - .02, -.335, -.32, .01, .08, mat('#2a2826'), 'kick_grille', 'metal', g); for (let i = 0; i < 10; i++) box(-hw + .05 + i * .065, -hw + .08 + i * .065, -.338, -.335, .025, .065, mat('#4a4844'), 'grille_slot', 'metal', g, false);
    for (const z of [1.15, 1.7]) cyl(hw - .03, -.345, z - .02, z + .01, .01, chrome, 'hinge_cap', 'metal', g);
    for (const [x, z, c] of [[.1, 1.4, '#d4662a'], [-.15, 1.0, '#e0a830'], [.2, .9, '#e9788e'], [-.05, .75, '#7a9a3a']]) { sphere([x, -.352, z], .022, mat(c), 'fridge_magnet', 'plastic', g, [1, .4, 1]); T('fridge_magnet'); }
    decal(-.12, -.352, .95, .14, .18, sign(['ROAST', '350°', '2 HRS'], 140, 180, { bg: '#fbf6e6', ink: '#2a1a1f', px: 34, hand: true }), 5, 'fridge_note', g); decal(.12, -.352, .8, .15, .12, D.paint(77, ['#fbf8ef', '#e0a830', '#2f8f95', '#d4662a']), -4, 'kid_drawing', g); T('fridge_note', 2);
    { const bk = grp(0, 0, 1.72, 0, 'bread_basket', g); lathe([[0, 0], [.14, 0], [.17, .08], [0, .08]], mat('#b8935e'), 'basket', 'wood', [0, 0, 0], bk, 18); for (let i = 0; i < 3; i++) sphere([-.06 + i * .06, 0, .09], .045, mat('#d8a060'), 'bread_roll', 'plaster', bk, [1.3, .9, .7]); T('bread_basket'); T('bread_roll', 3); }
    T('fridge'); }

  // ------------------------------------------------------------------ the left side flat (inside face at x -2.52, facing +x): wall phone, calendar, sampler
  { const g = grp(-2.52, 0, 0, 90, 'left_flat_dressing', root);   // yaw 90: local -Y = +x; local +x runs toward plan +y, so local x = plan y
    { const pg = grp(4.5, 0, 1.45, 0, 'wall_phone', g), PH = gloss('#d4662a'); rbox(-.08, .08, -.07, 0, -.11, .11, .03, PH, 'phone_base', 'plastic', pg, .015);
      const dial = lathe([[0, 0], [.05, 0], [.05, .008], [0, .008]], mat('#f6efd8'), 'phone_dial', 'plastic', [0, -.07, .02], pg, 24); dial.rotation.x = R6; for (let i = 0; i < 10; i++) { const a = i / 10 * 5.2 + .6; const h = cyl(0, 0, 0, .006, .008, black, 'dial_hole', 'plastic', pg, .008, 8); h.rotation.x = R6; h.position.copy(V(Math.cos(a) * .036, -.079, .02 + Math.sin(a) * .036)); }
      const hs = grp(0, -.09, .02, 0, 'handset', pg); rbox(-.022, .022, -.025, .0, -.12, .12, .02, PH, 'handset_grip', 'plastic', hs, .01); for (const z of [-.12, .12]) sphere([0, -.025, z], .035, PH, 'handset_cup', 'plastic', hs, [1, .8, .7]);
      const cord = []; for (let k = 0; k <= 60; k++) { const u = k / 60, a = u * 26 * PI; cord.push([.03 + Math.cos(a) * .012, -.06 + Math.sin(a) * .012, -.14 - u * .55 + Math.sin(u * PI) * -.08]); } tube(cord, .0035, PH, 'coiled_cord', 'plastic', pg, 4); T('wall_phone'); T('coiled_cord'); }
    { const cg = grp(5.0, 0, 1.68, 0, 'calendar', g); bar([-.06, -.01, .21], [.06, -.01, .21], .003, brass, 'calendar_hanger', 'metal', cg); add(new THREE.PlaneGeometry(.26, .4), K.toon('#ffffff', { map: cnv(260, 400, (c, w, h) => { c.fillStyle = '#fbf6e6'; c.fillRect(0, 0, w, h); c.fillStyle = '#8a9a44'; c.fillRect(10, 10, w - 20, 170); c.fillStyle = '#e0a830'; c.beginPath(); c.arc(w / 2, 120, 50, PI, 0); c.fill(); c.fillStyle = '#d4662a'; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(w / 2, 120); c.arc(w / 2, 120, 90, PI + k * PI / 9, PI + k * PI / 9 + .1); c.fill(); }
        c.fillStyle = '#2a1a1f'; c.font = 'bold 30px "DejaVu Sans"'; c.textAlign = 'center'; c.fillText('MARCH 1970', w / 2, 215); c.font = '15px "DejaVu Sans"'; for (let d = 0; d < 31; d++) { const x = 30 + (d % 7) * 33, y = 250 + Math.floor(d / 7) * 30; c.fillText(String(d + 1), x, y); } c.strokeStyle = '#d4662a'; c.lineWidth = 3; c.beginPath(); c.arc(30 + 4 * 33, 250 + 2 * 30 - 5, 13, 0, 7); c.stroke(); c.font = 'bold 12px "DejaVu Sans"'; c.fillStyle = '#d4662a'; c.fillText('ROAST!', 30 + 4 * 33, 250 + 2 * 30 + 13); }, false) }), 'calendar_page', 'plaster', V(0, -.006, 0), cg, false);
      for (let k = 0; k < 3; k++) box(-.13, .13, -.004 + k * .001, -.003 + k * .001, -.2, -.198 + k * .002, mat('#e8e0c8'), 'calendar_pages_under', 'plaster', cg, false); T('calendar'); }
    { const sg = grp(4.0, 0, 1.75, 0, 'sampler', g); box(-.2, .2, -.025, 0, -.16, .16, M.walnutL, 'sampler_frame', 'wood', sg); decal(0, -.028, 0, .34, .26, sign(['HOME IS', 'WHERE THE', 'ROAST IS'], 256, 200, { bg: '#f6efd8', ink: '#c8622a', px: 38, border: '#8a9a44', bw: 10 }), 0, 'sampler_stitch', sg); T('sampler'); }
    { const hk = grp(4.85, 0, 1.15, 0, 'towel_ring', g); box(-.03, .03, -.015, 0, -.03, .03, brass, 'ring_plate', 'metal', hk); add(new THREE.TorusGeometry(.07, .006, 6, 24), brass, 'towel_ring', 'metal', V(0, -.03, -.06), hk); const tw = drape(.12, .28, 3, .01, mat('#8a9a44', { side: THREE.DoubleSide }), 'hand_towel', hk); tw.position.copy(V(0, -.03, -.24)); T('towel_ring'); T('hand_towel'); } }

  // ------------------------------------------------------------------ counter dressing (left run, top at TOP)
  { const g = grp(0, 0, TOP, 0, 'counter_dressing', root);
    // bread box: rounded body with a roll-top lid, chrome knob, lettering
    { const bg = grp(-2.27, 5.16, 0, 0, 'bread_box', g); rbox(-.18, .18, -.13, .13, 0, .17, .02, gloss('#e0a830'), 'breadbox_body', 'metal', bg, .015); const lid = add(new THREE.CylinderGeometry(.13, .13, .36, 24, 1, false, 0, PI), gloss('#e0a830'), 'breadbox_rolltop', 'metal', V(0, 0, .17), bg); lid.rotation.set(0, 0, R6); box(-.181, .181, -.13, .13, .165, .172, chrome, 'breadbox_trim', 'metal', bg); sphere([0, -.14, .2], .015, chrome, 'breadbox_knob', 'metal', bg); decal(0, -.135, .085, .2, .07, sign(['BREAD'], 256, 90, { bg: '#e0a830', ink: '#6b3a1a', px: 66 }), 0, 'breadbox_label', bg); T('bread_box'); }
    // canisters FLOUR / SUGAR / COFFEE / TEA: graduated, orange with cream labels, domed lids with knobs
    [['FLOUR', .21, .085], ['SUGAR', .18, .075], ['COFFEE', .15, .065], ['TEA', .12, .055]].forEach(([t, h, r], i) => { const cg = grp(-1.98 + i * .19 - (i > 1 ? .01 * i : 0), 5.2, 0, 0, 'canister', g);
      lathe([[0, 0], [r, 0], [r, h], [r - .006, h + .004], [0, h + .004]], gloss('#d4662a'), 'canister_body', 'metal', [0, 0, 0], cg, 22); lathe([[0, 0], [r + .004, 0], [r + .002, .012], [r * .6, .03], [0, .034]], gloss('#f6efd8'), 'canister_lid', 'metal', [0, 0, h], cg, 22); sphere([0, 0, h + .045], .014, gloss('#6b3a1a'), 'lid_knob', 'wood', cg);
      decal(0, -r - .003, h * .5, r * 1.35, h * .42, sign([t], 256, 120, { bg: '#fbf6e6', ink: '#6b3a1a', px: t.length > 5 ? 52 : 64, border: '#e0a830', bw: 8 }), 0, 'canister_label', cg); T('canister'); T('canister_label'); });
    // chrome toaster: rounded shell, two slots with toast up, lever, a brown knob, crumb tray, feet
    { const tg = grp(-1.2, 5.12, 0, 0, 'toaster', g); rbox(-.14, .14, -.08, .08, .012, .19, .05, chrome, 'toaster_shell', 'metal', tg, .03); for (const s of [-1, 1]) { box(s * .05 - .016, s * .05 + .016, -.06, .06, .19, .192, black, 'toaster_slot', 'metal', tg, false); box(s * .05 - .006, s * .05 + .006, -.055, .055, .14, .25, mat('#d8a460'), 'toast', 'plaster', tg); box(s * .05 - .0065, s * .05 + .0065, -.052, .052, .24, .255, mat('#a86a30'), 'toast_crust', 'plaster', tg); }
      box(-.145, -.13, -.02, .02, .07, .12, black, 'toaster_lever', 'plastic', tg); cyl(.14, 0, .07, .085, .012, mat('#6b3a1a'), 'toaster_knob', 'plastic', tg).rotation.z = R6; box(-.12, .12, -.07, .07, 0, .012, black, 'crumb_tray', 'metal', tg); T('toaster'); T('toast', 2); }
    // stand mixer: base, column, tilt head with motor vents, beater, bowl, speed dial
    { const mg = grp(-.6, 5.08, 0, -15, 'stand_mixer', g), MC = gloss('#e8c46a'); rbox(-.11, .11, -.15, .12, 0, .04, .03, MC, 'mixer_base', 'metal', mg, .015); rbox(-.05, .05, .04, .11, .04, .28, .03, MC, 'mixer_column', 'metal', mg, .02);
      const hd = rbox(-.075, .075, -.2, .12, .26, .37, .05, MC, 'mixer_head', 'metal', mg, .04); for (let i = 0; i < 5; i++) box(-.076, -.074, .02 + i * .018, .03 + i * .018, .29, .34, black, 'motor_vent', 'metal', mg, false); cyl(.076, -.02, .31, .32, .018, chrome, 'speed_dial', 'metal', mg).rotation.z = R6;
      lathe([[0, 0], [.04, 0], [.1, .08], [.105, .13], [.1, .13]], chrome, 'mixer_bowl', 'metal', [0, -.08, .04], mg, 24); cyl(0, -.08, .17, .26, .006, chrome, 'beater_shaft', 'metal', mg); for (let k = 0; k < 2; k++) tube([[0, -.08, .17], [k ? .04 : -.04, -.08, .12], [0, -.08, .09], [k ? -.04 : .04, -.08, .12], [0, -.08, .17]], .003, chrome, 'beater_wire', 'metal', mg, 4);
      cyl(0, -.08, .05, .14, .095, mat('#f6efd8'), 'batter', 'plaster', mg, .09, 20).scale.set(1, .08, 1); T('stand_mixer'); }
    // nested mixing bowls (opal glass, three colours), a wooden spoon resting in the top one
    { const bg = grp(-.3, 4.98, 0, 0, 'mixing_bowls', g); [['#8a9a44', .15, .1], ['#e0a830', .12, .08], ['#d4662a', .09, .065]].forEach(([c, r, h], i) => { lathe([[0, 0], [r * .55, 0], [r, h * .9], [r + .006, h], [r - .006, h], [r * .5, .008], [0, .008]], gloss(c, { roughness: .2 }), 'mixing_bowl', 'plaster', [0, 0, i * .03], bg, 24); T('mixing_bowl'); });
      bar([.0, -.02, .08], [.2, .08, .17], .007, M.walnutL, 'wooden_spoon', 'wood', bg); sphere([.0, -.02, .075], .025, M.walnutL, 'spoon_bowl', 'wood', bg, [1, .6, .3]); T('wooden_spoon'); }
    // the cutting board with chopped vegetables: carrot coins, celery slices, half an onion, a green pepper, mushrooms, a chef's knife
    { const cg = grp(-1.6, 4.84, 0, 8, 'cutting_board', g); rbox(-.24, .24, -.15, .15, 0, .03, .03, TM(K.TEX.wood('#c89a5c'), '#ffffff', .4), 'board', 'wood', cg, .01); add(new THREE.TorusGeometry(.015, .004, 6, 12), mat('#8a5a30'), 'board_hang_hole', 'wood', V(.2, 0, .031), cg).rotation.x = R6;
      for (let i = 0; i < 16; i++) { const p = [rr(-.2, -.06), rr(-.1, .1), .031]; const c = cyl(p[0], p[1], p[2], p[2] + .006, .014, mat(i % 3 ? '#f08a2a' : '#e87a1a'), 'carrot_coin', 'plaster', cg, .014, 10); T('carrot_coin'); }
      for (let i = 0; i < 9; i++) { const c = add(new THREE.TorusGeometry(.012, .005, 5, 10, PI), mat('#a8c860'), 'celery_slice', 'plaster', V(rr(-.04, .06), rr(-.11, -.02), .036), cg); c.rotation.x = R6; c.rotation.y = rr(0, 3); T('celery_slice'); }
      sphere([.08, .07, .031], .045, mat('#f4e8d0'), 'onion_half', 'plaster', cg, [1, 1, .55]); for (let k = 1; k < 4; k++) add(new THREE.TorusGeometry(.045 * k / 4, .0015, 4, 20), mat('#e0caa0'), 'onion_ring_line', 'plaster', V(.08, .07, .056), cg).rotation.x = R6; T('onion');
      sphere([.17, -.08, .06], .04, gloss('#4e8a2e'), 'green_pepper', 'plaster', cg, [1, 1, 1.1]); cyl(.17, -.08, .095, .11, .006, mat('#3a5a1a'), 'pepper_stem', 'plaster', cg); T('green_pepper');
      for (let i = 0; i < 3; i++) { const mx = .02 + i * .05, my = .1; sphere([mx, my, .045], .02, mat('#e8dcc8'), 'mushroom_cap', 'plaster', cg, [1, 1, .6]); cyl(mx, my, .031, .045, .008, mat('#f0e6d4'), 'mushroom_stem', 'plaster', cg); T('mushroom'); }
      box(-.06, .14, -.135, -.115, .031, .033, chrome, 'chef_knife_blade', 'metal', cg); box(-.16, -.06, -.132, -.118, .031, .048, black, 'chef_knife_handle', 'plastic', cg); for (const x of [-.14, -.1]) cyl(x, -.125, .048, .05, .004, brass, 'rivet', 'metal', cg); T('chef_knife');
      for (let i = 0; i < 5; i++) { const c = cyl(rr(-.12, .2), rr(-.2, -.17), 0, .006, .014, mat('#f08a2a'), 'carrot_coin', 'plaster', g, .014, 10); c.position.copy(V(-1.6 + rr(-.15, .15), 4.66 + rr(0, .03), .003)); T('carrot_coin'); }
      { const ca = grp(-1.18, 4.74, 0, 10, 'whole_carrots', g); for (let i = 0; i < 3; i++) { bar([-.1, -.03 + i * .03, .016], [.09, -.02 + i * .03, .014], .016, mat('#f08a2a'), 'carrot', 'plaster', ca, .004, 8); for (let k = 0; k < 4; k++) bar([-.1, -.03 + i * .03, .016], [-.17, -.04 + i * .03 + k * .01, .03], .003, mat('#5a8a2a'), 'carrot_top', 'foliage', ca); } T('carrot', 3); } }
    // utensil crock beside the range, salt and pepper, oil bottle, butter dish, rolling pin with a dusting of flour, measuring cups, recipe box
    P.utensilCrock(-.06, 5.2, 0, 9, g);
    for (const [x, c, t] of [[-.04, '#f6efd8', 'S'], [.02, '#3a2a20', 'P']]) { const sg = grp(x, 4.87, 0, 0, 'shaker', g); lathe([[0, 0], [.018, 0], [.02, .07], [.014, .085], [0, .088]], gloss('#f6f2e8'), 'shaker_body', 'plaster', [0, 0, 0], sg, 14); cyl(0, 0, .072, .09, .014, chrome, 'shaker_cap', 'metal', sg, .01, 14); cyl(0, 0, .004, .05, .016, mat(c), 'shaker_fill', 'plaster', sg, .016, 12); decal(0, -.021, .04, .02, .02, sign([t], 32, 32, { bg: '#f6f2e8', ink: '#d4662a', px: 24 }), 0, 'shaker_letter', sg); T('shaker'); }
    { const og = grp(-.22, 5.27, 0, 0, 'oil_bottle', g); lathe([[0, 0], [.03, 0], [.032, .14], [.012, .2], [.011, .24], [0, .24]], new THREE.MeshPhysicalMaterial({ color: '#d8c050', roughness: .05, transparent: true, opacity: .7 }), 'oil_bottle', 'glass', [0, 0, 0], og, 16); cyl(0, 0, .24, .26, .012, mat('#6b3a1a'), 'cork', 'wood', og); decal(0, -.033, .07, .05, .06, sign(['OIL'], 96, 110, { bg: '#fbf6e6', ink: '#6b3a1a', px: 40 }), 0, 'oil_label', og); T('oil_bottle'); }
    { const bd = grp(-.88, 4.78, 0, 10, 'butter_dish', g); rbox(-.09, .09, -.05, .05, 0, .01, .02, PORC, 'butter_plate', 'plaster', bd, .004); box(-.06, .05, -.025, .025, .01, .04, mat('#f6e08a'), 'butter', 'plaster', bd); box(.025, .05, -.025, .025, .01, .03, mat('#f0d470'), 'butter_cut', 'plaster', bd); bar([-.02, -.03, .045], [.09, -.07, .012], .004, chrome, 'butter_knife', 'metal', bd); T('butter_dish'); }
    { const rg = grp(-2.08, 4.82, 0, -12, 'rolling_pin', g); cyl(0, 0, -.11, .11, .03, M.walnutL, 'pin_body', 'wood', rg).rotation.z = R6; rg.children[rg.children.length - 1].position.copy(V(0, 0, .032)); for (const s of [-1, 1]) { const h = cyl(0, 0, 0, .07, .012, M.walnut, 'pin_handle', 'wood', rg); h.rotation.z = R6; h.position.copy(V(s * .145, 0, .032)); } T('rolling_pin');
      decal(-2.08, 4.85, .001, .4, .26, cnv(256, 160, (c, w, h) => { c.clearRect(0, 0, w, h); for (let k = 0; k < 500; k++) { c.fillStyle = `rgba(255,252,240,${rr(.2, .7)})`; const r = rr(1, 4), a = rr(0, 6.28), d = Math.sqrt(rr(0, 1)); c.beginPath(); c.arc(w / 2 + Math.cos(a) * d * w * .45, h / 2 + Math.sin(a) * d * h * .4, r, 0, 7); c.fill(); } }, false), 0, 'flour_dust', g).parent.rotation.x = -R6; T('flour_dust'); }
    { const mg = grp(-.62, 4.75, 0, 0, 'measuring_cups', g); for (let i = 0; i < 4; i++) { const r = .035 - i * .006; lathe([[0, 0], [r, 0], [r + .004, r * .9], [r + .002, r * .92], [0, .004]], chrome, 'measuring_cup', 'metal', [i * .065, 0, 0], mg, 16); bar([i * .065 + r, 0, r * .8], [i * .065 + r + .05, 0, r * .9], .005, chrome, 'cup_handle', 'metal', mg); T('measuring_cup'); } }
    { const rb = grp(-2.36, 4.86, 0, 6, 'recipe_box', g); rbox(-.07, .07, -.05, .05, 0, .08, .008, M.walnutL, 'recipe_box', 'wood', rb, .004); for (let i = 0; i < 5; i++) box(-.06, .06, -.04 + i * .018, -.038 + i * .018, .07, .11 + (i % 2) * .01, mat('#fbf6e6'), 'recipe_card', 'plaster', rb); decal(0, -.052, .04, .1, .03, sign(['RECIPES'], 160, 48, { bg: '#8a5a36', ink: '#f6efd8', px: 30 }), 0, 'box_label', rb); T('recipe_box'); T('recipe_card', 5); }
    { const cb = grp(-.9, 5.27, 0, 0, 'cookbook_stand', g); for (const s of [-1, 1]) bar([s * .1, .04, 0], [s * .1, .0, .2], .005, brass, 'stand_wire', 'metal', cb); bar([-.12, -.02, .02], [.12, -.02, .02], .005, brass, 'stand_lip', 'metal', cb);
      const pg = grp(0, .0, .02, 0, 'open_book', cb); pg.rotation.x = .3; for (const s of [-1, 1]) { const page = box(s < 0 ? -.13 : 0, s < 0 ? 0 : .13, -.012, 0, 0, .18, mat('#fbf6e6'), 'book_page', 'plaster', pg); page.rotation.y = s * .12; }
      decal(-.065, -.014, .1, .11, .16, cnv(128, 180, (c, w, h) => { c.fillStyle = '#fbf6e6'; c.fillRect(0, 0, w, h); c.fillStyle = '#6b3a1a'; c.font = 'bold 20px "DejaVu Serif"'; c.textAlign = 'center'; c.fillText('ROAST', w / 2, 30); c.fillText('CHICKEN', w / 2, 52); c.fillStyle = 'rgba(60,40,30,.6)'; for (let i = 0; i < 8; i++) c.fillRect(14, 70 + i * 12, 60 + (i * 37) % 40, 3); c.fillStyle = 'rgba(200,140,60,.25)'; c.beginPath(); c.arc(90, 140, 18, 0, 7); c.fill(); }, false), 0, 'recipe_page', pg);
      decal(.065, -.014, .1, .11, .16, cnv(128, 180, (c, w, h) => { c.fillStyle = '#fbf6e6'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8a050'; c.beginPath(); c.ellipse(64, 60, 40, 26, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(60,40,30,.6)'; for (let i = 0; i < 6; i++) c.fillRect(14, 104 + i * 12, 70 + (i * 23) % 30, 3); }, false), 0, 'recipe_page', pg); T('cookbook_stand'); T('open_cookbook'); }
    // on the right counter: a turkey baster and the eggs in a carton
    { const bs = grp(1.0, 4.74, 0, 25, 'baster', g); bar([-.1, 0, .012], [.1, 0, .012], .01, mat('#e8f0f0', { transparent: true, opacity: .6 }), 'baster_tube', 'glass', bs, .006); sphere([.13, 0, .022], .022, mat('#d4662a'), 'baster_bulb', 'plastic', bs, [1.6, 1, 1]); T('baster'); } }

  // ------------------------------------------------------------------ HERO: the roast chicken in an oval speckled roaster (at the anchor)
  const R = S.roast, roastG = grp(R[0], R[1], R[2], 0, 'roast_pan');
  { const g = roastG, speck = cnv(256, 128, (c, w, h) => { c.fillStyle = '#1f3c6a'; c.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { c.fillStyle = K.rnd() < .7 ? 'rgba(240,244,250,.85)' : 'rgba(10,20,40,.6)'; c.beginPath(); c.arc(rr(0, w), rr(0, h), rr(.6, 1.8), 0, 7); c.fill(); } });
    const panM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: speck, roughness: .25, clearcoat: 1, clearcoatRoughness: .08, side: THREE.DoubleSide });
    const pan = lathe([[0, 0], [.17, 0], [.19, .015], [.215, .075], [.23, .082], [.228, .088], [.21, .082], [.185, .02], [0, .012]], panM, 'roaster', 'metal', [0, 0, 0], g, 36); pan.scale.set(1.12, 1, .78);
    for (const s of [-1, 1]) { const hd = add(new THREE.TorusGeometry(.045, .009, 6, 14, PI), panM, 'roaster_handle', 'metal', V(s * .255, 0, .075), g); hd.rotation.set(R6, s > 0 ? -R6 : R6, 0); }
    add(new THREE.CircleGeometry(.18, 28), new THREE.MeshPhysicalMaterial({ color: '#9a5a1e', roughness: .08, clearcoat: 1 }), 'pan_juice', 'plaster', V(0, 0, .03), g, false).rotation.x = -R6; g.children[g.children.length - 1].scale.set(1.12, .78, 1);
    const skin = cnv(256, 256, (c, w, h) => { c.fillStyle = '#c87830'; c.fillRect(0, 0, w, h); for (let k = 0; k < 260; k++) { c.fillStyle = [`rgba(140,70,20,${rr(.2, .5)})`, `rgba(235,170,80,${rr(.2, .5)})`, `rgba(110,50,15,${rr(.2, .4)})`][k % 3]; c.beginPath(); c.ellipse(rr(0, w), rr(0, h), rr(3, 14), rr(2, 8), rr(0, 3), 0, 7); c.fill(); }
      for (let k = 0; k < 60; k++) { c.fillStyle = 'rgba(60,80,30,.7)'; c.fillRect(rr(0, w), rr(0, h), 2, 2); } c.strokeStyle = 'rgba(90,40,10,.3)'; c.lineWidth = 2; for (let k = 0; k < 12; k++) { c.beginPath(); c.arc(rr(0, w), rr(0, h), rr(10, 30), 0, 1.5); c.stroke(); } });
    const SK = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: skin, roughness: .32, clearcoat: .7, clearcoatRoughness: .2 });
    const body = sphere([0, .01, .115], .15, SK, 'roast_chicken', 'plaster', g, [1.12, .9, .66], 28); sphere([-.02, -.01, .17], .1, SK, 'roast_breast', 'plaster', g, [1.05, .82, .5], 22);
    for (const s of [-1, 1]) { const lg = grp(s * .1, -.07, .1, 0, 'drumstick', g); const th = sphere([0, 0, 0], .06, SK, 'drumstick_meat', 'plaster', lg, [1, 1.45, .9], 18); th.rotation.x = -.6; bar([0, -.07, .05], [s * .02, -.13, .1], .011, mat('#f2e6cc'), 'drumstick_bone', 'plaster', lg);
      const fr = lathe([[.012, 0], [.022, .01], [.016, .02], [.024, .03], [.014, .04], [.0, .042]], mat('#fbf8ef', { side: THREE.DoubleSide }), 'paper_frill', 'cloth', [s * .022, -.135, .105], lg, 12); fr.rotation.x = -.9; T('drumstick'); T('paper_frill'); }
    for (const s of [-1, 1]) sphere([s * .15, .05, .13], .045, SK, 'roast_wing', 'plaster', g, [.7, 1.3, .6], 12);
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .3, d = .175; const p = sphere([Math.cos(a) * d * 1.05, Math.sin(a) * d * .7, .045], rr(.026, .034), mat(jit('#d89a40', 1.2)), 'roast_potato', 'plaster', g, [1.2, 1, .85], 10); p.rotation.set(rr(0, 3), rr(0, 3), 0); T('roast_potato'); }
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; const cx = Math.cos(a) * .14, cy = Math.sin(a) * .13; bar([cx - .03, cy, .04], [cx + .03, cy + .01, .042], .012, mat('#f08a2a'), 'roast_carrot', 'plaster', g, .006, 8); T('roast_carrot'); }
    for (let i = 0; i < 7; i++) { const a = rr(0, 6.28); const pg = grp(Math.cos(a) * .2, Math.sin(a) * .13, .06, 0, 'parsley', g); for (let k = 0; k < 5; k++) sphere([rr(-.015, .015), rr(-.015, .015), rr(0, .015)], .012, mat(jit('#3f7a2a', .8)), 'parsley_leaf', 'foliage', pg, null, 6); T('parsley'); }
    for (let k = 0; k < 3; k++) sphere([-.05 + k * .05, -.02, .22], .009, mat('#fff8e8', { emissive: '#ffffff', emissiveIntensity: .3 }), 'glaze_glint', 'plaster', g, [1.6, .6, .4], 8);
    T('roast'); T('roaster'); }

  // ------------------------------------------------------------------ the set floor, the rug and the studio floor in front
  { const g = grp(0, 0, 0, 0, 'set_floor', root); box(-2.58, 2.58, 3.36, W, 0, .012, VINYL, 'kitchen_vinyl', 'ground', g); bar([-2.58, 3.358, .006], [2.58, 3.358, .006], .008, chrome, 'floor_nosing', 'metal', g); T('kitchen_floor');
    // braided oval rug before the sink: concentric braids in orange, gold, avocado and cream
    const rg = grp(1.38, 4.22, .012, 0, 'braided_rug', g); for (let k = 0; k < 9; k++) { const r = .05 + k * .035, t = add(new THREE.TorusGeometry(r, .016, 5, 40), mat(['#d4662a', '#e0a830', '#8a9a44', '#f2e6c8'][k % 4]), 'rug_braid', 'cloth', V(0, 0, .008), rg); t.rotation.x = R6; t.scale.set(1.45, 1, .5); } T('braided_rug'); T('rug_braid', 9);
    // spike tape on the chef's mark (a gold T) and two coloured marks for the cameras, scuffs on the vinyl
    for (const [x, y, c, a] of [[0, 3.72, '#f2d040', 0], [-.55, 3.5, '#4ab0d8', 30], [.62, 3.48, '#f08a2a', -20]]) { const sg = grp(x, y, .013, a, 'spike_mark', g); box(-.1, .1, -.012, .012, 0, .002, mat(c), 'spike_tape', 'plastic', sg, false); box(-.012, .012, -.012, .12, 0, .002, mat(c), 'spike_tape', 'plastic', sg, false); T('spike_mark'); } }
  { const g = grp(0, 0, 0, 0, 'studio_floor', root), TAPE = mat('#8a8a86');
    // the floor monitor (a 1970 TV on a rolling stand, its back to us: vents, label, knobs, cable)
    // the floor monitor (a 1970 TV monitor on a low rolling cart, screen to the chef, its BACK to us): walnut side cheeks on a grey case, the tapered
    // CRT housing with vent louvres, a rear plate with BNC jacks, a fuse cap, a label and a lead, a chrome carry handle; sandbag on the cart shelf
    { const mg = grp(1.8, 3.1, 0, -122, 'floor_monitor', g), GR = mat('#626670'), GD = mat('#3a3e46'), zc = .3, zt = .7;
      for (const s of [-1, 1]) for (const t of [-1, 1]) { bar([s * .22, t * .18, .07], [s * .22, t * .18, zc], .012, chrome, 'monitor_cart_leg', 'metal', mg); cyl(s * .22, t * .18, .055, .07, .02, black, 'caster_fork', 'metal', mg); const w = cyl(0, 0, -.02, .02, .03, black, 'caster', 'plastic', mg, .03, 14); w.rotation.z = R6; w.position.copy(V(s * .22, t * .18, .03)); T('caster'); }
      for (const t of [-1, 1]) bar([-.22, t * .18, .12], [.22, t * .18, .12], .008, chrome, 'cart_stretcher', 'metal', mg);
      rbox(-.26, .26, -.21, .21, zc, zc + .025, .01, black, 'cart_top', 'metal', mg, .005); rbox(-.24, .24, -.2, .2, .1, .118, .01, black, 'cart_shelf', 'metal', mg, .005);
      rbox(-.24, .24, -.22, .02, zc + .025, zt, .03, GR, 'monitor_case', 'metal', mg, .015); for (const s of [-1, 1]) rbox(s * .24, s * .255, -.22, .02, zc + .03, zt - .005, .008, M.walnut, 'monitor_wood_cheek', 'wood', mg, .004);
      rbox(-.2, .2, -.236, -.22, zc + .06, zt - .04, .02, mat('#2a2a30'), 'monitor_bezel', 'metal', mg, .006); add(new THREE.PlaneGeometry(.34, .28), basic('#9fc8ff', { toneMapped: false }), 'monitor_screen', 'lamp', V(-.01, -.238, (zc + zt) / 2 + .01), mg, false);
      const crt = add(new THREE.CylinderGeometry(.13 * Math.SQRT2, .21 * Math.SQRT2, .2, 4, 1).rotateY(PI / 4), GR, 'crt_housing', 'metal', V(0, .12, (zc + zt) / 2), mg); crt.rotation.x = -R6; crt.scale.set(1, 1, .85);
      for (let i = 0; i < 7; i++) { const z = zc + .1 + i * .035; box(-.15 + i * .006, .15 - i * .006, .06 + i * .012, .075 + i * .012, z, z + .012, GD, 'crt_louvre', 'metal', mg, false); }
      rbox(-.11, .11, .215, .225, zc + .1, zt - .1, .01, GD, 'rear_plate', 'metal', mg, .003); decal(0, .228, zc + .26, .18, .045, sign(['FLOOR MON 2'], 256, 64, { bg: '#f2d040', ink: '#2a1a1f', px: 40 }), 180, 'monitor_label', mg);
      for (let i = 0; i < 3; i++) { const j = cyl(0, 0, 0, .025, .009, chrome, 'bnc_jack', 'metal', mg, .009, 10); j.rotation.x = -R6; j.position.copy(V(-.06 + i * .06, .238, zc + .17)); T('bnc_jack'); }
      { const fz = cyl(0, 0, 0, .02, .012, black, 'fuse_cap', 'plastic', mg); fz.rotation.x = -R6; fz.position.copy(V(.08, .236, zc + .21)); }
      decal(-.06, .228, zc + .21, .08, .035, sign(['VIDEO IN'], 128, 48, { bg: '#3a3e46', ink: '#f6efd8', px: 22 }), 180, 'jack_label', mg);
      bar([-.13, -.1, zt + .05], [.13, -.1, zt + .05], .01, chrome, 'monitor_handle', 'metal', mg); for (const s of [-1, 1]) bar([s * .13, -.1, zt], [s * .13, -.1, zt + .05], .008, chrome, 'handle_post', 'metal', mg);
      for (let i = 0; i < 2; i++) { const kb = lathe([[0, 0], [.016, 0], [.014, .014], [0, .016]], chrome, 'monitor_knob', 'metal', [.21, -.23, zc + .15 + i * .08], mg, 12); kb.rotation.x = R6; }
      tube([[0, .26, zc + .17], [0, .34, zc + .1], [.05, .36, .12], [.1, .4, .01]], .007, mat('#1a1a1e'), 'monitor_lead', 'plastic', mg, 5);
      rbox(-.12, .12, -.09, .09, .118, .23, .03, mat('#8a7a5a'), 'sandbag', 'cloth', mg, .04); bar([-.12, 0, .21], [.12, 0, .21], .005, mat('#6a5a3a'), 'sandbag_strap', 'cloth', mg); T('floor_monitor'); T('sandbag'); T('crt_louvre', 7); }
    // apple boxes (full, half, quarter) with hand holes, a script on top, a coffee cup
    { const ag = grp(2.48, 2.7, 0, 8, 'apple_boxes', g), AB = TM(K.TEX.wood('#c8a070'), '#ffffff', .5); [[.2, 0], [.1, .2], [.05, .3]].forEach(([h, z], i) => { const bg = grp(0, 0, z, i * 4, 'apple_box', ag); box(-.25, .25, -.15, .15, 0, h, AB, 'apple_box', 'wood', bg); for (const s of [-1, 1]) box(s * .251, s * .252, -.05, .05, h * .45, h * .45 + Math.min(.04, h * .3), black, 'hand_hole', 'wood', bg, false); for (const e of [-.25, .25]) box(e - .001, e + .001, -.151, .151, 0, h, mat('#a07848'), 'box_end_grain', 'wood', bg, false); T('apple_box'); });
      const sc = grp(-.05, 0, .35, 10, 'script', ag); box(-.11, .11, -.14, .14, 0, .02, mat('#f6efd8'), 'script_pages', 'plaster', sc); decal(0, 0, .021, .2, .26, sign(['SUPER TASTY', 'TIME', 'EP. 41', 'ROAST'], 200, 260, { bg: '#e0a830', ink: '#2a1a1f', px: 28 }), 0, 'script_cover', sc).parent.rotation.x = -R6; T('script');
      P.cupSaucer(.14, -.06, .35, ag); }
    // cables: taped down with gaffer strips, coiled spare cable, the monitor's lead
    const run = (pts, col = '#1a1a1e') => { P.cable(pts, null, col); for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], m = [(a[0] + b[0]) / 2 - O, (a[1] + b[1]) / 2]; const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / PI; const tg = grp(m[0], m[1], .009, -ang + 90, 'gaffer', g); box(-.025, .025, -.06, .06, 0, .002, TAPE, 'gaffer_tape', 'plastic', tg, false); T('gaffer_tape'); } };
    run([[O + 1.95, 3.45, .01], [O + 2.2, 2.9, .01], [O + 2.9, 2.2, .01], [O + 4.2, 2.4, .01]]); run([[O - 2.3, 1.9, .01], [O - 1.4, 2.4, .01], [O - .2, 2.85, .01], [O + 1.0, 2.6, .01], [O + 1.5, 2.7, .01]], '#2a2a2e'); run([[O - 2.62, 3.4, .01], [O - 3.4, 3.1, .01], [O - 4.4, 2.2, .01]]);
    { const cg = grp(-1.2, 2.55, 0, 0, 'cable_coil', g); for (let k = 0; k < 5; k++) { const t = add(new THREE.TorusGeometry(.16 + k * .012, .008, 5, 30), mat('#1a1a1e'), 'cable_coil', 'plastic', V(rr(-.01, .01), rr(-.01, .01), .01 + k * .014), cg); t.rotation.x = R6; } T('cable_coil'); }
    // a fallen cue card, a carrot that rolled off the set, tape scraps
    { const cc = grp(-.75, 2.85, .003, 25, 'dropped_cue_card', g); decal(0, 0, 0, .45, .3, sign(['SMILE!', 'TASTE IT'], 300, 200, { bg: '#fbf8ef', ink: '#2a1a1f', px: 52 }), 0, 'cue_card', cc).parent.rotation.x = -R6; T('cue_card'); }
    bar([.85, 3.15, .016], [.98, 3.2, .014], .016, mat('#f08a2a'), 'stray_carrot', 'plaster', g, .005, 8); T('stray_carrot');
    P.litter(.6, 2.6, .9, 14, g); P.litter(-1.6, 2.9, .7, 10, g); P.litter(2.0, 3.3, .5, 8, g); }

  // ------------------------------------------------------------------ the show header (on top of the back flat), marquee bulbs, brackets
  const bulbs = [], BM = [basic('#fff3c8', { toneMapped: false }), basic('#ffd890', { toneMapped: false })], BOFF = mat('#8a7a5a');
  { const g = grp(0, W - .02, 2.62, 0, 'show_header', root), w = 2.9, h = .62, logo = cnv(2048, 440, (c, cw, ch) => { const r = 60; c.fillStyle = '#e8b438'; c.beginPath(); c.roundRect(0, 0, cw, ch, r); c.fill();
      c.save(); c.beginPath(); c.roundRect(24, 24, cw - 48, ch - 48, r - 20); c.clip(); for (let k = 0; k < 36; k++) { const a0 = PI + k * PI / 36, a1 = a0 + PI / 36; c.fillStyle = k % 2 ? '#f2c94e' : '#f6d878'; c.beginPath(); c.moveTo(cw / 2, ch + 260); c.arc(cw / 2, ch + 260, 1800, a0, a1); c.fill(); } c.restore();
      c.lineWidth = 18; c.strokeStyle = '#d4662a'; c.beginPath(); c.roundRect(20, 20, cw - 40, ch - 40, r - 16); c.stroke(); c.lineWidth = 5; c.strokeStyle = '#6b3a1a'; c.beginPath(); c.roundRect(44, 44, cw - 88, ch - 88, r - 30); c.stroke();
      c.font = 'bold italic 178px "DejaVu Sans", "Liberation Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; const ty = ch / 2 + 8;
      c.fillStyle = '#6b3a1a'; c.fillText('SUPER TASTY TIME', cw / 2 + 12, ty + 12); c.lineJoin = 'round'; c.lineWidth = 26; c.strokeStyle = '#6b3a1a'; c.strokeText('SUPER TASTY TIME', cw / 2, ty);
      const gr = c.createLinearGradient(0, ty - 110, 0, ty + 110); gr.addColorStop(0, '#fff8e8'); gr.addColorStop(.55, '#fff0d0'); gr.addColorStop(.56, '#f6c8b8'); gr.addColorStop(1, '#e9788e'); c.fillStyle = gr; c.fillText('SUPER TASTY TIME', cw / 2, ty);
      c.fillStyle = 'rgba(255,255,255,.5)'; c.font = 'bold italic 178px "DejaVu Sans", sans-serif'; c.save(); c.beginPath(); c.rect(0, ty - 120, cw, 40); c.clip(); c.fillText('SUPER TASTY TIME', cw / 2 - 3, ty - 3); c.restore(); }, false);
    rbox(-w / 2 - .04, w / 2 + .04, -.04, .04, 0, h + .08, .03, mat('#6b3a1a'), 'header_box', 'wood', g, .015); add(new THREE.PlaneGeometry(w, h), K.toon('#ffffff', { map: logo }), 'header_face', 'plaster', V(0, -.045, .04 + h / 2), g, false);
    for (const s of [-1, 1]) { bar([s * 1.1, .02, 0], [s * 1.1, .02, -.02], .02, steel, 'header_post', 'metal', g); bar([s * 1.1, .04, .3], [s * 1.1, .13, .0], .01, steel, 'header_brace', 'metal', g); } T('show_header');
    const nTop = 22, ys = -.05; for (let i = 0; i < nTop; i++) for (const z of [.02, h + .06]) { const x = -w / 2 + .03 + i * (w - .06) / (nTop - 1); cyl(x, ys + .01, z - .012, z, .012, chrome, 'bulb_socket', 'metal', g).rotation.x = R6; g.children[g.children.length - 1].position.copy(V(x, ys + .01, z)); bulbs.push(sphere([x, ys - .012, z], .02, BM[0], 'marquee_bulb', 'lamp', g, null, 10)); }
    for (let i = 1; i < 4; i++) for (const s of [-1, 1]) { const z = .02 + i * (h + .04) / 4; bulbs.push(sphere([s * (w / 2 + .015), ys - .012, z], .02, BM[0], 'marquee_bulb', 'lamp', g, null, 10)); }
    bulbs.forEach((b, i) => { b.material = BM[i % 2]; b.castShadow = false; }); T('marquee_bulb', bulbs.length); T('bulb_socket', nTop * 2);
    F.glow([O, W - .1, 2.62 + h / 2 + .05], 3.4, '#ffe2a0', .14); }

  // ------------------------------------------------------------------ the APPLAUSE light box and scoops hung from the grid, the drape behind
  { const g = grp(-.1, 3.4, 3.25, 0, 'applause_light', root); rbox(-.42, .42, -.1, .1, -.1, .1, .02, black, 'applause_housing', 'metal', g, .01);
    decal(0, -.102, 0, .76, .15, sign(['APPLAUSE'], 640, 128, { bg: '#fff2d8', ink: '#d4662a', px: 104, after: (c, w, h) => { c.strokeStyle = '#d4662a'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); } }), 0, 'applause_lens', g, false, 'lamp');
    for (const s of [-1, 1]) { bar([s * .3, 0, .1], [s * .3, 0, 1.22], .004, steel, 'safety_chain', 'metal', g); add(new THREE.TorusGeometry(.015, .004, 4, 8), steel, 'chain_link', 'metal', V(s * .3, 0, .12), g); } F.glow([O - .1, 3.25, 3.25], .9, '#ffd8a0', .3); T('applause_light'); }
  { const scoop = (x, y, z, tilt) => { const g = grp(x, y, z, 0, 'scoop_light', root); bar([0, 0, 0], [0, 0, 4.48 - z], .012, black, 'scoop_hanger', 'metal', g); const yk = add(new THREE.TorusGeometry(.2, .01, 5, 20, PI), black, 'scoop_yoke', 'metal', V(0, 0, 0), g); yk.rotation.set(0, R6, PI);
      const bw = lathe([[0, 0], [.07, .0], [.17, .1], [.22, .2], [.225, .21]], mat('#2a2a30', { side: THREE.DoubleSide }), 'scoop_bowl', 'metal', [0, 0, -.18], g, 22); bw.rotation.x = PI - tilt; add(new THREE.CircleGeometry(.12, 18), basic('#fff6e0', { toneMapped: false }), 'scoop_glow', 'lamp', V(0, -.05, -.17), g, false).rotation.x = R6 + tilt; T('scoop_light'); };
    scoop(-1.6, 2.2, 3.9, .7); scoop(1.4, 2.2, 3.95, .7); scoop(.2, 1.0, 4.0, .9); }
  { const dg = grp(0, 7.85, 0, 0, 'black_drape', root); for (let i = 0; i < 3; i++) { const p = drape(4.2, 4.8, 22, .08, mat('#2c2632', { side: THREE.DoubleSide }), 'velour_drape', dg); p.position.copy(V(-4.2 + i * 4.2, 0, 2.4)); } T('drape', 3); }

  // ------------------------------------------------------------------ the studio around the set: cameras, lights on stands, boom, cue cards
  P.studioCam(O - 2.3, 1.9, 200); P.studioCam(O + 4.6, 2.4, 150); P.studioLight(O - 3.6, 3.2, [O, 4.4, 1.2]); P.studioLight(O + 3.9, 3.6, [O, 4.4, 1.2]); P.studioLight(O - 3.4, 5.9, [O, 4.4, 1.6]); P.boom(O - 1.6, 3.0);
  { const g = grp(-3.4, 1.0, 0, 30, 'cue_card_stand', root); for (const s of [-1, 1]) bar([s * .3, 0, 0], [s * .1, 0, 1.6], .015, M.walnut, 'stand_leg', 'wood', g); bar([0, .3, 0], [0, 0, 1.5], .015, M.walnut, 'stand_leg', 'wood', g); box(-.38, .38, -.06, -.02, 1.08, 1.11, M.walnutL, 'card_ledge', 'wood', g);
    decal(0, -.045, 1.35, .7, .45, sign(['APPLAUSE!'], 400, 260, { bg: '#fbf8ef', ink: '#d4662a', px: 92 }), 0, 'cue_card', g); T('cue_card'); }
  for (const [x, y] of [[-5.2, 3.6], [5.2, 4.2], [-3.0, 3.9], [3.0, 4.5]]) { const g = grp(x, y, 0, rr(0, 360), 'sandbag', root); rbox(-.18, .18, -.1, .1, 0, .12, .05, mat('#8a7a5a'), 'sandbag', 'cloth', g, .04); bar([-.18, 0, .1], [.18, 0, .1], .006, mat('#6a5a3a'), 'sandbag_strap', 'cloth', g); T('sandbag'); }

  TALLY.report('studio', K.scene);
  // the marquee chases (every fourth bulb dark, stepping one bulb each 5 frames): the set's own micro motion beside the steam
  return { roast: roastG, update(f) { const k = Math.floor(f / 5); bulbs.forEach((b, i) => { b.material = ((i + k) % 4) === 0 ? BOFF : BM[i % 2]; }); } };
}
