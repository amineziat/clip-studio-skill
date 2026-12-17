// living_detail.js: the living room's three orange pieces as real objects, not plain shapes (CB 2026-12-17: "what is that orange block in the
// background ... no plain boxes"):
//   drapes(): floor-length lined drapes in a 1970 printed fabric (orange ground, brown and mustard rings), gathered folds that deepen where a tasselled
//             tie-back pulls each panel to the side, pinch-pleat heading on brass rings, a brass rod with brackets and ball finials, a weighted hem
//   swagLamp(): a molded amber-glass swag globe (diamond pattern, a warm bulb inside), brass cap and spike finial, its chain swagged across the
//             ceiling to a second hook and down the wall to the outlet, the cord woven through the links
//   tvTray(): a printed-metal TV tray (flower print on a gold ground, rolled rim) on gold folding X legs with a cross bar and rubber feet
// All take the kit K, the props maker D (props70 makeProps) and THREE; coordinates are plan metres (x, y, z up) like every set file.

const smooth = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

function fabricTex(K) {   // a repeatable 1970 drapery print, 256 px = 22 cm
  return K.cnv(256, 256, (g, w, h) => {
    g.fillStyle = '#c4602a'; g.fillRect(0, 0, w, h);
    const ring = (cx, cy, s) => { for (const [r, c] of [[58, '#6a3416'], [46, '#d8a034'], [34, '#f0d8a8'], [22, '#a8481e'], [11, '#6a3416']]) { g.fillStyle = c; g.beginPath(); g.arc(cx, cy, r * s, 0, 7); g.fill(); } };
    for (const [x, y] of [[0, 0], [w, 0], [0, h], [w, h]]) ring(x, y, 1);          // the corners tile into one ring
    ring(w / 2, h / 2, 1);
    g.fillStyle = '#e08a3a'; for (const [x, y] of [[w / 2, 0], [0, h / 2], [w, h / 2], [w / 2, h]]) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); }
    g.globalAlpha = .12; g.strokeStyle = '#3a1a08'; for (let i = 0; i < w; i += 2) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); }   // the weave
    g.globalAlpha = .07; g.strokeStyle = '#fff0d0'; for (let j = 1; j < h; j += 3) { g.beginPath(); g.moveTo(0, j); g.lineTo(w, j); g.stroke(); }
    g.globalAlpha = 1;
  });
}

// one drape panel in its group's three.js space: x along the wall, y up, z into the room. outer = the x of the side it is drawn to (the wall end),
// sgn = +1 when it spreads toward +x from there. Returns the mesh and the edge curves for the hem, lining and tie-back.
function panel(K, THREE, g, mt, outer, sgn, W, z0, z1, tieZ, folds, seed) {
  const cols = folds * 8, rows = 40, geo = new THREE.PlaneGeometry(1, 1, cols, rows), pa = geo.attributes.position, uv = geo.attributes.uv, H = z1 - z0, vt = (tieZ - z0) / H;
  const col = new Float32Array(pa.count * 3), ph = []; for (let i = 0; i <= folds; i++) ph.push(Math.sin(seed * 12.9898 + i * 78.233) * .5 + .5);
  const inner = [], hem = [];
  for (let k = 0; k < pa.count; k++) {
    const u = pa.getX(k) + .5, v = pa.getY(k) + .5;                                  // u 0 = the wall end, 1 = the window edge; v 0 = hem, 1 = top
    const s = v >= vt ? .4 + .6 * smooth((v - vt) / (1 - vt) * 1.15) : .4 + .32 * smooth((vt - v) / vt);   // the width left: gathered at the tie-back
    const fi = u * folds, ff = fi - Math.floor(fi), jit = ph[Math.min(folds, Math.floor(fi))];
    const wave = .5 - .5 * Math.cos(ff * Math.PI * 2);                                 // 0 at a valley, 1 at a crest
    const amp = (.022 + .03 * jit) / Math.max(s, .4) * (v > .97 ? .55 : 1);            // deeper folds where it is gathered, tight pleats at the top
    const bow = (1 - u) * 0 + u * (v < vt ? .05 * Math.sin(v / vt * Math.PI) : 0);     // the free edge below the tie-back swings out a little
    const x = outer + sgn * u * W * s + sgn * u * .02 * Math.sin(v * 9 + seed);
    const zz = .03 + wave * amp + bow + (v < .02 ? .006 : 0);
    const y = z0 + v * H + (u > .9 && v < vt ? -.02 * (u - .9) * 10 * (1 - v / vt) : 0);   // the free corner of the hem lifts toward the tie
    pa.setXYZ(k, x, y, zz); uv.setXY(k, u * W / .22, v * H / .22);
    const sh = .62 + .38 * wave; col[k * 3] = sh; col[k * 3 + 1] = sh * .97; col[k * 3 + 2] = sh * .94;
    if (Math.abs(u - 1) < 1e-6) inner.push([x, y, zz]); if (v < 1e-6) hem.push([x, y, zz]);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const m = K.add(geo, mt, 'drape_panel', 'cloth', null, g, false);
  return { m, inner: inner.sort((a, b) => a[1] - b[1]), hem: hem.sort((a, b) => a[0] - b[0]) };
}

export function drapes(K, D, THREE, x, y, yaw, opt = {}) {
  const { win = 1.2, top = 2.3, bottom = .06, tie = 1.12, folds = 7 } = opt, g = K.grp(x, y, 0, yaw, 'drapes');
  const tex = fabricTex(K), mt = K.toon('#ffffff', { map: tex, vertexColors: true, side: THREE.DoubleSide });
  const lining = K.toon('#efe2c6'), brass = K.M.brass, dark = K.toon('#7a3416'), tassel = K.toon('#d8a034'), tz = top - .06;
  const T = (pts, r, m, name) => K.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), Math.max(16, pts.length * 3), r, 6, false), m, name, 'cloth', null, g);
  const W = .62, half = win / 2 + .5;
  for (const sgn of [1, -1]) {
    const outer = -sgn * half, P = panel(K, THREE, g, mt, outer, sgn, W, bottom, tz, tie, folds, sgn > 0 ? 3 : 7);
    T(P.hem.map(p => [p[0], p[1] + .008, p[2] + .004]), .011, dark, 'drape_hem');                 // the weighted hem
    T(P.inner.map(p => [p[0] + sgn * .004, p[1], p[2] + .002]), .007, lining, 'drape_lining_edge');  // the lined leading edge
    // the pinch-pleat heading: a pleat at each fold crest, hooked to a ring on the rod
    for (let i = 0; i < folds; i++) { const px = outer + sgn * (i + .5) / folds * W; T([[px, tz - .1, .07], [px, tz, .075]], .012, dark, 'drape_pleat');
      const r = K.add(new THREE.TorusGeometry(.024, .005, 6, 14), brass, 'drape_ring', 'metal', new THREE.Vector3(px, top + .02, .09), g); r.rotation.y = Math.PI / 2; }
    // the tie-back: a twisted cord round the gathered drape to a brass hook on the wall, a tassel hanging from it
    const x0 = outer, x1 = outer + sgn * W * .46, cz = .16;
    T([[x0, tie, .005], [x0 + sgn * .02, tie + .01, cz], [(x0 + x1) / 2, tie - .02, cz + .03], [x1, tie - .01, cz - .02], [x1 + sgn * .03, tie - .04, .06]], .009, tassel, 'tieback_cord');
    K.add(new THREE.SphereGeometry(.018, 10, 8), brass, 'tieback_hook', 'metal', new THREE.Vector3(x0, tie, .012), g);
    const ts = K.add(new THREE.LatheGeometry([[0, 0], [.03, .015], [.034, .06], [.028, .11], [.014, .13], [.012, .15], [0, .16]].map(([r, h]) => new THREE.Vector2(r, h)), 12), tassel, 'tieback_tassel', 'cloth', new THREE.Vector3(x1 + sgn * .03, tie - .21, .07), g);
    for (let k = 0; k < 10; k++) T([[x1 + sgn * .03 + Math.cos(k) * .028, tie - .18, .07 + Math.sin(k) * .028], [x1 + sgn * .03 + Math.cos(k) * .036, tie - .27, .07 + Math.sin(k) * .036]], .003, dark, 'tassel_fringe');
    // the rod's end: a bracket from the wall and a ball finial
    T([[outer - sgn * .04, top + .02, 0], [outer - sgn * .04, top + .02, .09]], .008, brass, 'rod_bracket');
    K.add(new THREE.SphereGeometry(.03, 14, 10), brass, 'rod_finial', 'metal', new THREE.Vector3(outer - sgn * .12, top + .02, .09), g);
    K.add(new THREE.CylinderGeometry(.012, .02, .03, 12), brass, 'finial_collar', 'metal', new THREE.Vector3(outer - sgn * .085, top + .02, .09), g).rotation.z = Math.PI / 2;
  }
  const rod = K.add(new THREE.CylinderGeometry(.013, .013, 2 * half + .2, 14), brass, 'drape_rod', 'metal', new THREE.Vector3(0, top + .02, .09), g); rod.rotation.z = Math.PI / 2;
  ['drapes', 'drape_panel', 'drape_hem', 'drape_lining', 'drape_pleat', 'drape_ring', 'drape_rod', 'rod_bracket', 'rod_finial', 'tieback_cord', 'tieback_hook', 'tieback_tassel'].forEach(k => D.TALLY.add(k));
  return g;
}

function globeTex(K) {   // molded amber glass: a diamond lattice with bright facet centres and dark ridges
  return K.cnv(256, 128, (g, w, h) => {
    g.fillStyle = '#d87a22'; g.fillRect(0, 0, w, h); const n = 16, m = 8, cw = w / n, ch = h / m;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const x = i * cw + (j % 2) * cw / 2, y = j * ch;
      const gr = g.createRadialGradient(x, y, 1, x, y, cw * .6); gr.addColorStop(0, '#ffd27a'); gr.addColorStop(.6, '#f09838'); gr.addColorStop(1, 'rgba(160,70,20,0)');
      g.fillStyle = gr; g.beginPath(); g.moveTo(x, y - ch * .55); g.lineTo(x + cw * .5, y); g.lineTo(x, y + ch * .55); g.lineTo(x - cw * .5, y); g.closePath(); g.fill(); }
    g.strokeStyle = 'rgba(110,40,10,.55)'; g.lineWidth = 1.5;
    for (let i = -n; i <= 2 * n; i++) for (const s of [1, -1]) { g.beginPath(); g.moveTo(i * cw / 2, 0); g.lineTo(i * cw / 2 + s * h * cw / (2 * ch), h); g.stroke(); }   // the ridges between the diamonds
  });
}

export function swagLamp(K, D, THREE, x, y, ceil, opt = {}) {
  const { drop = .5, hookB = [-1.1, .3], wall = [-1.97, .5], outletZ = .32 } = opt, V = K.V, g = K.grp(x, y, ceil, 0, 'swag_lamp'), brass = K.M.brass;
  const link = new THREE.TorusGeometry(.011, .0028, 5, 10), cord = K.toon('#3a2618'), Q = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0);
  const chain = (pts, step = .026) => {   // brass links along a plan-space polyline, each turned 90 degrees from the last, the cord woven through
    const P = pts.map(p => V(...p)), curve = new THREE.CatmullRomCurve3(P), L = curve.getLength(), n = Math.max(2, Math.round(L / step));
    for (let i = 0; i <= n; i++) { const t = i / n, p = curve.getPointAt(t), d = curve.getTangentAt(t).normalize(), l = K.add(link, brass, 'swag_chain_link', 'metal', p, g, false);
      l.quaternion.copy(Q.setFromUnitVectors(X, d)); l.rotateX(i % 2 ? Math.PI / 2 : 0); l.scale.set(1.45, 1, 1); }
    K.add(new THREE.TubeGeometry(curve, n * 2, .0022, 5, false), cord, 'swag_cord', 'plastic', null, g, false);
  };
  const cat = (a, b, sag, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - sag * 4 * t * (1 - t)]; });
  // ceiling canopy and the two swag hooks
  for (const [hx, hy] of [[0, 0], hookB]) { D.lathe([[0, 0], [.05, 0], [.04, -.025], [0, -.03]], brass, 'swag_canopy', 'metal', [hx, hy, 0], g, 18);
    K.add(new THREE.TorusGeometry(.016, .004, 6, 12, Math.PI * 1.4), brass, 'swag_hook', 'metal', V(hx, hy, -.05), g).rotation.y = Math.PI / 2; }
  chain([[0, 0, -.06], [0, 0, -drop]]);                                                    // straight down to the lamp
  chain(cat([0, 0, -.06], [hookB[0], hookB[1], -.06], .32));                              // swagged across the ceiling
  chain([...cat([hookB[0], hookB[1], -.06], [wall[0], wall[1], -.3], .18), [wall[0], wall[1], -.6], [wall[0], wall[1], -(ceil - outletZ) + .05]]);   // and down the wall
  { const o = K.grp(wall[0] + .02, wall[1], -(ceil - outletZ), 90, 'swag_outlet', g); D.rbox(-.04, .04, -.01, 0, -.06, .06, .008, K.toon('#efe6d0'), 'outlet_plate', 'plastic', o); D.TALLY.add('swag_outlet'); }
  // the lamp: brass cap, the amber molded-glass globe, a bulb glowing inside, a spike finial below
  const z0 = -drop, prof = [[.035, 0], [.09, -.02], [.15, -.07], [.19, -.15], [.2, -.24], [.18, -.32], [.13, -.38], [.07, -.41], [.03, -.42]];
  const gt = globeTex(K), gl = K.toon('#ffffff', { map: gt, emissive: '#ff8a2a', emissiveMap: gt, emissiveIntensity: .55, side: THREE.DoubleSide });
  const glb = K.add(new THREE.LatheGeometry(prof.map(([r, h]) => new THREE.Vector2(r, h)), 32), gl, 'swag_glass', 'glass', V(0, 0, z0), g, false);
  D.lathe([[0, .03], [.05, .03], [.06, 0], [.04, -.02], [0, -.02]], brass, 'swag_cap', 'metal', [0, 0, z0 - .01], g, 20);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; K.bar([Math.cos(a) * .045, Math.sin(a) * .045, z0 - .02], [Math.cos(a) * .1, Math.sin(a) * .1, z0 - .045], .004, brass, 'swag_cap_rib', 'metal', g); }
  K.add(new THREE.TorusGeometry(.2, .006, 6, 40), brass, 'swag_band', 'metal', V(0, 0, z0 - .24), g).rotation.x = Math.PI / 2;
  D.lathe([[0, 0], [.035, 0], [.02, -.04], [.006, -.11], [0, -.12]], brass, 'swag_finial', 'metal', [0, 0, z0 - .42], g, 14);
  K.add(new THREE.SphereGeometry(.045, 14, 10), K.basic('#ffe0a0', { toneMapped: false }), 'swag_bulb', 'plastic', V(0, 0, z0 - .22), g, false);
  ['swag_lamp', 'swag_canopy', 'swag_hook', 'swag_chain', 'swag_cord', 'swag_glass', 'swag_cap', 'swag_band', 'swag_finial', 'swag_outlet'].forEach(k => D.TALLY.add(k));
  return g;
}

function trayTex(K) {   // the tray's printed top: gold ground, a ring of orange and brown daisies, a cream centre medallion
  return K.cnv(256, 192, (g, w, h) => {
    g.fillStyle = '#d6a43a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7a4a16'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16); g.lineWidth = 2; g.strokeRect(18, 18, w - 36, h - 36);
    g.fillStyle = '#f2e2b8'; g.beginPath(); g.ellipse(w / 2, h / 2, 54, 40, 0, 0, 7); g.fill(); g.strokeStyle = '#a8481e'; g.lineWidth = 3; g.stroke();
    const daisy = (x, y, r, c) => { g.fillStyle = c; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; g.beginPath(); g.ellipse(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55, r * .45, r * .2, a, 0, 7); g.fill(); } g.fillStyle = '#5a2e10'; g.beginPath(); g.arc(x, y, r * .25, 0, 7); g.fill(); };
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; daisy(w / 2 + Math.cos(a) * 92, h / 2 + Math.sin(a) * 64, 15, i % 2 ? '#c8602a' : '#8a3a16'); }
    daisy(w / 2, h / 2, 26, '#c8602a');
    for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,240,200,.25)'; g.fillRect((i * 53) % w, (i * 31) % h, 3, 1); }
  }, false);
}

export function tvTray(K, D, THREE, x, y, yaw, parent) {
  const g = K.grp(x, y, 0, yaw, 'tv_tray', parent), gold = K.toon('#c8a048', { emissive: '#3a2a10', emissiveIntensity: .2 }), Z = .64, hw = .24, hd = .17;
  D.rbox(-hw, hw, -hd, hd, Z - .012, Z, .008, K.toon('#a8781e'), 'tray_pan', 'metal', g);
  K.decal(0, 0, Z + .0015, 2 * hw - .02, 2 * hd - .02, trayTex(K), 0, 'tray_print', g).parent.rotation.x = -Math.PI / 2;
  const rim = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([a, b]) => [a, b, Z + .008]); D.tube([...rim, rim[0], rim[1]], .007, gold, 'tray_rim', 'metal', g);
  for (const s of [-1, 1]) {   // the folding X legs: two crossing tubes per side, a pivot rivet, a stretcher and rubber feet
    K.bar([s * .19, -.15, .01], [s * .19, .14, Z - .02], .009, gold, 'tray_leg', 'metal', g); K.bar([s * .21, .15, .01], [s * .21, -.14, Z - .02], .009, gold, 'tray_leg', 'metal', g);
    K.add(new THREE.SphereGeometry(.012, 8, 6), K.M.brass, 'tray_pivot', 'metal', K.V(s * .2, 0, Z / 2), g);
    for (const yy of [-.15, .15]) K.add(new THREE.SphereGeometry(.014, 8, 6), K.toon('#2a2018'), 'tray_foot', 'plastic', K.V(s * (yy < 0 ? .19 : .21), yy, .012), g);
  }
  K.bar([-.19, -.15, .06], [.19, -.15, .06], .007, gold, 'tray_stretcher', 'metal', g); K.bar([-.21, .15, .06], [.21, .15, .06], .007, gold, 'tray_stretcher', 'metal', g);
  ['tv_tray', 'tray_pan', 'tray_print', 'tray_rim', 'tray_leg', 'tray_pivot', 'tray_stretcher'].forEach(k => D.TALLY.add(k));
  return g;
}
